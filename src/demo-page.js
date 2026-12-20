'use strict';

const { PAGE_CSS, pageMeta, escapeHtml, COPY_HELPER, formatRub, proMonthlyLink, faqJsonLd } = require('./buy-page');

const DEMO_CSS = `${PAGE_CSS}
  main { max-width: 820px; }
  .tool { display: block; width: 100%; margin: 0 0 10px; padding: 14px 16px; text-align: left; border: 1px solid #2a3444; border-radius: 10px; background: #11151c; color: inherit; font: inherit; cursor: pointer; }
  .tool:hover { border-color: #38bdf8; }
  .tool:disabled { opacity: .5; cursor: default; }
  .tool code { display: block; margin-top: 4px; color: #8fa0b5; font-size: 13px; }
  .meaning { margin: 20px 0 0; padding: 14px 16px; border-left: 3px solid #38bdf8; border-radius: 8px; background: #11151c; }
  #demo-next, #demo-return { margin: 8px 0 18px; padding: 12px 14px; border: 1px solid #38bdf8; border-radius: 10px; background: #0d2a3a; color: #e8edf5; }
  .demo-faq details { margin: 8px 0; }
  .demo-faq summary { cursor: pointer; color: #e8edf5; }
  .demo-faq details p { margin: 6px 0 12px; color: #b6c2d4; overflow-wrap: anywhere; }
  .output { margin: 20px 0 0; padding: 14px; white-space: pre-wrap; word-break: break-word; background: #11151c; border: 1px solid #2a3444; border-radius: 10px; color: inherit; font: 12px/1.5 ui-monospace, monospace; }
`;

function demoFaq(base) {
  return [
  {
    question: 'Демо использует мои банковские данные?',
    answer: 'Нет. Демо работает на замороженных данных вымышленной компании за 2 августа 2026 года. Банковские и учётные данные подключаются только на вашем сервере.',
  },
  {
    question: 'Нужен ли ключ для демо?',
    answer: 'Нет. Все четыре инструмента доступны на /demo и через POST /demo/mcp без ключа. Для сверки, прогноза кассового разрыва и алертов на своих данных нужна Pro-лицензия.',
  },
  {
    question: 'Как подключить демо к MCP-клиенту?',
    answer: `Укажите URL ${base}/demo/mcp как Streamable HTTP. Заголовок с ключом не нужен.`,
  },
  {
    question: 'Что будет после демо?',
    answer: 'Можно купить лицензию и развернуть сервер в своём Yandex Cloud. Пошаговая инструкция описывает установку, подключение банка и проверку первых запросов.',
  },
  ];
}

