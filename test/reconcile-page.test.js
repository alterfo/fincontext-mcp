'use strict';

const { handler } = require('../functions/mcp/index');
const { reconcilePage } = require('../src/reconcile-page');

describe('bank reconciliation guide', () => {
  test('GET /reconcile serves accuracy caveats and the reconcile exception types', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/reconcile' });
    expect(res.statusCode).toBe(200);
    expect(res.headers['Content-Type']).toMatch(/text\/html/);
    expect(res.body).toContain('<title>Сверка банковской выписки с учётом: чек-лист расхождений — FinContext MCP</title>');
    expect(res.body).toContain('<h1>Сверка выписки с учётом: где искать расхождения</h1>');
    expect(res.body).toContain('Совпадение суммы само по себе не доказывает совпадение платежа');
    expect(res.body).toContain('<code>missing_in_ledger</code>');
    expect(res.body).toContain('<code>purpose_ambiguous</code>');
    expect(res.body).toContain('read-only данные');
    expect(res.body).not.toContain('Wildberries');
    expect(res.body).not.toContain('Ozon');
    expect(res.body).not.toContain('1С');
  });

  test('the guide uses the configured price and tracks every funnel link', async () => {
    const html = reconcilePage('12345.00');
    expect(html).toContain('12 345 \u20bd');
    expect(html).toContain('href="/cashgap" data-track="cta_cashgap_reconcile"');
    const funnel = html.match(/<a [^>]*href="\/(buy|demo|support)(?:[?#][^"]*)?"[^>]*>/g) || [];
    expect(funnel).toHaveLength(4);
    for (const anchor of funnel) expect(anchor).toContain('data-track="');
    expect(html).toContain('href="/buy?plan=monthly" data-track="cta_buy_monthly_reconcile"');
  });

  test('connector guides link the article and search surfaces list it', async () => {
    const tochka = await handler({ httpMethod: 'GET', path: '/tochka' });
    const moysklad = await handler({ httpMethod: 'GET', path: '/moysklad' });
    expect(tochka.body).toContain('href="/reconcile" data-track="cta_reconcile_tochka"');
    expect(moysklad.body).toContain('href="/reconcile" data-track="cta_reconcile_moysklad"');
    const sitemap = await handler({ httpMethod: 'GET', path: '/sitemap.xml' });
    expect(sitemap.body).toContain('/reconcile</loc>');
    const llms = await handler({ httpMethod: 'GET', path: '/llms.txt' });
    expect(llms.body).toContain('/reconcile): checklist');
  });
});
