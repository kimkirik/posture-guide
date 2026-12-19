import {
  f, getWaveCycle, studioDefs, taperedLimb, shoe, hand, jointDot, glowZone,
  sideHead, plushPillow, labelPill, arrow, warnBurst, spineLine,
} from './primitives.js';

function plushBed(y = 236, uid = 'g') {
  return `
    <g filter="url(#${uid}-shadow)">
      <rect x="24" y="${y}" width="432" height="30" rx="12" fill="url(#${uid}-bed)" stroke="#94A3B8" stroke-width="1.5" />
      <rect x="32" y="${y + 4}" width="416" height="8" rx="4" fill="#FFFFFF" opacity="0.45" />
      <rect x="36" y="${y + 28}" width="12" height="10" rx="3" fill="#64748B" />
      <rect x="432" y="${y + 28}" width="12" height="10" rx="3" fill="#64748B" />
    </g>
  `;
}

function smartPhone(x, y, rotDeg, borderColor, uid = 'g') {
  return `
    <g transform="translate(${f(x)}, ${f(y)}) rotate(${f(rotDeg)})" filter="url(#${uid}-shadow)">
      <rect x="-7" y="-17" width="14" height="34" rx="4" fill="#0F172A" stroke="${borderColor}" stroke-width="1.8" />
      <rect x="-4.5" y="-13.5" width="9" height="25" rx="1.5" fill="url(#${uid}-screen)" opacity="0.88" />
    </g>
  `;
}

