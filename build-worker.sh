#!/usr/bin/env bash
set -euo pipefail
mkdir -p _site
cp -R anki assets cartes templates terms 404.html index.html robots.txt site.webmanifest *.png *.ico *.svg _site/
node --input-type=module <<'JS'
import {createHash} from 'node:crypto';
import {readFileSync, writeFileSync, readdirSync} from 'node:fs';
for (const file of ['styles.css', 'script.js']) {
  let data = readFileSync(file, 'utf8');
  if (file === 'styles.css') {
    // Ship the two small Latin fonts with the first render, in the same
    // versioned, cacheable stylesheet on every page.
    data = data.replace(/url\("(\/assets\/font\/[^"]+\.woff2)"\)/g, (_, path) => {
      const font = readFileSync('.' + path).toString('base64');
      return `url("data:font/woff2;base64,${font}")`;
    });
  }
  const hash = createHash('sha256').update(data).digest('hex').slice(0, 8);
  const version = file.replace('.', '.' + hash + '.');
  writeFileSync('_site/' + version, data);
  for (const path of readdirSync('_site', { recursive: true })) {
    if (!path.endsWith('.html')) continue;
    const target = '_site/' + path;
    writeFileSync(target, readFileSync(target, 'utf8').replaceAll('"' + file + '"', '"' + version + '"').replaceAll('"/' + file + '"', '"/' + version + '"'));
  }
}
JS
