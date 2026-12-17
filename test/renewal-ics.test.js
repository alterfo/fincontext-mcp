'use strict';

const { renewalIcs } = require('../src/renewal-ics');

describe('license renewal calendar reminder', () => {
  const input = {
    orderId: 'ord-123',
    expiresAt: '2099-12-17T20:40:00.000Z',
    renewalUrl: 'https://example.test/buy?renew=ord-123&utm_source=license_renewal',
    now: Date.parse('2026-12-17T22:00:00.000Z'),
  };

  test('creates a 30-minute calendar event seven days before expiry', () => {
    const ics = renewalIcs(input);
    expect(ics).toMatch(/^BEGIN:VCALENDAR\r\n/);
    expect(ics.endsWith('END:VCALENDAR\r\n')).toBe(true);
    expect(ics).toContain('VERSION:2.0');
    expect(ics).toContain('UID:ord-123@fincontext-mcp');
    expect(ics).toContain('DTSTAMP:20261217T220000Z');
    expect(ics).toContain('DTSTART:20991210T070000Z');
    expect(ics).toContain('DTEND:20991210T073000Z');
  });

  test('keeps every folded line within the iCalendar octet limit', () => {
    const ics = renewalIcs(input);
    for (const line of ics.split('\r\n')) {
      expect(Buffer.byteLength(line, 'utf8')).toBeLessThanOrEqual(75);
    }
    const unfolded = ics.replace(/\r\n[ \t]/g, '');
    expect(unfolded).toContain('SUMMARY:Продлить лицензию FinContext MCP Pro');
    expect(unfolded).toContain('Лицензия действует до 2099-12-17');
    expect(unfolded).toContain('URL:https://example.test/buy?renew=ord-123&utm_source=license_renewal');
  });

  test('does not create a reminder for an expired or too-near expiry', () => {
    expect(renewalIcs({ ...input, expiresAt: '2000-01-01T00:00:00.000Z' })).toBeNull();
    expect(renewalIcs({ ...input, expiresAt: '2026-12-20T20:40:00.000Z' })).toBeNull();
    expect(renewalIcs({ ...input, expiresAt: '' })).toBeNull();
    expect(renewalIcs({ ...input, renewalUrl: '' })).toBeNull();
  });
});
