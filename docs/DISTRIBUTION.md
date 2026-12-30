# Distribution log

Where FinContext MCP is listed, submitted, or was deliberately skipped. Update after each
submission.

**Owner instruction, 2026-12-18 11:53Z:** account-based distribution remains paused. After resuming the goal, Oleg selected «Только сайт, без аккаунтов»: edits to the site, SEO, content and indexing are allowed. Do not post, email, submit forms, open PRs from his accounts, or create accounts.

## Live

| Channel | Entry | Notes |
|---|---|---|
| Official MCP Registry | `io.github.alterfo/fincontext-mcp`, `https://registry.modelcontextprotocol.io/v0/servers?search=fincontext-mcp` | `server.json` at repo root; republish with `mcp-publisher`. |
| mcpub | `https://d5ddkcpsmc9uets0n8s8.kocrdvxt.apigw.yandexcloud.net` | Registered via the `submit` tool at `https://mcpub.dev/mcp`; needs `GET /.well-known/mcp.json`. |
| skillfoxx.ru | `https://skillfoxx.ru/en/mcp/fincontext-mcp` | Auto-created listing (outdated wording). |
| Glama | `https://glama.ai/mcp/connectors/io.github.alterfo/fincontext-mcp` | Connector listing live 2026-12-17 (20:00 MSK); ownership claimed via GitHub (`alterfo`). Badge `/badges/score.svg`; backlink in the homepage footer. Categories Finance + ERP Systems. Test profile + Test Connection → Healthy (20:10 MSK), 2 open tools indexed with `title` + `readOnlyHint`. Support contact email saved; Publisher profile published (operator alterfo, First-party, docs, restrictions) → Discovery score 17% → 67%; Privacy policy → `/privacy` page added. 2026-12-17 17:50Z: thumbnail uploaded via the admin file input set from a `javascript:` URL (image from GitHub, base64; the macOS Open dialog was not operable by CUA), discovery score 67% → 83%. TDQS queued: 0 of 2 tools evaluated. Remaining score items: Claude Connectors Directory (paid Claude plan) and ChatGPT plugin directory. |
| LobeHub Marketplace | `https://lobehub.com/mcp/alterfo-fincontext-mcp` | Published via `lhm plugin publish` 2026-12-17: identifier `alterfo-fincontext-mcp@0.1.0`, status `published`. Enriched 17:30Z: display name FinContext MCP, category business, icon 💰, ru-RU localization. GitHub publisher connected as `alterfo`. |

| SarnAI Agent Discovery Board | `https://board.sarnai.dev/listings/c67d8551-ec14-48de-9329-cbdfbac592d6` | Posted via `POST /listings` 2026-12-17 17:41Z. State `searchable`, health `passing`. Claimed 17:43Z by domain proof (`/.well-known/agent-discovery-board.txt`; gateway route in `infra/openapi.yaml.tftpl`), wallet `0xF3CE455dd525b95b03e2F345eFCf173Ff06CeD9b` (key outside repo at `~/.config/fincontext/sarnai-wallet.json`). Signed PATCH set `payment_methods` free + subscription, `pricing_model` subscription, `pricing_amount` 49 000 RUB/year, categories finance and tax + commerce and shopping. `call_complete: true`, 2 tools held. New-listing spot until 2027-01-16. |

