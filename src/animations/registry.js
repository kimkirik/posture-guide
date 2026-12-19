import {
  renderPhoneBadSide,
  renderPhoneGood,
  renderBikeBad,
  renderBikeGood,
  renderBikeConsoleBad,
  renderBikeConsoleGood,
  renderBikeSaddle,
} from './postureAnimations.js';

const PHOTO_STAGE_META = {
  'chin-tuck': {
    kind: 'hold',
    period: 6.2,
    phases: ['준비 · 시선 정면', '턱 수평 뒤로 당기기', '귀·어깨 정렬 유지', '천천히 힘 빼기'],
  },
  'w-squeeze': {
    kind: 'hold',
    period: 6.2,
    phases: ['준비 · 가슴 열기', 'W자로 팔 당기기', '날개뼈 모아 유지', '부드럽게 복귀'],
  },
  'doorway-chest': {
    kind: 'hold',
    period: 6.6,
    phases: ['문틀에 팔 대기', '몸통 앞으로 이동', '앞가슴 이완 유지', '천천히 돌아오기'],
  },
  'neck-side': {
    kind: 'flow',
    period: 7.4,
    phases: ['정면 · 어깨 내림', '고개 무게로 기울임', '목 옆면 호흡 이완', '반대쪽 부드럽게'],
  },
  'towel-thoracic': {
    kind: 'hold',
    period: 7.0,
    phases: ['목 C커브 수건 지지', '양팔 열어 가슴 펴기', '깊은 복식 호흡 유지', '편안히 이완'],
  },
  mckenzie: {
    kind: 'hold',
    period: 6.8,
    phases: ['엎드려 팔꿈치 지지', '상체 부드럽게 들기', '허리 힘 빼고 유지', '호흡하며 편안히'],
  },
  'dead-bug': {
    kind: 'hold',
    period: 6.4,
    phases: ['허리 바닥 밀착', '반대 팔·다리 뻗기', '코어 힘주어 유지', '천천히 제자리'],
  },
  'bird-dog': {
    kind: 'hold',
    period: 6.4,
    phases: ['네 발 기기 정렬', '팔·다리 수평 뻗기', '머리~발끝 일직선 유지', '균형 잡으며 복귀'],
  },
  'cat-cow': {
    kind: 'flow',
    period: 6.4,
    phases: ['들이마시며 가슴 열기', '척추 부드럽게 펴기', '내쉬며 등 둥글게 말기', '고양이 자세 이완'],
  },
  'rest-9090': {
    kind: 'flow',
    period: 5.8,
    phases: ['90°/90° 다리 올림', '코로 깊게 들이마시기', '허리 바닥 밀착 감압', '입으로 길게 내쉬기'],
  },
  'phone-bad-high': {
    kind: 'bad',
    period: 5.0,
    phases: ['높은 베개 + 목 꺾임 (X)', '경추 과굴곡 주의!'],
  },
};

export const PHOTO_KEYS = new Set(Object.keys(PHOTO_STAGE_META));

export const SVG_RENDERERS = {
  'phone-bad-side': renderPhoneBadSide,
  'phone-good': renderPhoneGood,
  'bike-bad': renderBikeBad,
  'bike-good': renderBikeGood,
  'bike-console-bad': renderBikeConsoleBad,
  'bike-console-good': renderBikeConsoleGood,
  'bike-saddle': renderBikeSaddle,
};

let rafId = null;
let lastFrame = 0;
const controllers = new Map();

export function clearStages() {
  controllers.clear();
}

export function hasPhotoStage(animationKey) {
  return PHOTO_KEYS.has(animationKey);
}

export function getPhotoSrc(animationKey) {
  return `./photos/${animationKey}.jpg`;
}

export function registerStage(id, animationKey, stageRefs) {
  const isPhoto = hasPhotoStage(animationKey);
  const meta = PHOTO_STAGE_META[animationKey] || {
    kind: 'flow',
    period: 5.6,
    phases: [],
  };
  const controller = {
    id,
    animationKey,
    isPhoto,
    meta,
    photoEl: stageRefs.photoEl || null,
    svgEl: stageRefs.svgEl || null,
    barEl: stageRefs.barEl || null,
    phaseEl: stageRefs.phaseEl || null,
    elapsed: 0.25,
    playing: true,
    speed: 1,
  };
  controllers.set(id, controller);
  updateStageVisual(controller);
  startLoop();
}

export function toggleStagePlay(id) {
  const c = controllers.get(id);
  if (!c) return true;
  c.playing = !c.playing;
  return c.playing;
}

export function toggleStageSpeed(id) {
  const c = controllers.get(id);
  if (!c) return 1;
  c.speed = c.speed === 1 ? 0.5 : 1;
  return c.speed;
}

function updateStageVisual(c) {
  const { period, phases, kind } = c.meta;
  const u = (((c.elapsed % period) + period) % period) / period;

  if (c.isPhoto) {
    const breathWave = 0.5 - 0.5 * Math.cos(u * Math.PI * 2);
    const scale = kind === 'bad' ? 1 + breathWave * 0.022 : 1 + breathWave * 0.042;
    if (c.photoEl) {
      c.photoEl.style.transform = `scale(${scale.toFixed(4)})`;
    }
    if (c.phaseEl && phases.length > 0) {
      let idx = 0;
      if (phases.length === 4) {
        if (u < 0.2) idx = 0;
        else if (u < 0.45) idx = 1;
        else if (u < 0.78) idx = 2;
        else idx = 3;
      } else if (phases.length === 2) {
        idx = u < 0.58 ? 0 : 1;
      }
      const label = phases[idx];
      if (c.phaseEl.textContent !== label) {
        c.phaseEl.textContent = label;
      }
    }
  } else {
    const renderer = SVG_RENDERERS[c.animationKey];
    if (renderer && c.svgEl) {
      const { svg, phase } = renderer(c.elapsed);
      c.svgEl.innerHTML = svg;
      if (c.phaseEl && c.phaseEl.textContent !== phase) {
        c.phaseEl.textContent = phase;
      }
    }
  }

  if (c.barEl) {
    c.barEl.style.width = `${(u * 100).toFixed(1)}%`;
  }
}

function tick(now) {
  const dt = lastFrame ? Math.min(0.05, (now - lastFrame) / 1000) : 0.016;
  lastFrame = now;

  controllers.forEach((c) => {
    if (c.playing) {
      c.elapsed += dt * c.speed;
      updateStageVisual(c);
    }
  });

  rafId = requestAnimationFrame(tick);
}

function startLoop() {
  if (rafId !== null) return;
  lastFrame = 0;
  rafId = requestAnimationFrame(tick);
}
