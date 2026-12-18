'use strict';

const { PAGE_CSS, pageMeta, escapeHtml, publicBaseUrl, formatRub, proMonthlyLink, COPY_HELPER } = require('./buy-page');

function connectPage(price = '49000.00', monthlyPrice = '5900.00', monthlyDays = 30, trialPrice = '1900.00', trialDays = 14) {
  const demoUrl = `${publicBaseUrl()}/demo/mcp`;
  const config = JSON.stringify(
    {
      mcpServers: {
        fincontext: {
          type: 'streamableHttp',
          url: demoUrl,
        },
      },
    },
    null,
    2
  );
  const curl = [
    `curl -sS '${demoUrl}'`,
    "  -H 'Content-Type: application/json'",
    "  -H 'Accept: application/json, text/event-stream'",
    "  -d '{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"tools/list\"}'",
  ].join(' \\\n');
  return `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Подключить FinContext MCP к Cline — инструкция</title>
${pageMeta('Как подключить FinContext MCP к Cline через Streamable HTTP: демо без ключа, готовый JSON и запуск своего сервера в Yandex Cloud.', '/connect', 'Подключить FinContext MCP к Cline — инструкция', { datePublished: '2026-12-18', dateModified: '2026-12-18' })}
<style>${PAGE_CSS}
  article h2 { margin-top: 32px; }
  article p, article li { line-height: 1.6; }
  article code { overflow-wrap: anywhere; }
  pre { max-width: 100%; overflow-x: auto; padding: 12px; border: 1px solid #2a3444; border-radius: 10px; background: #11151c; color: #cbd5e1; font: 13px/1.5 ui-monospace, monospace; }
  pre code { overflow-wrap: normal; }
</style>
</head>
<body>
<main>
<article>
<p class="brand">FinContext MCP</p>
<h1>Подключить FinContext MCP к Cline</h1>
<p class="lead">Сначала демо без ключа. В нём все четыре инструмента и обезличенные данные вымышленной компании за 2 августа 2026.</p>
<p id="msg" class="msg" role="status"></p>

<h2>Демо в Cline</h2>
<ol>
  <li>Откройте <strong>MCP Servers → Add Server → Remote (Streamable HTTP)</strong>.</li>
  <li>Укажите имя <code>fincontext</code>.</li>
  <li>Вставьте адрес <code>${escapeHtml(demoUrl)}</code>.</li>
  <li>Заголовки оставьте пустыми и сохраните сервер.</li>
  <li>Попросите агента вызвать <code>get_cash_position</code> или <code>check_payment</code>.</li>
</ol>
<p>Демо возвращает остаток по счетам, статус платежа, сверку и прогноз кассового разрыва. Данные не ваши и не меняются между запросами.</p>

<h2>JSON для клиента</h2>
<p>Если ваш MCP-клиент читает секцию <code>mcpServers</code> и поле <code>type: streamableHttp</code>, подойдёт такой файл.</p>
<pre><code id="client-config">${escapeHtml(config)}</code></pre>
<p><button type="button" id="copy-config" data-track="connect_copy_config">Скопировать JSON</button></p>

<h2>Проверка через curl</h2>
<p>Этот запрос должен вернуть список из четырёх инструментов. Ключ и заголовок с токеном банка не нужны.</p>
<pre><code id="curl-request">${escapeHtml(curl)}</code></pre>
<p><button type="button" id="copy-curl" data-track="connect_copy_curl">Скопировать команду curl</button></p>

<h2>Свои данные</h2>
<p>Публичный <code>/demo/mcp</code> намеренно показывает обезличенные данные. Для своих счетов разверните сервер в своём Yandex Cloud.</p>
<ol>
  <li>Скопируйте <code>infra/terraform.tfvars.example</code> в <code>infra/terraform.tfvars</code> и заполните значения.</li>
  <li>Выполните <code>terraform init</code> и <code>terraform apply</code> в папке <code>infra/</code>.</li>
  <li>Возьмите адрес из <code>terraform output -raw mcp_endpoint</code>.</li>
  <li>Передайте Pro-ключ в <code>FINCONTEXT_PRO_KEY</code> или в заголовке <code>X-FinContext-Pro-Key</code>.</li>
</ol>
<p>Можно начать без Pro-ключа: <code>get_cash_position</code> и <code>check_payment</code> работают бесплатно. Ключ нужен для <code>reconcile</code> и <code>cashgap_forecast</code>. Проверьте открытые инструменты на своих данных и купите лицензию позже.</p>
<p>Для боевого сервера нужны аккаунт Yandex Cloud, <code>yc</code> и Terraform. Токены Точки и МойСклад остаются в вашем Lockbox.</p>
<p><a href="https://github.com/alterfo/fincontext-mcp/blob/fincontext-mcp-engineering-build/docs/DEPLOY.md">Подробная инструкция по деплою</a></p>

<h2>Что дальше</h2>
<p>Лицензия Pro открывает <code>reconcile</code> и <code>cashgap_forecast</code>. В демо доступны оба инструмента.</p>
<p><a href="/prompts" data-track="cta_prompts_connect">10 готовых вопросов для проверки подключения</a></p>
<p><a href="/demo" data-track="cta_demo_connect">Открыть демо</a> · ${proMonthlyLink('cta_buy_monthly_connect', monthlyPrice, monthlyDays, '', trialPrice, trialDays)} · <a href="/buy?plan=annual" data-track="cta_buy_connect">Купить на год — ${formatRub(price)}</a> · <a href="/support" data-track="cta_support_connect">Поддержка</a></p>
</article>
</main>
<script>
${COPY_HELPER}
document.getElementById('copy-config').addEventListener('click', function () {
  copyText(document.getElementById('client-config').textContent, null, 'JSON скопирован.');
});
document.getElementById('copy-curl').addEventListener('click', function () {
  copyText(document.getElementById('curl-request').textContent, null, 'Команда curl скопирована.');
});
</script>
<script src="/tracker.js"></script>
</body>
</html>`;
}

module.exports = { connectPage };
