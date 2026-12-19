import {
  lerp, f, getHoldCycle, getWaveCycle, capsule, limbWithOutline,
  jointDot, glowZone, sideHead, mat, labelPill, arrow, spineLine,
} from './primitives.js';

export function renderChinTuck(tSec) {
  const { p, phase } = getHoldCycle(tSec, 6.2, '턱 당겨 유지', '수평으로 뒤로');
  // Forward head posture -> aligned upright
  const shoulderX = 215;
  const shoulderY = 178;
  const hipX = 215;
  const hipY = 264;
  const headX = lerp(258, 217, p);
  const headY = lerp(96, 92, p);
  const gazeColor = p > 0.6 ? 'var(--good)' : 'var(--engage)';
  const neckMidX = lerp(240, 215, p);

  const svg = `
    <!-- 의자/등받이 가이드 -->
    <rect x="166" y="160" width="12" height="106" rx="6" fill="var(--fig-prop)" stroke="var(--fig-prop-dark)" stroke-width="1.4" />
    <rect x="166" y="258" width="90" height="12" rx="6" fill="var(--fig-prop)" stroke="var(--fig-prop-dark)" stroke-width="1.4" />
    <!-- 이상적 수직 정렬선 -->
    <line x1="215" y1="42" x2="215" y2="275" stroke="var(--good)" stroke-width="2" stroke-dasharray="6 5" opacity="${f(lerp(0.35, 0.9, p))}" />
    ${labelPill(215, 36, '귀 · 어깨 수직 정렬선', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)')}

    <!-- 몸통 -->
    ${capsule(hipX, hipY, shoulderX, shoulderY, 34, 'var(--fig-body)')}
    <!-- 다리(앉은 자세) -->
    ${limbWithOutline(hipX + 8, hipY - 4, 298, hipY - 2, 22, 'var(--fig-limb)')}
    <!-- 목 -->
    ${capsule(shoulderX + 2, shoulderY - 6, headX - 4, headY + 18, 17, 'var(--fig-skin)')}
    <!-- 깊은 목 굴곡근(힘 주기) & 뒷목(이완) 하이라이트 -->
    ${glowZone(neckMidX + 12, 136, 9, 18, 'var(--engage)', lerp(0.15, 0.65, p), -6)}
    ${glowZone(neckMidX - 10, 128, 10, 22, 'var(--relax)', lerp(0.12, 0.55, p), -8)}
    <!-- 척추 곡선 -->
    ${spineLine(`M ${hipX - 12} ${hipY - 4} Q ${shoulderX - 14} ${shoulderY + 26} ${shoulderX - 8} ${shoulderY} Q ${neckMidX - 11} 138 ${headX - 14} ${headY + 10}`, p > 0.6 ? 'var(--good)' : 'var(--danger)')}
    <!-- 팔 -->
    ${limbWithOutline(shoulderX + 2, shoulderY + 6, 228, 228, 16, 'var(--fig-body-light)')}
    ${limbWithOutline(228, 228, 268, 240, 14, 'var(--fig-body-light)')}
    <!-- 머리 -->
    ${sideHead(headX, headY, 24, lerp(8, 0, p), 1, true, 92, gazeColor)}
    ${jointDot(headX - 3, headY + 2, 4, p > 0.6 ? 'var(--good)' : 'var(--engage)')}
    ${jointDot(shoulderX, shoulderY, 4.5, 'var(--good)')}

    <!-- 수평 이동 화살표 -->
    ${arrow(290, 96, 248, 96, 'var(--accent)', 2.8)}
    ${labelPill(344, 96, '수평으로 턱 당기기', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--accent)')}
    ${labelPill(120, 126, '뒷목 길어지게', 'var(--relax)', 'var(--bg-elevated)', 'var(--relax)')}
    ${labelPill(330, 146, '목 앞쪽 살짝 힘', 'var(--engage)', 'var(--bg-elevated)', 'var(--engage)')}
    ${labelPill(358, 212, '시선은 정면 수평!', 'var(--text-muted)', 'var(--bg-elevated)', 'var(--border)')}
  `;
  return { svg, phase };
}

