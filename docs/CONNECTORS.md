# Connectors — adding a new financial source

FinContext MCP is **neutral** by design: the whole moat is breadth of sources — banks, accounting systems, and marketplaces — all normalized into one model so `reconcile`, `get_cash_position`, and `cashgap_forecast` work source-independently.

Implemented connectors are `tochka` and `moysklad`. Do not advertise 1C or Kontur until their connector files exist.

The sync/store/domain core is source-agnostic (`src/sync.js` just loops over connectors). Adding a source is **one file** plus registration — the core never changes.

## The contract

A connector is a factory returning an object with a `source` string and an async `pull(period)`:

```js
createXConnector({ token, http, baseUrl }) => {
  source: 'x',
  async pull(period) => ({ accounts, statements, transactions }),
}
```

- `period` is `{ from, to }` (ISO dates) plus optional `as_of`, `currency`.
- `pull` returns three arrays, each normalized via `makeTransaction` / `makeStatement` from `src/model.js`:
  - `transactions` — the normalized operations (**required**).
  - `accounts` — account/wallet registry (banks only; `[]` for ledger/marketplace).
  - `statements` — bank statements with `opening/closing_balance` for the completeness check (`[]` when not applicable).

### Normalization rules (non-negotiable)

- **Money is integer kopecks**, always non-negative; sign is carried by `direction` (`in`|`out`). Never a float, never a negative amount.
- `kind` is one of `bank | ledger | marketplace`.
- Set a stable `native_id` so `id`/`dedup_key` stay stable across re-syncs (idempotent sync depends on it).
- Populate a reference the matcher can group on when you can: `uin` > `doc_number` > `counterparty.inn`. `reconcile` links by these **before** amount, so a shared `doc_number` between bank and ledger is what makes cross-source matching work.

`src/connectors/_template.js` is a copy-me skeleton implementing exactly this shape (injectable `http`, `normalizeRow`, `pull`). Start there.

## Steps to add a connector

1. Copy `src/connectors/_template.js` to `src/connectors/<source>.js` and implement the real API calls + `normalizeRow`.
2. Add the source id to `SOURCES` in `src/model.js` (and use `kind: 'marketplace'` for marketplaces — already allowed).
3. Register it in `src/connectors/index.js`:
   - open-core source → add to `OPEN`.
   - premium source → add to `PREMIUM` with a `connectors:<source>` license module (gated offline by `src/license.js`).
4. Add the runtime token wiring: the function reads `LOCKBOX_<SOURCE>_TOKEN` from Lockbox (see `src/lockbox.js`), and Terraform creates the secret shell (`infra/`).
5. Write tests against a faked `http` (see `test/connectors-template.test.js`) — normalization + `pull` shape + token/error paths.

## Banks (`kind: bank`)

Direct analog of the Tochka connector: pull accounts + balances + statement lines, normalize to `Transaction(kind='bank')`. Candidates and notes:

- **Т-Банк (Бизнес)** — Business API, token from the cabinet, read-only statements. Strong SMB/ИП fit.
- **Альфа-Банк** — business API exists; heavier onboarding (agreements, sometimes mTLS/certificates).
- **Сбер** — a *desirable but hard* source, not excluded. Sber is our competitor **at the MCP layer** (SberBusiness MCP is the single-vendor wall we are neutral against), but as a **data source** connecting it strengthens the neutral value prop and directly undercuts that wall (their MCP sees only Sber; ours sees everything). Deprioritized purely for practical reasons — gated business-API access and competitive/ToS friction — not on principle. Add it once a usable read-only business API path is confirmed.

Verify exact endpoints/scopes/access terms against each provider's current docs before implementing — bank API access terms vary.

## Marketplaces (`kind: marketplace`) — Ozon / Wildberries

Marketplaces are **not** banks: they represent a seller's settlements — sales, commissions, holds, and **payouts**. This is high value for the cash-gap product, because sellers face a large timing gap between a sale and the marketplace payout while paying suppliers now.

- **Ozon Seller API** — auth via `Client-Id` + `Api-Key` (self-serve). Finance/transaction endpoints give sales, commissions, and settlement/payout data.
- **Wildberries API** — token per scope (Статистика / Финансы). Sales report and financial (реализация) / payout data.

Mapping:

- Net payouts → inflows (`direction: 'in'`), commissions/fees/refunds → outflows (`direction: 'out'`); `kind: 'marketplace'`.
- **Expected/upcoming payouts** are the key signal: feed them into `cashgap_forecast` as `scheduled` inflows (with the expected payout date). This is exactly the timing gap that drives cash-gap for marketplace sellers.

Note: this is financial aggregation of marketplace settlements — distinct from the crowded "AI review-reply for sellers" niche. It reinforces the neutral, cross-source moat rather than competing with the platforms' own tools.

Both Ozon and WB are declared as future **premium** connectors (`connectors:ozon`, `connectors:wb`). API keys are self-serve, so they are cheaper to onboard than gated bank APIs — a good early premium track once M0 validation confirms demand.

### Fetching the API docs (the 498 problem) — verified 2026-10-04

The seller dev portals are behind anti-bot walls; a plain HTTP client does **not** work:

- **`dev.wildberries.ru`** returns **HTTP 498** to `curl` / `webfetch` (both direct and via the Mac
  SOCKS/Privoxy proxy). The 498 body is a JS challenge (`/__wbaas/challenges/antibot…`), not content.
  **A headless Chrome passes it** — same chromedp pattern as `~/dev/tools/domain-picker` uses for
  reg.ru: `headless=new`, `enable-automation=false`, `disable-blink-features=AutomationControlled`,
  `AddScriptToEvaluateOnNewDocument` patching `navigator.webdriver`, a real desktop UA, then poll a
  few seconds for the challenge to clear. With that, the "Документы и бухгалтерия" docs load: seller
  **balance**, **financial reports**, and **documents**, gated by the token category **«Финансы»**.
- **`docs.ozon.ru`** is a different block: through the proxy it serves Ozon's own "Похоже, нет
  соединения / выключите VPN" page (Ozon rejects VPN/proxy ranges). Fetch it over the **direct**
  channel, not the proxy.

Practical rule for connector work: **do not scrape these portals with `curl`** — use the headless
browser path, or read the docs from a browser. This only concerns reading *documentation*; the
connector itself talks to the JSON API with the seller's token, which is not behind the antibot.
