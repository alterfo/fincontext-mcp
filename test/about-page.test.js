'use strict';

const { handler } = require('../functions/mcp/index');

describe('about FinContext MCP', () => {
  test('GET /about identifies the project and separates it from fincontext.ai', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/about' });
    expect(res.statusCode).toBe(200);
    expect(res.headers['Content-Type']).toMatch(/text\/html/);
    expect(res.body).toContain('<title>О FinContext MCP — проект alterfo, не fincontext.ai</title>');
    expect(res.body).toContain('<h1>О проекте FinContext MCP</h1>');
    expect(res.body).toContain('fincontext.ai — отдельный продукт');
    expect(res.body).toContain('Только Точка и МойСклад');
    expect(res.body).toContain('Коннекторов к 1С, Контуру, Wildberries и Ozon API нет.');
    expect(res.body).toContain('https://github.com/alterfo/fincontext-mcp');
  });

  test('about page links tracked demo, prompts, connect, plans and support', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/about' });
    expect(res.body).toContain('href="/demo" data-track="cta_demo_about"');
    expect(res.body).toContain('href="/prompts" data-track="cta_prompts_about"');
    expect(res.body).toContain('href="/connect" data-track="cta_connect_about"');
    expect(res.body).toContain('href="/tochka" data-track="cta_tochka_about"');
    expect(res.body).toContain('href="/moysklad" data-track="cta_moysklad_about"');
    expect(res.body).toContain('href="/buy?plan=annual" data-track="cta_buy_about"');
    expect(res.body).toContain('data-track="cta_buy_monthly_about"');
    expect(res.body).toContain('href="/support" data-track="cta_support_about"');
    expect(res.body).toContain('href="/privacy" data-track="cta_privacy_about"');
  });

  test('project questions appear visibly and in FAQPage JSON-LD', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/about' });
    expect(res.body.match(/<details>/g)).toHaveLength(6);
    const ld = [...res.body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .map((match) => JSON.parse(match[1]))
      .find((item) => item['@type'] === 'FAQPage');
    expect(ld['@type']).toBe('FAQPage');
    expect(ld.mainEntity.map((item) => item.name)).toEqual([
      'FinContext MCP и fincontext.ai — это один и тот же сервис?',
      'Поддерживаются ли 1С и Контур?',
      'Какие инструменты открывает лицензия Pro?',
      'Где проверить исходники и инструкцию?',
      'Как оплатить лицензию Pro?',
      'На какую установку действует лицензия Pro?',
    ]);
    expect(ld.mainEntity[1].acceptedAnswer.text).toContain('коннекторы Точки и МойСклада');
    expect(ld.mainEntity[4].acceptedAnswer.text).toContain('только USDT в сети Tron (TRC-20)');
    expect(ld.mainEntity[5].acceptedAnswer.text).toContain('один развёрнутый экземпляр FinContext MCP');
  });

  test('sitemap and llms.txt advertise the about page', async () => {
    const sitemap = await handler({ httpMethod: 'GET', path: '/sitemap.xml' });
    const llms = await handler({ httpMethod: 'GET', path: '/llms.txt' });
    const home = await handler({ httpMethod: 'GET', path: '/' });
    expect(sitemap.body).toContain('/about</loc>');
    expect(llms.body).toContain('/about): the alterfo project and its Tochka/MoySklad-only scope, not fincontext.ai.');
    expect(home.body).toContain('href="/about" data-track="cta_about_home"');
  });
});
