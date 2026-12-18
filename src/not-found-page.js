'use strict';

const { PAGE_CSS } = require('./buy-page');

function notFoundPage() {
  return `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Страница не найдена — FinContext MCP</title>
<meta name="robots" content="noindex, nofollow">
<style>${PAGE_CSS}</style>
</head>
<body>
<main>
<p class="brand">FinContext MCP</p>
<h1>Страница не найдена</h1>
<p class="lead">Проверьте адрес или откройте нужный раздел сайта.</p>
<p><a href="/" data-track="not_found_home">На главную</a> · <a href="/calculator" data-track="not_found_calculator">Калькулятор кассового разрыва</a> · <a href="/demo" data-track="not_found_demo">Демо MCP</a> · <a href="/buy?plan=monthly" data-track="not_found_buy">Купить лицензию</a></p>
<p class="fine">Руководства: <a href="/cashgap">кассовый разрыв</a> · <a href="/reconcile">сверка выписки</a>. Вопросы: <a href="/support">поддержка</a>.</p>
</main>
</body>
</html>`;
}

module.exports = { notFoundPage };
