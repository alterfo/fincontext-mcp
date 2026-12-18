'use strict';

const { aboutPage } = require('../src/about-page');
const { promptsPage } = require('../src/prompts-page');
const { tochkaPage } = require('../src/tochka-page');
const { cashgapPage } = require('../src/cashgap-page');
const { reconcilePage } = require('../src/reconcile-page');
const { moyskladPage } = require('../src/moysklad-page');
const { connectPage } = require('../src/connect-page');
const { privacyPage } = require('../src/privacy-page');
const { supportPage } = require('../src/support-page');
const { notFoundPage } = require('../src/not-found-page');

const pricedPages = [
  ['about', aboutPage, 'about'],
  ['prompts', promptsPage, 'prompts'],
  ['tochka', tochkaPage, 'tochka'],
  ['cashgap', cashgapPage, 'cashgap'],
  ['reconcile', reconcilePage, 'reconcile'],
  ['moysklad', moyskladPage, 'moysklad'],
  ['connect', connectPage, 'connect'],
];

describe('paid-plan purchase links on organic pages', () => {
  test.each(pricedPages)('%s shows trial, then the 30-day link, before annual', (_name, render, suffix) => {
    const html = render();
    const trial = html.indexOf(`data-track="cta_buy_trial_${suffix}"`);
    const monthly = html.indexOf(`data-track="cta_buy_monthly_${suffix}"`);
    const annual = html.indexOf(`data-track="cta_buy_${suffix}"`);
    expect(trial).toBeGreaterThan(-1);
    expect(monthly).toBeGreaterThan(-1);
    expect(annual).toBeGreaterThan(-1);
    expect(trial).toBeLessThan(monthly);
    expect(monthly).toBeLessThan(annual);
  });

  test.each([
    ['privacy', privacyPage, 'cta_buy_privacy'],
    ['support', supportPage, 'cta_buy_support'],
    ['not found', notFoundPage, 'not_found_buy'],
  ])('%s selects the monthly plan from its fallback purchase link', (_name, render, track) => {
    expect(render()).toContain(`href="/buy?plan=monthly" data-track="${track}"`);
  });
});
