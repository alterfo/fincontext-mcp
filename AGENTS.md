# AGENTS.md

This file provides guidance to coding agents working in this repository.

## What this is

FinContext MCP — a self-hosted MCP server giving an AI agent unified financial context for a Russian
SMB: live cash position across all bank accounts, payment status, cash-gap forecasting, and
statement-vs-books reconciliation. Client deploys it into their own Yandex Cloud via Terraform; bank/
accounting tokens stay in the client's Lockbox, never reach the developer. Stack: Yandex Cloud
Functions + API Gateway + YDB + Lockbox, JS. Apache-2.0 code — base connectors free, Pro license
unlocks reconciliation, forecast and alerts, billed via USDT (TRC-20); YooKassa is optional.

Historical plan: `docs/PLAN.md`. Deploy + security model: `docs/DEPLOY.md`. Env vars/setup: `docs/SETUP.md`.

## How to run it

Terraform deploy from `infra/` into the client's Yandex Cloud — see `docs/DEPLOY.md` and
`docs/SETUP.md` for the full walkthrough. A frozen-fixture demo (no real tokens needed) is served at
`GET /demo`, `POST /demo` and `POST /demo/mcp` using `src/demo-data.json`.

Develop on Node 22 (CI) or >=20.19; deployed Cloud Functions remain on `nodejs18`. The dev-only
`glob` and `minimatch` overrides clear transitive advisories; re-run `npm audit` after upgrades.
The flat ESLint config intentionally removes the Web Crypto global and disables
`no-useless-assignment` to preserve the old lint semantics.

## Model / harness default

See `~/dev/ROUTING.md`. Personal project → opencode (`big-pickle`) by default.

## Gotchas

Security-sensitive by design — bank/accounting tokens are read-only and client-side only. Never
introduce a path that sends those tokens or derived financial data back to a developer-controlled
endpoint.
- For a small hunk inside a repeated HTML template literal or test block, anchor on a unique adjacent
  line or the test title and verify the change landed in the intended block. A multi-file
  `apply_patch` needs a separate `*** Update File` header per file. A rejected patch changes
  nothing, so split and retry with the exact current lines. Never paste a template-literal line
  from `cut` output into `apply_patch`: its hidden tail rejects the hunk. For a line over about
  200 characters, use `edit` with a unique short substring from a full exact read, then re-read
  the replaced section.
- Parenthesize each pipe inside a `jq` array: `[(.a|contains("x")), (.a|contains("y"))]`.
  Without parentheses the comma passes a boolean into the next filter, which errors.
- Parenthesize a `//` fallback before comparing it: `select(((.data.step // 0) > 9831) and ...)`.
  Without parentheses `.data.step // (false and ...)` selects every record with a step.
- After a fake handler save, re-read the current map entry before mutating a test order.
  PutItem replaces the map object, so a previously captured item silently misses persisted state.
  When an order test continues to a page, extend the fake HTTPS router with every DynamoDB action
  that page calls. A `/pay` 500 after an accepted POST was a missing `GetItem` mock, not a code
  failure. A YooKassa validation test that only expects a 400 still needs the temporary
  `LICENSE_PRIVATE_KEY` required by `billingReady`; otherwise the handler correctly returns 503.
- A zero CDP resource count shortly after navigation does not prove a listener failed. Wait for
  the expected fetch or poll the count; 800ms missed a successful `/crypto/status` after `/license`,
  while 2500ms showed it. Do not change code on that first zero.
- Do not use `/usr/bin/tidy` to judge these HTML5 pages: it rejects `<main>`, `<details>` and
  `<section>`. Use the W3C Nu validator; it caught a malformed inline favicon data URI and
  `aria-label` on a role-less checkout `div`. A 429 from its public endpoint means retry later.
- To assert a CTA's visible text and destination together, match the complete anchor (`<a ...>text</a>`).
  A regex that stops at the opening tag contains attributes but not the link text.
- ESLint rejects literal repeated spaces in regex (`no-regex-spaces`). Use string
  `split`/`startsWith`/`endsWith` checks or a counted quantifier instead.
- To assert an HCL block in a JS test, do not use `[^}]*`: `${...}` interpolation ends that
  match. Slice at unique resource markers or assert short exact substrings. A certificate test
  failed twice this way.
- Only advertise paid capabilities reachable through an MCP tool response. Connector claims need
  files under `src/connectors/` (currently `tochka` and `moysklad`); alerts must reach a tool result.
  Keep the landing, `/buy`, `llms.txt`, licence modules and tool schemas in sync.
- Keep the README's first screen buyer-oriented: state the annual, 30-day and 14-day trial prices, the live
  USDT-only public checkout and automatic key, YooKassa as self-hosted only, and a keyless
  `/demo` link. Give each plan its own direct purchase link there and in `llms-install.md`;
  use the explicit plan query. A fresh no-plan `/buy` now defaults to trial, while a
  `/buy?renew=...` without a plan stays annual.
- Keep the `Current scope` and `Corrections` blocks in `/llms.txt`: third-party catalogue text may
  persist outdated claims about a proprietary product, a managed service, or 1C/Kontur connectors.
- The name FinContext collides with the unrelated `fincontext.ai` Plaid service. Search records are
  ours only when they link `alterfo/fincontext-mcp` or the project's gateway domain; do not adopt
  their pricing, connectors, or status.
- MCPRepository and SkillFoxx still show old pricing, gateway links, optional YooKassa and 1C/Kontur
  claims. They are stale third-party snapshots, not product facts. Correcting them needs the owner's
  account or a directory refresh; do not restore those claims in our README to match them.
- Keep FAQPage JSON-LD in the visible FAQ body, not `<head>`. The metadata guard rejects
  Wildberries/Ozon there even inside a negative connector disclaimer.
- A page that passes `article=true` to `pageMeta` emits Article JSON-LD before its FAQPage block.
  In tests, find `@type === 'FAQPage'` among all JSON-LD scripts; taking the first script reads
  the Article and fails.
