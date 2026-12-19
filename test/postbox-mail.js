'use strict';

function decodePostboxCall(call) {
  const payload = JSON.parse(call.body);
  const raw = Buffer.from(payload.Content.Raw.Data, 'base64').toString('utf8');
  const split = raw.indexOf('\r\n\r\n');
  const headers = raw.slice(0, split);
  const text = Buffer.from(raw.slice(split + 4).replace(/\s+/g, ''), 'base64').toString('utf8');
  const match = headers.match(/^Subject: =\?UTF-8\?B\?([^?]+)\?=/m);
  return {
    payload,
    headers,
    text,
    subject: match ? Buffer.from(match[1], 'base64').toString('utf8') : '',
  };
}

module.exports = { decodePostboxCall };
