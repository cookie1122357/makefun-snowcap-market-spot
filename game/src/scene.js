// Snowcap Market scene painter.
// drawScene(ctx, changed) paints the whole 600x520 winter-market picture.
// `changed` is a Set of difference ids (see levels.js): the left picture is
// painted with an empty set, the right picture with the level's ids, so each
// listed element flips to its alternate form and everything else is identical.
// All art is code-drawn shapes; there are no image files.

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function pine(ctx, x, y, h, tone) {
  ctx.fillStyle = "#5a3d26";
  ctx.fillRect(x - 3, y - 8, 6, 12);
  for (let i = 0; i < 3; i++) {
    const w = h * (0.52 - i * 0.12);
    const top = y - h + i * h * 0.26;
    ctx.beginPath();
    ctx.moveTo(x - w / 2, top + h * 0.42);
    ctx.lineTo(x, top);
    ctx.lineTo(x + w / 2, top + h * 0.42);
    ctx.closePath();
    ctx.fillStyle = tone;
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x - w * 0.22, top + h * 0.2);
    ctx.lineTo(x, top);
    ctx.lineTo(x + w * 0.22, top + h * 0.2);
    ctx.closePath();
    ctx.fillStyle = "rgba(240,248,255,0.85)";
    ctx.fill();
  }
}

function person(ctx, x, y, coat, hat, scale = 1) {
  const s = scale;
  ctx.fillStyle = coat;
  rr(ctx, x - 11 * s, y - 34 * s, 22 * s, 36 * s, 9 * s);
  ctx.fill();
  circle(ctx, x, y - 44 * s, 9 * s, "#f2c49b");
  ctx.fillStyle = hat;
  rr(ctx, x - 10 * s, y - 56 * s, 20 * s, 9 * s, 4 * s);
  ctx.fill();
  circle(ctx, x, y - 58 * s, 4 * s, "#ffffff");
  ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.fillRect(x - 11 * s, y - 22 * s, 22 * s, 4 * s);
}

function stall(ctx, x, y, w, awningA, awningB, wood) {
  // counter and posts
  ctx.fillStyle = wood;
  ctx.fillRect(x, y + 52, w, 58);
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  for (let i = 1; i < 5; i++) ctx.fillRect(x + (w / 5) * i - 1, y + 52, 2, 58);
  ctx.fillStyle = "#6b4429";
  ctx.fillRect(x + 4, y, 7, 110);
  ctx.fillRect(x + w - 11, y, 7, 110);
  // striped awning with scalloped edge
  const stripes = 8;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 ? awningB : awningA;
    const sx = x - 8 + ((w + 16) / stripes) * i;
    ctx.beginPath();
    ctx.moveTo(sx, y + 16);
    ctx.lineTo(sx + (w + 16) / stripes, y + 16);
    ctx.lineTo(sx + (w + 16) / stripes - 5, y - 14);
    ctx.lineTo(sx + 5, y - 14);
    ctx.closePath();
    ctx.fill();
    circle(ctx, sx + (w + 16) / stripes / 2, y + 17, (w + 16) / stripes / 2, i % 2 ? awningB : awningA);
  }
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  rr(ctx, x - 6, y - 20, w + 12, 9, 4);
  ctx.fill();
  // warm glow under the awning
  const glow = ctx.createRadialGradient(x + w / 2, y + 46, 6, x + w / 2, y + 46, w * 0.62);
  glow.addColorStop(0, "rgba(255,196,96,0.34)");
  glow.addColorStop(1, "rgba(255,196,96,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(x - 14, y - 6, w + 28, 122);
}

function jars(ctx, x, y, colours) {
  colours.forEach((c, i) => {
    ctx.fillStyle = c;
    rr(ctx, x + i * 24, y - 20 - (i % 2) * 5, 17, 22 + (i % 2) * 5, 4);
    ctx.fill();
    ctx.fillStyle = "#8a5a33";
    ctx.fillRect(x + i * 24 + 2, y - 25 - (i % 2) * 5, 13, 5);
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.fillRect(x + i * 24 + 3, y - 16 - (i % 2) * 5, 3, 14);
  });
}

