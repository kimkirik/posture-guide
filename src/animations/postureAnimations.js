import {
  lerp, f, getWaveCycle, PALETTE, studioDefs,
  seamlessSegment, seamlessLimb, seamlessNeck, contouredTorso,
  shoe, hand, glowZone, sideHead, plushPillow, labelPill, warnBurst, spineLine,
} from './primitives.js';

function plushBed(y = 234, uid = 'g') {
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
      <rect x="-4.5" y="-13.5" width="9" height="25" rx="1.5" fill="url(#${uid}-screen)" opacity="0.9" />
    </g>
  `;
}

export function renderPhoneBadHigh(tSec) {
  const uid = 'pbh';
  const { s } = getWaveCycle(tSec, 4.5);
  const bedY = 234;

  // Normal short neck bent sharply forward onto chest over stacked pillows
  const hipX = 286;
  const shoulderX = 166;
  const shoulderY = bedY - 26;
  const headX = 138;
  const headY = bedY - 56;

  const svg = `
    ${studioDefs(uid)}
    ${plushBed(bedY, uid)}

    <!-- 겹쳐 쌓은 높은 베개 2개 -->
    ${plushPillow(72, bedY - 40, 86, 38, false, uid)}
    ${plushPillow(80, bedY - 62, 72, 30, false, uid)}
    ${labelPill(114, 266, '높은 베개!', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)', uid)}

    <!-- 누운 다리 -->
    ${seamlessSegment(hipX, bedY - 15, 412, bedY - 12, 13.5, 8.2, PALETTE.pants)}
    ${shoe(416, bedY - 12, 72, 1)}

    <!-- 꺾인 짧은 목 -->
    ${seamlessNeck(shoulderX - 2, shoulderY - 2, headX + 4, headY + 12, 9.5, 8, PALETTE.skin)}
    ${glowZone(152, bedY - 42, 20, 22, 'danger', 0.45 + s * 0.4, -22, uid)}

    <!-- 상체 -->
    ${contouredTorso(hipX, bedY - 15, shoulderX, shoulderY, 14.5, 15.5, PALETTE.top, 1)}
    ${spineLine(`M ${hipX} ${bedY - 9} L ${shoulderX + 6} ${bedY - 12} Q 152 ${bedY - 26} ${headX + 2} ${headY + 10}`, 'var(--danger)', 3.8, '6 4')}

    <!-- 머리 (턱을 가슴 쪽으로 과굴곡) -->
    ${sideHead(headX, headY, 20, -28, 1, { showGaze: true, gazeLen: 112, gazeColor: 'var(--danger)' })}

    <!-- 공중에 뜬 팔 & 스마트폰 -->
    ${seamlessLimb(shoulderX + 6, shoulderY + 2, 208, bedY - 44, 244, bedY - 82, 8.5, 6.8, 5, PALETTE.skin)}
    ${seamlessSegment(shoulderX + 6, shoulderY + 2, lerp(shoulderX + 6, 208, 0.42), lerp(shoulderY + 2, bedY - 44, 0.42), 9.5, 8.5, PALETTE.topSleeve)}
    ${hand(244, bedY - 82, 5.2, PALETTE.skin)}
    ${smartPhone(250, bedY - 86, 22, 'var(--danger)', uid)}

    ${warnBurst(154, bedY - 44, 18, '경추 과굴곡!', uid)}
    ${labelPill(338, 114, '시선 아래로 쏠림 · 목 압박 3~4배', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)', uid)}
  `;
  return { svg, phase: '높은 베개 + 목 꺾임 (X)' };
}

export function renderPhoneBadSide(tSec) {
  const uid = 'pbs';
  const { s } = getWaveCycle(tSec, 4.5);
  const bedY = 234;

  const hipX = 296;
  const shoulderX = 176;
  const shoulderY = bedY - 26;
  const headX = 144;
  const headY = bedY - 48;

  const svg = `
    ${studioDefs(uid)}
    ${plushBed(bedY, uid)}

    <!-- 불안정 베개 -->
    ${plushPillow(88, bedY - 28, 72, 28, false, uid)}
    <!-- 눌리는 아래쪽 어깨 글로우 -->
    ${glowZone(178, bedY - 18, 32, 16, 'danger', 0.5 + s * 0.38, 0, uid)}

    <!-- 옆으로 누운 다리 -->
    ${seamlessLimb(hipX, bedY - 26, 354, bedY - 56, 404, bedY - 20, 14, 10.5, 7, PALETTE.pants)}
    ${shoe(408, bedY - 20, 20, 1)}

    <!-- 옆으로 꺾인 짧은 목 -->
    ${seamlessNeck(shoulderX - 4, shoulderY - 4, headX + 6, headY + 10, 9.2, 8, PALETTE.skin)}

    <!-- 상체 -->
    ${contouredTorso(hipX, bedY - 26, shoulderX, shoulderY, 15, 16, PALETTE.top, 1)}

    <!-- 비대칭 휘어진 척추 경고선 -->
    ${spineLine(`M ${headX + 2} ${headY + 10} Q 168 ${bedY - 22} 226 ${bedY - 28} Q 266 ${bedY - 30} ${hipX} ${bedY - 24}`, 'var(--danger)', 3.6, '6 4')}

    <!-- 머리 -->
    ${sideHead(headX, headY, 20, -14, 1, { showGaze: true, gazeLen: 108, gazeColor: 'var(--danger)' })}

    <!-- 팔 & 스마트폰 -->
    ${seamlessLimb(shoulderX + 8, shoulderY - 4, 218, bedY - 46, 238, bedY - 88, 8.2, 6.5, 5, PALETTE.skin)}
    ${seamlessSegment(shoulderX + 8, shoulderY - 4, lerp(shoulderX + 8, 218, 0.42), lerp(shoulderY - 4, bedY - 46, 0.42), 9.4, 8.2, PALETTE.topSleeve)}
    ${hand(238, bedY - 88, 5.2, PALETTE.skin)}
    ${smartPhone(242, bedY - 94, 4, 'var(--danger)', uid)}

    ${warnBurst(154, bedY - 40, 16, '목 옆으로 꺾임', uid)}
    ${warnBurst(178, bedY - 16, 15, '', uid)}
    ${labelPill(182, 266, '한쪽 어깨 눌림 · 팔 저림', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)', uid)}
    ${labelPill(338, 104, '척추 비대칭 휘어짐!', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)', uid)}
  `;
  return { svg, phase: '옆으로 누워 어깨 눌림 (X)' };
}

export function renderPhoneGood(tSec) {
  const uid = 'pg';
  const { s } = getWaveCycle(tSec, 5.2);
  const bedY = 234;

  // Natural short neck proportions: head=(106, 210), shoulder=(146, 216), hip=(268, 218)
  const headX = 106;
  const headY = bedY - 24;
  const shoulderX = 146;
  const shoulderY = bedY - 18;
  const hipX = 268;
  const hipY = bedY - 16;

  // Elbow resting comfortably on plush cushion (168..230, top ~196), bent ~100 deg up to hand (146, 122)
  const elbowX = 198;
  const elbowY = bedY - 38;
  const handX = 146;
  const handY = 122;

  const svg = `
    ${studioDefs(uid)}
    ${plushBed(bedY, uid)}

    <!-- ① 낮은 목 C커브 베개 -->
    ${plushPillow(118, bedY - 17, 36, 17, true, uid)}
    <!-- ③ 무릎 아래 베개 1개 -->
    ${plushPillow(302, bedY - 36, 58, 36, true, uid)}

    <!-- 중립 허리 밀착선 -->
    ${glowZone(226, bedY - 10, 44, 12, 'good', 0.35 + s * 0.25, 0, uid)}
    <line x1="176" y1="${bedY - 2}" x2="268" y2="${bedY - 2}" stroke="var(--good)" stroke-width="4.5" stroke-linecap="round" />

    <!-- 편안히 굽힌 다리 & 운동화 -->
    ${seamlessLimb(hipX, hipY, 332, bedY - 40, 406, bedY - 12, 13.5, 10, 6.8, PALETTE.pants)}
    ${shoe(410, bedY - 12, 20, 1)}

    <!-- 짧은 자연 목 (어깨~머리 빈틈 없이 연결) -->
    ${seamlessNeck(shoulderX, shoulderY, headX + 8, headY + 2, 8.5, 7.5, PALETTE.skin)}

    <!-- 상체 -->
    ${contouredTorso(hipX, hipY, shoulderX, shoulderY, 14.5, 15.5, PALETTE.top, 1)}
    ${spineLine(`M ${hipX} ${bedY - 9} L ${shoulderX + 6} ${bedY - 11} Q 130 ${bedY - 22} ${headX + 4} ${headY + 8}`, 'var(--good)', 3.2, '5 4')}

    <!-- 머리 (시선 수직 위 스마트폰) -->
    ${sideHead(headX, headY, 20, -88, 1, { showGaze: true, gazeLen: 88, gazeColor: 'var(--good)' })}

    <!-- ② 양 팔꿈치 밑 푹신한 쿠션/베개 (실제 쿠션 위에 팔꿈치가 얹힘) -->
    ${plushPillow(168, bedY - 38, 62, 38, true, uid)}

    <!-- 팔꿈치 90~110도 굽혀 손으로 스마트폰을 눈높이 위쪽에 든 자세 -->
    ${seamlessLimb(shoulderX + 6, shoulderY - 2, elbowX, elbowY, handX, handY, 8.5, 6.8, 5, PALETTE.skin)}
    ${seamlessSegment(shoulderX + 6, shoulderY - 2, lerp(shoulderX + 6, elbowX, 0.48), lerp(shoulderY - 2, elbowY, 0.48), 9.6, 8.4, PALETTE.topSleeve)}
    ${hand(handX, handY, 5.4, PALETTE.skin)}
    ${smartPhone(134, 110, 76, 'var(--good)', uid)}

    <!-- 팔꿈치 90~110° 굽힘 보조 아크 -->
    <path d="M ${elbowX - 18} ${elbowY - 10} A 20 20 0 0 1 ${elbowX - 10} ${elbowY - 22}" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="3 2" />

    ${labelPill(126, 56, '시선 수직 위 스마트폰', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)', uid)}
    ${labelPill(266, 146, '팔꿈치 90~110° 쿠션 지지', 'var(--relax)', 'var(--bg-elevated)', 'var(--relax)', uid)}
    ${labelPill(102, 266, '① 낮은 목 베개', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)', uid)}
    ${labelPill(202, 266, '② 팔꿈치 쿠션', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)', uid)}
    ${labelPill(334, 266, '③ 무릎 아래 베개', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)', uid)}
  `;
  return { svg, phase: '3점 지지 + 팔꿈치 95° 쿠션 (O)' };
}

function sleekSpinBike(pedalAngleDeg, uid = 'g', withConsole = false) {
  const crankX = 248;
  const crankY = 220;
  const crankR = 26;
  const rad = (pedalAngleDeg * Math.PI) / 180;
  const px = crankX + Math.cos(rad) * crankR;
  const py = crankY + Math.sin(rad) * crankR;

  const consolePart = withConsole
    ? `
      <!-- 자전거 자체 디스플레이/계기판 거치대 -->
      <path d="M 282 146 L 288 134" fill="none" stroke="#334155" stroke-width="5.5" stroke-linecap="round" />
      <rect x="278" y="126" width="22" height="10" rx="3" transform="rotate(-18 289 131)" fill="#475569" />
    `
    : '';

  const frame = `
    <ellipse cx="230" cy="266" rx="126" ry="7" fill="#0F172A" opacity="0.09" />
    <rect x="130" y="256" width="194" height="9" rx="4.5" fill="#475569" />
    <!-- 플라이휠 -->
    <circle cx="298" cy="222" r="32" fill="#E2E8F0" stroke="#475569" stroke-width="5.5" />
    <circle cx="298" cy="222" r="19" fill="none" stroke="#94A3B8" stroke-width="2" stroke-dasharray="6 5" />
    <circle cx="298" cy="222" r="7" fill="#0D9488" />
    <!-- 프레임 -->
    <path d="M 196 256 L 216 184 M 214 192 L 248 220 L 298 222 M 298 222 L 282 146"
      fill="none" stroke="#334155" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M 216 196 L 248 220 L 296 222" fill="none" stroke="#14B8A6" stroke-width="3" stroke-linecap="round" />
    <!-- 핸들바 -->
    <path d="M 282 146 Q 274 136 264 136" fill="none" stroke="#1E293B" stroke-width="6.5" stroke-linecap="round" />
    ${consolePart}
    <!-- 안장 -->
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
      <rect x="-5.5" y="-20" width="11" height="40" rx="3.2" fill="#0F172A" stroke="${borderColor}" stroke-width="2" />
      <rect x="-3.5" y="-16.5" width="7" height="33" rx="1.5" fill="url(#${uid}-screen)" opacity="0.92" />
    </g>
  `;
}

export function renderBikeBad(tSec) {
  const uid = 'bb';
  const angle = (tSec * 150) % 360;
  const { frame, px, py } = sleekSpinBike(angle, uid, false);
  const { s } = getWaveCycle(tSec, 4.0);

  const hipX = 212;
  const hipY = 172;
  const shoulderX = 240;
  const shoulderY = 108;
  // Short natural neck tilted back (hyperextension)
  const headX = 244;
  const headY = 80;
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
    ${seamlessLimb(hipX, hipY, kneeX, kneeY, px, py, 13, 9.5, 6.2, PALETTE.pants)}
    ${shoe(px + 2, py - 2, 0, 1)}

    <!-- 짧은 목 (뒤로 꺾여 과신전) -->
    ${seamlessNeck(shoulderX - 2, shoulderY - 4, headX - 2, headY + 10, 8.5, 7.5, PALETTE.skin)}
    ${glowZone(198, 138, 22, 24, 'danger', 0.35 + s * 0.35, 0, uid)}
    ${glowZone(242, 94, 16, 16, 'danger', 0.45 + s * 0.35, 0, uid)}

    <!-- 구부정한 등 -->
    <path d="M ${hipX} ${hipY} Q 186 128 ${shoulderX} ${shoulderY}" fill="none" stroke="${PALETTE.top}" stroke-width="25" stroke-linecap="round" />
    ${spineLine(`M ${hipX - 6} ${hipY - 4} Q 180 128 ${shoulderX - 4} ${shoulderY} Q 244 92 ${headX - 4} ${headY + 10}`, 'var(--danger)', 3.6, '6 4')}

    <!-- 팔 & 손 -->
    ${seamlessSegment(shoulderX + 2, shoulderY + 4, 266, 138, 7.8, 5.6, PALETTE.skin)}
    ${seamlessSegment(shoulderX + 2, shoulderY + 4, lerp(shoulderX + 2, 266, 0.42), lerp(shoulderY + 4, 138, 0.42), 9, 8, PALETTE.topSleeve)}
    ${hand(266, 138, 5, PALETTE.skin)}

    <!-- 머리 (고개를 뒤로 젖힘) -->
    ${sideHead(headX, headY, 19, -28, 1, { showGaze: true, gazeLen: 112, gazeColor: 'var(--danger)' })}

    ${warnBurst(242, 96, 14, '경추 과신전!', uid)}
    ${warnBurst(194, 142, 14, '', uid)}
    ${labelPill(106, 134, '등 구부정 + 허리 압박', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)', uid)}
  `;
  return { svg, phase: '고개 젖힘 + 등 굽음 (X)' };
}

export function renderBikeGood(tSec) {
  const uid = 'bg';
  const angle = (tSec * 150) % 360;
  const { frame, px, py } = sleekSpinBike(angle, uid, false);

  const hipX = 212;
  const hipY = 172;
  const shoulderX = 228;
  const shoulderY = 108;
  // Short natural neck (head 78 -> shoulder 108: 30px center-to-center)
  const headX = 228;
  const headY = 78;
  const kneeX = (hipX + px) * 0.5 + 28;
  const kneeY = (hipY + py) * 0.5 - 12;

  const svg = `
    ${studioDefs(uid)}
    <!-- 2층 침대 프레임 -->
    <rect x="342" y="24" width="118" height="240" rx="6" fill="none" stroke="url(#${uid}-wood)" stroke-width="4.5" opacity="0.72" />
    <line x1="342" y1="74" x2="460" y2="74" stroke="url(#${uid}-wood)" stroke-width="5.5" opacity="0.8" />
    <path d="M 342 74 L 342 118 L 354 118" fill="none" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round" />
    ${tabletDevice(356, 114, 14, 'var(--good)', uid)}

    <!-- 눈높이 기준선 & -10~15도 시선 가이드 -->
    <line x1="238" y1="76" x2="356" y2="76" stroke="var(--text-soft)" stroke-width="1.5" stroke-dasharray="4 4" />
    <line x1="238" y1="76" x2="348" y2="110" stroke="var(--good)" stroke-width="2.4" stroke-dasharray="5 3" />
    <path d="M 284 76 A 48 48 0 0 1 280 90" fill="none" stroke="var(--accent)" stroke-width="2.4" />
    ${labelPill(398, 156, '눈높이 -10~15°', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)', uid)}
    ${labelPill(404, 54, '하향 거치대/암', 'var(--text-muted)', 'var(--bg-elevated)', 'var(--border)', uid)}

    ${frame}
    ${seamlessLimb(hipX, hipY, kneeX, kneeY, px, py, 13, 9.5, 6.2, PALETTE.pants)}
    ${shoe(px + 2, py - 2, 0, 1)}

    <!-- 짧은 자연 목 -->
    ${seamlessNeck(shoulderX, shoulderY - 4, headX, headY + 10, 8.5, 7.5, PALETTE.skin)}

    <!-- 골반 세워 중립 상체 -->
    ${contouredTorso(hipX, hipY, shoulderX, shoulderY, 13.5, 14.5, PALETTE.top, 1)}
    ${spineLine(`M ${hipX - 6} ${hipY - 2} L ${shoulderX - 6} ${shoulderY} L ${headX - 3} ${headY + 8}`, 'var(--good)', 3.2, '5 4')}

    <!-- 편안히 굽힌 팔 & 손 -->
    ${seamlessLimb(shoulderX + 2, shoulderY + 6, 248, 128, 266, 138, 8, 6.2, 4.8, PALETTE.skin)}
    ${seamlessSegment(shoulderX + 2, shoulderY + 6, lerp(shoulderX + 2, 248, 0.55), lerp(shoulderY + 6, 128, 0.55), 9, 8, PALETTE.topSleeve)}
    ${hand(266, 138, 5, PALETTE.skin)}

    <!-- 머리 (시선 살짝 아래) -->
    ${sideHead(headX, headY, 19, 10, 1)}

    ${labelPill(108, 120, '어깨 힘 빼기 · 등 중립', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)', uid)}
    ${labelPill(120, 174, '골반 세워 앉기', 'var(--relax)', 'var(--bg-elevated)', 'var(--relax)', uid)}
  `;
  return { svg, phase: '눈높이 -10~15° + 허리 중립 (O)' };
}

export function renderBikeConsoleBad(tSec) {
  const uid = 'bcb';
  const angle = (tSec * 150) % 360;
  const { frame, px, py } = sleekSpinBike(angle, uid, true);
  const { s } = getWaveCycle(tSec, 4.2);

  const hipX = 210;
  const hipY = 172;
  const shoulderX = 242;
  const shoulderY = 114;
  // Neck bent sharply downward looking at low console tablet
  const headX = 256;
  const headY = 90;
  const kneeX = (hipX + px) * 0.5 + 28;
  const kneeY = (hipY + py) * 0.5 - 12;

  const svg = `
    ${studioDefs(uid)}
    ${frame}
    <!-- 계기판 위에 낮고 눕혀 둔 태블릿 -->
    ${tabletDevice(290, 120, -48, 'var(--danger)', uid)}
    ${labelPill(368, 118, '낮은 계기판 거치대', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)', uid)}

    <!-- 페달링 다리 -->
    ${seamlessLimb(hipX, hipY, kneeX, kneeY, px, py, 13, 9.5, 6.2, PALETTE.pants)}
    ${shoe(px + 2, py - 2, 0, 1)}

    <!-- 꺾인 짧은 목 & 굽은 등 글로우 -->
    ${seamlessNeck(shoulderX, shoulderY - 4, headX - 4, headY + 10, 8.5, 7.5, PALETTE.skin)}
    ${glowZone(204, 138, 22, 24, 'danger', 0.35 + s * 0.35, 0, uid)}
    ${glowZone(248, 100, 16, 16, 'danger', 0.45 + s * 0.35, 0, uid)}

    <!-- 구부정하게 앞으로 숙여진 등 + 말린 어깨 -->
    <path d="M ${hipX} ${hipY} Q 192 126 ${shoulderX} ${shoulderY}" fill="none" stroke="${PALETTE.top}" stroke-width="25" stroke-linecap="round" />
    ${spineLine(`M ${hipX - 6} ${hipY - 4} Q 186 124 ${shoulderX - 4} ${shoulderY} Q 248 98 ${headX - 2} ${headY + 8}`, 'var(--danger)', 3.6, '6 4')}

    <!-- 핸들에 체중을 실어 뻗은 팔 -->
    ${seamlessSegment(shoulderX + 2, shoulderY + 4, 266, 138, 8, 5.6, PALETTE.skin)}
    ${seamlessSegment(shoulderX + 2, shoulderY + 4, lerp(shoulderX + 2, 266, 0.42), lerp(shoulderY + 4, 138, 0.42), 9, 8, PALETTE.topSleeve)}
    ${hand(266, 138, 5, PALETTE.skin)}

    <!-- 고개를 앞으로 푹 숙인 머리 -->
    ${sideHead(headX, headY, 19, 38, 1, { showGaze: true, gazeLen: 46, gazeColor: 'var(--danger)' })}

    ${warnBurst(252, 98, 14, '고개 푹 숙임!', uid)}
    ${warnBurst(200, 142, 14, '', uid)}
    ${labelPill(106, 134, '어깨 말림 · 등 구부정', 'var(--danger)', 'var(--bg-elevated)', 'var(--danger)', uid)}
  `;
  return { svg, phase: '고개 푹 숙임 + 어깨 말림 (X)' };
}

export function renderBikeConsoleGood(tSec) {
  const uid = 'bcg';
  const angle = (tSec * 150) % 360;
  const { frame, px, py } = sleekSpinBike(angle, uid, true);

  const hipX = 212;
  const hipY = 172;
  const shoulderX = 224;
  const shoulderY = 108;
  // Upright posture + slight chin tuck, eyes look down instead of flexing neck
  const headX = 224;
  const headY = 78;
  const kneeX = (hipX + px) * 0.5 + 28;
  const kneeY = (hipY + py) * 0.5 - 12;

  const svg = `
    ${studioDefs(uid)}
    ${frame}
    <!-- 계기판 거치대 각도를 최대한 세운 태블릿 -->
    ${tabletDevice(289, 114, 12, 'var(--good)', uid)}
    ${labelPill(368, 112, '태블릿 각도 최대 세우기', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)', uid)}

    <!-- 페달링 다리 -->
    ${seamlessLimb(hipX, hipY, kneeX, kneeY, px, py, 13, 9.5, 6.2, PALETTE.pants)}
    ${shoe(px + 2, py - 2, 0, 1)}

    <!-- 짧은 자연 목 -->
    ${seamlessNeck(shoulderX, shoulderY - 4, headX, headY + 10, 8.5, 7.5, PALETTE.skin)}

    <!-- 꼿꼿이 세운 상체 -->
    ${contouredTorso(hipX, hipY, shoulderX, shoulderY, 13.5, 14.5, PALETTE.top, 1)}
    ${spineLine(`M ${hipX - 6} ${hipY - 2} L ${shoulderX - 6} ${shoulderY} L ${headX - 3} ${headY + 8}`, 'var(--good)', 3.2, '5 4')}

    <!-- 핸들에 체중 싣지 않고 살짝 얹은 팔 -->
    ${seamlessLimb(shoulderX + 2, shoulderY + 6, 246, 128, 266, 138, 8, 6.2, 4.8, PALETTE.skin)}
    ${seamlessSegment(shoulderX + 2, shoulderY + 6, lerp(shoulderX + 2, 246, 0.55), lerp(shoulderY + 6, 128, 0.55), 9, 8, PALETTE.topSleeve)}
    ${hand(266, 138, 5, PALETTE.skin)}

    <!-- 고개는 세우고 턱만 살짝 당긴 채, 눈동자(시선)만 아래로! -->
    ${sideHead(headX, headY, 19, 6, 1, { showGaze: true, gazeLen: 66, gazeAngleDeg: 28, gazeColor: 'var(--good)' })}

    ${labelPill(344, 72, '고개 대신 눈동자(시선)만 아래로!', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)', uid)}
    ${labelPill(114, 118, '상체 꼿꼿이 · 턱 살짝 당김', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)', uid)}
    ${labelPill(118, 174, '핸들에 체중 싣지 않기', 'var(--relax)', 'var(--bg-elevated)', 'var(--relax)', uid)}
  `;
  return { svg, phase: '상체 꼿꼿이 + 시선만 아래 (O)' };
}

export function renderBikeSaddle(tSec) {
  const uid = 'bs';
  const u = (((tSec % 5.6) + 5.6) % 5.6) / 5.6;
  const angle = u < 0.55 ? 90 : 90 + ((u - 0.55) / 0.45) * 360;
  const phase = u < 0.55 ? '최하단(6시) 무릎 15~20° 체크!' : '페달링 회전 확인';

  const { frame, px, py } = sleekSpinBike(angle, uid, false);
  const hipX = 212;
  const hipY = 168;
  const shoulderX = 224;
  const shoulderY = 104;
  const headX = 224;
  const headY = 74;
  const kneeX = u < 0.55 ? 236 : (hipX + px) * 0.5 + 26;
  const kneeY = u < 0.55 ? 204 : (hipY + py) * 0.5 - 10;
  const isBottom = u < 0.55;

  const svg = `
    ${studioDefs(uid)}
    ${frame}
    <!-- 다리 & 운동화 -->
    ${seamlessLimb(hipX, hipY, kneeX, kneeY, px, py, 13.5, 9.8, 6.4, PALETTE.pants)}
    ${shoe(px + 2, py - 2, 0, 1)}

    <!-- 짧은 자연 목 -->
    ${seamlessNeck(shoulderX, shoulderY - 4, headX, headY + 10, 8.5, 7.5, PALETTE.skin)}

    <!-- 상체 & 팔 & 머리 -->
    ${contouredTorso(hipX, hipY, shoulderX, shoulderY, 13.5, 14.5, PALETTE.top, 1)}
    ${seamlessLimb(shoulderX + 2, shoulderY + 6, 246, 126, 266, 138, 7.8, 6, 4.8, PALETTE.skin)}
    ${seamlessSegment(shoulderX + 2, shoulderY + 6, lerp(shoulderX + 2, 246, 0.55), lerp(shoulderY + 6, 126, 0.55), 8.8, 7.8, PALETTE.topSleeve)}
    ${hand(266, 138, 5, PALETTE.skin)}
    ${sideHead(headX, headY, 19, 6, 1)}

    ${isBottom ? `
      <line x1="${hipX}" y1="${hipY}" x2="${kneeX + 18}" y2="${kneeY + 28}" stroke="var(--good)" stroke-width="2" stroke-dasharray="4 4" />
      <line x1="${kneeX}" y1="${kneeY}" x2="${f(px)}" y2="${f(py)}" stroke="var(--good)" stroke-width="2.6" />
      <path d="M ${kneeX + 10} ${kneeY + 18} A 22 22 0 0 0 ${kneeX + 5} ${kneeY + 24}" fill="none" stroke="var(--accent)" stroke-width="3.2" />
      ${glowZone(kneeX, kneeY, 20, 20, 'good', 0.62, 0, uid)}
      ${labelPill(344, 192, '무릎 살짝 굽힘 15~20°!', 'var(--accent-text)', 'var(--bg-elevated)', 'var(--good)', uid)}
    ` : ''}

    ${labelPill(114, 166, '안장 높이 기준점', 'var(--relax)', 'var(--bg-elevated)', 'var(--relax)', uid)}
    ${labelPill(114, 212, '6시 최하단 정지 체크', 'var(--text-muted)', 'var(--bg-elevated)', 'var(--border)', uid)}
  `;
  return { svg, phase };
}
