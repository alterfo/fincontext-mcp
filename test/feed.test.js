'use strict';

const { handler } = require('../functions/mcp/index');
const { feedXml, FEED_ARTICLES, escapeXml } = require('../src/feed');

function decodeXml(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&gt;/g, '>')
    .replace(/&lt;/g, '<');
}

describe('guide RSS feed', () => {
  const originalBase = process.env.PUBLIC_BASE_URL;

  beforeEach(() => {
    process.env.PUBLIC_BASE_URL = 'https://shop.example';
  });

  afterAll(() => {
    if (originalBase === undefined) delete process.env.PUBLIC_BASE_URL;
    else process.env.PUBLIC_BASE_URL = originalBase;
  });

  test('serves a validly shaped RSS document for seven resources with current page metadata', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/feed.xml' });
    expect(res.statusCode).toBe(200);
    expect(res.headers['Content-Type']).toBe('application/rss+xml; charset=utf-8');
    expect(res.body.startsWith('<?xml version="1.0" encoding="UTF-8"?>\n')).toBe(true);
    expect(res.body).toContain('<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">');
    expect(res.body).toContain('<atom:link href="https://shop.example/feed.xml" rel="self" type="application/rss+xml" />');
    expect(res.body).toContain('<atom:link href="https://pubsubhubbub.appspot.com/" rel="hub" />');
    expect(res.body).toContain('<lastBuildDate>Mon, 21 Dec 2026 00:00:00 GMT</lastBuildDate>');
    const items = [...res.body.matchAll(/<item>\n([\s\S]*?)\n<\/item>/g)].map((match) => match[1]);
    expect(items).toHaveLength(7);
    expect(items).toHaveLength(FEED_ARTICLES.length);
    for (let index = 0; index < items.length; index += 1) {
      const article = FEED_ARTICLES[index];
      const item = items[index];
      const page = await handler({ httpMethod: 'GET', path: article.path });
      const title = decodeXml(item.match(/<title>([\s\S]*?)<\/title>/)[1]);
      const description = decodeXml(item.match(/<description>([\s\S]*?)<\/description>/)[1]);
      const link = decodeXml(item.match(/<link>([\s\S]*?)<\/link>/)[1]);
      expect(title).toBe(page.body.match(/<title>([\s\S]*?)<\/title>/)[1]);
      expect(description).toBe(page.body.match(/<meta name="description" content="([^"]*)"/)[1]);
      expect(link).toBe(`https://shop.example${article.path}`);
      expect(item).toContain(`<guid isPermaLink="true">${link}</guid>`);
      expect(item).toContain('<pubDate>');
      expect(Date.parse(item.match(/<pubDate>(.*?)<\/pubDate>/)[1])).toBe(Date.parse(`${article.published}T00:00:00.000Z`));
      if (article.modified) expect(page.body).toContain(`"dateModified":"${article.modified}"`);
      else expect(page.body).not.toContain('"dateModified"');
    }
    const dates = FEED_ARTICLES.map((article) => article.published);
    expect(dates).toEqual([...dates].sort().reverse());
    expect(new Set(FEED_ARTICLES.map((article) => article.path)).size).toBe(FEED_ARTICLES.length);
  });

  test.each([
    '/',
    '/demo',
    '/buy',
    '/support',
    '/calculator',
    '/cashgap',
    '/reconcile',
    '/connect',
    '/tochka',
    '/moysklad',
    '/about',
    '/prompts',
    '/privacy',
  ])('%s advertises the feed once from its head', async (path) => {
    const res = await handler({ httpMethod: 'GET', path });
    expect(res.statusCode).toBe(200);
    const links = [...res.body.matchAll(/<link rel="alternate" type="application\/rss\+xml"[^>]*>/g)].map(
      (match) => match[0]
    );
    expect(links).toHaveLength(1);
    expect(links[0]).toContain('title="FinContext MCP — руководства"');
    const canonical = res.body.match(/<link rel="canonical" href="([^"]+)"/)[1];
    expect(links[0]).toContain(`href="${new URL('/feed.xml', canonical).href}"`);
    expect(res.body.indexOf(links[0])).toBeLessThan(res.body.indexOf('</head>'));
  });

  test('XML escaping handles text and the feed builder is deterministic', () => {
    expect(escapeXml('A & B <tag> "x" \'y\'')).toBe('A &amp; B &lt;tag&gt; &quot;x&quot; &apos;y&apos;');
    expect(feedXml()).toBe(feedXml());
  });
});
