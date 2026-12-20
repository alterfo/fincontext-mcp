# FinContext MCP

Нейтральный, self-hosted **MCP-сервер финансового контекста для РФ SMB**: подключает AI-агента к Точке и МойСклад и отвечает на живые вопросы (реальный остаток по счетам Точки, «прошёл ли платёж», прогноз кассового разрыва, сверка выписки с учётом МойСклад). Других коннекторов пока нет: к 1С, Контуру, Wildberries и Ozon API-подключений нет.

- **Доверие by design:** клиент разворачивает сервер у себя (Terraform → его Yandex Cloud), токены Точки и МойСклад (read-only) лежат в его Lockbox и к разработчику не уходят. Код разворачивается у клиента и открыт для независимого аудита безопасности.
- **Стек:** Yandex Cloud Functions + API Gateway + YDB + Lockbox; JS.
- **Pro-лицензия стоит 49 000 ₽ в год или 5 900 ₽ на 30 дней. Пробный тариф — 1 900 ₽ на 14 дней.** Все три тарифа разовые, без автосписания. Код под Apache-2.0; `get_cash_position` и `check_payment` бесплатны, `reconcile`, `cashgap_forecast` и алерты открывает Pro-ключ. На публичном сайте оплата в USDT (TRC-20), ключ выдаётся автоматически после подтверждения; YooKassa можно включить в своём облаке.

**Посчитать кассовый разрыв без установки:** <https://fincontext.oleg-sidorkin.ru/calculator?utm_source=github>.
**Попробовать демо без ключа:** <https://fincontext.oleg-sidorkin.ru/demo?utm_source=github> · **Купить Pro-лицензию:** [пробный на 14 дней — 1 900 ₽](https://fincontext.oleg-sidorkin.ru/buy?plan=trial&utm_source=github) · [на 30 дней — 5 900 ₽](https://fincontext.oleg-sidorkin.ru/buy?plan=monthly&utm_source=github) · [на год — 49 000 ₽](https://fincontext.oleg-sidorkin.ru/buy?plan=annual&utm_source=github) · **Лендинг:** <https://fincontext.oleg-sidorkin.ru/?utm_source=github> · **Поддержка:** <https://fincontext.oleg-sidorkin.ru/support?utm_source=github>