function demoPage(
  price = '49000.00',
  monthlyPrice = '5900.00',
  monthlyDays = 30,
  context = {},
  trialPrice = '1900.00',
  trialDays = 14
) {
  const base = (process.env.PUBLIC_BASE_URL || 'https://fincontext.oleg-sidorkin.ru').replace(/\/+$/, '');
  const faq = demoFaq(base);
  const renewal = /^[0-9a-f-]{36}$/i.test(context.renew || '') ? context.renew : '';
  const returnParams = new URLSearchParams();
  if (renewal) returnParams.set('renew', renewal);
  if (context.source) returnParams.set('utm_source', context.source);
  const returnQuery = returnParams.toString();
  const annualParams = new URLSearchParams({ plan: 'annual' });
  if (renewal) annualParams.set('renew', renewal);
  if (context.source) annualParams.set('utm_source', context.source);
  const annualHref = '/buy?' + annualParams.toString();
  const selectedPlan = context.plan === 'monthly' || context.plan === 'annual' ? context.plan : 'trial';
  const fromBuy = context.from === 'buy';
  const annualResultLink = `<a href="${escapeHtml(annualHref)}" data-track="cta_buy_demo_result">Pro на год — ${formatRub(price)}</a>`;
  const monthlyResultLink = proMonthlyLink(
    'cta_buy_monthly_demo_result',
    monthlyPrice,
    monthlyDays,
    returnQuery,
    trialPrice,
    trialDays
  );
  const resultLinks =
    selectedPlan !== 'annual' ? `${monthlyResultLink} · ${annualResultLink}` : `${annualResultLink} · ${monthlyResultLink}`;
  const annualAfterLink = `<a href="${escapeHtml(annualHref)}" data-track="cta_buy_demo_after_result">Pro на год — ${formatRub(price)}</a>`;
  const monthlyAfterLink = proMonthlyLink(
    'cta_buy_monthly_demo_after_result',
    monthlyPrice,
    monthlyDays,
    returnQuery,
    trialPrice,
    trialDays
  );
  const afterResultLinks =
    selectedPlan !== 'annual' ? `${monthlyAfterLink} · ${annualAfterLink}` : `${annualAfterLink} · ${monthlyAfterLink}`;
  const annualFooterLink = `<a href="${escapeHtml(annualHref)}" data-track="cta_buy_demo">Купить на год — ${formatRub(price)}</a>`;
  const monthlyFooterLink = proMonthlyLink(
    'cta_buy_monthly_demo',
    monthlyPrice,
    monthlyDays,
    returnQuery,
    trialPrice,
    trialDays
  );
  const footerPlanLinks =
    selectedPlan !== 'annual' ? `${monthlyFooterLink} · ${annualFooterLink}` : `${annualFooterLink} · ${monthlyFooterLink}`;
  const faqMarkup = faq
    .map((item) => `<details><summary>${escapeHtml(item.question)}</summary><p>${escapeHtml(item.answer)}</p></details>`)
    .join('\n');
  const demoConfig = JSON.stringify(
    { mcpServers: { fincontext: { type: 'streamableHttp', url: `${base}/demo/mcp` } } },
    null,
    2
  );
  return `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Демо FinContext MCP — четыре инструмента на замороженных данных</title>
${pageMeta('Попробуйте FinContext MCP без ключа: остаток денег, статус платежа, сверка и прогноз кассового разрыва на замороженных данных.', '/demo', 'Демо FinContext MCP — четыре инструмента на замороженных данных')}
<style>${DEMO_CSS}</style>
</head>
<body>
<main>
<p class="brand"><a href="/" style="color:inherit;text-decoration:none">FinContext MCP</a></p>
<h1>Демо FinContext MCP</h1>
<p class="lead">Вымышленная компания, данные за 2 августа 2026. Ключ не нужен: все четыре инструмента открыты.</p>
${fromBuy ? `<p class="fine" id="demo-return"><strong>Вернуться к оплате:</strong> ${resultLinks}</p>` : ''}
<p id="demo-tools">Нажмите кнопку. Ответ вернёт тот же обработчик, который доступен MCP-клиенту на <code>POST /demo/mcp</code>.</p>
<button class="tool" type="button" data-tool="get_cash_position" data-track="demo_get_cash_position">Остаток на счетах<code>get_cash_position</code></button>
<button class="tool" type="button" data-tool="check_payment" data-track="demo_check_payment">Проверить платёж<code>check_payment</code></button>
<button class="tool" type="button" data-tool="reconcile" data-track="demo_reconcile">Сверить выписку с учётом<code>reconcile</code></button>
<button class="tool" type="button" data-tool="cashgap_forecast" data-track="demo_cashgap_forecast">Прогноз кассового разрыва<code>cashgap_forecast</code></button>
<p id="msg" class="msg" role="status"></p>
<p id="meaning" class="meaning" hidden></p>
<p class="fine" id="demo-next"><strong>Подключить на своих данных:</strong> ${resultLinks}</p>
<p class="fine" id="demo-presale">Остались вопросы по задаче? <a href="/support?topic=presale" data-track="cta_support_presale_demo">Задайте их до покупки</a> — ответим, подходит ли FinContext для ваших данных.</p>
<p class="fine">Сначала короткая расшифровка, ниже — сырой JSON. Компания вымышленная, данные заморожены.</p>
<pre id="out" class="output">Загружаю остаток на счетах…</pre>
<p class="fine" id="demo-result-next"><strong>Это демо на замороженных данных.</strong> Подключить на своих данных: ${afterResultLinks}</p>
<p class="fine" id="demo-back"><a href="#demo-tools" data-track="demo_back_to_tools">← Другие инструменты</a></p>
<section aria-labelledby="demo-examples">
<h2 id="demo-examples">Что показывают четыре инструмента</h2>
<p>Результаты сценария на 2 августа 2026 года:</p>
<ul>
  <li><code>get_cash_position</code> — остаток <strong>${formatRub(18000000)}</strong> на одном счёте Точки.</li>
  <li><code>check_payment</code> — платёж <strong>${formatRub(3800000)}</strong> по документу 00003 <strong>найден</strong>, четыре совпадения.</li>
  <li><code>reconcile</code> — <strong>6</strong> совпадений на <strong>${formatRub(32520000)}</strong>; одно частичное, две операции без пары.</li>
  <li><code>cashgap_forecast</code> — <strong>первый разрыв 12 августа</strong>; максимальный дефицит <strong>${formatRub(10000000)}</strong> с 16 августа на горизонте 30 дней.</li>
</ul>
<p><a href="/cashgap" data-track="cta_cashgap_demo_examples">Как считается кассовый разрыв</a> · <a href="/reconcile" data-track="cta_reconcile_demo_examples">Как читать расхождения</a> · <a href="/prompts" data-track="cta_prompts_demo_examples">10 вопросов для AI-агента</a></p>
</section>
<h2 id="connect">Подключить демо к MCP-клиенту</h2>
<p>Укажите URL <code>${escapeHtml(`${base}/demo/mcp`)}</code> как Streamable HTTP без заголовков. Для клиентов с JSON-конфигом скопируйте готовый блок.</p>
<textarea id="demo-config" readonly>${escapeHtml(demoConfig)}</textarea>
<p><button type="button" id="copy-config">Скопировать конфиг</button></p>
<p class="fine">Для Cline: MCP Servers → Add Server → Remote (Streamable HTTP), имя <code>fincontext</code>, URL выше, заголовки пустые. <a href="/connect" data-track="cta_connect_demo">Пошаговая инструкция</a>.</p>
<section class="demo-faq" aria-labelledby="demo-faq">
<h2 id="demo-faq">Вопросы о демо</h2>
${faqMarkup}
</section>
<script type="application/ld+json">${faqJsonLd(faq)}</script>
<p class="fine">${footerPlanLinks} · <a href="/">На главную</a> · <a href="/calculator" data-track="cta_calculator_demo">Калькулятор</a> · <a href="/support" data-track="cta_support_demo">Поддержка</a></p>
</main>
<script>
${COPY_HELPER}
(function () {
  var out = document.getElementById('out');
  var msg = document.getElementById('msg');
  var meaning = document.getElementById('meaning');
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-tool]'));
  var busy = false;
  function rub(kop) {
    return (Number(kop || 0) / 100).toLocaleString('ru-RU') + ' ₽';
  }
  function day(iso) {
    var p = String(iso || '').split('-');
    return p.length === 3 ? p[2] + '.' + p[1] + '.' + p[0] : String(iso || '');
  }
  function explain(tool, r) {
    if (tool === 'get_cash_position') {
      return 'На счетах ' + rub(r.total && r.total.amount) + '. Счетов: ' + (r.by_account || []).length + '.';
    }
    if (tool === 'check_payment') {
      var labels = { found: 'найден', pending: 'ожидает подтверждения', not_found: 'не найден' };
      return 'Статус платежа: ' + (labels[r.status] || r.status) + '. Совпадений: ' + (r.matches || []).length + '.';
    }
    if (tool === 'reconcile') {
      var s = r.summary || {};
      return 'Совпало операций: ' + (s.matched || 0) + '. Частичных: ' + (s.partial || 0) + ', без пары в учёте: ' + (s.unmatched_bank || 0) + ', без пары в банке: ' + (s.unmatched_ledger || 0) + '.';
    }
    if (tool === 'cashgap_forecast') {
      if (r.gap && r.gap.will_occur) {
        return 'Первый разрыв: ' + day(r.gap.first_gap_date) + '. Максимальный дефицит: ' + rub(r.gap.deficit_amount) +
          (r.gap.max_deficit_date ? ' — с ' + day(r.gap.max_deficit_date) : '') + '.';
      }
      return 'На горизонте ' + (r.horizon_days || 0) + ' дней разрыва нет.';
    }
    return '';
  }
  function run(tool, scrollToResult) {
    if (busy) return;
    busy = true;
    meaning.hidden = true;
    buttons.forEach(function (b) { b.disabled = true; });
    msg.textContent = 'Запрашиваю демо…';
    fetch('/demo', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ tool: tool }) })
      .then(function (r) { return r.json().then(function (body) { return { ok: r.ok, body: body }; }); })
      .then(function (x) {
        if (!x.ok) throw new Error((x.body && x.body.error) || 'Демо недоступно');
        out.textContent = JSON.stringify(x.body, null, 2);
        meaning.textContent = explain(tool, x.body.result || {});
        meaning.hidden = false;
        msg.textContent = 'Ответ на замороженных данных.';
        if (scrollToResult) meaning.scrollIntoView({ block: 'start', behavior: 'smooth' });
      })
      .catch(function (e) { msg.textContent = 'Ошибка: ' + e.message; })
      .then(function () { busy = false; buttons.forEach(function (b) { b.disabled = false; }); });
  }
  buttons.forEach(function (b) { b.addEventListener('click', function () { run(b.getAttribute('data-tool'), true); }); });
  document.getElementById('copy-config').addEventListener('click', function () {
    copyText(document.getElementById('demo-config').value, null, 'Конфиг скопирован.');
  });
  run('get_cash_position', false);
})();
</script>
<script src="/tracker.js"></script>
</body>
</html>`;
}

module.exports = { demoPage };
