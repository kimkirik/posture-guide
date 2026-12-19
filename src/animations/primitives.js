export const lerp = (a, b, t) => a + (b - a) * t;

export const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

export function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

export function getHoldCycle(tSec, period = 6.2, holdLabel = '유지', moveLabel = '동작 수행') {
  const u = ((tSec % period) + period) % period / period;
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
  const u = ((tSec % period) + period) % period / period;
  const s = 0.5 - 0.5 * Math.cos(u * Math.PI * 2);
  return { s, u };
}

export function f(n) {
  return Number(n).toFixed(1);
}

/**
 * Shared studio gradients & soft filters injected inside each SVG
 */
export function studioDefs(uid = 'g') {
  return `
    <defs>
      <linearGradient id="${uid}-skin" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FCE2CC" />
        <stop offset="100%" stop-color="#E6B692" />
      </linearGradient>
      <linearGradient id="${uid}-hair" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#3B4254" />
        <stop offset="100%" stop-color="#1E2430" />
      </linearGradient>
      <linearGradient id="${uid}-top" x1="0" y1="0" x2="0.8" y2="1">
        <stop offset="0%" stop-color="#2DD4BF" />
        <stop offset="55%" stop-color="#0D9488" />
        <stop offset="100%" stop-color="#0F766E" />
      </linearGradient>
      <linearGradient id="${uid}-top-soft" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#5EEAD4" />
        <stop offset="100%" stop-color="#14B8A6" />
      </linearGradient>
      <linearGradient id="${uid}-pants" x1="0" y1="0" x2="0.5" y2="1">
        <stop offset="0%" stop-color="#475569" />
        <stop offset="100%" stop-color="#1E293B" />
      </linearGradient>
      <linearGradient id="${uid}-pants-back" x1="0" y1="0" x2="0.5" y2="1">
        <stop offset="0%" stop-color="#334155" />
        <stop offset="100%" stop-color="#172030" />
      </linearGradient>
      <linearGradient id="${uid}-mat" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#99F6E4" stop-opacity="0.65" />
        <stop offset="100%" stop-color="#0D9488" stop-opacity="0.35" />
      </linearGradient>
      <linearGradient id="${uid}-pillow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95" />
        <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.9" />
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
        <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.72" />
        <stop offset="65%" stop-color="#F59E0B" stop-opacity="0.22" />
        <stop offset="100%" stop-color="#F59E0B" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="${uid}-glow-relax" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.72" />
        <stop offset="65%" stop-color="#38BDF8" stop-opacity="0.22" />
        <stop offset="100%" stop-color="#38BDF8" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="${uid}-glow-good" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#14B8A6" stop-opacity="0.65" />
        <stop offset="65%" stop-color="#14B8A6" stop-opacity="0.18" />
        <stop offset="100%" stop-color="#14B8A6" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="${uid}-glow-danger" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#EF4444" stop-opacity="0.75" />
        <stop offset="65%" stop-color="#EF4444" stop-opacity="0.25" />
        <stop offset="100%" stop-color="#EF4444" stop-opacity="0" />
      </radialGradient>
      <filter id="${uid}-shadow" x="-15%" y="-15%" width="130%" height="140%">
        <feDropShadow dx="0" dy="3" stdDeviation="3.2" flood-color="#0F172A" flood-opacity="0.14" />
      </filter>
    </defs>
  `;
}

/**
 * Smooth anatomical tapered limb between (x1,y1) with radius r1 and (x2,y2) with radius r2.
 * Looks like real drawn arms/legs instead of crude stick lines!
 */
export function taperedLimb(x1, y1, x2, y2, r1, r2, fill, stroke = 'rgba(15,23,42,0.16)') {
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

  const d = [
    `M ${f(p1x)} ${f(p1y)}`,
    `L ${f(p2x)} ${f(p2y)}`,
    `A ${f(r2)} ${f(r2)} 0 0 1 ${f(p3x)} ${f(p3y)}`,
    `L ${f(p4x)} ${f(p4y)}`,
    `A ${f(r1)} ${f(r1)} 0 0 1 ${f(p1x)} ${f(p1y)}`,
    'Z',
  ].join(' ');

  return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="1.2" stroke-linejoin="round" />`;
}

/**
 * Sleek rounded sneaker / foot
 */
export function shoe(x, y, angleDeg = 0, facing = 1) {
  return `
    <g transform="translate(${f(x)}, ${f(y)}) rotate(${f(angleDeg)}) scale(${facing}, 1)">
      <path d="M -9 -4 C -9 -8, 4 -9, 13 -3 C 18 0, 19 5, 16 7 L -8 7 C -11 7, -11 1, -9 -4 Z" fill="#F8FAFC" stroke="#334155" stroke-width="1.4" />
      <path d="M -9 4 L 17 4 C 17 6.5, 15 7.5, 12 7.5 L -8 7.5 Z" fill="#0D9488" />
    </g>
  `;
}

/**
 * Soft hand / palm
 */
export function hand(x, y, r = 6.2, uid = 'g') {
  return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="url(#${uid}-skin)" stroke="rgba(15,23,42,0.16)" stroke-width="1.1" />`;
}

/**
 * Soft studio glow zone for muscle activation / stretch / danger
 */
export function glowZone(cx, cy, rx, ry, kind = 'relax', opacity = 0.85, rot = 0, uid = 'g') {
  const tr = rot ? ` transform="rotate(${f(rot)} ${f(cx)} ${f(cy)})"` : '';
  return `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="url(#${uid}-glow-${kind})" opacity="${f(opacity)}"${tr} />`;
}