export function renderPhoneBadHigh(tSec) {
  const uid = 'pbh';
  const { s } = getWaveCycle(tSec, 4.5);
  const bedY = 234;

  const svg = `
    ${studioDefs(uid)}
    ${plushBed(bedY, uid)}

    <!-- 겹쳐 쌓은 높은 베개 2개 -->
    ${plushPillow(64, bedY - 40, 86, 40, false, uid)}
    ${plushPillow(72, bedY - 64, 72, 32, false, uid)}
    ${labelPill(106, 266, '높은 베개!', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)', uid)}

    <!-- 누운 다리 & 상체 -->
    ${taperedLimb(292, bedY - 14, 412, bedY - 11, 13.5, 8.5, `url(#${uid}-pants)`)}
    ${shoe(416, bedY - 12, 72, 1)}
    ${taperedLimb(292, bedY - 15, 166, bedY - 18, 15.5, 14.5, `url(#${uid}-top)`)}

    <!-- 심하게 꺾인 목 & 빨간 경고선 -->
    ${taperedLimb(162, bedY - 22, 132, bedY - 66, 8.5, 7.5, `url(#${uid}-skin)`)}
    ${glowZone(150, bedY - 44, 22, 26, 'danger', 0.45 + s * 0.42, -22, uid)}
    ${spineLine(`M 290 ${bedY - 9} L 172 ${bedY - 11} Q 146 ${bedY - 22} 128 ${bedY - 66}`, 'var(--danger)', 4, '6 4')}

    <!-- 머리 (턱을 가슴으로 꺾어 아래 내려다봄) -->
    ${sideHead(132, bedY - 82, 22, -26, 1, true, 124, 'var(--danger)', uid)}

    <!-- 공중에 뜬 팔 & 스마트폰 -->
    ${taperedLimb(172, bedY - 22, 212, bedY - 44, 8.5, 6.8, `url(#${uid}-top-soft)`)}
    ${taperedLimb(212, bedY - 44, 248, bedY - 86, 6.5, 5, `url(#${uid}-skin)`)}
    ${hand(248, bedY - 86, 5.2, uid)}
    ${smartPhone(254, bedY - 90, 22, 'var(--danger)', uid)}

    ${warnBurst(154, bedY - 46, 19, '경추 과굴곡!', uid)}
    ${labelPill(338, 118, '시선 아래로 쏠림 · 목 압박 3~4배', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)', uid)}
  `;
  return { svg, phase: '높은 베개 + 목 꺾임 (X)' };
}

export function renderPhoneBadSide(tSec) {
  const uid = 'pbs';
  const { s } = getWaveCycle(tSec, 4.5);
  const bedY = 234;

  const svg = `
    ${studioDefs(uid)}
    ${plushBed(bedY, uid)}

    <!-- 비대칭 휘어진 척추 경고선 -->
    ${spineLine(`M 122 146 Q 160 192 222 184 Q 282 176 346 198`, 'var(--danger)', 4, '6 4')}

    <!-- 불안정 베개 -->
    ${plushPillow(68, bedY - 30, 74, 30, false, uid)}
    <!-- 눌리는 아래쪽 어깨 글로우 -->
    ${glowZone(178, bedY - 18, 34, 18, 'danger', 0.5 + s * 0.4, 0, uid)}

    <!-- 옆으로 누운 다리 & 상체 -->
    ${taperedLimb(304, bedY - 26, 356, bedY - 56, 14, 10.5, `url(#${uid}-pants)`)}
    ${taperedLimb(356, bedY - 56, 404, bedY - 20, 10, 7.2, `url(#${uid}-pants)`)}
    ${shoe(408, bedY - 20, 20, 1)}
    ${taperedLimb(176, bedY - 26, 304, bedY - 26, 16, 15.5, `url(#${uid}-top)`)}

    <!-- 꺾인 목 & 머리 -->
    ${taperedLimb(168, bedY - 34, 128, bedY - 68, 8.5, 7.5, `url(#${uid}-skin)`)}
    ${sideHead(120, bedY - 82, 22, -16, 1, true, 120, 'var(--danger)', uid)}

    <!-- 팔 & 스마트폰 -->
    ${taperedLimb(186, bedY - 38, 224, bedY - 54, 8.5, 6.5, `url(#${uid}-top-soft)`)}
    ${taperedLimb(224, bedY - 54, 242, bedY - 96, 6.2, 5, `url(#${uid}-skin)`)}
    ${hand(242, bedY - 96, 5.2, uid)}
    ${smartPhone(246, bedY - 102, 4, 'var(--danger)', uid)}

    ${warnBurst(138, bedY - 56, 17, '목 옆으로 꺾임', uid)}
    ${warnBurst(178, bedY - 16, 16, '', uid)}
    ${labelPill(182, 266, '한쪽 어깨 눌림 · 팔 저림', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)', uid)}
    ${labelPill(338, 104, '척추 비대칭 휘어짐!', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)', uid)}
  `;
  return { svg, phase: '옆으로 누워 어깨 눌림 (X)' };
}

export function renderPhoneGood(tSec) {
  const uid = 'pg';
  const { s } = getWaveCycle(tSec, 5.2);
  const bedY = 234;

  const svg = `
    ${studioDefs(uid)}
    ${plushBed(bedY, uid)}

    <!-- ① 낮은 목 C커브 베개 -->
    ${plushPillow(100, bedY - 20, 44, 20, true, uid)}
    <!-- ② 양 팔꿈치 밑 쿠션 -->
    ${plushPillow(164, bedY - 34, 46, 24, true, uid)}
    <!-- ③ 무릎 아래 베개 1개 -->
    ${plushPillow(304, bedY - 36, 58, 36, true, uid)}

    <!-- 중립 허리 밀착선 -->
    ${glowZone(236, bedY - 10, 46, 12, 'good', 0.35 + s * 0.25, 0, uid)}
    <line x1="184" y1="${bedY - 2}" x2="278" y2="${bedY - 2}" stroke="var(--good)" stroke-width="4.5" stroke-linecap="round" />

    <!-- 편안히 굽힌 다리 & 운동화 -->
    ${taperedLimb(278, bedY - 16, 334, bedY - 46, 14, 10.5, `url(#${uid}-pants)`)}
    ${taperedLimb(334, bedY - 46, 408, bedY - 12, 10, 7.2, `url(#${uid}-pants)`)}
    ${shoe(412, bedY - 12, 20, 1)}

    <!-- 상체 -->
    ${taperedLimb(278, bedY - 15, 150, bedY - 17, 15.5, 14.5, `url(#${uid}-top)`)}
    <!-- 목 & 중립 척추 -->
    ${taperedLimb(150, bedY - 17, 114, bedY - 17, 8, 7.5, `url(#${uid}-skin)`)}
    ${spineLine(`M 278 ${bedY - 9} L 154 ${bedY - 11} Q 124 ${bedY - 22} 102 ${bedY - 12}`, 'var(--good)', 3.4, '5 4')}
    ${sideHead(94, bedY - 24, 21, -88, 1, true, 122, 'var(--good)', uid)}

    <!-- 팔꿈치 쿠션 지지 + 시선 수직 위 스마트폰 -->
    ${taperedLimb(156, bedY - 20, 184, bedY - 36, 8.5, 6.8, `url(#${uid}-top-soft)`)}
    ${taperedLimb(184, bedY - 36, 114, 96, 6.5, 5, `url(#${uid}-skin)`)}
    ${hand(114, 94, 5.4, uid)}
    ${smartPhone(96, 86, 90, 'var(--good)', uid)}

    ${jointDot(184, bedY - 36, 4, 'var(--good)')}
    ${jointDot(122, bedY - 18, 4, 'var(--good)')}
    ${jointDot(334, bedY - 46, 4, 'var(--good)')}

    ${labelPill(102, 54, '시선 수직 위 스마트폰', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)', uid)}
    ${labelPill(96, 266, '① 낮은 목 베개', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)', uid)}
    ${labelPill(208, 266, '② 팔꿈치 쿠션', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)', uid)}
    ${labelPill(338, 266, '③ 무릎 아래 베개', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)', uid)}
    ${labelPill(298, 114, '손목 꺾임 없이 편안히', 'var(--relax)', 'var(--bg-elevated)', 'var(--relax)', uid)}
  `;
  return { svg, phase: '3점 지지 + 시선 수직 위 (O)' };
}

function sleekSpinBike(pedalAngleDeg, uid = 'g') {
  const crankX = 248;
  const crankY = 220;
  const crankR = 26;
  const rad = (pedalAngleDeg * Math.PI) / 180;
  const px = crankX + Math.cos(rad) * crankR;
  const py = crankY + Math.sin(rad) * crankR;

  const frame = `
    <!-- 스튜디오 바닥 그림자 -->
    <ellipse cx="230" cy="266" rx="126" ry="7" fill="#0F172A" opacity="0.09" />
    <!-- 실내자전거 베이스 -->
    <rect x="130" y="256" width="194" height="9" rx="4.5" fill="#475569" />
    <!-- 플라이휠 (메탈릭 원반) -->
    <circle cx="298" cy="222" r="32" fill="#E2E8F0" stroke="#475569" stroke-width="5.5" />
    <circle cx="298" cy="222" r="19" fill="none" stroke="#94A3B8" stroke-width="2" stroke-dasharray="6 5" />
    <circle cx="298" cy="222" r="7" fill="#0D9488" />
    <!-- 모던 프레임 -->
    <path d="M 196 256 L 216 184 M 214 192 L 248 220 L 298 222 M 298 222 L 282 146"
      fill="none" stroke="#334155" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M 216 196 L 248 220 L 296 222" fill="none" stroke="#14B8A6" stroke-width="3" stroke-linecap="round" />
    <!-- 핸들바 -->
    <path d="M 282 146 Q 274 136 264 136" fill="none" stroke="#1E293B" stroke-width="6.5" stroke-linecap="round" />
    <!-- 인체공학 안장 -->
    <path d="M 190 176 Q 214 172 238 179 Q 236 186 194 185 Z" fill="#1E293B" />
    <!-- 크랭크 & 페달 -->
    <circle cx="${crankX}" cy="${crankY}" r="14" fill="#CBD5E1" stroke="#475569" stroke-width="3" />
    <line x1="${crankX}" y1="${crankY}" x2="${f(px)}" y2="${f(py)}" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round" />
    <rect x="${f(px - 11)}" y="${f(py - 3)}" width="22" height="6" rx="3" fill="#0F172A" />
  `;
  return { frame, px, py };
}

function tabletDevice(x, y, rotDeg, borderColor, uid = 'g') {
  return `
    <g transform="translate(${f(x)}, ${f(y)}) rotate(${f(rotDeg)})" filter="url(#${uid}-shadow)">
      <rect x="-6" y="-22" width="12" height="44" rx="3.5" fill="#0F172A" stroke="${borderColor}" stroke-width="2" />
      <rect x="-3.8" y="-18" width="7.6" height="36" rx="1.5" fill="url(#${uid}-screen)" opacity="0.92" />
    </g>
  `;
}

export function renderBikeBad(tSec) {
  const uid = 'bb';
  const angle = (tSec * 150) % 360;
  const { frame, px, py } = sleekSpinBike(angle, uid);
  const { s } = getWaveCycle(tSec, 4.0);

  const hipX = 212;
  const hipY = 172;
  const kneeX = (hipX + px) * 0.5 + 28;
  const kneeY = (hipY + py) * 0.5 - 12;

  const svg = `
    ${studioDefs(uid)}
    <!-- 2층 침대 상단 프레임 -->
    <rect x="342" y="24" width="118" height="240" rx="6" fill="none" stroke="url(#${uid}-wood)" stroke-width="5" />
    <line x1="342" y1="74" x2="460" y2="74" stroke="url(#${uid}-wood)" stroke-width="6" />
    ${plushPillow(352, 54, 96, 20, false, uid)}
    ${tabletDevice(358, 48, -16, 'var(--danger)', uid)}
    ${labelPill(402, 98, '2층 침대 위 (너무 높음)', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)', uid)}

    ${frame}
    <!-- 페달링 다리 & 운동화 -->
    ${taperedLimb(hipX, hipY, kneeX, kneeY, 13, 9.5, `url(#${uid}-pants)`)}
    ${taperedLimb(kneeX, kneeY, px, py, 9, 6.2, `url(#${uid}-pants)`)}
    ${shoe(px + 2, py - 2, 0, 1)}

    <!-- 구부정한 등 + 목 과신전 -->
    ${glowZone(196, 138, 22, 26, 'danger', 0.35 + s * 0.35, 0, uid)}
    ${glowZone(244, 88, 18, 18, 'danger', 0.45 + s * 0.38, 0, uid)}
    <path d="M ${hipX} ${hipY} Q 186 128 242 106" fill="none" stroke="url(#${uid}-top)" stroke-width="26" stroke-linecap="round" filter="url(#${uid}-shadow)" />
    ${spineLine(`M ${hipX - 6} ${hipY - 4} Q 180 128 238 106 Q 246 92 238 78`, 'var(--danger)', 3.8, '6 4')}

    <!-- 팔 & 손 -->
    ${taperedLimb(240, 110, 266, 138, 8, 5.8, `url(#${uid}-skin)`)}
    ${hand(266, 138, 5, uid)}

    <!-- 고개를 뒤로 젖힌 머리 -->
    ${sideHead(244, 72, 20, -28, 1, true, 118, 'var(--danger)', uid)}

    ${warnBurst(244, 92, 15, '경추 과신전!', uid)}
    ${warnBurst(194, 142, 15, '', uid)}
    ${labelPill(106, 134, '등 구부정 + 허리 압박', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)', uid)}
  `;
  return { svg, phase: '고개 젖힘 + 등 굽음 (X)' };
}

export function renderBikeGood(tSec) {
  const uid = 'bg';
  const angle = (tSec * 150) % 360;
  const { frame, px, py } = sleekSpinBike(angle, uid);

  const hipX = 212;
  const hipY = 172;
  const shoulderX = 228;
  const shoulderY = 104;
  const kneeX = (hipX + px) * 0.5 + 28;
  const kneeY = (hipY + py) * 0.5 - 12;

  const svg = `
    ${studioDefs(uid)}
    <!-- 2층 침대 프레임 -->
    <rect x="342" y="24" width="118" height="240" rx="6" fill="none" stroke="url(#${uid}-wood)" stroke-width="4.5" opacity="0.72" />
    <line x1="342" y1="74" x2="460" y2="74" stroke="url(#${uid}-wood)" stroke-width="5.5" opacity="0.8" />
    <!-- 난간에서 내려오는 암/거치대 -->
    <path d="M 342 74 L 342 118 L 354 118" fill="none" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round" />
    ${tabletDevice(356, 114, 14, 'var(--good)', uid)}

    <!-- 눈높이 기준선 & -10~15도 시선 가이드 -->
    <line x1="238" y1="68" x2="356" y2="68" stroke="var(--text-soft)" stroke-width="1.5" stroke-dasharray="4 4" />
    <line x1="238" y1="68" x2="348" y2="106" stroke="var(--good)" stroke-width="2.4" stroke-dasharray="5 3" />
    <path d="M 284 68 A 48 48 0 0 1 280 83" fill="none" stroke="var(--accent)" stroke-width="2.4" />
    ${labelPill(398, 156, '눈높이 -10~15°', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)', uid)}
    ${labelPill(404, 54, '하향 거치대/암', 'var(--text-muted)', 'var(--bg-elevated)', 'var(--border)', uid)}

    ${frame}
    <!-- 페달링 다리 & 운동화 -->
    ${taperedLimb(hipX, hipY, kneeX, kneeY, 13, 9.5, `url(#${uid}-pants)`)}
    ${taperedLimb(kneeX, kneeY, px, py, 9, 6.2, `url(#${uid}-pants)`)}
    ${shoe(px + 2, py - 2, 0, 1)}

    <!-- 골반 세워 중립 상체 -->
    ${taperedLimb(hipX, hipY, shoulderX, shoulderY, 14.5, 13.5, `url(#${uid}-top)`)}
    ${spineLine(`M ${hipX - 6} ${hipY - 2} L ${shoulderX - 8} ${shoulderY} L 228 76`, 'var(--good)', 3.4, '5 4')}

    <!-- 편안히 굽힌 팔 & 손 -->
    ${taperedLimb(shoulderX + 2, shoulderY + 6, 250, 128, 8.2, 6.5, `url(#${uid}-top-soft)`)}
    ${taperedLimb(250, 128, 266, 138, 6.2, 4.8, `url(#${uid}-skin)`)}
    ${hand(266, 138, 5, uid)}

    <!-- 머리 (시선 살짝 아래) -->
    ${sideHead(228, 70, 20, 10, 1, false, 0, '', uid)}
    ${jointDot(hipX, hipY, 4, 'var(--good)')}
    ${jointDot(shoulderX, shoulderY, 4, 'var(--good)')}

    ${labelPill(108, 120, '어깨 힘 빼기 · 등 중립', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)', uid)}
    ${labelPill(120, 174, '골반 세워 앉기', 'var(--relax)', 'var(--bg-elevated)', 'var(--relax)', uid)}
  `;
  return { svg, phase: '눈높이 -10~15° + 허리 중립 (O)' };
}

export function renderBikeSaddle(tSec) {
  const uid = 'bs';
  const u = ((tSec % 5.6) + 5.6) % 5.6 / 5.6;
  const angle = u < 0.55 ? 90 : 90 + ((u - 0.55) / 0.45) * 360;
  const phase = u < 0.55 ? '최하단(6시) 무릎 15~20° 체크!' : '페달링 회전 확인';

  const { frame, px, py } = sleekSpinBike(angle, uid);
  const hipX = 212;
  const hipY = 166;
  const kneeX = u < 0.55 ? 236 : (hipX + px) * 0.5 + 26;
  const kneeY = u < 0.55 ? 204 : (hipY + py) * 0.5 - 10;
  const isBottom = u < 0.55;

  const svg = `
    ${studioDefs(uid)}
    ${frame}
    <!-- 다리 & 운동화 -->
    ${taperedLimb(hipX, hipY, kneeX, kneeY, 13.5, 9.8, `url(#${uid}-pants)`)}
    ${taperedLimb(kneeX, kneeY, px, py, 9.4, 6.4, `url(#${uid}-pants)`)}
    ${shoe(px + 2, py - 2, 0, 1)}

    <!-- 상체 & 팔 & 머리 -->
    ${taperedLimb(hipX, hipY, 224, 102, 14.5, 13.5, `url(#${uid}-top)`)}
    ${taperedLimb(226, 106, 266, 138, 8, 5.8, `url(#${uid}-skin)`)}
    ${hand(266, 138, 5, uid)}
    ${sideHead(226, 70, 20, 6, 1, false, 0, '', uid)}

    ${isBottom ? `
      <line x1="${hipX}" y1="${hipY}" x2="${kneeX + 18}" y2="${kneeY + 28}" stroke="var(--good)" stroke-width="2" stroke-dasharray="4 4" />
      <line x1="${kneeX}" y1="${kneeY}" x2="${f(px)}" y2="${f(py)}" stroke="var(--good)" stroke-width="2.6" />
      <path d="M ${kneeX + 10} ${kneeY + 18} A 22 22 0 0 0 ${kneeX + 5} ${kneeY + 24}" fill="none" stroke="var(--accent)" stroke-width="3.2" />
      ${glowZone(kneeX, kneeY, 22, 22, 'good', 0.65, 0, uid)}
      ${labelPill(340, 192, '무릎 살짝 굽힘 15~20°!', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)', uid)}
      ${arrow(290, 206, 252, 206, 'var(--good)', 2.2)}
    ` : ''}
    ${jointDot(hipX, hipY, 4, 'var(--good)')}
    ${jointDot(kneeX, kneeY, 4.6, 'var(--accent)')}
    ${jointDot(px, py, 3.8, 'var(--good)')}

    ${labelPill(114, 166, '안장 높이 기준점', 'var(--relax)', 'var(--bg-elevated)', 'var(--relax)', uid)}
    ${labelPill(114, 212, '6시 최하단 정지 체크', 'var(--text-muted)', 'var(--bg-elevated)', 'var(--border)', uid)}
  `;
  return { svg, phase };
}
