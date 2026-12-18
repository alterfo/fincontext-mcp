'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { buyPage, licensePage } = require('../src/buy-page');
const { payPage } = require('../src/pay-page');
const { calculatorPage } = require('../src/calculator-page');
const { cashgapPage } = require('../src/cashgap-page');
const { supportPage } = require('../src/support-page');
const { privacyPage } = require('../src/privacy-page');
const { demoPage } = require('../src/demo-page');

const TRACKER = fs.readFileSync(path.join(__dirname, '..', 'src', 'tracker-client.js'), 'utf8');

function storage() {
  const values = new Map();
  return {
    getItem: (key) => (values.has(key) ? values.get(key) : null),
    setItem: (key, value) => values.set(key, String(value)),
  };
}

function runTracker({ search, referrer, pathname, sessionStorage }) {
  const events = [];
  class FakeBlob {
    constructor(parts) {
      this.text = parts.join('');
    }
  }
  const context = {
    window: {
      crypto: { getRandomValues: (bytes) => bytes.fill(1) },
      localStorage: storage(),
      sessionStorage,
      location: { search, pathname, hostname: 'fc.example' },
    },
    document: { referrer, addEventListener: () => {} },
    navigator: {
      sendBeacon: (_url, blob) => {
        events.push(JSON.parse(blob.text));
        return true;
      },
    },
    URL,
    URLSearchParams,
    Blob: FakeBlob,
  };
  vm.runInNewContext(TRACKER, context);
  return events;
}

describe('analytics coverage', () => {
  test('every server-rendered funnel page loads the first-party tracker', () => {
    const pages = [
      buyPage('49000.00'),
      licensePage({ status: 'paid', license: 'abc.def' }),
      licensePage({ status: 'pending', orderId: 'ord-1' }),
      payPage({ id: 'ord-1', amount_usdt: '500.00' }, { address: 'T-address' }),
      calculatorPage(),
      cashgapPage(),
      supportPage(),
      privacyPage(),
      demoPage(),
    ];
    for (const html of pages) expect(html).toContain('<script src="/tracker.js"></script>');
  });

  test('the original source survives navigation to a same-site funnel page', () => {
    const sessionStorage = storage();
    const landed = runTracker({
      search: '',
      referrer: 'https://habr.com/ru/articles/1121634/',
      pathname: '/',
      sessionStorage,
    });
    expect(landed[0]).toMatchObject({ t: 'page', p: '/', s: 'habr.com' });

    const checkout = runTracker({
      search: '',
      referrer: 'https://fc.example/',
      pathname: '/buy',
      sessionStorage,
    });
    expect(checkout[0]).toMatchObject({ t: 'page', p: '/buy', s: 'habr.com' });
  });

  test('every funnel link on every public content page carries a click event', async () => {
    const { handler } = require('../functions/mcp/index');
    for (const pagePath of ['/', '/about', '/demo', '/calculator', '/cashgap', '/reconcile', '/connect', '/tochka', '/moysklad', '/buy', '/support', '/prompts', '/privacy']) {
      const res = await handler({ httpMethod: 'GET', path: pagePath });
      const anchors = [...res.body.matchAll(/<a\b[^>]*>/g)].map((m) => m[0]);
      const funnel = anchors.filter((a) =>
        /href="\/(buy|demo|calculator|connect|tochka|moysklad|support|privacy)(?:[?#][^"]*)?"/.test(a)
      );
      expect(funnel.length).toBeGreaterThan(0);
      for (const anchor of funnel) expect(anchor).toContain('data-track="');
    }
  });
});
