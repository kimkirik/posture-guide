import {
  renderChinTuck,
  renderWSqueeze,
  renderDoorwayChest,
  renderNeckSide,
  renderTowelThoracic,
} from './neckAnimations.js';
import {
  renderMcKenzie,
  renderDeadBug,
  renderBirdDog,
  renderCatCow,
  renderRest9090,
} from './backAnimations.js';
import {
  renderPhoneBadHigh,
  renderPhoneBadSide,
  renderPhoneGood,
  renderBikeBad,
  renderBikeGood,
  renderBikeConsoleBad,
  renderBikeConsoleGood,
  renderBikeSaddle,
} from './postureAnimations.js';

export const ANIMATION_MAP = {
  'chin-tuck': renderChinTuck,
  'w-squeeze': renderWSqueeze,
  'doorway-chest': renderDoorwayChest,
  'neck-side': renderNeckSide,
  'towel-thoracic': renderTowelThoracic,
  mckenzie: renderMcKenzie,
  'dead-bug': renderDeadBug,
  'bird-dog': renderBirdDog,
  'cat-cow': renderCatCow,
  'rest-9090': renderRest9090,
  'phone-bad-high': renderPhoneBadHigh,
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

export function registerStage(id, animationKey, svgEl, phaseEl) {
  controllers.set(id, {
    id,
    animationKey,
    svgEl,
    phaseEl,
    elapsed: 0.4,
    playing: true,
    speed: 1,
  });
  drawSingle(controllers.get(id));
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

function drawSingle(c) {
  const renderer = ANIMATION_MAP[c.animationKey];
  if (!renderer || !c.svgEl) return;
  const { svg, phase } = renderer(c.elapsed);
  c.svgEl.innerHTML = svg;
  if (c.phaseEl && c.phaseEl.textContent !== phase) {
    c.phaseEl.textContent = phase;
  }
}

function tick(now) {
  const dt = lastFrame ? Math.min(0.05, (now - lastFrame) / 1000) : 0.016;
  lastFrame = now;

  controllers.forEach((c) => {
    if (c.playing) {
      c.elapsed += dt * c.speed;
      drawSingle(c);
    }
  });

  rafId = requestAnimationFrame(tick);
}

function startLoop() {
  if (rafId !== null) return;
  lastFrame = 0;
  rafId = requestAnimationFrame(tick);
}
