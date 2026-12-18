'use strict';

const { handler } = require('../functions/mcp/index');
const { demoMeta } = require('../src/demo');

const post = (bodyObj, extra = {}) => ({
  httpMethod: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: typeof bodyObj === 'string' ? bodyObj : JSON.stringify(bodyObj),
  ...extra,
});

describe('MCP FaaS handler', () => {
  test('POST initialize returns a 200 JSON-RPC result', async () => {
    const res = await handler(post({ jsonrpc: '2.0', id: 1, method: 'initialize', params: {} }));
    expect(res.statusCode).toBe(200);
    expect(res.headers['Content-Type']).toBe('application/json');
    const body = JSON.parse(res.body);
    expect(body.result.serverInfo.name).toBe('fincontext-mcp');
    expect(body.result.instructions).toContain('/demo/mcp');
    expect(body.result.instructions).toContain('/buy?utm_source=mcp_initialize');
    expect(body.result.instructions).toContain('/buy?plan=monthly&utm_source=mcp_initialize');
    expect(body.result.instructions).toContain('/buy?plan=trial&utm_source=mcp_initialize');
    expect(body.result.instructions).toContain('RUB/year');
    expect(body.result.instructions).toContain('5,900 RUB/month for 30 days');
    expect(body.result.instructions).toContain('1,900 RUB for 14 days');
  });

  test('dynamic HTML and JSON responses are not stored by caches', async () => {
    const page = await handler({ httpMethod: 'GET', path: '/buy' });
    expect(page.headers['Cache-Control']).toBe('no-store');
    expect(page.headers['X-Content-Type-Options']).toBe('nosniff');
    expect(page.headers['X-Frame-Options']).toBe('DENY');
    expect(page.headers['Content-Security-Policy']).toContain("frame-ancestors 'none'");
    expect(page.headers['Content-Security-Policy']).toContain("object-src 'none'");
    expect(page.headers['Content-Security-Policy']).toContain("connect-src 'self'");
    expect(page.headers['Content-Security-Policy']).toContain(
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com"
    );
    expect(page.headers['Content-Security-Policy']).toContain(
      "font-src 'self' https://fonts.gstatic.com"
    );
    const rpc = await handler(post({ jsonrpc: '2.0', id: 3, method: 'initialize', params: {} }));
    expect(rpc.headers['Cache-Control']).toBe('no-store');
    expect(rpc.headers['X-Content-Type-Options']).toBe('nosniff');
    expect(rpc.headers['X-Frame-Options']).toBe('DENY');
    expect(rpc.headers['Content-Security-Policy']).toBeUndefined();
  });

  test('POST tools/list without a Pro-key returns only the open tools', async () => {
    const res = await handler(post({ jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} }));
    const body = JSON.parse(res.body);
    const names = body.result.tools.map((t) => t.name).sort();
    expect(names).toEqual(['check_payment', 'get_cash_position']);
  });

  test('POST tools/call for a premium tool without a Pro-key returns the upgrade error', async () => {
    const res = await handler(
      post({
        jsonrpc: '2.0',
        id: 3,
        method: 'tools/call',
        params: { name: 'reconcile', arguments: {} },
      })
    );
    const body = JSON.parse(res.body);
    expect(body.error.code).toBe(-32001);
    expect(body.error.data.upgrade_url).toBeDefined();
    expect(body.error.data.monthly_upgrade_url).toContain('/buy?plan=monthly&utm_source=mcp_upgrade');
    expect(body.error.data.trial_upgrade_url).toContain('/buy?plan=trial&utm_source=mcp_upgrade');
    expect(body.error.message).toContain('/buy?utm_source=mcp_upgrade');
  });

  test('the Pro-tool upgrade error points to this checkout with source attribution', async () => {
    const prev = process.env.PUBLIC_BASE_URL;
    process.env.PUBLIC_BASE_URL = 'https://example.test';
    try {
      const res = await handler(
        post({
          jsonrpc: '2.0',
          id: 31,
          method: 'tools/call',
          params: { name: 'reconcile', arguments: {} },
        })
      );
      const body = JSON.parse(res.body);
      expect(body.error.code).toBe(-32001);
      expect(body.error.data.upgrade_url).toBe(
        'https://example.test/buy?utm_source=mcp_upgrade'
      );
      expect(body.error.data.monthly_upgrade_url).toBe(
        'https://example.test/buy?plan=monthly&utm_source=mcp_upgrade'
      );
      expect(body.error.data.trial_upgrade_url).toBe(
        'https://example.test/buy?plan=trial&utm_source=mcp_upgrade'
      );
    } finally {
      if (prev === undefined) delete process.env.PUBLIC_BASE_URL;
      else process.env.PUBLIC_BASE_URL = prev;
    }
  });

  test('decodes base64-encoded bodies from the API Gateway', async () => {
    const raw = JSON.stringify({ jsonrpc: '2.0', id: 3, method: 'ping', params: {} });
    const res = await handler(
      post(Buffer.from(raw).toString('base64'), { isBase64Encoded: true })
    );
    expect(res.statusCode).toBe(200);
    expect(JSON.parse(res.body).result).toEqual({});
  });

  test('invalid JSON body -> parse error (200 with JSON-RPC error)', async () => {
    const res = await handler(post('{not json'));
    expect(res.statusCode).toBe(200);
    expect(JSON.parse(res.body).error.code).toBe(-32700);
  });

  test('GET / serves the landing HTML', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/' });
    expect(res.statusCode).toBe(200);
    expect(res.headers['Content-Type']).toMatch(/text\/html/);
    expect(res.body).toContain('FinContext MCP');
    expect(res.body).toContain('Wildberries');
    expect(res.body).toContain('/styles.css');
    expect(res.body).toContain('/app.js');
  });

  test('GET /styles.css and /app.js serve the landing assets', async () => {
    const css = await handler({ httpMethod: 'GET', path: '/styles.css' });
    expect(css.statusCode).toBe(200);
    expect(css.headers['Content-Type']).toMatch(/text\/css/);

    const js = await handler({ httpMethod: 'GET', path: '/app.js' });
    expect(js.statusCode).toBe(200);
    expect(js.headers['Content-Type']).toMatch(/javascript/);
  });

  test('HEAD mirrors public GET routes but stays unavailable on order and metrics routes', async () => {
    for (const path of ['/', '/buy', '/about', '/calculator', '/robots.txt', '/sitemap.xml', '/llms.txt', '/feed.xml']) {
      const res = await handler({ httpMethod: 'HEAD', path });
      expect(res.statusCode).toBe(200);
      expect(res.headers['Content-Type']).toBeTruthy();
    }
    for (const path of ['/license', '/pay', '/stats', '/support/tickets', '/crypto/status']) {
      const res = await handler({ httpMethod: 'HEAD', path });
      expect(res.statusCode).toBe(405);
    }
  });

  test('GET / with a query string still serves the landing HTML', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/?utm=x' });
    expect(res.statusCode).toBe(200);
    expect(res.headers['Content-Type']).toMatch(/text\/html/);
    expect(res.body).toContain('FinContext MCP');
  });

  test('routes via requestContext.path when event.path is absent', async () => {
    const res = await handler({
      httpMethod: 'POST',
      requestContext: { path: '/mcp' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 11, method: 'initialize', params: {} }),
    });
    expect(res.statusCode).toBe(200);
    expect(JSON.parse(res.body).result.serverInfo.name).toBe('fincontext-mcp');
  });

  test('unsupported methods are rejected with 405', async () => {
    const res = await handler({ httpMethod: 'DELETE', path: '/mcp' });
    expect(res.statusCode).toBe(405);
  });

  test('POST / (root) still handles JSON-RPC', async () => {
    const res = await handler(
      post({ jsonrpc: '2.0', id: 9, method: 'initialize', params: {} }, { path: '/' })
    );
    expect(res.statusCode).toBe(200);
    expect(JSON.parse(res.body).result.serverInfo.name).toBe('fincontext-mcp');
  });

  const demo = (tool) =>
    handler({
      httpMethod: 'POST',
      path: '/demo',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tool }),
    });

  test('POST /demo get_cash_position returns the frozen cash total', async () => {
    const res = await demo('get_cash_position');
    expect(res.statusCode).toBe(200);
    const body = JSON.parse(res.body);
    expect(body.tool).toBe('get_cash_position');
    expect(body.result.total.amount).toBe(1800000000);
    expect(body.result.total.currency).toBe('RUB');
  });

  test('POST /demo marks every browser result as frozen sample data', async () => {
    for (const tool of ['get_cash_position', 'check_payment', 'reconcile', 'cashgap_forecast']) {
      const body = JSON.parse((await demo(tool)).body);
      expect(body.demo).toBe(true);
      expect(body.warnings[0]).toMatch(/^DEMO:/);
      expect(body.buy_url).toContain('/buy?utm_source=mcp_demo');
    }
  });

  test('POST /demo check_payment returns a confident found match', async () => {
    const res = await demo('check_payment');
    const body = JSON.parse(res.body);
    expect(body.result.status).toBe('found');
    expect(body.result.matches[0].confidence).toBeGreaterThanOrEqual(0.5);
  });

  test('POST /demo reconcile returns 6 matches and the three exception types', async () => {
    const res = await demo('reconcile');
    const body = JSON.parse(res.body);
    expect(body.result.summary.matched).toBe(6);
    const types = body.result.exceptions.map((e) => e.type).sort();
    expect(types).toEqual(['missing_in_bank', 'missing_in_ledger', 'partial_payment']);
  });

  test('POST /demo cashgap_forecast predicts the gap on the salary date', async () => {
    const res = await demo('cashgap_forecast');
    const body = JSON.parse(res.body);
    expect(body.result.gap.will_occur).toBe(true);
    expect(body.result.gap.first_gap_date).toBe('2026-08-12');
    expect(body.result.gap.max_deficit_date).toBe('2026-08-16');
    expect(body.result.gap.deficit_amount).toBe(1000000000);
    const gapAlert = body.result.alerts.find((alert) => alert.type === 'cash_gap');
    expect(gapAlert.data.max_deficit_date).toBe('2026-08-16');
    expect(gapAlert.message).toContain('starts on 2026-08-12');
    expect(gapAlert.message).toContain('Maximum deficit: 1000000000 kopecks, first reached on 2026-08-16');
  });

  test('POST /demo rejects an unknown tool with 404', async () => {
    const res = await handler({
      httpMethod: 'POST',
      path: '/demo',
      body: JSON.stringify({ tool: 'nope' }),
    });
    expect(res.statusCode).toBe(404);
  });

  test('POST /demo with an invalid JSON body returns 400 with CORS headers', async () => {
    const res = await handler({ httpMethod: 'POST', path: '/demo', body: '{not json' });
    expect(res.statusCode).toBe(400);
    expect(JSON.parse(res.body).error).toMatch(/Parse error/);
    expect(res.headers['Access-Control-Allow-Origin']).toBe('*');
  });

  test('GET /demo serves the browser demo wired to all four tools', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/demo' });
    expect(res.statusCode).toBe(200);
    expect(res.headers['Content-Type']).toContain('text/html');
    for (const tool of ['get_cash_position', 'check_payment', 'reconcile', 'cashgap_forecast']) {
      expect(res.body).toContain(`data-tool="${tool}"`);
      expect(res.body).toContain(`data-track="demo_${tool}"`);
    }
    expect(res.body).toContain("fetch('/demo'");
    expect(res.body).toContain('<script src="/tracker.js"></script>');
  });

  test('GET /demo offers a copyable client config for the official demo MCP endpoint', async () => {
    const prev = process.env.PUBLIC_BASE_URL;
    process.env.PUBLIC_BASE_URL = 'https://example.test/';
    try {
      const res = await handler({ httpMethod: 'GET', path: '/demo' });
      expect(res.body).toContain('Подключить демо к MCP-клиенту');
      expect(res.body).toContain('<h2 id="connect">');
      expect(res.body).toContain('<code>https://example.test/demo/mcp</code>');
      expect(res.body).toContain('id="copy-config"');
      expect(res.body).toContain('function copyText');
      const encoded = res.body.match(/<textarea id="demo-config" readonly>([\s\S]*?)<\/textarea>/)[1];
      const decoded = encoded
        .replace(/&quot;/g, '"')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&amp;/g, '&');
      expect(JSON.parse(decoded)).toEqual({
        mcpServers: {
          fincontext: {
            type: 'streamableHttp',
            url: 'https://example.test/demo/mcp',
          },
        },
      });
    } finally {
      if (prev === undefined) delete process.env.PUBLIC_BASE_URL;
      else process.env.PUBLIC_BASE_URL = prev;
    }
  });

  test('premium demo tools run without a Pro-key on demo data', async () => {
    const res = await demo('reconcile');
    expect(res.statusCode).toBe(200);
    expect(JSON.parse(res.body).result.summary).toBeDefined();
  });

  const demoRpc = (message) =>
    handler({
      httpMethod: 'POST',
      path: '/demo/mcp',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(message),
    });

  test('POST /demo/mcp tools/list exposes all four tools without a Pro-key', async () => {
    const res = await demoRpc({ jsonrpc: '2.0', id: 1, method: 'tools/list', params: {} });
    expect(res.statusCode).toBe(200);
    const names = JSON.parse(res.body).result.tools.map((t) => t.name).sort();
    expect(names).toEqual(['cashgap_forecast', 'check_payment', 'get_cash_position', 'reconcile']);
  });

  test('POST /demo/mcp get_cash_position returns the frozen total marked as demo', async () => {
    const res = await demoRpc({
      jsonrpc: '2.0',
      id: 2,
      method: 'tools/call',
      params: {
        name: 'get_cash_position',
        arguments: { as_of: '2026-08-02', currency: 'RUB' },
      },
    });
    const body = JSON.parse(res.body).result;
    expect(body.total.amount).toBe(1800000000);
    expect(body.demo).toBe(true);
    expect(body.buy_url).toContain('/buy?utm_source=mcp_demo');
    expect(body.warnings[0]).toMatch(/^DEMO:/);
  });

  test('POST /demo/mcp reconcile runs the premium tool on demo data', async () => {
    const res = await demoRpc({
      jsonrpc: '2.0',
      id: 3,
      method: 'tools/call',
      params: {
        name: 'reconcile',
        arguments: {
          period: { from: '2026-06-03', to: '2026-08-02' },
          bank_source: 'tochka',
          ledger_source: 'moysklad',
        },
      },
    });
    const body = JSON.parse(res.body).result;
    expect(body.summary.matched).toBe(6);
    expect(body.demo).toBe(true);
  });

  test('POST /demo/mcp cashgap_forecast includes its balance and gap alerts', async () => {
    const meta = demoMeta();
    const res = await demoRpc({
      jsonrpc: '2.0',
      id: 5,
      method: 'tools/call',
      params: {
        name: 'cashgap_forecast',
        arguments: {
          as_of: meta.forecast.as_of,
          currency: meta.forecast.currency,
          horizon_days: meta.forecast.horizon_days,
          scenario: 'base',
          scheduled: meta.forecast.scheduled,
        },
      },
    });
    const body = JSON.parse(res.body).result;
    expect(body.gap.will_occur).toBe(true);
    expect(body.alerts.map((alert) => alert.type)).toContain('cash_gap');
  });

  test('POST /demo/mcp initialize names the demo server and explains the data', async () => {
    const res = await demoRpc({ jsonrpc: '2.0', id: 4, method: 'initialize', params: {} });
    const body = JSON.parse(res.body).result;
    expect(body.serverInfo.name).toBe('fincontext-mcp-demo');
    expect(body.instructions).toMatch(/Frozen demo data/);
    expect(body.instructions).toContain('/buy?utm_source=mcp_demo');
  });

  test('POST /lead accepts a valid email with CORS headers', async () => {
    const res = await handler({
      httpMethod: 'POST',
      path: '/lead',
      body: JSON.stringify({ email: 'seller@shop.ru', source: 'hero' }),
    });
    expect(res.statusCode).toBe(200);
    expect(JSON.parse(res.body).ok).toBe(true);
    expect(res.headers['Access-Control-Allow-Origin']).toBe('*');
  });

  test('POST /lead rejects an invalid email with 400', async () => {
    const res = await handler({
      httpMethod: 'POST',
      path: '/lead',
      body: JSON.stringify({ email: 'not-an-email' }),
    });
    expect(res.statusCode).toBe(400);
    expect(JSON.parse(res.body).error).toBe('invalid_email');
  });

  test('MCP OPTIONS preflight returns 204 and allows the Pro key and protocol headers', async () => {
    const res = await handler({ httpMethod: 'OPTIONS', path: '/mcp' });
    expect(res.statusCode).toBe(204);
    expect(res.headers['Access-Control-Allow-Methods']).toContain('POST');
    expect(res.headers['Access-Control-Allow-Headers']).toContain('X-FinContext-Pro-Key');
    expect(res.headers['Access-Control-Allow-Headers']).toContain('MCP-Protocol-Version');
    expect(res.headers['Access-Control-Allow-Headers']).toContain('Last-Event-ID');
  });

  test('MCP JSON-RPC success, parse error and notification responses carry CORS headers', async () => {
    const success = await handler(post({ jsonrpc: '2.0', id: 1, method: 'initialize', params: {} }));
    expect(success.headers['Access-Control-Allow-Origin']).toBe('*');
    const error = await handler(post('{not json'));
    expect(error.headers['Access-Control-Allow-Origin']).toBe('*');
    const notification = await handler(post({ jsonrpc: '2.0', method: 'notifications/initialized' }));
    expect(notification.headers['Access-Control-Allow-Origin']).toBe('*');
  });

  test('notification-only POST returns 202 with empty body', async () => {
    const res = await handler(post({ jsonrpc: '2.0', method: 'notifications/initialized' }));
    expect(res.statusCode).toBe(202);
    expect(res.body).toBe('');
  });
});
