// Hand-drawn (Excalidraw-like) process diagrams rendered in the browser with rough.js.
// Each diagram is drawn only when it scrolls into view, so a page can hold ~100 of them
// without shipping megabytes of pre-rendered SVG paths.
import rough from 'roughjs';

export interface FlowStep {
  t: string; // step title
  s: string; // step subtitle
}

export interface Flow {
  steps: FlowStep[];
  labels: string[]; // labels[i] annotates the arrow from steps[i] to steps[i + 1]
  loop: string | null; // optional arrow from the last step back to the first
}

const NS = 'http://www.w3.org/2000/svg';
const FONT = 'Itim, "Segoe UI", system-ui, sans-serif';
const INK = '#1e1e1e';
const MUTED = '#495057';
const BG = '#fdfdfd';
const FILLS = ['#a5d8ff', '#ffd8a8', '#d0bfff', '#b2f2bb', '#99e9f2', '#ffc9c9'];

interface Box {
  x: number;
  y: number;
}

interface Layout {
  width: number;
  height: number;
  nodeW: number;
  nodeH: number;
  boxes: Box[];
  vertical: boolean;
}

/** Wide screens: rows of 3 in a snake (row 2 runs right-to-left). Narrow screens: one column. */
function computeLayout(count: number, vertical: boolean, hasLoop: boolean): Layout {
  if (vertical) {
    const nodeW = 230, nodeH = 74, gapY = 56, x = 20, top = 22;
    const boxes = Array.from({ length: count }, (_, i) => ({ x, y: top + i * (nodeH + gapY) }));
    return { width: 360, height: top + count * nodeH + (count - 1) * gapY + 22, nodeW, nodeH, boxes, vertical };
  }
  const cols = 3, nodeW = 170, nodeH = 78, gapX = 81, gapY = 64, left = 34, top = 22;
  const boxes = Array.from({ length: count }, (_, i) => {
    const row = Math.floor(i / cols);
    const pos = i % cols;
    const col = row % 2 === 0 ? pos : cols - 1 - pos;
    return { x: left + col * (nodeW + gapX), y: top + row * (nodeH + gapY) };
  });
  const rows = Math.ceil(count / cols);
  const height = top + rows * nodeH + (rows - 1) * gapY + (hasLoop ? 56 : 22);
  return { width: 720, height, nodeW, nodeH, boxes, vertical };
}

/** Deterministic seed from text, so a diagram looks identical on every visit. */
function seedFrom(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return Math.abs(h) % 2147483647 || 1;
}