export function renderWSqueeze(tSec) {
  const { p, phase } = getHoldCycle(tSec, 6.2, '날개뼈 조여 유지', 'W자로 모으기');
  // Back view showing scapulae moving inward & down
  const cx = 240;
  const shoulderSpread = lerp(66, 56, p);
  const lsX = cx - shoulderSpread;
  const rsX = cx + shoulderSpread;
  const sY = lerp(118, 126, p);
  const elbowDrop = lerp(0, 22, p);
  const elbowIn = lerp(0, 12, p);

  const lElbowX = cx - 102 + elbowIn;
  const rElbowX = cx + 102 - elbowIn;
  const elbowY = 178 + elbowDrop;
  const lHandX = lElbowX - lerp(12, 26, p);
  const rHandX = rElbowX + lerp(12, 26, p);
  const handY = lerp(118, 114, p);

  const scapDist = lerp(34, 18, p);

  const svg = `
    <!-- 등/몸통 (뒷모습) -->
    <rect x="${f(cx - 50)}" y="114" width="100" height="126" rx="28" fill="var(--fig-body)" />
    <!-- 머리 (뒷모습) -->
    <circle cx="${cx}" cy="76" r="24" fill="var(--fig-skin)" stroke="var(--fig-outline)" stroke-width="1.6" stroke-opacity="0.3" />
    <path d="M ${cx - 24} 78 A 24 24 0 1 1 ${cx + 24} 78 Q ${cx} 68 ${cx - 24} 78 Z" fill="var(--fig-body)" opacity="0.9" />
    <!-- 중앙 척추선 -->
    ${spineLine(`M ${cx} 102 L ${cx} 236`, 'var(--good)', 3, '5 4')}

    <!-- 날개뼈(견갑골) 모임 시각화 -->
    <path d="M ${f(cx - scapDist - 18)} ${f(sY + 14)} L ${f(cx - scapDist)} ${f(sY + 14)} L ${f(cx - scapDist - 6)} ${f(sY + 58)} Z"
      fill="var(--engage)" opacity="${f(lerp(0.32, 0.85, p))}" />
    <path d="M ${f(cx + scapDist + 18)} ${f(sY + 14)} L ${f(cx + scapDist)} ${f(sY + 14)} L ${f(cx + scapDist + 6)} ${f(sY + 58)} Z"
      fill="var(--engage)" opacity="${f(lerp(0.32, 0.85, p))}" />
    ${glowZone(cx, sY + 34, lerp(34, 22, p), 22, 'var(--engage)', lerp(0.1, 0.36, p))}

    <!-- W자 가이드 라인 -->
    <polyline points="${f(lHandX)},${f(handY)} ${f(lElbowX)},${f(elbowY)} ${cx},${f(sY + 38)} ${f(rElbowX)},${f(elbowY)} ${f(rHandX)},${f(handY)}"
      fill="none" stroke="var(--good)" stroke-width="2" stroke-dasharray="5 4" opacity="${f(lerp(0.25, 0.78, p))}" />

    <!-- 양팔 (W 포즈) -->
    ${limbWithOutline(lsX, sY + 6, lElbowX, elbowY, 20, 'var(--fig-limb)')}
    ${limbWithOutline(lElbowX, elbowY, lHandX, handY, 17, 'var(--fig-limb)')}
    ${limbWithOutline(rsX, sY + 6, rElbowX, elbowY, 20, 'var(--fig-limb)')}
    ${limbWithOutline(rElbowX, elbowY, rHandX, handY, 17, 'var(--fig-limb)')}

    <!-- 관절 -->
    ${jointDot(lsX, sY + 6, 4.5, 'var(--relax)')}
    ${jointDot(rsX, sY + 6, 4.5, 'var(--relax)')}
    ${jointDot(lElbowX, elbowY, 4.5, 'var(--accent)')}
    ${jointDot(rElbowX, elbowY, 4.5, 'var(--accent)')}

    <!-- 화살표: 날개뼈 가운데 아래로 -->
    ${arrow(cx - 52, sY + 34, cx - 22, sY + 40, 'var(--engage)', 2.4)}
    ${arrow(cx + 52, sY + 34, cx + 22, sY + 40, 'var(--engage)', 2.4)}

    ${labelPill(cx, 260, '등 가운데 아래쪽으로 날개뼈 모으기', 'var(--engage)', 'var(--bg-elevated)', 'var(--engage)')}
    ${labelPill(92, 82, '어깨 으쓱 금지', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)')}
    ${labelPill(386, 82, '손등은 뒤쪽', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)')}
  `;
  return { svg, phase };
}

