// Procedural canvas textures, star geometry and shared helpers for the 3D world.
import * as THREE from 'three';

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function rand() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function canvasTexture(w, h, draw, opts = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = opts.anisotropy || 8;
  if (opts.wrap) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
  }
  tex.needsUpdate = true;
  return tex;
}

// Soft white radial blob. Multiply it with any material color for glows/particles.
export function makeGlowTexture() {
  return canvasTexture(128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.22, 'rgba(255,255,255,0.82)');
    g.addColorStop(0.5, 'rgba(255,255,255,0.3)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
}

// Vertical beam gradient: bright at the bottom, gone at the top.
export function makeBeamTexture() {
  const tex = canvasTexture(16, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.45, 'rgba(255,255,255,0.12)');
    g.addColorStop(0.85, 'rgba(255,255,255,0.48)');
    g.addColorStop(1, 'rgba(255,255,255,0.92)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }, { wrap: true });
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

export function makeMoonTexture() {
  return canvasTexture(256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const halo = ctx.createRadialGradient(w / 2, h / 2, 34, w / 2, h / 2, w / 2);
    halo.addColorStop(0, 'rgba(255,244,214,0.5)');
    halo.addColorStop(0.45, 'rgba(255,225,188,0.2)');
    halo.addColorStop(1, 'rgba(255,220,180,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, w, h);
    const disc = ctx.createRadialGradient(w * 0.42, h * 0.4, 6, w / 2, h / 2, 58);
    disc.addColorStop(0, '#fffdf2');
    disc.addColorStop(0.6, '#ffeecb');
    disc.addColorStop(1, '#efcf9f');
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 58, 0, Math.PI * 2);
    ctx.fillStyle = disc;
    ctx.fill();
    ctx.globalAlpha = 0.16;
    ctx.fillStyle = '#b89366';
    for (const [x, y, r] of [[108, 102, 13], [142, 124, 9], [122, 144, 16], [152, 96, 6], [96, 134, 7], [137, 156, 6]]) {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}

// Lit-window facade for distant city blocks.
export function makeWindowTexture(seed, palette) {
  const rng = mulberry32(seed);
  return canvasTexture(256, 512, (ctx, w, h) => {
    const base = ctx.createLinearGradient(0, 0, 0, h);
    base.addColorStop(0, '#161c45');
    base.addColorStop(1, '#0a0e28');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);
    const cols = 6;
    const rows = 13;
    const padX = 18;
    const padY = 20;
    const cw = (w - padX * 2) / cols;
    const ch = (h - padY * 2) / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const lit = rng() < 0.4;
        const x = padX + c * cw + 5;
        const y = padY + r * ch + 6;
        const ww = cw - 10;
        const wh = ch - 12;
        if (lit) {
          ctx.globalAlpha = 0.55 + rng() * 0.4;
          ctx.fillStyle = palette[Math.floor(rng() * palette.length)];
          ctx.fillRect(x, y, ww, wh);
          if (rng() < 0.3) {
            ctx.globalAlpha = 0.55;
            ctx.fillStyle = '#0b1030';
            ctx.fillRect(x, y, ww, wh * (0.3 + rng() * 0.35));
          }
        } else {
          ctx.globalAlpha = 0.6;
          ctx.fillStyle = '#1d2757';
          ctx.fillRect(x, y, ww, wh);
        }
      }
    }
    ctx.globalAlpha = 1;
    // A few structural bands
    ctx.fillStyle = 'rgba(4,6,20,0.35)';
    for (let r = 0; r <= rows; r += 4) ctx.fillRect(0, padY + r * ch - 4, w, 6);
  });
}

// Neon sign: returns lit text plane + a blurred additive glow plane.
export function makeNeonTexture(text, color, opts = {}) {
  const W = 1024;
  const H = 384;
  const fontSize = opts.fontSize || 225;
  const main = document.createElement('canvas');
  main.width = W;
  main.height = H;
  const ctx = main.getContext('2d');
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const family = '"Lilita One", "Arial Black", Impact, sans-serif';
  ctx.font = `400 ${fontSize}px ${family}`;
  const y = H * 0.5 + (opts.offsetY || 0);
  const draw = (blur, fill, stroke, lineWidth, alpha = 1) => {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.shadowColor = color;
    ctx.shadowBlur = blur;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.strokeText(text, W / 2, y);
    ctx.fillStyle = fill;
    ctx.fillText(text, W / 2, y);
    ctx.restore();
  };
  draw(52, color, color, 22);
  draw(26, color, color, 18);
  draw(14, opts.core || '#fff9ee', color, 12);
  draw(6, opts.core || '#fff9ee', color, 3);
  if (opts.border) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 16;
    ctx.lineWidth = 5;
    const r = 46;
    ctx.beginPath();
    ctx.roundRect(24, 38, W - 48, H - 76, r);
    ctx.stroke();
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(main);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;

  // Blurred halo
  const glow = document.createElement('canvas');
  glow.width = W;
  glow.height = H;
  const gctx = glow.getContext('2d');
  try { gctx.filter = 'blur(20px)'; } catch { /* older browsers: glow without filter */ }
  gctx.globalAlpha = opts.glowAlpha ?? 0.9;
  gctx.drawImage(main, 0, 0);
  const glowTex = new THREE.CanvasTexture(glow);
  glowTex.colorSpace = THREE.SRGBColorSpace;
  glowTex.needsUpdate = true;
  return { map: tex, glowMap: glowTex };
}

// Stylised moonlit rooftop deck painted as one large texture.
export function makeArenaTexture(anisotropy = 8) {
  const W = 1536;
  const H = 1088;
  const u = W / 24; // pixels per world unit
  const rng = mulberry32(20260214);
  return canvasTexture(W, H, (ctx) => {
    ctx.fillStyle = '#121732';
    ctx.fillRect(0, 0, W, H);

    // Team-tinted halves
    let g = ctx.createLinearGradient(0, 0, W, 0);
    g.addColorStop(0, 'rgba(22, 160, 230, 0.24)');
    g.addColorStop(0.34, 'rgba(20, 32, 76, 0.02)');
    g.addColorStop(0.5, 'rgba(255, 198, 96, 0.07)');
    g.addColorStop(0.66, 'rgba(40, 30, 76, 0.02)');
    g.addColorStop(1, 'rgba(255, 112, 82, 0.24)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // Rubber roof tiles (1.5 x 1.5 unit grid, slight tonal variation)
    const tile = 1.75 * u;
    for (let ty = 0; ty < H / tile + 1; ty++) {
      for (let tx = 0; tx < W / tile + 1; tx++) {
        const shade = rng();
        ctx.fillStyle = shade > 0.5 ? `rgba(255,255,255,${0.012 + shade * 0.022})` : `rgba(0,0,0,${0.04 + shade * 0.08})`;
        const inset = 2.5;
        ctx.beginPath();
        ctx.roundRect(tx * tile + inset, ty * tile + inset, tile - inset * 2, tile - inset * 2, 9);
        ctx.fill();
      }
    }
    ctx.strokeStyle = 'rgba(3, 5, 18, 0.32)';
    ctx.lineWidth = 2;
    for (let tx = 0; tx <= W / tile + 1; tx++) {
      ctx.beginPath();
      ctx.moveTo(tx * tile, 0);
      ctx.lineTo(tx * tile, H);
      ctx.stroke();
    }
    for (let ty = 0; ty <= H / tile + 1; ty++) {
      ctx.beginPath();
      ctx.moveTo(0, ty * tile);
      ctx.lineTo(W, ty * tile);
      ctx.stroke();
    }

    // Wet neon reflections (blurred)
    ctx.save();
    try { ctx.filter = 'blur(18px)'; } catch { /* noop */ }
    const reflect = (x, y, rx, ry, color, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(1, ry / rx);
      const rg = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      rg.addColorStop(0, color.replace('A', String(alpha)));
      rg.addColorStop(1, color.replace('A', '0'));
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };
    reflect(W * 0.1, H * 0.24, 250, 90, 'rgba(47, 210, 255, A)', 0.34);
    reflect(W * 0.9, H * 0.24, 250, 90, 'rgba(255, 112, 82, A)', 0.34);
    reflect(W * 0.5, H * 0.5, 230, 150, 'rgba(255, 190, 80, A)', 0.2);
    reflect(W * 0.28, H * 0.78, 280, 100, 'rgba(88, 98, 255, A)', 0.2);
    reflect(W * 0.74, H * 0.8, 280, 90, 'rgba(255, 95, 170, A)', 0.12);
    ctx.restore();

    // Puddles
    for (const [px, py, rx, ry, col] of [
      [0.24, 0.68, 120, 52, 'rgba(60, 190, 255, 0.16)'], [0.7, 0.32, 140, 46, 'rgba(255, 128, 96, 0.14)'],
      [0.46, 0.85, 95, 34, 'rgba(255, 204, 102, 0.12)'], [0.57, 0.12, 88, 28, 'rgba(160, 144, 255, 0.16)'],
      [0.14, 0.42, 70, 38, 'rgba(60, 190, 255, 0.12)'], [0.86, 0.62, 82, 40, 'rgba(255, 128, 96, 0.12)'],
    ]) {
      ctx.save();
      ctx.translate(W * px, H * py);
      ctx.scale(1, ry / rx);
      const pg = ctx.createRadialGradient(0, 0, rx * 0.15, 0, 0, rx);
      pg.addColorStop(0, col);
      pg.addColorStop(0.7, col.replace(/0\.\d+\)/, '0.07)'));
      pg.addColorStop(1, 'rgba(8, 14, 40, 0)');
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Centre mark
    const cx = W / 2;
    const cy = H / 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = 'rgba(255, 208, 102, 0.34)';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(0, 0, 2.35 * u, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 4;
    ctx.setLineDash([14, 16]);
    ctx.beginPath();
    ctx.arc(0, 0, 1.55 * u, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    const cg = ctx.createRadialGradient(0, 0, 10, 0, 0, 1.5 * u);
    cg.addColorStop(0, 'rgba(255, 205, 95, 0.28)');
    cg.addColorStop(0.5, 'rgba(255, 170, 80, 0.09)');
    cg.addColorStop(1, 'rgba(255, 170, 80, 0)');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(0, 0, 1.5 * u, 0, Math.PI * 2);
    ctx.fill();
    // compass ticks
    ctx.strokeStyle = 'rgba(255, 220, 130, 0.28)';
    ctx.lineWidth = 5;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 2.55 * u, Math.sin(a) * 2.55 * u);
      ctx.lineTo(Math.cos(a) * 2.72 * u, Math.sin(a) * 2.72 * u);
      ctx.stroke();
    }
    ctx.restore();

    // Halfway line
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 5;
    ctx.setLineDash([20, 22]);
    ctx.beginPath();
    ctx.moveTo(cx, H * 0.055);
    ctx.lineTo(cx, H * 0.945);
    ctx.stroke();
    ctx.restore();

    // Painted goal zones
    const goalPx = 9.55 * u;
    for (const side of [-1, 1]) {
      const gx = cx + side * goalPx;
      const color = side < 0 ? 'rgba(85, 231, 255,' : 'rgba(255, 138, 98,';
      ctx.save();
      ctx.translate(gx, cy);
      const zg = ctx.createRadialGradient(0, 0, 20, 0, 0, 3.4 * u);
      zg.addColorStop(0, color + ' 0.22)');
      zg.addColorStop(0.55, color + ' 0.07)');
      zg.addColorStop(1, color + ' 0)');
      ctx.fillStyle = zg;
      ctx.beginPath();
      ctx.arc(0, 0, 3.4 * u, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = color + ' 0.32)';
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.arc(0, 0, 2.75 * u, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = color + ' 0.2)';
      ctx.lineWidth = 5;
      ctx.setLineDash([10, 14]);
      ctx.beginPath();
      ctx.arc(0, 0, 3.15 * u, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Painted team lettering on each half
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '400 118px "Lilita One", "Arial Black", sans-serif';
    ctx.fillStyle = 'rgba(85, 231, 255, 0.085)';
    ctx.fillText('CATS', cx - 5.7 * u, 0.24 * H);
    ctx.fillStyle = 'rgba(255, 138, 98, 0.09)';
    ctx.fillText('DOGS', cx + 5.7 * u, 0.76 * H);
    ctx.restore();

    // Paw-print trail across the deck
    const drawPaw = (x, y, angle, size, color) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(0, size * 0.22, size * 0.5, size * 0.4, 0, 0, Math.PI * 2);
      ctx.fill();
      for (const [tx, ty, rot] of [[-0.62, -0.28, -0.4], [-0.22, -0.62, -0.1], [0.22, -0.62, 0.1], [0.62, -0.28, 0.4]]) {
        ctx.save();
        ctx.translate(tx * size, ty * size);
        ctx.rotate(rot);
        ctx.beginPath();
        ctx.ellipse(0, 0, size * 0.2, size * 0.29, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    };
    drawPaw(W * 0.2, H * 0.82, -0.5, 46, 'rgba(85, 231, 255, 0.13)');
    drawPaw(W * 0.245, H * 0.74, -0.35, 42, 'rgba(85, 231, 255, 0.1)');
    drawPaw(W * 0.31, H * 0.86, -0.55, 38, 'rgba(85, 231, 255, 0.08)');
    drawPaw(W * 0.8, H * 0.18, 2.6, 46, 'rgba(255, 138, 98, 0.13)');
    drawPaw(W * 0.755, H * 0.26, 2.75, 42, 'rgba(255, 138, 98, 0.1)');
    drawPaw(W * 0.69, H * 0.14, 2.55, 38, 'rgba(255, 138, 98, 0.08)');

    // Corner hazard stripes
    const stripe = (x, y, w, h) => {
      ctx.save();
      ctx.beginPath();
      ctx.rect(x, y, w, h);
      ctx.clip();
      ctx.fillStyle = 'rgba(255, 204, 96, 0.16)';
      for (let i = -h; i < w + h; i += 34) {
        ctx.beginPath();
        ctx.moveTo(x + i, y);
        ctx.lineTo(x + i + 17, y);
        ctx.lineTo(x + i + 17 - h, y + h);
        ctx.lineTo(x + i - h, y + h);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    };
    stripe(0, 0, 150, 26);
    stripe(W - 150, 0, 150, 26);
    stripe(0, H - 26, 150, 26);
    stripe(W - 150, H - 26, 150, 26);

    // Fine scuffs & speckles
    for (let i = 0; i < 700; i++) {
      ctx.fillStyle = `rgba(${rng() > 0.5 ? '255,255,255' : '0,0,0'},${0.015 + rng() * 0.04})`;
      const r = 1 + rng() * 2.5;
      ctx.beginPath();
      ctx.arc(rng() * W, rng() * H, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(0,0,0,0.16)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 14; i++) {
      let x = 80 + rng() * (W - 160);
      let y = 80 + rng() * (H - 160);
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let k = 0; k < 4; k++) {
        x += (rng() - 0.5) * 90;
        y += (rng() - 0.5) * 60;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }, { anisotropy });
}

// Extruded 5-point star used for moon-treats, carrying orbits and stun stars.
export function makeStarGeometry(outer = 1, inner = 0.48, depth = 0.32) {
  const shape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.11,
    bevelSize: 0.1,
    bevelSegments: 2,
    curveSegments: 2,
  });
  geo.center();
  geo.computeVertexNormals();
  return geo;
}

// Round avatar / name label for critters.
export function makeLabelTexture(text, accent, local = false) {
  const W = 512;
  const H = 128;
  return canvasTexture(W, H, (ctx) => {
    const label = text.slice(0, 14);
    ctx.clearRect(0, 0, W, H);
    ctx.font = '900 46px Nunito, "Segoe UI", sans-serif';
    const tw = Math.min(430, ctx.measureText(label).width);
    const bw = tw + 74;
    const bx = (W - bw) / 2;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.55)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 5;
    ctx.fillStyle = local ? 'rgba(9, 12, 34, 0.95)' : 'rgba(8, 11, 30, 0.82)';
    ctx.beginPath();
    ctx.roundRect(bx, 24, bw, 80, 40);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = local ? '#fff6dd' : accent;
    ctx.lineWidth = local ? 6 : 4;
    ctx.beginPath();
    ctx.roundRect(bx, 24, bw, 80, 40);
    ctx.stroke();
    if (local) {
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(bx + 30, 64, 7, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = local ? '#ffffff' : '#f4f2ff';
    ctx.fillText(label, W / 2 + (local ? 8 : 0), 66);
  });
}
