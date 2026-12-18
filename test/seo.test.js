'use strict';

const { handler } = require('../functions/mcp/index');
const { pageMeta, licensePage } = require('../src/buy-page');
const { payPage } = require('../src/pay-page');

const BASE = 'https://d5ddkcpsmc9uets0n8s8.kocrdvxt.apigw.yandexcloud.net';

describe('search metadata', () => {
  const original = process.env.PUBLIC_BASE_URL;

  beforeEach(() => {
    delete process.env.PUBLIC_BASE_URL;
  });

  afterAll(() => {
    if (original === undefined) delete process.env.PUBLIC_BASE_URL;
    else process.env.PUBLIC_BASE_URL = original;
  });

  test.each(['/', '/audit', '/demo', '/buy', '/support', '/calculator', '/cashgap', '/reconcile', '/connect', '/tochka', '/moysklad', '/privacy'])(
    '%s has one description and one canonical URL',
    async (path) => {
      const res = await handler({ httpMethod: 'GET', path });
      expect(res.statusCode).toBe(200);
      expect(res.body.match(/<meta name="description"/g)).toHaveLength(1);
      expect(res.body.match(/<link rel="icon" /g)).toHaveLength(1);
      expect(res.body).toContain(`<link rel="canonical" href="${BASE}${path}"`);
      expect(res.body.match(/<link rel="canonical"/g)).toHaveLength(1);
    }
  );

  test('pageMeta uses the configured public base and escapes attributes', () => {
    process.env.PUBLIC_BASE_URL = 'https://shop.example/';
    const html = pageMeta('Текст "в кавычках"', '/buy', 'Заголовок "Pro"');
    expect(html).toContain('<meta name="description" content="Текст &quot;в кавычках&quot;">');
    expect(html).toContain('<link rel="canonical" href="https://shop.example/buy">');
    expect(html).toContain('<meta property="og:title" content="Заголовок &quot;Pro&quot;">');
    expect(html).toContain('<meta property="og:description" content="Текст &quot;в кавычках&quot;">');
    expect(html).toContain('<meta property="og:url" content="https://shop.example/buy">');
    expect(html).toContain('<meta property="og:image" content="https://shop.example/fincontext-icon.png">');
    expect(html).toContain('<link rel="icon" href="/fincontext-icon.png" type="image/png">');
  });

  test.each(['/demo', '/buy', '/support', '/calculator', '/cashgap', '/reconcile', '/connect', '/tochka', '/moysklad', '/privacy'])(
    '%s has a social preview title, description and image',
    async (path) => {
      const res = await handler({ httpMethod: 'GET', path });
      expect(res.statusCode).toBe(200);
      expect(res.body.match(/property="og:title"/g)).toHaveLength(1);
      expect(res.body.match(/property="og:description"/g)).toHaveLength(1);
      expect(res.body).toContain(`property="og:image" content="${BASE}/fincontext-icon.png"`);
      expect(res.body.match(/name="twitter:card"/g)).toHaveLength(1);
    }
  );

  test('order-specific pages are excluded from search indexing', () => {
    const id = '11111111-1111-4111-8111-111111111111';
    const paid = licensePage({
      status: 'paid',
      license: 'abc.def',
      orderId: id,
      expiresAt: '2099-12-17T20:40:00.000Z',
    });
    const pending = licensePage({ status: 'pending', orderId: id, method: 'crypto' });
    const pay = payPage({ id, amount_usdt: '588.35' }, { address: 'TADDR' });
    for (const html of [paid, pending, pay]) {
      expect(html).toContain('<meta name="robots" content="noindex, nofollow">');
      expect(html.match(/<link rel="icon" /g)).toHaveLength(1);
    }
  });
});
