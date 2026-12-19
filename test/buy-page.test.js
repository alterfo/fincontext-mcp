'use strict';

const vm = require('vm');
const { handler } = require('../functions/mcp/index');
const { buyPage, licensePage, formatRub, proOfferText, COPY_HELPER } = require('../src/buy-page');

describe('clipboard fallback', () => {
  function setup({ rejectClipboard, execResult }) {
    const msg = { textContent: '' };
    let execCalls = 0;
    const field = {
      value: 'secret',
      selected: false,
      select() {
        this.selected = true;
      },
    };
    const context = {
      document: {
        getElementById: (id) => (id === 'msg' ? msg : null),
        execCommand: () => {
          execCalls += 1;
          return execResult;
        },
      },
      navigator: {
        clipboard: {
          writeText: () =>
            rejectClipboard
              ? Promise.reject(new Error('denied'))
              : Promise.resolve(),
        },
      },
    };
    vm.runInNewContext(COPY_HELPER, context);
    return { context, msg, field, execCalls: () => execCalls };
  }

  test('uses the legacy copy command when the clipboard promise rejects', async () => {
    const { context, msg, field } = setup({ rejectClipboard: true, execResult: true });
    context.copyText(field.value, field, 'Скопировано.');
    await Promise.resolve();
    await Promise.resolve();
    expect(field.selected).toBe(true);
    expect(msg.textContent).toBe('Скопировано.');
  });

  test('reports failure instead of false success when both copy methods fail', async () => {
    const { context, msg, field } = setup({ rejectClipboard: true, execResult: false });
    context.copyText(field.value, field, 'Скопировано.');
    await Promise.resolve();
    await Promise.resolve();
    expect(msg.textContent).toBe('Не удалось скопировать. Скопируйте текст вручную.');
  });
});

