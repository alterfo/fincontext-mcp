'use strict';

const DAY_MS = 86400000;

function icsTime(date) {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function escapeText(value) {
  return String(value)
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

function foldLine(line) {
  let out = '';
  let current = '';
  let bytes = 0;
  let limit = 75;
  for (const char of line) {
    const size = Buffer.byteLength(char, 'utf8');
    if (bytes + size > limit) {
      out += `${current}\r\n `;
      current = char;
      bytes = size;
      limit = 74;
    } else {
      current += char;
      bytes += size;
    }
  }
  return out + current;
}

function renewalIcs(input = {}) {
  const expiryMs = Date.parse(input.expiresAt || '');
  if (Number.isNaN(expiryMs)) return null;
  if (!input.renewalUrl) return null;
  const now = Number.isFinite(input.now) ? input.now : Date.now();
  const start = new Date(expiryMs - 7 * DAY_MS);
  start.setUTCHours(7, 0, 0, 0);
  if (start.getTime() <= now) return null;
  const end = new Date(start.getTime() + 30 * 60000);
  const order = String(input.orderId || '').replace(/[^A-Za-z0-9-]/g, '') || 'license';
  const expiryDate = new Date(expiryMs).toISOString().slice(0, 10);
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//FinContext MCP//License renewal//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${order}@fincontext-mcp`,
    `DTSTAMP:${icsTime(new Date(now))}`,
    `DTSTART:${icsTime(start)}`,
    `DTEND:${icsTime(end)}`,
    'SUMMARY:Продлить лицензию FinContext MCP Pro',
    `DESCRIPTION:${escapeText(`Лицензия действует до ${expiryDate}. Продлите её по ссылке из события.`)}`,
    `URL:${input.renewalUrl}`,
    'TRANSP:TRANSPARENT',
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return `${lines.map(foldLine).join('\r\n')}\r\n`;
}

module.exports = { renewalIcs, icsTime, foldLine, escapeText };
