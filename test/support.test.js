'use strict';

const https = require('https');
const { EventEmitter } = require('events');
const { Readable } = require('stream');
const { handler } = require('../functions/mcp/index');
const { normalizeTicket, ticketItem, supportConfig } = require('../src/support');
const { supportTicketPage } = require('../src/support-page');
const { decodeItems } = require('../src/visits');
const { decodePostboxCall } = require('./postbox-mail');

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
      const out = router({ headers: options.headers, body }) || { status: 404, json: {} };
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

describe('support tickets', () => {
  test('normalizeTicket builds a new ticket', () => {
    const now = new Date('2026-12-17T10:00:00.000Z');
    const ticket = normalizeTicket({ email: ' Buyer@Shop.RU ', message: '  ключ не работает  ' }, now);
    expect(ticket.id).toMatch(/[0-9a-f-]{36}/);
    expect(ticket.email).toBe('buyer@shop.ru');
    expect(ticket.message).toBe('ключ не работает');
    expect(ticket.status).toBe('new');
    expect(ticket.created_at).toBe(now.toISOString());
  });

  test('ticketItem round-trips through decodeItems', () => {
    const ticket = normalizeTicket({ email: 'buyer@shop.ru', message: 'ключ не работает' });
    expect(decodeItems([ticketItem(ticket)])[0]).toEqual(ticket);
  });

  test('supportConfig honours SUPPORT_TABLE', () => {
    expect(supportConfig({}).table).toBe('tickets');
    expect(supportConfig({ SUPPORT_TABLE: 'my_tickets' }).table).toBe('my_tickets');
  });

  test('GET /support serves the form', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/support' });
    expect(res.statusCode).toBe(200);
    expect(res.headers['Content-Type']).toContain('text/html');
    expect(res.body).toContain('supportForm');
    expect(res.body).toContain('<label for="email">Email для связи</label>');
    expect(res.body).toContain('Оставьте email для связи.');
    expect(res.body).not.toContain('Email для ответа');
    expect(res.body).not.toContain('Укажите email для ответа');
    expect(res.body).toContain("link.href = '/support?ticket=' + encodeURIComponent(data.id)");
    expect(res.body).toContain("link.textContent = 'Открыть обращение'");
    expect(res.body).toContain("localStorage.getItem('fincontext_last_ticket')");
    expect(res.body).toContain("localStorage.setItem('fincontext_last_ticket', data.id)");
    expect(res.body).toContain('<p id="savedTicketWrap" class="fine" hidden>');
    expect(res.body).toContain('data-track="support_ticket_resume"');
  });

  test('GET /support?topic=usdt prefills the USDT payment help request', async () => {
    const res = await handler({
      httpMethod: 'GET',
      path: '/support',
      queryStringParameters: { topic: 'usdt' },
    });
    expect(res.statusCode).toBe(200);
    expect(res.body).toContain('>Не получается оплатить лицензию в USDT. Что именно не получается: </textarea>');
    expect(res.body).toContain('Опишите, что не получается при оплате в USDT');
    const normal = await handler({ httpMethod: 'GET', path: '/support' });
    expect(normal.body).not.toContain('Не получается оплатить лицензию в USDT.');
  });

  test('GET /support?topic=presale prefills a question before purchase', async () => {
    const res = await handler({
      httpMethod: 'GET',
      path: '/support',
      queryStringParameters: { topic: 'presale' },
    });
    expect(res.statusCode).toBe(200);
    expect(res.body).toContain('>Вопрос до покупки: </textarea>');
    expect(res.body).toContain('Подскажем, хватит ли Pro до покупки.');
    expect(res.body).toContain('два счёта в Точке и МойСклад');
    const normal = await handler({ httpMethod: 'GET', path: '/support' });
    expect(normal.body).not.toContain('Вопрос до покупки: ');
  });

  test('POST /support validates the email and the message', async () => {
    const badEmail = await handler({
      httpMethod: 'POST',
      path: '/support',
      body: JSON.stringify({ email: 'nope', message: 'ключ не работает' }),
    });
    expect(badEmail.statusCode).toBe(400);
    const short = await handler({
      httpMethod: 'POST',
      path: '/support',
      body: JSON.stringify({ email: 'buyer@shop.ru', message: 'help' }),
    });
    expect(short.statusCode).toBe(400);
  });

  test('POST /support without YDB config answers 503', async () => {
    const res = await handler({
      httpMethod: 'POST',
      path: '/support',
      body: JSON.stringify({ email: 'buyer@shop.ru', message: 'ключ не работает после оплаты' }),
    });
    expect(res.statusCode).toBe(503);
  });

  test('POST /support stores the ticket and emails the configured owner', async () => {
    const env = {
      YC_STATIC_KEY_ID: 'key-1',
      YC_STATIC_KEY_SECRET: 'secret-2',
      SUPPORT_YDB_DOCAPI: 'https://docapi.test/base',
      SUPPORT_TABLE: 'tickets',
      LEAD_NOTIFY_FROM: 'hello@fincontext.test',
      LEAD_NOTIFY_TO: 'owner@example.test',
      POSTBOX_ENDPOINT: 'https://postbox.test',
      PUBLIC_BASE_URL: 'https://fincontext.test',
    };
    const saved = {};
    for (const key of Object.keys(env)) {
      saved[key] = process.env[key];
      process.env[key] = env[key];
    }
    const calls = [];
    const fake = installHttps((call) => {
      calls.push(call);
      if (call.headers['x-amz-target'] === 'DynamoDB_20120810.PutItem') return { status: 200, json: {} };
      if (JSON.parse(call.body).Content?.Raw) return { status: 200, json: {} };
      return { status: 500, json: { unexpected: true } };
    });
    try {
      const res = await handler({
        httpMethod: 'POST',
        path: '/support',
        body: JSON.stringify({ email: 'buyer@shop.ru', message: 'Не проходит оплата по пробному тарифу.' }),
      });
      expect(res.statusCode).toBe(200);
      const payload = JSON.parse(res.body);
      expect(payload.ok).toBe(true);
      expect(payload.id).toMatch(/[0-9a-f-]{36}/);
      expect(calls).toHaveLength(2);
      expect(JSON.parse(calls[0].body).Item.email.S).toBe('buyer@shop.ru');
      const email = decodePostboxCall(calls[1]);
      expect(email.payload.FromEmailAddress).toBe(env.LEAD_NOTIFY_FROM);
      expect(email.payload.Destination.ToAddresses[0]).toBe(env.LEAD_NOTIFY_TO);
      expect(email.subject).toBe('Новое обращение в поддержку: buyer@shop.ru');
      const text = email.text;
      expect(text).toContain(`Номер: ${payload.id}`);
      expect(text).toContain('Не проходит оплата по пробному тарифу.');
      expect(text).toContain(`https://fincontext.test/support?ticket=${payload.id}`);
    } finally {
      fake.restore();
      for (const key of Object.keys(env)) {
        if (saved[key] === undefined) delete process.env[key];
        else process.env[key] = saved[key];
      }
    }
  });

  test('POST /support still succeeds when the owner notification fails', async () => {
    const env = {
      YC_STATIC_KEY_ID: 'key-1',
      YC_STATIC_KEY_SECRET: 'secret-2',
      SUPPORT_YDB_DOCAPI: 'https://docapi.test/base',
      LEAD_NOTIFY_FROM: 'hello@fincontext.test',
      LEAD_NOTIFY_TO: 'owner@example.test',
      POSTBOX_ENDPOINT: 'https://postbox.test',
    };
    const saved = {};
    for (const key of Object.keys(env)) {
      saved[key] = process.env[key];
      process.env[key] = env[key];
    }
    const fake = installHttps((call) => {
      if (call.headers['x-amz-target'] === 'DynamoDB_20120810.PutItem') return { status: 200, json: {} };
      return { status: 500, json: {} };
    });
    const log = jest.spyOn(console, 'log').mockImplementation(() => {});
    try {
      const res = await handler({
        httpMethod: 'POST',
        path: '/support',
        body: JSON.stringify({ email: 'buyer@shop.ru', message: 'Не проходит оплата по пробному тарифу.' }),
      });
      expect(res.statusCode).toBe(200);
      expect(JSON.parse(res.body).ok).toBe(true);
      expect(log.mock.calls.flat().join(' ')).toContain('[SUPPORT_NOTIFY] failed');
    } finally {
      log.mockRestore();
      fake.restore();
      for (const key of Object.keys(env)) {
        if (saved[key] === undefined) delete process.env[key];
        else process.env[key] = saved[key];
      }
    }
  });

  test('POST /support/tickets requires the admin token', async () => {
    const prev = process.env.VISITS_TOKEN;
    delete process.env.VISITS_TOKEN;
    try {
      const res = await handler({ httpMethod: 'POST', path: '/support/tickets', body: '{}' });
      expect(res.statusCode).toBe(404);
    } finally {
      if (prev === undefined) delete process.env.VISITS_TOKEN;
      else process.env.VISITS_TOKEN = prev;
    }
  });

  test('GET /support/tickets is 404 without a token and 403 with a wrong token', async () => {
    const prev = process.env.VISITS_TOKEN;
    delete process.env.VISITS_TOKEN;
    try {
      expect((await handler({ httpMethod: 'GET', path: '/support/tickets' })).statusCode).toBe(404);
      process.env.VISITS_TOKEN = 'secret-token';
      const wrong = await handler({
        httpMethod: 'GET',
        path: '/support/tickets',
        queryStringParameters: { token: 'bad' },
      });
      expect(wrong.statusCode).toBe(403);
    } finally {
      if (prev === undefined) delete process.env.VISITS_TOKEN;
      else process.env.VISITS_TOKEN = prev;
    }
  });

  test('GET /support?ticket= shows only that ticket answer and no email', async () => {
    const id = '11111111-1111-4111-8111-111111111111';
    const ticket = {
      ...normalizeTicket({ email: 'buyer@shop.ru', message: 'Не получается оплатить.' }, new Date('2026-12-18T10:00:00.000Z')),
      id,
      status: 'answered',
      answer: 'Ответ <важный> & проверенный',
      answered_at: '2026-12-18T11:00:00.000Z',
    };
    const env = {
      YC_STATIC_KEY_ID: 'key-1',
      YC_STATIC_KEY_SECRET: 'secret-2',
      SUPPORT_YDB_DOCAPI: 'https://docapi.test/base',
      SUPPORT_TABLE: 'tickets',
    };
    const saved = {};
    for (const key of Object.keys(env)) {
      saved[key] = process.env[key];
      process.env[key] = env[key];
    }
    const fake = installHttps((call) => {
      expect(call.headers['x-amz-target']).toContain('DynamoDB_20120810.GetItem');
      expect(JSON.parse(call.body)).toEqual({ TableName: 'tickets', Key: { id: { S: id } } });
      return { status: 200, json: { Item: ticketItem(ticket) } };
    });
    try {
      const res = await handler({
        httpMethod: 'GET',
        path: '/support',
        queryStringParameters: { ticket: id },
      });
      expect(res.statusCode).toBe(200);
      expect(res.headers['Cache-Control']).toBe('no-store');
      expect(res.headers['Referrer-Policy']).toBe('no-referrer');
      expect(res.headers['X-Robots-Tag']).toBe('noindex, nofollow');
      expect(res.body).toContain('Обращение в поддержку');
      expect(res.body).toContain('Ответ готов');
      expect(res.body).toContain('Не получается оплатить.');
      expect(res.body).toContain('Ответ &lt;важный&gt; &amp; проверенный');
      expect(res.body).not.toContain('Ответ <важный>');
      expect(res.body).not.toContain('buyer@shop.ru');
      expect(res.body).not.toContain('supportForm');
      expect(res.body).not.toContain('http-equiv="refresh"');
    } finally {
      fake.restore();
      for (const key of Object.keys(env)) {
        if (saved[key] === undefined) delete process.env[key];
        else process.env[key] = saved[key];
      }
    }
  });

  test('an unanswered ticket page checks itself after 30 seconds without a tracker', () => {
    const html = supportTicketPage({
      id: '33333333-3333-4333-8333-333333333333',
      email: 'buyer@shop.ru',
      message: 'Не получается оплатить.',
      status: 'new',
      answer: '',
    });
    expect(html).toContain('<meta http-equiv="refresh" content="30">');
    expect(html).toContain('Она сама проверит его через 30 секунд.');
    expect(html).toContain('Ожидает ответа');
    expect(html).not.toContain('buyer@shop.ru');
    expect(html).not.toContain('<script');
    expect(html).not.toContain('supportForm');
  });

  test('GET /support?ticket= returns a private 404 for an unknown or malformed id', async () => {
    const malformed = await handler({
      httpMethod: 'GET',
      path: '/support',
      queryStringParameters: { ticket: 'not-an-id' },
    });
    expect(malformed.statusCode).toBe(404);
    expect(malformed.body).toContain('Обращение не найдено');
    expect(malformed.headers['Referrer-Policy']).toBe('no-referrer');

    const id = '22222222-2222-4222-8222-222222222222';
    const env = {
      YC_STATIC_KEY_ID: 'key-1',
      YC_STATIC_KEY_SECRET: 'secret-2',
      SUPPORT_YDB_DOCAPI: 'https://docapi.test/base',
    };
    const saved = {};
    for (const key of Object.keys(env)) {
      saved[key] = process.env[key];
      process.env[key] = env[key];
    }
    const fake = installHttps(() => ({ status: 200, json: {} }));
    try {
      const res = await handler({
        httpMethod: 'GET',
        path: '/support',
        queryStringParameters: { ticket: id },
      });
      expect(res.statusCode).toBe(404);
      expect(res.body).toContain('Обращение не найдено');
      expect(res.body).not.toContain('supportForm');
    } finally {
      fake.restore();
      for (const key of Object.keys(env)) {
        if (saved[key] === undefined) delete process.env[key];
        else process.env[key] = saved[key];
      }
    }
  });
});
