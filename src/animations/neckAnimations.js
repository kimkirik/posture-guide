import {
  lerp, f, getHoldCycle, getWaveCycle, PALETTE, studioDefs,
  seamlessSegment, seamlessLimb, seamlessNeck, contouredTorso,
  shoe, hand, glowZone, sideHead, yogaMat, labelPill, arrow, spineLine,
} from './primitives.js';

export function renderChinTuck(tSec) {
  const uid = 'ct';
  const { p, phase } = getHoldCycle(tSec, 6.2, '턱 당겨 유지', '수평으로 뒤로');
  const shoulderX = 204;
  const shoulderY = 158;
  const hipX = 204;
  const hipY = 236;
  // Normal short neck: head center ~32-35px above shoulder center -> exposed neck ~9-11px
  const headX = lerp(230, 205, p);
  const headY = lerp(124, 120, p);
  const gazeColor = p > 0.6 ? 'var(--good)' : 'var(--engage)';
  const neckMidX = lerp(218, 205, p);

  const svg = `
    ${studioDefs(uid)}
    <!-- 스튜디오 의자 -->
    <ellipse cx="210" cy="282" rx="92" ry="7" fill="#0F172A" opacity="0.08" />
    <path d="M 164 152 C 160 152, 158 158, 160 236 C 160 246, 166 248, 178 248 L 252 248 C 258 248, 260 242, 260 238"
      fill="none" stroke="#94A3B8" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" opacity="0.52" />
    <line x1="176" y1="250" x2="170" y2="280" stroke="#94A3B8" stroke-width="5" stroke-linecap="round" opacity="0.58" />
    <line x1="244" y1="250" x2="250" y2="280" stroke="#94A3B8" stroke-width="5" stroke-linecap="round" opacity="0.58" />

    <!-- 이상적 수직 정렬 가이드 -->
    <line x1="205" y1="46" x2="205" y2="276" stroke="var(--good)" stroke-width="2" stroke-dasharray="6 5" opacity="${f(lerp(0.35, 0.92, p))}" />
    ${labelPill(205, 34, '귀 · 어깨 수직 정렬선', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)', uid)}

    <!-- 앉은 다리 & 운동화 (끊김 없는 일체형) -->
    ${seamlessLimb(hipX + 8, hipY - 4, 282, hipY - 2, 286, 276, 14.5, 10.5, 7.2, PALETTE.pants)}
    ${shoe(290, 276, 0, 1)}

    <!-- 짧은 자연 목 (어깨~머리 빈틈 없이 연결) -->
    ${seamlessNeck(shoulderX + 2, shoulderY - 6, headX - 2, headY + 10, 10.5, 9, PALETTE.skin)}

    <!-- 목 앞쪽 힘주기 / 뒷목 이완 소프트 글로우 -->
    ${glowZone(neckMidX + 12, 140, 13, 15, 'engage', lerp(0.18, 0.88, p), -6, uid)}
    ${glowZone(neckMidX - 11, 138, 14, 17, 'relax', lerp(0.18, 0.82, p), -8, uid)}

    <!-- 상체 -->
    ${contouredTorso(hipX, hipY, shoulderX, shoulderY, 15.5, 16, PALETTE.top, 1)}

    <!-- 척추 정렬선 -->
    ${spineLine(`M ${hipX - 10} ${hipY - 4} Q ${shoulderX - 12} ${shoulderY + 24} ${shoulderX - 6} ${shoulderY} Q ${neckMidX - 9} 140 ${headX - 10} ${headY + 10}`, p > 0.6 ? 'var(--good)' : 'var(--danger)', 3)}

    <!-- 편안히 내린 팔 & 손 -->
    ${seamlessLimb(shoulderX + 4, shoulderY + 6, 214, 212, 256, 222, 8.8, 7, 5.4, PALETTE.skin)}
    ${seamlessSegment(shoulderX + 4, shoulderY + 6, 210, 186, 10.2, 9.2, PALETTE.topSleeve)}
    ${hand(258, 223, 5.6, PALETTE.skin)}

    <!-- 머리 -->
    ${sideHead(headX, headY, 21, lerp(7, 0, p), 1, { showGaze: true, gazeLen: 88, gazeColor })}

    <!-- 가이드 화살표 & 라벨 -->
    ${arrow(280, 120, 238, 120, 'var(--accent)', 2.8)}
    ${labelPill(344, 120, '수평으로 턱 당기기', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--accent)', uid)}
    ${labelPill(102, 136, '뒷목 길어지게', 'var(--relax)', 'var(--bg-elevated)', 'var(--relax)', uid)}
    ${labelPill(344, 162, '목 앞쪽 살짝 힘', 'var(--engage)', 'var(--bg-elevated)', 'var(--engage)', uid)}
    ${labelPill(368, 208, '시선은 정면 수평!', 'var(--text-muted)', 'var(--bg-elevated)', 'var(--border)', uid)}
  `;
  return { svg, phase };
}

