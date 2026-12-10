// Validate the hand-drawn illustrations embedded in blog posts.
// Usage: node scripts/check-post-sketches.mjs src/content/blog/<slug>.md [more files...]
// Fails (exit 1) when a figure has invalid JSON, an unknown type, missing fields or no caption,
// or when a post has fewer than 3 or more than 5 illustrations.
import { readFileSync } from 'node:fs';

const REQUIRED = {
  flow: ['steps', 'labels'],
  chat: ['messages'],
  table: ['columns', 'rows'],
  bars: ['items'],
  compare: ['left', 'right'],
  list: ['items'],
};

let failed = false;
const fail = (file, msg) => {
  failed = true;
  console.error(`✗ ${file}: ${msg}`);
};

for (const file of process.argv.slice(2)) {
  const text = readFileSync(file, 'utf8');
  const figures = [...text.matchAll(/<figure class="post-sketch" data-sketch='([^']*)'>([\s\S]*?)<\/figure>/g)];
  const opened = (text.match(/class="post-sketch"/g) || []).length;
  if (opened !== figures.length) fail(file, `${opened - figures.length} figure(s) are malformed (check quotes and closing tag)`);
  if (figures.length < 3 || figures.length > 5) fail(file, `has ${figures.length} illustrations, expected 3–5`);
  figures.forEach(([, json, inner], i) => {
    let spec;
    try {
      spec = JSON.parse(json);
    } catch (err) {
      return fail(file, `figure #${i + 1} has invalid JSON: ${err.message}`);
    }
    const required = REQUIRED[spec.type];
    if (!required) return fail(file, `figure #${i + 1} has unknown type "${spec.type}"`);
    for (const key of required) if (spec[key] === undefined) fail(file, `figure #${i + 1} (${spec.type}) is missing "${key}"`);
    if (!/<figcaption>[^<]+<\/figcaption>/.test(inner)) fail(file, `figure #${i + 1} has no <figcaption>`);
  });
  if (!failed) console.log(`✓ ${file}: ${figures.length} illustrations`);
}

process.exit(failed ? 1 : 0);
