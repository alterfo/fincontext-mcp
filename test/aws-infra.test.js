'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { handler } = require('../functions/mcp/index');

const AWS_INFRA = path.join(__dirname, '..', 'infra', 'aws');
const TF_FILES = ['versions.tf', 'variables.tf', 'main.tf', 'outputs.tf'];

function read(name) {
  return fs.readFileSync(path.join(AWS_INFRA, name), 'utf8');
}

function stripComments(hcl) {
  return hcl
    .split('\n')
    .map((line) => line.replace(/#.*$/, '').replace(/\/\/.*$/, ''))
    .join('\n');
}

function countChar(str, ch) {
  return str.split(ch).length - 1;
}

function block(body, marker) {
  const start = body.indexOf(marker);
  expect(start).toBeGreaterThan(-1);
  let depth = 0;
  let opened = false;
  for (let i = start + marker.length - 1; i < body.length; i += 1) {
    if (body[i] === '{') {
      depth += 1;
      opened = true;
    }
    if (body[i] === '}') depth -= 1;
    if (opened && depth === 0) return body.slice(start, i + 1);
  }
  throw new Error(`unclosed block: ${marker}`);
}

describe('AWS Terraform module — structure', () => {
  test('all expected files exist', () => {
    for (const f of [...TF_FILES, 'terraform.tfvars.example', '.terraform.lock.hcl']) {
      expect(fs.existsSync(path.join(AWS_INFRA, f))).toBe(true);
    }
  });

  test('every .tf file has balanced braces', () => {
    for (const f of TF_FILES) {
      const body = stripComments(read(f));
      expect(countChar(body, '{')).toBe(countChar(body, '}'));
    }
  });

  test('provider and versions are pinned to AWS', () => {
    const v = read('versions.tf');
    expect(v).toMatch(/required_version\s*=\s*">= 1\.5\.0"/);
    expect(v).toMatch(/source\s*=\s*"hashicorp\/aws"/);
    expect(v).toMatch(/version\s*=\s*"~> 5\.0"/);
    expect(v).toMatch(/provider\s+"aws"/);
    expect(v).toContain('default_tags');
  });

  test('the module contains no Yandex Cloud resources or providers', () => {
    for (const f of TF_FILES) {
      const body = stripComments(read(f));
      expect(body).not.toMatch(/yandex_|yandex-cloud\/yandex|provider\s+"yandex"/);
    }
  });

  test('terraform.tfvars is kept out of git', () => {
    const ignore = fs.readFileSync(path.join(__dirname, '..', '.gitignore'), 'utf8');
    expect(ignore).toMatch(/^infra\/aws\/terraform\.tfvars$/m);
  });
});

describe('AWS Terraform module — resources', () => {
  const main = read('main.tf');

  const REQUIRED_RESOURCES = [
    ['aws_dynamodb_table', 'leads'],
    ['aws_dynamodb_table', 'visits'],
    ['aws_dynamodb_table', 'orders'],
    ['aws_dynamodb_table', 'tickets'],
    ['aws_iam_role', 'lambda'],
    ['aws_iam_role_policy_attachment', 'lambda_basic'],
    ['aws_iam_user', 'docdb'],
    ['aws_iam_user_policy', 'docdb'],
    ['aws_iam_access_key', 'docdb'],
    ['aws_lambda_function', 'mcp'],
    ['aws_lambda_function', 'sync'],
    ['aws_api_gateway_rest_api', 'mcp'],
    ['aws_api_gateway_resource', 'proxy'],
    ['aws_api_gateway_method', 'root'],
    ['aws_api_gateway_method', 'proxy'],
    ['aws_api_gateway_integration', 'root'],
    ['aws_api_gateway_integration', 'proxy'],
    ['aws_api_gateway_deployment', 'mcp'],
    ['aws_api_gateway_stage', 'mcp'],
    ['aws_lambda_permission', 'api_gateway'],
    ['aws_lambda_permission', 'sync_timer'],
    ['aws_lambda_permission', 'crypto_timer'],
    ['aws_cloudwatch_event_rule', 'sync_timer'],
    ['aws_cloudwatch_event_rule', 'crypto_timer'],
    ['aws_cloudwatch_event_target', 'sync_timer'],
    ['aws_cloudwatch_event_target', 'crypto_timer'],
  ];

  test.each(REQUIRED_RESOURCES)('declares resource %s.%s', (type, name) => {
    expect(main).toMatch(new RegExp(`resource\\s+"${type}"\\s+"${name}"\\s*{`));
  });

  test('the four document tables use on-demand billing and string ids', () => {
    const tables = main.match(/resource\s+"aws_dynamodb_table"/g) || [];
    expect(tables).toHaveLength(4);
    expect(main.match(/billing_mode\s*=\s*"PAY_PER_REQUEST"/g)).toHaveLength(4);
    expect(main.match(/hash_key\s*=\s*"id"/g)).toHaveLength(4);
    expect(main.match(/attribute\s*\{\s*name\s*=\s*"id"\s*type\s*=\s*"S"\s*\}/g)).toHaveLength(4);
  });

  test('both Lambdas share one execution role and the basic logging policy', () => {
    expect(main.match(/role\s*=\s*aws_iam_role\.lambda\.arn/g)).toHaveLength(2);
    expect(main).toMatch(/policy_arn\s*=\s*"arn:aws:iam::aws:policy\/service-role\/AWSLambdaBasicExecutionRole"/);
    expect(main).not.toMatch(/resource\s+"aws_iam_role_policy"\s+"lambda"/);
  });

  test('the Document API user has only the three DynamoDB actions on its four tables', () => {
    const document = block(main, 'data "aws_iam_policy_document" "docdb" {');
    expect(document).toContain('actions   = ["dynamodb:GetItem", "dynamodb:PutItem", "dynamodb:Scan"]');
    expect(document).toContain('resources = local.table_arns');
    expect(document).not.toMatch(/dynamodb:\*/);
    expect(document).not.toMatch(/dynamodb:(Delete|Update|Batch|Query)/);
    expect(document).toContain('actions   = ["ses:SendEmail"]');
    expect(document).toContain('variable = "ses:FromAddress"');
    expect(document).toContain('values   = [statement.value]');
    const userPolicy = block(main, 'resource "aws_iam_user_policy" "docdb" {');
    expect(userPolicy).toContain('user   = aws_iam_user.docdb.name');
    expect(main).not.toMatch(/resource\s+"aws_iam_user_policy_attachment"/);
  });

  test('Lambda environment uses the document API endpoints and static key pair', () => {
    expect(main).toContain('docdb_endpoint = "https://dynamodb.${var.aws_region}.amazonaws.com"');
    expect(main).toContain('LEADS_YDB_DOCAPI     = local.docdb_endpoint');
    expect(main).toContain('VISITS_YDB_DOCAPI    = local.docdb_endpoint');
    expect(main).toContain('ORDERS_YDB_DOCAPI    = local.docdb_endpoint');
    expect(main).toContain('SUPPORT_YDB_DOCAPI   = local.docdb_endpoint');
    expect(main).toContain('YC_REGION            = var.aws_region');
    expect(main).toContain('YC_STATIC_KEY_ID     = aws_iam_access_key.docdb.id');
    expect(main).toContain('YC_STATIC_KEY_SECRET = aws_iam_access_key.docdb.secret');
    expect(main).toContain('POSTBOX_ENDPOINT     = local.ses_endpoint');
    expect(main).toContain('PUBLIC_BASE_URL      = local.public_base_url');
  });

  test('the sync Lambda receives connector tokens and optional endpoints', () => {
    expect(main).toContain('TOCHKA_BASE_URL        = var.tochka_base_url');
    expect(main).toContain('LOCKBOX_TOCHKA_TOKEN   = var.tochka_token');
    expect(main).toContain('LOCKBOX_MOYSKLAD_TOKEN = var.moysklad_token');
    expect(main).toContain('MOYSKLAD_BASE_URL = var.moysklad_base_url');
    expect(main).toContain('{ FINCONTEXT_PRO_KEY = var.pro_key }');
  });

  test('the MCP Lambda receives billing, payment, and delivery configuration', () => {
    const envStart = main.indexOf('mcp_environment = merge(');
    const envEnd = main.indexOf('sync_environment = merge(', envStart);
    expect(envStart).toBeGreaterThan(-1);
    expect(envEnd).toBeGreaterThan(envStart);
    const environment = main.slice(envStart, envEnd);
    for (const key of [
      'LICENSE_PRICE',
      'LICENSE_DAYS',
      'LICENSE_MONTHLY_PRICE',
      'LICENSE_MONTHLY_DAYS',
      'LICENSE_TRIAL_PRICE',
      'LICENSE_TRIAL_DAYS',
      'VISITS_TOKEN',
      'YOOKASSA_SHOP_ID',
      'YOOKASSA_SECRET_KEY',
      'LICENSE_PRIVATE_KEY = base64encode(var.license_private_key)',
      'CRYPTO_USDT_ADDRESS',
      'CRYPTO_TRONGRID_API_KEY',
      'FINCONTEXT_PRO_KEY',
      'LEAD_NOTIFY_FROM',
      'LEAD_NOTIFY_TO',
      'LEAD_NOTIFY_TO_PDMM',
    ]) {
      expect(environment).toContain(key);
    }
  });

  test('the REST API proxies every method at / and every path through AWS_PROXY', () => {
    expect(main).toMatch(/resource\s+"aws_api_gateway_resource"\s+"proxy"\s*{[^}]*path_part\s*=\s*"\{proxy\+\}"/s);
    expect(main.match(/http_method\s*=\s*"ANY"/g)).toHaveLength(2);
    expect(main.match(/authorization\s*=\s*"NONE"/g)).toHaveLength(2);
    expect(main.match(/type\s*=\s*"AWS_PROXY"/g)).toHaveLength(2);
    expect(main.match(/integration_http_method\s*=\s*"POST"/g)).toHaveLength(2);
    expect(main.match(/uri\s*=\s*aws_lambda_function\.mcp\.invoke_arn/g)).toHaveLength(2);
    expect(main).toContain('binary_media_types = ["image/png", "font/woff2"]');
    expect(main).toContain('source_arn    = "${aws_api_gateway_rest_api.mcp.execution_arn}/*/*"');
  });

  test('the API stage is deployed after both integrations', () => {
    const deployment = block(main, 'resource "aws_api_gateway_deployment" "mcp" {');
    expect(deployment).toContain('triggers =');
    expect(deployment).toContain('create_before_destroy = true');
    expect(deployment).toContain('aws_api_gateway_integration.root');
    expect(deployment).toContain('aws_api_gateway_integration.proxy');
    const stage = block(main, 'resource "aws_api_gateway_stage" "mcp" {');
    expect(stage).toContain('stage_name    = var.stage_name');
    expect(stage).toContain('deployment_id = aws_api_gateway_deployment.mcp.id');
  });

  test('EventBridge runs sync every minute and the MCP crypto timer with a messages payload', () => {
    expect(main).toContain('schedule_expression = "cron(${var.sync_cron})"');
    expect(main).toContain('schedule_expression = "cron(0/5 * * * ? *)"');
    expect(main).toContain('input = jsonencode({ messages = ["scheduled"] })');
    expect(main).toContain('arn  = aws_lambda_function.sync.arn');
    expect(main).toContain('arn   = aws_lambda_function.mcp.arn');
  });
});

describe('AWS Terraform module — referential integrity', () => {
  const varsBody = read('variables.tf');
  const declaredVars = new Set([...varsBody.matchAll(/variable\s+"([^"]+)"/g)].map((m) => m[1]));

  test('every var.X referenced in main/outputs is declared', () => {
    const referenced = new Set();
    for (const f of ['main.tf', 'outputs.tf']) {
      for (const m of stripComments(read(f)).matchAll(/var\.([a-zA-Z0-9_]+)/g)) referenced.add(m[1]);
    }
    for (const name of referenced) expect(declaredVars.has(name)).toBe(true);
  });

  test('secret-bearing variables are marked sensitive', () => {
    for (const name of [
      'pro_key',
      'tochka_token',
      'moysklad_token',
      'visits_token',
      'yookassa_secret_key',
      'license_private_key',
      'crypto_trongrid_api_key',
    ]) {
      expect(varsBody).toMatch(new RegExp(`variable\\s+"${name}"\\s*\\{[^}]*sensitive\\s*=\\s*true`, 's'));
    }
  });

  test('outputs expose the endpoint, functions, tables, and secret helpers', () => {
    const outputs = read('outputs.tf');
    for (const name of [
      'mcp_endpoint',
      'api_gateway_url',
      'rest_api_id',
      'mcp_function_name',
      'sync_function_name',
      'dynamodb_tables',
      'docdb_access_key_id',
      'visits_stats_url',
    ]) {
      expect(outputs).toMatch(new RegExp(`output\\s+"${name}"`));
    }
    expect(outputs).toContain('value       = "${local.public_base_url}/mcp"');
    expect(block(outputs, 'output "docdb_access_key_id" {')).toContain('sensitive   = true');
    expect(block(outputs, 'output "visits_stats_url" {')).toContain('sensitive   = true');
  });
});

describe('AWS API Gateway proxy event compatibility', () => {
  const requestContext = {
    domainName: 'abc123.execute-api.us-east-1.amazonaws.com',
    stage: 'prod',
    httpMethod: 'POST',
  };

  test('GET / from the root resource returns the landing page', async () => {
    const res = await handler({
      resource: '/',
      path: '/',
      httpMethod: 'GET',
      headers: { Host: 'abc123.execute-api.us-east-1.amazonaws.com' },
      queryStringParameters: null,
      requestContext: { ...requestContext, httpMethod: 'GET' },
      body: null,
      isBase64Encoded: false,
    });
    expect(res.statusCode).toBe(200);
    expect(res.headers['Content-Type']).toContain('text/html');
    expect(res.body).toContain('FinContext');
  });

  test('base64-encoded POST /mcp initialize reaches the JSON-RPC handler', async () => {
    const rpc = { jsonrpc: '2.0', id: 1, method: 'initialize', params: {} };
    const res = await handler({
      resource: '/{proxy+}',
      path: '/mcp',
      httpMethod: 'POST',
      headers: { 'Content-Type': 'application/json', Host: 'abc123.execute-api.us-east-1.amazonaws.com' },
      queryStringParameters: null,
      requestContext,
      body: Buffer.from(JSON.stringify(rpc)).toString('base64'),
      isBase64Encoded: true,
    });
    expect(res.statusCode).toBe(200);
    expect(res.headers['Content-Type']).toBe('application/json');
    const body = JSON.parse(res.body);
    expect(body.result.serverInfo.name).toBe('fincontext-mcp');
  });

  test('queryStringParameters reaches the query parser for public pages', async () => {
    const res = await handler({
      resource: '/{proxy+}',
      path: '/buy',
      httpMethod: 'GET',
      headers: { Host: 'abc123.execute-api.us-east-1.amazonaws.com' },
      queryStringParameters: { plan: 'trial' },
      requestContext: { ...requestContext, httpMethod: 'GET' },
      body: null,
      isBase64Encoded: false,
    });
    expect(res.statusCode).toBe(200);
    expect(res.body).toContain('<input type="hidden" id="plan" value="trial">');
  });

  test('OPTIONS preflight is answered through the ANY method integration', async () => {
    const res = await handler({
      resource: '/{proxy+}',
      path: '/mcp',
      httpMethod: 'OPTIONS',
      headers: { Host: 'abc123.execute-api.us-east-1.amazonaws.com' },
      queryStringParameters: null,
      requestContext: { ...requestContext, httpMethod: 'OPTIONS' },
      body: null,
      isBase64Encoded: false,
    });
    expect(res.statusCode).toBe(204);
    expect(res.headers['Access-Control-Allow-Origin']).toBe('*');
  });
});

describe('AWS Terraform module — terraform CLI (optional)', () => {
  function hasTerraform() {
    try {
      execFileSync('terraform', ['version'], { stdio: 'ignore' });
      return true;
    } catch (_e) {
      return false;
    }
  }

  const maybe = hasTerraform() ? test : test.skip;

  maybe('terraform validate passes', () => {
    execFileSync('terraform', ['init', '-backend=false', '-input=false'], { cwd: AWS_INFRA, stdio: 'ignore' });
    execFileSync('terraform', ['validate'], { cwd: AWS_INFRA, stdio: 'ignore' });
  });
});
