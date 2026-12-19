import {
  f, getWaveCycle, capsule, limbWithOutline, jointDot, glowZone,
  sideHead, labelPill, arrow, warnBurst, spineLine,
} from './primitives.js';

export function renderPhoneBadHigh(tSec) {
  const { s } = getWaveCycle(tSec, 4.5);
  const bedY = 236;

  const svg = `
    <!-- 침대 매트리스 -->
    <rect x="28" y="${bedY}" width="424" height="32" rx="8" fill="var(--fig-prop)" stroke="var(--fig-prop-dark)" stroke-width="1.8" />
    <!-- 높은 베개 2개 겹침 -->
    <rect x="66" y="${bedY - 46}" width="84" height="46" rx="18" fill="var(--fig-pillow)" stroke="var(--fig-pillow-line)" stroke-width="1.8" />
    <rect x="74" y="${bedY - 64}" width="68" height="28" rx="14" fill="var(--fig-pillow)" stroke="var(--fig-pillow-line)" stroke-width="1.8" />
    ${labelPill(106, 260, '높은 베개!', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)')}

    <!-- 몸통 (누워있는데 목만 심하게 꺾임) -->
    ${capsule(292, bedY - 16, 166, bedY - 18, 26, 'var(--fig-body)')}
    <!-- 다리 -->
    ${limbWithOutline(294, bedY - 14, 412, bedY - 12, 20, 'var(--fig-limb)')}
    <!-- 심하게 꺾인 목 & 과굴곡 빨간 경고선 -->
    ${capsule(162, bedY - 22, 132, bedY - 66, 15, 'var(--fig-skin)')}
    ${glowZone(152, bedY - 44, 18, 22, 'var(--danger)', 0.3 + s * 0.28, -22)}
    ${spineLine(`M 290 ${bedY - 10} L 172 ${bedY - 12} Q 146 ${bedY - 22} 128 ${bedY - 66}`, 'var(--danger)', 4.2, '6 4')}

    <!-- 머리 (턱을 가슴으로 꺾어 아래를 내려다봄) -->
    ${sideHead(132, bedY - 82, 22, -26, 1, true, 128, 'var(--danger)')}

    <!-- 팔꿈치 들뜨고 폰이 배 위 아래에 있음 -->
    ${limbWithOutline(172, bedY - 22, 212, bedY - 42, 14, 'var(--fig-body-light)')}
    ${limbWithOutline(212, bedY - 42, 248, bedY - 86, 12, 'var(--fig-body-light)')}
    <!-- 스마트폰 -->
    <rect x="246" y="${bedY - 104}" width="12" height="30" rx="3" transform="rotate(24 252 ${bedY - 89})" fill="#1e293b" stroke="var(--danger)" stroke-width="1.8" />

    ${warnBurst(154, bedY - 46, 18, '경추 과굴곡!')}
    ${warnBurst(244, bedY - 18, 12, '')}
    ${labelPill(330, 122, '시선 아래로 쏠림 · 목 압박 3~4배', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)')}
  `;
  return { svg, phase: '높은 베개 + 목 꺾임 (X)' };
}