- The buy FAQ uses common `BUY_FAQ` plus `PAYMENT_FAQ` for the provider selected by the `/buy`
  route. USDT adds wallet questions, YooKassa adds only its payment question, and no provider adds
  none. Feed the same computed list to visible `<details>` and FAQPage JSON-LD; update details
  counts and positional test indices, then assert the new name at its actual index. The USDT
  answer says cards, СБП and invoice payment are unavailable; keep optional YooKassa setup in
  deployment docs, not in that public answer. Add the provider and automatic key to `/buy`
  metadata when a provider is selected.
- The homepage is the FinContext MCP page, not the old Aprox consulting offer. List only Tochka and
  MoySklad as connectors; do not restore Wildberries/Ozon/1C API claims, setup fees or retainers.
- The public gateway homepage is USDT-only. Name USDT (TRC-20) beside the licence price and in
  the visible FAQ and matching FAQPage answer; disclosing the method only at checkout is too late.
  Keep its four identical description copies within 160 characters and include the price, USDT
  payment and keyless demo.
- The homepage source is `landing-aprox/index.html`, copied to `functions/mcp/aprox-assets`.
  `src/landing.js` was the retired prototype and was deleted; do not restore it.
- Checkout copy changes must also update the homepage's visible FAQ and duplicate FAQPage JSON-LD,
  not only page modules. Grep both homepage copies for the old promise before deploying.
- Keep the static homepage meta, Open Graph, Twitter and Product JSON-LD descriptions identical.
  The old "селлеров Wildberries и Ozon" wording survived a visible-copy update in those four fields.
- Derive an alternate-link target from the page's own canonical URL in tests. When
  `PUBLIC_BASE_URL` is overridden, `pageMeta` pages follow it but the static homepage keeps its
  absolute gateway URL; comparing both to the env base failed the homepage discovery test.
- Change a homepage title or description by replacing the shared literal across all fields; the
  Product JSON-LD key order differs, so a multi-field hunk with that long line fails to match.
- Public pages use the FinContext MCP brand only. `aprox` survives in internal paths and the
  `aproxTrack` global, not in visible copy, titles or metadata.
- `/connect` is the public Cline/Streamable HTTP guide. Keep its demo URL, JSON shape and Pro-key
  header aligned with `llms-install.md`; it may promise only the two open and two Pro tools.
- `/tochka` and `/moysklad` describe only the read-only reads implemented in their connectors:
  accounts, balances and statements for Tochka, and `paymentin`/`paymentout` for MoySklad. The
  latter is accounting data, not a bank balance. Do not imply payment initiation or partnership.
- Never present missing data as a confirmed zero or absence. Empty `get_cash_position` must add a
  no-data warning, and empty `check_payment` must say `not_found` does not confirm a missing payment.
- Keep dynamic HTML and JSON responses non-cacheable. `HTML_HEADERS` and `JSON_HEADERS` carry
  `Cache-Control: no-store`; never expose a licence key or MCP data through a cacheable helper.
- Server-rendered public content pages share `pageMeta`; pass the exact page title so canonical,
  description, Open Graph and Twitter metadata stay in sync.
- Keep calculator amount inputs at `step=1` and accept whole rubles in query results. The old
  `step=1000` rejected ordinary amounts such as 60,500 ₽. Derive test expectations from the
  formula: a zero payout can still leave a gap when the delay exceeds the balance.
- Generate the calculator FAQ's price answer from the configured annual, monthly and trial prices and days.
  Feed that same list to the visible `<details>` and FAQPage JSON-LD; update its count and
  positional indices when inserting a question. Keep the credit-line exclusion and reserve-account
  caveat in README and `/llms.txt` too; tests cover all three surfaces.
- When replacing shared visible copy, link destinations or result markup, grep tests for the old
  literal and for path arrays/templates in the same change. The calculator result is one string
  used by server and client; an old hint assertion failed after the copy-link button replaced it.
  A 404 test built its expected href from `['/buy']`, survived a literal `href="/buy"` search and
  failed only in the full gate after the destination changed.
- When migrating a hostname, grep separately for the full hostname and its unique suffix. A test
  that asserted only the gateway suffix survived the full-hostname replacement and failed later.
- Bump `SITEMAP_LASTMOD` when public page content changes; every sitemap URL emits that date as
  `<lastmod>`. The constant lives in `functions/mcp/index.js` (not under `src`); update the literal
  assertion in `test/landing-aprox.test.js` with it.
- When bumping a guide's `dateModified`, update both the JSON-LD date assertion and the literal
  `article:modified_time` Open Graph assertion. `pageMeta` derives both from the same date; a test
  that already checks JSON-LD can still fail later in the full gate on the literal meta tag.
  Also move the matching `modified` value in `src/feed.js` and the fixed date in the `test/seo.test.js`
  table. If that becomes the newest feed date, update the literal `lastBuildDate` in
  `test/feed.test.js` and bump `SITEMAP_LASTMOD` plus its assertion.
- Set `PUBLIC_BASE_URL=https://fincontext.oleg-sidorkin.ru` when crawling the local handler. Without it the sitemap `<loc>` values are relative, so an absolute-URL regex finds zero pages; treat zero discovered URLs as a failed crawl, not a passing link check.
- Use Cline's documented `type: "streamableHttp"` in client JSON; do not rely on an undocumented
  `http` alias. Keep the licence-page config, `llms-install.md` and the `docs/DEPLOY.md` example aligned.
- Hosted `/mcp` returns an empty cash position and only the two open tools. Point every public demo
  manifest, skill and example at `/demo/mcp`, including `server.json`, `gemini-extension.json`,
  `.mcp.json`, `mcp.json`, `lhm.plugin.json`, the skill and `/.well-known/mcp.json`.
- Both `POST /demo` and `POST /demo/mcp` must pass results through `demoNote`. Copyable browser
  output needs the same `demo: true` and leading `DEMO:` warning as MCP output.
- The Audit PDMM landing source is `landing-pdmm/`; `functions/mcp/pdmm-assets/` is its deployed
  copy. Keep them identical. Its `tokens.css`, `fonts.css`, `components.css` and `fonts/` are
  vendored from `../design-system`; refresh `tokens.css` and `components.css` from `dist/` when
  upstream changes.
