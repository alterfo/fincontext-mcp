'use strict';

const https = require('https');
const { signLicense, KNOWN_MODULES } = require('./license');
const { signRequest } = require('./sigv4');

const DEFAULT_PRICE = '49000.00';
const DEFAULT_DAYS = 365;
const DEFAULT_MONTHLY_PRICE = '5900.00';
const DEFAULT_MONTHLY_DAYS = 30;
const DEFAULT_TRIAL_PRICE = '1900.00';
const DEFAULT_TRIAL_DAYS = 14;

function decodePrivateKey(raw) {
  if (!raw) return '';
  if (raw.includes('BEGIN PRIVATE KEY')) return raw;
  return Buffer.from(raw, 'base64').toString('utf8');
}

function billingConfig(env = process.env) {
  return {
    shopId: env.YOOKASSA_SHOP_ID || '',
    secret: env.YOOKASSA_SECRET_KEY || '',
    apiBase: env.YOOKASSA_API_BASE || 'https://api.yookassa.ru',
    price: env.LICENSE_PRICE || DEFAULT_PRICE,
    days: Number(env.LICENSE_DAYS) > 0 ? Number(env.LICENSE_DAYS) : DEFAULT_DAYS,
    monthlyPrice: env.LICENSE_MONTHLY_PRICE || DEFAULT_MONTHLY_PRICE,
    monthlyDays: Number(env.LICENSE_MONTHLY_DAYS) > 0 ? Number(env.LICENSE_MONTHLY_DAYS) : DEFAULT_MONTHLY_DAYS,
    trialPrice: env.LICENSE_TRIAL_PRICE || DEFAULT_TRIAL_PRICE,
    trialDays: Number(env.LICENSE_TRIAL_DAYS) > 0 ? Number(env.LICENSE_TRIAL_DAYS) : DEFAULT_TRIAL_DAYS,
    privateKey: decodePrivateKey(env.LICENSE_PRIVATE_KEY || ''),
    publicBaseUrl: (env.PUBLIC_BASE_URL || '').replace(/\/+$/, ''),
    keyId: env.YC_STATIC_KEY_ID || '',
    secretKey: env.YC_STATIC_KEY_SECRET || '',
    region: env.YC_REGION || 'ru-central1',
    ydbEndpoint: env.ORDERS_YDB_DOCAPI || env.LEADS_YDB_DOCAPI || '',
    ordersTable: env.ORDERS_TABLE || 'orders',
  };
}

function normalizePlan(value) {
  return value === 'monthly' || value === 'trial' ? value : 'annual';
}

function planFor(plan, cfg) {
  if (normalizePlan(plan) === 'monthly') {
    return { plan: 'monthly', price: cfg.monthlyPrice, days: cfg.monthlyDays };
  }
  if (normalizePlan(plan) === 'trial') {
    return { plan: 'trial', price: cfg.trialPrice, days: cfg.trialDays };
  }
  return { plan: 'annual', price: cfg.price, days: cfg.days };
}

function isBillingConfigured(cfg) {
  return Boolean(cfg.shopId && cfg.secret);
}

function httpsJson(method, url, headers, body) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const payload = body === undefined ? null : JSON.stringify(body);
    const req = https.request(
      {
        method,
        hostname: u.hostname,
        port: u.port || 443,
        path: u.pathname + u.search,
        headers: { ...headers, ...(payload ? { 'content-length': Buffer.byteLength(payload) } : {}) },
      },
      (res) => {
        let data = '';
        res.on('data', (c) => (data += c));
        res.on('end', () => {
          let json = null;
          try {
            json = data ? JSON.parse(data) : null;
          } catch (_err) {
            json = null;
          }
          resolve({ status: res.statusCode, body: data, json });
        });
      }
    );
    req.on('error', reject);
    req.setTimeout(15000, () => req.destroy(new Error('timeout')));
    if (payload) req.write(payload);
    req.end();
  });
}

function authHeader(cfg) {
  return 'Basic ' + Buffer.from(`${cfg.shopId}:${cfg.secret}`).toString('base64');
}

async function createPayment(cfg, order) {
  if (!isBillingConfigured(cfg)) throw new Error('yookassa_not_configured');
  const returnUrl = `${cfg.publicBaseUrl}/license?order=${order.id}`;
  const term = order.plan === 'monthly' ? '1 месяц' : order.plan === 'trial' ? `${order.days} дней` : '12 месяцев';
  const payload = {
    amount: { value: order.amount, currency: 'RUB' },
    capture: true,
    confirmation: { type: 'redirect', return_url: returnUrl },
    description: `FinContext MCP Pro — лицензия на ${term}`,
    metadata: { order_id: order.id },
  };
  const res = await httpsJson(
    'POST',
    `${cfg.apiBase}/v3/payments`,
    { Authorization: authHeader(cfg), 'Idempotence-Key': order.id, 'Content-Type': 'application/json' },
    payload
  );
  if (res.status < 200 || res.status >= 300 || !res.json) {
    throw new Error(`yookassa ${res.status}: ${res.body.slice(0, 200)}`);
  }
  return {
    paymentId: res.json.id,
    status: res.json.status,
    confirmationUrl: res.json.confirmation && res.json.confirmation.confirmation_url,
  };
}

