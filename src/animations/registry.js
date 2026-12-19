const VIDEO_STAGE_META = {
  'chin-tuck': ['준비 · 시선 정면', '턱 수평 뒤로 당기기', '귀·어깨 정렬 유지', '천천히 힘 빼기'],
  'w-squeeze': ['준비 · 가슴 열기', 'W자로 팔 당기기', '날개뼈 모아 유지', '부드럽게 복귀'],
  'doorway-chest': ['문틀에 팔 대기', '몸통 앞으로 이동', '앞가슴 이완 유지', '천천히 돌아오기'],
  'neck-side': ['정면 · 어깨 내림', '고개 무게로 기울임', '목 옆면 호흡 이완', '반대쪽 부드럽게'],
  'towel-thoracic': ['목 C커브 수건 지지', '양팔 열어 가슴 펴기', '깊은 복식 호흡 유지', '편안히 이완'],
  mckenzie: ['엎드려 팔꿈치 지지', '상체 부드럽게 들기', '허리 힘 빼고 유지', '호흡하며 편안히'],
  'dead-bug': ['허리 바닥 밀착', '반대 팔·다리 뻗기', '코어 힘주어 유지', '천천히 제자리'],
  'bird-dog': ['네 발 기기 정렬', '팔·다리 수평 뻗기', '머리~발끝 일직선 유지', '균형 잡으며 복귀'],
  'cat-cow': ['들이마시며 가슴 열기', '척추 부드럽게 펴기', '내쉬며 등 둥글게 말기', '고양이 자세 이완'],
  'rest-9090': ['90°/90° 다리 올림', '코로 깊게 들이마시기', '허리 바닥 밀착 감압', '입으로 길게 내쉬기'],
  'phone-good': ['낮은 목 베개 · 팔꿈치 쿠션', '시선 수직 위 스마트폰 (O)'],
  'bike-good': ['눈높이 -10~15° 거치대', '허리 중립 · 어깨 힘 빼기 (O)'],
  'bike-console-good': ['상체 꼿꼿이 · 턱 살짝 당김', '시선만 아래로 · 핸들 체중 금지 (O)'],
  'bike-saddle': ['페달 최하단(6시) 무릎 15~20°', '적정 안장 높이 확인 (O)'],
};

export const VIDEO_KEYS = new Set(Object.keys(VIDEO_STAGE_META));

let rafId = null;
const controllers = new Map();

export function clearStages() {
  controllers.forEach((c) => {
    if (c.videoEl) {
      c.videoEl.pause();
    }
  });
  controllers.clear();
}

export function isVideoStage(animationKey) {
  return VIDEO_KEYS.has(animationKey);
}

export function getVideoSrc(animationKey) {
  return `./videos/${animationKey}.mp4?v=2`;
}

export function getPhotoSrc(animationKey) {
  return `./photos/${animationKey}.jpg?v=2`;
}

export function registerStage(id, animationKey, stageRefs) {
  const phases = VIDEO_STAGE_META[animationKey] || ['동작 시연 중'];
  const videoEl = stageRefs.videoEl || null;
  const controller = {
    id,
    animationKey,
    phases,
    videoEl,
    barEl: stageRefs.barEl || null,
    phaseEl: stageRefs.phaseEl || null,
    playing: true,
    speed: 1,
  };
  controllers.set(id, controller);

  if (videoEl) {
    videoEl.muted = true;
    videoEl.loop = true;
    videoEl.playsInline = true;
    videoEl.playbackRate = 1;
    videoEl.play().catch(() => {});
  }

  updateVideoProgress(controller);
  startLoop();
}

export function toggleStagePlay(id) {
  const c = controllers.get(id);
  if (!c || !c.videoEl) return true;
  if (c.videoEl.paused) {
    c.playing = true;
    c.videoEl.play().catch(() => {});
  } else {
    c.playing = false;
    c.videoEl.pause();
  }
  return c.playing;
}

export function toggleStageSpeed(id) {
  const c = controllers.get(id);
  if (!c || !c.videoEl) return 1;
  c.speed = c.speed === 1 ? 0.5 : 1;
  c.videoEl.playbackRate = c.speed;
  return c.speed;
}

function updateVideoProgress(c) {
  if (!c.videoEl) return;
  const dur = c.videoEl.duration;
  const u = dur && Number.isFinite(dur) && dur > 0 ? Math.min(1, Math.max(0, c.videoEl.currentTime / dur)) : 0;

  if (c.barEl) {
    c.barEl.style.width = `${(u * 100).toFixed(1)}%`;
  }
  if (c.phaseEl && c.phases.length > 0) {
    let idx = 0;
    if (c.phases.length === 4) {
      if (u < 0.2) idx = 0;
      else if (u < 0.45) idx = 1;
      else if (u < 0.78) idx = 2;
      else idx = 3;
    } else if (c.phases.length === 2) {
      idx = u < 0.55 ? 0 : 1;
    }
    const label = c.phases[idx];
    if (c.phaseEl.textContent !== label) {
      c.phaseEl.textContent = label;
    }
  }
}

function tick() {
  controllers.forEach((c) => {
    updateVideoProgress(c);
  });
  rafId = requestAnimationFrame(tick);
}

function startLoop() {
  if (rafId !== null) return;
  rafId = requestAnimationFrame(tick);
}
