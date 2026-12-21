'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { handler } = require('../functions/mcp/index');

const root = path.join(__dirname, '..');

describe('aprox landing', () => {
  test('landing and deployed assets are identical', () => {
    for (const name of ['index.html', 'app.js', 'styles.css']) {
      const a = fs.readFileSync(path.join(root, 'landing-aprox', name), 'utf8');
      const b = fs.readFileSync(path.join(root, 'functions/mcp/aprox-assets', name), 'utf8');
      expect(b).toBe(a);
    }
    expect(
      fs
        .readFileSync(path.join(root, 'landing-aprox/fincontext-icon.png'))
        .equals(fs.readFileSync(path.join(root, 'functions/mcp/aprox-assets/fincontext-icon.png')))
    ).toBe(true);
    expect(
      fs
        .readFileSync(path.join(root, 'landing-aprox/og-image.png'))
        .equals(fs.readFileSync(path.join(root, 'functions/mcp/aprox-assets/og-image.png')))
    ).toBe(true);
  });

  test('mobile hero compacts on short phones and keeps the primary demo action above the fold', () => {
    const css = fs.readFileSync(path.join(root, 'landing-aprox/styles.css'), 'utf8');
    expect(css).toContain('.hero { padding-top: 24px; padding-bottom: 48px; }');
    expect(css).toContain('.hero h1 { font-size: clamp(28px, 8vw, 32px); margin-bottom: 16px; text-wrap: balance; }');
    expect(css).toContain('.hero .lead { font-size: 15px; line-height: 1.6; }');
    expect(css).toContain('.hero .hero-proof { display: none; }');
    expect(css).toContain('.hero-actions { margin-top: 16px; gap: 10px; }');
    expect(css).toContain('.hero-actions .btn { width: 100%; justify-content: center; }');
    expect(css).toContain('.btn { max-width: 100%; white-space: normal; text-align: center; justify-content: center; }');
    const html = fs.readFileSync(path.join(root, 'landing-aprox/index.html'), 'utf8');
    expect(html).toContain('прогноз для <span class="nowrap">AI-агента</span>');
    expect(html).toContain('<p class="hero-proof">');
  });

  test('landing exposes the served social preview image', async () => {
    const home = await handler({ httpMethod: 'GET', path: '/' });
    const title = 'FinContext MCP для Точки и МойСклад — финансы для AI-агента';
    const description =
      'FinContext MCP — self-hosted MCP-сервер: остатки Точки, сверка с МойСклад, прогноз кассового разрыва. Pro от 1 900 ₽ за 14 дней, оплата USDT, демо без ключа.';
    expect(description.length).toBeLessThanOrEqual(160);
    expect(home.body).toContain(`<title>${title}</title>`);
    expect(home.body).toContain(`<meta property="og:title" content="${title}" />`);
    expect(home.body).toContain(`<meta name="twitter:title" content="${title}" />`);
    expect(home.body).toContain(`<meta name="description" content="${description}" />`);
    expect(home.body).toContain(`<meta property="og:description" content="${description}" />`);
    expect(home.body).toContain(`<meta name="twitter:description" content="${description}" />`);
    expect(home.body).toContain('<meta name="google-site-verification" content="gOmoB2MD5otGYCowu1GKh64v2jjpcbj1R6H817Uwb0Q" />');
    expect(home.body).toContain('<meta name="yandex-verification" content="4bca214bf505f42c" />');
    expect(home.body).not.toContain('fonts.googleapis.com');
    expect(home.body).not.toContain('fonts.gstatic.com');
    const productLd = [...home.body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .map((match) => JSON.parse(match[1]))
      .find((data) => data['@type'] === 'Product');
    expect(productLd.description).toBe(description);
    expect(productLd.url).toBe('https://fincontext.oleg-sidorkin.ru/');
    expect(productLd.image).toEqual(['https://fincontext.oleg-sidorkin.ru/og-image.png']);
    expect(productLd.brand).toEqual({ '@id': 'https://fincontext.oleg-sidorkin.ru/#organization' });
    expect(productLd.sameAs).toEqual(['https://github.com/alterfo/fincontext-mcp']);
    expect(productLd.offers.map((offer) => offer.price)).toEqual(['1900', '5900', '49000']);
    expect(productLd.offers[0].url).toContain('/buy?plan=trial');
    expect(productLd.offers[1].url).toContain('/buy?plan=monthly');
    expect(home.body).toContain('<p class="lead">MCP-сервер для российского малого бизнеса.');
    const head = home.body.match(/<head>([\s\S]*?)<\/head>/)[1];
    expect(head).not.toContain('Wildberries');
    expect(head).not.toContain('Ozon');
    expect(home.body).toContain(
      'property="og:image" content="https://fincontext.oleg-sidorkin.ru/og-image.png"'
    );
    expect(home.body).toContain(
      'name="twitter:image" content="https://fincontext.oleg-sidorkin.ru/og-image.png"'
    );
    expect(home.body).toContain('property="og:image:width" content="1200"');
    expect(home.body).toContain('property="og:image:height" content="630"');
    expect(home.body).toContain('name="twitter:card" content="summary_large_image"');
    const image = await handler({ httpMethod: 'GET', path: '/fincontext-icon.png' });
    expect(image.statusCode).toBe(200);
    expect(image.headers['Content-Type']).toBe('image/png');
    expect(image.isBase64Encoded).toBe(true);
    expect(Buffer.from(image.body, 'base64').equals(fs.readFileSync(path.join(root, 'fincontext-icon.png')))).toBe(true);
    const preview = await handler({ httpMethod: 'GET', path: '/og-image.png' });
    expect(preview.statusCode).toBe(200);
    expect(preview.headers['Content-Type']).toBe('image/png');
    expect(preview.isBase64Encoded).toBe(true);
    const previewBytes = Buffer.from(preview.body, 'base64');
    expect(previewBytes.equals(fs.readFileSync(path.join(root, 'landing-aprox/og-image.png')))).toBe(true);
    expect(previewBytes.readUInt32BE(16)).toBe(1200);
    expect(previewBytes.readUInt32BE(20)).toBe(630);
  });

  test('homepage inline favicon is a valid base64-encoded SVG', () => {
    const html = fs.readFileSync(path.join(root, 'landing-aprox/index.html'), 'utf8');
    const match = html.match(/<link rel="icon" type="image\/svg\+xml" href="data:image\/svg\+xml;base64,([^"]+)" \/>/);
    expect(match).not.toBeNull();
    expect(match[1]).toMatch(/^[A-Za-z0-9+/=]+$/);
    const svg = Buffer.from(match[1], 'base64').toString('utf8');
    expect(svg.startsWith('<svg')).toBe(true);
    expect(svg.endsWith('</svg>')).toBe(true);
    expect(svg).toContain("fill='#38bdf8'");
  });

  test('landing does not promise unimplemented 1C and Kontur connectors', async () => {
    const home = await handler({ httpMethod: 'GET', path: '/' });
    expect(home.body).not.toContain('коннекторы 1С и Контур');
  });

  test('legacy API Gateway GET links redirect permanently to the canonical site', async () => {
    const legacyHost = 'd5ddkcpsmc9uets0n8s8.kocrdvxt.apigw.yandexcloud.net';
    const res = await handler({
      httpMethod: 'GET',
      path: '/calculator',
      headers: { host: legacyHost },
      queryStringParameters: {
        balance: '180000',
        monthly: '600000',
        payout: '400000',
        delay: '14',
        utm_source: 'habr',
      },
    });
    expect(res.statusCode).toBe(301);
    expect(res.headers['Cache-Control']).toBe('public, max-age=3600');
    const target = new URL(res.headers.Location);
    expect(target.origin).toBe('https://fincontext.oleg-sidorkin.ru');
    expect(target.pathname).toBe('/calculator');
    expect(target.searchParams.get('balance')).toBe('180000');
    expect(target.searchParams.get('monthly')).toBe('600000');
    expect(target.searchParams.get('payout')).toBe('400000');
    expect(target.searchParams.get('delay')).toBe('14');
    expect(target.searchParams.get('utm_source')).toBe('habr');

    const root = await handler({ httpMethod: 'GET', path: '/', headers: { Host: legacyHost } });
    expect(root.statusCode).toBe(301);
    expect(root.headers.Location).toBe('https://fincontext.oleg-sidorkin.ru/');

    const canonical = await handler({
      httpMethod: 'GET',
      path: '/',
      headers: { host: 'fincontext.oleg-sidorkin.ru' },
    });
    expect(canonical.statusCode).toBe(200);

    const api = await handler({
      httpMethod: 'GET',
      url: '/demo/mcp',
      path: '/{url+}',
      headers: { host: legacyHost },
    });
    expect(api.statusCode).toBe(301);
    expect(api.headers.Location).toBe('https://fincontext.oleg-sidorkin.ru/demo');
    const rpc = await handler({
      httpMethod: 'POST',
      path: '/demo/mcp',
      headers: { host: legacyHost },
      body: '{"jsonrpc":"2.0","id":1,"method":"tools/list"}',
    });
    expect(rpc.statusCode).toBe(200);
    const rpcViaGateway = await handler({
      httpMethod: 'POST',
      url: '/demo/mcp',
      path: '/{url+}',
      headers: { host: legacyHost },
      body: '{"jsonrpc":"2.0","id":1,"method":"tools/list"}',
    });
    expect(rpcViaGateway.statusCode).toBe(200);
  });

  test('homepage FAQ schema matches the visible buyer answers', async () => {
    const home = await handler({ httpMethod: 'GET', path: '/' });
    const faq = [...home.body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .map((match) => JSON.parse(match[1]))
      .find((data) => data['@type'] === 'FAQPage');
    expect(faq.mainEntity).toHaveLength(8);
    expect(faq.mainEntity[6].name).toBe('Остаток считается по всем счетам?');
    expect(faq.mainEntity[6].acceptedAnswer.text).toContain('Если резервный счёт подключён');
    expect(faq.mainEntity[7].name).toBe('Как оплатить лицензию?');
    expect(faq.mainEntity[7].acceptedAnswer.text).toContain('только USDT в сети Tron (TRC-20)');
    expect(faq.mainEntity[7].acceptedAnswer.text).toContain('Email указывать необязательно');
    expect(home.body).toContain(
      'Оплата — только USDT (TRC-20). Точную сумму и адрес кошелька страница покажет после создания заказа; email необязателен.'
    );
    const visible = home.body
      .replace(/<script[\s\S]*?<\/script>/g, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .replace(/\s+([.,:;])/g, '$1');
    for (const item of faq.mainEntity) {
      expect(item['@type']).toBe('Question');
      expect(visible).toContain(item.name);
      expect(visible).toContain(item.acceptedAnswer.text);
    }
    expect(home.body).toContain('<section id="faq"');
  });

  test('landing describes only the shipped connectors, tools and prices', async () => {
    const home = await handler({ httpMethod: 'GET', path: '/' });
    for (const stale of [
      'Внедрение (пилот)',
      '250 000 – 600 000',
      '20 000 – 60 000',
      'замороженного капитала',
      'Подключаются Wildberries, Ozon и 1С',
    ]) {
      expect(home.body).not.toContain(stale);
    }
    expect(home.body).toContain('В поставке два коннектора.');
    expect(home.body).toContain('<strong>Точка</strong> даёт счета, выписки и операции.');
    expect(home.body).toContain('<strong>МойСклад</strong> — входящие и исходящие платежи из учёта.');
    expect(home.body).toContain(
      'Отдельных коннекторов к API Wildberries, Ozon, 1С или Контура сейчас нет.'
    );
    expect(home.body).toContain('49 000 ₽ в год или 5 900 ₽ на 30 дней.');
    expect(home.body).toContain('Годовой тариф — около 4 083 ₽ в месяц.');
    expect(home.body).not.toContain('сразу после оплаты');
    expect(home.body).not.toContain('₽/мес.');
  });

  test('annual checkout anchors name only the annual price', async () => {
    for (const pagePath of ['/', '/calculator', '/connect', '/demo', '/cashgap', '/tochka', '/moysklad']) {
      const res = await handler({ httpMethod: 'GET', path: pagePath });
      expect(res.statusCode).toBe(200);
      const annualLinks = [...res.body.matchAll(/<a\b[^>]*href="\/buy\?plan=annual"[^>]*>([\s\S]*?)<\/a>/g)];
      expect(annualLinks.length).toBeGreaterThan(0);
      for (const [, label] of annualLinks) expect(label).not.toContain('в год или');
    }
  });

  test('every homepage in-page navigation link points at an existing section', async () => {
    const home = await handler({ httpMethod: 'GET', path: '/' });
    const ids = new Set([...home.body.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
    const hashLinks = [...home.body.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
    expect(hashLinks.length).toBeGreaterThan(0);
    expect(hashLinks.filter((id) => !ids.has(id))).toEqual([]);
  });

  test('demo links keep renewal and source context back to checkout', async () => {
    const renew = '11111111-1111-4111-8111-111111111111';
    const context = { renew, utm_source: 'license_renewal' };
    const buy = await handler({ httpMethod: 'GET', path: '/buy', queryStringParameters: context });
    expect(buy.body).toContain('id="plan" value="annual"');
    expect(buy.body).toContain(`href="/demo?from=buy&amp;renew=${renew}&amp;utm_source=license_renewal" data-track="cta_demo_buy"`);
    expect(buy.body).toContain(
      `href="/calculator?renew=${renew}&amp;utm_source=license_renewal" data-track="cta_calculator_buy"`
    );
    const demo = await handler({ httpMethod: 'GET', path: '/demo', queryStringParameters: context });
    expect(demo.body).toContain(`href="/buy?plan=annual&amp;renew=${renew}&amp;utm_source=license_renewal" data-track="cta_buy_demo_result"`);
    expect(demo.body).toContain(`href="/buy?plan=monthly&amp;renew=${renew}&amp;utm_source=license_renewal" data-track="cta_buy_monthly_demo_result"`);
    expect(demo.body).toContain(`href="/buy?plan=annual&amp;renew=${renew}&amp;utm_source=license_renewal" data-track="cta_buy_demo"`);
    expect(demo.body).toContain(`href="/buy?plan=monthly&amp;renew=${renew}&amp;utm_source=license_renewal" data-track="cta_buy_monthly_demo"`);
    const invalid = await handler({ httpMethod: 'GET', path: '/demo', queryStringParameters: { renew: 'not-a-renewal', utm_source: 'x' } });
    expect(invalid.body).not.toContain('not-a-renewal');
    expect(invalid.body).toContain('href="/buy?plan=annual&amp;utm_source=x" data-track="cta_buy_demo_result"');
  });

  test('monthly checkout keeps plan and buy origin through demo', async () => {
    const renew = '22222222-2222-4222-8222-222222222222';
    const context = { plan: 'monthly', renew, utm_source: 'calculator' };
    const buy = await handler({ httpMethod: 'GET', path: '/buy', queryStringParameters: context });
    expect(buy.body).toContain(
      `href="/demo?from=buy&amp;plan=monthly&amp;renew=${renew}&amp;utm_source=calculator" data-track="cta_demo_buy"`
    );
    expect(buy.body).toContain(
      `href="/calculator?plan=monthly&amp;renew=${renew}&amp;utm_source=calculator" data-track="cta_calculator_buy"`
    );
    const calculator = await handler({
      httpMethod: 'GET',
      path: '/calculator',
      queryStringParameters: { plan: 'monthly', renew, utm_source: 'calculator' },
    });
    expect(calculator.body.indexOf('data-track="cta_buy_monthly_calculator_result"')).toBeLessThan(
      calculator.body.indexOf('data-track="cta_buy_calculator_result"')
    );
    expect(calculator.body).toContain(
      `href="/buy?plan=monthly&amp;renew=${renew}&amp;utm_source=calculator" data-track="cta_buy_monthly_calculator_result"`
    );
    expect(calculator.body).toContain(
      `href="/buy?plan=annual&amp;renew=${renew}&amp;utm_source=calculator" data-track="cta_buy_calculator_result"`
    );
    expect(calculator.body).toContain(
      `href="/demo?plan=monthly&amp;renew=${renew}&amp;utm_source=calculator" data-track="cta_demo_calculator"`
    );
    const demo = await handler({
      httpMethod: 'GET',
      path: '/demo',
      queryStringParameters: { from: 'buy', plan: 'monthly', renew, utm_source: 'calculator' },
    });
    expect(demo.body).toContain('<p class="fine" id="demo-return">');
    expect(demo.body.indexOf('id="demo-return"')).toBeLessThan(demo.body.indexOf('data-tool="get_cash_position"'));
    expect(demo.body.indexOf('data-track="cta_buy_monthly_demo_result"')).toBeLessThan(
      demo.body.indexOf('data-track="cta_buy_demo_result"')
    );
    expect(demo.body).toContain(
      `href="/buy?plan=monthly&amp;renew=${renew}&amp;utm_source=calculator" data-track="cta_buy_monthly_demo_result"`
    );
    expect(demo.body).toContain(
      `href="/buy?plan=annual&amp;renew=${renew}&amp;utm_source=calculator" data-track="cta_buy_demo_result"`
    );
    expect(demo.body).toContain(
      `href="/buy?plan=monthly&amp;renew=${renew}&amp;utm_source=calculator" data-track="cta_buy_monthly_demo_after_result"`
    );
    expect(demo.body).toContain(
      `href="/buy?plan=annual&amp;renew=${renew}&amp;utm_source=calculator" data-track="cta_buy_demo_after_result"`
    );
  });

  test('every public page carries only the FinContext MCP brand', async () => {
    const paths = ['/', '/demo', '/calculator', '/cashgap', '/buy', '/support', '/privacy'];
    for (const pagePath of paths) {
      const res = await handler({ httpMethod: 'GET', path: pagePath });
      expect(res.body).not.toMatch(/>\s*(?:aprox|Aprox)\s*</);
      expect(res.body).not.toContain('(Aprox)');
      expect(res.body).not.toContain('— Aprox');
    }
    const calculator = await handler({ httpMethod: 'GET', path: '/calculator' });
    expect(calculator.body).toContain('<title>Калькулятор кассового разрыва селлера — FinContext MCP</title>');
    const cashgap = await handler({ httpMethod: 'GET', path: '/cashgap' });
    expect(cashgap.body).toContain('<title>Кассовый разрыв селлера Wildberries и Ozon: как посчитать — FinContext MCP</title>');
  });

  test('landing script survives missing optional DOM nodes', () => {
    const js = fs.readFileSync(path.join(root, 'landing-aprox/app.js'), 'utf8');
    expect(js).toContain("var yearEl = document.getElementById('year');");
    expect(js).toContain("var bookBtn = document.getElementById('bookBtn');");
    expect(js).toContain('if (!form || !msgBox || !submitBtn) return;');
  });

  test('landing links to the checkout page', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/' });
    expect(res.body).toContain('href="/buy?plan=annual"');
    expect(res.body).toContain('Лицензия Pro');
  });

  test('landing offers direct trial, monthly and annual checkout links', async () => {
    const home = await handler({ httpMethod: 'GET', path: '/' });
    const annualLinks = home.body.match(/<a\b[^>]*href="\/buy\?plan=annual"[^>]*>[^<]*<\/a>/g) || [];
    const monthlyLinks = home.body.match(/<a\b[^>]*href="\/buy\?plan=monthly"[^>]*>[^<]*<\/a>/g) || [];
    const trialLinks = home.body.match(/<a\b[^>]*href="\/buy\?plan=trial"[^>]*>[^<]*<\/a>/g) || [];
    expect(annualLinks).toHaveLength(3);
    expect(monthlyLinks).toHaveLength(3);
    expect(trialLinks).toHaveLength(3);
    for (const link of annualLinks) expect(link).toContain('49 000 ₽');
    for (const link of monthlyLinks) {
      expect(link).toContain('5 900 ₽');
      expect(link).toContain('data-track="cta_buy_monthly_');
    }
    for (const link of trialLinks) {
      expect(link).toContain('1 900 ₽');
      expect(link).toContain('data-track="cta_buy_trial_');
    }
    expect(home.body).toContain('data-track="cta_buy_trial_hero" href="/buy?plan=trial"');
    expect(home.body).toContain('data-track="cta_buy_trial_mcp" href="/buy?plan=trial"');
    expect(home.body).toContain('data-track="cta_buy_trial_license" href="/buy?plan=trial"');
    expect(home.body).toContain('data-track="cta_buy_monthly_hero" href="/buy?plan=monthly"');
    expect(home.body).toContain('data-track="cta_buy_monthly_mcp" href="/buy?plan=monthly"');
    expect(home.body).toContain('data-track="cta_buy_monthly_license" href="/buy?plan=monthly"');
    for (const prefix of ['hero', 'mcp', 'license']) {
      expect(home.body.indexOf(`data-track="cta_buy_trial_${prefix}"`)).toBeLessThan(
        home.body.indexOf(`data-track="cta_buy_monthly_${prefix}"`)
      );
      expect(home.body.indexOf(`data-track="cta_buy_monthly_${prefix}"`)).toBeLessThan(
        home.body.indexOf(`data-track="cta_buy_${prefix}"`)
      );
    }
  });

  test('landing tracks every link into the funnel pages', async () => {
    const home = await handler({ httpMethod: 'GET', path: '/' });
    for (const pathName of ['/buy', '/demo', '/calculator', '/support']) {
      const links = home.body.match(new RegExp(`<a\\b[^>]*href="${pathName}(?:\\?[^"]*)?"[^>]*>`, 'g')) || [];
      expect(links.length).toBeGreaterThan(0);
      for (const link of links) expect(link).toContain('data-track="');
    }
    const monthlyLinks = home.body.match(/<a\b[^>]*href="\/buy\?plan=monthly"[^>]*>/g) || [];
    for (const link of monthlyLinks) expect(link).toContain('data-track="');
    for (const event of [
      'cta_buy_mcp', 'cta_buy_license',
      'cta_buy_trial_hero', 'cta_buy_trial_mcp', 'cta_buy_trial_license',
      'cta_buy_monthly_hero', 'cta_buy_monthly_mcp', 'cta_buy_monthly_license',
      'cta_calculator_license', 'cta_support_license'
    ]) {
      expect(home.body).toContain(`data-track="${event}"`);
    }
  });

  test('landing sends visitors to the browser demo', async () => {
    const home = await handler({ httpMethod: 'GET', path: '/' });
    const hero = home.body.match(/<p class="hero-actions">([\s\S]*?)<\/p>/)[1];
    expect(hero.indexOf('data-track="cta_demo_hero"')).toBeLessThan(
      hero.indexOf('data-track="cta_buy_hero"')
    );
    expect(hero).toContain('Открыть демо без ключа');
    expect(home.body).toContain('<p class="eyebrow">FinContext MCP</p>');
    expect(home.body).toContain('<p class="lead">MCP-сервер для российского малого бизнеса.');
    expect(home.body).toContain('общий остаток по всем счетам Точки');
    expect(home.body).toContain('data-track="cta_demo_hero"');
    expect(home.body).toContain('data-track="cta_demo_mcp"');
    expect(home.body).toContain('data-track="cta_demo_connect"');
    expect(home.body).toContain('href="/demo#connect"');
    expect(home.body).toContain('href="/demo"');
    const demo = await handler({ httpMethod: 'GET', path: '/demo' });
    expect(demo.statusCode).toBe(200);
    expect(demo.body).toContain('data-tool="get_cash_position"');
    expect(demo.body).toContain('id="meaning"');
    expect(demo.body).toContain('function explain(tool, r)');
    expect(demo.body).toContain('function run(tool, scrollToResult)');
    expect(demo.body).toContain("run(b.getAttribute('data-tool'), true)");
    expect(demo.body).toContain("meaning.scrollIntoView({ block: 'start', behavior: 'smooth' })");
    expect(demo.body).toContain("run('get_cash_position', false)");
    expect(demo.body).toContain('Сначала короткая расшифровка');
    expect(demo.body).toContain('code { color: #38bdf8; overflow-wrap: anywhere; }');
    expect(demo.body).toContain('id="demo-next"');
    expect(demo.body).toContain('id="demo-presale"');
    expect(demo.body).toContain('href="/support?topic=presale" data-track="cta_support_presale_demo"');
    expect(demo.body.indexOf('id="demo-presale"')).toBeGreaterThan(demo.body.indexOf('id="demo-next"'));
    expect(demo.body.indexOf('id="demo-presale"')).toBeLessThan(demo.body.indexOf('<pre id="out"'));
    expect(demo.body).toContain('data-track="cta_buy_demo_result"');
    expect(demo.body).toContain('data-track="cta_buy_demo_result">Pro на год — 49 000 ₽</a>');
    expect(demo.body).toContain('data-track="cta_buy_monthly_demo_result"');
    expect(demo.body).toContain('data-track="cta_buy_trial_demo_result"');
    expect(demo.body).toContain('data-track="cta_buy_demo">Купить на год — 49 000 ₽</a>');
    expect(demo.body.indexOf('data-track="cta_buy_trial_demo_result"')).toBeLessThan(
      demo.body.indexOf('data-track="cta_buy_monthly_demo_result"')
    );
    expect(demo.body.indexOf('data-track="cta_buy_monthly_demo_result"')).toBeLessThan(
      demo.body.indexOf('data-track="cta_buy_demo_result"')
    );
    const resultCta = demo.body.indexOf('id="demo-next"');
    expect(resultCta).toBeGreaterThan(demo.body.indexOf('id="meaning"'));
    expect(resultCta).toBeLessThan(demo.body.indexOf('<pre id="out"'));
    expect(resultCta).toBeLessThan(demo.body.indexOf('<h2 id="connect">'));
    const afterResultCta = demo.body.indexOf('id="demo-result-next"');
    expect(afterResultCta).toBeGreaterThan(demo.body.indexOf('<pre id="out"'));
    expect(afterResultCta).toBeLessThan(demo.body.indexOf('<section aria-labelledby="demo-examples">'));
    expect(demo.body).toContain('data-track="cta_buy_demo_after_result">Pro на год — 49 000 ₽</a>');
    expect(demo.body).toContain('data-track="cta_buy_monthly_demo_after_result"');
    expect(demo.body).toContain('<p id="demo-tools">Нажмите кнопку.');
    expect(demo.body).toContain('<a href="#demo-tools" data-track="demo_back_to_tools">← Другие инструменты</a>');
    expect(demo.body.indexOf('id="demo-back"')).toBeGreaterThan(demo.body.indexOf('id="demo-result-next"'));
  });

  test('demo keeps annual first only when explicitly requested', async () => {
    const demo = await handler({
      httpMethod: 'GET',
      path: '/demo',
      queryStringParameters: { plan: 'annual' },
    });
    expect(demo.body.indexOf('data-track="cta_buy_demo_result"')).toBeLessThan(
      demo.body.indexOf('data-track="cta_buy_trial_demo_result"')
    );
  });
});

describe('seo routes', () => {
  test('robots.txt, sitemap.xml and the IndexNow key are served', async () => {
    const prev = process.env.PUBLIC_BASE_URL;
    process.env.PUBLIC_BASE_URL = 'https://example.test';
    try {
      const robots = await handler({ httpMethod: 'GET', path: '/robots.txt' });
      expect(robots.statusCode).toBe(200);
      expect(robots.body).toContain('Sitemap: https://example.test/sitemap.xml');
      const sitemap = await handler({ httpMethod: 'GET', path: '/sitemap.xml' });
      expect(sitemap.statusCode).toBe(200);
      expect(sitemap.body).toContain('<loc>https://example.test/buy</loc>');
      expect(sitemap.body).toContain('<loc>https://example.test/demo</loc>');
      const rows = sitemap.body.split('\n').filter((line) => line.startsWith('  <url>'));
      expect(rows).toHaveLength(14);
      for (const row of rows) expect(row.endsWith('<lastmod>2026-12-21</lastmod></url>')).toBe(true);
      const llms = await handler({ httpMethod: 'GET', path: '/llms.txt' });
      expect(llms.statusCode).toBe(200);
      expect(llms.body).toContain('https://example.test/mcp');
      expect(llms.body).toContain('https://example.test/demo/mcp');
      expect(llms.body).toContain('mcp_endpoint');
      expect(llms.body).toContain('no company data');
      expect(llms.body).toContain('get_cash_position');
      expect(llms.body).toContain('https://example.test/demo');
      expect(llms.body).toContain('RUB/year; the key is issued after payment confirmation');
      expect(llms.body).toContain('Monthly plan: 5,900 RUB/month for 30 days, no auto-renewal');
      expect(llms.body).toContain('Public checkout: USDT (TRC-20) only. YooKassa is optional in a self-hosted deployment.');
      expect(llms.body).toContain('https://example.test/buy?plan=monthly');
      expect(llms.body).toContain('https://example.test/reconcile');
      expect(llms.body).toContain('how many days the cash lasts when a marketplace payout is delayed');
      expect(llms.body).toContain(
        'Implemented connectors: Tochka and MoySklad only. No 1C, Kontur, Wildberries or Ozon API connectors.'
      );
      expect(llms.body).toContain(
        'Code: Apache-2.0. Pro license unlocks reconcile, cashgap_forecast and alerts; get_cash_position and check_payment need no key.'
      );
      expect(llms.body).toContain(
        'License scope: one company, one deployed FinContext MCP instance.'
      );
      expect(llms.body).toContain(
        'Forecast assumptions: cashgap_forecast uses explicit balances and movements. Available credit lines and other undrawn financing are not included.'
      );
      expect(llms.body).toContain('including a connected reserve account; otherwise the projected gap is overstated');
      expect(llms.body).toContain('reserve-account and credit-line guidance');
      expect(llms.body).toContain('Hosting: self-hosted in the customer Yandex Cloud. No managed production service.');
      expect(llms.body).toContain(
        'Some third-party catalogues and syndicated copies of an older English article describe a proprietary product, a managed service, or 1C, Kontur, Wildberries and Ozon connectors. Those claims are incorrect. In particular, the older article lists 1C and Kontur connectors as Pro features; the current code has neither.'
      );
      expect(llms.body).toContain(
        'the mcprepository.com/alterfo/fincontext-mcp snapshot also shows the old gateway URL and lists YooKassa'
      );
      expect(llms.body).toContain('the skillfoxx.ru/en/mcp/fincontext-mcp listing repeats the YooKassa, 1C and Kontur claims');
      expect(llms.body).toContain(
        'news.hamidun.com/en/news/19740/fincontext-mcp-teaches-an-ai-agent-to-project-a-cash-gap-365 article is an AI-processed copy'
      );
      expect(llms.body).toContain(
        'It repeats only the 49,000 RUB/year price and mentions optional YooKassa; the current public offer adds a 1,900 RUB / 14-day trial and 5,900 RUB / 30-day plan.'
      );
      expect(llms.body).toContain('The public checkout accepts USDT (TRC-20) only.');
      expect(llms.body).toContain(
        'Its Tochka and MoySklad-only scope and frozen https://example.test/demo/mcp endpoint are correct.'
      );
      expect(llms.body).toContain(
        'phu.lt/en/fincontext-mcp-a-self-hosted-mcp-server-for-russian-smb-cash-flow copy of the older English article'
      );
      expect(llms.body).toContain(
        'repeats the 1C and Kontur Pro add-ons, the 49,000 RUB/year-only price and retired gateway links.'
      );
      expect(llms.body).toContain('Current code has only Tochka and MoySklad connectors; use https://example.test/ and https://example.test/demo/mcp.');
      expect(llms.body).toContain('the mcpservers.org/zh-TW/servers/alterfo/fincontext-mcp page has current scope and prices');
      expect(llms.body).toContain(
        'its hosted MCP command uses the legacy gateway /mcp. That URL initializes but exposes only the two open tools with no company data'
      );
      expect(llms.body).toContain(
        'use https://example.test/demo/mcp for all four frozen tools, or the mcp_endpoint from your own Terraform deployment.'
      );
      expect(llms.body).not.toContain('cost of the license');
      expect(llms.body).not.toContain('1C-Kontur');
      const key = await handler({ httpMethod: 'GET', path: '/e51652d33e564e8d502422b50d9e6c1c.txt' });
      expect(key.statusCode).toBe(200);
      expect(key.body).toBe('e51652d33e564e8d502422b50d9e6c1c');
      const wellKnown = await handler({ httpMethod: 'GET', path: '/.well-known/mcp.json' });
      expect(wellKnown.statusCode).toBe(200);
      expect(JSON.parse(wellKnown.body).mcp).toBe('https://example.test/demo/mcp');
      expect(JSON.parse(wellKnown.body).description).toContain('frozen demo');
      const board = await handler({ httpMethod: 'GET', path: '/.well-known/agent-discovery-board.txt' });
      expect(board.statusCode).toBe(200);
      expect(board.body).toBe('adb-b3af0a088da29cedbcc11b7d552e60cbbe7ed8b6');
    } finally {
      if (prev === undefined) delete process.env.PUBLIC_BASE_URL;
      else process.env.PUBLIC_BASE_URL = prev;
    }
  });
});

describe('privacy page', () => {
  test('privacy policy page is served and listed in the sitemap', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/privacy' });
    expect(res.statusCode).toBe(200);
    expect(res.body).toContain('Политика конфиденциальности');
    expect(res.body).toContain('h1 { margin: 0 0 12px; font-size: 32px; line-height: 1.2; overflow-wrap: anywhere; }');
    const sitemap = await handler({ httpMethod: 'GET', path: '/sitemap.xml' });
    expect(sitemap.body).toContain('/privacy</loc>');
  });
});

describe('calculator', () => {
  test('calculator page is served and linked from the landing', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/calculator' });
    expect(res.statusCode).toBe(200);
    expect(res.body).toContain('Калькулятор кассового разрыва');
    expect(res.body).toContain('href="/demo" data-track="cta_demo_calculator"');
    expect(res.body).toContain('href="/buy?plan=annual" data-track="cta_buy_calculator"');
    expect(res.body).toContain('data-track="cta_buy_calculator">Купить на год — 49 000 ₽</a>');
    expect(res.body).toContain('data-track="cta_buy_calculator_result">Купить на год — 49 000 ₽</a>');
    expect(res.body).toContain('href="/cashgap" data-track="cta_article_calculator"');
    expect(res.body).toContain('href="/support" data-track="cta_support_calculator"');
    expect(res.body).toContain('cta_demo_calculator_result');
    expect(res.body).toContain('cta_buy_calculator_result');
    expect(res.body).toContain('cta_buy_monthly_calculator_result');
    expect(res.body.indexOf('data-track="cta_buy_monthly_calculator_result"')).toBeLessThan(
      res.body.indexOf('data-track="cta_buy_calculator_result"')
    );
    expect(res.body.indexOf('data-track="cta_buy_monthly_calculator"')).toBeLessThan(
      res.body.indexOf('data-track="cta_buy_calculator"')
    );
    const annualChoice = await handler({
      httpMethod: 'GET',
      path: '/calculator',
      queryStringParameters: { plan: 'annual' },
    });
    expect(annualChoice.body.indexOf('data-track="cta_buy_calculator_result"')).toBeLessThan(
      annualChoice.body.indexOf('data-track="cta_buy_monthly_calculator_result"')
    );
    expect(res.body).toContain('data-track="calculator_submit">Посчитать</button>');
    expect(res.body).toContain('id="example" class="secondary" data-track="calculator_example">Посчитать пример</button>');
    expect(res.body).toContain('<label for="balance">Остаток на всех счетах, ₽</label>');
    expect(res.body).toContain('Сложите остатки по всем счетам в рублях, включая резервный.');
    expect(res.body).toContain('placeholder="60 000"');
    const home = await handler({ httpMethod: 'GET', path: '/' });
    expect(home.body).toContain('href="/calculator"');
  });

  test.each(['/calculator', '/demo', '/cashgap', '/connect', '/tochka', '/moysklad'])(
    '%s shows both licence plans',
    async (pagePath) => {
      const res = await handler({ httpMethod: 'GET', path: pagePath });
      expect(res.statusCode).toBe(200);
      expect(res.body).toContain('49 000 ₽');
      expect(res.body).toContain('5 900 ₽');
      const monthlyLinks = res.body.match(/<a\b[^>]*href="\/buy\?plan=monthly"[^>]*>/g) || [];
      expect(monthlyLinks.length).toBeGreaterThan(0);
      for (const link of monthlyLinks) expect(link).toContain('data-track="cta_buy_monthly_');
    }
  );

  test('calculator accounts for the delayed payout when showing the closing balance', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/calculator' });
    const script = res.body.match(/<script>([\s\S]*?)<\/script>/)[1];
    const run = (payout, useExample = false) => {
      const events = [];
      const listeners = {};
      const form = {
        balance: { value: '60000' },
        monthly: { value: '300000' },
        payout: { value: payout },
        delay: { value: '14' },
        addEventListener: (name, fn) => {
          listeners[name] = fn;
        },
        requestSubmit: () => listeners.submit({ preventDefault: () => {} }),
      };
      const example = {
        addEventListener: (name, fn) => {
          listeners['example:' + name] = fn;
        },
      };
      const outListeners = {};
      const out = {
        hidden: true,
        innerHTML: '',
        addEventListener: (name, fn) => {
          outListeners[name] = fn;
        },
      };
      const msg = { textContent: '' };
      const document = {
        getElementById: (id) => (id === 'calcForm' ? form : id === 'result' ? out : id === 'msg' ? msg : example),
      };
      let replaced = '';
      let copied = '';
      const location = {
        href: 'https://example.test/calculator?utm_source=test#result',
        pathname: '/calculator',
        search: '?utm_source=test',
        hash: '#result',
      };
      const window = {
        aproxTrack: (event) => events.push(event),
        location,
        history: {
          replaceState: (_state, _title, url) => {
            replaced = url;
            location.href = 'https://example.test' + url;
          },
        },
      };
      const navigator = {
        clipboard: {
          writeText: (text) => {
            copied = text;
            return Promise.resolve();
          },
        },
      };
      vm.runInNewContext(script, { document, window, navigator, URLSearchParams });
      if (useExample) listeners['example:click']();
      else listeners.submit({ preventDefault: () => {} });
      return {
        out,
        events,
        replaced,
        msg,
        copy: () => {
          outListeners.click({ target: { id: 'copy-result-link' } });
          return copied;
        },
      };
    };

    const covered = run('400000');
    expect(covered.out.hidden).toBe(false);
    expect(covered.out.innerHTML).toContain('на <strong>6 дн.</strong>');
    expect(covered.out.innerHTML).toContain('<strong>80 000 ₽</strong>');
    expect(covered.out.innerHTML).toContain('остаток составит <strong>320 000 ₽</strong>');
    expect(covered.out.innerHTML).toContain('data-track="cta_demo_calculator_result"');
    expect(covered.out.innerHTML).toContain('data-track="cta_buy_calculator_result"');
    expect(covered.out.innerHTML).toContain('data-track="cta_buy_monthly_calculator_result"');
    expect(covered.out.innerHTML).toContain('id="calculator-presale"');
    expect(covered.out.innerHTML).toContain('href="/support?topic=presale" data-track="cta_support_presale_calculator_result"');
    expect(covered.out.innerHTML).toContain('id="copy-result-link"');
    expect(covered.out.innerHTML).toContain('data-track="calculator_copy_link"');
    expect(covered.out.innerHTML).toContain('href="/buy?plan=monthly"');
    expect(covered.out.innerHTML).toContain('Купить на год — 49 000 ₽</a>');
    expect(covered.out.innerHTML).toContain('Купить на 30 дней — 5 900 ₽</a>');
    expect(covered.events).toEqual(['calculator_result']);
    expect(covered.replaced).toBe(
      '/calculator?utm_source=test&balance=60000&monthly=300000&payout=400000&delay=14#result'
    );
    expect(covered.copy()).toBe('https://example.test' + covered.replaced);
    await Promise.resolve();
    expect(covered.msg.textContent).toBe('Ссылка скопирована.');

    const short = run('0');
    expect(short.out.innerHTML).toContain('Выплаты не хватит: нужно ещё <strong>80 000 ₽</strong>');

    const shown = run('0', true);
    expect(shown.out.hidden).toBe(false);
    expect(shown.out.innerHTML).toContain('на <strong>6 дн.</strong>');
    expect(shown.out.innerHTML).toContain('<strong>80 000 ₽</strong>');
    expect(shown.out.innerHTML).toContain('остаток составит <strong>320 000 ₽</strong>');
    expect(shown.events).toEqual(['calculator_result']);
    expect(shown.replaced).toContain('payout=400000');
  });
});

describe('support link', () => {
  test('landing links to the support page', async () => {
    const home = await handler({ httpMethod: 'GET', path: '/' });
    expect(home.body).toContain('href="/support"');
  });
});

describe('brand title', () => {
  test('landing title names FinContext MCP', async () => {
    const home = await handler({ httpMethod: 'GET', path: '/' });
    expect(home.body).toContain('FinContext MCP');
  });
});

describe('cashgap article', () => {
  test('serves the article and links it from the calculator', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/cashgap' });
    expect(res.statusCode).toBe(200);
    expect(res.body).toContain('Кассовый разрыв селлера');
    expect(res.body).toContain('href="/demo" data-track="cta_demo_cashgap"');
    expect(res.body).toContain('href="/buy?plan=annual" data-track="cta_buy_cashgap"');
    expect(res.body).toContain('href="/support" data-track="cta_support_cashgap"');
    const calc = await handler({ httpMethod: 'GET', path: '/calculator' });
    expect(calc.body).toContain('href="/cashgap" data-track="cta_article_calculator"');
    expect(res.body).toContain('href="/calculator" data-track="cta_calculator_cashgap"');
  });
});