export function renderPhoneBadSide(tSec) {
  const { s } = getWaveCycle(tSec, 4.5);
  const bedY = 236;

  const svg = `
    <!-- 침대 -->
    <rect x="28" y="${bedY}" width="424" height="32" rx="8" fill="var(--fig-prop)" stroke="var(--fig-prop-dark)" stroke-width="1.8" />
    <!-- 비스듬히 휘어진 척추선(정면/윗모습 개념) -->
    ${spineLine(`M 122 146 Q 160 192 222 184 Q 282 176 346 198`, 'var(--danger)', 4.2, '6 4')}

    <!-- 낮은/불안정 베개 -->
    <rect x="70" y="${bedY - 28}" width="72" height="28" rx="12" fill="var(--fig-pillow)" stroke="var(--fig-pillow-line)" stroke-width="1.6" />
    <!-- 눌리는 아래쪽 어깨 -->
    ${glowZone(178, bedY - 18, 28, 14, 'var(--danger)', 0.35 + s * 0.28)}

    <!-- 옆으로 누운 몸통 -->
    ${capsule(178, bedY - 28, 304, bedY - 28, 30, 'var(--fig-body)')}
    <!-- 구부린 다리 -->
    ${limbWithOutline(304, bedY - 28, 356, bedY - 56, 20, 'var(--fig-limb)')}
    ${limbWithOutline(356, bedY - 56, 404, bedY - 22, 18, 'var(--fig-limb)')}
    <!-- 꺾인 목과 머리 -->
    ${capsule(168, bedY - 36, 128, bedY - 68, 15, 'var(--fig-skin)')}
    ${sideHead(120, bedY - 82, 22, -16, 1, true, 120, 'var(--danger)')}

    <!-- 팔과 스마트폰 -->
    ${limbWithOutline(186, bedY - 40, 224, bedY - 54, 14, 'var(--fig-body-light)')}
    ${limbWithOutline(224, bedY - 54, 242, bedY - 96, 12, 'var(--fig-body-light)')}
    <rect x="238" y="${bedY - 116}" width="11" height="32" rx="3" fill="#1e293b" stroke="var(--danger)" stroke-width="1.8" />

    ${warnBurst(138, bedY - 56, 16, '목 옆으로 꺾임')}
    ${warnBurst(178, bedY - 16, 16, '')}
    ${labelPill(182, 260, '한쪽 어깨 눌림 · 팔 저림', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)')}
    ${labelPill(330, 108, '척추 비대칭 휘어짐!', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)')}
  `;
  return { svg, phase: '옆으로 누워 어깨 눌림 (X)' };
}

export function renderPhoneGood(tSec) {
  const { s } = getWaveCycle(tSec, 5.2);
  const bedY = 236;

  const svg = `
    <!-- 침대 매트리스 -->
    <rect x="24" y="${bedY}" width="432" height="32" rx="8" fill="var(--fig-prop)" stroke="var(--fig-prop-dark)" stroke-width="1.8" />

    <!-- 1) 목 뒤 낮은 베개/수건 -->
    <ellipse cx="122" cy="${bedY - 11}" rx="20" ry="11" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.2" />
    <!-- 2) 양 팔꿈치 밑 쿠션 -->
    <rect x="166" y="${bedY - 34}" width="42" height="22" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2" />
    <!-- 3) 무릎 아래 베개 1개 -->
    <rect x="306" y="${bedY - 34}" width="54" height="34" rx="15" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.2" />

    <!-- 중립 허리 밀착선 -->
    ${glowZone(236, bedY - 10, 42, 9, 'var(--good)', 0.25 + s * 0.18)}
    <line x1="184" y1="${bedY - 2}" x2="278" y2="${bedY - 2}" stroke="var(--good)" stroke-width="4.5" stroke-linecap="round" />

    <!-- 몸통 -->
    ${capsule(278, bedY - 16, 152, bedY - 18, 26, 'var(--fig-body)')}
    <!-- 무릎 베개 덕분에 살짝 굽힌 편안한 다리 -->
    ${limbWithOutline(278, bedY - 16, 334, bedY - 46, 21, 'var(--fig-limb)')}
    ${limbWithOutline(334, bedY - 46, 408, bedY - 12, 19, 'var(--fig-limb)')}

    <!-- 목 C커브 & 머리 (위를 수직으로 바라봄) -->
    ${capsule(152, bedY - 18, 114, bedY - 18, 14, 'var(--fig-skin)')}
    ${spineLine(`M 278 ${bedY - 10} L 154 ${bedY - 12} Q 124 ${bedY - 22} 102 ${bedY - 12}`, 'var(--good)', 3.6, '5 4')}
    ${sideHead(94, bedY - 24, 21, -88, 1, true, 128, 'var(--good)')}

    <!-- 팔꿈치를 쿠션 위에 얹고 손목을 꺾지 않은 채 폰을 시선 수직 위에 들기 -->
    ${limbWithOutline(156, bedY - 20, 184, bedY - 36, 14, 'var(--fig-body-light)')}
    ${limbWithOutline(184, bedY - 36, 116, 98, 12, 'var(--fig-body-light)')}
    <!-- 스마트폰 (시선 수직 위 수평 배치) -->
    <rect x="78" y="80" width="44" height="10" rx="3" fill="#0f172a" stroke="var(--good)" stroke-width="2" />
    ${jointDot(184, bedY - 36, 4.5, 'var(--good)')}
    ${jointDot(122, bedY - 18, 4.5, 'var(--good)')}
    ${jointDot(334, bedY - 46, 4.5, 'var(--good)')}

    <!-- 3점 지지 라벨 -->
    ${labelPill(98, 56, '시선 수직 위 스마트폰', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)')}
    ${labelPill(102, 264, '① 낮은 목 베개', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)')}
    ${labelPill(208, 264, '② 팔꿈치 쿠션', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)')}
    ${labelPill(336, 264, '③ 무릎 아래 베개', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)')}
    ${labelPill(286, 116, '손목 꺾임 없이 편안히', 'var(--relax)', 'var(--bg-elevated)', 'var(--relax)')}
  `;
  return { svg, phase: '3점 지지 + 시선 수직 위 (O)' };
}

