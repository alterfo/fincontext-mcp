# FinContext MCP — install instructions for Cline

FinContext MCP gives an AI agent a consolidated view of a Russian SMB's money: live cash across bank accounts, payment status, statement reconciliation and a cash-gap forecast.
To estimate a marketplace payout cash gap without installing anything, use the free calculator: https://fincontext.oleg-sidorkin.ru/calculator?utm_source=github.

## Option 1 — try the demo endpoint (no setup)

The public demo endpoint is a Streamable HTTP MCP server. It exposes all four tools on frozen sample data and needs no key.

1. In Cline open **MCP Servers → Add Server → Remote (Streamable HTTP)**.
2. Name: `fincontext`.
3. URL: `https://fincontext.oleg-sidorkin.ru/demo/mcp`
4. Leave headers empty. Save, then ask Cline to call `get_cash_position` and `check_payment`.

Equivalent JSON for clients that use an `mcpServers` file:

```json
{
  "mcpServers": {
    "fincontext": {
      "type": "streamableHttp",
      "url": "https://fincontext.oleg-sidorkin.ru/demo/mcp"
    }
  }
}
```

The public `/mcp` path has no company data and is not a production service.
Use the self-hosted path below for data from your own accounts.

## Option 2 — self-host in the client's own Yandex Cloud (production)

The production path deploys the server into the customer's Yandex Cloud; bank tokens stay in the customer's Lockbox and never reach us. It needs a Yandex Cloud account, `yc` and `terraform`.

```bash
cd infra
terraform init
terraform apply
terraform output -raw mcp_endpoint   # => https://<gateway>.apigw.yandexcloud.net/mcp
```

Fill `infra/terraform.tfvars` from `infra/terraform.tfvars.example` first. The full walkthrough is in [docs/SETUP.md](docs/SETUP.md) and [docs/DEPLOY.md](docs/DEPLOY.md). Then use the printed URL as the remote MCP server URL in Cline.
Set the paid key as `FINCONTEXT_PRO_KEY` in the function environment, or send it as the
`X-FinContext-Pro-Key` header from the client. Use the endpoint printed above, not the public `/mcp` URL.

## Tools

- `get_cash_position` — consolidated cash across connected accounts.
- `check_payment` — whether a payment cleared, is pending or is not found.
- `reconcile` — statement-to-ledger reconciliation (Pro).
- `cashgap_forecast` — forward cash-gap forecast (Pro).

## Links

- Homepage: <https://fincontext.oleg-sidorkin.ru/?utm_source=github>
- Buy a Pro license: [trial, 14 days — 1 900 ₽](https://fincontext.oleg-sidorkin.ru/buy?plan=trial&utm_source=github) · [30 days — 5 900 ₽](https://fincontext.oleg-sidorkin.ru/buy?plan=monthly&utm_source=github) · [annual — 49 000 ₽](https://fincontext.oleg-sidorkin.ru/buy?plan=annual&utm_source=github)
- License scope: one company, one deployed FinContext MCP instance. Another company or second instance needs a separate license.
- Support: <https://fincontext.oleg-sidorkin.ru/support?utm_source=github> · osidorkin85@gmail.com
- Privacy: <https://fincontext.oleg-sidorkin.ru/privacy?utm_source=github>