export function renderWSqueeze(tSec) {
  const uid = 'ws';
  const { p, phase } = getHoldCycle(tSec, 6.2, '날개뼈 조여 유지', 'W자로 모으기');
  const cx = 240;
  const shoulderSpread = lerp(52, 46, p);
  const lsX = cx - shoulderSpread;
  const rsX = cx + shoulderSpread;
  const sY = lerp(120, 125, p);
  const elbowDrop = lerp(0, 18, p);
  const elbowIn = lerp(0, 14, p);

  const lElbowX = cx - 94 + elbowIn;
  const rElbowX = cx + 94 - elbowIn;
  const elbowY = 170 + elbowDrop;
  const lHandX = lElbowX - lerp(14, 24, p);
  const rHandX = rElbowX + lerp(14, 24, p);
  const handY = lerp(112, 108, p);
  const scapDist = lerp(28, 14, p);

  // Short natural neck: head center y=88 (r=21 -> bottom y=109), collar y=118 -> exposed ~9px
  const headY = 88;

  const svg = `
    ${studioDefs(uid)}
    <!-- 뒷모습 하체(레깅스) -->
    <path d="M ${cx - 34} 214 L ${cx + 34} 214 L ${cx + 38} 252 L ${cx - 38} 252 Z" fill="${PALETTE.pants}" />

    <!-- 양팔 (어깨->팔꿈치->손 끊김 없이 연결) -->
    ${seamlessLimb(lsX, sY + 6, lElbowX, elbowY, lHandX, handY, 9.5, 7.6, 5.8, PALETTE.skin)}
    ${hand(lHandX, handY - 2, 6, PALETTE.skin)}
    ${seamlessLimb(rsX, sY + 6, rElbowX, elbowY, rHandX, handY, 9.5, 7.6, 5.8, PALETTE.skin)}
    ${hand(rHandX, handY - 2, 6, PALETTE.skin)}

    <!-- 짧은 자연 목 -->
    ${seamlessNeck(cx, sY, cx, headY + 12, 11, 9.5, PALETTE.skin)}

    <!-- 뒷모습 상체 (필라테스 탑) -->
    <path d="M ${f(lsX - 6)} ${f(sY + 2)}
             Q ${cx} ${f(sY - 11)} ${f(rsX + 6)} ${f(sY + 2)}
             C ${f(rsX + 4)} 158, ${cx + 32} 188, ${cx + 34} 218
             L ${cx - 34} 218
             C ${cx - 32} 188, ${f(lsX - 4)} 158, ${f(lsX - 6)} ${f(sY + 2)} Z"
          fill="${PALETTE.top}" />
    <!-- 반팔 소매 -->
    ${seamlessSegment(lsX, sY + 6, lerp(lsX, lElbowX, 0.34), lerp(sY + 6, elbowY, 0.34), 10.8, 9.6, PALETTE.topSleeve)}
    ${seamlessSegment(rsX, sY + 6, lerp(rsX, rElbowX, 0.34), lerp(sY + 6, elbowY, 0.34), 10.8, 9.6, PALETTE.topSleeve)}

    <!-- 뒷머리 (깔끔한 올림머리) -->
    <circle cx="${cx}" cy="${headY}" r="22" fill="${PALETTE.hair}" />
    <circle cx="${cx}" cy="${headY - 18}" r="9.5" fill="${PALETTE.hair}" />
    <path d="M ${cx - 10} ${headY - 15} Q ${cx} ${headY - 21} ${cx + 10} ${headY - 15}" fill="none" stroke="var(--accent)" stroke-width="2.8" stroke-linecap="round" />

    <!-- 중앙 척추선 & 날개뼈 모임 글로우 -->
    ${spineLine(`M ${cx} 112 L ${cx} 226`, 'var(--good)', 2.8, '5 4')}
    ${glowZone(cx, sY + 34, lerp(42, 26, p), 26, 'engage', lerp(0.25, 0.88, p), 0, uid)}
    <path d="M ${f(cx - scapDist - 16)} ${f(sY + 14)} Q ${f(cx - scapDist - 5)} ${f(sY + 12)} ${f(cx - scapDist)} ${f(sY + 18)} L ${f(cx - scapDist - 5)} ${f(sY + 54)} Z"
      fill="#F59E0B" opacity="${f(lerp(0.32, 0.82, p))}" />
    <path d="M ${f(cx + scapDist + 16)} ${f(sY + 14)} Q ${f(cx + scapDist + 5)} ${f(sY + 12)} ${f(cx + scapDist)} ${f(sY + 18)} L ${f(cx + scapDist + 5)} ${f(sY + 54)} Z"
      fill="#F59E0B" opacity="${f(lerp(0.32, 0.82, p))}" />

    <!-- W자 가이드 점선 -->
    <polyline points="${f(lHandX)},${f(handY)} ${f(lElbowX)},${f(elbowY)} ${cx},${f(sY + 38)} ${f(rElbowX)},${f(elbowY)} ${f(rHandX)},${f(handY)}"
      fill="none" stroke="var(--good)" stroke-width="2" stroke-dasharray="5 4" opacity="${f(lerp(0.25, 0.82, p))}" />

    <!-- 화살표 -->
    ${arrow(cx - 56, sY + 32, cx - 22, sY + 40, 'var(--engage)', 2.5)}
    ${arrow(cx + 56, sY + 32, cx + 22, sY + 40, 'var(--engage)', 2.5)}

    ${labelPill(cx, 268, '등 가운데 아래쪽으로 날개뼈 모으기', 'var(--engage)', 'var(--bg-elevated)', 'var(--engage)', uid)}
    ${labelPill(86, 78, '어깨 으쓱 금지', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)', uid)}
    ${labelPill(392, 78, '손등은 뒤쪽', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)', uid)}
  `;
  return { svg, phase };
}

