'use strict';

const { PAGE_CSS, escapeHtml } = require('./buy-page');

function payPage(order, info) {
  const amount = escapeHtml(order.amount_usdt || '');
  const address = escapeHtml(info.address || '');
  const orderId = String(order.id || '');
  const licenseUrl = `/license?order=${escapeHtml(encodeURIComponent(orderId))}`;
  return `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Оплата лицензии — FinContext MCP Pro</title>
<meta name="robots" content="noindex, nofollow">
<style>${PAGE_CSS}</style>
</head>
<body>
<main>
<p class="brand">aprox</p>
<h1>Оплата лицензии</h1>
<p class="lead">Переведите ровно <strong>${amount} USDT</strong> в сети Tron (TRC-20) на адрес ниже.</p>
<textarea id="address" readonly>${address}</textarea>
<p><button type="button" id="copy-amount">Скопировать сумму</button> <button type="button" id="copy">Скопировать адрес</button></p>
<p class="fine">Дробная часть суммы нужна, чтобы найти этот платёж. Отправьте ровно <strong>${amount} USDT</strong>, без округления, до 6 знаков после точки.</p>
<p class="fine">Заказ <code>${escapeHtml(orderId)}</code>. Сохраните <a href="${licenseUrl}">ссылку на страницу лицензии</a>: после подтверждения оплаты ключ появится там.</p>
<p><button type="button" id="check">Проверить оплату</button></p>
<p id="msg" class="msg" role="status"></p>
<p class="fine">После подтверждения сети страница лицензии обновится сама. <a href="/support">Поддержка</a></p>
</main>
<script>
(function () {
  var orderId = ${JSON.stringify(String(order.id || ''))};
  var amount = ${JSON.stringify(String(order.amount_usdt || ''))};
  var msg = document.getElementById('msg');
  document.getElementById('copy-amount').addEventListener('click', function () {
    if (navigator.clipboard) { navigator.clipboard.writeText(amount); }
    msg.textContent = 'Сумма скопирована: ' + amount + ' USDT.';
  });
  document.getElementById('copy').addEventListener('click', function () {
    var field = document.getElementById('address');
    field.select();
    if (navigator.clipboard) { navigator.clipboard.writeText(field.value); }
    msg.textContent = 'Адрес скопирован.';
  });
  function check() {
    fetch('/crypto/status?order=' + encodeURIComponent(orderId))
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data && data.status === 'paid') { window.location.href = '/license?order=' + encodeURIComponent(orderId); return; }
        msg.textContent = 'Платёж пока не найден. Проверьте через минуту.';
      })
      .catch(function () { msg.textContent = 'Сеть недоступна. Попробуйте ещё раз.'; });
  }
  document.getElementById('check').addEventListener('click', check);
  setInterval(check, 30000);
})();
</script>
<script src="/tracker.js"></script>
</body>
</html>`;
}

module.exports = { payPage };
