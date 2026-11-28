// One-off: renders public/og.png (1200x630) with satori + resvg using the local fonts.
// Run with: npm run og
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const root = new URL('../', import.meta.url);
const font = (p) => readFileSync(new URL(`node_modules/${p}`, root));

const C = { paper: '#f2f1ec', ink: '#20211e', muted: '#606158', orange: '#ed542b', line: '#d7d7cd' };

// Tiny hyperscript so the layout reads like markup.
const h = (type, style = {}, ...children) => ({ type, props: { style, children: children.flat() } });

// The stacked-plates mark from the hero illustration.
const plates = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="90 110 340 370" width="340" height="370">
  <g fill="none" stroke="${C.orange}" stroke-width="1.6" stroke-dasharray="5 5">
    <path d="M260 268 L410 354 L260 440 L110 354 Z"/><path d="M110 354 L110 372 L260 458 L410 372 L410 354"/><path d="M260 440 L260 458"/>
  </g>
  <g stroke="${C.orange}" stroke-width="1.2" stroke-linejoin="round">
    <path d="M110 284 L260 370 L260 388 L110 302 Z" fill="#f2b9a3"/><path d="M410 284 L260 370 L260 388 L410 302 Z" fill="#eea488"/>
    <path d="M260 198 L410 284 L260 370 L110 284 Z" fill="#f8d6c8"/>
  </g>
  <g stroke="${C.ink}" stroke-width="1.4" stroke-linejoin="round">
    <path d="M110 214 L260 300 L260 320 L110 234 Z" fill="#c8431f"/><path d="M410 214 L260 300 L260 320 L410 234 Z" fill="#a9381a"/>
    <path d="M260 128 L410 214 L260 300 L110 214 Z" fill="${C.orange}"/>
  </g>
  <g fill="#f47a57" stroke="${C.ink}" stroke-width="1">
    <path d="M228 160 L330 218 L298 236 L196 178 Z"/><path d="M174 196 L222 223 L200 236 L152 209 Z"/><path d="M236 230 L284 257 L262 270 L214 243 Z"/>
  </g>
</svg>`;

const mono = { fontFamily: 'Plex Mono', fontSize: 22, color: C.muted, letterSpacing: 1 };

const tree = h(
  'div',
  {
    width: 1200,
    height: 630,
    display: 'flex',
    backgroundColor: C.paper,
    backgroundImage: `linear-gradient(to right, rgba(32,33,30,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(32,33,30,0.05) 1px, transparent 1px)`,
    backgroundSize: '72px 72px',
    padding: '60px 72px 64px',
    fontFamily: 'Manrope',
    color: C.ink,
  },
  h(
    'div',
    // Explicit size: satori over-measures the column when it only has flex: 1.
    { display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 760, height: 506 },
    h(
      'div',
      { display: 'flex', alignItems: 'center', gap: 16 },
      h(
        'div',
        { width: 52, height: 52, borderRadius: 26, backgroundColor: C.orange, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 27, fontWeight: 700 },
        'a.',
      ),
      h('div', { fontSize: 28, fontWeight: 500, letterSpacing: -0.6 }, 'abhishek.design'),
    ),
    h(
      'div',
      { display: 'flex', flexDirection: 'column', fontSize: 104, fontWeight: 600, lineHeight: 1.04, letterSpacing: -7.5 },
      h('div', {}, 'Designed.'),
      h('div', { color: C.orange }, 'Then shipped.'),
    ),
    h(
      'div',
      { display: 'flex', flexDirection: 'column', gap: 6 },
      h('div', mono, 'ABHISHEK P K'),
      h('div', mono, 'AI-NATIVE PRODUCT DESIGNER · FIGMA + FRAMER'),
    ),
  ),
  h(
    'div',
    { display: 'flex', alignItems: 'center', position: 'absolute', right: 64, top: 96 },
    {
      type: 'img',
      props: { src: `data:image/svg+xml;base64,${Buffer.from(plates).toString('base64')}`, width: 340, height: 370 },
    },
  ),
);

const svg = await satori(tree, {
  width: 1200,
  height: 630,
  fonts: [
    { name: 'Manrope', data: font('@fontsource/manrope/files/manrope-latin-500-normal.woff'), weight: 500, style: 'normal' },
    { name: 'Manrope', data: font('@fontsource/manrope/files/manrope-latin-600-normal.woff'), weight: 600, style: 'normal' },
    { name: 'Manrope', data: font('@fontsource/manrope/files/manrope-latin-700-normal.woff'), weight: 700, style: 'normal' },
    { name: 'Plex Mono', data: font('@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff'), weight: 400, style: 'normal' },
  ],
});

const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
const out = fileURLToPath(new URL('public/og.png', root));
writeFileSync(out, png);
console.log(`wrote ${out} (${(png.length / 1024).toFixed(1)} KB)`);