- Before tightening a CSP, enumerate every external stylesheet, font and script in all served
  HTML, including `landing-aprox/index.html`. Exercise every page in Chrome and collect `Log.entryAdded`
  CSP violations. A style-src that omitted Google Fonts blocked the homepage stylesheet; allow
  `fonts.googleapis.com` in style-src and `fonts.gstatic.com` in font-src.
- Never pass a bash grep regex containing an apostrophe. Use the grep tool or a Node heredoc
  instead; a later retry after the first quote rule still produced `unexpected EOF`.
- In a shell polling loop, exit Node with a number (`process.exit(ok ? 0 : 1)`). Passing a
  boolean throws `ERR_INVALID_ARG_TYPE`, so the loop can sleep until it times out.
- In `node -e`, the first positional argument after the script is `process.argv[1]`, not `[2]`;
  pass a label as a second argument or index `[1]`.
- Under Node 26, a `node <<'NODE'` heredoc that mixes `require` with top-level `await` exits 1
  with `ERR_AMBIGUOUS_MODULE_SYNTAX`. Wrap the body in an async IIFE, then retry; do not send the
  same bare heredoc twice.
- Do not call `rg` in bash here; it is not installed. Use the grep tool for repository searches.
- When a new public-page link is added, bump an anchor-count assertion only if that link matches the
  assertion's regex. The `/connect` funnel regex counts `/buy`, `/demo` and `/support` only, so the
  new tracked `/prompts` link correctly left its count at 4; changing it to 5 failed the suite.
- In live link-audit scripts, decode `&amp;` in extracted hrefs before fetching them. Raw escaped
  `/demo?from=buy&amp;plan=trial` returned HTTP 400, while the browser-parsed
  `/demo?from=buy&plan=trial` returned HTTP 200. Do not report escaped regex text as a broken link.

## Support

- The customer form `GET /support` posts to `POST /support` and stores a ticket in the `tickets`
  Document API table. Admin routes: `GET /support/tickets?token=<visits_token>` (add `&status=new`)
  and `POST /support/tickets` with `{id, status, answer}`; the token is `VISITS_TOKEN`. The raw
  gateway `/support/tickets` URL returns HTTP 301 to the canonical host; use the canonical URL or
  pass `curl -L`, otherwise the response body is not JSON.
- Label the support email `Email для связи`, not for an answer: the deployment cannot send mail.
  Tell the buyer the answer appears on the support status page instead.
- The form links after submit to `/support?ticket=<uuid>`, the buyer-facing answer view. Load only
  that ticket with `GetItem`, show its message/status/answer but never email, and keep `no-store`,
  `no-referrer`, `noindex` and no tracker on the bearer page. Do not replace it with a full scan.
  Remember only the last ticket UUID in localStorage and offer to reopen it, with the privacy notice
  naming that storage. An unanswered new ticket page meta-refreshes every 30 seconds; an answered
  or closed page must not refresh automatically.
- A daily 10:00 MSK scheduled task reads new tickets, fixes and deploys, files GitHub issues in
  `alterfo/fincontext-mcp`, and writes the answer back to the ticket.
- Do not wrap a quoted heredoc in `$(...)` to load `VISITS_TOKEN`; bash returned `unexpected EOF`.
  Parse tfvars and call curl from one Node heredoc via `execFileSync` arguments without printing
  the token, then print only ticket counts.

## Analytics

- The visit counter is self-hosted in the same Cloud Function and YDB as the leads. No third-party
  analytics account. Use the existing `/t` endpoint and `visits` table; do not add Yandex Metrika.
- Every link on a public server-rendered page to `/buy`, `/demo`, `/calculator`, `/connect`,
  `/tochka`, `/moysklad`, `/support` or `/privacy` must carry `data-track`; the analytics test
  checks every matching anchor.
- Instrument checkout actions with `window.aproxTrack` or `data-track`; never include the buyer
  email or licence key in an event payload.
- Validate `/t` payloads before `recordVisit`: malformed JSON, arrays and objects without a non-empty
  `t` or `p` return 204 without writing. Treating an invalid body as `{}` stored empty page events
  that inflated pageviews; `parseVisitPayload` guards this and has a regression test.
- Keep the plan-specific checkout hooks: `buy_view_<plan>` and `buy_submit_<plan>` alongside the
  legacy `buy_submit`, and `buy_switch_plan_<destination>` on plan links. The `/t` endpoint accepts
  these names; the 40-character event limit keeps every current plan suffix.
- Plan-specific `buy_view_<plan>` tracking landed in `e2d24d5` at 2026-12-19 00:50Z. The two
  `/buy` pageviews on 17 December 22:32Z and 18 December 08:12Z predate it; their missing
  `buy_view` events are not evidence the hook is broken.
- When moving an existing CTA earlier, keep its `data-track` value so before/after clicks remain
  comparable, and test that the link occurs once before the explanatory headings.
- When intercepting tracker beacons with CDP Fetch, use the exact `/t` URL pattern. `/t*` also
  matches `/tracker.js`, so the tracker never loads and its events look missing. Verify the
  `page` event and expected `buy_view_<plan>` arrive before judging a checkout script.
- When inspecting visit rows, project to `ts`, `event`, `path`, `source`, and `referrer` only.
  Never print the `visitor` hash or the row `id`.
- Keep the order-specific `/license?order=` link visible and copyable on `/pay`; the live
  environment can lack `LEAD_NOTIFY_FROM`, so the saved order link is an email-independent recovery path.
- Headless-browser checks on the live site execute `/tracker.js` and add visit rows. Block it in
  CDP. If not blocked, delete only the distinct visitor groups matching the run's time window and
  path/event shape, re-read stats, and never present those rows as external visits.
- IndexNow HTTP 200 is acceptance, not indexing. When search `site:` queries find no own pages,
  check robots/sitemap/crawler responses and resubmit the sitemap, but do not attribute reach to
  offer edits. Measure indexed pages and attributable `/stats` sources after several days.
- `/feed.xml` advertises `https://pubsubhubbub.appspot.com/` as its WebSub hub. After a feed
  change, wait for the canonical feed to serve it, then POST `hub.mode=publish` with that feed URL
  to the hub. HTTP 204 is acceptance, not proof of a hub fetch, indexing or traffic.
