'use strict';

const https = require('https');
const { EventEmitter } = require('events');
const { Readable } = require('stream');
const { handler } = require('../functions/mcp/index');
const { uniqueCryptoAmount, findMatchingTransfer } = require('../src/crypto');
const { generateKeyPair, verifyLicense, licenseExpiry } = require('../src/license');
const { orderItem, licenseFor } = require('../src/billing');

function installHttps(router) {
  const original = https.request;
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
      const call = { method: options.method, hostname: options.hostname, path: options.path, headers: options.headers, body };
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
  return { restore: () => (https.request = original) };
}

describe('crypto checkout', () => {
  test('uniqueCryptoAmount skips six-decimal amounts already quoted to pending orders', () => {
    expect(uniqueCryptoAmount('49000.00', 83.2852, ['588.339826'], () => 0)).toBe('588.339827');
    expect(uniqueCryptoAmount('49000.00', 83.2852, ['589.329825', '588.339826'], () => 0.999999)).toBe('588.339827');
    const all = Array.from({ length: 990000 }, (_, i) => ((588339825 + i + 1) / 1e6).toFixed(6));
    expect(() => uniqueCryptoAmount('49000.00', 83.2852, all, () => 0)).toThrow('crypto_amount_exhausted');
  });

  test('findMatchingTransfer matches only the exact incoming transfer', () => {
    const transfer = { to: 'TADDR', type: 'Transfer', value: '588350000', transaction_id: 'tx1' };
    expect(findMatchingTransfer([transfer], 'TADDR', '588.35').transaction_id).toBe('tx1');
    expect(findMatchingTransfer([transfer], 'TOTHER', '588.35')).toBeNull();
    expect(findMatchingTransfer([{ ...transfer, value: '588360000' }], 'TADDR', '588.35')).toBeNull();
  });

  test('buy -> pay page -> crypto status -> license', async () => {
    const { privateKeyPem, publicKeyPem } = generateKeyPair();
    const env = {
      CRYPTO_USDT_ADDRESS: 'TADDR',
      YC_STATIC_KEY_ID: 'key-1',
      YC_STATIC_KEY_SECRET: 'secret-2',
      ORDERS_YDB_DOCAPI: 'https://docapi.test/base',
      LICENSE_PRIVATE_KEY: privateKeyPem,
      LICENSE_PRICE: '49000.00',
      LEAD_NOTIFY_FROM: 'noreply@fc.example',
      PUBLIC_BASE_URL: 'https://fc.example',
    };
    const saved = {};
    for (const key of Object.keys(env)) {
      saved[key] = process.env[key];
      process.env[key] = env[key];
    }

    const orders = new Map();
    let transfers = [];
    const postboxEmails = [];
    const fake = installHttps((call) => {
      if (call.hostname === 'www.cbr-xml-daily.ru') {
        return { status: 200, json: { Valute: { USD: { Value: 83.2852 } } } };
      }
      if (call.hostname === 'api.trongrid.io') {
        return { status: 200, json: { data: transfers } };
      }
      if (call.hostname === 'postbox.cloud.yandex.net') {
        postboxEmails.push(new URLSearchParams(call.body));
        return { status: 200, json: {} };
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
        if (target.endsWith('.Scan')) {
          return { status: 200, json: { Items: [...orders.values()] } };
        }
      }
      return { status: 404, json: {} };
    });

    const checkout = await handler({ httpMethod: 'GET', path: '/buy' });
    expect(checkout.body).toContain('Как правильно отправить USDT?');
    expect(checkout.body).toContain('Публичная форма принимает только USDT');

    const random = jest.spyOn(Math, 'random').mockReturnValue(0);
    try {
      const buyRes = await handler({
        httpMethod: 'POST',
        path: '/buy',
        body: JSON.stringify({ email: 'buyer@shop.ru' }),
      });
      expect(buyRes.statusCode).toBe(200);
      const buy = JSON.parse(buyRes.body);
      expect(buy.method).toBe('crypto');
      expect(buy.confirmation_url).toBe(`/pay?order=${buy.order}`);
      expect(Number(buy.amount_usdt)).toBeGreaterThan(588);

      const secondBuyRes = await handler({
        httpMethod: 'POST',
        path: '/buy',
        body: JSON.stringify({ email: 'second-buyer@shop.ru' }),
      });
      expect(secondBuyRes.statusCode).toBe(200);
      const secondBuy = JSON.parse(secondBuyRes.body);
      expect(secondBuy.amount_usdt).not.toBe(buy.amount_usdt);
      expect(secondBuy.amount_usdt).toBe('588.339827');

      const payRes = await handler({ httpMethod: 'GET', path: '/pay', queryStringParameters: { order: buy.order } });
      expect(payRes.statusCode).toBe(200);
      expect(payRes.body).toContain('TADDR');
      expect(payRes.body).toContain(buy.amount_usdt);
      expect(payRes.body).toContain('role="img" aria-label="QR-код адреса USDT TRC-20"');
      expect(payRes.body).toContain('<svg');
      expect(payRes.body).toContain('QR-код содержит адрес кошелька');
      expect(payRes.body).toContain('Перевод в другой сети не зачислится.');
      expect(payRes.body).toContain('id="copy-amount"');
      expect(payRes.body).toContain('Скопировать сумму');
      expect(payRes.body).toContain('function copyText');
      expect(payRes.body).toContain('copyText(amount, null,');
      expect(payRes.body).toContain(`var amount = ${JSON.stringify(buy.amount_usdt)};`);
      expect(payRes.body).toContain(`Заказ <code>${buy.order}</code>`);
      expect(payRes.body).toContain(`href="/license?order=${buy.order}"`);
      expect(payRes.body).toContain('Дробная часть суммы');
      expect(payRes.body).toContain('до 6 знаков после точки');
      expect(payRes.body).toContain('Отправьте одной транзакцией ровно указанную сумму.');
      expect(payRes.body).toContain('Комиссию сети оплатите сверх суммы');
      expect(payRes.body.indexOf('Комиссию сети оплатите сверх суммы')).toBeLessThan(
        payRes.body.indexOf('id="copy-amount"')
      );
      expect(payRes.body).not.toContain('идентификатор заказа');

      const pendingLicense = await handler({
        httpMethod: 'GET',
        path: '/license',
        queryStringParameters: { order: buy.order },
      });
      expect(pendingLicense.statusCode).toBe(200);
      expect(pendingLicense.body).toContain(`href="/pay?order=${buy.order}"`);
      expect(pendingLicense.body).toContain('/crypto/status?order=');

      const pending = await handler({ httpMethod: 'GET', path: '/crypto/status', queryStringParameters: { order: buy.order } });
      expect(JSON.parse(pending.body).status).toBe('pending');

      transfers = [
        {
          to: 'TADDR',
          type: 'Transfer',
          value: String(Math.round(Number(buy.amount_usdt) * 1e6)),
          transaction_id: 'tx-crypto-1',
          token_info: { address: 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t' },
        },
      ];
      const paid = await handler({ httpMethod: 'GET', path: '/crypto/status', queryStringParameters: { order: buy.order } });
      const paidBody = JSON.parse(paid.body);
      expect(paidBody.status).toBe('paid');
      const check = verifyLicense(paidBody.license, { publicKey: publicKeyPem });
      expect(check.valid).toBe(true);
      expect(check.payload.sub).toBe('buyer@shop.ru');
      expect(postboxEmails).toHaveLength(1);
      expect(postboxEmails[0].get('Destination.ToAddresses.member.1')).toBe('buyer@shop.ru');
      expect(postboxEmails[0].get('Message.Subject.Data')).toBe('Ключ FinContext MCP Pro');
      expect(postboxEmails[0].get('Message.Body.Text.Data')).toContain(paidBody.license);
      expect(postboxEmails[0].get('Message.Body.Text.Data')).toContain(
        `https://fc.example/license?order=${buy.order}`
      );
      const paidLicense = await handler({
        httpMethod: 'GET',
        path: '/license',
        queryStringParameters: { order: buy.order },
      });
      expect(paidLicense.body).toContain('id="client-config"');
      expect(paidLicense.body).toContain('https://YOUR_API_GATEWAY.apigw.yandexcloud.net/mcp');
      expect(paidLicense.body).not.toContain('https://fc.example/mcp');
      expect(paidLicense.body).toContain('terraform output -raw mcp_endpoint');

      const again = await handler({ httpMethod: 'GET', path: '/crypto/status', queryStringParameters: { order: buy.order } });
      expect(JSON.parse(again.body).license).toBe(paidBody.license);
      expect(postboxEmails).toHaveLength(1);

      orders.get(secondBuy.order).amount_usdt.S = buy.amount_usdt;
      transfers = [...transfers, { ...transfers[0], transaction_id: 'tx-crypto-2' }];
      const reused = await handler({
        httpMethod: 'GET',
        path: '/crypto/status',
        queryStringParameters: { order: secondBuy.order },
      });
      const reusedBody = JSON.parse(reused.body);
      expect(reusedBody.status).toBe('paid');
      const secondCheck = verifyLicense(reusedBody.license, { publicKey: publicKeyPem });
      expect(secondCheck.valid).toBe(true);
      expect(secondCheck.payload.sub).toBe('second-buyer@shop.ru');
      expect(postboxEmails).toHaveLength(2);
      expect(postboxEmails[1].get('Destination.ToAddresses.member.1')).toBe('second-buyer@shop.ru');

      const redirect = await handler({ httpMethod: 'GET', path: '/pay', queryStringParameters: { order: buy.order } });
      expect(redirect.statusCode).toBe(302);
      expect(redirect.headers['Cache-Control']).toBe('no-store');

      const monthlyRes = await handler({
        httpMethod: 'POST',
        path: '/buy',
        body: JSON.stringify({ email: 'monthly@shop.ru', plan: 'monthly' }),
      });
      expect(monthlyRes.statusCode).toBe(200);
      const monthly = JSON.parse(monthlyRes.body);
      expect(Number(monthly.amount_usdt)).toBeGreaterThan(70);
      expect(Number(monthly.amount_usdt)).toBeLessThan(72);
      expect(orders.get(monthly.order).plan.S).toBe('monthly');
      expect(orders.get(monthly.order).days.S).toBe('30');
      transfers = [
        {
          to: 'TADDR',
          type: 'Transfer',
          value: String(Math.round(Number(monthly.amount_usdt) * 1e6)),
          transaction_id: 'tx-crypto-monthly',
          token_info: { address: 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t' },
        },
      ];
      const monthlyStatus = await handler({
        httpMethod: 'GET',
        path: '/crypto/status',
        queryStringParameters: { order: monthly.order },
      });
      const monthlyPaid = JSON.parse(monthlyStatus.body);
      expect(monthlyPaid.status).toBe('paid');
      const monthlyCheck = verifyLicense(monthlyPaid.license, { publicKey: publicKeyPem });
      expect(monthlyCheck.valid).toBe(true);
      expect(monthlyCheck.payload.exp - monthlyCheck.payload.iat).toBe(30 * 86400);

      const trialRes = await handler({
        httpMethod: 'POST',
        path: '/buy',
        body: JSON.stringify({ email: 'trial@shop.ru', plan: 'trial' }),
      });
      expect(trialRes.statusCode).toBe(200);
      const trial = JSON.parse(trialRes.body);
      expect(Number(trial.amount_usdt)).toBeGreaterThan(22);
      expect(Number(trial.amount_usdt)).toBeLessThan(24);
      expect(orders.get(trial.order).amount.S).toBe('1900.00');
      expect(orders.get(trial.order).plan.S).toBe('trial');
      expect(orders.get(trial.order).days.S).toBe('14');
      transfers = [
        {
          to: 'TADDR',
          type: 'Transfer',
          value: String(Math.round(Number(trial.amount_usdt) * 1e6)),
          transaction_id: 'tx-crypto-trial',
          token_info: { address: 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t' },
        },
      ];
      const trialStatus = await handler({
        httpMethod: 'GET',
        path: '/crypto/status',
        queryStringParameters: { order: trial.order },
      });
      const trialPaid = JSON.parse(trialStatus.body);
      expect(trialPaid.status).toBe('paid');
      const trialCheck = verifyLicense(trialPaid.license, { publicKey: publicKeyPem });
      expect(trialCheck.valid).toBe(true);
      expect(trialCheck.payload.exp - trialCheck.payload.iat).toBe(14 * 86400);
    } finally {
      random.mockRestore();
      fake.restore();
      for (const key of Object.keys(env)) {
        if (saved[key] === undefined) delete process.env[key];
        else process.env[key] = saved[key];
      }
    }
  });

  test('USDT checkout accepts an empty contact email and still gives a pay link', async () => {
    const { privateKeyPem } = generateKeyPair();
    const env = {
      CRYPTO_USDT_ADDRESS: 'TADDR',
      YC_STATIC_KEY_ID: 'key-1',
      YC_STATIC_KEY_SECRET: 'secret-2',
      ORDERS_YDB_DOCAPI: 'https://docapi.test/base',
      LICENSE_PRIVATE_KEY: privateKeyPem,
      LICENSE_PRICE: '49000.00',
      LEAD_NOTIFY_FROM: 'noreply@example.test',
    };
    const saved = {};
    for (const key of Object.keys(env)) {
      saved[key] = process.env[key];
      process.env[key] = env[key];
    }
    for (const key of ['YOOKASSA_SHOP_ID', 'YOOKASSA_SECRET_KEY']) {
      saved[key] = process.env[key];
      delete process.env[key];
    }
    const orders = new Map();
    let transfers = [];
    const fake = installHttps((call) => {
      if (call.hostname === 'www.cbr-xml-daily.ru') {
        return { status: 200, json: { Valute: { USD: { Value: 83.2852 } } } };
      }
      if (call.hostname === 'api.trongrid.io') {
        return { status: 200, json: { data: transfers } };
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
        if (target.endsWith('.Scan')) {
          return { status: 200, json: { Items: [...orders.values()] } };
        }
      }
      return { status: 404, json: {} };
    });
    try {
      const res = await handler({
        httpMethod: 'POST',
        path: '/buy',
        body: JSON.stringify({ email: '', plan: 'monthly' }),
      });
      expect(res.statusCode).toBe(200);
      const buy = JSON.parse(res.body);
      expect(buy.method).toBe('crypto');
      expect(buy.confirmation_url).toBe(`/pay?order=${buy.order}`);
      const order = orders.get(buy.order);
      expect(order.email.S).toBe('');
      expect(order.plan.S).toBe('monthly');
      const pay = await handler({ httpMethod: 'GET', path: '/pay', queryStringParameters: { order: buy.order } });
      expect(pay.statusCode).toBe(200);
      expect(pay.body).toContain('TADDR');
      expect(pay.body).toContain(buy.amount_usdt);
      transfers = [
        {
          to: 'TADDR',
          type: 'Transfer',
          value: String(Math.round(Number(buy.amount_usdt) * 1e6)),
          transaction_id: 'tx-empty-email',
          token_info: { address: 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t' },
        },
      ];
      const status = await handler({
        httpMethod: 'GET',
        path: '/crypto/status',
        queryStringParameters: { order: buy.order },
      });
      expect(status.statusCode).toBe(200);
      const paid = JSON.parse(status.body);
      expect(paid.status).toBe('paid');
      expect(paid.license).toBeTruthy();
    } finally {
      fake.restore();
      for (const [key, value] of Object.entries(saved)) {
        if (value === undefined) delete process.env[key];
        else process.env[key] = value;
      }
    }
  });

  test('a single USDT transfer cannot pay two orders', async () => {
    const { privateKeyPem } = generateKeyPair();
    const env = {
      CRYPTO_USDT_ADDRESS: 'TADDR',
      YC_STATIC_KEY_ID: 'key-1',
      YC_STATIC_KEY_SECRET: 'secret-2',
      ORDERS_YDB_DOCAPI: 'https://docapi.test/base',
      LICENSE_PRIVATE_KEY: privateKeyPem,
      LICENSE_PRICE: '49000.00',
    };
    const saved = {};
    for (const key of Object.keys(env)) {
      saved[key] = process.env[key];
      process.env[key] = env[key];
    }
    const orders = new Map();
    let transfers = [];
    const fake = installHttps((call) => {
      if (call.hostname === 'www.cbr-xml-daily.ru') {
        return { status: 200, json: { Valute: { USD: { Value: 83.2852 } } } };
      }
      if (call.hostname === 'api.trongrid.io') {
        return { status: 200, json: { data: transfers } };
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
        if (target.endsWith('.Scan')) {
          return { status: 200, json: { Items: [...orders.values()] } };
        }
      }
      return { status: 404, json: {} };
    });
    const originalRandom = Math.random;
    Math.random = () => 0.5;
    try {
      const buyA = JSON.parse(
        (await handler({ httpMethod: 'POST', path: '/buy', body: JSON.stringify({ email: 'a@shop.ru' }) })).body
      );
      const buyB = JSON.parse(
        (await handler({ httpMethod: 'POST', path: '/buy', body: JSON.stringify({ email: 'b@shop.ru' }) })).body
      );
      expect(buyA.amount_usdt).not.toBe(buyB.amount_usdt);
      expect(buyA.order).not.toBe(buyB.order);
      orders.get(buyB.order).amount_usdt.S = buyA.amount_usdt;

      transfers = [
        {
          to: 'TADDR',
          type: 'Transfer',
          value: String(Math.round(Number(buyA.amount_usdt) * 1e6)),
          transaction_id: 'tx-shared',
          token_info: { address: 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t' },
        },
      ];
      const paidA = JSON.parse(
        (await handler({ httpMethod: 'GET', path: '/crypto/status', queryStringParameters: { order: buyA.order } })).body
      );
      expect(paidA.status).toBe('paid');
      const paidB = JSON.parse(
        (await handler({ httpMethod: 'GET', path: '/crypto/status', queryStringParameters: { order: buyB.order } })).body
      );
      expect(paidB.status).toBe('pending');
      expect(orders.get(buyB.order).status.S).toBe('pending');
      expect(orders.get(buyB.order).license.S).toBe('');
    } finally {
      Math.random = originalRandom;
      fake.restore();
      for (const key of Object.keys(env)) {
        if (saved[key] === undefined) delete process.env[key];
        else process.env[key] = saved[key];
      }
    }
  });

  test('timer trigger confirms a pending crypto order without a page hit', async () => {
    const { privateKeyPem, publicKeyPem } = generateKeyPair();
    const env = {
      CRYPTO_USDT_ADDRESS: 'TADDR',
      YC_STATIC_KEY_ID: 'key-1',
      YC_STATIC_KEY_SECRET: 'secret-2',
      ORDERS_YDB_DOCAPI: 'https://docapi.test/base',
      LICENSE_PRIVATE_KEY: privateKeyPem,
      LICENSE_PRICE: '49000.00',
      LEAD_NOTIFY_FROM: 'noreply@fc.example',
      PUBLIC_BASE_URL: 'https://fc.example',
    };
    const saved = {};
    for (const key of Object.keys(env)) {
      saved[key] = process.env[key];
      process.env[key] = env[key];
    }
    const orders = new Map();
    let transfers = [];
    let postboxUp = false;
    const postboxEmails = [];
    const fake = installHttps((call) => {
      if (call.hostname === 'www.cbr-xml-daily.ru') {
        return { status: 200, json: { Valute: { USD: { Value: 83.2852 } } } };
      }
      if (call.hostname === 'api.trongrid.io') {
        return { status: 200, json: { data: transfers } };
      }
      if (call.hostname === 'postbox.cloud.yandex.net') {
        postboxEmails.push(new URLSearchParams(call.body));
        return { status: postboxUp ? 200 : 500, json: {} };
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
        if (target.endsWith('.Scan')) {
          return { status: 200, json: { Items: [...orders.values()] } };
        }
      }
      return { status: 404, json: {} };
    });
    try {
      const buyRes = await handler({ httpMethod: 'POST', path: '/buy', body: JSON.stringify({ email: 'timer@shop.ru' }) });
      const buy = JSON.parse(buyRes.body);
      transfers = [
        {
          to: 'TADDR',
          type: 'Transfer',
          value: String(Math.round(Number(buy.amount_usdt) * 1e6)),
          transaction_id: 'tx-timer-1',
          token_info: { address: 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t' },
        },
      ];
      const tick = await handler({ messages: [{ details: { payload: '' } }] });
      expect(tick.statusCode).toBe(200);
      const item = orders.get(buy.order);
      expect(item.status.S).toBe('paid');
      expect(item.license_email_sent_at.S).toBe('');
      expect(postboxEmails.length).toBeGreaterThan(0);
      const check = verifyLicense(item.license.S, { publicKey: publicKeyPem });
      expect(check.valid).toBe(true);
      expect(check.payload.sub).toBe('timer@shop.ru');

      postboxUp = true;
      const retry = await handler({ messages: [{ details: { payload: '' } }] });
      expect(retry.statusCode).toBe(200);
      const sentItem = orders.get(buy.order);
      expect(sentItem.license_email_sent_at.S).toBeTruthy();
      let sentCalls = postboxEmails.length;
      expect(postboxEmails[sentCalls - 1].get('Message.Subject.Data')).toBe('Ключ FinContext MCP Pro');

      const paidLicense = await handler({
        httpMethod: 'GET',
        path: '/license',
        queryStringParameters: { order: buy.order },
      });
      expect(paidLicense.body).toContain('Ключ действует до');
      expect(paidLicense.body).not.toContain('г..');
      expect(postboxEmails).toHaveLength(sentCalls);

      sentItem.license_email_sent_at.S = '';
      await handler({ httpMethod: 'GET', path: '/license', queryStringParameters: { order: buy.order } });
      expect(postboxEmails).toHaveLength(sentCalls + 1);
      expect(orders.get(buy.order).license_email_sent_at.S).toBeTruthy();
      sentCalls = postboxEmails.length;

      await handler({ messages: [{ details: { payload: '' } }] });
      expect(postboxEmails).toHaveLength(sentCalls);

      const damaged = orders.get(buy.order);
      damaged.license.S = '';
      damaged.license_email_sent_at.S = '';
      const repairTick = await handler({ messages: [{ details: { payload: '' } }] });
      expect(repairTick.statusCode).toBe(200);
      expect(JSON.parse(repairTick.body).repaired).toBe(1);
      const repairedItem = orders.get(buy.order);
      expect(repairedItem.license.S).toBeTruthy();
      const repairedCheck = verifyLicense(repairedItem.license.S, { publicKey: publicKeyPem });
      expect(repairedCheck.valid).toBe(true);
      expect(repairedCheck.payload.sub).toBe('timer@shop.ru');
      expect(repairedItem.license_email_sent_at.S).toBeTruthy();
      expect(postboxEmails).toHaveLength(sentCalls + 1);
    } finally {
      fake.restore();
      for (const key of Object.keys(env)) {
        if (saved[key] === undefined) delete process.env[key];
        else process.env[key] = saved[key];
      }
    }
  });

  test('five-minute timer sends one renewal reminder and records the sent marker', async () => {
    const { privateKeyPem } = generateKeyPair();
    const env = {
      CRYPTO_USDT_ADDRESS: 'TADDR',
      YC_STATIC_KEY_ID: 'key-1',
      YC_STATIC_KEY_SECRET: 'secret-2',
      ORDERS_YDB_DOCAPI: 'https://docapi.test/base',
      LICENSE_PRIVATE_KEY: privateKeyPem,
      LICENSE_PRICE: '49000.00',
      LEAD_NOTIFY_FROM: 'noreply@fc.example',
      PUBLIC_BASE_URL: 'https://fc.example',
    };
    const saved = {};
    for (const key of Object.keys(env)) {
      saved[key] = process.env[key];
      process.env[key] = env[key];
    }
    const now = new Date();
    const order = {
      id: '11111111-2222-4333-8444-555555555555',
      email: 'renew@shop.ru',
      status: 'paid',
      payment_id: 'tx-old',
      license: licenseFor({ email: 'renew@shop.ru' }, { days: 10, privateKey: privateKeyPem }, now),
      created_at: now.toISOString(),
      paid_at: now.toISOString(),
      license_email_sent_at: now.toISOString(),
      renewal_of: '',
      amount: '49000.00',
      method: 'crypto',
      amount_usdt: '',
      renewal_reminder_sent_at: '',
    };
    const orders = new Map([[order.id, orderItem(order)]]);
    const postboxEmails = [];
    const fake = installHttps((call) => {
      if (call.hostname === 'postbox.cloud.yandex.net') {
        postboxEmails.push(new URLSearchParams(call.body));
        return { status: 200, json: {} };
      }
      if (call.hostname === 'docapi.test') {
        const body = JSON.parse(call.body);
        const target = String(call.headers['x-amz-target'] || '');
        if (target.endsWith('.PutItem')) {
          orders.set(body.Item.id.S, body.Item);
          return { status: 200, json: {} };
        }
        if (target.endsWith('.Scan')) {
          return { status: 200, json: { Items: [...orders.values()] } };
        }
      }
      return { status: 404, json: {} };
    });
    try {
      const first = await handler({ messages: [{ details: { payload: '' } }] });
      expect(first.statusCode).toBe(200);
      expect(JSON.parse(first.body).reminders).toBe(1);
      expect(postboxEmails).toHaveLength(1);
      expect(postboxEmails[0].get('Message.Subject.Data')).toBe('Продлите лицензию FinContext MCP Pro');
      expect(postboxEmails[0].get('Message.Body.Text.Data')).toContain(
        `https://fc.example/buy?renew=${order.id}&utm_source=license_renewal`
      );
      expect(orders.get(order.id).renewal_reminder_sent_at.S).toBeTruthy();

      const second = await handler({ messages: [{ details: { payload: '' } }] });
      expect(JSON.parse(second.body).reminders).toBe(0);
      expect(postboxEmails).toHaveLength(1);
    } finally {
      fake.restore();
      for (const key of Object.keys(env)) {
        if (saved[key] === undefined) delete process.env[key];
        else process.env[key] = saved[key];
      }
    }
  });

  test('six-decimal micro-unit amount survives pay page and crypto status matching', async () => {
    const { privateKeyPem, publicKeyPem } = generateKeyPair();
    const env = {
      CRYPTO_USDT_ADDRESS: 'TADDR',
      YC_STATIC_KEY_ID: 'key-1',
      YC_STATIC_KEY_SECRET: 'secret-2',
      ORDERS_YDB_DOCAPI: 'https://docapi.test/base',
      LICENSE_PRIVATE_KEY: privateKeyPem,
      LICENSE_PRICE: '49000.00',
    };
    const saved = {};
    for (const key of Object.keys(env)) {
      saved[key] = process.env[key];
      process.env[key] = env[key];
    }
    const orders = new Map();
    for (let i = 0; i < 99; i += 1) {
      const id = `quote-${i}`;
      const amountUsdt = ((58834 + i + 1) / 100).toFixed(2);
      orders.set(
        id,
        orderItem({
          id,
          email: 'quoted@shop.ru',
          status: 'pending',
          created_at: '2026-12-17T20:00:00.000Z',
          amount: '49000.00',
          method: 'crypto',
          amount_usdt: amountUsdt,
        })
      );
    }
    let transfers = [];
    const fake = installHttps((call) => {
      if (call.hostname === 'www.cbr-xml-daily.ru') {
        return { status: 200, json: { Valute: { USD: { Value: 83.2852 } } } };
      }
      if (call.hostname === 'api.trongrid.io') {
        return { status: 200, json: { data: transfers } };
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
        if (target.endsWith('.Scan')) {
          return { status: 200, json: { Items: [...orders.values()] } };
        }
      }
      return { status: 404, json: {} };
    });
    const originalRandom = Math.random;
    Math.random = () => 0;
    try {
      const res = await handler({
        httpMethod: 'POST',
        path: '/buy',
        body: JSON.stringify({ email: 'micro@shop.ru' }),
      });
      expect(res.statusCode).toBe(200);
      const buy = JSON.parse(res.body);
      expect(buy.method).toBe('crypto');
      expect(buy.amount_usdt).toBe('588.339826');
      expect(orders.get(buy.order).amount_usdt.S).toBe('588.339826');
      const pay = await handler({ httpMethod: 'GET', path: '/pay', queryStringParameters: { order: buy.order } });
      expect(pay.body).toContain('var amount = "588.339826";');
      transfers = [
        {
          to: 'TADDR',
          type: 'Transfer',
          value: '588339826',
          transaction_id: 'tx-micro-1',
          token_info: { address: 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t' },
        },
      ];
      const status = await handler({
        httpMethod: 'GET',
        path: '/crypto/status',
        queryStringParameters: { order: buy.order },
      });
      const statusBody = JSON.parse(status.body);
      expect(statusBody.status).toBe('paid');
      expect(verifyLicense(statusBody.license, { publicKey: publicKeyPem }).valid).toBe(true);
    } finally {
      Math.random = originalRandom;
      fake.restore();
      for (const key of Object.keys(env)) {
        if (saved[key] === undefined) delete process.env[key];
        else process.env[key] = saved[key];
      }
    }
  });

  test('early renewal extends a paid key expiry by a full term', async () => {
    const { privateKeyPem, publicKeyPem } = generateKeyPair();
    const env = {
      CRYPTO_USDT_ADDRESS: 'TADDR',
      YC_STATIC_KEY_ID: 'key-1',
      YC_STATIC_KEY_SECRET: 'secret-2',
      ORDERS_YDB_DOCAPI: 'https://docapi.test/base',
      LICENSE_PRIVATE_KEY: privateKeyPem,
      LICENSE_PRICE: '49000.00',
    };
    const saved = {};
    for (const key of Object.keys(env)) {
      saved[key] = process.env[key];
      process.env[key] = env[key];
    }
    const oldId = '11111111-1111-4111-8111-111111111111';
    const created = new Date();
    const oldLicense = licenseFor(
      { email: 'renew@shop.ru' },
      { days: 365, privateKey: privateKeyPem },
      created
    );
    const oldExpiry = licenseExpiry(oldLicense);
    const orders = new Map([
      [
        oldId,
        orderItem({
          id: oldId,
          email: 'renew@shop.ru',
          status: 'paid',
          created_at: created.toISOString(),
          paid_at: created.toISOString(),
          amount: '49000.00',
          method: 'crypto',
          amount_usdt: '588.35',
          payment_id: 'tx-old',
          license: oldLicense,
        }),
      ],
    ]);
    let transfers = [];
    const fake = installHttps((call) => {
      if (call.hostname === 'www.cbr-xml-daily.ru') {
        return { status: 200, json: { Valute: { USD: { Value: 83.2852 } } } };
      }
      if (call.hostname === 'api.trongrid.io') {
        return { status: 200, json: { data: transfers } };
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
        if (target.endsWith('.Scan')) {
          return { status: 200, json: { Items: [...orders.values()] } };
        }
      }
      return { status: 404, json: {} };
    });
    try {
      const renewalPage = await handler({
        httpMethod: 'GET',
        path: '/buy',
        queryStringParameters: { renew: oldId },
      });
      expect(renewalPage.body).toContain(`id="renewal" value="${oldId}"`);
      const malformed = await handler({
        httpMethod: 'POST',
        path: '/buy',
        body: JSON.stringify({ email: 'renew@shop.ru', renewal_of: 'not-an-order' }),
      });
      expect(malformed.statusCode).toBe(400);
      expect(JSON.parse(malformed.body).error).toBe('invalid_renewal');
      const missing = await handler({
        httpMethod: 'POST',
        path: '/buy',
        body: JSON.stringify({
          email: 'renew@shop.ru',
          renewal_of: '22222222-2222-4222-8222-222222222222',
        }),
      });
      expect(missing.statusCode).toBe(400);
      expect(JSON.parse(missing.body).error).toBe('invalid_renewal');
      const res = await handler({
        httpMethod: 'POST',
        path: '/buy',
        body: JSON.stringify({ email: 'renew@shop.ru', renewal_of: oldId }),
      });
      expect(res.statusCode).toBe(200);
      const buy = JSON.parse(res.body);
      expect(orders.get(buy.order).renewal_of.S).toBe(oldId);
      expect(orders.get(buy.order).license.S).toBe('');
      transfers = [
        {
          to: 'TADDR',
          type: 'Transfer',
          value: String(Math.round(Number(buy.amount_usdt) * 1e6)),
          transaction_id: 'tx-renew-1',
          token_info: { address: 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t' },
        },
      ];
      const status = await handler({
        httpMethod: 'GET',
        path: '/crypto/status',
        queryStringParameters: { order: buy.order },
      });
      const statusBody = JSON.parse(status.body);
      expect(statusBody.status).toBe('paid');
      const check = verifyLicense(statusBody.license, { publicKey: publicKeyPem });
      expect(check.valid).toBe(true);
      expect(check.payload.exp).toBe(Math.floor(oldExpiry.getTime() / 1000) + 365 * 86400);

      const monthlyPage = await handler({
        httpMethod: 'GET',
        path: '/buy',
        queryStringParameters: { renew: buy.order, plan: 'monthly' },
      });
      expect(monthlyPage.body).toContain('id="plan" value="monthly"');
      const monthlyRes = await handler({
        httpMethod: 'POST',
        path: '/buy',
        body: JSON.stringify({ email: 'renew@shop.ru', renewal_of: buy.order, plan: 'monthly' }),
      });
      expect(monthlyRes.statusCode).toBe(200);
      const monthly = JSON.parse(monthlyRes.body);
      expect(orders.get(monthly.order).renewal_of.S).toBe(buy.order);
      expect(orders.get(monthly.order).plan.S).toBe('monthly');
      expect(orders.get(monthly.order).days.S).toBe('30');
      expect(Number(monthly.amount_usdt)).toBeGreaterThan(70);
      expect(Number(monthly.amount_usdt)).toBeLessThan(72);
      transfers = [
        {
          to: 'TADDR',
          type: 'Transfer',
          value: String(Math.round(Number(monthly.amount_usdt) * 1e6)),
          transaction_id: 'tx-renew-monthly',
          token_info: { address: 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t' },
        },
      ];
      const monthlyStatus = await handler({
        httpMethod: 'GET',
        path: '/crypto/status',
        queryStringParameters: { order: monthly.order },
      });
      const monthlyPaid = JSON.parse(monthlyStatus.body);
      expect(monthlyPaid.status).toBe('paid');
      const monthlyCheck = verifyLicense(monthlyPaid.license, { publicKey: publicKeyPem });
      expect(monthlyCheck.valid).toBe(true);
      expect(monthlyCheck.payload.exp).toBe(
        Math.floor(licenseExpiry(statusBody.license).getTime() / 1000) + 30 * 86400
      );
      const againRes = await handler({
        httpMethod: 'POST',
        path: '/buy',
        body: JSON.stringify({ email: 'renew@shop.ru', renewal_of: oldId }),
      });
      expect(againRes.statusCode).toBe(200);
      const again = JSON.parse(againRes.body);
      expect(orders.get(again.order).renewal_of.S).toBe(oldId);
      transfers = [
        {
          to: 'TADDR',
          type: 'Transfer',
          value: String(Math.round(Number(again.amount_usdt) * 1e6)),
          transaction_id: 'tx-renew-old-again',
          token_info: { address: 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t' },
        },
      ];
      const againStatus = await handler({
        httpMethod: 'GET',
        path: '/crypto/status',
        queryStringParameters: { order: again.order },
      });
      const againPaid = JSON.parse(againStatus.body);
      expect(againPaid.status).toBe('paid');
      const againCheck = verifyLicense(againPaid.license, { publicKey: publicKeyPem });
      expect(againCheck.valid).toBe(true);
      expect(againCheck.payload.exp).toBe(monthlyCheck.payload.exp + 365 * 86400);
    } finally {
      fake.restore();
      for (const key of Object.keys(env)) {
        if (saved[key] === undefined) delete process.env[key];
        else process.env[key] = saved[key];
      }
    }
  });

  test('an in-flight duplicate confirmation cannot extend one renewal twice', async () => {
    const { privateKeyPem, publicKeyPem } = generateKeyPair();
    const env = {
      CRYPTO_USDT_ADDRESS: 'TADDR',
      YC_STATIC_KEY_ID: 'key-1',
      YC_STATIC_KEY_SECRET: 'secret-2',
      ORDERS_YDB_DOCAPI: 'https://docapi.test/base',
      LICENSE_PRIVATE_KEY: privateKeyPem,
      LICENSE_PRICE: '49000.00',
    };
    const saved = {};
    for (const key of Object.keys(env)) {
      saved[key] = process.env[key];
      process.env[key] = env[key];
    }
    const oldId = '33333333-3333-4333-8333-333333333333';
    const created = new Date();
    const oldLicense = licenseFor(
      { email: 'renew@shop.ru' },
      { days: 365, privateKey: privateKeyPem },
      created
    );
    const oldExpirySec = Math.floor(licenseExpiry(oldLicense).getTime() / 1000);
    const orders = new Map([
      [
        oldId,
        orderItem({
          id: oldId,
          email: 'renew@shop.ru',
          status: 'paid',
          created_at: created.toISOString(),
          paid_at: created.toISOString(),
          amount: '49000.00',
          method: 'crypto',
          amount_usdt: '588.35',
          payment_id: 'tx-old-concurrent',
          license: oldLicense,
        }),
      ],
    ]);
    let transfers = [];
    let staleItem = null;
    const fake = installHttps((call) => {
      if (call.hostname === 'www.cbr-xml-daily.ru') {
        return { status: 200, json: { Valute: { USD: { Value: 83.2852 } } } };
      }
      if (call.hostname === 'api.trongrid.io') {
        return { status: 200, json: { data: transfers } };
      }
      if (call.hostname === 'docapi.test') {
        const body = JSON.parse(call.body);
        const target = String(call.headers['x-amz-target'] || '');
        if (target.endsWith('.PutItem')) {
          orders.set(body.Item.id.S, body.Item);
          return { status: 200, json: {} };
        }
        if (target.endsWith('.GetItem')) {
          if (staleItem && staleItem.id.S === body.Key.id.S) {
            const item = staleItem;
            staleItem = null;
            return { status: 200, json: { Item: item } };
          }
          const item = orders.get(body.Key.id.S);
          return { status: 200, json: item ? { Item: item } : {} };
        }
        if (target.endsWith('.Scan')) {
          return { status: 200, json: { Items: [...orders.values()] } };
        }
      }
      return { status: 404, json: {} };
    });
    try {
      const buyRes = await handler({
        httpMethod: 'POST',
        path: '/buy',
        body: JSON.stringify({ email: 'renew@shop.ru', renewal_of: oldId }),
      });
      expect(buyRes.statusCode).toBe(200);
      const buy = JSON.parse(buyRes.body);
      const pendingSnapshot = JSON.parse(JSON.stringify(orders.get(buy.order)));
      transfers = [
        {
          to: 'TADDR',
          type: 'Transfer',
          value: String(Math.round(Number(buy.amount_usdt) * 1e6)),
          transaction_id: 'tx-renew-concurrent',
          token_info: { address: 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t' },
        },
      ];
      const first = await handler({
        httpMethod: 'GET',
        path: '/crypto/status',
        queryStringParameters: { order: buy.order },
      });
      const firstBody = JSON.parse(first.body);
      expect(firstBody.status).toBe('paid');
      const firstCheck = verifyLicense(firstBody.license, { publicKey: publicKeyPem });
      expect(firstCheck.valid).toBe(true);
      expect(firstCheck.payload.exp).toBe(oldExpirySec + 365 * 86400);

      staleItem = pendingSnapshot;
      const second = await handler({
        httpMethod: 'GET',
        path: '/crypto/status',
        queryStringParameters: { order: buy.order },
      });
      const secondBody = JSON.parse(second.body);
      expect(secondBody.status).toBe('paid');
      const secondCheck = verifyLicense(secondBody.license, { publicKey: publicKeyPem });
      expect(secondCheck.valid).toBe(true);
      expect(secondCheck.payload.exp).toBe(firstCheck.payload.exp);

      orders.get(buy.order).license.S = '';
      const licensePage = await handler({
        httpMethod: 'GET',
        path: '/license',
        queryStringParameters: { order: buy.order },
      });
      expect(licensePage.statusCode).toBe(200);
      expect(licensePage.body).toContain('Оплата получена');
      const recovered = JSON.parse(
        (
          await handler({
            httpMethod: 'GET',
            path: '/crypto/status',
            queryStringParameters: { order: buy.order },
          })
        ).body
      );
      const recoveredCheck = verifyLicense(recovered.license, { publicKey: publicKeyPem });
      expect(recoveredCheck.valid).toBe(true);
      expect(recoveredCheck.payload.exp).toBe(firstCheck.payload.exp);
    } finally {
      fake.restore();
      for (const key of Object.keys(env)) {
        if (saved[key] === undefined) delete process.env[key];
        else process.env[key] = saved[key];
      }
    }
  });

  test('two concurrent paid renewals from the same order keep both terms', async () => {
    const { privateKeyPem, publicKeyPem } = generateKeyPair();
    const env = {
      CRYPTO_USDT_ADDRESS: 'TADDR',
      YC_STATIC_KEY_ID: 'key-1',
      YC_STATIC_KEY_SECRET: 'secret-2',
      ORDERS_YDB_DOCAPI: 'https://docapi.test/base',
      LICENSE_PRIVATE_KEY: privateKeyPem,
      LICENSE_PRICE: '49000.00',
    };
    const saved = {};
    for (const key of Object.keys(env)) {
      saved[key] = process.env[key];
      process.env[key] = env[key];
    }
    const oldId = '44444444-4444-4444-8444-444444444444';
    const created = new Date();
    const oldLicense = licenseFor(
      { email: 'renew@shop.ru' },
      { days: 365, privateKey: privateKeyPem },
      created
    );
    const oldExpirySec = Math.floor(licenseExpiry(oldLicense).getTime() / 1000);
    const orders = new Map([
      [
        oldId,
        orderItem({
          id: oldId,
          email: 'renew@shop.ru',
          status: 'paid',
          created_at: created.toISOString(),
          paid_at: created.toISOString(),
          amount: '49000.00',
          method: 'crypto',
          amount_usdt: '588.35',
          payment_id: 'tx-old-concurrent-renewals',
          license: oldLicense,
        }),
      ],
    ]);
    let transfers = [];
    const fake = installHttps((call) => {
      if (call.hostname === 'www.cbr-xml-daily.ru') {
        return { status: 200, json: { Valute: { USD: { Value: 83.2852 } } } };
      }
      if (call.hostname === 'api.trongrid.io') {
        return { status: 200, json: { data: transfers } };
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
        if (target.endsWith('.Scan')) {
          return { status: 200, json: { Items: [...orders.values()] } };
        }
      }
      return { status: 404, json: {} };
    });
    try {
      const firstRes = await handler({
        httpMethod: 'POST',
        path: '/buy',
        body: JSON.stringify({ email: 'renew@shop.ru', renewal_of: oldId }),
      });
      const secondRes = await handler({
        httpMethod: 'POST',
        path: '/buy',
        body: JSON.stringify({ email: 'renew@shop.ru', renewal_of: oldId }),
      });
      expect(firstRes.statusCode).toBe(200);
      expect(secondRes.statusCode).toBe(200);
      const first = JSON.parse(firstRes.body);
      const second = JSON.parse(secondRes.body);
      expect(first.amount_usdt).not.toBe(second.amount_usdt);
      transfers = [first, second].map((buy, index) => ({
        to: 'TADDR',
        type: 'Transfer',
        value: String(Math.round(Number(buy.amount_usdt) * 1e6)),
        transaction_id: 'tx-concurrent-renewal-' + index,
        token_info: { address: 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t' },
      }));
      const responses = await Promise.all(
        [first, second].map((buy) =>
          handler({
            httpMethod: 'GET',
            path: '/crypto/status',
            queryStringParameters: { order: buy.order },
          })
        )
      );
      const expiries = responses.map((res) => {
        const body = JSON.parse(res.body);
        expect(body.status).toBe('paid');
        const check = verifyLicense(body.license, { publicKey: publicKeyPem });
        expect(check.valid).toBe(true);
        return check.payload.exp;
      });
      expect(Math.max(...expiries)).toBe(oldExpirySec + 2 * 365 * 86400);
    } finally {
      fake.restore();
      for (const key of Object.keys(env)) {
        if (saved[key] === undefined) delete process.env[key];
        else process.env[key] = saved[key];
      }
    }
  });
});
