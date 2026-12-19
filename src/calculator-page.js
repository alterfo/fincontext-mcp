'use strict';

const { PAGE_CSS, pageMeta, formatRub, proMonthlyLink, publicBaseUrl, escapeHtml, COPY_HELPER, faqJsonLd } = require('./buy-page');

function parseCalculatorInput(query) {
  if (!query || typeof query !== 'object') return null;
  const parseAmount = (value) => {
    if (typeof value !== 'string' && typeof value !== 'number') return null;
    const text = String(value).trim();
    if (!/^\d{1,12}$/.test(text)) return null;
    const amount = Number(text);
    return Number.isFinite(amount) ? amount : null;
  };
  const balance = parseAmount(query.balance);
  const monthly = parseAmount(query.monthly);
  const payout = parseAmount(query.payout);
  if (balance === null || monthly === null || payout === null || monthly <= 0) return null;
  const delayText = query.delay === undefined || query.delay === '' ? '14' : String(query.delay).trim();
  if (!/^\d{1,3}$/.test(delayText)) return null;
  const delay = Number(delayText);
  if (delay > 120) return null;
  return { balance, monthly, payout, delay };
}

function calculatorOutcome(input) {
  const daily = input.monthly / 30;
  const days = Math.floor(input.balance / daily);
  const gap = Math.max(0, daily * input.delay - input.balance);
  const after = input.balance - daily * input.delay + input.payout;
  return { days, gap, after };
}

function calculatorResultHtml(input, resultCta) {
  const outcome = calculatorOutcome(input);
  let html = `<p>Денег на счетах хватит примерно на <strong>${outcome.days} дн.</strong> без новых поступлений.</p>`;
  if (outcome.gap > 0) {
    html += `<p>При задержке выплаты на ${input.delay} дн. нехватка составит <strong>${formatRub(outcome.gap)}</strong>.</p>`;
  } else {
    html += `<p>Задержка ${input.delay} дн. разрыва не даст.</p>`;
  }
  html += `<p>После задержанной выплаты остаток составит <strong>${formatRub(outcome.after)}</strong>.</p>`;
  if (outcome.after < 0) {
    html += `<p>Выплаты не хватит: нужно ещё <strong>${formatRub(-outcome.after)}</strong>.</p>`;
  }
  return html + resultCta;
}

const CALCULATOR_FAQ = [
  {
    question: 'Почему калькулятор показывает кассовый разрыв?',
    answer:
      'Он сравнивает остаток на счетах с обязательными расходами за дни задержки. Если расходы за этот срок больше остатка, разница и есть кассовый разрыв.',
  },
  {
    question: 'Какие данные подставить?',
    answer: 'Сложите остатки по всем счетам в рублях. Расходы и выплату укажите за месяц, а задержку — в днях.',
  },
  {
    question: 'Учитывать ли резервный счёт?',
    answer:
      'Да, если деньги доступны для платежей. Сложите остатки по всем расчётным счетам, включая резервный: иначе разрыв получится завышенным. FinContext MCP возвращает остаток по всем счетам, которые вернул коннектор Точки.',
  },
  {
    question: 'Насколько точен расчёт?',
    answer:
      'Это грубая оценка без налогов, процентов по кредитам, сезонности, доступных кредитных линий и других поступлений. FinContext MCP прогнозирует остаток по вашим счетам, платежам и допущениям до 365 дней; кредитные линии он тоже не учитывает.',
  },
  {
    question: 'Нужна ли лицензия для калькулятора?',
    answer: 'Нет. Калькулятор бесплатный и работает без ключа. Для прогноза по реальным данным, сверки и алертов нужна лицензия Pro.',
  },
  {
    question: 'Что делать, если разрыв уже есть?',
    answer:
      'Посмотрите дату выплаты и ближайшие обязательные платежи. В статье разобраны пять способов закрыть разрыв; калькулятор только показывает его размер.',
  },
];

function calculatorFaq(price, monthlyPrice, monthlyDays, trialPrice, trialDays) {
  return [
    ...CALCULATOR_FAQ.slice(0, 5),
    {
      question: 'Сколько стоит лицензия Pro и как её оплатить?',
      answer: `${formatRub(price)} в год или ${formatRub(monthlyPrice)} на ${monthlyDays} дней. Пробный тариф — ${formatRub(trialPrice)} на ${trialDays} дней. Публичная форма принимает только USDT в сети Tron (TRC-20); ключ выдаётся автоматически после подтверждения платежа.`,
    },
    ...CALCULATOR_FAQ.slice(5),
  ];
}

