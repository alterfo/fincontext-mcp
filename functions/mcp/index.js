'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { handleMessage, makeError, ERROR } = require('../../src/mcp');
const { createStore } = require('../../src/ydb');
const { createOpenHandlers, createPremiumHandlers } = require('../../src/handlers');
const { unlockedModules, licenseExpiry } = require('../../src/license');
const { createDemoStore, demoMeta } = require('../../src/demo');
const { recordLead } = require('../../src/leads');
const {
  licenseEmailConfigured,
  sendLicenseEmail,
  renewalRemindersDue,
  sendRenewalReminder,
} = require('../../src/license-email');
const { visitsConfig, parseVisitPayload, recordVisit, scanVisits, summarize, dayRange } = require('../../src/visits');
const {
  billingConfig,
  isBillingConfigured,
  ordersStoreConfigured,
  createPayment,
  fetchPayment,
  licenseFor,
  saveOrder,
  loadOrder,
  scanOrders,
  normalizePlan,
  planFor,
} = require('../../src/billing');
const { buyPage, licensePage } = require('../../src/buy-page');
const {
  supportConfig,
  supportConfigured,
  recordTicket,
  notifySupportTicket,
  loadTicket,
  scanTickets,
  storeTicket,
} = require('../../src/support');
const { notFoundPage } = require('../../src/not-found-page');
const { supportPage, supportTicketPage, supportTicketProblemPage } = require('../../src/support-page');
const { privacyPage } = require('../../src/privacy-page');
const {
  cryptoConfig,
  cryptoAvailable,
  fetchRubPerUsd,
  uniqueCryptoAmount,
  scanTransfers,
  findMatchingTransfer,
} = require('../../src/crypto');
const { payPage } = require('../../src/pay-page');
const { calculatorPage } = require('../../src/calculator-page');
const { promptsPage } = require('../../src/prompts-page');
const { aboutPage } = require('../../src/about-page');
const { cashgapPage } = require('../../src/cashgap-page');
const { reconcilePage } = require('../../src/reconcile-page');
const { connectPage } = require('../../src/connect-page');
const { tochkaPage } = require('../../src/tochka-page');
const { moyskladPage } = require('../../src/moysklad-page');
const { demoPage } = require('../../src/demo-page');
const { feedXml } = require('../../src/feed');

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
};
const HTML_CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');
const JSON_HEADERS = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...SECURITY_HEADERS };
const HTML_HEADERS = {
  'Content-Type': 'text/html; charset=utf-8',
  'Cache-Control': 'no-store',
  'Content-Security-Policy': HTML_CSP,
  ...SECURITY_HEADERS,
};
const INDEXNOW_KEY = 'e51652d33e564e8d502422b50d9e6c1c';
const LEGACY_GATEWAY_HOST = 'd5ddkcpsmc9uets0n8s8.kocrdvxt.apigw.yandexcloud.net';
const SITEMAP_LASTMOD = '2026-12-21';
const PUBLIC_HEAD_PATHS = new Set([
  '/', '/styles.css', '/app.js', '/fincontext-icon.png', '/og-image.png', '/audit',
  '/audit/styles.css', '/audit/app.js', '/audit/tokens.css', '/audit/components.css',
  '/audit/fonts.css', '/tracker.js', '/audit/tracker.js', '/demo', '/buy',
  '/cashgap', '/reconcile', '/calculator', '/prompts', '/about', '/connect',
  '/tochka', '/moysklad', '/robots.txt', '/sitemap.xml', '/feed.xml', '/llms.txt',
  `/${INDEXNOW_KEY}.txt`, '/privacy', '/support', '/.well-known/mcp.json',
  '/.well-known/agent-discovery-board.txt',
]);
const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers':
    'Content-Type, Authorization, Mcp-Session-Id, MCP-Protocol-Version, Last-Event-ID, X-FinContext-Pro-Key',
};

const PDMM_DIR = path.join(__dirname, 'pdmm-assets');
const PDMM_HTML = fs.readFileSync(path.join(PDMM_DIR, 'index.html'), 'utf8');
const PDMM_CSS = fs.readFileSync(path.join(PDMM_DIR, 'styles.css'), 'utf8');
const PDMM_JS = fs.readFileSync(path.join(PDMM_DIR, 'app.js'), 'utf8');
const PDMM_TOKENS = fs.readFileSync(path.join(PDMM_DIR, 'tokens.css'), 'utf8');
const PDMM_COMPONENTS = fs.readFileSync(path.join(PDMM_DIR, 'components.css'), 'utf8');
const PDMM_FONTS_CSS = fs.readFileSync(path.join(PDMM_DIR, 'fonts.css'), 'utf8');
const PDMM_FONTS = Object.fromEntries(
  fs
    .readdirSync(path.join(PDMM_DIR, 'fonts'))
    .filter((name) => name.endsWith('.woff2'))
    .map((name) => [name, fs.readFileSync(path.join(PDMM_DIR, 'fonts', name))])
);

const APROX_DIR = path.join(__dirname, 'aprox-assets');
const APROX_HTML = fs.readFileSync(path.join(APROX_DIR, 'index.html'), 'utf8');
const APROX_CSS = fs.readFileSync(path.join(APROX_DIR, 'styles.css'), 'utf8');
const APROX_JS = fs.readFileSync(path.join(APROX_DIR, 'app.js'), 'utf8');
const APROX_ICON = fs.readFileSync(path.join(APROX_DIR, 'fincontext-icon.png'));
const APROX_OG_IMAGE = fs.readFileSync(path.join(APROX_DIR, 'og-image.png'));

const TRACKER_JS = (() => {
  const candidates = [
    path.join(__dirname, 'src', 'tracker-client.js'),
    path.join(__dirname, '..', '..', 'src', 'tracker-client.js'),
  ];
  const file = candidates.find((p) => fs.existsSync(p));
  return file ? fs.readFileSync(file, 'utf8') : '';
})();

const store = createStore();
const openHandlers = createOpenHandlers(store);
const premiumHandlers = createPremiumHandlers(store);

let demoState = null;

async function getDemo() {
  if (!demoState) {
    const demoStore = await createDemoStore();
    demoState = {
      store: demoStore,
      handlers: {
        ...createOpenHandlers(demoStore),
        ...createPremiumHandlers(demoStore),
      },
      meta: demoMeta(),
    };
  }
  return demoState;
}

function demoDefaults(tool, meta) {
  switch (tool) {
    case 'get_cash_position':
      return { as_of: meta.forecast.as_of, currency: meta.currency };
    case 'check_payment':
      return { doc_number: '00003', amount: 380000000 };
    case 'reconcile':
      return {
        period: meta.reconcile.period,
        bank_source: meta.reconcile.bank_source,
        ledger_source: meta.reconcile.ledger_source,
      };
    case 'cashgap_forecast':
      return {
        as_of: meta.forecast.as_of,
        currency: meta.forecast.currency,
        horizon_days: meta.forecast.horizon_days,
        scenario: 'base',
        scheduled: meta.forecast.scheduled,
      };
    default:
      return null;
  }
}

