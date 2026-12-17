# FinContext MCP

Use the `fincontext` MCP server when the user asks about a Russian SMB's money:
cash on bank accounts, whether a payment arrived, statement reconciliation, or a
cash-gap forecast.

Tools:

- `get_cash_position` — consolidated cash across connected bank accounts, with per-account balances.
- `check_payment` — whether a payment cleared, is pending, or was not found.
- `reconcile` — reconcile a bank statement against the accounting ledger for a period.
- `cashgap_forecast` — projected daily balances and any cash gap, with assumptions.

The extension connects to the public `/demo/mcp` endpoint: frozen sample data for one
company, not real company data. All four tools work there without a key. For real data,
deploy the server into your own Yandex Cloud; see README.md and docs/DEPLOY.md.
