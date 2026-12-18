---
name: fincontext-cash-control
description: Check a Russian SMB's real cash position across bank accounts, whether a payment has cleared, statement reconciliation and a cash-gap forecast through the FinContext MCP server.
tags:
  - finance
  - cash-flow
  - mcp
  - russian-smb
---

# FinContext cash control

Use when the user asks about a Russian company's money: "сколько денег на счетах", "пришёл ли платёж", "сойдётся ли выписка с учётом", "хватит ли денег до конца месяца".

The public FinContext MCP demo endpoint is Streamable HTTP at
`https://d5ddkcpsmc9uets0n8s8.kocrdvxt.apigw.yandexcloud.net/demo/mcp`.
It returns frozen sample data, not a real company's data, and unlocks all four tools without a key.
For real cash data, deploy the server from this repository with Terraform; your own endpoint exposes
the same tools.

## Tools

| Tool | What it does | Licence |
|---|---|---|
| `get_cash_position` | Consolidated cash across all connected bank accounts with per-account balances and staleness fields. | free |
| `check_payment` | Whether a payment cleared, is pending, or was not found, with matching candidates and an explanation. | free |
| `reconcile` | Bank statement vs accounting ledger for a period; returns matches and typed exceptions. | Pro |
| `cashgap_forecast` | Daily balance projection with a cash-gap flag and an explicit list of assumptions. | Pro |

## Answer rules

- Quote only numbers the tools returned. Never estimate a balance yourself.
- If a result has `demo: true`, say the data is frozen sample data; never present it as real company data.
- Amounts are minor units (kopecks). Convert: `1234500` -> `12 345,00 RUB`.
- Include `as_of` and surface the `warnings` list (pending/hold lines, excluded currencies).
- For `check_payment`, report `status` (`found`, `pending`, `not_found`) and the explanation; name the matching fields.
- For `cashgap_forecast`, repeat `scenario` and the assumptions; do not drop them. `first_gap_date` is the first negative day. `deficit_amount` is the deepest shortfall; `max_deficit_date` is the first day the balance reaches it, not necessarily the first gap date.
- If a tool says the Pro licence is required, point to `https://d5ddkcpsmc9uets0n8s8.kocrdvxt.apigw.yandexcloud.net/buy`.

## Example prompts

- "Сколько денег у компании на всех счетах и когда данные последний раз обновлялись?"
- "Платёж 480 000 ₽ поставщику с ИНН 7701234567 за 12 декабря прошёл?"
- "Построй прогноз кассового разрыва на 30 дней и назови допущения."
