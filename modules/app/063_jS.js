// bytes 1517554-1534163 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function j$(e, { scribble: t = !0, passes: n = 2 } = {}) {
  let { w: r, h: i, k: a } = e,
    o = cQ(e.seed + 5),
    s = g$(r, i, a);
  if ((e.cut && k$(s.g, e.cut, e), SQ(e.g, r, i, o() * 256, o() * 256), t && n > 1)) {
    let t = g$(r, i, a);
    (w$(t.g, e.c), _Q(t.g, r, i, fQ(), o() * 256, o() * 256, e.flute), w$(s.g, t.c), C$(t.c));
  }
  (t && _Q(e.g, r, i, fQ(), o() * 256, o() * 256, e.flute),
    w$(s.g, e.c),
    e.lines && (_Q(e.lines.g, r, i, mQ(), o() * 128, o() * 128, e.flute), w$(s.g, e.lines.c), C$(e.lines.c)),
    e.cut && A$(s.g, e.cut, e));
  let c = g$(r, i, a);
  return (
    $Q(s.g, c.g, r, i, 0.19, o() * 256, o() * 256, e.flute),
    C$(c.c),
    C$(e.c),
    (e.c = s.c),
    (e.g = s.g),
    (e.lines = null),
    (e.done = !0),
    e
  );
}
function M$(e, t, n, r = 1, i = u$) {
  let a = S$(e),
    o = t.pts,
    s = o?.length ?? 0;
  if (((n *= 1.9), a.save(), (a.strokeStyle = i), (a.globalAlpha = r), s < 6)) {
    ((a.lineWidth = n), a.stroke(t), a.restore());
    return;
  }
  let c = cQ(s * 31 + Math.round(o[0][0] * 7 + o[0][1] * 3)),
    l = m$(c, 9),
    u = m$(c, 11),
    d = m$(c, 11),
    f = (e, t, n) => {
      let r = o[((e % s) + s) % s],
        i = (e / s) * 11 + n;
      return [r[0] + (u(i) - 0.5) * t, r[1] + (d(i + 5) - 0.5) * t];
    },
    p = s < 30 ? 1 : 2 + +(c() < 0.4),
    m = Math.floor(c() * s);
  for (let e = 0; e < 2; e++) {
    let t = n * (e === 0 ? 0.45 : 1.1),
      i = e * 3.7;
    a.globalAlpha = r * (e === 0 ? 1 : 0.5);
    for (let r = 0; r < p; r++) {
      if (e === 1 && (r !== Math.floor(c() * p) || c() < 0.4)) continue;
      let o = e === 1 ? 0.5 : 1,
        u = m + Math.floor((r * s) / p) - 1 - Math.floor(c() * 2),
        d = u + Math.floor((s / p) * o) + 2 + Math.floor(c() * 3),
        h = f(d, t, i),
        g = f(d - 1, t, i),
        _ = Math.hypot(h[0] - g[0], h[1] - g[1]) || 1,
        v = n * (0.6 + c() * 1.6),
        y = [h[0] + ((h[0] - g[0]) / _) * v, h[1] + ((h[1] - g[1]) / _) * v];
      for (let r = u; r < d; r += 3) {
        ((a.lineWidth = n * (e === 0 ? 1 : 0.55) * (0.8 + 0.4 * l((r / s) * 9 + i))),
          a.beginPath(),
          a.moveTo(...f(r, t, i)));
        for (let e = r + 1; e <= Math.min(r + 3, d); e++) a.lineTo(...f(e, t, i));
        (r + 3 >= d && a.lineTo(...y), a.stroke());
      }
    }
  }
  a.restore();
}
function N$(e, t, n, r, i, a, o, s, c, l = 1) {
  (e.save(), (e.strokeStyle = u$), (e.globalAlpha = s * 0.55), (e.lineWidth = l * 2.2));
  let u = Math.cos(o),
    d = Math.sin(o),
    f = Math.hypot(r - t, i - n),
    p = (t + r) / 2,
    m = (n + i) / 2;
  e.beginPath();
  let h = 1;
  for (let t = -f / 2; t < f / 2; t += a * 1.4) {
    let n = p - d * t + (c() - 0.5) * a,
      r = m + u * t + (c() - 0.5) * a;
    (e.lineTo(n + (h * u * f) / 2, r + (h * d * f) / 2), (h = -h));
  }
  (e.stroke(), e.restore());
}
function P$(e, t, n, r, i, a, o, s, c, l, u = 0) {
  (e.save(), (e.strokeStyle = o), (e.globalAlpha = s), (e.lineWidth = c));
  for (let o = 0; o < t; o++) {
    let t = n + l() * (i - n),
      o = r + l() * (a - r),
      s = (i - n) * (0.15 + l() * 0.35),
      d = u + (l() - 0.5) * 0.25;
    (e.beginPath(),
      e.moveTo(t, o),
      e.quadraticCurveTo(
        t + Math.cos(d) * s * 0.5,
        o + Math.sin(d) * s * 0.5 + (l() - 0.5) * c * 2,
        t + Math.cos(d) * s,
        o + Math.sin(d) * s,
      ),
      e.stroke());
  }
  e.restore();
}
var F$ = (e) => [parseInt(e.slice(1, 3), 16), parseInt(e.slice(3, 5), 16), parseInt(e.slice(5, 7), 16)],
  I$ = ([e, t, n], r, i = 1) =>
    `rgba(${Math.min(255, Math.round(e * r))},${Math.min(255, Math.round(t * r))},${Math.min(255, Math.round(n * r))},${i})`;
