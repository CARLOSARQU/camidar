import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'public', 'og-image.png');

const gridLines = [];
for (let x = 0; x <= 1200; x += 56) {
  gridLines.push(`<line x1="${x}" y1="0" x2="${x}" y2="630" stroke="#ffffff" stroke-opacity="0.03"/>`);
}
for (let y = 0; y <= 630; y += 56) {
  gridLines.push(`<line x1="0" y1="${y}" x2="1200" y2="${y}" stroke="#ffffff" stroke-opacity="0.03"/>`);
}

const svg = `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#0b0e14"/>
  ${gridLines.join('\n  ')}

  <text x="88" y="120" font-family="Inter, 'DejaVu Sans', 'Liberation Sans', sans-serif" font-size="30" font-weight="800" fill="#eef1f5" letter-spacing="1">CM<tspan fill="#60a5fa">.</tspan></text>

  <text x="88" y="310" font-family="Inter, 'DejaVu Sans', 'Liberation Sans', sans-serif" font-size="82" font-weight="800" fill="#eef1f5" letter-spacing="-3">Carlos Midwar</text>
  <rect x="90" y="350" width="180" height="3" fill="#2563eb"/>

  <text x="88" y="420" font-family="'DejaVu Sans Mono', 'Liberation Mono', monospace" font-size="26" font-weight="500" fill="#a3adbb">Systems Engineer · QA/DevOps · Full Stack</text>

  <line x1="88" y1="496" x2="1112" y2="496" stroke="#222a36" stroke-width="1"/>

  <text x="88" y="550" font-family="'DejaVu Sans Mono', 'Liberation Mono', monospace" font-size="24" font-weight="500" fill="#60a5fa" letter-spacing="1">camidar.com</text>
  <text x="1112" y="550" text-anchor="end" font-family="'DejaVu Sans Mono', 'Liberation Mono', monospace" font-size="20" font-weight="500" fill="#a3adbb">Arequipa, Peru</text>
</svg>`;

await sharp(Buffer.from(svg))
  .png({ compressionLevel: 9 })
  .toFile(output);

console.log(`Generated ${path.relative(root, output)} (1200x630)`);