- `FEED_ARTICLES` includes `/about` and `/prompts`, which do not emit Article `dateModified`.
  Compute `lastBuildDate` from `modified || published`, and assert `dateModified` only for pages
  that declare it.
- For a 390px layout check, use CDP `Emulation.setDeviceMetricsOverride` and require
  `document.documentElement.scrollWidth === document.documentElement.clientWidth` and
  `clientWidth === 390`. Mobile emulation can expand `innerWidth` to an overflowing layout width,
  so comparing to `innerWidth` alone hid a 679px demo overflow with `clientWidth` still 390.
  Chrome `--window-size=390` can crop a wider viewport; a table with horizontal scroll inside
  `.table-wrap` is still page-safe. A document `scrollWidth` overshoot can come from text that
  overflows inside an in-bounds box: check `el.scrollWidth > el.clientWidth` on leaf text elements too.
- Put a class or id on the FAQ `<section>` before writing scoped `details` CSS; do not use the
  heading's id as a parent selector. Keep `aria-labelledby` pointing to the heading. A live CDP
  query found zero details because `#demo-faq` was only the `h2`, so the answer styles never applied.
- If `Runtime.evaluate` returns no string value, print the whole CDP response and read
  `exceptionDetails` before retrying. A null selector exception looked like `undefined` for several
  runs; the error would have pointed to the wrong FAQ element immediately.
- On `/calculator`, the `*_result` CTAs enter the DOM only after a valid submit; before that they are
  only text inside the page script. In a CDP check either inspect the footer CTAs first or click
  `#example` and then assert the result CTAs. A post-navigation query for a result CTA returned
  null even though the source HTML contained it.
- Before committing or deploying any `/buy` copy or plan-card change, measure the submit button
  bottom in a 390x844 viewport for default, monthly, and `?renew=` variants; each must stay at or
  above 844px. The monthly chooser pushed it to 898px; a separate renewal note pushed it to 916px.
  A width-only check missed both regressions. In round 218 the email hint passed default-only but
  pushed `?renew=` to 861px; the variant check caught it before the round ended. The button label
  can stay one line while an extra wrapped line in the USDT instructions pushes it below the fold.
- Before a CDP clipboard-button check, call `Page.bringToFront` and
  `Emulation.setFocusEmulationEnabled`. With only granted permissions the headless write still failed
  `NotAllowedError` and the fallback showed the copy error.
- The paid licence page offers a client-side `.ics` renewal reminder. Keep it local, derive its
  date from the signed expiry, and do not describe it as an email reminder.
- The USDT pay page polls `/crypto/status` every 30 seconds, when it becomes visible, and on a
  persisted `pageshow` after a back-forward cache restore. The pending crypto licence page polls
  every 15 seconds and likewise. Both redirect or reload when paid; keep the copy aligned.
- Render the buy page's USDT steps only when `paymentNote` names USDT, so a YooKassa deployment
  does not show crypto wallet instructions.
- Keep all three manual plans: annual `license_price`/`license_days`, monthly
  `license_monthly_price`/`license_monthly_days` (30 days; `/buy?plan=monthly`) and trial
  `license_trial_price`/`license_trial_days` (14 days; `/buy?plan=trial`). Store `plan` and `days`
  on the order, issue and renew from `order.days`, and never accept price or days from the request.
  Show all offers in the homepage Product JSON-LD and give each plan a direct tracked link in every
  purchase area; a prose mention still sends CTAs to annual. A fresh `/buy` without a plan defaults
  to trial when configured; `/buy?renew=...` without a plan stays annual. Show all plans as a
  visible three-card chooser above payment. Homepage paid CTAs and every organic
  guide page put the trial first, then monthly and annual. The default `/calculator` and `/demo`
  results are trial-first; explicit `?plan=annual` keeps annual first on either page. Footer
  purchase links on privacy, support and the 404 page use bare `/buy` and inherit the
  trial-first default. `README.md` and `llms-install.md` list trial, then monthly, then annual.
  An annual-only link must name only the annual price and explicitly target `/buy?plan=annual`,
  including the dynamic demo and calculator annual hrefs. Do not reuse `proOfferText`'s mixed
  multi-plan phrase on an annual link. Keep the monthly price in `proMonthlyLink`.
- A new plan also changes FAQ answers that enumerate periods. Search for phrases such as
  «на год или на месяц», not only price literals and CTA links. The 14-day launch left the buy FAQ
  describing a two-term licence until the next round caught it.
- Search and social descriptions have their own offer builder. When adding a plan, feed its price
  and days into `metaOfferText`; `proOfferText` and the visible chooser do not update `/buy` metadata
  automatically. Assert the entry price and the 160-character limit on `/` and every `/buy` variant.
- Check `licenseEmailConfigured` and `var.lead_notify_from` before copy says email delivers the
  key. The current deployment has the sender empty: label the field `Email для связи по заказу`,
  and let the post-payment page deliver the key. Keep the email hint one line
  (`Без рекламных рассылок.`); an extra line pushed the 390x844 submit button from 840–841 to 857+.
  Call the field optional on the USDT checkout and accept an empty email in `handleBuy`. An order
  with no email must still get its pay link and licence, and must skip email delivery and renewal
  reminders. YooKassa checkout still requires a valid email. Mark the label `необязательно` only
  for USDT and keep the field required for YooKassa. Keep the USDT recovery FAQ email-independent
  too: if the order link is gone, ask for the transfer date, exact amount and sending wallet, not
  the order email. The answer appears on the support status page.
- Compute a renewal from its chain root: root licence expiry plus the stored `days` of every other
  paid order in the same `renewal_of` tree. Do not trust only the named prior or a child's expiry.
  Persist the paid marker before the scan so concurrent paid renewals both count, and exclude the
  current order so a duplicate confirmation cannot count it twice. Test concurrent renewals and a
  stale pending snapshot; recover paid orders that lack a licence on request paths and let the
  timer repair them before scanning pending USDT transfers.
- Long inline code or URLs can widen a 390px page even when `pre` blocks scroll internally. Apply
  `overflow-wrap: anywhere` to inline `code` and re-run the CDP check after adding code samples.

