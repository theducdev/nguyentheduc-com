// Publish one post of a pack to the Facebook Page or to Threads through Meta's official APIs, then tell Telegram.
// Usage: node scripts/publish-social-post.mjs <page|threads> <slug or kind> content-plan/facebook/<date> [--dry-run]
// A post is published only when it has a `page: { caption, comment }` or `threads: { text, reply }` field.
// Tokens come from the environment only; never commit them.
import { readdirSync, readFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [channel, slug, folder] = process.argv.slice(2);
const dryRun = process.argv.includes('--dry-run');
const env = process.env;
const dir = resolve(folder);

async function api(url, token, fields) {
  const body = new FormData();
  for (const [key, value] of Object.entries(fields)) {
    if (value instanceof Blob) body.set(key, value, 'image.png');
    else body.set(key, value);
  }
  const res = await fetch(url, { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body });
  const data = await res.json();
  if (data.error) throw new Error(`Meta: ${data.error.message} (code ${data.error.code})`);
  return data;
}

async function read(url, token) {
  const data = await (await fetch(url, { headers: { Authorization: `Bearer ${token}` } })).json();
  if (data.error) throw new Error(`Meta: ${data.error.message} (code ${data.error.code})`);
  return data;
}

/** Upload the images unpublished first, so they appear together in one post. */
async function publishToPage({ caption, comment }, images) {
  const base = `https://graph.facebook.com/v27.0/${env.FB_PAGE_ID}`;
  const fields = { message: caption };
  for (const [i, file] of images.entries()) {
    const photo = await api(`${base}/photos`, env.FB_PAGE_TOKEN, { published: 'false', source: new Blob([readFileSync(file)], { type: 'image/png' }) });
    fields[`attached_media[${i}]`] = JSON.stringify({ media_fbid: photo.id });
  }
  const { id } = await api(`${base}/feed`, env.FB_PAGE_TOKEN, fields);
  const link = `https://www.facebook.com/${id}`;
  await addReply('Fanpage', link, comment, () => api(`https://graph.facebook.com/v27.0/${id}/comments`, env.FB_PAGE_TOKEN, { message: comment }));
  return link;
}

async function publishThread(fields) {
  const base = 'https://graph.threads.com/v1.0';
  const container = await api(`${base}/me/threads`, env.THREADS_TOKEN, { media_type: 'TEXT', ...fields });
  for (let tries = 0; ; tries++) {
    const { status, error_message: reason } = await read(`${base}/${container.id}?fields=status,error_message`, env.THREADS_TOKEN);
    if (status === 'FINISHED') break;
    if (status !== 'IN_PROGRESS' || tries === 20) throw new Error(`Threads container ${status}: ${reason ?? ''}`);
    await new Promise((r) => setTimeout(r, 3000));
  }
  return (await api(`${base}/${env.THREADS_USER_ID}/threads_publish`, env.THREADS_TOKEN, { creation_id: container.id })).id;
}

async function publishToThreads({ text, reply }) {
  const id = await publishThread({ text });
  const { permalink } = await read(`https://graph.threads.com/v1.0/${id}?fields=permalink`, env.THREADS_TOKEN);
  await addReply('Threads', permalink, reply, () => publishThread({ text: reply, reply_to_id: id }));
  return permalink;
}

/** The post is already live, so a failed comment is handed to the author instead of failing the run (a rerun would post twice). */
async function addReply(where, link, text, send) {
  if (!text) return;
  try {
    await send();
  } catch (error) {
    console.error(`Comment failed: ${error.message}`);
    await notify(`⚠️ Bài ${where} đã lên nhưng comment bị lỗi (${error.message}). Bạn dán tay giúp: ${link}\n\n${text}`);
  }
}

async function notify(text) {
  const res = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text }),
  });
  if (!res.ok) console.error('Telegram notice failed', res.status);
}

const place = { page: 'Fanpage', threads: 'Threads' }[channel];
if (!place) throw new Error(`Unknown channel: ${channel}`);
const { default: posts } = await import(pathToFileURL(join(dir, 'posts.mjs')));
const post = posts.find((p) => p.slug === slug || p.kind === slug);
const copy = post?.[channel];
if (!copy) throw new Error(`No ${channel} copy for "${slug}" in ${folder}`);
// Threads rejects longer text, and counts emoji as UTF-8 bytes
for (const text of channel === 'threads' ? [copy.text, copy.reply ?? ''] : []) {
  const length = [...text].reduce((n, c) => n + (/\p{Extended_Pictographic}/u.test(c) ? Buffer.byteLength(c) : 1), 0);
  if (length > 500) throw new Error(`Threads text is ${length} characters, limit 500`);
}
const images = channel === 'page' ? readdirSync(dir).filter((f) => f.startsWith(`${post.slug}-`) && f.endsWith('.png')).sort().map((f) => join(dir, f)) : [];

if (dryRun) {
  console.log(`[${place}]`, images.map((f) => basename(f)).join(', ') || 'no image');
  console.log(Object.values(copy).join('\n\n--- reply ---\n'));
  // Read-only call proving the stored token still reaches the right account
  if (channel === 'page' && env.FB_PAGE_TOKEN) console.log('Token OK:', (await read(`https://graph.facebook.com/v27.0/${env.FB_PAGE_ID}?fields=username`, env.FB_PAGE_TOKEN)).username);
  if (channel === 'threads' && env.THREADS_TOKEN) console.log('Token OK:', (await read('https://graph.threads.com/v1.0/me?fields=username', env.THREADS_TOKEN)).username);
} else {
  try {
    const link = channel === 'page' ? await publishToPage(copy, images) : await publishToThreads(copy);
    console.log(`Published: ${link}`);
    await notify(`✅ ${place} vừa lên bài, bạn vào trả lời bình luận nhé:\n${link}`);
  } catch (error) {
    await notify(`❌ ${place} gặp lỗi khi đăng bài "${slug}": ${error.message}`);
    throw error;
  }
}
