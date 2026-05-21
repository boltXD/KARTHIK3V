import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const outDir = path.join(root, "public", "assets", "kling");
const outFile = path.join(outDir, "source-still.png");

await mkdir(outDir, { recursive: true });

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1280" height="720" viewBox="0 0 1280 720" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(650 350) rotate(89) scale(320 470)">
      <stop stop-color="#A7F65F" stop-opacity="0.44"/>
      <stop offset="0.46" stop-color="#426B29" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#050706" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ribbonA" x1="320" y1="230" x2="960" y2="490" gradientUnits="userSpaceOnUse">
      <stop stop-color="#F3FFE6" stop-opacity="0.18"/>
      <stop offset="0.46" stop-color="#A7F65F" stop-opacity="0.72"/>
      <stop offset="1" stop-color="#1F3518" stop-opacity="0.42"/>
    </linearGradient>
    <linearGradient id="ribbonB" x1="910" y1="208" x2="350" y2="500" gradientUnits="userSpaceOnUse">
      <stop stop-color="#F4F8EF" stop-opacity="0.2"/>
      <stop offset="0.5" stop-color="#A7F65F" stop-opacity="0.52"/>
      <stop offset="1" stop-color="#060807" stop-opacity="0.22"/>
    </linearGradient>
    <filter id="softShadow" x="180" y="118" width="920" height="510" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
      <feDropShadow dx="0" dy="36" stdDeviation="46" flood-color="#6CC63F" flood-opacity="0.18"/>
      <feDropShadow dx="0" dy="66" stdDeviation="86" flood-color="#000000" flood-opacity="0.34"/>
    </filter>
    <filter id="mist" x="-20%" y="-30%" width="140%" height="160%">
      <feGaussianBlur stdDeviation="24"/>
    </filter>
  </defs>
  <rect width="1280" height="720" fill="#050706"/>
  <rect width="1280" height="720" fill="url(#glow)"/>
  <g opacity="0.18">
    <path d="M120 160H1160" stroke="#E9FFDB" stroke-opacity="0.12"/>
    <path d="M120 300H1160" stroke="#E9FFDB" stroke-opacity="0.1"/>
    <path d="M120 440H1160" stroke="#E9FFDB" stroke-opacity="0.1"/>
    <path d="M120 580H1160" stroke="#E9FFDB" stroke-opacity="0.08"/>
    <path d="M250 90V630" stroke="#E9FFDB" stroke-opacity="0.08"/>
    <path d="M500 90V630" stroke="#E9FFDB" stroke-opacity="0.09"/>
    <path d="M760 90V630" stroke="#E9FFDB" stroke-opacity="0.09"/>
    <path d="M1030 90V630" stroke="#E9FFDB" stroke-opacity="0.08"/>
  </g>
  <ellipse cx="640" cy="384" rx="410" ry="118" stroke="#DDFDCA" stroke-opacity="0.16"/>
  <ellipse cx="640" cy="366" rx="324" ry="84" stroke="#A7F65F" stroke-opacity="0.18"/>
  <g filter="url(#softShadow)">
    <rect x="359" y="276" width="560" height="122" rx="61" transform="rotate(-14 359 276)" fill="url(#ribbonA)" stroke="#E7FFD7" stroke-opacity="0.18"/>
    <rect x="378" y="334" width="520" height="102" rx="51" transform="rotate(17 378 334)" fill="url(#ribbonB)" stroke="#E7FFD7" stroke-opacity="0.14"/>
    <rect x="572" y="196" width="260" height="82" rx="41" transform="rotate(4 572 196)" fill="#D9FFBA" fill-opacity="0.18" stroke="#F5FFED" stroke-opacity="0.2"/>
  </g>
  <path d="M430 412C528 278 753 239 883 351C786 472 560 512 430 412Z" fill="#A7F65F" fill-opacity="0.11" filter="url(#mist)"/>
  <circle cx="527" cy="256" r="18" fill="#F2FFE5" fill-opacity="0.62"/>
  <circle cx="558" cy="244" r="7" fill="#F2FFE5" fill-opacity="0.28"/>
  <rect x="0" y="0" width="1280" height="720" fill="url(#glow)" opacity="0.48"/>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(outFile);
console.log(`Created ${path.relative(root, outFile)}`);
