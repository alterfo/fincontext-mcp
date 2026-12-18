'use strict';

const { handler } = require('../functions/mcp/index');

describe('unknown GET pages', () => {
  test('return a helpful noindex HTML page with working offers and guides', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/old-guide-link' });
    expect(res.statusCode).toBe(404);
    expect(res.headers['Content-Type']).toContain('text/html');
    expect(res.headers['Cache-Control']).toBe('no-store');
    expect(res.body).toContain('Страница не найдена');
    expect(res.body).toContain('noindex, nofollow');
    for (const href of ['/', '/calculator', '/demo', '/buy?plan=monthly', '/cashgap', '/reconcile', '/support']) {
      expect(res.body).toContain(`href="${href}"`);
    }
    expect(res.body).not.toContain('/tracker.js');
  });

  test('do not turn a missing support token into an HTML page', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/support/tickets' });
    expect(res.headers['Content-Type']).toContain('application/json');
    expect(JSON.parse(res.body)).toEqual({ error: 'not_found' });
  });
});