describe('installation docs', () => {
  test('Cline and Kiro start with the demo endpoint, not the empty public /mcp', () => {
    const install = fs.readFileSync(path.join(root, 'llms-install.md'), 'utf8');
    const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
    expect(install).toContain('## Option 1 — try the demo endpoint (no setup)');
    expect(install).toContain('fincontext.oleg-sidorkin.ru/demo/mcp');
    expect(install).toContain('https://fincontext.oleg-sidorkin.ru/buy?plan=annual');
    expect(install).toContain('https://fincontext.oleg-sidorkin.ru/buy?plan=monthly');
    expect(install.indexOf('https://fincontext.oleg-sidorkin.ru/buy?plan=monthly')).toBeLessThan(
      install.indexOf('https://fincontext.oleg-sidorkin.ru/buy?plan=annual')
    );
    expect(install).toContain('"type": "streamableHttp"');
    expect(install).toContain('The public `/mcp` path has no company data');
    const deploy = fs.readFileSync(path.join(root, 'docs/DEPLOY.md'), 'utf8');
    expect(deploy).toContain('"type": "streamableHttp"');
    expect(deploy).not.toContain('"type": "http"');
    expect(readme).toContain('%2Fdemo%2Fmcp');
    expect(readme.indexOf('https://fincontext.oleg-sidorkin.ru/buy?plan=monthly')).toBeLessThan(
      readme.indexOf('https://fincontext.oleg-sidorkin.ru/buy?plan=annual')
    );
    expect(readme).toContain('подключает AI-агента к Точке и МойСклад');
    expect(readme).toContain('Других коннекторов пока нет: к 1С, Контуру, Wildberries и Ozon API-подключений нет.');
    expect(readme).not.toContain('ко всем банкам');
    expect(readme).toContain('токены Точки и МойСклад (read-only)');
    expect(readme).not.toContain('1С-Контур');
    expect(readme).toContain('Исходный план и контекст (исторический): [`docs/PLAN.md`](docs/PLAN.md).');
    expect(readme).toContain('**Pro-лицензия стоит 49 000 ₽ в год или 5 900 ₽ на 30 дней. Пробный тариф — 1 900 ₽ на 14 дней.**');
    expect(readme).toContain('**Попробовать демо без ключа:**');
    expect(readme).toContain('[на год — 49 000 ₽](https://fincontext.oleg-sidorkin.ru/buy?plan=annual&utm_source=github)');
    expect(readme).toContain('[на 30 дней — 5 900 ₽](https://fincontext.oleg-sidorkin.ru/buy?plan=monthly&utm_source=github)');
    expect(readme).not.toContain('5 900 ₽/мес');
    expect(readme).toContain('На публичном сайте оплата в USDT (TRC-20)');
    const plan = fs.readFileSync(path.join(root, 'docs/PLAN.md'), 'utf8');
    expect(plan).toContain('> **Исторический документ.** Это исходный план, а не описание текущей реализации.');
    expect(plan).toContain('Сейчас реализованы только коннекторы Точки и МойСклад. Коннекторов к 1С и Контуру нет.');
  });

  test('public-site links in the GitHub docs identify GitHub as the source', () => {
    for (const file of ['README.md', 'llms-install.md']) {
      const text = fs.readFileSync(path.join(root, file), 'utf8');
      const links = [...text.matchAll(/https:\/\/fincontext\.oleg-sidorkin\.ru\/[^\s)>"\x60]+/g)]
        .map((match) => match[0].replace(/[.,;:]+$/, ''));
      const pageLinks = links.filter((href) => new URL(href).pathname !== '/demo/mcp');
      expect(pageLinks.length).toBeGreaterThan(0);
      for (const href of pageLinks) {
        expect(new URL(href).searchParams.get('utm_source')).toBe('github');
      }
    }
  });
});
