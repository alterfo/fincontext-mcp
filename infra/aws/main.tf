locals {
  tags = {
    app     = "fincontext-mcp"
    managed = "terraform"
  }

  docdb_endpoint = "https://dynamodb.${var.aws_region}.amazonaws.com"
  ses_endpoint   = var.ses_endpoint != "" ? var.ses_endpoint : "https://email.${var.aws_region}.amazonaws.com"

  public_base_url = var.public_base_url != "" ? trimsuffix(var.public_base_url, "/") : "https://${aws_api_gateway_rest_api.mcp.id}.execute-api.${var.aws_region}.amazonaws.com/${var.stage_name}"

  table_arns = [
    aws_dynamodb_table.leads.arn,
    aws_dynamodb_table.visits.arn,
    aws_dynamodb_table.orders.arn,
    aws_dynamodb_table.tickets.arn,
  ]

  shared_environment = {
    REPORT_CURRENCY      = var.report_currency
    LEADS_YDB_DOCAPI     = local.docdb_endpoint
    VISITS_YDB_DOCAPI    = local.docdb_endpoint
    ORDERS_YDB_DOCAPI    = local.docdb_endpoint
    SUPPORT_YDB_DOCAPI   = local.docdb_endpoint
    LEADS_TABLE          = var.leads_table
    VISITS_TABLE         = var.visits_table
    ORDERS_TABLE         = var.orders_table
    SUPPORT_TABLE        = var.support_table
    YC_REGION            = var.aws_region
    YC_STATIC_KEY_ID     = aws_iam_access_key.docdb.id
    YC_STATIC_KEY_SECRET = aws_iam_access_key.docdb.secret
    PUBLIC_BASE_URL      = local.public_base_url
    POSTBOX_ENDPOINT     = local.ses_endpoint
  }

  mcp_environment = merge(
    local.shared_environment,
    {
      LICENSE_PRICE         = var.license_price
      LICENSE_DAYS          = tostring(var.license_days)
      LICENSE_MONTHLY_PRICE = var.license_monthly_price
      LICENSE_MONTHLY_DAYS  = tostring(var.license_monthly_days)
      LICENSE_TRIAL_PRICE   = var.license_trial_price
      LICENSE_TRIAL_DAYS    = tostring(var.license_trial_days)
    },
    var.visits_token != "" ? { VISITS_TOKEN = var.visits_token } : {},
    var.yookassa_shop_id != "" ? { YOOKASSA_SHOP_ID = var.yookassa_shop_id } : {},
    var.yookassa_secret_key != "" ? { YOOKASSA_SECRET_KEY = var.yookassa_secret_key } : {},
    var.license_private_key != "" ? { LICENSE_PRIVATE_KEY = base64encode(var.license_private_key) } : {},
    var.crypto_usdt_address != "" ? { CRYPTO_USDT_ADDRESS = var.crypto_usdt_address } : {},
    var.crypto_trongrid_api_key != "" ? { CRYPTO_TRONGRID_API_KEY = var.crypto_trongrid_api_key } : {},
    var.pro_key != "" ? { FINCONTEXT_PRO_KEY = var.pro_key } : {},
    var.lead_notify_from != "" ? { LEAD_NOTIFY_FROM = var.lead_notify_from } : {},
    var.lead_notify_to != "" ? { LEAD_NOTIFY_TO = var.lead_notify_to } : {},
    var.lead_notify_to_pdmm != "" ? { LEAD_NOTIFY_TO_PDMM = var.lead_notify_to_pdmm } : {},
  )

  sync_environment = merge(
    local.shared_environment,
    {
      TOCHKA_BASE_URL        = var.tochka_base_url
      LOCKBOX_TOCHKA_TOKEN   = var.tochka_token
      LOCKBOX_MOYSKLAD_TOKEN = var.moysklad_token
    },
    var.moysklad_base_url != "" ? { MOYSKLAD_BASE_URL = var.moysklad_base_url } : {},
    var.pro_key != "" ? { FINCONTEXT_PRO_KEY = var.pro_key } : {},
  )
}

