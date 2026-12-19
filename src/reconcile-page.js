'use strict';

const { PAGE_CSS, pageMeta, proOfferText, proMonthlyLink, escapeHtml, faqJsonLd } = require('./buy-page');

const RECONCILE_FAQ = [
  {
    question: 'Почему одинаковые суммы не гарантируют совпадение платежа?',
    answer:
      'Два разных платежа могут иметь одну сумму. Сначала проверяйте УИН, номер документа и ИНН, затем направление, дату и назначение. Сумма — только один из признаков, а не самостоятельное доказательство.',
  },
  {
    question: 'Что означает частичная оплата при сверке?',
    answer:
      'Банковский перевод меньше суммы платёжного документа. reconcile вернёт исключение partial_payment. Проверьте, какая часть долга осталась, и не считайте такой платёж полным.',
  },
  {
    question: 'Почему в сверке появились операции без пары?',
    answer:
      'Банковская операция может быть не проведена в учёте, либо документ МойСклад — не иметь движения в банке. Проверьте период и границы выписки, затем тип исключения: missing_in_ledger или missing_in_bank.',
  },
  {
    question: 'Инструмент reconcile только читает данные?',
    answer:
      'Да. Он получает выписку Точки и платёжные документы МойСклад и возвращает совпадения и исключения. Инструмент не создаёт платежи и не меняет данные в банке или учёте.',
  },
];

function reconcilePage(price = '49000.00', monthlyPrice = '5900.00', monthlyDays = 30, trialPrice = '1900.00', trialDays = 14) {
  return `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Сверка банковской выписки с учётом: чек-лист расхождений — FinContext MCP</title>
${pageMeta('Как сверить банковскую выписку с платежами МойСклад: ключи сопоставления, частичная оплата, дубли и типовые расхождения. Чек-лист и демо reconcile.', '/reconcile', 'Сверка банковской выписки с учётом: чек-лист расхождений — FinContext MCP', { datePublished: '2026-12-18', dateModified: '2026-12-19' })}
<style>${PAGE_CSS}
  article h2 { margin-top: 32px; }
  article p, article li { line-height: 1.6; }
</style>
</head>
<body>
<main>
<article>
<p class="brand">FinContext MCP</p>
<h1>Сверка выписки с учётом: где искать расхождения</h1>
<p class="lead">Банк показывает движение денег. МойСклад — платёжные документы. Сверка отвечает, какие операции подтверждены с двух сторон, а какие требуют разбора.</p>

<h2>Что сравнивать</h2>
<ul>
  <li>Операции из выписки Точки: дата, сумма, направление, контрагент и назначение.</li>
  <li>Платежи МойСклад: входящие <code>paymentin</code> и исходящие <code>paymentout</code>.</li>
  <li>УИН, номер документа и ИНН контрагента — если они заполнены.</li>
</ul>
<p>Остаток на счёте отдельный показатель: его считает <code>get_cash_position</code>. Сверка не доказывает, что денег достаточно до выплаты.</p>

<h2>Почему итоги не сходятся</h2>
<ul>
  <li>Платёж проведён в банке и в учёте в разные даты.</li>
  <li>Пришла часть суммы, а не весь платёж.</li>
  <li>Комиссия банка записана отдельной строкой.</li>
  <li>Один платёж закрывает несколько документов.</li>
  <li>Операция попала в выписку или учёт дважды.</li>
  <li>Перепутаны направление, контрагент или назначение.</li>
</ul>

<h2>Чек-лист сверки</h2>
<ol>
  <li>Зафиксируйте период и границы: какие операции входят в сверку.</li>
  <li>Проверьте, что выписка загружена целиком, без пропущенных дней.</li>
  <li>Сопоставляйте не только по сумме: сначала УИН, затем номер документа, ИНН и назначение.</li>
  <li>Для каждой пары проверьте направление, сумму и дату.</li>
  <li>Разберите частичные оплаты, дубли и операции без пары отдельно.</li>
  <li>Зафиксируйте причину и ответственного по каждому расхождению.</li>
</ol>
<p>Совпадение суммы само по себе не доказывает совпадение платежа. Два одинаковых заказа могут иметь одну сумму и разные номера документов.</p>

<h2>Что делает инструмент reconcile</h2>
<p><code>reconcile</code> получает операции банка и учёта за период. Он группирует их по УИН, номеру документа, ИНН или назначению и сравнивает суммы и даты.</p>
<p>В ответе есть <code>summary</code>, список <code>matched</code> и список <code>exceptions</code>. Среди исключений: <code>missing_in_ledger</code>, <code>missing_in_bank</code>, <code>partial_payment</code>, <code>amount_mismatch</code>, <code>duplicate</code> и <code>purpose_ambiguous</code>.</p>
<p>Инструмент использует read-only данные: выписку <a href="/tochka" data-track="cta_tochka_reconcile">Точки</a> и платёжные документы <a href="/moysklad" data-track="cta_moysklad_reconcile">МойСклад</a>. Он ничего не меняет в банке или учёте.</p>

<h2 id="faq">Частые вопросы о сверке</h2>
${RECONCILE_FAQ.map(
  (item) => `<details>
<summary>${escapeHtml(item.question)}</summary>
<p>${escapeHtml(item.answer)}</p>
</details>`
).join('\n')}
<script type="application/ld+json">${faqJsonLd(RECONCILE_FAQ)}</script>

<h2>Проверить на демо</h2>
<p>В <a href="/demo" data-track="cta_demo_reconcile">демо</a> кнопка «Сверить выписку с учётом» вызывает <code>reconcile</code> на замороженных данных. Ключ и подключение не нужны.</p>
<p>Если банк и учёт сходятся, но денег до выплаты не хватает, это уже кассовый разрыв. Его считает отдельный инструмент, а пример разобран в <a href="/cashgap" data-track="cta_cashgap_reconcile">статье о кассовом разрыве</a>.</p>
<p>Pro-лицензия открывает <code>reconcile</code> и <code>cashgap_forecast</code>. Цена — <strong>${proOfferText(price, monthlyPrice, monthlyDays, trialPrice, trialDays)}</strong>.</p>
<p>${proMonthlyLink('cta_buy_monthly_reconcile', monthlyPrice, monthlyDays, '', trialPrice, trialDays)} · <a href="/buy?plan=annual" data-track="cta_buy_reconcile">Купить на год</a> · <a href="/support" data-track="cta_support_reconcile">Поддержка</a></p>
</article>
</main>
<script src="/tracker.js"></script>
</body>
</html>`;
}

module.exports = { reconcilePage, RECONCILE_FAQ };