function oranges(ctx, x, y) {
  const rows = [[0, 0], [17, 0], [34, 0], [8, -14], [25, -14], [17, -27]];
  for (const [dx, dy] of rows) {
    circle(ctx, x + dx, y + dy, 10, "#f08a24");
    circle(ctx, x + dx - 3, y + dy - 3, 3, "rgba(255,255,255,0.5)");
    ctx.fillStyle = "#2e7d4f";
    ctx.fillRect(x + dx - 1, y + dy - 13, 3, 5);
  }
}

function gift(ctx, x, y, box, ribbon, s = 1) {
  ctx.fillStyle = box;
  rr(ctx, x - 17 * s, y - 14 * s, 34 * s, 28 * s, 3 * s);
  ctx.fill();
  ctx.fillStyle = ribbon;
  ctx.fillRect(x - 3 * s, y - 14 * s, 6 * s, 28 * s);
  ctx.fillRect(x - 17 * s, y - 3 * s, 34 * s, 6 * s);
  circle(ctx, x - 7 * s, y - 18 * s, 6 * s, ribbon);
  circle(ctx, x + 7 * s, y - 18 * s, 6 * s, ribbon);
}

function drawSky(ctx, changed) {
  const sky = ctx.createLinearGradient(0, 0, 0, 340);
  sky.addColorStop(0, "#101d42");
  sky.addColorStop(0.55, "#27406e");
  sky.addColorStop(1, "#5d7ba6");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 600, 520);
  // aurora ribbons
  for (let band = 0; band < 2; band++) {
    ctx.beginPath();
    for (let x = 0; x <= 600; x += 20) {
      const y = 46 + band * 30 + Math.sin(x / 95 + band * 1.7) * 17;
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.lineWidth = 15 - band * 5;
    ctx.strokeStyle = band ? "rgba(94,234,212,0.13)" : "rgba(110,231,183,0.2)";
    ctx.stroke();
  }
  const rand = rng(20261216);
  for (let i = 0; i < 110; i++) {
    const x = rand() * 600, y = rand() * 250, r = rand() * 1.6 + 0.4;
    circle(ctx, x, y, r, `rgba(255,255,255,${0.35 + rand() * 0.6})`);
  }
  // moon: crescent normally, full golden disc when changed
  if (changed.has("moon")) {
    circle(ctx, 66, 64, 30, "rgba(255,214,110,0.25)");
    circle(ctx, 66, 64, 24, "#ffd66e");
    circle(ctx, 57, 56, 5, "#eab54e");
    circle(ctx, 76, 74, 4, "#eab54e");
    circle(ctx, 72, 52, 3, "#eab54e");
  } else {
    circle(ctx, 66, 64, 30, "rgba(220,232,255,0.2)");
    circle(ctx, 66, 64, 24, "#eef3ff");
    circle(ctx, 79, 55, 21, "#16264e");
  }
}

function drawMountains(ctx) {
  const peaks = [[-30, 300, 150, 150], [110, 300, 265, 128], [250, 300, 390, 162], [380, 300, 520, 138], [500, 300, 640, 168]];
  for (const [x1, y, x2, top] of peaks) {
    ctx.beginPath();
    ctx.moveTo(x1, y);
    ctx.lineTo((x1 + x2) / 2, top);
    ctx.lineTo(x2, y);
    ctx.closePath();
    ctx.fillStyle = "#3c5578";
    ctx.fill();
    const mx = (x1 + x2) / 2;
    ctx.beginPath();
    ctx.moveTo(mx - 26, top + 34);
    ctx.lineTo(mx, top);
    ctx.lineTo(mx + 26, top + 34);
    ctx.lineTo(mx + 10, top + 26);
    ctx.lineTo(mx, top + 36);
    ctx.lineTo(mx - 12, top + 25);
    ctx.closePath();
    ctx.fillStyle = "#e8f1fc";
    ctx.fill();
  }
  const rand = rng(777);
  for (let i = 0; i < 26; i++) {
    pine(ctx, 8 + rand() * 584, 292 + rand() * 26, 34 + rand() * 30, "#1d3d33");
  }
}

