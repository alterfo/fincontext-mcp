# FinContext MCP — deploy & security model

FinContext MCP is **self-hosted**: you (the client) deploy the server into your
own Yandex Cloud folder with the Terraform module in [`infra/`](../infra). The
developer never runs the server, never holds your credentials, and never sees a
bank or accounting token.

The [`infra/aws`](../infra/aws) module is an AWS alternative to this Yandex
Cloud module. See [`DEPLOY-AWS.md`](DEPLOY-AWS.md) for its resource map, setup
steps and limits. This guide covers the reference Yandex Cloud deployment.

## What the module creates

| Resource | Purpose |
| --- | --- |
| `yandex_iam_service_account` | Least-privilege runtime identity for both functions |
| `yandex_ydb_database_serverless` | Persistence for accounts, transactions, statements, positions |
| `yandex_lockbox_secret` (×2) | Holds the read-only Tochka / MoySklad tokens |
| `yandex_function` `mcp` | The MCP streamable-HTTP JSON-RPC endpoint |
| `yandex_function` `sync` | Timer-triggered incremental pull |
| `yandex_function_trigger` `sync_timer` | Cron schedule for the sync function |
| `yandex_api_gateway` | Public HTTPS front for the MCP endpoint |

### Least-privilege service account

The service account is granted exactly:

- `ydb.editor` **on the FinContext database only** (not folder-wide) — read/write that one database.
- `functions.functionInvoker` **per function** (not folder-wide) — so the timer trigger and the API Gateway can invoke the two FinContext functions and nothing else.
- `lockbox.payloadViewer` **per secret** (not folder-wide) — read the two token secrets and nothing else.

No `admin`, no `editor` on the folder, no folder-wide grants of any kind, no
write access to Lockbox. The identity can read the tokens it needs and touch its
own database — nothing more.

## Security model — what is stored, what never leaves your cloud

- **Bank / accounting tokens** live only in **your** Lockbox, in **your** folder.
  They are read at runtime by the function's service account and are never
  logged, written, or forwarded. Scope is **read-only** on the bank/accounting
  side.
- **Financial data** (statements, transactions, positions, reconcile runs) is
  materialized into **your** YDB database. It never leaves your cloud.
- **The developer receives nothing.** The license (Pro-key) is verified
  **offline** with an embedded Ed25519 public key — there is no telemetry, no
  license server, no call-home. See [`src/license.js`](../src/license.js).
- The only inbound surface is the API Gateway `/mcp` endpoint you expose to your
  own MCP client.

## Deploy steps

1. Build the function packages (produces `infra/build/mcp.zip` and
   `infra/build/sync.zip`). The functions have no runtime dependencies, so the
   packages contain only `index.js` plus the `src/` tree — no `node_modules`:

   ```bash
   npm run build
   ```

2. Configure and apply:

   ```bash
   cd infra
   cp terraform.tfvars.example terraform.tfvars
   # edit terraform.tfvars: cloud_id, folder_id, (optional) pro_key
   terraform init
   terraform fmt -check
   terraform validate
   terraform plan
   terraform apply
   ```

