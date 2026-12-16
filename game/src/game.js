// Snowcap Market — spot-the-difference game logic.
// Two canvases show the same winter market; the right one has the level's
// differences switched on. Click a difference on either picture to ring it.
import { DIFFS, LEVELS, SCENE_W, SCENE_H } from "./levels.js";
import { drawScene } from "./scene.js";
import { sfx } from "./audio.js";

const left = document.getElementById("left");
const right = document.getElementById("right");
const counterEl = document.getElementById("counter");
const timerEl = document.getElementById("timer");
const scoreEl = document.getElementById("score");
const messageEl = document.getElementById("message");
const dotsEl = document.getElementById("dots");
const overlayEl = document.getElementById("overlay");
const overlayTitle = document.getElementById("overlay-title");
const overlayText = document.getElementById("overlay-text");
const hintBtn = document.getElementById("hint");
const restartBtn = document.getElementById("restart");
const nextBtn = document.getElementById("next");
const levelBtns = [...document.querySelectorAll("[data-level]")];

const state = {
  level: 0,
  found: new Set(),
  hints: 3,
  mistakes: 0,
  score: 0,
  secondsLeft: LEVELS[0].seconds,
  playing: false,
  hintId: null,
  hintUntil: 0,
  flashes: [], // {x, y, ok, until}
  startedAt: 0,
};
let timerId = null;
let rafId = null;

function level() { return LEVELS[state.level]; }
function remaining() { return level().diffs.length - state.found.size; }

function paint(canvas, changed) {
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, SCENE_W, SCENE_H);
  drawScene(ctx, changed);
  // rings on found differences, on both pictures
  for (const id of state.found) {
    const d = DIFFS[id];
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r * 0.82, 0, Math.PI * 2);
    ctx.lineWidth = 5;
    ctx.strokeStyle = "#2ee66b";
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r * 0.82 + 5, 0, Math.PI * 2);
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(255,255,255,0.9)";
    ctx.stroke();
    // tick badge
    ctx.beginPath();
    ctx.arc(d.x + d.r * 0.62, d.y - d.r * 0.62, 11, 0, Math.PI * 2);
    ctx.fillStyle = "#1faa4d";
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(d.x + d.r * 0.62 - 5, d.y - d.r * 0.62);
    ctx.lineTo(d.x + d.r * 0.62 - 1, d.y - d.r * 0.62 + 4);
    ctx.lineTo(d.x + d.r * 0.62 + 6, d.y - d.r * 0.62 - 4);
    ctx.stroke();
  }
  const now = performance.now();
  if (state.hintId && now < state.hintUntil) {
    const d = DIFFS[state.hintId];
    const pulse = d.r * (0.95 + 0.18 * Math.sin(now / 130));
    ctx.beginPath();
    ctx.arc(d.x, d.y, pulse, 0, Math.PI * 2);
    ctx.lineWidth = 5;
    ctx.setLineDash([10, 7]);
    ctx.strokeStyle = "#ffd66e";
    ctx.stroke();
    ctx.setLineDash([]);
  }
  for (const f of state.flashes) {
    if (now > f.until) continue;
    ctx.beginPath();
    ctx.arc(f.x, f.y, 20, 0, Math.PI * 2);
    ctx.lineWidth = 4;
    ctx.strokeStyle = f.ok ? "#2ee66b" : "#ff4757";
    ctx.stroke();
    if (!f.ok) {
      ctx.beginPath();
      ctx.moveTo(f.x - 9, f.y - 9); ctx.lineTo(f.x + 9, f.y + 9);
      ctx.moveTo(f.x + 9, f.y - 9); ctx.lineTo(f.x - 9, f.y + 9);
      ctx.stroke();
    }
  }
}

function render() {
  paint(left, new Set());
  paint(right, new Set(level().diffs));
  counterEl.textContent = `Found ${state.found.size}/${level().diffs.length} · ${remaining()} to go`;
  const m = Math.floor(Math.max(0, state.secondsLeft) / 60);
  const s = Math.max(0, state.secondsLeft) % 60;
  timerEl.textContent = `${m}:${String(s).padStart(2, "0")}`;
  timerEl.classList.toggle("urgent", state.secondsLeft <= 30 && state.playing);
  scoreEl.textContent = `Score ${state.score}`;
  hintBtn.textContent = `Hint (${state.hints})`;
  hintBtn.disabled = !state.playing || state.hints <= 0 || remaining() === 0;
  dotsEl.innerHTML = level().diffs
    .map((id) => `<span class="dot${state.found.has(id) ? " on" : ""}"></span>`)
    .join("");
  levelBtns.forEach((b, i) => b.classList.toggle("active", i === state.level));
}

function say(text) { messageEl.textContent = text; }

function animate() {
  render();
  const now = performance.now();
  state.flashes = state.flashes.filter((f) => now < f.until);
  if ((state.hintId && now < state.hintUntil) || state.flashes.length) {
    rafId = requestAnimationFrame(animate);
  } else {
    state.hintId = null;
    rafId = null;
    render();
  }
}
function kickAnimation() {
  if (!rafId) rafId = requestAnimationFrame(animate);
}

