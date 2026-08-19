import * as THREE from 'three';

const graphicCache = new Map();

/**
 * Procedurally generates dynamic high-resolution streetwear graphic textures for decals
 */
export function generateGraphicTexture(graphicId, printColor = '#FFFFFF', customText = 'NEO-STREET', customSub = 'EST. 2099 // ZERO GRAVITY') {
  const cacheKey = `${graphicId}_${printColor}_${customText}_${customSub}`;
  if (graphicCache.has(cacheKey)) {
    return graphicCache.get(cacheKey);
  }

  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  if (!ctx) return null;

  // Clear transparent canvas
  ctx.clearRect(0, 0, 1024, 1024);

  if (graphicId === 'none') {
    const emptyTex = new THREE.CanvasTexture(canvas);
    graphicCache.set(cacheKey, emptyTex);
    return emptyTex;
  }

  ctx.fillStyle = printColor;
  ctx.strokeStyle = printColor;

  if (graphicId === 'tokyo_2099') {
    // 1. Cyberpunk Tokyo 2099
    // Framing Box
    ctx.lineWidth = 6;
    ctx.strokeRect(100, 120, 824, 784);

    // Corner brackets
    ctx.lineWidth = 14;
    const bracketSize = 50;
    // Top Left
    ctx.beginPath();
    ctx.moveTo(90, 120 + bracketSize);
    ctx.lineTo(90, 110);
    ctx.lineTo(90 + bracketSize, 110);
    ctx.stroke();
    // Top Right
    ctx.beginPath();
    ctx.moveTo(934 - bracketSize, 110);
    ctx.lineTo(934, 110);
    ctx.lineTo(934, 110 + bracketSize);
    ctx.stroke();
    // Bottom Left
    ctx.beginPath();
    ctx.moveTo(90, 914 - bracketSize);
    ctx.lineTo(90, 914);
    ctx.lineTo(90 + bracketSize, 914);
    ctx.stroke();
    // Bottom Right
    ctx.beginPath();
    ctx.moveTo(934 - bracketSize, 914);
    ctx.lineTo(934, 914);
    ctx.lineTo(934, 914 - bracketSize);
    ctx.stroke();

    // Japanese Kanji Header
    ctx.font = '900 84px "Outfit", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('新東京 // ネオトーキョー', 512, 230);

    // Divider bar
    ctx.fillRect(160, 270, 704, 8);

    // Main Hero Typography
    ctx.font = '900 108px "Syne", "Outfit", sans-serif';
    ctx.fillText('NEO-TOKYO', 512, 400);

    ctx.font = '700 72px "Space Mono", monospace';
    ctx.fillText('2099 // SYS.01', 512, 490);

    // Tech Badge Box
    ctx.fillStyle = printColor;
    ctx.fillRect(200, 540, 624, 60);
    ctx.fillStyle = '#08080c';
    ctx.font = '700 36px "Space Mono", monospace';
    ctx.fillText('HIGH IMPACT STREETWEAR PROTOCOL', 512, 582);

    // Tech coordinates
    ctx.fillStyle = printColor;
    ctx.font = '400 32px "Space Mono", monospace';
    ctx.fillText('LOC: 35.6762° N, 139.6503° E // LEVEL 09', 512, 660);
    ctx.fillText('HEAVYWEIGHT APPAREL DIVISION', 512, 710);

    // Barcode at bottom
    renderBarcode(ctx, 220, 750, 584, 80, printColor);
    ctx.font = '400 24px "Space Mono", monospace';
    ctx.fillText('* 9 0 4 8 2 1 - X 0 9 *', 512, 865);

  } else if (graphicId === 'zero_system') {
    // 2. Off-Grid Zero System (Industrial Barcode & Tech Specs)
    ctx.lineWidth = 8;
    ctx.strokeRect(140, 180, 744, 664);

    // Top Industrial Header
    ctx.font = '900 80px "Space Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('OFF-GRID // SYSTEM', 512, 290);

    ctx.fillRect(180, 325, 664, 6);

    ctx.font = '700 42px "Space Mono", monospace';
    ctx.fillText('TACTICAL SPECIFICATION 00-TX', 512, 390);

    // Big Center Barcode
    renderBarcode(ctx, 180, 430, 664, 180, printColor);

    ctx.font = '700 32px "Space Mono", monospace';
    ctx.fillText('SERIAL // 884-902-114-K', 512, 650);

    // Spec lines
    ctx.font = '400 26px "Space Mono", monospace';
    ctx.fillText('FABRIC: HEAVY DUTY // WATER-REPELLENT', 512, 700);
    ctx.fillText('DESIGNED FOR HIGH-DENSITY URBAN RESISTANCE', 512, 740);

    // Warning Badge
    ctx.fillStyle = printColor;
    ctx.fillRect(280, 775, 464, 40);
    ctx.fillStyle = '#0a0a0f';
    ctx.font = '700 24px "Space Mono", monospace';
    ctx.fillText('AUTHORIZED PERSONNEL ONLY', 512, 803);

  } else if (graphicId === 'matrix_skull') {
    // 3. Cyber Matrix Skull Art & Vector Frame
    ctx.textAlign = 'center';

    // Stylized Geometric Cyber Skull
    renderCyberSkull(ctx, 512, 430, 220, printColor);

    ctx.fillStyle = printColor;
    ctx.font = '900 78px "Syne", "Outfit", sans-serif';
    ctx.fillText('REBEL // PROTOCOL', 512, 700);

    ctx.font = '700 34px "Space Mono", monospace';
    ctx.fillText('SYNTHETIC DIVISION // VER. 4.0', 512, 760);

    // Binary Stream
    ctx.font = '400 22px "Space Mono", monospace';
    ctx.fillText('01001110 01000101 01001111 00100000 01010011 01011001 01010011', 512, 815);

    // Corner crosshairs
    renderCrosshair(ctx, 150, 180, 30, printColor);
    renderCrosshair(ctx, 874, 180, 30, printColor);
    renderCrosshair(ctx, 150, 840, 30, printColor);
    renderCrosshair(ctx, 874, 840, 30, printColor);

  } else if (graphicId === 'hazard_stencil') {
    // 4. Hazard Level 04 Stencil
    // Hazard Stripes Top
    renderHazardStripes(ctx, 120, 150, 784, 50, printColor);

    ctx.textAlign = 'center';
    ctx.font = '900 96px "Space Mono", monospace';
    ctx.fillText('CAUTION', 512, 310);

    ctx.font = '900 64px "Outfit", sans-serif';
    ctx.fillText('HAZARD // LEVEL 04', 512, 390);

    ctx.lineWidth = 6;
    ctx.strokeRect(180, 430, 664, 240);

    ctx.font = '700 40px "Space Mono", monospace';
    ctx.fillText('HIGH TENSION APPAREL', 512, 510);
    ctx.font = '400 30px "Space Mono", monospace';
    ctx.fillText('DO NOT COMPROMISE STRUCTURE', 512, 565);
    ctx.fillText('ALL WEATHER DEPLOYMENT', 512, 615);

    // Hazard Stripes Bottom
    renderHazardStripes(ctx, 120, 730, 784, 50, printColor);

    ctx.font = '700 28px "Space Mono", monospace';
    ctx.fillText('ACRNM // STREET SYSTEM 2099', 512, 830);

  } else if (graphicId === 'custom_text') {
    // 5. User Custom Text Screenprint Engine
    ctx.lineWidth = 8;
    ctx.strokeRect(100, 150, 824, 724);

    // Corner Accents
    ctx.fillRect(90, 140, 40, 40);
    ctx.fillRect(894, 140, 40, 40);
    ctx.fillRect(90, 844, 40, 40);
    ctx.fillRect(894, 844, 40, 40);

    ctx.textAlign = 'center';
    ctx.font = '700 34px "Space Mono", monospace';
    ctx.fillText('CUSTOM EDITION // 1-OF-1', 512, 240);

    ctx.fillRect(180, 275, 664, 6);

    // User's custom text
    const displayText = (customText || 'YOUR TEXT').toUpperCase();
    // Dynamic font sizing based on length
    let fontSize = 96;
    if (displayText.length > 14) fontSize = 64;
    else if (displayText.length > 8) fontSize = 80;

    ctx.font = `900 ${fontSize}px "Syne", "Outfit", sans-serif`;
    ctx.fillText(displayText, 512, 430);

    // Subtitle
    ctx.font = '700 38px "Space Mono", monospace';
    ctx.fillText((customSub || 'LIMITED DROP').toUpperCase(), 512, 540);

    renderBarcode(ctx, 220, 600, 584, 90, printColor);

    ctx.font = '400 28px "Space Mono", monospace';
    ctx.fillText('AUTHENTICATED BY NEO//THREADS STUDIO', 512, 750);
    ctx.fillText('EST. 2099 // ZERO LIMITS', 512, 800);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  graphicCache.set(cacheKey, texture);
  return texture;
}

// Helpers for procedural graphics drawing
function renderBarcode(ctx, x, y, width, height, color) {
  ctx.fillStyle = color;
  let curX = x;
  const barWidths = [4, 8, 3, 12, 6, 2, 9, 4, 15, 3, 7, 5, 11, 4, 8, 3, 14, 6, 3, 10, 4, 8, 12, 4, 6, 3, 10, 5];
  
  let idx = 0;
  while (curX < x + width - 15) {
    const bw = barWidths[idx % barWidths.length];
    const gap = (barWidths[(idx + 3) % barWidths.length] % 8) + 3;
    ctx.fillRect(curX, y, bw, height);
    curX += bw + gap;
    idx++;
  }
}

function renderHazardStripes(ctx, x, y, width, height, color) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, width, height);
  ctx.clip();

  ctx.strokeStyle = color;
  ctx.lineWidth = 18;
  for (let i = -height; i < width + height; i += 36) {
    ctx.beginPath();
    ctx.moveTo(x + i, y);
    ctx.lineTo(x + i + height, y + height);
    ctx.stroke();
  }
  ctx.restore();

  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, width, height);
}

