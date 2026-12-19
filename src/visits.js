'use strict';

const https = require('https');
const crypto = require('crypto');
const { signRequest } = require('./sigv4');

const DEFAULT_TABLE = 'visits';
const MAX_PAGES = 50;

function visitsConfig(env = process.env) {
  return {
    keyId: env.YC_STATIC_KEY_ID || '',
    secret: env.YC_STATIC_KEY_SECRET || '',
    region: env.YC_REGION || 'ru-central1',
    endpoint: env.VISITS_YDB_DOCAPI || env.LEADS_YDB_DOCAPI || '',
    table: env.VISITS_TABLE || DEFAULT_TABLE,
    token: env.VISITS_TOKEN || '',
  };
}

function httpsPost(url, headers, body, timeoutMs = 5000) {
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

function clean(value, max) {
  if (typeof value !== 'string') return '';
  let out = '';
  for (const ch of value) {
    const code = ch.charCodeAt(0);
    if (code >= 32 && code !== 127) out += ch;
  }
  return out.trim().slice(0, max);
}

function visitorId(value) {
  const v = clean(value, 64);
  return /^[A-Za-z0-9_-]{8,64}$/.test(v) ? v : '';
}

function parseVisitPayload(raw) {
  let input;
  try {
    input = JSON.parse(raw || '');
  } catch (_err) {
    return null;
  }
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
  if (!clean(input.t, 40) && !clean(input.p, 200)) return null;
  return input;
}

function normalizeVisit(input, now = new Date()) {
  const day = now.toISOString().slice(0, 10);
  return {
    id: crypto.randomUUID(),
    day,
    ts: now.toISOString(),
    visitor: visitorId(input && input.v),
    event: clean(input && input.t, 40) || 'page',
    path: clean(input && input.p, 200),
    referrer: clean(input && input.r, 200),
    source: clean(input && input.s, 60),
  };
}

function ydbRequest(cfg, target, payload, now) {
  const body = JSON.stringify(payload);
  const signed = signRequest({
    method: 'POST',
    url: cfg.endpoint,
    service: 'dynamodb',
    region: cfg.region,
    accessKeyId: cfg.keyId,
    secretAccessKey: cfg.secret,
    headers: { 'content-type': 'application/x-amz-json-1.0', 'x-amz-target': `DynamoDB_20120810.${target}` },
    body,
    now,
  });
  return { headers: signed.headers, body };
}

async function storeVisit(visit, cfg, now) {
  const item = {};
  for (const [key, value] of Object.entries(visit)) item[key] = { S: String(value) };
  const req = ydbRequest(cfg, 'PutItem', { TableName: cfg.table, Item: item }, now);
  const res = await httpsPost(cfg.endpoint, req.headers, req.body);
  if (res.status >= 200 && res.status < 300) return { stored: true };
  throw new Error(`ydb ${res.status}: ${res.body.slice(0, 200)}`);
}

async function recordVisit(input, env = process.env, now = new Date()) {
  const cfg = visitsConfig(env);
  if (!cfg.keyId || !cfg.secret || !cfg.endpoint) {
    return { stored: false, reason: 'ydb_not_configured' };
  }
  const visit = normalizeVisit(input, now);
  await storeVisit(visit, cfg, now);
  return { stored: true, visit };
}

function decodeItems(items) {
  const rows = [];
  for (const item of items || []) {
    const row = {};
    for (const [key, value] of Object.entries(item)) {
      row[key] = value && typeof value.S === 'string' ? value.S : '';
    }
    rows.push(row);
  }
  return rows;
}

async function scanVisits(env = process.env, now = new Date()) {
  const cfg = visitsConfig(env);
  if (!cfg.keyId || !cfg.secret || !cfg.endpoint) {
    return { configured: false, rows: [] };
  }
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
  return { configured: true, rows };
}

function dayRange(now = new Date(), days = 30) {
  const to = now.toISOString().slice(0, 10);
  const fromDate = new Date(now.getTime() - (days - 1) * 86400000);
  return { from: fromDate.toISOString().slice(0, 10), to };
}

function summarize(rows, range = {}) {
  const { from, to } = range;
  const selected = (rows || []).filter((r) => {
    if (from && r.day < from) return false;
    if (to && r.day > to) return false;
    return true;
  });

  const allVisitors = new Set();
  const visitorsByDay = new Map();
  const pageviewsByDay = new Map();
  const bySource = new Map();
  const byPath = new Map();
  const events = {};
  let pageviews = 0;

  for (const row of selected) {
    const day = row.day || '';
    const visitor = row.visitor || '';
    const event = row.event || 'page';
    events[event] = (events[event] || 0) + 1;

    if (visitor) allVisitors.add(visitor);
    if (event === 'page') {
      pageviews += 1;
      pageviewsByDay.set(day, (pageviewsByDay.get(day) || 0) + 1);
      if (visitor) {
        if (!visitorsByDay.has(day)) visitorsByDay.set(day, new Set());
        visitorsByDay.get(day).add(visitor);
      }
      const source = row.source || '(direct)';
      if (!bySource.has(source)) bySource.set(source, { source, uniques: new Set(), pageviews: 0 });
      bySource.get(source).pageviews += 1;
      if (visitor) bySource.get(source).uniques.add(visitor);
      const pagePath = row.path || '(unknown)';
      if (!byPath.has(pagePath)) byPath.set(pagePath, { path: pagePath, uniques: new Set(), pageviews: 0 });
      byPath.get(pagePath).pageviews += 1;
      if (visitor) byPath.get(pagePath).uniques.add(visitor);
    }
  }

  const days = [...new Set([...pageviewsByDay.keys(), ...visitorsByDay.keys()])].sort();
  return {
    from: from || null,
    to: to || null,
    uniques: allVisitors.size,
    pageviews,
    events,
    days: days.map((day) => ({
      day,
      uniques: visitorsByDay.has(day) ? visitorsByDay.get(day).size : 0,
      pageviews: pageviewsByDay.get(day) || 0,
    })),
    sources: [...bySource.values()]
      .map((s) => ({ source: s.source, uniques: s.uniques.size, pageviews: s.pageviews }))
      .sort((a, b) => b.uniques - a.uniques),
    paths: [...byPath.values()]
      .map((p) => ({ path: p.path, uniques: p.uniques.size, pageviews: p.pageviews }))
      .sort((a, b) => b.pageviews - a.pageviews || a.path.localeCompare(b.path)),
  };
}

module.exports = {
  visitsConfig,
  parseVisitPayload,
  normalizeVisit,
  visitorId,
  recordVisit,
  storeVisit,
  scanVisits,
  summarize,
  dayRange,
  decodeItems,
  ydbRequest,
};