function drawBikeFrame(pedalAngleDeg) {
  const crankX = 248;
  const crankY = 220;
  const crankR = 26;
  const rad = (pedalAngleDeg * Math.PI) / 180;
  const px = crankX + Math.cos(rad) * crankR;
  const py = crankY + Math.sin(rad) * crankR;

  const frame = `
    <!-- 바닥선 -->
    <line x1="60" y1="264" x2="390" y2="264" stroke="var(--border-strong)" stroke-width="2.2" />
    <!-- 실내자전거 본체 -->
    <rect x="130" y="256" width="190" height="8" rx="4" fill="var(--fig-prop-dark)" />
    <!-- 앞 휠 -->
    <circle cx="298" cy="222" r="32" fill="var(--bg-elevated)" stroke="var(--fig-prop-dark)" stroke-width="6" />
    <circle cx="298" cy="222" r="7" fill="var(--fig-prop-dark)" />
    <!-- 프레임 -->
    <line x1="196" y1="256" x2="216" y2="188" stroke="var(--fig-prop-dark)" stroke-width="8" stroke-linecap="round" />
    <line x1="216" y1="188" x2="248" y2="220" stroke="var(--fig-prop-dark)" stroke-width="7" stroke-linecap="round" />
    <line x1="248" y1="220" x2="298" y2="222" stroke="var(--fig-prop-dark)" stroke-width="7" stroke-linecap="round" />
    <line x1="298" y1="222" x2="282" y2="146" stroke="var(--fig-prop-dark)" stroke-width="8" stroke-linecap="round" />
    <!-- 핸들바 -->
    <line x1="282" y1="146" x2="266" y2="136" stroke="var(--fig-outline)" stroke-width="6" stroke-linecap="round" />
    <!-- 안장 -->
    <rect x="192" y="176" width="44" height="10" rx="5" fill="var(--fig-outline)" />
    <!-- 크랭크 & 페달 -->
    <circle cx="${crankX}" cy="${crankY}" r="14" fill="var(--fig-prop)" stroke="var(--fig-prop-dark)" stroke-width="3" />
    <line x1="${crankX}" y1="${crankY}" x2="${f(px)}" y2="${f(py)}" stroke="var(--fig-outline)" stroke-width="4.5" stroke-linecap="round" />
    <rect x="${f(px - 10)}" y="${f(py - 3)}" width="20" height="6" rx="3" fill="var(--fig-outline)" />
  `;
  return { frame, px, py };
}