function renderCrosshair(ctx, x, y, size, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - size, y);
  ctx.lineTo(x + size, y);
  ctx.moveTo(x, y - size);
  ctx.lineTo(x, y + size);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(x, y, size * 0.6, 0, Math.PI * 2);
  ctx.stroke();
}

function renderCyberSkull(ctx, cx, cy, size, color) {
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 8;

  // Angular Cranium Outline
  ctx.beginPath();
  ctx.moveTo(cx - size * 0.7, cy - size * 0.3);
  ctx.lineTo(cx - size * 0.5, cy - size * 0.8);
  ctx.lineTo(cx, cy - size * 0.95);
  ctx.lineTo(cx + size * 0.5, cy - size * 0.8);
  ctx.lineTo(cx + size * 0.7, cy - size * 0.3);
  ctx.lineTo(cx + size * 0.65, cy + size * 0.1);
  ctx.lineTo(cx + size * 0.4, cy + size * 0.4);
  ctx.lineTo(cx + size * 0.25, cy + size * 0.75);
  ctx.lineTo(cx - size * 0.25, cy + size * 0.75);
  ctx.lineTo(cx - size * 0.4, cy + size * 0.4);
  ctx.lineTo(cx - size * 0.65, cy + size * 0.1);
  ctx.closePath();
  ctx.stroke();

  // Angular Eye Sockets
  ctx.beginPath();
  ctx.moveTo(cx - size * 0.45, cy - size * 0.15);
  ctx.lineTo(cx - size * 0.2, cy - size * 0.3);
  ctx.lineTo(cx - size * 0.1, cy - size * 0.05);
  ctx.lineTo(cx - size * 0.3, cy + size * 0.1);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(cx + size * 0.45, cy - size * 0.15);
  ctx.lineTo(cx + size * 0.2, cy - size * 0.3);
  ctx.lineTo(cx + size * 0.1, cy - size * 0.05);
  ctx.lineTo(cx + size * 0.3, cy + size * 0.1);
  ctx.closePath();
  ctx.fill();

  // Triangle Nose cavity
  ctx.beginPath();
  ctx.moveTo(cx, cy + size * 0.05);
  ctx.lineTo(cx - size * 0.08, cy + size * 0.25);
  ctx.lineTo(cx + size * 0.08, cy + size * 0.25);
  ctx.closePath();
  ctx.fill();

  // Cyber Teeth vertical slits
  for (let i = -3; i <= 3; i++) {
    ctx.fillRect(cx + i * 22 - 4, cy + size * 0.5, 8, size * 0.2);
  }
}