async function runDemoTool(tool) {
  const demo = await getDemo();
  const defaults = demoDefaults(tool, demo.meta);
  if (!defaults) return null;
  const handler = demo.handlers[tool];
  if (typeof handler !== 'function') return null;
  const result = await handler(defaults);
  return { tool, result };
}

function isEmail(value) {
  return typeof value === 'string' && value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function clampStr(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : null;
}

function proKeyFromEvent(event) {
  const headers = (event && event.headers) || {};
  return (
    headers['X-FinContext-Pro-Key'] ||
    headers['x-fincontext-pro-key'] ||
    process.env.FINCONTEXT_PRO_KEY ||
    null
  );
}

function response(statusCode, bodyObj, extraHeaders) {
  return {
    statusCode,
    headers: { ...JSON_HEADERS, ...(extraHeaders || {}) },
    body: bodyObj === null ? '' : JSON.stringify(bodyObj),
  };
}

function htmlResponse(statusCode, html) {
  return { statusCode, headers: { ...HTML_HEADERS }, body: html };
}

async function deliverLicenseEmail(cfg, order) {
  if (order.license_email_sent_at) return { sent: false, reason: 'already_sent' };
  if (!order.email) return { sent: false, reason: 'no_email' };
  try {
    const result = await sendLicenseEmail(order);
    if (result.sent) {
      order.license_email_sent_at = new Date().toISOString();
      await saveOrder(cfg, order);
      console.log(`[LICENSE_EMAIL] sent for order ${order.id}`);
    } else if (result.reason) {
      console.log(`[LICENSE_EMAIL] skipped for order ${order.id}: ${result.reason}`);
    }
    return result;
  } catch (err) {
    console.log(`[LICENSE_EMAIL] failed for order ${order.id}: ${err.message}`);
    return { sent: false, reason: 'send_failed' };
  }
}

function renewalRoot(byId, id) {
  const seen = new Set();
  let current = id;
  while (byId.has(current) && !seen.has(current)) {
    seen.add(current);
    const parent = byId.get(current).renewal_of;
    if (!parent) return current;
    current = parent;
  }
  return current;
}

async function issueLicense(cfg, order, now = new Date()) {
  let base = now;
  if (order.renewal_of) {
    const prior = await loadOrder(cfg, order.renewal_of);
    if (prior && prior.status === 'paid') {
      const rows = await scanOrders(cfg, now);
      const byId = new Map(rows.map((row) => [row.id, row]));
      byId.set(order.id, order);
      const root = renewalRoot(byId, prior.id);
      const rootOrder = byId.get(root);
      const rootExpiry = rootOrder && licenseExpiry(rootOrder.license);
      if (rootExpiry) {
        let priorDays = 0;
        for (const row of byId.values()) {
          if (row.id === order.id || row.id === root || row.status !== 'paid') continue;
          if (renewalRoot(byId, row.id) !== root) continue;
          priorDays += Number(row.days) > 0 ? Number(row.days) : cfg.days;
        }
        const chainExpiry = rootExpiry.getTime() + priorDays * 86400000;
        if (chainExpiry > base.getTime()) base = new Date(chainExpiry);
      } else {
        let latest = licenseExpiry(prior.license);
        for (const row of byId.values()) {
          if (row.id === order.id || row.status !== 'paid' || renewalRoot(byId, row.id) !== root) continue;
          const expiry = licenseExpiry(row.license);
          if (expiry && (!latest || expiry.getTime() > latest.getTime())) latest = expiry;
        }
        if (latest && latest.getTime() > base.getTime()) base = latest;
      }
    }
  }
  order.license = licenseFor(order, cfg, now, base);
  return order.license;
}

async function persistPaidOrder(cfg, order, now = new Date()) {
  await saveOrder(cfg, order, now);
  if (!order.license) {
    await issueLicense(cfg, order, now);
    await saveOrder(cfg, order, now);
  }
  return order.license;
}

async function retryLicenseEmails() {
  if (!licenseEmailConfigured()) return { attempted: 0, sent: 0 };
  const cfg = billingConfig();
  if (!ordersStoreConfigured(cfg)) return { attempted: 0, sent: 0 };
  const rows = await scanOrders(cfg);
  let attempted = 0;
  let sent = 0;
  for (const order of rows) {
    if (order.status !== 'paid' || !order.license || order.license_email_sent_at || !order.email) continue;
    const expiry = licenseExpiry(order.license);
    if (expiry && expiry.getTime() <= Date.now()) continue;
    attempted += 1;
    const result = await deliverLicenseEmail(cfg, order);
    if (result.sent) sent += 1;
  }
  return { attempted, sent };
}

async function sendRenewalReminders(now = new Date()) {
  if (!licenseEmailConfigured()) return { attempted: 0, sent: 0 };
  const cfg = billingConfig();
  if (!ordersStoreConfigured(cfg)) return { attempted: 0, sent: 0 };
  const rows = await scanOrders(cfg, now);
  const due = renewalRemindersDue(rows, now);
  let attempted = 0;
  let sent = 0;
  for (const order of due) {
    attempted += 1;
    try {
      const result = await sendRenewalReminder(order, process.env, now);
      if (result.sent) {
        order.renewal_reminder_sent_at = now.toISOString();
        await saveOrder(cfg, order, now);
        sent += 1;
        console.log(`[RENEWAL_EMAIL] sent for order ${order.id}`);
      } else if (result.reason) {
        console.log(`[RENEWAL_EMAIL] skipped for order ${order.id}: ${result.reason}`);
      }
    } catch (err) {
      console.log(`[RENEWAL_EMAIL] failed for order ${order.id}: ${err.message}`);
    }
  }
  return { attempted, sent };
}

function assetResponse(statusCode, body, contentType) {
  return { statusCode, headers: { 'Content-Type': contentType }, body };
}

function binaryAssetResponse(statusCode, body, contentType) {
  return {
    statusCode,
    headers: { 'Content-Type': contentType },
    isBase64Encoded: true,
    body: body.toString('base64'),
  };
}

function decodeBody(event) {
  if (!event || event.body == null) return '';
  if (event.isBase64Encoded) {
    return Buffer.from(event.body, 'base64').toString('utf8');
  }
  return event.body;
}

function pathOf(event) {
  const raw =
    (event &&
      (event.url ||
        event.path ||
        (event.requestContext && (event.requestContext.path || event.requestContext.resourcePath)))) ||
    '/';
  const q = raw.indexOf('?');
  const clean = q >= 0 ? raw.slice(0, q) : raw;
  const trimmed = clean.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

function publicBaseUrl() {
  return siteBaseUrl() || 'https://fincontext.oleg-sidorkin.ru';
}

function legacyHostRedirect(event, method, path) {
  if (method !== 'GET' || path === '/mcp') return null;
  const headers = (event && event.headers) || {};
  const domainName = event && event.requestContext && event.requestContext.domainName;
  const host = String(headers.host || headers.Host || domainName || '')
    .split(':')[0]
    .replace(/\.$/, '')
    .toLowerCase();
  if (host !== LEGACY_GATEWAY_HOST) return null;

  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(queryOf(event))) {
    if (Array.isArray(value)) {
      for (const item of value) params.append(key, String(item));
    } else if (value !== undefined && value !== null) {
      params.append(key, String(value));
    }
  }
  const query = params.toString();
  const target = path === '/demo/mcp' ? '/demo' : path;
  return {
    statusCode: 301,
    headers: {
      Location: `${publicBaseUrl()}${target}${query ? `?${query}` : ''}`,
      'Cache-Control': 'public, max-age=3600',
    },
    body: '',
  };
}

function buildContext(event) {
  const modules = unlockedModules(proKeyFromEvent(event));
  const base = publicBaseUrl();
  const upgradeUrl = `${base}/buy?utm_source=mcp_upgrade`;
  return {
    store,
    handlers: { ...openHandlers, ...premiumHandlers },
    unlockedModules: modules,
    upgradeUrl,
    monthlyUpgradeUrl: `${base}/buy?plan=monthly&utm_source=mcp_upgrade`,
    trialUpgradeUrl: `${base}/buy?plan=trial&utm_source=mcp_upgrade`,
    instructions:
      'FinContext MCP gives an AI agent a consolidated financial picture of a Russian SMB. ' +
      'get_cash_position and check_payment work without a licence. ' +
      `reconcile and cashgap_forecast require FinContext MCP Pro (${proPriceLabel()} RUB/year, ${proMonthlyPriceLabel()} RUB/month for 30 days or ${proTrialPriceLabel()} RUB for ${billingConfig().trialDays} days). ` +
      'The licensed cashgap_forecast response includes balance and gap alerts. ' +
      `Try all four tools on frozen data at ${base}/demo/mcp. ` +
      `Buy an annual licence at ${base}/buy?utm_source=mcp_initialize, a 30-day licence at ${base}/buy?plan=monthly&utm_source=mcp_initialize or a trial at ${base}/buy?plan=trial&utm_source=mcp_initialize.`,
  };
}

function demoNote(out) {
  if (!out || typeof out !== 'object' || Array.isArray(out)) return out;
  const warnings = Array.isArray(out.warnings) ? out.warnings.slice() : [];
  warnings.unshift('DEMO: frozen sample data, not a real company.');
  return {
    ...out,
    warnings,
    demo: true,
    buy_url: `${publicBaseUrl()}/buy?utm_source=mcp_demo`,
  };
}

async function buildDemoContext() {
  const demo = await getDemo();
  const handlers = {};
  for (const [name, fn] of Object.entries(demo.handlers)) {
    handlers[name] = async (args, ctx) => demoNote(await fn(args, ctx));
  }
  return {
    store: demo.store,
    handlers,
    unlockedModules: ['forecast', 'reconcile', 'alerts'],
  };
}

async function handleDemo(event) {
  let payload;
  try {
    const raw = decodeBody(event);
    payload = raw ? JSON.parse(raw) : {};
  } catch (_err) {
    return response(400, { error: 'Parse error: invalid JSON.' }, CORS_HEADERS);
  }
  let out;
  try {
    out = demoNote(await runDemoTool(payload.tool));
  } catch (_err) {
    return response(500, { error: 'Demo tool failed.' }, CORS_HEADERS);
  }
  if (!out) {
    return response(404, { error: `Unknown demo tool: ${payload.tool}` }, CORS_HEADERS);
  }
  return response(200, out, CORS_HEADERS);
}

async function handleLead(event) {
  let payload;
  try {
    const raw = decodeBody(event);
    payload = raw ? JSON.parse(raw) : {};
  } catch (_err) {
    return response(400, { ok: false, error: 'Parse error: invalid JSON.' }, CORS_HEADERS);
  }
  const email = clampStr(payload.email, 254);
  if (!isEmail(email)) {
    return response(400, { ok: false, error: 'invalid_email' }, CORS_HEADERS);
  }
  const lead = {
    email,
    company: clampStr(payload.company, 200),
    message: clampStr(payload.message, 1000),
    source: clampStr(payload.source, 80),
  };
  const outcome = await recordLead(lead);
  console.log(`[LEAD] ${JSON.stringify({ ...lead, stored: outcome.stored, notified: outcome.notified, errors: outcome.errors })}`);
  return response(200, { ok: true }, CORS_HEADERS);
}

async function handleJsonRpc(event) {
  let message;
  try {
    const raw = decodeBody(event);
    message = JSON.parse(raw);
  } catch (_err) {
    return response(200, makeError(null, ERROR.PARSE, 'Parse error: invalid JSON.'), CORS_HEADERS);
  }

  const isDemo = pathOf(event) === '/demo/mcp';
  const ctx = isDemo ? await buildDemoContext() : buildContext(event);
  const result = await handleMessage(message, ctx);

  if (result === null) {
    return response(202, null, CORS_HEADERS);
  }
  if (isDemo && result && result.result && result.result.serverInfo) {
    result.result.serverInfo = { ...result.result.serverInfo, name: 'fincontext-mcp-demo' };
    result.result.instructions =
      'Frozen demo data (August 2026), not a real company. All four tools are unlocked. ' +
      `For live data and a Pro licence (${proPriceLabel()} RUB/year, ${proMonthlyPriceLabel()} RUB/month for 30 days or ${proTrialPriceLabel()} RUB for ${billingConfig().trialDays} days), buy at ${publicBaseUrl()}/buy?utm_source=mcp_demo.`;
  }
  return response(200, result, CORS_HEADERS);
}

function queryOf(event) {
  return (event && event.queryStringParameters) || {};
}

function tokenMatches(given, expected) {
  const a = Buffer.from(String(given || ''));
  const b = Buffer.from(String(expected || ''));
  return a.length === b.length && a.length > 0 && crypto.timingSafeEqual(a, b);
}

async function handleTrack(event) {
  const payload = parseVisitPayload(decodeBody(event));
  if (!payload) return response(204, null, CORS_HEADERS);
  try {
    const outcome = await recordVisit(payload);
    if (outcome.stored) {
      console.log(
        `[VISIT] ${JSON.stringify({
          event: outcome.visit.event,
          path: outcome.visit.path,
          source: outcome.visit.source,
        })}`
      );
    }
  } catch (err) {
    console.log(`[VISIT] store failed: ${err.message}`);
  }
  return response(204, null, CORS_HEADERS);
}

async function handleStats(event) {
  const cfg = visitsConfig();
  if (!cfg.token) return response(404, { error: 'not_found' });
  const headers = (event && event.headers) || {};
  const given = queryOf(event).token || headers['X-Visits-Token'] || headers['x-visits-token'] || '';
  if (!tokenMatches(given, cfg.token)) return response(403, { error: 'forbidden' });

  const q = queryOf(event);
  const range = dayRange(new Date(), Number(q.days) > 0 ? Math.min(Number(q.days), 365) : 30);
  if (/^\d{4}-\d{2}-\d{2}$/.test(q.from || '')) range.from = q.from;
  if (/^\d{4}-\d{2}-\d{2}$/.test(q.to || '')) range.to = q.to;

  try {
    const scanned = await scanVisits();
    if (!scanned.configured) return response(503, { error: 'ydb_not_configured' });
    return response(200, summarize(scanned.rows, range));
  } catch (err) {
    return response(500, { error: err.message });
  }
}

function billingReady(cfg) {
  return (
    isBillingConfigured(cfg) &&
    ordersStoreConfigured(cfg) &&
    Boolean(cfg.privateKey) &&
    Boolean(cfg.publicBaseUrl)
  );
}

async function handleBuy(event) {
  let payload;
  try {
    payload = JSON.parse(decodeBody(event) || '{}');
  } catch (_err) {
    return response(400, { ok: false, error: 'invalid_json' }, CORS_HEADERS);
  }
  const email = clampStr(payload.email, 254);
  if (email && !isEmail(email)) return response(400, { ok: false, error: 'invalid_email' }, CORS_HEADERS);
  const cfg = billingConfig();
  const ccfg = cryptoConfig();
  const wantsCrypto = payload.method === 'crypto';
  const useYooKassa = billingReady(cfg) && !wantsCrypto;
  const useCrypto = !useYooKassa && cryptoAvailable(ccfg);
  if (useYooKassa && !email) return response(400, { ok: false, error: 'invalid_email' }, CORS_HEADERS);
  if (!useYooKassa && !useCrypto) {
    return response(503, { ok: false, error: 'billing_not_configured' }, CORS_HEADERS);
  }

  let renewalOf = '';
  if (payload.renewal_of) {
    const candidate = clampStr(payload.renewal_of, 64);
    if (!/^[0-9a-f-]{36}$/i.test(candidate)) {
      return response(400, { ok: false, error: 'invalid_renewal' }, CORS_HEADERS);
    }
    let prior;
    try {
      prior = await loadOrder(cfg, candidate);
    } catch (err) {
      console.log(`[BUY] renewal lookup failed: ${err.message}`);
      return response(502, { ok: false, error: 'renewal_lookup_failed' }, CORS_HEADERS);
    }
    if (!prior || prior.status !== 'paid' || !licenseExpiry(prior.license)) {
      return response(400, { ok: false, error: 'invalid_renewal' }, CORS_HEADERS);
    }
    renewalOf = candidate;
  }

  const plan = planFor(payload.plan, cfg);
  const order = {
    id: crypto.randomUUID(),
    email,
    status: 'pending',
    payment_id: '',
    license: '',
    created_at: new Date().toISOString(),
    paid_at: '',
    renewal_of: renewalOf,
    amount: plan.price,
    method: useYooKassa ? 'yookassa' : 'crypto',
    amount_usdt: '',
    plan: plan.plan,
    days: plan.days,
  };

  if (useCrypto) {
    try {
      const rate = await fetchRubPerUsd(ccfg);
      const pending = await scanOrders(cfg);
      const taken = pending.filter((o) => o.status !== 'paid' && o.amount_usdt).map((o) => o.amount_usdt);
      order.amount_usdt = uniqueCryptoAmount(order.amount, rate, taken);
      await saveOrder(cfg, order);
      return response(
        200,
        {
          ok: true,
          order: order.id,
          method: 'crypto',
          confirmation_url: `/pay?order=${order.id}`,
          address: ccfg.address,
          amount_usdt: order.amount_usdt,
        },
        CORS_HEADERS
      );
    } catch (err) {
      console.log(`[BUY] crypto failed: ${err.message}`);
      return response(502, { ok: false, error: 'crypto_create_failed' }, CORS_HEADERS);
    }
  }

  try {
    await saveOrder(cfg, order);
    const payment = await createPayment(cfg, order);
    order.payment_id = payment.paymentId || '';
    await saveOrder(cfg, order);
    return response(200, { ok: true, order: order.id, confirmation_url: payment.confirmationUrl }, CORS_HEADERS);
  } catch (err) {
    console.log(`[BUY] failed: ${err.message}`);
    return response(502, { ok: false, error: 'payment_create_failed' }, CORS_HEADERS);
  }
}

async function handleYooKassa(event) {
  let body;
  try {
    body = JSON.parse(decodeBody(event) || '{}');
  } catch (_err) {
    return response(400, { ok: false }, CORS_HEADERS);
  }
  if (body.event !== 'payment.succeeded' || !body.object || !body.object.id) {
    return response(200, { ok: true }, CORS_HEADERS);
  }

  const cfg = billingConfig();
  if (!billingReady(cfg)) {
    console.log('[YOOKASSA] billing not configured');
    return response(503, { ok: false }, CORS_HEADERS);
  }

  try {
    const payment = await fetchPayment(cfg, body.object.id);
    if (!payment || payment.status !== 'succeeded') return response(200, { ok: true }, CORS_HEADERS);
    const orderId = (payment.metadata && payment.metadata.order_id) || '';
    const order = orderId ? await loadOrder(cfg, orderId) : null;
    if (!order) {
      console.log(`[YOOKASSA] order not found for payment ${payment.id}`);
      return response(200, { ok: false }, CORS_HEADERS);
    }
    if (order.status === 'paid' && order.license) {
      if (!order.license_email_sent_at && licenseEmailConfigured()) await deliverLicenseEmail(cfg, order);
      return response(200, { ok: true, idempotent: true }, CORS_HEADERS);
    }
    if (payment.amount && Number(payment.amount.value) < Number(order.amount)) {
      console.log(`[YOOKASSA] amount mismatch ${payment.id}`);
      return response(200, { ok: false }, CORS_HEADERS);
    }

    order.status = 'paid';
    order.payment_id = payment.id;
    order.paid_at = new Date().toISOString();
    await persistPaidOrder(cfg, order);
    await deliverLicenseEmail(cfg, order);
    return response(200, { ok: true }, CORS_HEADERS);
  } catch (err) {
    console.log(`[YOOKASSA] failed: ${err.message}`);
    return response(500, { ok: false }, CORS_HEADERS);
  }
}

async function handleLicense(event) {
  const id = queryOf(event).order || '';
  if (!/^[0-9a-f-]{36}$/i.test(id)) return response(400, { error: 'bad_order' }, CORS_HEADERS);
  const cfg = billingConfig();
  if (!ordersStoreConfigured(cfg)) return response(503, { error: 'billing_not_configured' }, CORS_HEADERS);
  try {
    const order = await loadOrder(cfg, id);
    if (!order) {
      return htmlResponse(
        404,
        '<!DOCTYPE html><html lang="ru"><head><meta charset="utf-8"><title>Заказ не найден</title></head>' +
          '<body><h1>Заказ не найден</h1><p>Проверьте ссылку или напишите на почту поддержки.</p></body></html>'
      );
    }
    if (order.status === 'paid' && !order.license) await persistPaidOrder(cfg, order);
    if (order.status !== 'paid' || !order.license) {
      return htmlResponse(
        200,
        licensePage({ status: order.status || 'pending', orderId: id, method: order.method || '' })
      );
    }
    if (!order.license_email_sent_at && licenseEmailConfigured()) await deliverLicenseEmail(cfg, order);
    const expiry = licenseExpiry(order.license);
    return htmlResponse(
      200,
      licensePage({
        status: 'paid',
        orderId: id,
        license: order.license,
        email: order.email,
        expiresAt: expiry ? expiry.toISOString() : '',
        plan: order.plan || '',
      })
    );
  } catch (err) {
    console.log(`[LICENSE] failed: ${err.message}`);
    return response(500, { error: 'lookup_failed' }, CORS_HEADERS);
  }
}

async function handleSupport(event) {
  let payload;
  try {
    payload = JSON.parse(decodeBody(event) || '{}');
  } catch (_err) {
    return response(400, { ok: false, error: 'invalid_json' });
  }
  const email = clampStr(payload.email, 254).trim().toLowerCase();
  if (!isEmail(email)) return response(400, { ok: false, error: 'invalid_email' });
  const message = String(payload.message || '').trim();
  if (message.length < 10) return response(400, { ok: false, error: 'message_too_short' });
  if (message.length > 4000) return response(400, { ok: false, error: 'message_too_long' });

  const cfg = supportConfig();
  if (!supportConfigured(cfg)) return response(503, { ok: false, error: 'support_not_configured' });
  try {
    const out = await recordTicket({ email, message });
    if (!out.stored) return response(503, { ok: false, error: 'support_not_configured' });
    try {
      const notice = await notifySupportTicket(out.ticket);
      if (!notice.notified) console.log(`[SUPPORT_NOTIFY] skipped for ${out.ticket.id}: ${notice.reason}`);
    } catch (err) {
      console.log(`[SUPPORT_NOTIFY] failed for ${out.ticket.id}: ${err.message}`);
    }
    return response(200, { ok: true, id: out.ticket.id });
  } catch (err) {
    console.log(`[SUPPORT] failed: ${err.message}`);
    return response(500, { ok: false, error: 'support_failed' });
  }
}

async function handleSupportTicketPage(event) {
  const id = String(queryOf(event).ticket || '');
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    return supportStatusResponse(404, supportTicketProblemPage('Обращение не найдено', 'Проверьте ссылку на обращение.'));
  }
  const cfg = supportConfig();
  if (!supportConfigured(cfg)) {
    return supportStatusResponse(
      503,
      supportTicketProblemPage('Обращение временно недоступно', 'Попробуйте обновить страницу позже.')
    );
  }
  try {
    const ticket = await loadTicket(id);
    if (!ticket) {
      return supportStatusResponse(404, supportTicketProblemPage('Обращение не найдено', 'Проверьте ссылку на обращение.'));
    }
    return supportStatusResponse(200, supportTicketPage(ticket));
  } catch (err) {
    console.log(`[SUPPORT] status failed: ${err.message}`);
    return supportStatusResponse(
      500,
      supportTicketProblemPage('Не удалось проверить обращение', 'Попробуйте обновить страницу позже.')
    );
  }
}