function L$(e, t, n, r, i, a, o, s) {
  let c = F$(a),
    l = i - r;
  (e.save(), (e.lineCap = `round`));
  for (let i = 0; i < s; i++) {
    let i = (n - t) * (0.12 + o() * 0.3),
      a = l * (0.22 + o() * 0.3),
      s = 0.9 + o() * 0.2,
      u = t - i * 0.3 + o() * (n - t + i * 0.3),
      d = r - a * 0.3 + o() * (l + a * 0.3),
      f = (o() - 0.5) * 0.08,
      p = Math.cos(f),
      m = Math.sin(f),
      h = (o() - 0.5) * a * 1.2,
      g = new Path2D();
    (g.moveTo(u, d),
      g.quadraticCurveTo(u + (p * i) / 2 - m * h, d + (m * i) / 2 + p * h, u + p * i, d + m * i),
      (e.globalAlpha = 0.9),
      (e.strokeStyle = I$(c, s)),
      (e.lineWidth = a),
      e.stroke(g));
    for (let t = 0, n = 5 + Math.floor(o() * 6); t < n; t++) {
      let t = (o() - 0.5) * a * 0.85,
        n = o() < 0.5;
      ((e.globalAlpha = 0.12 + o() * 0.2),
        (e.strokeStyle = I$(c, n ? s * 1.18 : s * 0.8)),
        (e.lineWidth = 0.5 + o() * 0.9),
        e.save(),
        e.translate(-m * t, p * t),
        e.stroke(g),
        e.restore());
    }
    ((e.globalAlpha = 0.22),
      (e.lineWidth = 0.9),
      (e.strokeStyle = I$(c, 1.3)),
      e.save(),
      e.translate(m * a * 0.48, -p * a * 0.48),
      e.stroke(g),
      e.restore(),
      (e.strokeStyle = I$(c, 0.62)),
      e.save(),
      e.translate(-m * a * 0.5, p * a * 0.5),
      e.stroke(g),
      e.restore());
  }
  e.restore();
}
function R$(e, t, n, r, i, a, o) {
  for (let [s, c] of i) {
    let i = new Path2D(),
      l = Math.max(4, Math.round((n - t) / 36));
    i.moveTo(t - 10, r + 10);
    for (let e = 0; e <= l; e++) i.lineTo(t - 10 + ((n - t + 20) * e) / l, s + (a() - 0.5) * o * 2);
    (i.lineTo(n + 10, r + 10), i.closePath(), (e.fillStyle = c), e.fill(i));
  }
}
var z$ = 26;
function B$(e, t, n, r = 0.7, i = 0) {
  let a = cQ(11 + i * 7),
    o = t + z$,
    s = v$(e, o, n),
    c = cQ(11),
    l = [
      [-40, -20],
      [-40, -40],
      [-20, -40],
      [e + 20, -40],
      [e + 40, -40],
      [e + 40, -20],
      [e + 40, t + 8],
    ];
  for (let n = 1; n < 10; n++) l.push([e + 40 - ((e + 80) * n) / 10, t + 6 + c() * 12]);
  (l.push([-40, t + 8]),
    D$(
      s,
      [p$(l, c, 2)],
      5,
      (n) => {
        let i = [
          [-20, `#3b5fc9`],
          [r * t * 0.32, `#6f63c9`],
          [r * t * 0.55, `#c86aa8`],
          [r * t * 0.72, `#ff8a4a`],
          [r * t * 0.88, `#ffd23f`],
          [r * t, `#38a6d8`],
          [r * t + (t - r * t) * 0.45, `#2a84c4`],
        ];
        R$(n, 0, e, o, i, c, 7);
        for (let r = i.length - 1; r >= 0; r--) {
          let s = i[r][0],
            c = r + 1 < i.length ? i[r + 1][0] : o + 10;
          L$(n, -20, e + 20, s, c, i[r][1], a, Math.round(24 + ((c - s) / t) * 120 + e / 40));
        }
      },
      { spillAmp: 0 },
    ),
    j$(s, { scribble: !1 }));
  let u = e * 0.62,
    d = new Path2D();
  d.moveTo(u, -10);
  for (let e = 0; e <= o; e += 24) d.lineTo(u + (c() - 0.5) * 1.6, e);
  (s.g.save(),
    (s.g.globalCompositeOperation = `source-atop`),
    (s.g.strokeStyle = `rgba(36,20,6,0.42)`),
    (s.g.lineWidth = 2.2),
    s.g.translate(-0.8, 0),
    s.g.stroke(d),
    s.g.translate(1.6, 0),
    (s.g.strokeStyle = `rgba(255,238,206,0.4)`),
    (s.g.lineWidth = 0.8),
    s.g.stroke(d),
    s.g.restore());
  for (let n = t * 0.08; n < t; n += t * (0.2 + c() * 0.12))
    l$(s.g, u + (c() - 0.5) * 6, n, Math.min(e, t) * 0.1, Math.min(e, t) * 0.035, (c() - 0.5) * 0.25, c);
  let f = s.g.createRadialGradient(
    e / 2,
    t * 0.45,
    Math.min(e, t) * 0.25,
    e / 2,
    t * 0.45,
    Math.hypot(e, t) * 0.65,
  );
  return (
    f.addColorStop(0, `rgba(0,0,0,0)`),
    f.addColorStop(1, `rgba(30,14,30,0.4)`),
    (s.g.globalCompositeOperation = `source-atop`),
    (s.g.fillStyle = f),
    s.g.fillRect(0, 0, e, o),
    (s.g.globalCompositeOperation = `source-over`),
    s
  );
}
function V$(e, t, n = 0) {
  let r = e + e * 0.04 * 2,
    i = v$(r, r, t),
    { g: a } = i,
    o = cQ(21),
    s = r / 2,
    c = e * 0.3,
    l = [];
  for (let t = 0; t < 24; t++) {
    let r = (t / 24) * Math.PI * 2 - Math.PI / 2 + (n * Math.PI) / 12,
      i = t % 2 ? c * 1.08 : e * (t % 4 ? 0.45 : 0.49);
    l.push([s + Math.cos(r) * i, s + Math.sin(r) * i]);
  }
  let u = p$(l, o, 1.2),
    d = p$(h$(s, s, c, c, 18, o, 0.03), o, 1.5);
  (D$(i, [u, d], e * 0.022, (e) => {
    ((e.fillStyle = `#ff9418`),
      e.fillRect(0, 0, r, r),
      P$(e, 14, 0, 0, r, r, `#ffb85a`, 0.4, 3, o, 0.8),
      (e.fillStyle = `#ffd21f`),
      e.fill(d),
      P$(e, 10, s - c, s - c, s + c, s + c, `#ffe27a`, 0.35, 4, o, -0.6));
  }),
    M$(a, u, e * 0.012),
    M$(a, d, e * 0.016));
  let f = y$(i);
  ((f.strokeStyle = u$), (f.lineWidth = e * 0.022));
  for (let e of [-1, 1])
    (f.beginPath(),
      f.arc(s + e * c * 0.36, s - c * 0.12, c * 0.13, 0.15 * Math.PI, 0.85 * Math.PI),
      f.stroke());
  (f.beginPath(),
    f.arc(s, s + c * 0.12, c * 0.3, 0.2 * Math.PI, 0.8 * Math.PI),
    f.stroke(),
    (f.fillStyle = `rgba(240,90,80,0.7)`));
  for (let e of [-1, 1])
    (f.beginPath(),
      f.ellipse(s + e * c * 0.58, s + c * 0.18, c * 0.14, c * 0.09, 0, 0, Math.PI * 2),
      f.fill());
  return (
    (i.strings = [
      [s - c * 0.5, s - c * 0.86],
      [s + c * 0.5, s - c * 0.86],
    ]),
    i
  );
}
function H$(e, t, n, r = 0) {
  let i = e * 0.52,
    a = v$(e, i, n),
    { g: o } = a,
    s = cQ(t + r * 7),
    c = i * 0.8,
    l = [];
  for (let t = 0; t < 5; t++) {
    let n = t === 1 || t === 2;
    l.push({
      x: e * (0.16 + (0.68 * t) / 4),
      y: c - i * (n ? 0.3 : 0.16),
      R: e * (n ? 0.17 : 0.12) * (0.9 + s() * 0.2),
    });
  }
  let u = [],
    d = e * 0.05,
    f = e * 0.95;
  for (let t = d; t <= f + 0.1; t += e / 48) {
    let e = c - i * 0.06;
    for (let n of l) {
      let r = t - n.x;
      Math.abs(r) < n.R && (e = Math.min(e, n.y - Math.sqrt(n.R * n.R - r * r)));
    }
    u.push([t, e]);
  }
  (u.push([f, c]), u.push([e * 0.7, c + i * 0.06]), u.push([e * 0.3, c + i * 0.05]), u.push([d, c]));
  let p = p$(u, s, 1.2);
  return (
    D$(a, [p], e * 0.02, (t) => {
      (R$(
        t,
        0,
        e,
        i,
        [
          [-10, `#fffaf2`],
          [i * 0.68, `#d8cbd6`],
        ],
        s,
        i * 0.04,
      ),
        P$(t, 8, 0, i * 0.2, e, i * 0.6, `#ffffff`, 0.5, 5, s),
        t.save(),
        (t.strokeStyle = u$),
        (t.globalAlpha = 0.35),
        (t.lineWidth = e * 0.007));
      for (let e of l.slice(1, 4))
        (t.beginPath(), t.arc(e.x, e.y + e.R * 0.35, e.R * 0.55, 1.15 * Math.PI, 1.75 * Math.PI), t.stroke());
      t.restore();
    }),
    M$(o, p, e * 0.011),
    (a.strings = [
      [l[1].x, l[1].y - l[1].R * 0.8],
      [l[3].x, l[3].y - l[3].R * 0.8],
    ]),
    a
  );
}
function U$(e, t, n, r = 0) {
  let i = e * 0.5,
    a = v$(e, i, n),
    { g: o } = a,
    s = cQ(t),
    c = p$(
      (r
        ? [
            [0.02, 0.72],
            [0.18, 0.48],
            [0.36, 0.36],
            [0.5, 0.5],
            [0.64, 0.36],
            [0.82, 0.46],
            [0.98, 0.7],
            [0.84, 0.62],
            [0.66, 0.58],
            [0.55, 0.8],
            [0.45, 0.8],
            [0.34, 0.58],
            [0.16, 0.64],
          ]
        : [
            [0.02, 0.42],
            [0.18, 0.12],
            [0.36, 0.2],
            [0.5, 0.5],
            [0.64, 0.2],
            [0.82, 0.1],
            [0.98, 0.4],
            [0.84, 0.32],
            [0.66, 0.42],
            [0.55, 0.72],
            [0.45, 0.72],
            [0.34, 0.42],
            [0.16, 0.34],
          ]
      ).map(([t, n]) => [t * e, n * i]),
      s,
      1.2,
    );
  return (
    D$(a, [c], e * 0.03, (t) => {
      ((t.fillStyle = `#fbfaf6`),
        t.fillRect(0, 0, e, i),
        (t.fillStyle = `#7d8590`),
        t.fillRect(0, 0, e * 0.14, i),
        t.fillRect(e * 0.86, 0, e * 0.14, i),
        (t.fillStyle = `#f2a03a`),
        t.beginPath(),
        t.ellipse(e * 0.5, i * 0.66, e * 0.035, i * 0.05, 0, 0, Math.PI * 2),
        t.fill());
    }),
    M$(o, c, e * 0.022),
    (a.strings = [[e * 0.5, i * 0.5]]),
    a
  );
}
function W$(e, t, n, r, i, a = 0) {
  let o = v$(e, t, i),
    { g: s } = o,
    c = cQ(n + a * 7),
    l = Math.max(90, t * 1.05),
    u = t * 0.22,
    d = t * 0.16,
    f = [];
  for (let t = -l * 0.5; t <= e + l; t += l) {
    let e = a
      ? [
          [0, 0.55],
          [0.3, 0.14],
          [0.54, -0.36],
          [0.7, -0.62],
          [0.84, -0.5],
          [0.8, -0.22],
          [0.9, 0.2],
          [1, 0.55],
        ]
      : [
          [0, 0.55],
          [0.28, 0.1],
          [0.5, -0.42],
          [0.66, -0.7],
          [0.8, -0.55],
          [0.76, -0.3],
          [0.86, 0.15],
          [1, 0.55],
        ];
    for (let [n, r] of e) f.push([t + n * l, u + d + r * d]);
  }
  (f.push([e + l, t]), f.push([-l * 0.5, t]));
  let p = p$(f, c, 1.5);
  D$(o, [p], t * 0.025, (n) => {
    (R$(
      n,
      0,
      e,
      t,
      [
        [-10, r[0]],
        [u + d * 1.3, r[1]],
        [u + d + (t - u - d) * 0.55, r[2]],
      ],
      c,
      d * 0.25,
    ),
      P$(n, Math.round(e / 30), 0, u + d, e, t, r[0], 0.35, 3, c),
      n.save(),
      (n.strokeStyle = `#f4fbff`),
      (n.lineWidth = t * 0.06),
      (n.globalAlpha = 0.9),
      n.translate(0, t * 0.035),
      n.stroke(p),
      n.restore());
  });
  let m = y$(o);
  (M$(s, p, Math.max(1.6, t * 0.018)),
    m.save(),
    (m.strokeStyle = u$),
    (m.lineWidth = Math.max(1.2, t * 0.012)));
  for (let n = -l * 0.5; n <= e + l; n += l) {
    let e = n + l * 0.66,
      r = u + d - 0.25 * d;
    m.beginPath();
    for (let t = 0; t < 1.6 * Math.PI; t += 0.2) {
      let n = d * 0.42 * (1 - t / (2.2 * Math.PI)),
        i = e + Math.cos(t + Math.PI) * n,
        a = r + Math.sin(t + Math.PI) * n;
      t === 0 ? m.moveTo(i, a) : m.lineTo(i, a);
    }
    (m.stroke(), (m.globalAlpha = 0.6), m.beginPath());
    let i = u + d * 2 + c() * (t - u - d * 2) * 0.6;
    (m.moveTo(n + l * 0.1, i),
      m.quadraticCurveTo(n + l * 0.35, i - 4, n + l * 0.6, i),
      m.stroke(),
      (m.globalAlpha = 1));
  }
  return (
    m.restore(),
    (o.sticks = [
      [e * 0.3, t * 0.9],
      [e * 0.7, t * 0.9],
    ]),
    o
  );
}
function G$(e, t, n, r = 0) {
  let i = v$(e, t, n),
    { g: a } = i,
    o = cQ(31),
    s = p$(
      [
        [0.04, 1],
        [0.1, 0.72],
        [0.2, 0.55],
        [0.16, 0.36],
        [0.3, 0.18],
        [0.46, 0.06],
        [0.62, 0.1],
        [0.74, 0.26],
        [0.7, 0.42],
        [0.84, 0.58],
        [0.9, 0.8],
        [0.97, 1],
      ].map(([n, r]) => [n * e, r * t]),
      o,
      2,
    );
  D$(i, [s], e * 0.025, (n) => {
    ((n.fillStyle = `#a08e7a`),
      n.fillRect(0, 0, e, t),
      (n.fillStyle = `#6f5f52`),
      n.fill(
        p$(
          [
            [e * 0.62, -5],
            [e + 5, -5],
            [e + 5, t + 5],
            [e * 0.7, t + 5],
            [e * 0.66, t * 0.5],
          ],
          o,
          3,
        ),
      ));
    for (let r = 0; r < 9; r++) {
      let r = e * (0.2 + o() * 0.6),
        i = t * (0.15 + o() * 0.75),
        a = e * (0.08 + o() * 0.1);
      ((n.fillStyle = o() < 0.5 ? `rgba(255,240,220,0.18)` : `rgba(40,25,15,0.16)`),
        n.fill(p$(h$(r, i, a, a * 0.7, 6, o, 0.25), o, 2)));
    }
    (N$(n, e * 0.55, 0, e, t, 5, 1.1, 0.3, o),
      (n.fillStyle = `#6f9a3a`),
      n.fill(p$(h$(e * (0.46 + r * 0.04), t * 0.08, e * 0.2, t * 0.05, 9, o, 0.2), o, 2)),
      (n.fillStyle = `#f4fbff`),
      n.fill(p$(h$(e * 0.5, t * 0.99, e * (0.55 + r * 0.08), t * (0.06 + r * 0.035), 14, o, 0.25), o, 3)));
  });
  let c = y$(i);
  (M$(a, s, e * 0.016), c.save(), (c.strokeStyle = u$), (c.lineWidth = e * 0.008));
  for (let n = 0; n < 5; n++) {
    let n = e * (0.25 + o() * 0.5),
      r = t * (0.2 + o() * 0.6);
    (c.beginPath(), c.moveTo(n, r));
    for (let i = 0; i < 3; i++)
      ((n += (o() - 0.5) * e * 0.12), (r += t * (0.03 + o() * 0.05)), c.lineTo(n, r));
    c.stroke();
  }
  return (c.restore(), (i.sticks = [[e * 0.5, t * 0.95]]), i);
}
function K$(e, t, n, r = 0) {
  let i = v$(e, t, n),
    { g: a } = i,
    o = cQ(41),
    s = t * 0.36,
    c = p$(
      [
        [0, s - t * 0.02],
        [0.25, s - t * 0.06],
        [0.5, s - t * 0.02],
        [0.7, s + t * 0.06],
        [0.8, s + t * 0.2],
        [0.86, s + t * 0.38],
        [0.95, s + t * 0.5],
        [1, t],
        [0, t],
      ].map(([t, n]) => [t * e, n]),
      o,
      2,
    ),
    l = p$(
      [
        [e * 0.3, s],
        [e * 0.33, s - t * 0.18],
        [e * 0.36, s - t * 0.28],
        [e * 0.39, s - t * 0.28],
        [e * 0.36, s - t * 0.16],
        [e * 0.35, s],
      ],
      o,
      1,
    ),
    u = p$(h$(e * (0.38 + r * 0.03), s - t * (0.3 + r * 0.01), e * 0.2, t * 0.075, 14, o, 0.18), o, 2);
  D$(i, [c, l, u], e * 0.012, (n) => {
    (R$(
      n,
      0,
      e,
      t,
      [
        [-10, `#c39f72`],
        [s + (t - s) * 0.55, `#9c7f60`],
      ],
      o,
      t * 0.03,
    ),
      n.save(),
      (n.strokeStyle = `rgba(70,45,25,0.35)`),
      (n.lineWidth = 2));
    for (let r = 1; r < 7; r++) {
      let i = s + ((t - s) * r) / 7;
      (n.beginPath(), n.moveTo(0, i));
      for (let t = 0; t <= e; t += 24) n.lineTo(t, i + (o() - 0.5) * 6 + t * 0.05);
      n.stroke();
    }
    (n.restore(),
      N$(n, e * 0.6, s, e, t, 5, 1.15, 0.28, o),
      (n.fillStyle = `#7ea444`),
      n.fill(
        p$(
          [
            [-5, s - t * 0.06],
            [e * 0.3, s - t * 0.1],
            [e * 0.62, s - t * 0.04],
            [e * 0.76, s + t * 0.08],
            [e * 0.6, s + t * 0.06],
            [e * 0.3, s + t * 0.03],
            [-5, s + t * 0.04],
          ],
          o,
          2,
        ),
      ),
      (n.fillStyle = `#7a4b2a`),
      n.fill(l),
      (n.fillStyle = `#3f6f3a`),
      n.fill(u),
      P$(n, 6, e * 0.2, s - t * 0.34, e * 0.56, s - t * 0.27, `#5f9150`, 0.6, 4, o));
  });
  let d = y$(i);
  (M$(a, c, e * 0.008),
    M$(a, l, e * 0.007),
    M$(a, u, e * 0.008),
    d.save(),
    (d.strokeStyle = `#3e6a25`),
    (d.lineWidth = 1.6));
  for (let n = 0; n < 18; n++) {
    let n = o() * e * 0.72,
      i = s - t * 0.04 + o() * t * 0.05;
    for (let e = -1; e <= 1; e++)
      (d.beginPath(),
        d.moveTo(n, i),
        d.lineTo(n + e * 4 + (r ? 3 : -1) + (o() - 0.5) * 3, i - 8 - o() * 6),
        d.stroke());
  }
  return (d.restore(), (i.sticks = [[e * 0.5, t * 0.95]]), i);
}
function q$(e, t, n = 0, r = !1) {
  let i = e * 0.86,
    a = v$(e, i, t),
    { g: o } = a,
    s = cQ(51),
    c = (t) => t.map(([t, n]) => [t * e, n * i]),
    l = p$(
      c([
        [0.05, 0.56],
        [0.02, 0.44],
        [0.1, 0.48],
        [0.22, 0.54],
        [0.42, 0.51],
        [0.6, 0.54],
        [0.78, 0.6],
        [0.84, 0.75],
        [0.76, 0.92],
        [0.5, 0.97],
        [0.2, 0.93],
        [0.08, 0.8],
      ]),
      s,
      1.5,
    ),
    u = 0.66,
    d = 0.3,
    f = 0.19,
    p = p$(h$(e * u, i * d, e * f, i * f * 1.08, 16, s, 0.025), s, 1),
    m = p$(
      c([
        [0.56, 0.4],
        [0.78, 0.4],
        [0.8, 0.64],
        [0.54, 0.66],
      ]),
      s,
      1,
    ),
    h = n
      ? [
          p$(
            c([
              [0.8, 0.3],
              [0.95, 0.26],
              [0.99, 0.31],
              [0.93, 0.36],
              [0.8, 0.37],
            ]),
            s,
            0.8,
          ),
          p$(
            c([
              [0.8, 0.39],
              [0.93, 0.42],
              [0.97, 0.47],
              [0.9, 0.5],
              [0.8, 0.45],
            ]),
            s,
            0.8,
          ),
        ]
      : [
          p$(
            c([
              [0.8, 0.31],
              [0.95, 0.33],
              [0.99, 0.38],
              [0.94, 0.43],
              [0.8, 0.42],
            ]),
            s,
            0.8,
          ),
        ],
    g = p$(
      [
        ...h$(e * u, i * d, e * 0.202, i * 0.21720000000000003, 14, s, 0.01, Math.PI).slice(0, 8),
        [e * 0.8405, i * 0.27999999999999997],
        [e * 0.7100000000000001, i * 0.26],
        [e * 0.56, i * 0.31],
        [e * 0.46, i * 0.33999999999999997],
      ],
      s,
      0.6,
    );
  D$(a, r ? [p, m, ...h, g] : [l, p, m, ...h, g], e * 0.022, (t) => {
    ((t.fillStyle = `#ddd8cf`),
      t.fillRect(0, 0, e, i),
      (t.fillStyle = `#7b4a2d`),
      t.fill(p$(h$(e * 0.73, i * 0.7, e * 0.14, i * 0.19, 12, s, 0.05), s, 1)),
      (t.fillStyle = `#3a3532`),
      t.fill(
        p$(
          c([
            [0.02, 0.44],
            [0.16, 0.52],
            [0.14, 0.66],
            [0.04, 0.6],
          ]),
          s,
          1,
        ),
      ),
      N$(t, 0, i * 0.78, e, i, 4, -0.3, 0.22, s),
      (t.fillStyle = `#1f6b4a`),
      t.fill(m),
      t.fill(p),
      P$(t, 4, e * 0.52, i * 0.18, e * 0.8, i * 0.42, `#3fa07a`, 0.6, 3, s, -0.5),
      (t.strokeStyle = `#fbfaf3`),
      (t.lineWidth = i * 0.035),
      t.beginPath(),
      t.moveTo(e * 0.55, i * 0.56),
      t.quadraticCurveTo(e * 0.68, i * 0.6, e * 0.8, i * 0.54),
      t.stroke(),
      (t.fillStyle = `#f08a24`));
    for (let e of h) t.fill(e);
    if (
      ((t.fillStyle = `#23201e`),
      t.fill(g),
      t.save(),
      t.clip(g),
      (t.fillStyle = `rgba(0,0,0,0.35)`),
      t.fillRect(e * 0.47000000000000003, i * 0.27, e * f * 2, i * 0.08),
      (t.strokeStyle = `rgba(255,255,255,0.5)`),
      (t.lineWidth = e * 0.018),
      t.beginPath(),
      t.arc(e * 0.64, i * 0.32, e * f * 0.75, 1.12 * Math.PI, 1.45 * Math.PI),
      t.stroke(),
      (t.strokeStyle = `rgba(255,255,255,0.2)`),
      (t.lineWidth = e * 0.008),
      t.beginPath(),
      t.arc(e * u, i * 0.4, e * f * 1.05, 1.2 * Math.PI, 1.8 * Math.PI),
      t.stroke(),
      t.restore(),
      r)
    )
      return;
    let n = p$(
      c([
        [0.2, 0.62],
        [0.42, 0.58],
        [0.58, 0.66],
        [0.54, 0.8],
        [0.32, 0.82],
        [0.16, 0.74],
      ]),
      s,
      1,
    );
    ((t.fillStyle = `#a9a39a`),
      t.fill(n),
      (t.fillStyle = `#2f5fb3`),
      t.fillRect(e * 0.24, i * 0.7, e * 0.14, i * 0.05),
      M$(t, n, e * 0.01, 0.9));
  });
  let _ = y$(a);
  (r || M$(o, l, e * 0.016), M$(o, m, e * 0.012, r ? 1 : 0.5), M$(o, p, e * 0.016));
  for (let t of h) M$(o, t, e * 0.012);
  M$(o, g, e * 0.013);
  let v = e * 0.73,
    y = i * 0.33499999999999996,
    b = e * 0.075;
  return (
    _.save(),
    (_.lineCap = `round`),
    (_.strokeStyle = u$),
    (_.lineWidth = i * 0.05),
    _.beginPath(),
    _.moveTo(e * 0.465, i * 0.37),
    _.quadraticCurveTo(e * 0.6000000000000001, i * 0.32, v, y),
    _.stroke(),
    (_.strokeStyle = `#efebe3`),
    (_.lineWidth = i * 0.034),
    _.stroke(),
    (_.fillStyle = `#efebe3`),
    _.beginPath(),
    _.ellipse(v, y, b, b * 0.95, 0.15, 0, Math.PI * 2),
    _.fill(),
    (_.fillStyle = `#ff8a1f`),
    _.beginPath(),
    _.ellipse(v + b * 0.06, y, b * 0.66, b * 0.62, 0.15, 0, Math.PI * 2),
    _.fill(),
    (_.fillStyle = `rgba(255,240,200,0.9)`),
    _.beginPath(),
    _.ellipse(v - b * 0.18, y - b * 0.22, b * 0.2, b * 0.13, -0.5, 0, Math.PI * 2),
    _.fill(),
    (_.strokeStyle = u$),
    (_.lineWidth = e * 0.011),
    _.beginPath(),
    _.ellipse(v, y, b, b * 0.95, 0.15, 0, Math.PI * 2),
    _.stroke(),
    _.beginPath(),
    _.ellipse(v + b * 0.06, y, b * 0.66, b * 0.62, 0.15, 0, Math.PI * 2),
    _.stroke(),
    _.restore(),
    (a.sticks = [[e * 0.45, i * 0.9]]),
    a
  );
}
function J$(e, t, n, r = 0) {
  let i = v$(e, t, n),
    { g: a } = i,
    o = cQ(61),
    s = [];
  for (let n = 0; n <= e; n += e / 10)
    s.push([n, t * (0.22 + 0.12 * Math.sin((n / e) * 7 + 1) + o() * 0.04)]);
  (s.push([e, t]), s.push([0, t]));
  let c = p$(s, o, 2);
  D$(i, [c], t * 0.03, (n) => {
    R$(
      n,
      0,
      e,
      t,
      [
        [-10, `#f1d39a`],
        [t * 0.62, `#dcae6c`],
      ],
      o,
      t * 0.05,
    );
  });
  let l = y$(i);
  (M$(a, c, Math.max(1.6, t * 0.014)), l.save(), (l.lineWidth = 2));
  for (let n = 0; n < 9; n++) {
    let n = (0.05 + 0.9 * o()) * e,
      i = t * (0.24 + 0.12 * Math.sin((n / e) * 7 + 1)) + 4;
    for (let e = 0; e < 6; e++) {
      let t = r ? -1 : 1;
      ((l.strokeStyle = e % 2 ? `#6d9a3c` : `#4f7a2a`),
        l.beginPath(),
        l.moveTo(n + e * 2, i),
        l.quadraticCurveTo(
          n + e * 2 + (e - 2.5) * 3 * t + r * 4,
          i - 14,
          n + (e - 2.5) * 7 * t + r * 6,
          i - 22 - o() * 10,
        ),
        l.stroke());
    }
  }
  l.restore();
  let u = e * 0.2,
    d = t * 0.62,
    f = t * 0.13,
    p = [];
  for (let e = 0; e < 10; e++) {
    let t = (e / 10) * Math.PI * 2 - Math.PI / 2 + r * 0.3,
      n = e % 2 ? f * 0.45 : f;
    p.push([u + Math.cos(t) * n, d + Math.sin(t) * n]);
  }
  let m = p$(p, o, 1);
  ((l.fillStyle = `#f07a3a`), l.fill(m), M$(a, m, 1.6));
  for (let [n, i] of [
    [0.72, 0.7],
    [0.8, 0.55],
  ]) {
    let s = p$(h$((n + r * 0.006) * e, (i - r * 0.01) * t, t * 0.06, t * 0.045, 9, o, 0.08), o, 1);
    ((l.fillStyle = `#fff3e4`), l.fill(s), M$(a, s, 1.3));
  }
  return i;
}
function Y$(e, t, n = 0) {
  let r = e * 0.7,
    i = v$(e, r, t),
    { g: a } = i,
    o = cQ(71),
    s = p$(h$(e * 0.5, r * 0.62, e * 0.3, r * 0.22, 14, o, 0.04), o, 1),
    c = p$(h$(e * 0.12, r * (0.35 - n * 0.1), e * 0.11, r * 0.13, 10, o, 0.05), o, 1),
    l = p$(h$(e * 0.88, r * (0.35 - n * 0.1), e * 0.11, r * 0.13, 10, o, 0.05), o, 1),
    u = [
      p$(h$(e * 0.4, r * 0.3, e * 0.06, r * 0.08, 8, o, 0.02), o, 0.5),
      p$(h$(e * 0.6, r * 0.3, e * 0.06, r * 0.08, 8, o, 0.02), o, 0.5),
    ];
  D$(i, [s, c, l, ...u], e * 0.03, (t) => {
    ((t.fillStyle = `#d9482e`),
      t.fillRect(0, 0, e, r),
      N$(t, 0, r * 0.62, e, r, 4, 0.2, 0.25, o),
      (t.fillStyle = `#fff`));
    for (let e of u) t.fill(e);
    t.fillStyle = u$;
    for (let n of [0.41, 0.61]) (t.beginPath(), t.arc(e * n, r * 0.3, e * 0.025, 0, Math.PI * 2), t.fill());
  });
  let d = y$(i);
  for (let t of [s, c, l, ...u]) M$(a, t, e * 0.02);
  (d.save(), (d.strokeStyle = u$), (d.lineWidth = e * 0.025));
  for (let t of [-1, 1])
    for (let n = 0; n < 3; n++)
      (d.beginPath(),
        d.moveTo(e * (0.5 + t * 0.22), r * (0.66 + n * 0.06)),
        d.lineTo(e * (0.5 + t * (0.36 + n * 0.03)), r * (0.82 + n * 0.05)),
        d.stroke());
  return (d.restore(), i);
}
function X$(e, t, n, r, i, a = 0.12, o = 0.012) {
  let s = n - e,
    c = r - t,
    l = Math.min(s, c) * a,
    u = () => (i() - 0.5) * Math.max(s, c) * o * 2,
    d = [
      [e + l * i(), t],
      [n - l * i(), t + u()],
      [n, t + l * i()],
      [n + u(), r - l * i()],
      [n - l * i(), r],
      [e + l * i(), r + u()],
      [e, r - l * i()],
      [e + u(), t + l * i()],
    ],
    f = [];
  return (
    d.forEach((e, t) => {
      let n = d[(t + 1) % 8];
      if ((f.push(e), t % 2 == 0))
        for (let t = 1; t < 3; t++)
          f.push([e[0] + ((n[0] - e[0]) * t) / 3 + u() * 0.4, e[1] + ((n[1] - e[1]) * t) / 3 + u() * 0.4]);
    }),
    f.map(([i, a]) => [Math.min(Math.max(i, e), n), Math.min(Math.max(a, t), r)])
  );
}
function Z$(e, t, n) {
  let r = [],
    i = ``;
  for (let a of e.split(` `)) {
    let e = i ? i + ` ` + a : a;
    i && LQ(e, t) > n ? (r.push(i), (i = a)) : (i = e);
  }
  return (i && r.push(i), r);
}
var Q$ = `AH NAH TRAH`,
  $$ = (e, t = 1) => `rgba(${e[0]},${e[1]},${e[2]},${t})`;
