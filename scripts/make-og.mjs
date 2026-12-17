// Regenerate the social share image: node scripts/make-og.mjs
import sharp from 'sharp';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <radialGradient id="g" cx="85%" cy="0%" r="80%">
      <stop offset="0" stop-color="#1f6f6a"/><stop offset="1" stop-color="#0d1322"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect x="80" y="80" width="72" height="72" rx="16" fill="#5fd4c4"/>
  <text x="116" y="128" font-family="Helvetica, Arial, sans-serif" font-size="30" font-weight="700" fill="#0d1322" text-anchor="middle">NS</text>
  <text x="80" y="330" font-family="Helvetica, Arial, sans-serif" font-size="84" font-weight="700" fill="#ffffff">Nestor Salinas</text>
  <text x="80" y="410" font-family="Helvetica, Arial, sans-serif" font-size="40" fill="#9fe7dc">Product leader &amp; technical consultant</text>
  <text x="80" y="540" font-family="Helvetica, Arial, sans-serif" font-size="28" fill="#94a3b8">Maxio · nestorek LLC · San Antonio, TX</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile('public/og.png');
console.log('Wrote public/og.png');
