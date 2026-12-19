'use strict';

const { handler } = require('../functions/mcp/index');
const { pageMeta, licensePage } = require('../src/buy-page');
const { payPage } = require('../src/pay-page');

const BASE = 'https://fincontext.oleg-sidorkin.ru';

describe('search metadata', () => {
  const original = process.env.PUBLIC_BASE_URL;

  beforeEach(() => {
    delete process.env.PUBLIC_BASE_URL;
  });

  afterAll(() => {
    if (original === undefined) delete process.env.PUBLIC_BASE_URL;
    else process.env.PUBLIC_BASE_URL = original;
  });

  test.each(['/', '/about', '/audit', '/demo', '/buy', '/support', '/calculator', '/cashgap', '/reconcile', '/connect', '/tochka', '/moysklad', '/prompts', '/privacy'])(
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
    expect(html).toContain('<meta property="og:image" content="https://shop.example/og-image.png">');
    expect(html).toContain('<meta property="og:image:width" content="1200">');
    expect(html).toContain('<meta property="og:image:height" content="630">');
    expect(html).toContain('<meta name="twitter:card" content="summary_large_image">');
    expect(html).toContain('<link rel="icon" href="/fincontext-icon.png" type="image/png">');
  });

  test('homepage links to both in-depth guides with tracked anchors', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/' });
    expect(res.body).toContain(
      '<a href="/cashgap" data-track="cta_cashgap_home">как посчитать кассовый разрыв</a>'
    );
    expect(res.body).toContain(
      '<a href="/reconcile" data-track="cta_reconcile_home">как сверить выписку с учётом</a>'
    );
  });

  test('reconcile guide links to the two connectors named in its explanation', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/reconcile' });
    expect(res.body).toContain('<a href="/tochka" data-track="cta_tochka_reconcile">Точки</a>');
    expect(res.body).toContain(
      '<a href="/moysklad" data-track="cta_moysklad_reconcile">МойСклад</a>'
    );
  });

  test.each([
    ['/about', '2026-12-18', '2026-12-19'],
    ['/prompts', '2026-12-18', '2026-12-19'],
    ['/cashgap', '2026-12-17', '2026-12-19'],
    ['/reconcile', '2026-12-18', '2026-12-19'],
    ['/connect', '2026-12-18', '2026-12-18'],
    ['/tochka', '2026-12-18', '2026-12-18'],
    ['/moysklad', '2026-12-18', '2026-12-18'],
  ])('%s publishes Article JSON-LD that matches its title, description and canonical URL', async (path, published, modified) => {
    const res = await handler({ httpMethod: 'GET', path });
    const title = res.body.match(/<title>([\s\S]*?)<\/title>/)[1];
    const description = res.body.match(/<meta name="description" content="([^"]*)"/)[1];
    const data = [...res.body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .map((match) => JSON.parse(match[1]))
      .find((item) => item['@type'] === 'Article');
    expect(data).toBeDefined();
    expect(data.headline).toBe(title);
    expect(data.description).toBe(description);
    expect(data.url).toBe(`${BASE}${path}`);
    expect(data.mainEntityOfPage).toEqual({ '@type': 'WebPage', '@id': `${BASE}${path}` });
    expect(data.image).toEqual([`${BASE}/og-image.png`]);
    expect(data.inLanguage).toBe('ru-RU');
    expect(data.datePublished).toBe(published);
    expect(data.dateModified).toBe(modified);
    expect(data.author.name).toBe('FinContext MCP');
    expect(data.author.url).toBe(`${BASE}/about`);
    expect(data.author.sameAs).toContain('https://github.com/alterfo/fincontext-mcp');
    expect(data.publisher.url).toBe(`${BASE}/about`);
    expect(data.publisher.sameAs).toContain('https://github.com/alterfo/fincontext-mcp');
    expect(res.body.match(/property="og:type"/g)).toHaveLength(1);
    expect(res.body).toContain('<meta property="og:type" content="article">');
    expect(res.body).toContain(`<meta property="article:published_time" content="${published}T00:00:00.000Z">`);
    expect(res.body).toContain(`<meta property="article:modified_time" content="${modified}T00:00:00.000Z">`);
  });

  test('pageMeta only adds article JSON-LD and article Open Graph metadata when the page opts in', () => {
    const plain = pageMeta('Описание', '/buy', 'Заголовок');
    expect(plain).not.toContain('"@type":"Article"');
    expect(plain).toContain('<meta property="og:type" content="website">');
    expect(plain).not.toContain('article:published_time');
    const marked = pageMeta('Описание', '/guide', 'Заголовок', {
      datePublished: '2026-12-18',
      dateModified: '2026-12-18',
    });
    expect(marked).toContain('"@type":"Article"');
    expect(marked).toContain('<meta property="og:type" content="article">');
    expect(marked).toContain('<meta property="article:published_time" content="2026-12-18T00:00:00.000Z">');
    expect(marked).toContain('<meta property="article:modified_time" content="2026-12-18T00:00:00.000Z">');
  });

  test('calculator publishes free WebApplication structured data', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/calculator' });
    const data = [...res.body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .map((match) => JSON.parse(match[1]))
      .find((item) => item['@type'] === 'WebApplication');
    expect(data).toBeDefined();
    expect(data.name).toBe('Калькулятор кассового разрыва');
    expect(data.description).toBe(res.body.match(/<meta name="description" content="([^"]*)"/)[1]);
    expect(data.url).toBe(`${BASE}/calculator`);
    expect(data.applicationCategory).toBe('FinanceApplication');
    expect(data.isAccessibleForFree).toBe(true);
    expect(data.inLanguage).toBe('ru-RU');
    expect(data.offers).toEqual({ '@type': 'Offer', price: '0', priceCurrency: 'RUB' });
    expect(data.publisher.name).toBe('FinContext MCP');
  });

  test('homepage declares the FinContext MCP website and organization identity', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/' });
    const blocks = [...res.body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .map((match) => JSON.parse(match[1]));
    const site = blocks.find((item) => item['@type'] === 'WebSite');
    const organization = blocks.find((item) => item['@type'] === 'Organization');
    expect(site).toBeDefined();
    expect(site.name).toBe('FinContext MCP');
    expect(site.url).toBe(`${BASE}/`);
    expect(site.inLanguage).toBe('ru-RU');
    expect(site.publisher).toEqual({ '@id': `${BASE}/#organization` });
    expect(organization).toBeDefined();
    expect(organization.url).toBe(`${BASE}/about`);
    expect(organization.logo).toBe(`${BASE}/fincontext-icon.png`);
    expect(organization.sameAs).toEqual([
      'https://github.com/alterfo/fincontext-mcp',
      'https://habr.com/ru/articles/1121634/',
      'https://habr.com/ru/articles/1121640/',
      'https://vc.ru/life/3330711-kak-rasschitat-kassovyy-razryv-sellera',
      'https://dev.to/amiwho/fincontext-mcp-a-self-hosted-mcp-server-for-russian-smb-cash-flow-4pn6',
    ]);
    expect(organization.founder).toEqual({
      '@type': 'Person',
      name: 'Олег Сидоркин',
      url: 'https://oleg-sidorkin.ru/cv',
      sameAs: ['https://github.com/alterfo'],
    });
  });


  test.each(['/about', '/demo', '/buy', '/support', '/calculator', '/cashgap', '/reconcile', '/connect', '/tochka', '/moysklad', '/prompts', '/privacy'])(
    '%s has a social preview title, description and image',
    async (path) => {
      const res = await handler({ httpMethod: 'GET', path });
      expect(res.statusCode).toBe(200);
      expect(res.body.match(/property="og:title"/g)).toHaveLength(1);
      expect(res.body.match(/property="og:description"/g)).toHaveLength(1);
      expect(res.body).toContain(`property="og:image" content="${BASE}/og-image.png"`);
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
