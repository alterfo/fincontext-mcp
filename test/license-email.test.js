'use strict';

const https = require('https');
const { EventEmitter } = require('events');
const { Readable } = require('stream');
const { licenseEmailConfigured, licenseEmailMessage, sendLicenseEmail } = require('../src/license-email');
const { licenseFor } = require('../src/billing');
const { generateKeyPair } = require('../src/license');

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
      const params = new URLSearchParams(fake.calls[0].body);
      expect(params.get('Action')).toBe('SendEmail');
      expect(params.get('Source')).toBe('noreply@fc.example');
      expect(params.get('Destination.ToAddresses.member.1')).toBe('buyer@shop.ru');
      expect(params.get('Message.Subject.Data')).toBe('Ключ FinContext MCP Pro');
      const text = params.get('Message.Body.Text.Data');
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
});
