'use strict';

const { handler } = require('../functions/mcp/index');
const { CASHGAP_FAQ } = require('../src/cashgap-page');

describe('cash-gap guide FAQ', () => {
  test('visible FAQ and FAQPage JSON-LD contain the same unique questions and answers', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/cashgap' });
    expect(res.statusCode).toBe(200);
    expect(CASHGAP_FAQ).toHaveLength(4);
    expect(new Set(CASHGAP_FAQ.map((item) => item.question)).size).toBe(CASHGAP_FAQ.length);
    const heading = res.body.indexOf('<h2 id="faq">Частые вопросы о кассовом разрыве</h2>');
    const scripts = [...res.body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    const faq = scripts.map((match) => JSON.parse(match[1])).filter((item) => item['@type'] === 'FAQPage');
    expect(faq).toHaveLength(1);
    expect(faq[0].mainEntity).toHaveLength(CASHGAP_FAQ.length);
    CASHGAP_FAQ.forEach((item, index) => {
      expect(item.answer.length).toBeGreaterThan(80);
      expect(faq[0].mainEntity[index]).toEqual({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      });
      expect(res.body).toContain(`<summary>${item.question}</summary>`);
      expect(res.body).toContain(`<p>${item.answer}</p>`);
    });
    const faqScript = scripts.find((match) => match[1].includes('"@type":"FAQPage"'));
    expect(faqScript.index).toBeGreaterThan(heading);
    expect(faqScript[0]).toMatch(/^<script type="application\/ld\+json">/);
    expect(faqScript.index + faqScript[0].length).toBeLessThan(res.body.indexOf('</article>'));
  });

  test('the guide explains the gap-to-funding calculation without contradicting the article example', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/cashgap' });
    expect(res.body).toContain('Разрыв = 260 000 − 180 000 = 80 000 ₽.');
    expect(res.body).toContain('включая резервный, если деньги с него доступны для платежей');
    expect(res.body).toContain('Кредитную линию в остаток не включайте: это лимит, который ещё надо выбрать.');
    expect(CASHGAP_FAQ[1].answer).toContain('ожидаемые поступления до той же даты');
    expect(CASHGAP_FAQ[3].answer).toContain('первый день разрыва, максимальный дефицит и дата его достижения');
    expect(CASHGAP_FAQ[3].answer).toContain('Кредитные линии и другое финансирование не входят в расчёт');
  });

  test('puts the tracked calculator link before the explanation', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/cashgap' });
    const link = 'href="/calculator" data-track="cta_calculator_cashgap"';
    expect(res.body.match(new RegExp(link, 'g'))).toHaveLength(1);
    expect(res.body.indexOf(link)).toBeLessThan(res.body.indexOf('<h2>Что такое кассовый разрыв</h2>'));
  });
});