function drawClockTower(ctx, changed) {
  ctx.fillStyle = "#7a4a3a";
  ctx.fillRect(146, 128, 64, 196);
  ctx.fillStyle = "rgba(0,0,0,0.16)";
  for (let y = 146; y < 320; y += 22) ctx.fillRect(146, y, 64, 2);
  ctx.beginPath();
  ctx.moveTo(138, 130);
  ctx.lineTo(178, 84);
  ctx.lineTo(218, 130);
  ctx.closePath();
  ctx.fillStyle = "#274b63";
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  rr(ctx, 150, 122, 56, 8, 4);
  ctx.fill();
  circle(ctx, 178, 80, 5, "#ffd66e");
  // clock face; hands jump when changed
  circle(ctx, 178, 148, 27, "#8a5a33");
  circle(ctx, 178, 148, 23, "#fff7e0");
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, 178 + Math.sin(a) * 18, 148 - Math.cos(a) * 18, i % 3 ? 1.4 : 2.4, "#5a3d26");
  }
  const [hh, mm] = changed.has("clock") ? [8, 35] : [7, 0];
  const ha = ((hh % 12) + mm / 60) / 12 * Math.PI * 2;
  const ma = mm / 60 * Math.PI * 2;
  ctx.strokeStyle = "#33302a";
  ctx.lineCap = "round";
  ctx.lineWidth = 4.5;
  ctx.beginPath(); ctx.moveTo(178, 148); ctx.lineTo(178 + Math.sin(ha) * 12, 148 - Math.cos(ha) * 12); ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(178, 148); ctx.lineTo(178 + Math.sin(ma) * 18, 148 - Math.cos(ma) * 18); ctx.stroke();
  circle(ctx, 178, 148, 3, "#c0392b");
  // arched door + lit slits
  ctx.fillStyle = "#4a2e22";
  rr(ctx, 163, 268, 30, 56, 14);
  ctx.fill();
  ctx.fillStyle = "#ffca7a";
  rr(ctx, 156, 196, 12, 20, 5); ctx.fill();
  rr(ctx, 188, 196, 12, 20, 5); ctx.fill();
  rr(ctx, 172, 232, 12, 20, 5); ctx.fill();
}