resource "aws_dynamodb_table" "leads" {
  name         = var.leads_table
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "id"

  attribute {
    name = "id"
    type = "S"
  }
}

resource "aws_dynamodb_table" "visits" {
  name         = var.visits_table
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "id"

  attribute {
    name = "id"
    type = "S"
  }
}

resource "aws_dynamodb_table" "orders" {
  name         = var.orders_table
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "id"

  attribute {
    name = "id"
    type = "S"
  }
}

resource "aws_dynamodb_table" "tickets" {
  name         = var.support_table
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "id"

  attribute {
    name = "id"
    type = "S"
  }
}

data "aws_iam_policy_document" "lambda_assume" {
  statement {
    actions = ["sts:AssumeRole"]

    principals {
      type        = "Service"
      identifiers = ["lambda.amazonaws.com"]
    }
  }
}

resource "aws_iam_role" "lambda" {
  name               = "${var.function_name}-lambda"
  assume_role_policy = data.aws_iam_policy_document.lambda_assume.json
}

resource "aws_iam_role_policy_attachment" "lambda_basic" {
  role       = aws_iam_role.lambda.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
}

resource "aws_iam_user" "docdb" {
  name = "${var.function_name}-docdb"
}

data "aws_iam_policy_document" "docdb" {
  statement {
    sid       = "DocumentTables"
    actions   = ["dynamodb:GetItem", "dynamodb:PutItem", "dynamodb:Scan"]
    resources = local.table_arns
  }

  dynamic "statement" {
    for_each = var.lead_notify_from != "" ? [var.lead_notify_from] : []

    content {
      sid       = "SendLicenseEmail"
      actions   = ["ses:SendEmail"]
      resources = ["*"]

      condition {
        test     = "StringEquals"
        variable = "ses:FromAddress"
        values   = [statement.value]
      }
    }
  }
}

resource "aws_iam_user_policy" "docdb" {
  name   = "${var.function_name}-docdb"
  user   = aws_iam_user.docdb.name
  policy = data.aws_iam_policy_document.docdb.json
}

resource "aws_iam_access_key" "docdb" {
  user = aws_iam_user.docdb.name
}

resource "aws_lambda_function" "mcp" {
  function_name    = var.function_name
  description      = "FinContext MCP streamable-HTTP JSON-RPC endpoint."
  role             = aws_iam_role.lambda.arn
  runtime          = var.runtime
  handler          = "index.handler"
  filename         = "${path.module}/${var.mcp_zip_path}"
  source_code_hash = filebase64sha256("${path.module}/${var.mcp_zip_path}")
  memory_size      = var.function_memory
  timeout          = var.function_timeout

  environment {
    variables = local.mcp_environment
  }

  depends_on = [aws_iam_role_policy_attachment.lambda_basic]
}

resource "aws_lambda_function" "sync" {
  function_name    = "${var.function_name}-sync"
  description      = "FinContext incremental sync: refresh statements and payments, recompute positions."
  role             = aws_iam_role.lambda.arn
  runtime          = var.runtime
  handler          = "index.handler"
  filename         = "${path.module}/${var.sync_zip_path}"
  source_code_hash = filebase64sha256("${path.module}/${var.sync_zip_path}")
  memory_size      = var.function_memory
  timeout          = var.function_timeout

  environment {
    variables = local.sync_environment
  }

  depends_on = [aws_iam_role_policy_attachment.lambda_basic]
}

resource "aws_api_gateway_rest_api" "mcp" {
  name               = "${var.function_name}-gw"
  description        = "FinContext MCP public HTTP endpoint."
  binary_media_types = ["image/png", "font/woff2"]

  endpoint_configuration {
    types = ["REGIONAL"]
  }
}

resource "aws_api_gateway_resource" "proxy" {
  rest_api_id = aws_api_gateway_rest_api.mcp.id
  parent_id   = aws_api_gateway_rest_api.mcp.root_resource_id
  path_part   = "{proxy+}"
}