export function renderDoorwayChest(tSec) {
  const uid = 'dc';
  const { p, phase } = getHoldCycle(tSec, 6.6, '가슴 열고 유지', '몸통 앞으로');
  const lean = lerp(0, 30, p);
  const hipX = 176 + lean * 0.65;
  const shoulderX = 186 + lean;
  const shoulderY = 126;
  // Normal short neck (~9-10px exposed)
  const headX = shoulderX + 4;
  const headY = 96;
  const wallX = 286;
  const elbowX = wallX - 9;
  const elbowY = 132;
  const handX = wallX - 9;
  const handY = 82;

  const svg = `
    ${studioDefs(uid)}
    <ellipse cx="192" cy="274" rx="108" ry="6.5" fill="#0F172A" opacity="0.09" />
    <rect x="${wallX}" y="26" width="26" height="248" rx="6" fill="url(#${uid}-wood)" stroke="#785638" stroke-width="1.5" filter="url(#${uid}-shadow)" />
    <line x1="${wallX + 7}" y1="34" x2="${wallX + 7}" y2="266" stroke="rgba(255,255,255,0.22)" stroke-width="2" />

    <!-- 뒤쪽 다리 -->
    ${seamlessLimb(hipX - 4, 188, 138, 228, 122, 268, 12.5, 9.5, 6.8, PALETTE.pantsBack)}
    ${shoe(124, 268, 12, 1)}

    <!-- 앞쪽 다리 (런지) -->
    ${seamlessLimb(hipX + 6, 188, 222, 226, 228, 268, 13.5, 10, 7, PALETTE.pants)}
    ${shoe(234, 268, 0, 1)}

    <!-- 짧은 자연 목 -->
    ${seamlessNeck(shoulderX, shoulderY - 4, headX - 2, headY + 10, 10, 8.5, PALETTE.skin)}

    <!-- 상체 -->
    ${contouredTorso(hipX, 188, shoulderX, shoulderY, 14.5, 15.5, PALETTE.top, 1)}
    ${glowZone(lerp(202, 232, p), 132, lerp(18, 28, p), 20, 'relax', lerp(0.28, 0.88, p), -12, uid)}
    ${spineLine(`M ${f(hipX - 8)} 184 L ${f(shoulderX - 8)} ${shoulderY}`, 'var(--good)', 3, '5 4')}

    <!-- 문틀에 댄 팔 -->
    ${seamlessLimb(shoulderX + 6, shoulderY + 4, elbowX, elbowY, handX, handY, 8.8, 7, 5.4, PALETTE.skin)}
    ${seamlessSegment(shoulderX + 6, shoulderY + 4, lerp(shoulderX + 6, elbowX, 0.36), lerp(shoulderY + 4, elbowY, 0.36), 9.8, 8.8, PALETTE.topSleeve)}
    ${hand(handX, handY - 2, 5.8, PALETTE.skin)}

    <!-- 머리 -->
    ${sideHead(headX, headY, 20, 0, 1)}

    ${arrow(116, 148, 160, 148, 'var(--accent)', 2.8)}
    ${labelPill(92, 120, '몸통만 천천히', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--accent)', uid)}
    ${labelPill(382, 132, '앞가슴 시원하게 이완', 'var(--relax)', 'var(--bg-elevated)', 'var(--relax)', uid)}
    ${labelPill(382, 178, '허리 꺾임 주의!', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)', uid)}
    ${labelPill(356, 58, '문틀 / 벽', 'var(--text-muted)', 'var(--bg-elevated)', 'var(--border)', uid)}
  `;
  return { svg, phase };
}

