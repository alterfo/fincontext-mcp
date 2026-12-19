variable "aws_region" {
  type        = string
  description = "AWS region for the Lambda functions, API Gateway, DynamoDB tables, and schedules."
  default     = "us-east-1"
}

variable "function_name" {
  type        = string
  description = "Prefix for the Lambda functions and other AWS resources."
  default     = "fincontext-mcp"
}

variable "runtime" {
  type        = string
  description = "Lambda runtime. The handler uses syntax available in Node.js 20 and later."
  default     = "nodejs22.x"
}

variable "function_memory" {
  type        = number
  description = "Memory (MB) for both Lambda functions."
  default     = 256
}

variable "function_timeout" {
  type        = number
  description = "Lambda timeout in seconds. Keep it at or below 29 because API Gateway REST integration times out at 29 seconds."
  default     = 29
}

variable "mcp_zip_path" {
  type        = string
  description = "Path to the MCP function archive, relative to this module."
  default     = "../build/mcp.zip"
}

variable "sync_zip_path" {
  type        = string
  description = "Path to the sync function archive, relative to this module."
  default     = "../build/sync.zip"
}

variable "sync_cron" {
  type        = string
  description = "EventBridge cron expression without the cron(...) wrapper."
  default     = "0 */1 * * ? *"
}

variable "stage_name" {
  type        = string
  description = "API Gateway stage name."
  default     = "prod"
}

variable "report_currency" {
  type        = string
  description = "Default reporting currency for sync and forecast output."
  default     = "RUB"
}

variable "pro_key" {
  type        = string
  description = "Optional FinContext Pro license key passed to the functions as FINCONTEXT_PRO_KEY."
  default     = ""
  sensitive   = true
}

variable "tochka_base_url" {
  type        = string
  description = "Tochka API base URL used by the sync connector."
  default     = "https://enter.tochka.com/sandbox/v2"
}

variable "moysklad_base_url" {
  type        = string
  description = "MoySklad API base URL. Empty uses the connector default."
  default     = ""
}

variable "tochka_token" {
  type        = string
  description = "Read-only Tochka token for the sync Lambda. Empty disables the Tochka source."
  default     = ""
  sensitive   = true
}

variable "moysklad_token" {
  type        = string
  description = "Read-only MoySklad token for the sync Lambda. Empty disables the MoySklad source."
  default     = ""
  sensitive   = true
}

variable "public_base_url" {
  type        = string
  description = "Public base URL, for example https://mcp.example.com. Empty uses the default execute-api stage URL."
  default     = ""
}

variable "leads_table" {
  type        = string
  description = "DynamoDB table name for landing leads."
  default     = "fincontext-mcp-leads"
}

variable "visits_table" {
  type        = string
  description = "DynamoDB table name for first-party visit statistics."
  default     = "fincontext-mcp-visits"
}

variable "orders_table" {
  type        = string
  description = "DynamoDB table name for license orders."
  default     = "fincontext-mcp-orders"
}

variable "support_table" {
  type        = string
  description = "DynamoDB table name for support tickets."
  default     = "fincontext-mcp-tickets"
}

variable "visits_token" {
  type        = string
  description = "Token for /stats and the support ticket list. Empty disables the authenticated views."
  default     = ""
  sensitive   = true
}

variable "lead_notify_from" {
  type        = string
  description = "SES-verified sender for lead and license emails. Empty disables email delivery."
  default     = ""
}

variable "lead_notify_to" {
  type        = string
  description = "Destination for new-lead notifications."
  default     = ""
}

variable "lead_notify_to_pdmm" {
  type        = string
  description = "Optional second lead destination for pdmm-audit leads."
  default     = ""
}

variable "ses_endpoint" {
  type        = string
  description = "SES API endpoint. Empty uses https://email.<aws_region>.amazonaws.com."
  default     = ""
}

variable "license_price" {
  type        = string
  description = "Annual license price."
  default     = "49000.00"
}

variable "license_days" {
  type        = number
  description = "Annual license term in days."
  default     = 365
}

variable "license_monthly_price" {
  type        = string
  description = "30-day license price."
  default     = "5900.00"
}

variable "license_monthly_days" {
  type        = number
  description = "30-day license term in days."
  default     = 30
}

variable "license_trial_price" {
  type        = string
  description = "Trial license price."
  default     = "1900.00"
}

variable "license_trial_days" {
  type        = number
  description = "Trial license term in days."
  default     = 14
}

variable "yookassa_shop_id" {
  type        = string
  description = "Optional YooKassa shop id."
  default     = ""
}

variable "yookassa_secret_key" {
  type        = string
  description = "Optional YooKassa secret key."
  default     = ""
  sensitive   = true
}

variable "license_private_key" {
  type        = string
  description = "Optional PKCS8 Ed25519 license signing key. It must match EMBEDDED_PUBLIC_KEY_PEM in src/license.js."
  default     = ""
  sensitive   = true
}

variable "crypto_usdt_address" {
  type        = string
  description = "Optional USDT TRC-20 receiving address."
  default     = ""
}

variable "crypto_trongrid_api_key" {
  type        = string
  description = "Optional TronGrid API key."
  default     = ""
  sensitive   = true
}
