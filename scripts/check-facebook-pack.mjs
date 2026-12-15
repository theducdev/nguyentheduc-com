// Check a day's Facebook posts before they are pushed. Exits 1 and lists every problem found.
// Usage: node scripts/check-facebook-pack.mjs content-plan/facebook/<date>
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = resolve(process.argv[2]);
const { default: posts } = await import(pathToFileURL(join(dir, 'posts.mjs')));
const errors = [];
const need = (ok, message) => ok || errors.push(message);
// Each post is sent by a schedule that looks for exactly this time
const TIMES = { prompt: '08:00', news: '11:30', astra: '15:00', repo: '18:30', story: '21:00' };
const KINDS = Object.keys(TIMES);

need(KINDS.every((k) => posts.filter((p) => p.kind === k).length === 1) && posts.length === KINDS.length, `Need exactly one post of each kind: ${KINDS.join(', ')}`);
need(new Set(posts.map((p) => p.slug)).size === posts.length, 'Slugs must be unique');

for (const p of posts) {
  const at = `[${p.slug}]`;
  need(/^[a-z0-9-]+$/.test(p.slug ?? ''), `${at} slug must be kebab-case`);
  need(p.time === TIMES[p.kind], `${at} time must be ${TIMES[p.kind]}`);
  need(p.note && p.caption, `${at} note and caption are required`);
  need(p.comments?.length >= 2, `${at} needs at least 2 comments`);
  const copy = [p.caption, ...(p.comments ?? [])];
  copy.forEach((t, i) => need(t.length <= 3500, `${at} text ${i} is longer than 3500 characters`));
  need(!/—/.test(copy.join('\n')), `${at} remove em dashes`);
  need(!/https?:\/\//.test(p.caption), `${at} links belong in comments, not in the caption`);
  (p.cards ?? []).forEach(([title, text]) => need(title.length <= 40 && text.length <= 260, `${at} card "${title}" overflows (title ≤ 40, text ≤ 260 characters)`));
  (p.shots ?? []).forEach((s) => {
    need(s.title.length <= 32 && s.text.length <= 110, `${at} shot "${s.title}" overflows (title ≤ 32, text ≤ 110 characters)`);
    need(/^@\w+$/.test(s.by ?? ''), `${at} shot "${s.title}" must credit its author`);
    need(s.frames.every((f) => /^https:\/\/video\.twimg\.com\//.test(f.mp4) && f.at > 0 && f.at < 1), `${at} shot "${s.title}" has a bad frame`);
  });
  if (['prompt', 'repo'].includes(p.kind)) {
    need(p.page?.caption && p.page?.comment, `${at} needs page: { caption, comment }`);
    need(!/https?:\/\//.test(p.page?.caption ?? ''), `${at} the Page link belongs in page.comment`);
    need((p.page?.caption ?? '').split('\n')[0] !== p.caption?.split('\n')[0], `${at} the Page post needs a different first line`);
  }
  if (['story', 'repo'].includes(p.kind)) {
    need(p.threads?.text && p.threads?.reply, `${at} needs threads: { text, reply }`);
    // 450 leaves room because Threads counts an emoji as several characters
    need([p.threads?.text, p.threads?.reply].every((t) => (t ?? '').length <= 450), `${at} Threads text and reply must be 450 characters or fewer`);
    need(!/https?:\/\//.test(p.threads?.text ?? ''), `${at} the Threads link belongs in threads.reply`);
  }
  need(!/—/.test(JSON.stringify([p.page, p.threads])), `${at} remove em dashes from the Page and Threads copy`);
  if (p.kind === 'repo') need(p.captures?.some((u) => u.startsWith('https://github.com/')), `${at} needs a capture of the GitHub page`);
  if (p.kind === 'news') need(/https:\/\//.test((p.comments ?? []).join('\n')), `${at} needs a source link in the comments`);
  if (p.kind === 'astra') {
    need(p.shots?.length >= 3, `${at} needs at least 3 showcase images`);
    need(!/chat\s*gpt|tài khoản|\bacc\b/i.test(copy.join('\n')), `${at} must not mention ChatGPT or accounts`);
    need((p.comments ?? []).every((c, i, all) => c.includes('oder.vn') === (i === all.length - 1)), `${at} the oder.vn link goes in the last comment only`);
  }
}

// Repositories and showcases already used on another day
const links = (text) => new Set(text.match(/https:\/\/(?:github\.com\/[\w.-]+\/[\w.-]+|x\.com\/\w+\/status\/\d+)/g) ?? []);
const root = dirname(dir);
const mine = links(readFileSync(join(dir, 'posts.mjs'), 'utf8'));
for (const day of readdirSync(root)) {
  const file = join(root, day, 'posts.mjs');
  if (day === basename(dir) || !existsSync(file)) continue;
  for (const link of links(readFileSync(file, 'utf8'))) {
    if (mine.has(link) && !link.includes('flowith-ai/awesome-gpt-6.3-astra')) errors.push(`${link} was already used in ${day}`);
  }
}

if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join('\n'));
  process.exit(1);
}
console.log(`✓ ${posts.length} posts`);
