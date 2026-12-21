'use strict';

const { PAGE_CSS, pageMeta, proOfferText, proMonthlyLink } = require('./buy-page');

function moyskladPage(price = '49000.00', monthlyPrice = '5900.00', monthlyDays = 30, trialPrice = '1900.00', trialDays = 14) {
  return `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>MCP-сервер для МойСклад: платежи и сверка с банком — FinContext MCP</title>
${pageMeta('FinContext MCP читает входящие и исходящие платежи МойСклад и сверяет их с выпиской банка. МойСклад — сторона учёта, а не остаток на счетах.', '/moysklad', 'MCP-сервер для МойСклад: платежи и сверка с банком — FinContext MCP', { datePublished: '2026-12-18', dateModified: '2026-12-21' })}
<style>${PAGE_CSS}
  article h2 { margin-top: 32px; }
  article p, article li { line-height: 1.6; }
</style>
</head>
<body>
<main>
<article>
<p class="brand">FinContext MCP</p>
<h1>MCP-сервер для МойСклад</h1>
<p class="lead">FinContext MCP подключает МойСклад как сторону учёта. AI-агент сверяет платёжные документы с банковской выпиской и видит расхождения.</p>

<h2>Что читает коннектор</h2>
<ul>
  <li>Входящие платежи <code>paymentin</code>.</li>
  <li>Исходящие платежи <code>paymentout</code>.</li>
  <li>Сумму, дату, контрагента, назначение и номер документа.</li>
</ul>
<p>Документы запрашиваются за нужный период. Товары, заказы, складские остатки и касса в коннектор не входят. Токен МойСклад лежит в вашем Yandex Lockbox и не уходит разработчику.</p>
<p>В каталоге интеграций МойСклад есть <a href="https://www.moysklad.ru/integratsii/blog/mcp-server-moysklad-uznayte-kak-upravlyat-svoim-biznesom-po-novomu/">стороннее платное решение SOLOpreneur</a> с 340 операциями. FinContext MCP не заменяет его: здесь только платёжные документы для сверки с банком и прогноза кассового разрыва.</p>

<h2>Это учёт, а не остаток на счёте</h2>
<p>МойСклад не сообщает остаток денег на расчётном счёте. Он показывает платёжные документы в учёте. Денежный остаток <code>get_cash_position</code> считает по банковским счетам из коннектора Точки.</p>
<p><a href="/tochka" data-track="cta_tochka_moysklad">Что FinContext MCP читает из Точки</a></p>

<h2>Что получает AI-агент</h2>
<ul>
  <li><code>check_payment</code> — ищет платёж в банковской выписке и в учёте. Если данных нет, инструмент не заявляет, что платежа точно не было.</li>
  <li><code>reconcile</code> — сопоставляет выписку Точки с платежами МойСклад за период и показывает расхождения. Входит в Pro.</li>
  <li><code>cashgap_forecast</code> — прогноз остатка и кассового разрыва с алертами. Входит в Pro.</li>
</ul>
<p>Порядок сверки и расшифровка исключений — в <a href="/reconcile" data-track="cta_reconcile_moysklad">чек-листе по сверке</a>.</p>

<h2>Как включить</h2>
<ol>
  <li>Разверните FinContext MCP через Terraform в своём каталоге Yandex Cloud.</li>
  <li>Положите read-only токен МойСклад в Lockbox-секрет, который создаёт Terraform.</li>
  <li>Оставьте <code>moysklad_base_url</code> пустым для стандартного API или укажите свой адрес.</li>
  <li>Подключите адрес <code>/mcp</code> из вывода Terraform к своему MCP-клиенту.</li>
</ol>
<p>По умолчанию коннектор использует <code>https://api.moysklad.ru/api/remap/1.2</code>. Точные команды есть в <a href="https://github.com/alterfo/fincontext-mcp/blob/fincontext-mcp-engineering-build/docs/SETUP.md">docs/SETUP.md</a>.</p>

<h2>Проверить до покупки</h2>
<p>В <a href="/demo" data-track="cta_demo_moysklad">демо</a> открыты все четыре инструмента на замороженных данных. Оно не обращается к вашему МойСклад. Подключение к Cline разобрано в <a href="/connect" data-track="cta_connect_moysklad">отдельной инструкции</a>.</p>
<p>Без лицензии доступны <code>get_cash_position</code> и <code>check_payment</code>. Pro-лицензия — <strong>${proOfferText(price, monthlyPrice, monthlyDays, trialPrice, trialDays)}</strong>, она открывает сверку и прогноз.</p>
<p>${proMonthlyLink('cta_buy_monthly_moysklad', monthlyPrice, monthlyDays, '', trialPrice, trialDays)} · <a href="/buy?plan=annual" data-track="cta_buy_moysklad">Купить на год</a> · <a href="/support" data-track="cta_support_moysklad">Поддержка</a></p>
</article>
</main>
<script src="/tracker.js"></script>
</body>
</html>`;
}

module.exports = { moyskladPage };
