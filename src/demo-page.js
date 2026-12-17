'use strict';

const { PAGE_CSS, pageMeta } = require('./buy-page');

const DEMO_CSS = `${PAGE_CSS}
  main { max-width: 820px; }
  .tool { display: block; width: 100%; margin: 0 0 10px; padding: 14px 16px; text-align: left; border: 1px solid #2a3444; border-radius: 10px; background: #11151c; color: inherit; font: inherit; cursor: pointer; }
  .tool:hover { border-color: #38bdf8; }
  .tool:disabled { opacity: .5; cursor: default; }
  .tool code { display: block; margin-top: 4px; color: #8fa0b5; font-size: 13px; }
  .output { margin: 20px 0 0; padding: 14px; white-space: pre-wrap; word-break: break-word; background: #11151c; border: 1px solid #2a3444; border-radius: 10px; color: inherit; font: 12px/1.5 ui-monospace, monospace; }
`;

function demoPage() {
  return `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Демо FinContext MCP — четыре инструмента на замороженных данных</title>
${pageMeta('Попробуйте FinContext MCP без ключа: остаток денег, статус платежа, сверка и прогноз кассового разрыва на замороженных данных.', '/demo', 'Демо FinContext MCP — четыре инструмента на замороженных данных')}
<style>${DEMO_CSS}</style>
</head>
<body>
<main>
<p class="brand"><a href="/" style="color:inherit;text-decoration:none">aprox</a></p>
<h1>Демо FinContext MCP</h1>
<p class="lead">Вымышленная компания, данные за 2 августа 2026. Ключ не нужен: все четыре инструмента открыты.</p>
<p>Нажмите кнопку. Ответ вернёт тот же обработчик, который доступен MCP-клиенту на <code>POST /demo/mcp</code>.</p>
<button class="tool" type="button" data-tool="get_cash_position" data-track="demo_get_cash_position">Остаток на счетах<code>get_cash_position</code></button>
<button class="tool" type="button" data-tool="check_payment" data-track="demo_check_payment">Проверить платёж<code>check_payment</code></button>
<button class="tool" type="button" data-tool="reconcile" data-track="demo_reconcile">Сверить выписку с учётом<code>reconcile</code></button>
<button class="tool" type="button" data-tool="cashgap_forecast" data-track="demo_cashgap_forecast">Прогноз кассового разрыва<code>cashgap_forecast</code></button>
<p id="msg" class="msg" role="status"></p>
<pre id="out" class="output">Загружаю остаток на счетах…</pre>
<p class="fine">На экране сырой JSON. Компания вымышленная, данные заморожены.</p>
<p class="fine"><a href="/buy" data-track="cta_buy_demo">Купить лицензию Pro — 49 000 ₽/год</a> · <a href="/">На главную</a> · <a href="/calculator">Калькулятор</a> · <a href="/support">Поддержка</a></p>
</main>
<script>
(function () {
  var out = document.getElementById('out');
  var msg = document.getElementById('msg');
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-tool]'));
  var busy = false;
  function run(tool) {
    if (busy) return;
    busy = true;
    buttons.forEach(function (b) { b.disabled = true; });
    msg.textContent = 'Запрашиваю демо…';
    fetch('/demo', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ tool: tool }) })
      .then(function (r) { return r.json().then(function (body) { return { ok: r.ok, body: body }; }); })
      .then(function (x) {
        if (!x.ok) throw new Error((x.body && x.body.error) || 'Демо недоступно');
        out.textContent = JSON.stringify(x.body, null, 2);
        msg.textContent = 'Ответ на замороженных данных.';
      })
      .catch(function (e) { msg.textContent = 'Ошибка: ' + e.message; })
      .then(function () { busy = false; buttons.forEach(function (b) { b.disabled = false; }); });
  }
  buttons.forEach(function (b) { b.addEventListener('click', function () { run(b.getAttribute('data-tool')); }); });
  run('get_cash_position');
})();
</script>
<script src="/tracker.js"></script>
</body>
</html>`;
}

module.exports = { demoPage };
