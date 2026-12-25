/* Fraction Buddies — pixel-art engine. Every sprite is a list of rectangles "x y w h colour;" on a small grid.
   Edit a list to redraw a sprite. Colour keys are in PAL. An outline is added automatically. */
(function () {
  const PAL = {k:'#0e1b4d',w:'#ffffff',c:'#fff1c9',g:'#ffcb52',G:'#e09a1c',y:'#fff08a',s:'#f2c6a0',S:'#d9a07a',b:'#2e63e0',B:'#1a3ba8',l:'#7fc8ff',L:'#c7ecff',v:'#8a7bff',V:'#5a49c9',p:'#ffa8d4',P:'#e0689f',m:'#7ff0c8',M:'#38c99b',r:'#e8505b',R:'#a8283c',t:'#5fe0e0',T:'#2ba3b0',e:'#aab6d8',E:'#6a77a6',o:'#c47a38',O:'#7a3f1f',q:'#e8a05a'};
  const BODY = "3 17 9 21 R;4 17 3 20 r;3 36 4 2 R;8 37 4 1 R;11 30 6 8 B;12 30 4 7 b;18 30 6 8 B;19 30 4 7 b;10 37 8 3 V;17 37 9 3 V;11 37 6 1 v;18 37 7 1 v;"
    + "10 18 15 12 b;11 18 4 9 l;21 19 3 10 B;10 28 15 2 G;16 28 4 2 y;16 21 4 4 g;17 22 2 2 y;14 16 7 2 E;"
    + "0 19 10 13 V;1 20 8 11 v;2 21 3 5 l;4 24 4 4 g;5 25 2 2 y;3 30 6 1 V;7 17 6 6 e;8 18 2 1 L;8 19 4 3 E;22 16 7 7 e;23 17 3 1 L;24 19 4 3 E;26 21 4 4 e;"
    + "9 5 15 11 e;10 5 6 2 L;10 7 2 5 L;20 6 4 9 E;13 9 11 2 k;20 9 2 1 w;13 11 10 5 s;13 15 10 1 S;22 12 1 3 S;15 0 3 2 p;13 2 5 2 p;10 3 4 3 P;8 5 3 2 P;";
  const S = {
    warrior: {w:44,h:40,d: BODY + "31 6 5 16 w;31 6 1 16 L;34 6 2 16 e;32 4 3 2 w;33 2 1 2 w;28 21 11 2 g;28 23 11 1 G;32 24 3 5 V;31 29 5 2 g;30 22 4 3 s"},
    warriorAtk: {w:44,h:40,d: BODY + "32 20 12 5 w;32 20 12 1 L;32 24 12 1 e;30 17 2 11 g;30 17 1 11 y;27 21 3 3 V;25 21 2 3 g;28 20 4 5 s"},
    slime: {w:28,h:17,d:"10 0 8 1 a;7 1 14 1 a;5 2 18 1 a;3 3 22 2 a;1 5 26 3 a;0 8 28 8 a;1 16 26 1 A;1 13 26 3 A;7 3 6 2 z;5 5 3 4 z;9 8 3 4 k;18 8 3 4 k;10 8 1 2 w;19 8 1 2 w;13 13 4 1 k;12 12 1 1 k;17 12 1 1 k;6 11 3 2 p;21 11 3 2 p"},
    star4: {w:13,h:13,o:0,d:"6 0 1 13 g;0 6 13 1 g;5 5 3 3 y;6 6 1 1 w;6 2 1 3 y;6 8 1 3 y;2 6 3 1 y;8 6 3 1 y;1 1 1 1 p;11 1 1 1 p;1 11 1 1 p;11 11 1 1 p"},
    crystal: {w:14,h:16,d:"4 0 6 2 L;1 2 12 3 L;0 5 14 3 l;1 8 6 6 t;7 8 6 6 v;3 14 8 2 V;4 3 2 1 w;2 5 2 1 w"},
    heart: {w:9,h:8,d:"1 0 3 1 r;5 0 3 1 r;0 1 9 3 r;1 4 7 1 r;2 5 5 1 r;3 6 3 1 r;4 7 1 1 r;1 1 2 1 p"},
    gem: {w:12,h:14,d:"3 0 6 2 L;1 2 10 2 l;0 4 12 3 t;1 7 10 2 T;3 9 6 2 b;5 11 2 2 B;2 2 3 1 w;1 4 3 1 L"},
    crown: {w:14,h:11,d:"0 0 2 2 y;6 0 2 2 y;12 0 2 2 y;0 2 14 7 g;1 3 12 1 y;0 8 14 3 G;6 5 2 2 r;2 5 2 2 t;10 5 2 2 t"},
    chest: {w:20,h:16,d:"2 0 16 1 o;1 1 18 5 o;2 1 16 1 q;1 6 18 2 g;1 8 18 7 o;1 13 18 2 O;3 1 2 13 G;15 1 2 13 G;8 6 4 5 g;9 8 2 2 O;1 8 18 1 O;2 2 4 1 q"},
    cloud: {w:32,h:13,d:"2 6 28 7 w;6 3 9 5 w;14 0 10 8 w;21 4 8 4 w;2 11 28 2 L;6 9 8 2 L"},
    book: {w:14,h:14,d:"1 1 12 12 V;2 2 10 10 c;7 2 1 10 e;3 4 3 1 e;3 6 3 1 e;9 4 3 1 e;9 6 3 1 e;1 11 12 2 B"},
    banner: {w:10,h:16,d:"0 0 10 1 g;1 1 8 11 v;1 12 3 3 v;6 12 3 3 v;2 3 6 2 g;3 6 4 3 y;2 1 2 9 V"},
    shield: {w:14,h:16,d:"1 0 12 9 b;2 9 10 3 b;3 12 8 2 b;5 14 4 1 b;6 0 2 15 g;1 4 12 2 g;2 1 3 3 l;1 7 3 2 B"},
    sword: {w:13,h:16,d:"5 0 3 9 w;5 0 1 9 L;7 0 1 9 e;2 9 9 2 g;5 11 3 4 V;5 15 3 1 g"},
    moon: {w:12,h:12,d:"2 0 8 12 y;0 2 12 8 y;5 1 7 10 _;7 2 5 8 _;2 3 2 2 g;3 7 2 2 g"},
    sun: {w:12,h:12,o:0,d:"5 0 2 2 y;5 10 2 2 y;0 5 2 2 y;10 5 2 2 y;2 2 2 2 y;8 2 2 2 y;2 8 2 2 y;8 8 2 2 y;3 3 6 6 g;4 4 4 4 y"},
    slash: {w:22,h:22,o:0,d:"0 0 5 4 w;3 3 5 4 w;6 6 5 4 w;9 9 5 4 w;12 12 5 4 y;15 15 5 4 g;0 1 3 3 L;18 18 4 4 g"},
    scroll: {w:14,h:14,d:"1 1 12 12 c;1 1 12 2 e;1 11 12 2 e;3 4 8 1 E;3 6 8 1 E;3 8 6 1 E"},
    note: {w:12,h:13,d:"3 1 8 2 B;3 1 2 9 B;9 3 2 7 B;1 9 4 3 B;7 10 4 3 B"},
    speaker: {w:12,h:12,d:"0 4 3 4 B;3 3 2 6 B;5 2 2 8 B;8 3 1 6 V;10 1 1 10 V"},
    flag: {w:12,h:14,d:"1 0 1 14 e;2 1 9 5 p;2 1 9 1 w;2 5 9 1 P"}
  };
  function paint(def, pal) {
    pal = pal || {}; const w = def.w + 2, h = def.h + 2, c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d'); c.className = 'px';
    def.d.split(';').forEach(t => { const a = t.trim().split(' '); if (a.length < 5) return; const n = a.slice(0, 4).map(Number);
      if (a[4] === '_') x.clearRect(n[0] + 1, n[1] + 1, n[2], n[3]); else { x.fillStyle = pal[a[4]] || PAL[a[4]]; x.fillRect(n[0] + 1, n[1] + 1, n[2], n[3]); } });
    if (def.o !== 0) { const im = x.getImageData(0, 0, w, h), d = im.data, o = new Uint8ClampedArray(d), A = (i, j) => i >= 0 && j >= 0 && i < w && j < h && d[(j * w + i) * 4 + 3] > 0;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (!A(i, j) && (A(i - 1, j) || A(i + 1, j) || A(i, j - 1) || A(i, j + 1))) { const n = (j * w + i) * 4; o[n] = 14; o[n + 1] = 27; o[n + 2] = 77; o[n + 3] = 255; }
      x.putImageData(new ImageData(o, w, h), 0, 0); }
    return c;
  }
  const SLIMES = {green:{a:'#6fe39a',A:'#2fb06e',z:'#d4ffe2'}, blue:{a:'#5fc0ff',A:'#2f7fe0',z:'#d4f1ff'}, violet:{a:'#a99bff',A:'#6a55d8',z:'#e6e0ff'}, pink:{a:'#ff9bd0',A:'#d0589c',z:'#ffe0f1'}};
  function sprite(name, scale, pal) { const c = paint(S[name], pal || (name === 'slime' ? SLIMES.green : null)); c.style.width = c.width * (scale || 4) + 'px'; c.style.height = c.height * (scale || 4) + 'px'; c.setAttribute('aria-hidden', 'true'); return c; }
  function hydrate(root) { (root || document).querySelectorAll('[data-sprite]').forEach(el => { if (el.firstChild) return; const n = el.dataset.sprite;
    el.appendChild(sprite(n, +el.dataset.s || 4, n === 'slime' ? SLIMES[el.dataset.c || 'green'] : null)); }); }

  /* ----- Hero scenery: drawn at half-pixel detail on a 640x360 canvas, then scaled up crisp ----- */
  const rnd = s => () => (s = s * 16807 % 2147483647) / 2147483647, tri = t => Math.abs(((t % 2) + 2) % 2 - 1);
  const SKY = {light:['#7ea8ff','#98bcff','#b3c8ff','#d3cdfb','#f2cfee','#ffe3d0'], dark:['#050a2e','#0a1250','#13207a','#243098','#4a3ab0','#8a55c0']};
  const COL = {
    light:{far:'#b9c6f4',far2:'#d3dcfb',near:'#98a9ea',near2:'#b4c0f4',stone:'#f6f1ff',stone2:'#cfc4ee',roof:'#ff9ccd',roof2:'#c864a8',win:'#ffd479',grass:'#8ff0b8',grass2:'#4fcf90',path:'#ffe6b8',rock:'#a897e0',rock2:'#8470c0',leaf:'#5fd8a8',leaf2:'#2fa888',trunk:'#7a6aa8',flag:'#ff7fb8',gate:'#4a3a82',bush:'#3fb898',pet:['#ffb3d1','#ffffff','#ffe58a'],rib:[['#9ff0d6','#ffb3d1','#ffe58a'],['#c9bfff','#8fc3ff','#ffffff']],cry:['#e8f6ff','#8fd8ff','#a99bff']},
    dark:{far:'#2a3a8f',far2:'#3b4fb0',near:'#233487',near2:'#3a4cb4',stone:'#5a66b0',stone2:'#3b4488',roof:'#9a6bf0',roof2:'#5a3aa8',win:'#ffe27a',grass:'#2a9a7d',grass2:'#1d7a66',path:'#6a6aa8',rock:'#40447a',rock2:'#2c3060',leaf:'#1f8a8a',leaf2:'#146670',trunk:'#4a3070',flag:'#ff7ac8',gate:'#10153d',bush:'#18787a',pet:['#ff9ccd','#ffffff','#ffe27a'],rib:[['#3fd0c0','#b06bff','#ff7ac8'],['#5a6aff','#8fc3ff','#c9bfff']],cry:['#bfe9ff','#5fa8ff','#a06bff']}};
  function scene(c, dark) {
    const W = 320, H = 180, x = c.getContext('2d'); c.width = W * 2; c.height = H * 2; x.setTransform(2, 0, 0, 2, 0, 0);
    const sky = dark ? SKY.dark : SKY.light, C = dark ? COL.dark : COL.light, q = v => Math.round(v * 2) / 2;
    const R = (a, b, w, h, col) => { x.fillStyle = col; x.fillRect(q(a), q(b), q(w) || .5, q(h) || .5); };
    sky.forEach((s, i) => R(0, i * 20, W, i == 5 ? H : 20, s));
    for (let i = 0; i < 5; i++) for (let px = 0; px < W; px++) { const y = (i + 1) * 20; if (px % 2 == 0) { R(px, y - 1, 1, 1, sky[i + 1]); R(px, y - 3, 1, .5, sky[i + 1]); } else { R(px, y - 2, 1, .5, sky[i + 1]); R(px, y, 1, 1, sky[i]); } }
    x.globalAlpha = dark ? .12 : .2; for (let gy = 0; gy < 90; gy += 20) for (let gx = (gy / 20 % 2) * 10; gx < W + 10; gx += 20) for (let k = 0; k <= 10; k++) { R(gx + 10 - k, gy + k, 1, 1, '#fff'); R(gx + 10 + k, gy + k, 1, 1, '#fff'); R(gx + 10 - k, gy + 20 - k, 1, 1, '#fff'); R(gx + 10 + k, gy + 20 - k, 1, 1, '#fff'); } x.globalAlpha = 1;
    const spark = (sx, sy, s, col) => { R(sx - s, sy, s * 2 + 1, 1, col); R(sx, sy - s, 1, s * 2 + 1, col); R(sx - 1, sy - 1, 3, 3, '#fff'); R(sx - s / 2, sy - s / 2, 1, 1, col); R(sx + s / 2, sy + s / 2, 1, 1, col); R(sx - s / 2, sy + s / 2, 1, 1, col); R(sx + s / 2, sy - s / 2, 1, 1, col); };
    const rr = rnd(7); for (let i = 0; i < (dark ? 110 : 22); i++) { const sx = rr() * W | 0, sy = rr() * 95 | 0, big = rr(); R(sx, sy, .5 + (big > .6 ? .5 : 0), .5 + (big > .6 ? .5 : 0), '#fff'); if (big > .9) spark(sx, sy, 3, dark ? '#9ad0ff' : '#fff'); }
    const sx = 262, sy = 34, body = dark ? '#fff6c8' : '#fff0a0';
    for (let r = -12; r <= 12; r++) { const w = 12 - Math.abs(r); R(sx - w, sy + r, w * 2 + 1, 1, body); }
    if (!dark) { [[-1, -19, 3, 4], [-1, 16, 3, 4], [-20, -1, 4, 3], [16, -1, 4, 3], [-14, -14, 3, 3], [12, -14, 3, 3], [-14, 12, 3, 3], [12, 12, 3, 3]].forEach(a => R(sx + a[0], sy + a[1], a[2], a[3], '#ffe58a')); for (let r = -6; r <= 6; r++) R(sx - (6 - Math.abs(r)), sy + r, (6 - Math.abs(r)) * 2 + 1, 1, '#fffbd8'); }
    else { R(sx - 4, sy - 5, 4, 3, '#d9d2a0'); R(sx + 3, sy + 3, 3, 3, '#d9d2a0'); R(sx - 2, sy + 6, 2, 2, '#d9d2a0'); }
    const ribbon = (y0, amp, ph, t, cols) => { x.globalAlpha = dark ? .7 : .85; for (let px = 0; px < W; px += .5) { const y = y0 + amp * Math.sin(px / 52 + ph) + amp * .35 * Math.sin(px / 17 + ph * 2); cols.forEach((col, k) => R(px, y + k * t, .5, t, col)); } x.globalAlpha = 1; };
    ribbon(58, 14, 0, 3, C.rib[0]); ribbon(92, 12, 2, 3, C.rib[1]);
    const shoot = (a, b, len) => { for (let i = 0; i < len; i++) { x.globalAlpha = 1 - i / len; R(a - i, b + i * .35, 1, Math.max(.5, 2 * (1 - i / len)), '#fff'); } x.globalAlpha = 1; spark(a, b, 4, '#ffd479'); };
    shoot(120, 18, 60); shoot(60, 40, 36);
    const ridge = (base, amp, seed, col, hi, snow) => { for (let px = 0; px < W; px += .5) { const h = base - amp * (tri((px + seed) / 46) * .65 + tri((px + seed * 2) / 19) * .35); R(px, h, .5, H - h, col); R(px, h, .5, 2, hi); if (snow && h < base - amp * .75) R(px, h, .5, 4, '#fff'); } };
    ridge(112, 44, 10, C.far, C.far2, 1); ridge(126, 30, 80, C.near, C.near2);
    const crystal = (cx, cy, s) => { for (let r = -s; r <= s; r++) { const w = s - Math.abs(r); R(cx - w, cy + r, w, 1, r < -s / 2 ? C.cry[0] : C.cry[1]); R(cx, cy + r, w, 1, r < -s / 2 ? C.cry[1] : C.cry[2]); } R(cx - 1, cy - s + 2, 2, 1, '#fff'); R(cx - w0(s), cy, 1, 1, '#fff'); };
    const w0 = s => s - 1;
    [[34, 40, 7], [96, 30, 5], [208, 26, 6], [300, 52, 5], [20, 100, 4], [250, 96, 4]].forEach(a => crystal(a[0], a[1], a[2]));
    const brick = (a, b, w, h) => { R(a, b, w, h, C.stone); for (let yy = 3; yy < h; yy += 4) { R(a, b + yy, w, 1, C.stone2); for (let xx = ((yy >> 2) % 2) * 3; xx < w; xx += 6) R(a + xx, b + yy - 3, 1, 3, C.stone2); } R(a + w - 3, b, 3, h, C.stone2); R(a, b + 4, w, 1, '#e8b850'); };
    const roof = (cx, top, half) => { for (let i = 0; i < half; i++) R(cx - i, top + i, i * 2 + 1, 1, i % 3 == 2 ? C.roof2 : C.roof); R(cx - half, top + half, half * 2 + 1, 2, '#e8b850'); };
    const win = (a, b) => { R(a - 1, b - 1, 4, 8, C.stone2); R(a, b, 2, 6, C.win); R(a, b, 2, 1, '#fff'); };
    const crenel = (a, b, w) => { for (let i = 0; i < w; i += 8) R(a + i, b - 4, 5, 4, C.stone); };
    const cx = 160, base = 134;
    brick(cx - 84, base - 30, 168, 30); crenel(cx - 84, base - 30, 168);
    [-64, 64].forEach(o => { const t = cx + o; brick(t - 11, base - 66, 22, 66); roof(t, base - 84, 15); win(t - 1, base - 56); win(t - 1, base - 40); R(t, base - 100, 1, 12, '#fff'); R(t + 1, base - 100, 8, 5, C.flag); });
    brick(cx - 26, base - 72, 52, 72); crenel(cx - 26, base - 72, 52); win(cx - 14, base - 60); win(cx + 12, base - 60); win(cx - 14, base - 44); win(cx + 12, base - 44);
    brick(cx - 13, base - 108, 26, 40); roof(cx, base - 134, 19); win(cx - 1, base - 98); win(cx - 1, base - 84); R(cx, base - 152, 1, 18, '#fff'); R(cx + 1, base - 152, 10, 6, C.flag); R(cx + 1, base - 147, 10, 1, '#fff'); spark(cx, base - 156, 3, '#ffd479');
    R(cx - 8, base - 24, 16, 24, C.gate); R(cx - 6, base - 26, 12, 3, C.gate); for (let k = 0; k < 5; k++) R(cx - 7 + k * 3, base - 22, 1, 22, '#e8b850');
    const isle = (ix, iy, w) => { for (let i = 0; i < 16; i++) R(ix - w / 2 + i, iy + 5 + i, w - i * 2, 1, i % 4 == 3 ? C.rock2 : C.rock); R(ix - w / 2 - 2, iy, w + 4, 5, C.grass); R(ix - w / 2 - 2, iy, w + 4, 2, C.leaf); R(ix - 1, iy - 12, 3, 12, C.trunk); R(ix - 6, iy - 22, 13, 10, C.leaf); R(ix - 4, iy - 26, 9, 5, C.leaf2); R(ix - 6, iy - 15, 13, 2, C.leaf2); };
    isle(46, 66, 38); isle(222, 78, 28);
    const fr = rnd(21), fl = () => C.pet[fr() * 3 | 0];
    for (let px = 0; px < W; px += .5) { const y = 138 + tri(px / 70) * 9; R(px, y, .5, H - y, C.grass); R(px, y, .5, 3, C.leaf); for (let yy = y + 8; yy < H; yy += 7) if ((px * 2 + yy) % 4 < 2) R(px, yy, .5, .5, C.grass2); }
    for (let yy = 136; yy < H; yy++) { const w = 6 + (yy - 136) * 1.1; R(cx - w / 2, yy, w, 1, C.path); if (yy % 6 == 0) R(cx - w / 2 + 3, yy, 2, 1, C.stone2); }
    const bush = (bx, by, w) => { R(bx - w / 2, by, w, 10, C.leaf2); R(bx - w / 2 + 4, by - 5, w - 8, 6, C.leaf); R(bx - w / 2 + 9, by - 9, w - 18, 5, C.bush); for (let i = 0; i < w * .9; i++) R(bx - w / 2 + 2 + fr() * (w - 4), by - 9 + fr() * 17, 1, 1, fl()); };
    bush(30, 150, 56); bush(78, 160, 40); bush(244, 154, 40); bush(298, 164, 48);
    const fx0 = 108, fy = 150; R(fx0 - 18, fy, 36, 5, C.stone2); R(fx0 - 18, fy - 2, 36, 2, C.stone); R(fx0 - 2, fy - 14, 4, 12, C.stone); R(fx0 - 9, fy - 17, 18, 3, C.stone); R(fx0 - .5, fy - 32, 1, 15, '#d9f2ff'); for (let i = 0; i < 12; i++) R(fx0 - 9 + i * 1.6, fy - 15 + (i % 3), .5, 2, '#d9f2ff'); R(fx0 - 16, fy, 32, 1, '#bfe9ff');
    for (let i = 0; i < 70; i++) { const fx = fr() * W | 0, fy2 = 146 + fr() * 32 | 0; R(fx, fy2, 1, 1, fl()); if (i % 3 == 0) R(fx, fy2 - 1, .5, 1, C.leaf2); }
    const tx = 286, ty = 104; R(tx - 3, ty, 6, 50, C.trunk); R(tx - 3, ty, 2, 50, C.rock2); for (let k = 0; k < 6; k++) { const w = 62 - k * 8; R(tx - w / 2 + (k % 2 ? 3 : -3), ty - 8 - k * 7, w, 9, k % 2 ? C.leaf : C.bush); R(tx - w / 2 + (k % 2 ? 3 : -3), ty - 8 - k * 7, w, 2, C.grass); }
    for (let vx = tx - 30; vx < tx + 30; vx += 4) { const len = 10 + fr() * 26; R(vx, ty - 4, 1, len, C.leaf2); R(vx + 1, ty - 4, .5, len * .6, C.leaf); if (fr() > .6) R(vx, ty - 4 + len, 1, 1, C.pet[0]); }
    for (let i = 0; i < 26; i++) R(tx - 30 + fr() * 60, ty - 40 + fr() * 36, 1, 1, fl());
  }
  /* ----- Page background tiles (different pattern per page) ----- */
  function tile(page, dark) {
    const c = document.createElement('canvas'); c.width = c.height = 16; const x = c.getContext('2d'), R = (a, b, w, h, col) => { x.fillStyle = col; x.fillRect(a, b, w, h); };
    const A = dark ? ['rgba(120,140,255,.14)', 'rgba(255,255,255,.07)', 'rgba(190,150,255,.2)'] : ['rgba(60,110,220,.12)', 'rgba(255,255,255,.38)', 'rgba(130,90,230,.2)'];
    if (page === 'home') { for (let i = 0; i < 8; i++) { R(8 - i, i, 1, 1, A[2]); R(8 + i, i, 1, 1, A[2]); R(8 - i, 15 - i, 1, 1, A[2]); R(8 + i, 15 - i, 1, 1, A[2]); } R(7, 7, 2, 2, A[1]); }
    else if (page === 'about') { R(0, 5, 16, 1, A[0]); R(0, 13, 16, 1, A[0]); R(3, 0, 1, 16, A[2]); R(8, 8, 3, 1, A[1]); R(10, 1, 4, 1, A[1]); }
    else if (page === 'goals') { R(7, 4, 2, 2, A[2]); R(7, 10, 2, 2, A[2]); R(4, 7, 2, 2, A[2]); R(10, 7, 2, 2, A[2]); R(7, 7, 2, 2, A[1]); }
    else if (page === 'originality') { R(8, 0, 1, 1, A[1]); for (let i = 0; i < 7; i++) { R(8 - i, 8 - i, 1, 1, A[2]); R(8 + i, 8 - i, 1, 1, A[2]); } R(1, 8, 14, 1, A[0]); R(4, 11, 8, 1, A[0]); R(7, 13, 2, 1, A[0]); }
    else if (page === 'copyright') { R(7, 3, 2, 2, A[2]); R(6, 4, 4, 1, A[2]); R(7, 11, 2, 2, A[1]); R(1, 8, 1, 1, A[1]); R(14, 8, 1, 1, A[1]); }
    else { for (let i = 0; i < 16; i++) { const y = 6 + Math.round(3 * Math.sin(i / 16 * 6.283)); R(i, y, 1, 1, A[0]); R(i, y + 6, 1, 1, A[2]); } }
    return c.toDataURL();
  }
  function rebuild() { const dark = document.documentElement.dataset.theme === 'dark', sc = document.getElementById('scene'); if (sc) scene(sc, dark);
    document.documentElement.style.setProperty('--tile', 'url(' + tile(document.body.dataset.page, dark) + ')'); }
  window.FBArt = {sprite, hydrate, rebuild, SLIMES, sprites: Object.keys(S)};
})();
