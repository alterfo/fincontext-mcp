'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = path.join(__dirname, '..');

test('the MCP bundle includes its QR runtime dependency', () => {
  execFileSync(process.execPath, [path.join(root, 'scripts', 'package-functions.js')]);
  const zip = fs.readFileSync(path.join(root, 'infra', 'build', 'mcp.zip')).toString('latin1');
  expect(zip).toContain('node_modules/qrcode-generator/package.json');
  expect(zip).toContain('node_modules/qrcode-generator/dist/qrcode.js');
  expect(zip).not.toContain('src/landing.js');
});
