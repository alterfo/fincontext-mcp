'use strict';

const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');

describe('MCP registry manifest', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'server.json'), 'utf8'));

  test('public remote points to the frozen demo, not the empty production MCP', () => {
    expect(manifest.remotes).toHaveLength(1);
    expect(new URL(manifest.remotes[0].url).pathname).toBe('/demo/mcp');
    expect(new URL(manifest.remotes[0].url).pathname).not.toBe('/mcp');
    expect(manifest.description).toContain('frozen demo');
  });

  test('README warns that the published 0.1.1 record still names the empty endpoint', () => {
    const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
    expect(readme).toContain('Опубликованная запись 0.1.1 ещё указывает на публичный `/mcp`');
    expect(readme).toContain('Для демо используйте `/demo/mcp`');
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
    expect(skill).toContain('kocrdvxt.apigw.yandexcloud.net/demo/mcp');
    expect(skill).not.toContain('kocrdvxt.apigw.yandexcloud.net/mcp');
    expect(skill).toContain('demo: true');
    expect(skill).toContain('frozen sample data');
  });
});
