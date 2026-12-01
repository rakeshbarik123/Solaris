/**
 * SOLARIS — High-Detail Procedural Planetary Texture & Bump Generator
 * Produces deterministic 1024x512 scientific-style canvas textures with
 * zero external hotlink fragility.
 */

import * as THREE from 'three';

const textureCache = new Map();

function seededRandom(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function createCanvas(w = 1024, h = 512) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return { canvas, ctx: canvas.getContext('2d') };
}

function drawCraters(ctx, w, h, rand, count, minR, maxR, darkAlpha = 0.24) {
  for (let i = 0; i < count; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const r = minR + rand() * (maxR - minR);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(22, 20, 18, ${darkAlpha * (0.35 + rand() * 0.65)})`;
    ctx.fill();
    ctx.lineWidth = Math.max(1, r * 0.14);
    ctx.strokeStyle = `rgba(240, 235, 225, ${darkAlpha * 0.6})`;
    ctx.stroke();
  }
}

function drawAtmosphericBands(ctx, w, h, rand, palette, turbulence = 8) {
  const bandCount = 34;
  for (let i = 0; i < bandCount; i++) {
    const y = (i / bandCount) * h;
    const bandH = h / bandCount + 3;
    ctx.fillStyle = palette[i % palette.length];
    ctx.fillRect(0, y, w, bandH);
  }
  for (let i = 0; i < 240; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const rx = 28 + rand() * 120;
    const ry = 2 + rand() * turbulence;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, (rand() - 0.5) * 0.08, 0, Math.PI * 2);
    ctx.fillStyle = palette[Math.floor(rand() * palette.length)];
    ctx.globalAlpha = 0.25;
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export function getPlanetTexture(id) {
  if (textureCache.has(id)) return textureCache.get(id);

  const w = 1024;
  const h = 512;
  const { canvas, ctx } = createCanvas(w, h);
  const rand = seededRandom(id.split('').reduce((a, c) => a + c.charCodeAt(0) * 31, 17));

  if (id === 'sun') {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#ff8614');
    grad.addColorStop(0.5, '#ffd873');
    grad.addColorStop(1, '#ff7710');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Solar granulation cells
    for (let i = 0; i < 1400; i++) {
      ctx.beginPath();
      ctx.arc(rand() * w, rand() * h, 2 + rand() * 12, 0, Math.PI * 2);
      ctx.fillStyle = rand() > 0.42 ? 'rgba(255, 248, 210, 0.24)' : 'rgba(210, 70, 8, 0.2)';
      ctx.fill();
    }
    // Sunspot groups
    for (let i = 0; i < 18; i++) {
      const sx = rand() * w;
      const sy = h * 0.25 + rand() * h * 0.5;
      ctx.beginPath();
      ctx.arc(sx, sy, 4 + rand() * 8, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(120, 32, 4, 0.55)';
      ctx.fill();
    }
  } else if (id === 'mercury') {
    ctx.fillStyle = '#8b8780';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 320; i++) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(178,173,166,0.2)' : 'rgba(65,63,60,0.24)';
      ctx.beginPath();
      ctx.arc(rand() * w, rand() * h, 8 + rand() * 38, 0, Math.PI * 2);
      ctx.fill();
    }
    drawCraters(ctx, w, h, rand, 240, 2, 22, 0.34);
  } else if (id === 'venus') {
    drawAtmosphericBands(ctx, w, h, rand, ['#d7ac65', '#e9cc8e', '#c8944c', '#f0dbb0'], 14);
    ctx.strokeStyle = 'rgba(255, 242, 210, 0.16)';
    ctx.lineWidth = 5;
    for (let i = 0; i < 22; i++) {
      const x = rand() * w;
      const y = h * 0.18 + rand() * h * 0.64;
      ctx.beginPath();
      ctx.moveTo(x - 60, y - 18);
      ctx.quadraticCurveTo(x, y, x - 60, y + 18);
      ctx.stroke();
    }
  } else if (id === 'earth') {
    const ocean = ctx.createLinearGradient(0, 0, 0, h);
    ocean.addColorStop(0, '#0f2f69');
    ocean.addColorStop(0.5, '#1754a8');
    ocean.addColorStop(1, '#0e2d63');
    ctx.fillStyle = ocean;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 52; i++) {
      const cx = rand() * w;
      const cy = 58 + rand() * (h - 116);
      const rx = 18 + rand() * 68;
      const ry = 14 + rand() * 44;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx + 7, ry + 5, rand() * Math.PI, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(42, 126, 178, 0.32)';
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
      ctx.fillStyle = rand() > 0.34 ? '#357446' : '#9b8c5c';
      ctx.fill();
    }
    ctx.fillStyle = '#eef5ff';
    ctx.fillRect(0, 0, w, 26);
    ctx.fillRect(0, h - 28, w, 28);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
    for (let i = 0; i < 160; i++) {
      ctx.beginPath();
      ctx.ellipse(rand() * w, rand() * h, 18 + rand() * 72, 3 + rand() * 9, (rand() - 0.5) * 0.3, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (id === 'mars') {
    ctx.fillStyle = '#bd5532';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 120; i++) {
      ctx.fillStyle = rand() > 0.45 ? 'rgba(92, 36, 20, 0.34)' : 'rgba(226, 124, 78, 0.26)';
      ctx.beginPath();
      ctx.ellipse(rand() * w, rand() * h, 18 + rand() * 65, 10 + rand() * 34, rand(), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(72, 26, 14, 0.65)';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(w * 0.35, h * 0.52);
    ctx.quadraticCurveTo(w * 0.48, h * 0.49, w * 0.58, h * 0.54);
    ctx.stroke();

    drawCraters(ctx, w, h, rand, 110, 2, 16, 0.24);
    ctx.fillStyle = '#f4f7fc';
    ctx.fillRect(0, 0, w, 18);
    ctx.fillRect(0, h - 18, w, 18);
  } else if (id === 'jupiter') {
    drawAtmosphericBands(
      ctx,
      w,
      h,
      rand,
      ['#dbb995', '#c5804f', '#ead7bc', '#a6653e', '#d6a273', '#f2e4ce'],
      8
    );
    for (let i = 0; i < 12; i++) {
      ctx.beginPath();
      ctx.ellipse(rand() * w, h * 0.25 + rand() * h * 0.5, 10 + rand() * 12, 5 + rand() * 5, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(248, 240, 228, 0.68)';
      ctx.fill();
    }
    ctx.beginPath();
    ctx.ellipse(w * 0.62, h * 0.64, 46, 26, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#b94830';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#ebc098';
    ctx.stroke();
  } else if (id === 'saturn') {
    drawAtmosphericBands(ctx, w, h, rand, ['#e7d29e', '#d3b57d', '#f1e3be', '#c7a569'], 6);
    const polarTop = ctx.createLinearGradient(0, 0, 0, 56);
    polarTop.addColorStop(0, 'rgba(110, 122, 130, 0.48)');
    polarTop.addColorStop(1, 'rgba(110, 122, 130, 0)');
    ctx.fillStyle = polarTop;
    ctx.fillRect(0, 0, w, 56);
  } else if (id === 'uranus') {
    drawAtmosphericBands(ctx, w, h, rand, ['#87d6e4', '#9de4ef', '#75c4d6', '#abecf4'], 4);
  } else if (id === 'neptune') {
    drawAtmosphericBands(ctx, w, h, rand, ['#2b54c4', '#3b6be2', '#2244a4', '#4e7ff0'], 6);
    ctx.beginPath();
    ctx.ellipse(w * 0.42, h * 0.58, 34, 18, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(18, 35, 96, 0.62)';
    ctx.fill();
    ctx.fillStyle = 'rgba(220, 238, 255, 0.52)';
    for (let i = 0; i < 24; i++) {
      ctx.beginPath();
      ctx.ellipse(rand() * w, 72 + rand() * (h - 144), 24 + rand() * 50, 3.2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    ctx.fillStyle = '#9aa0a6';
    ctx.fillRect(0, 0, w, h);
    drawCraters(ctx, w, h, rand, 140, 2, 22, 0.3);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  textureCache.set(id, texture);
  return texture;
}

export function getPlanetBumpTexture(id) {
  const key = `bump-${id}`;
  if (textureCache.has(key)) return textureCache.get(key);
  if (!['mercury', 'mars', 'earth'].includes(id)) return null;

  const w = 512;
  const h = 256;
  const { canvas, ctx } = createCanvas(w, h);
  const rand = seededRandom(id.charCodeAt(0) * 97 + 13);

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, w, h);

  if (id === 'earth') {
    for (let i = 0; i < 42; i++) {
      ctx.beginPath();
      ctx.ellipse(rand() * w, 28 + rand() * (h - 56), 12 + rand() * 34, 8 + rand() * 20, rand(), 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(215, 215, 215, 0.55)';
      ctx.fill();
    }
  } else {
    drawCraters(ctx, w, h, rand, 140, 2, 13, 0.45);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}

export function getRingTexture(id = 'saturn') {
  const key = `ring-${id}`;
  if (textureCache.has(key)) return textureCache.get(key);

  const w = 1024;
  const h = 32;
  const { canvas, ctx } = createCanvas(w, h);
  const grad = ctx.createLinearGradient(0, 0, w, 0);

  if (id === 'uranus') {
    grad.addColorStop(0.0, 'rgba(170, 230, 242, 0.0)');
    grad.addColorStop(0.32, 'rgba(170, 230, 242, 0.25)');
    grad.addColorStop(0.54, 'rgba(170, 230, 242, 0.08)');
    grad.addColorStop(0.82, 'rgba(170, 230, 242, 0.34)');
    grad.addColorStop(1.0, 'rgba(170, 230, 242, 0.0)');
  } else {
    grad.addColorStop(0.0, 'rgba(220, 200, 165, 0.0)');
    grad.addColorStop(0.12, 'rgba(210, 188, 150, 0.38)');
    grad.addColorStop(0.24, 'rgba(232, 214, 178, 0.72)');
    grad.addColorStop(0.42, 'rgba(242, 226, 192, 0.90)');
    grad.addColorStop(0.51, 'rgba(70, 62, 52, 0.10)'); // Cassini Division
    grad.addColorStop(0.59, 'rgba(230, 212, 176, 0.78)');
    grad.addColorStop(0.79, 'rgba(218, 198, 164, 0.62)');
    grad.addColorStop(0.83, 'rgba(90, 80, 68, 0.16)'); // Encke Gap
    grad.addColorStop(0.89, 'rgba(210, 190, 156, 0.45)');
    grad.addColorStop(1.0, 'rgba(205, 185, 150, 0.0)');
  }

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}

export function getSunGlowTexture() {
  const key = 'sun-glow';
  if (textureCache.has(key)) return textureCache.get(key);

  const size = 256;
  const { canvas, ctx } = createCanvas(size, size);
  const grad = ctx.createRadialGradient(size / 2, size / 2, 14, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255, 242, 198, 0.96)');
  grad.addColorStop(0.26, 'rgba(255, 178, 72, 0.52)');
  grad.addColorStop(0.58, 'rgba(255, 114, 28, 0.16)');
  grad.addColorStop(1, 'rgba(255, 90, 10, 0.0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}

export function getAtmosphereGlowTexture(rgb = '100, 181, 255') {
  const key = `atmo-${rgb}`;
  if (textureCache.has(key)) return textureCache.get(key);

  const size = 128;
  const { canvas, ctx } = createCanvas(size, size);
  const grad = ctx.createRadialGradient(size / 2, size / 2, size * 0.34, size / 2, size / 2, size * 0.5);
  grad.addColorStop(0, `rgba(${rgb}, 0.0)`);
  grad.addColorStop(0.68, `rgba(${rgb}, 0.22)`);
  grad.addColorStop(0.86, `rgba(${rgb}, 0.34)`);
  grad.addColorStop(1, `rgba(${rgb}, 0.0)`);

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}
