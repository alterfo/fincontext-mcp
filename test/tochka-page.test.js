'use strict';

const { handler } = require('../functions/mcp/index');
const { tochkaPage } = require('../src/tochka-page');

describe('Tochka connector guide', () => {
  test('GET /tochka serves an accurate read-only connector page', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/tochka' });
    expect(res.statusCode).toBe(200);
    expect(res.headers['Content-Type']).toMatch(/text\/html/);
    expect(res.body).toContain('<title>MCP-сервер для Точки: остатки и выписка для AI-агента — FinContext MCP</title>');
    expect(res.body).toContain('Остаток по каждому счёту');
    expect(res.body).toContain('Операции из выписки');
    expect(res.body).toContain('Коннектор только читает');
    expect(res.body).toContain('read-only токен Точки в Lockbox-секрет');
    expect(res.body).toContain('не продукт Точки');
    expect(res.body).toContain('собственный MCP-сервер</a>');
    expect(res.body).toContain('только читает данные и связывает выписку Точки с учётом МойСклад');
    expect(res.body).not.toMatch(/>\s*(?:aprox|Aprox)\s*</);
    expect(res.body).not.toContain('Wildberries');
    expect(res.body).not.toContain('Ozon');
    expect(res.body).not.toContain('1С');
  });

  test('the guide uses the configured price and tracks every funnel link', async () => {
    const html = tochkaPage('12345.00');
    expect(html).toContain('12 345 \u20bd');
    expect(html).toContain('href="/moysklad" data-track="cta_moysklad_tochka"');
    const funnel = html.match(/<a [^>]*href="\/(buy|demo|connect|support)(?:[?#][^"]*)?"[^>]*>/g) || [];
    expect(funnel).toHaveLength(6);
    for (const anchor of funnel) expect(anchor).toContain('data-track="');
    expect(html).toContain('href="/buy?plan=monthly" data-track="cta_buy_monthly_tochka"');
    expect(html).toContain('href="/buy?plan=trial" data-track="cta_buy_trial_tochka"');
  });

  test('sitemap and llms.txt list the Tochka guide', async () => {
    const sitemap = await handler({ httpMethod: 'GET', path: '/sitemap.xml' });
    expect(sitemap.body).toContain('/tochka</loc>');
    const llms = await handler({ httpMethod: 'GET', path: '/llms.txt' });
    expect(llms.body).toContain('/tochka): what the read-only bank connector reads');
  });
});
