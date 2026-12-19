'use strict';

const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const { SERVER_INFO } = require('../src/mcp');

describe('MCP registry manifest', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'server.json'), 'utf8'));

  test('public remote points to the frozen demo, not the empty production MCP', () => {
    expect(manifest.remotes).toHaveLength(1);
    expect(new URL(manifest.remotes[0].url).pathname).toBe('/demo/mcp');
    expect(new URL(manifest.remotes[0].url).pathname).not.toBe('/mcp');
    expect(manifest.description).toContain('frozen demo');
    expect(manifest.description).toContain('14-day Pro trial');
    expect(manifest.description).toContain('1 900 ₽');
    expect(manifest.description.length).toBeLessThanOrEqual(100);
  });

  test('README describes the published 0.1.3 record as the frozen demo endpoint', () => {
    const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
    expect(readme).toContain('Опубликованная запись 0.1.3 указывает на публичный `/demo/mcp` с замороженными данными');
    expect(readme).not.toContain('Опубликованная запись 0.1.1 ещё указывает');
    expect(readme).toContain('[v0.1.3](https://github.com/alterfo/fincontext-mcp/tree/v0.1.3)');
    expect(readme).not.toContain('Релиз [v0.1.1]');
  });

  test('runtime, package and registry manifest versions match', () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
    expect(manifest.version).toBe(pkg.version);
    expect(SERVER_INFO.version).toBe(pkg.version);
  });

  test('tag-triggered registry publishing uses GitHub OIDC, not a stored token', () => {
    const workflow = fs.readFileSync(path.join(root, '.github/workflows/publish-mcp.yml'), 'utf8');
    expect(workflow).toContain("tags: ['v*']");
    expect(workflow).toContain('id-token: write');
    expect(workflow).toContain('./mcp-publisher login github-oidc');
    expect(workflow).toContain('./mcp-publisher publish --skip-existing server.json');
    expect(workflow).toContain('deprecate_versions:');
    expect(workflow).toContain('./mcp-publisher status --status deprecated');
  });

  test('README discloses the cash-gap forecast assumptions', () => {
    const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
    expect(readme).toContain('Доступные кредитные линии и другое финансирование, которое ещё не выбрано, в прогноз не входят.');
    expect(readme).toContain('включая резервный: иначе разрыв завышается');
  });
});

describe('Gemini CLI extension manifest', () => {
  test('points at the frozen demo endpoint, not the empty production MCP', () => {
    const manifest = JSON.parse(fs.readFileSync(path.join(root, 'gemini-extension.json'), 'utf8'));
    const url = new URL(manifest.mcpServers.fincontext.httpUrl);
    expect(url.pathname).toBe('/demo/mcp');
    expect(url.pathname).not.toBe('/mcp');
    expect(manifest.description).toContain('frozen data');
  });
});

describe('other public demo manifests', () => {
  test.each([
    ['.mcp.json', (manifest) => manifest.mcpServers.fincontext.url],
    ['mcp.json', (manifest) => manifest.mcpServers.fincontext.url],
    ['lhm.plugin.json', (manifest) => manifest.cloudEndpoint],
  ])('%s advertises the frozen demo endpoint', (file, getUrl) => {
    const manifest = JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
    const url = new URL(getUrl(manifest));
    expect(url.pathname).toBe('/demo/mcp');
    expect(url.pathname).not.toBe('/mcp');
  });

  test('the shipped skill uses the demo endpoint and tells agents its data is frozen', () => {
    const skill = fs.readFileSync(path.join(root, 'skills/fincontext-cash-control/SKILL.md'), 'utf8');
    expect(skill).toContain('fincontext.oleg-sidorkin.ru/demo/mcp');
    expect(skill).not.toContain('fincontext.oleg-sidorkin.ru/mcp');
    expect(skill).toContain('demo: true');
    expect(skill).toContain('frozen sample data');
  });

  test.each([
    ['package.json', 'homepage'],
    ['plugin.json', 'homepage'],
    ['lhm.plugin.json', 'homepage'],
    ['server.json', 'websiteUrl'],
  ])('%s points at the live product site', (file, field) => {
    const manifest = JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
    expect(new URL(manifest[field]).href).toBe('https://fincontext.oleg-sidorkin.ru/');
  });
});
