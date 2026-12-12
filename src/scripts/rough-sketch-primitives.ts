// Shared drawing helpers for the hand-drawn (rough.js) blog post illustrations.
import rough from 'roughjs';
import type { RoughSVG } from 'roughjs/bin/svg';

export const NS = 'http://www.w3.org/2000/svg';
export const FONT = 'Itim, "Segoe UI", system-ui, sans-serif';
export const INK = '#1e1e1e';
export const MUTED = '#495057';
export const PAPER = '#fdfdfd';
export const FILLS = ['#a5d8ff', '#ffd8a8', '#d0bfff', '#b2f2bb', '#99e9f2', '#ffc9c9'];

/** Deterministic seed from text, so an illustration looks identical on every visit. */
export function seedFrom(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return Math.abs(h) % 2147483647 || 1;
}

/** Rough estimate of rendered text width for the Itim font. */
export function textWidth(str: string, size: number): number {
  return str.length * size * 0.5;
}

/** Greedy word wrap by estimated width. */
export function wrap(str: string, size: number, maxWidth: number): string[] {
  const lines: string[] = [];
  let cur = '';
  for (const word of str.split(/\s+/).filter(Boolean)) {
    const next = cur ? `${cur} ${word}` : word;
    if (cur && textWidth(next, size) > maxWidth) {
      lines.push(cur);
      cur = word;
    } else cur = next;
  }
  if (cur) lines.push(cur);
  return lines;
}

export interface Canvas {
  svg: SVGSVGElement;
  rc: RoughSVG;
  seed: number;
  text: (x: number, y: number, str: string, size: number, opts?: TextOpts) => void;
  add: (node: SVGElement) => void;
}

export interface TextOpts {
  fill?: string;
  anchor?: 'start' | 'middle' | 'end';
  weight?: string;
}

export function createCanvas(width: number, height: number, seedText: string, label: string): Canvas {
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', label);
  const rc = rough.svg(svg);
  const add = (node: SVGElement) => void svg.appendChild(node);
  const text = (x: number, y: number, str: string, size: number, opts: TextOpts = {}) => {
    const t = document.createElementNS(NS, 'text');
    t.setAttribute('x', String(x));
    t.setAttribute('y', String(y));
    t.setAttribute('text-anchor', opts.anchor ?? 'start');
    t.setAttribute('font-family', FONT);
    t.setAttribute('font-size', String(size));
    t.setAttribute('fill', opts.fill ?? INK);
    if (opts.weight) t.setAttribute('font-weight', opts.weight);
    t.textContent = str;
    svg.appendChild(t);
  };
  return { svg, rc, seed: seedFrom(seedText), text, add };
}

/** Title written above an illustration, with a short hand-drawn underline. */
export function drawTitle(c: Canvas, x: number, y: number, title: string | undefined): number {
  if (!title) return y;
  c.text(x, y + 20, title, 20);
  c.add(c.rc.line(x, y + 30, x + Math.min(textWidth(title, 20), 420), y + 30, { seed: c.seed, stroke: '#e8590c', strokeWidth: 1.8 }));
  return y + 48;
}
