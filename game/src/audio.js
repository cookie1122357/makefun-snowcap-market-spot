// Tiny synthesized sound effects (WebAudio, no audio files).
let ctx = null;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = "sine", gain = 0.12) {
  const ac = ensure();
  if (!ac) return;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const t = ac.currentTime + at;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export const sfx = {
  found() { tone(880, 0, 0.16); tone(1318, 0.09, 0.22); },
  wrong() { tone(196, 0, 0.2, "triangle", 0.1); },
  hint() { tone(1568, 0, 0.14); tone(1568, 0.18, 0.14); },
  win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.32)); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.3, "triangle")); },
};
