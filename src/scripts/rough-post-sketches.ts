// Hand-drawn illustrations for blog posts. A post embeds
//   <figure class="post-sketch" data-sketch='{"type":"chat",...}'><figcaption>...</figcaption></figure>
// and this module draws the SVG in the browser when the figure scrolls into view.
import { renderFlow, type Flow } from './rough-flow-diagram';
import { createCanvas, drawTitle, FILLS, INK, MUTED, PAPER, textWidth, wrap, type Canvas } from './rough-sketch-primitives';

type Sketch =
  | ({ type: 'flow' } & Flow)
  | { type: 'chat'; title?: string; messages: { from: string; text: string; me?: boolean }[] }
  | { type: 'table'; title?: string; columns: string[]; rows: string[][]; highlight?: number }
  | { type: 'bars'; title?: string; items: { label: string; value: number }[]; unit?: string }
  | { type: 'compare'; left: { title: string; items: string[] }; right: { title: string; items: string[] }; arrow?: boolean }
  | { type: 'list'; title?: string; items: string[]; mark?: 'check' | 'cross' | 'number' };

const W = 720;

function drawChat(s: Extract<Sketch, { type: 'chat' }>): SVGSVGElement {
  const bubbleMax = 380, size = 16, lineH = 22;
  const laid = s.messages.map((m) => ({ ...m, lines: wrap(m.text, size, bubbleMax - 28) }));
  const height = (s.title ? 70 : 24) + laid.reduce((h, m) => h + m.lines.length * lineH + 58, 0);
  const c = createCanvas(W, height, JSON.stringify(s.messages), s.title ?? 'Tin nhắn');
  c.add(c.rc.rectangle(10, 6, W - 20, height - 12, { seed: c.seed, stroke: '#adb5bd', roughness: 1.4 }));
  let y = drawTitle(c, 34, 14, s.title) + 6;
  laid.forEach((m, i) => {
    const bw = Math.min(bubbleMax, Math.max(...m.lines.map((l) => textWidth(l, size))) + 30);
    const bh = m.lines.length * lineH + 18;
    const x = m.me ? W - 40 - bw : 40;
    c.text(m.me ? x + bw : x, y + 14, m.from, 13, { fill: MUTED, anchor: m.me ? 'end' : 'start' });
    c.add(c.rc.rectangle(x, y + 22, bw, bh, {
      seed: c.seed + i, fill: m.me ? '#d0ebff' : '#f1f3f5', fillStyle: 'solid', stroke: INK, strokeWidth: 1.3, roughness: 1.3,
    }));
    m.lines.forEach((l, j) => c.text(x + 15, y + 46 + j * lineH, l, size));
    y += bh + 40;
  });
  return c.svg;
}

function drawTable(s: Extract<Sketch, { type: 'table' }>): SVGSVGElement {
  const rowH = 40, x0 = 24, tw = W - 48, cw = tw / s.columns.length;
  const top = s.title ? 62 : 16;
  const height = top + rowH * (s.rows.length + 1) + 20;
  const c = createCanvas(W, height, JSON.stringify(s.rows), s.title ?? 'Bảng dữ liệu');
  drawTitle(c, x0, 8, s.title);
  c.add(c.rc.rectangle(x0, top, tw, rowH, { seed: c.seed, fill: '#b2f2bb', fillStyle: 'hachure', hachureGap: 7, roughness: 1 }));
  if (s.highlight !== undefined) {
    const hy = top + rowH * (s.highlight + 1);
    c.add(c.rc.rectangle(x0, hy, tw, rowH, { seed: c.seed + 3, fill: '#ffec99', fillStyle: 'solid', stroke: 'none' }));
  }
  c.add(c.rc.rectangle(x0, top, tw, rowH * (s.rows.length + 1), { seed: c.seed, strokeWidth: 1.5, roughness: 1.1 }));
  for (let r = 1; r <= s.rows.length; r++) c.add(c.rc.line(x0, top + r * rowH, x0 + tw, top + r * rowH, { seed: c.seed + r, stroke: '#868e96', roughness: 0.8 }));
  for (let k = 1; k < s.columns.length; k++) c.add(c.rc.line(x0 + k * cw, top, x0 + k * cw, top + rowH * (s.rows.length + 1), { seed: c.seed + k, stroke: '#868e96', roughness: 0.8 }));
  const fit = (str: string) => (textWidth(str, 15) > cw - 16 ? `${str.slice(0, Math.floor((cw - 16) / 7.5))}…` : str);
  s.columns.forEach((col, k) => c.text(x0 + k * cw + 10, top + 26, fit(col), 15, { weight: '600' }));
  s.rows.forEach((row, r) => row.forEach((cell, k) => c.text(x0 + k * cw + 10, top + (r + 1) * rowH + 26, fit(cell), 15)));
  return c.svg;
}

function drawBars(s: Extract<Sketch, { type: 'bars' }>): SVGSVGElement {
  const labelW = 230, barMax = W - labelW - 150, rowH = 46;
  const top = s.title ? 62 : 16;
  const height = top + s.items.length * rowH + 12;
  const max = Math.max(...s.items.map((i) => i.value), 1);
  const c = createCanvas(W, height, JSON.stringify(s.items), s.title ?? 'Biểu đồ');
  drawTitle(c, 24, 8, s.title);
  s.items.forEach((it, i) => {
    const y = top + i * rowH;
    const bw = Math.max(6, (it.value / max) * barMax);
    c.text(labelW, y + 25, it.label, 15, { anchor: 'end' });
    c.add(c.rc.rectangle(labelW + 14, y + 6, bw, 28, { seed: c.seed + i, fill: FILLS[i % FILLS.length], fillStyle: 'hachure', hachureGap: 6, roughness: 1.2 }));
    c.text(labelW + 24 + bw, y + 25, `${it.value}${s.unit ? ` ${s.unit}` : ''}`, 15, { fill: MUTED });
  });
  return c.svg;
}

