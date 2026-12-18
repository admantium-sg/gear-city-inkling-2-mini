// Inlines the vendored three.js module into the import map in index.html,
// producing a single self-contained index.html.
import { readFileSync, writeFileSync } from 'node:fs';

const html = readFileSync('index.html', 'utf8');
const js = readFileSync('vendor/three.module.min.js', 'utf8');
const b64 = Buffer.from(js, 'utf8').toString('base64');
const uri = `data:text/javascript;base64,${b64}`;
const patched = html.replace(/"three": "\.\/vendor\/three\.module\.min\.js"/, `"three": "${uri}"`);
if (patched === html) {
  console.error('no import map match — vendor path not found');
  process.exit(1);
}
writeFileSync('index.html', patched);
console.log('inlined three.js — index.html is now self-contained');
