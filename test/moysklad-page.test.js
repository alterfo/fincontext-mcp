'use strict';

const { handler } = require('../functions/mcp/index');
const { moyskladPage } = require('../src/moysklad-page');

describe('MoySklad connector guide', () => {
  test('GET /moysklad distinguishes ledger documents from bank cash', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/moysklad' });
    expect(res.statusCode).toBe(200);
    expect(res.headers['Content-Type']).toMatch(/text\/html/);
    expect(res.body).toContain('<title>MCP-сервер для МойСклад: платежи и сверка с банком — FinContext MCP</title>');
    expect(res.body).toContain('Входящие платежи <code>paymentin</code>');
    expect(res.body).toContain('Исходящие платежи <code>paymentout</code>');
    expect(res.body).toContain('МойСклад не сообщает остаток денег на расчётном счёте');
    expect(res.body).toContain('Товары, заказы, складские остатки и касса в коннектор не входят');
    expect(res.body).toContain('стороннее платное решение SOLOpreneur</a>');
    expect(res.body).toContain('FinContext MCP не заменяет его');
    expect(res.body).toContain('Токен МойСклад лежит в вашем Yandex Lockbox');
    expect(res.body).toContain('https://api.moysklad.ru/api/remap/1.2');
    expect(res.body).not.toMatch(/>\s*(?:aprox|Aprox)\s*</);
    expect(res.body).not.toContain('Wildberries');
    expect(res.body).not.toContain('Ozon');
    expect(res.body).not.toContain('1С');
  });

  test('the guide uses the configured price and tracks its internal links', async () => {
    const html = moyskladPage('12345.00');
    expect(html).toContain('12 345 \u20bd');
    const funnel = html.match(/<a [^>]*href="\/(buy|demo|connect|tochka|support)(?:[?#][^"]*)?"[^>]*>/g) || [];
    expect(funnel).toHaveLength(7);
    for (const anchor of funnel) expect(anchor).toContain('data-track="');
    expect(html).toContain('href="/buy?plan=monthly" data-track="cta_buy_monthly_moysklad"');
    expect(html).toContain('href="/buy?plan=trial" data-track="cta_buy_trial_moysklad"');
  });

  test('the Tochka guide links the MoySklad guide and the sitemap and llms.txt list it', async () => {
    const tochka = await handler({ httpMethod: 'GET', path: '/tochka' });
    expect(tochka.body).toContain('href="/moysklad" data-track="cta_moysklad_tochka"');
    const sitemap = await handler({ httpMethod: 'GET', path: '/sitemap.xml' });
    expect(sitemap.body).toContain('/moysklad</loc>');
    const llms = await handler({ httpMethod: 'GET', path: '/llms.txt' });
    expect(llms.body).toContain('/moysklad): accounting payments');
  });
});