export function renderDoorwayChest(tSec) {
  const { p, phase } = getHoldCycle(tSec, 6.6, '가슴 열고 유지', '몸통 앞으로');
  const lean = lerp(0, 32, p);
  const hipX = 175 + lean * 0.7;
  const shoulderX = 190 + lean;
  const shoulderY = 122;
  const headX = shoulderX + 6;
  const headY = 74;

  // Wall / doorframe at x = 285
  const wallX = 285;
  const elbowX = wallX - 10;
  const elbowY = 132;
  const handX = wallX - 10;
  const handY = 76;

  const svg = `
    <!-- 문틀 / 벽 -->
    <rect x="${wallX}" y="28" width="24" height="244" rx="4" fill="var(--fig-prop)" stroke="var(--fig-prop-dark)" stroke-width="1.8" />
    <line x1="60" y1="272" x2="420" y2="272" stroke="var(--border-strong)" stroke-width="2" />

    <!-- 앞가슴(대흉근) 스트레칭 글로우 -->
    ${glowZone(lerp(208, 240, p), 128, lerp(16, 26, p), 18, 'var(--relax)', lerp(0.18, 0.65, p), -12)}

    <!-- 다리 (런지 스탠스) -->
    ${limbWithOutline(hipX - 4, 186, 130, 266, 20, 'var(--fig-limb)')}
    ${limbWithOutline(hipX + 8, 186, 232, 266, 20, 'var(--fig-limb)')}
    <!-- 몸통 -->
    ${capsule(hipX, 184, shoulderX, shoulderY, 32, 'var(--fig-body)')}
    ${spineLine(`M ${hipX - 8} 184 L ${shoulderX - 8} ${shoulderY}`, 'var(--good)', 3.2, '5 4')}
    <!-- 목 & 머리 -->
    ${capsule(shoulderX, shoulderY - 6, headX - 2, headY + 18, 15, 'var(--fig-skin)')}
    ${sideHead(headX, headY, 21, 0, 1, false)}
    <!-- 벽에 댄 팔 -->
    ${limbWithOutline(shoulderX + 6, shoulderY + 4, elbowX, elbowY, 17, 'var(--fig-body-light)')}
    ${limbWithOutline(elbowX, elbowY, handX, handY, 15, 'var(--fig-body-light)')}
    ${jointDot(elbowX, elbowY, 4.5, 'var(--accent)')}
    ${jointDot(shoulderX + 6, shoulderY + 4, 4.5, 'var(--relax)')}

    <!-- 몸통 이동 화살표 -->
    ${arrow(132, 148, 176, 148, 'var(--accent)', 2.8)}
    ${labelPill(98, 122, '몸통만 천천히', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--accent)')}
    ${labelPill(368, 128, '앞가슴 시원하게 이완', 'var(--relax)', 'var(--bg-elevated)', 'var(--relax)')}
    ${labelPill(368, 172, '허리 꺾임 주의!', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)')}
    ${labelPill(340, 62, '문틀 / 벽', 'var(--text-muted)', 'var(--bg-elevated)', 'var(--border)')}
  `;
  return { svg, phase };
}

export function renderNeckSide(tSec) {
  const { s } = getWaveCycle(tSec, 7.6);
  // Alternate gently left/right with pause
  const raw = Math.sin((tSec / 7.6) * Math.PI * 2);
  const tiltDeg = raw * 24;
  const side = Math.abs(raw) < 0.15 ? '정면 복귀' : raw > 0 ? '오른쪽으로 부드럽게 기울이기' : '왼쪽으로 부드럽게 기울이기';
  const cx = 240;
  const shoulderY = 148;
  const stretchRight = raw < -0.15;
  const stretchLeft = raw > 0.15;

  const headRad = (tiltDeg * Math.PI) / 180;
  const hx = cx + Math.sin(headRad) * 44;
  const hy = shoulderY - 12 - Math.cos(headRad) * 44;
  const leftDrop = stretchLeft ? 8 * Math.abs(raw) : 0;
  const rightDrop = stretchRight ? 8 * Math.abs(raw) : 0;

  const svg = `
    <!-- 어깨·몸통 (앞모습) -->
    <rect x="${cx - 52}" y="${shoulderY}" width="104" height="118" rx="28" fill="var(--fig-body)" />
    <!-- 팔 자연스럽게 내림 -->
    ${limbWithOutline(cx - 56, shoulderY + 12 + leftDrop, cx - 72, 232 + leftDrop, 18, 'var(--fig-limb)')}
    ${limbWithOutline(cx + 56, shoulderY + 12 + rightDrop, cx + 72, 232 + rightDrop, 18, 'var(--fig-limb)')}

    <!-- 늘어나는 목 옆면/승모근 하이라이트 -->
    ${stretchLeft ? glowZone(cx - 26, shoulderY - 8, 22, 16, 'var(--relax)', 0.55 + 0.25 * s, -22) : ''}
    ${stretchRight ? glowZone(cx + 26, shoulderY - 8, 22, 16, 'var(--relax)', 0.55 + 0.25 * s, 22) : ''}

    <!-- 목 -->
    ${capsule(cx, shoulderY - 2, hx, hy + 14, 18, 'var(--fig-skin)')}
    <!-- 머리 (앞모습) -->
    <g transform="translate(${f(hx)}, ${f(hy)}) rotate(${f(tiltDeg)})">
      <circle cx="0" cy="0" r="26" fill="var(--fig-skin)" stroke="var(--fig-outline)" stroke-width="1.6" stroke-opacity="0.35" />
      <path d="M -25 -6 A 26 26 0 0 1 25 -6 Q 0 -16 -25 -6 Z" fill="var(--fig-body)" opacity="0.9" />
      <circle cx="-9" cy="-1" r="2.2" fill="var(--fig-outline)" />
      <circle cx="9" cy="-1" r="2.2" fill="var(--fig-outline)" />
      <path d="M -6 10 Q 0 14 6 10" fill="none" stroke="var(--fig-outline)" stroke-width="1.8" stroke-linecap="round" opacity="0.7" />
    </g>

    <!-- 반대 어깨 내리기 화살표 -->
    ${stretchLeft ? arrow(cx - 76, shoulderY + 28, cx - 76, shoulderY + 72, 'var(--relax)', 2.8) : ''}
    ${stretchRight ? arrow(cx + 76, shoulderY + 28, cx + 76, shoulderY + 72, 'var(--relax)', 2.8) : ''}

    <!-- 손으로 억지로 누르지 않기 배지 -->
    ${labelPill(240, 260, '손으로 머리 억지로 누르지 않기!', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)')}
    ${labelPill(98, 128, '반대 어깨 내리기', 'var(--relax)', 'var(--bg-elevated)', 'var(--relax)')}
    ${labelPill(386, 128, '고개 무게만 이용', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)')}
  `;
  return { svg, phase: side };
}