/**
 * Graceful side-profile head with modern editorial hair, soft ear, calm eye, rosy cheek, and gaze line
 */
export function sideHead(
  cx,
  cy,
  r = 22,
  angleDeg = 0,
  facing = 1,
  showGaze = false,
  gazeLen = 82,
  gazeColor = 'var(--accent)',
  uid = 'g'
) {
  const gaze = showGaze
    ? `<line x1="${f(r * 0.65)}" y1="${f(-2)}" x2="${f(r * 0.65 + gazeLen)}" y2="${f(-2)}" stroke="${gazeColor}" stroke-width="2" stroke-dasharray="5 4" opacity="0.88" />`
    : '';
  return `
    <g transform="translate(${f(cx)}, ${f(cy)}) rotate(${f(angleDeg)}) scale(${facing}, 1)">
      <!-- 뒤쪽 포니테일/머리 볼륨 -->
      <circle cx="${f(-r * 0.98)}" cy="${f(-r * 0.12)}" r="${f(r * 0.42)}" fill="url(#${uid}-hair)" />
      <!-- 얼굴 윤곽 -->
      <path d="M ${f(-r * 0.72)} ${f(r * 0.52)}
               C ${f(-r * 1.02)} ${f(r * 0.05)}, ${f(-r * 0.92)} ${f(-r * 0.95)}, ${f(0)} ${f(-r * 0.98)}
               C ${f(r * 0.68)} ${f(-r * 0.98)}, ${f(r * 0.96)} ${f(-r * 0.48)}, ${f(r * 0.94)} ${f(-r * 0.05)}
               L ${f(r * 1.08)} ${f(r * 0.14)}
               Q ${f(r * 0.95)} ${f(r * 0.28)} ${f(r * 0.88)} ${f(r * 0.34)}
               C ${f(r * 0.86)} ${f(r * 0.72)}, ${f(r * 0.56)} ${f(r * 0.94)}, ${f(r * 0.12)} ${f(r * 0.92)}
               C ${f(-r * 0.28)} ${f(r * 0.92)}, ${f(-r * 0.56)} ${f(r * 0.76)}, ${f(-r * 0.72)} ${f(r * 0.52)} Z"
            fill="url(#${uid}-skin)" stroke="rgba(15,23,42,0.16)" stroke-width="1.3" />
      <!-- 머리카락 (부드러운 앞머리 & 옆선) -->
      <path d="M ${f(-r * 0.82)} ${f(r * 0.36)}
               C ${f(-r * 1.08)} ${f(-r * 0.2)}, ${f(-r * 0.92)} ${f(-r * 1.06)}, ${f(r * 0.06)} ${f(-r * 1.05)}
               C ${f(r * 0.68)} ${f(-r * 1.04)}, ${f(r * 0.98)} ${f(-r * 0.68)}, ${f(r * 0.86)} ${f(-r * 0.36)}
               C ${f(r * 0.54)} ${f(-r * 0.48)}, ${f(r * 0.12)} ${f(-r * 0.45)}, ${f(-r * 0.16)} ${f(-r * 0.2)}
               C ${f(-r * 0.32)} ${f(-r * 0.04)}, ${f(-r * 0.36)} ${f(r * 0.24)}, ${f(-r * 0.52)} ${f(r * 0.42)}
               Z"
            fill="url(#${uid}-hair)" />
      <!-- 헤어 하이라이트 -->
      <path d="M ${f(-r * 0.45)} ${f(-r * 0.72)} Q ${f(r * 0.05)} ${f(-r * 0.88)} ${f(r * 0.48)} ${f(-r * 0.68)}" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2.2" stroke-linecap="round" />
      <!-- 눈 & 눈썹 & 볼터치 & 미소 -->
      <path d="M ${f(r * 0.44)} ${f(-r * 0.26)} Q ${f(r * 0.62)} ${f(-r * 0.34)} ${f(r * 0.76)} ${f(-r * 0.25)}" fill="none" stroke="#334155" stroke-width="1.5" stroke-linecap="round" />
      <circle cx="${f(r * 0.62)}" cy="${f(-r * 0.06)}" r="2.2" fill="#1E293B" />
      <ellipse cx="${f(r * 0.46)}" cy="${f(r * 0.22)}" rx="4.2" ry="2.6" fill="#F43F5E" opacity="0.22" />
      <path d="M ${f(r * 0.56)} ${f(r * 0.44)} Q ${f(r * 0.72)} ${f(r * 0.52)} ${f(r * 0.82)} ${f(r * 0.42)}" fill="none" stroke="#9A6B52" stroke-width="1.5" stroke-linecap="round" />
      <!-- 귀 -->
      <circle cx="${f(-r * 0.18)}" cy="${f(r * 0.12)}" r="4.2" fill="url(#${uid}-skin)" stroke="rgba(15,23,42,0.16)" stroke-width="1.1" />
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
 * Delicate pearl-beaded spine curve
 */
export function spineLine(d, color = 'var(--good)', width = 3.2, dash = '5 4') {
  return `
    <path d="${d}" fill="none" stroke="${color}" stroke-width="${width + 3}" stroke-linecap="round" opacity="0.18" />
    <path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-dasharray="${dash}" opacity="0.95" />
  `;
}

export function jointDot(x, y, r = 4.2, color = 'var(--accent)') {
  return `
    <circle cx="${f(x)}" cy="${f(y)}" r="${f(r + 3.4)}" fill="${color}" opacity="0.2" />
    <circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#FFFFFF" stroke="${color}" stroke-width="2.4" />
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
