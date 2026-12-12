// Send a post's Facebook and Zalo share copy to Telegram, one message each, so they are easy to copy on a phone.
// Usage:
//   TELEGRAM_BOT_TOKEN=... TELEGRAM_CHAT_ID=... node scripts/send-telegram-share.mjs content-plan/social/<slug>.md
//   TELEGRAM_BOT_TOKEN=... TELEGRAM_CHAT_ID=... node scripts/send-telegram-share.mjs --text "message"
// The token is read from the environment only; never commit it.
import { readFileSync } from 'node:fs';

const token = process.env.TELEGRAM_BOT_TOKEN;
const chatId = process.env.TELEGRAM_CHAT_ID;
if (!token || !chatId) {
  console.error('Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID');
  process.exit(1);
}

async function send(text) {
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    // Plain text (no parse_mode) so Vietnamese punctuation and URLs need no escaping
    body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: false }),
  });
  const data = await res.json();
  if (!data.ok) throw new Error(`Telegram error: ${data.description}`);
}

/** Split the share file into its title line, "Bài:" link and the Facebook / Zalo sections. */
function parseShareFile(md) {
  const title = (md.match(/^# (.+)$/m) || [])[1] ?? '';
  const link = (md.match(/^Bài: (\S+)$/m) || [])[1] ?? '';
  const section = (name) => {
    const m = md.match(new RegExp(`^## ${name}\\s*\\n([\\s\\S]*?)(?=^## |$(?![\\s\\S]))`, 'm'));
    return m ? m[1].trim() : '';
  };
  return { title, link, facebook: section('Facebook'), zalo: section('Zalo') };
}

try {
  const args = process.argv.slice(2);
  if (args[0] === '--text') {
    await send(args.slice(1).join(' '));
  } else {
    const share = parseShareFile(readFileSync(args[0], 'utf8'));
    if (!share.facebook || !share.zalo) throw new Error(`Cannot find Facebook/Zalo sections in ${args[0]}`);
    await send(`Bài mới đã lên site: ${share.title}\n${share.link}\n\nTin tiếp theo là bản Facebook, tin cuối là bản nhóm Zalo. Nhấn giữ tin để copy nguyên văn.`);
    await send(share.facebook);
    await send(share.zalo);
  }
  console.log('Sent to Telegram');
} catch (err) {
  console.error(err.message);
  process.exit(1);
}