async function fetchPayment(cfg, paymentId) {
  const res = await httpsJson('GET', `${cfg.apiBase}/v3/payments/${encodeURIComponent(paymentId)}`, {
    Authorization: authHeader(cfg),
  });
  if (res.status < 200 || res.status >= 300 || !res.json) {
    throw new Error(`yookassa ${res.status}: ${res.body.slice(0, 200)}`);
  }
  return res.json;
}

function licenseFor(order, cfg, now = new Date(), baseTime = now) {
  const start = baseTime instanceof Date && baseTime.getTime() > now.getTime() ? baseTime : now;
  const days = Number(order.days) > 0 ? Number(order.days) : cfg.days;
  const exp = Math.floor(start.getTime() / 1000) + days * 86400;
  const payload = { sub: order.email, plan: 'pro', modules: KNOWN_MODULES.slice(), exp };
  return signLicense(payload, cfg.privateKey);
}

function ydbRequest(cfg, target, payload, now) {
  const body = JSON.stringify(payload);
  const signed = signRequest({
    method: 'POST',
    url: cfg.ydbEndpoint,
    service: 'dynamodb',
    region: cfg.region,
    accessKeyId: cfg.keyId,
    secretAccessKey: cfg.secretKey,
    headers: { 'content-type': 'application/x-amz-json-1.0', 'x-amz-target': `DynamoDB_20120810.${target}` },
    body,
    now,
  });
  return { headers: signed.headers, body };
}

function orderItem(order) {
  const item = {};
  const fields = [
    'id',
    'email',
    'status',
    'payment_id',
    'license',
    'created_at',
    'paid_at',
    'license_email_sent_at',
    'renewal_reminder_sent_at',
    'renewal_of',
    'amount',
    'method',
    'amount_usdt',
    'plan',
    'days',
  ];
  for (const field of fields) item[field] = { S: String(order[field] || '') };
  return item;
}

async function saveOrder(cfg, order, now = new Date()) {
  const req = ydbRequest(cfg, 'PutItem', { TableName: cfg.ordersTable, Item: orderItem(order) }, now);
  const res = await httpsJson('POST', cfg.ydbEndpoint, req.headers, JSON.parse(req.body));
  if (res.status < 200 || res.status >= 300) {
    throw new Error(`ydb ${res.status}: ${res.body.slice(0, 200)}`);
  }
  return true;
}

function decodeItem(item) {
  const out = {};
  for (const [key, value] of Object.entries(item || {})) out[key] = value && value.S ? value.S : '';
  return out;
}

async function loadOrder(cfg, id, now = new Date()) {
  const req = ydbRequest(cfg, 'GetItem', { TableName: cfg.ordersTable, Key: { id: { S: id } } }, now);
  const res = await httpsJson('POST', cfg.ydbEndpoint, req.headers, JSON.parse(req.body));
  if (res.status < 200 || res.status >= 300) {
    throw new Error(`ydb ${res.status}: ${res.body.slice(0, 200)}`);
  }
  if (!res.json || !res.json.Item) return null;
  return decodeItem(res.json.Item);
}

async function scanOrders(cfg, now = new Date()) {
  const rows = [];
  let startKey = null;
  for (let page = 0; page < 50; page += 1) {
    const payload = { TableName: cfg.ordersTable };
    if (startKey) payload.ExclusiveStartKey = startKey;
    const req = ydbRequest(cfg, 'Scan', payload, now);
    const res = await httpsJson('POST', cfg.ydbEndpoint, req.headers, JSON.parse(req.body));
    if (res.status < 200 || res.status >= 300) throw new Error(`ydb ${res.status}: ${res.body.slice(0, 200)}`);
    for (const item of (res.json && res.json.Items) || []) rows.push(decodeItem(item));
    startKey = (res.json && res.json.LastEvaluatedKey) || null;
    if (!startKey) break;
  }
  return rows;
}

function ordersStoreConfigured(cfg) {
  return Boolean(cfg.keyId && cfg.secretKey && cfg.ydbEndpoint);
}

module.exports = {
  billingConfig,
  isBillingConfigured,
  ordersStoreConfigured,
  normalizePlan,
  planFor,
  createPayment,
  fetchPayment,
  licenseFor,
  saveOrder,
  loadOrder,
  scanOrders,
  orderItem,
  decodeItem,
  httpsJson,
};
