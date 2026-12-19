'use strict';

const { PAGE_CSS, pageMeta, proOfferText, proMonthlyLink, escapeHtml, COPY_HELPER } = require('./buy-page');

const PROMPT_GROUPS = [
  {
    tool: 'get_cash_position',
    title: 'Остатки на счетах',
    prompts: [
      'Покажи суммарный остаток на всех подключённых счетах и разбей его по счетам.',
      'Как давно обновлялись остатки? Если данные устарели, скажи прямо.',
    ],
  },
  {
    tool: 'check_payment',
    title: 'Статус платежа',
    prompts: [
      'Проверь, поступил ли платёж на 120 000 ₽ от ООО «Ромашка» с 1 по 10 декабря. Если нашёл несколько совпадений, перечисли их.',
      'Найди входящий платёж по номеру документа 123 от 5 декабря.',
    ],
  },
  {
    tool: 'cashgap_forecast',
    title: 'Прогноз кассового разрыва',
    prompts: [
      'Построй прогноз кассового разрыва на 60 дней по базовому сценарию. Назови первую дату дефицита, максимальный дефицит и допущения.',
      'Сравни базовый и консервативный сценарии на 90 дней: когда впервые возникнет разрыв и каким будет максимальный дефицит?',
      'Как изменится прогноз на 30 дней, если исключить регулярные поступления?',
    ],
  },
  {
    tool: 'reconcile',
    title: 'Сверка выписки с учётом',
    prompts: [
      'Сверь выписку Точки с учётом МойСклад за период с 1 по 31 октября. Верни совпадения и расхождения по типам.',
      'Покажи только исключения сверки, где сумма расходится больше чем на 100 ₽ или дата отличается больше чем на 2 дня.',
      'Повтори сверку с допуском 100 ₽ и 2 дня и перечисли частичные оплаты.',
    ],
  },
];

function promptsPage(price = '49000.00', monthlyPrice = '5900.00', monthlyDays = 30, trialPrice = '1900.00', trialDays = 14) {
  const description =
    '10 готовых вопросов AI-агенту о финансах бизнеса: остатки Точки, статус платежа, сверка МойСклад и прогноз кассового разрыва через FinContext MCP.';
  const title = '10 вопросов AI-агенту о финансах бизнеса — FinContext MCP';
  const groups = PROMPT_GROUPS.map(
    (group) => `<h2>${escapeHtml(group.title)}</h2>
<p class="fine"><code>${group.tool}</code></p>
${group.prompts
  .map(
    (prompt) =>
      `<div class="prompt" data-tool="${group.tool}"><p class="tool"><code>${group.tool}</code></p><p class="prompt-text">${escapeHtml(prompt)}</p><button type="button" class="prompt-copy" data-track="prompt_copy">Скопировать вопрос</button></div>`
  )
  .join('\n')}`
  ).join('\n');
  return `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
${pageMeta(description, '/prompts', title, { datePublished: '2026-12-18', dateModified: '2026-12-19' })}
<style>${PAGE_CSS}
  main { max-width: 760px; }
  article h2 { margin-top: 30px; }
  article p { line-height: 1.6; }
  .prompt { margin: 12px 0; padding: 12px 15px; border: 1px solid #2a3444; border-left: 3px solid #38bdf8; border-radius: 8px; background: #11151c; }
  .prompt p { margin: 0; }
  .prompt .tool { margin-bottom: 5px; color: #38bdf8; font: 12px/1.4 ui-monospace, monospace; }
  .prompt .tool code { color: inherit; }
  .prompt .prompt-copy { margin-top: 10px; padding: 8px 12px; font-size: 14px; }
</style>
</head>
<body>
<main>
<article>
<p class="brand">FinContext MCP</p>
<h1>Что спросить у AI-агента о финансах</h1>
<p class="lead">10 готовых вопросов для агента с FinContext MCP. Подставьте свои суммы, даты и названия контрагентов.</p>
<p id="msg" class="msg" role="status"></p>
<p>Промпт сам по себе не даёт доступа к данным. Нужен подключённый MCP-сервер и доступ к данным <a href="/tochka" data-track="cta_tochka_prompts">Точки</a> и <a href="/moysklad" data-track="cta_moysklad_prompts">МойСклад</a>. Агент может выбрать один из четырёх инструментов и показать его ответ.</p>
${groups}
<h2>Проверить без ключа</h2>
<p>В <a href="/demo" data-track="cta_demo_prompts">демо</a> все четыре инструмента работают на замороженных данных вымышленной компании. Инструкция по подключению — в <a href="/connect" data-track="cta_connect_prompts">гайде для Cline</a>. Быстрый расчёт кассового разрыва без агента есть в <a href="/calculator" data-track="cta_calculator_prompts">калькуляторе</a>.</p>
<p>Инструменты <code>get_cash_position</code> и <code>check_payment</code> работают без Pro-ключа. <code>reconcile</code>, <code>cashgap_forecast</code> и алерты открывает лицензия Pro. Цена — <strong>${proOfferText(price, monthlyPrice, monthlyDays, trialPrice, trialDays)}</strong>.</p>
<p>${proMonthlyLink('cta_buy_monthly_prompts', monthlyPrice, monthlyDays, '', trialPrice, trialDays)} · <a href="/buy?plan=annual" data-track="cta_buy_prompts">Купить на год</a> · <a href="/support" data-track="cta_support_prompts">Поддержка</a></p>
<p class="fine">Проверяйте ответы агента: инструменты читают подключённые данные и не заменяют бухгалтерский контроль.</p>
</article>
</main>
<script>
${COPY_HELPER}
document.querySelectorAll('.prompt-copy').forEach(function (button) {
  button.addEventListener('click', function () {
    var prompt = button.parentNode.querySelector('.prompt-text');
    if (prompt) copyText(prompt.textContent, null, 'Вопрос скопирован.');
  });
});
</script>
<script src="/tracker.js"></script>
</body>
</html>`;
}

module.exports = { promptsPage, PROMPT_GROUPS };