## Distribution log

- After several growth rounds bring no new visitor or order, stop shipping micro-tweaks. State one
  channel or offer decision and its next action; another hypothesis is not a decision. The owner
  called out twenty hypothesis-only rounds on 2026-12-19. When he says money is running out, stop
  treating indexing or site polish as the plan; lead with one direct paid offer and a concrete
  next reachable buyer.
- Before editing or committing after a wait, re-read `git log -1`, `git status` and the active
  scheduled-session projection. A scheduled session can resume mid-cycle and commit: `c7e380a`
  appeared after the last observed head without a new main-session turn.
- Never schedule a recurring FinContext cycle with target `new`: each occurrence creates a new DSH
  session. The 15-minute schedule on 2026-12-19 produced a session per run until the owner objected.
  Use a fixed target session or `new_once`, and pause the schedule when the owner objects.
- Read `/stats` through `terraform output -raw visits_stats_url` in `infra/`; a bare
  `/stats?days=30` returns 403. The total field is `uniques` (plural), and the JSON `events` field
  is a map of counts, not a list.
- Take a `docs/DISTRIBUTION.md` heading timestamp from the `date -u` output, not from memory; a
  guessed time needed an amend twice.
- Append a new `docs/DISTRIBUTION.md` entry at EOF with `*** End of File`, not a body bullet.
  The repeated traffic bullet matched an older round in rounds 117, 132 and 143. After editing,
  require the new heading's line number to exceed the previous section heading and appear last.
- Copy commit hashes, function version ids, IndexNow keys and other opaque ids directly from tool
  output or the config that serves them. A retyped IndexNow key returned 404, and a retyped commit
  id and made-up duration were caught only in the pre-commit diff check.
- GitHub raw URLs can keep serving the old file after a push. Compare the remote branch commit and
  fetch the file through the GitHub contents API before concluding the commit failed.
- A Yandex deployment does not publish source. After a code or docs commit, compare the default
  remote branch with HEAD, push when behind, and wait for the push-triggered CI run to finish.
  On 20 December the public default branch was 17 commits behind local HEAD until it was pushed.
- Before opening a catalogue PR, search `gh search prs --author alterfo --state open` for an
  existing submission. Redirect the source review to the PR's actual `head.repo.full_name` and
  `head.ref`; the fork may have a custom name such as `awesome-mcp-servers-punkpeye`.
- When correcting an existing catalogue PR, inspect its patch, description and existing author
  comments for every endpoint. The awesome-remote-mcp-servers #8918 entry, body and an author
  comment still named the retired raw gateway; the entry also advertised `/mcp`, which serves only
  two open tools with empty data. With owner approval, replace those with the canonical site and
  `/demo/mcp`, describe that endpoint as a frozen keyless demo, and keep the connector badge and
  website backlink.
- Glama's quality grade needs a successful Dockerfile test and a published release in admin, not
  only a live connector. Start the stdio server with `mcp-proxy -- node scripts/stdio-server.js`;
  `tsx` is not installed and `src/mcp.js` only exports. After a successful test, use that test's
  Make Release instead of starting another build. A stale test tab can stay on `Testing` after
  success, so check a fresh admin tab's Recent Tests. The form may revert to the old command, so
  reset it before each build. Admin actions require explicit owner permission.
- The GitHub repository description is another public plan surface, not only the README. A trial
  launch can leave its card on the old annual-only price. Check and update it with
  `gh repo edit`; verify the public HTML no longer contains the old description.
- mcpservers.org rejects a bare curl with HTTP 403; read its listing in the owner Chrome. Its
  `請求更新` button becomes `已請求` after a refresh request. That is only transient UI state:
  reloads still served the legacy `/mcp` command, and navigating back reset the button without a
  listing change.
- From this clone, `gh pr view 'owner/repo#N'` is parsed as a branch and fails. Pass the full PR URL
  (or `--repo owner/repo N`) when checking the two external catalogue PRs.