resource "aws_api_gateway_method" "root" {
  rest_api_id   = aws_api_gateway_rest_api.mcp.id
  resource_id   = aws_api_gateway_rest_api.mcp.root_resource_id
  http_method   = "ANY"
  authorization = "NONE"
}

resource "aws_api_gateway_method" "proxy" {
  rest_api_id   = aws_api_gateway_rest_api.mcp.id
  resource_id   = aws_api_gateway_resource.proxy.id
  http_method   = "ANY"
  authorization = "NONE"
}

resource "aws_api_gateway_integration" "root" {
  rest_api_id             = aws_api_gateway_rest_api.mcp.id
  resource_id             = aws_api_gateway_rest_api.mcp.root_resource_id
  http_method             = aws_api_gateway_method.root.http_method
  integration_http_method = "POST"
  type                    = "AWS_PROXY"
  uri                     = aws_lambda_function.mcp.invoke_arn
  timeout_milliseconds    = 29000
}

resource "aws_api_gateway_integration" "proxy" {
  rest_api_id             = aws_api_gateway_rest_api.mcp.id
  resource_id             = aws_api_gateway_resource.proxy.id
  http_method             = aws_api_gateway_method.proxy.http_method
  integration_http_method = "POST"
  type                    = "AWS_PROXY"
  uri                     = aws_lambda_function.mcp.invoke_arn
  timeout_milliseconds    = 29000
}

resource "aws_lambda_permission" "api_gateway" {
  statement_id  = "AllowExecutionFromApiGateway"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.mcp.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_api_gateway_rest_api.mcp.execution_arn}/*/*"
}

resource "aws_api_gateway_deployment" "mcp" {
  rest_api_id = aws_api_gateway_rest_api.mcp.id

  triggers = {
    redeployment = sha1(jsonencode([
      aws_api_gateway_resource.proxy.id,
      aws_api_gateway_method.root.id,
      aws_api_gateway_method.proxy.id,
      aws_api_gateway_integration.root.id,
      aws_api_gateway_integration.proxy.id,
    ]))
  }

  lifecycle {
    create_before_destroy = true
  }

  depends_on = [
    aws_api_gateway_integration.root,
    aws_api_gateway_integration.proxy,
  ]
}

resource "aws_api_gateway_stage" "mcp" {
  rest_api_id   = aws_api_gateway_rest_api.mcp.id
  deployment_id = aws_api_gateway_deployment.mcp.id
  stage_name    = var.stage_name
}

resource "aws_cloudwatch_event_rule" "sync_timer" {
  name                = "${var.function_name}-sync-timer"
  description         = "Runs the incremental sync on a schedule."
  schedule_expression = "cron(${var.sync_cron})"
}

resource "aws_cloudwatch_event_target" "sync_timer" {
  rule = aws_cloudwatch_event_rule.sync_timer.name
  arn  = aws_lambda_function.sync.arn
}

resource "aws_lambda_permission" "sync_timer" {
  statement_id  = "AllowSyncTimer"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.sync.function_name
  principal     = "events.amazonaws.com"
  source_arn    = aws_cloudwatch_event_rule.sync_timer.arn
}

resource "aws_cloudwatch_event_rule" "crypto_timer" {
  name                = "${var.function_name}-crypto-timer"
  description         = "Confirms pending USDT checkout orders on a schedule."
  schedule_expression = "cron(0/5 * * * ? *)"
}

resource "aws_cloudwatch_event_target" "crypto_timer" {
  rule  = aws_cloudwatch_event_rule.crypto_timer.name
  arn   = aws_lambda_function.mcp.arn
  input = jsonencode({ messages = ["scheduled"] })
}

resource "aws_lambda_permission" "crypto_timer" {
  statement_id  = "AllowCryptoTimer"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.mcp.function_name
  principal     = "events.amazonaws.com"
  source_arn    = aws_cloudwatch_event_rule.crypto_timer.arn
}
