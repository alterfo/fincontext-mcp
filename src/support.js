'use strict';

const crypto = require('crypto');
const https = require('https');
const { ydbRequest, decodeItems } = require('./visits');
const { leadsConfig, sendPostboxEmail } = require('./leads');

const DEFAULT_TABLE = 'tickets';
const MAX_MESSAGE = 4000;
const MAX_PAGES = 50;

function supportConfig(env = process.env) {
  return {
    keyId: env.YC_STATIC_KEY_ID || '',
    secret: env.YC_STATIC_KEY_SECRET || '',
    region: env.YC_REGION || 'ru-central1',
    endpoint: env.SUPPORT_YDB_DOCAPI || env.LEADS_YDB_DOCAPI || '',
    table: env.SUPPORT_TABLE || DEFAULT_TABLE,
    token: env.VISITS_TOKEN || '',
  };
}

function supportConfigured(cfg) {
  return Boolean(cfg.keyId && cfg.secret && cfg.endpoint);
}

function clean(value, max) {
  return String(value == null ? '' : value).replace(/\s+/g, ' ').trim().slice(0, max);
}

function normalizeTicket(input, now = new Date()) {
  return {
    id: crypto.randomUUID(),
    created_at: now.toISOString(),
    email: clean(input && input.email, 254).toLowerCase(),
    message: String((input && input.message) || '').trim().slice(0, MAX_MESSAGE),
    status: 'new',
    answer: '',
    answered_at: '',
  };
}

function ticketItem(ticket) {
  const item = {};
  for (const key of ['id', 'created_at', 'email', 'message', 'status', 'answer', 'answered_at']) {
    item[key] = { S: String(ticket[key] || '') };
  }
  return item;
}

function httpsPost(url, headers, body, timeoutMs = 10000) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const req = https.request(
      {
        method: 'POST',
        hostname: u.hostname,
        port: u.port || 443,
        path: u.pathname + u.search,
        headers: { ...headers, 'content-length': Buffer.byteLength(body) },
      },
      (res) => {
        let data = '';
        res.on('data', (c) => (data += c));
        res.on('end', () => resolve({ status: res.statusCode, body: data }));
      }
    );
    req.on('error', reject);
    req.setTimeout(timeoutMs, () => req.destroy(new Error('timeout')));
    req.write(body);
    req.end();
  });
}

async function storeTicket(ticket, cfg, now = new Date()) {
  const req = ydbRequest(cfg, 'PutItem', { TableName: cfg.table, Item: ticketItem(ticket) }, now);
  const res = await httpsPost(cfg.endpoint, req.headers, req.body);
  if (res.status < 200 || res.status >= 300) {
    throw new Error(`ydb ${res.status}: ${res.body.slice(0, 200)}`);
  }
  return { stored: true };
}

async function loadTicket(id, env = process.env, now = new Date()) {
  const cfg = supportConfig(env);
  if (!supportConfigured(cfg)) return null;
  const req = ydbRequest(cfg, 'GetItem', { TableName: cfg.table, Key: { id: { S: id } } }, now);
  const res = await httpsPost(cfg.endpoint, req.headers, req.body);
  if (res.status < 200 || res.status >= 300) {
    throw new Error(`ydb ${res.status}: ${res.body.slice(0, 200)}`);
  }
  const parsed = JSON.parse(res.body);
  if (!parsed.Item) return null;
  return decodeItems([parsed.Item])[0] || null;
}

async function recordTicket(input, env = process.env, now = new Date()) {
  const cfg = supportConfig(env);
  if (!supportConfigured(cfg)) return { stored: false, reason: 'ydb_not_configured' };
  const ticket = normalizeTicket(input, now);
  await storeTicket(ticket, cfg, now);
  return { stored: true, ticket };
}

function supportNotificationMessage(ticket, baseUrl = '') {
  const base = String(baseUrl || '').replace(/\/+$/, '');
  const lines = [
    'Новое обращение в поддержку FinContext MCP.',
    '',
    `Номер: ${ticket.id}`,
    `Email: ${ticket.email}`,
    `Время: ${ticket.created_at}`,
  ];
  if (base) lines.push(`Открыть: ${base}/support?ticket=${encodeURIComponent(ticket.id)}`);
  lines.push('', 'Сообщение:', ticket.message);
  return { subject: `Новое обращение в поддержку: ${ticket.email}`, text: lines.join('\n') };
}

async function notifySupportTicket(ticket, env = process.env, now = new Date()) {
  const cfg = leadsConfig(env);
  if (!cfg.keyId || !cfg.secret || !cfg.from || !cfg.to) {
    return { notified: false, reason: 'email_not_configured' };
  }
  const message = supportNotificationMessage(ticket, env.PUBLIC_BASE_URL || '');
  const result = await sendPostboxEmail(cfg.to, message.subject, message.text, cfg, now);
  return result.sent ? { notified: true } : { notified: false, reason: result.reason || 'not_sent' };
}

async function scanTickets(env = process.env, now = new Date()) {
  const cfg = supportConfig(env);
  if (!supportConfigured(cfg)) return { configured: false, rows: [] };
  const rows = [];
  let startKey = null;
  for (let page = 0; page < MAX_PAGES; page += 1) {
    const payload = { TableName: cfg.table };
    if (startKey) payload.ExclusiveStartKey = startKey;
    const req = ydbRequest(cfg, 'Scan', payload, now);
    const res = await httpsPost(cfg.endpoint, req.headers, req.body, 15000);
    if (res.status < 200 || res.status >= 300) {
      throw new Error(`ydb ${res.status}: ${res.body.slice(0, 200)}`);
    }
    const parsed = JSON.parse(res.body);
    rows.push(...decodeItems(parsed.Items));
    startKey = parsed.LastEvaluatedKey || null;
    if (!startKey) break;
  }
  rows.sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
  return { configured: true, rows };
}

module.exports = {
  supportConfig,
  supportConfigured,
  normalizeTicket,
  ticketItem,
  recordTicket,
  supportNotificationMessage,
  notifySupportTicket,
  storeTicket,
  loadTicket,
  scanTickets,
  MAX_MESSAGE,
};
