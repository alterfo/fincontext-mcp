'use strict';

const { handler } = require('../functions/mcp/index');
const {
  billingConfig,
  isBillingConfigured,
  planFor,
  licenseFor,
  orderItem,
  decodeItem,
} = require('../src/billing');
const { generateKeyPair, verifyLicense } = require('../src/license');

describe('billing', () => {
  test('billingConfig has sane defaults', () => {
    const cfg = billingConfig({});
    expect(cfg.price).toBe('49000.00');
    expect(cfg.days).toBe(365);
    expect(cfg.monthlyPrice).toBe('5900.00');
    expect(cfg.monthlyDays).toBe(30);
    expect(cfg.trialPrice).toBe('1900.00');
    expect(cfg.trialDays).toBe(14);
    expect(cfg.ordersTable).toBe('orders');
    expect(cfg.shopId).toBe('');
    expect(isBillingConfigured(cfg)).toBe(false);
  });

  test('planFor keeps annual as the default and prices a monthly order separately', () => {
    const cfg = billingConfig({});
    expect(planFor('annual', cfg)).toEqual({ plan: 'annual', price: '49000.00', days: 365 });
    expect(planFor('monthly', cfg)).toEqual({ plan: 'monthly', price: '5900.00', days: 30 });
    expect(planFor('trial', cfg)).toEqual({ plan: 'trial', price: '1900.00', days: 14 });
    expect(planFor('anything-else', cfg).plan).toBe('annual');
    expect(planFor('monthly', billingConfig({ LICENSE_MONTHLY_PRICE: '7500.00', LICENSE_MONTHLY_DAYS: '31' })).days).toBe(31);
    expect(planFor('trial', billingConfig({ LICENSE_TRIAL_PRICE: '2500.00', LICENSE_TRIAL_DAYS: '10' }))).toEqual({
      plan: 'trial',
      price: '2500.00',
      days: 10,
    });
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

  test('licenseFor honours a monthly order term', () => {
    const { publicKeyPem, privateKeyPem } = generateKeyPair();
    const now = new Date('2026-12-17T10:00:00.000Z');
    const license = licenseFor({ email: 'buyer@shop.ru', days: 30 }, { days: 365, privateKey: privateKeyPem }, now);
    const check = verifyLicense(license, { publicKey: publicKeyPem, now: Math.floor(now.getTime() / 1000) });
    expect(check.payload.exp).toBe(Math.floor(now.getTime() / 1000) + 30 * 86400);
  });

  test('licenseFor honours a trial order term', () => {
    const { publicKeyPem, privateKeyPem } = generateKeyPair();
    const now = new Date('2026-12-17T10:00:00.000Z');
    const license = licenseFor({ email: 'buyer@shop.ru', days: 14 }, { days: 365, privateKey: privateKeyPem }, now);
    const check = verifyLicense(license, { publicKey: publicKeyPem, now: Math.floor(now.getTime() / 1000) });
    expect(check.payload.exp).toBe(Math.floor(now.getTime() / 1000) + 14 * 86400);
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
      plan: 'monthly',
      days: '30',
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
