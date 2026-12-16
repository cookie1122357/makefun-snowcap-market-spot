// Snowcap Market — level definitions.
// Each difference has a stable id, a centre in scene coordinates
// (the scene is 600x520) and a click radius. scene.js draws the right-hand
// picture with the level's ids switched to their "changed" form.
export const SCENE_W = 600;
export const SCENE_H = 520;

export const DIFFS = {
  moon:    { x: 66,  y: 64,  r: 42, label: "the moon changed shape" },
  clock:   { x: 178, y: 148, r: 38, label: "the clock jumped" },
  smoke:   { x: 502, y: 92,  r: 40, label: "the chimney smoke vanished" },
  window:  { x: 472, y: 188, r: 34, label: "one window went dark" },
  star:    { x: 398, y: 176, r: 34, label: "the pine-top star changed" },
  lights:  { x: 298, y: 228, r: 38, label: "a string-light bulb changed colour" },
  cat:     { x: 302, y: 296, r: 38, label: "the roof cat slipped away" },
  awning:  { x: 248, y: 348, r: 40, label: "the awning stripes changed colour" },
  sign:    { x: 104, y: 392, r: 44, label: "the drinks sign was repainted" },
  lantern: { x: 546, y: 366, r: 38, label: "the stall lantern changed colour" },
  snowman: { x: 192, y: 448, r: 42, label: "the snowman swapped his scarf" },
  gift:    { x: 462, y: 478, r: 38, label: "a gift box changed colour" },
  balloon: { x: 356, y: 424, r: 40, label: "the balloon floated off" },
  wreath:  { x: 530, y: 262, r: 36, label: "the wreath bow changed colour" },
};

export const LEVELS = [
  {
    name: "First Snow",
    seconds: 180,
    diffs: ["moon", "clock", "cat", "sign", "snowman", "lantern", "balloon", "gift"],
  },
  {
    name: "Market Rush",
    seconds: 165,
    diffs: ["moon", "smoke", "window", "star", "lights", "awning", "cat", "sign", "wreath", "gift"],
  },
  {
    name: "Midnight Fair",
    seconds: 150,
    diffs: ["moon", "clock", "smoke", "window", "star", "lights", "cat", "awning",
            "sign", "lantern", "snowman", "balloon"],
  },
];
