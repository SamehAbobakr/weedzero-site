// Generates local concept illustrations (SVG) and a short demo tone (WAV). No dependencies.
// Run: npm run generate:assets   (outputs are already committed; re-run only to tweak the art)
import { mkdirSync, writeFileSync } from 'node:fs'

const OUT = 'public/images/concept'
mkdirSync(OUT, { recursive: true })
mkdirSync('public/audio', { recursive: true })

const C = { bg: '#0e1520', grid: '#1b2738', line: '#3a4c66', blue: '#3d93ff', green: '#7cc04f', text: '#9fb0c3', warn: '#f3dd8a' }

const frame = (body, label = 'CONCEPT ILLUSTRATION') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" role="img">
<defs><pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="${C.grid}" stroke-width="1"/></pattern></defs>
<rect width="800" height="600" fill="${C.bg}"/><rect width="800" height="600" fill="url(#g)"/>
${body}
<text x="24" y="580" font-family="system-ui,sans-serif" font-size="14" fill="${C.warn}">${label}</text></svg>`

const plant = (x, y, weed = false) => weed
  ? `<g transform="translate(${x} ${y})" stroke="${C.green}" stroke-width="3" fill="none" stroke-linecap="round"><path d="M0 0V-34M0 -12L-16 -30M0 -12L16 -30M0 -24L-10 -44M0 -24L12 -42"/></g>`
  : `<g transform="translate(${x} ${y})"><path d="M0 0V-40" stroke="${C.line}" stroke-width="3"/><ellipse cx="-14" cy="-40" rx="16" ry="8" fill="${C.line}"/><ellipse cx="14" cy="-48" rx="16" ry="8" fill="${C.line}"/></g>`
const row = (y, weedAt = []) => Array.from({ length: 9 }, (_, i) => plant(70 + i * 82, y, weedAt.includes(i))).join('')
const box = (x, y, w, h, color, label) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${color}" stroke-width="2.5" stroke-dasharray="7 5"/>${label ? `<text x="${x}" y="${y - 6}" font-family="system-ui,sans-serif" font-size="13" fill="${color}">${label}</text>` : ''}`
const tick = (x, y) => `<path d="M${x - 16} ${y}H${x + 16}M${x} ${y - 16}V${y + 16}" stroke="${C.blue}" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="9" fill="none" stroke="${C.blue}" stroke-width="2.5"/>`