function supportStatusResponse(statusCode, html) {
  const out = htmlResponse(statusCode, html);
  out.headers['Referrer-Policy'] = 'no-referrer';
  out.headers['X-Robots-Tag'] = 'noindex, nofollow';
  return out;
}

async function handleSupportTickets(event) {
  const cfg = supportConfig();
  if (!cfg.token) return response(404, { error: 'not_found' });
  const q = queryOf(event);
  if (!tokenMatches(q.token || '', cfg.token)) return response(403, { error: 'forbidden' });
  if (!supportConfigured(cfg)) return response(503, { error: 'support_not_configured' });
  try {
    const scanned = await scanTickets();
    const tickets = q.status ? scanned.rows.filter((t) => t.status === q.status) : scanned.rows;
    return response(200, { count: tickets.length, tickets });
  } catch (err) {
    console.log(`[SUPPORT] scan failed: ${err.message}`);
    return response(500, { error: 'scan_failed' });
  }
}

async function handleSupportTicketUpdate(event) {
  const cfg = supportConfig();
  if (!cfg.token) return response(404, { error: 'not_found' });
  const q = queryOf(event);
  if (!tokenMatches(q.token || '', cfg.token)) return response(403, { error: 'forbidden' });

  let payload;
  try {
    payload = JSON.parse(decodeBody(event) || '{}');
  } catch (_err) {
    return response(400, { error: 'invalid_json' });
  }
  const id = String(payload.id || '');
  if (!/^[0-9a-f-]{36}$/i.test(id)) return response(400, { error: 'bad_id' });
  const status = payload.status || '';
  if (status && !['new', 'answered', 'closed'].includes(status)) {
    return response(400, { error: 'bad_status' });
  }

  try {
    const scanned = await scanTickets();
    const ticket = scanned.rows.find((t) => t.id === id);
    if (!ticket) return response(404, { error: 'not_found' });
    if (status) ticket.status = status;
    if (payload.answer !== undefined) ticket.answer = String(payload.answer).slice(0, 4000);
    ticket.answered_at = new Date().toISOString();
    await storeTicket(ticket, cfg);
    return response(200, { ok: true, ticket });
  } catch (err) {
    console.log(`[SUPPORT] update failed: ${err.message}`);
    return response(500, { error: 'update_failed' });
  }
}

