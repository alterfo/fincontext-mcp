'use strict';

const { renewalIcs } = require('./renewal-ics');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const FAVICON_TAG = '<link rel="icon" href="/fincontext-icon.png" type="image/png">';

const FALLBACK_PUBLIC_BASE_URL = 'https://fincontext.oleg-sidorkin.ru';
const REPOSITORY_URL = 'https://github.com/alterfo/fincontext-mcp';

function publicBaseUrl() {
  return (process.env.PUBLIC_BASE_URL || FALLBACK_PUBLIC_BASE_URL).replace(/\/+$/, '');
}

function pageMeta(description, path, title = '', article = null) {
  const base = publicBaseUrl();
  const url = escapeHtml(`${base}${path}`);
  const imageUrl = `${base}/og-image.png`;
  const image = escapeHtml(imageUrl);
  const ogType = article ? 'article' : 'website';
  const lines = [
    `<meta name="description" content="${escapeHtml(description)}">`,
    FAVICON_TAG,
    `<link rel="canonical" href="${url}">`,
    `<link rel="alternate" type="application/rss+xml" title="FinContext MCP — руководства" href="${escapeHtml(`${base}/feed.xml`)}">`,
    `<meta property="og:type" content="${ogType}">`,
  ];
  if (title) {
    lines.push(`<meta property="og:title" content="${escapeHtml(title)}">`);
    lines.push(`<meta name="twitter:title" content="${escapeHtml(title)}">`);
  }
  lines.push(
    `<meta property="og:description" content="${escapeHtml(description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${image}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta property="og:image:alt" content="FinContext MCP — финансовый контекст для AI-агента">',
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:description" content="${escapeHtml(description)}">`,
    `<meta name="twitter:image" content="${image}">`
  );
  if (article) {
    if (article.datePublished) {
      lines.push(`<meta property="article:published_time" content="${article.datePublished}T00:00:00.000Z">`);
    }
    if (article.dateModified) {
      lines.push(`<meta property="article:modified_time" content="${article.dateModified}T00:00:00.000Z">`);
    }
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: title,
      description,
      url: `${base}${path}`,
      mainEntityOfPage: { '@type': 'WebPage', '@id': `${base}${path}` },
      image: [imageUrl],
      inLanguage: 'ru-RU',
      author: {
        '@type': 'Organization',
        name: 'FinContext MCP',
        url: `${base}/about`,
        sameAs: [REPOSITORY_URL],
      },
      publisher: {
        '@type': 'Organization',
        name: 'FinContext MCP',
        url: `${base}/about`,
        sameAs: [REPOSITORY_URL],
        logo: { '@type': 'ImageObject', url: `${base}/fincontext-icon.png` },
      },
      datePublished: article.datePublished,
      dateModified: article.dateModified,
    };
    lines.push(`<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`);
  }
  return lines.join('\n');
}

const COPY_HELPER = `function copyText(text, sourceField, successMessage) {
  var msg = document.getElementById('msg');
  function fallback() {
    var field = sourceField;
    var temporary = !field;
    if (temporary) {
      field = document.createElement('textarea');
      field.value = text;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
    }
    field.select();
    var copied = false;
    try { copied = document.execCommand('copy'); } catch (_err) {}
    if (temporary) { field.remove(); }
    msg.textContent = copied ? successMessage : 'Не удалось скопировать. Скопируйте текст вручную.';
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function () { msg.textContent = successMessage; }, fallback);
  } else {
    fallback();
  }
}`;

