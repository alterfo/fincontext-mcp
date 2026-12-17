'use strict';

const { leadsConfig, sendPostboxEmail } = require('./leads');
const { licenseExpiry } = require('./license');

function licenseEmailMessage(order, baseUrl = '') {
  const base = String(baseUrl || '').replace(/\/+$/, '');
  const lines = [
    'Оплата получена. Ключ FinContext MCP Pro:',
    '',
    order.license,
    '',
    'Вставьте ключ в окружение сервера как FINCONTEXT_PRO_KEY.',
  ];
  const expiry = licenseExpiry(order.license);
  if (expiry) {
    const label = new Intl.DateTimeFormat('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'Europe/Moscow',
    })
      .format(expiry)
      .replace(/\s*г\.$/, '');
    lines.push(`Ключ действует до ${label}.`);
  } else {
    lines.push('Срок действия ключа указан на странице лицензии.');
  }
  if (base) {
    lines.push('', `Страница лицензии: ${base}/license?order=${encodeURIComponent(order.id)}`);
    lines.push(`Поддержка: ${base}/support`);
  }
  return { subject: 'Ключ FinContext MCP Pro', text: lines.join('\n') };
}

function licenseEmailConfigured(env = process.env) {
  const cfg = leadsConfig(env);
  return Boolean(cfg.keyId && cfg.secret && cfg.from);
}

async function sendLicenseEmail(order, env = process.env, now = new Date()) {
  if (!order || !order.email || !order.license) return { sent: false, reason: 'license_not_ready' };
  const message = licenseEmailMessage(order, env.PUBLIC_BASE_URL || '');
  return sendPostboxEmail(order.email, message.subject, message.text, leadsConfig(env), now);
}

module.exports = { licenseEmailMessage, licenseEmailConfigured, sendLicenseEmail };