3. Populate the Lockbox secrets with your read-only tokens (the module creates
   the secret shells; you add the values so no token ever passes through
   Terraform state as plaintext you didn't set yourself):

   ```bash
   yc lockbox payload add-version \
     --id "$(terraform output -json lockbox_secret_ids | jq -r .tochka)" \
     --payload '[{"key":"token","text_value":"<TOCHKA_READONLY_TOKEN>"}]'
   ```

   Repeat for `moysklad`.

## Optional custom domain

Set `custom_domain_name` to a hostname you control. Terraform requests a managed
Let's Encrypt certificate with DNS CNAME validation and attaches the hostname to
the API Gateway. The default `*.apigw.yandexcloud.net` hostname remains available.

1. Add `custom_domain_name = "fincontext.example.ru"` to `terraform.tfvars`.
2. Create only the certificate first:

   ```bash
   terraform apply -target='yandex_cm_certificate.mcp'
   yc certificate-manager certificate get --name fincontext-mcp-tls --full
   ```

   Use the `dns_challenge` values from one challenge. The certificate name is
   `<function_name>-tls`. Add exactly one record at your DNS provider:
   `_acme-challenge.<subdomain>` as type `CNAME` with the value
   `<certificate-id>.cm.yandexcloud.net.`. Do not also add the TXT challenge:
   both records conflict.
3. Wait for the certificate status to become `ISSUED`. The check can take hours.
   Add the routing record at the same DNS provider:
   `<hostname> CNAME <api_gateway_domain>.` Use `terraform output -raw
   api_gateway_domain` to read the service domain. Then run `terraform apply` to
   attach `custom_domains` to the gateway. Wait for the hostname to resolve.
4. Set `public_base_url = "https://<hostname>"` and run `terraform apply` again.
   This switches canonical URLs, sitemap links, emails and Buy return URLs.
5. Verify `dig CNAME _acme-challenge.<subdomain>`, then check that HTTPS serves
   the site with the new certificate. Keep the CNAME record for automatic renewal.

After cutover the handler answers GET requests received on the legacy
`*.apigw.yandexcloud.net` host with a 301 to the configured `public_base_url`.
The path and query string are preserved; the actual request URL takes priority
over the OpenAPI route template. `/mcp` stays excluded, the `/demo/mcp` GET link
goes to `/demo`, and POST requests are never redirected. This consolidates links
from existing articles and keeps MCP clients on the legacy transport unchanged.

## First-party visit counter

The landings load `/tracker.js` (or `/audit/tracker.js`) and send pageviews,
`data-track` click events and `lead` events to `POST /t`. The function stores
rows in the `visits` YDB table. No third-party analytics account is involved.

`visits` is a Document API table, not a `yandex_ydb_table`. Create it once after
`terraform apply` (the Document API rejects column tables):

```bash
curl -sS -X POST "$(terraform output -raw ydb_document_api_endpoint)" \
  -H 'X-Amz-Target: DynamoDB_20120810.CreateTable' \
  -H "Authorization: Bearer $(yc iam create-token)" \
  -H 'Content-Type: application/json' \
  --data '{"TableName":"visits","AttributeDefinitions":[{"AttributeName":"id","AttributeType":"S"}],"KeySchema":[{"AttributeName":"id","KeyType":"HASH"}]}'
```

- The visitor id is a random value in `localStorage` (`aprox_vid`). The tab session's
  first external source is kept in `sessionStorage` (`aprox_src`) across internal
  funnel page views. No IP, cookie or email is stored in a visit row.
- Set `visits_token` in `terraform.tfvars` to read the numbers:
  `GET /stats?token=<visits_token>&days=30` returns JSON with `uniques`,
  `pageviews`, `events`, and per-day, per-source and per-path breakdowns.
  The tracker loads on the landing and all server-rendered funnel pages:
  `/demo`, `/buy`, `/pay`, `/license`, `/calculator`, `/cashgap`, `/reconcile`, `/connect`, `/tochka`,
  `/moysklad`, `/support`, `/privacy`.
- A lowest-priority greedy `/{url+}` GET route returns a helpful HTML 404 with links to the
  calculator, demo, checkout and guides. It is `noindex, nofollow` and does not load the tracker;
  literal routes still win and protected API routes keep their JSON error responses.
- Every link on a public server-rendered page to `/buy`, `/demo`, `/calculator`, `/connect`,
  `/tochka`, `/moysklad`, `/support` and `/privacy` carries a `data-track` event, so a click is
  recorded separately from the page view.
- A successful calculator submission emits `calculator_result` through `window.aproxTrack`;
  the tracker sends only the pathname. Amounts stay out of stored analytics and orders. The result
  is available through a GET query for reload or sharing, so amounts appear in the URL; the app
  does not persist them. Calculator and `/cashgap` action links carry tracked events, and the
  calculator buy link shows the configured annual price.
- `GET /demo` server-renders the four frozen example outcomes for crawlers and no-JavaScript
  readers. If the fixture changes, update those figures and `test/demo-examples.test.js`.
- Checkout emits `buy_submit`, `buy_created` or `buy_failed` without sending the buyer email.
  The USDT page tracks `pay_copy_amount`, `pay_copy_address`, `pay_copy_license`, `pay_check`,
  `pay_open_license`, `pay_confirmed` and `pay_support`. The licence page tracks `license_renew`,
  `license_reminder_ics`, `license_copy_key`, `license_copy_url`, `license_backup`,
  `license_support`, `license_back_to_pay` and `license_activated`.
- Without `visits_token` the stats route answers 404. An unknown token gives 403.
- The counter degrades quietly: if YDB is not configured, `POST /t` still
  answers 204 and only logs.

## License billing (YooKassa)

`GET /buy` is the checkout page: it shows the price and posts the buyer email to
`POST /buy`, which creates a pending order in the `orders` table and a YooKassa
payment; it returns `confirmation_url`. `POST /yookassa` is the payment webhook:
it re-reads the payment from YooKassa and, on `succeeded`, signs a Pro license
and saves it in the order. `GET /license?order=<id>` returns the key; the same
URL is the payment `return_url`. A repeat webhook is idempotent. The page states that no account
is created and labels the email for order contact. YooKassa still requires a valid email.
The paid `/license` page shows the actual expiry date read from the signed key.
An expired key shows a renewal link to `/buy?utm_source=license_renewal`.
Page and email dates use `Europe/Moscow`.
It also shows an MCP client config for the buyer's own deployment, with the Pro key header.
The placeholder URL must be replaced with `terraform output -raw mcp_endpoint`.
The page explicitly says the public `/mcp` at this site has no company data.
The buyer can instead set `FINCONTEXT_PRO_KEY` in the server environment and omit the header.
The page also offers a copy-link button and a JSON backup containing the key, order id,
license URL and signed expiry. This keeps the key recoverable when email delivery is off.
An active key also offers a downloadable `.ics` reminder for seven days before expiry, with the
renewal link in the calendar event. The browser creates the file locally; this path sends no
email and appears only when the reminder time is still in the future.
The checkout page stores the last created order id in localStorage and offers a resume link
to `/license?order=<id>` on the next visit.
It also links the demo, privacy policy and support, and answers six questions inline:
Pro tools, key delivery, no auto-renewal, and the self-hosted data boundary. The same
questions and answers are emitted as `FAQPage` JSON-LD from one shared list.
The checkout also emits `Product` JSON-LD with a `RUB` offer for each configured plan. The monthly
and trial offers are omitted when those plans are disabled. A fresh `/buy` without a plan selects
the trial when configured, or annual if the trial is disabled. `/buy?renew=...` without a plan stays
annual. Annual-labelled links must explicitly use `/buy?plan=annual`.
An active key also offers `Продлить лицензию` at
`/buy?renew=<order_id>&utm_source=license_renewal`. `POST /buy` accepts `renewal_of`
only for an existing paid order with an expiry and stores it on the new order.
After payment, the new expiry is `max(now, previous expiry)` plus the days stored on the
new order. Annual orders use `license_days` (default 365); monthly orders use
`license_monthly_days` (default 30); trial orders use `license_trial_days` (default 14). An
expired previous key starts from now. An invalid renewal reference returns 400
`invalid_renewal`.

`POST /buy` accepts `plan: "monthly"` for the 30-day plan and `plan: "trial"` for the 14-day plan;
any other value selects the annual plan. The handler takes price and term from configuration, never
from the request. The monthly price is `license_monthly_price` (default `5900.00`); the trial price
is `license_trial_price` (default `1900.00`). None of the plans auto-renews or charges again.

After a paid order is saved, the handler emails the key and the absolute `/license` link to
`order.email`. Orders without an email are skipped; their key remains available on `/license`.
This uses the same Postbox sender as lead alerts: `lead_notify_from`
(`LEAD_NOTIFY_FROM`) plus the service-account keys. `PUBLIC_BASE_URL` supplies the links. Without
a sender the email is skipped with `email_not_configured`, and page delivery still works. A
Postbox failure is logged without undoing the paid order or hiding its key.
`/pay` always exposes the order-specific `/license?order=<id>` link and a copy button, so the buyer
can save the recovery link before paying even when email is not configured.
On success, the order stores `license_email_sent_at`. Until that marker is set, a paid page
visit, paid status or webhook call, and the five-minute crypto timer retry the email for an
unexpired key. The timer also retries orders whose email was skipped before a sender was set.
The same five-minute timer sends one renewal reminder per buyer email when the licence with the
latest expiry for that email has at most 30 days left. It records
`renewal_reminder_sent_at` after delivery and skips expired, superseded and already-reminded
orders. The reminder links to `/buy?renew=<order_id>&utm_source=license_renewal`; it does not
charge or extend automatically. Without a configured Postbox sender no reminder is attempted.

Calling a Pro tool without an entitlement returns JSON-RPC error `-32001` with
`data.upgrade_url = <PUBLIC_BASE_URL>/buy?utm_source=mcp_upgrade` and
`data.monthly_upgrade_url = <PUBLIC_BASE_URL>/buy?plan=monthly&utm_source=mcp_upgrade` and
`data.trial_upgrade_url = <PUBLIC_BASE_URL>/buy?plan=trial&utm_source=mcp_upgrade`, so the MCP
client can offer all checkouts and attribute the visit.
The `initialize` result also carries the configured Pro annual, monthly and trial prices, the demo
MCP link and all checkout links with `utm_source=mcp_initialize` in `instructions`.
The frozen `/demo/mcp` initialize instructions and each demo tool result carry
`/buy?utm_source=mcp_demo`, so demo-to-checkout traffic is attributed.

YooKassa needs these in `terraform.tfvars` (all optional):
`yookassa_shop_id`, `yookassa_secret_key`, `license_private_key`,
`license_price` (default `49000.00`), `license_days` (default `365`),
`license_monthly_price` (default `5900.00`), `license_monthly_days` (default `30`),
`license_trial_price` (default `1900.00`), `license_trial_days` (default `14`),
`orders_table` (default `orders`). `license_private_key` is a PKCS8 Ed25519 PEM;
Terraform base64-encodes it because Cloud Function env values cannot hold
newlines. It must match `EMBEDDED_PUBLIC_KEY_PEM` in `src/license.js`.

Create `orders` as a Document API table, like `visits`:

```bash
curl -sS -X POST "$(terraform output -raw ydb_document_api_endpoint)" \
  -H 'X-Amz-Target: DynamoDB_20120810.CreateTable' \
  -H "Authorization: Bearer $(yc iam create-token)" \
  -H 'Content-Type: application/json' \
  --data '{"TableName":"orders","AttributeDefinitions":[{"AttributeName":"id","AttributeType":"S"}],"KeySchema":[{"AttributeName":"id","KeyType":"HASH"}]}'
```

In the YooKassa dashboard set the HTTP notification URL to
`https://<gateway>/yookassa` with the `payment.succeeded` event.

### USDT (TRC-20) checkout

When YooKassa is not configured and `crypto_usdt_address` is set, `POST /buy` creates a crypto
order: it converts the selected order price at the CBR USD rate and chooses an unused six-decimal
suffix from 990000 micro-unit increments above the base amount. It skips every amount already
quoted to pending orders. A failed order scan or an exhausted range returns `502 crypto_create_failed`.
The buyer gets `/pay?order=<id>` with the exact amount, address, a scannable wallet-address QR and copy buttons for amount and address. The QR encodes only the address; the buyer enters the exact amount.
The `/pay` and paid `/license` copy buttons share a helper that tries `navigator.clipboard`,
falls back to a selected textarea and `execCommand('copy')`, and reports failure rather than
claiming success when neither method works.
On the USDT checkout the contact email is optional. An empty email is saved as an empty field;
the order still gets its pay link, automatic licence and `/license` page. Email delivery and
renewal reminders skip orders without an email. YooKassa orders still require a valid email.
`GET /crypto/status?order=<id>`
scans TronGrid for the matching confirmed USDT transfer and signs the license on match. One
transfer can pay at most one order: the matcher skips any `transaction_id` already stored as
`payment_id` on a paid order (both in `/crypto/status` and in the timer), and a failed orders scan
leaves the order `pending`. It continues past a used transfer to a later unused transfer with the
same amount, so a reused quote still unlocks its new order. `GET /pay` redirects to
`/license?order=<id>` after payment.

`yandex_function_trigger.crypto_timer` invokes the function every 5 minutes with a timer event.
It first restores any paid order that lacks a licence, then scans pending orders and signs
licenses without a page hit. The pending `/license` page polls `/crypto/status` every 15 seconds;
`/pay` polls every 30 seconds. Both also check when the page becomes visible again or is restored
from the back-forward cache by a persisted `pageshow` event.

The wallet is a self-custody Tron account from `node scripts/crypto-wallet.js new`. The private key
lives in `infra/crypto-wallet.key` (gitignored, never deployed); only the address goes to the
function env (`crypto_usdt_address`). `crypto_trongrid_api_key` is optional.

## Forecast gap fields

`cashgap_forecast` returns `gap.first_gap_date` for the first day the projected balance is negative. `gap.deficit_amount` is `-gap.min_balance`, the deepest shortfall over the horizon. `gap.max_deficit_date` is the first day the balance reaches that minimum. These dates can differ when further outflows deepen an existing gap. Alert text and the demo summary must keep these meanings distinct.

## SEO

`GET /robots.txt` and `GET /sitemap.xml` are served by the function; the sitemap lists `/`, `/audit`,
`/demo`, `/buy`, `/support`, `/calculator`, `/cashgap`, `/reconcile`, `/connect`, `/tochka`,
`/moysklad` and `/privacy` using `PUBLIC_BASE_URL`. Every URL carries the `SITEMAP_LASTMOD` date; bump the constant
when public page content changes so crawlers see a fresh `<lastmod>`.
`GET /feed.xml` serves an RSS 2.0 feed of the five Article-marked guides with their current
titles, descriptions and publication dates. Indexable pages advertise it with one
`<link rel="alternate" type="application/rss+xml">`; the static homepage needs the tag in both
source and deployed copy. The feed is separate from the sitemap and has no `/audit` entry.
Article-marked guides switch Open Graph type to `article` and add `article:published_time` and
`article:modified_time` as UTC midnight timestamps; other pages stay `website`.
The calculator also publishes free `WebApplication` JSON-LD with category `FinanceApplication`.
Every indexable page carries one meta description and one canonical URL built from
`PUBLIC_BASE_URL`. The landing head also carries Open Graph and a Product JSON-LD with three
offers: 49000 RUB/year, 5900 RUB for 30 days and 1900 RUB for 14 days. Order-specific `/license` and `/pay` pages
are `noindex`. `GET
/e51652d33e564e8d502422b50d9e6c1c.txt` is the IndexNow key; after a deploy submit the URLs to
`https://api.indexnow.org/indexnow`. If `yandex.com/indexnow` fails, including Node `fetch failed`
or curl (92) HTTP/2 `INTERNAL_ERROR`, retry the same JSON with `curl --http1.1`; HTTP 200 was
observed on retry.
`GET /llms.txt` serves a plain-text description of both MCP
endpoints, tools and pages for AI crawlers. The `/calculator` days-of-cash result covers
expenses only; its closing balance after the delayed payout uses the monthly payout input and
shows any remaining shortfall. Calculator inputs accept whole rubles, and a GET query prefills
and renders the result; client-side submissions update the query without reloading the page.
The result has a copy-link button for the current URL, with clipboard feedback.
`/connect` mirrors the verified Cline steps in `llms-install.md`
and prints the configured demo URL and `streamableHttp` JSON. `/tochka` describes only the
read-only accounts, balances and statement operations in `src/connectors/tochka.js`. `/moysklad`
describes only the accounting `paymentin`/`paymentout` reads in `src/connectors/moysklad.js` and
states that they are not a bank balance.

## MCP Registry listing

`server.json` at the repo root describes the frozen demo endpoint (`PUBLIC_BASE_URL/demo/mcp`) for
the official MCP Registry under the name `io.github.alterfo/fincontext-mcp`. Version 0.1.3,
matching `SERVER_INFO.version` and the package version, names the 14-day Pro trial in its public
description. Version 0.1.2 replaced the stale 0.1.1 record that named the empty public `/mcp` on
the raw API Gateway. The live registry points `websiteUrl` at the product site and its remote at
`/demo/mcp`, with `isLatest` true. The `v0.1.3` tag runs
`.github/workflows/publish-mcp.yml`: it installs the pinned `mcp-publisher`, authenticates through
GitHub OIDC, validates the manifest and publishes with `--skip-existing`. An expired local
`mcp-publisher` token is not a blocker; no device login is needed. To publish changed metadata,
bump `server.json`, `package.json` and `src/mcp.js` together, push the commit, then push the matching
`vX.Y.Z` tag. Verify the live registry's new `isLatest` record and both MCP endpoints' initialize
`serverInfo.version`. A manual workflow dispatch accepts `deprecate_versions`; 0.1.0 and 0.1.1 are
now deprecated so clients do not select their obsolete endpoints. Glama
imports streamable-HTTP servers from the registry on an hourly schedule. `GET /.well-known/mcp.json`
serves the descriptor that the open mcpub directory checks before listing the endpoint; it points
at the frozen demo `/demo/mcp` and says so in its description.

## Support tickets

`GET /support` is the customer form; `POST /support {email, message}` stores a ticket in the
`tickets` table and returns its `id`. `GET /support/tickets?token=<visits_token>` lists tickets for
the support agent; add `&status=new` to filter. `support_table` (default `tickets`) names the table;
create it as a Document API table with the same `CreateTable` body as `orders`. The list endpoint
uses the same token as `/stats` (`visits_token`).

After a successful submit the form links to `/support?ticket=<id>`. That page reads that one ticket
with `GetItem` and shows its message, status and support answer without the email address. The UUID
is a private bearer link: do not share the URL. The response and page are `no-store`, `noindex` and
`no-referrer`; the status page does not load analytics. The form stores only the last ticket UUID
in this browser's localStorage so it can offer to reopen that ticket after a reload. The privacy
notice names this storage. A new unanswered status page refreshes itself every 30 seconds; an
answered or closed page does not refresh automatically.

## Connect an MCP client

The `mcp_endpoint` output is the URL your MCP client points at:

```bash
terraform output -raw mcp_endpoint
# => https://<gateway>.apigw.yandexcloud.net/mcp
```

Example Cline MCP client configuration (Streamable HTTP transport; [Cline docs](https://docs.cline.bot/mcp/mcp-overview)):

```json
{
  "mcpServers": {
    "fincontext": {
      "type": "streamableHttp",
      "url": "https://<gateway>.apigw.yandexcloud.net/mcp",
      "headers": {
        "X-FinContext-Pro-Key": "<optional-pro-key>"
      }
    }
  }
}
```

MCP responses return `Access-Control-Allow-Origin: *`; browser preflight allows
`X-FinContext-Pro-Key`, `MCP-Protocol-Version` and `Last-Event-ID`.
Dynamic HTML and JSON responses, including licence pages, payment status and MCP results, carry
`Cache-Control: no-store`. Both order-specific `/pay` redirects also carry it.
HTML responses also send `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` and a
Content-Security-Policy. The policy allows same-origin scripts, inline scripts and styles, data
images, and the Google Fonts stylesheet and font hosts used by the homepage. JSON responses carry
the nosniff and frame-deny headers but no CSP. After changing the policy, exercise every served
page in Chrome and check `Log.entryAdded` for CSP violations.

Without a Pro-key the server exposes the open tools (`get_cash_position`,
`check_payment`). With a valid Pro-key the premium tools (`reconcile`,
`cashgap_forecast`) appear in `tools/list` and become callable — verified
entirely offline.
An empty store is explicit: `get_cash_position` adds a warning that total 0 means
no data, not a confirmed balance, and `check_payment` says `not_found` does not
confirm that a payment is absent when no transactions are available.

For a no-deploy local smoke test, drive the same server over stdio with MCP
Inspector: `npm run inspect`.
