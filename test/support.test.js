'use strict';

const { handler } = require('../functions/mcp/index');
const { normalizeTicket, ticketItem, supportConfig } = require('../src/support');
const { decodeItems } = require('../src/visits');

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
});
