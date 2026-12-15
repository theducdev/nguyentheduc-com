// Send a day's Facebook posts to Telegram: images, caption, then every comment as its own message so each can be copied on a phone.
// Usage: TELEGRAM_BOT_TOKEN=... TELEGRAM_CHAT_ID=... node scripts/send-telegram-facebook-pack.mjs content-plan/facebook/<date>
// The token is read from the environment only; never commit it. Add --dry-run to print without sending,
// or --time HH:MM to send only the post planned for that time.
import { readdirSync, readFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = resolve(process.argv[2]);
const dryRun = process.argv.includes('--dry-run');
const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chatId } = process.env;
if (!dryRun && (!token || !chatId)) {
  console.error('Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID');
  process.exit(1);
}

async function call(method, makeBody) {
  for (;;) {
    const body = makeBody();
    const headers = typeof body === 'string' ? { 'Content-Type': 'application/json' } : undefined;
    const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, { method: 'POST', headers, body });
    const data = await res.json();
    // Telegram throttles bursts and says how long to wait
    const wait = data.parameters?.retry_after;
    if (!data.ok && !wait) throw new Error(`Telegram error: ${data.description}`);
    await new Promise((r) => setTimeout(r, (wait ?? 1.2) * 1000));
    if (data.ok) return;
  }
}

async function sendText(text) {
  if (text.length > 4096) throw new Error(`Message too long: ${text.slice(0, 60)}`);
  if (dryRun) return console.log(`--- [${text.length}]\n${text}`);
  await call('sendMessage', () => JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }));
}

async function sendImages(files) {
  if (dryRun) return console.log('--- images:', files.map((f) => basename(f)).join(', '));
  await call(files.length > 1 ? 'sendMediaGroup' : 'sendPhoto', () => {
    const form = new FormData();
    form.set('chat_id', chatId);
    if (files.length > 1) form.set('media', JSON.stringify(files.map((_, i) => ({ type: 'photo', media: `attach://f${i}` }))));
    files.forEach((f, i) => form.set(files.length > 1 ? `f${i}` : 'photo', new Blob([readFileSync(f)], { type: 'image/png' }), basename(f)));
    return form;
  });
}

const { default: all, plan } = await import(pathToFileURL(join(dir, 'posts.mjs')));
const time = process.argv.includes('--time') ? process.argv[process.argv.indexOf('--time') + 1] : null;
const posts = time ? all.filter((p) => p.time === time) : all;
const images = readdirSync(dir).filter((f) => f.endsWith('.png')).sort();

if (plan && !time) await sendText(plan);
if (!time) await sendText(`📦 ${posts.length} bài Facebook. Mỗi bài gồm ảnh (nếu có), caption, rồi từng comment để dán theo thứ tự. Nhấn giữ tin để copy.`);
for (const [n, post] of posts.entries()) {
  const comments = post.comments ?? [
    ...post.cards.map(([title, text], i) => `${i + 1}️⃣ ${title}\n${text}`),
    post.outro,
  ];
  await sendText(`${time ? `⏰ ĐĂNG LÚC ${time} LÊN TRANG CÁ NHÂN` : `━━━ BÀI ${n + 1}/${posts.length} · gợi ý đăng ${post.time} ━━━`}\n${post.note}\nSau caption là ${comments.length} comment.`);
  const own = images.filter((f) => f.startsWith(`${post.slug}-`)).map((f) => join(dir, f));
  if (own.length) await sendImages(own);
  else if (post.card || post.cards || post.shots || post.captures) await sendText('⚠️ Bài này không lấy được ảnh tự động. Bạn tự chụp màn hình từ link trong comment trước khi đăng.');
  await sendText(post.caption);
  for (const c of comments) await sendText(c);
}
console.log(`Sent ${posts.length} posts`);