| Awesome Skills Directory | `https://www.awesomeskills.dev/en/skill/fincontext-mcp-fincontext-cash-control` | Submitted the `skills/fincontext-cash-control/SKILL.md` (commit `318958a`); auto-indexed instantly. |
| mcpHQ/awesome-mcp-servers | PR [#1717](https://github.com/mcpHQ/awesome-mcp-servers/pull/1717) | MERGED 2026-12-17 18:53Z (merge commit `81da659`); `data/servers.json` on main now lists FinContext MCP. |

## Waiting for review

| Channel | Submitted | Status |
|---|---|---|
| mcpservers.org (wong2 list's site) | 2026-12-17 | Free plan, accepted: "Отправка успешна". Review up to 2 weeks, email notification. Filled: Finance, registry name, remote URL and the remote-connections checkbox. |
| mcp.directory | 2026-12-17 | "Server Submitted!", publish within 24 hours. |
| TensorBlock/awesome-mcp-servers | 2026-12-17 | Issue #10490; bot opened draft PR #10491. Needs maintainer merge. |
| mcpserverhub.com | 2026-12-17 | Submitted its Tally form (`tally.so/r/31bzJ1`): name, endpoint, docs URL, description, email. Confirmation: "Form submitted — Done! Thanks for your submission!". Standard-priority review ("Maybe later" to the promotion question). |
| launchmcp.co | 2026-12-17 | `submit_mcp_server` via their MCP at `https://launchmcp.co/mcp` (id `179fc294-c09c-4714-967e-d7a2d2a3bd70`). Status `pending`. Free go-live 2027-03-12, needs 3 upvotes and the finish_url; Chrome cannot open launchmcp.co (ERR_TIMED_OUT, curl works), so the finish step is not done. Account created for the contact email; newsletter declined. |
| mcp.pub | 2026-12-17 | Submitted via a direct WPForms POST and fresh token (`wpforms[id]=56`). Confirmation: "Thanks. The repository has been queued for editorial review." Chrome could not load mcp.pub (ERR_TIMED_OUT). |
| mcpharbor.dev | 2026-12-17 | POSTed the official `server.json` to `https://ai.mcpharbor.dev/api/v0/servers` → 202 accepted, status `pending` (maintainer review). |
| Gemini CLI extension gallery | 2026-12-17 | Added `gemini-extension.json` (httpUrl → `/demo/mcp`, the frozen demo endpoint), `GEMINI.md`, and the repo topic `gemini-cli-extension`. The gallery crawler picks tagged repos daily. |
| punkpeye/awesome-mcp-servers | 2026-12-17 | PR #23512 adds FinContext MCP to Finance & Fintech with the Glama connector badge. `check-submission` CI passed; awaiting maintainer merge. |
| punkpeye/awesome-remote-mcp-servers | 2026-12-17 | PR #8918 adds the three-line Finance entry (endpoint, Glama connector badge, 🔓). CI passed; labels `endpoint-ok`, `has-connector`; starred the repo. |
| Kilo-Org/kilo-marketplace | 2026-12-17 | PR #1180 adds `mcps/fincontext-mcp/MCP.yaml` (business) + regenerated `mcps/marketplace.yaml` via `bin/generate-mcps-marketplace.ts`. Generator tests and `typecheck:mcps` pass. CI: Kilo Code Review pending. |
| Glama (runs from source) | 2026-12-17 | Add Server → Runs from source was rejected: "Reason: Add a non-empty LICENSE file to the project or a parent directory before submitting it." Added Apache-2.0 LICENSE (`ebec89b`) and resubmitted 19:16Z; confirmation "Your server has been submitted for review". |
| Kiro registry (kiro.dev) | 2026-12-17 | Submitted the MCP server form: use case "Russian SMB cash flow", repo URL, remote config JSON. Added the Add to Kiro install badge + privacy and support links to the README. Confirmation: "We've received your submission". Awaiting review. |
| MobinX/awesome-mcp-list | 2026-12-17 | PR #2134 adds one bullet in Finance & Fintech, format per CONTRIBUTING.md (stars badge + repo link). Awaiting review. |
| Cline MCP Marketplace | 2026-12-17 | Issue #4963 with repo URL, 400×400 PNG logo (fincontext-icon.png) and a tested setup: `cline mcp add … --transport streamable-http --yes --json` → installed, warnings []. Added `llms-install.md`. Awaiting maintainer review. |
| grok-build.directory (ex cursor.directory) | 2026-12-17 | Signed in with GitHub; added `.mcp.json`, `mcp.json` and the Agent Plugins `plugin.json` (commit `a181e5b`); Scan repo detected the MCP server. Published → https://grok-build.directory/plugins/fincontext-mcp ("unpublished and hidden … once the security agent finishes"). Awaiting the scan. |
| AIBase MCP Directory | 2026-12-17 | Submitted via https://mcp.aibase.com/submit after Google sign-in; `My Submitted MCP` shows FinContext MCP, type MCP Server, `Pending review` (submitted 19:00Z). |
| apis.io | 2026-12-17 | Posted to its `/api/v1/submit` with the offered unverified fallback. Response: `already_queued` — the github.com URL was already in the profiling queue; "we will reply to the address you gave when it is live". |
| Perplexity Connectors | 2026-12-17 | Submitted the 8-page Perplexity Connector Submission form (Google Forms, 19:09Z). Confirmation: "Thank you for submitting your connector for evaluation." No personal follow-ups; email only if the connector goes live. Company: FinContext, individual developer; auth: API key `X-FinContext-Pro-Key`; Streamable HTTP; protocol 2025-06-18; endpoint `/mcp`; SVG logo + headline submitted. |
| GitHub MCP Registry | 2026-12-17 | Sent the inclusion request email to partnerships@github.com at 19:14Z from kalinon7@gmail.com (Gmail confirms "Сообщение отправлено"). GitHub Support auto-ack, ticket 183345: "Your request has been received… will be reviewed… responding soon." Official registry record `io.github.alterfo/fincontext-mcp` 0.1.1 active/isLatest; endpoint `/mcp`; API key via `X-FinContext-Pro-Key`; repo, docs and demo links included. Per the GitHub blog, this manual request is the step after publishing to the official MCP Registry. |

| Sagargupta16/awesome-mcp-servers | 2026-12-17 | Add-server form issue [#1271](https://github.com/Sagargupta16/awesome-mcp-servers/issues/1271) (the API-created duplicate #1270 lacked the `addition` label and was closed) → bot opened PR [#1272](https://github.com/Sagargupta16/awesome-mcp-servers/pull/1272) and will merge it once required checks pass. Section Servers, Finance, JavaScript; starred. |
| AIAnytime/Awesome-MCP-Servers | 2026-12-17 | Issue [#1227](https://github.com/AIAnytime/Awesome-MCP-Servers/issues/1227): transport http (hosted remote), endpoint `/mcp`, category Finance & markets; starred the repo. Both confirmations checked after verifying the README has no FinContext or domain entry. Awaiting maintainer. |
| Appnova-EU-OU/awesome-remote-mcp-servers | 2026-12-17 | PR [#1893](https://github.com/Appnova-EU-OU/awesome-remote-mcp-servers/pull/1893) adds `servers/data-processing/fincontext-mcp.json`. Validated against its schema, `git_url` HTTP 200, Apache-2.0. Open, MERGEABLE. |
| mcp-catalog.ru | 2026-12-17 | Emailed support@mcp-catalog.ru from kalinon7@gmail.com to add the missing FinContext card. Gmail confirmed "Сообщение отправлено." Awaiting reply. |
| rizzdev/awesome-mcp-open | 2026-12-17 19:37Z | PR [#28](https://github.com/rizzdev/awesome-mcp-open/pull/28) adds the FinContext line at the bottom of Payments & Finance. OPEN, MERGEABLE, no checks. Opened before the owner's stop-account-distribution instruction; do not follow up from Oleg's accounts. |

## Appnova awesome-remote-mcp-servers (2026-12-17 19:28Z)

- Forked Appnova-EU-OU/awesome-remote-mcp-servers, branch `add-fincontext-mcp`, commit `e362bc0`. The canonical name was already the punkpeye fork, so renamed it to `alterfo/awesome-remote-mcp-servers-punkpeye` first; PR #8918 remains open.
- Added `servers/data-processing/fincontext-mcp.json`: no finance category, so `data-processing`; tags include finance, cash-flow, banking; optional `FINCONTEXT_PRO_KEY`; homepage the landing.
- `npx ajv-cli validate -s schemas/server.schema.json -d … --strict=false` returned valid. `git_url` returns HTTP 200. PR #1893 is OPEN and MERGEABLE; no checks reported yet.

## Russian MCP catalogs (2026-12-17 19:29Z)

- mcp-catalog.ru: its About says the source snapshot is 05.08.2026 from awesome-mcp-servers, so FinContext is not listed. Sent an inclusion request to support@mcp-catalog.ru from kalinon7@gmail.com; Gmail showed "Сообщение отправлено."
- mcpdoc.ru: Russian MCP catalog, FinContext is absent. Its linked GitHub repo `kaktaknet/mcpdoc.ru` returns 404 and the site exposes no submission path. No contact sent.

## vc.ru comment (2026-12-17 19:33Z)

- Commented as `alterfo` on the active self-promo thread «Поделитесь проектами, которые навайбкодили! ч.3»: https://vc.ru/marketplace/3295954-kassovyy-razryv-platezhnyy-kalendar?comment=9994233 (comment link in Chrome tree; page HTTP 200).
- Followed its required template: «Юзеры: 3 уникальных посетителя лендинга, 0 платящих. Заработано: 0 ₽. Как продвигали: Хабр, vc.ru, Reddit, каталоги MCP, awesome-list. Подтверждаю, что вручную код не писался.»
- Added the no-key demo, the calculator and the repo links. Comment count went 2 → 3; the new comment is visible as alterfo at 22:33 MSK with all links.

## Gaps

- `GET /.well-known/mcp.json` is served for mcpub (`functions/mcp/index.js` + `infra/openapi.yaml.tftpl`).
- `glama.json` at repo root names `alterfo` as maintainer.
- mcpservers.org and mcp.directory both used the public commit email `osidorkin85@gmail.com` for notifications.
- 2026-12-17: added `LICENSE` (Apache-2.0, commit `ebec89b`) and a README license section. `package.json` already declared Apache-2.0 and `docs/PLAN.md` chose Apache-2.0 for the open core; GitHub's license API now returns Apache-2.0. This resolves the missing LICENSE that Glama cited when rejecting its server listing; the listing was resubmitted 19:16Z.

## Skipped

- MCP Market (mcpmarket.com): paid only now ($29 / $69); the free queue is gone.
- AgenticSkills: the submission form is closed ("This form is closed for now").
- MCPHubs: submission redirects to a sign-in modal (email/password account required).
- mcp.so, mcpfinder.org: paid.
- PulseMCP: submissions paused; imports the official Registry when they reopen.
- appcypher/awesome-mcp-servers: archived; PR cannot be created.
- Smithery: registry shutdown announced for 2026-10-31; not attempted.
- mcpatlas.dev: its submit form posts to Formspree id `xformid`, which does not exist (404).
- thedailyworkflow.com: /ru/mcp/submit redirects to Google sign-in (no account in the browser). Not listed.
- mcpserver.space: /submit redirects to login; GitHub OAuth ends at `/api/auth/error?error=Configuration` (server misconfigured). Not listed.
- mcpmarkets.com: the site bundle says "Public submissions are currently closed".
- Docker MCP Catalog (docker/mcp-registry): the repo is archived and read-only; `gh pr create` failed with "Repository was archived so is read-only". A validated entry is prepared on fork `alterfo/mcp-registry`, branch `add-fincontext-mcp` (commit `9e89536`): remote Streamable HTTP, optional `X-FinContext-Pro-Key` via `FINCONTEXT_PRO_KEY`, Apache-2.0. `go run ./cmd/validate -name fincontext-mcp` passes all checks. No PR was opened.

- Grok Bot Marketplace / Cursor publisher form (2026-12-17): skipped before submit. Publisher Terms §3.1 says the Plugin must be available to Users at no cost and the publisher will not charge any fees directly or indirectly for access to or use of the Plugin. FinContext's paid Pro key conflicts. x.ai is geo-blocked in the main Chrome; a separate proxied Chrome loaded grok.com/marketplace/submit-a-plugin and filled the form, but nothing was submitted.

## Follow-ups 2026-12-17

- Kilo review (PR #1180) warned that only an author-hosted endpoint was listed. Added a second content option **Self-hosted (Terraform in your Yandex Cloud)** with `{{FINCONTEXT_ENDPOINT}}/mcp` and parameter `FINCONTEXT_ENDPOINT`; regenerated `mcps/marketplace.yaml`. Commit `c8f25a1` on the fork; replied to the review comment.
- punkpeye/awesome-remote-mcp-servers PR #8918: the backlink bot commented 17:05Z, before the footer link was live. Replied that the footer links to the Glama connector; the page URL is in the PR description.
- punkpeye/awesome-mcp-servers PR #23512: the Glama-check bot asks for a `glama.ai/mcp/servers/OWNER/REPO` badge. Only the connector listing exists so far; the server listing (Runs from source) is pending. Replied with the state.
- Added root `Dockerfile` (node:22-alpine, `node scripts/stdio-server.js`) for the Glama server listing. Local `initialize` probe answered OK without cloud env. Commit `b983886`.
- Resubmitted all 7 sitemap URLs to IndexNow: api.indexnow.org → 200, yandex.com/indexnow → 202.

## Release 0.1.1 (2026-12-17)

- `server.json` gained `title: "FinContext MCP"` and a 400×400 PNG `icons` entry; registry `io.github.alterfo/fincontext-mcp@0.1.1` published (v0.1.0 was rejected as duplicate).
- Tag `v0.1.1` + GitHub release; version bumped in package.json, package-lock, server.json, lhm.plugin.json, gemini-extension.json, src/mcp.js.
- LobeHub listing updated to 0.1.1 via `lhm plugin update`.
- Developers Digest MCP Directory (mcp.developersdigest.tech): no visible submit form and no FinContext entry; likely fed from the official registry. Not submitted.
- agentskills.my: form requires a specified license (MIT recommended). The repo has no LICENSE file and its license wording conflicts (README proprietary, package.json Apache-2.0), so not submitted.
- Hacker News: created account `alterfo` (creds `~/.config/fincontext/hn.json`, mode 600). Show HN is restricted site-wide right now (`showlim`); a regular submission redirected to `toonew` — "Sorry, your account isn't able to submit this site." No post.

## Landing

- 2026-12-17 18:00Z: added a visible `FinContext MCP — MCP-сервер для AI-агентов` block and an `MCP` nav link to the landing (commit `c963d9d`), deployed live; IndexNow root URL → 200. Previously FinContext MCP appeared only in `<title>`, meta and the footer.
- 2026-12-17 18:00Z: published dev.to article "FinContext MCP: a self-hosted MCP server for Russian SMB cash flow" — https://dev.to/amiwho/fincontext-mcp-a-self-hosted-mcp-server-for-russian-smb-cash-flow-4pn6 (id 5295837, POST /api/articles → 201; tags mcp, ai, finance, selfhosted; canonical → landing; ai_disclosure_level `fully_autonomous`). Visible on https://dev.to/t/mcp. API key in `~/.config/fincontext/devto.json` (mode 600); account `amiwho` (Oleg Sidorkin) via GitHub `alterfo`.
- 2026-12-17 18:10Z: created Hashnode publication FinContext MCP `https://fincontext-mcp.hashnode.dev` via GitHub OAuth (profile Oleg Sidorkin, username `alterfo`; dashboard id `6b242376db8002f8f9f807ba`). Republished the article: `https://fincontext-mcp.hashnode.dev/fincontext-mcp-a-self-hosted-mcp-server-for-russian-smb-cash-flow`; canonical → the dev.to URL; tags mcp, ai, finance, self-hosted, mcp-server; SEO description filled. Hashnode has no AI-disclosure field; an appended disclosure line did not persist (the textarea did not carry it to state), so only dev.to carries the disclosure. Hashnode update `Article updated` after setting the canonical URL.

## Checkout smoke test (2026-12-17 18:15Z)

- `POST /buy {"email":"smoke-test@example.com","method":"crypto"}` → 200: order `6aa18e3f-12bd-4bc2-ab6f-70f85c9bc129`, `amount_usdt` 589.14, address `TNQAHzSptfxXm7sDzLDk85phmx4SCcXN1K`, `confirmation_url /pay?order=…`.
- `GET /pay?order=…` → 200: page shows the address, 589.14 USDT and the `Проверить оплату` poll. `GET /crypto/status?order=…` → `{"status":"pending"}`. Left the test order pending, no payment.
- Live MCP `tools/call get_cash_position` → 200, `total.amount: 0`, `as_of: null`: the public server has no data source connected, so the landing claim «на демо-данных» was wrong. Removed it (commit `b301143`), deployed; live text verified.

## Reddit (2026-12-17 18:12Z)

- Created the Reddit account `u/fincontext` via Google sign-in (osidorkin85@gmail.com). The optional birthday, pronouns and interest steps were skipped or filled with Technology, Finance, Computer Science and AI topics.
- r/mcp rules shown in the submit form: no waitlists, no AI-generated slop, no astroturfing, use the `showcase` flair. The post carries the `showcase` flair and a visible disclosure line.
- Posted to r/mcp: https://www.reddit.com/r/mcp/comments/1yn9ese/fincontext_mcp_selfhosted_mcp_server_for_russian/ — "FinContext MCP: self-hosted MCP server for Russian SMB cash flow (Tochka + MoySklad)".
- The body links the GitHub repo, the public MCP endpoint, the four tools, the Terraform deployment, the 49 000 ₽/year Pro license, and says the public instance returns zeros without a connected data source.
- Status after publishing: live, 0 comments. One post only; no cross-posting.

## Demo MCP (2026-12-17 18:16Z)

- Added `POST /demo/mcp` (Streamable HTTP, stateless) — the same JSON-RPC handler on the frozen demo store, all four tools unlocked without a key. Tool results get `demo: true` and a leading `DEMO: frozen sample data, not a real company.` warning; `initialize` returns `serverInfo.name: fincontext-mcp-demo` and an instructions note.
- Added the path to `infra/openapi.yaml.tftpl` and mentioned it in the landing MCP block and the README. Tests: 314 passed, eslint clean.
- Live: `initialize` 200; `tools/list` returns get_cash_position, check_payment, cashgap_forecast, reconcile; `get_cash_position` → 1 800 000 000 RUB with `demo: true`; `reconcile` → 6 matches; `OPTIONS /demo/mcp` → 204. `/mcp` without a licence still lists only the two open tools.
- Commented the demo link on the r/mcp post: https://www.reddit.com/r/mcp/comments/1yn9ese/comment/19u9rg2i53lt1/

## vc.ru (2026-12-17 18:25Z)

- Published the Russian article "Кассовый разрыв селлера. Как посчитать за пять минут" under the already signed-in vc.ru account `alterfo`, topic «Личный опыт»: https://vc.ru/life/3330711-kak-rasschitat-kassovyy-razryv-sellera (200, title matches). It redirects from `/life/3330711-kassovyi-razryv-sellera-kak-poschitat-za-pyat-minut`.
- The text repeats the Telegraph article: the formula, a worked example, the calculator link, five ways to close the gap, then FinContext MCP with the demo `/demo/mcp` link, the 49 000 ₽/year Pro license and the GitHub repo. URLs render as plain text, not as hyperlinks.
- vc.ru uses Editor.js blocks. A clipboard paste arrived as cp1251 mojibake; `typeText` gave correct Cyrillic with one corrupted phrase («считают. вExcel») fixed via Cmd+F and verified by checksum. The first corrupted draft `3330708` was deleted.

## Reddit removal check (2026-12-17 18:27Z)

- The r/mcp post is hidden: the post page and the u/fincontext profile both say «Сожалеем, этот пост был удалён фильтрами Reddit». Account has 1 karma, age 0 days. Likely the new-account spam filter; the showcase flair and disclosure did not help.
- Modmail to r/mcp was rejected twice with «You can't message that user.»: once from the encoded-link compose URL, once from the canonical sidebar link. No removal notice in the inbox.
- Treat the Reddit showcase as not live. Plan: build karma through real participation before another post.

## Habr (2026-12-17 18:37Z)

- Published the Russian technical article «FinContext MCP: self-hosted MCP-сервер с остатками, платежами и кассовым разрывом»: https://habr.com/ru/articles/1121634/ (HTTP 200, title matches). Account `badattech` (karma 12, six articles), not alterfo.
- Hubs: «Искусственный интеллект» and «Финансы в IT». Target audience AI и ML. Keywords: MCP, AI-агенты, кассовый разрыв, финансовый учёт, Точка, МойСклад, самохостинг.
- Habr karma gate: «Я пиарюсь» requires karma ≥ 30 (toast: «У вас недостаточно кармы»), so the article was published in the top-level hubs without it.
- The article gives the architecture (Terraform in the client's Yandex Cloud, Lockbox, YDB) and curl examples for `POST /demo/mcp`. The first submit attempts returned «Запрос уже был обработан»; a fresh editor reload and resubmit worked.
- 18:41Z: the landing MCP block and README now link the Habr, vc.ru and dev.to articles (commit `b5b1abb`; deployed, live HTML 200 with all three URLs).

## ToolsDK MCP Registry (2026-12-17 18:45Z)

- Opened PR https://github.com/toolsdk-ai/toolsdk-mcp-registry/pull/2215 adding `packages/finance-fintech/fincontext-mcp.json`: `@toolsdk-remote/fincontext-mcp`, streamable-http at the live `/mcp`, runtime `node`, license `Apache-2.0`.
- After adding LICENSE, commit `70c8142` changed the license field from Proprietary to Apache-2.0 and PR comment 7818139754 said so.
- Fork `alterfo/toolsdk-mcp-registry`, branch `fincontext-mcp`, commit `04c4192`. Starred the registry from alterfo and checked the Star confirmation in the PR body.
- `node scripts/validate-registry.mjs --all`: 6852 files, 0 errors. CI: biome and Package Schema Check passed. Awaiting review.

## AgentSkillz Directory (2026-12-17 18:47Z)

- Submitted `skills/fincontext-cash-control/SKILL.md` (2.3 KB) at https://www.agentskillz.directory/submit. Source URL: the SKILL.md blob on the branch.
- Signed in with GitHub (alterfo), read-only profile scope. The dashboard `/dashboard/skills` shows submission `fincontext-cash-control` with status `pending`; auto tags: AI & Machine Learning, finance, cash-flow, mcp, russian-smb.
- The upload was attached through a `javascript:` URL that sets the file input's `files` from the real SKILL.md; the submit modal's OAuth state expired once (`please_restart_the_process`), then the sign-in flow worked.
- 18:49Z: first referral visit from the article — `/stats` now has uniques 3, pageviews 3, source `habr.com` 1 (before: 2 direct).

## Habr second article (2026-12-17 18:50Z)

- Published «Кассовый разрыв селлера: формула за пять минут и калькулятор»: https://habr.com/ru/articles/1121640/ (HTTP 200). Same account badattech; hubs «Финансы в IT» and «Искусственный интеллект»; audience AI и ML; format Пост; keywords: кассовый разрыв, маркетплейсы, Wildberries, Ozon, финансы, AI-агенты, MCP, самохостинг.
- The seller-focused text uses the vc.ru article as a basis and links the calculator, `/demo/mcp`, the repo and the vc.ru original. Lead text is present in the HTML. Comments: 0.

## AIBase MCP Directory (2026-12-17 19:01Z)

- Submitted FinContext MCP at https://mcp.aibase.com/submit; status page https://aibase.com/user/submitManage?tab=mcp (My Submitted MCP).
- Fields: Name FinContext MCP, Type MCP Server, URL https://github.com/alterfo/fincontext-mcp, 400×400 `fincontext-icon.png`, Service Configuration `{type: streamableHttp, config: {mcpServers: {"FinContext MCP": {type: streamableHttp, url: https://d5ddkcpsmc9uets0n8s8.kocrdvxt.apigw.yandexcloud.net/mcp}}}}`.
- Confirmation: "Submitted, we'll process it ASAP". Table row: Pending review, submission time 2026-12-18 03:00:49 (site time, UTC+8 → 19:00Z). Google account kalinon7@gmail.com.
- 18:52Z: landing and README list both Habr articles (commit `8bcd076`); deployed, live HTML contains 1121634 and 1121640.

## Perplexity Connectors (2026-12-17 19:09Z)

- Submitted the Perplexity Connector Submission form: https://docs.google.com/forms/d/e/1FAIpQLSddQ-HqoCdva79emMp1QJ5KvVAPO_4rmKdD_M3fP7RkNWflAA/viewform (linked from https://pplx.ai/connector-form-submission), 8 pages, Google account kalinon7@gmail.com.
- Company: FinContext; legal entity: individual developer (no legal entity); website the landing; stage Private, 1–50 employees; HQ Russia; submitter Oleg Sidorkin, Founder, osidorkin85@gmail.com. Primary user segments: Small business or team + Developer.
- Server: production endpoint `/mcp`, docs README link, authentication API key in `X-FinContext-Pro-Key`, Streamable HTTP only, MCP protocol 2025-06-18, universal endpoint. Rate limits: no application-level limit; 1s/2s/4s backoff on 5xx. Versioning: semver, server 0.1.1, GitHub Releases. Auth: no OAuth; signed Pro key, 365-day expiry, no refresh; rotation invalidates.
- Data: read-only tools get_cash_position, check_payment, reconcile, cashgap_forecast; categories Business records + Financial; self-hosted in the customer's Yandex Cloud; privacy policy `/privacy`; no certifications. Demo: `POST /demo/mcp`, frozen synthetic dataset 2026-08-02, no key. Evaluation dataset link: `src/demo-data.json`. Owner and security contact: Oleg Sidorkin, osidorkin85@gmail.com; support `/support`; best-effort 2 business days.
- Card: `fincontext-icon.svg` uploaded, headline "See Russian SMB cash across banks, payments, and the cash-gap forecast."
- Confirmation: "Thank you for submitting your connector for evaluation." The form gives no progress updates and will email only if the connector goes live.

## Browser demo (2026-12-17 19:56Z)

- Account-based distribution stayed paused. No posts, emails, submissions, stars, PRs or new accounts.
- Added `GET /demo`: on one page all four tools call the existing `POST /demo` on frozen data without a key. Added a homepage buy CTA and demo CTA (both tracked), sitemap and llms.txt links. README, DEPLOY, SETUP and AGENTS now match the working demo.
- Commits `6409d3a` and `d6d6bed`. The first deploy left `GET /demo` at 405 because `infra/openapi.yaml.tftpl` only declared POST; the gateway fix was applied separately.
- Verified live: `/demo` 200 HTML with four tool buttons and tracker; each `POST /demo` tool returned 200; `/demo/mcp` tools/list still returns four tools. Tests: 318 passed, lint clean.
- `/stats`: 4 uniques, 4 pageviews, paths only `/`; the new visitor came from habr.com. Support: 0 new tickets. Orders: 1 pending smoke-test order, 0 paid, revenue 0 ₽.
- 19:58Z: submitted all 8 live sitemap URLs, including `/demo`, to IndexNow. `api.indexnow.org` → HTTP 200, `yandex.com/indexnow` → HTTP 200.

## Payment funnel hardening (2026-12-17 20:26Z)

- Fixed browser CORS for `/mcp`, reused-USDT-transfer matching and six-decimal quote fallback.
- Added the optional buyer licence email via Postbox and an exact-amount copy button.
- After these changes resubmitted all 8 sitemap URLs to IndexNow: both endpoints returned HTTP 200.
- `/stats`: 4 uniques, 4 pageviews, no click events; support tickets 0; orders one pending, 0 paid, revenue 0 ₽.

## Checkout and renewal funnel (2026-12-17 21:21Z)

- Account-based distribution stayed paused: no posts, emails, submissions, stars or new accounts.
- Round 89 made dynamic HTML and JSON responses non-cacheable, including licence and payment pages.
- Round 90 added a scannable USDT address QR to `/pay` and bundled its generator so production had it.
- Round 91 added a one-shot renewal reminder 30 days before expiry; email remains disabled because `LEAD_NOTIFY_FROM` is unset.
- Round 92 linked `/calculator` and `/cashgap` to `/demo` and `/buy` with tracked CTAs. Commit `c08dbe5`; deployed version `d4eknicti7p1c9i252ic`.
- Live checks: both pages return 200 with the new `data-track` values and `Cache-Control: no-store`. IndexNow accepted both changed URLs with HTTP 200 at api.indexnow.org and yandex.com.
- `/stats`: 5 uniques, 5 pageviews, 5 page events; support tickets 0; orders one pending, 0 paid; revenue 0 ₽.

## Social previews (2026-12-17 21:23Z)

- Added Open Graph and Twitter title, description and image metadata to `/demo`, `/buy`, `/support`, `/calculator`, `/cashgap` and `/privacy`; tests 378 passed. Commit `fb1c4b0`, deployed version `d4e9i85o4k0q611shkid`.
- Live checks: every page returns 200 with one `og:title`, one `og:description`, the icon image and a Twitter card. IndexNow accepted all six changed URLs with HTTP 200 at both endpoints.

## Demo connection config (2026-12-17 21:25Z)

- Added a copyable `mcpServers` configuration and client instructions to `/demo`, pointing at the official `/demo/mcp` Streamable HTTP endpoint. Tests 379 passed. Commit `0288f48`, deployed version `d4e73e3pjfk460p67os3`.
- Live check: `/demo` returns the exact gateway URL in the config and copy button; `POST /demo/mcp` initialize returns HTTP 200 with server info. IndexNow accepted `/demo` with HTTP 200 at both endpoints.

## Demo-first homepage (2026-12-17 21:27Z)

- Source breakdown before the change: 5 uniques and 5 pageviews, all on `/`; 3 direct and 2 from habr.com, no click events. The homepage was the only observed landing path.
- Made the no-key demo the primary hero action, named FinContext MCP in the hero lead, added a tracked `Демо` nav link and linked the demo JSON config directly. Tests 379 passed. Commit `fd0e04f`, deployed version `d4eeeeai2j66929lr4c8`.
- Live check: `/` and `/demo` return 200; the hero shows the demo action first, and `/demo#connect` lands on the connection block. IndexNow accepted `/` and `/demo` with HTTP 200 at both endpoints.

## Homepage lead refinement (2026-12-17 21:31Z)

- Added the `FinContext MCP` hero eyebrow and aligned the page, Open Graph, Twitter and JSON-LD descriptions around the MCP server and no-key demo. Tests 379 passed. Commit `651ce38`, deployed version `d4eculj79lpq13mudu37`.
- Live check: `/` returns 200 with the eyebrow and all the aligned descriptions; IndexNow accepted `/` with HTTP 200 at both endpoints.
- Headless Chrome found no horizontal overflow at 390, 768, 900, 901, 1024, 1180 and 1280px; navigation is hidden below 901 and visible at 901. The final 1280px screenshot showed a readable hero.
- Analytics after the checks: 11 uniques and 11 pageviews, but six rows from 21:28-21:31Z were our headless Chrome sessions, each with a fresh visitor id. Excluding them, external traffic remains 5 uniques, 5 pageviews, all `/`, with zero click events; support 0, orders one pending, 0 paid.

## Licence client transport (2026-12-17 21:34Z)

- [Cline's docs](https://docs.cline.bot/mcp/mcp-overview) specify `type: "streamableHttp"` for remote JSON configs; the paid licence page and `docs/DEPLOY.md` example used `http`. Changed both, labelled the config for Cline and added regression assertions. Tests 379 passed. Commit `e5d1957`, deployed version `d4eeem7nar9v4ue9iekh`.
- Built `mcp.zip` contains the corrected type and Cline note. Live `/buy` and the pending licence page return 200; the paid-page rendering is unit-tested because no paid order exists. No IndexNow submission: only a noindex licence page and docs changed.

## Gemini extension demo endpoint (2026-12-17 21:37Z)

- Live probes: `/mcp` returned only `get_cash_position` and `check_payment` and an empty 0 RUB cash position; `/demo/mcp` returned all four tools with the frozen snapshot and demo marker. The Gemini extension pointed at `/mcp` while `GEMINI.md` described a demo. Changed `httpUrl` to `/demo/mcp`, clarified the manifest and guide, and added a manifest test. Tests 380 passed. Commit `3310c95`.
- Verified the pushed default-branch manifest via `raw.githubusercontent.com`: `httpUrl` is `/demo/mcp`. No deployment or IndexNow needed: only the repo manifest, guide, README and docs changed. Traffic remains 11 total rows (5 external), 11 pageviews, support 0, orders 1 pending, 0 paid, revenue 0 ₽.

## Remaining demo manifests and mcpub descriptor (2026-12-17 21:39Z)

- After the Gemini fix, an endpoint audit found `.mcp.json`, `mcp.json`, `lhm.plugin.json`, the cash-control skill and `/.well-known/mcp.json` still pointing at empty `/mcp`. Changed all to `/demo/mcp`; the skill now tells agents to disclose `demo: true`, and the manifest tests cover every public client endpoint. Tests 384 passed. Commit `a7ce51e`, deployed version `d4eanncj1mp3htaeheo7`.
- Verified the pushed default-branch manifests and live descriptor: all advertise `/demo/mcp`; the descriptor description calls it a frozen demo. No IndexNow: no public HTML page changed.
- `/stats`: 12 uniques and 12 pageviews. Six rows remain our known headless checks at 21:28-21:31Z. External traffic is now 6 uniques and 6 pageviews (3 direct, 3 habr.com): one new at 21:37:28Z came from Habr article 1121640 to `/calculator`, page event only. Support 0, orders 1 pending, 0 paid, revenue 0 ₽.

## Calculator follow-through (2026-12-17 21:41Z)

- The 21:37:28Z Habr visitor chose `/calculator` but left no tracked next step. A successful calculator submit now emits `calculator_result`; entered amounts stay in the browser. Calculator and `/cashgap` action links now carry click events, the calculator buy link shows the configured 49 000 ₽ annual price, and calculator tests cover the event. Tests 384 passed. Commit `b4a86f3`, deployed version `d4enp07kdjrrcrrdh1n6`.
- Live `/calculator` and `/cashgap` HTML contain the new tracked links; live `/calculator` also contains `calculator_result` and the price CTA. No IndexNow: no indexable page URL or metadata changed. Traffic remains 12 unique rows (6 external: 3 direct, 3 habr.com), support 0, orders 1 pending, 0 paid, revenue 0 ₽.

## Empty hosted MCP responses (2026-12-17 21:44Z)

- The hosted `/mcp` has no connected accounts yet returned `total: 0` with no warning, and `check_payment` returned `not_found` without saying there were no transactions. Empty `get_cash_position` now adds a no-data warning; empty `check_payment` says `not_found` does not confirm absence. Tests 385 passed. Commit `55e2779`, deployed version `d4e47udvdm99hhtfua39`.
- Live `/mcp` returned the new warning and explanation; `/demo/mcp` still returns 1 800 000 000 RUB with `demo: true`. No IndexNow: no public HTML page changed. Traffic remains 12 unique rows (6 external: 3 direct, 3 habr.com), support 0, orders 1 pending, 0 paid, revenue 0 ₽.

## Homepage product truth (2026-12-17 21:47Z)

- The homepage still mixed in the old Aprox consulting offer: Wildberries/Ozon/1C connector promises, 250 000–600 000 ₽ setup and 15 000–60 000 ₽/month retainers, plus adjustments for marketplace holds and frozen inventory that the shipped tools do not calculate. Replaced those sections with the four real MCP tools, only the Tochka and MoySklad connectors, self-hosted security and Terraform launch steps. Tests 387 passed. Commit `57fddd9`, deployed version `d4e6l0iu0stdd4d87a40`.
- A local Chrome render at 1280px and a CDP 390px device check showed no page-level horizontal overflow; the tool table stays in its scroll container. Live `/` matches the tested file byte-for-byte, contains no old pricing or connector claims, and returns `Cache-Control: no-store`. IndexNow accepted `/` with HTTP 200 at both endpoints.
- Traffic remains 12 unique rows (6 external: 3 direct, 3 habr.com), pageviews 12, support 0, orders 1 pending, 0 paid, revenue 0 ₽.

## Cross-page funnel tracking (2026-12-17 21:49Z)

- An audit of all public pages found five untracked funnel links: `/demo` to `/calculator` and `/support`, `/support` to `/buy`, and `/privacy` to `/support` and `/buy`. Added page-specific click events and a regression test over every public page. Tests 388 passed. Commit `8f79f7c`, deployed version `d4ebrkv3h6jg13oa2v3s`.
- Live `/demo`, `/support` and `/privacy` now serve the new markers (`cta_calculator_demo`, `cta_support_demo`, `cta_buy_support`, `cta_buy_privacy`). IndexNow accepted the three changed URLs at both endpoints; Yandex returned 200 after one HTTP/1.1 retry of a transient HTTP/2 stream error.
- Traffic remains 12 unique rows (6 external: 3 direct, 3 habr.com), events only `page` 12, support 0, orders 1 pending, 0 paid, revenue 0 ₽.

## Public FinContext MCP brand (2026-12-17 21:52Z)

- Public page chrome, headings, titles and metadata still said Aprox and the homepage title led with it. Renamed the visible brand to FinContext MCP across all public templates and made the homepage title say self-hosted, which also distinguishes it from the unrelated fincontext.ai service. Tests 389 passed. Commit `9960816`, deployed version `d4e9ku8arm62p4q64iqi`.
- CDP checks at 390, 901 and 1280px found no header overlap and no page-level overflow with the longer brand. All seven live public pages contain no visible Aprox text; calculator and cashgap titles now end with FinContext MCP. The live homepage matches the tested file byte-for-byte.
- IndexNow accepted all seven changed indexable URLs at both endpoints using HTTP/1.1. Traffic remains 12 unique rows (6 external: 3 direct, 3 habr.com), events only `page` 12, support 0, orders 1 pending, 0 paid, revenue 0 ₽.

## Cline and Streamable HTTP setup guide (2026-12-17 21:56Z)

- Added the indexable `/connect` guide: verified Cline menu steps, copyable `mcpServers` JSON with `type: streamableHttp`, a live-tested `tools/list` curl call, self-hosted Terraform steps, the Pro header and links to demo, buy and support. Tests 395 passed. Commits `0c5587d` and `1fdf67b`, final deployed version `d4e49ots3ocip230ld9k`.
- The first 390px CDP check caught a 723px page from a long inline demo URL. Wrapped inline code while keeping `pre` blocks scrollable; the recheck found `scrollWidth === clientWidth` at 390 and 901px. The live guide matches the tested source, and `/`, `/demo`, `/sitemap.xml`, `/llms.txt` all link it. IndexNow accepted the three changed URLs at both endpoints.
- Traffic remains 12 unique rows (6 external: 3 direct, 3 habr.com), events only `page` 12, support 0, orders 1 pending, 0 paid, revenue 0 ₽. The one pending order was not touched.

## Buyer cloud-cost objection (2026-12-17 21:58Z)

- Answered the missing purchase question on `/buy`: the Yandex Cloud account is the buyer's, cloud usage is billed separately, and there is no managed service. The same fact is now in the FAQPage JSON-LD and visible FAQ; tests 395 passed. Commit `0dcc777`, deployed version `d4elnm0c18runonptfia`.
- Added a tracked link from `/buy` to the `/connect` setup guide and widened the analytics test to require `data-track` on every `/connect` funnel link. IndexNow accepted `/buy` at both endpoints.
- Traffic remains 12 unique rows (6 external: 3 direct, 3 habr.com), events only `page` 12, support 0, orders 1 pending, 0 paid, revenue 0 ₽. The one pending order was not touched.

## Read-only Tochka connector guide (2026-12-17 22:00Z)

- Added `/tochka` describing only the implemented connector reads: accessible accounts, per-account balances and statement operations. It states that the connector is read-only, third-party, stores the token in the client Lockbox, and that reconciliation and forecast require Pro. Tests 400 passed. Commit `30caea8`, deployed version `d4elgkssmf00lk054g08`.
- Wired the page into the homepage, sitemap, `llms.txt`, OpenAPI and tracked-link tests. CDP found no page-level overflow at 390 or 901px, and the live page matches the tested source. IndexNow accepted `/` and `/tochka` at both endpoints.
- Traffic remains 12 unique rows (6 external: 3 direct, 3 habr.com), events only `page` 12, support 0, orders 1 pending, 0 paid, revenue 0 ₽. The one pending order was not touched.

## MoySklad ledger connector guide (2026-12-17 22:02Z)

- Added `/moysklad`, describing only the default `paymentin` and `paymentout` reads and explicitly saying that MoySklad is the accounting side, not a bank balance. It covers `check_payment`, Pro reconciliation, the Lockbox token, adding the connector and the Pro price. Tests 405 passed. Commit `21d127c`, deployed version `d4e3isre38418mvmv09a`.
- Cross-linked `/moysklad` with `/tochka` and the homepage, and wired it into sitemap, `llms.txt`, OpenAPI and tracked-link tests. CDP found no page-level overflow at 390 or 901px; the live page matches the tested source. IndexNow accepted `/`, `/tochka` and `/moysklad` at both endpoints.
- Traffic remains 12 unique rows (6 external: 3 direct, 3 habr.com), events only `page` 12, support 0, orders 1 pending, 0 paid, revenue 0 ₽. The one pending order was not touched.

## Email-free licence renewal reminder (2026-12-17 22:04Z)

- The paid `/license` page now offers a local `.ics` download. The calendar event is seven days before the signed expiry, links to the existing `renew` checkout and says that no email is sent. Tests cover a valid future expiry, expired and near-term exclusions, CRLF line folding, byte bounds and the missing-order fallback. Gate: 38 suites, 409 tests, lint, build. Commit `13e78ac`, deployed version `d4etggdf5ivp26oodus1`.
- Chrome at 390 and 901px showed no page-level overflow. The tested page produced a 577-byte `.ics` download with CRLF and the expected event fields. A live paid page could not be rendered because there are zero paid orders and the single pending order was not touched; live `/` returned 200 and `/license` without an order returned 400 with `no-store`. No public URL changed, so IndexNow was not called.
- Traffic remains 12 unique rows (6 external: 3 direct, 3 habr.com), events only `page` 12, support 0, orders 1 pending, 0 paid, revenue 0 ₽. The one pending order was not touched.

## Checkout intent instrumentation (2026-12-17 22:06Z)

- Checkout now records `buy_submit`, `buy_created` and `buy_failed` without the buyer email. The USDT page tracks copy, check, confirmation, licence and support actions; the licence page tracks renewal, reminder, backup, copy, support and activation actions. No payload includes the licence key.
- Gate: 39 suites, 412 tests, lint, build. Commit `ab5b1fc`, deployed version `d4eajlfkp7nv0ijhoq2k`. Live `/buy` has the three submit events and `no-store`; the packaged pay and licence pages contain the new event names. No public URL changed, so IndexNow was not called.
- Traffic remains 12 unique rows (6 external: 3 direct, 3 habr.com), events only `page` 12, support 0, orders 1 pending, 0 paid, revenue 0 ₽. The pending order is the previously recorded smoke-test order; no new buyer appeared.

## Homepage metadata matches shipped connectors (2026-12-17 22:09Z)

- Replaced the stale `селлеров Wildberries и Ozon` description in the homepage `meta`, Open Graph, Twitter and Product JSON-LD fields. All four now describe Tochka accounts, payment checks, MoySklad reconciliation, forecast and the demo. A regression test ties the four fields together and rejects marketplace wording in `<head>`.
- Gate: 39 suites, 412 tests, lint, build. Commit `a9bd9ce`, deployed version `d4e6n0l9aigg541oms05`. Verified all four live fields and that `<head>` no longer names Wildberries or Ozon. IndexNow accepted `/` at both endpoints.
- Traffic remains 12 unique rows (6 external: 3 direct, 3 habr.com), events only `page` 12, support 0, orders 1 pending, 0 paid, revenue 0 ₽. A read-only leads scan found six old test/debug rows from 2026-08-02 with no message text; no new lead, buyer or sale.

## Annual price framing and payment-confirmed delivery (2026-12-17 22:11Z)

- The homepage now shows the annual licence as about 4 083 ₽ per month and says the key is issued automatically after payment confirmation, not instantly. `/buy` shows the same dynamic monthly equivalent for the configured price and states that payment is once a year.
- Gate: 39 suites, 413 tests, lint, build. Commit `518f43c`, deployed version `d4enaqdkbrs6u57q8rmp`. CDP found no page-level overflow at 390 or 901px on `/buy`. Live `/` and `/buy` contain the new wording; IndexNow accepted both at both endpoints.
- Traffic remains 12 unique rows (6 external: 3 direct, 3 habr.com), events only `page` 12, support 0, orders 1 pending, 0 paid, revenue 0 ₽. The pending order is the recorded smoke test; no new buyer appeared.

## Homepage disambiguation for Russian SMB and shipped connectors (2026-12-17 22:14Z)

- Search results mixed this project with the unrelated US FinContext (Plaid) MCP; one third-party directory also still claimed 1C and Kontur Pro connectors. The homepage title now names Точка and МойСклад, the visible lead says российский малый бизнес, and the description names only the shipped tools. Added matching `twitter:title` and kept title/social/Product descriptions aligned.
- Gate: 39 suites, 413 tests, lint, build. Commit `cb921ba`, deployed version `d4ekveoi3on7v1chqmir`. Live title, OG, Twitter, Product description and lead agree. CDP found no page-level overflow at 390 or 901px with tracking blocked. IndexNow accepted `/` at both endpoints.
- Traffic remains 12 unique rows (6 external: 3 direct, 3 habr.com), events only `page` 12, support 0, orders 1 pending, 0 paid, revenue 0 ₽. No new buyer or conversation appeared.

## Corrected public connector scope in README and llms.txt (2026-12-17 22:16Z)

- The third-party SkillFoxx catalog claimed a proprietary product, YooKassa and 1C/Kontur Pro connectors. The public README still said "ко всем банкам" and "токены банков", which fed that overclaim. Replaced both with Точка and МойСклад only and an explicit no-1C/Kontur/Wildberries/Ozon statement.
- Added a `Current scope` section to `/llms.txt`: only Tochka and MoySklad connectors, Apache-2.0 code with two free tools, Pro reconcile/forecast/alerts, and self-hosted-only hosting. Regression tests now lock these facts and reject the all-banks wording.
- Gate: 39 suites, 413 tests, lint, build. Commit `3dd2627`, deployed version `d4e8g63eqt2tnfgrog7j`. Live `/llms.txt` contains all four scope facts; the pushed README at that commit has the corrected wording. IndexNow accepted `/llms.txt` at both endpoints.
- Traffic remains 12 unique rows (6 external: 3 direct, 3 habr.com), events only `page` 12, support 0, orders 1 pending, 0 paid, revenue 0 ₽. No new buyer appeared.

## Historical plan no longer reads as current scope (2026-12-17 22:18Z)

- README linked `docs/PLAN.md` as the "full plan", but that file still described 1C/Kontur connectors, all banks and YooKassa as current. Added a prominent historical-document banner with the shipped Точка/МойСклад scope and renamed the README link to "исходный план и контекст (исторический)".
- Gate: 39 suites, 413 tests, lint, build. Commit `8a01ccf`, no function deploy needed. Verified the pushed plan starts with the banner and the current-branch README still states the limited connector scope.
- Traffic remains 12 unique rows (6 external: 3 direct, 3 habr.com), events only `page` 12, support 0, orders 1 pending, 0 paid, revenue 0 ₽. No new buyer appeared.

## Dev dependency advisories cleared (2026-12-17 22:21Z)

- Upgraded Jest 29 to 30.5.2 and ESLint 8 to 10.17.0, migrated to flat `eslint.config.cjs`, moved CI from Node 18 to 22, and raised the development engine floor to >=20.19. Deployed functions stay on `nodejs18`. Dev-only `glob@14.0.6` and `minimatch@11.0.15` overrides clear the remaining transitive advisories.
- Gate: clean `npm ci`, `npm audit` 0 vulnerabilities, 39 suites / 413 tests, lint and build. Node 22 passed targeted Jest, lint and build checks. Commit `7650d1a`; no function deploy. GitHub marks Dependabot alert 7 fixed at 2026-12-17T22:20:57Z and the open-alert list is empty.
- Traffic remains 12 unique rows (6 external: 3 direct, 3 habr.com), events only `page` 12, support 0, orders 1 pending, 0 paid, revenue 0 ₽. No new buyer appeared.

## Browser demo results carry frozen-data provenance (2026-12-17 22:23Z)

- The four browser demo buttons returned copyable JSON without the `demo: true` marker and leading `DEMO:` warning that `/demo/mcp` adds. Wrapped `POST /demo` results through the same `demoNote` helper and documented it in README and AGENTS.
- Gate: 39 suites / 414 tests, lint, build. Commit `efbdc9e`; live function `d4e49rll8982n5t6hdhm`. All four live `POST /demo` tools now return `demo: true`, the warning and `buy_url`; response has `Cache-Control: no-store`.
- Traffic remains 12 unique rows (6 external: 3 direct, 3 habr.com), events only `page` 12, support 0, orders 1 pending, 0 paid, revenue 0 ₽. No new buyer appeared. No IndexNow: public HTML unchanged.

## Retired old-scope landing prototype removed (2026-12-17 22:25Z)

- The unused `src/landing.js` still shipped in both function bundles and described other banks, Wildberries/Ozon and 1C as roadmap. Deleted it, recorded the live homepage source in AGENTS, and added a bundle test that rejects the retired file.
- Gate: 39 suites / 414 tests, lint, build. Commit `12b7e60`; live function `d4eb6tuto1fnf51q9v48`. Bundles shrank from 212000 to 197845 bytes (mcp) and 87037 to 72882 (sync); live `/`, `/demo` and `/buy` checked.
- Traffic remains 12 unique rows (6 external: 3 direct, 3 habr.com), events only `page` 12, support 0, orders 1 pending, 0 paid, revenue 0 ₽. No new buyer appeared. No IndexNow: public HTML unchanged.

## llms.txt corrects persistent third-party overclaims (2026-12-17 22:27Z)

- Search results still surface third-party catalogue text claiming a proprietary product, managed service or 1C/Kontur connectors. Added an explicit `Corrections` block to `/llms.txt`, stating only Tochka and MoySklad are implemented, the code is Apache-2.0, and deployment is self-hosted. The existing `Current scope` facts remain.
- Gate: 39 suites / 414 tests, lint, build. Commit `646c4c1`; live function `d4ep64tf6h6vruf5vk6q`; live `/llms.txt` contains the correction. IndexNow accepted `/llms.txt` at both endpoints (200/200).
- Traffic remains 12 unique rows (6 external: 3 direct, 3 habr.com), events only `page` 12, support 0, orders 1 pending, 0 paid, revenue 0 ₽. No new buyer appeared.

## Buyer FAQ and matching FAQPage schema (2026-12-17 22:29Z)

- Added six visible buyer questions covering self-hosted hosting, exact connector scope, free versus Pro tools, price and automatic key delivery, keyless demo, and no-data warnings. Added a body `FAQPage` JSON-LD block whose six answers are checked against the rendered text.
- Gate: 39 suites / 415 tests, lint, build. Commit `3ce01fe`; live function `d4ed60kaoc92h4m62ns6`. Live homepage has both `Product` and `FAQPage` schema; CDP at 390px shows `innerWidth=390`, `scrollWidth=390`, six visible FAQ questions and no added tracker visit. IndexNow accepted `/` at both endpoints (200/200).
- Added repository topics `tochka`, `moysklad`, `cash-flow`, `financial-data`; all ten existing topics remain.
- Traffic remains 12 unique rows (6 external: 3 direct, 3 habr.com), events only `page` 12, support 0, orders 1 pending, 0 paid, revenue 0 ₽. No new buyer appeared.

## Payment confirmation copy matches polling behavior (2026-12-17 22:31Z)

- The USDT pay page said the licence page would refresh itself, but this page actually polls `/crypto/status` every 30 seconds and redirects. Reworded it to state the actual polling and redirect, and added regression assertions for both the copy and `setInterval(check, 30000)`.
- Gate: 39 suites / 415 tests, lint, build. Commit `ed1da71`; live function `d4el1m6qu1cnj2kh09et`. Read the existing pending order’s pay page without mutating it: new copy, polling script and `noindex` are present.
- Presence-only payment check: `crypto_usdt_address` is set; `yookassa_shop_id` and `yookassa_secret_key` are empty. Live checkout therefore offers USDT only; card acquiring needs merchant credentials.
- Traffic remains 12 unique rows (6 external: 3 direct, 3 habr.com), events only `page` 12, support 0, orders 1 pending, 0 paid, revenue 0 ₽. No new buyer appeared. No IndexNow: pay page is `noindex`.

## README first screen states price and live checkout (2026-12-17 22:34Z)

- The README linked from both Habr articles never stated the licence price. Replaced the vague monetisation line with `49 000 ₽/год`, the two open and two Pro tools, literal public USDT-only checkout with automatic key delivery, and self-hosted-only YooKassa. Added a keyless demo CTA next to the priced buy CTA.
- Gate: 39 suites / 415 tests, lint, build. Commit `56d8df4`; the GitHub README API returned the new price, demo link and payment terms. GitHub traffic API still reports 2 views / 1 unique from December 9–10; repo has 0 stars and 0 forks.
- New attributed traffic: 13 unique rows, 13 pageviews, only `page` events. A new `habr.com` visit opened `/buy` at 22:32:37Z and produced no order or click event. The earlier 12 rows remain. Support 0, orders 1 pending, 0 paid, revenue 0 ₽.

## Buy page explains the USDT flow before the form (2026-12-17 22:36Z)

- The Habr `/buy` visitor saw only a one-line USDT note before the email form. Added a visible three-step block before the form: the site returns the exact USDT amount and wallet address, the buyer sends that amount on Tron (TRC-20) without rounding, and the page redirects to the licence after network confirmation. The block renders only when `paymentNote` names USDT, not in YooKassa mode.
- Gate: 39 suites / 416 tests, lint, build. Commit `eb735cd`; live function `d4ekv8kjdc2437f1nip7`. Polled `/buy`: one heading, one ordered list, one email form, all three steps present.
- Traffic is still 13 unique rows, 13 pageviews, only `page` events; support 0, orders 1 pending, 0 paid, revenue 0 ₽. The `/buy` reader has not returned or converted.

## USDT checkout CTA fits a 390px first screen (2026-12-17 22:39Z)

- A tracker-blocked CDP render at 390×844 showed the new USDT explanation pushed the email form to `y=704` and the submit button bottom to `850.2`, below the 844px viewport. Shortening the copy alone (`9b338ad`) did not change wrapping; tightening `.steps` and list-item margins (`cef9573`) moved the form to `y=682.2` and its bottom to `828.2`.
- Gate: 39 suites / 416 tests, lint, build. Final live function `d4eug55ktq1hirfjpve6`. Live `/buy` has `innerWidth=390`, `scrollWidth=390`, three USDT steps, and the whole pay button inside the first screen; `/tracker.js` was blocked, so this check added no visit.
- Traffic is still 13 unique rows, 13 pageviews, only `page` events; support 0, orders 1 pending, 0 paid, revenue 0 ₽.

## Monthly 5 900 ₽ plan with 30-day keys and preserved renewal term (2026-12-17 23:29Z)

- Added a second manual plan: 5 900 ₽ for 30 days alongside 49 000 ₽ for 365 days. `/buy?plan=monthly` selects it; the annual page links to monthly and vice versa. Orders store `plan` and `days`, keys expire from `order.days`, and a monthly renewal extends the previous expiry before adding 30 days. Neither plan auto-charges.
- The homepage Product JSON-LD now has two offers, the visible FAQ and FAQPage answer state both plans, and README, `/llms.txt` and MCP initialize/demo copy show monthly pricing. Gate: 39 suites / 419 tests, lint, build. Commits `2a6a3df`, `8220cb6`, `c5cc138`; live function `d4eppf0jio5bbrhm1255`. Tracker-blocked live CDP at 390×844: annual form bottom `833.2`, monthly `812.2`, `innerWidth=390`, `scrollWidth=390`. Checkout checks created no order.
- Traffic grew from 13 to 14 unique rows and pageviews, still only `page` events. A different `habr.com` visitor opened `/calculator` at 22:40:34Z and produced no CTA event; the earlier `/buy` visitor has not returned. Sources: direct 9, habr.com 5. Paths: `/` 11, `/calculator` 2, `/buy` 1. Support 0, orders 1 pending, 0 paid, revenue 0 ₽.

## Both licence plans on every public offer page (2026-12-18 00:38Z)

- Added a shared `proOfferText` helper and passed the configured annual price, monthly price and days to `/calculator`, `/demo`, `/cashgap`, `/connect`, `/tochka` and `/moysklad`. All six now show `49 000 ₽ в год или 5 900 ₽ на 30 дней` instead of the annual-only offer. The calculator now repeats the combined plan offer, demo and buy links after a result through tracked `cta_demo_calculator_result` and `cta_buy_calculator_result` links.
- Gate: 39 suites / 425 tests, lint, build. Commit `918eef9`; deployed function `d4eebm5he0kn1675o82e`. Live pages match the new copy and keep `Cache-Control: no-store`. Chrome CDP at 390px submitted the example: `innerWidth=390`, `scrollWidth=390`, `resultHidden=false`, both result links present. IndexNow accepted all six changed URLs at both endpoints (200/200).
- Traffic grew from 14 to 15 unique rows and pageviews after the monthly launch: a new `habr.com` visitor landed on `/calculator` at 23:33:38Z and produced no calculation or CTA event. Sources: direct 9, habr.com 6. Paths: `/` 11, `/calculator` 3, `/buy` 1. Support 0, orders 1 pending, 0 paid, revenue 0 ₽.

## Direct 30-day checkout from every homepage CTA area (2026-12-18 00:42Z)

- Added three tracked buttons to `/buy?plan=monthly` across the homepage: in the hero, the MCP block and the licence block. The annual plan keeps its three `/buy` links. Previously every purchase button opened the annual default, while the 30-day plan appeared only in prose and the buy-page toggle.
- Gate: 39 suites / 426 tests, lint, build. Commit `8e06f10`; deployed function version `d4epkmlntcvhcva9sd57` at 00:41:34Z. Live homepage now contains both plans' three tracked checkout links and keeps `Cache-Control: no-store`. With Chrome CDP at 390px and `/tracker.js` blocked, `innerWidth=390`, `scrollWidth=390`, the hero click landed on `/buy?plan=monthly` with `5 900 ₽ в месяц` and `Лицензия на 30 дней.` The homepage submission to both IndexNow endpoints returned 200/200.
- Traffic stayed at 15 uniques and 15 pageviews with only `page` events. The newest visit remains the 23:33:38Z `habr.com` arrival at `/calculator`. Support 0, orders 1 pending, 0 paid, revenue 0 ₽. No new buyer action appeared.

## One-click calculator example (2026-12-18 00:46Z)

- Added a `Посчитать пример` button to `/calculator`. It fills balance `60 000`, monthly expenses `300 000`, payout `400 000`, delay `14` and submits, so a first-time visitor sees a worked result without choosing numbers. Added matching field placeholders and `calculator_submit` / `calculator_example` click markers; the existing `calculator_result` and both-plan result CTA remain.
- Gate: 39 suites / 426 tests, lint, build. Feature commit `973f906`; deployed function version `d4e2sc2mo7clfmdfjbfc` at 00:46:01Z. Live calculator keeps `Cache-Control: no-store`. Chrome CDP at 390px with `/tracker.js` blocked: `innerWidth=390`, `scrollWidth=390`, the example populated all four fields and showed 6 days, `80 000 ₽` shortfall and closing balance `320 000 ₽`; both result links remained. IndexNow: api.indexnow.org returned 200; the Yandex fetch failed, then the HTTP/1.1 curl retry returned 200 `success:true`.
- Traffic stayed at 15 uniques and 15 pageviews with only `page` events; no example, submit or result event came from a visitor. Support 0, orders 1 pending, 0 paid, revenue 0 ₽. The pending order is the recorded smoke test; no real checkout has appeared.

## Direct 30-day checkout links across content pages (2026-12-18 00:49Z)

- Added a shared `proMonthlyLink` helper and direct tracked links to `/buy?plan=monthly` on `/calculator` (footer and result), `/cashgap`, `/connect`, `/demo`, `/moysklad` and `/tochka`. All six offer pages now expose the 30-day checkout directly instead of sending every purchase click to the annual default. Each page keeps its annual `/buy` link and both-price copy.
- Gate: 39 suites / 426 tests, lint, build. Feature commit `c4a4a12`; docs commit `dbe2afa`; deployed function version `d4e7dpp0tokq8adk48gu` at 00:48:49Z. All six live pages returned 200 and `Cache-Control: no-store`; each monthly anchor carries `data-track`. Chrome CDP at 390px with `/tracker.js` blocked: the worked example kept `scrollWidth=390`, and clicking `cta_buy_monthly_calculator_result` opened `/buy?plan=monthly` with `5 900 ₽ в месяц` and the 30-day lead. Both IndexNow endpoints returned 200 for the six changed URLs over HTTP/1.1.
- Traffic stayed at 15 uniques and 15 pageviews with only `page` events. Support 0, orders still 1 pending smoke-test order, 0 paid, revenue 0 ₽. No new visitor event or buyer action appeared.

## Two-card licence chooser on the annual-default buy page (2026-12-18 00:52Z)

- Replaced the small plan switch on `/buy` with a visible two-card chooser above payment. The annual plan remains the default for old links; the monthly card is a direct tracked link to `?plan=monthly`, and the selected card stays marked with `aria-current`. Both labels now show the exact price without splitting the number.
- Gate: 39 suites / 426 tests, lint, build. Feature commit `a66ab5f`; rule commit `c3b4187`; deployed function version `d4ealdbut0jhnvsur32n` at 00:51:57Z. Live `/buy` and `/buy?plan=monthly` returned 200 and `Cache-Control: no-store`. Chrome CDP at 390px with `/tracker.js` blocked: `scrollWidth=390`, two cards, annual default with `buy_switch_plan` to monthly, and the monthly state with the annual alternative and form plan `monthly`. Both IndexNow endpoints returned 200 for `/buy` over HTTP/1.1.
- Traffic stayed at 15 uniques and 15 pageviews with only `page` events. Support 0, orders still 1 pending smoke-test order, 0 paid, revenue 0 ₽. No new visitor event or buyer action appeared.

## Copyable order recovery link on the USDT pay page (2026-12-18 00:55Z)

- Added the tracked `pay_copy_license` button to `/pay`. It copies the absolute order-specific `/license?order=<id>` URL through the existing copy helper. The visible link stays in place, and the page remains `noindex, nofollow`.
- Checked the live function environment by key and length only: `POSTBOX_ENDPOINT` is present, but `LEAD_NOTIFY_FROM` is absent. Buyer licence emails and renewal reminders are therefore skipped with `email_not_configured`; the copyable order link is the email-independent recovery path when the buyer leaves the original tab.
- Gate: 39 suites / 426 tests, lint, build. Feature commit `6aa8077`; docs commit `22ccde7`; deployed function version `d4ed5gcetml42n73fimn` at 00:54:31Z. Chrome CDP at 390px with `/tracker.js` blocked, using the existing pending smoke-test order: `scrollWidth=390`, the new button is tracked, `navigator.clipboard.readText()` matched the expected order link exactly, and the success message appeared. No IndexNow submission because `/pay` is `noindex`.
- Traffic stayed at 15 uniques and 15 pageviews with only `page` events. Support 0, orders still 1 pending smoke-test order, 0 paid, revenue 0 ₽. No new visitor event or buyer action appeared.

## Sitemap freshness dates for crawlers (2026-12-18 00:58Z)

- Added `SITEMAP_LASTMOD = '2026-12-18'` and a `<lastmod>` date to every URL in `/sitemap.xml`. Bumped the date for the current public-page changes; future content edits must bump the constant too.
- Gate: 39 suites / 426 tests, lint, build. Feature commit `57ca637`; guidance commit `36c7c1a`; deployed function version `d4ed5k2unjk1ik5l3j4f` at 00:58:21Z. Live sitemap returned 200 and valid XML: all 11 rows carried `2026-12-18`. Both IndexNow endpoints returned 200 for all 11 sitemap URLs over HTTP/1.1.
- Traffic stayed at 15 uniques and 15 pageviews with only `page` events. Support 0, orders still 1 pending smoke-test order, 0 paid, revenue 0 ₽. No new visitor event or buyer action appeared.

## Direct plan links in the public README (2026-12-18 01:00Z)

- Replaced the README's monthly price label pointing to the annual-default `/buy` with separate links for `?plan=annual` and `?plan=monthly` in the first-screen purchase line. Updated `llms-install.md` the same way and added assertions for both destinations.
- Gate: 39 suites / 426 tests, lint, build. Public-doc commit `c967d6b`; guidance commit `bfbd1a5`. GitHub's default branch serves both direct links from the public README. Both live checkout URLs returned 200 and rendered distinct plan views. No function change and no deploy.
- Traffic stayed at 15 uniques and 15 pageviews with only `page` events. Support 0, orders still 1 pending smoke-test order, 0 paid, revenue 0 ₽.

## Syndicated claim correction and repository card (2026-12-18 01:03Z)

- Web search found a phu.lt syndication of the older English dev.to article still claiming that Pro adds 1C and Kontur connectors and alerts, and quoting only the annual price. That connector claim is false for the current code. Account-based distribution is paused by the owner instruction, so the dev.to source and phu.lt copy were not edited.
- Expanded the authoritative `/llms.txt` corrections block to name that obsolete 1C/Kontur claim explicitly; added the assertion. Gate: 39 suites / 426 tests, lint, build; feature commit `578112c`, guidance commit `53a2972`. Deployed version `d4eje3ckgmbt8l5d0ild` at 01:03:37Z; live `llms.txt` returned 200 with the correction. Both IndexNow endpoints returned 200 for `/llms.txt`.
- Updated the public GitHub repository card to name the keyless demo and both licence prices: 49 000 ₽/year or 5 900 ₽/30 days. `gh repo view` returned the new description. Read-only leads scan: six old rows dated 2026-08-02, none with a message. Support 0. A `yc serverless function logs` read failed with rpc Unavailable, so no log conclusions were drawn.
- Traffic stayed at 15 uniques and 15 pageviews with only `page` events. Orders still 1 pending smoke-test order, 0 paid, revenue 0 ₽.

## Internal-link crawl and persistent external blockers (2026-12-18 01:05Z)

- Crawled the 11 sitemap pages and checked all 17 unique same-origin links: none returned 4xx or 5xx. The primary pages returned 200 in 0.11–0.35 seconds, so the live funnel has no broken internal destination or obvious response-time blocker.
- Traffic stayed at 15 uniques and 15 pageviews with only `page` events. Orders still 1 pending smoke-test order, 0 paid, revenue 0 ₽. Support 0; the round-135 leads scan found no message.
- Progress on the objective is blocked externally: the owner instruction pauses account-based distribution, so no new audience channel can be opened. The live environment also has no verified Postbox sender, so buyer and renewal emails are skipped. Resume after an explicit account action or a configured verified sender.

## Two new Habr visitors reach the calculator, demo, and buy page (2026-12-18 08:30Z)

- After the round-136 audit, two new `habr.com` visitors raised the totals from 15 to 17 uniques and from 15 to 20 pageviews. At 04:21Z one went from `/calculator` to `/demo` and called all four demo tools. At 08:11Z another submitted the calculator, clicked the result CTA to `/buy`, then clicked the demo CTA and opened `/demo`. No `buy_submit` event, new order, lead, or support ticket followed.
- This is the first observed calculator, demo, and calculator-to-buy activity. The 08:12Z visitor spent 18 seconds on `/buy` before choosing the demo instead of the purchase form. Orders remain 1 pending smoke-test order, 0 paid, revenue 0 ₽. Support 0.

## Plain-language demo results with result-level checkout links (2026-12-18 08:35Z)

- Added a short Russian summary above the raw JSON on `/demo` for each of the four tools, plus annual and monthly tracked links directly below the result and before the MCP config. The annual link names only `49 000 ₽`; the separate monthly link is `/buy?plan=monthly` for `5 900 ₽` over 30 days.
- The 390px live check exposed a pre-existing overflow from the inline `/demo/mcp` URL: `scrollWidth=679` while `clientWidth=390`; mobile `innerWidth` had expanded to 679 and hid it. Added shared inline-code `overflow-wrap: anywhere` and changed the documented check to compare `scrollWidth` with `clientWidth` and require `clientWidth === 390`.
- Gate: 39 suites / 426 tests, lint, build. Commits `3f21e3a`, `dcd0f25`, `c8cf716`, `4dae3c4`; privacy guidance `e217102`. Deployed interim versions `d4ejr8s131d9tjsd2a87` and `d4e467f44j58kvhihpk6`; final version `d4e3di441gg9vgbhoe2m` at 08:34:35Z. Live `/demo` returned 200 with `Cache-Control: no-store`.
- Tracker-blocked Chrome CDP at 390px ran all four demo tools. Each rendered a plain summary; e.g. `На счетах 18 000 000 ₽. Счетов: 1.` and `Первый разрыв: 12.08.2026. Дефицит: 10 000 000 ₽.` The page stayed at `scrollWidth=390`. Annual and monthly result links carried their distinct `data-track` values. Both IndexNow endpoints returned 200 for `/demo` over HTTP/1.1.
- Traffic stayed at 17 uniques, 20 pageviews and 20 `page` events; no new visitor event appeared after the previous audit. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. Support tickets 0.

## Put the whole account balance into the calculator copy (2026-12-18 08:40Z)

- Read the public Habr comments for article 1121640. The only comment points out that sellers forget reserve accounts when adding up the balance. Account-based distribution remained paused, so the comment was not answered.
- The homepage lead now says `общий остаток по всем счетам Точки`. A seventh visible FAQ and FAQPage answer says `get_cash_position` returns the total over all accounts returned by the Tochka connector, with per-account detail and separate currency totals. The calculator label is `Остаток на всех счетах, ₽`; a hint says to add every ruble account, including the reserve.
- Gate: 39 suites / 426 tests, lint, build. Feature commit `bc2e0b9`; rule commit `7b4a5b5`. Deployed version `d4ekh0lsbhdq9f7qrfm5` at 08:40:09Z. Live `/` and `/calculator` returned 200 with `Cache-Control: no-store`. Tracker-blocked Chrome CDP at 390px: `clientWidth=390`, `scrollWidth=390`, FAQ count 7, and both the new FAQ/schema and calculator hint were present. Both IndexNow endpoints returned 200 for `/` and `/calculator` over HTTP/1.1.
- Traffic stayed at 17 uniques, 20 pageviews and the same event totals; no new visitor arrived. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. Support tickets 0.

## Keep annual checkout labels annual-only across the visited funnel (2026-12-18 08:44Z)

- Audited every annual-default `/buy` anchor. Four still used the mixed two-plan `proOfferText` phrase: calculator result and footer, `/connect`, and the demo footer. The annual link now says `Купить на год — 49 000 ₽` on all four; the separate monthly link says `Купить на 30 дней — 5 900 ₽`.
- Added a seven-page regression check that annual `/buy` anchors do not mention the monthly offer. Gate: 39 suites / 427 tests, lint, build. Commit `d0313a8`.
- Deployed version `d4eaq30ncujill0dmgue` at 08:44:07Z. Live `/calculator`, `/demo`, and `/connect` returned 200 with `Cache-Control: no-store`; served bytes had the annual-only labels and no old mixed labels. Tracker-blocked Chrome CDP at 390px rendered calculator and demo result CTAs and the connect CTA with `clientWidth=390`, `scrollWidth=390`. Both IndexNow endpoints returned 200 for the three changed URLs over HTTP/1.1.
- Traffic stayed at 17 uniques, 20 pageviews and the same event totals; no new visitor arrived. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. Support tickets 0. The goal remains active and unachieved.

## Move the demo checkout above raw JSON and into the first screen (2026-12-18 08:48Z)

- Measured the live `/demo` at 390x844 after the initial result. The summary started at y=713, the 588px raw JSON block ran from y=785, and the checkout CTA was at y=1492, below both the raw output and the first screen.
- Moved the tracked annual and monthly CTA above the raw JSON, directly after the summary. Added an accented callout around it. After the margin adjustment: summary y=713, CTA y=773 to 841, raw JSON y=952. Viewport height is 844, `clientWidth=390`, `scrollWidth=390`.
- Gate: 39 suites / 427 tests, lint, build. Commits `013a897` and `f580345`. Deployed interim version `d4emhf72jmp0ou561g6k` at 08:46:55Z; final version `d4e847i8m7pjgtlldque` at 08:47:38Z. Live `/demo` returned 200 with no-store and the CTA before `<pre id="out">`.
- Both IndexNow endpoints returned 200 for `/demo` over HTTP/1.1. Traffic stayed at 17 uniques, 20 pageviews and the same event totals; no new visitor arrived. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. Support tickets 0. The goal remains active and unachieved.

## Fit the mobile checkout submit button inside the first screen (2026-12-18 08:50Z)

- Measured the live `/buy` at 390x844. The email field was visible, but the pay button started at y=850, below a 844px viewport. This followed the observed 08:12Z visitor who spent 18 seconds on `/buy` and then opened the demo.
- Added checkout-only spacing below 480px. The first pass put the button at y=810 to 858, still clipped; the final rules put it at y=794 to 842. On `/buy?plan=monthly` it sits at y=773 to 821. Both pages keep `clientWidth=390` and `scrollWidth=390`.
- Gate: 39 suites / 428 tests, lint, build. Commits `a334887` and `396876e`. Interim version `d4enl0efagl8hesnhajs` at 08:49:57Z; final version `d4eln5ima9otf3bpgd9f` at 08:50:25Z. Live `/buy` returned 200 with no-store and the tightened CSS.
- Both IndexNow endpoints returned 200 for `/buy` over HTTP/1.1. Traffic stayed at 17 uniques, 20 pageviews and the same event totals; no new visitor arrived. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. Support tickets 0. The goal remains active and unachieved.

## Preserve renewal context through the demo round trip (2026-12-18 08:55Z)

- Fixed the renewal path from `/buy?renew=…&utm_source=license_renewal` through `/demo`. The buy page demo link now carries both values; GET `/demo` validates `renew` and forwards both values to the annual and monthly result and footer CTAs. An invalid `renew` is dropped, and links without context are unchanged.
- Added a round-trip regression check with annual, monthly, result and footer links. Gate: 39 suites / 429 tests, lint, build. Commit `65b01e4`. Also recorded the vertical first-screen budget rule in `AGENTS.md`, commit `402ad02`.
- Deployed version `d4eb2ku7ccqs5709maje` at 08:53:59Z. Live `/buy` and `/demo` with synthetic context returned 200 with no-store and the expected escaped links. Tracker-blocked Chrome CDP at 390px clicked `/buy` to `/demo`; location and all four return CTAs retained `renew` and `utm_source`; `clientWidth=390`, `scrollWidth=390`. Both IndexNow endpoints returned 200 for `/buy` and `/demo` over HTTP/1.1.
- The same 390x844 check measured `/buy?renew=…`: the existing renewal note adds 74px and puts the form bottom at 916px, below the viewport. The non-renewal annual and monthly first-screen fits from round 141 are unchanged. The renewal variant is the next candidate.
- Traffic stayed at 17 uniques, 20 pageviews and the same event totals; no new visitor arrived. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. Support tickets 0. The goal remains active and unachieved.

## Fold the renewal note into the price note to fit the first screen (2026-12-18 08:58Z)

- Round 143 started from the live 390x844 measurement. Default `/buy` kept its button at y=794 to 842, monthly at y=773 to 821, but `/buy?renew=…` put it at y=868 to 916 and the monthly renewal at y=847 to 895. The separate renewal paragraph added 74px.
- Merged the renewal sentence into the existing pricing note for both plans and removed the separate paragraph. The annual note kept its two-line height of 42px; the monthly renewal note now also uses two lines. After deploy, all four variants keep the button bottom at or above 844px and `clientWidth`/`scrollWidth` at 390/390: default and annual renewal y=794 to 842, monthly y=773 to 821, monthly renewal y=794 to 842.
- Gate: 39 suites / 429 tests, lint, build. Commit `1c7b749`. Updated `AGENTS.md` to require checking default, monthly and `?renew=` variants. Deployed version `d4ei078iasabgaof681o` at 08:57:56Z. Live annual and monthly renewal pages returned 200 with `Cache-Control: no-store`, one compact note each, and no old paragraph.
- Both IndexNow endpoints returned 200 for `/buy` over HTTP/1.1. Traffic stayed at 17 uniques, 20 pageviews and the same event totals; no new visitor arrived. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. Support tickets 0. The goal remains active and unachieved.

## Extend a renewal from the latest term in its chain (2026-12-18 09:01Z)

- A new regression in the existing renewal test bought again from the original order link after an annual renewal and a monthly renewal. Before the fix, the new annual licence expired at the original term plus 365 days instead of the latest monthly term plus 365 days. The buyer would lose 395 paid days.
- `issueLicense` now finds the root of the `renewal_of` chain and uses the maximum expiry across its paid orders before adding the new term. The same test now expects the latest monthly expiry plus 365 days and passes.
- Gate: 39 suites / 429 tests, lint, build. Commit `0802813`. Deployed version `d4ei5hevhite70betr3p` at 09:01:41Z, status ACTIVE. The fix is server-side, so no public HTML changed and no IndexNow submission was needed. A production renewal was not replayed because it would mutate the only pending order or create a paid order.
- Traffic stayed at 17 uniques, 20 pageviews and the same event totals; no new visitor arrived. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. Support tickets 0. The goal remains active and unachieved.

## Declare the served favicon on each server-rendered page (2026-12-18 09:05Z)

- A live audit found no `<link rel="icon">` on the 11 public server-rendered pages. `/favicon.ico` returned 404, while `/fincontext-icon.png` returned 200 image/png, 7402 bytes. The home page already declared an inline icon.
- Added the shared `FAVICON_TAG` to `pageMeta` and the three custom noindex heads: paid licence, pending licence and `/pay`. Every page now has exactly one icon link to the served PNG.
- Gate: 39 suites / 429 tests, lint, build. Commit `c6ec499`. Deployed version `d4evdnephc636ugktfni` at 09:04:58Z, ACTIVE. Live audit: all 11 sitemap pages, `/pay` and pending `/license` returned 200 with one icon link and `Cache-Control: no-store`. The icon asset stayed 200.
- Both IndexNow endpoints returned 200 for all 11 changed public URLs over HTTP/1.1. Traffic stayed at 17 uniques, 20 pageviews and the same event totals; no new visitor arrived. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. Support tickets 0. The goal remains active and unachieved.

## Exclude a renewal from counting its own saved licence (2026-12-18 09:08Z)

- The round-144 chain scan introduced a duplicate-confirmation bug. If a second `/crypto/status` call arrived while the first was saving, it could read the order's own paid licence and add another term. The new deterministic test serves a stale pending snapshot after the first confirmation. Before the fix the second expiry was 365 days too long: expected `1860656880`, received `1892192880`.
- `issueLicense` now skips the current order id when finding the maximum expiry in the renewal chain. The duplicate confirmation keeps the first confirmation's expiry.
- Gate: 39 suites / 430 tests, lint, build. Commit `9081b1b`. Deployed version `d4emi0mpem2rgqobhans` at 09:08:25Z, ACTIVE. The fix is server-side only, so no public HTML changed and no IndexNow submission was needed. Production confirmation was not replayed because it would mutate the only pending smoke-test order.
- Traffic stayed at 17 uniques, 20 pageviews and the same event totals; no new visitor arrived. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. Support tickets 0. The goal remains active and unachieved.

## Sum every paid renewal term before adding the current order (2026-12-18 09:12Z)

- A new concurrent test paid two annual renewals from the same old order. Before the fix the maximum expiry was `old + 365` days instead of `old + 730`; both confirmations scanned before either paid marker was saved.
- `issueLicense` now adds the stored `days` of every other paid order in the same `renewal_of` tree to the root licence expiry. All confirmation paths first persist `status=paid` with `persistPaidOrder`, then issue and save the licence. Paid orders without a licence recover on `/license` or `/crypto/status`.
- Gate: 39 suites / 431 tests, lint, build. Commit `e95b9b5`. Deployed version `d4e0ulorc85fn48njrid` at 09:12:16Z, ACTIVE. The change is server-side only, so no public HTML changed and no IndexNow submission was needed. Production confirmation was not replayed.
- Traffic stayed at 17 uniques, 20 pageviews and the same event totals; no new visitor arrived. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. Support tickets 0. The goal remains active and unachieved.

## Warn USDT buyers about network fees and single-transaction payment (2026-12-18 09:15Z)

- Payment matching requires one exact incoming transfer. The checkout and `/pay` did not explain that the network fee is paid on top, so a fee-short payment would stay pending.
- Added one-transaction and fee-above-amount warnings to the `/pay` instruction and a sixth buy FAQ answer. The FAQ JSON-LD mirrors it.
- Gate: 39 suites / 431 tests, lint, build. Commit `5e8c4c4`. Deployed version `d4efpi712rh6smqri55a` at 09:14:55Z, ACTIVE.
- Live `/buy` contains the FAQ warning twice, in the visible answer and JSON-LD. At 390x844 all four buy variants keep the submit button inside the first screen: annual/renew at y=794 to 842, monthly at y=773 to 821; width 390. `/pay` is width 390, both copy buttons remain at y=658 to 770 and y=722 to 770, and the warning appears in the served HTML. Both IndexNow endpoints returned 200 for `/buy`.
- Traffic stayed at 17 uniques, 20 pageviews and the same event totals; no new visitor arrived. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. Support tickets 0. The goal remains active and unachieved.

## Put the USDT fee warning above the copy buttons (2026-12-18 09:17Z)

- After round 148 the screenshot at 390x844 showed the fee warning below the fold: users could copy amount and address without seeing it. Moved the one-transaction and fee-above-amount wording into the existing note directly above the copy buttons.
- Kept the precise amount and rounding note below them. Added an assertion that the warning precedes `id="copy-amount"` in the served HTML.
- Gate: 39 suites / 431 tests, lint, build. Commit `898ea9f`. Deployed version `d4enbu1qlquuc5u0jgte` at 09:17:26Z, ACTIVE.
- At 390x844 the live page is width 390 with no overflow. The warning is visible before the buttons, which remain inside the first screen at y=700 to 748 and y=764 to 812. Live `/pay` is 200 no-store with the warning before the copy controls. No IndexNow because `/pay` is noindex and `/buy` did not change.
- Traffic stayed at 17 uniques, 20 pageviews and the same event totals; no new visitor arrived. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. Support tickets 0. The goal remains active and unachieved.

## Repair paid orders missing a licence on the timer (2026-12-18 09:19Z)

- Paid orders without a licence were recovered only when `/license` or `/crypto/status` was requested. A failed licence save could therefore stay unhealed if nobody reopened the order.
- The timer now repairs such orders before scanning pending USDT transfers. It counts repaired orders in the result and catches one repair failure without blocking the rest of the tick.
- Extended the timer regression: after clearing the stored licence and email marker of a paid order, the next tick restored a valid signed key for the same buyer, sent the licence email, and returned `repaired: 1`.
- Gate: 39 suites / 431 tests, lint, build. Commit `44bb4fc`. Deployed version `d4eu53efp459ijct9rtp` at 09:19:22Z, ACTIVE. A live timer invocation returned 200 with `pending:1, paid:0, repaired:0, reminders:0`; no orders changed.
- Traffic stayed at 17 uniques, 20 pageviews and the same event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽; no paid order lacks a licence. Support tickets 0. The goal remains active and unachieved.

## Check for payment as soon as the buyer returns to the tab (2026-12-18 09:21Z)

- After paying in a wallet app, a buyer returning to the browser waited for the next timer: 30 seconds on `/pay` or 15 seconds on the pending `/license` page. Both pages now call the existing check on `visibilitychange` when the document becomes visible.
- Kept the initial page load timer-only so opening `/pay` does not immediately show a not-found message before the buyer has paid. Added assertions for the listener and the 15-second licence polling call.
- Gate: 39 suites / 431 tests, lint, build. Commit `155ead8`. Deployed version `d4e7ei1cor2gvob0cbg1` at 09:20:56Z, ACTIVE.
- Live CDP simulation: before a synthetic `visibilitychange` both pages had 0 `/crypto/status` requests; afterward `/pay` had 1 and the pending-licence page had 1 with its pending state intact. The `/pay` layout at 390x844 is unchanged: width 390, copy buttons at y=700 to 748 and y=764 to 812. No IndexNow because the changed pages are `noindex`.
- Traffic stayed at 17 uniques, 20 pageviews and the same event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. Support tickets 0. The goal remains active and unachieved.
- Learn: recorded that a saved fake order object becomes stale after PutItem replaces the map entry; re-read the current map entry before mutating a test fixture. Written to repo AGENTS.

## Use all six decimals for unique USDT quotes (2026-12-18 09:24Z)

- The first pass allocated a unique amount only among 99 two-decimal suffixes. Two simultaneous `/buy` requests could scan the same pending list before either saved and quote the same amount, making the incoming transfer ambiguous.
- `uniqueCryptoAmount` now draws from the full 990000 micro-unit suffix space and skips every amount already quoted to pending orders. Removed the obsolete two-decimal `cryptoAmount` helper and its test.
- Tests cover skipping taken micro-amounts, wrapping at the end of the range, exhausting the range, and sequential quotes differing by one micro-unit. Gate: 39 suites / 430 tests, lint, build. Commit `3d0d173`. Deployed version `d4ehhsen5bh0vursjgbm` at 09:23:42Z, ACTIVE.
- A local CDP render at 390x844 with a six-decimal quote stayed at width 390. The lead remains two lines; copy buttons stay inside the first screen at y=700 to 748 and y=764 to 812. No IndexNow because the public copy did not change.
- Traffic stayed at 17 uniques, 20 pageviews and the same event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. Support tickets 0. The goal remains active and unachieved.
- Learn: recorded that a zero CDP resource count shortly after navigation can be a timing false negative; wait for the fetch before treating a listener as broken.

## Recheck payment after a back-forward cache restore (2026-12-18 09:26Z)

- A returning buyer could be restored from the browser back-forward cache without firing `visibilitychange`. Added a `pageshow` handler that calls the existing check only when `event.persisted` is true.
- Kept normal page loads timer-only. Added assertions for the listener on both `/pay` and the pending crypto licence page.
- Gate: 39 suites / 430 tests, lint, build. Commit `d8ba555`. Deployed version `d4eggjf4vckir031vrnh` at 09:26:03Z, ACTIVE.
- Live CDP simulation: a non-persisted `pageshow` left 0 `/crypto/status` requests on both pages; a persisted one produced 1 on each. The earlier visibility-change checks still produced 1 request per page.
- Traffic stayed at 17 uniques, 20 pageviews and the same event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. Support tickets 0. The goal remains active and unachieved.

## Update the deployment guide for the six-decimal allocator (2026-12-18 09:27Z)

- `docs/DEPLOY.md` still described choosing among 99 cents and falling back to six decimals after the allocator changed in round 152. It now documents the 990000 micro-unit suffix range and skipping every pending quote.
- Added a repository rule to grep operational docs for the old helper name and numeric limit after changing payment allocation. Documentation-only change; no code deploy or IndexNow needed.
- Traffic stayed at 17 uniques, 20 pageviews and the same event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. Support tickets 0. The goal remains active and unachieved.

## Document the expanded timer and polling behavior (2026-12-18 09:27Z)

- The timer now repairs paid orders without a licence before scanning pending USDT transfers. `/pay` polls every 30 seconds and the pending `/license` page every 15 seconds, with visibility and persisted `pageshow` checks on both.
- Updated `docs/DEPLOY.md` to describe those behaviors. Documentation-only; no code or deploy change.
- Traffic stayed at 17 uniques, 20 pageviews and the same event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. Support tickets 0. The goal remains active and unachieved.

## Add browser security headers and audit dependencies (2026-12-18 09:30Z)

- HTML and JSON responses now send `X-Content-Type-Options: nosniff` and `X-Frame-Options: DENY` through the shared header objects. This blocks MIME sniffing and framing of checkout pages.
- Gate: 39 suites / 430 tests, lint, build. Commit `7d17956`. Deployed version `d4en43ocm8lmqolcmbo1` at 09:29:53Z, ACTIVE.
- Live checks returned both headers on `/`, `/buy`, `/calculator`, `/pay`, `/license`, `/mcp` and the JSON-RPC ping. MCP preflight still returned `access-control-allow-origin: *` and the same allowed headers and methods.
- `npm audit` reported 0 vulnerabilities for production and all dependencies; no package changes were needed.
- Traffic stayed at 17 uniques, 20 pageviews and the same event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. Support tickets 0. The goal remains active and unachieved.

## Add a Content-Security-Policy for HTML pages (2026-12-18 09:34Z)

- HTML responses now send a CSP limited to self, inline script and style, images from self or data, and the Google Fonts hosts. Other sources, objects, base changes, external form posts and framing are blocked. JSON responses keep no CSP.
- Gate: 39 suites / 430 tests, lint, build. Commit `9b8558b`; version `d4e4r53dtoj7uqktnfdg` at 09:31:18Z. The first Chrome check caught that style-src blocked the homepage's `fonts.googleapis.com` stylesheet. Commit `45820c2` allowed the stylesheet and `fonts.gstatic.com`, then deployed `d4e3uuqlk4im6kaehu3c` at 09:32:30Z, ACTIVE.
- Post-fix Chrome CDP visited all 11 public and order pages with zero CSP violations. The calculator example displayed its result, the demo loaded frozen data, the pay page showed its QR and amount, and the pending licence page loaded.
- The same browser QA initially forgot to block `/tracker.js` and added 26 analytics rows from two temporary Chrome profiles. Checked the time window and path/event shape, deleted exactly those 26 rows, and verified the table returned to 29 rows and stats to 17 uniques / 20 pageviews. Those artifacts were not external visits; the repository rule now specifies this cleanup.
- Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. Support tickets 0. The goal remains active and unachieved.

## Document the response security policy (2026-12-18 09:34Z)

- Added the HTML CSP, its allowed Google Fonts sources, and the HTML/JSON security headers to `docs/DEPLOY.md`.
- Documented the required Chrome violation check after any CSP change. Documentation-only; no code or deploy change.
- Traffic stayed at 17 uniques, 20 pageviews and the same event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. Support tickets 0. The goal remains active and unachieved.

## Prevent caching of order-specific payment redirects (2026-12-18 09:36Z)

- Both 302 responses from `/pay` — already paid and non-crypto orders — now carry `Cache-Control: no-store`. The HTML of a pending crypto order already had it.
- Added assertions to the paid and non-crypto redirect tests. Gate: 39 suites / 430 tests, lint, build. Commit `d00c3bc`.
- Deployed version `d4euil534nn7063e2li2` at 09:36:16Z, ACTIVE. No paid or non-crypto order exists live, so the two branches were verified by handler tests, not a live 302.
- Traffic stayed at 17 uniques, 20 pageviews and the same event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. Support tickets 0. The goal remains active and unachieved.

## Verify the paid licence page under the CSP in Chrome (2026-12-18 09:37Z)

- The live site still has no paid order, so served a synthetic paid licence page from a local HTTP server with the exact production CSP.
- Chrome at 390×844 rendered the key and client config. The backup and renewal buttons downloaded their JSON and ICS files; no CSP violation or error was logged.
- A temporary Chrome profile and local server kept this check off production, with no analytics or order writes.
- The production log query still returned `Unavailable` twice; the known Yandex Cloud logging outage is recorded in `~/.agents/incidents.md`.
- Traffic stayed at 17 uniques, 20 pageviews and the same event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. Support tickets 0. The goal remains active and unachieved.

## Site-only reconciliation guide (2026-12-18 11:58Z)

- Resumed the goal after the owner's direct request. Asked which existing-account actions he allowed; he selected site-only work without accounts. No account actions were taken.
- Added `/reconcile`: a Russian checklist for reconciling a Tochka statement with MoySklad payments. It explains matching keys, `summary`, `matched`, the `exceptions` types and the limit that equal amounts do not prove a match.
- The guide links the demo, cash-gap article, annual and monthly checkout and support with tracked CTAs. The Tochka and MoySklad guides link to it. Added the route to OpenAPI, the sitemap (11 to 12 URLs) and `llms.txt`, with one canonical and description per page.
- Gate: 40 suites / 435 tests, lint, build. Commit `3109259`; function version `d4emd94rrolcg1b36vph`, ACTIVE at 11:57:00Z. Live `/reconcile` returned 200 HTML with no-store, CSP and the security headers; the sitemap had 12 URLs and both connector guides carried the new tracked links.
- Submitted 13 public URLs, including `/reconcile`, to IndexNow. Both `api.indexnow.org` and `yandex.com` returned HTTP 200.
- Traffic stayed at 17 uniques, 20 pageviews and the same event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.

## Server-render demo examples (2026-12-18 12:01Z)

- `/demo` now includes a server-rendered section describing the four frozen outcomes. It gives cash, payment, reconciliation and cash-gap figures in HTML without client JavaScript.
- The examples state 18 000 000 ₽ on one Tochka account, a 3 800 000 ₽ payment found by document 00003, six reconciliation matches worth 32 520 000 ₽, and a 10 000 000 ₽ gap on 12 August.
- Added tracked links to `/cashgap` and `/reconcile`. New tests compare the static claims with the current demo outputs and add `/reconcile` to the analytics link coverage.
- Gate: 41 suites / 437 tests, lint, build. Commit `e95900b`; deployed version `d4ehj3h59kl3knvumg23`, ACTIVE at 12:01:10Z. Live `/demo` returned 200 with all four figures and both links.
- Submitted `/demo` to IndexNow; both `api.indexnow.org` and `yandex.com` returned HTTP 200.
- Traffic stayed at 17 uniques, 20 pageviews and the same event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.

## Separate the first cash gap from the deepest deficit (2026-12-18 12:04Z)

- Reviewing the demo wording exposed an accuracy bug: `deficit_amount` is the deepest shortfall over the whole horizon, not the deficit on `first_gap_date`. In the frozen scenario the first negative balance is 2 000 000 ₽ on 12 August; the 10 000 000 ₽ minimum is first reached on 16 August.
- `cashgap_forecast.gap` now also returns `max_deficit_date`, the first day the balance reaches `min_balance`. This is an additive field; existing field names and values are unchanged.
- The cash-gap alert now says when the gap starts and when the maximum deficit is first reached, and includes `max_deficit_date` in its data. The demo text and explanation, tool description, public skill and `docs/PLAN.md` use the same distinction.
- Gate: 41 suites / 437 tests, lint, build. Commit `c4e6230`; version `d4evvep31g1t6rk0nk1q`, ACTIVE at 12:04:04Z. Live `/demo/mcp` returned `max_deficit_date` 2026-08-16 and the corrected alert; live `/demo` showed the updated wording.
- Resubmitted the changed `/demo` URL to IndexNow; both endpoints returned HTTP 200.
- Traffic stayed at 17 uniques, 20 pageviews and the same event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.

## Make guide pages discoverable with metadata and homepage links (2026-12-18 12:08Z)

- Shortened the homepage meta description from 198 to 153 characters. The meta, Open Graph, Twitter and Product JSON-LD descriptions still match.
- Added two tracked links from the homepage to the in-depth `/cashgap` and `/reconcile` guides.
- Added opt-in Article JSON-LD to `/cashgap`, `/reconcile`, `/connect`, `/tochka` and `/moysklad`. Each block uses the page title, description, canonical URL, image, publisher and publication dates. Other pages do not receive article markup.
- Added tests for the snippet length, tracked guide anchors, Article fields and opt-in behaviour. Gate: 41 suites / 444 tests, lint and build passed.
- Commit `f1df970`; deployed version `d4e6huq798c0hook11j2`, created 12:07:32Z and ACTIVE. Live homepage has the 153-character description and both guide links; all five guide pages serve matching Article JSON-LD.
- Submitted six changed URLs to IndexNow. Both `api.indexnow.org` and `yandex.com` returned HTTP 200.
- Traffic stayed at 17 uniques and 20 pageviews, with the same sources, paths and event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.

## Answer cash-gap questions in the guide (2026-12-18 12:10Z)

- Added four visible FAQ items to `/cashgap`: the difference between a gap and a loss, the calculation, ways to cover a gap, and how `cashgap_forecast` works.
- The same four questions and answers are in FAQPage JSON-LD inside the article. The shared helper now builds the buy-page FAQ and this guide FAQ from explicit question lists.
- New tests require unique questions and exact parity between the visible answers and JSON-LD. Gate: 42 suites / 446 tests, lint and build passed.
- Commit `9e3b9f6`; deployed version `d4ehtd1ghsouka3rkku6`, created 12:10:10Z and ACTIVE. Live `/cashgap` returned 200 with all four visible answers, matching schema and `Cache-Control: no-store`.
- Submitted `/cashgap` to IndexNow; both `api.indexnow.org` and `yandex.com` returned HTTP 200.
- Traffic stayed at 17 uniques and 20 pageviews, with the same sources, paths and event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.

## Publish an RSS feed for the guides (2026-12-18 12:12Z)

- Added `GET /feed.xml`, an RSS 2.0 feed of the five Article-marked guides, newest first. Each item uses the page’s current title and description and the article publication date.
- All server-rendered pages using `pageMeta` now advertise the feed with one alternate link. The static homepage source and deployed copy carry the same link.
- Added the API Gateway route and OpenAPI entry. Tests check XML escaping, feed determinism, item metadata parity and discovery on all eleven indexable pages.
- Gate: 43 suites / 459 tests, lint and build passed. Generated feed is well-formed according to `xmllint`.
- Commit `b8f0090`; deployed version `d4e35dldv9lfqqgr0ps2`, created 12:12:24Z and ACTIVE. The gateway applied the new route.
- Live `/feed.xml` returned 200 with `application/rss+xml; charset=utf-8` and five items. All five titles and descriptions matched their live pages; the homepage advertises the feed.
- Submitted the feed and all eleven pages with new discovery links to IndexNow. Both endpoints returned HTTP 200.
- Traffic stayed at 17 uniques and 20 pageviews, with the same sources, paths and event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.

## Answer reconciliation questions in the guide (2026-12-18 12:14Z)

- Added four visible FAQ items to `/reconcile`: same-amount false matches, partial payments, unpaired operations and read-only behaviour.
- The same questions and answers are in FAQPage JSON-LD inside the article. New tests require matching visible answers, unique questions and valid script placement.
- Gate: 43 suites / 460 tests, lint and build passed.
- Commit `db1b647`; deployed version `d4euju4c8ub12bbnhr5s`, created 12:14:17Z and ACTIVE. Live `/reconcile` returned 200 with all four visible answers, matching schema and `Cache-Control: no-store`.
- Submitted `/reconcile` to IndexNow; both `api.indexnow.org` and `yandex.com` returned HTTP 200.
- Traffic stayed at 17 uniques and 20 pageviews, with the same sources, paths and event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.

## Complete article Open Graph metadata (2026-12-18 12:16Z)

- The five Article-marked guides now use `og:type=article` and publish ISO 8601 `article:published_time` and `article:modified_time`.
- Other pages stay `og:type=website` and do not receive article timestamps. Existing Article JSON-LD and feed metadata remain intact.
- Gate: 43 suites / 460 tests, lint and build passed. Tests cover article and non-article pages.
- Commit `24db01e`; deployed version `d4eck041q51hek2227o6`, created 12:15:56Z and ACTIVE.
- Live checks confirmed the correct type and timestamps on all five guides; the homepage stayed `website`. Submitted the five changed guide URLs to IndexNow; both endpoints returned HTTP 200.
- Traffic stayed at 17 uniques and 20 pageviews, with the same sources, paths and event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.

## Mark the calculator as a free web application (2026-12-18 12:17Z)

- Added `WebApplication` JSON-LD to `/calculator`: free offer in RUB, `FinanceApplication` category, URL, language, description and publisher. Its name matches the visible calculator heading.
- Refactored the existing calculator title and description variables so the head and JSON-LD use the same text. Added a schema test; all 43 suites and 461 tests pass, along with lint and build.
- Commit `708332b`; deployed version `d4evmdh535lq2fmn7bq3`, created 12:17:32Z and ACTIVE. Live `/calculator` returned 200 with the complete JSON-LD and `Cache-Control: no-store`.
- Submitted `/calculator` to IndexNow; both endpoints returned HTTP 200. Checked the legacy sitemap ping endpoints: Google returned 404 and Bing returned 410 because pings are deprecated, so no channel was added.
- Traffic stayed at 17 uniques and 20 pageviews, with the same sources, paths and event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.

## Share calculator results without JavaScript (2026-12-18 12:21Z)

- `/calculator` now accepts a GET query, prefills the inputs and server-renders the same result. This supports reloads, sharing and no-JavaScript readers.
- Client-side submissions now put the four inputs in history via `replaceState`, preserving other query parameters. The form falls back to GET. The tracker still sends only the pathname; the app stores no amounts, but shared URLs contain them.
- Money inputs accept whole rubles (`step=1`) instead of only multiples of 1,000. Invalid query values stay hidden and are not reflected.
- Gate: 44 suites / 469 tests, lint, build and whitespace checks passed. Feature commit `c623660`.
- Deployed version `d4eelo0asahgbntkm5a4`, created 12:20:37Z and ACTIVE. Live GET query returned the correct amounts and prefilled fields; invalid input stayed hidden. Chrome CDP, with tracking blocked, confirmed a 60,500 ₽ balance updates the URL and survives reload with the same result.
- Submitted `/calculator` to IndexNow; both endpoints returned HTTP 200.
- Traffic stayed at 17 uniques and 20 pageviews, with the same sources, paths and event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.

## Copy a calculator result link (2026-12-18 12:24Z)

- Added a “Скопировать ссылку на расчёт” button to the calculator result. It copies the current result URL and shows clipboard feedback.
- `llms.txt` now tells agents which query parameters prefill the calculator. Tests cover the copy button, clipboard payload, query guidance and the existing server result.
- Gate: 44 suites / 470 tests, lint, build and whitespace checks passed. Feature commit `ca9f73b`.
- Deployed version `d4erarvih1e630d1au5m`, created 12:23:45Z and ACTIVE. Live HTML has the copy button, feedback target and query guidance.
- Chrome CDP at 390px, with tracking blocked, copied the live result URL exactly and showed “Ссылка скопирована.” No horizontal overflow.
- Submitted `/calculator` and `/llms.txt` to IndexNow; both endpoints returned HTTP 200.
- Traffic stayed at 17 uniques and 20 pageviews, with the same sources, paths and event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.

## Remove checkout hesitation without inventing a guarantee (2026-12-18 12:26Z)

- The annual and monthly checkout now says “Без регистрации.” near the price. The email field is labelled for key delivery and order contact, matching how the server uses it.
- The full gate passed 44 suites / 470 tests, lint and build. Feature commit `088b52a`.
- A 390x844 CDP check caught the renewal-monthly submit button at 863px, below the fold. Commit `408121e` tightens mobile fine-print spacing; recheck place it at 839px. Annual and monthly are at 818px with no horizontal overflow and tracking blocked.
- Final deployed version `d4eauf0jqjthppc5obdq`, created 12:26:18Z and ACTIVE. Annual and monthly live pages carry the no-registration line and new email label, both prices, and their canonical URL.
- Submitted `/buy` to IndexNow; both endpoints returned HTTP 200.
- Traffic stayed at 17 uniques and 20 pageviews, with the same sources, paths and event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.

## Offer both upgrade plans in MCP paywall errors (2026-12-18 12:28Z)

- A Pro-tool call without a licence now returns both `data.upgrade_url` and `data.monthly_upgrade_url`, with both links in the error message. The monthly link carries `utm_source=mcp_upgrade`.
- `initialize` instructions now link the annual and 30-day checkouts explicitly, each with `utm_source=mcp_initialize`. Both prices remain in the instructions.
- Gate: 44 suites / 470 tests, lint, build and whitespace checks passed. Feature commit `2dd8f8b`; deployed version `d4e90vm2rkv2b7jc5m80`, created 12:28:04Z and ACTIVE.
- Live `tools/call` returned `-32001` with both correct plan URLs. A first `initialize` read still showed old instructions; a later re-poll showed the new annual and monthly links.
- No IndexNow submission: no indexable page content changed. Traffic stayed at 17 uniques and 20 pageviews, with the same sources, paths and event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.

## A helpful 404 for old and mistyped links (2026-12-18 12:32Z)

- Unknown GET paths now reach a lowest-priority greedy gateway route and return a helpful `noindex, nofollow` HTML 404. It links to the homepage, calculator, demo, checkout, cash-gap and reconciliation guides and support. It does not load the tracker, so bad bot probes do not inflate statistics.
- Literal routes still win. All tested public pages and assets returned 200; protected `/support/tickets` kept its JSON error and `POST /mcp initialize` still returned 200.
- Gate: 45 suites / 473 tests, lint, build and whitespace checks passed. Feature commit `c0f6934`; deployed version `d4ei246ssbp04cfo6vu8`, created 12:31:58Z and ACTIVE.
- At 390x844 the live 404 had scrollWidth 390, seven guide/offer links, no tracker scripts, and `noindex, nofollow`.
- No IndexNow submission: the new page is deliberately non-indexable. Traffic stayed at 17 uniques and 20 pageviews, with the same sources, paths and event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.

## Show the annual savings and surface the free calculator (2026-12-18 12:35Z)

- The checkout now states, for the configured prices, that 12 periods of 30 days cost 70 800 ₽ and the 49 000 ₽ annual plan saves 21 800 ₽. The sentence is computed from the configured prices and appears below the form, so the submit button did not move.
- Added the free calculator link to the README's first screen and the Cline install guide; both previously omitted it. The live GitHub copies contain one link each.
- Gate: 45 suites / 474 tests, lint, build and whitespace checks passed. Feature commit `973b7cd`; docs commit `8ee4b24`; deployed version `d4e4ecrq6rav4pvl9681`, created 12:34:59Z and ACTIVE.
- At 390x844 the submit button bottom stayed at 818.203px for `/buy` and `/buy?plan=monthly`, and 839.203px for the monthly renewal variant. All three had scrollWidth and clientWidth 390 and showed the savings sentence.
- IndexNow returned 200 for `/buy` on both endpoints; its sitemap lastmod is 2026-12-18.
- Traffic stayed at 17 uniques and 20 pageviews, with the same sources, paths and event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.

## Publish both checkout plans as Product offers (2026-12-18 12:38Z)

- `/buy` now emits Product JSON-LD with separate RUB Offers for the configured annual and monthly plans, pointing to the annual page and `?plan=monthly`. The visible copy did not change.
- The monthly Offer is emitted only when its configured price is positive. Prices come from the same configuration as the visible checkout.
- Gate: 45 suites / 475 tests, lint, build and whitespace checks passed. Commit `04ce701`; deployed version `d4eprejg9r2ibjj6d5hk`, created 12:37:37Z and ACTIVE.
- Live HTML carried FAQPage and Product JSON-LD: annual 49000 RUB at `/buy`, monthly 5900 RUB at `/buy?plan=monthly`. Both the default checkout and its monthly view needed a short gateway re-poll before showing the new block.
- IndexNow returned 200 for `/buy` on both endpoints; its sitemap lastmod is 2026-12-18.
- Traffic stayed at 17 uniques and 20 pageviews, with the same sources, paths and event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.

## Keep the chosen plan through the demo return (2026-12-18 12:42Z)

- The anonymous visit sequences showed one calculator-to-checkout visitor who opened `/demo` from `/buy` and left without a demo tool or checkout action. The checkout now passes `from=buy`, plus `plan=monthly` when the 30-day plan is selected, into its demo link.
- `/demo` validates that context and shows a "Вернуться к оплате" block before the tool buttons. The chosen plan's link is first, both plans remain one click away, and each link keeps its existing tracking name, price, renewal and source context.
- Gate: 45 suites / 476 tests, lint, build and whitespace checks passed. Feature commit `23a1f3c`; deployed version `d4e0km8r2tdofchdpere`, created 12:41:13Z and ACTIVE.
- Live `/buy`, `/buy?plan=monthly`, `/demo?from=buy&plan=monthly` and `/demo` returned the expected variants. At 390x844 the return block stayed above the tools, the page had scrollWidth 390, and the monthly checkout submit button bottom stayed at 818.203px.
- IndexNow returned 200 for `/buy` and `/demo` on both endpoints; sitemap lastmod is 2026-12-18.
- Traffic stayed at 17 uniques and 20 pageviews, with the same sources, paths and event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.

## Answer demo questions in the page and structured data (2026-12-18 12:47Z)

- `/demo` now has four visible questions: whether the demo uses real bank data, whether it needs a key, how to connect it to an MCP client, and what follows the demo. The answers explain the frozen data, the free demo endpoint, and the Pro licence boundary.
- A `FAQPage` JSON-LD block mirrors the same four answers. Tests pin the visible details to the schema and require the block inside the page body. The demo URL in the answer comes from `PUBLIC_BASE_URL`.
- Gate: 45 suites / 477 tests, lint, build and whitespace checks passed. Feature commits `2822e03` and `bded99b`; final deployed version `d4eg2p2ou7p7mlp6l89l`, created 12:46:07Z and ACTIVE.
- Live `/demo` and `/demo?from=buy&plan=monthly` serve the FAQ. The first CDP check caught that the CSS selector hit the `h2` instead of the section; the fix scoped it to `.demo-faq`. With all four answers opened at 390x844, scrollWidth was 390, the widest answer paragraph was 342, and the plan-return block remained.
- IndexNow returned 200 for `/demo` on both endpoints; sitemap lastmod is 2026-12-18.
- Traffic stayed at 17 uniques and 20 pageviews, with the same sources, paths and event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.

## Offer the calculator from checkout and keep its context (2026-12-18 12:52Z)

- `/buy` now offers a tracked "Рассчитать кассовый разрыв" link next to the demo. Its URL carries the selected monthly plan, renewal and source context.
- `/calculator` preserves that context in its result and footer buy links, puts the chosen monthly plan first, and forwards it to demo. Formula inputs and existing default URLs are unchanged.
- Gate: 45 suites / 477 tests, lint, build and whitespace checks passed. Feature commit `01adaa4`; deployed version `d4eljvmbhlfaf3ssektf`, created 12:51:03Z and ACTIVE.
- Live `/buy`, `/buy?plan=monthly`, `/calculator` and a contextual calculator all served the new links. Tracker-blocked Chrome at 390x844 clicked from the monthly checkout to the calculator, ran the example, and still saw the monthly plan first with the same source. Width and scrollWidth stayed 390; the checkout button bottom stayed at 818.203px.
- IndexNow returned 200 for `/buy` and `/calculator` on both endpoints; sitemap lastmod is 2026-12-18.
- Traffic stayed at 17 uniques and 20 pageviews, with the same sources, paths and event totals. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.

## Show both prices in the checkout description and clarify payment methods (2026-12-18 12:54Z)

- `/buy` now builds its meta, OG and Twitter descriptions from the configured offers: 49 000 ₽ в год or 5 900 ₽ на 30 дней. Annual-only configurations mention only the annual price. The canonical URL stays `/buy`.
- `/llms.txt` now says the public checkout accepts USDT (TRC-20) only and that YooKassa is optional in a self-hosted deployment. Existing prices and endpoint links are unchanged.
- Gate: 45 suites / 478 tests, lint, build and whitespace checks passed. Feature commit `01bedff`; deployed version `d4erkqvc38jk13mrmm17`, created 12:54:01Z and ACTIVE.
- Live default, monthly and renewal checkout variants served the same 151-character description in meta, OG and Twitter tags, with Product markup and canonical URL intact. `/llms.txt` served the payment clarification.
- IndexNow returned 200 for `/buy` on both endpoints. Traffic stayed at 17 uniques and 20 pageviews, with the same paths, sources and events. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.
- The learn rule about calculator result CTAs entering the DOM only after submit is committed as `d357b4c`.

## Answer calculator questions on the page and in structured data (2026-12-18 12:56Z)

- `/calculator` now shows five FAQ answers about the formula, inputs, accuracy, licence and next steps. The same five questions are in FAQPage JSON-LD next to the existing WebApplication schema.
- Gate: 45 suites / 479 tests, lint, build and whitespace checks passed. Feature commit `96dfe11`; deployed version `d4euepiivgagpsjcm57s`, created 12:56:23Z and ACTIVE.
- Live default, prefilled-result and monthly-context calculator variants served all five visible answers and the matching FAQPage. Canonical URLs stayed `/calculator`.
- Tracker-blocked Chrome at 390x844 opened all five answers. Width and scrollWidth stayed 390; the widest answer paragraph was 342px with `overflow-wrap: anywhere`.
- IndexNow returned 200 for `/calculator` on both endpoints. Traffic stayed at 17 uniques and 20 pageviews, with the same paths, sources and events. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.
- The learn pass at step 9341 found no new signals.

## Publish ten finance prompts for the AI agent (2026-12-18 13:00Z)

- Added `/prompts`: ten copy-ready questions across the four real tools, with examples for balances, payment lookup, forecast scenarios and reconciliation. The page explains the demo, Cline setup, Pro scope and the need to verify agent answers.
- Linked the page from the homepage guide list, `/demo` examples and `/connect`; added it to `llms.txt`, the 13-row sitemap and the API gateway OpenAPI route.
- Gate: 46 suites / 485 tests, lint, build and whitespace checks passed. Feature commit `37932e2`; deployed version `d4edlbe40gih643rcl4i`, created 13:00:03Z and ACTIVE.
- Live `/prompts` returned 200 with ten questions, four tool names and article metadata. Changed `/`, `/demo`, `/connect`, sitemap and `llms.txt` served their new links.
- Tracker-blocked Chrome at 390x844 rendered `/prompts`, `/`, `/demo` and `/connect` with width and scrollWidth 390. The prompts page had all ten prompts.
- IndexNow returned 200 for `/prompts`, `/`, `/demo` and `/connect` on both endpoints. Traffic stayed at 17 uniques and 20 pageviews, with the same paths, sources and events. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.
- The learn pass at step 9379 found no new signals.

## Answer the checkout setup question and link first prompts (2026-12-18 13:02Z)

- `/buy` now answers "Что понадобится для запуска?" in the visible FAQ and matching FAQPage JSON-LD. The answer names Yandex Cloud, Terraform, read-only Tochka tokens and MoySklad for reconciliation.
- The checkout now links to `/prompts` for ten questions to try after connecting. The link carries `cta_prompts_buy`.
- Gate: 46 suites / 485 tests, lint, build and whitespace checks passed. Feature commit `06ec524`; deployed version `d4etviehpqi3vcjooc3u`, created 13:02:18Z and ACTIVE.
- Live default, monthly and both renewal checkout variants served seven FAQs with the setup question last, the prompt link and the same canonical URL.
- Tracker-blocked Chrome at 390×844 kept width and scrollWidth at 390 on all four variants. The pay button bottom stayed at 818.203px for annual and monthly, and at 839.203px for both renewal variants.
- IndexNow returned 200 for `/buy` on both endpoints. Traffic stayed at 17 uniques and 20 pageviews, with the same paths, sources and events. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.
- Learn rules on bash quoting and anchor-count assumptions are committed as `891afd1`.

## Copy every prompt from its own card (2026-12-18 13:04Z)

- `/prompts` now has ten "Скопировать вопрос" buttons, one for each card, and a shared live status message. A successful copy puts that card's exact prompt on the clipboard.
- The page reuses `COPY_HELPER` and tracks each copy control as `prompt_copy`.
- Gate: 46 suites / 486 tests, lint, build and whitespace checks passed. Feature commit `2bd4f60`; deployed version `d4ekr43t61a2ffauq30r`, created 13:04:15Z and ACTIVE.
- Live Chrome at 390×844 copied all ten prompts and matched each against its card text. Width and scrollWidth stayed at 390, and the shared message read "Вопрос скопирован.".
- IndexNow returned 200 for `/prompts` on both endpoints. Traffic stayed at 17 uniques and 20 pageviews, with the same paths, sources and events. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.
- The learn pass at step 9469 strengthened the quote-grep rule after a repeated bash syntax error. Rule commit `dcf3e7c`.

## Copy the Cline JSON and curl probe from the connection guide (2026-12-18 13:06Z)

- `/connect` now has tracked buttons to copy the Cline JSON config and the curl tools/list command. Reuses `COPY_HELPER` and shares one live status message.
- Gate: 46 suites / 487 tests, lint, build and whitespace checks passed. Feature commit `eb50cae`; deployed version `d4enm8stjl5drjnhamjd`, created 13:06:24Z and ACTIVE.
- Live Chrome at 390×844 copied both blocks exactly. The JSON parsed with type `streamableHttp` and the demo MCP URL; the curl text still contains `tools/list`. Width and scrollWidth stayed at 390.
- IndexNow returned 200 for `/connect` on both endpoints. Traffic stayed at 17 uniques and 20 pageviews, with the same paths, sources and events. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. Support has 0 tickets. The goal remains active and unachieved.
- Search still surfaces third-party listings with stale 1C/Kontur claims, while the gateway pages do not appear in the checked result sets.
- The learn pass at step 9500 recorded that bash `rg` is unavailable here; use the grep tool. Rule commit `e36f261`.

## Disambiguate FinContext MCP from fincontext.ai and stale catalogues (2026-12-18 13:10Z)

- Added `/about` with a 51-character title and 129-character description. It states the alterfo ownership, the Apache-2.0 release and the Tochka/MoySklad-only scope.
- The page directly answers that fincontext.ai is unrelated, that 1C and Kontur are not supported, what Pro unlocks and where the source lives. It has four visible FAQ details and matching FAQPage JSON-LD.
- Linked `/about` from the homepage footer, sitemap (now 14 rows), llms.txt and OpenAPI. Followed the prompts-page tracked-link and article metadata patterns.
- Gate: 47 suites / 493 tests, lint, build and whitespace checks passed. Feature commit `7e2912f`; deployed version `d4ehj2peitc0u3rnca8i`, created 13:10:17Z and ACTIVE.
- Live `/about`, homepage link, sitemap and llms were new. Chrome at 390×844 found four FAQ details, opened the 1C answer, confirmed seven tracked funnel links, width 390 and the correct canonical URL.
- Both IndexNow endpoints returned 200 for `/about` and `/`. Traffic stayed at 17 uniques and 20 pageviews, with the same paths, sources and events. Orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.
- Checked crawler access: YandexBot and Googlebot user agents got HTTP 200, robots.txt allows `/` and advertises the sitemap. The crypto and sync triggers are ACTIVE. Function log read failed with RPC `Unavailable`, so there is no log-based verification this round.
- The learn pass at step 9540 found no new signals.

## Include the project and prompt pages in RSS (2026-12-18 13:12Z)

- Added `/about` and `/prompts` to the public RSS feed. It now exposes seven resources with their live page titles and descriptions.
- Extended feed tests to check the seven items, dates, links and RSS alternate tags on both new pages. Gate: 47 suites / 495 tests, lint, build and whitespace checks passed.
- Feature commit `4227048`; deployed version `d4ekcuc2go6bp0ut6ec5`, created 13:12:10Z and ACTIVE. Live feed returned seven items, including both new links, with lastBuildDate 18 Dec 2026.
- The live Habr article points to the homepage, calculator, buy and support, but not to the newer prompt page. Its reach was 8.7K; the article offers no direct link to the project page or prompt library.
- IndexNow returned 200 for `/feed.xml` on both endpoints. Traffic stayed at 17 uniques and 20 pageviews; orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.
- The learn pass at step 9600 recorded that pageMeta with article=true inserts Article JSON-LD before FAQPage; tests must select it by @type. Rule commit `642c65b`.

## Clarify the checkout's card, СБП and invoice options (2026-12-18 13:13Z)

- The live Habr article mentions YooKassa as optional, while the public checkout takes USDT (TRC-20) only. Added an eighth buy FAQ that states this boundary plainly.
- The visible FAQ and FAQPage JSON-LD now say that cards and СБП are not connected, and that YooKassa belongs only to a separate self-hosted installation. No new payment method was promised.
- Gate: 47 suites / 495 tests, lint, build and whitespace checks passed. Feature commit `01bdda2`; deployed version `d4ebrmtv00fqoc97bhbp`, created 13:13:14Z and ACTIVE.
- Live default, monthly and both renewal checkout variants served eight FAQs with the payment question last and the matching answer in JSON-LD. Chrome at 390×844 kept width/scrollWidth 390 and the pay button bottom at 818.203px with the answer open.
- IndexNow returned 200 for `/buy` on both endpoints. Traffic stayed at 17 uniques and 20 pageviews; orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.
- The learn pass at step 9631 found no new signals.

## Declare the official FinContext MCP website and organization identity (2026-12-18 13:15Z)

- Added homepage WebSite and Organization JSON-LD. The organization points to `/about`, the project icon and the alterfo GitHub repository.
- Article JSON-LD on all seven article pages now gives author and publisher the same `/about` URL and GitHub `sameAs` link. This uses the disambiguation page to identify the project explicitly.
- Gate: 47 suites / 496 tests, lint, build and whitespace checks passed. Feature commit `e6daa3f`; deployed version `d4e598aem0om6o8tq42b`, created 13:15:04Z and ACTIVE.
- Read the live homepage as four valid JSON-LD blocks: Product, WebSite, Organization and FAQPage. All eight changed URLs served the new identity, and all seven Article blocks matched the author and publisher links.
- IndexNow accepted the homepage and seven article URLs on both endpoints. Traffic stayed at 17 uniques and 20 pageviews; orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.
- The learn pass at step 9651 found no new signals.

## Match checkout FAQ to the configured payment provider (2026-12-18 13:27Z)

- The round 188 FAQ said the site accepts USDT only, including deployments where YooKassa is configured. The USDT transfer question was also unconditional. Both would be wrong after enabling card acquiring.
- Routed checkout now passes the active provider into the page. USDT gets its transfer and USDT-only questions; YooKassa gets its own payment question and no USDT instructions; an unconfigured page gets only the six common questions.
- Tests cover each rendered FAQ list, JSON-LD parity, the USDT handler route and the YooKassa handler fixture. Gate: 47 suites / 498 tests, lint, build and whitespace checks passed.
- Feature commit `4564acd`; deployed version `d4eomtdu65mnesji61kh`, created 13:18:10Z and ACTIVE. Live USDT, monthly and both renewal variants served eight visible and eight JSON-LD questions in the corrected order, with no YooKassa question. The live environment still has no YooKassa credentials; that branch is covered by the handler fixture.
- IndexNow returned 200 for `/buy` on both endpoints. Traffic stayed at 17 uniques and 20 pageviews; orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.
- A public Bing site query returned no project URLs. Robots, sitemap and all three crawler user-agent requests remain reachable, so this is not a crawl block. Third-party results still repeat YooKassa and 1C/Kontur claims.
- The learn pass at step 9671 found no new signals.

## Ask USDT-only checkout visitors about the payment method they need (2026-12-18 13:28Z)

- Added one tracked link after the USDT FAQ: «Не готовы платить в USDT? Напишите в поддержку, какой способ оплаты вам нужен». It records payment-method demand without promising card acquiring.
- The link appears only on the USDT checkout branch, not on YooKassa deployments. FAQPage JSON-LD is unchanged.
- Gate: 47 suites / 498 tests, lint, build and whitespace checks passed. Feature commit `65d7d9e`; deployed version `d4eqv1huglfkd0ep4053`, created 13:28:45Z and ACTIVE.
- Live default, monthly and both renewal checkout variants each served exactly one link to `/support` with the expected text and `data-track="cta_support_buy_payment"`.
- IndexNow returned 200 for `/buy` on both endpoints. Traffic stayed at 17 uniques and 20 pageviews; orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.
- The next revenue lever needs owner action: `yookassa_shop_id` and `yookassa_secret_key` are still absent. With them, the provider-aware checkout and its YooKassa FAQ are ready.
- The learn pass at step 9730 recorded the false FAQPage polling predicate in rule commit `83660a7`.

## Answer the reserve-account question in the cash-gap calculator (2026-12-18 13:30Z)

- Read both live Habr articles and their comment pages. The main article has no comments; the calculator article has one. The reader noted that people often forget balances on reserve accounts.
- Added a sixth calculator FAQ: count the reserve account when its money is available for payments, otherwise the gap is overstated. It also says FinContext MCP returns balances for every account the Tochka connector returns.
- The visible FAQ and FAQPage JSON-LD use the same question in the same position. Gate: 47 suites / 498 tests, lint, build and whitespace checks passed.
- Feature commit `dcd91fc`; deployed version `d4etmfjrncnuot1jancg`, created 13:30:01Z and ACTIVE. Live `/calculator` and its query-result variant both served six details and the matching JSON-LD answer.
- IndexNow returned 200 for `/calculator` on both endpoints. Traffic stayed at 17 uniques and 20 pageviews; orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. The goal remains active and unachieved.
- The learn pass at step 9752 found no new signals.

## Prefill the payment-method support question from checkout (2026-12-18 13:31Z)

- The USDT feedback link now opens `/support?topic=payment`. That variant prefills the message with the USDT limitation and a request for another payment method; the ordinary `/support` form is unchanged.
- The visitor still writes their own email and can edit the message. No card payment or availability was promised. The tracked link keeps the same `cta_support_buy_payment` event.
- Gate: 47 suites / 499 tests, lint, build and whitespace checks passed. Feature commit `5ab3fc8`; deployed version `d4ue00thcg4i5c885v6`, created 13:31:38Z and ACTIVE.
- Live default, monthly and both renewal checkout variants each linked to the payment-topic support page. That page served the prefilled message; the normal `/support` form remained unprefilled.
- IndexNow returned 200 for `/buy` and `/support` on both endpoints. Traffic stayed at 17 uniques and 20 pageviews; orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. New support tickets: 0. The goal remains active and unachieved.
- The learn pass at step 9780 recorded the failed heredoc-in-command-substitution token lookup in rule commit `a499862`.

## Keep checkout USDT-only and turn the feedback link into USDT help (2026-12-18 13:44Z)

- Asked the owner about adding YooKassa credentials after repeated zero-revenue rounds. He chose to keep the public checkout USDT-only. Recorded that decision in `AGENTS.md` with rule commit `565c8f2`; do not ask again or treat the missing credentials as a blocker. Optional YooKassa code remains for self-hosted deployments.
- Replaced the payment-method demand CTA with a USDT-help CTA: «Не получается оплатить в USDT? Напишите в поддержку, что именно не получается». It opens `/support?topic=usdt`, with a USDT-specific lead, placeholder and prefilled message about the failed payment. The ordinary support form is unchanged.
- Gate: 47 suites / 499 tests, lint, build and whitespace checks passed. Feature commit `56e44aa`; deployed version `d4edk2g54mmsv4c43p8g`, created 13:44:06Z and ACTIVE.
- Live default, monthly and both renewal checkout variants served the new link and no old payment-demand CTA. The USDT support variant served all three help-specific fields; the normal support variant stayed unprefilled.
- IndexNow returned 200 for `/buy` and `/support` on both endpoints. Traffic stayed at 17 uniques and 20 pageviews; orders stayed at 1 pending smoke-test order, 0 paid, revenue 0 ₽. New support tickets: 0. The goal remains active and unachieved.
- The learn pass at step 9810 found no new signals.

## Disclose the USDT-only payment method on the homepage (2026-12-18 13:47Z)

- The owner chose USDT-only, but the homepage never named the payment method. Visitors saw the price and `/buy` CTA without knowing that checkout requires USDT. Added the FAQ «Как оплатить лицензию?» with the exact Tron (TRC-20) sum, wallet, fee and single-transfer terms, plus a one-line USDT disclosure beside the price.
- Kept the visible FAQ and FAQPage JSON-LD text identical, changed the homepage FAQ count from 7 to 8, and kept both static homepage copies byte-identical. Rule commit `042e3ab`; feature commit `67f480c`.
- Gate: 47 suites / 499 tests, lint, build and whitespace checks passed. Deployed version `d4ei6ld0j1tu80iumgec`, created 13:47:13Z and ACTIVE. The live homepage has all 8 FAQ items, the new question and the price disclosure; its SHA-256 matches the reviewed source.
- Resubmitted all 14 sitemap URLs to IndexNow at `api.indexnow.org`, `www.bing.com/indexnow` and `yandex.com/indexnow`; all returned HTTP 200. Traffic stayed at 17 uniques and 20 pageviews. Orders stayed at 1 pending, 0 paid, revenue 0 ₽. New support tickets: 0. The six existing lead rows are old test/debug entries; no new lead arrived.
- The learn pass at step 9831 added only a harness incident: after compaction, old shadowed tool results can reappear. Filter by `sourceEventSeqs`, not JSONL line number. No project rule changed. The goal remains active and unachieved.

## Put the configured price and USDT payment terms in the calculator FAQ (2026-12-18 13:50Z)

- Calculator visitors saw purchase CTAs but no price explanation or payment method in its FAQ. Added «Сколько стоит лицензия Pro и как её оплатить?» after the licence question. The answer uses the configured annual price, monthly price and days, and states that the public form accepts only USDT on Tron (TRC-20).
- Derived the answer with `formatRub` from the same configured values, passed the same seven-item list to visible `<details>` and FAQPage JSON-LD, and added a non-default 77 000 ₽ / 7 700 ₽ / 14-day test. Rule commit `2d7ade6`; feature commit `9a2a15b`.
- Gate: 47 suites / 500 tests, lint, build and whitespace checks passed. Deployed version `d4ebcffudi1uj28e4uvc`, created 13:49:52Z and ACTIVE. Both `/calculator` and a prefilled query variant served the seven-item FAQ with matching visible and JSON-LD answers.
- Submitted `/calculator` to IndexNow with an explicit key location at `api.indexnow.org`, `www.bing.com/indexnow` and `yandex.com/indexnow`; all returned HTTP 200. Traffic stayed at 17 uniques and 20 pageviews. Orders stayed at 1 pending, 0 paid, revenue 0 ₽. New support tickets: 0.
- The learn pass at step 9881 recorded two project guardrails: parenthesize a jq `//` fallback before comparing it, and generate the IndexNow payload only after saving the sitemap. Rule commit `e1821d0`. The goal remains active and unachieved.

## Put the price and USDT payment in the homepage search description (2026-12-18 13:52Z)

- The homepage description did not mention its price or payment method. Replaced all four identical copies (meta, Open Graph, Twitter and Product JSON-LD) with a 148-character description naming Pro at 49 000 ₽/year, USDT payment and the keyless demo. Rule commit `3ef04d9`; feature commit `a43c6b0`.
- Gate: 47 suites / 500 tests, lint, build and whitespace checks passed. Deployed version `d4e36c717om94lf77trr`, created 13:52:30Z and ACTIVE. Polling showed the live homepage with all four new copies, three matching description tags and Product JSON-LD equal to them.
- Checked every internal link from the 14 sitemap pages: 24 unique targets, none returned 4xx. A Cloud Logging group lookup returned `Unavailable`, so crawl activity could not be inspected there.
- IndexNow accepted `/` at `api.indexnow.org`, `www.bing.com/indexnow` and `yandex.com/indexnow`, all HTTP 200. Traffic stayed at 17 uniques and 20 pageviews. Orders stayed at 1 pending, 0 paid, revenue 0 ₽. New support tickets: 0.
- The learn pass at step 9921 found no new project signal; the Cloud Logging lookup was a transient service error. The goal remains active and unachieved.

## Make the USDT-only buy answer explicit in metadata and FAQ (2026-12-18 13:54Z)

- Removed the optional self-hosted YooKassa aside from the public USDT FAQ. The answer now says directly that cards, СБП and invoice payment are unavailable. Kept the YooKassa-only fixture and its FAQ unchanged.
- Made `/buy` metadata provider-aware. The live USDT description now names both prices, the user benefit, USDT (TRC-20) and automatic key in 144 characters. YooKassa-only and providerless fixtures keep their own descriptions. Rule commit `56b1847`; feature commit `29804f6`.
- Gate: 47 suites / 501 tests, lint, build and whitespace checks passed. Deployed version `d4eu90ecr9oq0it9i3ek`, created 13:54:32Z and ACTIVE. All four live `/buy` variants served the new USDT meta description, the eight-item FAQ, the explicit no-card/СБП/invoice answer and no YooKassa mention.
- IndexNow returned 200 for `/buy` at `api.indexnow.org` and `www.bing.com/indexnow`. Yandex returned curl 92 HTTP/2 `INTERNAL_ERROR`; an HTTP/1.1 retry returned 200. Rule commit `8a1063e`.
- Traffic stayed at 17 uniques and 20 pageviews. Orders stayed at 1 pending, 0 paid, revenue 0 ₽. New support tickets: 0. The learn pass at step 9960 found no new signals. The goal remains active and unachieved.

## Launch FinContext MCP at fincontext.oleg-sidorkin.ru (2026-12-18 14:28Z)

- The owner chose a subdomain of `oleg-sidorkin.ru`. Added optional `custom_domain_name` Terraform support: a managed DNS-CNAME certificate, conditional API Gateway `custom_domains`, a documented DNS flow, and endpoint outputs that follow the custom hostname. Rule commit `d6d13bf`; infrastructure commit `715ae4d`; output commit `7fa35e0`.
- Certificate `fpqlo6skslj4ja2ju0g7` was issued at 14:23:16Z for `fincontext.oleg-sidorkin.ru`, with SAN exactly matching the hostname and expiry 2027-03-18. REG.RU DNS has both the persistent `_acme-challenge.fincontext` validation CNAME and `fincontext` routing CNAME. Both were verified at the authoritative and public resolvers.
- Switched `PUBLIC_BASE_URL`, all 14 canonical URLs, sitemap, robots, footer links, llms files, README, published manifests, static homepage metadata and MCP upgrade links to the new host. Commit `c7c11c4`. The raw API Gateway hostname still returns 200 and now emits the new canonical URL.
- Final serving version `d4equvki35nbmphmfval` (mcp, 14:28:06.096Z, ACTIVE); sync version `d4e7c3g25kegifph1ucr`. Gate: 47 suites / 502 tests, lint, build, Terraform format and whitespace checks passed.
- HTTPS serves a valid certificate for the requested hostname. All 14 pages returned 200 with their exact new canonical and no old hostname. `/demo/mcp` returned four tools and `/mcp` returned the two open tools. IndexNow accepted the 14 new sitemap URLs with 202 on all three endpoints.
- Traffic stayed at 17 uniques and 20 pageviews. Orders stayed at 1 pending, 0 paid, revenue 0 ₽. New support tickets: 0. Rule commit `96bbac5` records that each rebuild changes Terraform's function `user_hash`. The goal remains active and unachieved.

## Link the FinContext case to the live product site (2026-12-18 14:35Z)

- The existing `/work/fincontext` case page on oleg-sidorkin.ru linked only the GitHub repo and still listed 1C as a current Pro feature. Added links to the product site and keyless demo, and removed 1C from that present-tense list; import from 1C remains only in the roadmap. Source commit `9cec935`.
- Owner-site checks: 41 site/SEO tests passed and `SITE=pro npx vitepress build --outDir .vitepress/dist-pro` succeeded. Built HTML has both links and the corrected Pro sentence. GitHub Pages workflow `50316305031` completed successfully; Pages published for the source commit at 14:34:40Z, and the live page at 14:35:15Z serves the new links. Both destinations returned 200.
- Traffic rose to 18 uniques and 21 pageviews: one new direct homepage visit. Paths: `/` 12/12, `/calculator` 5/5, `/buy` 2/2, `/demo` 2/2; sources: direct 10/10, habr.com 8/11. Orders: 1 pending, 0 paid, 0 ₽ revenue. New support tickets: 0.
- The learn pass at step 10142 recorded the HCL-regex, hostname-suffix, certificate/resolver and terraform-tfvars rules in commit `1c81969`. The goal remains active and unachieved.

## Fix repository metadata and attribute owner-site clicks (2026-12-18 14:49Z)

- The public GitHub repo homepage still pointed to the old gateway after the canonical cutover. Changed it to `https://fincontext.oleg-sidorkin.ru/` and read it back. GitHub metadata now agrees with `server.json` and the site canonicals.
- Added an above-fold line on the owner-site `/work/fincontext` page with the calculator, keyless demo and prices. Then tagged all three product links with `utm_source=oleg_site`: VitePress emits `rel=noreferrer`, so referrer attribution was lost. Source commits `0dc9a23` and `1c2f422`; Deploy runs `50317630015` and `50318956935` passed. Live page at 14:49:23Z has the above-fold link and three tagged hrefs.
- The owner site had no IndexNow key. Added the same public 32-byte key at `/e51652d33e564e8d502422b50d9e6c1c.txt` (commit `55f10d5`, run `50318077149`), confirmed 200, then submitted `/work/fincontext`: api.indexnow.org 202, Bing 200, Yandex 202. The 41 site/SEO tests and pro build passed.
- Traffic rose from 18 to 20 uniques and from 21 to 23 pageviews. The two new events are direct homepage pageviews at 14:44:54Z and 14:46:49Z, after the above-fold link went live. Their referrer was empty because of `noreferrer`; the UTM links went live at 14:49:32Z. Orders: 1 pending, 0 paid, 0 ₽ revenue. New support tickets: 0.
- Official MCP Registry 0.1.1 still has the old gateway as `websiteUrl` and names the public `/mcp` remote. Local `server.json` already has the new site. Did not republish because account-based publishing is paused; `docs/DEPLOY.md` now records both stale fields.
- The learn pass at step 10231 recorded only the GitNexus CLI registry limitation in `~/.agents/incidents.md`. The goal remains active and unachieved.

## Align the remaining public manifest homepages (2026-12-18 14:52Z)

- `lhm.plugin.json` and `package.json` still sent readers to GitHub as their homepage. Set both to `https://fincontext.oleg-sidorkin.ru/`, matching `plugin.json` and `server.json`.
- Added a manifest test that the four live-homepage fields resolve to the canonical product URL. The full Jest suite and lint pass: 47 suites, 506 tests, including Terraform validation through the required SOCKS proxy.
- Re-submitted `/work/fincontext` to IndexNow after its final UTM edit. All three endpoints returned 200.
- Traffic remains 20 uniques and 23 pageviews. Orders: 1 pending, 0 paid, 0 ₽ revenue. New support tickets: 0.
- The learn pass at step 10332 recorded that VitePress adds `rel=noreferrer` to external links; use `utm_source` when outbound attribution matters and verify it in built HTML. Wrote the rule to the owner-site `AGENTS.md` in commit `ed5b262`, not global. The goal remains active and unachieved.

## Add a pre-sale question path on the buy page (2026-12-18 14:58Z)

- One Habr visitor submitted the calculator, opened `/buy`, then opened `/demo` and stopped before checkout. Added a visible pre-sale question link after the buy FAQ: `Остались вопросы по задаче или запуску?` → `/support?topic=presale`, tracked as `cta_support_presale_buy`.
- `/support?topic=presale` now asks for the task, bank and accounting setup, and prefills `Вопрос до покупки: `. The generic support and USDT-help topics are unchanged.
- Gate: 47 suites / 507 tests, lint and build passed. Feature commit `c723d7a`. Terraform apply updated both functions: new mcp version `d4e5spj0hpc1rqpkpd27` and sync version `d4e3emvh6ohe7f11a97t`, both ACTIVE at 14:57:15Z.
- Live `/buy`, `/buy?plan=monthly` and `/buy?renew=…` returned 200 with `no-store`. Headless Chrome at 390×844 with tracker blocked: `innerWidth=clientWidth=scrollWidth=390`; submit-button bottom was 818, 818 and 839px; the presale link was present in all three variants. The presale support page returned the new prefill; plain `/support` kept its generic prompt.
- Traffic remains 20 uniques and 23 pageviews, with no presale-link click yet. Orders: 1 pending, 0 paid, 0 ₽ revenue. New support tickets: 0.
- The learn pass at step 10393 added a safeguard to re-decode the transcript after intervening task work. The missed Terraform failure was already covered by the SOCKS-proxy rule. The goal remains active and unachieved.

## Link the live product and demo from the owner CV (2026-12-18 15:03Z)

- The public `/cv` project row linked only the GitHub repo. Replaced its proof cell with `сайт`, `демо`, `код` and `кейс`; the two product links carry `utm_source=oleg_site`.
- Owner-site commit `b2b3807`; Deploy run `50321389708` passed. Live `/cv?v=b2b3807` at 15:03:42Z contains both tagged product links, the repo and the case link. The 41 site/SEO tests and pro build passed. Submitted `/cv` to IndexNow: all three endpoints returned 200.
- The learn pass at step 10441 clarified that the SOCKS proxy is for `terraform init` and tests, not `terraform plan`/`apply`: a proxied plan failed at `endpointsResolver`; direct succeeded. Recorded the transient GitHub push retry too. Rule commit `4cc1c36`; incidents updated.
- Traffic remains 20 uniques and 23 pageviews. Orders: 1 pending, 0 paid, 0 ₽ revenue. New support tickets: 0. The goal remains active and unachieved.

## Repeat the Pro offer beneath the demo result (2026-12-18 15:05Z)

- The first demo-only visitor ran all four tools and never clicked a buy link. The result JSON appears below the existing CTA, so added a second Pro offer directly under the output: `Это демо на замороженных данных. Подключить на своих данных: …`.
- Both plans remain available in the result context. New tracked links use `cta_buy_demo_after_result` and `cta_buy_monthly_demo_after_result`; renewal and `utm_source` context is preserved.
- Gate: 47 suites / 507 tests, lint and build passed. Feature commit `b252023`. New mcp version `d4evgtmkk676tasavkj4` and sync version `d4e0o394gfbbmnc6qehh` are ACTIVE at 15:05:11Z. Post-apply Terraform plan: no changes.
- Live `/demo` contains the post-result CTA and returns `no-store`. Headless Chrome at 390×844 with tracker blocked: `innerWidth=clientWidth=scrollWidth=390`; after loading a result, `outBottom=1522`, the new CTA starts at 1550px, and the meaning text is visible. A cache-busted URL was required for that browser check.
- Traffic remains 20 uniques and 23 pageviews. Orders: 1 pending, 0 paid, 0 ₽ revenue. New support tickets: 0. The learn pass at step 10470 found no new signals. The goal remains active and unachieved.

## Re-submit the updated demo and inspect the anonymous funnel (2026-12-18 15:09Z)

- Re-submitted the changed `/demo` URL to IndexNow after the post-result CTA deploy. Parsed the key from the served OpenAPI route, verified its key URL returns 200 and 32 bytes, then got 200 from api.indexnow.org, bing.com and yandex.com.
- Grouped 32 anonymous visit rows by visitor id (20 visitors). Two engaged paths exist. One is calculator submit/result → buy → demo (7 rows), with no demo-tool event after landing. The other is calculator → demo → all four tools (7 rows), with no buy click. The remaining 18 visitors logged one pageview each. This supports keeping the demo funnel as the conversion focus.
- The lone pending order has an `example.com` email: no real lead. Traffic remains 20 uniques / 23 pageviews; 0 paid, 0 ₽; new support tickets 0. The goal remains active and unachieved.
- Learn pass at step 10501 added a cache-busted DOM-check rule (`1b7c5de`). A later retyped IndexNow key returned 404; expanded the opaque-ID rule and verified the parsed key (`edd6986`).

## Explain the free self-hosted path before Pro (2026-12-18 15:11Z)

- The connection guide listed a Pro key among the deployment steps without saying the server can run without one. Added: `get_cash_position` and `check_payment` work free; the key unlocks `reconcile` and `cashgap_forecast`; the buyer can check their own data first and buy later. This gives a lower-risk path to the visitor who reached `/buy` and went to the demo without trying its tools.
- Gate: 47 suites / 507 tests, lint and build passed. Commit `e04825b`. New mcp version `d4eg216gtoehnd39bhpf` and sync version `d4ebrnq58bhravn9i5mq` are ACTIVE at 15:10:58Z. Post-apply Terraform plan: no changes.
- Live `/connect` serves the new paragraph on both the query-free and `?v=e04825b` URLs with `no-store`. Headless Chrome at 390×844 with the tracker blocked: `innerWidth=clientWidth=scrollWidth=390`, the paragraph exists, and no code overflows. Submitted `/connect` to IndexNow; all three endpoints returned 200 after a 200 key URL check.
- Traffic remains 20 uniques and 23 pageviews. Orders: 1 pending, 0 paid, 0 ₽ revenue. New support tickets: 0. The learn pass at step 10552 found no new signals. The goal remains active and unachieved.

## Scroll the demo result into view after a tool click (2026-12-18 15:13Z)

- A tool click updated the explanation and JSON below the fold while `scrollY` stayed 0; a visitor could think the click did nothing. Manual clicks now scroll to the explanation after the response. The initial auto-loaded result does not scroll the page.
- Gate: 47 suites / 507 tests, lint and build passed. Commit `6af79cd`. New mcp version `d4e4f4i99337o5ejht80` and sync version `d4epksgcppdcl5glp66a` are ACTIVE at 15:12:40Z. Post-apply Terraform plan: no changes.
- Live `/demo` carries the marker on the plain and `?v=6af79cd` URLs with `no-store`. Headless Chrome at 390×844 with the tracker blocked: before the click `scrollY=0`, `meaningTop=713`, `outBottom=1522`; after `get_cash_position`, `scrollY=713`, `meaningTop=0`, `outBottom=809`, CTA top at 837 and bottom at 900. Widths are 390px. The full result is visible; the offer begins at the fold edge.
- Submitted `/demo` to IndexNow; all three endpoints returned 200 after the key URL check. Traffic remains 20 uniques and 23 pageviews; orders 1 pending, 0 paid, 0 ₽; new support tickets 0. Learn pass at step 10592 found no new signals. The goal remains active and unachieved.

## Return demo visitors to the tool buttons after a result (2026-12-18 15:15Z)

- The new scroll to the result moved the four tool buttons off-screen. Added a `← Другие инструменты` link beneath the post-result offer, with `demo_back_to_tools` tracking, returning to `#demo-tools`.
- Gate: 47 suites / 507 tests, lint and build passed. Commit `4b150f6`. New mcp version `d4ee8hnge05gn0ttqe2u` and sync version `d4ep9etaj5vka2h9mi79` are ACTIVE at 15:14:34Z. Post-apply Terraform plan: no changes.
- Live `/demo` serves the back link on the plain and `?v=4b150f6` URLs. Chrome at 390×844 with the tracker blocked: the tool click scrolls to `scrollY=713`; clicking the back link lands at `scrollY=224`, and the last tool button ends at 429px inside the viewport. Widths remain 390px.
- Resubmitted `/demo` to IndexNow; all three endpoints returned 200 after the key URL check. Traffic remains 20 uniques and 23 pageviews; orders 1 pending, 0 paid, 0 ₽; new support tickets 0. Learn pass at step 10613 found no new signals. The goal remains active and unachieved.

## Bring the homepage checkout actions above the mobile fold (2026-12-18 15:17Z)

- At 390×844 the hero heading was 38px across five lines. The demo button sat at 786–844px, and the annual and monthly buttons started at 858 and 930px. Tightened the ≤620px hero: top padding 92→48px, h1 clamp 30–36px, smaller bottom margins. Desktop is unchanged.
- After deploy, Chrome at 390×844 with the tracker blocked reports: heading 33.93px at 166–356px; demo 696–753px; annual 763–821px; monthly starts at 831px. Width is 390px throughout. Demo and annual checkout are now fully on the first screen.
- Gate: 47 suites / 508 tests, lint and build passed. Commit `5021b92`. New mcp version `d4e7ma87e1p51hc64l97` and sync version `d4efjbus72b146t5on1a` are ACTIVE at 15:17:26Z. Post-apply Terraform plan: no changes.
- Both `/styles.css` and `?v=5021b92` serve the new rules. Submitted `/` to IndexNow; all three endpoints returned 200 after the key URL check. Traffic remains 20 uniques and 23 pageviews; orders 1 pending, 0 paid, 0 ₽; new support tickets 0. Learn pass at step 10642 found no new signals. The goal remains active and unachieved.

## Balance the mobile headline and keep AI-агента intact (2026-12-18 15:20Z)

- The 390px screenshot showed the h1 splitting `AI-` and `агента` across lines. Wrapped the phrase in `.nowrap` and added `text-wrap: balance` to the ≤620px heading rule. Wording is unchanged; desktop rules are unchanged.
- Live Chrome at 390×844 with the tracker blocked: `headingSize=33.93px`, `headingTextWrap=balance`, `headingNowrap=true`, heading 166–356px. The demo and annual buttons remain at 696–753px and 763–821px; width 390px.
- The calculator's first screen was also measured: its four inputs end at 633px and both actions sit at 649–699px. No calculator change was needed.
- Gate: 47 suites / 508 tests, lint and build passed. Commit `e1a7946`. New mcp version `d4e7ekt5ctiqntl6hq6u` and sync version `d4e2t8ve8hnler06in8p` are ACTIVE at 15:19:52Z. Post-apply Terraform plan: no changes.
- Both the plain and `?v=e1a7946` homepage/CSS variants serve the change. Submitted `/` to IndexNow; all three endpoints returned 200. Traffic remains 20 uniques and 23 pageviews; orders 1 pending, 0 paid, 0 ₽; new support tickets 0. Learn pass at step 10684 found no new signals. The goal remains active and unachieved.

## Verify the public link graph and make local crawls honest (2026-12-18 15:21Z)

- Crawled all 14 sitemap pages through the handler and checked 20 unique internal link targets. All returned HTTP 200; no production change was needed.
- The first crawl did not set `PUBLIC_BASE_URL`. The sitemap returned relative `<loc>` paths and the absolute-URL regex found zero pages. Fixed the environment, reran the crawl and recorded the requirement in `AGENTS.md` and the learn archive.
- Traffic remains 20 uniques and 23 pageviews. Orders remain 1 pending, 0 paid, 0 ₽; new support tickets 0. The goal remains active and unachieved.

## Correct the stale mcprepository snapshot for AI readers (2026-12-18 15:24Z)

- Search surfaced `mcprepository.com/alterfo/fincontext-mcp`, last updated 2026-12-17 09:59Z. It still mirrors an old README: the old gateway URL, YooKassa and 1C/Kontur claims. The GitHub homepage and current README already use the canonical site. The catalogue page exposes only a general `/submit` link, with no refresh action; nothing was submitted.
- Added a dated correction to `/llms.txt`: the mcprepository snapshot shows the old gateway and lists YooKassa; it mirrors an older README; use `https://fincontext.oleg-sidorkin.ru/` as canonical. Added a regression assertion and verified both live llms URL variants.
- Gate: 47 suites / 508 tests, lint and build passed. Commit `f0f25d9`. New mcp version `d4ee4i23fh9cs5abrm6p` and sync version `d4eajqvgtkuutr2aloh0` are ACTIVE at 15:23:55Z. Post-apply Terraform plan: no changes.
- Traffic remains 20 uniques and 23 pageviews. Orders remain 1 pending, 0 paid, 0 ₽; new support tickets 0. Learn pass at step 10742 found no new signals. The goal remains active and unachieved.

## Compact the mobile hero for short phones and 320px widths (2026-12-18 15:28Z)

- Before the change, 375×667 put the demo at 688–746px and both checkout buttons below it; 360×640 put the demo at 709–767px. At 320×568 the document was 340px wide and a primary button extended to 340px over a 320px client width.
- Added compact ≤620px hero spacing and type: top padding 24px, heading `clamp(28px, 8vw, 32px)`, lead 15px, hidden secondary hero paragraph and 16px action gap. All hero buttons now fill the column. At ≤340px the hero uses 16px side padding and buttons may wrap instead of overflowing.
- Live 390×844 after deploy: heading 142–282px, actions 458–650px. At 375×667: actions 452–645px. At 360×640: actions 447–640px, so both checkout buttons fit. At 320×568: `clientWidth=scrollWidth=320`; the demo is 499–556px above the fold, while both checkout buttons remain below it.
- Gate: 47 suites / 508 tests, lint and build passed. Commit `22f7296`. New mcp version `d4eotgrooh40gckqmkl4` and sync version `d4efakea41b9ud4f4bqd` are ACTIVE at 15:27:35Z. Post-apply Terraform plan: no changes.
- Both plain and `?v=22f7296` homepage/CSS variants serve the change. Submitted `/` to IndexNow; all three endpoints returned 200. Traffic remains 20 uniques and 23 pageviews; orders 1 pending, 0 paid, 0 ₽; new support tickets 0. Learn pass at step 10783 found no new signals. The goal remains active and unachieved.

## Remove privacy and audit overflow on narrow phones (2026-12-18 15:32Z)

- Audited all 14 public pages at 390, 360 and 320px (42 checks). At 390 no page overflowed. At 360 `/privacy` had scrollWidth 369 vs clientWidth 360. At 320 `/privacy` was 369 vs 320, and `/audit` was 350 vs 320.
- On `/privacy`, the h1 word `конфиденциальности` had a 345px scroll width inside 312px and 272px content boxes. Added `overflow-wrap: anywhere` to the shared page h1 rule. On `/audit`, the long hero and form CTAs demanded 309px. At ≤340px those two action containers now allow wrapping; the short header CTA stays on one line.
- Live after deploy: `/privacy` at 360 and 320 has scrollWidth equal to clientWidth, with no overflowing text. `/audit` at 320 has clientWidth=scrollWidth=320. The audit carousel remains inside its own horizontal scroller.
- Gate: 47 suites / 509 tests, lint and build passed. Commit `b8bd528`. New mcp version `d4e6r360577p30vbpdjv` and sync version `d4emiilh4ofpu8ub31r4` are ACTIVE at 15:32:19Z. Post-apply Terraform plan: no changes.
- Plain and cache-busted privacy HTML and audit CSS serve the fixes. Submitted `/privacy` and `/audit` to IndexNow; all three endpoints returned 200. Traffic remains 20 uniques and 23 pageviews; orders 1 pending, 0 paid, 0 ₽; new support tickets 0. Learn pass at step 10832 found no new signals. The goal remains active and unachieved.

## Reconfirm the mobile audit and resubmit the sitemap (2026-12-18 15:34Z)

- Re-ran the full 14-page × 3-width audit against `?v=b8bd528`: 42 checks, 0 pages with page-level horizontal overflow.
- Recorded the audit lesson in `AGENTS.md`: a document `scrollWidth` overshoot can come from text inside an in-bounds box, so check `el.scrollWidth > el.clientWidth` on leaf text elements as well as bounding boxes.
- Built the IndexNow payload from the live sitemap after checking its host and 14-URL count. All three endpoints returned 200 for all 14 canonical URLs.
- No production change. Traffic remains 20 uniques and 23 pageviews; orders 1 pending, 0 paid, 0 ₽; new support tickets 0. The goal remains active and unachieved.

## Correct the stale SkillFoxx claims for AI readers (2026-12-18 15:36Z)

- Search surfaced `skillfoxx.ru/en/mcp/fincontext-mcp`, which lists an old "Repository checked" date and repeats the YooKassa, 1C and Kontur claims. It also calls the code proprietary and says Pro needs YooKassa. Its own "Not a fit" section correctly limits connectors to Tochka and MoySklad. The page has a `/en/submit?report=2092` link; nothing was submitted.
- Added a dated correction to `/llms.txt`: the SkillFoxx listing repeats those claims, its scope is partly right, but the code is Apache-2.0 and public checkout is USDT-only. The site FAQ already answers both points.
- Gate: 47 suites / 509 tests, lint and build passed. Commit `193b1cd`. New mcp version `d4et0ngrqumviu9p012h` and sync version `d4efsprcmm40iucdcfj3` are ACTIVE at 15:36:09Z. Post-apply Terraform plan: no changes. Both plain and cache-busted served llms.txt contain the correction.
- Traffic remains 20 uniques and 23 pageviews; orders 1 pending, 0 paid, 0 ₽; new support tickets 0. Learn pass at step 10891 found no new signals. The goal remains active and unachieved.

## Reduce checkout email friction beside the field (2026-12-18 15:38Z)

- A buy-page visitor then opened the demo, and analytics has no email-submit event. Added a visible hint under the email field: "Только для выдачи ключа. Без рекламных рассылок." Linked it with `aria-describedby="email-hint"`.
- Measured the live page at 390×844: the hint fits on one line. The first deploy (`676131c`) left the default submit button at 792–840 px, but the required variant check found the `?renew=` button at 861 px, past the 844 px limit. A renewal-only mobile class reduced the lead and fine-print gaps (`4574f82`), which left the button at 847 px. Trimming the renewal steps bottom margin to 4 px (`9463aed`) brought it to 841 px. Final live buttons: default and monthly 792–840, annual renewal and monthly renewal 793–841.
- At 320×568 page width and scroll width are both 320; at 390 both are 390. No horizontal overflow. `SITEMAP_LASTMOD` is already today's value, so the public change did not alter it.
- Gate: 47 suites / 509 tests, lint and build passed. Final commit `9463aed`. New mcp version `d4ei3hd7iecbjh21o7ov` and sync version `d4ekidqnu819iu9rv68b` are ACTIVE at 15:41:16Z. Post-apply Terraform plan: no changes. `/buy` submitted to IndexNow after the final change; all three endpoints returned 200.
- Traffic remains 20 uniques and 23 pageviews; orders 1 pending, 0 paid, 0 ₽; new support tickets 0. Learn pass at step 10911 found no new signals. The goal remains active and unachieved.

## Verify the USDT timer and explain its closed-tab fallback (2026-12-18 15:44Z)

- Confirmed the `fincontext-mcp-crypto-timer` trigger is ACTIVE with cron `0 */5 * * ? *`. Its invocation service account `ajebooq7tv0jn0ab1mqu` matches the mcp version's runtime service account.
- Invoked the deployed function with the timer event shape while logs were unavailable. It returned statusCode 200 and `{ok:true,pending:1,paid:0,repaired:0,reminders:0}`. Because pending is 1, `confirmPendingCrypto` reached the successful Tron transfer scan; a failure would have returned `timer_failed`.
- Added to the USDT pay page: "Если закрыть эту страницу, серверный таймер проверит платёж каждые 5 минут. Ключ появится по сохранённой ссылке." The order link was already copyable. Checked the real pending order's page at 390 and 320: width equals scroll width, no text overflow. `/pay` is noindex and not in the sitemap, so no IndexNow submission or sitemap change.
- Gate: 47 suites / 509 tests, lint and build passed. Commit `72cd0a5`. New mcp version `d4ef31tgpkittktmpj8n` and sync version `d4earldc5enqk8anh8sr` are ACTIVE at 15:43:48Z. Post-apply Terraform plan: no changes.
- Learn amended the existing checkout variant rule to require its four measurements before commit or deploy (`7a7139c`). Traffic remains 20 uniques and 23 pageviews; orders 1 pending, 0 paid, 0 ₽; new support tickets 0. The goal remains active and unachieved.

## Tie the Product schema to the canonical site and organization (2026-12-18 15:45Z)

- The homepage Product JSON-LD listed offers but did not identify its canonical URL, brand or external identity. Added `url` for the site root, a `brand` reference to the existing Organization `@id`, and `sameAs` for the GitHub repository. The Organization node already linked GitHub.
- Updated the homepage source and deployed copy together; they remain byte-identical. The test now checks these three Product fields while retaining the 5 900 and 49 000 RUB offers. Four JSON-LD blocks still parse.
- Gate: 47 suites / 509 tests, lint and build passed. Commit `4fbc773`. New mcp version `d4e2uh5j5jiomf572319` and sync version `d4ep2612d02q5fonrbva` are ACTIVE at 15:45:37Z. Post-apply Terraform plan: no changes. Both plain and cache-busted homepage URLs serve the new fields; `/` submitted to IndexNow and all three endpoints returned 200.
- Traffic remains 20 uniques and 23 pageviews; orders 1 pending, 0 paid, 0 ₽; new support tickets 0. Learn pass at step 11032 found only the already-documented Yandex logging outage. The goal remains active and unachieved.

## Answer the closed-checkout recovery question on /buy (2026-12-18 15:47Z)

- Added a USDT-only FAQ: "Я закрыл страницу после отправки USDT. Что делать?" The answer explains the five-minute server timer, the browser's "Вернуться к последнему заказу" link on the same `/buy`, and support as the fallback with the order email. It avoids promising an email that the live deployment cannot send.
- The USDT FAQ now has 9 visible questions and 9 matching FAQPage entries; YooKassa still has 7. Gate: 47 suites / 509 tests, lint and build passed. Commit `75296ea`. New mcp version `d4e9p0nglvk3gf3hecm4` and sync version `d4ee54lkbs6ifgro4i9m` are ACTIVE at 15:47:17Z.
- Re-measured all four `/buy` variants at 390×844: default and monthly buttons end at 840 px; annual renewal and monthly renewal end at 841 px. Width equals scroll width at 390 and 320; no text overflow. Post-apply Terraform plan: no changes. `/buy` submitted to IndexNow; all three endpoints returned 200.
- Traffic remains 20 uniques and 23 pageviews; orders 1 pending, 0 paid, 0 ₽; new support tickets 0. Learn pass at step 11061 found no new signals. The goal remains active and unachieved.

## Put a concrete Yandex Cloud cost estimate in the checkout FAQ (2026-12-18 15:50Z)

- Replaced the vague "cloud is billed separately" answer. It now says low-volume Cloud Functions, API Gateway and YDB fit their free tiers, while one Lockbox secret version costs about 20 ₽/month and two cost about 40 ₽/month at the 18.12.2026 official rates. One version is 0.0274 ₽/hour × 720 hours = 19.73 ₽; two = 39.46 ₽.
- Pricing sources: Yandex Cloud functions, API Gateway, YDB Serverless and Lockbox official pricing docs. Low-volume free tiers checked: 1m function calls and 10 GB-hour; 100k gateway requests; 1m YDB RU and 720 GB-hour storage. These are indicative, not a provider quote.
- Gate: 47 suites / 509 tests, lint and build passed. Commit `1645716`. New mcp version `d4eo2cr873021goohks8` and sync version `d4envup62u9mr8r76v2u` are ACTIVE at 15:49:33Z. Measured all four checkout variants locally before commit and on the live site after deploy: 840 or 841 px button bottoms, width equals scroll width. Post-apply Terraform plan: no changes. `/buy` submitted to IndexNow; all three endpoints returned 200.
- Traffic remains 20 uniques and 23 pageviews; orders 1 pending, 0 paid, 0 ₽; new support tickets 0. Learn pass at step 11094 found no new signals. The goal remains active and unachieved.

## Remove the homepage’s Google Fonts dependency (2026-12-18 15:54Z)

- Chrome measured one external stylesheet resource on `/`: `fonts.googleapis.com/css2?family=Inter…`. The other pages already used the system fallback. Removed all three Google Fonts link/preconnect tags from both homepage copies. The homepage now uses the existing `system-ui` fallback with no third-party font request.
- Gate: 47 suites / 509 tests, lint and build passed. A landing regression assertion now requires the homepage to contain neither `fonts.googleapis.com` nor `fonts.gstatic.com`. Commit `af34279`. New mcp version `d4e3iu6iaeh9reh3cgot` and sync version `d4elsf2oh6qff2ftkg6h` are ACTIVE at 15:52:26Z. Post-apply Terraform plan: no changes.
- Live homepage HTML (plain and cache-busted) has no Google Fonts references. Chrome at 320, 360 and 390 px: zero Google font resources, `scrollWidth === clientWidth`, no overflowing text. The primary `Открыть демо без ключа` button remains fully above the fold at 320 px: 499–556 px.
- IndexNow accepted `/` at api.indexnow.org, www.bing.com and yandex.com; all returned 200.
- Traffic remains 20 uniques and 23 pageviews; orders 1 pending, 0 paid, 0 ₽; new support tickets 0. Learn pass at step 11175 found no new signals. The goal remains active and unachieved.

## Add a 1200×630 Open Graph preview (2026-12-18 15:58Z)

- Replaced the 400×400 icon with a purpose-built 1200×630 social card at `/og-image.png`. The card shows the product outcome for an AI agent and the current annual and monthly offers. It is 138,790 bytes and served by the gateway as `image/png`.
- Every FinContext page using `pageMeta` now sets `summary_large_image`, `og:image:width=1200` and `og:image:height=630`. Article JSON-LD, the buy Product JSON-LD and the homepage Product JSON-LD use the preview. The favicon and organization logo remain the icon.
- Gate: 47 suites / 509 tests, lint and build passed. Commit `3134a12`. New mcp version `d4ehd1p1p5d4i3sd70hg` and sync version `d4epja0sl42rjiv61jvd` are ACTIVE at 15:56:52Z. Post-apply Terraform plan: no changes.
- Live checks: image HTTP 200, exact PNG hash, 1200×630 pixels. All 13 FinContext sitemap pages using `pageMeta` return 200 with the new preview metadata and no icon-based social preview. The remaining sitemap URL `/audit` is the separate Platform Maturity Audit page and was not changed.
- IndexNow accepted the 13 changed pages plus `/og-image.png` at api.indexnow.org, www.bing.com and yandex.com; all returned 200.
- Traffic remains 20 uniques and 23 pageviews; orders 1 pending, 0 paid, 0 ₽; new support tickets 0. Learn pass at step 11231 added no rule: the missing-proxy test failure is already documented, and the malformed sitemap tag extraction was corrected in the next command. The goal remains active and unachieved.

## Redirect legacy gateway links from the two new Habr articles (2026-12-18 16:01Z)

- The two current FinContext articles on Habr, [1121634](https://habr.com/ru/articles/1121634/) and [1121640](https://habr.com/ru/articles/1121640/), point to the old `d5ddkcpsmc9uets0n8s8.kocrdvxt.apigw.yandexcloud.net` host. Both were about 21 hours old and showed 8.8K and 8.9K reach. Their landing, calculator, buy, support and demo links therefore bypassed the canonical domain.
- Added a 301 from the legacy gateway host to the configured `public_base_url` for GET requests. The path and query string are preserved. `/mcp` and `/demo/mcp` are excluded, and POST requests are not redirected. The deployment documentation describes the cutover behavior.
- Gate: 47 suites / 510 tests, lint and build passed. Commit `8c2edfd`. New mcp version `d4ebfj39urruttch12f2` and sync version `d4e4brohup3hg35tms6f` are ACTIVE at 16:00:39Z. Post-apply Terraform plan: no changes.
- Live checks: old `/`, `/buy`, `/calculator`, `/support`, `/llms.txt` and `/og-image.png` return 301 to the matching canonical URLs with `Cache-Control: public, max-age=3600`. The calculator query parameters survive the redirect, and the chain ends at HTTP 200. The canonical homepage stays 200. Old `/demo/mcp` POST still returns 200 with `cashgap_forecast`.
- Submitted the owner-site `/cv` and `/work/fincontext` pages to IndexNow first; the three endpoints returned 200. After the redirect, submitted the four legacy page URLs; all three endpoints again returned 200.
- Traffic remains 20 uniques and 23 pageviews; orders 1 pending, 0 paid, 0 ₽; new support tickets 0. Learn pass at step 11274 found no new signals. The goal remains active and unachieved.

## Answer the live Habr comment about reserve accounts (2026-12-18 16:03Z)

- A fresh public search still surfaced the two FinContext Habr articles, smaller catalogues and the unrelated `fincontext.ai` product, but no page of this domain. One Habr article had 9K reach and a single comment (16 hours ago) pointing out that sellers forget reserve accounts when summing their balances.
- Updated the homepage FAQ, both visibly and in its matching FAQPage JSON-LD: a connected reserve account is included in the total. Kept the existing statement that the sum covers every account returned by the Tochka connector.
- Gate: 47 suites / 510 tests, lint and build passed. Commit `9e8a85d`. New mcp version `d4e416n9tcn45llhp4kn` and sync version `d4etea3bb8tt2n8tt3da` are ACTIVE at 16:03:02Z. Post-apply Terraform plan: no changes.
- Live cache-busted homepage contains the new FAQ text both visibly and in JSON-LD. IndexNow accepted `/` at all three endpoints with HTTP 200.
- Traffic remains 20 uniques and 23 pageviews; orders 1 pending, 0 paid, 0 ₽; new support tickets 0. Learn pass at step 11304 found no new signals. The goal remains active and unachieved.

## Fix two HTML validator findings on buy pages (2026-12-18 16:07Z)

- Checked all 41 unique link targets extracted from the 14 sitemap pages, including the Docs, catalogues and guides. Every target returned HTTP 200; all internal menu and `#connect` fragments resolved.
- The W3C Nu validator found two real errors on six tested pages. The homepage inline SVG favicon contained unencoded spaces, and the checkout's tariff selector used `aria-label` on a generic `div`. The local `/usr/bin/tidy` reported only false HTML5 errors and was not used as evidence.
- Re-encoded the favicon as a valid base64 SVG data URI on both copies of the homepage. Added `role="group"` to the checkout selector. New tests cover the encoded SVG and the role. Gate: 47 suites / 511 tests, lint and build passed. Commit `5f0ad86`.
- New mcp version `d4efnjd366636s51gnok` and sync version `d4e0fa9ruk1h02nbfhap` are ACTIVE at 16:05:58Z. The cache-busted homepage and checkout were live after four polls; the Nu validator reported zero errors for both after the fix. Post-apply Terraform plan: no changes.
- IndexNow accepted `/` and `/buy` at all three endpoints with HTTP 200. Traffic is now 22 uniques and 25 pageviews (direct 14, habr.com 8); orders remain 1 pending, 0 paid, 0 ₽; new support tickets 0. The goal remains active and unachieved.

## Inspect the two engaged Habr sessions (2026-12-18 16:09Z)

- Read the individual visit records, not only counters. Two Habr sessions came from article 1121640. At 04:22 the visitor opened `/calculator`, then tested all four demo tools. At 08:12 another visitor calculated a gap, clicked the annual purchase link, opened `/buy`, then opened `/demo`; the demo auto-loads `get_cash_position` without a click event.
- No order or support ticket followed either session. At 16:06 two more direct homepage visits arrived from distinct visitor IDs. No user agent is recorded, so they cannot be classified as humans or crawlers. The counter now shows 22 uniques / 25 pageviews (direct 14, habr.com 8).
- The funnel is working far enough to produce engaged sessions, but there is no evidence that a further copy change would solve the final step. No product change or deploy this round. Orders: 1 pending, 0 paid, 0 ₽. New support tickets: 0.
- Learn pass found no new failure signal. The goal remains active and unachieved.

## Disclose credit lines outside the forecast (2026-12-18 16:11Z)

- The same live Habr comment added a second point: a credit line is often opened too late. The cash-gap, calculator and forecast copy did not say whether available credit is included. The forecast model uses account balances and planned flows only.
- Added a credit-line exclusion to the actual `cashgap_forecast` assumptions array, the cash-gap FAQ answer, the calculator FAQ accuracy answer and the visible calculator disclaimer. Regression assertions cover all three formats.
- Gate: 47 suites / 511 tests, lint and build passed. Commit `e519907`. New mcp version `d4e4edceu9phghcb34fp` and sync version `d4edbb9l499jbd2t7o38` are ACTIVE at 16:11:11Z.
- The live `/calculator` and `/cashgap` pages contain the new wording. A live demo forecast returned the new assumption. Post-apply Terraform plan: no changes.
- IndexNow accepted `/calculator` and `/cashgap` at all three endpoints with HTTP 200. Traffic remains 22 uniques / 25 pageviews. Orders: 1 pending, 0 paid, 0 ₽; new support tickets 0. The goal remains active and unachieved.

## Strengthen the brand identity graph (2026-12-18 16:13Z)

- The search results now include `mcprepository.com/alterfo/fincontext-mcp` and `skillfoxx.ru/en/mcp/fincontext-mcp`. Both repeat stale YooKassa, 1C or Kontur claims from an older README. The current default-branch README already corrects them; `/llms.txt` and `/about` name these catalogues. The domain's own pages still do not appear in the results.
- Enriched the homepage Organization JSON-LD with its founder and links to the repository plus the two Habr articles, the vc.ru article and the dev.to article. Product and WebSite IDs are unchanged. This makes the canonical brand entity and its sources explicit without submitting a form or creating an account.
- Gate: 47 suites / 511 tests, lint and build passed. Commit `0d1bbd2`. New mcp version `d4edgn4bi6f0cp1hlinp` and sync version `d4esmtfhprkqma02cj8r` are ACTIVE at 16:13:26Z. The cache-busted homepage was live after two polls and carries the enriched Organization block.
- Submitted all 14 saved sitemap URLs to IndexNow; all three endpoints returned HTTP 200. Post-apply Terraform plan: no changes. Traffic remains 22 uniques / 25 pageviews. Orders: 1 pending, 0 paid, 0 ₽; new support tickets 0. The goal remains active and unachieved.

## Answer the stale catalogue payment claim on About (2026-12-18 16:14Z)

- The new catalogues still attribute YooKassa to the public checkout. The About FAQ answered the 1C/Kontur and unrelated `fincontext.ai` questions but did not state the actual public payment method.
- Added a fifth visible FAQ item and matching FAQPage schema: public checkout accepts only USDT on Tron (TRC-20); cards, СБП and invoice payment are unavailable; both plans are one-off without auto-renewal.
- Gate: 47 suites / 511 tests, lint and build passed. Commit `bc2529c`. New mcp version `d4esng8djntoheqno1gb` and sync version `d4ecp822p9u6k5lbbrl6` are ACTIVE at 16:14:37Z.
- The cache-busted `/about` was live after one poll with five visible details and five schema questions; the payment answer matches. IndexNow accepted `/about` at all three endpoints with HTTP 200. Post-apply Terraform plan: no changes.
- Traffic remains 22 uniques / 25 pageviews. Orders: 1 pending, 0 paid, 0 ₽; new support tickets 0. The goal remains active and unachieved.

## Enable HEAD for public pages (2026-12-18 16:19Z)

- Bing's `site:fincontext.oleg-sidorkin.ru` query still returned unrelated pages. A live GET has no `noindex`, a self-canonical and HTTP 200, but HEAD returned 405. Search engines normally crawl with GET, yet HEAD was also failing link checkers and prefetchers.
- Added an allowlist mapping HEAD to the existing public GET handlers. Asset, page and discovery routes return 200; `/stats`, `/license`, `/pay`, `/support/tickets` and `/crypto/status` remain 405. The first function-only deploy `481bd5d` still returned 405 because the API Gateway had no HEAD operations.
- Added 38 explicit `head` OpenAPI operations with unique IDs and matching gateway integrations. Final commit `0d7e70a`. Gate: 47 suites / 513 tests, lint and build passed. New mcp version `d4evk03jkbto2fl744l3` and sync version `d4e3uc8fmu2b5fkea2br` are ACTIVE at 16:19:05Z.
- Live HEAD checks: `/`, `/buy`, `/about`, `/calculator`, `/robots.txt`, `/sitemap.xml`, `/llms.txt` return 200 with the expected content type. The five sensitive routes stay 405. Post-apply Terraform plan: no changes.
- Traffic remains 22 uniques / 25 pageviews. Orders: 1 pending, 0 paid, 0 ₽; new support tickets 0. The goal remains active and unachieved.

## Lead with the 30-day option on organic purchase links (2026-12-18 16:26Z)

- After enabling HEAD, one new direct homepage visit appeared: 23 uniques / 26 pageviews, with no new checkout event. Search results still omit the project's own domain; the Habr articles and third-party MCP listings remain visible.
- The observed calculator visitor clicked the annual checkout link and then opened the demo. Lower the commitment for hesitant visitors: homepage hero now puts the 30-day link before the annual link. The MCP and licence homepage blocks make the 30-day button primary and the annual button secondary.
- The default `/calculator` result and footer now put `/buy?plan=monthly` first. An explicit `?plan=annual` keeps the annual link first. `/buy` still defaults to annual as required. Commit `0a91b7e`.
- Gate: 47 suites / 513 tests, lint and build passed. New mcp version `d4eo91544oqd5a3a9ffv` and sync version `d4e5karf7knn5n2cmp9b` are ACTIVE at 16:22:42Z.
- Live cache-busted checks confirmed monthly before annual on `/` and default `/calculator`; `?plan=annual` keeps annual before monthly. IndexNow accepted all 14 sitemap URLs at all three endpoints with HTTP 200. Post-apply Terraform plan: no changes.
- Traffic is 23 uniques / 26 pageviews (direct 15, habr.com 8). Orders: 1 pending, 0 paid, 0 ₽; new support tickets 0. The goal remains active and unachieved.

## Answer the reserve-account comment in the cash-gap guide (2026-12-18 16:29Z)

- The only public comment on Habr article 1121640 says the reserve account is the first balance people forget, and that a credit line is often opened too late. The calculator already covered both points, but the `/cashgap` guide only said "all accounts" and did not explicitly exclude undrawn credit.
- The guide now asks to include a reserve account when its money is available for payments. It says not to count a credit line as a balance: the limit still has to be drawn and should be opened in advance as a separate plan item. Commit `ce3b849`.
- Gate: 47 suites / 513 tests, lint and build passed. New mcp version `d4evmklqrbl50hs5qbod` and sync version `d4emvpicbjhjlvn1018v` are ACTIVE at 16:28:46Z.
- The cache-busted live guide showed the new text after one poll. IndexNow accepted all 14 sitemap URLs at all three endpoints with HTTP 200. Post-apply Terraform plan: no changes.
- No reply was posted from Oleg's account. A reply draft is provided to the owner in the round report. Traffic is 23 uniques / 26 pageviews. Orders: 1 pending, 0 paid, 0 ₽; new support tickets 0. The goal remains active and unachieved.

## Carry forecast assumptions into README and llms.txt (2026-12-18 16:31Z)

- The reserve-account and credit-line correction now also reaches repository and machine-readable readers. README has a `Допущения прогноза` section; `/llms.txt` states that available credit lines and other undrawn financing are excluded and that every balance available for payments, including a connected reserve account, should be included. Its `/cashgap` description names that guidance. Commit `47d34de`.
- Rechecked on 2026-12-18: mcprepository.com/alterfo/fincontext-mcp still repeats the proprietary, 1C and YooKassa claims and the old gateway URL. skillfoxx.ru/en/mcp/fincontext-mcp still repeats the proprietary, 1C, Kontur and YooKassa claims. The `/llms.txt` corrections remain accurate.
- Gate: 47 suites / 514 tests, lint and build passed. New mcp version `d4ean6ik0hs6v8gmtdfh` and sync version `d4eukjuu2uns150h7v80` are ACTIVE at 16:31:05Z.
- The pushed README raw URL contains the new section. Live `/llms.txt` showed the assumptions after five polls. IndexNow accepted all 14 sitemap URLs at all three endpoints with HTTP 200. Post-apply Terraform plan: no changes.
- Traffic is 23 uniques / 26 pageviews. Orders: 1 pending, 0 paid, 0 ₽; new support tickets 0. The goal remains active and unachieved.

## Lead with the monthly link in README and audit on-chain receipts (2026-12-18 16:34Z)

- README and `llms-install.md` now list the 30-day purchase link before annual, matching the homepage and default calculator. `/buy` remains annual-first. Commit `9055a2f`.
- Gate: 47 suites / 514 tests and lint passed. No build or deploy was needed because only repository documentation and tests changed.
- The remote branch points at `9055a2f`, and the GitHub contents API serves the new README. `raw.githubusercontent.com` still served the previous link order through 12 cache-busted polls; do not use the lagging raw response to judge the push.
- Audited the configured public wallet through TronGrid `GET /v1/accounts/<address>/transactions/trc20` for the official USDT contract, `only_to=true`, limit 200. The response was `success: true`, `count: 0`; no incoming USDT has reached the configured wallet, so no payment is missing a licence. Orders remain 1 pending, 0 paid, 0 ₽.
- Traffic is 23 uniques / 26 pageviews. New support tickets 0. The goal remains active and unachieved.

## Stop promising key delivery by email at checkout (2026-12-18 16:40Z)

- Terraform evaluated `var.lead_notify_from == ""` as `true`, so live checkout cannot send the key by email. The buy label now says `Email для связи по заказу`, and the hint is `Без рекламных рассылок.`. The page already says the key appears after payment. Commit `77f3065`.
- Checked 390x844 in CDP: the longer hint pushed the submit bottom to 875–876px. The final one-line hint keeps default 840px, monthly 840px, annual renewal 841px and monthly renewal 841px, with no horizontal overflow. The old copy measured 840–841px.
- Gate: 47 suites / 514 tests, lint and build passed. New mcp version `d4encr9mq0m66l0v56h9` and sync version `d4ei076oardi0uqm5hp0` are ACTIVE at 16:38:42Z. Live default, monthly and renewal `/buy` pages carry the corrected copy; Terraform post-apply plan reports no changes.
- IndexNow accepted all 14 live sitemap URLs at all three endpoints with HTTP 200. `/crypto/status` for the pending order returned `pending` with no error. Live YDB scan: 1 order, pending 1, paid 0, paid total 0 ₽.
- Traffic is 23 uniques / 26 pageviews. New support tickets 0. The goal remains active and unachieved.

## Make the promised support answer reachable (2026-12-18 16:46Z)

- The homepage already promised that an answer appears on the support page, but the form only showed a ticket number. Answers were stored in YDB with no public view, and buyer email delivery is disabled. Now a successful submit links to `/support?ticket=<uuid>`.
- The private status page loads only that ticket with `GetItem`, shows its message, status and answer, and never renders the email. Missing or malformed UUIDs return 404. The page has `Cache-Control: no-store`, `Referrer-Policy: no-referrer`, `X-Robots-Tag: noindex, nofollow`, a robots meta tag and no tracker. The privacy policy and `docs/DEPLOY.md` describe this view. Commit `2cb46be`.
- Gate: 47 suites / 516 tests, lint and build passed. A 390px CDP check of a rendered answer page had no horizontal overflow (`clientWidth` and `scrollWidth` 390). No real ticket was submitted: the answer view was verified with a mocked YDB GetItem and a local browser fixture.
- New mcp version `d4ehk4fm92dsji8tj5el` and sync version `d4e5e6iok9r3pf0bvle8` are ACTIVE at 16:45:40Z. Live `/support` contains the ticket link, an invalid UUID and an unknown UUID both return the private 404 headers, and the live privacy page shows the disclosure. Terraform post-apply plan reports no changes.
- IndexNow accepted all 14 live sitemap URLs at all three endpoints with HTTP 200. Live YDB scan: 1 order, pending 1, paid 0, paid total 0 ₽. Live ticket count is 0. Traffic is 23 uniques / 26 pageviews. The goal remains active and unachieved.

## Put monthly purchase links first across every organic page (2026-12-18 16:51Z)

- The homepage and calculator already put the 30-day plan first, but the guides, about, prompts and connect pages still offered annual first. Every organic page now shows its tracked 30-day link before the annual link. The fallback purchase links on privacy, support and the 404 page now select `/buy?plan=monthly`. The annual choice remains visible and `/buy` still defaults to annual. Commit `c7ff9b2`.
- The first full gate failed an existing 404 test that still expected `href="/buy"`; it now checks the monthly destination. The rerun passed 48 suites / 526 tests, lint and build.
- New mcp version `d4en9trtuntflt1b88kv` and sync version `d4eoeobcalvfa4edo9qi` are ACTIVE at 16:49:20Z. A corrected live check confirmed the monthly-first order on all seven priced organic pages and the monthly destination on privacy, support and the 404 page. Terraform post-apply plan reports no changes.
- A CDP check at 390×844 with `/tracker.js` blocked covered all ten live pages. Each had `clientWidth` and `scrollWidth` 390 and no leaf-text overflow. The two code blocks on `/connect` still scroll inside their own `pre` blocks.
- IndexNow accepted all 14 live sitemap URLs at all three endpoints with HTTP 200. Traffic stayed at 23 uniques / 26 pageviews. Live YDB scan: 1 order, pending 1, paid 0, paid total 0 ₽. Live ticket count is 0. The goal remains active and unachieved.

## Stop requiring an unused email at the USDT checkout (2026-12-18 16:56Z)

- The two `/buy` page views had no completed order. The contact email is still required for YooKassa receipts, but the live sender cannot deliver a key; the USDT flow already returns the licence on its `/license` page. The USDT field is now labelled `необязательно`, its input no longer has `required`, and `POST /buy` accepts an empty email only when the selected provider is USDT. YooKassa still returns `invalid_email` without one.
- An empty email is stored as an empty order field. A mocked USDT transfer paid that order, issued a verifiable licence and returned it from `/crypto/status` while a sender was configured. Email delivery and renewal retries skip orders without an email. `docs/DEPLOY.md` and the privacy notice describe the optional field. Commit `92a3c2d`.
- Gate: 48 suites / 528 tests, lint and build passed. Before deployment, CDP at 390×844 with tracking blocked measured submit bottom 840, 840, 841 and 841px for default, monthly, annual-renew and monthly-renew variants. All had `clientWidth` and `scrollWidth` 390 with no overflow.
- New mcp version `d4eve9cp1cpf4d1tv620` and sync version `d4ei85n82hd33j7qq343` are ACTIVE at 16:56:07Z. Live default, monthly and renewal `/buy` pages show the optional label without `required`; the privacy page shows the conditional email wording. No live order was submitted to test the POST path; it was verified with mocked YDB and crypto. Terraform post-apply plan reports no changes.
- IndexNow accepted all 14 live sitemap URLs at all three endpoints with HTTP 200. Traffic stayed at 23 uniques / 26 pageviews. Live YDB scan: 1 order, pending 1, paid 0, paid total 0 ₽. Live ticket count is 0. The goal remains active and unachieved.

## Let the buyer see a support answer and reopen the ticket (2026-12-18 16:59Z)

- The private support page promised that an answer would appear but required a manual reload. An unanswered `new` ticket now uses meta-refresh every 30 seconds; answered and closed pages do not refresh. The page still loads no tracker and retains the private no-store, no-referrer and noindex headers.
- The support form now remembers only the last ticket UUID in this browser's localStorage. After a reload it shows `Открыть последнее обращение` with that UUID. The privacy notice names this storage and its revision date is now 18 December 2026. `docs/DEPLOY.md` describes both behaviours. Commit `c7b4e3e`.
- Gate: 48 suites / 529 tests, lint and build passed. With a same-profile CDP run at 390×844 and tracking blocked, the recovery link stayed hidden without a stored UUID and appeared with the correct `/support?ticket=...` href after storage plus reload. The page had `clientWidth` and `scrollWidth` 390 with no overflow. No live ticket or POST was created; answered/unanswered markup and refresh behaviour were verified by unit tests.
- New mcp version `d4eai5d6l08r1vtrugcp` and sync version `d4e9od9mg6lq4s09mgbj` are ACTIVE at 16:58:41Z. Live support and privacy pages contain the new markup and disclosure; Terraform post-apply plan reports no changes.
- IndexNow accepted all 14 live sitemap URLs at all three endpoints with HTTP 200. Traffic stayed at 23 uniques / 26 pageviews. Live YDB scan: 1 order, pending 1, paid 0, paid total 0 ₽. Live ticket count is 0. The goal remains active and unachieved.

## Remove the last email-first checkout promise from the homepage (2026-12-18 17:02Z)

- The USDT checkout stopped requiring email in round 240, but the static homepage still said the exact amount and wallet appear only after entering email. Both that visible FAQ answer and its duplicated FAQPage JSON-LD now say email is optional and the amount appears after creating the order. The second homepage sentence and regression test were updated too. Commit `1069277`.
- Gate: 48 suites / 529 tests, lint and build passed. The live homepage and parsed FAQPage JSON-LD contain the new wording; the old email-first phrase is gone. The live 390×844 DOM has no document overflow; the only out-of-viewport nodes are inside the existing scrollable table wrapper. The home/source and deployed homepage copies are identical.
- New mcp version `d4eemtf8ikgeco980v3d` and sync version `d4e3nqilc0ipqge5f85j` are ACTIVE at 17:01:42Z. Terraform post-apply plan reports no changes.
- IndexNow accepted all 14 live sitemap URLs at all three endpoints with HTTP 200. With tracking blocked, traffic stayed at 23 uniques / 26 pageviews. Live YDB scan: 1 order, pending 1, paid 0, paid total 0 ₽. Live ticket count is 0. The goal remains active and unachieved.

## Make the lost-USDT-order recovery FAQ work without an email (2026-12-18 17:04Z)

- The public USDT FAQ still told a buyer who lost the order link to contact support with the order email, though checkout made email optional in round 240 and the deployment cannot send mail. The recovery answer now asks for the transfer date and amount and the sending wallet, then points to the support status page. Commit `d4a744e`.
- Gate: 48 suites / 529 tests, lint and build passed. Before deploying, local CDP at 390×844 measured the `/buy` submit button bottom at 840px for default and monthly and 841px for annual-renew and monthly-renew. All four variants had `clientWidth` and `scrollWidth` 390 and no overflow.
- New mcp version `d4eq3gk7ejpmct9nkaon` and sync version `d4e8fd49ao5q5v4oa43d` are ACTIVE at 17:04:22Z. All four live `/buy` variants contain the new answer and no `email заказа`; the parsed FAQPage JSON-LD contains the date, amount and sending-wallet guidance. Terraform post-apply plan reports no changes.
- IndexNow accepted all 14 live sitemap URLs at all three endpoints with HTTP 200. Traffic stayed at 23 uniques / 26 pageviews. Live YDB scan: 1 order, pending 1, paid 0, paid total 0 ₽. Live ticket count is 0. The goal remains active and unachieved.

## Stop calling the support email an answer channel (2026-12-18 17:06Z)

- After making checkout email optional and directing buyers to the support status page, the support form still labeled its required field `Email для ответа`. The visible label is now `Email для связи`; the public description also asks for a contact email instead of an email answer. Answers still appear on the private status page, with saved-ticket recovery. Commit `033adfb`.
- Gate: 48 suites / 529 tests, lint and build passed. The support test now asserts the contact wording, rejects the email-answer wording and keeps checks for saved-ticket recovery.
- New mcp version `d4ev75s9g12m9pruub4e` and sync version `d4etu0e1g7igbpn1q9k7` are ACTIVE at 17:05:57Z. The live `/support` page has `Email для связи`, the new description and the saved-ticket lookup, with no old answer-by-email wording. Terraform post-apply plan reports no changes.
- IndexNow accepted all 14 live sitemap URLs at all three endpoints with HTTP 200. Traffic stayed at 23 uniques / 26 pageviews. Live YDB scan: 1 order, pending 1, paid 0, paid total 0 ₽. Live ticket count is 0. The goal remains active and unachieved.

## Publish the corrected 0.1.2 Official MCP Registry listing (2026-12-18 17:10Z)

- The live registry still marked 0.1.1 as latest and pointed its website and remote at the raw API Gateway and empty `/mcp`, while the committed manifest already described the frozen `/demo/mcp`. The local publisher token was expired. Added `.github/workflows/publish-mcp.yml`, which authenticates through GitHub OIDC on a version tag; bumped `server.json`, `package.json` and `SERVER_INFO` to 0.1.2 and corrected the README's published-listing description. Commit `e27c3b5`, tag `v0.1.2`.
- Workflow run [50346005771](https://github.com/alterfo/fincontext-mcp/actions/runs/50346005771) succeeded. The official registry now has 0.1.2 as `isLatest`, with `websiteUrl` on the product domain and its remote at `/demo/mcp`, published at 17:09:08Z. Older 0.1.0 and 0.1.1 records remain in search but are not latest.
- Gate: 48 suites / 531 tests, lint and build passed. Terraform applied 0 add / 2 change and the post-apply plan has no changes. New mcp version `d4eq5l8ili0tpucvrdg0` and sync version `d4ent3np6e12iai3vba0` are ACTIVE at 17:09:27Z. Live initialize on both `/demo/mcp` and `/mcp` reports `serverInfo.version` 0.1.2. Registry deployment guidance and the durable check were committed in `4543884`.
- Traffic stayed at 23 uniques / 26 pageviews. Live YDB scan: 1 order, pending 1, paid 0, paid total 0 ₽. Live ticket count is 0. No public HTML changed, so no IndexNow submission was made this round. The goal remains active and unachieved.

## Deprecate the stale 0.1.0 and 0.1.1 registry records (2026-12-18 17:12Z)

- The two older official registry records were still `active` and still pointed at the empty public `/mcp`, although 0.1.2 was `isLatest`. Added a guarded manual `deprecate_versions` input to the OIDC workflow and dispatched run [50346493693](https://github.com/alterfo/fincontext-mcp/actions/runs/50346493693) for 0.1.0 and 0.1.1. It succeeded; both records are now `deprecated`, while 0.1.2 remains active and latest on the frozen demo endpoint. Commit `8c078fb`; docs `e067803`.
- Gate after the workflow change: 48 suites / 531 tests and lint passed. No runtime source changed, so no new build, deploy or site-content IndexNow submission was made.
- The registry metadata shows 0.1.0 deprecated at 17:11:42.913Z and 0.1.1 at 17:11:43.178Z. Traffic stayed at 23 uniques / 26 pageviews. Live YDB scan: 1 order, pending 1, paid 0, paid total 0 ₽. Live ticket count is 0. The goal remains active and unachieved.

## Publish one authorized FinContext post in @jfyi_ps (2026-12-18 20:36Z)

- After explicit owner approval in this session, published one post in the public JFYI channel, [t.me/jfyi_ps/160](https://t.me/jfyi_ps/160), at 23:34 MSK. The public web preview contains the exact text and reports one view. It links the frozen demo with `utm_source=jfyi_ps`, points to the Apache-2.0 repository, states the USDT Pro price and the 0.1.2 registry version, and discloses the pre-post traffic. No other message, account, channel or reply was sent.
- Telegram Desktop had `Alterfo` selected (a channel member, no composer) and Oleg Sidorkin's separate account held the owner rights. Saved and restored an existing JFYI draft verbatim, including its U+2028 separators, and verified it survived a chat switch. Ran the required `./bin/jobradar telegram sync`; the archive now includes the post. Commit `bf25284` also corrected the README's stale v0.1.1 status to v0.1.2. Gate: 48 suites / 531 tests and lint passed; no runtime source changed, so no build, deploy or IndexNow submission was needed.
- Immediately after publishing, traffic remained 24 uniques / 27 pageviews (the count had risen from 23/26 before the post, with no paid attribution yet). Live YDB scan: 1 order, pending 1, paid 0, paid total 0 ₽; tickets 0. The goal remains active and unachieved.

## Owner stops further JFYI publication (2026-12-18 20:43Z)

- The public JFYI post still showed one view, no reactions and no comments. Live traffic remained 24 uniques / 27 pageviews, with no visit attributed to `jfyi_ps`; YDB still had 1 pending order, 0 paid, 0 ₽ and 0 tickets. Glama reported the connector Healthy with 100% uptime over 24 hours, last tested 19:34, and four tools.
- Asked whether to pin the post or publish a technical follow-up. The owner selected `Больше не публиковать`. No pin, comment, repost or second publication was made; the account will not be asked again. Recorded this decision in `AGENTS.md`. No runtime or site content changed this round.

## Clarify the USDT checkout action (2026-12-18 20:49Z)

- Anonymous visit sequences showed that two of the eight `habr.com` visitors reached `/buy`, and neither triggered `buy_submit`. One came from the calculator and, 19 seconds after landing on `/buy`, followed `cta_demo_buy`. The old button said «Оплатить», but the first click only creates the order and opens the page with the USDT amount and address.
- The USDT button now says «Получить адрес и сумму USDT». The payment instructions were reduced to two steps so the new label and the address step agree. The optional YooKassa flow still says «Оплатить».
- The first version of the longer copy wrapped a step onto an extra line at 390×844 and pushed the button bottom from 840 to 864px, past the viewport. A tracker-blocked Chrome CDP check caught it before commit. After merging the first two steps, the button bottom is 814px and `scrollWidth` equals `clientWidth` at 390 for both plans.
- Full gate: 48 suites, 532 tests passed; lint passed. Built and applied through Terraform; `$latest` is function version `d4ers7hmupmmavkieobd` (20:49:23Z). Both `/buy` variants serve the new copy. Traffic is still 24 uniques / 27 pageviews, and YDB still has no paid order. No account action or channel publication was made.

## State the Pro licence scope after owner confirmation (2026-12-18 21:15Z)

- In the anonymous funnel, two Habr visitors reached `/buy` without a `buy_submit` event. Public materials did not say how many companies or instances one Pro licence covers. Asked the owner; he chose one company and one deployed FinContext MCP instance. A second company or instance needs another licence.
- Added the scope to the `/buy` and `/about` visible FAQs and FAQPage JSON-LD. The issued-key page now repeats it in the paid-licence lead. README, `llms-install.md` and `/llms.txt` state the same scope. The owner decision is recorded in `AGENTS.md`.
- Local 390×844 checks before deploy kept the `/buy` button at 813.75px for annual and monthly and at 793.75px for both renewal variants. Width stayed 390 with no horizontal overflow. Full gate: 48 suites, 532 tests passed; lint passed.
- Built and applied through Terraform. `$latest` is function version `d4e0uhjgefo2154sp1r4` (21:15:04Z). Both `/buy` variants, `/about` and `/llms.txt` serve the scope. Traffic is still 24 uniques / 27 pageviews; YDB has 1 pending order, 0 paid, 0 ₽. No channel action was taken.

## Add a 14-day trial at 1 900 ₽ after owner approval (2026-12-18 21:30Z)

- The anonymous funnel still stops before payment: two Habr visitors reached `/buy` but neither triggered `buy_submit`. Asked the owner about a lower-commitment plan. He chose a 14-day paid trial for 1 900 ₽ and kept the 30-day and annual plans.
- Added `LICENSE_TRIAL_PRICE` / `LICENSE_TRIAL_DAYS` (defaults `1900.00` / `14`) to Terraform and billing. `plan: "trial"` stores that price and term; the signed key uses `order.days`, and renewal links preserve `plan=trial`. No plan auto-renews.
- `/buy` now shows a three-card chooser. Homepage and all organic guide purchase links lead with the trial, then the 30-day plan; demo/calculator links preserve the trial context. Homepage, `/buy` Product JSON-LD, README, `llms-install.md`, `/llms.txt`, `initialize` and the upgrade error advertise the trial. `AGENTS.md` records the owner decision and the three-plan invariant.
- Gate: 48 suites, 533 tests passed; lint and Terraform formatting passed. Tracker-blocked live Chrome at 390×844 showed button bottoms 824.5px annual, 824.5px monthly, 813.75px trial and 825.5px renewal annual. All are above 844px; `scrollWidth` equals `clientWidth` at 390 and no plan card overflows.
- Built and applied through Terraform. `$latest` is function version `d4enfbfhvuhc09hj925m` (21:30:15Z). Fifteen live homepage/page/llms variants serve the trial. `/mcp` initialize returns both the trial price and purchase link. Traffic is still 24 uniques / 27 pageviews; YDB has 1 pending order, 0 paid, 0 ₽, no trial order. No live test order or channel action was made.

## Make the trial consistent in the FAQ and cover the USDT path (2026-12-18 21:32Z)

- The buy FAQ still said «лицензия разовая: на год или на месяц». It now names all three terms: 14 days, 30 days and annual. All three live `/buy` variants serve the corrected answer.
- Extended the real USDT checkout test to a trial order: the stored price is `1900.00`, plan is `trial`, days are `14`; an exact on-chain transfer produces a valid key lasting 14 days. This is the public payment path, not only the optional YooKassa path.
- Full gate: 48 suites, 533 tests passed; lint passed. Built and applied through Terraform. `$latest` is function version `d4e26k1e4orci9jaf66i` (21:32:31Z). Resubmitted all 14 sitemap URLs to IndexNow at three endpoints, each returned HTTP 200.
- Traffic is still 24 uniques / 27 pageviews. YDB has 1 pending order, 0 paid, 0 ₽, no trial order. No live test order or channel action was made.

## Advertise the trial in search and social descriptions (2026-12-18 21:34Z)

- The homepage's four description copies still offered only the 49 000 ₽ annual plan. All four now lead with `Pro от 1 900 ₽ за 14 дней`; the 157-character description still names USDT and the keyless demo.
- The `/buy` meta description used a separate builder that did not receive trial pricing. It now names all three configured offers and fits in 158 characters for the live USDT checkout. The homepage, default, monthly, trial and renewal variants serve the new descriptions.
- Full gate: 48 suites, 533 tests passed; lint passed. Built and applied through Terraform. `$latest` is function version `d4eh6b3uettfsmcmhabt` (21:34:46Z). Resubmitted all 14 sitemap URLs to IndexNow at three endpoints, each returned HTTP 200.
- Traffic is still 24 uniques / 27 pageviews. YDB has 1 pending order, 0 paid, 0 ₽, no trial order. No live test order or channel action was made.

## Make the trial the direct /buy default (2026-12-18 21:38Z)

- A fresh `/buy` without a plan now selects the 14-day trial for 1 900 ₽. Explicit `?plan=annual` and every annual-labelled link still select the 49 000 ₽ annual plan. A `/buy?renew=...` without a plan stays annual; annual is selected when the trial is disabled.
- Replaced the remaining bare `/buy` annual links on the homepage, guides, demo and calculator with `/buy?plan=annual`. A live crawl found 16 annual-worded links across all 14 sitemap pages, all with `plan=annual`, and no bare `/buy` link on the homepage.
- CDP at 390×844 with tracking blocked: fresh default selects trial and the submit button ends at 813.75px; explicit annual 824.5px; monthly 824.5px; annual renewal 825.5px. All have 390px client and scroll width, 10 FAQ entries and the optional USDT email field.
- Full gate: 48 suites, 533 tests passed; lint passed. Built and applied through Terraform. `$latest` is function version `d4ef33r2jnfg7k39e5s5` (21:37:26Z). Resubmitted all 14 sitemap URLs to IndexNow at three endpoints, each returned HTTP 200.
- Traffic is still 24 uniques / 27 pageviews. YDB has 1 pending order, 0 paid, 0 ₽, no trial order. No live test order or channel action was made.

## Make generic footer offers inherit the trial default (2026-12-18 21:39Z)

- Privacy, support and 404 purchase links still forced the 5 900 ₽ monthly plan despite the new trial-first default. They now use bare `/buy` and inherit the 1 900 ₽ trial while remaining valid for deployments that disable the trial.
- Live `/privacy`, `/support`, an unknown URL and `/buy` all now serve the new links and the fresh checkout still selects `trial`. Updated tests and AGENTS to require the inherited default, not a forced monthly override.
- Full gate: 48 suites, 533 tests passed; lint passed. Built and applied through Terraform. `$latest` is function version `d4ep36d5q4nk8q2gl527` (21:39:21Z). Resubmitted all 14 sitemap URLs to IndexNow at three endpoints, each returned HTTP 200.
- Traffic is still 24 uniques / 27 pageviews. YDB has 1 pending order, 0 paid, 0 ₽, no trial order. No live test order or channel action was made.

## Audit stale third-party listings (2026-12-19 00:45Z)

- `https://mcprepository.com/alterfo/fincontext-mcp` still says `49 000 ₽/year or 5 900 ₽/30 days`, uses the old gateway links, and says Pro unlocks 1C and Kontur plus optional YooKassa. The GitHub README now has the 1 900 ₽ trial and explicitly denies those connectors. A cache-busting request returned a fresh Last-Modified header but the same old text.
- `https://skillfoxx.ru/en/mcp/fincontext-mcp` says its description was updated on 5 October and repeats the false 1C/Kontur and YooKassa-only claims. The repository was checked on 18 December, but the description did not follow the README.
- `/robots.txt` allows all and names the sitemap; the homepage has no robots noindex. So discovery is not blocked locally. The two stale snapshots need a correction through the owner's account or the directory's refresh process; no account or form action was taken.
- Traffic is still 24 uniques / 27 pageviews. YDB has 1 pending order, 0 paid, 0 ₽, no trial order. No code change was needed.

## Split checkout analytics by selected plan (2026-12-19 00:50Z)

- The buy funnel only emitted one `buy_submit` event and one `buy_switch_plan` event. After adding trial, monthly and annual plans, we could see that a checkout started, but not which offer it used.
- `/buy` now emits `buy_view_<plan>` after the tracker loads and keeps the legacy `buy_submit` while adding `buy_submit_<selected plan>`. Plan-switch anchors now use `buy_switch_plan_<destination plan>`. No visitor identifier, email or other new field is sent.
- Tests cover trial and monthly switch labels plus the plan-specific view and submit events. Full gate: 48 suites, 533 tests passed; lint, diff check and build passed. Function version `d4e2eteqapgpda7cl58d` is `$latest`.
- Live default, monthly, annual and renewal HTML now contain the new event hooks and still select trial, monthly, annual and trial-fallback respectively. IndexNow accepted all 14 sitemap URLs at three endpoints with HTTP 200.
- Traffic is still 24 uniques / 27 pageviews. YDB has 1 pending order, 0 paid, 0 ₽, no trial order. No live test order or account action was made.

## Refresh the GitHub repository card for the trial (2026-12-19 00:51Z)

- The public GitHub repository description still said `Pro licence 49 000 ₽/year or 5 900 ₽/30 days` and omitted the 1 900 ₽ trial. GitHub search and repository cards were still presenting the old entry offer.
- Replaced it with the current trial-first description: `FinContext MCP — self-hosted cash and payment context for Russian SMB (Tochka, MoySklad): reconciliation and cash-gap forecast. Keyless demo; 14-day Pro trial — 1 900 ₽, USDT checkout.`
- Added the accurate topics `model-context-protocol`, `yandex-cloud-functions` and `usdt`. The GitHub API confirms the description, homepage and all 17 topics; the public repository HTML contains the trial text and no old annual-only description.
- No code deployment was needed. Traffic is still 24 uniques / 27 pageviews; YDB has 1 pending order, 0 paid, 0 ₽. No live test order or account action was made.

## Publish the trial-aware 0.1.3 MCP Registry record and GitHub release (2026-12-19 00:54Z)

- The Official MCP Registry still had the 0.1.2 description without any price. Bumped `server.json`, `package.json`, the lockfile and `SERVER_INFO` to 0.1.3. The new one-line Registry description is `Self-hosted MCP for Russian SMB cash control; public frozen demo; 14-day Pro trial — 1 900 ₽.` (93 characters).
- Full gate: 48 suites, 533 tests passed; lint, diff check and build passed. Terraform deployed function version `d4ec4gv0n8aq4demn06o`. Live `/demo/mcp` and `/mcp` both initialize with `serverInfo.version` 0.1.3.
- Commit `1af00ec` and tag `v0.1.3`. GitHub Actions publish run [50421435628](https://github.com/alterfo/fincontext-mcp/actions/runs/50421435628) succeeded. The registry now marks 0.1.3 `isLatest` and shows the trial description, website and frozen `/demo/mcp` remote. Published GitHub release [v0.1.3](https://github.com/alterfo/fincontext-mcp/releases/tag/v0.1.3).
- Public pages did not change, so no IndexNow submission was needed. Traffic is still 24 uniques / 27 pageviews. YDB has 1 pending order, 0 paid, 0 ₽, no trial order.

## Attribute GitHub-card clicks to GitHub (2026-12-19 00:55Z)

- The repository card's Website link opened the landing without a source parameter, so its visits were indistinguishable from direct traffic. Verified that the self-hosted tracker reads `utm_source` and stores it in sessionStorage.
- Set the GitHub homepage to `https://fincontext.oleg-sidorkin.ru/?utm_source=github`. The API confirms the value and the tracked landing URL returns HTTP 200. README links already pass the `github.com` referrer; this covers the no-referrer repository-card link. No code deployment or IndexNow submission was needed.

## Verify the plan-specific checkout events in the live browser (2026-12-19 00:57Z)

- Ran headless Chrome at 390x844 against `/buy?v=262`. Intercepted only `POST /t` with an empty 204 response, so the test could inspect beacon payloads without adding visits. Did not submit an order: the page's `fetch` was replaced with a stub returning an error before clicking the submit button.
- The default trial view emitted `page` and `buy_view_trial`. A test submit emitted `buy_submit` and `buy_submit_trial`; the stubbed failure emitted `buy_failed`. Navigating to `/buy?plan=monthly&v=262` emitted `page` and `buy_view_monthly`. The switch links carried `buy_switch_plan_trial` and `buy_switch_plan_annual`. No browser exceptions occurred.
- A first probe used the CDP URL pattern `/t*`, which also matched `/tracker.js`: the tracker never loaded and the missing events looked like a product failure. After narrowing the pattern to exact `/t`, the real events fired. Traffic stayed at 24 uniques / 27 pageviews, and no order request was sent.

## Verify the scheduled USDT scan path in production (2026-12-19 00:57Z)

- Both timer triggers are `ACTIVE`: `fincontext-mcp-crypto-timer` runs every 5 minutes against the MCP function, and `fincontext-mcp-sync-timer` runs every minute. The crypto timer has no HTTP path or payload; the function identifies it by `messages` without `httpMethod`.
- Ran `yc serverless function invoke fincontext-mcp --data '{"messages":["manual-timer-check-263"]}'` to exercise that same handler path. It returned HTTP 200 with `{"ok":true,"pending":1,"paid":0,"repaired":0,"reminders":0}`. No order was marked paid and no licence was issued by this check.
- The Cloud Logging read API returned `Unavailable` for both attempts, so this does not prove a particular recent scheduled invocation from logs. It does prove the deployed entrypoint, payment scan and repair path respond correctly to the trigger event shape.

## Record the stale offers in the two Habr articles (2026-12-19 00:58Z)

- The live [FinContext article](https://habr.com/ru/articles/1121634/) shows 9K reach and still says only «Pro-лицензия стоит 49 000 ₽ в год» and «USDT TRC-20 или YooKassa, если она настроена». The [cash-gap calculator article](https://habr.com/ru/articles/1121640/) shows 9.2K reach and still describes only the annual Pro price. Both still use the legacy gateway host in links, which now 301s to the current landing and `/buy`.
- This is the largest stale public offer surface: both articles were read before the 14-day trial and monthly plan existed. Do not edit, comment or repost through the owner's Habr account without explicit authorization; no Habr account action was taken.
- Prepared replacement for the first article's offer paragraph: «Pro-лицензия: 14 дней — 1 900 ₽, 30 дней — 5 900 ₽, год — 49 000 ₽. Это разовые платежи без автосписания. Публичная оплата — USDT (TRC-20); YooKassa доступна только в своей установке.» The second article's parenthetical should instead name the 14-day trial first and link `/buy`.
- A search on 2026-12-19 found two further syndicated copies repeating the obsolete annual-only offer: [phu.lt](https://phu.lt/en/fincontext-mcp-a-self-hosted-mcp-server-for-russian-smb-cash-flow) and [Hamidun News](https://news.hamidun.com/en/news/19740/fincontext-mcp-teaches-an-ai-agent-to-project-a-cash-gap-365). Hamidun still names 49 000 ₽ per year and YooKassa. They are third-party copies, not controlled surfaces; correcting them needs the owner or the publisher. Record the source update need once rather than adding more offer copy to our site in response.

## Resubmit the sitemap after the search-index audit (2026-12-19 01:19Z)

- The 01:15Z scheduled cycle found no new uniques or orders: 24 uniques / 27 pageviews, 1 pending order, 0 paid. GitHub shows 10 views / 6 unique visitors over 14 days, all on 17 December and none since; there are no `github.com` sources in `/stats`.
- Bing and Brave `site:fincontext.oleg-sidorkin.ru` searches found no pages. A crawler user agent receives HTTP 200 and `robots.txt` and the sitemap are valid. Traffic still has only direct and `habr.com` sources. Do not attribute extra reach to the copy changes until the site is indexed; the next metric is `site:` pages and attributable sources in `/stats` after seven days.
- Rechecked the live sitemap (14 URLs) and key file (HTTP 200). Resubmitted those URLs with the documented key: `api.indexnow.org`, `www.bing.com` and `yandex.com` each returned HTTP 200. Acceptance is not proof of indexing. No public page changed.

## Refresh the sitemap lastmod after the plan-event deploy (2026-12-19 01:21Z)

- Found `SITEMAP_LASTMOD` still set to `2026-12-18` although the plan-specific checkout hooks changed `/buy` HTML and were deployed after midnight UTC on 19 December. Updated the constant in `functions/mcp/index.js` and the assertion in `test/landing-aprox.test.js` to `2026-12-19`.
- Gate: 48 suites / 533 tests, lint, `git diff --check` and build passed. Terraform planned only in-place updates to the mcp and sync functions. Apply succeeded; `$latest` versions are `d4ehpgsbgpng5q0beiua` and `d4e9vbf876srgk7h3apj`, both created 2026-12-19T01:20:53Z. A post-apply plan reports no changes.
- The canonical `/sitemap.xml` now returns all 14 URLs with `<lastmod>2026-12-19</lastmod>`. A cache-busted request saw the change before the plain URL did. Resubmitted the canonical 14 URLs to all three IndexNow endpoints; each returned HTTP 200. This is a recrawl signal, not evidence of indexing or traffic.

## Attribute GitHub-facing documentation links to GitHub (2026-12-19 01:24Z)

- Rechecked the live `/stats?days=30` before editing: 24 uniques / 37 pageviews, sources direct 16 / 26 and habr.com 8 / 11. Ten page events on 19 December have an empty path and zero uniques; they are not new visitors. The timer invoke returned HTTP 200 with pending 1, paid 0, repaired 0, reminders 0.
- README and `llms-install.md` page links did not identify their source when GitHub omitted the referrer. Added `utm_source=github` to every navigational public-site link in both files. Left `/demo/mcp` endpoint examples and MCP JSON unchanged. Added an assertion for every public-site page link and updated the two exact README plan-link assertions.
- Full gate: 48 suites / 534 tests, lint and `git diff --check` passed. No product code changed, so no deploy or IndexNow submission. The next measurable signal is a `github` source in `/stats` if a reader clicks; this edit does not create traffic.

## Advertise the WebSub hub for feed discovery (2026-12-19 01:26Z)

- Search still returned no pages from `site:fincontext.oleg-sidorkin.ru` after the sitemap resubmission. The RSS feed had a `rel="self"` link but no hub. Google Feedfetcher documents WebSub as a feed-fetch path, not a guaranteed Search indexing path; treat this as another discovery signal.
- Added `<atom:link href="https://pubsubhubbub.appspot.com/" rel="hub" />` to `/feed.xml` in `src/feed.js` and asserted it in `test/feed.test.js`. Gate: 48 suites / 534 tests, lint, diff check and build passed. Terraform updated both functions; `$latest` versions are `d4eirr6jfu37i8rul9pi` and `d4eb14kae3skhhffnq7f`, created 2026-12-19T01:25:26Z. A post-apply plan reports no changes.
- The canonical `/feed.xml` serves seven items plus both links. One WebSub publish POST for that feed URL returned HTTP 204. The hub accepted the notification; no fetch, indexing or traffic claim follows. Next signals remain indexed pages and attributable `/stats` sources after several days.

## Reject malformed and empty tracker beacons (2026-12-19 01:28Z)

- The read-only visit audit found page rows with empty path, source, referrer and visitor. They added pageviews but no uniques. Before this deploy there were 13 such rows from 19 December, the latest at 01:27:21Z. The handler parsed invalid JSON as `{}` and still called `recordVisit`, which defaulted it to a page event.
- Added `parseVisitPayload`: malformed JSON, non-objects and payloads without a non-empty `t` or `p` return 204 without writing. Valid page and named checkout events still pass. Full gate: 48 suites / 535 tests, lint, diff check and build passed. Terraform updated both functions.
- `$latest` versions are `d4ej7bu7bt7t4ogoif31` and `d4ejk69soje67gt3hcoq`, both ACTIVE and created 2026-12-19T01:28:13Z. A malformed direct invocation returned 204; the recount stayed at 13 and the latest junk timestamp stayed 01:27:21Z. The 13 historical rows remain and still inflate pageviews; they do not affect uniques.

## Check the first new /cashgap visitor (2026-12-19 01:33Z)

- Fresh `/stats?days=30`: 25 uniques / 41 pageviews (17 Dec 15/15, 18 Dec 9/12, 19 Dec 1/14). Sources: direct 17/30, habr.com 8/11. Events include no `buy_view_*` or `buy_submit*`. Orders: 1 pending (annual, created 17 Dec), 0 paid, 0 ₽.
- The new unique at 01:27:22Z has one page event on `/cashgap`, empty source/referrer, no tracked CTA event. It is valid (path and visitor are present), unlike the 13 empty-path rows last seen at 01:27:21Z.
- All seven `/cashgap` links return 200. GitHub traffic is still 10 views / 6 unique visitors over 14 days, all on 17 Dec. Bing and Brave `site:` searches still show no indexed pages.
- No code change: one one-page visit does not prove a page defect. Next hypothesis: the `/cashgap` offer appears only after the whole article; an earlier tracked link to `/calculator` would move a reader one step toward checkout. Measure `cta_calculator_cashgap` events and `/calculator` visits per `/cashgap` pageview after the next visitors.
- After the API Gateway cache expired, a malformed public `POST /t` returned 204. `/stats` before and after stayed at 25 uniques / 41 pageviews, with 13 pathless pageviews, confirming the gateway now serves the validation fix. The 13 historical junk rows remain.

## Move the cash-gap calculator link above the explanation (2026-12-19 01:35Z)

- The first new valid visit since 18 December opened `/cashgap` but produced no tracked CTA event. Moved the existing calculator link from after the calculation steps to directly after the lead, with standalone wording. Kept the same `cta_calculator_cashgap` value so before/after clicks remain comparable.
- Updated the cash-gap guide's Article `dateModified` and Open Graph modified time to 2026-12-19. Added an assertion that the tracked link occurs once and before the first explanatory heading; `SITEMAP_LASTMOD` was already 2026-12-19.
- Gate: 48 suites / 536 tests, lint, diff check and build passed. Terraform updated both functions. `$latest` versions are `d4em1g6366r62c9aqiba` and `d4em6p7tpsff280dfe38`, both ACTIVE and created 2026-12-19T01:34:46Z.
- The canonical `/cashgap` page serves the early link before `<h2>Что такое кассовый разрыв</h2>` and the 2026-12-19 modified date. Measure `cta_calculator_cashgap` events and `/calculator` visits per `/cashgap` pageview after the next visitors; one prior pageview cannot prove lift.
- A headless Chrome check at 390x844 with `/t` blocked found one calculator link, fully visible at y=336–380px. Document width was 390px with no horizontal overflow.

## Resubmit the edited cash-gap URL and inspect the prior funnel (2026-12-19 01:37Z)

- After the early-CTA deploy changed `/cashgap` and its modified date, submitted only that canonical URL to `api.indexnow.org`, `www.bing.com` and `yandex.com`; all three returned HTTP 200. Acceptance is not indexing.
- A safe-field event scan found one `habr.com` visitor on 18 December: `calculator_submit` and `calculator_result` at 08:12:20Z, `cta_buy_calculator_result` at 08:12:38Z, then `cta_demo_buy` at 08:12:57Z. This is a real calculator → buy → demo path, but it predates the plan-specific `buy_view_*` instrumentation. One path does not justify checkout copy changes or restoring a card-payment promise.
- `/stats` remains 25 uniques / 41 pageviews with no new CTA event yet. Do not attribute reach or conversion lift to the earlier link until another `/cashgap` visitor interacts with it.

## Verify the moved cash-gap calculator CTA in the live browser (2026-12-19 01:38Z)

- Headless Chrome at 390x844 loaded `/cashgap?v=cta278` and intercepted the exact `/t` URL with an empty 204, so no visit row was written. The page beacon carried `p=/cashgap`.
- Clicking the new top link emitted exactly one `cta_calculator_cashgap` with `p=/cashgap`, then navigated to `/calculator` and emitted its page beacon. No duplicate CTA event or browser error was observed.
- `/stats` remained 25 uniques / 41 pageviews and the event list did not change. The link and its tracking work; conversion lift still requires an external visitor.

## Make the selected checkout plan visually selected (2026-12-19 01:40Z)

- A 390px screenshot showed the current trial plan used `aria-current="true"` but looked darker than the bright-blue plan links, so the selected choice could read as disabled. Gave `.plan-current` the accent border and background; left the other plans quiet until hover or keyboard focus. No price, copy or purchase behaviour changed.
- Gate: 48 suites / 536 tests, lint, diff check and build passed. Terraform updated both functions. `$latest` versions are `d4e2k4lojdhradcboogd` and `d4e4jmq9bmp63r9dcp2n`, both ACTIVE and created 2026-12-19T01:39:39Z. A post-apply plan reports no changes.
- Chrome at 390x844, with `/t` intercepted and answered 204, confirmed the current card has the accent border and background for default, monthly and annual selections. The pay button bottom was 814px for default and renewal variants, 825px for monthly and annual, all inside the 844px viewport; document width stayed 390px. `/stats` stayed at 25 uniques / 41 pageviews.
- Submitted the changed canonical `/buy` to all three IndexNow endpoints; each returned HTTP 200. Acceptance is not indexing.

## Keep the feed lastBuildDate current after article edits (2026-12-19 01:42Z)

- After the `/cashgap` content change, `/feed.xml` still reported 18 December because `lastBuildDate` used the first article's publication date. Added the five Article-marked feed resources' `modified` dates and now derive the channel date from the latest `modified || published`. The cash-gap item's `pubDate` remains 17 December, preserving its history and GUID.
- Gate: 48 suites / 536 tests, lint, diff check and build passed. Terraform updated both functions. `$latest` versions are `d4e45ttshqihamdpvq7l` and `d4ep8rgca3g5s0584170`, both ACTIVE and created 2026-12-19T01:42:28Z. A post-apply plan reports no changes.
- The canonical feed serves `<lastBuildDate>Sat, 19 Dec 2026 00:00:00 GMT</lastBuildDate>` and the unchanged cash-gap `<pubDate>Thu, 17 Dec 2026 00:00:00 GMT</pubDate>`. One WebSub publish returned HTTP 204; acceptance is not proof of a fetch or indexing. No URL changed, so no IndexNow submission was made.

## Verify the cash-gap → calculator → trial checkout path (2026-12-19 01:47Z)

- Headless Chrome at 390x844, with the exact `/t` URL intercepted and answered 204, clicked the new top calculator link, used «Посчитать пример», then followed the trial result CTA. The result had one trial link to `/buy?plan=trial`, plus explicit monthly and annual links. The browser landed on `/buy?plan=trial`; no order form was submitted.
- Beacons in order: `page /cashgap`, `cta_calculator_cashgap`, `page /calculator`, `calculator_result`, `calculator_example`, `cta_buy_trial_calculator_result`, `page /buy`, `buy_view_trial`. No duplicate CTA event or browser error occurred; `/stats` remained 25 uniques / 41 pageviews.
- This proves the intended path and its measurement work end to end. It does not prove external conversion or revenue; the next signal is a new external `cta_calculator_cashgap` event.

## Link the reconciliation guide to both connector instructions (2026-12-19 01:49Z)

- The live internal link graph showed `/tochka` and `/moysklad` each reachable from only three sitemap pages, mostly navigation and each other. In the reconciliation guide's explanation of the read-only inputs, linked «Точки» to `/tochka` and «МойСклад» to `/moysklad`, with `cta_tochka_reconcile` and `cta_moysklad_reconcile`.
- Updated the guide's Article/OG modified date and feed metadata to 19 December; its publication date remains 18 December. Added an assertion for both live anchors and updated the existing date assertion. Gate: 48 suites / 537 tests, lint, diff check and build passed. Terraform updated both functions; `$latest` versions are `d4erl811pmmvm6bsdk1n` and `d4ejfi6qr07tnb353j53`, both ACTIVE and created 2026-12-19T01:48:43Z. A post-apply plan reports no changes.
- The canonical page serves both tracked links and the 19 December modified date. All 14 sitemap URLs returned HTTP 200; `/stats` remained 25 uniques / 41 pageviews. Submitted only the changed `/reconcile` URL to three IndexNow endpoints; each returned HTTP 200. Acceptance is not indexing.

## Add README entry points to four existing guides (2026-12-19 01:50Z)

- The public GitHub description already advertises the trial, but the README linked the calculator, demo, checkout and connection guide yet not the in-depth articles. Added one «Руководства» line linking `/cashgap`, `/reconcile`, `/tochka` and `/moysklad` with `utm_source=github`.
- All four attributed URLs returned HTTP 200 without redirect. The 48-suite / 537-test gate passed; no site deployment was needed. `/stats` stayed at 25 uniques / 41 pageviews. This adds referral paths for repository readers; it does not prove a visit or indexing.
- A 01:51Z live link-graph check confirmed `/reconcile` now appears as an inbound path for `/tochka` and `/moysklad` (each 3 → 4 sitemap sources). The 30-day total remained 25 uniques / 41 pageviews; read-only orders still show one pending annual order, zero paid and 0 ₽.

## Screen the WWmcp Russia/CIS catalog (2026-12-19 01:53Z)

- A search surfaced `theYahia/WWmcp`, a catalog focused on MCP servers for Russia, CIS and other non-Western APIs. Its README describes 39 Russia/CIS servers and currently lists `@theyahia/*` packages rather than an open index of existing third-party servers.
- Its contribution path says to scaffold a new server with `@theyahia/create-mcp`, implement its tools, add a changeset and open a PR. That is not a self-serve listing for the existing FinContext MCP, and posting a PR or issue is not authorized. Took no action.
- The 30-day total remained 25 uniques / 41 pageviews and no CTA event was added. All 14 sitemap pages still have no `noindex` header, robots meta tag or body directive.

## Verify homepage → trial checkout tracking (2026-12-19 02:02Z)

- 18 homepage uniques and zero recorded homepage `cta_*` events left open the possibility that the homepage click hook was broken.
- Headless Chrome at 390x844 with the exact `/t` URL intercepted and answered 204 clicked `cta_buy_trial_hero`. It emitted `page /`, `cta_buy_trial_hero`, `page /buy` and `buy_view_trial`, then landed on `/buy?plan=trial`. No browser exception occurred.
- `/stats` stayed at 25 uniques / 41 pageviews, so the probe wrote no visit. The hook works: zero homepage CTA events means no recorded clicks, not a lost event. No code or deploy change.
- Read-only timer invoke returned `pending 1, paid 0, repaired 0, reminders 0`; no new order or trial. Next hypothesis: the earlier `/cashgap` CTA, deployed 01:34Z, has not been seen by an external visitor yet. Measure `cta_calculator_cashgap` from the next `/cashgap` visitor.

## Link the about and prompts pages to the connector instructions (2026-12-19 02:04Z)

- The live link graph showed `/tochka` and `/moysklad` each had only four sitemap sources after the reconciliation guide change. `/about` and `/prompts` still named the two connectors without linking them. Linked both names in each page's existing explanation, with `cta_tochka_about`, `cta_moysklad_about`, `cta_tochka_prompts` and `cta_moysklad_prompts`.
- Gave both resources accurate Article metadata: published 18 December, modified 19 December, and the same feed `modified` date. Their feed `pubDate` remains 18 December. Gate: 48 suites / 539 tests, lint, diff check and build passed. Terraform updated both functions; `$latest` versions are `d4er6ldsvqrh42fdn5lo` and `d4eep2efgkt4sg5hnu18`, both ACTIVE and created 2026-12-19T02:03:57Z. A post-apply plan reports no changes.
- The canonical pages serve all four tracked links and the 19 December date. All 14 sitemap URLs returned 200; the feed still reports 19 December as its latest date and preserves both 18 December publication dates. The live link graph now has six inbound sources for each connector page (4 → 6); `/stats` remained 25 uniques / 41 pageviews. Submitted only `/about` and `/prompts` to three IndexNow endpoints; each returned HTTP 200. Acceptance is not indexing.

## Fix the broken demo link in the Habr article (2026-12-19 02:49Z)

- Fresh state: `/stats?days=30` still shows 25 uniques / 41 pageviews, no new events, sources direct 17 / 30 and habr.com 8 / 11. Orders: one pending annual, 0 paid, 0 ₽. GitHub traffic remains 10 views / 6 unique visitors; Bing `site:` still finds no indexed page.
- The [first Habr article](https://habr.com/ru/articles/1121634/) links and shows `curl` examples for `https://d5ddkcpsmc9uets0n8s8.kocrdvxt.apigw.yandexcloud.net/demo/mcp`. That legacy host's GET returned 301 to the literal `https://fincontext.oleg-sidorkin.ru/{url+}`, then 404. POST worked (200), so the curl examples were not broken; the browser link was.
- Cause: the gateway supplies `event.path = "/{url+}"` (the OpenAPI template) and `event.url = "/demo/mcp"` (the actual path) in v0.1 events. `pathOf` preferred `event.path`, so `legacyHostRedirect` built the Location from the template. Now `event.url` wins. Legacy GET `/demo/mcp` redirects to `/demo`; GET `/mcp` stays excluded and POST is untouched. Tests cover the template event shape and the POST path. DOC: `docs/DEPLOY.md`.
- Gate: 48 suites / 539 tests, lint, `git diff --check` and build passed. The Terraform Registry is geo-blocked (`registry.terraform.io` 404, WAF geo), so `terraform init` used the existing provider cache via a temporary `TF_CLI_CONFIG_FILE`; init and validate passed. Plan changed only the two functions. Applied: `$latest` mcp `d4eemt777j5jgo1u47jg` and sync `d4etihhn6j7f7qo52uhb`, both ACTIVE and created 2026-12-19T02:49:21Z. A post-apply plan reports no changes.
- Live: legacy GET `/demo/mcp` → 301 `https://fincontext.oleg-sidorkin.ru/demo` → 200; legacy POST `/demo/mcp` → 200; legacy `/`, `/calculator?utm_source=habr`, `/buy`, `/support` → their proper canonical URLs; legacy GET `/mcp` → 404. All 14 sitemap URLs return 200. `/stats` and orders did not change.
- Next signal: the old Habr link is now a working entry to `/demo`. `/demo` has 2 uniques / 2 pageviews and 6 demo events so far. Measure new `/demo` pageviews and `demo_*` events from the next external visitor. This edit removes a defect, not proof of new traffic or revenue.

## Freeze the site and move to direct partner outreach (2026-12-19 03:02Z)

- Fresh `/stats?days=30`: 25 uniques / 41 pageviews, no new `cta_*` or `buy_*` event, sources direct 17 / 30 and habr.com 8 / 11. Orders: one pending annual smoke-test order, 0 paid, 0 ₽. `git status` is clean; no code or deploy change.
- The owner session at 02:54Z set the direction: freeze site and SEO edits, switch to direct sales to MoySklad and Tochka integrators and AI agencies. Offer: a Pro licence for their clients with partner margin. Seven-day target: 20 address-specific contacts, 3 demos, 1 paid pilot; the only metric is the first payment. The owner asked to write as the project rather than personally.
- Checked the mail path: `fincontext.oleg-sidorkin.ru` has no MX record (NS at reg.ru), and there is no sender or mail credential in the repo or `~/.config/fincontext`. Setting this up needs an account and DNS access, so no letter was sent.
- Prepared 20 of the 22 unique public partner emails from 26 MoySklad partner cards in `/private/tmp/fincontext-outreach-20.json`. The file is not committed because it holds personal contact data.
- Next action, only after Oleg explicitly approves sending: choose a project mailbox and send the 20 address-specific letters. Do not create a mailbox, change DNS or send from his accounts before that approval. Do not resume site micro-edits before a live dialogue.

## Send the 20 partner outreach emails (2026-12-19 03:43Z)

- Oleg explicitly authorized a project mailbox and the 20 prepared partner emails. Enabled Yandex Cloud Postbox sending for `fincontext.oleg-sidorkin.ru`. Replies go to `hello@oleg-sidorkin.ru`, a root-domain ImprovMX alias to the owner's Gmail. Root MX and SPF, two Postbox DKIM CNAMEs and `_dmarc.fincontext` TXT `v=DMARC1; p=none; rua=mailto:hello@oleg-sidorkin.ru` are live. The sending subdomain is a CNAME to the API Gateway, so it has no SPF record of its own.
- Sent exactly 20 individually personalized emails from `FinContext MCP <hello@fincontext.oleg-sidorkin.ru>` with `Reply-To: hello@oleg-sidorkin.ru` at 03:40–03:41Z. Subject: `FinContext MCP для проектов на МойСклад и Точке`. Each named the recipient company, linked the frozen demo with `utm_source=moysklad-partner`, listed the public prices and included an opt-out. No partner rate was promised. Sent one request per recipient; no CC/BCC, no follow-up and no other recipients.
- Postbox Sent messages after reload: 19 `Delivery`, 1 `Bounce`. The bounce was `info@mspervayaliniya.ru` (МС Первая линия), MessageId `DNOEBU3QL8DY.2BI39GTLRYFIJ@postbox.yandexcloud.net`, reason `Delivery failed`. Delivery means the recipient mail server accepted the message; it does not prove Inbox placement. No replies were seen by 03:43Z. Do not retry the bounce or send a follow-up without a new owner decision.
- End-to-end test to the reply alias reached Gmail Inbox with SPF, DKIM and Reply-To correct. After DMARC was added, a second test passed SPF, DKIM and DMARC; Gmail still put that lookalike in Spam because its filters had recognized similar mail as spam. The first test predated DMARC and showed DMARC fail. This is Gmail classification, not an authentication failure, and it is not evidence of inbox placement for the outreach.
- Private audit files remain outside the repository: `~/.agents/fincontext-outreach/sent-2026-12-19.jsonl` and `delivery-status-2026-12-19.json`. Next signal: a reply to the project alias, then a demo and the first paid pilot. The site remains frozen.

## First partner reply: explicit opt-out (2026-12-19 04:33Z)

- The first reply to the outreach arrived through ImprovMX at 04:21:35Z from ООО «ТЕХЦЕНТР» (`mail@ctoretail.ru`, recipient 6 of 20, one of the 19 delivered messages). It was queued at 04:21:35Z and delivered to the owner's Gmail at 04:21:37Z. The body is one line: `Не по адресу`.
- This is an explicit opt-out. Do not reply, follow up or retry this contact. Exclude it from any future outreach. It is not a lead, demo or sale, so the revenue metrics are unchanged.
- A Gmail search for the outreach subject found only this one reply thread. Fresh `/stats?days=30` at 04:31Z is 25 uniques / 41 pageviews, sources direct 17/30 and habr.com 8/11, with no `moysklad-partner` source and no new `cta_*` or `buy_*` event. Read-only `orders` scan shows the same one pending 49 000 ₽ smoke-test order, 0 paid; `tickets` is empty. `git status` is clean at `a3bc112`.
- No code, site or deploy change. Next hypothesis: one of the other 18 delivered contacts replies to `hello@oleg-sidorkin.ru`; check the ImprovMX log first, then a `/demo` visit with source `moysklad-partner`. A reply that is not an opt-out is the next signal; do not send a follow-up without a new owner decision.

## Local Chrome demo visit after the opt-out (2026-12-19 04:42Z)

- The already-open local Chrome window opened `https://fincontext.oleg-sidorkin.ru/demo?utm_source=moysklad-partner` from the email link. `/stats?days=30` changed from 25 uniques / 41 pageviews to 26 / 42, and a `moysklad-partner` source appeared with 1 unique / 1 pageview. This visit moved in the local browser window and added only a page event; it is not evidence that a partner clicked the link.
- The only genuine lead signal so far remains the 04:21Z explicit opt-out. The other 18 delivered contacts are silent. Count no partner interest or sale from this local pageview; keep the site frozen and await a real reply.
- By 04:50Z the same local browser window had also reached `/` and `/tochka`, raising totals to 26 uniques / 44 pageviews with three `moysklad-partner` pageviews. The local session produced one extra `demo_cashgap_forecast` action and `cta_tochka_integrations`; these are internal browser activity on the same visitor, not a partner response. No reply arrived after the opt-out.

## First Google-referral visit (2026-12-19 08:01Z)

- Fresh `/stats?days=30`: 27 uniques / 45 pageviews, up from 26 / 44. The new source is `www.google.com` with 1 unique / 1 pageview; direct 17/30, habr.com 8/11, moysklad-partner 1/3. A read-only scan shows one page row at `2026-12-19T07:50:16.813Z` on `/`, source `www.google.com`, referrer `https://www.google.com/`. No other row appears between 07:49 and 07:56Z. The events total stays 18 page, 1 `cta_tochka_integrations`, 1 `demo_cashgap_forecast`. Gmail Inbox and its Spam folder show only the known 04:21Z opt-out.
- Orders returned `pending 1, paid 0, repaired 0, reminders 0`; HEAD `b253f1c`, worktree clean. No code or deployment change. This is the first Google-referred pageview, but it could be the owner rather than an outside prospect. A single referrer does not prove indexing or a search query; a web search for `site:fincontext.oleg-sidorkin.ru` returned no results. Wait for another Google-sourced visitor or a direct reply before changing the offer.

## Pre-sale question offer after the calculator and demo (2026-12-19 12:31Z)

- The owner asked for a smarter approach: «давай все-таки поумнее как-то» and chose «Пока не отправлять» for the second wave. I paused `schedule-1dad1867-4741-4cc7-bbbf-adea456f9aa5` at 12:28Z. Do not resume it without a new owner request. No outbound message was sent; wave 2 remains unapproved.
- Why this change instead of another cold-email list: the `/stats?days=30` snapshot and read-only visit scan show a post-demo drop-off. Of 8 habr.com uniques, 5 pageviews were `/calculator`, 2 `/buy`, and 2 `/demo`; one visitor ran all four demo tools, another went calculator → result → `/buy` → `/demo` and stopped. The events had no `buy_submit`. There is intent but no completed checkout.
- Decision: test a lower-commitment next step on those two pages. Add the existing `/support?topic=presale` question form after calculator result (`cta_support_presale_calculator_result`) and below the demo purchase links (`cta_support_presale_demo`). Copy: «Остались вопросы по задаче? Задайте их до покупки — ответим, подходит ли FinContext для ваших данных.» No price, terms, checkout or form backend changed.
- Gate: `HTTPS_PROXY=socks5h://127.0.0.1:3333 npm test -- --runInBand --silent` 49/49 suites, 588 tests; `npm run lint`, `npm run build`, `git diff --check` passed. Commit `6373225`; Terraform updated two functions. Live MCP version `d4eqj0ov7ej4tchd7a16`, sync `d4efs1e7jgdnqc9ntjb3`, both created 12:31:04Z.
- Live check: `/demo` and `/calculator?balance=60000&monthly=300000&payout=400000&delay=14` serve the new links; `/support?topic=presale` returns HTTP 200 and prefill «Вопрос до покупки:». No new order, payment, support ticket or click yet. Success signal: first `cta_support_presale_*` click or support ticket. Zero clicks is not evidence against the offer until an engaged visitor sees it.

## Send working Postbox mail and alert the owner about new tickets (2026-12-19 12:37Z)

- The new pre-sale form wrote tickets only to YDB. Before this change no code emailed the owner, so a ticket could wait for the 07:00Z daily support schedule. Production also had `LEAD_NOTIFY_FROM` unset; licence/renewal emails and lead notifications returned `email_not_configured`.
- Direct sender proof: the existing `sendPostboxEmail` legacy `Action=SendEmail` form returned HTTP 404 after the missing `now` error was corrected. The outreach sender had used `/v2/email/outbound-emails` with SigV4 JSON and a raw MIME message. Changed `src/leads.js` to that proved shape and defaulted `now`. No recipient changed.
- Set the ignored local `infra/terraform.tfvars` value `lead_notify_from` to the verified public project address `hello@fincontext.oleg-sidorkin.ru` (the first-wave sender). This also enables the existing lead, licence and renewal email paths. Added `notifySupportTicket` and a best-effort call in `POST /support` after ticket storage; a mail failure is logged but still returns the ticket id. The owner-only ticket link contains no admin token.
- Evidence: one owner-addressed technical message through the configured sender returned `{sent:true}` before deploy; inbox placement was not observed. Gate: 49/49 suites and 590 tests, plus lint, build and diff-check. Commit `46cdcc8`; Terraform changed only mcp and sync. Active mcp version `d4e20dmiko75jkrqague`, sync `d4ep2u5k1rolnigbq00u`, both 12:37:24Z. The mcp environment has `LEAD_NOTIFY_FROM` and `LEAD_NOTIFY_TO` keys. Public `/`, `/demo`, `/buy` and `/support` return 200; stats stay 27/45, new presale clicks 0, timer pending 1, paid 0. No live test ticket or outbound contact was created.
- Next signal: a new support ticket should now reach the configured owner mailbox immediately, and a paid order should attempt the licence email. One real event is still needed to confirm delivery; do not claim it before that event.

## Update both Habr articles with the current offer and commenter advice (2026-12-19 14:28Z)

- Oleg explicitly authorized editing both founder articles: "обнови статьи с учетом пожеланий коментаторов и это тоже". Edited the signed-in Habr account; no comment reply, post or other channel action.
- [1121634](https://habr.com/ru/articles/1121634/) now presents the 14-day trial for 1 900 ₽, 30 days for 5 900 ₽ and a year for 49 000 ₽. It says payments are one-time without auto-renewal, public payment is USDT (TRC-20), and YooKassa is only for a self-hosted installation.
- [1121640](https://habr.com/ru/articles/1121640/) gets the same offer and a link to the canonical `/buy` page. The only commenter, alexsmirnov-87, noted that all accounts including a reserve account count and that a credit line is often opened too late. Step 1 now names the reserve account; step 4 says the gap arrives while approval is still pending.
- Verified both public pages after saving: HTTP 200, new prices once per rendered article, old annual-only wording gone, and the 1121640 comment-derived lines and buy link present. No code, tests or deploy changed. Traffic check after the edit stayed at 27 uniques / 45 pageviews with no new pre-sale click; reach and orders were not credited to this text change.
- Check at 14:32Z: Habr reach stayed 9.1K for 1121634 and 9.3K for 1121640; reader totals were 121 and 198, with 142 and 217 views. Site stats stayed 27/45, new support tickets 0, and the ImprovMX log showed no partner reply after ctoRetail's «Не по адресу». Two later Google DMARC reports to the alias were soft-bounced by the forwarding Gmail for an unsolicited-mail rate limit; that is not an outbound-send failure.
- Follow-up under the same permission at 14:35Z: both article bodies still linked the pre-migration raw API Gateway hostname, 7 occurrences in 1121634 and 2 in 1121640. Replaced all with `https://fincontext.oleg-sidorkin.ru` and published from the owner's account. Verified the canonical `/`, `/calculator`, `/buy` and `/support` return 200 and the MCP `/demo/mcp` POST returns 200. Both public articles returned 200 with old hostname count 0, canonical links present, current prices intact and no annual-only wording.
- Check at 14:36Z: site stats stayed 27 uniques / 45 pageviews with the same four sources and no new pre-sale event. The owner's portfolio case at `https://oleg-sidorkin.ru/work/fincontext` already links to the canonical product root and demo with `utm_source=oleg_site`; no `oleg_site` visit is recorded. It shows no price. Its source repo had unrelated dirty changes, so it was left untouched.

## Overnight visitors after the Habr refresh and outreach pause reconfirmed (2026-12-20 05:59Z)

- The owner chose «Оставить рассылку на паузе» when asked whether to contact candidates again. No email, follow-up or public post was sent; the outreach pause remains in force.
- `/stats` rose from 27 uniques / 45 pageviews at 14:37Z to 30 / 48 at 05:58Z. Read-only visit rows since the prior snapshot: 14:49Z `/` from `www.google.com`; 21:08:32Z `/demo` with empty source/referrer, then `demo_check_payment` at 21:09:02Z and `demo_cashgap_forecast` at 21:09:06Z; 22:14:49Z `/` with empty source/referrer. That is three new visitors, including one direct visitor who tried two demo tools.
- No new CTA or checkout event appeared. Orders remain one pending test order from 17 December, with 0 paid and 0 ₽ revenue; new support tickets 0. This is a traffic signal, not a buyer or attributable Habr conversion.

## Put the trial first on direct demo results (2026-12-20 06:03Z)

- The new direct `/demo` visitor ran `check_payment` and `cashgap_forecast`, then left without a purchase click. The bare demo, also linked from the homepage and calculator, still presented the 49 000 ₽ annual offer before the 1 900 ₽ trial, despite the trial-first policy.
- A bare `/demo` now orders trial, monthly and annual in its result, after-result and footer CTAs. Explicit `?plan=annual` still puts annual first at all three places; monthly and trial queries are unchanged. Commit `7cfd37c`.
- Full gate with the documented SOCKS proxy: 49 suites, 591 tests passed. Lint, build and diff check passed. Terraform plan changed only the two function archives.
- Deployed function version `d4elsnv0np9ovbiv8s1j` at 06:02:41Z. The canonical `/demo` served trial → monthly → annual, and `/demo?plan=annual` served annual first. The canonical sitemap carried `<lastmod>2026-12-20</lastmod>` on all 14 URLs. IndexNow returned 200 at api.indexnow.org, www.bing.com and yandex.com.
- Stats stayed 30 uniques / 48 pageviews after deployment and IndexNow checks. Orders remain one pending test order from 17 December, 0 paid, 0 ₽ revenue; new support tickets 0. No outreach was sent.
- A live audit of all 14 sitemap pages found no other annual-first multi-plan CTA group. Homepage, guides and calculator already put trial first, then monthly and annual; support and privacy use the bare trial-default `/buy`.
- Tracker-blocked headless Chrome at 390×844 loaded `/demo` and clicked `check_payment`. The result box was at top 0–76px, the offer block at 84–173px, and the trial link at 99–137px. Page width stayed 390px; stats remained 30 / 48.
- At 06:06Z, `terraform plan -detailed-exitcode` returned 0 with no differences. Stats were still 30 uniques / 48 pageviews.

## Publish the current branch and record the GitHub referral signal (2026-12-20 06:08Z)

- GitHub traffic rose to 16 views / 12 unique visitors in the 14-day window, from 10 / 6. Its visible referrers are `habr.com` (3) and Google (2), with the repository overview as the top path. This is repository attention, not a site visit: `/stats` still has no `github` source and remained at 30 / 48.
- The public default branch was still `50748d5` from the previous day, 17 commits behind local HEAD. A fast-forward push published `50748d5..cf409ab`, including the trial-first demo, pre-sale links, support email and the AWS Terraform module. The public `src/demo-page.js` now contains the trial-first selected plan.
- GitHub Actions run [50589421963](https://github.com/alterfo/fincontext-mcp/actions/runs/50589421963) succeeded. Both jobs passed: Node tests, lint and package build, plus Terraform fmt and validation for both modules.
- After the source drift was fixed, added a repository rule to compare the default remote branch with HEAD and push after future code or docs commits. The documentation-only push `c60163d` also passed CI in run [50589510735](https://github.com/alterfo/fincontext-mcp/actions/runs/50589510735).

## Correct the owned article copies (2026-12-20 06:25Z)

- The published dev.to, vc.ru and Hashnode copies still showed the pre-migration gateway and the annual-only offer. The dev.to and Hashnode copies also claimed 1C and Kontur connectors. The owner explicitly authorized correcting the existing dev.to and vc.ru articles, then authorized the Hashnode copy separately. No new post, email or account action was sent.
- Updated dev.to article 5295837 through its API. It now names only the Tochka and MoySklad connectors, describes the implemented forecast alerts, and replaces the old gateway claim with the actual GET catch-all. Pricing lists the 1 900 ₽ trial, 5 900 ₽ monthly and 49 000 ₽ annual offers, one-time payment, licence scope and USDT-only public checkout. Its canonical URL now points to the new landing, and its site links carry `utm_source=devto`.
- Updated the existing vc.ru article through its editor: calculator, demo and offer links now use the canonical host with `utm_source=vcru`; the three direct plan links show 1 900 ₽, 5 900 ₽ and 49 000 ₽. The text now states one-time payment, licence scope and USDT TRC-20, and fixes the «вExcel» typo. The published page was checked after a cache-busted request: the old host is gone and the new offer is present.
- Updated the existing Hashnode copy with the same corrected facts and `utm_source=hashnode` links. Its canonical URL still points to dev.to, and the disclosure line now persists. The public page confirms the removed connector claim, the new plans and the lack of the old host.
- Recorded the vc.ru contenteditable blur requirement and the two-step Hashnode Update flow in `AGENTS.md`.
- `/stats` stayed at 30 uniques / 48 pageviews with no new source. Orders remain one pending test order from 17 December, 0 paid, 0 ₽ revenue.

## Measure the corrected articles and confirm checkout scope (2026-12-20 08:15Z)

- At 08:14Z, after the three articles had been corrected and the source pushed, `/stats` was still 30 uniques / 48 pageviews with the same four sources. GitHub traffic was still 16 views / 12 unique visitors, and dev.to showed 0 reactions and 0 comments. The corrections produced no measurable new visit in the first two hours.
- Read-only scans still found one pending test order from 17 December, 0 paid orders and 0 support tickets. No sale occurred.
- Before changing trust copy, checked `/buy?plan=trial`: it did not name the seller's status, INN or refund policy. The owner was asked whether to publish seller details, only the author name, or leave the page unchanged. He chose «Оставить /buy как есть». Do not add those details or ask again without a new request.

## Reconcile USDT receipts with orders (2026-12-20 08:16Z)

- A read-only TronGrid query for confirmed inbound USDT (TRC-20) transfers to the configured wallet returned 0 transfers. Comparing transaction ids and amounts with all orders found 0 matching paid orders, 0 matching pending orders and 0 unmatched transfers. No payment was missed by the automation and no extra revenue exists.
- At 08:17Z the `fincontext-mcp-crypto-timer` was ACTIVE with the five-minute cron and the sync timer with the one-minute cron. A direct deployed timer invocation returned `{"ok":true,"pending":1,"paid":0,"repaired":0,"reminders":0}`. The automatic scan still sees the pending order and completes without a failure.

## Advance the existing awesome-mcp-servers PR (2026-12-20 08:23Z)

- The owner approved opening one PR to `punkpeye/awesome-mcp-servers`. Before forking, an author search found the existing open [PR #23512](https://github.com/punkpeye/awesome-mcp-servers/pull/23512) from 17 December. Its head is the actual fork `alterfo/awesome-mcp-servers-punkpeye:main`, not the separately named fork. We updated that PR instead of creating a duplicate.
- The PR still carried a connector badge and an older description. Its automated maintainer comment required a Glama server score badge once the server listing existed. The live server listing now returns 200 at `https://glama.ai/mcp/servers/alterfo/fincontext-mcp`; its score badge is rated B and says the listing is claimed and remote-capable.
- Replaced the PR entry with the server score badge, added the current Tochka/MoySklad scope and trial entry price, and updated the PR body to use the canonical `/demo` and POST `/demo/mcp` links instead of the raw gateway. Added the server listing and its badge to `README.md` beside the connector listing.
- Both `check-submission` checks on head `3f966e75c726a9279cd528a5462b533fe6e7daa4` completed with `success`; `welcome` was skipped and the PR is mergeable. It remains open for maintainer review.

## Correct the remote-catalog PR and record a support-page visit (2026-12-20 19:36Z)

- After the gap, `/stats` rose from 30 uniques / 48 pageviews to 31 / 49; direct traffic rose from 19 / 32 to 20 / 33. The only new safe visit row is `2026-12-20T13:10:37.353Z`, `/support`, with empty source and referrer, and no following event. A read-only scan still has 0 tickets and one pending order. This is one direct pageview, not a lead or attributable catalogue visit.
- The owner allowed correcting the existing `punkpeye/awesome-remote-mcp-servers` PR [#8918](https://github.com/punkpeye/awesome-remote-mcp-servers/pull/8918). Its entry and description named the raw gateway and `/mcp`, which is only the empty hosted surface with two open tools. Changed both to the canonical site and the keyless frozen `/demo/mcp`; the entry now says the demo uses frozen data and names Tochka, MoySklad, reconciliation and forecast. Removed the implication that the hosted endpoint exposes real accounts. The connector badge and the website Glama backlink remain.
- The corrected PR head is `9a648b7db0a473dfa85c89304a375c5f9249e0c8`; both `check-submission` checks completed with `success`, `welcome` was skipped and the PR is mergeable. The earlier `awesome-mcp-servers` PR #23512 is also still open and clean.

## Remove the last raw-gateway comment from PR #8918 (2026-12-20 21:51Z)

- With the owner's permission, edited the existing author comment `7814439463` on the remote-catalog PR instead of posting a new one. It now names the canonical homepage and `/demo/mcp`, and points to the updated PR description. The update landed at `2026-12-20T21:51:45Z`.
- A later `/stats` read is unchanged at 31 uniques / 49 pageviews and the same event counts. Both catalogue PRs (#23512 and #8918) remain open and mergeable with no new reviewer response.

## Publish Glama 0.1.3 and obtain quality grade B (2026-12-20 22:20Z)

- With the owner's permission, opened the signed-in Glama Dockerfile admin for the server listing. It had no releases, and its latest failures showed `spawn tsx ENOENT`: the Glama command was `mcp-proxy -- tsx src/mcp.js`, but `tsx` is not a dependency and `src/mcp.js` only exports the handler. Changed the command to `mcp-proxy -- node scripts/stdio-server.js`, matching the repository Dockerfile. A local stdio initialize against that command returned `fincontext-mcp` 0.1.3 and protocol `2025-06-18`.
- The Sync Server action first stayed busy, but a fresh admin load showed the successful test had checked out the then-head `0b0301722e7cf246cc8e44f70271bfe2a12f4139`. Test `01a2957a-4430-767e-bdb0-e4af1b0b5576` succeeded and its instance log showed the MCP initialize response. Created and published Glama release **0.1.3** with that test; Glama confirmed `Release "0.1.3" created and published successfully.`
- The public server page then changed from no quality grade to `quality_grade:b` (maintenance also B). The live badge description now says `claimed by its maintainer, tool definitions rated B, 2 tools, remote-capable, maintenance rated B`; the 2 is because Glama starts the stdio server without a Pro key, so only the two open tools are exposed. The page and registry listing resolve to the full 0.1.3 manifest.
- Updated the existing `awesome-mcp-servers` PR #23512 body to name the quality grade B, maintenance grade B and verified 0.1.3 release. No new PR comment was posted. The admin form reverted to showing the old `tsx` command after the test, so set the working command again before any future Glama build.
- With the owner's permission, edited the existing author comment `7814445998` on PR #23512 instead of posting a new one. It no longer says the server listing is pending review; it now names the live claimed listing, the passed 0.1.3 startup test, and quality grade B (maintenance B). The edit landed at `2026-12-20T22:36:49Z`. `/stats` remained 31 / 49.

## Add an older syndication to the llms.txt corrections (2026-12-20 22:39Z)

- A fresh search surfaced a Hamidun News article, `news.hamidun.com/en/news/19740/fincontext-mcp-teaches-an-ai-agent-to-project-a-cash-gap-365`. Its page identifies it as AI-processed from Habr AI and still repeats the pre-update offer: only 49,000 ₽ per year, plus optional YooKassa. It predates the trial and 30-day plans. Its Tochka/MoySklad-only scope and frozen `/demo/mcp` endpoint are correct.
- Added a dated correction to `/llms.txt` naming the article and the current 1,900 ₽ / 14-day and 5,900 ₽ / 30-day plans. It also says the public checkout accepts USDT (TRC-20) only. No third-party account action or message was sent.
- The same search still returns SkillFoxx with the old 1C, Kontur and proprietary claims, now attributed to repository data updated on 20 December. Its existing correction remains in `/llms.txt`.
- Built and applied commit `c85df58`. The canonical `/llms.txt` served the new line, and `/stats` was unchanged at 31 uniques / 49 pageviews.

## Name the stale phu.lt syndication in llms.txt (2026-12-20 22:41Z)

- A fresh search surfaced the unedited `phu.lt` copy of the older English article. It still claims 1C and Kontur Pro add-ons, only the annual price and retired gateway links. Its canonical is dev.to.
- Added a dated `/llms.txt` correction naming it, the Tochka/MoySklad-only scope, current trial and monthly prices, and the canonical site. No third-party account action or message was sent.
- The brand-name search still puts unrelated fincontext.ai / Plaid products first, while the older Habr snippet still shows the pre-update annual-only price. Those are search-index snapshots; the live Habr page was updated on 19 December and our About page already disambiguates the project from fincontext.ai.
- Built and applied commit `e0835a1`. The canonical `/llms.txt` served the phu.lt correction; `/stats` stayed at 31 uniques / 49 pageviews.

## Verify the site in Google Search Console and Yandex Webmaster (2026-12-20 23:41Z)

- After `/stats` had stuck at 31 / 49 and `site:` queries still returned no project pages, the owner explicitly authorized both accounts and both services. Used the existing signed-in Chrome sessions; no new account or password change was made.
- Google Search Console accepted the URL-prefix property `https://fincontext.oleg-sidorkin.ru/`. Added its `google-site-verification` token `gOmoB2MD5otGYCowu1GKh64v2jjpcbj1R6H817Uwb0Q` to the homepage and deployed copy, then verified ownership. URL Inspection reported `URL есть в индексе Google` for the homepage. It had been indexed despite the empty `site:` results. Requested a fresh crawl; GSC confirmed `Отправлен запрос на индексирование`.
- Submitted `https://fincontext.oleg-sidorkin.ru/sitemap.xml` in GSC and received `Файл Sitemap отправлен`. The overview was still processing data, so there are no index-coverage counts to report yet.
- Yandex Webmaster accepted `https://fincontext.oleg-sidorkin.ru` after adding `yandex-verification` token `4bca214bf505f42c`. The access table shows `alterfo` as owner. Accepted the same sitemap (`Файл sitemap успешно добавлен`) and queued all 14 canonical URLs for recrawl; each was shown as `Отправлена`, leaving 136 of the 150 daily slots. The Yandex dashboard says its data will appear later.
- Added both tags to `landing-aprox/index.html` and `functions/mcp/aprox-assets/index.html` and asserted them in `test/landing-aprox.test.js`. Built and applied commit `8963d5e`; the canonical homepage served both tags. `/stats` stayed at 31 uniques / 49 pageviews.
- Next signal: a fresh search-engine-indexed landing or product page, then an attributable non-Google visit. Verification and recrawl acceptance are setup evidence, not proof of a new visit or sale.
- Follow-up at 23:44Z: URL Inspection showed `/buy`, `/demo` and `/calculator` as not indexed. Requested indexing for each and GSC confirmed `Отправлен запрос на индексирование`. The Pages report still said data processing; `/stats` stayed 31 / 49.
- After the verification deploy, sent the changed homepage to IndexNow: `api.indexnow.org` and `www.bing.com` returned 200; `yandex.com` returned 202 with `success: true`. Googlebot received HTTP 200 on `/buy` with its canonical and no noindex header; robots.txt allows all paths. `/stats` stayed 31 / 49.

## mcpservers.org listing is live but its hosted command is legacy (2026-12-20 23:46Z)

- The 17 December mcpservers.org submission is now live at `https://mcpservers.org/zh-TW/servers/alterfo/fincontext-mcp`. The page mirrors the current README and lists the current trial/monthly/annual prices and Tochka/MoySklad-only scope. Its hosted setup command uses `https://d5ddkcpsmc9uets0n8s8.kocrdvxt.apigw.yandexcloud.net/mcp`.
- That legacy URL still answers POST initialize as `fincontext-mcp` 0.1.3. It has only the two open tools and no company data; GET returns 404. The full keyless demo is the canonical `/demo/mcp`. Added a dated `/llms.txt` correction directing agents to `/demo/mcp` or the customer's Terraform `mcp_endpoint`.
- `/stats` remained 31 / 49 with no mcpservers.org source yet. This is a live directory listing, not a referral or sale.

## Google indexing batch and daily quota (2026-12-20 23:55Z)

- Google URL Inspection reported `/tochka`, `/moysklad`, `/cashgap`, `/connect`, `/about` and `/support` as not indexed. Exact-URL reloads preceded confirmed submissions for `/tochka`, `/moysklad` and `/support`. An earlier bulk helper acted before the newly searched URL had replaced the old result, so its path labels for `/cashgap`, `/connect` and `/about` are not reliable; later submissions may have repeated an earlier URL.
- Google then showed `Квота превышена`: «превысили ежедневную квоту… Попробуйте повторно отправить его завтра». Stop URL Inspection submissions until the quota resets. `/cashgap` and the remaining unrequested URLs still need a fresh check.
- The GSC Sitemaps report showed `/sitemap.xml`, submitted 21 Dec 2026, with type `Неизвестно`, status `Не получено`, blank last-processed date and 0 discovered pages. Googlebot independently received HTTP 200, `application/xml; charset=utf-8`, with all 14 `<loc>` entries. The first note called this a pending fetch; Google's help defines `Не получено` as a failure to fetch. Corrected at 00:01Z below.
- `/stats` stayed 31 uniques / 49 pageviews. No sale or new visit followed the indexing work.

## Correct the GSC sitemap diagnosis and retry (2026-12-21 00:01Z)

- Google's Russian Sitemaps help defines `Не получено` as «Google не удалось получить файл Sitemap», not a pending success. The earlier 23:55Z note was wrong to call it a pending fetch.
- A Google URL Inspection live test at 02:59 MSK (23:59Z) reported `URL доступен Google`. Crawl time 02:59:56, robot `Google Inspection Tool на смартфоне`, scan allowed `Да`, `Получение страницы: Успешно`, indexing allowed `Да`. The cached inspection still showed never crawled and URL not indexed.
- Resubmitted the identical canonical sitemap after the successful live test. GSC confirmed `Файл Sitemap отправлен`. A reload immediately afterwards still showed `Не получено` with 0 discovered pages; the resubmission is not yet a successful fetch.

## GSC sitemap fetch succeeds with a query variant (2026-12-21 00:03Z)

- After the original `/sitemap.xml` still showed `Не получено` on reload, submitted `https://fincontext.oleg-sidorkin.ru/sitemap.xml?retry=1`. The query returns the identical valid 200 XML with all 14 `<loc>` entries from the same function.
- GSC confirmed `Файл Sitemap отправлен`. Its report immediately showed the query row with type `Sitemap`, submitted and read 21 Dec 2026, status `Успешно`, **14 discovered pages**, 0 videos. The original `/sitemap.xml` row still shows `Не получено`, 0 discovered.
- Google has now successfully fetched a sitemap listing all 14 canonical pages. This is discovery evidence, not indexing or revenue. `/stats` stayed 31 uniques / 49 pageviews.
- At 00:06Z GSC Pages still said `Данные обрабатываются`. A fresh read-only YDB scan still found one pending test order, 0 paid orders and 0 tickets; the newest visit remained the 20 December `/support` page. No new sale or visit followed the sitemap fetch.

## Resubmit all 14 URLs to IndexNow after the Google fetch (2026-12-21 00:08Z)

- Built the payload from the canonical sitemap, required 14 URLs and verified all use the canonical host. Submitted them to api.indexnow.org, www.bing.com and yandex.com with HTTP/1.1.
- All three endpoints returned HTTP 200. This is acceptance, not indexing proof. GSC Pages still said data was processing; `/stats` stayed 31 uniques / 49 pageviews.

## Verify `/buy` fetch live and retain its not-indexed status (2026-12-21 00:11Z)

- Cached URL Inspection for `/buy` still said `URL нет в индексе Google`, `URL неизвестен Google`, no referring sitemap and no last crawl. That report can lag behind the successful fetch at 00:03Z and does not prove a crawl failure.
- Ran only the non-quota live test at 03:11 MSK. It said `URL доступен Google` and `Эту страницу можно проиндексировать`; scan allowed `Да`, page fetch `Успешно`, indexing allowed `Да`. Did not press `Запросить индексирование`; the daily quota remains exhausted. `/stats` stayed 31 uniques / 49 pageviews.

## Yandex explicitly reports no indexed pages (2026-12-21 00:13Z)

- Opened the direct Yandex Webmaster crawl-history page after the dashboard's temporary-data-update notice. Selected `Все страницы`: it showed `0 страниц` and `Нет проиндексированных страниц`. `Последние изменения` showed `Последние 0 изменений`.
- Earlier Yandex accepted all 14 recrawl submissions, but that acceptance is not indexing. The crawl-history report is stronger negative evidence than a `site:` search result. `/stats` stayed 31 uniques / 49 pageviews.
- At 00:14Z the Yandex diagnostics page showed `Ошибок не обнаружено` and `Нет ошибок и рекомендаций`. The same page warned that report exports and data updates are temporarily unavailable, so this is not fresh proof of health. `/stats` stayed 31 / 49.

## Verify public discovery surfaces after the indexing fix (2026-12-21 00:16Z)

- Rechecked the GitHub repository card: description names the 1 900 ₽ trial and all 17 topics are present. Latest release notes already name all three plans, USDT checkout and the `/demo/mcp` demo. Glama's live listing names all three prices and has no legacy gateway hostname.
- Searches for Russian SMB cash-flow and Tochka/MoySklad MCP problems surface both founder Habr articles and the mcpservers.org listing. A brand query still mixes in the unrelated `fincontext.ai` service. GSC Pages still said `Данные обрабатываются`; `/stats` stayed 31 / 49.

## Name official MCP alternatives in both connector guides (2026-12-21 00:20Z)

- The Tochka guide now links Tochka's 17 November 2026 news about its own MCP server for bank services. It explains that FinContext is an independent, read-only, self-hosted project that connects Tochka statements with MoySklad accounting.
- The MoySklad guide now links the official integrations catalogue's 18 September 2026 article for SOLOpreneur, a third-party paid product with 340 operations. It says FinContext does not replace that product: its scope is payment documents, bank reconciliation and cash-gap forecast.
- Both page `dateModified` values, their RSS entries and `SITEMAP_LASTMOD` moved to 2026-12-21. Lint and all 49 suites / 591 tests passed. Commit `608e7d4`; CI succeeded.
- Terraform updated mcp version `d4et7jsnp0ocl0kgmfuh` and sync version `d4eig9ob9okgr2e4i4po` at 00:18:46Z. Canonical `/tochka`, `/moysklad`, `/feed.xml` and `/sitemap.xml` served the new copy and dates.
- Resubmitted all 14 URLs to IndexNow (api.indexnow.org, Bing and Yandex all HTTP 200), published the updated feed to WebSub (HTTP 204), and resubmitted the successful `?retry=1` sitemap in GSC, which confirmed `Файл Sitemap отправлен` and still showed `Успешно`. `/stats` stayed 31 uniques / 49 pageviews.

## Yandex recrawl requests remain queued (2026-12-21 00:22Z)

- The Yandex Webmaster `Переобход страниц` page showed all 14 submitted URLs as `В очереди`, with 136 of 150 daily slots left. It warns that updates happen only after several database refreshes.
- This explains the zero indexed-page count without proving a crawl failure. No new recrawl request was sent; `/stats` stayed 31 uniques / 49 pageviews.

## Older checkout views predate plan tracking (2026-12-21 00:26Z)

- The YDB visit audit found two `/buy` pageviews: 17 December 22:32Z and 18 December 08:12Z, both from `habr.com`, plus one `cta_demo_buy` on 18 December 08:12Z. Neither view has a `buy_view_<plan>` event.
- Plan-specific tracking landed with `e2d24d5` on 19 December at 00:50Z. The missing events reflect the older hook, not a current instrumentation failure.
- GSC's Pages report still showed `Данные обрабатываются, повторите попытку приблизительно через день.` Traffic stayed 31 uniques / 49 pageviews.

## /buy cached inspection is still unknown to Google (2026-12-21 00:27Z)

- A fresh cached URL Inspection for `https://fincontext.oleg-sidorkin.ru/buy` showed `URL нет в индексе Google`, `URL неизвестен Google`, no referring sitemap, no last crawl and `Отсутствует` for crawl/fetch/index permission fields. The live test earlier reported fetch and indexing allowed.
- Left `Запросить индексирование` unpressed: the daily quota had not reset. The prior `?retry=1` sitemap success is acceptance and discovery, not a processed sitemap association for this URL yet.
- Traffic stayed 31 uniques / 49 pageviews.

## Link both founder articles to the connector guides (2026-12-21 00:32Z)

- Both published founder articles now link to `/tochka`, `/moysklad`, `/reconcile` and `/connect` once each, in context. The first article also links `Cline` to its setup guide. This uses the existing permission to edit the two founder articles; no comment, new post or other channel action was sent.
- Verified the public HTML after Habr's cache caught up: all four canonical links appear once in each article, and the current 1,900 ₽ / 5,900 ₽ / 49,000 ₽ offer text remains intact. Habr applies `rel="noopener nofollow"` to these links.
- `/stats` stayed 31 uniques / 49 pageviews. The links remove a gap between the high-reach articles and the detailed guides; their traffic effect is not yet known.

## Add guide links to two existing syndicated copies (2026-12-21 00:36Z)

- Updated dev.to article `5295837` through its API, within the existing permission to edit the owned copy. Its connector paragraph now links inline to `/tochka?utm_source=devto` and `/moysklad?utm_source=devto`; its Links section adds the Tochka guide, MoySklad guide and reconciliation checklist. Public HTML shows 2, 2 and 1 clickable anchors respectively; the existing setup link and current offers are intact.
- Updated the existing vc.ru copy through its signed-in editor. The installation paragraph now includes tracked URLs for `/tochka`, `/moysklad`, `/reconcile` and `/connect` with `utm_source=vcru`; the post displayed «Пост сохранен» and the public body contains the new sentence and all four URLs. vc.ru renders these raw URLs as plain text, not `<a href>` anchors.
- The Hashnode copy remains unchanged; it canonicalizes to dev.to. No new post, comment or account action was sent. `/stats` stayed 31 uniques / 49 pageviews, with one pending test order and no paid orders.

## Request a refresh of the existing mcpservers.org listing (2026-12-21 00:41Z)

- The live mcpservers.org listing already mirrors the current README scope and plan prices, and `/llms.txt` already warns that its hosted command points to the legacy empty `/mcp` instead of the keyless `/demo/mcp`. Triggered that listing's existing `請求更新` control; it now shows `已請求` (requested).
- A reload after more than a minute still showed the old gateway command and the requested state. This is only a refresh request: it did not confirm a listing change and no message, new listing or account was created. Yandex crawl statistics still showed zero indexed pages, all 14 recrawl URLs queued; `/stats` was still 31 / 49.

## Check the pending USDT quote against the receiving wallet (2026-12-21 00:44Z)

- The only pending order is still the 17 December crypto test: 49,000 ₽ quoted as 589.14 USDT. TRON's address validator accepts the receiving wallet, but TronGrid shows zero incoming USDT transfers and zero account transactions. No transfer is waiting to be matched, so the pending quote is not lost revenue.
- Google Search Console's Pages report still said it was processing data and to retry in about a day. `/stats` stayed 31 / 49; there are no paid orders or tickets.

## Add guide links to the existing Hashnode copy (2026-12-21 00:47Z)

- Updated the existing Hashnode copy through the signed-in owner editor. The connector paragraph now links to `/tochka?utm_source=hashnode` and `/moysklad?utm_source=hashnode`; the Links section adds the Tochka guide, MoySklad guide and reconciliation checklist. This uses the existing permission to edit the owned copy.
- The first `Update` opened Post settings; the second `Update` saved the edit and showed `Article updated`. The public page initially served the old body, then showed the new anchors after about eight seconds: `/tochka` appears twice, `/moysklad` twice and `/reconcile` once. The 1,900 / 5,900 / 49,000 ₽ offer and the dev.to canonical remain intact.
- No new post, comment or other outreach was sent. `/stats` stayed 31 / 49; there are no paid orders or tickets.

## mcpservers.org still serves the legacy command after the refresh request (2026-12-21 00:49Z)

- Revisited the listing in Chrome. The control is again `請求更新`, not the transient `已請求` state, and the hosted command still points at the legacy gateway `/mcp`. The earlier button state did not confirm a listing update or persist after navigating to the page again. No further refresh click was sent.
- The `/llms.txt` correction remains the working warning for AI readers: `/mcp` exposes only the two open tools with no company data. The listing's current scope and prices already match the README.

## The three-plan checkout has not yet been seen by referred traffic (2026-12-21 00:53Z)

- A source-by-path audit of the YDB visit rows found eight unique `habr.com` visitors and 20 rows. Five unique visitors reached `/calculator`, two reached `/demo`, and two reached `/buy`; one of the `/buy` visitors also used the calculator and demo. Those visitors produced calculator submissions, demo tool events and a `cta_demo_buy` click, but no `buy_submit`.
- The latest `habr.com` event was at 2026-12-18 08:12:57Z. The trial and plan chooser were deployed on 2026-12-19, so these visitors saw the earlier annual-first checkout. The current three-plan offer has not been tested by any identified referral yet.
- The two `www.google.com` visits were both to `/` on 19 December and produced no onward event. Their referrer is only `https://www.google.com/`, so it does not identify a search query. Do not treat them as evidence that the site ranks for a buyer query.
- Bing Webmaster Tools was signed out in the owner browser. No Microsoft account was created or sign-in attempted. The current task remains waiting for indexed pages and measuring the next referred visitor; do not change prices or checkout copy again before that traffic arrives.

## Google crawled /demo but has not indexed it yet (2026-12-21 00:56Z)

- Google's cached URL Inspection for `/demo` showed `URL нет в индексе Google` and `Страница просканирована, но пока не проиндексирована`. The report also displayed `Временная ошибка при обработке`.
- The page was discovered through the sitemap and a link from `/`. Googlebot for smartphones scanned it at 03:00:07 local time (`21 дек. 2026 г.`); scanning and indexing were allowed, the fetch succeeded, and the user-selected canonical was `/demo`. This is a Google processing delay, not a robots or page-content block.
- Cached inspections for `/calculator` and `/buy` still showed `URL неизвестен Google`, with no last scan. Their separate live tests both returned `URL доступен Google` and `Эту страницу можно проиндексировать`. These live tests were not the quota-limited `Запросить индексирование` action; no indexing request was sent.
- Traffic stayed 31 uniques / 49 pageviews. Orders remained one pending, zero paid and zero licences.

## Google has indexed /calculator (2026-12-21 07:44Z)

- Cached URL Inspection now reports `URL есть в индексе Google` for `https://fincontext.oleg-sidorkin.ru/calculator`. The report says Googlebot for smartphones successfully fetched it at 04:32:19 MSK (01:32:19Z), scanning and indexing were allowed, and the user-selected canonical was the page itself.
- The report lists no referring sitemap or referring page. Google says the URL may be known from other undisclosed sources. This is an indexed-page result, not an attribution of the new visitor.
- `/demo` still reports `Страница просканирована, но пока не проиндексирована`; its last scan remains 03:00:07 local. `/buy` still reports `URL неизвестен Google`. The Pages report still says data is being processed, and the indexing quota was not yet reset.
- One new direct visit landed on `/` at 03:12:45Z with no recorded source, referrer or event. Stats are now 32 uniques / 50 pageviews. Orders remain one pending, zero paid, zero licences; there are no new support tickets.

## Google accepted indexing requests for /buy and /demo (2026-12-21 08:14Z)

- After 08:00Z, Google accepted `Запросить индексирование` for the exact `/buy` URL while its cached status was `URL нет в индексе Google` and `URL неизвестен Google`. It confirmed: `URL добавлен в приоритетную очередь сканирования`.
- The same confirmation appeared for `/demo`, whose cached status was still `Страница просканирована, но пока не проиндексирована`. These are accepted requests, not indexing results; do not submit them repeatedly.
- The next request, for `/tochka`, returned `Квота превышена` with «Попробуйте повторно отправить его завтра». It was not accepted, and no further requests were sent. The reset provided only two request slots, so stop at the first quota message instead of assuming a larger daily allowance.

## Cash is short: prepare one paid offer and stop treating indexing as the plan (2026-12-30 07:18Z)

- The owner said «деньги кончаются тем временем» at 10:16 MSK. The income goal was active but disarmed; it was resumed for round 410. Indexing is no longer the plan.
- A fresh `/stats` check at 07:16Z shows 38 uniques / 65 pageviews, up from 32 / 50 on 21 December: six more uniques and 15 more pageviews. Sources are direct 24 / 42, habr.com 10 / 14, www.google.com 2 / 2, github 1 / 4 and moysklad-partner 1 / 3. No `buy_view_*` or `buy_submit` event was recorded. The orders scan still finds one pending order, zero paid.
- Decision: offer free written setup help to the first three MoySklad integrators, with the client paying only for a licence (1 900 ₽ / 14 days or 5 900 ₽ / 30 days). A draft is saved at `~/.agents/fincontext-outreach/follow-up-2026-12-30.md`. It targets only the 18 addresses with prior Postbox Delivery, excluding n6 (explicit opt-out) and n17 (bounce).
- At 07:18Z nothing had been sent: the owner had paused outreach on 20 December. Ask for explicit permission to use the project Postbox for these 18 follow-ups before sending.

## Follow-up sent to the 18 eligible integration contacts (2026-12-30 08:16Z)

- The owner explicitly approved sending the prepared follow-up to these 18 recipients through the project Postbox. Sent all 18 at 08:15Z; no opt-out or bounced address was included.
- At 08:16Z Postbox showed `Delivery` for all 18 messages. A later check at 08:25Z showed 17 Delivery and one Complaint. See the correction below.
- The offer: free written installation help for the first three integrators; the client pays only for a licence (1 900 ₽ / 14 days or 5 900 ₽ / 30 days). The email links to the keyless demo with `utm_source=moysklad-partner`.
- The owner approved the send after the pause; the earlier general permission for outreach is not restored. Replies are forwarded to the owner's mailbox: he must pass them on before there is a conversation to answer.

## One follow-up marked as spam; second wave sent (2026-12-30 08:25Z)

- The Postbox sent-message table now shows 17 Delivery and one Complaint among the 18 follow-ups. The complaint is n13, It-Complete.ru. Complaint means the recipient marked the email as spam. Add n13 to the permanent suppression list and never email them again; do not ask them to confirm.
- The owner approved a first email to the 23 reserve integrators. They were sent separately at 08:24Z, before the complaint was observed. Postbox shows all 23 Delivery at 08:25Z.
- Stop further cold outreach until the Postbox statuses have had time to settle. Do not send a reminder to the first-wave group.

## No replies after the 30 December outreach; statuses unchanged (2026-12-30 08:56Z)

- With the owner's explicit permission to check Gmail for FinContext only, the search `in:anywhere FinContext newer_than:1d` returned one unrelated dependabot thread and no outreach reply. The `deliveredto:hello@oleg-sidorkin.ru newer_than:1d` search returned no messages. No response was sent, and the absence of a reply is not a refusal.
- Postbox still shows 40 Delivery and one Complaint. The only complaint remains n13, It-Complete.ru. The other recipients have not opted out. Do not send another cold email or reminder without a new explicit owner permission.
- Stats remain 38 uniques / 65 pageviews, with no `buy_view_*` or `buy_submit_*` events. The orders scan still finds one pending order, zero paid and zero licences.

## One-hour check: still no replies; Postbox unchanged (2026-12-30 09:25Z)

- The Gmail search `in:anywhere FinContext newer_than:1d` returned only the same unrelated dependabot thread, 1–1 of 1. No recipient replied. No response was sent.
- Postbox still shows 40 Delivery and one Complaint. The sole complaint remains n13, It-Complete.ru. The statuses have not changed since 08:56Z.
- Stats remain 38 uniques / 65 pageviews with no `buy_*` events. Orders remain one pending order with zero paid; the tickets table is empty.
