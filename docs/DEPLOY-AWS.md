# FinContext MCP — AWS deployment

The [`infra/aws`](../infra/aws) Terraform root module is an AWS alternative to the
reference Yandex Cloud deployment. It runs the same function archives and HTTP
handler on AWS. Use one cloud module or the other, not both.

## Resource map

| AWS resource | Purpose |
| --- | --- |
| `aws_lambda_function.mcp` | MCP streamable-HTTP JSON-RPC endpoint, pages, checkout |
| `aws_lambda_function.sync` | Timer-triggered incremental sync |
| `aws_api_gateway_rest_api.mcp` | Public HTTPS front: `ANY /` and `ANY /{proxy+}` via AWS_PROXY |
| `aws_dynamodb_table.{leads,visits,orders,tickets}` | Leads, first-party visits, orders, support tickets |
| `aws_cloudwatch_event_rule.sync_timer` | Runs the sync Lambda on `var.sync_cron` |
| `aws_cloudwatch_event_rule.crypto_timer` | Runs the MCP Lambda every five minutes for USDT confirmation |
| `aws_iam_role.lambda` | Lambda execution role with basic CloudWatch Logs permissions |
| `aws_iam_user.docdb` + access key | DynamoDB GetItem/PutItem/Scan and optional SES SendEmail |

The handler still reads the AWS access key through the existing
`YC_STATIC_KEY_ID` and `YC_STATIC_KEY_SECRET` names. Terraform creates an IAM
user for this purpose and grants it:

- `dynamodb:GetItem`, `dynamodb:PutItem`, `dynamodb:Scan` on the four module tables only.
- `ses:SendEmail` only when `lead_notify_from` is set, constrained to that From address.

The IAM user is not an administrator. There are no wildcard DynamoDB grants.
The four DynamoDB tables use `PAY_PER_REQUEST` billing and a string `id` hash key.

## Deploy

1. Build the function archives shared by both cloud modules:

   ```bash
   npm run build
   ```

2. Configure and apply the AWS root module:

   ```bash
   cd infra/aws
   cp terraform.tfvars.example terraform.tfvars
   # edit terraform.tfvars: AWS region, function name, tokens, optional payment keys
   terraform init
   terraform fmt -check
   terraform validate
   terraform plan
   terraform apply
   ```

3. Read the MCP endpoint:

   ```bash
   terraform output -raw mcp_endpoint
   ```

   The default is
   `https://<rest-api-id>.execute-api.<region>.amazonaws.com/prod/mcp`.
   The `public_base_url` output is the base used in generated links.

The module has no backend configuration. Use an encrypted remote state backend
with restricted access. Terraform state contains `tochka_token`,
`moysklad_token`, `license_private_key`, the generated IAM secret access key,
and other sensitive values.

## Configuration notes

- **Bank and accounting tokens.** AWS has no Lockbox equivalent in this module.
  Tokens go into Lambda environment variables as `LOCKBOX_TOCHKA_TOKEN` and
  `LOCKBOX_MOYSKLAD_TOKEN`. Lambda encrypts environment variables at rest, but
  principals with `lambda:GetFunctionConfiguration` can read them. Terraform
  state also contains the values. Do not use plaintext local state for a real
  client deployment.
- **DynamoDB endpoints.** The module sets `LEADS_YDB_DOCAPI`, `VISITS_YDB_DOCAPI`,
  `ORDERS_YDB_DOCAPI` and `SUPPORT_YDB_DOCAPI` to the regional DynamoDB endpoint.
  It sets `YC_REGION` to `aws_region`; the names are kept for source-code
  compatibility. It does not set the Yandex-only `YDB_ENDPOINT` or
  `YDB_DATABASE_PATH` variables.
- **SES.** Set `lead_notify_from` to a verified SES identity and `lead_notify_to`
  to the destination. The existing handler sends through the SES Query API at
  `https://email.<region>.amazonaws.com`, or at `ses_endpoint` when set.
  Yandex Postbox is not used. Verify the domain or address in SES first; the
  account may still be in the SES sandbox, which restricts recipients.
- **Schedules.** `sync_cron` uses EventBridge's six-field format without the
  `cron(...)` wrapper. The default is `0 */1 * * ? *`. EventBridge evaluates
  schedules in UTC. The crypto timer is fixed to `0/5 * * * ? *` and invokes
  `mcp` with `{"messages":["scheduled"]}`, which selects the existing timer
  branch in the handler.
- **Limits.** API Gateway REST integration timeout is capped at 29 seconds, and
  `function_timeout` defaults to 29 seconds. A longer Lambda timeout does not
  extend that API limit. A request that needs longer must use another transport.
- **Custom domains.** The module does not create ACM certificates, custom
  domains, WAF rules, or an AWS secrets manager. It serves the
  `execute-api` URL. Set `public_base_url` only after pointing your own TLS
  front at the API.
- **Runtime.** `runtime` defaults to `nodejs22.x`. The archives require Node.js
  20 or later. The Terraform provider is `hashicorp/aws ~> 5.0`.

## Verification status

`infra/aws` passes `terraform fmt -check -recursive` and `terraform validate`
against provider 5.100.0. The test suite checks resource wiring, least-privilege
policy text, variable references, and the API Gateway proxy event shape with
base64-encoded JSON-RPC requests.

The module has not been applied to a live AWS account. SES delivery, DynamoDB
access, EventBridge invocation, and API Gateway behaviour on a real AWS account
remain unverified until a first deployment.