export function renderNeckSide(tSec) {
  const uid = 'ns';
  const { s } = getWaveCycle(tSec, 7.6);
  const raw = Math.sin((tSec / 7.6) * Math.PI * 2);
  const tiltDeg = raw * 21;
  const side = Math.abs(raw) < 0.15 ? '정면 복귀' : raw > 0 ? '오른쪽으로 부드럽게 기울이기' : '왼쪽으로 부드럽게 기울이기';
  const cx = 240;
  const shoulderY = 152;
  const stretchRight = raw < -0.15;
  const stretchLeft = raw > 0.15;

  // Short natural neck: radius 31px -> upright head y=121 (chin ~142 vs collar ~150 -> ~8px neck)
  const headRad = (tiltDeg * Math.PI) / 180;
  const hx = cx + Math.sin(headRad) * 31;
  const hy = shoulderY - Math.cos(headRad) * 31;
  const leftDrop = stretchLeft ? 8 * Math.abs(raw) : 0;
  const rightDrop = stretchRight ? 8 * Math.abs(raw) : 0;

  const svg = `
    ${studioDefs(uid)}
    <!-- 편안히 내린 양팔 -->
    ${seamlessSegment(cx - 48, shoulderY + 14 + leftDrop, cx - 60, 234 + leftDrop, 9.5, 7, PALETTE.skin)}
    ${seamlessSegment(cx + 48, shoulderY + 14 + rightDrop, cx + 60, 234 + rightDrop, 9.5, 7, PALETTE.skin)}

    <!-- 짧은 자연 목 (어깨~턱 빈틈 없이 부드러운 곡선) -->
    ${seamlessNeck(cx, shoulderY + 6, hx, hy + 10, 12.5, 9.5, PALETTE.skin)}

    <!-- 앞모습 상체 -->
    <path d="M ${cx - 50} ${f(shoulderY + 8 + leftDrop)}
             Q ${cx} ${f(shoulderY - 4)} ${cx + 50} ${f(shoulderY + 8 + rightDrop)}
             L ${cx + 40} 252 L ${cx - 40} 252 Z"
          fill="${PALETTE.top}" />
    <!-- 반팔 소매 -->
    ${seamlessSegment(cx - 48, shoulderY + 12 + leftDrop, cx - 54, shoulderY + 42 + leftDrop, 10.8, 9.6, PALETTE.topSleeve)}
    ${seamlessSegment(cx + 48, shoulderY + 12 + rightDrop, cx + 54, shoulderY + 42 + rightDrop, 10.8, 9.6, PALETTE.topSleeve)}
    <!-- 부드러운 라운드 넥라인 -->
    <path d="M ${cx - 16} ${f(shoulderY + 4)} Q ${cx} ${f(shoulderY + 17)} ${cx + 16} ${f(shoulderY + 4)}" fill="${PALETTE.skin}" />

    <!-- 늘어나는 목 옆면·승모근 은은한 글로우 -->
    ${stretchLeft ? glowZone(cx - 24, shoulderY - 1, 24, 15, 'relax', 0.65 + 0.28 * s, -20, uid) : ''}
    ${stretchRight ? glowZone(cx + 24, shoulderY - 1, 24, 15, 'relax', 0.65 + 0.28 * s, 20, uid) : ''}

    <!-- 앞모습 머리 -->
    <g transform="translate(${f(hx)}, ${f(hy)}) rotate(${f(tiltDeg)})">
      <circle cx="-23" cy="3" r="4.5" fill="${PALETTE.skinBack}" />
      <circle cx="23" cy="3" r="4.5" fill="${PALETTE.skinBack}" />
      <ellipse cx="0" cy="-2" rx="26" ry="25" fill="${PALETTE.hair}" />
      <ellipse cx="0" cy="3" rx="21.5" ry="23" fill="${PALETTE.skin}" />
      <path d="M -22 -4 C -22 -21, 0 -25, 22 -4 C 13 -11, 2 -13, -6 -8 C -13 -13, -18 -9, -22 -4 Z" fill="${PALETTE.hair}" />
      <path d="M -12 -5 Q -8 -8 -4 -5" fill="none" stroke="#334155" stroke-width="1.5" stroke-linecap="round" />
      <path d="M 4 -5 Q 8 -8 12 -5" fill="none" stroke="#334155" stroke-width="1.5" stroke-linecap="round" />
      <circle cx="-8" cy="1" r="2.1" fill="#1E293B" />
      <circle cx="8" cy="1" r="2.1" fill="#1E293B" />
      <ellipse cx="-13" cy="7" rx="3.8" ry="2.2" fill="#F43F5E" opacity="0.22" />
      <ellipse cx="13" cy="7" rx="3.8" ry="2.2" fill="#F43F5E" opacity="0.22" />
      <path d="M -5 11.5 Q 0 15.5 5 11.5" fill="none" stroke="#9A6B52" stroke-width="1.6" stroke-linecap="round" />
    </g>

    ${stretchLeft ? arrow(cx - 76, shoulderY + 26, cx - 76, shoulderY + 72, 'var(--relax)', 2.8) : ''}
    ${stretchRight ? arrow(cx + 76, shoulderY + 26, cx + 76, shoulderY + 72, 'var(--relax)', 2.8) : ''}

    ${labelPill(240, 268, '손으로 머리 억지로 누르지 않기!', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)', uid)}
    ${labelPill(92, 126, '반대 어깨 내리기', 'var(--relax)', 'var(--bg-elevated)', 'var(--relax)', uid)}
    ${labelPill(388, 126, '고개 무게만 이용', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)', uid)}
  `;
  return { svg, phase: side };
}