export function renderBikeBad(tSec) {
  const angle = (tSec * 150) % 360;
  const { frame, px, py } = drawBikeFrame(angle);
  const { s } = getWaveCycle(tSec, 4.0);

  const hipX = 212;
  const hipY = 172;
  const kneeX = (hipX + px) * 0.5 + 28;
  const kneeY = (hipY + py) * 0.5 - 12;

  const svg = `
    <!-- 2층 침대 상단 프레임 (높은 태블릿 위치) -->
    <rect x="336" y="28" width="124" height="236" rx="4" fill="none" stroke="var(--fig-prop-dark)" stroke-width="4" />
    <line x1="336" y1="74" x2="460" y2="74" stroke="var(--fig-prop-dark)" stroke-width="5" />
    <rect x="348" y="60" width="98" height="14" rx="4" fill="var(--fig-pillow)" stroke="var(--fig-pillow-line)" stroke-width="1.4" />
    <!-- 높은 곳에 놓인 태블릿 -->
    <rect x="352" y="34" width="12" height="34" rx="3" transform="rotate(-16 358 51)" fill="#0f172a" stroke="var(--danger)" stroke-width="2" />
    ${labelPill(400, 96, '2층 침대 위 (너무 높음)', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)')}

    ${frame}
    <!-- 다리 페달링 -->
    ${limbWithOutline(hipX, hipY, kneeX, kneeY, 17, 'var(--fig-limb)')}
    ${limbWithOutline(kneeX, kneeY, px, py, 14, 'var(--fig-limb)')}

    <!-- 구부정한 등 + 뒤로 젖힌 목 -->
    <path d="M ${hipX} ${hipY} Q 186 128 242 106" fill="none" stroke="var(--fig-body)" stroke-width="26" stroke-linecap="round" />
    ${glowZone(196, 138, 18, 22, 'var(--danger)', 0.25 + s * 0.25)}
    ${glowZone(244, 88, 14, 16, 'var(--danger)', 0.35 + s * 0.28)}
    ${spineLine(`M ${hipX - 6} ${hipY - 4} Q 180 128 238 106 Q 246 92 238 78`, 'var(--danger)', 4, '6 4')}

    <!-- 팔 -->
    ${limbWithOutline(240, 110, 266, 138, 13, 'var(--fig-body-light)')}
    <!-- 머리 (고개를 뒤로 확 젖혀 올려다봄) -->
    ${sideHead(244, 72, 20, -28, 1, true, 128, 'var(--danger)')}

    ${warnBurst(244, 92, 14, '경추 과신전!')}
    ${warnBurst(194, 142, 14, '')}
    ${labelPill(112, 136, '등 구부정 + 허리 압박', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)')}
  `;
  return { svg, phase: '고개 젖힘 + 등 굽음 (X)' };
}

export function renderBikeGood(tSec) {
  const angle = (tSec * 150) % 360;
  const { frame, px, py } = drawBikeFrame(angle);

  const hipX = 212;
  const hipY = 172;
  const shoulderX = 228;
  const shoulderY = 104;
  const kneeX = (hipX + px) * 0.5 + 28;
  const kneeY = (hipY + py) * 0.5 - 12;

  const svg = `
    <!-- 2층 침대 프레임 -->
    <rect x="338" y="28" width="122" height="236" rx="4" fill="none" stroke="var(--fig-prop-dark)" stroke-width="3.5" opacity="0.7" />
    <line x1="338" y1="74" x2="460" y2="74" stroke="var(--fig-prop-dark)" stroke-width="4.5" opacity="0.8" />
    <!-- 난간에서 내려오는 거치대/암 -->
    <path d="M 338 74 L 338 118 L 352 118" fill="none" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round" />
    <!-- 눈높이보다 10~15도 아래 태블릿 -->
    <rect x="348" y="96" width="10" height="36" rx="3" transform="rotate(14 353 114)" fill="#0f172a" stroke="var(--good)" stroke-width="2" />

    <!-- 눈높이 수평 기준선 & -10~15도 시선 가이드 -->
    <line x1="238" y1="68" x2="354" y2="68" stroke="var(--text-soft)" stroke-width="1.5" stroke-dasharray="4 4" />
    <line x1="238" y1="68" x2="348" y2="106" stroke="var(--good)" stroke-width="2.3" stroke-dasharray="5 3" />
    <path d="M 284 68 A 48 48 0 0 1 280 83" fill="none" stroke="var(--accent)" stroke-width="2.2" />
    ${labelPill(396, 152, '눈높이 -10~15°', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)')}
    ${labelPill(402, 56, '하향 거치대/암', 'var(--text-muted)', 'var(--bg-elevated)', 'var(--border)')}

    ${frame}
    <!-- 다리 페달링 -->
    ${limbWithOutline(hipX, hipY, kneeX, kneeY, 17, 'var(--fig-limb)')}
    ${limbWithOutline(kneeX, kneeY, px, py, 14, 'var(--fig-limb)')}

    <!-- 골반 세우고 중립 척추 -->
    ${capsule(hipX, hipY, shoulderX, shoulderY, 26, 'var(--fig-body)')}
    ${spineLine(`M ${hipX - 6} ${hipY - 2} L ${shoulderX - 8} ${shoulderY} L 228 76`, 'var(--good)', 3.6, '5 4')}
    <!-- 팔 (살짝 굽혀 편안하게) -->
    ${limbWithOutline(shoulderX + 2, shoulderY + 6, 250, 128, 13, 'var(--fig-body-light)')}
    ${limbWithOutline(250, 128, 268, 138, 12, 'var(--fig-body-light)')}
    <!-- 머리 (시선 살짝 아래) -->
    ${sideHead(228, 70, 20, 10, 1, false)}
    ${jointDot(hipX, hipY, 4.5, 'var(--good)')}
    ${jointDot(shoulderX, shoulderY, 4.5, 'var(--good)')}

    ${labelPill(114, 122, '어깨 힘 빼기 · 등 중립', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)')}
    ${labelPill(126, 176, '골반 세워 앉기', 'var(--relax)', 'var(--bg-elevated)', 'var(--relax)')}
  `;
  return { svg, phase: '눈높이 -10~15° + 허리 중립 (O)' };
}