function calculatorPage(
  price = '49000.00',
  monthlyPrice = '5900.00',
  monthlyDays = 30,
  query = null,
  trialPrice = '1900.00',
  trialDays = 14
) {
  const title = 'Калькулятор кассового разрыва селлера — FinContext MCP';
  const description =
    'Посчитайте, на сколько дней хватит денег на счетах при задержке выплаты Wildberries или Ozon и какая сумма нужна, чтобы закрыть разрыв.';
  const input = parseCalculatorInput(query);
  const valueOf = (name) => (input ? ` value="${escapeHtml(input[name])}"` : '');
  const context = query && typeof query === 'object' ? query : {};
  const renewal = /^[0-9a-f-]{36}$/i.test(context.renew || '') ? context.renew : '';
  const source = context.utm_source || '';
  const selectedPlan = context.plan === 'monthly' || context.plan === 'trial' ? context.plan : 'annual';
  const returnParams = new URLSearchParams();
  if (renewal) returnParams.set('renew', renewal);
  if (source) returnParams.set('utm_source', source);
  const returnQuery = returnParams.toString();
  const annualParams = new URLSearchParams({ plan: 'annual' });
  if (renewal) annualParams.set('renew', renewal);
  if (source) annualParams.set('utm_source', source);
  const annualHref = '/buy?' + annualParams.toString();
  const demoParams = new URLSearchParams();
  if (selectedPlan !== 'annual') demoParams.set('plan', selectedPlan);
  if (renewal) demoParams.set('renew', renewal);
  if (source) demoParams.set('utm_source', source);
  const demoHref = '/demo' + (demoParams.toString() ? '?' + demoParams.toString() : '');
  const annualResultLink = `<a href="${escapeHtml(annualHref)}" data-track="cta_buy_calculator_result">Купить на год — ${formatRub(price)}</a>`;
  const monthlyResultLink = proMonthlyLink(
    'cta_buy_monthly_calculator_result',
    monthlyPrice,
    monthlyDays,
    returnQuery,
    trialPrice,
    trialDays
  );
  const monthlyFirst = context.plan !== 'annual';
  const resultPlanLinks =
    monthlyFirst ? `${monthlyResultLink} · ${annualResultLink}` : `${annualResultLink} · ${monthlyResultLink}`;
  const annualFooterLink = `<a href="${escapeHtml(annualHref)}" data-track="cta_buy_calculator">Купить на год — ${formatRub(price)}</a>`;
  const monthlyFooterLink = proMonthlyLink(
    'cta_buy_monthly_calculator',
    monthlyPrice,
    monthlyDays,
    returnQuery,
    trialPrice,
    trialDays
  );
  const footerPlanLinks =
    monthlyFirst ? `${monthlyFooterLink} · ${annualFooterLink}` : `${annualFooterLink} · ${monthlyFooterLink}`;
  const faqItems = calculatorFaq(price, monthlyPrice, monthlyDays, trialPrice, trialDays);
  const faqMarkup = faqItems.map(
    (item) => `<details><summary>${escapeHtml(item.question)}</summary><p>${escapeHtml(item.answer)}</p></details>`
  ).join('\n');
  const resultCta =
    `<p class="fine"><a href="${escapeHtml(demoHref)}" data-track="cta_demo_calculator_result">Посмотреть, как считает FinContext MCP</a> · ` +
    `${resultPlanLinks}</p>` +
    '<p class="fine" id="calculator-presale">Остались вопросы по задаче? <a href="/support?topic=presale" data-track="cta_support_presale_calculator_result">Задайте их до покупки</a> — ответим, подходит ли FinContext для ваших данных.</p>' +
    '<p class="fine"><button type="button" id="copy-result-link" class="secondary" data-track="calculator_copy_link">Скопировать ссылку на расчёт</button> <span id="msg" role="status"></span></p>';
  const resultHtml = input ? calculatorResultHtml(input, resultCta) : '';
  const applicationLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Калькулятор кассового разрыва',
    description,
    url: `${publicBaseUrl()}/calculator`,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Any',
    isAccessibleForFree: true,
    inLanguage: 'ru-RU',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'RUB' },
    publisher: { '@type': 'Organization', name: 'FinContext MCP', url: `${publicBaseUrl()}/` },
  }).replace(/</g, '\\u003c');
  return `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
${pageMeta(description, '/calculator', title)}
<script type="application/ld+json">${applicationLd}</script>
<style>${PAGE_CSS}
  input[type=number] { width: 100%; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  @media (max-width: 560px) { .grid { grid-template-columns: 1fr; } }
  .result { margin-top: 24px; padding: 20px; border: 1px solid #2a3444; border-radius: 12px; background: #11151c; }
  .result strong { color: #38bdf8; font-size: 24px; }
  .calc-faq { margin-top: 28px; }
  .calc-faq h2 { font-size: 22px; }
  .calc-faq details { margin: 8px 0; }
  .calc-faq summary { cursor: pointer; color: #e8edf5; }
  .calc-faq details p { margin: 6px 0 12px; color: #b6c2d4; overflow-wrap: anywhere; }
  button.secondary { background: transparent; border: 1px solid #38bdf8; color: #38bdf8; }
</style>
</head>
<body>
<main>
<p class="brand">FinContext MCP</p>
<h1>Калькулятор кассового разрыва</h1>
<p class="lead">Посчитайте, на сколько дней хватит денег на счетах, если выплата Wildberries или Ozon задержится.</p>
<form id="calcForm" method="get" action="/calculator">
  <div class="grid">
    <div><label for="balance">Остаток на всех счетах, ₽</label><input id="balance" name="balance" type="number" min="0" step="1" placeholder="60 000" required${valueOf('balance')}></div>
    <div><label for="monthly">Обязательные расходы в месяц, ₽</label><input id="monthly" name="monthly" type="number" min="0" step="1" placeholder="300 000" required${valueOf('monthly')}></div>
    <div><label for="payout">Выплата маркетплейса в месяц, ₽</label><input id="payout" name="payout" type="number" min="0" step="1" placeholder="400 000" required${valueOf('payout')}></div>
    <div><label for="delay">Задержка выплаты, дней</label><input id="delay" name="delay" type="number" min="0" max="120" value="${input ? input.delay : 14}" required></div>
  </div>
  <button type="submit" data-track="calculator_submit">Посчитать</button>
  <button type="button" id="example" class="secondary" data-track="calculator_example">Посчитать пример</button>
  <p class="fine">Пример: остаток 60 000 ₽, расходы 300 000 ₽, выплата 400 000 ₽, задержка 14 дней.</p>
  <p class="fine">Сложите остатки по всем счетам в рублях, включая резервный.</p>
</form>
<div id="result" class="result"${input ? '' : ' hidden'}>${resultHtml}</div>
<p class="fine"><a href="/cashgap" data-track="cta_article_calculator">Как посчитать кассовый разрыв: статья</a></p>
<p class="fine">Расчёт грубый: без налогов, процентов по кредитам, доступных кредитных линий и сезонности. FinContext MCP считает разрыв точнее — по вашим счетам и платежам; кредитные линии он тоже не учитывает.</p>
<section class="calc-faq" aria-labelledby="calculator-faq">
<h2 id="calculator-faq">Вопросы о расчёте</h2>
${faqMarkup}
</section>
<script type="application/ld+json">${faqJsonLd(faqItems)}</script>
<p class="fine"><a href="${escapeHtml(demoHref)}" data-track="cta_demo_calculator">Демо всех четырёх инструментов</a> · ${footerPlanLinks} · <a href="/support" data-track="cta_support_calculator">Поддержка</a></p>
</main>
<script>
${COPY_HELPER}
(function () {
  var form = document.getElementById('calcForm');
  var out = document.getElementById('result');
  var example = document.getElementById('example');
  var resultCta = '${resultCta.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}';
  var money = function (n) { return Math.round(n).toString().replace(/\\B(?=(\\d{3})+(?!\\d))/g, ' ') + ' ₽'; };
  out.addEventListener('click', function (e) {
    if (e.target && e.target.id === 'copy-result-link') copyText(window.location.href, null, 'Ссылка скопирована.');
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var balance = Number(form.balance.value) || 0;
    var monthly = Number(form.monthly.value) || 0;
    var payout = Math.max(0, Number(form.payout.value) || 0);
    var delay = Math.max(0, Number(form.delay.value) || 0);
    var daily = monthly / 30;
    if (daily <= 0) { out.hidden = false; out.textContent = 'Заполните расходы в месяц.'; return; }
    var days = Math.floor(balance / daily);
    var gap = Math.max(0, daily * delay - balance);
    var html = '';
    html += '<p>Денег на счетах хватит примерно на <strong>' + days + ' дн.</strong> без новых поступлений.</p>';
    if (gap > 0) html += '<p>При задержке выплаты на ' + delay + ' дн. нехватка составит <strong>' + money(gap) + '</strong>.</p>';
    else html += '<p>Задержка ' + delay + ' дн. разрыва не даст.</p>';
    var after = balance - daily * delay + payout;
    html += '<p>После задержанной выплаты остаток составит <strong>' + money(after) + '</strong>.</p>';
    if (after < 0) html += '<p>Выплаты не хватит: нужно ещё <strong>' + money(-after) + '</strong>.</p>';
    out.innerHTML = html + resultCta;
    out.hidden = false;
    if (window.aproxTrack) window.aproxTrack('calculator_result');
    if (window.history && window.history.replaceState && window.location) {
      var params = new URLSearchParams(window.location.search);
      params.set('balance', balance);
      params.set('monthly', monthly);
      params.set('payout', payout);
      params.set('delay', delay);
      window.history.replaceState(null, '', window.location.pathname + '?' + params.toString() + window.location.hash);
    }
  });
  example.addEventListener('click', function () {
    form.balance.value = '60000';
    form.monthly.value = '300000';
    form.payout.value = '400000';
    form.delay.value = '14';
    form.requestSubmit();
  });
})();
</script>
<script src="/tracker.js"></script>
</body>
</html>`;
}

module.exports = { calculatorPage };
