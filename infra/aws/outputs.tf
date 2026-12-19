output "mcp_endpoint" {
  description = "Full MCP endpoint URL for the client's MCP configuration."
  value       = "${local.public_base_url}/mcp"
}

output "api_gateway_url" {
  description = "Public base URL of the deployed HTTP API."
  value       = local.public_base_url
}

output "rest_api_id" {
  description = "Id of the API Gateway REST API."
  value       = aws_api_gateway_rest_api.mcp.id
}

output "mcp_function_name" {
  description = "Name of the MCP Lambda function."
  value       = aws_lambda_function.mcp.function_name
}

output "sync_function_name" {
  description = "Name of the timer-triggered sync Lambda function."
  value       = aws_lambda_function.sync.function_name
}

output "dynamodb_tables" {
  description = "DynamoDB table names used for leads, visits, orders, and support tickets."
  value = {
    leads   = aws_dynamodb_table.leads.name
    visits  = aws_dynamodb_table.visits.name
    orders  = aws_dynamodb_table.orders.name
    tickets = aws_dynamodb_table.tickets.name
  }
}

output "docdb_access_key_id" {
  description = "Access key id for the least-privilege Document API IAM user."
  value       = aws_iam_access_key.docdb.id
  sensitive   = true
}

output "visits_stats_url" {
  description = "Token-protected JSON endpoint with first-party visit statistics."
  value       = "${local.public_base_url}/stats?token=${var.visits_token}&days=30"
  sensitive   = true
}
