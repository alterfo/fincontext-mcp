'use strict';

const { handler } = require('../functions/mcp/index');
const { calculatorPage } = require('../src/calculator-page');

function resultOf(body) {
  const match = body.match(/<div id="result" class="result"([^>]*)>([\s\S]*?)<\/div>/);
  expect(match).not.toBeNull();
  return { attributes: match[1], html: match[2] };
}

describe('shareable calculator results', () => {
  test('llms.txt tells agents how to link a prefilled result', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/llms.txt' });
    expect(res.statusCode).toBe(200);
    expect(res.body).toContain('Query parameters balance, monthly, payout and delay prefill and render the result.');
  });

  test('calculator FAQ follows configured plan prices and days', () => {
    const html = calculatorPage('77000.00', '7700.00', 14);
    expect(html).toContain('77 000 ₽ в год или 7 700 ₽ на 14 дней. Пробный тариф — 1 900 ₽ на 14 дней. Публичная форма принимает только USDT в сети Tron (TRC-20)');
  });

  test('plain calculator stays hidden, empty, and uses a GET form', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/calculator' });
    expect(res.statusCode).toBe(200);
    expect(res.body).toContain('<form id="calcForm" method="get" action="/calculator">');
    for (const name of ['balance', 'monthly', 'payout']) {
      expect(res.body).toMatch(new RegExp(`name="${name}" type="number" min="0" step="1"`));
    }
    const result = resultOf(res.body);
    expect(result.attributes).toContain('hidden');
    expect(result.html).toBe('');
  });

  test('GET /calculator pairs visible calculation questions with FAQPage JSON-LD', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/calculator' });
    expect(res.statusCode).toBe(200);
    const blocks = [...res.body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    expect(blocks).toHaveLength(2);
    const faq = blocks.map((block) => JSON.parse(block[1])).find((data) => data['@type'] === 'FAQPage');
    expect(faq.mainEntity.map((item) => item.name)).toEqual([
      'Почему калькулятор показывает кассовый разрыв?',
      'Какие данные подставить?',
      'Учитывать ли резервный счёт?',
      'Насколько точен расчёт?',
      'Нужна ли лицензия для калькулятора?',
      'Сколько стоит лицензия Pro и как её оплатить?',
      'Что делать, если разрыв уже есть?',
    ]);
    for (const item of faq.mainEntity) {
      expect(res.body).toContain(
        `<details><summary>${item.name}</summary><p>${item.acceptedAnswer.text}</p></details>`
      );
    }
    expect(res.body.match(/<details>/g)).toHaveLength(7);
    expect(res.body).toContain('<section class="calc-faq" aria-labelledby="calculator-faq">');
    const afterHeading = res.body.slice(res.body.indexOf('<h2 id="calculator-faq">'));
    expect(afterHeading).toContain('<script type="application/ld+json">');
    expect(faq.mainEntity[3].acceptedAnswer.text).toContain('до 365 дней');
    expect(faq.mainEntity[3].acceptedAnswer.text).toContain('кредитные линии он тоже не учитывает');
    expect(res.body).toContain('кредитные линии он тоже не учитывает');
    expect(faq.mainEntity[5].acceptedAnswer.text).toContain(
      '49 000 ₽ в год или 5 900 ₽ на 30 дней. Пробный тариф — 1 900 ₽ на 14 дней. Публичная форма принимает только USDT в сети Tron (TRC-20)'
    );
  });

  test('GET query renders and prefills the same cash-gap result as the client', async () => {
    const res = await handler({
      httpMethod: 'GET',
      path: '/calculator',
      queryStringParameters: { balance: '60000', monthly: '300000', payout: '400000', delay: '14' },
    });
    expect(res.statusCode).toBe(200);
    expect(res.body).toContain('name="balance" type="number" min="0" step="1" placeholder="60 000" required value="60000"');
    expect(res.body).toContain('name="monthly" type="number" min="0" step="1" placeholder="300 000" required value="300000"');
    expect(res.body).toContain('name="payout" type="number" min="0" step="1" placeholder="400 000" required value="400000"');
    expect(res.body).toContain('name="delay" type="number" min="0" max="120" value="14" required');
    const result = resultOf(res.body);
    expect(result.attributes).not.toContain('hidden');
    expect(result.html).toContain('на <strong>6 дн.</strong>');
    expect(result.html).toContain('нехватка составит <strong>80 000 ₽</strong>');
    expect(result.html).toContain('остаток составит <strong>320 000 ₽</strong>');
    expect(result.html).toContain('id="copy-result-link"');
    expect(result.html).toContain('Скопировать ссылку на расчёт');
    expect(result.html).toContain('<span id="msg" role="status"></span>');
    expect(res.body.match(/<link rel="canonical" href="([^"]+)"/)[1]).toMatch(/\/calculator$/);
    expect(res.headers['Cache-Control']).toBe('no-store');
  });

  test('missing delay uses the same 14-day default as the form', async () => {
    const res = await handler({
      httpMethod: 'GET',
      path: '/calculator',
      queryStringParameters: { balance: '60000', monthly: '300000', payout: '0' },
    });
    expect(resultOf(res.body).html).toContain('При задержке выплаты на 14 дн. нехватка составит');
  });

  test.each([
    { balance: '<script>alert(1)</script>', monthly: '300000', payout: '400000', delay: '14' },
    { balance: '60000', monthly: '0', payout: '400000', delay: '14' },
    { balance: '60000', monthly: '300000', payout: '400000', delay: '121' },
    { balance: '60000', monthly: '300000', payout: '400000', delay: '1.5' },
    { balance: '60000.5', monthly: '300000', payout: '400000', delay: '14' },
  ])('invalid query does not render or reflect input: %j', async (query) => {
    const res = await handler({ httpMethod: 'GET', path: '/calculator', queryStringParameters: query });
    expect(res.statusCode).toBe(200);
    expect(resultOf(res.body).attributes).toContain('hidden');
    expect(res.body).not.toContain('<script>alert(1)</script>');
  });
});
