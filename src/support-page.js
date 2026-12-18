'use strict';

const { PAGE_CSS, pageMeta } = require('./buy-page');

function supportPage(topic = '') {
  const usdtHelp = topic === 'usdt';
  const presale = topic === 'presale';
  const lead = usdtHelp
    ? 'Опишите, что не получается при оплате в USDT: сеть перевода, сумму или статус заказа.'
    : presale
      ? 'Опишите задачу: какие банки и учётная система уже есть, что хотите видеть в ответе ассистента. Подскажем, хватит ли Pro до покупки.'
      : 'Опишите, что не работает: версию, шаг установки и текст ошибки.';
  const messagePlaceholder = usdtHelp
    ? 'Например: отправил USDT в сети TRC-20, но заказ всё ещё ожидает оплату'
    : presale
      ? 'Например: два счёта в Точке и МойСклад — сможет ли агент сверить выписку с учётом?'
      : 'Например: после terraform apply функция возвращает 500';
  const paymentPrefill = usdtHelp
    ? 'Не получается оплатить лицензию в USDT. Что именно не получается: '
    : presale
      ? 'Вопрос до покупки: '
      : '';
  return `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Поддержка — FinContext MCP</title>
${pageMeta('Поддержка FinContext MCP: опишите проблему с установкой, ключом или оплатой. Укажите email для ответа.', '/support', 'Поддержка — FinContext MCP')}
<style>${PAGE_CSS}</style>
</head>
<body>
<main>
<p class="brand">FinContext MCP</p>
<h1>Поддержка FinContext MCP</h1>
<p class="lead">${lead}</p>
<form id="supportForm">
<label for="email">Email для ответа</label>
<input id="email" name="email" type="email" required placeholder="you@company.ru" autocomplete="email">
<label for="message" style="margin-top:16px">Что случилось</label>
<textarea id="message" name="message" required minlength="10" maxlength="4000" placeholder="${messagePlaceholder}">${paymentPrefill}</textarea>
<button type="submit">Отправить</button>
</form>
<p id="msg" class="msg" role="status"></p>
<p class="fine">Обращение попадёт в очередь поддержки. <a href="/buy" data-track="cta_buy_support">Купить лицензию</a></p>
</main>
<script>
(function () {
  var form = document.getElementById('supportForm');
  var msg = document.getElementById('msg');
  var btn = form.querySelector('button');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    msg.textContent = '';
    btn.disabled = true;
    fetch('/support', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: form.email.value, message: form.message.value })
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data && data.ok && data.id) {
          form.style.display = 'none';
          msg.style.color = '#38bdf8';
          msg.textContent = 'Обращение принято. Номер: ' + data.id;
          return;
        }
        msg.textContent = 'Не удалось отправить обращение. Попробуйте ещё раз.';
        btn.disabled = false;
      })
      .catch(function () { msg.textContent = 'Сеть недоступна. Попробуйте ещё раз.'; btn.disabled = false; });
  });
})();
</script>
<script src="/tracker.js"></script>
</body>
</html>`;
}

module.exports = { supportPage };