function drawInn(ctx, changed) {
  // inn building on the right
  ctx.fillStyle = "#8a5f46";
  ctx.fillRect(438, 148, 146, 176);
  ctx.fillStyle = "rgba(0,0,0,0.14)";
  for (let y = 168; y < 324; y += 24) ctx.fillRect(438, y, 146, 2);
  ctx.beginPath();
  ctx.moveTo(428, 150);
  ctx.lineTo(511, 104);
  ctx.lineTo(594, 150);
  ctx.closePath();
  ctx.fillStyle = "#5d3327";
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(434, 146); ctx.lineTo(511, 104); ctx.lineTo(588, 146); ctx.stroke();
  // chimney + smoke (smoke vanishes when changed)
  ctx.fillStyle = "#6e4a3a";
  ctx.fillRect(494, 108, 17, 34);
  ctx.fillStyle = "#ffffff";
  rr(ctx, 492, 102, 21, 8, 3);
  ctx.fill();
  if (!changed.has("smoke")) {
    const puffs = [[502, 92, 11], [514, 76, 14], [530, 58, 17], [550, 42, 20]];
    for (const [x, y, r] of puffs) circle(ctx, x, y, r, "rgba(235,242,252,0.75)");
  }
  // windows; the marked one goes dark when changed
  const wins = [[458, 168], [472, 168], [512, 168], [546, 168], [458, 216], [546, 216]];
  wins.forEach(([x, y], i) => {
    const dark = changed.has("window") && i === 1;
    ctx.fillStyle = "#5a3d26";
    rr(ctx, x - 3, y - 3, 30, 40, 3);
    ctx.fill();
    ctx.fillStyle = dark ? "#1d2c47" : "#ffca7a";
    ctx.fillRect(x, y, 24, 34);
    ctx.fillStyle = "rgba(90,61,38,0.85)";
    ctx.fillRect(x + 11, y, 2, 34);
    ctx.fillRect(x, y + 16, 24, 2);
    if (!dark) {
      ctx.fillStyle = "rgba(255,255,255,0.4)";
      ctx.fillRect(x + 3, y + 3, 6, 12);
    }
  });
  // door with wreath; bow colour flips when changed
  ctx.fillStyle = "#3f5a44";
  rr(ctx, 500, 262, 42, 62, 6);
  ctx.fill();
  circle(ctx, 534, 294, 3.5, "#ffd66e");
  ctx.beginPath();
  ctx.arc(530, 262, 17, 0, Math.PI * 2);
  ctx.lineWidth = 9;
  ctx.strokeStyle = "#2e7d4f";
  ctx.stroke();
  const bow = changed.has("wreath") ? "#ffd66e" : "#e0455a";
  circle(ctx, 521, 279, 6, bow);
  circle(ctx, 539, 279, 6, bow);
  circle(ctx, 530, 277, 4, bow);
  const rand = rng(42);
  for (let i = 0; i < 9; i++) {
    const a = rand() * Math.PI * 2;
    circle(ctx, 530 + Math.cos(a) * 17, 262 + Math.sin(a) * 17, 2.6, i % 2 ? "#e0455a" : "#ffd66e");
  }
}

function drawBigPine(ctx, changed) {
  pine(ctx, 398, 332, 176, "#20503c");
  const rand = rng(99);
  const cols = ["#e0455a", "#ffd66e", "#5ec8e6", "#f08a24", "#b388ff"];
  for (let i = 0; i < 26; i++) {
    const t = rand();
    const y = 196 + t * 118;
    const spread = 8 + t * 40;
    circle(ctx, 398 + (rand() * 2 - 1) * spread, y, 3.6, cols[i % cols.length]);
  }
  // topper: gold star normally, red bauble when changed
  if (changed.has("star")) {
    circle(ctx, 398, 176, 13, "#e0455a");
    circle(ctx, 393, 170, 4, "rgba(255,255,255,0.65)");
  } else {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
      const rad = i % 2 ? 7 : 16;
      const x = 398 + Math.cos(a) * rad, y = 176 + Math.sin(a) * rad;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = "#ffd66e";
    ctx.fill();
    ctx.strokeStyle = "#d99a26";
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }
  gift(ctx, 362, 330, "#3a7bd5", "#ffd66e", 0.8);
  gift(ctx, 434, 332, "#e0455a", "#ffffff", 0.7);
}

