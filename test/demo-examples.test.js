'use strict';

const { handler } = require('../functions/mcp/index');
const { formatRub } = require('../src/buy-page');

async function demo(tool) {
  const res = await handler({ httpMethod: 'POST', path: '/demo', body: JSON.stringify({ tool }) });
  expect(res.statusCode).toBe(200);
  return JSON.parse(res.body).result;
}

describe('server-rendered demo examples', () => {
  test('GET /demo describes the frozen results in HTML without running client JavaScript', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/demo' });
    expect(res.statusCode).toBe(200);
    expect(res.body).toContain('<h2 id="demo-examples">Что показывают четыре инструмента</h2>');
    expect(res.body).toContain('остаток <strong>18 000 000 ₽</strong>');
    expect(res.body).toContain('платёж <strong>3 800 000 ₽</strong> по документу 00003');
    expect(res.body).toContain('<strong>6</strong> совпадений на <strong>32 520 000 ₽</strong>');
    expect(res.body).toContain(
      '<strong>первый разрыв 12 августа</strong>; максимальный дефицит <strong>10 000 000 ₽</strong> с 16 августа'
    );
    expect(res.body).toContain('href="/cashgap" data-track="cta_cashgap_demo_examples"');
    expect(res.body).toContain('href="/reconcile" data-track="cta_reconcile_demo_examples"');
  });

  test('the static examples still match the current frozen demo outputs', async () => {
    const cash = await demo('get_cash_position');
    expect(formatRub(cash.total.amount / 100)).toBe('18 000 000 ₽');
    const payment = await demo('check_payment');
    expect(payment.status).toBe('found');
    expect(payment.matches).toHaveLength(4);
    expect(formatRub(payment.matches[0].transaction.amount / 100)).toBe('3 800 000 ₽');
    const reconcile = await demo('reconcile');
    expect(reconcile.summary).toMatchObject({
      matched: 6,
      unmatched_bank: 1,
      unmatched_ledger: 1,
      partial: 1,
    });
    expect(formatRub(reconcile.summary.matched_amount / 100)).toBe('32 520 000 ₽');
    const forecast = await demo('cashgap_forecast');
    expect(forecast.gap).toMatchObject({
      will_occur: true,
      first_gap_date: '2026-08-12',
      deficit_amount: 1000000000,
      max_deficit_date: '2026-08-16',
    });
    expect(formatRub(forecast.gap.deficit_amount / 100)).toBe('10 000 000 ₽');
    expect(forecast.horizon_days).toBe(30);
  });

  test('GET /demo pairs visible questions with FAQPage JSON-LD', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/demo' });
    expect(res.statusCode).toBe(200);
    const blocks = [...res.body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    expect(blocks).toHaveLength(1);
    const ld = JSON.parse(blocks[0][1]);
    expect(ld['@type']).toBe('FAQPage');
    expect(ld.mainEntity.map((item) => item.name)).toEqual([
      'Демо использует мои банковские данные?',
      'Нужен ли ключ для демо?',
      'Как подключить демо к MCP-клиенту?',
      'Что будет после демо?',
    ]);
    for (const item of ld.mainEntity) {
      expect(res.body).toContain(
        `<details><summary>${item.name}</summary><p>${item.acceptedAnswer.text}</p></details>`
      );
    }
    expect(res.body.match(/<details>/g)).toHaveLength(4);
    expect(res.body).toContain('<section class="demo-faq" aria-labelledby="demo-faq">');
    expect(res.body.indexOf('application/ld+json')).toBeGreaterThan(res.body.indexOf('<h2 id="demo-faq">'));
    expect(ld.mainEntity[2].acceptedAnswer.text).toContain('/demo/mcp');
  });
});