Сервер опубликован в официальном MCP Registry: `io.github.alterfo/fincontext-mcp` (<https://registry.modelcontextprotocol.io/v0/servers?search=fincontext-mcp>), метаданные — [`server.json`](server.json). Опубликованная запись 0.1.3 указывает на публичный `/demo/mcp` с замороженными данными. Для боевых данных — свой endpoint из Terraform.

Расширение для Gemini CLI — [`gemini-extension.json`](gemini-extension.json): подключает публичное демо `/demo/mcp` без ключа (тема репозитория `gemini-cli-extension`).

Установка для Cline и LLM-агентов — [`llms-install.md`](llms-install.md) (демо `/demo/mcp` или self-hosted Terraform). Короткая инструкция с готовым JSON — <https://fincontext.oleg-sidorkin.ru/connect?utm_source=github>.
Agent Skill для каталогов навыков — [`skills/fincontext-cash-control/SKILL.md`](skills/fincontext-cash-control/SKILL.md).

Статьи: [Хабр: MCP-сервер](https://habr.com/ru/articles/1121634/) · [Хабр: кассовый разрыв](https://habr.com/ru/articles/1121640/) · [vc.ru](https://vc.ru/life/3330711-kak-rasschitat-kassovyy-razryv-sellera) · [dev.to](https://dev.to/amiwho/fincontext-mcp-a-self-hosted-mcp-server-for-russian-smb-cash-flow-4pn6).
Руководства: [кассовый разрыв](https://fincontext.oleg-sidorkin.ru/cashgap?utm_source=github) · [сверка выписки с учётом](https://fincontext.oleg-sidorkin.ru/reconcile?utm_source=github) · [Точка](https://fincontext.oleg-sidorkin.ru/tochka?utm_source=github) · [МойСклад](https://fincontext.oleg-sidorkin.ru/moysklad?utm_source=github).

## Kiro

[![Add demo to Kiro](https://kiro.dev/images/add-to-kiro.svg)](https://kiro.dev/launch/mcp/add?name=fincontext-mcp&config=%7B%22url%22%3A%22https%3A%2F%2Ffincontext.oleg-sidorkin.ru%2Fdemo%2Fmcp%22%2C%22disabled%22%3Afalse%2C%22autoApprove%22%3A%5B%5D%7D)

Политика конфиденциальности: <https://fincontext.oleg-sidorkin.ru/privacy?utm_source=github> · Поддержка: <https://fincontext.oleg-sidorkin.ru/support?utm_source=github>, osidorkin85@gmail.com.

## Glama

[![FinContext MCP on Glama](https://glama.ai/mcp/servers/alterfo/fincontext-mcp/badges/score.svg)](https://glama.ai/mcp/servers/alterfo/fincontext-mcp)

[![FinContext MCP connector on Glama](https://glama.ai/mcp/connectors/io.github.alterfo/fincontext-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.alterfo/fincontext-mcp)

Листинг сервера в Glama: <https://glama.ai/mcp/servers/alterfo/fincontext-mcp>. Листинг коннектора: <https://glama.ai/mcp/connectors/io.github.alterfo/fincontext-mcp>. Там видны инструменты и оценка качества; сервер можно проверить онлайн через [MCP Inspector](https://glama.ai/mcp/inspector).

Исходный план и контекст (исторический): [`docs/PLAN.md`](docs/PLAN.md).

## Деплой и модель безопасности

Сервер разворачивается клиентом в своём Yandex Cloud модулем Terraform из [`infra/`](infra). Что хранится, что никогда не покидает облако клиента, инструкции по подключению MCP-клиента и least-privilege сервис-аккаунт — в [`docs/DEPLOY.md`](docs/DEPLOY.md). Все переменные окружения, токены и пошаговый деплой собраны в [`docs/SETUP.md`](docs/SETUP.md).

Есть альтернативный Terraform-модуль для AWS: [`infra/aws`](infra/aws). Его состав, ограничения и порядок развёртывания — в [`docs/DEPLOY-AWS.md`](docs/DEPLOY-AWS.md).

## Демо

Страница `GET /demo` открывает демо в браузере. Четыре инструмента (`get_cash_position`, `check_payment`, `reconcile`, `cashgap_forecast`) вызываются на замороженной фикстуре `src/demo-data.json` (эндпоинт `POST /demo`), реальные токены не нужны. Ответы помечены `demo: true` и предупреждением `DEMO: frozen sample data, not a real company.`.

Те же четыре инструмента доступны как MCP-сервер на `POST /demo/mcp` (Streamable HTTP, без Pro-ключа). Ответы помечены `demo: true` и предупреждением `DEMO: frozen sample data, not a real company.`.

## Допущения прогноза

`cashgap_forecast` считает только переданные остатки и движения. Доступные кредитные линии и другое финансирование, которое ещё не выбрано, в прогноз не входят. Сложите остатки по всем счетам, с которых можно платить, включая резервный: иначе разрыв завышается.

## Статус

Текущая версия [v0.1.3](https://github.com/alterfo/fincontext-mcp/tree/v0.1.3): запись в официальном MCP Registry указывает на замороженное демо `/demo/mcp`. Записи 0.1.0 и 0.1.1 помечены deprecated.

Инженерная сборка M1–M5: четыре MCP-инструмента, open/premium-разделение, offline Pro-ключ и деплой-модуль Terraform. Плюс лендинг со ссылкой на интерактивное демо `/demo` и CI (тесты + lint + сборка пакетов). Локальная проверка — `npm test` и `npm run inspect` (MCP Inspector, без деплоя).

## Лицензия

Код распространяется по [Apache-2.0](LICENSE). Pro-ключ не меняет лицензию кода: он разблокирует premium-инструменты (`reconcile`, `cashgap_forecast`). Ответ `cashgap_forecast` также содержит `alerts` по балансам и прогнозируемому разрыву. Pro-лицензия действует на одну компанию и один развёрнутый экземпляр FinContext MCP.
