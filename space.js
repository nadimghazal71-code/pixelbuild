// The 3D pixel scenes on the four homepages. No library, plain WebGL.
// Each <canvas data-scene="name"> gets one scene. A scene is a cloud of pixels that can rebuild
// itself into another form. Only scenes on screen are drawn. Without WebGL the page works the same,
// just without the pictures. Visitors who prefer reduced motion get still pictures.
(function () {
  "use strict";
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const PB = window.PB, calm = matchMedia("(prefers-reduced-motion: reduce)"), narrow = matchMedia("(max-width: 860px)");
  const LITE = narrow.matches || (navigator.hardwareConcurrency || 8) < 5 ? .55 : 1; // fewer pixels on phones

  /* ---------- Small helpers ---------- */
  let seed = 17;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const jit = (v, n) => v + (rnd() - .5) * n;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const count = (n) => Math.round(n * LITE);
  const segDist = (x, y, a, b) => { // distance from a point to a line piece
    const u = b[0] - a[0], v = b[1] - a[1], t = clamp(((x - a[0]) * u + (y - a[1]) * v) / (u * u + v * v), 0, 1);
    return Math.hypot(x - a[0] - u * t, y - a[1] - v * t);
  };
  const inside = (x, y, P) => {
    let c = false;
    for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
      const [a, b] = P[i], [u, v] = P[j];
      if (b > y !== v > y && x < (u - a) * (y - b) / (v - b) + a) c = !c;
    }
    return c;
  };

  /* ---------- Voxel models ----------
     fn(x, y, z) says what is in a cell: 0 nothing, 1 blue, 2 violet, 3 white.
     Half the pixels draw the outline of the model, the rest fill its outside faces. */
  function voxels(n, size, dim, fn, at, thin) { // thin = axis on which most lines are left out: they are only the steps of a curve
    const [X, Y, Z] = dim, cell = new Uint8Array(X * Y * Z), id = (x, y, z) => x + X * (y + Y * z);
    for (let z = 0; z < Z; z++) for (let y = 0; y < Y; y++) for (let x = 0; x < X; x++) cell[id(x, y, z)] = fn(x, y, z) || 0;
    const full = (x, y, z) => x >= 0 && y >= 0 && z >= 0 && x < X && y < Y && z < Z && cell[id(x, y, z)];
    const faces = [], lines = [];
    for (let z = 0; z < Z; z++) for (let y = 0; y < Y; y++) for (let x = 0; x < X; x++) {
      const c = cell[id(x, y, z)]; if (!c) continue;
      for (let a = 0; a < 3; a++) for (const s of [0, 1]) {
        const q = [x, y, z]; q[a] += s ? 1 : -1;
        if (full(...q)) continue;
        faces.push([x, y, z, a, s, c - 1]);
        for (const d of [(a + 1) % 3, (a + 2) % 3]) for (const side of [0, 1]) { // an edge counts where the surface turns or changes colour
          const n = [x, y, z], over = q.slice(); n[d] += side ? 1 : -1; over[d] = n[d];
          if ((full(...n) !== c || full(...over)) && (3 - a - d !== thin || rnd() < .1)) lines.push([x, y, z, a, s, c - 1, d, side]);
        }
      }
    }
    const mixUp = (L) => { for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } }; mixUp(faces); mixUp(lines);
    const out = new Float32Array(n * 4), u = size / Math.max(X, Y), o = at || [0, 0, 0];
    for (let i = 0; i < n; i++) {
      const line = i % 100 < 52, L = line ? lines : faces, f = L[Math.floor(i * .5) % L.length], p = [f[0], f[1], f[2]], a = f[3];
      p[a] += f[4];
      if (line) { p[f[6]] += f[7]; p[3 - a - f[6]] += rnd(); }
      else { p[(a + 1) % 3] += rnd(); p[(a + 2) % 3] += rnd(); }
      out.set([(p[0] - X / 2) * u + o[0], (p[1] - Y / 2) * u + o[1], (p[2] - Z / 2) * u + o[2], f[5]], i * 4);
    }
    return out;
  }
  const box = (x, y, a, b, c, d) => x >= a && x <= c && y >= b && y <= d;
  const edge = (x, y, a, b, c, d) => box(x, y, a, b, c, d) && (x === a || x === c || y === b || y === d);

  // Front silhouette of the current PB voxel mark, from the studio model.
  const logo = [
    "............###.........",
    "............###.........",
    "............###.........",
    "............###.........",
    "....####....###.####....",
    "..########..##########..",
    ".##########.###########.",
    ".###....#...####....###.",
    "###.........####.....###",
    "###.......####.......###",
    "###.......####.......###",
    "###.....####.........###",
    "####....####...#....###.",
    "##########...##########.",
    "##########....########..",
    "###.####........####....",
    "###.....................",
    "###.....................",
    "###.....................",
    "###....................."
  ];
  const MODELS = {
    mark: (n) => voxels(n, 2.15, [24, 20, 4], (x, y) => logo[19-y][x] === "#" ? 1 : 0),
    cup: (n) => voxels(n, 1.95, [30, 30, 24], (x, y, z) => {
      const r = Math.hypot(x + .5 - 12, z + .5 - 12), R = 5.4 + (y - 2) * .27;
      if (y === 0) return r < 11.6 && r > 3 ? 1 : 0;
      if (y === 1) return r < 5 ? 1 : 0;
      if (y <= 14) {
        if (y === 12 && r < R - 1) return 3;
        if (r < R && r > R - 1.3) return 1;
        const d = Math.hypot(x + .5 - 19.6, y + .5 - 9);
        return x > 17 && Math.abs(z + .5 - 12) < 1.6 && d > 2.5 && d < 4.4 ? 1 : 0;
      }
      if (y < 18) return 0;
      const s = Math.sin(y * .62) * 1.8;
      return Math.abs(z + .5 - 12) < 1 && (Math.abs(x - 9 - s) < 1 || Math.abs(x - 15 - s) < 1) ? 3 : 0;
    }, null, 1),
    scissors: (n) => voxels(n, 1.95, [30, 32, 4], (x, y, z) => {
      const p = x + .5 - 15, q = y + .5 - 16;
      const half = (s, near) => {
        if (near) return 0;
        if (segDist(p * s, q, [-6.5, 15], [3.6, -6]) < (q > 0 ? 1.7 - q * .07 : 1.4)) return q > 0 ? 3 : 1;
        const d = Math.hypot(p * s - 6.6, q + 10.4);
        return d > 2.9 && d < 4.8 ? 1 : 0;
      };
      return half(1, z < 2) || half(-1, z > 1);
    }),
    car: (n) => voxels(n, 2.3, [36, 15, 16], (x, y, z) => {
      const wheel = Math.min(Math.hypot(x + .5 - 9, y + .5 - 3.4), Math.hypot(x + .5 - 27.5, y + .5 - 3.4));
      if (wheel < 3.5) return z < 3 || z > 12 ? (wheel < 1.6 ? 3 : 1) : 0;
      if (wheel < 4.3) return 0;
      if (y >= 3 && y <= 7 && x >= 1 && x <= 34) {
        if (y === 7 && x > 31) return 0;
        return (x === 34 || x === 1) && y === 5 && (z < 4 || z > 11) ? 3 : 1;
      }
      if (y >= 8 && y <= 12 && z > 0 && z < 15) {
        const a = 7 + (y - 8) * .8, b = 25 - (y - 8) * 1.5;
        if (x < a || x > b) return 0;
        return y > 8 && y < 12 && Math.abs(x - 16) > .6 ? 3 : 1;
      }
      return 0;
    }, null, 2),
    chat: (n) => voxels(n, 2, [34, 28, 6], (x, y, z) => {
      const tail = (a, s) => y < 15 && y > 10 && s * (x - a) >= 0 && s * (x - a) < y - 10;
      if (z > 3) { if (box(x, y, 0, 15, 22, 26)) return box(x, y, 3, 22, 18, 22) || box(x, y, 3, 19, 13, 19) ? 3 : 1; return tail(3, 1) ? 1 : 0; }
      if (z < 2) { if (box(x, y, 11, 2, 33, 12)) return box(x, y, 15, 8, 29, 8) || box(x, y, 15, 5, 23, 5) ? 3 : 1; }
      return 0;
    }),
    wire: (n) => voxels(n, 2.1, [36, 27, 2], (x, y, z) => z ? 0 :
      edge(x, y, 0, 0, 35, 26) || (y === 22) || edge(x, y, 3, 9, 16, 19) || box(x, y, 20, 18, 31, 18) || box(x, y, 20, 15, 27, 15) ||
      edge(x, y, 20, 9, 27, 12) || edge(x, y, 3, 2, 11, 6) || edge(x, y, 14, 2, 22, 6) || edge(x, y, 25, 2, 32, 6) ? 1 : 0),
    page: (n, at, size) => voxels(n, size || 2.1, [36, 27, 4], page, at),
    pages: (n) => {
      const out = new Float32Array(n * 4), k = Math.floor(n / 3);
      [[-.4, .34, -.7], [0, 0, 0], [.4, -.34, .7]].forEach((o, i) => out.set(voxels(i < 2 ? k : n - 2 * k, 1.45, [36, 27, 4], page, o), i * k * 4));
      return out;
    },
    live: (n) => voxels(n, 2.1, [36, 30, 9], (x, y, z) => {
      const d = Math.hypot(x + .5 - 28, y + .5 - 7);
      if (z > 5) return d < 7 ? (segDist(x + .5, y + .5, [24.4, 7], [27, 4.4]) < 1 || segDist(x + .5, y + .5, [27, 4.4], [32, 10]) < 1 ? (z > 6 ? 3 : 0) : z < 8 ? 1 : 0) : 0;
      return z < 4 ? page(x, y - 3, z) : 0;
    }),
    phone: (n) => voxels(n, 2.1, [18, 33, 4], (x, y, z) => {
      if (z < 2) return edge(x, y, 0, 0, 17, 32) || z === 0 ? 1 : 0;
      if (z === 2 && edge(x, y, 0, 0, 17, 32)) return 1;
      return box(x, y, 3, 22, 14, 28) ? 1 : [16, 11, 6].some((r) => box(x, y, 3, r, 5, r + 2) || (box(x, y, 8, r + 1, 14, r + 1) && z === 2)) ? 3 : 0;
    }),
    washer: (n) => voxels(n, 1.85, [22, 26, 18], (x, y, z) => {
      const d = Math.hypot(x + .5 - 11, y + .5 - 11);
      if (z > 14) {
        if (d > 6 && d < 8.2) return 1;
        const a = Math.atan2(y + .5 - 11, x + .5 - 11);
        return z === 15 && d < 5.4 && Math.sin(a * 3 + d * .8) > .2 ? 3 : 0;
      }
      if (z === 14 && box(x, y, 14, 22, 18, 23)) return 3;
      return y !== 20 || z < 14 ? 1 : 0;
    }),
    shirt: (n) => voxels(n, 2, [34, 30, 4], (x, y, z) => {
      const p = Math.abs(x + .5 - 17), body = p < 9 && y < 26, sleeve = segDist(p, y, [7, 24], [15, 16]) < 3.6 && y < 27;
      if (!(body || sleeve) || (p < 3.4 && y > 22 + p)) return 0;
      if (p < 1 && y % 5 === 2 && y < 21) return z === 3 ? 3 : 0;
      return z > 0 && z < 3 ? 1 : 0;
    }),
    van: (n) => voxels(n, 2.35, [40, 22, 16], (x, y, z) => {
      const wheel = Math.min(Math.hypot(x + .5 - 9, y + .5 - 3.6), Math.hypot(x + .5 - 31, y + .5 - 3.6));
      if (wheel < 3.7) return z < 3 || z > 12 ? (wheel < 1.6 ? 3 : 1) : 0;
      if (wheel < 4.5 || y < 3) return 0;
      if (x <= 26 && y <= 20) {
        const d = Math.hypot(x + .5 - 14, y + .5 - 12.5);
        return (z === 0 || z === 15) && d > 3.2 && d < 5 ? 3 : 1;
      }
      const roof = 20 - Math.max(0, x - 29) * 1.15;
      if (x > 38 || y > Math.max(9, roof)) return 0;
      return y > 11 && y < 18 && x > 28 ? 3 : 1;
    }, null, 2)
  };
  function page(x, y, z) {
    if (z === 0) return box(x, y, 0, 0, 35, 26) ? 1 : 0;
    if (z === 1) return edge(x, y, 0, 0, 35, 26) || box(x, y, 0, 23, 35, 26) ? 1 : 0;
    if (z === 2) {
      if (y === 24 && (x === 2 || x === 4 || x === 6)) return 3;
      if (box(x, y, 3, 9, 16, 19)) return y - 9 < 4 + 3 * Math.abs(Math.sin(x * .5)) ? 3 : 1;
      if (box(x, y, 20, 17, 31, 18) || box(x, y, 20, 14, 27, 14)) return 3;
      if (box(x, y, 20, 9, 27, 11) || box(x, y, 3, 2, 11, 6) || box(x, y, 14, 2, 22, 6) || box(x, y, 25, 2, 32, 6)) return 1;
    }
    return z === 3 && box(x, y, 20, 9, 27, 11) ? 3 : 0;
  }

  /* ---------- Landscapes ---------- */
  // extra = [group, value] per pixel. Groups: 1 water, 2 sun, 4 pixels travelling along an arc, 5 sunlight on water, 6 boat, 7 map
  function lake() { // Lake Lucerne, simplified: mountains, water, a steamer
    const n = count(44000), p = new Float32Array(n * 4), e = new Float32Array(n * 2);
    const ridge = (x, k) => k
      ? .5 * Math.exp(-((x - 2.5) ** 2) / .9) + .3 * Math.exp(-((x + .2) ** 2) / 1.6) + .06 * Math.sin(x * 9) + .035 * Math.sin(x * 23) + .12
      : 1.15 * Math.exp(-((x + 2.9) ** 2) / .55) + .72 * Math.exp(-((x + 1.75) ** 2) / .16) + .95 * Math.exp(-((x - 3.6) ** 2) / 1.3) + .4 + .1 * Math.abs(Math.sin(x * 5.3)) + .05 * Math.sin(x * 17);
    const boat = voxels(count(2200), .52, [34, 14, 8], (x, y, z) => {
      if (y < 4) return x >= 3 - y * .9 && x <= 30 + y * .9 && z > 0 && z < 7 ? 1 : 0;
      if (y < 7) return box(x, z, 7, 2, 26, 5) ? (y === 5 && x % 3 ? 3 : 1) : 0;
      if (y === 7) return box(x, z, 5, 1, 27, 6) ? 1 : 0;
      return (box(x, z, 15, 3, 17, 4) ? 3 : 0) || (x === 29 && z === 3 ? 1 : 0);
    });
    const bn = boat.length / 4;
    for (let i = 0; i < n; i++) {
      const u = i / n; let g = 0, q;
      if (i < bn) { p.set(boat.subarray(i * 4, i * 4 + 4), i * 4); p[i * 4] += .75; p[i * 4 + 1] -= .3; p[i * 4 + 2] -= .1; e[i * 2] = 6; continue; }
      if (u < .4) { const z = 1.7 - rnd() ** .8 * 3.5; q = [jit(0, 2.2 * (3.6 - z)), -.44, Math.round(z * 14) / 14, 0]; g = 1; }
      else if (u < .47) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * .34; q = [Math.round(r * Math.cos(a) * 26) / 26 + jit(0, .012), Math.round(r * Math.sin(a) * 26) / 26 + jit(0, .012), -2.9, 2]; g = 2; }
      else if (u < .54) { const z = 1.6 - rnd() * 3.4; q = [jit(0, .2 + .12 * (z + 2)), -.43, z, 2]; g = 5; }
      else {
        const k = u > .8 ? 1 : 0, x = Math.round(jit(0, 11) * 22) / 22, h = ridge(x, k), top = rnd() < .34;
        const y = top ? h : Math.floor(rnd() * h * 22) / 22;
        q = [x + jit(0, .012), Math.round(y * 22) / 22 - .44 + jit(0, .012), (k ? -1.95 : -2.5) + jit(0, .12), !k && y > .72 ? 2 : 0]; g = 9;
      }
      p.set(q, i * 4); e[i * 2] = g;
    }
    return { n, forms: [p], e };
  }

  const CH = [[10.45,46.86],[10.45,46.83],[10.42,46.8],[10.43,46.77],[10.4,46.74],[10.4,46.7],[10.37,46.68],[10.38,46.65],[10.44,46.64],[10.47,46.6],[10.46,46.55],[10.43,46.54],[10.36,46.55],[10.32,46.55],[10.29,46.56],[10.23,46.57],[10.24,46.61],[10.19,46.63],[10.1,46.61],[10.07,46.56],[10.04,46.54],[10.03,46.5],[10.04,46.47],[10.04,46.43],[10.07,46.42],[10.12,46.42],[10.13,46.38],[10.1,46.36],[10.09,46.33],[10.15,46.28],[10.15,46.24],[10.12,46.23],[10.07,46.22],[10.04,46.22],[10.03,46.26],[9.99,46.28],[9.97,46.32],[9.96,46.36],[9.92,46.37],[9.86,46.37],[9.79,46.34],[9.75,46.34],[9.72,46.35],[9.71,46.32],[9.68,46.29],[9.56,46.29],[9.52,46.31],[9.48,46.36],[9.45,46.37],[9.44,46.49],[9.41,46.48],[9.38,46.47],[9.35,46.49],[9.28,46.5],[9.25,46.46],[9.25,46.42],[9.26,46.39],[9.28,46.34],[9.27,46.31],[9.24,46.27],[9.23,46.23],[9.19,46.21],[9.17,46.18],[9.09,46.14],[9.07,46.12],[9.07,46.08],[9.05,46.06],[9,46.04],[9.02,45.99],[8.98,45.97],[9,45.94],[9.04,45.92],[9.06,45.9],[9.03,45.85],[9,45.82],[8.97,45.83],[8.94,45.84],[8.9,45.83],[8.92,45.87],[8.91,45.9],[8.88,45.93],[8.86,45.96],[8.8,45.98],[8.77,45.98],[8.79,46.02],[8.82,46.04],[8.81,46.09],[8.76,46.09],[8.73,46.11],[8.7,46.1],[8.63,46.11],[8.6,46.12],[8.54,46.19],[8.51,46.21],[8.46,46.23],[8.43,46.25],[8.43,46.3],[8.44,46.35],[8.45,46.38],[8.45,46.41],[8.43,46.45],[8.4,46.45],[8.34,46.44],[8.3,46.42],[8.3,46.39],[8.27,46.36],[8.24,46.35],[8.19,46.31],[8.13,46.29],[8.09,46.27],[8.1,46.24],[8.13,46.2],[8.13,46.16],[8.11,46.13],[8.07,46.1],[8.04,46.1],[8.02,46.07],[8.01,46.03],[7.99,46],[7.9,45.98],[7.87,45.96],[7.85,45.94],[7.83,45.91],[7.78,45.92],[7.73,45.93],[7.7,45.93],[7.67,45.95],[7.64,45.97],[7.54,45.98],[7.52,45.97],[7.48,45.96],[7.45,45.95],[7.39,45.92],[7.36,45.91],[7.29,45.91],[7.25,45.9],[7.18,45.88],[7.16,45.88],[7.12,45.88],[7.09,45.88],[7.02,45.92],[7,45.96],[6.99,45.99],[6.91,46.05],[6.89,46.05],[6.85,46.05],[6.85,46.09],[6.87,46.11],[6.77,46.13],[6.77,46.19],[6.79,46.22],[6.83,46.27],[6.81,46.3],[6.77,46.32],[6.75,46.35],[6.78,46.38],[6.79,46.41],[6.76,46.43],[6.62,46.46],[6.55,46.46],[6.48,46.45],[6.4,46.41],[6.37,46.4],[6.33,46.4],[6.3,46.39],[6.27,46.38],[6.24,46.35],[6.22,46.33],[6.23,46.29],[6.25,46.26],[6.28,46.24],[6.26,46.22],[6.19,46.19],[6.14,46.15],[6.11,46.14],[6.08,46.15],[6.03,46.15],[5.98,46.14],[5.98,46.17],[5.96,46.2],[5.98,46.22],[6.04,46.24],[6.09,46.25],[6.1,46.3],[6.12,46.33],[6.14,46.36],[6.12,46.39],[6.06,46.42],[6.06,46.45],[6.08,46.48],[6.11,46.52],[6.15,46.55],[6.12,46.57],[6.27,46.68],[6.34,46.71],[6.37,46.73],[6.41,46.75],[6.43,46.77],[6.42,46.8],[6.44,46.84],[6.45,46.87],[6.43,46.9],[6.44,46.94],[6.49,46.96],[6.6,46.99],[6.67,47.02],[6.69,47.04],[6.69,47.08],[6.72,47.09],[6.74,47.12],[6.77,47.13],[6.84,47.17],[6.86,47.19],[6.89,47.21],[6.96,47.25],[6.96,47.29],[6.99,47.3],[7.02,47.32],[7.04,47.34],[7.02,47.36],[6.99,47.36],[6.87,47.35],[6.89,47.38],[6.92,47.41],[6.95,47.43],[6.98,47.44],[6.98,47.48],[7,47.5],[7.03,47.49],[7.1,47.5],[7.14,47.49],[7.18,47.49],[7.16,47.46],[7.19,47.43],[7.22,47.43],[7.28,47.43],[7.31,47.43],[7.34,47.43],[7.38,47.43],[7.41,47.44],[7.43,47.46],[7.41,47.49],[7.44,47.49],[7.48,47.49],[7.5,47.52],[7.48,47.54],[7.52,47.56],[7.55,47.58],[7.59,47.58],[7.64,47.59],[7.64,47.56],[7.61,47.56],[7.65,47.55],[7.68,47.54],[7.73,47.55],[7.77,47.56],[7.8,47.58],[7.84,47.59],[7.9,47.59],[7.91,47.56],[8.04,47.56],[8.09,47.57],[8.11,47.59],[8.15,47.6],[8.17,47.61],[8.23,47.62],[8.28,47.62],[8.31,47.59],[8.35,47.58],[8.42,47.58],[8.45,47.58],[8.49,47.62],[8.52,47.62],[8.55,47.6],[8.58,47.59],[8.58,47.63],[8.61,47.66],[8.57,47.66],[8.52,47.66],[8.49,47.65],[8.46,47.64],[8.41,47.66],[8.39,47.68],[8.43,47.72],[8.44,47.74],[8.47,47.77],[8.54,47.77],[8.56,47.8],[8.6,47.79],[8.61,47.76],[8.63,47.78],[8.67,47.78],[8.69,47.76],[8.72,47.75],[8.7,47.72],[8.72,47.69],[8.77,47.69],[8.8,47.72],[8.83,47.71],[8.85,47.69],[8.88,47.66],[8.94,47.65],[8.98,47.66],[9.02,47.68],[9.13,47.67],[9.18,47.67],[9.24,47.66],[9.27,47.65],[9.55,47.53],[9.59,47.48],[9.62,47.47],[9.65,47.45],[9.65,47.41],[9.6,47.36],[9.59,47.33],[9.55,47.3],[9.52,47.26],[9.49,47.21],[9.48,47.18],[9.5,47.15],[9.51,47.11],[9.49,47.08],[9.56,47.05],[9.6,47.05],[9.65,47.06],[9.86,47.02],[9.87,46.98],[9.86,46.95],[9.9,46.91],[10.01,46.89],[10.05,46.87],[10.11,46.85],[10.16,46.85],[10.2,46.87],[10.22,46.89],[10.24,46.92],[10.27,46.92],[10.3,46.94],[10.34,46.98],[10.37,47],[10.4,46.99],[10.42,46.96],[10.45,46.94],[10.46,46.92],[10.45,46.89]];
  const place = (lo, la) => [(lo - 8.23) * .86, -(la - 46.82) * 1.25];
  // Language regions, simplified: 0 German, 1 French, 2 Italian, 3 Romansh
  const region = (lo, la) => {
    if (inside(lo, la, [[8.38, 46.46], [8.62, 46.6], [8.98, 46.6], [9.1, 46.46], [9.35, 46.5], [9.35, 45.7], [8.3, 45.9]])) return 2;
    if (la < 46.4 && ((lo > 9.45 && lo < 9.72 && la < 46.37) || (lo > 10.03 && la < 46.4))) return 2;
    if (lo < (la > 47.13 ? 7.38 : la > 46.9 ? 7.08 : la > 46.45 ? 7.18 : 7.48)) return 1;
    return (lo > 8.7 && lo < 9.35 && la > 46.62 && la < 46.8) || (lo > 9.55 && lo < 10.5 && la > 46.43 && la < 46.9 && la < 46.5 + (lo - 9.4) * .42) ? 3 : 0;
  };
  const height = (lo, la) => {
    const chain = (pts, w) => { let d = 9; for (let i = 1; i < pts.length; i++) d = Math.min(d, segDist(lo, la, pts[i - 1], pts[i])); return Math.exp(-d * d / w); };
    const rough = .8 + .2 * Math.sin(lo * 41 + la * 13) * Math.cos(la * 53 - lo * 9);
    return rough * Math.max(.36 * chain([[6.9, 45.95], [7.65, 45.98], [8.1, 46.15], [8.5, 46.45], [9.2, 46.5], [9.95, 46.4]], .02),
      .34 * chain([[7.05, 46.3], [7.6, 46.42], [8.1, 46.55], [8.6, 46.75], [9.3, 46.9], [9.95, 46.85]], .018),
      .09 * chain([[6.15, 46.45], [6.8, 46.95], [7.5, 47.3], [8.1, 47.42]], .012));
  };
  const CITIES = [[8.27, 47.4], [6.15, 46.2], [8.96, 46.01], [7.45, 46.95], [9.53, 46.85], [7.59, 47.55], [9.37, 47.42]];
  function swiss() {
    const n = count(40000), p = new Float32Array(n * 4), e = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) {
      const u = i / n; let q, x = [7, 0];
      if (u < .72) {
        let lo, la; do { lo = 5.9 + rnd() * 4.65; la = 45.78 + rnd() * 2.06; lo = Math.round(lo * 26) / 26; la = Math.round(la * 38) / 38; } while (!inside(lo, la, CH));
        const [a, b] = place(lo + (rnd() - .5) * .03, la + (rnd() - .5) * .02), h = height(lo, la), step = Math.round(h * 30) / 30;
        q = [a, rnd() < .7 ? step : rnd() * step, b, h > .26 ? 2 : 0]; x[1] = region(lo, la);
      } else if (u < .82) {
        const k = Math.floor(rnd() * CH.length), A = CH[k], B = CH[(k + 1) % CH.length], t = rnd(), lo = A[0] + (B[0] - A[0]) * t, la = A[1] + (B[1] - A[1]) * t, [a, b] = place(lo, la);
        q = [a, -.06 * Math.floor(rnd() * 3) / 2, b, 0]; x[1] = region(lo, la);
      } else if (u < .95) {
        const k = 1 + i % (CITIES.length - 1), a = place(...CITIES[0]), b = place(...CITIES[k]), t = rnd(), d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        q = [jit(a[0] + (b[0] - a[0]) * t, .008), height(...CITIES[k]) * t + Math.sin(t * Math.PI) * (.12 + d * .3), jit(a[1] + (b[1] - a[1]) * t, .008), 2]; x = [4, t + k * .29];
      } else {
        const c = CITIES[i % CITIES.length], [a, b] = place(...c), s = .035 * (1 + i % 2), t = rnd() * 2 - 1, side = i >> 2 & 3;
        q = [a + (side < 2 ? t * s : side === 2 ? s : -s), height(...c) + .02, b + (side < 2 ? (side ? s : -s) : t * s), 2]; x = [0, 0];
      }
      p.set(q, i * 4); e.set(x, i * 2);
    }
    return { n, forms: [p], e, tags: CITIES.slice(0, 4).map((c) => { const [a, b] = place(...c); return [a, height(...c) + .14, b]; }) };
  }
  const models = (n, ...names) => () => { const k = count(n); return { n: k, forms: names.map((m) => MODELS[m](k)), e: new Float32Array(k * 2) }; };

  /* ---------- Scenes: what is built and how the camera looks at it ----------
     f = zoom per form, off = position on screen (right, up), yaw / pit = angle, sw = how far it sways */
  // Centre the saucer and wheels as well as the main body during every rotation.
  const heroForms = () => {
    const w = models(34000, "mark", "cup", "scissors", "car")();
    for (const k of [1,3]) {
      const form=w.forms[k];
      for (let i=1; i<form.length; i+=4) form[i]+=k===1 ? .14 : .16;
    }
    return w;
  };
  const SCENES = {
    hero: { make: heroForms,
      f: [2.93, 2.48, 2.84, 2.72], off: [0, 0], nf: .98, yaw: [-.36, .3, -.28, -.42],
      pit: [.22, .3, .08, .17], sw: .25, move: .72, dust: 1 },
    lake: { make: lake, f: [2.6], off: [.16, -.1], noff: [-.05, -.1], nf: .62, yaw: [0], pit: [.09], sw: .05, move: .3 },
    laundry: { make: models(26000, "washer", "shirt", "van"), f: [2.55, 2.4, 2.5], off: [-.42, .02], nf: .92, yaw: [-.45, .3, -.4], pit: [.2, .08, .16], sw: .3 },
    swiss: { make: swiss, f: [2.35], off: [0, .02], nf: .84, yaw: [0], pit: [.82], sw: .16, move: .5 },
    process: { make: models(24000, "chat", "wire", "page", "live"), f: [2.6, 2.6, 2.6, 2.6], off: [0, 0], nf: .95, yaw: [-.3, .35, -.4, .3], pit: [.1, .12, .16, .12], sw: .22 },
    contact: { make: models(24000, "mark", "page", "pages", "phone"), f: [3.3, 3, 3, 2.9], off: [0, 0], nf: .95, yaw: [-.45, -.4, -.25, .4], pit: [.16, .16, .1, .1], sw: .3 }
  };

  /* ---------- Drawing ---------- */
  const VERT = `
attribute vec4 a,b;attribute float s;attribute vec2 e;
uniform float t,m,asp,px,f;uniform vec2 rot,off,ptr,sun;uniform vec4 reg;
varying vec3 col;varying float lit;
void main(){
  float k=clamp(t*1.7-s*.7,0.,1.);k=k*k*(3.-2.*k);
  vec4 w=mix(a,b,k);vec3 q=w.xyz;float fly=sin(k*3.14159);
  q+=fly*.5*vec3(sin(s*91.+q.y*3.),cos(s*57.+q.x*3.),sin(s*133.));
  float g=e.x,l=.4+.6*fract(s*17.)+fly*.3;if(g==9.)l*=1.5;
  if(g==5.)q.x+=sun.x*(3.6-q.z)/6.5;
  if(g==1.||g==5.)q.y+=.02*sin(q.x*4.+m*1.1)+.018*sin(q.z*7.-m*1.5+q.x*2.);
  if(g==2.)q.xy+=sun;
  if(g==5.)l*=.4+pow(.5+.5*sin(m*2.2+s*99.),3.);
  if(g==6.){q.x+=.5*sin(m*.09);q.y+=.012*sin(m*1.1);l*=1.2;}
  if(g==4.){float u=fract(e.y-m*.24);l=.2+3.*pow(max(0.,1.-u*5.),2.);}
  if(g==7.){float r=e.y<.5?reg.x:e.y<1.5?reg.y:e.y<2.5?reg.z:reg.w;l*=.34+1.15*r;}
  if(g==8.){l*=.7;}else l*=1.+.35*step(.985,fract(s*43.+m*.11));
  float c=cos(rot.x),n=sin(rot.x);q=vec3(c*q.x+n*q.z,q.y,-n*q.x+c*q.z);
  c=cos(rot.y);n=sin(rot.y);q=vec3(q.x,c*q.y-n*q.z,n*q.y+c*q.z);
  float z=3.6-q.z;if(z<.3){gl_Position=vec4(9.);return;}
  vec2 h=q.xy*f/z;h.x/=asp;h+=off;vec2 d=(h-ptr)*vec2(asp,1.);float r=length(d);
  h+=normalize(d+1e-4)*vec2(1./asp,1.)*.055*smoothstep(.24,0.,r);
  float near=clamp((q.z+1.1)/2.2,0.,1.);
  col=mix(vec3(.08,.24,.95),vec3(.36,.72,1.),smoothstep(.1,.75,near));
  col=mix(col,vec3(.55,.3,1.),clamp(w.w,0.,1.)*(1.-step(1.5,w.w)));
  col=mix(col,g==2.||g==5.?vec3(1.,.93,.8):vec3(.88,.96,1.),step(1.5,w.w)*.9);
  lit=l*(g==2.||g==4.?1.:.42+.62*near);
  gl_Position=vec4(h,0.,1.);gl_PointSize=clamp(px*(.75+.8*fract(s*29.))*3.6/z,1.,px*2.6);
}`;
  const FRAG = "precision mediump float;varying vec3 col;varying float lit;uniform float opacity;void main(){gl_FragColor=vec4(col*lit,lit*opacity);}";

  class Scene {
    constructor(el) {
      this.el = el; this.v = SCENES[el.dataset.scene]; this.k = 0; this.t = 1; this.sun = [0, 0]; this.sunTo = [0, 0];
      this.reg = [1, 1, 1, 1]; this.regTo = [1, 1, 1, 1]; this.ptr = [9, 9]; this.want = [0, 0]; this.tags = $$("[data-tag]", el.parentElement);
      this.hero = el.dataset.scene === "hero";
      this.map = el.dataset.scene === "swiss";
      this.frame = (n) => { this.raf = 0; if (!this.on || document.hidden || !(this.gl || this.ctx)) return;
        if (!this.ctx || !this.last || n / 1000 - this.last >= .032 || this.paused || calm.matches) this.draw(n / 1000);
        if (!calm.matches && !this.paused) this.wake(); };
      new IntersectionObserver((x) => {
        this.on = x[x.length - 1].isIntersecting;
        if (this.on) { this.last=0; if (!this.gl && !this.dead) this.start(); this.wake(); }
      }, { rootMargin: "120px" }).observe(el);
      document.addEventListener("visibilitychange", () => this.wake());
      addEventListener("resize", () => this.wake(), { passive: true });
      el.addEventListener("webglcontextlost", (e) => { e.preventDefault(); this.el.parentElement.classList.remove("ready"); this.gl = null;
        if (this.map) { this.dead=true; this.fallback(); this.wake(); } });
      el.addEventListener("webglcontextrestored", () => { if (!this.ctx) { this.start(); this.wake(); } });
      calm.addEventListener("change", () => this.wake());
      const host = el.closest("section");
      host.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch" || this.paused || calm.matches) return;
        const b = el.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * 2 - 1, y = 1 - (e.clientY - b.top) / b.height * 2, m = this.v.move || 1;
        this.ptr = [x, y]; this.want = [clamp(x, -1, 1) * .4 * m, -clamp(y, -1, 1) * .2 * m];
      }, { passive: true });
      host.addEventListener("pointerleave", () => { this.ptr = [9, 9]; this.want = [0, 0]; });
    }
    wake() { if (this.on && (this.gl || this.ctx) && !this.raf && !document.hidden) { this.raf = requestAnimationFrame(this.frame); } }
    start() {
      let gl;
      try { gl = this.gl = this.el.getContext("webgl", { alpha: true, antialias: false, powerPreference: "low-power" }); }
      catch { this.gl = null; }
      if (!gl) { this.dead = true; this.fallback(); return; }
      this.initPoints();
      this.linkProgram(gl);
    }
    initPoints() {
      if (!this.w) {
        const w = this.w = this.v.make(), extra = this.v.dust ? count(800) : 0;
        if (extra) { // a few loose pixels floating around the hero
          const dust = new Float32Array(extra * 4), n = w.n + extra, e = new Float32Array(n * 2);
          for (let i = 0; i < extra; i++) { dust.set([jit(0, 6), jit(0, 4.4), jit(-.6, 4), 0], i * 4); e[(w.n + i) * 2] = 8; }
          w.forms = w.forms.map((f) => { const o = new Float32Array(n * 4); o.set(f); o.set(dust, w.n * 4); return o; }); w.n = n; w.e = e;
        }
        this.s = new Float32Array(w.n).map(rnd);
      }
    }
    linkProgram(gl) {
      const make = (type, src) => { const x = gl.createShader(type); gl.shaderSource(x, src); gl.compileShader(x); return x; };
      const P = gl.createProgram(); gl.attachShader(P, make(gl.VERTEX_SHADER, VERT)); gl.attachShader(P, make(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(P);
      if (!gl.getProgramParameter(P, gl.LINK_STATUS)) { this.dead = true; this.gl = null; this.fallback(); return; }
      this.el.parentElement.classList.add("ready");gl.useProgram(P); this.u = {};
      gl.uniform1f(gl.getUniformLocation(P, "opacity"),(this.hero || this.map) ? 1 : 0);
      for (const n of ["t", "m", "asp", "px", "f", "rot", "off", "ptr", "sun", "reg"]) this.u[n] = gl.getUniformLocation(P, n);
      const buffer = (n, data, size) => {
        const b = gl.createBuffer(), l = gl.getAttribLocation(P, n);
        gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, 0, 0); return b;
      };
      this.A = this.B = this.w.forms[this.k]; this.t = 1;
      this.ba = buffer("a", this.A, 4); this.bb = buffer("b", this.B, 4); buffer("s", this.s, 1); buffer("e", this.w.e, 2);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
      this.rot = [this.v.yaw[this.k], this.v.pit[this.k]]; this.sun = this.sunTo.slice();
    }
    fallback() {
      if (!this.hero && !this.map) { this.el.hidden = true; return; }
      this.el.style.visibility = "hidden";
      // Use the same 3D models and perspective if WebGL is unavailable.
      const canvas = document.createElement("canvas");
      canvas.className = this.el.className;
      canvas.setAttribute("aria-hidden", "true");
      this.ctx = canvas.getContext("2d");
      if (!this.ctx) return;
      this.el.after(canvas);
      this.initPoints();
      this.rot = [this.v.yaw[this.k], this.v.pit[this.k]];
      this.A = this.B = this.w.forms[this.k];
      this.el.parentElement.classList.add("ready");
    }
    drawPoints(W,H,f,m,off) {
      const ctx = this.ctx, c = ctx.canvas;
      if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
      // Batch into one image upload instead of thousands of individual draw calls.
      if (!this.image || this.image.width !== W || this.image.height !== H) this.image=ctx.createImageData(W,H);
      const pixels=this.image.data;
      pixels.fill(0);
      const [yaw,tilt] = this.rot, C = Math.cos(yaw), S = Math.sin(yaw), K = Math.cos(tilt), T = Math.sin(tilt);
      const size = this.map ? Math.max(1.25,H/205) : Math.max(1.2,H/285);
      const count = Math.min(this.w.n, this.map ? (narrow.matches ? 15500 : 30000) : (narrow.matches ? 9200 : 16500));
      const palette = [[3,52,158],[13,103,223],[31,162,250],[86,201,255],[180,241,255]];
      const stride = this.w.n / count;
      for (let j=0; j<count; j++) {
        const i = Math.floor(j*stride), a = i*4, seed = this.s[i];
        let t = clamp(this.t*1.7-seed*.7,0,1);
        t = t*t*(3-2*t);
        const fly = t===1 ? 0 : Math.sin(t*Math.PI)*.5;
        const x = this.A[a]*(1-t)+this.B[a]*t + (fly ? fly*Math.sin(seed*91) : 0);
        const y = this.A[a+1]*(1-t)+this.B[a+1]*t + (fly ? fly*Math.cos(seed*57) : 0);
        const z = this.A[a+2]*(1-t)+this.B[a+2]*t + (fly ? fly*Math.sin(seed*133) : 0);
        const d = C*z-S*x, depth = K*d+T*y, scale=H*.5*f/(3.6-depth);
        const px = W*.5*(1+off[0])+(C*x+S*z)*scale, py = H*.5*(1-off[1])-(K*y-T*d)*scale;
        if (this.map) {
          // Region weights, arc pulses and labels share the WebGL scene's geometry.
          const group=this.w.e[2*i], key=this.w.e[2*i+1];
          const region=group===7, arc=group===4, peak=this.B[a+3]>1.5;
          const lit=region ? this.reg[key] : 1;
          const phase=key-m*.24, pulse=arc && phase-Math.floor(phase)<.08;
          const r=Math.max(1,Math.round(size*(pulse?1.55:arc?.63:.64+seed*.64)));
          const left=Math.floor(px), top=Math.floor(py);
          if(left<0||top<0||left+r>W||top+r>H)continue;
          const brightness=(.65+seed*.35)*(.18+.82*lit);
          const lum=arc?(pulse?1:.46):brightness;
          const R=(peak?207:24)*lum, G=(peak?241:165+70*seed)*lum, B=255*lum;
          for(let row=0;row<r;row++){
            let o=((top+row)*W+left)*4;
            for(let col=0;col<r;col++,o+=4){
              pixels[o]+=R;pixels[o+1]+=G;pixels[o+2]+=B;
              pixels[o+3]+=arc?225:150+80*lit;
            }
          }
          continue;
        }
        const light = this.B[a+3]>1.5 ? 4 : clamp(Math.floor(1.45+depth*2+seed),0,3);
        const color=palette[light], r=Math.max(1,Math.round(size*(.7+.6*seed)));
        const left=Math.floor(px), top=Math.floor(py);
        if (left<0 || top<0 || left+r>W || top+r>H) continue;
        for(let row=0; row<r; row++) {
          let offset=((top+row)*W+left)*4;
          for(let col=0; col<r; col++,offset+=4) {
            if (!pixels[offset+3]) {
              pixels[offset]=color[0]; pixels[offset+1]=color[1]; pixels[offset+2]=color[2];
              pixels[offset+3]=130+seed*115;
            } else {
              pixels[offset]+=color[0]*.6; pixels[offset+1]+=color[1]*.45; pixels[offset+2]=255;
              pixels[offset+3]=255;
            }
          }
        }
      }
      ctx.putImageData(this.image,0,0);
    }
    go(k) { // rebuild into form k, starting from wherever each pixel is now
      if (k === this.k) return;
      this.k = k; if (!this.gl && !this.ctx) return;
      const gl = this.gl, { A, B, s, t } = this, x = new Float32Array(A.length);
      for (let i = 0; i < s.length; i++) {
        let u = clamp(t * 1.7 - s[i] * .7, 0, 1); u = u * u * (3 - 2 * u);
        for (let j = i * 4; j < i * 4 + 4; j++) x[j] = A[j] + (B[j] - A[j]) * u;
      }
      this.A = x; this.B = this.w.forms[k]; this.t = 0;
      if (this.ctx) { this.wake(); return; }
      gl.bindBuffer(gl.ARRAY_BUFFER, this.ba); gl.bufferData(gl.ARRAY_BUFFER, this.A, gl.DYNAMIC_DRAW);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.bb); gl.bufferData(gl.ARRAY_BUFFER, this.B, gl.DYNAMIC_DRAW);
      this.wake();
    }
    draw(now) {
      const { gl, el, u, v, k } = this, still = calm.matches || this.paused, dt = Math.min(this.hero ? .25 : .05, this.last ? now - this.last : .016); this.last = now;
      const m = still ? 4 : now % 3000, W0 = (this.ctx?.canvas || el).clientWidth, H0 = (this.ctx?.canvas || el).clientHeight; if (!W0 || !H0) return;
      const dpr = Math.min(this.ctx ? 1.5 : narrow.matches ? 2 : 1.75, devicePixelRatio || 1), W = Math.round(W0 * dpr), H = Math.round(H0 * dpr);
      if (el.width !== W || el.height !== H) { el.width = W; el.height = H; }
      const asp = W / H, wide = !narrow.matches, off = wide ? v.off : v.noff || [0, 0], fit = v.off[0] ? 1.6 : 1.05, ease = still ? 1 : 1 - Math.pow(.001, dt * .55);
      const f = this.map ? Math.min(2.52, 1.42*asp) : v.f[k] * (wide ? Math.min(1, asp / fit) : v.nf * Math.min(1, asp / .95));
      this.t = still ? 1 : Math.min(1, this.t + dt / 1.7);
      const yaw = v.yaw[k] + (still ? 0 : Math.sin(m * .38) * v.sw) + this.want[0], pit = v.pit[k] + this.want[1];
      this.rot[0] += (yaw - this.rot[0]) * ease; this.rot[1] += (pit - this.rot[1]) * ease;
      for (let i = 0; i < 2; i++) this.sun[i] += (this.sunTo[i] - this.sun[i]) * (still ? 1 : Math.min(1, dt * 8));
      for (let i = 0; i < 4; i++) this.reg[i] += (this.regTo[i] - this.reg[i]) * (still ? 1 : Math.min(1, dt * 5));
      if (this.ctx) this.drawPoints(W,H,f,m,off);
      else {
        gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(u.t, this.t); gl.uniform1f(u.m, m); gl.uniform1f(u.asp, asp); gl.uniform1f(u.f, f); gl.uniform1f(u.px, dpr * (wide ? 1.75 : 1.35));
        gl.uniform2f(u.rot, ...this.rot); gl.uniform2f(u.off, ...off); gl.uniform2f(u.ptr, ...(still ? [9, 9] : this.ptr)); gl.uniform2f(u.sun, ...this.sun); gl.uniform4f(u.reg, ...this.reg);
        gl.drawArrays(gl.POINTS, 0, this.w.n);
      }
      const pts = this.w.tags || (v.tags && v.tags[k]); // labels that follow a point in the scene
      if (pts) this.tags.forEach((T, i) => {
        const p = pts[i]; if (!p) return;
        const c = Math.cos(this.rot[0]), s = Math.sin(this.rot[0]), C = Math.cos(this.rot[1]), S = Math.sin(this.rot[1]);
        const x = c * p[0] + s * p[2], z0 = -s * p[0] + c * p[2], y = C * p[1] - S * z0, d = 3.6 - (S * p[1] + C * z0);
        const X = (x * f / d / asp + off[0] + 1) / 2 * W0 - T.offsetWidth / 2;
        const Y = (1 - (y * f / d + off[1])) / 2 * H0 - T.offsetHeight + (this.map ? [-11,8,18,9][i] : 0);
        T.style.transform = `translate(${clamp(X, 8, Math.max(8, W0 - T.offsetWidth - 8)).toFixed(1)}px,${Math.max(6, Y).toFixed(1)}px)`;
      });
    }
  }

  const scenes = {};
  $$("canvas[data-scene]").forEach((el) => { scenes[el.dataset.scene] = new Scene(el); });

  PB.hero = scenes.hero;

  /* ---------- Controls ---------- */
  // A row of buttons that rebuilds a scene. It plays by itself until the visitor picks one.
  function player(scene, buttons, ms, onShow) {
    if (!scene) return; let touched = false, k = 0; const n = buttons.length || SCENES[scene.el.dataset.scene].f.length;
    const show = (i) => { k = i; buttons.forEach((b, j) => b.setAttribute("aria-pressed", String(i === j))); scene.go(i); if(scene.el.dataset.scene==="process")scene.el.previousElementSibling.src="/assets/process"+i+".webp"; if (onShow) onShow(i); };
    buttons.forEach((b, i) => b.addEventListener("click", () => { touched = true; show(i); }));
    setInterval(() => { if (!touched && scene.on && !document.hidden && !calm.matches) show((k + 1) % n); }, ms);
    if (!buttons.length && calm.matches) show(n - 1);
  }
  player(scenes.process, $$("#steps button"), 5200);
  // Café sample: the language you pick lights up on the map (English: the whole country)
  const LIGHT = { de: [1, 0, 0, .12], fr: [0, 1, 0, 0], it: [0, 0, 1, 0], en: [.75, .75, .75, .75] };
  const light = (l) => { if (scenes.swiss) { scenes.swiss.regTo = LIGHT[l];
    scenes.swiss.tags.forEach((tag,i)=>tag.classList.toggle("active",l==="en" || l===["de","fr","it","de"][i]));
    scenes.swiss.wake(); } };
  $("#mLangs").addEventListener("click", (e) => { const b = e.target.closest("[data-cafe]"); if (b) light(b.dataset.cafe); });
  light(PB.lang);

  // Glass panels lean towards the mouse
  if (matchMedia("(hover: hover)").matches) $$("[data-tilt]").forEach((el) => {
    const max = +el.dataset.tilt;
    el.addEventListener("pointermove", (e) => {
      if (calm.matches || narrow.matches) return;
      const b = el.getBoundingClientRect();
      el.style.setProperty("--ry", ((e.clientX - b.left) / b.width - .5) * max + "deg"); el.style.setProperty("--rx", (.5 - (e.clientY - b.top) / b.height) * max + "deg");
    });
    el.addEventListener("pointerleave", () => { el.style.removeProperty("--ry"); el.style.removeProperty("--rx"); });
  });
})();
