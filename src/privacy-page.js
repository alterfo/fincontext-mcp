'use strict';

const { PAGE_CSS, pageMeta } = require('./buy-page');

function privacyPage() {
  return `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Политика конфиденциальности — FinContext MCP</title>
${pageMeta('Политика конфиденциальности FinContext MCP: какие данные сайт собирает для заказов и поддержки и как запросить их удаление.', '/privacy', 'Политика конфиденциальности — FinContext MCP')}
<style>${PAGE_CSS}</style>
</head>
<body>
<main>
<p class="brand">FinContext MCP</p>
<h1>Политика конфиденциальности</h1>
<p class="lead">Сайт FinContext MCP и его серверные функции.</p>

<h2>Что собираем</h2>
<ul>
<li><b>Статистика посещений.</b> Случайный идентификатор в localStorage, источник перехода в sessionStorage, путь страницы, referrer, время и события: открытие страницы и нажатие кнопок.</li>
<li><b>Заявки и заказы.</b> Email, если вы его указали, сумма и статус заказа — чтобы выдать лицензионный ключ и ответить по оплате.</li>
<li><b>Обращения в поддержку.</b> Email и текст обращения. По личной ссылке из формы видны только текст и ответ этого обращения; email там не показывается. Номер последнего обращения хранится в localStorage этого браузера, чтобы открыть его снова.</li>
</ul>

<h2>Чего не собираем</h2>
<p>Не используем сторонние аналитики и рекламные трекеры. Данные банков и учёта в наш сервер не попадают: FinContext MCP клиент разворачивает в своём Yandex Cloud, токены лежат в его Lockbox.</p>

<h2>Где и как долго</h2>
<p>Данные лежат в Yandex Cloud (YDB) этого сайта в объёме, нужном для целей выше. Удаляем по запросу.</p>

<h2>Ваши права</h2>
<p>Запросить копию или удаление данных: <a href="mailto:osidorkin85@gmail.com">osidorkin85@gmail.com</a>.</p>

<h2>Изменения</h2>
<p>Актуальная версия всегда на этой странице. Обновлено 18 декабря 2026.</p>
<p class="fine"><a href="/">На главную</a> · <a href="/support" data-track="cta_support_privacy">Поддержка</a> · <a href="/buy?plan=monthly" data-track="cta_buy_privacy">Купить лицензию</a></p>
</main>
<script src="/tracker.js"></script>
</body>
</html>`;
}

module.exports = { privacyPage };
