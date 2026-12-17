# FinContext MCP — install instructions for Cline

FinContext MCP gives an AI agent a consolidated view of a Russian SMB's money: live cash across bank accounts, payment status, statement reconciliation and a cash-gap forecast.

## Option 1 — connect the hosted endpoint (fastest, no setup)

The public demo endpoint is a Streamable HTTP MCP server and needs no key for its two open tools.

1. In Cline open **MCP Servers → Add Server → Remote (Streamable HTTP)**.
2. Name: `fincontext`.
3. URL: `https://d5ddkcpsmc9uets0n8s8.kocrdvxt.apigw.yandexcloud.net/mcp`
4. Leave headers empty. Save, then ask Cline to call `get_cash_position` and `check_payment`.

Equivalent JSON for clients that use an `mcpServers` file:

```json
{
  "mcpServers": {
    "fincontext": {
      "type": "streamableHttp",
      "url": "https://d5ddkcpsmc9uets0n8s8.kocrdvxt.apigw.yandexcloud.net/mcp"
    }
  }
}
```

A Pro key is optional: add the header `X-FinContext-Pro-Key: <key>` to unlock `reconcile` and `cashgap_forecast`. Without a key the server exposes only `get_cash_position` and `check_payment`.

## Option 2 — self-host in the client's own Yandex Cloud (production)

The production path deploys the server into the customer's Yandex Cloud; bank tokens stay in the customer's Lockbox and never reach us. It needs a Yandex Cloud account, `yc` and `terraform`.

```bash
cd infra
terraform init
terraform apply
terraform output -raw mcp_endpoint   # => https://<gateway>.apigw.yandexcloud.net/mcp
```

Fill `infra/terraform.tfvars` from `infra/terraform.tfvars.example` first. The full walkthrough is in [docs/SETUP.md](docs/SETUP.md) and [docs/DEPLOY.md](docs/DEPLOY.md). Then use the printed URL as the remote MCP server URL in Cline, exactly as in Option 1.

## Tools

- `get_cash_position` — consolidated cash across connected accounts.
- `check_payment` — whether a payment cleared, is pending or is not found.
- `reconcile` — statement-to-ledger reconciliation (Pro).
- `cashgap_forecast` — forward cash-gap forecast (Pro).

## Links

- Homepage: <https://d5ddkcpsmc9uets0n8s8.kocrdvxt.apigw.yandexcloud.net/>
- Buy a Pro license: <https://d5ddkcpsmc9uets0n8s8.kocrdvxt.apigw.yandexcloud.net/buy>
- Support: <https://d5ddkcpsmc9uets0n8s8.kocrdvxt.apigw.yandexcloud.net/support> · osidorkin85@gmail.com
- Privacy: <https://d5ddkcpsmc9uets0n8s8.kocrdvxt.apigw.yandexcloud.net/privacy>