const BUY_FAQ = [
  {
    question: 'Что входит в лицензию Pro?',
    answer:
      'Сверка выписки с учётом, прогноз кассового разрыва и алерты по балансам и разрыву в ответе прогноза. Инструменты get_cash_position и check_payment доступны без ключа.',
  },
  {
    question: 'Как я получу ключ?',
    answer:
      'После подтверждения оплаты откроется страница лицензии. Ключ можно скопировать или скачать резервной копией.',
  },
  {
    question: 'Это подписка с автосписанием?',
    answer:
      'Нет. Автосписания нет. Лицензия разовая: на 14 дней, 30 дней или год. Продлить можно вручную на странице лицензии.',
  },
  {
    question: 'Где хранятся данные?',
    answer:
      'В вашем Yandex Cloud: сервер устанавливается через Terraform, а токены банков и учёта остаются в вашем Lockbox.',
  },
  {
    question: 'Облако оплачивается отдельно?',
    answer:
      'Да. Сервер и таблицы работают в вашем аккаунте Yandex Cloud по его тарифам. При небольшом объёме Cloud Functions, API Gateway и YDB укладываются в бесплатные лимиты. Версия секрета Lockbox стоит около 20 ₽/мес по тарифам на 18.12.2026: две версии — около 40 ₽/мес. Лицензия облако не оплачивает, готового managed-сервиса нет.',
  },
  {
    question: 'Что понадобится для запуска?',
    answer:
      'Аккаунт Yandex Cloud, Terraform и read-only токены Точки. Для сверки подключите МойСклад. Пошаговая инструкция — на /connect, готовые вопросы для первого запроса — на /prompts.',
  },
  {
    question: 'На какую установку действует лицензия?',
    answer:
      'На одну компанию и один развёрнутый экземпляр FinContext MCP. Для другой компании или второго экземпляра нужна отдельная лицензия.',
  },
];

const PAYMENT_FAQ = {
  usdt: [
    {
      question: 'Как правильно отправить USDT?',
      answer:
        'Отправьте одной транзакцией ровно сумму со страницы оплаты в сети Tron (TRC-20). Комиссию сети оплатите сверх суммы: на адрес должно прийти ровно указанное количество. Перевод в другой сети или с другой суммой не подтвердится.',
    },
    {
      question: 'Можно ли оплатить картой, через СБП или по счёту?',
      answer:
        'Нет. Публичная форма принимает только USDT (TRC-20): карты, СБП и оплата по счёту не подключены.',
    },
    {
      question: 'Я закрыл страницу после отправки USDT. Что делать?',
      answer:
        'Серверный таймер проверит платёж каждые 5 минут и выпустит лицензию. Вернитесь на тот же /buy в этом браузере и откройте ссылку «Вернуться к последнему заказу». Если ссылки нет, напишите в поддержку: укажите дату и сумму перевода и адрес кошелька, с которого отправляли. Ответ появится на странице поддержки.',
    },
  ],
  yookassa: [
    {
      question: 'Можно ли оплатить картой или через СБП?',
      answer:
        'Оплата проходит через YooKassa. После ввода email откроется платёжная страница, где будут доступны её способы оплаты.',
    },
  ],
};

function buyFaq(paymentMethod) {
  return PAYMENT_FAQ[paymentMethod] ? BUY_FAQ.concat(PAYMENT_FAQ[paymentMethod]) : BUY_FAQ;
}

function buyFaqMarkup(items) {
  return items.map(
    (item) =>
      `<details><summary>${escapeHtml(item.question)}</summary><p>${escapeHtml(item.answer)}</p></details>`
  ).join('\n');
}

function faqJsonLd(items) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'ru-RU',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }).replace(/</g, '\\u003c');
}

function buyFaqJsonLd(items) {
  return faqJsonLd(items);
}

function buyProductJsonLd(price, plans = {}) {
  const base = publicBaseUrl();
  const offers = [];
  const annualPrice = Number(price);
  if (Number.isFinite(annualPrice) && annualPrice > 0) {
    offers.push({
      '@type': 'Offer',
      name: 'Годовая лицензия — 12 месяцев',
      price: String(annualPrice),
      priceCurrency: 'RUB',
      url: `${base}/buy`,
      availability: 'https://schema.org/InStock',
    });
  }
  const monthlyPrice = Number(plans.monthlyPrice);
  const monthlyDays = Number(plans.monthlyDays) > 0 ? Math.round(Number(plans.monthlyDays)) : 30;
  if (Number.isFinite(monthlyPrice) && monthlyPrice > 0) {
    offers.push({
      '@type': 'Offer',
      name: `Месячная лицензия — ${monthlyDays} дней`,
      price: String(monthlyPrice),
      priceCurrency: 'RUB',
      url: `${base}/buy?plan=monthly`,
      availability: 'https://schema.org/InStock',
    });
  }
  const trialPrice = Number(plans.trialPrice);
  const trialDays = Number(plans.trialDays) > 0 ? Math.round(Number(plans.trialDays)) : 14;
  if (Number.isFinite(trialPrice) && trialPrice > 0) {
    offers.push({
      '@type': 'Offer',
      name: `Пробная лицензия — ${trialDays} дней`,
      price: String(trialPrice),
      priceCurrency: 'RUB',
      url: `${base}/buy?plan=trial`,
      availability: 'https://schema.org/InStock',
    });
  }
  if (!offers.length) return '';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'FinContext MCP Pro',
    description:
      'FinContext MCP Pro — лицензия на self-hosted MCP-сервер для российского малого бизнеса: прогноз кассового разрыва, сверка выписки с учётом и алерты.',
    image: [`${base}/og-image.png`],
    url: `${base}/buy`,
    brand: { '@type': 'Brand', name: 'FinContext MCP' },
    offers,
  };
  return `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`;
}

