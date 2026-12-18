const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// ── SVG Template Generator ──────────────────────────────────────────────────
function getAgentGuardSvg({
  mode = 'default', // 'default' | 'light' | 'dark' | 'app'
  width = 512,
  height = 512,
} = {}) {
  // Border styling depending on mode
  const squircleStroke = mode === 'dark' 
    ? 'rgba(0, 255, 136, 0.45)' 
    : mode === 'light'
    ? 'rgba(30, 41, 59, 0.9)'
    : 'rgba(0, 229, 255, 0.35)';

  const squircleStrokeWidth = mode === 'dark' ? 6 : 4;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="${width}" height="${height}">
  <defs>
    <!-- Background Gradient -->
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0A0F1D"/>
      <stop offset="50%" stop-color="#050811"/>
      <stop offset="100%" stop-color="#020306"/>
    </linearGradient>

    <!-- Shield Perimeter Neon Rim Gradient -->
    <linearGradient id="rimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#00FF88"/>
      <stop offset="48%" stop-color="#00E5FF"/>
      <stop offset="100%" stop-color="#3B82F6"/>
    </linearGradient>

    <!-- Left Shield Facet (Obsidian / Steel Slate) -->
    <linearGradient id="facetLeft" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1A2436"/>
      <stop offset="50%" stop-color="#101827"/>
      <stop offset="100%" stop-color="#080D17"/>
    </linearGradient>

    <!-- Right Shield Facet (Deep AMOLED Shadow) -->
    <linearGradient id="facetRight" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#111A29"/>
      <stop offset="50%" stop-color="#0A101C"/>
      <stop offset="100%" stop-color="#04060B"/>
    </linearGradient>

    <!-- Agent A Wing - Cyan Gradient -->
    <linearGradient id="wingCyan" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#67E8F9"/>
      <stop offset="50%" stop-color="#00E5FF"/>
      <stop offset="100%" stop-color="#0284C7"/>
    </linearGradient>

    <!-- Agent A Wing - Emerald Gradient -->
    <linearGradient id="wingEmerald" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#6EE7B7"/>
      <stop offset="50%" stop-color="#00FF88"/>
      <stop offset="100%" stop-color="#047857"/>
    </linearGradient>

    <!-- Glowing Core Emerald Gradient -->
    <linearGradient id="coreEmerald" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#A7F3D0"/>
      <stop offset="40%" stop-color="#00FF88"/>
      <stop offset="100%" stop-color="#059669"/>
    </linearGradient>

    <!-- Ambient Bloom Filters -->
    <filter id="bloomSoft" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="16" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>

    <filter id="coreGlow" x="-60%" y="-60%" width="220%" height="220%">
      <feGaussianBlur stdDeviation="10" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>

  <style>
    @media (prefers-color-scheme: light) {
      .squircle-frame { stroke: rgba(15, 23, 42, 0.4); }
    }
    @media (prefers-color-scheme: dark) {
      .squircle-frame { stroke: rgba(0, 255, 136, 0.45); }
    }
  </style>

  <!-- Squircle App Container -->
  <rect x="14" y="14" width="484" height="484" rx="112" fill="url(#bgGrad)"/>
  <rect x="14" y="14" width="484" height="484" rx="112" fill="none" 
        stroke="${squircleStroke}" stroke-width="${squircleStrokeWidth}" class="squircle-frame"/>

  <!-- Subtle Cyber Microgrid Texture -->
  <g opacity="0.06" stroke="#00E5FF" stroke-width="1.2">
    <line x1="96" y1="20" x2="96" y2="492"/>
    <line x1="176" y1="20" x2="176" y2="492"/>
    <line x1="256" y1="20" x2="256" y2="492"/>
    <line x1="336" y1="20" x2="336" y2="492"/>
    <line x1="416" y1="20" x2="416" y2="492"/>
    <line x1="20" y1="96" x2="492" y2="96"/>
    <line x1="20" y1="176" x2="492" y2="176"/>
    <line x1="20" y1="256" x2="492" y2="256"/>
    <line x1="20" y1="336" x2="492" y2="336"/>
    <line x1="20" y1="416" x2="492" y2="416"/>
  </g>

  <!-- Ambient Light Pulse Bloom Behind Shield -->
  <circle cx="256" cy="245" r="145" fill="#00FF88" opacity="0.14" filter="url(#bloomSoft)"/>

  <!-- ── AGENTGUARD SHIELD MARK ────────────────────────────────────────── -->
  <g transform="translate(0, 8)">

    <!-- Outer Protective Perimeter / Glowing Rim -->
    <path d="M 256 74 
             L 396 110 
             L 412 158 
             C 412 286 344 382 256 442 
             C 168 382 100 286 100 158 
             L 116 110 Z" 
          fill="none" 
          stroke="url(#rimGrad)" 
          stroke-width="10" 
          stroke-linejoin="round" 
          stroke-linecap="round"/>

    <!-- Left Facet (Armor Plate) -->
    <path d="M 256 88 
             L 114 120 
             L 114 158 
             C 114 276 176 368 256 426 Z" 
          fill="url(#facetLeft)"/>

    <!-- Right Facet (Armor Plate) -->
    <path d="M 256 88 
             L 398 120 
             L 398 158 
             C 398 276 336 368 256 426 Z" 
          fill="url(#facetRight)"/>

    <!-- Center Spine Bevel -->
    <line x1="256" y1="88" x2="256" y2="426" stroke="#00E5FF" stroke-width="2" opacity="0.35"/>

    <!-- Inner Shield Accent Line -->
    <path d="M 124 158 C 124 266 180 354 256 410 C 332 354 388 266 388 158" 
          fill="none" stroke="#1E293B" stroke-width="2.5" opacity="0.5"/>

    <!-- ── AGENT 'A' CHEVRON MONOGRAM ─────────────────────────────────── -->
    <!-- Left Wing of A -->
    <polygon points="256,134 168,298 212,298 238,250 256,250" fill="url(#wingCyan)"/>

    <!-- Right Wing of A -->
    <polygon points="256,134 344,298 300,298 274,250 256,250" fill="url(#wingEmerald)"/>

    <!-- Apex Prismatic Cap (Pure White / Platinum) -->
    <polygon points="256,124 234,168 278,168" fill="#FFFFFF"/>

    <!-- ── RUNTIME FIREWALL & CIRCUIT BREAKER CORE ────────────────────── -->
    <!-- Outer Core Halo -->
    <polygon points="256,210 292,250 256,290 220,250" 
             fill="url(#coreEmerald)" 
             stroke="#FFFFFF" 
             stroke-width="3.5" 
             filter="url(#coreGlow)"/>

    <!-- Central Node -->
    <circle cx="256" cy="250" r="7.5" fill="#FFFFFF"/>

    <!-- ── GRAPHRAG LINEAGE PROVENANCE NODES ───────────────────────────── -->
    <!-- Lineage Data Bus -->
    <line x1="256" y1="290" x2="256" y2="352" stroke="#00FF88" stroke-width="3.5" stroke-dasharray="5,4"/>

    <!-- Center Lineage Hop Node -->
    <circle cx="256" cy="356" r="6.5" fill="#00E5FF" filter="url(#coreGlow)"/>

    <!-- Multi-hop GraphRAG Provenance Satellite Nodes -->
    <circle cx="212" cy="334" r="4.5" fill="#00FF88" opacity="0.9"/>
    <circle cx="300" cy="334" r="4.5" fill="#00FF88" opacity="0.9"/>
    <line x1="212" y1="334" x2="256" y2="356" stroke="#00FF88" stroke-width="2" opacity="0.6"/>
    <line x1="300" y1="334" x2="256" y2="356" stroke="#00FF88" stroke-width="2" opacity="0.6"/>
  </g>
</svg>`;
}

// ── ICO Generator Function ──────────────────────────────────────────────────
async function createIcoFile(pngBuffers, outputPath) {
  const count = pngBuffers.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // 1 = icon
  header.writeUInt16LE(count, 4); // count of images

  let offset = 6 + count * 16;
  const dirEntries = [];
  for (const item of pngBuffers) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(item.size >= 256 ? 0 : item.size, 0); // width
    entry.writeUInt8(item.size >= 256 ? 0 : item.size, 1); // height
    entry.writeUInt8(0, 2); // color palette count
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // color planes
    entry.writeUInt16LE(32, 6); // bpp
    entry.writeUInt32LE(item.buf.length, 8); // size of PNG buffer
    entry.writeUInt32LE(offset, 12); // offset
    offset += item.buf.length;
    dirEntries.push(entry);
  }

  const fileBuf = Buffer.concat([header, ...dirEntries, ...pngBuffers.map(p => p.buf)]);
  fs.writeFileSync(outputPath, fileBuf);
  console.log(`✓ Created ${outputPath} (${fileBuf.length} bytes)`);
}

// ── Main Build Execution ────────────────────────────────────────────────────
async function main() {
  const publicDir = path.resolve(__dirname, '../public');

  // 1. icon.svg
  const svgContent = getAgentGuardSvg({ mode: 'default', width: 512, height: 512 });
  const svgPath = path.join(publicDir, 'icon.svg');
  fs.writeFileSync(svgPath, svgContent, 'utf8');
  console.log(`✓ Generated ${svgPath}`);

  // 2. apple-icon.png (180x180)
  const appleSvg = getAgentGuardSvg({ mode: 'app', width: 512, height: 512 });
  const appleIconPath = path.join(publicDir, 'apple-icon.png');
  await sharp(Buffer.from(appleSvg))
    .resize(180, 180, { fit: 'contain' })
    .png({ compressionLevel: 9 })
    .toFile(appleIconPath);
  console.log(`✓ Generated ${appleIconPath} (180x180)`);

  // 3. icon-light-32x32.png (32x32) - tuned for light browser tabs
  const lightSvg = getAgentGuardSvg({ mode: 'light', width: 512, height: 512 });
  const iconLightPath = path.join(publicDir, 'icon-light-32x32.png');
  await sharp(Buffer.from(lightSvg))
    .resize(32, 32, { fit: 'contain' })
    .png({ compressionLevel: 9 })
    .toFile(iconLightPath);
  console.log(`✓ Generated ${iconLightPath} (32x32)`);

  // 4. icon-dark-32x32.png (32x32) - tuned for dark browser tabs with emerald rim glow
  const darkSvg = getAgentGuardSvg({ mode: 'dark', width: 512, height: 512 });
  const iconDarkPath = path.join(publicDir, 'icon-dark-32x32.png');
  await sharp(Buffer.from(darkSvg))
    .resize(32, 32, { fit: 'contain' })
    .png({ compressionLevel: 9 })
    .toFile(iconDarkPath);
  console.log(`✓ Generated ${iconDarkPath} (32x32)`);

  // 5. favicon.ico (multi-size: 16x16, 32x32, 48x48)
  const ico16 = await sharp(Buffer.from(darkSvg)).resize(16, 16).png().toBuffer();
  const ico32 = await sharp(Buffer.from(darkSvg)).resize(32, 32).png().toBuffer();
  const ico48 = await sharp(Buffer.from(darkSvg)).resize(48, 48).png().toBuffer();

  const icoPath = path.join(publicDir, 'favicon.ico');
  await createIcoFile([
    { size: 16, buf: ico16 },
    { size: 32, buf: ico32 },
    { size: 48, buf: ico48 },
  ], icoPath);

  console.log('All AgentGuard icons successfully generated!');
}

main().catch(err => {
  console.error('Error generating icons:', err);
  process.exit(1);
});
