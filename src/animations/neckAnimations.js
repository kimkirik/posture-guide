import {
  lerp, f, getHoldCycle, getWaveCycle, studioDefs, taperedLimb, shoe, hand,
  jointDot, glowZone, sideHead, yogaMat, plushPillow, labelPill, arrow, spineLine,
} from './primitives.js';

export function renderChinTuck(tSec) {
  const uid = 'ct';
  const { p, phase } = getHoldCycle(tSec, 6.2, '턱 당겨 유지', '수평으로 뒤로');
  const shoulderX = 204;
  const shoulderY = 166;
  const hipX = 202;
  const hipY = 236;
  const headX = lerp(246, 206, p);
  const headY = lerp(94, 88, p);
  const gazeColor = p > 0.6 ? 'var(--good)' : 'var(--engage)';
  const neckMidX = lerp(228, 205, p);

  const svg = `
    ${studioDefs(uid)}
    <!-- 모던 스튜디오 의자 -->
    <ellipse cx="210" cy="282" rx="92" ry="7" fill="#0F172A" opacity="0.08" />
    <path d="M 164 152 C 160 152, 158 158, 160 236 C 160 246, 166 248, 178 248 L 252 248 C 258 248, 260 242, 260 238"
      fill="none" stroke="#94A3B8" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" opacity="0.55" />
    <line x1="176" y1="250" x2="170" y2="280" stroke="#94A3B8" stroke-width="5.5" stroke-linecap="round" opacity="0.6" />
    <line x1="244" y1="250" x2="250" y2="280" stroke="#94A3B8" stroke-width="5.5" stroke-linecap="round" opacity="0.6" />

    <!-- 이상적 수직 정렬 가이드 -->
    <line x1="205" y1="42" x2="205" y2="276" stroke="var(--good)" stroke-width="2" stroke-dasharray="6 5" opacity="${f(lerp(0.32, 0.92, p))}" />
    ${labelPill(205, 34, '귀 · 어깨 수직 정렬선', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)', uid)}

    <!-- 앉은 다리 & 운동화 -->
    ${taperedLimb(hipX + 8, hipY - 4, 282, hipY - 2, 15, 11, `url(#${uid}-pants)`)}
    ${taperedLimb(282, hipY - 2, 286, 276, 10.5, 7.5, `url(#${uid}-pants)`)}
    ${shoe(290, 276, 0, 1)}

    <!-- 상체 (부드러운 운동복 실루엣) -->
    <path d="M ${hipX - 18} ${hipY + 4}
             C ${hipX - 22} ${shoulderY + 24}, ${shoulderX - 20} ${shoulderY - 8}, ${shoulderX} ${shoulderY - 12}
             C ${shoulderX + 20} ${shoulderY - 10}, ${shoulderX + 22} ${shoulderY + 24}, ${hipX + 18} ${hipY + 4} Z"
          fill="url(#${uid}-top)" stroke="rgba(15,23,42,0.14)" stroke-width="1.2" filter="url(#${uid}-shadow)" />

    <!-- 목 -->
    ${taperedLimb(shoulderX + 2, shoulderY - 10, headX - 4, headY + 18, 9.5, 8.2, `url(#${uid}-skin)`)}

    <!-- 근육 하이라이트 (목 앞쪽 힘주기 / 뒷목 이완) -->
    ${glowZone(neckMidX + 13, 132, 14, 22, 'engage', lerp(0.18, 0.92, p), -6, uid)}
    ${glowZone(neckMidX - 12, 126, 15, 24, 'relax', lerp(0.16, 0.85, p), -8, uid)}

    <!-- 척추 곡선 -->
    ${spineLine(`M ${hipX - 11} ${hipY - 4} Q ${shoulderX - 14} ${shoulderY + 22} ${shoulderX - 7} ${shoulderY - 2} Q ${neckMidX - 10} 134 ${headX - 12} ${headY + 10}`, p > 0.6 ? 'var(--good)' : 'var(--danger)', 3.2)}

    <!-- 편안히 내린 팔 & 손 -->
    ${taperedLimb(shoulderX + 4, shoulderY + 6, 214, 214, 9.5, 7.5, `url(#${uid}-top-soft)`)}
    ${taperedLimb(214, 214, 256, 224, 7.2, 5.5, `url(#${uid}-skin)`)}
    ${hand(259, 225, 5.8, uid)}

    <!-- 머리 -->
    ${sideHead(headX, headY, 24, lerp(8, 0, p), 1, true, 90, gazeColor, uid)}
    ${jointDot(headX - 4, headY + 3, 3.8, p > 0.6 ? 'var(--good)' : 'var(--engage)')}
    ${jointDot(shoulderX, shoulderY, 4.2, 'var(--good)')}

    <!-- 가이드 화살표 & 라벨 -->
    ${arrow(284, 92, 242, 92, 'var(--accent)', 2.8)}
    ${labelPill(346, 92, '수평으로 턱 당기기', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--accent)', uid)}
    ${labelPill(102, 124, '뒷목 길어지게', 'var(--relax)', 'var(--bg-elevated)', 'var(--relax)', uid)}
    ${labelPill(346, 142, '목 앞쪽 살짝 힘', 'var(--engage)', 'var(--bg-elevated)', 'var(--engage)', uid)}
    ${labelPill(368, 206, '시선은 정면 수평!', 'var(--text-muted)', 'var(--bg-elevated)', 'var(--border)', uid)}
  `;
  return { svg, phase };
}

export function renderWSqueeze(tSec) {
  const uid = 'ws';
  const { p, phase } = getHoldCycle(tSec, 6.2, '날개뼈 조여 유지', 'W자로 모으기');
  const cx = 240;
  const shoulderSpread = lerp(56, 48, p);
  const lsX = cx - shoulderSpread;
  const rsX = cx + shoulderSpread;
  const sY = lerp(118, 125, p);
  const elbowDrop = lerp(0, 20, p);
  const elbowIn = lerp(0, 14, p);

  const lElbowX = cx - 98 + elbowIn;
  const rElbowX = cx + 98 - elbowIn;
  const elbowY = 172 + elbowDrop;
  const lHandX = lElbowX - lerp(14, 26, p);
  const rHandX = rElbowX + lerp(14, 26, p);
  const handY = lerp(112, 108, p);
  const scapDist = lerp(30, 15, p);

  const svg = `
    ${studioDefs(uid)}
    <!-- 뒷모습 하체(레깅스 윗부분) -->
    <path d="M ${cx - 38} 214 L ${cx + 38} 214 L ${cx + 42} 252 L ${cx - 42} 252 Z" fill="url(#${uid}-pants)" />

    <!-- 뒷모습 상체 (운동복 탱크/티셔츠) -->
    <path d="M ${f(lsX - 6)} ${f(sY + 2)}
             Q ${cx} ${f(sY - 14)} ${f(rsX + 6)} ${f(sY + 2)}
             C ${f(rsX + 4)} 158, ${cx + 36} 188, ${cx + 38} 218
             L ${cx - 38} 218
             C ${cx - 36} 188, ${f(lsX - 4)} 158, ${f(lsX - 6)} ${f(sY + 2)} Z"
          fill="url(#${uid}-top)" stroke="rgba(15,23,42,0.14)" stroke-width="1.3" filter="url(#${uid}-shadow)" />

    <!-- 목 & 뒷머리 (깔끔한 올림머리/단발) -->
    ${taperedLimb(cx, 92, cx, 114, 9, 10.5, `url(#${uid}-skin)`)}
    <circle cx="${cx}" cy="70" r="24" fill="url(#${uid}-hair)" filter="url(#${uid}-shadow)" />
    <circle cx="${cx}" cy="52" r="10.5" fill="url(#${uid}-hair)" />
    <path d="M ${cx - 12} 54 Q ${cx} 48 ${cx + 12} 54" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" />

    <!-- 중앙 척추선 -->
    ${spineLine(`M ${cx} 102 L ${cx} 226`, 'var(--good)', 2.8, '5 4')}

    <!-- 날개뼈(견갑골) 모임 하이라이트 -->
    ${glowZone(cx, sY + 34, lerp(44, 28, p), 28, 'engage', lerp(0.25, 0.9, p), 0, uid)}
    <path d="M ${f(cx - scapDist - 18)} ${f(sY + 14)} Q ${f(cx - scapDist - 6)} ${f(sY + 12)} ${f(cx - scapDist)} ${f(sY + 18)} L ${f(cx - scapDist - 6)} ${f(sY + 56)} Z"
      fill="#F59E0B" opacity="${f(lerp(0.32, 0.86, p))}" />
    <path d="M ${f(cx + scapDist + 18)} ${f(sY + 14)} Q ${f(cx + scapDist + 6)} ${f(sY + 12)} ${f(cx + scapDist)} ${f(sY + 18)} L ${f(cx + scapDist + 6)} ${f(sY + 56)} Z"
      fill="#F59E0B" opacity="${f(lerp(0.32, 0.86, p))}" />

    <!-- W자 가이드 점선 -->
    <polyline points="${f(lHandX)},${f(handY)} ${f(lElbowX)},${f(elbowY)} ${cx},${f(sY + 38)} ${f(rElbowX)},${f(elbowY)} ${f(rHandX)},${f(handY)}"
      fill="none" stroke="var(--good)" stroke-width="2" stroke-dasharray="5 4" opacity="${f(lerp(0.25, 0.82, p))}" />

    <!-- 양팔 (테이퍼드 해부학 팔 + 손) -->
    ${taperedLimb(lsX, sY + 6, lElbowX, elbowY, 10.5, 8.2, `url(#${uid}-skin)`)}
    ${taperedLimb(lElbowX, elbowY, lHandX, handY, 8, 6, `url(#${uid}-skin)`)}
    ${hand(lHandX, handY - 2, 6.5, uid)}
    ${taperedLimb(rsX, sY + 6, rElbowX, elbowY, 10.5, 8.2, `url(#${uid}-skin)`)}
    ${taperedLimb(rElbowX, elbowY, rHandX, handY, 8, 6, `url(#${uid}-skin)`)}
    ${hand(rHandX, handY - 2, 6.5, uid)}

    <!-- 소매 캡 -->
    ${taperedLimb(lsX, sY + 6, lerp(lsX, lElbowX, 0.36), lerp(sY + 6, elbowY, 0.36), 11.5, 10, `url(#${uid}-top-soft)`)}
    ${taperedLimb(rsX, sY + 6, lerp(rsX, rElbowX, 0.36), lerp(sY + 6, elbowY, 0.36), 11.5, 10, `url(#${uid}-top-soft)`)}

    ${jointDot(lElbowX, elbowY, 4, 'var(--accent)')}
    ${jointDot(rElbowX, elbowY, 4, 'var(--accent)')}

    <!-- 화살표 -->
    ${arrow(cx - 56, sY + 32, cx - 22, sY + 40, 'var(--engage)', 2.5)}
    ${arrow(cx + 56, sY + 32, cx + 22, sY + 40, 'var(--engage)', 2.5)}

    ${labelPill(cx, 266, '등 가운데 아래쪽으로 날개뼈 모으기', 'var(--engage)', 'var(--bg-elevated)', 'var(--engage)', uid)}
    ${labelPill(86, 74, '어깨 으쓱 금지', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)', uid)}
    ${labelPill(392, 74, '손등은 뒤쪽', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)', uid)}
  `;
  return { svg, phase };
}

export function renderDoorwayChest(tSec) {
  const uid = 'dc';
  const { p, phase } = getHoldCycle(tSec, 6.6, '가슴 열고 유지', '몸통 앞으로');
  const lean = lerp(0, 30, p);
  const hipX = 172 + lean * 0.65;
  const shoulderX = 186 + lean;
  const shoulderY = 118;
  const headX = shoulderX + 6;
  const headY = 72;
  const wallX = 286;
  const elbowX = wallX - 9;
  const elbowY = 128;
  const handX = wallX - 9;
  const handY = 74;

  const svg = `
    ${studioDefs(uid)}
    <!-- 바닥 그림자 & 우드 문틀 -->
    <ellipse cx="192" cy="274" rx="108" ry="6.5" fill="#0F172A" opacity="0.09" />
    <rect x="${wallX}" y="26" width="26" height="248" rx="6" fill="url(#${uid}-wood)" stroke="#785638" stroke-width="1.5" filter="url(#${uid}-shadow)" />
    <line x1="${wallX + 7}" y1="34" x2="${wallX + 7}" y2="266" stroke="rgba(255,255,255,0.22)" stroke-width="2" />

    <!-- 뒤쪽 다리 -->
    ${taperedLimb(hipX - 4, 184, 138, 228, 13, 10, `url(#${uid}-pants-back)`)}
    ${taperedLimb(138, 228, 122, 268, 9.5, 7, `url(#${uid}-pants-back)`)}
    ${shoe(124, 268, 12, 1)}

    <!-- 앞쪽 다리 (런지 자세) -->
    ${taperedLimb(hipX + 6, 184, 222, 224, 14, 10.5, `url(#${uid}-pants)`)}
    ${taperedLimb(222, 224, 228, 268, 10, 7.2, `url(#${uid}-pants)`)}
    ${shoe(234, 268, 0, 1)}

    <!-- 앞가슴 스트레칭 글로우 -->
    ${glowZone(lerp(208, 240, p), 124, lerp(20, 32, p), 22, 'relax', lerp(0.3, 0.92, p), -12, uid)}

    <!-- 상체 -->
    <path d="M ${f(hipX - 15)} 188 C ${f(hipX - 18)} 152, ${f(shoulderX - 17)} ${shoulderY}, ${f(shoulderX)} ${shoulderY - 8}
             C ${f(shoulderX + 18)} ${shoulderY - 6}, ${f(shoulderX + 18)} 148, ${f(hipX + 15)} 188 Z"
          fill="url(#${uid}-top)" stroke="rgba(15,23,42,0.14)" stroke-width="1.2" filter="url(#${uid}-shadow)" />
    ${spineLine(`M ${f(hipX - 8)} 182 L ${f(shoulderX - 8)} ${shoulderY}`, 'var(--good)', 3, '5 4')}

    <!-- 목 & 머리 -->
    ${taperedLimb(shoulderX, shoulderY - 6, headX - 2, headY + 18, 8.5, 7.5, `url(#${uid}-skin)`)}
    ${sideHead(headX, headY, 21, 0, 1, false, 0, '', uid)}

    <!-- 문틀에 댄 팔 -->
    ${taperedLimb(shoulderX + 6, shoulderY + 4, elbowX, elbowY, 9.2, 7.4, `url(#${uid}-top-soft)`)}
    ${taperedLimb(elbowX, elbowY, handX, handY, 7.2, 5.6, `url(#${uid}-skin)`)}
    ${hand(handX, handY - 2, 6, uid)}
    ${jointDot(elbowX, elbowY, 4, 'var(--accent)')}
    ${jointDot(shoulderX + 6, shoulderY + 4, 4, 'var(--relax)')}

    ${arrow(118, 146, 162, 146, 'var(--accent)', 2.8)}
    ${labelPill(92, 118, '몸통만 천천히', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--accent)', uid)}
    ${labelPill(382, 128, '앞가슴 시원하게 이완', 'var(--relax)', 'var(--bg-elevated)', 'var(--relax)', uid)}
    ${labelPill(382, 174, '허리 꺾임 주의!', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)', uid)}
    ${labelPill(356, 58, '문틀 / 벽', 'var(--text-muted)', 'var(--bg-elevated)', 'var(--border)', uid)}
  `;
  return { svg, phase };
}

export function renderNeckSide(tSec) {
  const uid = 'ns';
  const { s } = getWaveCycle(tSec, 7.6);
  const raw = Math.sin((tSec / 7.6) * Math.PI * 2);
  const tiltDeg = raw * 22;
  const side = Math.abs(raw) < 0.15 ? '정면 복귀' : raw > 0 ? '오른쪽으로 부드럽게 기울이기' : '왼쪽으로 부드럽게 기울이기';
  const cx = 240;
  const shoulderY = 152;
  const stretchRight = raw < -0.15;
  const stretchLeft = raw > 0.15;

  const headRad = (tiltDeg * Math.PI) / 180;
  const hx = cx + Math.sin(headRad) * 44;
  const hy = shoulderY - 12 - Math.cos(headRad) * 44;
  const leftDrop = stretchLeft ? 9 * Math.abs(raw) : 0;
  const rightDrop = stretchRight ? 9 * Math.abs(raw) : 0;

  const svg = `
    ${studioDefs(uid)}
    <!-- 앞모습 상체 -->
    <path d="M ${cx - 52} ${f(shoulderY + 8 + leftDrop)}
             Q ${cx} ${f(shoulderY - 10)} ${cx + 52} ${f(shoulderY + 8 + rightDrop)}
             L ${cx + 42} 252 L ${cx - 42} 252 Z"
          fill="url(#${uid}-top)" stroke="rgba(15,23,42,0.14)" stroke-width="1.2" filter="url(#${uid}-shadow)" />
    <!-- 넥라인 디테일 -->
    <path d="M ${cx - 18} ${f(shoulderY + 2)} Q ${cx} ${f(shoulderY + 18)} ${cx + 18} ${f(shoulderY + 2)}" fill="url(#${uid}-skin)" />

    <!-- 편안히 내린 양팔 -->
    ${taperedLimb(cx - 50, shoulderY + 14 + leftDrop, cx - 64, 232 + leftDrop, 10.5, 7.5, `url(#${uid}-skin)`)}
    ${taperedLimb(cx + 50, shoulderY + 14 + rightDrop, cx + 64, 232 + rightDrop, 10.5, 7.5, `url(#${uid}-skin)`)}
    ${taperedLimb(cx - 50, shoulderY + 14 + leftDrop, cx - 56, shoulderY + 46 + leftDrop, 11.5, 10, `url(#${uid}-top-soft)`)}
    ${taperedLimb(cx + 50, shoulderY + 14 + rightDrop, cx + 56, shoulderY + 46 + rightDrop, 11.5, 10, `url(#${uid}-top-soft)`)}

    <!-- 늘어나는 승모근·목 옆면 소프트 글로우 -->
    ${stretchLeft ? glowZone(cx - 28, shoulderY - 4, 28, 18, 'relax', 0.65 + 0.3 * s, -22, uid) : ''}
    ${stretchRight ? glowZone(cx + 28, shoulderY - 4, 28, 18, 'relax', 0.65 + 0.3 * s, 22, uid) : ''}

    <!-- 목 -->
    ${taperedLimb(cx, shoulderY + 4, hx, hy + 16, 10, 8.8, `url(#${uid}-skin)`)}

    <!-- 앞모습 머리 (부드러운 헤어 & 친근한 표정) -->
    <g transform="translate(${f(hx)}, ${f(hy)}) rotate(${f(tiltDeg)})" filter="url(#${uid}-shadow)">
      <!-- 귀 -->
      <circle cx="-25" cy="3" r="5" fill="url(#${uid}-skin)" />
      <circle cx="25" cy="3" r="5" fill="url(#${uid}-skin)" />
      <!-- 뒷머리 볼륨 -->
      <ellipse cx="0" cy="-2" rx="28" ry="27" fill="url(#${uid}-hair)" />
      <!-- 얼굴 -->
      <ellipse cx="0" cy="3" rx="23" ry="25" fill="url(#${uid}-skin)" />
      <!-- 부드러운 앞머리 -->
      <path d="M -24 -4 C -24 -22, 0 -27, 24 -4 C 14 -12, 2 -14, -6 -9 C -14 -14, -20 -10, -24 -4 Z" fill="url(#${uid}-hair)" />
      <!-- 눈·눈썹·볼·미소 -->
      <path d="M -13 -5 Q -9 -8 -5 -5" fill="none" stroke="#334155" stroke-width="1.5" stroke-linecap="round" />
      <path d="M 5 -5 Q 9 -8 13 -5" fill="none" stroke="#334155" stroke-width="1.5" stroke-linecap="round" />
      <circle cx="-9" cy="1" r="2.2" fill="#1E293B" />
      <circle cx="9" cy="1" r="2.2" fill="#1E293B" />
      <ellipse cx="-14" cy="7" rx="4" ry="2.4" fill="#F43F5E" opacity="0.24" />
      <ellipse cx="14" cy="7" rx="4" ry="2.4" fill="#F43F5E" opacity="0.24" />
      <path d="M -5 12 Q 0 16 5 12" fill="none" stroke="#9A6B52" stroke-width="1.7" stroke-linecap="round" />
    </g>

    ${stretchLeft ? arrow(cx - 78, shoulderY + 26, cx - 78, shoulderY + 72, 'var(--relax)', 2.8) : ''}
    ${stretchRight ? arrow(cx + 78, shoulderY + 26, cx + 78, shoulderY + 72, 'var(--relax)', 2.8) : ''}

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
  const chestLift = lerp(0, 7, p);

  const svg = `
    ${studioDefs(uid)}
    ${yogaMat(30, matY, 420, 11, uid)}

    <!-- 둥글게 만 민트 수건 롤 -->
    <g filter="url(#${uid}-shadow)">
      <ellipse cx="146" cy="${matY - 11}" rx="18" ry="12" fill="url(#${uid}-pillow-mint)" stroke="var(--accent)" stroke-width="1.8" />
      <path d="M 139 ${matY - 12} A 6 4.5 0 1 1 153 ${matY - 10}" fill="none" stroke="#0F766E" stroke-width="1.6" stroke-linecap="round" />
    </g>
    ${labelPill(146, 268, '둥글게 만 수건 (낮게)', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--accent)', uid)}

    <!-- 세운 다리 & 운동화 -->
    ${taperedLimb(272, matY - 14, 336, matY - 64, 15, 11, `url(#${uid}-pants)`)}
    ${taperedLimb(336, matY - 64, 372, matY - 6, 10.5, 7.5, `url(#${uid}-pants)`)}
    ${shoe(376, matY - 7, 0, 1)}

    <!-- 누운 몸통 -->
    ${taperedLimb(272, matY - 15, 178, matY - 18 - chestLift, 16, 15, `url(#${uid}-top)`)}
    ${glowZone(200, matY - 28 - chestLift, 38, 16, 'relax', lerp(0.25, 0.85, p), -6, uid)}

    <!-- 목 & C커브 -->
    ${taperedLimb(176, matY - 20 - chestLift, 130, matY - 20, 8, 7.5, `url(#${uid}-skin)`)}
    ${spineLine(`M 272 ${matY - 9} Q 224 ${matY - 14 - chestLift} 180 ${matY - 14 - chestLift} Q 150 ${matY - 26} 124 ${matY - 14}`, 'var(--good)', 3.2, '5 4')}

    <!-- 머리 -->
    ${sideHead(106, matY - 23, 22, -88, 1, false, 0, '', uid)}

    <!-- 편안히 열어 둔 팔 -->
    ${taperedLimb(186, matY - 16 - chestLift, 212, matY - 34 - chestLift, 8.5, 6.2, `url(#${uid}-skin)`)}
    ${hand(215, matY - 36 - chestLift, 5.5, uid)}
    ${jointDot(146, matY - 23, 4, 'var(--good)')}

    ${arrow(204, matY - 46 - chestLift, 204, matY - 78 - chestLift, 'var(--relax)', 2.5)}
    ${labelPill(208, 116, '가슴 천천히 열리며 호흡', 'var(--relax)', 'var(--bg-elevated)', 'var(--relax)', uid)}
    ${labelPill(362, 126, '무릎 세워 허리 부담 ↓', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)', uid)}
    ${labelPill(92, 164, '목 C커브 지지', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--accent)', uid)}
  `;
  return { svg, phase };
}
