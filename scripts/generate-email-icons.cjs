const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'public', 'images', 'email');
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

// High-resolution (128x128 @ ~4.5x for 26-28px display) clean vector marks
// matching TechSteps brand footer icons on #146B5C circular badges.
const icons = {
  facebook: `
<svg width="128" height="128" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="64" cy="64" r="64" fill="#146B5C"/>
  <g transform="translate(34, 30) scale(2.8333)">
    <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.65 5H18V0h-3.808C10.597 0 9 1.583 9 4.615V8z" fill="#FFFFFF"/>
  </g>
</svg>
  `.trim(),
  website: `
<svg width="128" height="128" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="64" cy="64" r="64" fill="#146B5C"/>
  <g transform="translate(28, 28) scale(3)" stroke="#FFFFFF" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <circle cx="12" cy="12" r="10"/>
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/>
    <path d="M2 12h20"/>
  </g>
</svg>
  `.trim(),
  linkedin: `
<svg width="128" height="128" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="64" cy="64" r="64" fill="#146B5C"/>
  <g transform="translate(29, 27) scale(2.85)">
    <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" fill="#FFFFFF"/>
  </g>
</svg>
  `.trim(),
  instagram: `
<svg width="128" height="128" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="64" cy="64" r="64" fill="#146B5C"/>
  <g transform="translate(28, 28) scale(3)" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <rect x="3" y="3" width="18" height="18" rx="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1.2" fill="#FFFFFF" stroke="none"/>
  </g>
</svg>
  `.trim(),
};

async function generate() {
  for (const [name, svg] of Object.entries(icons)) {
    const pngBuffer = await sharp(Buffer.from(svg))
      .png({ compressionLevel: 9, palette: false })
      .toBuffer();

    for (const prefix of ['social', 'icon']) {
      const filePath = path.join(dir, `${prefix}-${name}.png`);
      fs.writeFileSync(filePath, pngBuffer);
      console.log(`Generated: ${filePath} (${pngBuffer.length} bytes)`);
    }
  }

  const brandSource = path.join(__dirname, '..', 'public', 'images', 'brand', 'logo.png');
  if (fs.existsSync(brandSource)) {
    const brandDest = path.join(dir, 'brand-logo.png');
    await sharp(brandSource)
      .resize(128, 128, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
      .png({ compressionLevel: 9 })
      .toFile(brandDest);
    console.log(`Generated: ${brandDest} (${fs.statSync(brandDest).size} bytes)`);
  }
}

generate().then(() => console.log('All icons generated successfully!'));
