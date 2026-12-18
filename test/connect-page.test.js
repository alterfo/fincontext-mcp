'use strict';

const { handler } = require('../functions/mcp/index');
const { connectPage } = require('../src/connect-page');

describe('client connection guide', () => {
  test('GET /connect serves a Cline and Streamable HTTP guide', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/connect' });
    expect(res.statusCode).toBe(200);
    expect(res.headers['Content-Type']).toMatch(/text\/html/);
    expect(res.body).toContain('<title>Подключить FinContext MCP к Cline — инструкция</title>');
    expect(res.body).toContain('MCP Servers → Add Server → Remote (Streamable HTTP)');
    expect(res.body).toContain('https://fincontext.oleg-sidorkin.ru/demo/mcp');
    expect(res.body).toContain('streamableHttp');
    expect(res.body).toContain('tools/list');
    expect(res.body).toContain('FINCONTEXT_PRO_KEY');
    expect(res.body).toContain('X-FinContext-Pro-Key');
    expect(res.body).toContain('terraform output -raw mcp_endpoint');
    expect(res.body).toContain('get_cash_position');
    expect(res.body).toContain('cashgap_forecast');
    expect(res.body).toContain('Можно начать без Pro-ключа');
    expect(res.body).toContain('работают бесплатно');
    expect(res.body).toContain('article code { overflow-wrap: anywhere; }');
    expect(res.body).not.toMatch(/>\s*(?:aprox|Aprox)\s*</);
  });

  test('every guide call to action is tracked', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/connect' });
    const funnel = res.body.match(/<a [^>]*href="\/(buy|demo|support)(?:[?#][^"]*)?"[^>]*>/g) || [];
    expect(funnel.length).toBe(5);
    for (const anchor of funnel) expect(anchor).toContain('data-track="');
    expect(res.body).toContain('href="/demo" data-track="cta_demo_connect"');
    expect(res.body).toContain('href="/buy?plan=annual" data-track="cta_buy_connect"');
    expect(res.body).toContain('href="/buy?plan=trial" data-track="cta_buy_trial_connect"');
    expect(res.body).toContain('data-track="cta_buy_connect">Купить на год — 49 000 ₽</a>');
    expect(res.body).toContain('href="/buy?plan=monthly" data-track="cta_buy_monthly_connect"');
    expect(res.body).toContain('href="/support" data-track="cta_support_connect"');
  });

  test('guide offers tracked copy buttons for the client JSON and curl command', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/connect' });
    expect(res.body).toContain('<code id="client-config">');
    expect(res.body).toContain('<code id="curl-request">');
    expect(res.body).toContain('id="copy-config" data-track="connect_copy_config"');
    expect(res.body).toContain('id="copy-curl" data-track="connect_copy_curl"');
    expect(res.body).toContain('<p id="msg" class="msg" role="status"></p>');
    expect(res.body).toContain("copyText(document.getElementById('client-config').textContent, null, 'JSON скопирован.')");
    expect(res.body).toContain("copyText(document.getElementById('curl-request').textContent, null, 'Команда curl скопирована.')");
  });

  test('the demo endpoint follows PUBLIC_BASE_URL and has no trailing slash', () => {
    const original = process.env.PUBLIC_BASE_URL;
    process.env.PUBLIC_BASE_URL = 'https://shop.example/';
    const html = connectPage();
    if (original === undefined) delete process.env.PUBLIC_BASE_URL;
    else process.env.PUBLIC_BASE_URL = original;
    expect(html).toContain('https://shop.example/demo/mcp');
    expect(html).not.toContain('https://shop.example//demo/mcp');
  });

  test('the sitemap lists the guide', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/sitemap.xml' });
    expect(res.statusCode).toBe(200);
    expect(res.body).toContain('/connect</loc>');
  });
});
