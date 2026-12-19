export const lerp = (a, b, t) => a + (b - a) * t;

export const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

export function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

export function getHoldCycle(tSec, period = 6.2, holdLabel = '유지', moveLabel = '동작 수행') {
  const u = (((tSec % period) + period) % period) / period;
  if (u < 0.22) return { p: 0, phase: '준비 · 호흡' };
  if (u < 0.45) {
    const k = easeInOut((u - 0.22) / 0.23);
    return { p: k, phase: moveLabel };
  }
  if (u < 0.78) return { p: 1, phase: holdLabel };
  const k = easeInOut((u - 0.78) / 0.22);
  return { p: 1 - k, phase: '천천히 복귀' };
}

export function getWaveCycle(tSec, period = 5.2) {
  const u = (((tSec % period) + period) % period) / period;
  const s = 0.5 - 0.5 * Math.cos(u * Math.PI * 2);
  return { s, u };
}

export function f(n) {
  return Number(n).toFixed(1);
}

// Flat vector pilates / physical-care palette (opaque, zero joint-seam artifacts)
export const PALETTE = {
  skin: '#F5C6A5',
  skinBack: '#E3AF8C',
  hair: '#2B3344',
  top: '#14B8A6',
  topDark: '#0D9488',
  topSleeve: '#2DD4BF',
  pants: '#334155',
  pantsBack: '#1E293B',
  shoe: '#F8FAFC',
  shoeAccent: '#14B8A6',
};

/**
 * Shared studio soft-glow & prop gradients injected inside each SVG
 */
export function studioDefs(uid = 'g') {
  return `
    <defs>
      <linearGradient id="${uid}-mat" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#99F6E4" stop-opacity="0.72" />
        <stop offset="100%" stop-color="#0D9488" stop-opacity="0.38" />
      </linearGradient>
      <linearGradient id="${uid}-pillow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96" />
        <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.92" />
      </linearGradient>
      <linearGradient id="${uid}-pillow-mint" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#CCFBF1" />
        <stop offset="100%" stop-color="#5EEAD4" />
      </linearGradient>
      <linearGradient id="${uid}-bed" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E2E8F0" />
        <stop offset="100%" stop-color="#94A3B8" />
      </linearGradient>
      <linearGradient id="${uid}-wood" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#D6B28D" />
        <stop offset="100%" stop-color="#9E7652" />
      </linearGradient>
      <linearGradient id="${uid}-screen" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#38BDF8" />
        <stop offset="100%" stop-color="#818CF8" />
      </linearGradient>
      <radialGradient id="${uid}-glow-engage" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.68" />
        <stop offset="65%" stop-color="#F59E0B" stop-opacity="0.2" />
        <stop offset="100%" stop-color="#F59E0B" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="${uid}-glow-relax" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.68" />
        <stop offset="65%" stop-color="#38BDF8" stop-opacity="0.2" />
        <stop offset="100%" stop-color="#38BDF8" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="${uid}-glow-good" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#14B8A6" stop-opacity="0.62" />
        <stop offset="65%" stop-color="#14B8A6" stop-opacity="0.18" />
        <stop offset="100%" stop-color="#14B8A6" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="${uid}-glow-danger" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#EF4444" stop-opacity="0.7" />
        <stop offset="65%" stop-color="#EF4444" stop-opacity="0.22" />
        <stop offset="100%" stop-color="#EF4444" stop-opacity="0" />
      </radialGradient>
      <filter id="${uid}-shadow" x="-15%" y="-15%" width="130%" height="140%">
        <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#0F172A" flood-opacity="0.13" />
      </filter>
    </defs>
  `;
}

