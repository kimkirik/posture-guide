import {
  lerp, f, getHoldCycle, getWaveCycle, capsule, limbWithOutline,
  jointDot, glowZone, sideHead, mat, labelPill, arrow, spineLine,
} from './primitives.js';

export function renderMcKenzie(tSec) {
  const { p, phase } = getHoldCycle(tSec, 6.8, '허리 힘 빼고 유지', '팔꿈치로 상체 들기');
  const matY = 236;
  const shoulderX = lerp(188, 174, p);
  const shoulderY = lerp(matY - 22, matY - 76, p);
  const headX = lerp(136, 134, p);
  const headY = lerp(matY - 24, matY - 108, p);
  const midBackX = 238;
  const midBackY = lerp(matY - 18, matY - 28, p);

  const svg = `
    ${mat(36, matY, 408, 10)}
    <!-- 다리 (엎드려 뻗음) -->
    ${limbWithOutline(298, matY - 14, 412, matY - 10, 21, 'var(--fig-limb)')}
    <!-- 엉덩이/허리 -->
    ${capsule(298, matY - 16, midBackX, midBackY, 26, 'var(--fig-body)')}
    <!-- 상체 -->
    ${capsule(midBackX, midBackY, shoulderX, shoulderY, 26, 'var(--fig-body)')}
    <!-- 요추 전만(허리 이완) 글로우 -->
    ${glowZone(262, matY - 24, 28, 15, 'var(--relax)', lerp(0.14, 0.56, p))}
    <!-- 척추 곡선 -->
    ${spineLine(`M 298 ${matY - 18} Q 252 ${matY - 14 - p * 4} ${midBackX} ${midBackY - 6} Q ${shoulderX + 20} ${shoulderY - 8} ${shoulderX} ${shoulderY - 10}`, 'var(--good)', 3.4, '5 4')}

    <!-- 팔꿈치 지지 팔 -->
    ${limbWithOutline(shoulderX - 4, shoulderY + 6, 172, matY - 10, 15, 'var(--fig-body-light)')}
    ${limbWithOutline(172, matY - 10, 122, matY - 8, 13, 'var(--fig-body-light)')}

    <!-- 목 & 머리 -->
    ${capsule(shoulderX - 6, shoulderY - 8, headX + 12, headY + 12, 15, 'var(--fig-skin)')}
    ${sideHead(headX, headY, 21, lerp(-12, 0, p), -1, true, 64, 'var(--good)')}
    ${jointDot(172, matY - 10, 4.5, 'var(--engage)')}
    ${jointDot(shoulderX, shoulderY, 4.5, 'var(--good)')}

    <!-- 상승 화살표 -->
    ${arrow(204, matY - 96, 204, matY - 134, 'var(--accent)', 2.6)}
    ${labelPill(148, 70, '시선은 정면 · 목 길게', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)')}
    ${labelPill(286, 174, '허리·엉덩이 힘 완전히 빼기', 'var(--relax)', 'var(--bg-elevated)', 'var(--relax)')}
    ${labelPill(368, 266, '골반은 매트에 닿게 유지', 'var(--text-muted)', 'var(--bg-elevated)', 'var(--border)')}
  `;
  return { svg, phase };
}

