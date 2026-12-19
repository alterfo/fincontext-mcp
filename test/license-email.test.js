'use strict';

const https = require('https');
const { EventEmitter } = require('events');
const { Readable } = require('stream');
const {
  licenseEmailConfigured,
  licenseEmailMessage,
  renewalEmailMessage,
  renewalRemindersDue,
  sendLicenseEmail,
  sendRenewalReminder,
} = require('../src/license-email');
const { licenseFor } = require('../src/billing');
const { generateKeyPair } = require('../src/license');
const { decodePostboxCall } = require('./postbox-mail');

function capturePostbox(statusCode = 200) {
  const original = https.request;
  const calls = [];
  https.request = (options, cb) => {
    let body = '';
    const req = new EventEmitter();
    req.setTimeout = () => req;
    req.destroy = () => req;
    req.write = (chunk) => {
      body += chunk;
      return true;
    };
    req.end = () => {
      calls.push({ hostname: options.hostname, path: options.path, headers: options.headers, body });
      const res = new Readable({ read() {} });
      res.statusCode = statusCode;
      process.nextTick(() => {
        cb(res);
        res.push(statusCode === 200 ? '{}' : 'error');
        res.push(null);
      });
    };
    return req;
  };
  return { calls, restore: () => (https.request = original) };
}

const order = { id: 'order-1', email: 'buyer@shop.ru', license: 'header.signature' };
const env = {
  YC_STATIC_KEY_ID: 'key-1',
  YC_STATIC_KEY_SECRET: 'secret-2',
  LEAD_NOTIFY_FROM: 'noreply@fc.example',
  PUBLIC_BASE_URL: 'https://fc.example/',
};

describe('licence email', () => {
  test('is skipped without a configured Postbox sender', async () => {
    expect(await sendLicenseEmail(order, {})).toEqual({ sent: false, reason: 'email_not_configured' });
  });

  test('sends the key and recovery link to the buyer email', async () => {
    const fake = capturePostbox();
    try {
      const out = await sendLicenseEmail(order, env, new Date('2026-12-17T20:30:00Z'));
      expect(out).toEqual({ sent: true });
      expect(fake.calls).toHaveLength(1);
      expect(fake.calls[0].hostname).toBe('postbox.cloud.yandex.net');
      expect(fake.calls[0].path).toBe('/v2/email/outbound-emails');
      const email = decodePostboxCall(fake.calls[0]);
      expect(email.payload.FromEmailAddress).toBe('noreply@fc.example');
      expect(email.payload.Destination.ToAddresses[0]).toBe('buyer@shop.ru');
      expect(email.subject).toBe('Ключ FinContext MCP Pro');
      expect(email.headers).toContain('To: <buyer@shop.ru>');
      const text = email.text;
      expect(text).toContain(order.license);
      expect(text).toContain('FINCONTEXT_PRO_KEY');
      expect(text).toContain('https://fc.example/license?order=order-1');
      expect(text).toContain('https://fc.example/support');
    } finally {
      fake.restore();
    }
  });

  test('shows the actual signed expiry instead of a hardcoded term', () => {
    const { privateKeyPem } = generateKeyPair();
    const license = licenseFor(
      { email: 'buyer@shop.ru' },
      { days: 365, privateKey: privateKeyPem },
      new Date('2026-12-17T20:40:00Z')
    );
    const message = licenseEmailMessage({ ...order, license }, 'https://fc.example');
    expect(message.text).toContain('Ключ действует до 17 декабря 2027.');
    expect(message.text).not.toContain('12 месяцев');
  });

  test('reports whether Postbox delivery is configured', () => {
    expect(licenseEmailConfigured(env)).toBe(true);
    expect(licenseEmailConfigured({})).toBe(false);
  });

  test('surfaces Postbox failures so the handler can log them', async () => {
    const fake = capturePostbox(500);
    try {
      await expect(sendLicenseEmail(order, env)).rejects.toThrow('postbox 500');
    } finally {
      fake.restore();
    }
  });

  test('renewal message names the actual expiry and a renewal link without exposing the key', () => {
    const { privateKeyPem } = generateKeyPair();
    const license = licenseFor(
      { email: 'buyer@shop.ru' },
      { days: 365, privateKey: privateKeyPem },
      new Date('2026-12-17T20:40:00Z')
    );
    const message = renewalEmailMessage({ id: 'order-1', license }, 'https://fc.example/');
    expect(message.subject).toBe('Продлите лицензию FinContext MCP Pro');
    expect(message.text).toContain('Она действует до 17 декабря 2027.');
    expect(message.text).toContain('https://fc.example/buy?renew=order-1&utm_source=license_renewal');
    expect(message.text).toContain('https://fc.example/license?order=order-1');
    expect(message.text).not.toContain(license);
  });

  test('selects one due reminder per email from the newest active licence', () => {
    const { privateKeyPem } = generateKeyPair();
    const now = new Date('2026-12-01T00:00:00Z');
    const license = (days) =>
      licenseFor({ email: 'buyer@shop.ru' }, { days, privateKey: privateKeyPem }, now);
    const rows = [
      { id: 'due', email: 'due@shop.ru', status: 'paid', license: license(10) },
      { id: 'edge', email: 'edge@shop.ru', status: 'paid', license: license(30) },
      { id: 'far', email: 'far@shop.ru', status: 'paid', license: license(31) },
      { id: 'sent', email: 'sent@shop.ru', status: 'paid', license: license(10), renewal_reminder_sent_at: '2026-11-30T00:00:00Z' },
      { id: 'expired', email: 'expired@shop.ru', status: 'paid', license: license(0) },
      { id: 'pending', email: 'pending@shop.ru', status: 'pending', license: license(10) },
      { id: 'old', email: 'same@shop.ru', status: 'paid', license: license(5) },
      { id: 'newest', email: 'SAME@shop.ru', status: 'paid', license: license(200) },
    ];
    expect(renewalRemindersDue(rows, now).map((row) => row.id)).toEqual(['due', 'edge']);
  });

  test('sends the renewal reminder with its signed link', async () => {
    const { privateKeyPem } = generateKeyPair();
    const license = licenseFor(
      { email: 'buyer@shop.ru' },
      { days: 10, privateKey: privateKeyPem },
      new Date('2026-12-17T20:40:00Z')
    );
    const fake = capturePostbox();
    try {
      const out = await sendRenewalReminder({ id: 'order-1', email: 'buyer@shop.ru', license }, env);
      expect(out).toEqual({ sent: true });
      expect(fake.calls).toHaveLength(1);
      const email = decodePostboxCall(fake.calls[0]);
      expect(email.subject).toBe('Продлите лицензию FinContext MCP Pro');
      expect(email.text).toContain(
        'https://fc.example/buy?renew=order-1&utm_source=license_renewal'
      );
    } finally {
      fake.restore();
    }
  });
});