function segmentPath(x1, y1, x2, y2, r1, r2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;

  const p1x = x1 + nx * r1;
  const p1y = y1 + ny * r1;
  const p2x = x2 + nx * r2;
  const p2y = y2 + ny * r2;
  const p3x = x2 - nx * r2;
  const p3y = y2 - ny * r2;
  const p4x = x1 - nx * r1;
  const p4y = y1 - ny * r1;

  return [
    `M ${f(p1x)} ${f(p1y)}`,
    `L ${f(p2x)} ${f(p2y)}`,
    `A ${f(r2)} ${f(r2)} 0 0 1 ${f(p3x)} ${f(p3y)}`,
    `L ${f(p4x)} ${f(p4y)}`,
    `A ${f(r1)} ${f(r1)} 0 0 1 ${f(p1x)} ${f(p1y)}`,
    'Z',
  ].join(' ');
}

/**
 * Seamless single tapered limb segment (opaque flat color, no stroke)
 */
export function seamlessSegment(x1, y1, x2, y2, r1, r2, color = PALETTE.skin) {
  return `<path d="${segmentPath(x1, y1, x2, y2, r1, r2)}" fill="${color}" stroke="none" />`;
}

/**
 * Seamless two-segment bent limb (shoulder->elbow->wrist or hip->knee->ankle)
 * Rendered in a single opaque flat color with stroke="none" so no joint seam or hole appears.
 */
export function seamlessLimb(x1, y1, jx, jy, x2, y2, r1, rMid, r2, color = PALETTE.skin) {
  return `<g fill="${color}" stroke="none">
    <path d="${segmentPath(x1, y1, jx, jy, r1, rMid)}" />
    <path d="${segmentPath(jx, jy, x2, y2, rMid, r2)}" />
    <circle cx="${f(jx)}" cy="${f(jy)}" r="${f(rMid)}" />
  </g>`;
}

/**
 * Seamless concave neck connecting deep inside torso/collar (sx,sy) to inside head (hx,hy).
 * Prevents any white gap regardless of head rotation.
 */
export function seamlessNeck(sx, sy, hx, hy, rShoulder = 11, rHead = 8.8, color = PALETTE.skin) {
  const dx = hx - sx;
  const dy = hy - sy;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;

  // Extend slightly inside both torso and head to guarantee zero gap
  const ax = sx - ux * 5;
  const ay = sy - uy * 5;
  const bx = hx + ux * 6;
  const by = hy + uy * 6;

  const p1x = ax + nx * rShoulder;
  const p1y = ay + ny * rShoulder;
  const p2x = bx + nx * rHead;
  const p2y = by + ny * rHead;
  const p3x = bx - nx * rHead;
  const p3y = by - ny * rHead;
  const p4x = ax - nx * rShoulder;
  const p4y = ay - ny * rShoulder;

  const midX = (ax + bx) * 0.5;
  const midY = (ay + by) * 0.5;
  const midW = (rShoulder + rHead) * 0.46;

  const d = [
    `M ${f(p1x)} ${f(p1y)}`,
    `Q ${f(midX + nx * midW)} ${f(midY + ny * midW)} ${f(p2x)} ${f(p2y)}`,
    `L ${f(p3x)} ${f(p3y)}`,
    `Q ${f(midX - nx * midW)} ${f(midY - ny * midW)} ${f(p4x)} ${f(p4y)}`,
    'Z',
  ].join(' ');

  return `<path d="${d}" fill="${color}" stroke="none" />`;
}

/**
 * Contoured pilates torso silhouette (side profile) with natural chest/waist curve and collar
 */
