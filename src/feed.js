'use strict';

const { publicBaseUrl } = require('./buy-page');
const { cashgapPage } = require('./cashgap-page');
const { reconcilePage } = require('./reconcile-page');
const { connectPage } = require('./connect-page');
const { tochkaPage } = require('./tochka-page');
const { moyskladPage } = require('./moysklad-page');
const { aboutPage } = require('./about-page');
const { promptsPage } = require('./prompts-page');

const FEED_HUB_URL = 'https://pubsubhubbub.appspot.com/';

const FEED_ARTICLES = [
  { path: '/about', render: aboutPage, published: '2026-12-18', modified: '2026-12-19' },
  { path: '/prompts', render: promptsPage, published: '2026-12-18', modified: '2026-12-19' },
  { path: '/reconcile', render: reconcilePage, published: '2026-12-18', modified: '2026-12-19' },
  { path: '/connect', render: connectPage, published: '2026-12-18', modified: '2026-12-18' },
  { path: '/tochka', render: tochkaPage, published: '2026-12-18', modified: '2026-12-21' },
  { path: '/moysklad', render: moyskladPage, published: '2026-12-18', modified: '2026-12-21' },
  { path: '/cashgap', render: cashgapPage, published: '2026-12-17', modified: '2026-12-19' },
];

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function pageDetails(html) {
  const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '';
  const description = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  return { title, description };
}

function feedXml() {
  const base = publicBaseUrl();
  const items = FEED_ARTICLES.map((article) => {
    const details = pageDetails(article.render());
    const url = `${base}${article.path}`;
    const pubDate = new Date(`${article.published}T00:00:00.000Z`).toUTCString();
    return `<item>
<title>${escapeXml(details.title)}</title>
<link>${escapeXml(url)}</link>
<guid isPermaLink="true">${escapeXml(url)}</guid>
<pubDate>${pubDate}</pubDate>
<description>${escapeXml(details.description)}</description>
</item>`;
  }).join('\n');
  const lastBuildDate = new Date(
    `${FEED_ARTICLES.map((article) => article.modified || article.published).sort().at(-1)}T00:00:00.000Z`
  ).toUTCString();
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>FinContext MCP — руководства</title>
<link>${escapeXml(`${base}/`)}</link>
<atom:link href="${escapeXml(`${base}/feed.xml`)}" rel="self" type="application/rss+xml" />
<atom:link href="${FEED_HUB_URL}" rel="hub" />
<description>Руководства FinContext MCP: кассовый разрыв, сверка выписки и подключение к Точке и МойСклад.</description>
<language>ru-RU</language>
<lastBuildDate>${lastBuildDate}</lastBuildDate>
${items}
</channel>
</rss>
`;
}

module.exports = { feedXml, FEED_ARTICLES, escapeXml };