describe('buy page', () => {
  test('formatRub renders a ruble amount', () => {
    expect(formatRub('49000.00')).toBe('49 000 \u20bd');
    expect(proOfferText('49000.00', '5900.00', 30)).toBe('49 000 \u20bd в год или 5 900 \u20bd на 30 дней');
    expect(proOfferText('49000.00', '5900.00', 30, '1900.00', 14)).toBe(
      '49 000 \u20bd в год или 5 900 \u20bd на 30 дней. Пробный тариф — 1 900 \u20bd на 14 дней'
    );
    expect(proOfferText('49000.00', '0', 30)).toBe('49 000 \u20bd в год');
  });

  test('buyPage shows the price and posts email to /buy', () => {
    const html = buyPage('49000.00');
    expect(html).toContain('49 000 \u20bd');
    expect(html).toContain('Около 4 083 \u20bd в месяц при годовой оплате');
    expect(html).toContain('Платёж один раз в год.');
    expect(html).toContain("fetch('/buy'");
    expect(html).toContain('type="email"');
  });

  test('the USDT buy page explains the two payment steps before the form', () => {
    const html = buyPage('49000.00', 'Оплата в USDT (TRC-20). Сумма фиксируется по курсу ЦБ.');
    expect(html).toContain('Как проходит оплата');
    expect(html).toContain('Нажмите «Получить адрес и сумму USDT» и отправьте точную сумму в сети Tron (TRC-20), без округления.');
    expect(html).toContain('После подтверждения сети страница откроет лицензию с ключом.');
    const steps = html.match(/<ol class="steps">[\s\S]*?<\/ol>/)[0];
    expect(steps.match(/<li>/g)).toHaveLength(2);
    expect(html.indexOf('Как проходит оплата')).toBeLessThan(html.indexOf('id="buyForm"'));
    expect(buyPage('49000.00')).not.toContain('Как проходит оплата');
  });

  test('the USDT button names the next step without promising an immediate charge', () => {
    const usdt = buyPage('49000.00', 'Оплата в USDT (TRC-20).');
    expect(usdt).toContain('<button type="submit">Получить адрес и сумму USDT</button>');
    expect(usdt).not.toContain('<button type="submit">Оплатить</button>');

    const yookassa = buyPage('49000.00', 'Оплата проходит через YooKassa.', '', {
      paymentMethod: 'yookassa',
    });
    expect(yookassa).toContain('<button type="submit">Оплатить</button>');
    expect(yookassa).not.toContain('Получить адрес и сумму USDT');
  });

  test('the monthly equivalent follows the configured annual price', () => {
    expect(buyPage('60000.00')).toContain('Около 5 000 \u20bd в месяц');
  });

  test('buy page description advertises all configured plan prices', () => {
    const both = buyPage('49000.00', '', '', {
      monthlyPrice: '5900.00',
      monthlyDays: 30,
      trialPrice: '1900.00',
      trialDays: 14,
    });
    const allPrices =
      'Лицензия FinContext MCP Pro: пробный 14 дней — 1 900 ₽, 30 дней — 5 900 ₽, год — 49 000 ₽. Прогноз разрыва, сверка и алерты; ключ после подтверждения оплаты.';
    expect(allPrices.length).toBeLessThanOrEqual(160);
    expect(both).toContain(`<meta name="description" content="${allPrices}">`);
    expect(both).toContain(`<meta property="og:description" content="${allPrices}"`);
    const annualOnly = buyPage('49000.00');
    expect(annualOnly).toContain(
      '<meta name="description" content="Лицензия FinContext MCP Pro: год — 49 000 ₽. Прогноз разрыва, сверка и алерты; ключ после подтверждения оплаты.">'
    );
    expect(annualOnly).not.toContain('пробный');
  });

  test('the annual plan compares its price with twelve configured monthly periods', () => {
    const annual = buyPage('49000.00', '', '', {
      monthlyPrice: '5900.00',
      monthlyDays: 30,
      selectedPlan: 'annual',
    });
    expect(annual).toContain(
      '12 периодов по 30 дней стоят 70 800 \u20bd. Годовой тариф — 49 000 \u20bd: дешевле на 21 800 \u20bd.'
    );
    expect(annual.indexOf('Годовой тариф — 49 000')).toBeGreaterThan(annual.indexOf('id="buyForm"'));
    expect(buyPage('49000.00')).not.toContain('Годовой тариф —');
    expect(buyPage('60000.00', '', '', { monthlyPrice: '0', monthlyDays: 30 })).not.toContain(
      '12 периодов по'
    );
  });

  test('the narrow buy first screen compacts spacing above the pay button', () => {
    const html = buyPage('49000.00', 'Оплата в USDT (TRC-20). Сумма фиксируется по курсу ЦБ.');
    expect(html).toContain('@media (max-width: 480px) {');
    expect(html).toContain('main { padding-top: 12px; }');
    expect(html).toContain('.plan-options { margin: 12px 0; }');
    expect(html).toContain('#buyForm button { margin-top: 8px; }');
  });

  test('buyPage remembers the last order and offers to resume it', () => {
    const html = buyPage('49000.00');
    expect(html).toContain('id="resume"');
    expect(html).toContain('fincontext_last_order');
    expect(html).toContain('localStorage.setItem');
    expect(html).toContain("'/license?order=' + encodeURIComponent(saved.id)");
    expect(html).toContain('Вернуться к последнему заказу');
  });

  test('buyPage answers purchase questions and links the demo and support', () => {
    const html = buyPage('49000.00', 'Оплата в USDT (TRC-20). Сумма в USDT фиксируется на момент заказа по курсу ЦБ.');
    expect(html.match(/<details>/g)).toHaveLength(10);
    expect(html).toContain('href="/demo?from=buy" data-track="cta_demo_buy"');
    expect(html).toContain('href="/calculator" data-track="cta_calculator_buy"');
    expect(html).toContain('href="/privacy" data-track="cta_privacy_buy"');
    expect(html).toContain('href="/support" data-track="cta_support_buy"');
    expect(html).toContain('href="/connect" data-track="cta_connect_buy"');
    expect(html).toContain('href="/prompts" data-track="cta_prompts_buy"');
    expect(html).toContain('Автосписания нет. Лицензия разовая: на 14 дней, 30 дней или год.');
    expect(html).toContain('токены банков и учёта остаются в вашем Lockbox');
    expect(html).toContain('Комиссию сети оплатите сверх суммы');
    const ld = JSON.parse(
      html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]
    );
    expect(ld['@type']).toBe('FAQPage');
    expect(ld.mainEntity.map((item) => item.name)).toEqual([
      'Что входит в лицензию Pro?',
      'Как я получу ключ?',
      'Это подписка с автосписанием?',
      'Где хранятся данные?',
      'Облако оплачивается отдельно?',
      'Что понадобится для запуска?',
      'На какую установку действует лицензия?',
      'Как правильно отправить USDT?',
      'Можно ли оплатить картой, через СБП или по счёту?',
      'Я закрыл страницу после отправки USDT. Что делать?',
    ]);
    expect(ld.mainEntity[0].acceptedAnswer.text).toContain('Сверка выписки с учётом');
    expect(ld.mainEntity[4].acceptedAnswer.text).toContain('Лицензия облако не оплачивает');
    expect(ld.mainEntity[4].acceptedAnswer.text).toContain('две версии — около 40 ₽/мес');
    expect(ld.mainEntity[5].acceptedAnswer.text).toContain('read-only токены Точки');
    expect(ld.mainEntity[6].acceptedAnswer.text).toContain(
      'На одну компанию и один развёрнутый экземпляр FinContext MCP'
    );
    expect(ld.mainEntity[7].name).toBe('Как правильно отправить USDT?');
    expect(ld.mainEntity[7].acceptedAnswer.text).toContain('Комиссию сети оплатите сверх суммы');
    expect(ld.mainEntity[8].acceptedAnswer.text).toContain('Публичная форма принимает только USDT');
    expect(ld.mainEntity[8].acceptedAnswer.text).toContain('оплата по счёту не подключены');
    expect(ld.mainEntity[9].acceptedAnswer.text).toContain('Серверный таймер проверит платёж каждые 5 минут');
    expect(ld.mainEntity[9].acceptedAnswer.text).toContain('ссылку «Вернуться к последнему заказу»');
    expect(ld.mainEntity[9].acceptedAnswer.text).toContain('адрес кошелька, с которого отправляли');
    expect(ld.mainEntity[9].acceptedAnswer.text).not.toContain('email заказа');
    expect(html).not.toContain('YooKassa');
    expect(html).toContain('href="/support?topic=usdt" data-track="cta_support_buy_usdt"');
    expect(html).toContain('href="/support?topic=presale" data-track="cta_support_presale_buy"');
    expect(html).not.toContain('1С');
    expect(html).not.toContain('Контур');
  });

  test('buyPage uses YooKassa-only payment FAQ when card acquiring is configured', () => {
    const html = buyPage('49000.00', '', '', { paymentMethod: 'yookassa' });
    expect(html.match(/<details>/g)).toHaveLength(8);
    expect(html).toContain('Оплата проходит через YooKassa.');
    expect(html).not.toContain('Как правильно отправить USDT?');
    expect(html).not.toContain('Публичная форма принимает только USDT');
    expect(html).not.toContain('cta_support_buy_usdt');
    const ld = JSON.parse(
      html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]
    );
    expect(ld.mainEntity).toHaveLength(8);
    expect(ld.mainEntity.at(-1).name).toBe('Можно ли оплатить картой или через СБП?');
  });

  test('the USDT checkout description names the payment method and automatic key', () => {
    const html = buyPage('49000.00', 'Оплата в USDT (TRC-20).', '', {
      paymentMethod: 'usdt',
      monthlyPrice: '5900.00',
      monthlyDays: 30,
      trialPrice: '1900.00',
      trialDays: 14,
    });
    const description =
      'Лицензия FinContext MCP Pro: пробный 14 дней — 1 900 ₽, 30 дней — 5 900 ₽, год — 49 000 ₽. Прогноз разрыва, сверка, алерты. USDT (TRC-20), ключ автоматически.';
    expect(description.length).toBeLessThanOrEqual(160);
    expect(html).toContain(
      `<meta name="description" content="${description}">`
    );
    expect(html).toContain(
      `<meta property="og:description" content="${description}"`
    );
  });

  test('buyPage omits payment-specific FAQ when no provider is available', () => {
    const html = buyPage('49000.00');
    expect(html.match(/<details>/g)).toHaveLength(7);
    expect(html).not.toContain('Как правильно отправить USDT?');
    expect(html).not.toContain('Оплата проходит через YooKassa.');
    const ld = JSON.parse(
      html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]
    );
    expect(ld.mainEntity).toHaveLength(7);
  });

  test('the checkout exposes all three configured plan offers as Product JSON-LD', () => {
    const html = buyPage('49000.00', '', '', {
      monthlyPrice: '5900.00',
      monthlyDays: 30,
      trialPrice: '1900.00',
      trialDays: 14,
    });
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .map((match) => JSON.parse(match[1]));
    expect(blocks.map((ld) => ld['@type'])).toEqual(['FAQPage', 'Product']);
    const product = blocks[1];
    expect(product.name).toBe('FinContext MCP Pro');
    expect(product.offers).toEqual([
      {
        '@type': 'Offer',
        name: 'Годовая лицензия — 12 месяцев',
        price: '49000',
        priceCurrency: 'RUB',
        url: 'https://fincontext.oleg-sidorkin.ru/buy',
        availability: 'https://schema.org/InStock',
      },
      {
        '@type': 'Offer',
        name: 'Месячная лицензия — 30 дней',
        price: '5900',
        priceCurrency: 'RUB',
        url: 'https://fincontext.oleg-sidorkin.ru/buy?plan=monthly',
        availability: 'https://schema.org/InStock',
      },
      {
        '@type': 'Offer',
        name: 'Пробная лицензия — 14 дней',
        price: '1900',
        priceCurrency: 'RUB',
        url: 'https://fincontext.oleg-sidorkin.ru/buy?plan=trial',
        availability: 'https://schema.org/InStock',
      },
    ]);
    expect(product.image).toEqual([
      'https://fincontext.oleg-sidorkin.ru/og-image.png',
    ]);
    const annualOnly = [
      ...buyPage('49000.00').matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
    ]
      .map((match) => JSON.parse(match[1]))
      .find((ld) => ld['@type'] === 'Product');
    expect(annualOnly.offers).toHaveLength(1);
    expect(annualOnly.offers[0].name).toBe('Годовая лицензия — 12 месяцев');
  });

  test('the buy page offers trial and monthly plans and honours an explicit annual selection', () => {
    const plans = { monthlyPrice: '5900.00', monthlyDays: 30, trialPrice: '1900.00', trialDays: 14 };
    const annual = buyPage('49000.00', 'Оплата в USDT (TRC-20).', '', {
      ...plans,
      selectedPlan: 'annual',
    });
    expect(annual).toContain('id="plan" value="annual"');
    expect(annual).toContain('Без регистрации.');
    expect(annual).toContain('Email для связи по заказу — необязательно</label>');
    expect(annual).not.toMatch(/<input id="email"[^>]* required/);
    expect(annual).toContain('aria-describedby="email-hint"');
    const yookassa = buyPage('49000.00', 'Оплата проходит через YooKassa.', '', {
      ...plans,
      selectedPlan: 'annual',
    });
    expect(yookassa).toContain('Email для связи по заказу</label>');
    expect(yookassa).toMatch(/<input id="email"[^>]* required/);
    expect(yookassa).not.toContain('необязательно');
    expect(annual).toContain(
      'id="email-hint" class="hint">Без рекламных рассылок.</div>'
    );
    expect(annual).not.toContain('Email для ключа');
    expect(annual).toContain('<div class="plan-options" role="group" aria-label="Выбор тарифа">');
    expect(annual).toContain('<span>Год</span><strong>49 000 ₽</strong>');
    expect(annual).toContain('href="/buy?plan=trial" data-track="buy_switch_plan_trial"><span>Пробный — 14 дн.</span><strong>1 900 ₽</strong></a>');
    expect(annual).toContain('href="/buy?plan=monthly" data-track="buy_switch_plan_monthly"><span>30 дней</span><strong>5 900 ₽</strong></a>');
    const monthly = buyPage('49000.00', 'Оплата в USDT (TRC-20).', '', {
      ...plans,
      selectedPlan: 'monthly',
    });
    expect(monthly).toContain('Лицензия на 30 дней.');
    expect(monthly).toContain('Без регистрации.');
    expect(monthly).toContain('<span>30 дней</span><strong>5 900 ₽</strong>');
    expect(monthly).toContain('5 900 ₽ <span>в месяц</span>');
    expect(monthly).toContain('Оплата раз в 30 дней, без автосписания.');
    expect(monthly).toContain('href="/buy?plan=trial" data-track="buy_switch_plan_trial"><span>Пробный — 14 дн.</span><strong>1 900 ₽</strong></a>');
    expect(monthly).toContain('href="/buy?plan=annual" data-track="buy_switch_plan_annual"><span>Год</span><strong>49 000 ₽</strong></a>');
    expect(monthly).toContain('href="/buy?plan=annual"');
    expect(monthly).toContain('id="plan" value="monthly"');
    expect(monthly).toContain("plan: document.getElementById('plan').value");
    const trial = buyPage('49000.00', 'Оплата в USDT (TRC-20).', '', {
      ...plans,
      selectedPlan: 'trial',
    });
    expect(trial).toContain('Лицензия на 14 дней.');
    expect(trial).toContain('1 900 ₽ <span>за 14 дней</span>');
    expect(trial).toContain('Разовый платёж за 14 дней, без автосписания.');
    expect(trial).toContain('id="plan" value="trial"');
    expect(trial).toContain('<span>Пробный — 14 дн.</span><strong>1 900 ₽</strong>');
    expect(trial).toContain('<div class="plan-option plan-current" aria-current="true"><span>Пробный — 14 дн.</span><strong>1 900 ₽</strong></div>');
    expect(trial).toContain('.plan-current { border-color: #38bdf8; background: #0d2a3a; box-shadow: inset 0 0 0 1px #38bdf8; }');
  });

  test('licensePage shows the license for a paid order', () => {
    const html = licensePage({ status: 'paid', license: 'abc.def' });
    expect(html).toContain('abc.def');
    expect(html).toContain('FINCONTEXT_PRO_KEY');
    expect(html).toContain('Лицензия Pro действует на одну компанию и один развёрнутый экземпляр FinContext MCP');
  });

  test('licensePage shows the actual key expiry date', () => {
    const future = licensePage({
      status: 'paid',
      license: 'abc.def',
      expiresAt: '2099-12-17T20:40:00.000Z',
    });
    expect(future).toContain('Ключ действует до 17 декабря 2099');
    expect(future).not.toContain('utm_source=license_renewal');
    const past = licensePage({
      status: 'paid',
      license: 'abc.def',
      expiresAt: '2000-01-01T00:00:00.000Z',
    });
    expect(past).toContain('Срок ключа истёк 1 января 2000');
    expect(past).toContain('href="/buy?utm_source=license_renewal"');
    const moscowDate = licensePage({
      status: 'paid',
      license: 'abc.def',
      expiresAt: '2099-12-17T22:30:00.000Z',
    });
    expect(moscowDate).toContain('Ключ действует до 18 декабря 2099');
  });

  test('paid licence offers early renewal that preserves the remaining term', () => {
    const active = licensePage({
      status: 'paid',
      license: 'abc.def',
      orderId: 'ord-123',
      expiresAt: '2099-12-17T20:40:00.000Z',
    });
    expect(active).toContain('Продлить лицензию');
    expect(active).toContain('href="/buy?renew=ord-123&amp;utm_source=license_renewal"');
    const monthly = licensePage({
      status: 'paid',
      license: 'abc.def',
      orderId: 'ord-123',
      expiresAt: '2099-12-17T20:40:00.000Z',
      plan: 'monthly',
    });
    expect(monthly).toContain('href="/buy?renew=ord-123&amp;utm_source=license_renewal&amp;plan=monthly"');
    const trial = licensePage({
      status: 'paid',
      license: 'abc.def',
      orderId: 'ord-123',
      expiresAt: '2099-12-17T20:40:00.000Z',
      plan: 'trial',
    });
    expect(trial).toContain('href="/buy?renew=ord-123&amp;utm_source=license_renewal&amp;plan=trial"');
    const expired = licensePage({
      status: 'paid',
      license: 'abc.def',
      orderId: 'ord-123',
      expiresAt: '2000-01-01T00:00:00.000Z',
    });
    expect(expired).toContain('Купить новую лицензию');
    expect(expired).toContain('renew=ord-123');
  });

  test('buyPage carries a renewal reference into the checkout request', () => {
    const html = buyPage('49000.00', '', 'ord-123');
    expect(html).toContain('<body class="renewal">');
    expect(html).toContain('.renewal .lead { margin-bottom: 8px; }');
    expect(html).toContain('.renewal .fine { margin-top: 8px; }');
    expect(html).toContain('.renewal .steps { margin-bottom: 4px; }');
    expect(html).toContain('id="renewal" value="ord-123"');
    expect(html).toContain('renewal_of: document.getElementById');
    expect(html).toContain('При активной лицензии новый срок добавится к ней. Около 4 083');
    expect(html).not.toContain('Если текущая лицензия ещё действует');
    expect((html.match(/новый срок добавится/g) || []).length).toBe(1);
    const monthly = buyPage('49000.00', '', 'ord-123', {
      monthlyPrice: '5900.00',
      monthlyDays: 30,
      selectedPlan: 'monthly',
    });
    expect(monthly).toContain('При активной лицензии новый срок добавится к ней. Оплата раз в 30 дней, без автосписания.');
    expect((monthly.match(/новый срок добавится/g) || []).length).toBe(1);
    const trial = buyPage('49000.00', '', 'ord-123', {
      trialPrice: '1900.00',
      trialDays: 14,
      selectedPlan: 'trial',
    });
    expect(trial).toContain('При активной лицензии новый срок добавится к ней. Разовый платёж за 14 дней, без автосписания.');
    expect((trial.match(/новый срок добавится/g) || []).length).toBe(1);
  });

  test('paid licence offers a link copy and a downloadable key backup', () => {
    const html = licensePage({
      status: 'paid',
      license: 'abc.def',
      orderId: 'ord-123',
      expiresAt: '2099-12-17T20:40:00.000Z',
    });
    expect(html).toContain('id="copy-link"');
    expect(html).toContain('id="download"');
    expect(html).toContain('copyText(window.location.href, null,');
    expect(html).toContain('expires_at: "2099-12-17T20:40:00.000Z"');
    expect(html).toContain('order.replace(/[^A-Za-z0-9-]/g');
    expect(html).toContain('URL.createObjectURL(blob)');
    expect(html).toContain('URL.revokeObjectURL(link.href)');
  });

  test('paid licence offers an email-free renewal reminder for the calendar', () => {
    const html = licensePage({
      status: 'paid',
      license: 'abc.def',
      orderId: 'ord-123',
      expiresAt: '2099-12-17T20:40:00.000Z',
    });
    expect(html).toContain('id="remind"');
    expect(html).toContain('Скачать напоминание о продлении');
    expect(html).toContain('напомнит за 7 дней до окончания');
    expect(html).toContain('письма не отправляются');
    expect(html).toContain('id="reminder-ics"');
    expect(html).toContain('DTSTART:20991210T070000Z');
    expect(html).toContain("JSON.parse(document.getElementById('reminder-ics').value)");
    expect(html).toContain("link.download = 'fincontext-renewal-' + slug + '.ics'");
    expect(html).toContain("text/calendar;charset=utf-8");
    const expired = licensePage({
      status: 'paid',
      license: 'abc.def',
      orderId: 'ord-123',
      expiresAt: '2000-01-01T00:00:00.000Z',
    });
    expect(expired).not.toContain('id="remind"');
  });

  test('licensePage builds an MCP client config for the own deployed endpoint', () => {
    const html = licensePage({
      status: 'paid',
      license: 'abc.def',
      endpoint: 'https://fc.example/mcp',
    });
    expect(html).toContain('Подключение MCP-клиента');
    expect(html).not.toContain('hosted MCP');
    expect(html).toContain('Конфиг ниже — для Cline (Streamable HTTP).');
    expect(html).toContain('id="copy-config"');
    const raw = html.match(/<textarea id="client-config" readonly>([\s\S]*?)<\/textarea>/)[1];
    const config = JSON.parse(
      raw
        .replace(/&quot;/g, '"')
        .replace(/&gt;/g, '>')
        .replace(/&lt;/g, '<')
        .replace(/&amp;/g, '&')
    );
    expect(config).toEqual({
      mcpServers: {
        fincontext: {
          type: 'streamableHttp',
          url: 'https://fc.example/mcp',
          headers: { 'X-FinContext-Pro-Key': 'abc.def' },
        },
      },
    });
  });

  test('licensePage points buyers to self-hosting instead of the empty public endpoint', () => {
    const html = licensePage({ status: 'paid', license: 'abc.def' });
    expect(html).toContain('https://YOUR_API_GATEWAY.apigw.yandexcloud.net/mcp');
    expect(html).toContain('terraform output -raw mcp_endpoint');
    expect(html).toContain('Публичный <code>/mcp</code> на этом сайте не содержит данных вашей компании.');
    expect(html).not.toContain('https://fincontext.oleg-sidorkin.ru/mcp');
    expect(html).toContain('FINCONTEXT_PRO_KEY');
  });

  test('licensePage shows a waiting state for a pending order', () => {
    const html = licensePage({ status: 'pending' });
    expect(html).toContain('Ожидаем подтверждение оплаты');
  });

  test('pending license page polls crypto status for its order', () => {
    const html = licensePage({ status: 'pending', orderId: 'ord-123', method: 'crypto' });
    expect(html).toContain('/crypto/status?order=');
    expect(html).toContain('ord-123');
    expect(html).toContain('setInterval');
  });

  test('pending crypto license page links back to its payment page', () => {
    const html = licensePage({ status: 'pending', orderId: 'ord-123', method: 'crypto' });
    expect(html).toContain('href="/pay?order=ord-123"');
    expect(html).toContain('Вернуться к оплате');
  });

  test('pending YooKassa license page does not poll crypto or offer a pay link', () => {
    const html = licensePage({ status: 'pending', orderId: 'ord-123', method: 'yookassa' });
    expect(html).not.toContain('/crypto/status');
    expect(html).not.toContain('/pay?order=');
    expect(html).toContain('После оплаты обновите эту страницу');
  });

  test('GET /buy serves the checkout page', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/buy' });
    expect(res.statusCode).toBe(200);
    expect(res.headers['Content-Type']).toContain('text/html');
    expect(res.body).toContain('FinContext MCP Pro');
    expect(res.body).toContain('1 900 ₽ <span>за 14 дней</span>');
    expect(res.body).toContain('id="plan" value="trial"');
    expect(res.body).toContain('href="/buy?plan=monthly"');
    expect(res.body).toContain('<span>Пробный — 14 дн.</span><strong>1 900 ₽</strong>');
    const annual = await handler({
      httpMethod: 'GET',
      path: '/buy',
      queryStringParameters: { plan: 'annual' },
    });
    expect(annual.body).toContain('49 000 ₽ <span>в год</span>');
    expect(annual.body).toContain('id="plan" value="annual"');
    const monthly = await handler({
      httpMethod: 'GET',
      path: '/buy',
      queryStringParameters: { plan: 'monthly' },
    });
    expect(monthly.body).toContain('5 900 ₽ <span>в месяц</span>');
    expect(monthly.body).toContain('id="plan" value="monthly"');
    const trial = await handler({
      httpMethod: 'GET',
      path: '/buy',
      queryStringParameters: { plan: 'trial' },
    });
    expect(trial.body).toContain('1 900 ₽ <span>за 14 дней</span>');
    expect(trial.body).toContain('id="plan" value="trial"');
  });
});
