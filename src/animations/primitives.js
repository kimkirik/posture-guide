export const lerp = (a, b, t) => a + (b - a) * t;

export const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

export function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

/**
 * 0 -> 1 -> hold -> 0 smooth cycle over period (seconds)
 * Returns { p: 0..1 pose amount, phaseLabel: string }
 */
export function getHoldCycle(tSec, period = 6.0, holdLabel = '유지', moveLabel = '동작 수행') {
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

export function getWaveCycle(tSec, period = 5.0) {
  const u = ((tSec % period) + period) % period / period;
  const s = 0.5 - 0.5 * Math.cos(u * Math.PI * 2);
  return { s, u };
}

export function f(n) {
  return Number(n).toFixed(1);
}

export function capsule(x1, y1, x2, y2, width, color = 'var(--fig-body)', opacity = 1) {
  return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" opacity="${opacity}" />`;
}

export function limbWithOutline(x1, y1, x2, y2, width, fill = 'var(--fig-limb)') {
  return (
    `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="var(--fig-outline)" stroke-width="${width + 2.2}" stroke-linecap="round" opacity="0.25" />` +
    `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${fill}" stroke-width="${width}" stroke-linecap="round" />`
  );
}

export function jointDot(x, y, r = 4.6, color = 'var(--accent)', ring = true) {
  const outer = ring ? `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r + 3.2)}" fill="${color}" opacity="0.22" />` : '';
  return `${outer}<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="var(--bg-elevated)" stroke="${color}" stroke-width="2.6" />`;
}

export function glowZone(cx, cy, rx, ry, color, opacity = 0.35, rot = 0) {
  const tr = rot ? ` transform="rotate(${f(rot)} ${f(cx)} ${f(cy)})"` : '';
  return `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="${color}" opacity="${f(opacity)}"${tr} />`;
}

/**
 * Side-profile human head with nose, eye, ear, and optional gaze ray
 */
export function sideHead(cx, cy, r = 22, angleDeg = 0, facing = 1, showGaze = false, gazeLen = 80, gazeColor = 'var(--accent)') {
  const noseX = r * 1.06 * facing;
  const eyeX = r * 0.56 * facing;
  const earX = -r * 0.12 * facing;
  const gaze = showGaze
    ? `<line x1="${f(eyeX)}" y1="${f(-3)}" x2="${f(eyeX + gazeLen * facing)}" y2="${f(-3)}" stroke="${gazeColor}" stroke-width="2" stroke-dasharray="5 4" opacity="0.85" />`
    : '';
  return `
    <g transform="translate(${f(cx)}, ${f(cy)}) rotate(${f(angleDeg)})">
      <circle cx="0" cy="0" r="${r}" fill="var(--fig-skin)" stroke="var(--fig-outline)" stroke-width="1.8" stroke-opacity="0.35" />
      <path d="M ${f(-r * 0.92 * facing)} ${f(-r * 0.15)} A ${r} ${r} 0 0 ${facing > 0 ? 1 : 0} ${f(r * 0.72 * facing)} ${f(-r * 0.68)} Q ${f(r * 0.15 * facing)} ${f(-r * 0.55)} ${f(-r * 0.25 * facing)} ${f(-r * 0.25)} Q ${f(-r * 0.58 * facing)} ${f(0)} ${f(-r * 0.92 * facing)} ${f(-r * 0.15)} Z" fill="var(--fig-body)" opacity="0.88" />
      <path d="M ${f(r * 0.85 * facing)} ${f(-4)} L ${f(noseX)} ${f(4)} L ${f(r * 0.78 * facing)} ${f(8)}" fill="var(--fig-skin)" stroke="var(--fig-outline)" stroke-width="1.2" stroke-opacity="0.35" stroke-linejoin="round" />
      <circle cx="${f(eyeX)}" cy="${f(-3)}" r="2.3" fill="var(--fig-outline)" />
      <circle cx="${f(earX)}" cy="${f(2)}" r="3.2" fill="var(--bg-elevated)" stroke="var(--fig-outline)" stroke-width="1.3" opacity="0.8" />
      ${gaze}
    </g>
  `;
}

export function mat(x = 40, y = 248, w = 400, h = 10) {
  return `
    <line x1="${x - 20}" y1="${y + h}" x2="${x + w + 20}" y2="${y + h}" stroke="var(--border-strong)" stroke-width="2" />
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="var(--fig-prop)" stroke="var(--fig-prop-dark)" stroke-width="1.5" />
  `;
}

export function labelPill(x, y, text, color = 'var(--text)', bg = 'var(--bg-elevated)', border = 'var(--border)') {
  const estW = Math.max(54, text.length * 10.5 + 18);
  return `
    <g transform="translate(${f(x)}, ${f(y)})">
      <rect x="${f(-estW / 2)}" y="-11" width="${f(estW)}" height="22" rx="11" fill="${bg}" stroke="${border}" stroke-width="1.3" />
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
  const head = 8;
  const ax = x2 - ux * head - uy * (head * 0.62);
  const ay = y2 - uy * head + ux * (head * 0.62);
  const bx = x2 - ux * head + uy * (head * 0.62);
  const by = y2 - uy * head - ux * (head * 0.62);
  return `
    <g opacity="0.95">
      <line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2 - ux * 3)}" y2="${f(y2 - uy * 3)}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" />
      <polyline points="${f(ax)},${f(ay)} ${f(x2)},${f(y2)} ${f(bx)},${f(by)}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" />
    </g>
  `;
}

export function warnBurst(x, y, r = 16, text = '주의') {
  return `
    <g class="svg-pulse">
      <circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="var(--danger)" opacity="0.18" />
      <circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.62)}" fill="none" stroke="var(--danger)" stroke-width="2" stroke-dasharray="3 3" />
    </g>
    ${text ? labelPill(x, y - r - 12, text, 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)') : ''}
  `;
}

export function spineLine(d, color = 'var(--fig-spine)', width = 3.6, dash = '6 4') {
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-dasharray="${dash}" opacity="0.9" />`;
}