const art = {
  hero: frame(`${row(470, [2, 6])}${row(380)}
    <rect x="250" y="120" width="300" height="90" rx="6" fill="#131b26" stroke="${C.line}" stroke-width="2.5"/>
    <circle cx="330" cy="165" r="22" fill="none" stroke="${C.blue}" stroke-width="3"/><rect x="400" y="145" width="110" height="40" fill="none" stroke="${C.line}" stroke-width="2"/>
    <path d="M400 210L330 470M400 210L430 470" stroke="${C.blue}" stroke-width="1.5" stroke-dasharray="5 6"/>${box(170, 420, 110, 60, C.green, 'weed')}${box(500, 420, 110, 60, C.green, 'weed')}`),
  problem: frame(`${row(440, [1, 4, 7])}${row(340, [3])}${row(240, [0, 5, 8])}<text x="24" y="60" font-family="system-ui,sans-serif" font-size="18" fill="${C.text}">weeds between crop rows</text>`),
  'step-1': frame(`${row(470)}${row(400, [4])}<rect x="330" y="90" width="140" height="70" rx="6" fill="#131b26" stroke="${C.line}" stroke-width="2.5"/><circle cx="400" cy="125" r="20" fill="none" stroke="${C.blue}" stroke-width="3"/><path d="M400 160L170 480M400 160L630 480" stroke="${C.blue}" stroke-width="1.5" stroke-dasharray="5 6"/><text x="24" y="60" font-family="system-ui,sans-serif" font-size="18" fill="${C.text}">camera field of view</text>`),
  'step-2': frame(`${row(470, [3])}${row(400, [5])}${row(330)}${box(190, 395, 100, 90, C.green, 'weed')}${box(550, 330, 90, 80, C.blue, 'crop')}<text x="24" y="60" font-family="system-ui,sans-serif" font-size="18" fill="${C.text}">weed vs crop classification</text>`),
  'step-3': frame(`<path d="M150 180L650 150L700 460L110 480Z" fill="none" stroke="${C.line}" stroke-width="2" stroke-dasharray="6 6"/>${plant(400, 380, true)}${tick(400, 338)}<text x="418" y="334" font-family="system-ui,sans-serif" font-size="14" fill="${C.blue}">target point</text><text x="24" y="60" font-family="system-ui,sans-serif" font-size="18" fill="${C.text}">image to world mapping (homography)</text>`),
  'step-4': frame(`${box(120, 70, 560, 440, C.warn, 'safety enclosure')}<rect x="360" y="110" width="80" height="50" rx="6" fill="#131b26" stroke="${C.line}" stroke-width="2.5"/><path d="M400 160L400 360" stroke="${C.blue}" stroke-width="2.5" stroke-dasharray="3 7"/>${plant(400, 420, true)}${tick(400, 372)}<text x="24" y="60" font-family="system-ui,sans-serif" font-size="18" fill="${C.text}">galvo aiming (schematic, not a simulation)</text>`),
}
const comp = {
  'global-shutter-camera': `<rect x="250" y="210" width="300" height="190" rx="12" fill="#131b26" stroke="${C.line}" stroke-width="3"/><circle cx="400" cy="305" r="62" fill="none" stroke="${C.blue}" stroke-width="5"/><circle cx="400" cy="305" r="26" fill="none" stroke="${C.line}" stroke-width="3"/>`,
  'edge-ai-computer': `<rect x="260" y="190" width="280" height="220" rx="8" fill="#131b26" stroke="${C.line}" stroke-width="3"/><rect x="340" y="250" width="120" height="100" fill="none" stroke="${C.blue}" stroke-width="3"/>${[290, 330, 370, 410, 450, 490].map((x) => `<path d="M${x} 190V160M${x} 410V440" stroke="${C.line}" stroke-width="3"/>`).join('')}`,
  'galvo-scanner': `<rect x="260" y="190" width="200" height="200" rx="8" fill="#131b26" stroke="${C.line}" stroke-width="3"/><path d="M320 250L400 220M330 340L410 310" stroke="${C.blue}" stroke-width="8" stroke-linecap="round"/><path d="M400 235L560 420" stroke="${C.blue}" stroke-width="2" stroke-dasharray="5 7"/>`,
  'blue-laser': `<rect x="220" y="260" width="240" height="90" rx="8" fill="#131b26" stroke="${C.line}" stroke-width="3"/><path d="M460 305H620" stroke="${C.blue}" stroke-width="4" stroke-dasharray="4 8"/><circle cx="260" cy="305" r="14" fill="${C.blue}"/>`,
  'safety-enclosure': `<rect x="210" y="170" width="380" height="260" rx="10" fill="none" stroke="${C.warn}" stroke-width="3" stroke-dasharray="10 7"/><rect x="370" y="360" width="60" height="70" fill="#131b26" stroke="${C.line}" stroke-width="3"/><circle cx="400" cy="390" r="8" fill="${C.green}"/>`,
  'battery-system': `<rect x="240" y="230" width="300" height="150" rx="10" fill="#131b26" stroke="${C.line}" stroke-width="3"/><rect x="540" y="280" width="30" height="50" fill="${C.line}"/><rect x="262" y="252" width="70" height="106" fill="${C.green}" opacity=".85"/><rect x="342" y="252" width="70" height="106" fill="${C.green}" opacity=".5"/>`,
  'thermal-management': `<rect x="270" y="250" width="260" height="130" rx="8" fill="#131b26" stroke="${C.line}" stroke-width="3"/>${[290, 320, 350, 380, 410, 440, 470, 500].map((x) => `<path d="M${x} 250V200" stroke="${C.line}" stroke-width="6"/>`).join('')}<path d="M330 150q20-20 0-40M400 150q20-20 0-40M470 150q20-20 0-40" fill="none" stroke="${C.blue}" stroke-width="3"/>`,
}
for (const [k, v] of Object.entries(art)) writeFileSync(`${OUT}/${k}.svg`, v)
for (const [k, v] of Object.entries(comp)) writeFileSync(`${OUT}/component-${k}.svg`, frame(v))
for (let i = 1; i <= 12; i++) {
  const o = (i * 37) % 120
  writeFileSync(`${OUT}/gallery-${String(i).padStart(2, '0')}.svg`, frame(`<path d="M${60 + o} 440L${260 + o} 200L${460 + o} 360L${700 - o} 160" fill="none" stroke="${C.line}" stroke-width="3"/><circle cx="${260 + o}" cy="200" r="12" fill="${C.blue}"/><text x="400" y="320" text-anchor="middle" font-family="system-ui,sans-serif" font-size="26" fill="${C.text}">Placeholder ${String(i).padStart(2, '0')}</text>`, 'DEMO PLACEHOLDER — REPLACE WITH REAL PHOTO'))
}

// 2-second quiet 440 Hz tone so audio controls can be tested. It is NOT narration.
const rate = 8000, secs = 2, n = rate * secs
const buf = Buffer.alloc(44 + n * 2)
buf.write('RIFF', 0); buf.writeUInt32LE(36 + n * 2, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16)
buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22); buf.writeUInt32LE(rate, 24); buf.writeUInt32LE(rate * 2, 28)
buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(n * 2, 40)
for (let i = 0; i < n; i++) buf.writeInt16LE(Math.round(Math.sin((2 * Math.PI * 440 * i) / rate) * 2500), 44 + i * 2)
writeFileSync('public/audio/demo-tone.wav', buf)
console.log('Assets written.')
