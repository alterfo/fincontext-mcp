'use strict';

const https = require('https');
const { EventEmitter } = require('events');
const { Readable } = require('stream');
const { handler } = require('../functions/mcp/index');
const { generateKeyPair, verifyLicense } = require('../src/license');

function installHttps(router) {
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
      const call = {
        method: options.method,
        hostname: options.hostname,
        path: options.path,
        headers: options.headers,
        body,
      };
      calls.push(call);
      const out = router(call) || { status: 404, json: {} };
      const res = new Readable({ read() {} });
      res.statusCode = out.status || 200;
      process.nextTick(() => {
        cb(res);
        res.push(JSON.stringify(out.json || {}));
        res.push(null);
      });
    };
    return req;
  };
  return { calls, restore: () => (https.request = original) };
}

describe('billing flow', () => {
  const saved = {};
  const env = {
    YOOKASSA_SHOP_ID: 'shop-1',
    YOOKASSA_SECRET_KEY: 'secret-1',
    YOOKASSA_API_BASE: 'https://api.test',
    PUBLIC_BASE_URL: 'https://example.test',
    LICENSE_PRICE: '49000.00',
    YC_STATIC_KEY_ID: 'key-1',
    YC_STATIC_KEY_SECRET: 'secret-2',
    ORDERS_YDB_DOCAPI: 'https://docapi.test/base',
  };

  beforeAll(() => {
    for (const key of Object.keys(env)) {
      saved[key] = process.env[key];
      process.env[key] = env[key];
    }
  });

  afterAll(() => {
    for (const key of Object.keys(env)) {
      if (saved[key] === undefined) delete process.env[key];
      else process.env[key] = saved[key];
    }
  });

  test('buy -> payment webhook -> license page gives a verifiable key', async () => {
    const { privateKeyPem, publicKeyPem } = generateKeyPair();
    const prevKey = process.env.LICENSE_PRIVATE_KEY;
    process.env.LICENSE_PRIVATE_KEY = privateKeyPem;

    const checkout = await handler({ httpMethod: 'GET', path: '/buy' });
    expect(checkout.body).toContain('Оплата проходит через YooKassa.');
    expect(checkout.body).not.toContain('Как правильно отправить USDT?');

    const orders = new Map();
    let payment = null;
    const payments = new Map();
    let paymentSeq = 0;
    const fake = installHttps((call) => {
      if (call.hostname === 'api.test') {
        if (call.method === 'POST' && call.path === '/v3/payments') {
          const body = JSON.parse(call.body);
          paymentSeq += 1;
          payment = {
            id: `pay-${paymentSeq}`,
            status: 'pending',
            amount: body.amount,
            description: body.description,
            metadata: body.metadata,
            confirmation: { confirmation_url: 'https://pay.test/confirm' },
          };
          payments.set(payment.id, payment);
          return { status: 200, json: payment };
        }
        if (call.method === 'GET' && call.path.startsWith('/v3/payments/')) {
          const pending = payments.get(call.path.split('/').pop());
          if (pending) return { status: 200, json: { ...pending, status: 'succeeded' } };
        }
      }
      if (call.hostname === 'docapi.test') {
        const body = JSON.parse(call.body);
        const target = String(call.headers['x-amz-target'] || '');
        if (target.endsWith('.PutItem')) {
          orders.set(body.Item.id.S, body.Item);
          return { status: 200, json: {} };
        }
        if (target.endsWith('.GetItem')) {
          const item = orders.get(body.Key.id.S);
          return { status: 200, json: item ? { Item: item } : {} };
        }
      }
      return { status: 404, json: {} };
    });

    try {
      const buyRes = await handler({
        httpMethod: 'POST',
        path: '/buy',
        body: JSON.stringify({ email: 'buyer@shop.ru' }),
      });
      expect(buyRes.statusCode).toBe(200);
      const buy = JSON.parse(buyRes.body);
      expect(buy.confirmation_url).toBe('https://pay.test/confirm');
      expect(payment.metadata.order_id).toBe(buy.order);
      expect(payment.amount.value).toBe('49000.00');

      const pendingPay = await handler({
        httpMethod: 'GET',
        path: '/pay',
        queryStringParameters: { order: buy.order },
      });
      expect(pendingPay.statusCode).toBe(302);
      expect(pendingPay.headers.Location).toBe(`/license?order=${buy.order}`);
      expect(pendingPay.headers['Cache-Control']).toBe('no-store');

      const hookRes = await handler({
        httpMethod: 'POST',
        path: '/yookassa',
        body: JSON.stringify({ event: 'payment.succeeded', object: { id: 'pay-1' } }),
      });
      expect(hookRes.statusCode).toBe(200);

      const licenseRes = await handler({
        httpMethod: 'GET',
        path: '/license',
        queryStringParameters: { order: buy.order },
      });
      expect(licenseRes.statusCode).toBe(200);
      const match = licenseRes.body.match(/<textarea[^>]*>([^<]+)<\/textarea>/);
      expect(match).toBeTruthy();
      const check = verifyLicense(match[1], { publicKey: publicKeyPem });
      expect(check.valid).toBe(true);
      expect(check.payload.sub).toBe('buyer@shop.ru');
      expect(check.payload.plan).toBe('pro');

      const again = await handler({
        httpMethod: 'POST',
        path: '/yookassa',
        body: JSON.stringify({ event: 'payment.succeeded', object: { id: 'pay-1' } }),
      });
      expect(again.statusCode).toBe(200);
      const second = await handler({
        httpMethod: 'GET',
        path: '/license',
        queryStringParameters: { order: buy.order },
      });
      const match2 = second.body.match(/<textarea[^>]*>([^<]+)<\/textarea>/);
      expect(match2[1]).toBe(match[1]);

      const monthlyBuyRes = await handler({
        httpMethod: 'POST',
        path: '/buy',
        body: JSON.stringify({ email: 'monthly@shop.ru', plan: 'monthly' }),
      });
      expect(monthlyBuyRes.statusCode).toBe(200);
      const monthlyBuy = JSON.parse(monthlyBuyRes.body);
      expect(payment.id).toBe('pay-2');
      expect(payment.amount.value).toBe('5900.00');
      expect(payment.metadata.order_id).toBe(monthlyBuy.order);
      const monthlyHook = await handler({
        httpMethod: 'POST',
        path: '/yookassa',
        body: JSON.stringify({ event: 'payment.succeeded', object: { id: 'pay-2' } }),
      });
      expect(monthlyHook.statusCode).toBe(200);
      const monthlyLicense = await handler({
        httpMethod: 'GET',
        path: '/license',
        queryStringParameters: { order: monthlyBuy.order },
      });
      const monthlyMatch = monthlyLicense.body.match(/<textarea[^>]*>([^<]+)<\/textarea>/);
      expect(monthlyMatch).toBeTruthy();
      const monthlyCheck = verifyLicense(monthlyMatch[1], { publicKey: publicKeyPem });
      expect(monthlyCheck.valid).toBe(true);
      expect(monthlyCheck.payload.exp - monthlyCheck.payload.iat).toBe(30 * 86400);
      expect(monthlyLicense.body).toContain('utm_source=license_renewal&amp;plan=monthly');

      const trialBuyRes = await handler({
        httpMethod: 'POST',
        path: '/buy',
        body: JSON.stringify({ email: 'trial@shop.ru', plan: 'trial' }),
      });
      expect(trialBuyRes.statusCode).toBe(200);
      const trialBuy = JSON.parse(trialBuyRes.body);
      expect(payment.id).toBe('pay-3');
      expect(payment.amount.value).toBe('1900.00');
      expect(payment.description).toContain('14 дней');
      expect(payment.metadata.order_id).toBe(trialBuy.order);
      const trialHook = await handler({
        httpMethod: 'POST',
        path: '/yookassa',
        body: JSON.stringify({ event: 'payment.succeeded', object: { id: 'pay-3' } }),
      });
      expect(trialHook.statusCode).toBe(200);
      const trialLicense = await handler({
        httpMethod: 'GET',
        path: '/license',
        queryStringParameters: { order: trialBuy.order },
      });
      const trialMatch = trialLicense.body.match(/<textarea[^>]*>([^<]+)<\/textarea>/);
      expect(trialMatch).toBeTruthy();
      const trialCheck = verifyLicense(trialMatch[1], { publicKey: publicKeyPem });
      expect(trialCheck.valid).toBe(true);
      expect(trialCheck.payload.exp - trialCheck.payload.iat).toBe(14 * 86400);
      expect(trialLicense.body).toContain('utm_source=license_renewal&amp;plan=trial');
    } finally {
      fake.restore();
      if (prevKey === undefined) delete process.env.LICENSE_PRIVATE_KEY;
      else process.env.LICENSE_PRIVATE_KEY = prevKey;
    }
  });

  test('YooKassa checkout still requires an email', async () => {
    const prevKey = process.env.LICENSE_PRIVATE_KEY;
    process.env.LICENSE_PRIVATE_KEY = generateKeyPair().privateKeyPem;
    try {
      const res = await handler({
        httpMethod: 'POST',
        path: '/buy',
        body: JSON.stringify({ plan: 'monthly' }),
      });
      expect(res.statusCode).toBe(400);
      expect(JSON.parse(res.body).error).toBe('invalid_email');
    } finally {
      if (prevKey === undefined) delete process.env.LICENSE_PRIVATE_KEY;
      else process.env.LICENSE_PRIVATE_KEY = prevKey;
    }
  });
});
