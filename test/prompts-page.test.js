'use strict';

const { handler } = require('../functions/mcp/index');
const { PROMPT_GROUPS } = require('../src/prompts-page');

describe('AI agent prompt library', () => {
  test('GET /prompts serves ten tool-backed questions', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/prompts' });
    expect(res.statusCode).toBe(200);
    expect(res.headers['Content-Type']).toMatch(/text\/html/);
    expect(res.body).toContain('<title>10 вопросов AI-агенту о финансах бизнеса — FinContext MCP</title>');
    expect(res.body).toContain('<h1>Что спросить у AI-агента о финансах</h1>');
    expect(res.body).toContain('<meta property="og:type" content="article">');
    const prompts = [...res.body.matchAll(/<div class="prompt" data-tool="([^"]+)">/g)].map((match) => match[1]);
    expect(prompts).toHaveLength(10);
    expect(prompts).toEqual([
      ...Array(2).fill('get_cash_position'),
      ...Array(2).fill('check_payment'),
      ...Array(3).fill('cashgap_forecast'),
      ...Array(3).fill('reconcile'),
    ]);
    expect(PROMPT_GROUPS.flatMap((group) => group.prompts)).toHaveLength(10);
  });

  test('prompt page renders every prompt text and its matching tool', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/prompts' });
    for (const group of PROMPT_GROUPS) {
      for (const prompt of group.prompts) {
        expect(res.body).toContain(
          `<div class="prompt" data-tool="${group.tool}"><p class="tool"><code>${group.tool}</code></p><p class="prompt-text">${prompt}</p><button type="button" class="prompt-copy" data-track="prompt_copy">Скопировать вопрос</button></div>`
        );
      }
    }
    expect(res.body).toContain('<code>get_cash_position</code>');
    expect(res.body).toContain('<code>check_payment</code>');
    expect(res.body).toContain('<code>cashgap_forecast</code>');
    expect(res.body).toContain('<code>reconcile</code>');
    expect(res.body).not.toMatch(/>\s*(?:aprox|Aprox)\s*</);
  });

  test('every prompt card has its own copy control and shared status message', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/prompts' });
    expect(res.body.match(/class="prompt-copy"/g)).toHaveLength(10);
    expect(res.body).toContain('data-track="prompt_copy"');
    expect(res.body).toContain('<p id="msg" class="msg" role="status"></p>');
    expect(res.body).toContain("button.parentNode.querySelector('.prompt-text')");
    expect(res.body).toContain("copyText(prompt.textContent, null, 'Вопрос скопирован.')");
  });

  test('prompt page CTAs are tracked and guide the buyer to demo and install', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/prompts' });
    expect(res.body).toContain('href="/demo" data-track="cta_demo_prompts"');
    expect(res.body).toContain('href="/connect" data-track="cta_connect_prompts"');
    expect(res.body).toContain('href="/calculator" data-track="cta_calculator_prompts"');
    expect(res.body).toContain('href="/tochka" data-track="cta_tochka_prompts"');
    expect(res.body).toContain('href="/moysklad" data-track="cta_moysklad_prompts"');
    expect(res.body).toContain('href="/buy?plan=annual" data-track="cta_buy_prompts"');
    expect(res.body).toContain('href="/buy?plan=monthly" data-track="cta_buy_monthly_prompts"');
    expect(res.body).toContain('href="/support" data-track="cta_support_prompts"');
  });

  test('sitemap and llms.txt list the prompt library and homepage links to it', async () => {
    const sitemap = await handler({ httpMethod: 'GET', path: '/sitemap.xml' });
    expect(sitemap.body).toContain('/prompts</loc>');
    const llms = await handler({ httpMethod: 'GET', path: '/llms.txt' });
    expect(llms.body).toContain('/prompts): ten ready questions for cash, payments, reconciliation and forecast.');
    const home = await handler({ httpMethod: 'GET', path: '/' });
    expect(home.body).toContain('href="/prompts" data-track="cta_prompts_home"');
    const demo = await handler({ httpMethod: 'GET', path: '/demo' });
    expect(demo.body).toContain('href="/prompts" data-track="cta_prompts_demo_examples"');
    const connect = await handler({ httpMethod: 'GET', path: '/connect' });
    expect(connect.body).toContain('href="/prompts" data-track="cta_prompts_connect"');
  });
});
