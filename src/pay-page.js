'use strict';

const qrcode = require('qrcode-generator');
const { PAGE_CSS, escapeHtml, FAVICON_TAG, COPY_HELPER } = require('./buy-page');

function addressQr(address) {
  const qr = qrcode(0, 'M');
  qr.addData(address);
  qr.make();
  return qr.createSvgTag({ cellSize: 4, margin: 4 });
}

function payPage(order, info) {
  const amount = escapeHtml(order.amount_usdt || '');
  const rawAddress = String(info.address || '');
  const address = escapeHtml(rawAddress);
  const orderId = String(order.id || '');
  const licenseUrl = `/license?order=${escapeHtml(encodeURIComponent(orderId))}`;
  return `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Оплата лицензии — FinContext MCP Pro</title>
<meta name="robots" content="noindex, nofollow">
${FAVICON_TAG}
<style>${PAGE_CSS} .qr { display: inline-block; margin: 14px 0; padding: 8px; border-radius: 12px; background: #fff; } .qr svg { display: block; width: 180px; height: 180px; }</style>
</head>
<body>
<main>
<p class="brand">FinContext MCP</p>
<h1>Оплата лицензии</h1>
<p class="lead">Переведите ровно <strong>${amount} USDT</strong> в сети Tron (TRC-20) на адрес ниже.</p>
<textarea id="address" readonly>${address}</textarea>
<div class="qr" role="img" aria-label="QR-код адреса USDT TRC-20">${addressQr(rawAddress)}</div>
<p class="fine">QR-код содержит адрес кошелька. Отправьте одной транзакцией ровно указанную сумму. Комиссию сети оплатите сверх суммы: на адрес должна прийти ровно эта сумма.</p>
<p><button type="button" id="copy-amount" data-track="pay_copy_amount">Скопировать сумму</button> <button type="button" id="copy" data-track="pay_copy_address">Скопировать адрес</button></p>
<p class="fine">Отправляйте только USDT в сети Tron (TRC-20). Перевод в другой сети не зачислится.</p>
<p class="fine">Дробная часть суммы нужна, чтобы найти этот платёж. Отправьте ровно <strong>${amount} USDT</strong>, без округления, до 6 знаков после точки.</p>
<p class="fine">Заказ <code>${escapeHtml(orderId)}</code>. Сохраните <a href="${licenseUrl}" data-track="pay_open_license">ссылку на страницу лицензии</a>: после подтверждения оплаты ключ появится там.</p>
<p><button type="button" id="copy-license" data-track="pay_copy_license">Скопировать ссылку на заказ</button></p>
<p><button type="button" id="check" data-track="pay_check">Проверить оплату</button></p>
<p id="msg" class="msg" role="status"></p>
<p class="fine">Платёж проверяется автоматически каждые 30 секунд. После подтверждения сети эта страница откроет лицензию. <a href="/support" data-track="pay_support">Поддержка</a></p>
<p class="fine">Если закрыть эту страницу, серверный таймер проверит платёж каждые 5 минут. Ключ появится по сохранённой ссылке.</p>
</main>
<script>
${COPY_HELPER}
(function () {
  var orderId = ${JSON.stringify(String(order.id || ''))};
  var amount = ${JSON.stringify(String(order.amount_usdt || ''))};
  var msg = document.getElementById('msg');
  document.getElementById('copy-amount').addEventListener('click', function () {
    copyText(amount, null, 'Сумма скопирована: ' + amount + ' USDT.');
  });
  document.getElementById('copy').addEventListener('click', function () {
    var field = document.getElementById('address');
    copyText(field.value, field, 'Адрес скопирован.');
  });
  document.getElementById('copy-license').addEventListener('click', function () {
    copyText(location.origin + '/license?order=' + encodeURIComponent(orderId), null, 'Ссылка на заказ скопирована. Сохраните её.');
  });
  function check() {
    fetch('/crypto/status?order=' + encodeURIComponent(orderId))
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data && data.status === 'paid') {
          if (window.aproxTrack) window.aproxTrack('pay_confirmed');
          window.location.href = '/license?order=' + encodeURIComponent(orderId);
          return;
        }
        msg.textContent = 'Платёж пока не найден. Проверьте через минуту.';
      })
      .catch(function () { msg.textContent = 'Сеть недоступна. Попробуйте ещё раз.'; });
  }
  document.getElementById('check').addEventListener('click', check);
  setInterval(check, 30000);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') check();
  });
  window.addEventListener('pageshow', function (event) {
    if (event.persisted) check();
  });
})();
</script>
<script src="/tracker.js"></script>
</body>
</html>`;
}

module.exports = { payPage };
