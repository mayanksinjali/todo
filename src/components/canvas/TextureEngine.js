import * as THREE from 'three';

const textureCache = new Map();

/**
 * Creates procedural high-definition bump/normal texture maps for garment fabrics
 */
export function getProceduralFabricTexture(fabricId) {
  if (textureCache.has(fabricId)) {
    return textureCache.get(fabricId);
  }

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (!ctx) return null;

  ctx.fillStyle = '#808080'; // Neutral 50% gray for height bump
  ctx.fillRect(0, 0, 512, 512);

  if (fabricId === 'cotton') {
    // 500GSM French Terry / Heavy Loopback Cotton Weave
    const imgData = ctx.getImageData(0, 0, 512, 512);
    const data = imgData.data;

    for (let y = 0; y < 512; y++) {
      for (let x = 0; x < 512; x++) {
        const i = (y * 512 + x) * 4;
        // Woven loopback grain
        const weaveX = Math.sin(x * 0.75) * 18;
        const weaveY = Math.cos(y * 0.75) * 18;
        const noise = (Math.random() - 0.5) * 22;
        const val = Math.min(255, Math.max(0, 128 + weaveX + weaveY + noise));

        data[i] = val;
        data[i + 1] = val;
        data[i + 2] = val;
        data[i + 3] = 255;
      }
    }
    ctx.putImageData(imgData, 0, 0);

  } else if (fabricId === 'nylon') {
    // Matte Technical Nylon - smooth anisotropic micro-lines
    const imgData = ctx.getImageData(0, 0, 512, 512);
    const data = imgData.data;

    for (let y = 0; y < 512; y++) {
      for (let x = 0; x < 512; x++) {
        const i = (y * 512 + x) * 4;
        const line = Math.sin(x * 2.2) * 8;
        const noise = (Math.random() - 0.5) * 10;
        const val = Math.min(255, Math.max(0, 128 + line + noise));

        data[i] = val;
        data[i + 1] = val;
        data[i + 2] = val;
        data[i + 3] = 255;
      }
    }
    ctx.putImageData(imgData, 0, 0);

  } else if (fabricId === 'fleece') {
    // Vintage Acid Fleece - distressed organic noise
    const imgData = ctx.getImageData(0, 0, 512, 512);
    const data = imgData.data;

    for (let y = 0; y < 512; y++) {
      for (let x = 0; x < 512; x++) {
        const i = (y * 512 + x) * 4;
        const largeGrain = Math.sin(x * 0.12) * Math.cos(y * 0.12) * 25;
        const fineGrain = (Math.random() - 0.5) * 35;
        const val = Math.min(255, Math.max(0, 128 + largeGrain + fineGrain));

        data[i] = val;
        data[i + 1] = val;
        data[i + 2] = val;
        data[i + 3] = 255;
      }
    }
    ctx.putImageData(imgData, 0, 0);

  } else if (fabricId === 'ripstop') {
    // Tactical Cyber Ripstop Grid
    ctx.fillStyle = '#7a7a7a';
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = '#b0b0b0';
    ctx.lineWidth = 3;
    const step = 32;

    for (let p = 0; p <= 512; p += step) {
      // Horizontal grid
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(512, p);
      ctx.stroke();

      // Vertical grid
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, 512);
      ctx.stroke();
    }

    // Micro cross-hatch fill
    const imgData = ctx.getImageData(0, 0, 512, 512);
    const data = imgData.data;
    for (let i = 0; i < data.length; i += 4) {
      const n = (Math.random() - 0.5) * 15;
      data[i] = Math.min(255, Math.max(0, data[i] + n));
      data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + n));
      data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + n));
    }
    ctx.putImageData(imgData, 0, 0);

  } else if (fabricId === 'chrome') {
    // Liquid Metallic Chrome Brushed
    const imgData = ctx.getImageData(0, 0, 512, 512);
    const data = imgData.data;

    for (let y = 0; y < 512; y++) {
      for (let x = 0; x < 512; x++) {
        const i = (y * 512 + x) * 4;
        const brush = (Math.random() - 0.5) * 8;
        const val = Math.min(255, Math.max(0, 128 + brush));

        data[i] = val;
        data[i + 1] = val;
        data[i + 2] = val;
        data[i + 3] = 255;
      }
    }
    ctx.putImageData(imgData, 0, 0);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  
  if (fabricId === 'ripstop') {
    texture.repeat.set(6, 6);
  } else if (fabricId === 'cotton' || fabricId === 'fleece') {
    texture.repeat.set(12, 12);
  } else {
    texture.repeat.set(10, 10);
  }

  texture.needsUpdate = true;
  textureCache.set(fabricId, texture);
  return texture;
}