export function contouredTorso(hipX, hipY, shoulderX, shoulderY, hipR = 15, chestR = 16, fill = PALETTE.top, facing = 1) {
  const dx = shoulderX - hipX;
  const dy = shoulderY - hipY;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  // Front normal points in facing direction relative to torso axis
  const nx = -uy * facing;
  const ny = ux * facing;

  const waistX = lerp(hipX, shoulderX, 0.46);
  const waistY = lerp(hipY, shoulderY, 0.46);
  const waistR = Math.min(hipR, chestR) * 0.88;

  const fHipX = hipX + nx * hipR;
  const fHipY = hipY + ny * hipR;
  const fWaistX = waistX + nx * waistR;
  const fWaistY = waistY + ny * waistR;
  const fChestX = shoulderX + nx * (chestR * 1.04);
  const fChestY = shoulderY + ny * (chestR * 1.04);

  const bChestX = shoulderX - nx * (chestR * 0.96);
  const bChestY = shoulderY - ny * (chestR * 0.96);
  const bWaistX = waistX - nx * (waistR * 0.96);
  const bWaistY = waistY - ny * (waistR * 0.96);
  const bHipX = hipX - nx * hipR;
  const bHipY = hipY - ny * hipR;

  const topCapX = shoulderX + ux * 7;
  const topCapY = shoulderY + uy * 7;
  const botCapX = hipX - ux * 6;
  const botCapY = hipY - uy * 6;

  const d = [
    `M ${f(fHipX)} ${f(fHipY)}`,
    `Q ${f(fWaistX)} ${f(fWaistY)} ${f(fChestX)} ${f(fChestY)}`,
    `Q ${f(topCapX)} ${f(topCapY)} ${f(bChestX)} ${f(bChestY)}`,
    `Q ${f(bWaistX)} ${f(bWaistY)} ${f(bHipX)} ${f(bHipY)}`,
    `Q ${f(botCapX)} ${f(botCapY)} ${f(fHipX)} ${f(fHipY)}`,
    'Z',
  ].join(' ');

  return `<path d="${d}" fill="${fill}" stroke="none" />`;
}

/**
 * Sleek rounded sneaker / foot
 */
export function shoe(x, y, angleDeg = 0, facing = 1) {
  return `
    <g transform="translate(${f(x)}, ${f(y)}) rotate(${f(angleDeg)}) scale(${facing}, 1)">
      <path d="M -8 -4 C -8 -8, 4 -9, 13 -3 C 17 0, 18 5, 15 7 L -7 7 C -10 7, -10 1, -8 -4 Z" fill="${PALETTE.shoe}" stroke="#334155" stroke-width="1.2" />
      <path d="M -8 4 L 16 4 C 16 6.2, 14 7.2, 11 7.2 L -7 7.2 Z" fill="${PALETTE.shoeAccent}" />
    </g>
  `;
}

/**
 * Soft hand / palm
 */
export function hand(x, y, r = 5.6, color = PALETTE.skin) {
  return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${color}" stroke="none" />`;
}

/**
 * Soft studio glow zone for muscle activation / stretch / danger
 */
export function glowZone(cx, cy, rx, ry, kind = 'relax', opacity = 0.85, rot = 0, uid = 'g') {
  const tr = rot ? ` transform="rotate(${f(rot)} ${f(cx)} ${f(cy)})"` : '';
  return `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="url(#${uid}-glow-${kind})" opacity="${f(opacity)}"${tr} />`;
}

/**
 * Graceful flat-vector side-profile head with smooth jawline, editorial hair,
 * and independent gazeAngleDeg (for looking down with eyes without bending neck).
 */