function endGame(won) {
  state.playing = false;
  clearInterval(timerId);
  if (won) {
    const bonus = state.secondsLeft * 5;
    state.score += bonus;
    sfx.win();
    overlayTitle.textContent = state.level === LEVELS.length - 1 ? "🏆 Market Master!" : "🎉 Level clear!";
    overlayText.textContent =
      `All ${level().diffs.length} differences found with ${state.secondsLeft}s to spare ` +
      `(time bonus +${bonus}). Score ${state.score}, mistakes ${state.mistakes}.`;
    nextBtn.textContent = state.level === LEVELS.length - 1 ? "Play again" : "Next level →";
  } else {
    sfx.lose();
    overlayTitle.textContent = "❄️ The market closed…";
    overlayText.textContent =
      `${remaining()} difference${remaining() === 1 ? "" : "s"} still hiding in the snow. ` +
      `Score ${state.score}. Wrap up warm and try again!`;
    nextBtn.textContent = "Try again";
  }
  overlayEl.classList.add("show");
  render();
}

function startLevel(index, keepScore = false) {
  state.level = index;
  state.found = new Set();
  state.hints = 3;
  state.mistakes = 0;
  if (!keepScore) state.score = 0;
  state.secondsLeft = level().seconds;
  state.playing = true;
  state.hintId = null;
  state.flashes = [];
  state.startedAt = Date.now();
  overlayEl.classList.remove("show");
  say(`Level ${index + 1} · ${level().name} — find ${level().diffs.length} differences!`);
  clearInterval(timerId);
  timerId = setInterval(() => {
    if (!state.playing) return;
    state.secondsLeft -= 1;
    if (state.secondsLeft <= 0) {
      state.secondsLeft = 0;
      render();
      endGame(false);
      return;
    }
    render();
  }, 1000);
  render();
}

function onPictureClick(event) {
  if (!state.playing) return;
  const rect = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - rect.left) * (SCENE_W / rect.width);
  const y = (event.clientY - rect.top) * (SCENE_H / rect.height);
  let best = null;
  let bestDist = Infinity;
  for (const id of level().diffs) {
    if (state.found.has(id)) continue;
    const d = DIFFS[id];
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) { best = id; bestDist = dist; }
  }
  if (best) {
    state.found.add(best);
    // streak bonus: a find within 8 seconds of the last one pays extra
    const nowMs = Date.now();
    const streak = state.lastFoundAt && nowMs - state.lastFoundAt < 8000;
    state.lastFoundAt = nowMs;
    state.score += streak ? 125 : 100;
    if (state.hintId === best) state.hintId = null;
    state.flashes.push({ x: DIFFS[best].x, y: DIFFS[best].y, ok: true, until: performance.now() + 650 });
    sfx.found();
    say(`Found it — ${DIFFS[best].label}!${streak ? " Streak bonus +25!" : ""} ${remaining()} to go.`);
    kickAnimation();
    render();
    if (remaining() === 0) endGame(true);
  } else {
    state.mistakes += 1;
    state.secondsLeft = Math.max(0, state.secondsLeft - 5);
    state.score = Math.max(0, state.score - 25);
    state.flashes.push({ x, y, ok: false, until: performance.now() + 650 });
    sfx.wrong();
    say("Not there — that costs 5 seconds!");
    kickAnimation();
    render();
    if (state.secondsLeft <= 0) endGame(false);
  }
}

function useHint() {
  if (!state.playing || state.hints <= 0) return;
  const leftIds = level().diffs.filter((id) => !state.found.has(id));
  if (!leftIds.length) return;
  state.hints -= 1;
  state.hintId = leftIds[Math.floor(Math.random() * leftIds.length)];
  state.hintUntil = performance.now() + 2600;
  sfx.hint();
  say("The golden ring is circling one of them…");
  kickAnimation();
  render();
}

left.addEventListener("click", onPictureClick);
right.addEventListener("click", onPictureClick);
hintBtn.addEventListener("click", useHint);
restartBtn.addEventListener("click", () => startLevel(state.level));
nextBtn.addEventListener("click", () => {
  if (remaining() === 0 && state.level < LEVELS.length - 1) startLevel(state.level + 1, true);
  else startLevel(remaining() === 0 ? 0 : state.level);
});
levelBtns.forEach((b, i) => b.addEventListener("click", () => startLevel(i)));
document.addEventListener("keydown", (e) => {
  if (e.key === "h" || e.key === "H") useHint();
  else if (e.key === "r" || e.key === "R") startLevel(state.level);
  else if (["1", "2", "3"].includes(e.key)) startLevel(Number(e.key) - 1);
});

// Exposed for automated play-testing (click coordinates + live state).
window.__snowcap = { state, DIFFS, LEVELS, startLevel, remaining };

startLevel(0);
