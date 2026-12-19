import {
  lerp, f, getHoldCycle, getWaveCycle, studioDefs, taperedLimb, shoe, hand,
  jointDot, glowZone, sideHead, yogaMat, plushPillow, labelPill, arrow, spineLine,
} from './primitives.js';

export function renderMcKenzie(tSec) {
  const uid = 'mk';
  const { p, phase } = getHoldCycle(tSec, 6.8, '허리 힘 빼고 유지', '팔꿈치로 상체 들기');
  const matY = 236;
  const shoulderX = lerp(188, 174, p);
  const shoulderY = lerp(matY - 20, matY - 76, p);
  const headX = lerp(136, 134, p);
  const headY = lerp(matY - 24, matY - 108, p);
  const midBackX = 238;
  const midBackY = lerp(matY - 16, matY - 26, p);

  const svg = `
    ${studioDefs(uid)}
    ${yogaMat(30, matY, 420, 11, uid)}

    <!-- 엎드린 다리 & 운동화 -->
    ${taperedLimb(296, matY - 14, 356, matY - 12, 14, 10.5, `url(#${uid}-pants)`)}
    ${taperedLimb(356, matY - 12, 410, matY - 9, 10, 7, `url(#${uid}-pants)`)}
    ${shoe(414, matY - 10, 70, 1)}

    <!-- 허리·상체 곡선 (운동복) -->
    <path d="M 298 ${matY - 4} Q ${midBackX + 10} ${f(midBackY + 12)} ${f(shoulderX + 12)} ${f(shoulderY + 12)}
             L ${f(shoulderX - 12)} ${f(shoulderY - 10)}
             Q ${midBackX - 6} ${f(midBackY - 14)} 296 ${matY - 28} Z"
          fill="url(#${uid}-top)" stroke="rgba(15,23,42,0.14)" stroke-width="1.2" filter="url(#${uid}-shadow)" />

    ${glowZone(262, matY - 22, 34, 18, 'relax', lerp(0.2, 0.88, p), 0, uid)}
    ${spineLine(`M 296 ${matY - 16} Q 252 ${matY - 14 - p * 4} ${midBackX} ${f(midBackY - 6)} Q ${f(shoulderX + 20)} ${f(shoulderY - 8)} ${f(shoulderX)} ${f(shoulderY - 10)}`, 'var(--good)', 3.2, '5 4')}

    <!-- 팔꿈치 지지 팔 -->
    ${taperedLimb(shoulderX - 4, shoulderY + 6, 172, matY - 10, 9.5, 7.5, `url(#${uid}-top-soft)`)}
    ${taperedLimb(172, matY - 10, 122, matY - 8, 7.2, 5.5, `url(#${uid}-skin)`)}
    ${hand(118, matY - 8, 5.5, uid)}

    <!-- 목 & 머리 -->
    ${taperedLimb(shoulderX - 6, shoulderY - 8, headX + 12, headY + 12, 8.2, 7.2, `url(#${uid}-skin)`)}
    ${sideHead(headX, headY, 21, lerp(-12, 0, p), -1, true, 64, 'var(--good)', uid)}
    ${jointDot(172, matY - 10, 4, 'var(--engage)')}
    ${jointDot(shoulderX, shoulderY, 4, 'var(--good)')}

    ${arrow(204, matY - 96, 204, matY - 134, 'var(--accent)', 2.6)}
    ${labelPill(148, 66, '시선은 정면 · 목 길게', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)', uid)}
    ${labelPill(292, 168, '허리·엉덩이 힘 완전히 빼기', 'var(--relax)', 'var(--bg-elevated)', 'var(--relax)', uid)}
    ${labelPill(358, 268, '골반은 매트에 닿게 유지', 'var(--text-muted)', 'var(--bg-elevated)', 'var(--border)', uid)}
  `;
  return { svg, phase };
}

export function renderDeadBug(tSec) {
  const uid = 'db';
  const { p, phase } = getHoldCycle(tSec, 6.4, '허리 바닥 밀착 유지', '반대 팔·다리 뻗기');
  const matY = 236;
  const shoulderX = 162;
  const hipX = 278;

  const armEndX = lerp(162, 86, p);
  const armEndY = lerp(132, matY - 24, p);
  const kneeX = lerp(278, 352, p);
  const kneeY = lerp(162, matY - 38, p);
  const footX = lerp(338, 412, p);
  const footY = lerp(158, matY - 34, p);

  const svg = `
    ${studioDefs(uid)}
    ${yogaMat(30, matY, 420, 11, uid)}

    <!-- 뒤쪽 고정 팔 & 고정 다리 -->
    ${taperedLimb(shoulderX, matY - 18, shoulderX, 128, 7.5, 5.5, `url(#${uid}-skin)`)}
    ${hand(shoulderX, 125, 5, uid)}
    ${taperedLimb(hipX, matY - 16, hipX + 6, 158, 12.5, 9.5, `url(#${uid}-pants-back)`)}
    ${taperedLimb(hipX + 6, 158, hipX + 62, 158, 9, 6.5, `url(#${uid}-pants-back)`)}
    ${shoe(hipX + 64, 156, -75, 1)}

    <!-- 허리-바닥 밀착 글로우 -->
    ${glowZone(236, matY - 10, 44, 14, 'engage', lerp(0.35, 0.9, p), 0, uid)}
    <line x1="194" y1="${matY - 1}" x2="274" y2="${matY - 1}" stroke="var(--good)" stroke-width="5" stroke-linecap="round" />

    <!-- 몸통 -->
    ${taperedLimb(hipX, matY - 15, shoulderX, matY - 17, 16, 15, `url(#${uid}-top)`)}
    ${spineLine(`M ${hipX} ${matY - 10} L ${shoulderX} ${matY - 10}`, 'var(--good)', 3, '5 4')}

    <!-- 머리 -->
    ${sideHead(122, matY - 24, 21, -88, 1, false, 0, '', uid)}

    <!-- 앞쪽 움직이는 팔 & 다리 -->
    ${taperedLimb(shoulderX, matY - 18, armEndX, armEndY, 8.5, 6, `url(#${uid}-skin)`)}
    ${hand(armEndX, armEndY, 5.4, uid)}
    ${taperedLimb(hipX, matY - 16, kneeX, kneeY, 13.5, 10, `url(#${uid}-pants)`)}
    ${taperedLimb(kneeX, kneeY, footX, footY, 9.5, 6.8, `url(#${uid}-pants)`)}
    ${shoe(footX + 4, footY - 2, lerp(-75, -55, p), 1)}

    ${jointDot(shoulderX, matY - 18, 4, 'var(--accent)')}
    ${jointDot(hipX, matY - 16, 4, 'var(--accent)')}

    ${arrow(140, 134, 94, 178, 'var(--accent)', 2.5)}
    ${arrow(342, 172, 392, 188, 'var(--accent)', 2.5)}

    ${labelPill(236, 268, '허리 뒤 빈틈 없이 바닥에 밀착!', 'var(--engage)', 'var(--bg-elevated)', 'var(--engage)', uid)}
    ${labelPill(102, 82, '반대 팔 천천히 뻗기', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--accent)', uid)}
    ${labelPill(368, 92, '허리 들뜨면 높이 올리기', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)', uid)}
  `;
  return { svg, phase };
}

export function renderBirdDog(tSec) {
  const uid = 'bd';
  const { p, phase } = getHoldCycle(tSec, 6.4, '일직선 유지', '팔·다리 수평 뻗기');
  const matY = 238;
  const hipX = 258;
  const shoulderX = 176;
  const torsoY = 166;

  const handX = lerp(176, 86, p);
  const handY = lerp(matY - 6, torsoY - 2, p);
  const footX = lerp(258, 376, p);
  const footY = lerp(matY - 6, torsoY - 4, p);
  const kneeX = lerp(258, 320, p);
  const kneeY = lerp(matY - 6, torsoY - 2, p);

  const svg = `
    ${studioDefs(uid)}
    ${yogaMat(30, matY, 420, 11, uid)}
    <line x1="88" y1="${torsoY - 2}" x2="386" y2="${torsoY - 2}" stroke="var(--good)" stroke-width="2" stroke-dasharray="6 5" opacity="${f(lerp(0.3, 0.88, p))}" />

    <!-- 지지 팔 & 지지 다리 -->
    ${taperedLimb(shoulderX, torsoY + 6, shoulderX, matY - 6, 8.2, 6, `url(#${uid}-skin)`)}
    ${hand(shoulderX, matY - 5, 5.5, uid)}
    ${taperedLimb(hipX, torsoY + 6, hipX, matY - 6, 12.5, 9, `url(#${uid}-pants-back)`)}
    ${taperedLimb(hipX, matY - 6, hipX + 38, matY - 5, 8.5, 6, `url(#${uid}-pants-back)`)}

    <!-- 몸통 -->
    ${taperedLimb(hipX, torsoY, shoulderX, torsoY, 15.5, 15, `url(#${uid}-top)`)}
    ${glowZone(222, torsoY + 6, 36, 16, 'engage', lerp(0.25, 0.88, p), 0, uid)}
    ${spineLine(`M ${hipX} ${torsoY - 8} L ${shoulderX} ${torsoY - 8}`, 'var(--good)', 3.2, '5 4')}

    <!-- 목 & 머리 -->
    ${taperedLimb(shoulderX - 6, torsoY - 4, 142, torsoY - 12, 8, 7, `url(#${uid}-skin)`)}
    ${sideHead(132, torsoY - 16, 19, 42, -1, false, 0, '', uid)}

    <!-- 움직이는 앞팔 & 뒤다리 -->
    ${taperedLimb(shoulderX - 2, torsoY + 2, handX, handY, 8.5, 6, `url(#${uid}-skin)`)}
    ${hand(handX, handY, 5.5, uid)}
    ${taperedLimb(hipX + 4, torsoY + 2, kneeX, kneeY, 13, 9.5, `url(#${uid}-pants)`)}
    ${taperedLimb(kneeX, kneeY, footX, footY, 9, 6.5, `url(#${uid}-pants)`)}
    ${shoe(footX + 4, footY, -68, 1)}

    ${jointDot(shoulderX, torsoY, 4, 'var(--good)')}
    ${jointDot(hipX, torsoY, 4, 'var(--good)')}

    ${arrow(128, torsoY - 36, 78, torsoY - 36, 'var(--accent)', 2.5)}
    ${arrow(318, torsoY - 36, 376, torsoY - 36, 'var(--accent)', 2.5)}

    ${labelPill(230, 108, '머리 ~ 꼬리뼈 수평 일직선', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)', uid)}
    ${labelPill(228, 268, '배·엉덩이에 힘 (허리 꺾임 금지!)', 'var(--engage)', 'var(--bg-elevated)', 'var(--engage)', uid)}
  `;
  return { svg, phase };
}

export function renderCatCow(tSec) {
  const uid = 'cc';
  const { s } = getWaveCycle(tSec, 6.4);
  const isCow = s > 0.5;
  const phase = isCow ? '들이마시며 소 자세 (가슴 열기)' : '내쉬며 고양이 자세 (등 말기)';
  const matY = 238;
  const shoulderX = 178;
  const hipX = 286;
  const baseY = 166;
  const midOffset = lerp(-34, 18, s);
  const headTilt = lerp(74, 22, s);
  const headY = lerp(baseY + 2, baseY - 22, s);
  const midY = baseY + midOffset;
  const spineColor = isCow ? 'var(--engage)' : 'var(--relax)';

  const svg = `
    ${studioDefs(uid)}
    ${yogaMat(30, matY, 420, 11, uid)}

    <!-- 지지 팔 & 다리 -->
    ${taperedLimb(shoulderX, baseY + 6, shoulderX, matY - 6, 8.8, 6.2, `url(#${uid}-skin)`)}
    ${hand(shoulderX, matY - 5, 5.5, uid)}
    ${taperedLimb(hipX, baseY + 6, hipX, matY - 6, 13.5, 9.5, `url(#${uid}-pants)`)}
    ${taperedLimb(hipX, matY - 6, hipX + 44, matY - 5, 8.8, 6.2, `url(#${uid}-pants)`)}
    ${shoe(hipX + 46, matY - 6, 75, 1)}

    <!-- 유연하게 휘는 등/허리 -->
    ${glowZone((shoulderX + hipX) / 2, midY, 48, 22, isCow ? 'engage' : 'relax', 0.72, 0, uid)}
    <path d="M ${hipX} ${baseY} Q ${f((shoulderX + hipX) / 2)} ${f(midY)} ${shoulderX} ${baseY}"
      fill="none" stroke="url(#${uid}-top)" stroke-width="29" stroke-linecap="round" filter="url(#${uid}-shadow)" />
    ${spineLine(`M ${hipX} ${baseY - 4} Q ${f((shoulderX + hipX) / 2)} ${f(midY - 6)} ${shoulderX} ${baseY - 4}`, spineColor, 3.6, '6 4')}

    <!-- 목 & 머리 -->
    ${taperedLimb(shoulderX - 6, baseY - 2, 140, headY + 6, 8, 7, `url(#${uid}-skin)`)}
    ${sideHead(132, headY, 20, headTilt, -1, false, 0, '', uid)}
    ${jointDot(shoulderX, baseY, 4, 'var(--good)')}
    ${jointDot(hipX, baseY, 4, 'var(--good)')}
    ${jointDot((shoulderX + hipX) / 2, midY - 6, 4.5, spineColor)}

    ${isCow
      ? arrow(232, baseY + 12, 232, baseY + 46, 'var(--engage)', 2.6)
      : arrow(232, baseY - 12, 232, baseY - 54, 'var(--relax)', 2.6)}

    ${labelPill(232, 70, isCow ? '소 자세: 가슴 앞으로 열기' : '고양이 자세: 등 천천히 말기', spineColor, 'var(--bg-elevated)', spineColor, uid)}
    ${labelPill(240, 268, '허리 한 곳만 꺾지 말고 등 전체를 부드럽게', 'var(--text-muted)', 'var(--bg-elevated)', 'var(--border)', uid)}
  `;
  return { svg, phase };
}

export function renderRest9090(tSec) {
  const uid = 'r90';
  const { s } = getWaveCycle(tSec, 5.8);
  const breathe = s * 6;
  const matY = 238;

  const svg = `
    ${studioDefs(uid)}
    ${yogaMat(26, matY, 428, 11, uid)}

    <!-- 모던 스툴/소파 쿠션 -->
    <g filter="url(#${uid}-shadow)">
      <rect x="304" y="154" width="120" height="84" rx="16" fill="url(#${uid}-pillow)" stroke="#94A3B8" stroke-width="1.6" />
      <rect x="312" y="162" width="104" height="16" rx="8" fill="#FFFFFF" opacity="0.55" />
    </g>
    <text x="364" y="206" text-anchor="middle" font-size="12" font-weight="700" fill="#475569" font-family="inherit">의자 · 소파 · 쿠션</text>

    <!-- 90도 직각 가이드 -->
    <path d="M 244 198 L 244 176 L 266 176" fill="none" stroke="var(--good)" stroke-width="2.2" />
    <text x="224" y="176" font-size="11" font-weight="800" fill="var(--accent-text)" font-family="inherit">90°</text>
    <path d="M 278 142 L 300 142 L 300 164" fill="none" stroke="var(--good)" stroke-width="2.2" />
    <text x="300" y="130" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-text)" font-family="inherit">90°</text>

    <!-- 허리 감압 글로우 -->
    ${glowZone(196, matY - 12, 52, 16, 'relax', 0.45 + s * 0.35, 0, uid)}
    <line x1="150" y1="${matY - 2}" x2="244" y2="${matY - 2}" stroke="var(--good)" stroke-width="5" stroke-linecap="round" />

    <!-- 낮은 베개 & 머리 -->
    ${plushPillow(72, matY - 14, 48, 13, false, uid)}
    <!-- 몸통 -->
    ${taperedLimb(250, matY - 15, 138, matY - 16, 15.5, 15, `url(#${uid}-top)`)}
    <ellipse cx="204" cy="${f(matY - 28 - breathe * 0.6)}" rx="28" ry="${f(8 + breathe * 0.6)}" fill="url(#${uid}-glow-relax)" opacity="${f(0.4 + s * 0.35)}" />
    ${sideHead(98, matY - 25, 21, -88, 1, false, 0, '', uid)}

    <!-- 90/90 다리 & 운동화 -->
    ${taperedLimb(252, matY - 16, 266, 146, 14.5, 11, `url(#${uid}-pants)`)}
    ${taperedLimb(266, 146, 386, 146, 10.5, 7.2, `url(#${uid}-pants)`)}
    ${shoe(390, 144, -78, 1)}
    ${jointDot(252, matY - 16, 4, 'var(--good)')}
    ${jointDot(266, 146, 4, 'var(--good)')}

    <!-- 배 위에 얹은 팔 -->
    ${taperedLimb(148, matY - 18, 196, matY - 28 - breathe * 0.5, 8, 5.8, `url(#${uid}-skin)`)}
    ${hand(200, matY - 29 - breathe * 0.5, 5.2, uid)}

    ${arrow(204, matY - 46, 204, matY - 72 - breathe, 'var(--relax)', 2.4)}
    ${labelPill(188, 112, '깊은 복식 호흡 (허리 감압)', 'var(--relax)', 'var(--bg-elevated)', 'var(--relax)', uid)}
    ${labelPill(196, 268, '허리가 바닥에 빈틈없이 닿아 휴식', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)', uid)}
  `;
  return { svg, phase: s > 0.5 ? '코로 천천히 들이마시기' : '입으로 길게 내쉬기' };
}
