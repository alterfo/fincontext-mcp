'use strict';

const { PAGE_CSS, pageMeta, escapeHtml, FAVICON_TAG } = require('./buy-page');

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
<p id="savedTicketWrap" class="fine" hidden><a id="savedTicket" href="/support" data-track="support_ticket_resume">Открыть последнее обращение</a></p>
<p class="fine">Обращение попадёт в очередь поддержки. <a href="/buy?plan=monthly" data-track="cta_buy_support">Купить лицензию</a></p>
</main>
<script>
(function () {
  var form = document.getElementById('supportForm');
  var msg = document.getElementById('msg');
  var btn = form.querySelector('button');
  var savedWrap = document.getElementById('savedTicketWrap');
  var savedLink = document.getElementById('savedTicket');
  try {
    var savedId = localStorage.getItem('fincontext_last_ticket') || '';
    if (/^[0-9a-f-]{36}$/i.test(savedId)) {
      savedLink.href = '/support?ticket=' + encodeURIComponent(savedId);
      savedWrap.hidden = false;
    }
  } catch (_err) {}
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
          msg.textContent = 'Обращение принято. Номер: ' + data.id + '. ';
          var link = document.createElement('a');
          link.href = '/support?ticket=' + encodeURIComponent(data.id);
          link.textContent = 'Открыть обращение';
          link.setAttribute('data-track', 'support_ticket_open');
          msg.appendChild(link);
          try { localStorage.setItem('fincontext_last_ticket', data.id); } catch (_err) {}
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

function supportTicketPage(ticket) {
  const status = String(ticket.status || 'new');
  const statusLabel =
    status === 'answered' ? 'Ответ готов' : status === 'closed' ? 'Обращение закрыто' : 'Ожидает ответа';
  const answer = String(ticket.answer || '');
  const answerBlock = answer
    ? `<h2>Ответ поддержки</h2><div class="ticket-answer">${escapeHtml(answer)}</div>`
    : `<p class="fine">${status === 'new' ? 'Ответ появится на этой странице. Она сама проверит его через 30 секунд.' : 'Ответа пока нет.'} Сохраните ссылку: она открывает только ваше обращение.</p>`;
  return `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Обращение в поддержку — FinContext MCP</title>
<meta name="robots" content="noindex, nofollow">
<meta name="referrer" content="no-referrer">
${status === 'new' && !answer ? '<meta http-equiv="refresh" content="30">' : ''}
${FAVICON_TAG}
<style>${PAGE_CSS} .ticket-message, .ticket-answer { white-space: pre-wrap; overflow-wrap: anywhere; }</style>
</head>
<body>
<main>
<p class="brand">FinContext MCP</p>
<p class="fine"><a href="/support" data-track="support_new_ticket">Новое обращение</a></p>
<h1>Обращение в поддержку</h1>
<p class="lead">${statusLabel}</p>
<h2>Ваш вопрос</h2>
<div class="ticket-message">${escapeHtml(ticket.message || '')}</div>
${answerBlock}
<p class="fine">Номер обращения: <code>${escapeHtml(ticket.id || '')}</code></p>
</main>
</body>
</html>`;
}

function supportTicketProblemPage(title, text) {
  return `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)} — FinContext MCP</title>
<meta name="robots" content="noindex, nofollow">
<meta name="referrer" content="no-referrer">
${FAVICON_TAG}
<style>${PAGE_CSS}</style>
</head>
<body>
<main>
<p class="brand">FinContext MCP</p>
<h1>${escapeHtml(title)}</h1>
<p class="lead">${escapeHtml(text)}</p>
<p><a href="/support" data-track="support_new_ticket">Открыть форму поддержки</a></p>
</main>
</body>
</html>`;
}

module.exports = { supportPage, supportTicketPage, supportTicketProblemPage };