function drawColumn(c: Canvas, x: number, w: number, title: string, items: string[], fill: string, height: number): void {
  c.add(c.rc.rectangle(x, 14, w, height - 28, { seed: c.seed, fill, fillStyle: 'hachure', hachureGap: 10, fillWeight: 0.8, roughness: 1.3 }));
  c.text(x + w / 2, 50, title, 20, { anchor: 'middle', weight: '600' });
  let y = 90;
  items.forEach((item) => {
    const lines = wrap(item, 15, w - 50);
    c.text(x + 18, y, '•', 16);
    lines.forEach((l, j) => c.text(x + 34, y + j * 21, l, 15));
    y += lines.length * 21 + 12;
  });
}

function drawCompare(s: Extract<Sketch, { type: 'compare' }>): SVGSVGElement {
  const colW = (W - 90) / 2;
  const rows = (items: string[]) => items.reduce((h, it) => h + wrap(it, 15, colW - 50).length * 21 + 12, 0);
  const height = 110 + Math.max(rows(s.left.items), rows(s.right.items));
  const c = createCanvas(W, height, s.left.title + s.right.title, `${s.left.title} / ${s.right.title}`);
  drawColumn(c, 20, colW, s.left.title, s.left.items, '#ffc9c9', height);
  drawColumn(c, W - 20 - colW, colW, s.right.title, s.right.items, '#b2f2bb', height);
  if (!s.arrow) return c.svg; // arrow only for before → after comparisons
  const mx = W / 2, my = height / 2;
  c.add(c.rc.line(mx - 22, my, mx + 18, my, { seed: c.seed, strokeWidth: 2 }));
  c.add(c.rc.line(mx + 18, my, mx + 8, my - 9, { seed: c.seed, strokeWidth: 2 }));
  c.add(c.rc.line(mx + 18, my, mx + 8, my + 9, { seed: c.seed, strokeWidth: 2 }));
  return c.svg;
}

function drawList(s: Extract<Sketch, { type: 'list' }>): SVGSVGElement {
  const laid = s.items.map((it) => wrap(it, 17, W - 130));
  const top = s.title ? 66 : 20;
  const height = top + laid.reduce((h, l) => h + l.length * 24 + 18, 0) + 10;
  const c = createCanvas(W, height, JSON.stringify(s.items), s.title ?? 'Danh sách');
  drawTitle(c, 30, 10, s.title);
  let y = top;
  laid.forEach((lines, i) => {
    const bx = 34, by = y;
    if (s.mark === 'number') {
      c.add(c.rc.circle(bx + 12, by + 12, 26, { seed: c.seed + i, fill: INK, fillStyle: 'solid', roughness: 0.6 }));
      c.text(bx + 12, by + 18, String(i + 1), 14, { fill: PAPER, anchor: 'middle' });
    } else {
      c.add(c.rc.rectangle(bx, by, 24, 24, { seed: c.seed + i, roughness: 1.2 }));
      const ok = s.mark !== 'cross';
      const stroke = ok ? '#2f9e44' : '#e03131';
      if (ok) c.add(c.rc.linearPath([[bx + 4, by + 12], [bx + 10, by + 20], [bx + 22, by - 2]], { seed: c.seed + i, stroke, strokeWidth: 2.4 }));
      else {
        c.add(c.rc.line(bx + 4, by + 4, bx + 20, by + 20, { seed: c.seed + i, stroke, strokeWidth: 2.4 }));
        c.add(c.rc.line(bx + 20, by + 4, bx + 4, by + 20, { seed: c.seed + i, stroke, strokeWidth: 2.4 }));
      }
    }
    lines.forEach((l, j) => c.text(bx + 44, by + 18 + j * 24, l, 17));
    y += lines.length * 24 + 18;
  });
  return c.svg;
}

function draw(el: HTMLElement, vertical: boolean): void {
  const spec = JSON.parse(el.dataset.sketch || '{}') as Sketch;
  const holder = document.createElement('div');
  holder.className = 'post-sketch-art';
  if (spec.type === 'flow') renderFlow(holder, spec, vertical);
  else {
    const fns = { chat: drawChat, table: drawTable, bars: drawBars, compare: drawCompare, list: drawList } as const;
    const fn = fns[spec.type] as ((s: Sketch) => SVGSVGElement) | undefined;
    if (!fn) throw new Error(`Unknown sketch type: ${(spec as { type: string }).type}`);
    holder.appendChild(fn(spec));
  }
  el.querySelector('.post-sketch-art')?.remove();
  el.prepend(holder);
}

/** Draw every `.post-sketch` figure once it nears the viewport; flow diagrams switch layout on narrow screens. */
export function mountPostSketches(selector = '.post-sketch[data-sketch]', breakpoint = 560): void {
  const els = Array.from(document.querySelectorAll<HTMLElement>(selector));
  const render = (el: HTMLElement) => {
    const vertical = el.clientWidth < breakpoint;
    if (el.dataset.drawn === String(vertical)) return;
    try {
      draw(el, vertical);
      el.dataset.drawn = String(vertical);
    } catch (err) {
      console.error('Cannot draw post sketch', err);
    }
  };
  const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && render(e.target as HTMLElement)), { rootMargin: '300px 0px' });
  els.forEach((el) => io.observe(el));
  let timer: number | undefined;
  window.addEventListener('resize', () => {
    clearTimeout(timer);
    timer = window.setTimeout(() => els.filter((el) => el.dataset.drawn).forEach(render), 200);
  });
}
