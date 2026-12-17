'use strict';

const { leadsConfig, sendPostboxEmail } = require('./leads');
const { licenseExpiry } = require('./license');

function moscowDateLabel(date) {
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Moscow',
  })
    .format(date)
    .replace(/\s*г\.$/, '');
}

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
    lines.push(`Ключ действует до ${moscowDateLabel(expiry)}.`);
  } else {
    lines.push('Срок действия ключа указан на странице лицензии.');
  }
  if (base) {
    lines.push('', `Страница лицензии: ${base}/license?order=${encodeURIComponent(order.id)}`);
    lines.push(`Поддержка: ${base}/support`);
  }
  return { subject: 'Ключ FinContext MCP Pro', text: lines.join('\n') };
}

function renewalEmailMessage(order, baseUrl = '') {
  const base = String(baseUrl || '').replace(/\/+$/, '');
  const expiry = licenseExpiry(order.license);
  const lines = ['Лицензия FinContext MCP Pro скоро истекает.'];
  if (expiry) lines.push(`Она действует до ${moscowDateLabel(expiry)}.`);
  lines.push('Продлите её заранее: новый срок добавится к текущему.');
  if (base) {
    lines.push('', `Продление: ${base}/buy?renew=${encodeURIComponent(order.id)}&utm_source=license_renewal`);
    lines.push(`Страница лицензии: ${base}/license?order=${encodeURIComponent(order.id)}`);
    lines.push(`Поддержка: ${base}/support`);
  }
  return { subject: 'Продлите лицензию FinContext MCP Pro', text: lines.join('\n') };
}

function renewalRemindersDue(orders, now = new Date(), leadDays = 30) {
  const nowMs = now instanceof Date ? now.getTime() : Date.parse(now);
  if (!Number.isFinite(nowMs)) return [];
  const latest = new Map();
  for (const order of orders || []) {
    if (!order || order.status !== 'paid' || !order.email || !order.license) continue;
    const email = String(order.email).trim().toLowerCase();
    if (!email) continue;
    const expiry = licenseExpiry(order.license);
    if (!expiry) continue;
    const prev = latest.get(email);
    if (!prev || expiry.getTime() > prev.expiry.getTime()) latest.set(email, { order, expiry });
  }
  const windowMs = Math.max(0, Number(leadDays)) * 86400000;
  return [...latest.values()]
    .filter(
      ({ order, expiry }) =>
        !order.renewal_reminder_sent_at &&
        expiry.getTime() > nowMs &&
        expiry.getTime() - nowMs <= windowMs
    )
    .sort((a, b) => a.expiry.getTime() - b.expiry.getTime())
    .map(({ order }) => order);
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

async function sendRenewalReminder(order, env = process.env, now = new Date()) {
  if (!order || !order.email || !order.license) return { sent: false, reason: 'renewal_not_ready' };
  const message = renewalEmailMessage(order, env.PUBLIC_BASE_URL || '');
  return sendPostboxEmail(order.email, message.subject, message.text, leadsConfig(env), now);
}

module.exports = {
  licenseEmailMessage,
  renewalEmailMessage,
  renewalRemindersDue,
  licenseEmailConfigured,
  sendLicenseEmail,
  sendRenewalReminder,
};