export function renderDeadBug(tSec) {
  const { p, phase } = getHoldCycle(tSec, 6.4, '허리 바닥 밀착 유지', '반대 팔·다리 뻗기');
  const matY = 236;
  const shoulderX = 162;
  const hipX = 278;

  // Moving opposite arm & leg
  const armEndX = lerp(162, 86, p);
  const armEndY = lerp(132, matY - 22, p);
  const kneeX = lerp(278, 354, p);
  const kneeY = lerp(162, matY - 38, p);
  const footX = lerp(338, 412, p);
  const footY = lerp(158, matY - 34, p);

  const svg = `
    ${mat(36, matY, 408, 10)}
    <!-- 고정된 팔(천장 수직) & 고정된 다리(90/90) -->
    ${limbWithOutline(shoulderX, matY - 18, shoulderX, 128, 13, 'var(--fig-prop-dark)')}
    ${limbWithOutline(hipX, matY - 16, hipX + 6, 158, 18, 'var(--fig-prop-dark)')}
    ${limbWithOutline(hipX + 6, 158, hipX + 62, 158, 16, 'var(--fig-prop-dark)')}

    <!-- 허리-매트 밀착(코어 힘) 글로우 -->
    ${glowZone(236, matY - 10, 38, 11, 'var(--engage)', lerp(0.28, 0.72, p))}
    <line x1="196" y1="${matY - 1}" x2="274" y2="${matY - 1}" stroke="var(--good)" stroke-width="5" stroke-linecap="round" />

    <!-- 몸통 -->
    ${capsule(hipX, matY - 16, shoulderX, matY - 18, 28, 'var(--fig-body)')}
    ${spineLine(`M ${hipX} ${matY - 10} L ${shoulderX} ${matY - 10}`, 'var(--good)', 3.2, '5 4')}
    <!-- 머리 -->
    ${sideHead(122, matY - 24, 21, -88, 1, false)}

    <!-- 움직이는 팔(뒤로 뻗기) -->
    ${limbWithOutline(shoulderX, matY - 18, armEndX, armEndY, 14, 'var(--fig-body-light)')}
    <!-- 움직이는 다리(앞으로 뻗기) -->
    ${limbWithOutline(hipX, matY - 16, kneeX, kneeY, 20, 'var(--fig-limb)')}
    ${limbWithOutline(kneeX, kneeY, footX, footY, 17, 'var(--fig-limb)')}

    ${jointDot(shoulderX, matY - 18, 4.5, 'var(--accent)')}
    ${jointDot(hipX, matY - 16, 4.5, 'var(--accent)')}
    ${jointDot(kneeX, kneeY, 4.2, 'var(--engage)')}

    <!-- 화살표 -->
    ${arrow(140, 134, 94, 178, 'var(--accent)', 2.4)}
    ${arrow(342, 172, 392, 188, 'var(--accent)', 2.4)}

    ${labelPill(236, 266, '허리 뒤 빈틈 없이 바닥에 밀착!', 'var(--engage)', 'var(--bg-elevated)', 'var(--engage)')}
    ${labelPill(102, 86, '반대 팔 천천히 뻗기', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--accent)')}
    ${labelPill(368, 96, '허리 들뜨면 높이 올리기', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)')}
  `;
  return { svg, phase };
}

