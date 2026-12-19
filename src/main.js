import './styles.css';
import {
  TABS,
  NECK_EXERCISES,
  BACK_EXERCISES,
  PHONE_COMPARISON,
  BIKE_COMPARISON,
} from './data/exercises.js';
import {
  clearStages,
  getPhotoSrc,
  getVideoSrc,
  isVideoStage,
  registerStage,
  toggleStagePlay,
  toggleStageSpeed,
} from './animations/registry.js';
import { iconSvg } from './components/icons.js';
import {
  isMuted,
  setMuted,
  playStartBeep,
  playTickBeep,
  playSetComplete,
  playAllComplete,
  playBreakAlarm,
} from './utils/audio.js';

const STORAGE_THEME = 'posture-guide-theme';
const STORAGE_FONT = 'posture-guide-font';
const STORAGE_MUTE = 'posture-guide-mute';
const STORAGE_DONE = 'posture-guide-done';

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function loadDoneMap() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_DONE) || '{}');
    if (raw.date === todayKey() && raw.done) return raw.done;
  } catch {
    // ignore
  }
  return {};
}

function saveDoneMap(map) {
  localStorage.setItem(STORAGE_DONE, JSON.stringify({ date: todayKey(), done: map }));
}

const state = {
  tab: 'neck',
  theme: localStorage.getItem(STORAGE_THEME) || 'light',
  fontSize: localStorage.getItem(STORAGE_FONT) || 'normal',
  muted: localStorage.getItem(STORAGE_MUTE) === '1',
  doneToday: loadDoneMap(),
};

setMuted(state.muted);
document.documentElement.setAttribute('data-theme', state.theme);
document.documentElement.setAttribute('data-font', state.fontSize);

// Active exercise timers keyed by exercise id
const timers = new Map();
// 20-minute break alarm state
const BREAK_SECONDS = 20 * 60;
let breakAlarm = {
  remaining: BREAK_SECONDS,
  running: false,
  intervalId: null,
  alertShown: false,
};

