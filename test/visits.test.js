'use strict';

const { handler } = require('../functions/mcp/index');
const { parseVisitPayload, normalizeVisit, summarize, visitorId, ydbRequest } = require('../src/visits');

const ROWS = [
  { day: '2026-12-17', visitor: 'v1', event: 'page', source: 'habr', path: '/' },
  { day: '2026-12-17', visitor: 'v2', event: 'page', source: 'habr', path: '/' },
  { day: '2026-12-17', visitor: 'v1', event: 'page', source: 'tg', path: '/buy' },
  { day: '2026-12-17', visitor: 'v1', event: 'lead' },
  { day: '2026-12-16', visitor: 'v3', event: 'page', source: '', path: '/' },
];

function post(body, extra = {}) {
  return {
    httpMethod: 'POST',
    path: '/t',
    headers: { 'Content-Type': 'text/plain' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
    ...extra,
  };
}

describe('visit counter', () => {
  test('normalizeVisit clamps fields and defaults the event', () => {
    const now = new Date('2026-12-17T10:00:00.000Z');
    const visit = normalizeVisit(
      { v: 'abc-DEF_12345', t: '', p: '/', s: 'x'.repeat(200), r: 'https://habr.com/x' },
      now
    );
    expect(visit.day).toBe('2026-12-17');
    expect(visit.event).toBe('page');
    expect(visit.source).toHaveLength(60);
    expect(visit.visitor).toBe('abc-DEF_12345');
    expect(visit.id).toBeTruthy();
  });

  test('visitorId rejects markup and short ids', () => {
    expect(visitorId('ok-id-12345')).toBe('ok-id-12345');
    expect(visitorId('<script>')).toBe('');
    expect(visitorId('short')).toBe('');
  });

  test('parseVisitPayload rejects malformed, empty and non-event beacons', () => {
    expect(parseVisitPayload('{not json')).toBeNull();
    expect(parseVisitPayload('')).toBeNull();
    expect(parseVisitPayload('{}')).toBeNull();
    expect(parseVisitPayload('[]')).toBeNull();
    expect(parseVisitPayload('null')).toBeNull();
    expect(parseVisitPayload(JSON.stringify({ v: 'abc-DEF_12345', s: 'x' }))).toBeNull();
    expect(parseVisitPayload(JSON.stringify({ t: 'page', p: '/', v: 'abc-DEF_12345' }))).toEqual({
      t: 'page',
      p: '/',
      v: 'abc-DEF_12345',
    });
    expect(parseVisitPayload(JSON.stringify({ t: 'buy_submit', v: 'abc-DEF_12345' }))).toEqual({
      t: 'buy_submit',
      v: 'abc-DEF_12345',
    });
  });

  test('summarize counts pageviews, uniques and events', () => {
    const out = summarize(ROWS, { from: '2026-12-01', to: '2026-12-31' });
    expect(out.uniques).toBe(3);
    expect(out.pageviews).toBe(4);
    expect(out.events).toEqual({ page: 4, lead: 1 });
    expect(out.days).toEqual([
      { day: '2026-12-16', uniques: 1, pageviews: 1 },
      { day: '2026-12-17', uniques: 2, pageviews: 3 },
    ]);
    expect(out.sources[0]).toEqual({ source: 'habr', uniques: 2, pageviews: 2 });
    expect(out.sources).toContainEqual({ source: '(direct)', uniques: 1, pageviews: 1 });
    expect(out.paths).toEqual([
      { path: '/', uniques: 3, pageviews: 3 },
      { path: '/buy', uniques: 1, pageviews: 1 },
    ]);
  });

  test('summarize filters by day range', () => {
    const out = summarize(ROWS, { from: '2026-12-17', to: '2026-12-17' });
    expect(out.uniques).toBe(2);
    expect(out.pageviews).toBe(3);
  });

  test('ydbRequest returns a signed body', () => {
    const req = ydbRequest(
      { endpoint: 'https://example.com/x', region: 'ru-central1', keyId: 'k', secret: 's' },
      'Scan',
      { TableName: 'visits' },
      new Date('2026-12-17T10:00:00.000Z')
    );
    expect(req.body).toContain('"TableName":"visits"');
    expect(req.headers.authorization).toMatch(/^AWS4-HMAC-SHA256/);
  });

  test('POST /t answers 204 without a YDB configuration', async () => {
    const res = await handler(post({ t: 'page', p: '/', v: 'abc-DEF_12345' }));
    expect(res.statusCode).toBe(204);
  });

  test('POST /t ignores an unparsable body', async () => {
    const res = await handler(post('{not json'));
    expect(res.statusCode).toBe(204);
  });

  test('GET /tracker.js and /audit/tracker.js serve the counter script', async () => {
    for (const path of ['/tracker.js', '/audit/tracker.js']) {
      const res = await handler({ httpMethod: 'GET', path });
      expect(res.statusCode).toBe(200);
      expect(res.headers['Content-Type']).toMatch(/javascript/);
      expect(res.body).toContain('aproxTrack');
    }
  });

  test('GET /stats without a configured token is 404', async () => {
    const prev = process.env.VISITS_TOKEN;
    delete process.env.VISITS_TOKEN;
    const res = await handler({ httpMethod: 'GET', path: '/stats' });
    expect(res.statusCode).toBe(404);
    if (prev !== undefined) process.env.VISITS_TOKEN = prev;
  });

  test('GET /stats requires the matching token', async () => {
    const prev = process.env.VISITS_TOKEN;
    process.env.VISITS_TOKEN = 'secret-token';
    const denied = await handler({
      httpMethod: 'GET',
      path: '/stats',
      queryStringParameters: { token: 'wrong' },
    });
    expect(denied.statusCode).toBe(403);
    const allowed = await handler({
      httpMethod: 'GET',
      path: '/stats',
      queryStringParameters: { token: 'secret-token' },
    });
    expect(allowed.statusCode).toBe(503);
    if (prev === undefined) delete process.env.VISITS_TOKEN;
    else process.env.VISITS_TOKEN = prev;
  });
});