export function renderTowelThoracic(tSec) {
  const { p, phase } = getHoldCycle(tSec, 7.0, '편안히 호흡하며 유지', '가슴·흉추 열기');
  const matY = 232;
  const chestLift = lerp(0, 7, p);

  const svg = `
    ${mat(36, matY, 408, 10)}
    <!-- 둥글게 만 수건 (목 뒤 C커브 위치) -->
    <ellipse cx="148" cy="${matY - 12}" rx="18" ry="13" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.4" />
    <path d="M 140 ${matY - 14} A 6 5 0 1 1 154 ${matY - 11}" fill="none" stroke="var(--accent)" stroke-width="1.8" />
    ${labelPill(148, 266, '둥글게 만 수건 (낮게)', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--accent)')}

    <!-- 허리/골반/다리 (무릎 세움) -->
    ${limbWithOutline(274, matY - 14, 336, matY - 62, 22, 'var(--fig-limb)')}
    ${limbWithOutline(336, matY - 62, 372, matY - 8, 20, 'var(--fig-limb)')}
    <!-- 몸통 (누운 상태 + 흉추 가볍게 신전) -->
    ${capsule(272, matY - 16, 180, matY - 18 - chestLift, 26, 'var(--fig-body)')}
    <!-- 가슴/흉추 이완 글로우 -->
    ${glowZone(196, matY - 28 - chestLift, 32, 13, 'var(--relax)', lerp(0.18, 0.58, p), -6)}
    <!-- 목 C커브 강조 -->
    ${capsule(178, matY - 20 - chestLift, 132, matY - 20, 14, 'var(--fig-skin)')}
    ${spineLine(`M 272 ${matY - 10} Q 225 ${matY - 14 - chestLift} 182 ${matY - 14 - chestLift} Q 152 ${matY - 26} 126 ${matY - 14}`, 'var(--good)', 3.2, '5 4')}

    <!-- 머리 (위를 바라봄) -->
    ${sideHead(108, matY - 22, 22, -88, 1, false)}
    <!-- 편안히 벌린 팔 -->
    ${limbWithOutline(186, matY - 16 - chestLift, 208, matY - 36 - chestLift, 13, 'var(--fig-body-light)')}
    ${jointDot(148, matY - 24, 4.5, 'var(--good)')}
    ${jointDot(205, matY - 16 - chestLift, 4.5, 'var(--relax)')}

    <!-- 호흡 확장 화살표 -->
    ${arrow(204, matY - 46 - chestLift, 204, matY - 78 - chestLift, 'var(--relax)', 2.4)}
    ${labelPill(208, 118, '가슴 천천히 열리며 호흡', 'var(--relax)', 'var(--bg-elevated)', 'var(--relax)')}
    ${labelPill(358, 128, '무릎 세워 허리 부담 ↓', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)')}
    ${labelPill(98, 168, '목 C커브 지지', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--accent)')}
  `;
  return { svg, phase };
}