export function renderTowelThoracic(tSec) {
  const uid = 'tt';
  const { p, phase } = getHoldCycle(tSec, 7.0, '편안히 호흡하며 유지', '가슴·흉추 열기');
  const matY = 232;
  const chestLift = lerp(0, 6, p);

  // Short natural neck: shoulder x=176, head x=142 (34px center-to-center -> ~10px neck)
  const shoulderX = 176;
  const shoulderY = matY - 17 - chestLift;
  const headX = 142;
  const headY = matY - 22;

  const svg = `
    ${studioDefs(uid)}
    ${yogaMat(30, matY, 420, 11, uid)}

    <!-- 둥글게 만 민트 수건 롤 (목 C커브 바로 아래) -->
    <g filter="url(#${uid}-shadow)">
      <ellipse cx="160" cy="${matY - 10}" rx="15" ry="10.5" fill="url(#${uid}-pillow-mint)" stroke="var(--accent)" stroke-width="1.7" />
      <path d="M 154 ${matY - 11} A 5 4 0 1 1 166 ${matY - 9}" fill="none" stroke="#0F766E" stroke-width="1.5" stroke-linecap="round" />
    </g>
    ${labelPill(158, 268, '둥글게 만 수건 (낮게)', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--accent)', uid)}

    <!-- 세운 다리 & 운동화 -->
    ${seamlessLimb(274, matY - 15, 336, matY - 64, 372, matY - 6, 14, 10.5, 7.2, PALETTE.pants)}
    ${shoe(376, matY - 7, 0, 1)}

    <!-- 짧은 자연 목 (어깨~머리 빈틈 없이 연결) -->
    ${seamlessNeck(shoulderX, shoulderY, headX + 8, headY + 2, 8.5, 7.5, PALETTE.skin)}

    <!-- 누운 몸통 -->
    ${contouredTorso(274, matY - 15, shoulderX, shoulderY, 14.5, 15.5, PALETTE.top, 1)}
    ${glowZone(200, matY - 26 - chestLift, 34, 15, 'relax', lerp(0.24, 0.82, p), -6, uid)}

    <!-- 척추 C커브 가이드 -->
    ${spineLine(`M 272 ${matY - 9} Q 224 ${matY - 14 - chestLift} ${shoulderX + 2} ${shoulderY + 2} Q 160 ${matY - 24} ${headX + 4} ${headY + 8}`, 'var(--good)', 3, '5 4')}

    <!-- 머리 -->
    ${sideHead(headX, headY, 20, -88, 1)}

    <!-- 편안히 열어 둔 팔 -->
    ${seamlessSegment(shoulderX + 6, shoulderY, shoulderX + 34, shoulderY - 18, 8.2, 6, PALETTE.skin)}
    ${hand(shoulderX + 37, shoulderY - 20, 5.2, PALETTE.skin)}

    ${arrow(204, matY - 46 - chestLift, 204, matY - 78 - chestLift, 'var(--relax)', 2.5)}
    ${labelPill(208, 116, '가슴 천천히 열리며 호흡', 'var(--relax)', 'var(--bg-elevated)', 'var(--relax)', uid)}
    ${labelPill(362, 126, '무릎 세워 허리 부담 ↓', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)', uid)}
    ${labelPill(92, 162, '목 C커브 지지', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--accent)', uid)}
  `;
  return { svg, phase };
}