function drawStringLights(ctx, changed) {
  const spans = [[6, 196, 178, 178], [178, 178, 398, 190], [398, 190, 594, 200]];
  const cols = ["#ffd66e", "#e0455a", "#5ec8e6", "#7be495", "#f08a24", "#b388ff"];
  let n = 0;
  for (const [x1, y1, x2, y2] of spans) {
    ctx.beginPath();
    for (let t = 0; t <= 1.001; t += 0.05) {
      const x = x1 + (x2 - x1) * t;
      const y = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * 34;
      t === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.strokeStyle = "rgba(20,26,40,0.85)";
    ctx.lineWidth = 2;
    ctx.stroke();
    for (let t = 0.06; t < 1; t += 0.085) {
      const x = x1 + (x2 - x1) * t;
      const y = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * 34;
      const isMark = x > 296 && x < 312 && Math.abs(y - 218) < 16;
      const col = isMark ? (changed.has("lights") ? "#3ddc84" : "#ff4757") : cols[n % cols.length];
      const rad = isMark ? 8 : 5;
      circle(ctx, x, y + 8, rad + 5, "rgba(255,220,130,0.22)");
      ctx.fillStyle = "#2b2b2b";
      ctx.fillRect(x - 1.5, y, 3, 5);
      circle(ctx, x, y + 8, rad, col);
      circle(ctx, x - rad * 0.3, y + 8 - rad * 0.3, rad * 0.32, "rgba(255,255,255,0.75)");
      n++;
    }
  }
}

function drawMarket(ctx, changed) {
  // left stall: drinks, with the repainted sign
  stall(ctx, 26, 330, 156, "#c0392b", "#fff3e0", "#7a5230");
  jars(ctx, 44, 388, ["#e0455a", "#f08a24", "#ffd66e", "#7be495"]);
  oranges(ctx, 138, 384);
  ctx.fillStyle = "#fff7e0";
  rr(ctx, 52, 372, 104, 40, 6);
  ctx.fill();
  ctx.strokeStyle = "#8a5a33";
  ctx.lineWidth = 3;
  rr(ctx, 52, 372, 104, 40, 6);
  ctx.stroke();
  ctx.fillStyle = changed.has("sign") ? "#1d7a6f" : "#c0392b";
  ctx.font = "bold 19px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText(changed.has("sign") ? "HOT TEA" : "HOT COCOA", 104, 398);
  // mugs on the counter
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = ["#3a7bd5", "#e0455a", "#2e9e6b"][i];
    rr(ctx, 58 + i * 30, 424, 18, 16, 3);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.8)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(64 + i * 30, 420);
    ctx.quadraticCurveTo(60 + i * 30, 410, 66 + i * 30, 402);
    ctx.stroke();
  }

  // centre stall: toys and preserves; awning stripes flip when changed
  const awn = changed.has("awning") ? "#1d8a7a" : "#c0392b";
  stall(ctx, 216, 330, 172, awn, "#fff3e0", "#835a36");
  jars(ctx, 234, 388, ["#b388ff", "#5ec8e6", "#e0455a", "#ffd66e", "#7be495"]);
  // toy train + teddy on the counter
  ctx.fillStyle = "#3a7bd5";
  rr(ctx, 336, 404, 40, 18, 4); ctx.fill();
  ctx.fillStyle = "#e0455a";
  rr(ctx, 352, 388, 20, 18, 4); ctx.fill();
  circle(ctx, 346, 426, 6, "#33302a");
  circle(ctx, 366, 426, 6, "#33302a");
  circle(ctx, 256, 416, 13, "#b07a45");
  circle(ctx, 245, 403, 6, "#b07a45");
  circle(ctx, 267, 403, 6, "#b07a45");
  circle(ctx, 251, 414, 2, "#33302a");
  circle(ctx, 261, 414, 2, "#33302a");
  ctx.fillStyle = "#e0455a";
  rr(ctx, 246, 426, 20, 7, 3); ctx.fill();

  // right stall: lanterns and gifts; big lantern colour flips
  stall(ctx, 420, 330, 156, "#274b8f", "#fff3e0", "#7a5230");
  const lampCols = ["#ffd66e", "#f08a24", "#e0455a", "#5ec8e6"];
  lampCols.forEach((c, i) => {
    const x = 448 + i * 34;
    ctx.strokeStyle = "#2b2b2b";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, 348); ctx.lineTo(x, 360); ctx.stroke();
    circle(ctx, x, 372, 13, "rgba(255,220,130,0.25)");
    ctx.fillStyle = c;
    rr(ctx, x - 9, 360, 18, 24, 8);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.5)";
    ctx.fillRect(x - 5, 364, 3, 16);
  });
  const bigLamp = changed.has("lantern") ? "#9b59d0" : "#ff9f2e";
  circle(ctx, 546, 366, 30, "rgba(255,210,120,0.28)");
  ctx.fillStyle = bigLamp;
  rr(ctx, 530, 342, 32, 48, 14);
  ctx.fill();
  ctx.strokeStyle = "rgba(90,40,10,0.55)";
  ctx.lineWidth = 2;
  for (const dx of [-9, 0, 9]) {
    ctx.beginPath(); ctx.moveTo(546 + dx, 344); ctx.lineTo(546 + dx, 388); ctx.stroke();
  }
  ctx.fillStyle = "#5a3d26";
  ctx.fillRect(538, 336, 16, 7);
  ctx.fillRect(538, 389, 16, 7);
  gift(ctx, 462, 478, changed.has("gift") ? "#2e9e6b" : "#c0392b",
       changed.has("gift") ? "#ffd66e" : "#ffffff", 1.15);
  gift(ctx, 508, 484, "#3a7bd5", "#ffd66e", 0.9);
  gift(ctx, 432, 486, "#f08a24", "#c0392b", 0.75);
}

