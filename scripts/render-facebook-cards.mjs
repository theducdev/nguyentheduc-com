// Render the images of a day's Facebook posts with a headless Chromium.
// `cards`/`card` are text images, `shots` are frames cut from showcase videos, `captures` are screenshots of live pages.
// A source that fails is skipped with a warning so one dead link does not block the whole day.
// Needs ffmpeg and ffprobe on PATH for `shots`.
// Usage: CHROME_PATH=/path/to/chrome node scripts/render-facebook-cards.mjs content-plan/facebook/<date>
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = resolve(process.argv[2]);
const chrome = process.env.CHROME_PATH || 'google-chrome';
const posts = (await import(pathToFileURL(join(dir, 'posts.mjs')))).default;
const avatar = `data:image/jpeg;base64,${readFileSync('public/avatar.jpg').toString('base64')}`;
const esc = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);

const tmp = mkdtempSync(join(tmpdir(), 'fb-cards-'));
const run = (cmd, args) => execFileSync(cmd, args, { timeout: 120000, stdio: ['ignore', 'pipe', 'pipe'] });
const shoot = (url, out, size, budget) => run(chrome, ['--headless', '--no-sandbox', '--hide-scrollbars', `--window-size=${size}`, `--virtual-time-budget=${budget}`, `--screenshot=${out}`, url]);

// Cut one frame; `at` is a position from 0 to 1 because the writer cannot see how long the video is
function frame({ mp4, at }) {
  const out = join(tmp, 'frame.jpg');
  try {
    rmSync(out, { force: true });
    const seconds = parseFloat(run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp4]));
    run('ffmpeg', ['-v', 'error', '-y', '-ss', String(seconds * at), '-i', mp4, '-frames:v', '1', '-vf', "scale='min(1100,iw)':-2", '-q:v', '3', out]);
    return `<img src="data:image/jpeg;base64,${readFileSync(out).toString('base64')}">`;
  } catch (e) {
    console.warn(`::warning::Skipped video frame ${mp4}: ${e.message.split('\n')[0]}`);
    return '';
  }
}

const page = (body) => `<!doctype html><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@500;700;800&display=block" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0}
body{width:1080px;height:1080px;padding:76px;background:#fff6ec;color:#212737;font:500 36px/1.5 "Be Vietnam Pro",sans-serif;display:flex;flex-direction:column}
.top{display:flex;justify-content:space-between;font-weight:700;font-size:28px;color:#b84a00}
h1{font-weight:800;font-size:68px;line-height:1.15;margin:28px 0 34px;text-wrap:balance}
.box{background:#212737;color:#fff;border-radius:28px;padding:50px;font-size:45px;line-height:1.5}
.meta{margin-top:32px;font-weight:700;font-size:32px}.meta span{display:block;font-weight:500;font-size:29px}
.row{background:#212737;color:#fff;border-radius:28px;padding:18px 44px;margin-bottom:20px}
.row+.row{background:#ff6b01;color:#212737}
.row b{display:block;font-weight:800;font-size:70px;line-height:1.15}.row i{font-style:normal;font-size:34px}
.shots{display:grid;gap:14px;height:640px;margin-bottom:24px}.shots img{width:100%;height:100%;min-height:0;object-fit:cover;object-position:top;border-radius:18px;border:2px solid #212737}
h1.small{font-size:56px;margin:18px 0 24px}
.foot{font-size:31px;line-height:1.4}
.by{margin-top:auto;display:flex;align-items:center;gap:20px;font-weight:700;font-size:30px}
.by img{width:72px;height:72px;border-radius:50%;object-fit:cover}.by em{margin-left:auto;font-style:normal;color:#b84a00}
</style>${body}`;
const by = (next) => `<div class="by"><img src="${avatar}">Nguyễn Thế Đức${next ? '<em>Vuốt tiếp →</em>' : ''}</div>`;

function html(post) {
  if (post.card) {
    const c = post.card;
    return [page(`<div class="top">${esc(c.kicker)}</div><h1>${esc(c.title)}</h1>${c.rows
      .map(([who, big, sub]) => `<div class="row"><i>${esc(who)}</i><b>${esc(big)}</b><i>${esc(sub)}</i></div>`)
      .join('')}<p class="foot">${esc(c.foot)}</p>${by(false)}`)];
  }
  if (post.shots) {
    const ready = post.shots.map((s) => ({ ...s, imgs: s.frames.map(frame).filter(Boolean) })).filter((s) => s.imgs.length);
    return ready.map((s, i, all) => page(`<div class="top"><span>Tác giả: ${esc(s.by)} trên X</span><span>${i + 1}/${all.length}</span></div><h1 class="small">${esc(s.title)}</h1>
<div class="shots" style="grid-template-columns:repeat(${Math.min(s.cols, s.imgs.length)},1fr);grid-auto-rows:1fr">${s.imgs.join('')}</div><p class="foot">${esc(s.text)}</p>`));
  }
  return (post.cards ?? []).map(([title, text, stars, link], i, all) =>
    page(`<div class="top"><span>${esc(post.label)}</span><span>${i + 1}/${all.length}</span></div><h1>${esc(title)}</h1>
<div class="box">${esc(text)}</div>${stars ? `<p class="meta">★ ${esc(stars)}<span>${esc(link)}</span></p>` : ''}${by(i < all.length - 1)}`));
}

for (const post of posts) {
  html(post).forEach((doc, i) => {
    const src = join(tmp, 'card.html');
    const out = join(dir, `${post.slug}-${i + 1}.png`);
    writeFileSync(src, doc);
    shoot(pathToFileURL(src).href, out, '1080,1080', 8000);
    console.log(out);
  });
  for (const [i, url] of (post.captures ?? []).entries()) {
    const out = join(dir, `${post.slug}-${i + 1}.png`);
    try {
      const { status } = await fetch(url);
      if (status >= 400) throw new Error(`HTTP ${status}`);
      shoot(url, out, '1200,1400', 15000);
      console.log(out);
    } catch (e) {
      console.warn(`::warning::Skipped capture ${url}: ${e.message.split('\n')[0]}`);
    }
  }
}
rmSync(tmp, { recursive: true, force: true });
