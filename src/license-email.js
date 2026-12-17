'use strict';

const { leadsConfig, sendPostboxEmail } = require('./leads');

function licenseEmailMessage(order, baseUrl = '') {
  const base = String(baseUrl || '').replace(/\/+$/, '');
  const lines = [
    'Оплата получена. Ключ FinContext MCP Pro:',
    '',
    order.license,
    '',
    'Вставьте ключ в окружение сервера как FINCONTEXT_PRO_KEY.',
    'Ключ действует 12 месяцев.',
  ];
  if (base) {
    lines.push('', `Страница лицензии: ${base}/license?order=${encodeURIComponent(order.id)}`);
    lines.push(`Поддержка: ${base}/support`);
  }
  return { subject: 'Ключ FinContext MCP Pro', text: lines.join('\n') };
}

async function sendLicenseEmail(order, env = process.env, now = new Date()) {
  if (!order || !order.email || !order.license) return { sent: false, reason: 'license_not_ready' };
  const message = licenseEmailMessage(order, env.PUBLIC_BASE_URL || '');
  return sendPostboxEmail(order.email, message.subject, message.text, leadsConfig(env), now);
}

module.exports = { licenseEmailMessage, sendLicenseEmail };
