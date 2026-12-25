import * as THREE from 'three';

export function makeCanvasTexture(width, height, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  draw(ctx, width, height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

let _heart, _sparkle, _petal, _glow;

export function heartTexture() {
  if (_heart) return _heart;
  _heart = makeCanvasTexture(128, 128, (ctx) => {
    ctx.clearRect(0, 0, 128, 128);
    ctx.save();
    ctx.translate(64, 60);
    ctx.scale(2.45, 2.45);
    ctx.shadowColor = 'rgba(0,0,0,.22)';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 2;
    ctx.beginPath();
    ctx.moveTo(0, 17);
    ctx.bezierCurveTo(-23, 1, -24, -19, -10, -22);
    ctx.bezierCurveTo(-4, -23.5, 0, -18, 0, -13.5);
    ctx.bezierCurveTo(0, -18, 4, -23.5, 10, -22);
    ctx.bezierCurveTo(24, -19, 23, 1, 0, 17);
    ctx.closePath();
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();
  });
  return _heart;
}

export function sparkleTexture() {
  if (_sparkle) return _sparkle;
  _sparkle = makeCanvasTexture(128, 128, (ctx) => {
    ctx.clearRect(0, 0, 128, 128);
    const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 60);
    g.addColorStop(0, 'rgba(255,255,255,.85)');
    g.addColorStop(0.35, 'rgba(255,255,255,.28)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    ctx.translate(64, 64);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
      const r = i % 2 === 0 ? 54 : 12;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
  });
  return _sparkle;
}

export function petalTexture() {
  if (_petal) return _petal;
  _petal = makeCanvasTexture(64, 64, (ctx) => {
    ctx.clearRect(0, 0, 64, 64);
    const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 31);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.72, 'rgba(255,255,255,.95)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(32, 32, 28, 20, 0.5, 0, Math.PI * 2);
    ctx.fill();
  });
  return _petal;
}

export function glowTexture() {
  if (_glow) return _glow;
  _glow = makeCanvasTexture(128, 128, (ctx) => {
    ctx.clearRect(0, 0, 128, 128);
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.22, 'rgba(255,255,255,.62)');
    g.addColorStop(0.55, 'rgba(255,255,255,.18)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
  });
  return _glow;
}