- The two founder Habr articles ([1121634](https://habr.com/ru/articles/1121634/),
  [1121640](https://habr.com/ru/articles/1121640/)) were updated on 2026-12-19 with the current
  trial/monthly/annual offer, USDT public checkout and self-hosted YooKassa. Editing them needs the
  owner's Habr account and explicit permission; do not post a comment. Both also use the canonical
  `fincontext.oleg-sidorkin.ru` links; the pre-migration text still had the raw gateway hostname.
- Habr's article editor Save button opens a confirmation dialog. No publish request is sent until
  clicking `Опубликовать`; check the current accessibility tree for that dialog before diagnosing
  validation failure. To rewrite the body, decode the textarea value, replace the full text with
  `setValue`, type one temporary character then Backspace, and compare the decoded textarea before
  saving. Opening docked Chrome DevTools shrinks the editor page viewport.
- The Habr body's accessibility value is not valid JSON as emitted: it escapes single quotes as
  `\'` and ends before ` placeholder="Текст публикации"`. Slice between ` = "` and that placeholder,
  replace `\'` with `'`, then parse. After focusing, `selectText(... cursor_after)` raised
  `SELECTION_CHANGED`; instead re-apply `setValue`, type one space and Backspace, and compare the
  whole decoded body again.
- After a Habr save returns to the article, its public HTML can briefly serve the previous text.
  Reload the owner browser and re-fetch the canonical URL after a few seconds before concluding the
  edit failed or saving again.
- The vc.ru editor is Editor.js with one contenteditable AXTextArea per paragraph. An AX `setValue`
  changes only the DOM: Save can show «Пост сохранен» while the original article remains. Click the
  paragraph, select its literal text, type with real keyboard input, press Tab to blur, then click
  `Сохранить` and verify the public HTML. Edit mode is the article's three-dot menu, `Редактировать`.
  `selectText` can raise `SELECTION_CHANGED` while still leaving the requested `selectedText`; re-read
  the tree before retyping. Typed URLs persist as plain text, not `<a href>` anchors. Cmd+K focuses
  Chrome's address bar, not an editor link dialog.
- In the Hashnode editor the top `Update` opens Post settings; only its second `Update` submits.
  A long `typeText` into the Markdown textarea interleaved characters. Replace the entire body with
  `setValue`, type one temporary character then Backspace, verify the textarea, then confirm both
  Update buttons. After `setValue`, the AX textarea line gains `focused`; locate it by its Markdown
  placeholder rather than an exact `expanded=false` prefix. Allow several seconds for Post settings
  to appear after the first Update before retrying. After the `Article updated` toast, public HTML
  can lag briefly: re-fetch after several seconds before concluding the edit failed. Our dev.to,
  vc.ru and Hashnode copies were corrected on 2026-12-20.
- Third-party syndications of those posts still repeat the annual-only price (phu.lt and Hamidun
  News). They are not our controlled pages; record the mismatch, not change our offer to match it.
- Give the GitHub repository-card Website URL `utm_source=github`. GitHub outbound links can omit
  the referrer, so without the parameter those landing visits appear as direct traffic. Put the
  same source on every navigational public-site link in `README.md` and `llms-install.md`; leave
  `/demo/mcp` endpoint examples and MCP JSON unchanged. In a link-coverage assertion, stop the URL
  match at backticks too: an inline-code `/demo/mcp` example otherwise includes a trailing backtick
  and fails the page-link check.
- Do not mark the revenue goal blocked solely because account distribution is paused. The owner
  expects useful work to continue; his «давай делай мне деньги» was a direct resume. Call
  `update_goal` with `resume`, but do not treat that vague phrase as channel-specific permission.
- Owner decision 2026-12-18: keep the public checkout USDT-only. Do not ask again to add YooKassa
  credentials or treat their absence as a pending blocker. Keep optional YooKassa code for
  self-hosted deployments, but focus site work on USDT conversion.
- Owner decision 2026-12-19: the Pro licence covers one company and one deployed FinContext MCP
  instance. Another company or a second instance needs a separate licence. State this on every
  buyer-facing licence explanation, including the `/buy` and `/about` FAQs and the issued-key page.
- Owner decision 2026-12-19: add a 14-day paid trial for 1 900 ₽. It includes the same Pro tools,
  is a one-off payment without auto-renewal, and leaves the 30-day and annual plans in place.
- Owner decision 2026-12-20: leave `/buy` without a published seller status, INN or refund
  policy. When asked, the owner chose «Оставить /buy как есть». Do not ask again or invent these
  details.
- Build the IndexNow payload after saving and parsing the sitemap, and check its URL count before
  posting. A leftover Node prelude read the not-yet-saved sitemap and printed ENOENT; the later
  script overwrote the file and the posts still returned 200.
- The deployment guide wraps the IndexNow key path between `GET` and `/...txt`. Match `GET\s+\/`
  when extracting it from Markdown; a literal single space fails with `key file not found`.
- If `yandex.com/indexnow` returns curl 92 `HTTP/2 stream ... INTERNAL_ERROR`, retry with
  `--http1.1`; it returned 200 after `api.indexnow.org` and `www.bing.com/indexnow` had succeeded.
- Owner decision 2026-12-18: use `fincontext.oleg-sidorkin.ru`, a subdomain of the existing
  `oleg-sidorkin.ru` zone at REG.RU. Do not create accounts; use the owner's signed-in browser
  when authorized. Keep the raw API Gateway domain working as an alias.
- Plain `yc certificate-manager certificate get` omits the challenge list; add `--full` to see
  both the CNAME and TXT challenges. With `DNS_CNAME`, add only the CNAME; adding TXT too breaks
  validation. The check can take hours to days, and REG.RU can publish the saved record several
  minutes later. Verify its authoritative nameserver and a public resolver before treating the
  record as missing. The macOS system resolver can still return NXDOMAIN after dig sees the
  record; use curl `--resolve` to test HTTPS in the meantime.
- Publish to @jfyi_ps only after explicit owner authorization for that post. Telegram Desktop has
  two logged-in accounts: `Alterfo` is a channel subscriber without a composer, while
  `Oleg Sidorkin` owns it. Switch accounts from the main menu and confirm the `Broadcast a
  message...` field appears. Before replacing its text, save the existing draft verbatim,
  including U+2028 separators, then restore it after sending and verify it survives a chat switch.
  Use `utm_source=jfyi_ps` on the site link and check the public `https://t.me/s/jfyi_ps` page for
  the exact post text and message id after sending.
- Owner decision 2026-12-18 after message 160: do not publish, pin, comment or repost anything
  further in @jfyi_ps. Leave channel distribution to the owner and do not ask again.
- Before partner outreach, check every recipient domain has MX. The official MoySklad catalog
  listed `info@mspervayaliniya.ru` even though the domain had an A record but no MX and HTTPS was
  refused; Postbox returned Bounce. A directory profile is not proof the mailbox works. Record the
  bounce and do not retry without owner permission.
- Sending from the project Postbox identity uses `/v2/email/outbound-emails` JSON
  `{FromEmailAddress,Destination:{ToAddresses},Content:{Raw:{Data}}}` with SigV4 service `ses`,
  not the legacy form request that returned HTTP 404. `src/leads.js` now sends this shape. Postbox
  `Delivery` means the recipient mail server accepted; it is not proof of Inbox placement. Gmail put an SPF/DKIM/DMARC-passing test in Spam
  as a lookalike. Judge authentication from raw headers and placement separately. Use the root
  `hello@oleg-sidorkin.ru` Reply-To alias because the sending subdomain is a CNAME and has no MX.
- A Postbox `Delivery` snapshot is not final. A `Complaint` is a hard opt-out: add the contact to
  `~/.agents/fincontext-outreach/suppression-2026-12-30.json`, never email them again, and pause
  further outreach while statuses settle. On 30 December, 18 follow-ups showed 18 Delivery at
  08:16Z, then one of them was a Complaint at 08:25Z.
- `docs/DISTRIBUTION.md` is English-only and has no Russian twin. Do not add one or assume one
  exists; an earlier `wc docs/DISTRIBUTION.ru.md` failed after a handoff mentioned a twin.

## YDB Document API tables

- `yandex_ydb_table` creates a column table; the Document API rejects it with `Unsupported API
  version`. Create document tables with DynamoDB `CreateTable` (see `docs/DEPLOY.md`); only key
  attributes go in `AttributeDefinitions`. The `leads`, `visits` and `orders` tables are document
  tables.
- `saveOrder` writes only whitelisted `orderItem` fields. Add every new order marker there and to
  the `decodeItem(orderItem(...))` round-trip test; otherwise persistence silently drops it.
- Local terraform: in a fresh shell, prefix the command with `YC_TOKEN=$(yc iam create-token)` or export it first. The provider has no token in config, so a plain `terraform apply` fails with `one of 'token' or 'service_account_key_file' should be specified`. Then
  set `HTTPS_PROXY=socks5h://127.0.0.1:3333` for `terraform init` and `npm test`, but not for
  `terraform plan` or `apply`: the Yandex provider's gRPC fails through the SOCKS proxy with
  `endpointsResolver ... unexpected EOF`. Without the proxy the optional terraform validate test
  fails at init; targeted runs of `test/infra.test.js` need the proxy too. If `registry.terraform.io`
  answers 404 with `x-amzn-waf-reason: geo`, point a temporary `TF_CLI_CONFIG_FILE` at a
  `filesystem_mirror` over `infra/.terraform/providers`; init then uses the existing cache without
  editing `versions.tf`. Run `terraform fmt` on an edited `infra/terraform.tfvars`; the gate's
  `fmt -check` includes it.
- For read-only order or visit scans, map the tfvars value `yc_static_key_secret` to
  `YC_STATIC_KEY_SECRET`; do not invent `YC_STATIC_ACCESS_KEY`. Check exact tfvars key names first:
  a wrong mapping authenticates as a garbage signature and YDB returns 403 `signature is invalid`.
  Load tfvars secret values with quoted-field `awk` into shell variables and never echo the
  assignment lines; an earlier name-only `grep` still printed the full values to the terminal.
  Do not read these via `terraform console`: it returns `(sensitive value)`, which also leads to
  YDB `AccessDeniedException`. Parse the quoted tfvars value directly instead.
- Read-only scans also work with `Authorization: Bearer $(yc iam create-token)` against the
  database Document API endpoint with `X-Amz-Target: DynamoDB_20120810.Scan`, `TableName` inside
  the JSON body. This `yc` has no working `yc ydb ... query` and hangs; appending `/orders` to the
  endpoint returns `ResourceNotFound` for a database named `.../orders`.
- Direct `signRequest` calls require `now: new Date()`; omitting it throws
  `Cannot read properties of undefined (reading 'toISOString')` inside `amzDate`.
- Each bash call is a fresh shell, including for inline audit scripts. Re-read variables such as
  `sid` in the same command. Pass a YDB endpoint as a command prefix such as
  `LEADS_ENDPOINT=$(terraform ... ) node ...`; an earlier assignment is not visible.
  Do not put the same variable in two prefixes: the second expands before the first assigns, so
  `DOMAIN=$(terraform ... ) DOMAIN="$DOMAIN" node ...` became `https:///`. Assign it first on its
  own line, then pass the value to the child.
- Payment configuration uses exact keys `crypto_usdt_address`, optional `crypto_trongrid_api_key`,
  `yookassa_shop_id` and `yookassa_secret_key`. A shortened name returns empty and falsely looks
  unconfigured; both payment providers are optional and presence checks must mask values.
- USDT confirmation matches one exact incoming transfer amount. Tell buyers on `/pay` and in the
  buy FAQ that the network fee is paid on top and the transfer must be one transaction; a
  fee-short or split payment never matches.
- To check whether the wallet missed a USDT payment, query TronGrid's
  `/v1/accounts/<address>/transactions/trc20` for the USDT contract and `/transactions`. A valid
  TRON address can return `data:[]` from `/v1/accounts`; `/wallet/validateaddress` proves its
  format. Do not infer an invalid wallet from an empty account response.
- Allocate new USDT quotes from the full 990000 micro-unit suffix space and skip every quoted
  amount already pending. Do not restore the old two-decimal suffix or `cryptoAmount` helper;
  concurrent `/buy` requests can scan before either saves and choose the same amount.
- After changing a payment helper or its numeric range, grep docs for the old helper name and
  limit and update the operational description. DEPLOY still described the removed 99-cent fallback
  a round after the six-decimal allocation shipped.

## Yandex Cloud Function deploys

- For `yc` output use `--format json > file`; `-o` is not supported. `yc serverless trigger list`
  returns `.rule` as an object, so print only name/status or inspect keys before using `@tsv`.
- Exercise the deployed scheduled crypto scan without waiting for cron by invoking the function with
  `--data '{"messages":["..."]}'`. The timer branch requires `messages` without `httpMethod` and
  returns pending/paid/repaired counts. Do not treat a Cloud Logging `Unavailable` response as
  evidence that an ACTIVE trigger is broken; it prevents a log-based claim, not the invoke check.
- A direct `yc serverless function invoke ... --format json` returns the envelope `{statusCode,
  headers, body}` with `body` as a JSON string. Decode `body` before reading `ok`, `pending`,
  `paid` or `repaired`; printing only top-level fields shows `{}` and can look like an empty scan.
- Yandex function version lists use `created_at`, not `createdAt`; filtering `status=ACTIVE`
  includes many old versions. Select the version tagged `$latest` as the deployed one. Some entries
  omit `tags`; use `select((.tags // []) | index("$latest"))` instead of indexing `.tags` directly.
- `scripts/package-functions.js` stages `src`, explicit assets and explicit runtime packages, not all
  of `node_modules`. A new runtime `require` must be copied into the zip and covered by
  `test/package-functions.test.js`; Jest resolves workspace packages and cannot catch a bundle gap.
- Cloud Function env values cannot hold newlines. Base64-encode multiline secrets in Terraform
  (`base64encode(var.license_private_key)`) and decode them in code; a newline fails with
  `Illegal value of environment variable with key [...]`.
- The Yandex provider prints `Failed to create version` as a warning and still reports
  `Apply complete`. Treat `Error while requesting API to create version` as a failed deploy: fix it,
  re-apply and verify the live endpoint.
- Each `npm run build` rewrites the function archives and changes Terraform's `user_hash` even
  without source edits. Run the last build before the final `terraform apply`; a later build leaves
  pending function versions. Check `terraform plan` and apply again when needed.
- The API Gateway can keep serving the previous HTML for more than 2 minutes after `Apply complete`.
  Re-poll the live URL (or `yc serverless function invoke fincontext-mcp --data '{"httpMethod":"GET","path":"/"}'`)
  before concluding the deploy failed. Re-poll each query variant separately: new `/buy` did not
  imply new `/buy?plan=monthly`, whose old cached page lacked the new JSON-LD. A plain curl can see
  new HTML while a no-query Chrome load still gets the old page; use `?v=<commit>` for the DOM check
  and confirm the new marker exists before measuring it.
- A cache-busted `/sitemap.xml?...` can serve the new `<lastmod>` before the canonical no-query URL.
  Wait for the no-query URL before submitting IndexNow, because crawlers fetch that canonical URL.
- When polling for changed FAQPage JSON-LD, parse the JSON or match a complete serialized section.
  A needle spanning adjacent question `name` fields omits each `acceptedAnswer`, so all four
  variants showed `old` after they already served the new order. Fix the predicate before waiting.
- API Gateway routes only methods declared in `infra/openapi.yaml.tftpl`. A new function method
  returns 405, and a new path returns 404, until the gateway spec gets that path and method and is
  applied separately. `test/infra.test.js` checks every literal handler path against OpenAPI.
  `HEAD` needs both a handler mapping and an explicit `head` operation: the function-only deploy
  still returned 405 until 38 public `head` operations were declared. Keep order, payment, metrics
  and ticket routes out of the allowlist and assert both their 405 and the operation count.
- Yandex API Gateway v0.1 sets `event.path` to the OpenAPI route template (`/{url+}` for the
  catch-all) and `event.url` to the actual request path. Prefer `event.url` and reproduce that
  two-field event shape in catch-all tests; using `event.path` redirected legacy `/demo/mcp` to
  the literal `/{url+}` and a 404.

## Search-engine ownership

- Keep both ownership meta tags in `landing-aprox/index.html` and its deployed
  `functions/mcp/aprox-assets/index.html` copy. Google Search Console verified the URL-prefix
  property `https://fincontext.oleg-sidorkin.ru/` with `google-site-verification` token
  `gOmoB2MD5otGYCowu1GKh64v2jjpcbj1R6H817Uwb0Q`; Yandex Webmaster verified the site with
  `yandex-verification` token `4bca214bf505f42c`. Removal can revoke access.
- Google URL Inspection reported the homepage already in the Google index and was asked to
  recrawl it on 20 December. The canonical sitemap was submitted and accepted; Yandex accepted
  the same sitemap and queued all 14 canonical URLs for recrawl. Do not describe the site as
  unindexed solely because an external `site:` query returns no visible results.
- On 21 December Yandex Webmaster's direct crawl-statistics page was available even though the
  dashboard said its data was temporarily unavailable. `Все страницы` explicitly reported
  `0 страниц` and `Нет проиндексированных страниц`. Treat this as Yandex not yet indexing the
  site; a recrawl submission is acceptance, not indexing. The recrawl queue still listed all 14
  URLs as `В очереди` with 136 of 150 daily slots left; the page warns updates are not immediate.
- At the same check, Google reported `/buy`, `/demo` and `/calculator` as not indexed. All three
  were submitted for indexing. Do not extend the homepage's indexed status to the other pages.
- Do not read a Google URL Inspection result or press its request button until the page text
  contains the exact queried URL and its status. The previous result stayed on screen for several
  seconds after Search; acting on it can request the wrong URL and consume the daily quota.
  Google showed `Квота превышена` on 20 December after the batch; do not submit more until it
  resets. After the 08:00Z reset on 21 December, two requests were accepted and the third
  immediately returned `Квота превышена`; stop at the first quota message. In the Russian Sitemaps
  report, `Не получено` means Google could not fetch the sitemap; it is not a pending success.
  Verify a live fetch with URL Inspection, then resubmit
  if the live test succeeds. If the original row still fails, try a query variant of the same
  valid sitemap (for example `/sitemap.xml?retry=1`). GSC accepted it on 21 December and showed
  `Успешно` with 14 discovered pages immediately; the original row still showed `Не получено`.
  Live tests remain available after the indexing quota is exhausted.
- After that successful fetch, the cached URL Inspection for `/buy` still said the URL was
  unknown to Google, with no referring sitemap and no last crawl. The live test independently
  showed scan allowed, fetch successful and indexing allowed. Do not treat the lagging cached
  report as proof of a failed crawl, or the live test as proof of indexing. The cached indexed
  status reads `URL есть в индексе Google`; the live test reads `URL доступен Google`.

## MCP Registry metadata

- A public plan change also reaches the Official Registry record. Update `server.json`'s one-line
  description (100-character limit) to name the entry trial price while keeping `frozen demo` and
  the `/demo/mcp` remote. Assert the price and limit in `test/registry-manifest.test.js`.
- Official Registry search returns every active version. Pick the record whose
  `_meta["io.modelcontextprotocol.registry/official"].isLatest` is true; the first matching
  name can be an older active release. A valid local `server.json` does not prove the registry
  has it: query the live record and require the expected `isLatest`, website and remote. Bump
  `server.json`, `package.json` and `src/mcp.js` together, push the matching `vX.Y.Z` tag to run
  `.github/workflows/publish-mcp.yml` with GitHub OIDC, then verify both live initialize
  `serverInfo.version` values. An expired local publisher token does not block the OIDC path.
  Retire stale records through the manual `deprecate_versions` workflow input, then verify their
  registry metadata says `deprecated` and no longer `isLatest`.

## MoySklad partner research

- Plain `fetch` of `www.moysklad.ru/partners` returns HTTP 200 with a 66×66 GIF anti-bot challenge.
  Read individual partner profiles in headless Chrome after the script renders; the rendered page
  exposes the partner description and public `mailto:`/site links that search snippets omit.
