let audioCtx = null;
let muted = false;

function ensureContext() {
  if (!audioCtx && typeof window !== 'undefined') {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isMuted() {
  return muted;
}

export function setMuted(val) {
  muted = Boolean(val);
  return muted;
}

function playTone(freq, duration = 0.14, gainPeak = 0.08, delay = 0, type = 'sine') {
  if (muted) return;
  const ctx = ensureContext();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playStartBeep() {
  playTone(523.25, 0.16, 0.08, 0, 'sine'); // C5
  playTone(659.25, 0.2, 0.07, 0.12, 'sine'); // E5
}

export function playTickBeep() {
  playTone(587.33, 0.09, 0.055, 0, 'triangle'); // D5 gentle pip
}

export function playSetComplete() {
  playTone(523.25, 0.15, 0.07, 0, 'sine');
  playTone(659.25, 0.15, 0.07, 0.12, 'sine');
  playTone(783.99, 0.28, 0.08, 0.24, 'sine'); // G5
}

export function playAllComplete() {
  playTone(523.25, 0.16, 0.07, 0, 'sine');
  playTone(659.25, 0.16, 0.07, 0.13, 'sine');
  playTone(783.99, 0.16, 0.07, 0.26, 'sine');
  playTone(1046.5, 0.42, 0.09, 0.4, 'sine'); // C6
}

export function playBreakAlarm() {
  // 부드러운 20분 휴식 차임벨
  playTone(659.25, 0.35, 0.09, 0, 'sine');
  playTone(523.25, 0.35, 0.08, 0.28, 'sine');
  playTone(659.25, 0.35, 0.09, 0.65, 'sine');
  playTone(783.99, 0.55, 0.1, 0.95, 'sine');
}