export function renderBirdDog(tSec) {
  const { p, phase } = getHoldCycle(tSec, 6.4, '일직선 유지', '팔·다리 수평 뻗기');
  const matY = 238;
  const hipX = 258;
  const shoulderX = 176;
  const torsoY = 166;

  // Moving opposite arm (forward) & leg (backward)
  const handX = lerp(176, 86, p);
  const handY = lerp(matY - 6, torsoY - 2, p);
  const footX = lerp(258, 376, p);
  const footY = lerp(matY - 6, torsoY - 4, p);
  const kneeX = lerp(258, 320, p);
  const kneeY = lerp(matY - 6, torsoY - 2, p);

  const svg = `
    ${mat(36, matY, 408, 10)}
    <!-- 머리~꼬리뼈 일직선 가이드 -->
    <line x1="88" y1="${torsoY - 2}" x2="384" y2="${torsoY - 2}" stroke="var(--good)" stroke-width="2" stroke-dasharray="6 5" opacity="${f(lerp(0.3, 0.85, p))}" />

    <!-- 지지 팔 & 지지 다리 -->
    ${limbWithOutline(shoulderX, torsoY + 6, shoulderX, matY - 6, 15, 'var(--fig-prop-dark)')}
    ${limbWithOutline(hipX, torsoY + 6, hipX, matY - 6, 19, 'var(--fig-prop-dark)')}

    <!-- 몸통 -->
    ${capsule(hipX, torsoY, shoulderX, torsoY, 28, 'var(--fig-body)')}
    <!-- 코어/둔근 안정화 글로우 -->
    ${glowZone(222, torsoY + 6, 30, 14, 'var(--engage)', lerp(0.2, 0.65, p))}
    ${spineLine(`M ${hipX} ${torsoY - 8} L ${shoulderX} ${torsoY - 8}`, 'var(--good)', 3.2, '5 4')}

    <!-- 목 & 머리 -->
    ${capsule(shoulderX - 6, torsoY - 4, 142, torsoY - 12, 14, 'var(--fig-skin)')}
    ${sideHead(132, torsoY - 16, 19, 42, -1, false)}

    <!-- 움직이는 팔(앞으로 수평) -->
    ${limbWithOutline(shoulderX - 2, torsoY + 2, handX, handY, 15, 'var(--fig-body-light)')}
    <!-- 움직이는 다리(뒤로 수평) -->
    ${limbWithOutline(hipX + 4, torsoY + 2, kneeX, kneeY, 19, 'var(--fig-limb)')}
    ${limbWithOutline(kneeX, kneeY, footX, footY, 16, 'var(--fig-limb)')}

    ${jointDot(shoulderX, torsoY, 4.5, 'var(--good)')}
    ${jointDot(hipX, torsoY, 4.5, 'var(--good)')}

    ${arrow(128, torsoY - 36, 78, torsoY - 36, 'var(--accent)', 2.4)}
    ${arrow(318, torsoY - 36, 376, torsoY - 36, 'var(--accent)', 2.4)}

    ${labelPill(230, 110, '머리 ~ 꼬리뼈 수평 일직선', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)')}
    ${labelPill(224, 266, '배·엉덩이에 힘 (허리 꺾임 금지!)', 'var(--engage)', 'var(--bg-elevated)', 'var(--engage)')}
  `;
  return { svg, phase };
}

export function renderCatCow(tSec) {
  const { s } = getWaveCycle(tSec, 6.4);
  // 0 = Cat (arch up), 1 = Cow (gentle drop & chest open)
  const isCow = s > 0.5;
  const phase = isCow ? '들이마시며 소 자세 (가슴 열기)' : '내쉬며 고양이 자세 (등 말기)';
  const matY = 238;
  const shoulderX = 178;
  const hipX = 286;
  const baseY = 166;
  // Mid spine arches UP (-34) in Cat, gently DOWN (+18) in Cow
  const midOffset = lerp(-34, 18, s);
  const headTilt = lerp(74, 22, s);
  const headY = lerp(baseY + 2, baseY - 22, s);
  const midY = baseY + midOffset;

  const spineColor = isCow ? 'var(--engage)' : 'var(--relax)';

  const svg = `
    ${mat(36, matY, 408, 10)}
    <!-- 팔 & 다리 (네 발 기기) -->
    ${limbWithOutline(shoulderX, baseY + 6, shoulderX, matY - 6, 16, 'var(--fig-body-light)')}
    ${limbWithOutline(hipX, baseY + 6, hipX, matY - 6, 20, 'var(--fig-limb)')}

    <!-- 유연하게 휘는 등/허리 -->
    <path d="M ${hipX} ${baseY} Q ${f((shoulderX + hipX) / 2)} ${f(midY)} ${shoulderX} ${baseY}"
      fill="none" stroke="var(--fig-body)" stroke-width="30" stroke-linecap="round" />
    ${glowZone((shoulderX + hipX) / 2, midY, 42, 16, spineColor, 0.35)}
    ${spineLine(`M ${hipX} ${baseY - 4} Q ${f((shoulderX + hipX) / 2)} ${f(midY - 6)} ${shoulderX} ${baseY - 4}`, spineColor, 3.8, '6 4')}

    <!-- 목 & 머리 -->
    ${capsule(shoulderX - 6, baseY - 2, 140, headY + 6, 14, 'var(--fig-skin)')}
    ${sideHead(132, headY, 20, headTilt, -1, false)}
    ${jointDot(shoulderX, baseY, 4.5, 'var(--good)')}
    ${jointDot(hipX, baseY, 4.5, 'var(--good)')}
    ${jointDot((shoulderX + hipX) / 2, midY - 6, 5, spineColor)}

    <!-- 움직임 방향 화살표 -->
    ${isCow
      ? arrow(232, baseY + 12, 232, baseY + 46, 'var(--engage)', 2.6)
      : arrow(232, baseY - 12, 232, baseY - 54, 'var(--relax)', 2.6)}

    ${labelPill(232, 74, isCow ? '소 자세: 가슴 앞으로 열기' : '고양이 자세: 등 천천히 말기', spineColor, 'var(--bg-elevated)', spineColor)}
    ${labelPill(240, 266, '허리 한 곳만 꺾지 말고 등 전체를 부드럽게', 'var(--text-muted)', 'var(--bg-elevated)', 'var(--border)')}
  `;
  return { svg, phase };
}

