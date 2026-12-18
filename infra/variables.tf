variable "cloud_id" {
  type        = string
  description = "Yandex Cloud id the client deploys into."
}

variable "folder_id" {
  type        = string
  description = "Folder id for all FinContext resources."
}

variable "zone" {
  type        = string
  description = "Default availability zone."
  default     = "ru-central1-a"
}

variable "function_name" {
  type        = string
  description = "Base name for the MCP and sync cloud functions and their peers."
  default     = "fincontext-mcp"
}

variable "runtime" {
  type        = string
  description = "Cloud Functions runtime for the Node.js handler."
  default     = "nodejs18"
}

variable "function_memory" {
  type        = number
  description = "Memory (MB) allocated to each cloud function."
  default     = 256
}

variable "function_timeout" {
  type        = number
  description = "Execution timeout (seconds) for each cloud function."
  default     = 30
}

variable "mcp_zip_path" {
  type        = string
  description = "Path to the packaged MCP function zip (built by the release step)."
  default     = "build/mcp.zip"
}

variable "sync_zip_path" {
  type        = string
  description = "Path to the packaged sync function zip (built by the release step)."
  default     = "build/sync.zip"
}

variable "sync_cron" {
  type        = string
  description = "Cron expression (Yandex format) for the incremental sync timer trigger."
  default     = "0 */1 * * ? *"
}

variable "report_currency" {
  type        = string
  description = "Reporting currency for cash position and forecast."
  default     = "RUB"
}

variable "pro_key" {
  type        = string
  description = "Optional offline Pro-key (base64url(payload).base64url(sig)) that unlocks premium tools. Empty leaves the deployment open-core only."
  default     = ""
  sensitive   = true
}

variable "tochka_base_url" {
  type        = string
  description = "Tochka API base URL. Defaults to the sandbox; set the production URL for a live deploy."
  default     = "https://enter.tochka.com/sandbox/v2"
}

variable "moysklad_base_url" {
  type        = string
  description = "MoySklad API base URL. Empty uses the connector default."
  default     = ""
}

variable "lockbox_token_key" {
  type        = string
  description = "Entry name inside each Lockbox secret payload that holds the token."
  default     = "token"
}

variable "region" {
  type        = string
  description = "Region used for SigV4-signed calls to the YDB Document API and Postbox."
  default     = "ru-central1"
}

variable "public_base_url" {
  type        = string
  description = "Public base URL of the landing (API Gateway or custom domain), e.g. https://<gw>.apigw.yandexcloud.net. Lets the form/demo call the right endpoint even when the page is opened from the raw function URL. Empty = same-origin relative calls."
  default     = ""
}

variable "custom_domain_name" {
  type        = string
  description = "Optional custom hostname for the API Gateway, e.g. fincontext.example.ru. When set, Terraform requests a managed DNS-CNAME certificate and attaches the hostname to the gateway. Empty leaves the default Yandex gateway domain."
  default     = ""
}

variable "leads_table" {
  type        = string
  description = "YDB Document API table name where landing leads are stored."
  default     = "leads"
}

variable "postbox_endpoint" {
  type        = string
  description = "Yandex Cloud Postbox (SES-compatible) endpoint for lead and buyer licence emails."
  default     = "https://postbox.cloud.yandex.net"
}

variable "lead_notify_from" {
  type        = string
  description = "Verified Postbox sender for lead and buyer licence emails. Empty disables email."
  default     = ""
}

variable "lead_notify_to" {
  type        = string
  description = "Recipient address for new-lead notifications. Empty disables email."
  default     = ""
}

variable "lead_notify_to_pdmm" {
  type        = string
  description = "Recipient override for leads with source=pdmm-audit (PDMM landing). Falls back to lead_notify_to when empty."
  default     = ""
}

variable "yc_static_key_id" {
  type        = string
  description = "Static access key id (SA with ydb.editor + Postbox rights) for Document API and Postbox. Empty leaves lead persistence/email off."
  default     = ""
  sensitive   = true
}

variable "yc_static_key_secret" {
  type        = string
  description = "Static access key secret paired with yc_static_key_id."
  default     = ""
  sensitive   = true
}

variable "visits_table" {
  type        = string
  description = "YDB Document API table name for the first-party visit counter. Created by the module."
  default     = "visits"
}

variable "visits_token" {
  type        = string
  description = "Shared secret for GET /stats. Empty hides the stats endpoint."
  default     = ""
  sensitive   = true
}

variable "license_price" {
  type        = string
  description = "YooKassa payment amount for one Pro license, RUB with two decimals."
  default     = "49000.00"
}

variable "license_days" {
  type        = number
  description = "How many days a paid Pro license stays valid."
  default     = 365
}

variable "license_monthly_price" {
  type        = string
  description = "Monthly Pro license price, RUB with two decimals."
  default     = "5900.00"
}

variable "license_monthly_days" {
  type        = number
  description = "How many days a monthly Pro license stays valid."
  default     = 30
}

variable "license_trial_price" {
  type        = string
  description = "14-day trial Pro license price, RUB with two decimals."
  default     = "1900.00"
}

variable "license_trial_days" {
  type        = number
  description = "How many days a trial Pro license stays valid."
  default     = 14
}

variable "orders_table" {
  type        = string
  description = "YDB Document API table for paid license orders (created via DynamoDB CreateTable)."
  default     = "orders"
}

variable "yookassa_shop_id" {
  type        = string
  description = "YooKassa shopId. Empty disables POST /buy with 503."
  default     = ""
}

variable "yookassa_secret_key" {
  type        = string
  description = "YooKassa secret key, paired with yookassa_shop_id."
  default     = ""
  sensitive   = true
}

variable "license_private_key" {
  type        = string
  description = "Ed25519 PKCS8 PEM that signs Pro licenses. Matches EMBEDDED_PUBLIC_KEY_PEM in src/license.js."
  default     = ""
  sensitive   = true
}

variable "support_table" {
  type        = string
  description = "YDB Document API table for support tickets (created via DynamoDB CreateTable)."
  default     = "tickets"
}

variable "crypto_usdt_address" {
  type        = string
  description = "USDT TRC-20 wallet address for license payments. Empty disables crypto checkout."
  default     = ""
}

variable "crypto_trongrid_api_key" {
  type        = string
  description = "Optional TronGrid API key for payment lookups."
  default     = ""
  sensitive   = true
}