function formatMMSS(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function stopAllExerciseTimers() {
  timers.forEach((t) => {
    if (t.intervalId) {
      clearInterval(t.intervalId);
      t.intervalId = null;
    }
    t.running = false;
  });
}

function getTimer(ex) {
  if (!timers.has(ex.id)) {
    timers.set(ex.id, {
      holdTotal: ex.defaultHold,
      restTotal: ex.defaultRest,
      setsTotal: ex.defaultSets,
      mode: 'idle', // idle | work | rest | done
      remaining: ex.defaultHold,
      currentSet: 1,
      running: false,
      intervalId: null,
    });
  }
  return timers.get(ex.id);
}

function updateTimerDom(ex) {
  const card = document.querySelector(`[data-ex-id="${ex.id}"]`);
  if (!card) return;
  const t = getTimer(ex);
  const digits = card.querySelector('.timer-digits');
  const meta = card.querySelector('.timer-meta');
  const fill = card.querySelector('.timer-progress-fill');
  const startBtn = card.querySelector('.timer-start-btn');

  if (t.mode === 'done') {
    digits.textContent = '완료!';
    digits.className = 'timer-digits is-done';
    meta.textContent = `${t.setsTotal}세트 모두 끝냈어요`;
    fill.style.width = '100%';
    fill.className = 'timer-progress-fill';
    startBtn.innerHTML = `${iconSvg('reset', 16)} 다시 하기`;
  } else if (t.mode === 'rest') {
    digits.textContent = `휴식 ${t.remaining}초`;
    digits.className = 'timer-digits is-rest';
    meta.textContent = `다음 ${t.currentSet} / ${t.setsTotal} 세트 준비`;
    const pct = ((t.restTotal - t.remaining) / t.restTotal) * 100;
    fill.style.width = `${Math.max(0, Math.min(100, pct))}%`;
    fill.className = 'timer-progress-fill is-rest';
    startBtn.innerHTML = t.running ? `${iconSvg('pause', 16)} 일시정지` : `${iconSvg('play', 16)} 이어하기`;
  } else {
    digits.textContent = `${t.remaining}초`;
    digits.className = 'timer-digits';
    meta.textContent = `${t.currentSet} / ${t.setsTotal} 세트 · ${t.holdTotal}초 유지`;
    const pct = t.mode === 'idle' ? 0 : ((t.holdTotal - t.remaining) / t.holdTotal) * 100;
    fill.style.width = `${Math.max(0, Math.min(100, pct))}%`;
    fill.className = 'timer-progress-fill';
    startBtn.innerHTML = t.running ? `${iconSvg('pause', 16)} 일시정지` : `${iconSvg('play', 16)} 시작`;
  }

  if (state.doneToday[ex.id]) {
    card.classList.add('is-completed');
    const badge = card.querySelector('.done-badge');
    if (badge) badge.hidden = false;
  }
}

function toggleExerciseTimer(ex) {
  const t = getTimer(ex);
  if (t.mode === 'done') {
    resetExerciseTimer(ex);
    return;
  }
  if (t.running) {
    clearInterval(t.intervalId);
    t.intervalId = null;
    t.running = false;
    updateTimerDom(ex);
    return;
  }

  if (t.mode === 'idle') {
    t.mode = 'work';
    t.remaining = t.holdTotal;
  }
  t.running = true;
  playStartBeep();
  updateTimerDom(ex);

  t.intervalId = setInterval(() => {
    t.remaining -= 1;
    if (t.remaining > 0 && t.remaining <= 3) {
      playTickBeep();
    }
    if (t.remaining <= 0) {
      if (t.mode === 'work') {
        if (t.currentSet >= t.setsTotal) {
          clearInterval(t.intervalId);
          t.intervalId = null;
          t.running = false;
          t.mode = 'done';
          t.remaining = 0;
          state.doneToday[ex.id] = true;
          saveDoneMap(state.doneToday);
          playAllComplete();
          updateProgressPill();
        } else {
          t.mode = 'rest';
          t.remaining = t.restTotal;
          t.currentSet += 1;
          playSetComplete();
        }
      } else if (t.mode === 'rest') {
        t.mode = 'work';
        t.remaining = t.holdTotal;
        playStartBeep();
      }
    }
    updateTimerDom(ex);
  }, 1000);
}

function resetExerciseTimer(ex) {
  const t = getTimer(ex);
  if (t.intervalId) {
    clearInterval(t.intervalId);
    t.intervalId = null;
  }
  t.mode = 'idle';
  t.remaining = t.holdTotal;
  t.currentSet = 1;
  t.running = false;
  updateTimerDom(ex);
}

function updateProgressPill() {
  const el = document.querySelector('.progress-pill');
  if (!el) return;
  const list = state.tab === 'neck' ? NECK_EXERCISES : state.tab === 'back' ? BACK_EXERCISES : null;
  if (!list) return;
  const doneCount = list.filter((e) => state.doneToday[e.id]).length;
  el.innerHTML = `${iconSvg('check', 16)} 오늘 완료 <strong>${doneCount} / ${list.length}</strong>`;
}

function renderStageHtml(stageId, animationKey, title, variant = '') {
  if (isVideoStage(animationKey)) {
    return `
      <div class="anim-stage-wrap ${variant}" data-stage-wrap="${stageId}">
        <div class="photo-viewport">
          <video
            class="stage-video"
            src="${getVideoSrc(animationKey)}"
            poster="${getPhotoSrc(animationKey)}"
            autoplay
            loop
            muted
            playsinline
            preload="metadata"
            data-video="${stageId}"
            aria-label="${title} 자세 시연 동영상"
          ></video>
        </div>
        <div class="stage-progress-track">
          <div class="stage-progress-bar" data-bar="${stageId}"></div>
        </div>
        <div class="stage-controls">
          <div class="stage-btn-group">
            <button type="button" class="mini-btn is-active" data-action="toggle-play" data-stage="${stageId}">
              ${iconSvg('pause', 14)} 일시정지
            </button>
            <button type="button" class="mini-btn" data-action="toggle-speed" data-stage="${stageId}">
              1x 속도
            </button>
          </div>
          <span class="phase-chip" data-phase="${stageId}">동작 시연 중</span>
        </div>
      </div>
    `;
  }

  return `
    <div class="anim-stage-wrap ${variant}" data-stage-wrap="${stageId}">
      <div class="photo-viewport">
        <img
          class="stage-photo"
          src="${getPhotoSrc(animationKey)}"
          alt="${title} 피해야 할 자세 예시"
          data-photo="${stageId}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="stage-controls is-static">
        <span class="phase-chip is-danger">⚠️ 피해야 할 자세 (정지 예시)</span>
      </div>
    </div>
  `;
}

function renderExerciseCard(ex) {
  const done = Boolean(state.doneToday[ex.id]);
  return `
    <article class="exercise-card ${done ? 'is-completed' : ''}" data-ex-id="${ex.id}">
      <div class="card-head">
        <div>
          <div class="card-num-row">
            <span class="num-badge">${ex.number}</span>
            <span class="diff-badge">${ex.difficulty}</span>
            <span class="done-badge" ${done ? '' : 'hidden'}>오늘 완료</span>
          </div>
          <h2 class="card-title">${ex.title}</h2>
          <p class="card-sub">${ex.targetTag}</p>
        </div>
      </div>

      ${renderStageHtml(ex.id, ex.animationKey, ex.title)}

      <div class="card-body">
        <ul class="points-list">
          ${ex.keyPoints
            .map(
              (pt) => `
            <li class="point-item">
              <span class="point-tag ${pt.type}">${pt.label}</span>
              <span>${pt.text}</span>
            </li>`
            )
            .join('')}
        </ul>

        <div class="caution-box">
          <strong>⚠️ 주의:</strong> ${ex.caution}
        </div>

        <div class="timer-box">
          <div class="timer-top">
            <div class="timer-readout">
              <span class="timer-digits">${ex.defaultHold}초</span>
              <span class="timer-meta">1 / ${ex.defaultSets} 세트 · ${ex.defaultHold}초 유지</span>
            </div>
            <span class="breath-note">${ex.breath}</span>
          </div>
          <div class="timer-progress"><div class="timer-progress-fill"></div></div>
          <div class="timer-actions">
            <button type="button" class="btn-primary timer-start-btn" data-timer-start="${ex.id}">
              ${iconSvg('play', 16)} 시작
            </button>
            <button type="button" class="btn-secondary" data-timer-reset="${ex.id}" aria-label="타이머 초기화">
              ${iconSvg('reset', 16)} 초기화
            </button>
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderLegend() {
  return `
    <div class="legend-bar" aria-label="색상 의미 안내">
      <span class="legend-item"><span class="legend-dot engage"></span>힘 주기 (코어·근육 활성)</span>
      <span class="legend-item"><span class="legend-dot relax"></span>이완·늘리기 (스트레칭)</span>
      <span class="legend-item"><span class="legend-dot good"></span>중립 정렬 (목표 라인)</span>
      <span class="legend-item"><span class="legend-dot danger"></span>주의 (과도한 꺾임 금지)</span>
    </div>
  `;
}

function renderExerciseTab(tabMeta, list) {
  const doneCount = list.filter((e) => state.doneToday[e.id]).length;
  return `
    <section class="section-hero">
      <div>
        <h1 class="section-title">${tabMeta.fullTitle}</h1>
        <p class="section-subtitle">${tabMeta.subtitle}</p>
      </div>
      <div class="progress-pill">${iconSvg('check', 16)} 오늘 완료 <strong>${doneCount} / ${list.length}</strong></div>
    </section>
    ${renderLegend()}
    <div class="cards-grid">
      ${list.map(renderExerciseCard).join('')}
    </div>
  `;
}

function renderPhoneTab(tabMeta) {
  const { badCases, bestCase } = PHONE_COMPARISON;
  return `
    <section class="section-hero">
      <div>
        <h1 class="section-title">${tabMeta.fullTitle}</h1>
        <p class="section-subtitle">${tabMeta.subtitle}</p>
      </div>
    </section>
    ${renderLegend()}

    <div class="ox-section-label bad">피해야 할 최악의 자세 (X)</div>
    <div class="cards-grid">
      ${badCases
        .map(
          (item) => `
        <article class="compare-card is-bad">
          <div class="compare-card-head">
            <span class="ox-badge bad">${item.badge}</span>
            <h2 class="card-title">${item.title}</h2>
          </div>
          ${renderStageHtml(item.id, item.animationKey, item.title, 'is-danger')}
          <div class="card-body">
            <ul class="compare-list is-bad">
              ${item.warnings.map((w) => `<li>${w}</li>`).join('')}
            </ul>
          </div>
        </article>`
        )
        .join('')}
    </div>

    <div class="ox-section-label good" style="margin-top: 26px;">그나마 최선의 자세 (O)</div>
    <div class="ox-section-label good" style="margin-top: 26px;">③ 안장 높이 체크</div>
    <article class="compare-card is-good single-wide" style="margin-top: 0;">
      <div class="compare-card-head">
        <span class="ox-badge good">${bestCase.badge}</span>
        <h2 class="card-title">${bestCase.title}</h2>
      </div>
      <div class="compare-body-split">
        ${renderStageHtml(bestCase.id, bestCase.animationKey, bestCase.title, 'is-good')}
        <div style="display:flex; flex-direction:column; gap:12px;">
          <ul class="compare-list is-good">
            ${bestCase.checklist
              .map((c) => `<li><strong>${c.title}</strong>${c.desc}</li>`)
              .join('')}
          </ul>
          <div class="best-tip-banner">💡 ${bestCase.tip}</div>
        </div>
      </div>
    </article>

    <div class="break-alarm-card" id="break-alarm-card">
      <div class="alarm-info">
        <h3>${iconSvg('bell', 18)} 20분 휴식 알람 타이머</h3>
        <p>스마트폰을 보기 전에 눌러 두세요. 20분이 지나면 부드러운 차임벨로 목·눈 휴식을 알려 드립니다.</p>
      </div>
      <div class="alarm-right">
        <div class="alarm-clock" id="alarm-clock">${formatMMSS(breakAlarm.remaining)}</div>
        <button type="button" class="btn-primary" style="flex:0 0 auto;" id="alarm-toggle-btn">
          ${breakAlarm.running ? `${iconSvg('pause', 16)} 일시정지` : `${iconSvg('play', 16)} 20분 시작`}
        </button>
        <button type="button" class="btn-secondary" id="alarm-reset-btn">
          ${iconSvg('reset', 16)} 리셋
        </button>
      </div>
      <div class="alarm-status-msg ${breakAlarm.alertShown ? 'is-visible' : ''}" id="alarm-status-msg">
        🔔 20분이 지났어요! 스마트폰을 내려놓고 턱 당기기(Chin Tuck)와 먼 곳 바라보기로 목과 눈을 쉬어 주세요.
      </div>
    </div>
  `;
}

function renderBikeTab(tabMeta) {
  const { badCase, goodCase, consoleBadCase, consoleGoodCase, saddleCheck } = BIKE_COMPARISON;
  return `
    <section class="section-hero">
      <div>
        <h1 class="section-title">${tabMeta.fullTitle}</h1>
        <p class="section-subtitle">${tabMeta.subtitle}</p>
      </div>
    </section>
    ${renderLegend()}

    <div class="ox-section-label good">① 2층 침대 · 외부 거치대 높이 비교 (O vs X)</div>
    <div class="cards-grid">
      <article class="compare-card is-bad">
        <div class="compare-card-head">
          <span class="ox-badge bad">${badCase.badge}</span>
          <h2 class="card-title">${badCase.title}</h2>
        </div>
        ${renderStageHtml(badCase.id, badCase.animationKey, badCase.title, 'is-danger')}
        <div class="card-body">
          <ul class="compare-list is-bad">
            ${badCase.warnings.map((w) => `<li>${w}</li>`).join('')}
          </ul>
        </div>
      </article>

      <article class="compare-card is-good">
        <div class="compare-card-head">
          <span class="ox-badge good">${goodCase.badge}</span>
          <h2 class="card-title">${goodCase.title}</h2>
        </div>
        ${renderStageHtml(goodCase.id, goodCase.animationKey, goodCase.title, 'is-good')}
        <div class="card-body">
          <ul class="compare-list is-good">
            ${goodCase.checklist
              .map((c) => `<li><strong>${c.title}</strong>${c.desc}</li>`)
              .join('')}
          </ul>
        </div>
      </article>
    </div>

    <div class="ox-section-label good" style="margin-top: 26px;">② 실내자전거 자체 계기판(디스플레이) 위에 올려둘 때 (O vs X)</div>
    <div class="cards-grid">
      <article class="compare-card is-bad">
        <div class="compare-card-head">
          <span class="ox-badge bad">${consoleBadCase.badge}</span>
          <h2 class="card-title">${consoleBadCase.title}</h2>
        </div>
        ${renderStageHtml(consoleBadCase.id, consoleBadCase.animationKey, consoleBadCase.title, 'is-danger')}
        <div class="card-body">
          <ul class="compare-list is-bad">
            ${consoleBadCase.warnings.map((w) => `<li>${w}</li>`).join('')}
          </ul>
        </div>
      </article>

      <article class="compare-card is-good">
        <div class="compare-card-head">
          <span class="ox-badge good">${consoleGoodCase.badge}</span>
          <h2 class="card-title">${consoleGoodCase.title}</h2>
        </div>
        ${renderStageHtml(consoleGoodCase.id, consoleGoodCase.animationKey, consoleGoodCase.title, 'is-good')}
        <div class="card-body">
          <ul class="compare-list is-good">
            ${consoleGoodCase.checklist
              .map((c) => `<li><strong>${c.title}</strong>${c.desc}</li>`)
              .join('')}
          </ul>
        </div>
      </article>
    </div>

    <div class="ox-section-label good" style="margin-top: 26px;">③ 안장 높이 체크</div>
    <article class="compare-card is-good single-wide" style="margin-top: 0;">
      <div class="compare-card-head">
        <span class="ox-badge good">${saddleCheck.badge}</span>
        <h2 class="card-title">${saddleCheck.title}</h2>
      </div>
      <div class="compare-body-split">
        ${renderStageHtml(saddleCheck.id, saddleCheck.animationKey, saddleCheck.title, 'is-good')}
        <div>
          <p style="margin:0 0 10px; font-size:0.92rem; color:var(--text-muted);">
            실내자전거는 안장 높이만 맞아도 무릎과 허리 통증이 크게 줄어듭니다. 페달을 <strong>가장 아래(6시 방향)</strong>로 내린 상태에서 무릎 각도를 확인하세요.
          </p>
          <div class="saddle-grid" style="grid-template-columns:1fr;">
            ${saddleCheck.guides
              .map(
                (g) => `
              <div class="saddle-chip is-${g.status}">
                <strong>${g.status === 'good' ? '⭕' : '⚠️'} ${g.label}</strong>
                <span>${g.desc}</span>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </div>
    </article>
  `;
}

function updateBreakAlarmDom() {
  const clock = document.getElementById('alarm-clock');
  const toggleBtn = document.getElementById('alarm-toggle-btn');
  const msg = document.getElementById('alarm-status-msg');
  if (clock) clock.textContent = formatMMSS(breakAlarm.remaining);
  if (toggleBtn) {
    toggleBtn.innerHTML = breakAlarm.running
      ? `${iconSvg('pause', 16)} 일시정지`
      : `${iconSvg('play', 16)} ${breakAlarm.remaining === BREAK_SECONDS ? '20분 시작' : '계속'}`;
  }
  if (msg) {
    msg.classList.toggle('is-visible', breakAlarm.alertShown);
  }
}

function toggleBreakAlarm() {
  if (breakAlarm.running) {
    clearInterval(breakAlarm.intervalId);
    breakAlarm.intervalId = null;
    breakAlarm.running = false;
    updateBreakAlarmDom();
    return;
  }
  if (breakAlarm.remaining <= 0) {
    breakAlarm.remaining = BREAK_SECONDS;
  }
  breakAlarm.alertShown = false;
  breakAlarm.running = true;
  playStartBeep();
  updateBreakAlarmDom();

  breakAlarm.intervalId = setInterval(() => {
    breakAlarm.remaining -= 1;
    if (breakAlarm.remaining <= 0) {
      clearInterval(breakAlarm.intervalId);
      breakAlarm.intervalId = null;
      breakAlarm.remaining = 0;
      breakAlarm.running = false;
      breakAlarm.alertShown = true;
      playBreakAlarm();
      if (navigator.vibrate) navigator.vibrate([200, 120, 200]);
    }
    updateBreakAlarmDom();
  }, 1000);
}

function resetBreakAlarm() {
  if (breakAlarm.intervalId) {
    clearInterval(breakAlarm.intervalId);
    breakAlarm.intervalId = null;
  }
  breakAlarm.running = false;
  breakAlarm.remaining = BREAK_SECONDS;
  breakAlarm.alertShown = false;
  updateBreakAlarmDom();
}

function bindStage(id, animationKey) {
  const videoEl = document.querySelector(`[data-video="${id}"]`);
  const barEl = document.querySelector(`[data-bar="${id}"]`);
  const phaseEl = document.querySelector(`[data-phase="${id}"]`);
  if (videoEl) registerStage(id, animationKey, { videoEl, barEl, phaseEl });
}

function renderApp() {
  stopAllExerciseTimers();
  clearStages();

  const tabMeta = TABS.find((t) => t.id === state.tab) || TABS[0];
  let mainHtml = '';
  if (state.tab === 'neck') mainHtml = renderExerciseTab(tabMeta, NECK_EXERCISES);
  else if (state.tab === 'back') mainHtml = renderExerciseTab(tabMeta, BACK_EXERCISES);
  else if (state.tab === 'phone') mainHtml = renderPhoneTab(tabMeta);
  else if (state.tab === 'bike') mainHtml = renderBikeTab(tabMeta);

  const root = document.getElementById('app');
  root.innerHTML = `
    <header class="app-header">
      <div class="header-inner">
        <div class="brand">
          <div class="brand-mark">${iconSvg('spine', 22)}</div>
          <div class="brand-text">
            <p class="brand-title">내 목·허리 자세 교정 가이드</p>
            <p class="brand-sub">스튜디오 실사 루프 동영상 · 타이머 · 오프라인 지원</p>
          </div>
        </div>
        <div class="header-actions">
          <button type="button" class="icon-btn ${state.muted ? '' : 'is-active'}" id="btn-mute" title="타이머 비프음 켜기/끄기" aria-label="음소거 토글">
            ${iconSvg(state.muted ? 'soundOff' : 'soundOn', 17)}
            <span class="btn-label">${state.muted ? '음소거' : '소리'}</span>
          </button>
          <button type="button" class="icon-btn ${state.fontSize === 'large' ? 'is-active' : ''}" id="btn-font" title="글씨 크기 조절" aria-label="글씨 크기 토글">
            ${state.fontSize === 'large' ? 'A+' : 'A'}
          </button>
          <button type="button" class="icon-btn" id="btn-theme" title="다크/라이트 모드 전환" aria-label="테마 전환">
            ${iconSvg(state.theme === 'dark' ? 'sun' : 'moon', 17)}
          </button>
        </div>
      </div>
    </header>

    <div class="desktop-tabs-wrap">
      <nav class="desktop-tabs" aria-label="주요 메뉴">
        ${TABS.map(
          (t) => `
          <button type="button" class="tab-btn ${state.tab === t.id ? 'is-active' : ''}" data-tab="${t.id}">
            ${iconSvg(t.icon, 18)}
            <span>${t.label}</span>
          </button>`
        ).join('')}
      </nav>
    </div>

    <main class="main-content">${mainHtml}</main>

    <footer class="app-footer">
      ※ 본 가이드는 일반적인 자세 교정 및 스트레칭 참고용입니다. 급성 디스크 파열, 팔·다리 저림, 어지럼증, 심한 통증이 있다면 즉시 중단하고 전문의와 상담하세요.
    </footer>

    <nav class="mobile-bottom-nav" aria-label="하단 메뉴">
      ${TABS.map(
        (t) => `
        <button type="button" class="bottom-tab-btn ${state.tab === t.id ? 'is-active' : ''}" data-tab="${t.id}">
          ${iconSvg(t.icon, 20)}
          <span>${t.shortLabel}</span>
        </button>`
      ).join('')}
    </nav>
  `;

  // Register SVG animation stages
  if (state.tab === 'neck') {
    NECK_EXERCISES.forEach((ex) => {
      bindStage(ex.id, ex.animationKey);
      updateTimerDom(ex);
    });
  } else if (state.tab === 'back') {
    BACK_EXERCISES.forEach((ex) => {
      bindStage(ex.id, ex.animationKey);
      updateTimerDom(ex);
    });
  } else if (state.tab === 'phone') {
    PHONE_COMPARISON.badCases.forEach((c) => bindStage(c.id, c.animationKey));
    bindStage(PHONE_COMPARISON.bestCase.id, PHONE_COMPARISON.bestCase.animationKey);
    updateBreakAlarmDom();
  } else if (state.tab === 'bike') {
    bindStage(BIKE_COMPARISON.badCase.id, BIKE_COMPARISON.badCase.animationKey);
    bindStage(BIKE_COMPARISON.goodCase.id, BIKE_COMPARISON.goodCase.animationKey);
    bindStage(BIKE_COMPARISON.consoleBadCase.id, BIKE_COMPARISON.consoleBadCase.animationKey);
    bindStage(BIKE_COMPARISON.consoleGoodCase.id, BIKE_COMPARISON.consoleGoodCase.animationKey);
    bindStage(BIKE_COMPARISON.saddleCheck.id, BIKE_COMPARISON.saddleCheck.animationKey);
  }

  wireEvents();
}

function wireEvents() {
  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('data-tab');
      if (next && next !== state.tab) {
        state.tab = next;
        renderApp();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });

  document.getElementById('btn-theme')?.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem(STORAGE_THEME, state.theme);
    renderApp();
  });

  document.getElementById('btn-font')?.addEventListener('click', () => {
    state.fontSize = state.fontSize === 'large' ? 'normal' : 'large';
    document.documentElement.setAttribute('data-font', state.fontSize);
    localStorage.setItem(STORAGE_FONT, state.fontSize);
    renderApp();
  });

  document.getElementById('btn-mute')?.addEventListener('click', () => {
    state.muted = !isMuted();
    setMuted(state.muted);
    localStorage.setItem(STORAGE_MUTE, state.muted ? '1' : '0');
    const btn = document.getElementById('btn-mute');
    if (btn) {
      btn.classList.toggle('is-active', !state.muted);
      btn.innerHTML = `${iconSvg(state.muted ? 'soundOff' : 'soundOn', 17)}<span class="btn-label">${state.muted ? '음소거' : '소리'}</span>`;
    }
  });

  document.querySelectorAll('[data-action="toggle-play"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const stage = btn.getAttribute('data-stage');
      const playing = toggleStagePlay(stage);
      btn.classList.toggle('is-active', playing);
      btn.innerHTML = playing ? `${iconSvg('pause', 14)} 일시정지` : `${iconSvg('play', 14)} 재생`;
    });
  });

  document.querySelectorAll('[data-action="toggle-speed"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const stage = btn.getAttribute('data-stage');
      const speed = toggleStageSpeed(stage);
      btn.classList.toggle('is-active', speed === 0.5);
      btn.textContent = `${speed}x 속도`;
    });
  });

  const allExercises = [...NECK_EXERCISES, ...BACK_EXERCISES];
  document.querySelectorAll('[data-timer-start]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ex = allExercises.find((e) => e.id === btn.getAttribute('data-timer-start'));
      if (ex) toggleExerciseTimer(ex);
    });
  });

  document.querySelectorAll('[data-timer-reset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ex = allExercises.find((e) => e.id === btn.getAttribute('data-timer-reset'));
      if (ex) resetExerciseTimer(ex);
    });
  });

  document.getElementById('alarm-toggle-btn')?.addEventListener('click', toggleBreakAlarm);
  document.getElementById('alarm-reset-btn')?.addEventListener('click', resetBreakAlarm);
}

renderApp();
