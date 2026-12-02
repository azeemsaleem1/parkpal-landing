import { svgEl, prefersReducedMotion } from './svg.js';

/* 5x7 glyphs for the dot-matrix parking sign. */
const GLYPHS = {
  A: '01110 10001 10001 11111 10001 10001 10001', B: '11110 10001 10001 11110 10001 10001 11110',
  C: '01110 10001 10000 10000 10000 10001 01110', D: '11110 10001 10001 10001 10001 10001 11110',
  E: '11111 10000 10000 11110 10000 10000 11111', F: '11111 10000 10000 11110 10000 10000 10000',
  G: '01110 10001 10000 10111 10001 10001 01111', H: '10001 10001 10001 11111 10001 10001 10001',
  I: '01110 00100 00100 00100 00100 00100 01110', K: '10001 10010 10100 11000 10100 10010 10001',
  L: '10000 10000 10000 10000 10000 10000 11111', N: '10001 11001 10101 10011 10001 10001 10001',
  O: '01110 10001 10001 10001 10001 10001 01110', P: '11110 10001 10001 11110 10000 10000 10000',
  R: '11110 10001 10001 11110 10100 10010 10001', S: '01111 10000 10000 01110 00001 00001 11110',
  T: '11111 00100 00100 00100 00100 00100 00100', U: '10001 10001 10001 10001 10001 10001 01110',
  V: '10001 10001 10001 10001 10001 01010 00100', W: '10001 10001 10001 10101 10101 10101 01010',
  0: '01110 10001 10011 10101 11001 10001 01110', 1: '00100 01100 00100 00100 00100 00100 01110',
  2: '01110 10001 00001 00010 00100 01000 11111', 3: '11110 00001 00001 01110 00001 00001 11110',
  4: '00010 00110 01010 10010 11111 00010 00010', 5: '11111 10000 11110 00001 00001 10001 01110',
  6: '00110 01000 10000 11110 10001 10001 01110', 7: '11111 00001 00010 00100 01000 01000 01000',
  8: '01110 10001 10001 01110 10001 10001 01110', 9: '01110 10001 10001 01111 00001 00010 01100',
};
const G = Object.fromEntries(Object.entries(GLYPHS).map(([k, v]) => [k, v.split(' ')]));

/**
 * Fill `svg` with a grid of dots wide enough for `cap` characters and return a setter
 * that lights the dots for a (centred) string. Changed dots flip with a small random delay.
 */
export function createMatrix(svg, cap, pitch = 10) {
  const reduce = prefersReducedMotion();
  const cols = cap * 6 - 1, rows = 7, dots = [];
  svg.replaceChildren();
  svg.setAttribute('viewBox', `0 0 ${cols * pitch} ${rows * pitch}`);
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      dots.push(svgEl('circle', { cx: x * pitch + pitch / 2, cy: y * pitch + pitch / 2, r: pitch * 0.37, class: 'd' }, svg));
    }
  }
  let cur = null;
  return (text) => {
    text = String(text);
    const pad = Math.floor((cap - text.length) / 2), lit = new Array(cols * rows).fill(false);
    for (let i = 0; i < text.length; i++) {
      const g = G[text[i]];
      if (!g) continue;
      for (let y = 0; y < 7; y++) for (let x = 0; x < 5; x++) if (g[y][x] === '1') lit[y * cols + (pad + i) * 6 + x] = true;
    }
    dots.forEach((d, k) => {
      if (cur === null || cur[k] !== lit[k]) {
        d.style.transitionDelay = reduce ? '0ms' : `${(Math.random() * 180) | 0}ms`;
        d.classList.toggle('on', lit[k]);
      }
    });
    cur = lit;
  };
}
