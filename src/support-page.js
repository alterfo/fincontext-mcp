'use strict';

const { PAGE_CSS, pageMeta } = require('./buy-page');

function supportPage(topic = '') {
  const paymentPrefill =
    topic === 'payment' ? 'Мне не подходит оплата в USDT. Нужен другой способ оплаты: ' : '';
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
<p class="lead">Опишите, что не работает: версию, шаг установки и текст ошибки.</p>
<form id="supportForm">
<label for="email">Email для ответа</label>
<input id="email" name="email" type="email" required placeholder="you@company.ru" autocomplete="email">
<label for="message" style="margin-top:16px">Что случилось</label>
<textarea id="message" name="message" required minlength="10" maxlength="4000" placeholder="Например: после terraform apply функция возвращает 500">${paymentPrefill}</textarea>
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