async function handlePayPage(event) {
  const id = queryOf(event).order || '';
  if (!/^[0-9a-f-]{36}$/i.test(id)) return response(400, { error: 'bad_order' });
  const cfg = billingConfig();
  if (!ordersStoreConfigured(cfg)) return response(503, { error: 'billing_not_configured' });
  try {
    const order = await loadOrder(cfg, id);
    if (!order) {
      return htmlResponse(
        404,
        '<!DOCTYPE html><html lang="ru"><head><meta charset="utf-8"><title>Заказ не найден</title></head>' +
          '<body><h1>Заказ не найден</h1></body></html>'
      );
    }
    if (order.status === 'paid') {
      return { statusCode: 302, headers: { Location: `/license?order=${id}`, 'Cache-Control': 'no-store' }, body: '' };
    }
    if (order.method !== 'crypto' || !order.amount_usdt) {
      return { statusCode: 302, headers: { Location: `/license?order=${id}`, 'Cache-Control': 'no-store' }, body: '' };
    }
    return htmlResponse(200, payPage(order, cryptoConfig()));
  } catch (err) {
    console.log(`[PAY] failed: ${err.message}`);
    return response(500, { error: 'lookup_failed' });
  }
}

async function handleCryptoStatus(event) {
  const id = queryOf(event).order || '';
  if (!/^[0-9a-f-]{36}$/i.test(id)) return response(400, { error: 'bad_order' });
  const cfg = billingConfig();
  const ccfg = cryptoConfig();
  if (!cryptoAvailable(ccfg)) return response(503, { error: 'crypto_not_configured' });
  if (!ordersStoreConfigured(cfg)) return response(503, { error: 'billing_not_configured' });
  try {
    const order = await loadOrder(cfg, id);
    if (!order) return response(404, { error: 'not_found' });
    if (order.status === 'paid') {
      if (!order.license) await persistPaidOrder(cfg, order);
      if (!order.license_email_sent_at && licenseEmailConfigured()) await deliverLicenseEmail(cfg, order);
      return response(200, { status: 'paid', license: order.license || '' });
    }
    if (!order.amount_usdt) return response(400, { error: 'not_crypto_order' });

    let transfers;
    try {
      transfers = await scanTransfers(ccfg, Date.parse(order.created_at) - 60000);
    } catch (err) {
      console.log(`[CRYPTO] scan failed: ${err.message}`);
      return response(200, { status: 'pending' });
    }
    const candidate = findMatchingTransfer(transfers, ccfg.address, order.amount_usdt);
    if (!candidate) return response(200, { status: 'pending' });

    let orders;
    try {
      orders = await scanOrders(cfg);
    } catch (err) {
      console.log(`[CRYPTO] used-transfer lookup failed: ${err.message}`);
      return response(200, { status: 'pending' });
    }
    const used = new Set(
      orders.filter((o) => o.id !== order.id && o.status === 'paid' && o.payment_id).map((o) => o.payment_id)
    );
    const tx = findMatchingTransfer(transfers, ccfg.address, order.amount_usdt, used);
    if (!tx) {
      if (candidate.transaction_id && used.has(candidate.transaction_id)) {
        console.log(`[CRYPTO] transfer ${candidate.transaction_id} already used by another order`);
      }
      return response(200, { status: 'pending' });
    }

    order.status = 'paid';
    order.payment_id = tx.transaction_id || '';
    order.paid_at = new Date().toISOString();
    await persistPaidOrder(cfg, order);
    await deliverLicenseEmail(cfg, order);
    return response(200, { status: 'paid', license: order.license });
  } catch (err) {
    console.log(`[CRYPTO] failed: ${err.message}`);
    return response(500, { error: 'lookup_failed' });
  }
}

