'use strict';

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const buildDir = path.join(root, 'infra', 'build');

function packageFunction(name) {
  const stage = path.join(buildDir, `stage-${name}`);
  fs.rmSync(stage, { recursive: true, force: true });
  fs.mkdirSync(stage, { recursive: true });

  fs.cpSync(path.join(root, 'src'), path.join(stage, 'src'), { recursive: true });

  let extraDirs = 'src';
  if (name === 'mcp') {
    for (const dir of ['pdmm-assets', 'aprox-assets']) {
      const src = path.join(root, 'functions', name, dir);
      if (fs.existsSync(src)) {
        fs.cpSync(src, path.join(stage, dir), { recursive: true });
        extraDirs += ` ${dir}`;
      }
    }
    const qrStage = path.join(stage, 'node_modules', 'qrcode-generator');
    fs.mkdirSync(path.join(qrStage, 'dist'), { recursive: true });
    for (const file of ['package.json', 'dist/qrcode.js']) {
      fs.copyFileSync(
        path.join(root, 'node_modules', 'qrcode-generator', file),
        path.join(qrStage, file)
      );
    }
    extraDirs += ' node_modules';
  }

  const handlerSrc = fs.readFileSync(path.join(root, 'functions', name, 'index.js'), 'utf8');
  const rewritten = handlerSrc.replace(/require\('\.\.\/\.\.\/src\//g, "require('./src/");
  fs.writeFileSync(path.join(stage, 'index.js'), rewritten);

  const zipPath = path.join(buildDir, `${name}.zip`);
  fs.rmSync(zipPath, { force: true });
  execSync(`cd ${JSON.stringify(stage)} && zip -qr ${JSON.stringify(zipPath)} index.js ${extraDirs}`);
  fs.rmSync(stage, { recursive: true, force: true });

  const bytes = fs.statSync(zipPath).size;
  return { name, zipPath: path.relative(root, zipPath), bytes };
}

fs.mkdirSync(buildDir, { recursive: true });
for (const name of ['mcp', 'sync']) {
  const out = packageFunction(name);
  process.stdout.write(`packaged ${out.name} -> ${out.zipPath} (${out.bytes} bytes)\n`);
}