export function renderRest9090(tSec) {
  const { s } = getWaveCycle(tSec, 5.8);
  const breathe = s * 6;
  const matY = 238;

  const svg = `
    ${mat(30, matY, 420, 10)}
    <!-- 의자/소파/쿠션 박스 -->
    <rect x="304" y="156" width="118" height="82" rx="12" fill="var(--fig-prop)" stroke="var(--fig-prop-dark)" stroke-width="2" />
    <text x="363" y="202" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-muted)" font-family="inherit">의자 · 소파 · 쿠션</text>

    <!-- 90도 직각 가이드 -->
    <path d="M 244 198 L 244 176 L 266 176" fill="none" stroke="var(--good)" stroke-width="2.2" />
    <text x="226" y="176" font-size="11" font-weight="800" fill="var(--accent-text)" font-family="inherit">90°</text>
    <path d="M 278 144 L 300 144 L 300 166" fill="none" stroke="var(--good)" stroke-width="2.2" />
    <text x="300" y="132" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-text)" font-family="inherit">90°</text>

    <!-- 허리 감압 글로우 -->
    ${glowZone(196, matY - 12, 46, 13, 'var(--relax)', 0.35 + s * 0.25)}
    <line x1="150" y1="${matY - 2}" x2="244" y2="${matY - 2}" stroke="var(--good)" stroke-width="5" stroke-linecap="round" />

    <!-- 몸통 (완전 편안한 밀착) -->
    ${capsule(248, matY - 16, 140, matY - 16, 26, 'var(--fig-body)')}
    <!-- 복식 호흡 표시 -->
    <ellipse cx="204" cy="${f(matY - 28 - breathe * 0.6)}" rx="26" ry="${f(8 + breathe * 0.6)}" fill="var(--relax)" opacity="${f(0.18 + s * 0.22)}" />
    <!-- 머리 (낮은 베개 optional) -->
    <rect x="76" y="${matY - 12}" width="42" height="10" rx="5" fill="var(--fig-pillow)" stroke="var(--fig-pillow-line)" stroke-width="1.4" />
    ${sideHead(98, matY - 24, 21, -88, 1, false)}

    <!-- 다리 90/90 -->
    ${limbWithOutline(252, matY - 16, 266, 146, 22, 'var(--fig-limb)')}
    ${limbWithOutline(266, 146, 386, 146, 19, 'var(--fig-limb)')}
    ${jointDot(252, matY - 16, 4.5, 'var(--good)')}
    ${jointDot(266, 146, 4.5, 'var(--good)')}

    <!-- 배 위에 얹은 팔 -->
    ${limbWithOutline(148, matY - 18, 196, matY - 28 - breathe * 0.5, 13, 'var(--fig-body-light)')}

    ${arrow(204, matY - 46, 204, matY - 72 - breathe, 'var(--relax)', 2.4)}
    ${labelPill(188, 114, '깊은 복식 호흡 (허리 감압)', 'var(--relax)', 'var(--bg-elevated)', 'var(--relax)')}
    ${labelPill(196, 266, '허리가 바닥에 빈틈없이 닿아 휴식', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)')}
  `;
  return { svg, phase: s > 0.5 ? '코로 천천히 들이마시기' : '입으로 길게 내쉬기' };
}
