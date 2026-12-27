/**
 * Rebuild client.js from client.template.js and the two SVG assets.
 *
 * Usage (from the package root): npm run build:client
 * No dependencies and no network access.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const read = name => readFileSync(join(root, name), 'utf8');
const jsonLiteral = value => JSON.stringify(value)
  .replace(/\u2028/g, '\\u2028')
  .replace(/\u2029/g, '\\u2029');

const template = read('client.template.js');
const mark = jsonLiteral(read('assets/mark.svg'));
const wordmark = jsonLiteral(read('assets/wordmark.svg'));

if (!template.includes('__MARK_SVG_JSON__') || !template.includes('__WORDMARK_SVG_JSON__')) {
  throw new Error('client.template.js is missing one of the SVG placeholders');
}

const output = template
  .replace('__MARK_SVG_JSON__', mark)
  .replace('__WORDMARK_SVG_JSON__', wordmark);

if (output.includes('__MARK_SVG_JSON__') || output.includes('__WORDMARK_SVG_JSON__')) {
  throw new Error('client.template.js still contains an SVG placeholder');
}

writeFileSync(join(root, 'client.js'), output, 'utf8');
console.log(`client.js written: ${Buffer.byteLength(output)} bytes`);