function drawCat(ctx, changed) {
  if (changed.has("cat")) return;
  // ginger tabby sitting on the centre stall's snowy awning bar
  const x = 300, y = 296;
  ctx.strokeStyle = "#d97c2b";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 24, y + 6);
  ctx.quadraticCurveTo(x - 44, y - 2, x - 40, y - 26);
  ctx.stroke();
  ctx.strokeStyle = "#a85a18";
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x - 42, y - 14); ctx.lineTo(x - 35, y - 12); ctx.stroke();
  ctx.fillStyle = "#e8913a";
  ctx.beginPath();
  ctx.ellipse(x, y, 27, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#c46a1e";
  ctx.lineWidth = 3.4;
  for (const dx of [-16, -6, 4]) {
    ctx.beginPath(); ctx.moveTo(x + dx, y - 13); ctx.lineTo(x + dx + 3, y + 10); ctx.stroke();
  }
  circle(ctx, x + 25, y - 11, 13, "#e8913a");
  ctx.fillStyle = "#e8913a";
  ctx.beginPath();
  ctx.moveTo(x + 15, y - 19); ctx.lineTo(x + 18, y - 33); ctx.lineTo(x + 25, y - 21);
  ctx.moveTo(x + 27, y - 21); ctx.lineTo(x + 33, y - 33); ctx.lineTo(x + 37, y - 18);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#f7c8c8";
  ctx.beginPath();
  ctx.moveTo(x + 19, y - 22); ctx.lineTo(x + 20, y - 29); ctx.lineTo(x + 24, y - 22);
  ctx.moveTo(x + 30, y - 22); ctx.lineTo(x + 33, y - 29); ctx.lineTo(x + 35, y - 21);
  ctx.closePath();
  ctx.fill();
  circle(ctx, x + 21, y - 12, 2.4, "#22242a");
  circle(ctx, x + 30, y - 12, 2.4, "#22242a");
  circle(ctx, x + 26, y - 6, 2, "#e0455a");
  ctx.fillStyle = "#fff3e0";
  ctx.beginPath();
  ctx.ellipse(x + 8, y + 6, 13, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#1d8a7a";
  ctx.fillRect(x + 15, y - 1, 19, 6);
  circle(ctx, x + 25, y + 8, 4, "#ffd66e");
}

function drawForeground(ctx, changed) {
  // snow ground
  const g = ctx.createLinearGradient(0, 430, 0, 520);
  g.addColorStop(0, "#dfeaf8");
  g.addColorStop(1, "#b9cfe9");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, 452);
  ctx.quadraticCurveTo(150, 428, 310, 448);
  ctx.quadraticCurveTo(460, 466, 600, 444);
  ctx.lineTo(600, 520);
  ctx.lineTo(0, 520);
  ctx.closePath();
  ctx.fill();
  const rand = rng(31337);
  for (let i = 0; i < 70; i++) {
    circle(ctx, rand() * 600, 452 + rand() * 62, 1.4, "rgba(255,255,255,0.9)");
  }
  ctx.fillStyle = "rgba(140,165,200,0.5)";
  for (let i = 0; i < 9; i++) {
    ctx.beginPath();
    ctx.ellipse(60 + i * 58, 492 + (i % 2) * 12, 9, 3.6, 0.4, 0, Math.PI * 2);
    ctx.fill();
  }
  // sled with a sack, bottom left
  ctx.strokeStyle = "#8a5a33";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(24, 502); ctx.lineTo(104, 502); ctx.quadraticCurveTo(118, 502, 116, 488);
  ctx.stroke();
  ctx.fillStyle = "#c0392b";
  rr(ctx, 36, 482, 62, 12, 4);
  ctx.fill();
  ctx.fillStyle = "#2e7d4f";
  rr(ctx, 50, 452, 38, 34, 12);
  ctx.fill();
  gift(ctx, 69, 446, "#ffd66e", "#c0392b", 0.65);
  // snowman; scarf colour flips when changed
  circle(ctx, 192, 486, 30, "#ffffff");
  circle(ctx, 192, 438, 21, "#ffffff");
  circle(ctx, 192, 404, 15, "#ffffff");
  ctx.fillStyle = "rgba(160,190,225,0.35)";
  ctx.beginPath(); ctx.ellipse(204, 492, 16, 20, 0, 0, Math.PI * 2); ctx.fill();
  circle(ctx, 187, 400, 2.4, "#22242a");
  circle(ctx, 197, 400, 2.4, "#22242a");
  ctx.beginPath();
  ctx.moveTo(192, 405); ctx.lineTo(210, 409); ctx.lineTo(192, 411);
  ctx.closePath();
  ctx.fillStyle = "#f08a24";
  ctx.fill();
  ctx.fillStyle = "#22242a";
  ctx.fillRect(178, 384, 28, 6);
  ctx.fillRect(183, 364, 18, 21);
  ctx.fillStyle = "#e0455a";
  ctx.fillRect(183, 379, 18, 5);
  const scarf = changed.has("snowman") ? "#1d8a7a" : "#e0455a";
  ctx.fillStyle = scarf;
  rr(ctx, 174, 416, 37, 10, 5);
  ctx.fill();
  rr(ctx, 200, 422, 11, 30, 4);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.fillRect(200, 438, 11, 4);
  circle(ctx, 192, 440, 3, "#22242a");
  circle(ctx, 192, 454, 3, "#22242a");
  ctx.strokeStyle = "#6b4429";
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(172, 442); ctx.lineTo(140, 420); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(212, 442); ctx.lineTo(242, 424); ctx.stroke();
  // shoppers
  person(ctx, 128, 500, "#3a7bd5", "#e0455a");
  person(ctx, 262, 506, "#7a4a9e", "#ffd66e", 0.94);
  person(ctx, 402, 502, "#2e9e6b", "#274b8f");
  person(ctx, 566, 498, "#c0392b", "#ffffff", 0.9);
  // child with balloon; balloon floats off when changed
  person(ctx, 338, 502, "#f08a24", "#1d8a7a", 0.72);
  if (!changed.has("balloon")) {
    ctx.strokeStyle = "rgba(40,40,50,0.7)";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(348, 472);
    ctx.quadraticCurveTo(344, 450, 356, 440);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(356, 418, 17, 21, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#e0455a";
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(349, 409, 5, 8, -0.4, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(352, 438); ctx.lineTo(360, 438); ctx.lineTo(356, 445);
    ctx.closePath();
    ctx.fillStyle = "#b03048";
    ctx.fill();
  }
  // falling snow, same flakes in both pictures
  const snow = rng(2026);
  for (let i = 0; i < 130; i++) {
    circle(ctx, snow() * 600, snow() * 520, 1 + snow() * 2.2, `rgba(255,255,255,${0.35 + snow() * 0.55})`);
  }
}

export function drawScene(ctx, changed) {
  ctx.save();
  drawSky(ctx, changed);
  drawMountains(ctx);
  drawClockTower(ctx, changed);
  drawInn(ctx, changed);
  drawBigPine(ctx, changed);
  drawStringLights(ctx, changed);
  drawMarket(ctx, changed);
  drawCat(ctx, changed);
  drawForeground(ctx, changed);
  ctx.restore();
}