export function sideHead(cx, cy, r = 21, angleDeg = 0, facing = 1, opts = {}) {
  const {
    showGaze = false,
    gazeLen = 84,
    gazeAngleDeg = 0,
    gazeColor = 'var(--accent)',
    hairBun = true,
  } = opts;

  const eyeX = r * 0.62;
  const eyeY = -r * 0.06 + (gazeAngleDeg > 15 ? 1.8 : gazeAngleDeg < -15 ? -1.5 : 0);
  const gazeRad = (gazeAngleDeg * Math.PI) / 180;
  const gx2 = eyeX + Math.cos(gazeRad) * gazeLen;
  const gy2 = eyeY + Math.sin(gazeRad) * gazeLen;

  const gaze = showGaze
    ? `<line x1="${f(eyeX)}" y1="${f(eyeY)}" x2="${f(gx2)}" y2="${f(gy2)}" stroke="${gazeColor}" stroke-width="2" stroke-dasharray="5 4" opacity="0.9" />`
    : '';

  const bun = hairBun
    ? `<circle cx="${f(-r * 0.96)}" cy="${f(-r * 0.14)}" r="${f(r * 0.4)}" fill="${PALETTE.hair}" />`
    : '';

  return `
    <g transform="translate(${f(cx)}, ${f(cy)}) rotate(${f(angleDeg)}) scale(${facing}, 1)">
      ${bun}
      <!-- 얼굴 윤곽 (외곽선 없이 부드러운 턱선) -->
      <path d="M ${f(-r * 0.72)} ${f(r * 0.54)}
               C ${f(-r * 1.02)} ${f(r * 0.05)}, ${f(-r * 0.92)} ${f(-r * 0.95)}, ${f(0)} ${f(-r * 0.98)}
               C ${f(r * 0.68)} ${f(-r * 0.98)}, ${f(r * 0.96)} ${f(-r * 0.48)}, ${f(r * 0.93)} ${f(-r * 0.05)}
               L ${f(r * 1.07)} ${f(r * 0.14)}
               Q ${f(r * 0.94)} ${f(r * 0.28)} ${f(r * 0.87)} ${f(r * 0.34)}
               C ${f(r * 0.84)} ${f(r * 0.72)}, ${f(r * 0.54)} ${f(r * 0.94)}, ${f(r * 0.12)} ${f(r * 0.92)}
               C ${f(-r * 0.28)} ${f(r * 0.92)}, ${f(-r * 0.56)} ${f(r * 0.76)}, ${f(-r * 0.72)} ${f(r * 0.54)} Z"
            fill="${PALETTE.skin}" stroke="none" />
      <!-- 은은한 턱 음영 -->
      <path d="M ${f(r * 0.12)} ${f(r * 0.88)} Q ${f(r * 0.52)} ${f(r * 0.88)} ${f(r * 0.74)} ${f(r * 0.66)}"
            fill="none" stroke="rgba(160,100,70,0.22)" stroke-width="1.5" stroke-linecap="round" />
      <!-- 머리카락 -->
      <path d="M ${f(-r * 0.82)} ${f(r * 0.36)}
               C ${f(-r * 1.08)} ${f(-r * 0.2)}, ${f(-r * 0.92)} ${f(-r * 1.06)}, ${f(r * 0.06)} ${f(-r * 1.05)}
               C ${f(r * 0.68)} ${f(-r * 1.04)}, ${f(r * 0.98)} ${f(-r * 0.68)}, ${f(r * 0.86)} ${f(-r * 0.36)}
               C ${f(r * 0.54)} ${f(-r * 0.48)}, ${f(r * 0.12)} ${f(-r * 0.45)}, ${f(-r * 0.16)} ${f(-r * 0.2)}
               C ${f(-r * 0.32)} ${f(-r * 0.04)}, ${f(-r * 0.36)} ${f(r * 0.24)}, ${f(-r * 0.52)} ${f(r * 0.42)}
               Z"
            fill="${PALETTE.hair}" />
      <!-- 헤어 하이라이트 -->
      <path d="M ${f(-r * 0.42)} ${f(-r * 0.72)} Q ${f(r * 0.06)} ${f(-r * 0.86)} ${f(r * 0.46)} ${f(-r * 0.68)}" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2" stroke-linecap="round" />
      <!-- 눈썹·눈·볼·미소 -->
      <path d="M ${f(r * 0.44)} ${f(-r * 0.26)} Q ${f(r * 0.62)} ${f(-r * 0.34)} ${f(r * 0.76)} ${f(-r * 0.25)}" fill="none" stroke="#334155" stroke-width="1.5" stroke-linecap="round" />
      <circle cx="${f(eyeX)}" cy="${f(eyeY)}" r="2.2" fill="#1E293B" />
      <ellipse cx="${f(r * 0.46)}" cy="${f(r * 0.22)}" rx="4" ry="2.4" fill="#F43F5E" opacity="0.22" />
      <path d="M ${f(r * 0.56)} ${f(r * 0.44)} Q ${f(r * 0.72)} ${f(r * 0.52)} ${f(r * 0.82)} ${f(r * 0.42)}" fill="none" stroke="#9A6B52" stroke-width="1.5" stroke-linecap="round" />
      <!-- 귀 -->
      <circle cx="${f(-r * 0.18)}" cy="${f(r * 0.12)}" r="3.8" fill="${PALETTE.skinBack}" />
      ${gaze}
    </g>
  `;
}