export function renderFlow(container: HTMLElement, flow: Flow, vertical: boolean): void {
  const seed = seedFrom(flow.steps.map((s) => s.t).join('|'));
  const L = computeLayout(flow.steps.length, vertical, Boolean(flow.loop));
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${L.width} ${L.height}`);
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', flow.steps.map((s) => s.t).join(' → '));
  const rc = rough.svg(svg);
  const line = (x1: number, y1: number, x2: number, y2: number, dashed = false) =>
    svg.appendChild(
      rc.line(x1, y1, x2, y2, {
        seed, stroke: dashed ? '#868e96' : INK, strokeWidth: 1.6, roughness: 1.1,
        strokeLineDash: dashed ? [7, 6] : undefined, disableMultiStroke: dashed,
      })
    );
  const arrowHead = (x1: number, y1: number, x2: number, y2: number) => {
    const a = Math.atan2(y2 - y1, x2 - x1), len = 11;
    for (const d of [-0.45, 0.45]) {
      svg.appendChild(rc.line(x2, y2, x2 - len * Math.cos(a + d), y2 - len * Math.sin(a + d), { seed, strokeWidth: 1.6 }));
    }
  };
  const text = (x: number, y: number, str: string, size: number, fill: string, anchor = 'middle', rotate = 0) => {
    const t = document.createElementNS(NS, 'text');
    t.setAttribute('x', String(x));
    t.setAttribute('y', String(y));
    t.setAttribute('text-anchor', anchor);
    t.setAttribute('font-family', FONT);
    t.setAttribute('font-size', String(size));
    t.setAttribute('fill', fill);
    if (rotate) t.setAttribute('transform', `rotate(${rotate} ${x} ${y})`);
    t.textContent = str;
    svg.appendChild(t);
  };
  const label = (x: number, y: number, str: string, anchor = 'middle', rotate = 0) => {
    if (!str) return;
    const w = str.length * 6.8 + 10;
    const bg = document.createElementNS(NS, 'rect');
    const bx = anchor === 'start' ? x - 4 : x - w / 2;
    bg.setAttribute('x', String(bx));
    bg.setAttribute('y', String(y - 13));
    bg.setAttribute('width', String(w));
    bg.setAttribute('height', '18');
    bg.setAttribute('fill', BG);
    if (rotate) bg.setAttribute('transform', `rotate(${rotate} ${x} ${y})`);
    svg.appendChild(bg);
    text(x, y, str, 13.5, MUTED, anchor, rotate);
  };

  const { boxes, nodeW: w, nodeH: h } = L;

  // Arrows between consecutive steps
  for (let i = 0; i < boxes.length - 1; i++) {
    const a = boxes[i], b = boxes[i + 1];
    const lab = flow.labels[i] ?? '';
    if (a.y === b.y) {
      const ltr = b.x > a.x;
      const x1 = ltr ? a.x + w : a.x, x2 = ltr ? b.x : b.x + w, y = a.y + h / 2;
      line(x1, y, x2, y);
      arrowHead(x1, y, x2, y);
      label((x1 + x2) / 2, y - 9, lab);
    } else {
      const x = a.x + w / 2, y1 = a.y + h, y2 = b.y;
      line(x, y1, x, y2);
      arrowHead(x, y1, x, y2);
      label(x + 10, (y1 + y2) / 2 + 5, lab, 'start');
    }
  }

  // Optional loop from the last step back to the first, routed around the outside
  if (flow.loop && boxes.length > 1) {
    const first = boxes[0], last = boxes[boxes.length - 1];
    if (L.vertical) {
      const rx = L.width - 22, y1 = last.y + h / 2, y2 = first.y + h / 2;
      line(last.x + w, y1, rx, y1, true);
      line(rx, y1, rx, y2, true);
      line(rx, y2, first.x + w, y2, true);
      arrowHead(rx, y2, first.x + w, y2);
      label(rx + 5, (y1 + y2) / 2, flow.loop, 'middle', -90);
    } else {
      const by = L.height - 20, lx = 12, y2 = first.y + h / 2;
      line(last.x + w / 2, last.y + h, last.x + w / 2, by, true);
      line(last.x + w / 2, by, lx, by, true);
      line(lx, by, lx, y2, true);
      line(lx, y2, first.x, y2, true);
      arrowHead(lx, y2, first.x, y2);
      label((last.x + w / 2 + lx) / 2, by + 5, flow.loop);
    }
  }

  // Nodes last, so they sit on top of arrow ends
  boxes.forEach((b, i) => {
    const step = flow.steps[i];
    svg.appendChild(
      rc.rectangle(b.x, b.y, w, h, {
        seed: seed + i, fill: FILLS[i % FILLS.length], fillStyle: 'hachure', hachureGap: 8,
        fillWeight: 1.1, stroke: INK, strokeWidth: 1.6, roughness: 1.2,
      })
    );
    text(b.x + w / 2, b.y + h / 2 - 3, step.t, 18, INK);
    text(b.x + w / 2, b.y + h / 2 + 20, step.s, 14, '#343a40');
    svg.appendChild(rc.circle(b.x, b.y, 22, { seed, fill: INK, fillStyle: 'solid', roughness: 0.6 }));
    text(b.x, b.y + 5, String(i + 1), 13, '#ffffff');
  });

  container.replaceChildren(svg);
}

/** Draw every `[data-flow]` element once it nears the viewport; redraw if the layout breakpoint changes. */
export function mountFlows(selector = '[data-flow]', breakpoint = 560): void {
  const els = Array.from(document.querySelectorAll<HTMLElement>(selector));
  const draw = (el: HTMLElement) => {
    const vertical = el.clientWidth < breakpoint;
    if (el.dataset.drawn === String(vertical)) return;
    try {
      renderFlow(el, JSON.parse(el.dataset.flow || '{}') as Flow, vertical);
      el.dataset.drawn = String(vertical);
    } catch (err) {
      console.error('Cannot draw flow diagram', err);
    }
  };
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && draw(e.target as HTMLElement)),
    { rootMargin: '300px 0px' }
  );
  els.forEach((el) => io.observe(el));
  let timer: number | undefined;
  window.addEventListener('resize', () => {
    clearTimeout(timer);
    timer = window.setTimeout(() => els.filter((el) => el.dataset.drawn).forEach(draw), 200);
  });
}