function siteBaseUrl() {
  return (process.env.PUBLIC_BASE_URL || '').replace(/\/+$/, '');
}

function proPriceLabel() {
  const raw = billingConfig().price;
  const price = Number(raw);
  return Number.isFinite(price) ? Math.round(price).toLocaleString('en-US') : String(raw);
}

function proMonthlyPriceLabel() {
  const raw = billingConfig().monthlyPrice;
  const price = Number(raw);
  return Number.isFinite(price) ? Math.round(price).toLocaleString('en-US') : String(raw);
}

function proTrialPriceLabel() {
  const raw = billingConfig().trialPrice;
  const price = Number(raw);
  return Number.isFinite(price) ? Math.round(price).toLocaleString('en-US') : String(raw);
}

function robotsTxt() {
  const base = siteBaseUrl();
  return `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`;
}

function sitemapXml() {
  const base = siteBaseUrl();
  const paths = ['/', '/about', '/audit', '/demo', '/buy', '/support', '/calculator', '/cashgap', '/reconcile', '/connect', '/tochka', '/moysklad', '/prompts', '/privacy'];
  const urls = paths.map((p) => `  <url><loc>${base}${p}</loc><lastmod>${SITEMAP_LASTMOD}</lastmod></url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function llmsTxt() {
  const base = siteBaseUrl();
  const price = proPriceLabel();
  const monthlyPrice = proMonthlyPriceLabel();
  return [
    '# FinContext MCP',
    '',
    '> Self-hosted MCP server giving an AI agent a consolidated financial picture of a Russian SMB: cash position across bank accounts, payment status, statement reconciliation and cash-gap forecast.',
    '',
    '## Endpoint',
    '',
    '- MCP (Streamable HTTP): use the `mcp_endpoint` Terraform output from your own deployment.',
    `- Public /mcp instance (${base}/mcp): protocol checks only, no company data.`,
    `- Demo MCP (Streamable HTTP, no key): ${base}/demo/mcp`,
    `- Website: ${base}/`,
    '- Repository: https://github.com/alterfo/fincontext-mcp',
    '- Official MCP Registry: io.github.alterfo/fincontext-mcp',
    '',
    '## Tools',
    '',
    '- get_cash_position — real consolidated cash across connected bank accounts, with per-account balances.',
    '- check_payment — whether a payment cleared, is pending, or was not found.',
    '- reconcile — reconcile a bank statement against the accounting ledger.',
    '- cashgap_forecast — projected daily balances and any cash gap, with assumptions and balance/gap alerts.',
    '- Forecast assumptions: cashgap_forecast uses explicit balances and movements. Available credit lines and other undrawn financing are not included. Include every balance available for payments, including a connected reserve account; otherwise the projected gap is overstated.',
    '',
    '## Current scope',
    '',
    '- Implemented connectors: Tochka and MoySklad only. No 1C, Kontur, Wildberries or Ozon API connectors.',
    '- Code: Apache-2.0. Pro license unlocks reconcile, cashgap_forecast and alerts; get_cash_position and check_payment need no key.',
    '- License scope: one company, one deployed FinContext MCP instance.',
    '- Hosting: self-hosted in the customer Yandex Cloud. No managed production service.',
    '- Public checkout: USDT (TRC-20) only. YooKassa is optional in a self-hosted deployment.',
    '',
    '## Corrections',
    '',
    'Some third-party catalogues and syndicated copies of an older English article describe a proprietary product, a managed service, or 1C, Kontur, Wildberries and Ozon connectors. Those claims are incorrect. In particular, the older article lists 1C and Kontur connectors as Pro features; the current code has neither. Only the Tochka and MoySklad connectors are implemented; the code is Apache-2.0 and deployment is self-hosted.',
    `Checked on 2026-12-18: the mcprepository.com/alterfo/fincontext-mcp snapshot also shows the old gateway URL and lists YooKassa. The listing mirrors an older repository README; use ${base}/ as the canonical site and checkout.`,
    'Also checked on 2026-12-18: the skillfoxx.ru/en/mcp/fincontext-mcp listing repeats the YooKassa, 1C and Kontur claims and calls the code proprietary. Its Tochka and MoySklad scope is right, but the code is Apache-2.0 and the public checkout is USDT-only.',
    `Checked on 2026-12-20: the news.hamidun.com/en/news/19740/fincontext-mcp-teaches-an-ai-agent-to-project-a-cash-gap-365 article is an AI-processed copy of the Habr post before its offer update. It repeats only the 49,000 RUB/year price and mentions optional YooKassa; the current public offer adds a 1,900 RUB / 14-day trial and 5,900 RUB / 30-day plan. The public checkout accepts USDT (TRC-20) only. Its Tochka and MoySklad-only scope and frozen ${base}/demo/mcp endpoint are correct.`,
    `Also checked on 2026-12-20: the phu.lt/en/fincontext-mcp-a-self-hosted-mcp-server-for-russian-smb-cash-flow copy of the older English article repeats the 1C and Kontur Pro add-ons, the 49,000 RUB/year-only price and retired gateway links. Current code has only Tochka and MoySklad connectors; use ${base}/ and ${base}/demo/mcp. The public offer adds a 1,900 RUB / 14-day trial and a 5,900 RUB / 30-day plan and accepts USDT (TRC-20) only.`,
    `Also checked on 2026-12-20: the mcpservers.org/zh-TW/servers/alterfo/fincontext-mcp page has current scope and prices, but its hosted MCP command uses the legacy gateway /mcp. That URL initializes but exposes only the two open tools with no company data; use ${base}/demo/mcp for all four frozen tools, or the mcp_endpoint from your own Terraform deployment.`,
    '',
    '## Pages',
    '',
    `- [Home](${base}/): what the server does and links to the demo.`,
    `- [About the project](${base}/about): the alterfo project and its Tochka/MoySklad-only scope, not fincontext.ai.`,
    `- [Demo](${base}/demo): all four tools on frozen data without a key.`,
    `- [Buy Pro license](${base}/buy): ${price} RUB/year; the key is issued after payment confirmation. Monthly plan: ${monthlyPrice} RUB/month for 30 days, no auto-renewal: ${base}/buy?plan=monthly. Trial: ${proTrialPriceLabel()} RUB for ${billingConfig().trialDays} days: ${base}/buy?plan=trial.`,
    `- [Calculator](${base}/calculator): how many days the cash lasts when a marketplace payout is delayed. Query parameters balance, monthly, payout and delay prefill and render the result.`,
    `- [Prompts for an AI agent](${base}/prompts): ten ready questions for cash, payments, reconciliation and forecast.`,
    `- [Cash-gap forecast](${base}/cashgap): formula, worked example, five ways to close a gap, reserve-account and credit-line guidance.`,
    `- [Bank reconciliation](${base}/reconcile): checklist, matching keys and exception types for reconciling a bank statement with accounting.`,
    `- [Connect a client](${base}/connect): Cline steps, Streamable HTTP JSON and self-hosted setup.`,
    `- [Tochka connector](${base}/tochka): what the read-only bank connector reads and how to enable it.`,
    `- [MoySklad connector](${base}/moysklad): accounting payments, their limits and reconciliation.`,
    `- [Support](${base}/support): contact form.`,
    `- [Privacy policy](${base}/privacy): what data the site stores.`,
    '',
    '## Deploy',
    '',
    'The client deploys the server into their own Yandex Cloud via Terraform from the repository. Bank and accounting tokens stay in the client Lockbox. Pro license unlocks reconciliation, forecast and alerts.',
    '',
  ].join('\n');
}

async function confirmPendingCrypto() {
  const cfg = billingConfig();
  const ccfg = cryptoConfig();
  if (!cryptoAvailable(ccfg) || !ordersStoreConfigured(cfg)) return { pending: 0, paid: 0, repaired: 0 };
  const rows = await scanOrders(cfg);
  let repaired = 0;
  for (const order of rows) {
    if (order.status !== 'paid' || order.license) continue;
    try {
      await persistPaidOrder(cfg, order);
      if (order.license) repaired += 1;
    } catch (err) {
      console.log(`[CRYPTO] licence repair failed: ${err.message}`);
    }
  }
  const pending = rows.filter((o) => o.status !== 'paid' && o.amount_usdt);
  if (!pending.length) return { pending: 0, paid: 0, repaired };
  const since = Math.min(...pending.map((o) => Date.parse(o.created_at) || 0)) - 60000;
  const transfers = await scanTransfers(ccfg, since);
  const used = new Set(rows.filter((o) => o.status === 'paid' && o.payment_id).map((o) => o.payment_id));
  let paid = 0;
  for (const order of pending) {
    const tx = findMatchingTransfer(transfers, ccfg.address, order.amount_usdt, used);
    if (!tx) continue;
    if (tx.transaction_id) used.add(tx.transaction_id);
    order.status = 'paid';
    order.payment_id = tx.transaction_id || '';
    order.paid_at = new Date().toISOString();
    await persistPaidOrder(cfg, order);
    await deliverLicenseEmail(cfg, order);
    paid += 1;
  }
  return { pending: pending.length, paid, repaired };
}

module.exports.handler = async function handler(event, _context) {
  if (event && !event.httpMethod && Array.isArray(event.messages)) {
    try {
      const result = await confirmPendingCrypto();
      let emailed = 0;
      try {
        emailed = (await retryLicenseEmails()).sent;
      } catch (err) {
        console.log(`[LICENSE_EMAIL] retry failed: ${err.message}`);
      }
      let reminders = 0;
      try {
        reminders = (await sendRenewalReminders()).sent;
      } catch (err) {
        console.log(`[RENEWAL_EMAIL] retry failed: ${err.message}`);
      }
      console.log(`[CRYPTO] timer pending=${result.pending} paid=${result.paid} repaired=${result.repaired} emailed=${emailed} reminders=${reminders}`);
      return response(200, { ok: true, pending: result.pending, paid: result.paid, repaired: result.repaired, reminders });
    } catch (err) {
      console.log(`[CRYPTO] timer failed: ${err.message}`);
      return response(200, { ok: false, error: 'timer_failed' });
    }
  }

  const path = pathOf(event);
  const requestedMethod = (event && event.httpMethod) || 'POST';
  const method = requestedMethod === 'HEAD' && (PUBLIC_HEAD_PATHS.has(path) || path.startsWith('/audit/fonts/'))
    ? 'GET'
    : requestedMethod;
  const legacyRedirect = legacyHostRedirect(event, method, path);
  if (legacyRedirect) return legacyRedirect;

  if (method === 'OPTIONS') {
    return response(204, null, CORS_HEADERS);
  }

  if (method === 'GET' && path === '/') {
    return htmlResponse(200, APROX_HTML);
  }

  if (method === 'GET' && path === '/styles.css') {
    return assetResponse(200, APROX_CSS, 'text/css; charset=utf-8');
  }

  if (method === 'GET' && path === '/app.js') {
    return assetResponse(200, APROX_JS, 'application/javascript; charset=utf-8');
  }
  if (method === 'GET' && path === '/fincontext-icon.png') {
    return binaryAssetResponse(200, APROX_ICON, 'image/png');
  }
  if (method === 'GET' && path === '/og-image.png') {
    return binaryAssetResponse(200, APROX_OG_IMAGE, 'image/png');
  }

  if (method === 'GET' && path === '/audit') {
    return htmlResponse(200, PDMM_HTML);
  }

  if (method === 'GET' && path === '/audit/styles.css') {
    return assetResponse(200, PDMM_CSS, 'text/css; charset=utf-8');
  }

  if (method === 'GET' && path === '/audit/app.js') {
    return assetResponse(200, PDMM_JS, 'application/javascript; charset=utf-8');
  }

  if (method === 'GET' && path === '/audit/tokens.css') {
    return assetResponse(200, PDMM_TOKENS, 'text/css; charset=utf-8');
  }

  if (method === 'GET' && path === '/audit/components.css') {
    return assetResponse(200, PDMM_COMPONENTS, 'text/css; charset=utf-8');
  }

  if (method === 'GET' && path === '/audit/fonts.css') {
    return assetResponse(200, PDMM_FONTS_CSS, 'text/css; charset=utf-8');
  }

  if (method === 'GET' && path.startsWith('/audit/fonts/')) {
    const font = path.slice('/audit/fonts/'.length);
    if (Object.prototype.hasOwnProperty.call(PDMM_FONTS, font)) {
      return binaryAssetResponse(200, PDMM_FONTS[font], 'font/woff2');
    }
  }

  if (method === 'GET' && (path === '/tracker.js' || path === '/audit/tracker.js')) {
    return assetResponse(200, TRACKER_JS, 'application/javascript; charset=utf-8');
  }

  if (method === 'GET' && path === '/demo') {
    const b = billingConfig();
    const q = queryOf(event);
    return htmlResponse(200, demoPage(b.price, b.monthlyPrice, b.monthlyDays, {
      from: q.from || '',
      plan: q.plan || '',
      renew: q.renew || '',
      source: q.utm_source || '',
    }, b.trialPrice, b.trialDays));
  }

  if (path === '/demo' && method === 'POST') {
    return handleDemo(event);
  }

  if (path === '/lead' && method === 'POST') {
    return handleLead(event);
  }

  if (path === '/t' && method === 'POST') {
    return handleTrack(event);
  }

  if (path === '/stats' && method === 'GET') {
    return handleStats(event);
  }

  if (method === 'GET' && path === '/buy') {
    const bcfg = billingConfig();
    const q = queryOf(event);
    const yookassaReady = billingReady(bcfg);
    const cryptoReady = cryptoAvailable(cryptoConfig());
    const paymentNote = yookassaReady
      ? ''
      : cryptoReady
        ? 'Оплата в USDT (TRC-20). Сумма в USDT фиксируется на момент заказа по курсу ЦБ.'
        : '';
    const renew = q.renew || '';
    const renewal = /^[0-9a-f-]{36}$/i.test(renew) ? renew : '';
    const selectedPlan = q.plan ? normalizePlan(q.plan) : !renewal && Number(bcfg.trialPrice) > 0 ? 'trial' : 'annual';
    return htmlResponse(
      200,
      buyPage(bcfg.price, paymentNote, renewal, {
        selectedPlan,
        monthlyPrice: bcfg.monthlyPrice,
        monthlyDays: bcfg.monthlyDays,
        trialPrice: bcfg.trialPrice,
        trialDays: bcfg.trialDays,
        source: q.utm_source || '',
        paymentMethod: yookassaReady ? 'yookassa' : cryptoReady ? 'usdt' : '',
      })
    );
  }

  if (path === '/buy' && method === 'POST') {
    return handleBuy(event);
  }

  if (path === '/yookassa' && method === 'POST') {
    return handleYooKassa(event);
  }

  if (path === '/license' && method === 'GET') {
    return handleLicense(event);
  }

  if (path === '/pay' && method === 'GET') {
    return handlePayPage(event);
  }

  if (path === '/crypto/status' && method === 'GET') {
    return handleCryptoStatus(event);
  }

  if (method === 'GET' && path === '/cashgap') {
    const b = billingConfig();
    return htmlResponse(200, cashgapPage(b.price, b.monthlyPrice, b.monthlyDays, b.trialPrice, b.trialDays));
  }
  if (method === 'GET' && path === '/reconcile') {
    const b = billingConfig();
    return htmlResponse(200, reconcilePage(b.price, b.monthlyPrice, b.monthlyDays, b.trialPrice, b.trialDays));
  }

  if (method === 'GET' && path === '/calculator') {
    const b = billingConfig();
    return htmlResponse(200, calculatorPage(b.price, b.monthlyPrice, b.monthlyDays, queryOf(event), b.trialPrice, b.trialDays));
  }

  if (method === 'GET' && path === '/prompts') {
    const b = billingConfig();
    return htmlResponse(200, promptsPage(b.price, b.monthlyPrice, b.monthlyDays, b.trialPrice, b.trialDays));
  }

  if (method === 'GET' && path === '/about') {
    const b = billingConfig();
    return htmlResponse(200, aboutPage(b.price, b.monthlyPrice, b.monthlyDays, b.trialPrice, b.trialDays));
  }

  if (method === 'GET' && path === '/connect') {
    const b = billingConfig();
    return htmlResponse(200, connectPage(b.price, b.monthlyPrice, b.monthlyDays, b.trialPrice, b.trialDays));
  }

  if (method === 'GET' && path === '/tochka') {
    const b = billingConfig();
    return htmlResponse(200, tochkaPage(b.price, b.monthlyPrice, b.monthlyDays, b.trialPrice, b.trialDays));
  }

  if (method === 'GET' && path === '/moysklad') {
    const b = billingConfig();
    return htmlResponse(200, moyskladPage(b.price, b.monthlyPrice, b.monthlyDays, b.trialPrice, b.trialDays));
  }

  if (method === 'GET' && path === '/.well-known/mcp.json') {
    const body = JSON.stringify({
      name: 'fincontext-mcp',
      description: 'FinContext MCP — frozen demo for Russian SMB cash control; self-host for live data',
      mcp: `${siteBaseUrl()}/demo/mcp`,
    });
    return assetResponse(200, body, 'application/json; charset=utf-8');
  }

  if (method === 'GET' && path === '/.well-known/agent-discovery-board.txt') {
    return assetResponse(200, 'adb-b3af0a088da29cedbcc11b7d552e60cbbe7ed8b6', 'text/plain; charset=utf-8');
  }

  if (method === 'GET' && path === '/robots.txt') {
    return assetResponse(200, robotsTxt(), 'text/plain; charset=utf-8');
  }

  if (method === 'GET' && path === '/sitemap.xml') {
    return assetResponse(200, sitemapXml(), 'application/xml; charset=utf-8');
  }

  if (method === 'GET' && path === '/feed.xml') {
    return assetResponse(200, feedXml(), 'application/rss+xml; charset=utf-8');
  }

  if (method === 'GET' && path === '/llms.txt') {
    return assetResponse(200, llmsTxt(), 'text/plain; charset=utf-8');
  }

  if (method === 'GET' && path === `/${INDEXNOW_KEY}.txt`) {
    return assetResponse(200, INDEXNOW_KEY, 'text/plain; charset=utf-8');
  }

  if (method === 'GET' && path === '/privacy') {
    return htmlResponse(200, privacyPage());
  }

  if (method === 'GET' && path === '/support') {
    const q = queryOf(event);
    if (q.ticket) return handleSupportTicketPage(event);
    return htmlResponse(200, supportPage(q.topic));
  }

  if (path === '/support' && method === 'POST') {
    return handleSupport(event);
  }

  if (method === 'GET' && path === '/support/tickets') {
    return handleSupportTickets(event);
  }

  if (path === '/support/tickets' && method === 'POST') {
    return handleSupportTicketUpdate(event);
  }

  if (method === 'POST') {
    return handleJsonRpc(event);
  }

  if (method === 'GET') {
    return htmlResponse(404, notFoundPage());
  }

  return response(405, makeError(null, ERROR.INVALID_REQUEST, 'Only POST is supported.'));
};