function formatRub(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return escapeHtml(value);
  const whole = Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${whole} \u20bd`;
}

function proOfferText(price = '49000.00', monthlyPrice = '5900.00', monthlyDays = 30, trialPrice = 0, trialDays = 14) {
  const annual = `${formatRub(price)} в год`;
  let text = annual;
  if (Number(monthlyPrice) > 0) {
    const days = Number(monthlyDays) > 0 ? Math.round(Number(monthlyDays)) : 30;
    text += ` или ${formatRub(monthlyPrice)} на ${days} дней`;
  }
  if (Number(trialPrice) > 0) {
    const days = Number(trialDays) > 0 ? Math.round(Number(trialDays)) : 14;
    text += `. Пробный тариф — ${formatRub(trialPrice)} на ${days} дней`;
  }
  return text;
}

function metaOfferText(price, monthlyPrice, monthlyDays, trialPrice, trialDays) {
  const offers = [];
  if (Number(trialPrice) > 0) {
    const days = Number(trialDays) > 0 ? Math.round(Number(trialDays)) : 14;
    offers.push(`пробный ${days} дней — ${formatRub(trialPrice)}`);
  }
  if (Number(monthlyPrice) > 0) {
    const days = Number(monthlyDays) > 0 ? Math.round(Number(monthlyDays)) : 30;
    offers.push(`${days} дней — ${formatRub(monthlyPrice)}`);
  }
  offers.push(`год — ${formatRub(price)}`);
  return offers.join(', ');
}

function proTrialLink(track, trialPrice = '1900.00', trialDays = 14, extraQuery = '') {
  const days = Number(trialDays) > 0 ? Math.round(Number(trialDays)) : 14;
  const href = `/buy?plan=trial${extraQuery ? `&${extraQuery}` : ''}`;
  return `<a href="${escapeHtml(href)}" data-track="${escapeHtml(track)}">Пробный тариф на ${days} дней — ${formatRub(trialPrice)}</a>`;
}

function proMonthlyLink(
  track,
  monthlyPrice = '5900.00',
  monthlyDays = 30,
  extraQuery = '',
  trialPrice = 0,
  trialDays = 14
) {
  const days = Number(monthlyDays) > 0 ? Math.round(Number(monthlyDays)) : 30;
  const href = `/buy?plan=monthly${extraQuery ? `&${extraQuery}` : ''}`;
  const monthly = `<a href="${escapeHtml(href)}" data-track="${escapeHtml(track)}">Купить на ${days} дней — ${formatRub(monthlyPrice)}</a>`;
  if (!(Number(trialPrice) > 0)) return monthly;
  const trialTrack = track.includes('cta_buy_monthly_')
    ? track.replace('cta_buy_monthly_', 'cta_buy_trial_')
    : `${track}_trial`;
  return `${proTrialLink(trialTrack, trialPrice, trialDays, extraQuery)} · ${monthly}`;
}

const PAGE_CSS = `
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  body { margin: 0; background: #0a0a0c; color: #e8edf5; font: 16px/1.5 Inter, system-ui, sans-serif; }
  main { max-width: 640px; margin: 0 auto; padding: 36px 24px 80px; }
  .brand { margin: 0 0 22px; color: #38bdf8; font-weight: 700; letter-spacing: .02em; }
  h1 { margin: 0 0 12px; font-size: 32px; line-height: 1.2; overflow-wrap: anywhere; }
  .lead { margin: 0 0 20px; color: #b6c2d4; }
  .price { margin: 0 0 20px; font-size: 36px; font-weight: 700; }
  .price span { font-size: 16px; font-weight: 400; color: #8fa0b5; }
  label { display: block; margin: 0 0 8px; color: #b6c2d4; }
  input { width: 100%; padding: 12px 14px; border: 1px solid #2a3444; border-radius: 10px; background: #11151c; color: inherit; font: inherit; }
  button { margin-top: 16px; padding: 12px 22px; border: 0; border-radius: 10px; background: #38bdf8; color: #06121a; font: inherit; font-weight: 600; cursor: pointer; }
  button:disabled { opacity: .5; cursor: default; }
  .msg { min-height: 24px; color: #f87171; }
  .fine { margin-top: 28px; color: #8fa0b5; font-size: 14px; }
  .hint { margin-top: 4px; color: #8fa0b5; font-size: 13px; line-height: 1.35; }
  .plan-options { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin: 22px 0 18px; }
  .plan-option { display: flex; flex-direction: column; justify-content: center; min-height: 78px; padding: 10px 8px; border: 1px solid #2a3444; border-radius: 10px; background: #11151c; text-align: center; }
  .plan-current { border-color: #38bdf8; background: #0d2a3a; box-shadow: inset 0 0 0 1px #38bdf8; }
  .plan-current span { font-size: 12px; color: #b6c2d4; }
  .plan-option strong { font-size: 15px; line-height: 1.25; white-space: nowrap; }
  a.plan-option { color: #e8edf5; font-weight: 600; text-align: center; text-decoration: none; }
  a.plan-option:hover, a.plan-option:focus-visible { border-color: #38bdf8; background: #123b52; }
  .steps { margin: 8px 0 10px; padding-left: 22px; color: #b6c2d4; }
  .steps li { margin: 2px 0; }
  textarea { width: 100%; min-height: 120px; padding: 12px; border: 1px solid #2a3444; border-radius: 10px; background: #11151c; color: inherit; font: 13px/1.5 ui-monospace, monospace; }
  code { color: #38bdf8; overflow-wrap: anywhere; }
  a { color: #38bdf8; }
`;

const BUY_MOBILE_CSS = `
  @media (max-width: 480px) {
    main { padding-top: 12px; }
    .brand { margin-bottom: 14px; }
    .lead { margin-bottom: 12px; }
    .price { margin-bottom: 10px; }
    .fine { margin-top: 16px; }
    .plan-options { margin: 12px 0; }
    #buyForm button { margin-top: 8px; }
    .renewal .lead { margin-bottom: 8px; }
    .renewal .fine { margin-top: 8px; }
    .renewal .steps { margin-bottom: 4px; }
  }
`;

function cryptoPaymentSteps(paymentNote) {
  if (!paymentNote.includes('USDT')) return '';
  return `<h2>Как проходит оплата</h2>
<ol class="steps">
<li>Нажмите «Получить адрес и сумму USDT» и отправьте точную сумму в сети Tron (TRC-20), без округления.</li>
<li>После подтверждения сети страница откроет лицензию с ключом.</li>
</ol>`;
}

function buyPage(price, paymentNote = '', renewal = '', plans = {}) {
  const paymentMethod = plans.paymentMethod || (paymentNote.includes('USDT') ? 'usdt' : '');
  const emailOptional = paymentMethod === 'usdt';
  const faq = buyFaq(paymentMethod);
  const hasTrial = Number(plans.trialPrice) > 0;
  const trialPrice = hasTrial ? plans.trialPrice : 0;
  const trialDays = Number(plans.trialDays) > 0 ? Number(plans.trialDays) : 14;
  const hasMonthly = Number(plans.monthlyPrice) > 0;
  const monthlyDays = Number(plans.monthlyDays) > 0 ? Number(plans.monthlyDays) : 30;
  const selectedPlan =
    plans.selectedPlan === 'trial' && hasTrial
      ? 'trial'
      : plans.selectedPlan === 'monthly' && hasMonthly
        ? 'monthly'
        : 'annual';
  const displayPrice =
    selectedPlan === 'trial' ? plans.trialPrice : selectedPlan === 'monthly' ? plans.monthlyPrice : price;
  const term = selectedPlan === 'trial' ? `за ${trialDays} дней` : selectedPlan === 'monthly' ? 'в месяц' : 'в год';
  const submitLabel = paymentMethod === 'usdt' ? 'Получить адрес и сумму USDT' : 'Оплатить';
  const termLead =
    selectedPlan === 'trial'
      ? `на ${trialDays} дней`
      : selectedPlan === 'monthly'
        ? `на ${monthlyDays} дней`
        : 'на 12 месяцев';
  const termNote =
    selectedPlan === 'trial'
      ? `${renewal ? 'При активной лицензии новый срок добавится к ней. ' : ''}Разовый платёж за ${trialDays} дней, без автосписания.`
      : selectedPlan === 'monthly'
      ? renewal
        ? `При активной лицензии новый срок добавится к ней. Оплата раз в ${monthlyDays} дней, без автосписания.`
        : `Оплата раз в ${monthlyDays} дней, без автосписания.`
      : renewal
        ? `При активной лицензии новый срок добавится к ней. Около ${formatRub(Number(price) / 12)} в месяц, платёж раз в год.`
        : `Около ${formatRub(Number(price) / 12)} в месяц при годовой оплате. Платёж один раз в год.`;
  const monthlyYear = Number(plans.monthlyPrice) * 12;
  const annualPrice = Number(price);
  const savings =
    hasMonthly && Number.isFinite(monthlyYear) && Number.isFinite(annualPrice)
      ? monthlyYear - annualPrice
      : 0;
  const savingsNote =
    savings > 0
      ? `<p class="fine">12 периодов по ${monthlyDays} дней стоят ${formatRub(monthlyYear)}. Годовой тариф — ${formatRub(price)}: дешевле на ${formatRub(savings)}.</p>`
      : '';
  const planChoices = [];
  if (hasTrial) {
    planChoices.push({ code: 'trial', name: `Пробный — ${trialDays} дн.`, price: plans.trialPrice });
  }
  if (hasMonthly) {
    planChoices.push({ code: 'monthly', name: `${monthlyDays} дней`, price: plans.monthlyPrice });
  }
  planChoices.push({ code: 'annual', name: 'Год', price });
  const planHref = (code) => {
    const params = new URLSearchParams();
    params.set('plan', code);
    if (renewal) params.set('renew', renewal);
    if (plans.source) params.set('utm_source', plans.source);
    return '/buy?' + params.toString();
  };
  const planChooser =
    planChoices.length > 1
      ? `<div class="plan-options" role="group" aria-label="Выбор тарифа">${planChoices
          .map((choice) =>
            choice.code === selectedPlan
              ? `<div class="plan-option plan-current" aria-current="true"><span>${escapeHtml(choice.name)}</span><strong>${formatRub(choice.price)}</strong></div>`
              : `<a class="plan-option" href="${escapeHtml(planHref(choice.code))}" data-track="buy_switch_plan_${choice.code}"><span>${escapeHtml(choice.name)}</span><strong>${formatRub(choice.price)}</strong></a>`
          )
          .join('')}</div>`
      : '';
  const demoParams = new URLSearchParams();
  demoParams.set('from', 'buy');
  if (selectedPlan !== 'annual') demoParams.set('plan', selectedPlan);
  if (renewal) demoParams.set('renew', renewal);
  if (plans.source) demoParams.set('utm_source', plans.source);
  const demoHref = '/demo' + (demoParams.toString() ? '?' + demoParams.toString() : '');
  const calcParams = new URLSearchParams();
  if (selectedPlan !== 'annual') calcParams.set('plan', selectedPlan);
  if (renewal) calcParams.set('renew', renewal);
  if (plans.source) calcParams.set('utm_source', plans.source);
  const calcHref = '/calculator' + (calcParams.toString() ? '?' + calcParams.toString() : '');
  const metaOffer = metaOfferText(
    price,
    hasMonthly ? plans.monthlyPrice : '0',
    monthlyDays,
    trialPrice,
    trialDays
  );
  const metaDescription =
    paymentMethod === 'usdt'
      ? `Лицензия FinContext MCP Pro: ${metaOffer}. Прогноз разрыва, сверка, алерты. USDT (TRC-20), ключ автоматически.`
      : paymentMethod === 'yookassa'
        ? `Лицензия FinContext MCP Pro: ${metaOffer}. Прогноз разрыва, сверка, алерты. YooKassa, ключ автоматически.`
        : `Лицензия FinContext MCP Pro: ${metaOffer}. Прогноз разрыва, сверка и алерты; ключ после подтверждения оплаты.`;
  return `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Купить лицензию — FinContext MCP Pro</title>
${pageMeta(metaDescription, '/buy', 'Купить лицензию — FinContext MCP Pro')}
<style>${PAGE_CSS}${BUY_MOBILE_CSS}</style>
</head>
<body${renewal ? ' class="renewal"' : ''}>
<main>
<p class="brand">FinContext MCP</p>
<h1>FinContext MCP Pro</h1>
<p class="lead">Лицензия ${termLead}. Открывает прогноз кассового разрыва, сверку и алерты в ответе прогноза.</p>
<p class="price">${formatRub(displayPrice)} <span>${term}</span></p>
<p class="fine">Без регистрации. ${termNote}</p>
${planChooser}
${paymentNote ? `<p class="fine">${escapeHtml(paymentNote)}</p>` : ''}
${cryptoPaymentSteps(paymentNote)}
<form id="buyForm">
<input type="hidden" id="renewal" value="${escapeHtml(renewal)}">
<input type="hidden" id="plan" value="${selectedPlan}">
<label for="email">Email для связи по заказу${emailOptional ? ' — необязательно' : ''}</label>
<input id="email" name="email" type="email"${emailOptional ? '' : ' required'} placeholder="you@company.ru" autocomplete="email" aria-describedby="email-hint">
<div id="email-hint" class="hint">Без рекламных рассылок.</div>
<button type="submit">${submitLabel}</button>
</form>
<p id="msg" class="msg" role="status"></p>
<p id="resume" class="fine" hidden></p>
<p class="fine">После оплаты вы вернётесь на страницу с ключом. Сохраните ключ и ссылку на неё.</p>
${savingsNote}
<p class="fine">Хотите сначала проверить? <a href="${escapeHtml(demoHref)}" data-track="cta_demo_buy">Демо всех четырёх инструментов без ключа</a> · <a href="${escapeHtml(calcHref)}" data-track="cta_calculator_buy">Рассчитать кассовый разрыв</a>.</p>
<p class="fine"><a href="/connect" data-track="cta_connect_buy">Как подключить сервер к Cline — пошаговая инструкция</a> · <a href="/prompts" data-track="cta_prompts_buy">10 вопросов для первого запроса</a>.</p>
<h2>Вопросы перед покупкой</h2>
${buyFaqMarkup(faq)}
<script type="application/ld+json">${buyFaqJsonLd(faq)}</script>
<p class="fine">Остались вопросы по задаче или запуску? <a href="/support?topic=presale" data-track="cta_support_presale_buy">Задайте их до покупки</a>.</p>
${paymentMethod === 'usdt' ? '<p class="fine">Не получается оплатить в USDT? <a href="/support?topic=usdt" data-track="cta_support_buy_usdt">Напишите в поддержку, что именно не получается</a>.</p>' : ''}
${buyProductJsonLd(price, plans)}
<p class="fine"><a href="/privacy" data-track="cta_privacy_buy">Политика конфиденциальности</a> · <a href="/support" data-track="cta_support_buy">Поддержка</a></p>
</main>
<script>
(function () {
  var form = document.getElementById('buyForm');
  var msg = document.getElementById('msg');
  var btn = form.querySelector('button');
  var resume = document.getElementById('resume');
  try {
    var saved = JSON.parse(localStorage.getItem('fincontext_last_order') || 'null');
    if (saved && /^[0-9a-f-]{36}$/i.test(saved.id || '')) {
      var last = document.createElement('a');
      last.href = '/license?order=' + encodeURIComponent(saved.id);
      last.textContent = 'Вернуться к последнему заказу';
      resume.appendChild(last);
      resume.hidden = false;
    }
  } catch (_err) {}
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    msg.textContent = '';
    var planCode = document.getElementById('plan').value || 'unknown';
    if (window.aproxTrack) {
      window.aproxTrack('buy_submit');
      window.aproxTrack('buy_submit_' + planCode);
    }
    btn.disabled = true;
    fetch('/buy', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: form.email.value, renewal_of: document.getElementById('renewal').value, plan: document.getElementById('plan').value }) })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data && data.confirmation_url) {
          if (window.aproxTrack) window.aproxTrack('buy_created');
          try {
            if (data.order) {
              localStorage.setItem('fincontext_last_order', JSON.stringify({ id: data.order, at: Date.now() }));
            }
          } catch (_err) {}
          window.location.href = data.confirmation_url;
          return;
        }
        msg.textContent = 'Не удалось создать платёж. Попробуйте ещё раз.';
        if (window.aproxTrack) window.aproxTrack('buy_failed');
        btn.disabled = false;
      })
      .catch(function () {
        msg.textContent = 'Сеть недоступна. Попробуйте ещё раз.';
        if (window.aproxTrack) window.aproxTrack('buy_failed');
        btn.disabled = false;
      });
  });
})();
</script>
<script src="/tracker.js"></script>
<script>if (window.aproxTrack) window.aproxTrack('buy_view_' + document.getElementById('plan').value);</script>
</body>
</html>`;
}

function licensePage(info) {
  const status = info && info.status;
  const orderId = String((info && info.orderId) || '');
  const cryptoPending = info && info.method === 'crypto' && orderId;
  let validity = 'Ключ действует 12 месяцев.';
  let expired = false;
  let expiryDate = null;
  if (info && info.expiresAt) {
    const expiry = new Date(info.expiresAt);
    if (!Number.isNaN(expiry.getTime())) {
      expiryDate = expiry;
      const label = new Intl.DateTimeFormat('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'Europe/Moscow',
      })
        .format(expiry)
        .replace(/\s*г\.$/, '');
      expired = expiry.getTime() <= Date.now();
      validity = expired ? `Срок ключа истёк ${label}.` : `Ключ действует до ${label}.`;
    }
  }
  if (status === 'paid' && info.license) {
    const planQuery = info.plan === 'monthly' || info.plan === 'trial' ? `&plan=${info.plan}` : '';
    const renewalHref = orderId
      ? `/buy?renew=${encodeURIComponent(orderId)}&utm_source=license_renewal${planQuery}`
      : '';
    const renewalLink = renewalHref
      ? `<p><a href="${escapeHtml(renewalHref)}" data-track="license_renew">${expired ? 'Купить новую лицензию' : 'Продлить лицензию'}</a></p>`
      : expired
        ? '<p><a href="/buy?utm_source=license_renewal" data-track="license_renew">Купить новую лицензию</a></p>'
        : '';
    const reminder = renewalHref && expiryDate
      ? renewalIcs({
          orderId,
          expiresAt: info.expiresAt,
          renewalUrl: `${publicBaseUrl()}${renewalHref}`,
      })
      : null;
    const clientConfig = JSON.stringify(
      {
        mcpServers: {
          fincontext: {
            type: 'streamableHttp',
            url: info.endpoint || 'https://YOUR_API_GATEWAY.apigw.yandexcloud.net/mcp',
            headers: { 'X-FinContext-Pro-Key': info.license },
          },
        },
      },
      null,
      2
    );
    return `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ключ FinContext MCP Pro</title>
<meta name="robots" content="noindex, nofollow">
${FAVICON_TAG}
<style>${PAGE_CSS}</style>
</head>
<body>
<main>
<p class="brand">FinContext MCP</p>
<h1>Оплата получена</h1>
<p class="lead">${validity} Лицензия Pro действует на одну компанию и один развёрнутый экземпляр FinContext MCP. Сохраните ключ и ссылку на эту страницу.</p>
${renewalLink}
<textarea id="key" readonly>${escapeHtml(info.license)}</textarea>
<p><button type="button" id="copy" data-track="license_copy_key">Скопировать ключ</button></p>
<p><button type="button" id="copy-link" data-track="license_copy_url">Скопировать ссылку на лицензию</button> <button type="button" id="download" data-track="license_backup">Скачать резервную копию</button></p>
${reminder ? `<p><button type="button" id="remind" data-track="license_reminder_ics">Скачать напоминание о продлении</button></p>
<p class="fine">Файл для календаря напомнит за 7 дней до окончания. Он создаётся в браузере, письма не отправляются.</p>
<textarea id="reminder-ics" hidden readonly>${escapeHtml(JSON.stringify(reminder))}</textarea>` : ''}
<p id="msg" class="msg" role="status"></p>
<h2>Подключение MCP-клиента</h2>
<p class="fine">Сервер работает в вашем Yandex Cloud. Замените URL в конфиге на значение <code>terraform output -raw mcp_endpoint</code>. Публичный <code>/mcp</code> на этом сайте не содержит данных вашей компании.</p>
<p class="fine">Конфиг ниже — для Cline (Streamable HTTP). В другом клиенте выберите тот же транспорт.</p>
<textarea id="client-config" readonly>${escapeHtml(clientConfig)}</textarea>
<p><button type="button" id="copy-config">Скопировать конфиг клиента</button></p>
<p class="fine">Ключ также можно положить в окружение функции как <code>FINCONTEXT_PRO_KEY</code>. Тогда заголовок в конфиге клиента не нужен.</p>
<p class="fine">Что-то не работает? <a href="/support" data-track="license_support">Напишите в поддержку</a>.</p>
</main>
<script>
${COPY_HELPER}
document.getElementById('copy').addEventListener('click', function () {
  var field = document.getElementById('key');
  copyText(field.value, field, 'Ключ скопирован.');
});
var configButton = document.getElementById('copy-config');
if (configButton) {
  configButton.addEventListener('click', function () {
    var config = document.getElementById('client-config');
    copyText(config.value, config, 'Конфиг скопирован.');
  });
}
document.getElementById('copy-link').addEventListener('click', function () {
  copyText(window.location.href, null, 'Ссылка на лицензию скопирована.');
});
document.getElementById('download').addEventListener('click', function () {
  var order = new URLSearchParams(window.location.search).get('order') || '';
  var backup = {
    license: document.getElementById('key').value,
    order_id: order,
    license_url: window.location.href,
    expires_at: ${JSON.stringify(info.expiresAt || '').replace(/</g, '\\u003c')}
  };
  var blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  var link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'fincontext-license-' + (order.replace(/[^A-Za-z0-9-]/g, '').slice(0, 64) || 'pro') + '.json';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(function () { URL.revokeObjectURL(link.href); }, 1000);
  document.getElementById('msg').textContent = 'Резервная копия скачана.';
});
var reminderButton = document.getElementById('remind');
if (reminderButton) {
  reminderButton.addEventListener('click', function () {
    var reminder = JSON.parse(document.getElementById('reminder-ics').value);
    var blob = new Blob([reminder], { type: 'text/calendar;charset=utf-8' });
    var link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    var slug = (new URLSearchParams(window.location.search).get('order') || '').replace(/[^A-Za-z0-9-]/g, '').slice(0, 64) || 'pro';
    link.download = 'fincontext-renewal-' + slug + '.ics';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(link.href); }, 1000);
    document.getElementById('msg').textContent = 'Напоминание скачано.';
  });
}
</script>
<script src="/tracker.js"></script>
</body>
</html>`;
  }
  if (status === 'pending') {
    return `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ожидаем оплату — FinContext MCP Pro</title>
<meta name="robots" content="noindex, nofollow">
${FAVICON_TAG}
<style>${PAGE_CSS}</style>
</head>
<body>
<main>
<p class="brand">FinContext MCP</p>
<h1>Ожидаем подтверждение оплаты</h1>
<p class="lead">${cryptoPending ? 'Платёж проверяется автоматически. Страница обновится сама.' : 'После оплаты обновите эту страницу — она покажет ключ.'}</p>
${cryptoPending ? `<p class="fine">Не отправляли платёж? <a href="/pay?order=${escapeHtml(encodeURIComponent(orderId))}" data-track="license_back_to_pay">Вернуться к оплате</a>.</p>` : ''}
<p class="fine"><a href="/support" data-track="license_support">Напишите в поддержку</a>.</p>
</main>
${cryptoPending ? `<script>
(function () {
  var id = '${escapeHtml(orderId)}';
  if (!id) return;
  function check() {
    fetch('/crypto/status?order=' + encodeURIComponent(id)).then(function (r) { return r.json(); }).then(function (d) { if (d && d.status === 'paid') { if (window.aproxTrack) window.aproxTrack('license_activated'); window.location.reload(); } });
  }
  setInterval(check, 15000);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') check();
  });
  window.addEventListener('pageshow', function (event) {
    if (event.persisted) check();
  });
})();
</script>` : ''}
<script src="/tracker.js"></script>
</body>
</html>`;
  }
  return null;
}

module.exports = {
  buyPage,
  licensePage,
  formatRub,
  proOfferText,
  proTrialLink,
  proMonthlyLink,
  escapeHtml,
  FAVICON_TAG,
  pageMeta,
  faqJsonLd,
  publicBaseUrl,
  PAGE_CSS,
  COPY_HELPER,
};