/**
 * Yoga mat with soft shadow and rounded ends
 */
export function yogaMat(x = 34, y = 244, w = 412, h = 11, uid = 'g') {
  return `
    <ellipse cx="${f(x + w / 2)}" cy="${f(y + h + 4)}" rx="${f(w * 0.48)}" ry="6" fill="#0F172A" opacity="0.09" />
    <rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="5.5" fill="url(#${uid}-mat)" stroke="var(--accent)" stroke-opacity="0.45" stroke-width="1.3" />
  `;
}

/**
 * Plush curved pillow / cushion
 */
export function plushPillow(x, y, w, h, mint = false, uid = 'g') {
  const fill = mint ? `url(#${uid}-pillow-mint)` : `url(#${uid}-pillow)`;
  const stroke = mint ? 'var(--accent)' : '#94A3B8';
  return `
    <g filter="url(#${uid}-shadow)">
      <rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(Math.min(h * 0.48, 16))}" fill="${fill}" stroke="${stroke}" stroke-width="1.6" />
      <path d="M ${f(x + w * 0.2)} ${f(y + h * 0.35)} Q ${f(x + w * 0.5)} ${f(y + h * 0.2)} ${f(x + w * 0.8)} ${f(y + h * 0.35)}" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.65" />
    </g>
  `;
}

/**
 * Delicate spine alignment guide curve
 */
export function spineLine(d, color = 'var(--good)', width = 3.2, dash = '5 4') {
  return `
    <path d="${d}" fill="none" stroke="${color}" stroke-width="${width + 3}" stroke-linecap="round" opacity="0.16" />
    <path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-dasharray="${dash}" opacity="0.92" />
  `;
}

export function labelPill(x, y, text, color = 'var(--text)', bg = 'var(--bg-elevated)', border = 'var(--border)', uid = 'g') {
  const estW = Math.max(58, text.length * 10.6 + 22);
  return `
    <g transform="translate(${f(x)}, ${f(y)})" filter="url(#${uid}-shadow)">
      <rect x="${f(-estW / 2)}" y="-12" width="${f(estW)}" height="24" rx="12" fill="${bg}" stroke="${border}" stroke-width="1.4" />
      <text x="0" y="4" text-anchor="middle" font-size="11" font-weight="700" fill="${color}" font-family="inherit">${text}</text>
    </g>
  `;
}

export function arrow(x1, y1, x2, y2, color = 'var(--accent)', width = 2.6) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const head = 8.5;
  const ax = x2 - ux * head - uy * (head * 0.62);
  const ay = y2 - uy * head + ux * (head * 0.62);
  const bx = x2 - ux * head + uy * (head * 0.62);
  const by = y2 - uy * head - ux * (head * 0.62);
  return `
    <g opacity="0.96">
      <line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2 - ux * 3)}" y2="${f(y2 - uy * 3)}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" />
      <polyline points="${f(ax)},${f(ay)} ${f(x2)},${f(y2)} ${f(bx)},${f(by)}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" />
    </g>
  `;
}

export function warnBurst(x, y, r = 16, text = '주의', uid = 'g') {
  return `
    <g class="svg-pulse">
      <circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="url(#${uid}-glow-danger)" />
      <circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.58)}" fill="none" stroke="var(--danger)" stroke-width="2" stroke-dasharray="3 3" />
    </g>
    ${text ? labelPill(x, y - r - 13, text, 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)', uid) : ''}
  `;
}