export function renderBikeSaddle(tSec) {
  // Smoothly sweep to bottom dead center (90 deg) and pause there to show 15-20 deg knee bend!
  const u = ((tSec % 5.6) + 5.6) % 5.6 / 5.6;
  const angle = u < 0.55 ? 90 : 90 + ((u - 0.55) / 0.45) * 360;
  const phase = u < 0.55 ? '최하단(6시) 무릎 15~20° 체크!' : '페달링 회전 확인';

  const { frame, px, py } = drawBikeFrame(angle);
  const hipX = 212;
  const hipY = 166;
  const kneeX = u < 0.55 ? 236 : (hipX + px) * 0.5 + 26;
  const kneeY = u < 0.55 ? 204 : (hipY + py) * 0.5 - 10;

  const isBottom = u < 0.55;

  const svg = `
    ${frame}
    <!-- 다리 -->
    ${limbWithOutline(hipX, hipY, kneeX, kneeY, 19, 'var(--fig-limb)')}
    ${limbWithOutline(kneeX, kneeY, px, py, 16, 'var(--fig-limb)')}
    <!-- 몸통 (중립) -->
    ${capsule(hipX, hipY, 224, 102, 26, 'var(--fig-body)')}
    ${limbWithOutline(226, 106, 266, 138, 13, 'var(--fig-body-light)')}
    ${sideHead(226, 70, 20, 6, 1, false)}

    <!-- 무릎 각도 측정 호 (최하단 시 강조) -->
    ${isBottom ? `
      <line x1="${hipX}" y1="${hipY}" x2="${kneeX + 18}" y2="${kneeY + 28}" stroke="var(--good)" stroke-width="2" stroke-dasharray="4 4" />
      <line x1="${kneeX}" y1="${kneeY}" x2="${f(px)}" y2="${f(py)}" stroke="var(--good)" stroke-width="2.6" />
      <path d="M ${kneeX + 10} ${kneeY + 18} A 22 22 0 0 0 ${kneeX + 5} ${kneeY + 24}" fill="none" stroke="var(--accent)" stroke-width="3.2" />
      ${glowZone(kneeX, kneeY, 18, 18, 'var(--good)', 0.28)}
      ${labelPill(330, 192, '무릎 살짝 굽힘 15~20°!', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)')}
      ${arrow(290, 206, 252, 206, 'var(--good)', 2.2)}
    ` : ''}
    ${jointDot(hipX, hipY, 4.5, 'var(--good)')}
    ${jointDot(kneeX, kneeY, 5, 'var(--accent)')}
    ${jointDot(px, py, 4, 'var(--good)')}

    ${labelPill(120, 166, '안장 높이 기준점', 'var(--relax)', 'var(--bg-elevated)', 'var(--relax)')}
    ${labelPill(120, 212, '6시 최하단 정지 체크', 'var(--text-muted)', 'var(--bg-elevated)', 'var(--border)')}
  `;
  return { svg, phase };
}
