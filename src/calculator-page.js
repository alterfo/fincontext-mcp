'use strict';

const { PAGE_CSS, pageMeta, formatRub, proMonthlyLink, publicBaseUrl } = require('./buy-page');

function calculatorPage(price = '49000.00', monthlyPrice = '5900.00', monthlyDays = 30) {
  const title = 'Калькулятор кассового разрыва селлера — FinContext MCP';
  const description =
    'Посчитайте, на сколько дней хватит денег на счетах при задержке выплаты Wildberries или Ozon и какая сумма нужна, чтобы закрыть разрыв.';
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
  button.secondary { background: transparent; border: 1px solid #38bdf8; color: #38bdf8; }
</style>
</head>
<body>
<main>
<p class="brand">FinContext MCP</p>
<h1>Калькулятор кассового разрыва</h1>
<p class="lead">Посчитайте, на сколько дней хватит денег на счетах, если выплата Wildberries или Ozon задержится.</p>
<form id="calcForm">
  <div class="grid">
    <div><label for="balance">Остаток на всех счетах, ₽</label><input id="balance" name="balance" type="number" min="0" step="1000" placeholder="60 000" required></div>
    <div><label for="monthly">Обязательные расходы в месяц, ₽</label><input id="monthly" name="monthly" type="number" min="0" step="1000" placeholder="300 000" required></div>
    <div><label for="payout">Выплата маркетплейса в месяц, ₽</label><input id="payout" name="payout" type="number" min="0" step="1000" placeholder="400 000" required></div>
    <div><label for="delay">Задержка выплаты, дней</label><input id="delay" name="delay" type="number" min="0" max="120" value="14" required></div>
  </div>
  <button type="submit" data-track="calculator_submit">Посчитать</button>
  <button type="button" id="example" class="secondary" data-track="calculator_example">Посчитать пример</button>
  <p class="fine">Пример: остаток 60 000 ₽, расходы 300 000 ₽, выплата 400 000 ₽, задержка 14 дней.</p>
  <p class="fine">Сложите остатки по всем счетам в рублях, включая резервный.</p>
</form>
<div id="result" class="result" hidden></div>
<p class="fine"><a href="/cashgap" data-track="cta_article_calculator">Как посчитать кассовый разрыв: статья</a></p>
<p class="fine">Расчёт грубый: без налогов, процентов по кредитам и сезонности. FinContext MCP считает разрыв точнее — по вашим счетам и выплатам.</p>
<p class="fine"><a href="/demo" data-track="cta_demo_calculator">Демо всех четырёх инструментов</a> · <a href="/buy" data-track="cta_buy_calculator">Купить на год — ${formatRub(price)}</a> · ${proMonthlyLink('cta_buy_monthly_calculator', monthlyPrice, monthlyDays)} · <a href="/support" data-track="cta_support_calculator">Поддержка</a></p>
</main>
<script>
(function () {
  var form = document.getElementById('calcForm');
  var out = document.getElementById('result');
  var example = document.getElementById('example');
  var resultCta = '<p class="fine"><a href="/demo" data-track="cta_demo_calculator_result">Посмотреть, как считает FinContext MCP</a> · <a href="/buy" data-track="cta_buy_calculator_result">Купить на год — ${formatRub(price)}</a> · ${proMonthlyLink('cta_buy_monthly_calculator_result', monthlyPrice, monthlyDays)}</p>';
  var money = function (n) { return Math.round(n).toString().replace(/\\B(?=(\\d{3})+(?!\\d))/g, ' ') + ' ₽'; };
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
