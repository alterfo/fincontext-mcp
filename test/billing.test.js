'use strict';

const { handler } = require('../functions/mcp/index');
const { billingConfig, isBillingConfigured, licenseFor, orderItem, decodeItem } = require('../src/billing');
const { generateKeyPair, verifyLicense } = require('../src/license');

describe('billing', () => {
  test('billingConfig has sane defaults', () => {
    const cfg = billingConfig({});
    expect(cfg.price).toBe('49000.00');
    expect(cfg.days).toBe(365);
    expect(cfg.ordersTable).toBe('orders');
    expect(cfg.shopId).toBe('');
    expect(isBillingConfigured(cfg)).toBe(false);
  });

  test('billingConfig decodes a base64 LICENSE_PRIVATE_KEY', () => {
    const { privateKeyPem } = generateKeyPair();
    const cfg = billingConfig({ LICENSE_PRIVATE_KEY: Buffer.from(privateKeyPem).toString('base64') });
    expect(cfg.privateKey).toContain('BEGIN PRIVATE KEY');
    expect(billingConfig({ LICENSE_PRIVATE_KEY: privateKeyPem }).privateKey).toBe(privateKeyPem);
  });

  test('isBillingConfigured requires shop id and secret', () => {
    expect(isBillingConfigured(billingConfig({ YOOKASSA_SHOP_ID: '1' }))).toBe(false);
    expect(isBillingConfigured(billingConfig({ YOOKASSA_SHOP_ID: '1', YOOKASSA_SECRET_KEY: 's' }))).toBe(true);
  });

  test('licenseFor signs a Pro license that verifies against the matching public key', () => {
    const { publicKeyPem, privateKeyPem } = generateKeyPair();
    const now = new Date('2026-12-17T10:00:00.000Z');
    const license = licenseFor({ email: 'buyer@shop.ru' }, { days: 365, privateKey: privateKeyPem }, now);
    const check = verifyLicense(license, { publicKey: publicKeyPem, now: Math.floor(now.getTime() / 1000) });
    expect(check.valid).toBe(true);
    expect(check.payload.sub).toBe('buyer@shop.ru');
    expect(check.payload.plan).toBe('pro');
    expect(check.modules).toContain('reconcile');
    expect(check.payload.exp).toBe(Math.floor(now.getTime() / 1000) + 365 * 86400);
  });

  test('licenseFor extends from a later renewal expiry instead of shortening it', () => {
    const { publicKeyPem, privateKeyPem } = generateKeyPair();
    const now = new Date('2026-12-17T10:00:00.000Z');
    const base = new Date('2027-03-27T10:00:00.000Z');
    const license = licenseFor({ email: 'buyer@shop.ru' }, { days: 365, privateKey: privateKeyPem }, now, base);
    const check = verifyLicense(license, { publicKey: publicKeyPem, now: Math.floor(now.getTime() / 1000) });
    expect(check.valid).toBe(true);
    expect(check.payload.exp).toBe(Math.floor(base.getTime() / 1000) + 365 * 86400);
  });

  test('orderItem and decodeItem round-trip', () => {
    const order = {
      id: 'abc',
      email: 'buyer@shop.ru',
      status: 'pending',
      payment_id: '',
      license: '',
      created_at: '2026-12-17T10:00:00.000Z',
      paid_at: '',
      license_email_sent_at: '',
      renewal_reminder_sent_at: '',
      renewal_of: '',
      amount: '49000.00',
      method: 'yookassa',
      amount_usdt: '',
    };
    expect(decodeItem(orderItem(order))).toEqual(order);
  });

  test('POST /buy without YooKassa config answers 503', async () => {
    const res = await handler({
      httpMethod: 'POST',
      path: '/buy',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'buyer@shop.ru' }),
    });
    expect(res.statusCode).toBe(503);
  });

  test('POST /buy rejects a bad email with 400', async () => {
    const res = await handler({
      httpMethod: 'POST',
      path: '/buy',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'not-an-email' }),
    });
    expect(res.statusCode).toBe(400);
  });

  test('GET /license rejects a malformed order id', async () => {
    const res = await handler({
      httpMethod: 'GET',
      path: '/license',
      queryStringParameters: { order: 'nope' },
    });
    expect(res.statusCode).toBe(400);
  });

  test('POST /yookassa ignores events other than payment.succeeded', async () => {
    const res = await handler({
      httpMethod: 'POST',
      path: '/yookassa',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event: 'payment.canceled', object: { id: 'p' } }),
    });
    expect(res.statusCode).toBe(200);
  });
});
