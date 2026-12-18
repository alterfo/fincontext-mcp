'use strict';

const fs = require('fs');
const path = require('path');
const { handler } = require('../functions/mcp/index');

const ROOT = path.join(__dirname, '..');
const LANDING = path.join(ROOT, 'landing-pdmm');
const BUNDLE = path.join(ROOT, 'functions', 'mcp', 'pdmm-assets');

function read(dir, name) {
  return fs.readFileSync(path.join(dir, name), 'utf8');
}

function listFiles(dir, prefix = '') {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = path.join(prefix, entry.name);
    if (entry.isDirectory()) out.push(...listFiles(path.join(dir, entry.name), rel));
    else out.push(rel);
  }
  return out.sort();
}

describe('Audit PDMM landing — design system', () => {
  const html = read(LANDING, 'index.html');
  const css = read(LANDING, 'styles.css');
  const tokens = read(LANDING, 'tokens.css');
  const components = read(LANDING, 'components.css');
  const fontCss = read(LANDING, 'fonts.css');

  test('uses the pdmm accent and dark theme on the document root', () => {
    expect(html).toContain('data-accent="pdmm"');
    expect(html).toContain('data-theme="dark"');
  });

  test('links the design tokens and self-hosted fonts, not Google Fonts', () => {
    for (const href of ['/audit/tokens.css', '/audit/fonts.css', '/audit/components.css', '/audit/styles.css']) {
      expect(html).toContain(`href="${href}"`);
    }
    expect(html).not.toContain('fonts.googleapis.com');
    expect(html).not.toContain('fonts.gstatic.com');
    expect(html).not.toMatch(/\bInter\b/);
    expect(html).not.toContain('style="');
  });

  test('vendored tokens include the pdmm accent', () => {
    expect(tokens).toContain('[data-accent="pdmm"]');
    expect(tokens).toContain('[data-theme="dark"]');
  });

  test('page uses the shared component layer', () => {
    for (const name of ['ds-eyebrow', 'ds-lead', 'ds-btn', 'ds-card', 'ds-tag', 'ds-icon-tile', 'ds-field', 'ds-label', 'ds-input', 'ds-notice']) {
      expect(html).toContain(name);
      expect(components).toContain(`.${name}`);
    }
    expect(css).not.toMatch(/\.(btn|eyebrow|lead|field|form-msg|tag|ico)\b/);
  });

  test('stylesheets carry no raw colour literals', () => {
    for (const source of [css, components]) {
      expect(source.match(/#[0-9a-f]{3,8}\b|\brgba?\(|\bhsla?\(|\boklch\(/i)).toBeNull();
    }
  });

  test('every custom property used in the stylesheets is defined', () => {
    const defined = new Set();
    for (const source of [tokens, css, components]) {
      for (const m of source.matchAll(/(--[a-z0-9-]+)\s*:/gi)) defined.add(m[1]);
    }
    const used = new Set([css, components].flatMap((source) => [...source.matchAll(/var\((--[a-z0-9-]+)/gi)].map((m) => m[1])));
    expect([...used].filter((name) => !defined.has(name))).toEqual([]);
  });

  test('typography consumes the design-system font families', () => {
    expect(css).toContain('font-family: var(--font-body)');
    expect(css).toContain('font-family: var(--font-display)');
    expect(css).toContain('font-family: var(--font-mono)');
  });

  test('every font face points at a vendored woff2 file', () => {
    const urls = [...fontCss.matchAll(/url\(([^)]+)\)/g)].map((m) => m[1].replace(/['"]/g, ''));
    expect(urls.length).toBeGreaterThan(0);
    for (const url of urls) {
      expect(fs.existsSync(path.join(LANDING, url))).toBe(true);
      expect(fs.statSync(path.join(LANDING, url)).size).toBeGreaterThan(0);
    }
  });

  test('the function bundle is an exact copy of the landing source', () => {
    const sourceFiles = listFiles(LANDING);
    expect(listFiles(BUNDLE)).toEqual(sourceFiles);
    for (const rel of sourceFiles) {
      expect(fs.readFileSync(path.join(BUNDLE, rel))).toEqual(fs.readFileSync(path.join(LANDING, rel)));
    }
  });

  test('long audit CTAs are allowed to wrap on 320px screens', () => {
    expect(css).toContain('@media (max-width: 340px) {');
    expect(css).toContain('.hero-actions .ds-btn, .cta-side .ds-btn { white-space: normal; max-width: 100%; }');
  });
});

describe('Audit PDMM landing — served design assets', () => {
  const components = read(LANDING, 'components.css');

  test('the page links the tokens and fonts', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/audit' });
    expect(res.statusCode).toBe(200);
    expect(res.body).toContain('/audit/tokens.css');
    expect(res.body).toContain('/audit/fonts.css');
    expect(res.body).toContain('/audit/components.css');
  });

  test('serves tokens.css and fonts.css as stylesheets', async () => {
    const tokens = await handler({ httpMethod: 'GET', path: '/audit/tokens.css' });
    expect(tokens.statusCode).toBe(200);
    expect(tokens.headers['Content-Type']).toMatch(/text\/css/);
    expect(tokens.body).toContain('--accent');

    const fonts = await handler({ httpMethod: 'GET', path: '/audit/fonts.css' });
    expect(fonts.statusCode).toBe(200);
    expect(fonts.headers['Content-Type']).toMatch(/text\/css/);
    expect(fonts.body).toContain("font-family: 'Onest'");
  });

  test('serves components.css from the vendored component layer', async () => {
    const res = await handler({ httpMethod: 'GET', path: '/audit/components.css' });
    expect(res.statusCode).toBe(200);
    expect(res.headers['Content-Type']).toMatch(/text\/css/);
    expect(res.body).toBe(components);
  });

  test('serves woff2 fonts as base64 binary', async () => {
    const name = 'onest-normal-var-latin.woff2';
    const res = await handler({ httpMethod: 'GET', path: `/audit/fonts/${name}` });
    expect(res.statusCode).toBe(200);
    expect(res.headers['Content-Type']).toBe('font/woff2');
    expect(res.isBase64Encoded).toBe(true);
    const body = Buffer.from(res.body, 'base64');
    expect(body.subarray(0, 4).toString()).toBe('wOF2');
    expect(body).toEqual(fs.readFileSync(path.join(LANDING, 'fonts', name)));
  });
});
