// Where the sky ends in the two lake photographs, measured from their pixels.
// `ridge`: top of the hills and mountains, one value every `step` px from `x0` (image px).
// `tree`: right edge of the tree and its branches, one value every `rowStep` px from the top.
// The sun and moon keep above the ridge, and stars stay in open sky, away from both.
export const SCENES = {
  wide: {
    w: 1672, h: 941, water: 537.5, x0: 816, step: 8,
    ridge: [516, 514, 514, 512, 513, 511, 511, 513, 513, 511, 511, 512, 510, 508, 506, 504, 503, 504, 504, 502, 499, 498, 497, 495, 495, 498, 499, 500, 500, 501, 499, 497, 493, 492, 490, 489, 488, 486, 486, 484, 482, 480, 479, 477, 475, 477, 478, 476, 473, 472, 469, 464, 461, 460, 460, 458, 459, 457, 454, 450, 446, 440, 436, 427, 418, 412, 411, 409, 404, 394, 385, 382, 376, 377, 379, 373, 368, 362, 356, 350, 338, 340, 341, 343, 357, 342, 340, 333, 336, 337, 340, 331, 326, 322, 321, 317, 314, 315, 318, 323, 325, 329, 330, 329, 332, 333, 330],
    rowStep: 10,
    tree: [975, 975, 963, 963, 929, 929, 909, 909, 909, 909, 904, 921, 921, 895, 867, 867, 748, 748, 748, 732, 732, 732, 709, 661, 661, 661, 807, 807, 807, 807, 803, 803, 771, 753, 752, 740, 696, 695, 695, 695, 584, 584, 584, 584, 565, 564, 560, 528, 526, 490, 470, 450],
  },
  tall: {
    w: 941, h: 1672, water: 968.5, x0: 120, step: 8,
    ridge: [932, 935, 934, 935, 934, 934, 933, 931, 929, 930, 929, 930, 929, 929, 928, 928, 929, 932, 935, 937, 937, 939, 938, 937, 937, 937, 937, 936, 937, 936, 935, 936, 936, 934, 935, 936, 934, 933, 932, 930, 929, 930, 932, 933, 934, 936, 939, 940, 942, 944, 944, 941, 936, 931, 928, 927, 926, 927, 924, 925, 924, 923, 919, 915, 909, 906, 903, 903, 902, 895, 883, 874, 869, 866, 860, 854, 851, 848, 840, 837, 830, 827, 821, 814, 806, 802, 794, 789, 792, 792, 791, 782, 783, 786, 792, 789, 790, 796, 797, 795, 789, 792, 796],
    rowStep: 15,
    tree: [627, 627, 605, 591, 580, 561, 521, 506, 435, 420, 418, 435, 429, 384, 384, 268, 207, 207, 331, 324, 320, 317, 306, 294, 294, 253, 227, 215, 124, 124, 95, 74, 74, 65, 65, 43, 43, 6, 3, 0, 0, 0, 0, 0, 0, 0, 0, 21, 36, 98, 100, 106, 91, 79, 63, 40, 27, 33, 23, 29],
  },
};

const sample = (list, i) => list[Math.max(0, Math.min(list.length - 1, i))];
function lerp(list, pos) {
  const i = Math.floor(pos), f = pos - i;
  return sample(list, i) * (1 - f) + sample(list, i + 1) * f;
}
// Ridge height at image x (px), in image px from the top.
export function ridgeAt(s, x) { return x <= s.x0 ? s.ridge[0] : lerp(s.ridge, (x - s.x0) / s.step); }
// The highest ridge point (smallest y) within ±reach image px of x: a disc of that radius clears it.
export function ridgeUnder(s, x, reach) {
  let top = Infinity;
  for (let dx = -reach; dx <= reach; dx += 4) {
    const half = Math.sqrt(Math.max(0, reach * reach - dx * dx)); // the disc is round, not square
    top = Math.min(top, ridgeAt(s, x + dx) + (reach - half));
  }
  return top;
}
// Right edge of the tree at image y (px). Above the photo (y < 0) the top row continues.
export function treeAt(s, y) { return lerp(s.tree, Math.max(0, y) / s.rowStep); }
// Open sky: right of the tree (with a margin) and above the ridge (with a margin).
export function isOpenSky(s, x, y, margin) {
  if (y > ridgeAt(s, x) - margin) return false;
  for (let dy = -margin; dy <= margin; dy += margin / 2) if (x < treeAt(s, y + dy) + margin) return false;
  return true;
}