function e1(e, t, n, r) {
  let { g: i } = e;
  i.save();
  for (let [e, a] of t) {
    i.globalCompositeOperation = `source-atop`;
    let t = i.createRadialGradient(e, a, n * 0.8, e, a, n * 2.1);
    (t.addColorStop(0, `rgba(60,34,12,0.55)`),
      t.addColorStop(1, `rgba(60,34,12,0)`),
      (i.fillStyle = t),
      i.fillRect(e - n * 2.2, a - n * 2.2, n * 4.4, n * 4.4),
      (i.globalCompositeOperation = `destination-out`),
      i.beginPath(),
      i.ellipse(e, a, n, n * (0.8 + r() * 0.2), r() * 3, 0, Math.PI * 2),
      i.fill(),
      (i.globalCompositeOperation = `source-over`));
    let o = e + (r() - 0.5) * 4,
      s = a + n + 4 + r() * 5;
    for (let [t, c] of [
      [$$(f$, 0.85), 1.9],
      [$$(d$), 1],
    ])
      ((i.strokeStyle = t),
        (i.lineWidth = c),
        i.beginPath(),
        i.moveTo(e, a - n * 0.3),
        i.quadraticCurveTo(e + (r() - 0.5) * 3, a + n, o, s),
        i.stroke());
    ((i.fillStyle = $$(f$, 0.9)),
      i.beginPath(),
      i.ellipse(e, a - n * 0.35, 2.3, 1.8, r(), 0, Math.PI * 2),
      i.fill(),
      (i.fillStyle = $$(d$)),
      i.beginPath(),
      i.ellipse(e - 0.3, a - n * 0.45, 1.5, 1.1, r(), 0, Math.PI * 2),
      i.fill());
  }
  i.restore();
}
