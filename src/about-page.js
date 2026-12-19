'use strict';

const { PAGE_CSS, pageMeta, proOfferText, proMonthlyLink, escapeHtml, faqJsonLd } = require('./buy-page');

function aboutPage(price = '49000.00', monthlyPrice = '5900.00', monthlyDays = 30, trialPrice = '1900.00', trialDays = 14) {
  const title = 'О FinContext MCP — проект alterfo, не fincontext.ai';
  const description =
    'Что такое FinContext MCP от alterfo: Точка и МойСклад, без 1С и Контура. Это не сервис fincontext.ai. Демо, исходники и лицензия.';
  const faq = [
    {
      question: 'FinContext MCP и fincontext.ai — это один и тот же сервис?',
      answer:
        'Нет. FinContext MCP — открытый проект alterfo для российского малого бизнеса. fincontext.ai — отдельный продукт; он не связан с этим репозиторием, сайтом и лицензией.',
    },
    {
      question: 'Поддерживаются ли 1С и Контур?',
      answer:
        'Нет. Сейчас реализованы только коннекторы Точки и МойСклада. Кода для подключения 1С или Контура в проекте нет.',
    },
    {
      question: 'Какие инструменты открывает лицензия Pro?',
      answer:
        `Pro-ключ открывает reconcile и cashgap_forecast, включая алерты в ответе прогноза. get_cash_position и check_payment доступны без ключа. ${proOfferText(price, monthlyPrice, monthlyDays, trialPrice, trialDays)}.`,
    },
    {
      question: 'Где проверить исходники и инструкцию?',
      answer:
        'Исходники и README: https://github.com/alterfo/fincontext-mcp. Установка: /connect и docs/DEPLOY.md в репозитории.',
    },
    {
      question: 'Как оплатить лицензию Pro?',
      answer:
        'Публичная форма принимает только USDT в сети Tron (TRC-20). Карты, СБП и оплата по счёту не подключены. Тарифы разовые, без автосписания.',
    },
    {
      question: 'На какую установку действует лицензия Pro?',
      answer:
        'На одну компанию и один развёрнутый экземпляр FinContext MCP. Для другой компании или второго экземпляра нужна отдельная лицензия.',
    },
  ];
  const faqMarkup = faq
    .map((item) => `<details><summary>${escapeHtml(item.question)}</summary><p>${escapeHtml(item.answer)}</p></details>`)
    .join('\n');
  return `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
${pageMeta(description, '/about', title, { datePublished: '2026-12-18', dateModified: '2026-12-19' })}
<style>${PAGE_CSS}
  main { max-width: 760px; }
  article h2 { margin-top: 30px; }
  article p, article li { line-height: 1.6; }
  article details { margin: 10px 0; padding: 10px 12px; border: 1px solid #2a3444; border-radius: 8px; }
  article summary { cursor: pointer; }
</style>
</head>
<body>
<main>
<article>
<p class="brand">FinContext MCP</p>
<h1>О проекте FinContext MCP</h1>
<p class="lead">Открытый MCP-сервер для финансов российского малого бизнеса. Клиент разворачивает его в своём Yandex Cloud, а токены банка и учёта остаются в его Lockbox.</p>
<p>Проект развивает GitHub-аккаунт <a href="https://github.com/alterfo">alterfo</a>. Код открыт под Apache-2.0, публичный сайт — этот домен.</p>

<h2>Только Точка и МойСклад</h2>
<p>Сейчас реализованы два read-only коннектора: <a href="/tochka" data-track="cta_tochka_about">Точка</a> и <a href="/moysklad" data-track="cta_moysklad_about">МойСклад</a>. Коннекторов к 1С, Контуру, Wildberries и Ozon API нет.</p>
<p>Без лицензии доступны <code>get_cash_position</code> и <code>check_payment</code>. Pro-ключ открывает <code>reconcile</code> и <code>cashgap_forecast</code>, включая алерты в ответе прогноза. ${escapeHtml(proOfferText(price, monthlyPrice, monthlyDays, trialPrice, trialDays))}.</p>

<h2>FinContext.ai — не этот проект</h2>
<p>У нас не связанные код, сайт и лицензия. <code>fincontext.ai</code> — отдельный продукт; мы не отвечаем за его описание, тарифы или коннекторы. Часть каталогов и старых копий статей смешивает оба проекта и приписывает нам 1С или Контур.</p>
<p>Наша актуальная область описана в <a href="/llms.txt">llms.txt</a> и в репозитории <a href="https://github.com/alterfo/fincontext-mcp">alterfo/fincontext-mcp</a>.</p>

<h2>Проверить самостоятельно</h2>
<p>В <a href="/demo" data-track="cta_demo_about">демо</a> все четыре инструмента работают без ключа на замороженных данных. <a href="/prompts" data-track="cta_prompts_about">10 готовых вопросов</a> помогают начать с агентом, а <a href="/connect" data-track="cta_connect_about">инструкция по подключению</a> показывает готовый JSON для Cline.</p>
<p>${proMonthlyLink('cta_buy_monthly_about', monthlyPrice, monthlyDays, '', trialPrice, trialDays)} · <a href="/buy?plan=annual" data-track="cta_buy_about">Купить на год</a> · <a href="/support" data-track="cta_support_about">Поддержка</a> · <a href="/privacy" data-track="cta_privacy_about">Политика конфиденциальности</a></p>

<h2>Вопросы о проекте</h2>
${faqMarkup}
<script type="application/ld+json">${faqJsonLd(faq)}</script>
</article>
</main>
<script src="/tracker.js"></script>
</body>
</html>`;
}

module.exports = { aboutPage };
