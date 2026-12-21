'use strict';

const { PAGE_CSS, pageMeta, proOfferText, proMonthlyLink } = require('./buy-page');

function tochkaPage(price = '49000.00', monthlyPrice = '5900.00', monthlyDays = 30, trialPrice = '1900.00', trialDays = 14) {
  return `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>MCP-сервер для Точки: остатки и выписка для AI-агента — FinContext MCP</title>
${pageMeta('FinContext MCP читает счета, остатки и выписку Точки по API и отдаёт их AI-агенту через MCP. Работает в вашем Yandex Cloud, токен хранится в вашем Lockbox.', '/tochka', 'MCP-сервер для Точки: остатки и выписка для AI-агента — FinContext MCP', { datePublished: '2026-12-18', dateModified: '2026-12-21' })}
<style>${PAGE_CSS}
  article h2 { margin-top: 32px; }
  article p, article li { line-height: 1.6; }
</style>
</head>
<body>
<main>
<article>
<p class="brand">FinContext MCP</p>
<h1>MCP-сервер для Точки</h1>
<p class="lead">FinContext MCP подключает Точку как источник банковских данных. AI-агент получает остатки и выписку, а не скриншот из банка.</p>

<h2>Что читает коннектор</h2>
<ul>
  <li>Список доступных расчётных счетов.</li>
  <li>Остаток по каждому счёту на момент запроса.</li>
  <li>Операции из выписки за нужный период.</li>
</ul>
<p>Коннектор только читает. Он не отправляет платежи и не меняет данные в банке. Токен Точки хранится в вашем Yandex Lockbox и не уходит разработчику.</p>
<p>FinContext MCP — сторонний open-source проект, а не продукт Точки.</p>
<p>У Точки есть <a href="https://tochka.com/news/predprinimateli-poluchili-vozmozhnost-rabotat-s-servisom-tochka-bank-cherez-ii-agentov/">собственный MCP-сервер</a> для банковских сервисов. FinContext MCP — независимый проект: он работает в вашем Yandex Cloud, только читает данные и связывает выписку Точки с учётом МойСклад.</p>

<h2>Что получает AI-агент</h2>
<ul>
  <li><code>get_cash_position</code> — остатки по счетам и время обновления данных. Доступен без лицензии.</li>
  <li><code>check_payment</code> — статус платежа по выписке. Если данных нет, инструмент говорит об этом прямо.</li>
  <li><code>reconcile</code> — сверка выписки Точки с учётом в МойСклад. Входит в Pro.</li>
  <li><code>cashgap_forecast</code> — прогноз остатка и кассового разрыва с алертами. Входит в Pro.</li>
</ul>
<p>Что именно FinContext MCP читает из МойСклад, разобрано в <a href="/moysklad" data-track="cta_moysklad_tochka">отдельной инструкции</a>.</p>
<p>Как разбирать расхождения после сопоставления, описано в <a href="/reconcile" data-track="cta_reconcile_tochka">чек-листе по сверке</a>.</p>

<h2>Как включить</h2>
<ol>
  <li>Разверните FinContext MCP через Terraform в своём каталоге Yandex Cloud.</li>
  <li>Положите read-only токен Точки в Lockbox-секрет, который создаёт Terraform.</li>
  <li>В <code>terraform.tfvars</code> укажите боевой <code>tochka_base_url</code> и примените конфигурацию.</li>
  <li>Подключите адрес <code>/mcp</code> из вывода Terraform к своему MCP-клиенту.</li>
</ol>
<p>По умолчанию <code>tochka_base_url</code> смотрит на песочницу Точки. Для неё подходит тестовый токен <code>sandbox.jwt.token</code>. Для своих данных переключите адрес API на боевой. Точные команды есть в <a href="https://github.com/alterfo/fincontext-mcp/blob/fincontext-mcp-engineering-build/docs/SETUP.md">docs/SETUP.md</a>.</p>

<h2>Проверить до покупки</h2>
<p>В <a href="/demo" data-track="cta_demo_tochka">демо</a> открыты все четыре инструмента на замороженных данных. Оно не обращается к вашему банку. Подключение к Cline разобрано в <a href="/connect" data-track="cta_connect_tochka">отдельной инструкции</a>.</p>
<p>Без лицензии доступны <code>get_cash_position</code> и <code>check_payment</code>. Pro-лицензия — <strong>${proOfferText(price, monthlyPrice, monthlyDays, trialPrice, trialDays)}</strong>, она открывает сверку и прогноз.</p>
<p>${proMonthlyLink('cta_buy_monthly_tochka', monthlyPrice, monthlyDays, '', trialPrice, trialDays)} · <a href="/buy?plan=annual" data-track="cta_buy_tochka">Купить на год</a> · <a href="/support" data-track="cta_support_tochka">Поддержка</a></p>
</article>
</main>
<script src="/tracker.js"></script>
</body>
</html>`;
}

module.exports = { tochkaPage };
