// bytes 1500183-1517554 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function HQ(e, t, n, r, i, a = 1, o = !0) {
  (e.save(), (e.strokeStyle = r), (e.lineCap = e.lineJoin = `round`), (e.globalAlpha = a));
  for (let { pts: r, press: i } of t) {
    if (r.length < 3) {
      ((e.lineWidth = n), e.beginPath(), e.moveTo(...r[0]), e.lineTo(...r[r.length - 1]), e.stroke());
      continue;
    }
    for (let t = 0; t < r.length - 1; t += 2) {
      ((e.lineWidth = n * i(t)), e.beginPath(), e.moveTo(...r[t]));
      for (let n = t + 1; n <= Math.min(t + 2, r.length - 1); n++) e.lineTo(...r[n]);
      e.stroke();
    }
  }
  if (o) {
    ((e.globalAlpha = a * 0.6), (e.lineWidth = n * 0.5), e.translate(i * 0.2, -i * 0.14));
    for (let {
      pts: n,
      again: [r, i],
    } of t)
      if (!(i - r < 3)) {
        (e.beginPath(), e.moveTo(...n[r]));
        for (let t = r + 1; t < Math.min(i, n.length); t++) e.lineTo(...n[t]);
        e.stroke();
      }
  }
  e.restore();
}
function UQ(e, t, n, r, i, a = {}) {
  let {
      style: o = `ink`,
      color: s = `#2b1a10`,
      ink: c = `#2b1a10`,
      shadow: l = null,
      weight: u = 1.25,
      align: d = `left`,
      seed: f = 1,
      wobble: p = 1,
      track: m = +(o === `poster`),
    } = a,
    h = i / 10,
    g = LQ(t, i, m),
    _ = VQ(RQ(t, d === `center` ? n - g / 2 : d === `right` ? n - g : n, r, i, f, p, m), h, cQ(f * 7 + 3), p);
  return (
    o === `poster`
      ? (l && (e.save(), e.translate(h * 0.9, h * 0.8), HQ(e, _, h * (u + 1.3), l, h, 1, !1), e.restore()),
        HQ(e, _, h * (u + 1.3), c, h, 1, !1),
        HQ(e, _, h * u * 1.2, s, h))
      : HQ(e, _, h * u * 1.2, s, h),
    g
  );
}
function WQ(e, t, n = {}) {
  let r = Math.min(window.devicePixelRatio || 1, 3),
    i = n.track ?? +(n.style === `poster`),
    a = e.split(`
`),
    o = t * 1.45,
    s = t * 0.4,
    c = Math.max(...a.map((e) => LQ(e, t, i))) + s * 2,
    l = t * 1.6 + s + o * (a.length - 1),
    u = document.createElement(`canvas`);
  ((u.width = Math.ceil(c * r)),
    (u.height = Math.ceil(l * r)),
    (u.style.width = `${c}px`),
    (u.style.height = `${l}px`));
  let d = u.getContext(`2d`);
  return (
    d.scale(r, r),
    a.forEach((e, r) =>
      UQ(d, e, c / 2, s * 0.8 + t + r * o, t, { align: `center`, ...n, seed: (n.seed ?? 1) + r }),
    ),
    _Q(d, c, l, mQ()),
    u
  );
}
function GQ(e, t, n = t) {
  let r = Float32Array.from({ length: t * n }, () => e());
  return (e, i) => {
    let a = ((e % t) + t) % t,
      o = ((i % n) + n) % n,
      s = Math.floor(a),
      c = Math.floor(o),
      l = a - s,
      u = o - c,
      d = l * l * (3 - 2 * l),
      f = u * u * (3 - 2 * u),
      p = (s + 1) % t,
      m = (c + 1) % n,
      h = r[c * t + s],
      g = r[c * t + p],
      _ = r[m * t + s],
      v = r[m * t + p];
    return h + (g - h) * d + (_ - h + (h - g - _ + v) * d) * f;
  };
}
function KQ(e, t) {
  let n = document.createElement(`canvas`);
  return ((n.width = e), (n.height = t), { c: n, g: n.getContext(`2d`) });
}
var qQ = null;
function JQ() {
  if (qQ) return qQ;
  let e = cQ(7),
    t = KQ(256, 256),
    n = t.g.createImageData(256, 256),
    r = n.data,
    i = GQ(e, 6),
    a = GQ(e, 24),
    o = GQ(e, 96),
    s = GQ(e, 10),
    c = GQ(e, 1, 7),
    l = GQ(e, 4, 12);
  for (let e = 0; e < 256; e++)
    for (let t = 0; t < 256; t++) {
      let n = t / 256,
        u = e / 256,
        d = i(n * 6, u * 6) * 0.45 + a(n * 24, u * 24) * 0.33 + o(n * 96, u * 96) * 0.22,
        f = ((t + (c(0, u * 7) - 0.5) * 4.8 - 1.25) / 8) * Math.PI * 2,
        p = Math.cos(f),
        m = -Math.sin(f),
        h = 0.35 + l(n * 4, u * 12) * 0.9,
        g =
          (l(n * 4 + 0.03, u * 12) - l(n * 4 - 0.03, u * 12)) * 8 +
          (i(n * 6 + 0.03, u * 6) - i(n * 6 - 0.03, u * 6)) * 3,
        _ =
          1 +
          (d - 0.5) * 0.26 +
          h * (p * 0.04 + m * 0.08) -
          h * (0.5 - 0.5 * p) * 0.03 -
          Math.max(0, -p) ** 6 * 0.04 +
          g * 0.08,
        v = (s(n * 10, u * 10) - 0.5) * 14,
        y = (e * 256 + t) * 4;
      ((r[y] = 196 * _ + v),
        (r[y + 1] = 154 * _ + v * 0.3),
        (r[y + 2] = 106 * _ - v * 0.6),
        (r[y + 3] = 255));
    }
  t.g.putImageData(n, 0, 0);
  let { c: u, g: d } = KQ(512, 512);
  ((d.imageSmoothingQuality = `high`),
    d.drawImage(t.c, 0, 0, 512, 512),
    (t.c.width = t.c.height = 0),
    d.scale(2, 2),
    (d.lineCap = `round`));
  let f = (e, t, n, r) => {
    for (let i of [-256, 0, 256])
      for (let a of [-256, 0, 256])
        e + i + n < 0 || e + i - n > 256 || t + a + n < 0 || t + a - n > 256 || r(e + i, t + a);
  };
  for (let t = 0; t < 2900; t++) {
    let n = t >= 2600,
      r = e() * 256,
      i = e() * 256,
      a = e() * Math.PI,
      o = n ? 6 + e() * 12 : 1.2 + e() * e() * 6;
    ((d.strokeStyle = e() < 0.55 ? `rgb(236,206,160)` : `rgb(112,78,44)`),
      (d.globalAlpha = n ? 0.04 + e() * 0.08 : 0.04 + e() * 0.11),
      (d.lineWidth = n ? 0.25 + e() * 0.3 : 0.3 + e() * 0.35));
    let s = (Math.cos(a) * o) / 2,
      c = (Math.sin(a) * o) / 2,
      l = (e() - 0.5) * o * 0.3;
    f(r, i, o, (e, t) => {
      (d.beginPath(),
        d.moveTo(e - s, t - c),
        d.quadraticCurveTo(e - (c / o) * l * 2, t + (s / o) * l * 2, e + s, t + c),
        d.stroke());
    });
  }
  for (let t = 0; t < 320; t++) {
    let t = e() * 256,
      n = e() * 256,
      r = e() < 0.8,
      i = r ? 0.2 + e() * e() * 0.6 : 0.3 + e() * 0.6;
    ((d.fillStyle = r ? `rgb(64,42,22)` : `rgb(240,222,190)`),
      (d.globalAlpha = r ? 0.25 + e() * 0.4 : 0.12 + e() * 0.15),
      f(t, n, i, (t, n) => {
        (d.beginPath(), d.ellipse(t, n, i, i * (0.6 + e() * 0.4), e() * 3, 0, Math.PI * 2), d.fill());
      }));
  }
  for (let t = 0; t < 14; t++) {
    let t = e() * 256,
      n = e() * 256,
      r = e() * Math.PI,
      i = 20 + e() * 70,
      a = (e() - 0.5) * i * 0.2;
    ((d.strokeStyle = e() < 0.7 ? `rgb(242,220,178)` : `rgb(96,64,36)`),
      (d.globalAlpha = 0.07 + e() * 0.1),
      (d.lineWidth = 0.4 + e() * 0.5));
    let o = (Math.cos(r) * i) / 2,
      s = (Math.sin(r) * i) / 2;
    f(t, n, i, (e, t) => {
      (d.beginPath(),
        d.moveTo(e - o, t - s),
        d.quadraticCurveTo(e - (s / i) * a * 2, t + (o / i) * a * 2, e + o, t + s),
        d.stroke());
    });
  }
  return ((qQ = u), u);
}
var YQ = null;
function XQ() {
  if (YQ) return YQ;
  let e = cQ(59),
    { c: t, g: n } = KQ(128, 128),
    r = n.createImageData(128, 128),
    i = r.data,
    a = Array.from({ length: 8 }, () => 0.55 + e() * 0.7),
    o = Array.from({ length: 8 }, () => (e() - 0.5) * 1.2),
    s = GQ(e, 2, 6),
    c = GQ(e, 1, 5);
  for (let e = 0; e < 128; e++)
    for (let t = 0; t < 128; t++) {
      let n = (t + 0.5) / 2,
        r = Math.floor(n / 8) % 8,
        l = ((n - 1.25 - o[r] - (c(0, (e / 128) * 5) - 0.5) * 4.8) / 8) * Math.PI * 2,
        u = Math.cos(l),
        d = -Math.sin(l),
        f = a[r] * (0.6 + 0.8 * s((n / 64) * 2, (e / 128) * 6)),
        p = (u * 0.35 + d * 0.7 - (0.5 - 0.5 * u) * 0.3) * f,
        m = (e * 128 + t) * 4,
        h = p > 0;
      ((i[m] = h ? 255 : 30),
        (i[m + 1] = h ? 246 : 15),
        (i[m + 2] = h ? 228 : 5),
        (i[m + 3] = Math.round(255 * Math.min(1, Math.abs(p)))));
    }
  return (n.putImageData(r, 0, 0), (YQ = t), t);
}
var ZQ = null;
function QQ() {
  if (ZQ) return ZQ;
  let e = cQ(47),
    { c: t, g: n } = KQ(512, 512),
    r = n.createImageData(512, 512),
    i = r.data,
    a = GQ(e, 3),
    o = GQ(e, 9);
  for (let e = 0; e < 512; e++)
    for (let t = 0; t < 512; t++) {
      let n = t / 512,
        r = e / 512,
        s = a(n * 3, r * 3) * 0.7 + o(n * 9, r * 9) * 0.3;
      i[(e * 256 * 2 + t) * 4 + 3] = Math.round(255 * (0.3 + 0.7 * Math.min(1, Math.max(0, s * 1.6 - 0.3))));
    }
  return (n.putImageData(r, 0, 0), (ZQ = t), t);
}
function $Q(e, t, n, r, i = 0.14, a = 0, o = 0, s = null) {
  ((t.fillStyle = gQ(t, XQ(), 0, 0, s)),
    t.fillRect(0, 0, n, r),
    t.save(),
    (t.globalCompositeOperation = `destination-in`),
    (t.fillStyle = gQ(t, QQ(), a, o)),
    t.fillRect(0, 0, n, r),
    t.restore(),
    e.save(),
    (e.globalCompositeOperation = `source-atop`),
    (e.globalAlpha = i),
    e.setTransform(1, 0, 0, 1, 0, 0),
    e.drawImage(t.canvas, 0, 0),
    e.restore());
}
var e$ = null;
function t$() {
  if (e$) return e$;
  let e = cQ(53),
    { c: t, g: n } = KQ(16, 32),
    r = n.createImageData(16, 32),
    i = r.data,
    a = GQ(e, 4, 8);
  for (let e = 0; e < 32; e++)
    for (let t = 0; t < 16; t++) {
      let n = (((t + 0.5) / 2 - 1.25) / 8) * Math.PI * 2,
        r = Math.cos(n),
        o = -Math.sin(n),
        s = 1 + r * 0.1 + o * 0.14 - Math.max(0, -r) ** 5 * 0.22 + (a(t / 4, e / 4) - 0.5) * 0.1,
        c = (e * 16 + t) * 4;
      ((i[c] = 216 * s), (i[c + 1] = 182 * s), (i[c + 2] = 132 * s), (i[c + 3] = 255));
    }
  return (n.putImageData(r, 0, 0), (e$ = t), t);
}
function n$(e, t, n, r) {
  (e.save(), (e.fillStyle = e.strokeStyle = `#1e1a18`), (e.lineCap = e.lineJoin = `round`));
  let i = Math.min(t, n),
    a = t * (0.08 + r() * 0.6),
    o = n * (0.08 + r() * 0.7),
    s = i * (0.18 + r() * 0.1),
    c = s * 0.4;
  e.globalAlpha = 0.22 + r() * 0.1;
  for (let t = 0; t < s;) {
    let n = 0.8 + r() * 2.6;
    (r() < 0.62 && e.fillRect(a + t, o, n, c), (t += n + 0.8 + r() * 2));
  }
  let l = t * (0.15 + r() * 0.7),
    u = n * (0.15 + r() * 0.65),
    d = i * (0.05 + r() * 0.03);
  ((e.lineWidth = d * 0.22), (e.globalAlpha = 0.2 + r() * 0.12));
  for (let t of [-d * 0.9, d * 0.9])
    (e.beginPath(),
      e.moveTo(l + t, u + d),
      e.lineTo(l + t, u - d * 0.3),
      e.moveTo(l + t - d * 0.5, u + d * 0.25),
      e.lineTo(l + t, u - d * 0.3),
      e.lineTo(l + t + d * 0.5, u + d * 0.25),
      e.stroke());
  (e.beginPath(), e.moveTo(l - d * 1.8, u + d * 1.35), e.lineTo(l + d * 1.8, u + d * 1.35), e.stroke());
  let f = t * (0.1 + r() * 0.7),
    p = n * (0.1 + r() * 0.7),
    m = i * 0.16,
    h = i * 0.07;
  ((e.globalAlpha = 0.14 + r() * 0.1),
    (e.lineWidth = 1.2),
    e.save(),
    e.translate(f, p),
    e.rotate((r() - 0.5) * 0.3),
    e.strokeRect(0, 0, m, h));
  for (let t = 0; t < 3; t++) e.fillRect(m * 0.1 + t * m * 0.3, h * 0.35, m * 0.2, h * 0.3);
  (e.restore(), e.restore());
}
var r$ = null;
function i$() {
  if (r$) return r$;
  let { c: e, g: t } = KQ(16, 16);
  (t.scale(2, 2),
    (t.fillStyle = `rgb(128,92,56)`),
    t.fillRect(0, 0, 8, 8),
    (t.fillStyle = `rgba(46,28,14,0.8)`));
  for (let [e, n] of [
    [2, 1.4],
    [6, 6.6],
    [2, 9.4],
    [6, -1.4],
  ])
    (t.beginPath(), t.ellipse(e, n, 2.3, 1.7, 0, 0, Math.PI * 2), t.fill());
  ((t.strokeStyle = `rgb(218,180,128)`), (t.lineWidth = 1.25), (t.lineCap = `round`), t.beginPath());
  for (let e = -1; e <= 9; e += 0.5) {
    let n = 4 + 2.4 * Math.sin((e / 8) * Math.PI * 2);
    e < 0 ? t.moveTo(e, n) : t.lineTo(e, n);
  }
  return (t.stroke(), (r$ = e), e);
}
var a$ = null;
function o$() {
  if (a$) return a$;
  let e = cQ(17),
    { c: t, g: n } = KQ(32, 512),
    r = n.createImageData(32, 512),
    i = r.data,
    a = GQ(e, 1, 6),
    o = GQ(e, 1, 23),
    s = GQ(e, 16, 14),
    c = GQ(e, 4, 40);
  for (let e = 0; e < 512; e++)
    for (let t = 0; t < 32; t++) {
      let n = (t + 0.5) / 32,
        r = e / 512,
        l = n * 4.2 + (a(0, r * 6) - 0.5) * 1.6 + (o(0, r * 23) - 0.5) * 0.35,
        u = l - Math.floor(l),
        d = Math.max(0, Math.min(1, (u - 0.72) / 0.16)) * (1 - Math.max(0, Math.min(1, (u - 0.94) / 0.06))),
        f = 0.92 + s(n * 16, r * 14) * 0.14 + (c(n * 4, r * 40) - 0.5) * 0.06,
        p =
          (0.58 + 0.46 * Math.sin(Math.PI * Math.min(1, Math.max(0, n * 0.96 + 0.02))) ** 0.6) * f +
          0.1 * Math.exp(-(((n - 0.36) / 0.12) ** 2)),
        m = (e * 32 + t) * 4;
      ((i[m] = (224 - 52 * d) * p),
        (i[m + 1] = (186 - 58 * d) * p),
        (i[m + 2] = (134 - 52 * d) * p),
        (i[m + 3] = 255));
    }
  return (n.putImageData(r, 0, 0), (a$ = t), t);
}
var s$ = null,
  c$ = () => (s$ ??= o$().toDataURL(`image/png`));
function l$(e, t, n, r, i, a, o) {
  (e.save(), e.translate(t, n), e.rotate(a));
  let s = new Path2D(),
    c = Math.max(4, Math.round(i / 2.2));
  (s.moveTo(-r / 2, -i / 2), s.lineTo(r / 2, -i / 2));
  for (let e = 1; e < c; e++)
    s.lineTo(r / 2 + (o() - 0.5) * i * 0.22 + (e % 2) * i * 0.06, -i / 2 + (i * e) / c);
  (s.lineTo(r / 2, i / 2), s.lineTo(-r / 2, i / 2));
  for (let e = c - 1; e > 0; e--)
    s.lineTo(-r / 2 + (o() - 0.5) * i * 0.22 - (e % 2) * i * 0.06, -i / 2 + (i * e) / c);
  (s.closePath(),
    e.save(),
    e.translate(0.5, 0.8),
    (e.fillStyle = `rgba(40,24,8,0.22)`),
    e.fill(s),
    e.restore(),
    (e.fillStyle = `rgba(233,221,186,0.86)`),
    e.fill(s),
    e.save(),
    e.clip(s));
  for (let t = -r / 2; t < r / 2; t += 0.9 + o() * 0.8)
    ((e.fillStyle = o() < 0.5 ? `rgba(255,252,238,0.22)` : `rgba(150,128,82,0.12)`),
      e.fillRect(t, -i / 2, 0.45, i));
  let l = e.createLinearGradient(0, -i / 2, 0, i / 2);
  (l.addColorStop(0, `rgba(120,96,50,0.18)`),
    l.addColorStop(0.3, `rgba(255,255,245,0.16)`),
    l.addColorStop(0.7, `rgba(255,255,245,0)`),
    l.addColorStop(1, `rgba(120,96,50,0.22)`),
    (e.fillStyle = l),
    e.fillRect(-r / 2 - 4, -i / 2, r + 8, i),
    e.restore(),
    (e.strokeStyle = `rgba(110,86,44,0.3)`),
    (e.lineWidth = 0.6),
    e.stroke(s),
    e.restore());
}
var u$ = sQ,
  d$ = [168, 143, 107],
  f$ = [62, 42, 22];
function p$(e, t, n) {
  let r = e.map(([e, r]) => [e + (t() - 0.5) * n, r + (t() - 0.5) * n]),
    i = new Path2D(),
    a = r.length,
    o = [],
    s = (e) => [(r[e][0] + r[(e + 1) % a][0]) / 2, (r[e][1] + r[(e + 1) % a][1]) / 2],
    c = s(a - 1);
  i.moveTo(c[0], c[1]);
  for (let e = 0; e < a; e++) {
    let t = c,
      n = r[e];
    ((c = s(e)), i.quadraticCurveTo(n[0], n[1], c[0], c[1]));
    let a = Math.min(
      12,
      Math.max(
        1,
        Math.ceil((Math.hypot(n[0] - t[0], n[1] - t[1]) + Math.hypot(c[0] - n[0], c[1] - n[1])) / 5),
      ),
    );
    for (let e = 0; e < a; e++) {
      let r = e / a,
        i = 1 - r;
      o.push([
        i * i * t[0] + 2 * i * r * n[0] + r * r * c[0],
        i * i * t[1] + 2 * i * r * n[1] + r * r * c[1],
      ]);
    }
  }
  return (i.closePath(), (i.pts = o), i);
}
function m$(e, t) {
  let n = Array.from({ length: t }, () => e());
  return (e) => {
    let r = ((e % t) + t) % t,
      i = Math.floor(r),
      a = r - i,
      o = a * a * (3 - 2 * a);
    return n[i] + (n[(i + 1) % t] - n[i]) * o;
  };
}
function h$(e, t, n, r, i, a, o = 0.04, s = 0) {
  let c = [];
  for (let l = 0; l < i; l++) {
    let u = s + (l / i) * Math.PI * 2,
      d = 1 + (a() - 0.5) * 2 * o;
    c.push([e + Math.cos(u) * n * d, t + Math.sin(u) * r * d]);
  }
  return c;
}
function g$(e, t, n) {
  let r = document.createElement(`canvas`);
  ((r.width = Math.max(1, Math.round(e * n))), (r.height = Math.max(1, Math.round(t * n))));
  let i = r.getContext(`2d`);
  return (i.scale(n, n), (i.lineCap = i.lineJoin = `round`), { c: r, g: i });
}
var _$ = new WeakMap();
function v$(e, t, n) {
  let { c: r, g: i } = g$(e, t, n),
    a = { c: r, g: i, w: e, h: t, k: r.width / e, seed: Math.round(e * 7 + t * 13) },
    o = cQ(a.seed + 3);
  return ((a.flute = { angle: o() < 0.5 ? 0 : 90, pitch: 0.85 + o() * 0.45 }), _$.set(i, a), a);
}
function y$(e, t = !1) {
  return (
    e.lines ||
      ((e.lines = g$(e.w, e.h, e.k)),
      _$.set(e.lines.g, e),
      (e.lines.doodle = x$(e.lines.g, cQ(e.seed + 77))),
      _$.set(e.lines.doodle, e)),
    t ? e.lines.g : e.lines.doodle
  );
}
var b$ = [
  `moveTo`,
  `lineTo`,
  `quadraticCurveTo`,
  `bezierCurveTo`,
  `arc`,
  `arcTo`,
  `ellipse`,
  `rect`,
  `roundRect`,
  `closePath`,
];
function x$(e, t) {
  let n = new Path2D(),
    r = (n) => {
      let r = e.lineWidth * 1.3,
        i = e.globalAlpha,
        a = 1 + +(t() < 0.5);
      for (let o = 0; o < a; o++) {
        let a = o ? r * (0.4 + t() * 0.6) : r * 0.15;
        (e.save(),
          e.translate((t() - 0.5) * 2 * a, (t() - 0.5) * 2 * a),
          (e.lineWidth = r * (o ? 0.45 + t() * 0.3 : 0.9 + t() * 0.25)),
          (e.globalAlpha = i * (o ? 0.45 + t() * 0.2 : 1)),
          e.stroke(n),
          e.restore());
      }
    };
  return new Proxy(e, {
    get(e, t) {
      if (t === `beginPath`)
        return () => {
          n = new Path2D();
        };
      if (b$.includes(t)) return (...e) => n[t](...e);
      if (t === `stroke`) return (e) => r(e instanceof Path2D ? e : n);
      if (t === `fill`) return (...t) => (t[0] instanceof Path2D ? e.fill(...t) : e.fill(n, ...t));
      if (t === `clip`) return (...t) => (t[0] instanceof Path2D ? e.clip(...t) : e.clip(n, ...t));
      let i = e[t];
      return typeof i == `function` ? i.bind(e) : i;
    },
    set(e, t, n) {
      return ((e[t] = n), !0);
    },
  });
}
var S$ = (e) => {
    let t = _$.get(e);
    return t ? y$(t, !0) : e;
  },
  C$ = (...e) => e.forEach((e) => e && (e.width = e.height = 0));
function w$(e, t) {
  (e.save(), e.setTransform(1, 0, 0, 1, 0, 0), e.drawImage(t, 0, 0), e.restore());
}
function T$(e, t, n) {
  let r = e.pts,
    i = r.length,
    a = 0,
    o = 0,
    s = [0];
  for (let e = 0; e < i; e++) {
    let t = r[e],
      n = r[(e + 1) % i];
    ((a += t[0] * n[1] - n[0] * t[1]), (o += Math.hypot(n[0] - t[0], n[1] - t[1])), s.push(o));
  }
  let c = a > 0 ? 1 : -1,
    l = Math.max(3, Math.round(o / (t * 14 + 10))),
    u = m$(n, l),
    d = [],
    f = n() * t * 3,
    p = 0;
  for (; f < o - t;) {
    for (; s[p + 1] < f;) p++;
    let e = r[(p - 1 + i) % i],
      a = r[(p + 1) % i],
      m = a[0] - e[0],
      h = a[1] - e[1],
      g = Math.hypot(m, h) || 1,
      _ = t * (0.45 + 2 * u((f / o) * l));
    (n() < 0.1 && (_ *= 2),
      d.push([r[p][0] + ((c * h) / g) * _, r[p][1] - ((c * m) / g) * _]),
      (f += Math.max(5, t * (2.5 + 4.5 * n()))));
  }
  let m = new Path2D(),
    h = [],
    g = d.length;
  (d.forEach((e, t) => (t ? m.lineTo(e[0], e[1]) : m.moveTo(e[0], e[1]))), m.closePath());
  for (let e = 0; e < g; e++) {
    let r = d[(e - 1 + g) % g],
      i = d[e],
      a = d[(e + 1) % g],
      o = i[0] - r[0],
      s = i[1] - r[1];
    if ((o * (a[1] - i[1]) - s * (a[0] - i[0])) * c < 0 && n() < 0.6) {
      let e = Math.hypot(o, s) || 1,
        r = t * (0.5 + n() * 0.9) + 1.5;
      h.push([i[0], i[1], i[0] + (o / e) * r, i[1] + (s / e) * r]);
    }
  }
  return { cut: m, slits: h, sgn: c, verts: d };
}
function E$(e, t, n, r) {
  let i = e.pts,
    a = i.length,
    o = Math.max(3, Math.round(a / 9)),
    s = m$(r, o),
    c = new Path2D();
  for (let e = 0; e < a; e++) {
    let r = i[(e - 1 + a) % a],
      l = i[(e + 1) % a],
      u = l[0] - r[0],
      d = l[1] - r[1],
      f = Math.hypot(u, d) || 1,
      p = t * Math.max(0, s((e / a) * o) * 1.6 - 0.45),
      m = i[e][0] + ((n * d) / f) * p,
      h = i[e][1] - ((n * u) / f) * p;
    e ? c.lineTo(m, h) : c.moveTo(m, h);
  }
  return (c.closePath(), c);
}
function D$(e, t, n, r, { spillAmp: i = Math.max(1.5, n * 0.9) } = {}) {
  let a = cQ(e.seed + t.length),
    o = t.map((e) => T$(e, n, a));
  e.cut = { paths: t, cuts: o, rim: n };
  let s = new Path2D();
  t.forEach((e, t) => {
    (s.addPath(e), s.addPath(E$(e, i, o[t].sgn, a)));
  });
  let { g: c } = e;
  (c.save(), c.clip(s, `nonzero`), r(c), c.restore());
}
var O$ = 5.6;
function k$(e, { paths: t, cuts: n, rim: r }, i) {
  let { w: a, h: o } = i,
    s = r * 0.45,
    c = cQ(i.seed + 9),
    l = (r, i, a) => {
      (e.save(), e.translate(r, i), (e.fillStyle = e.strokeStyle = a), (e.lineWidth = s * 2));
      for (let t of n) e.fill(t.cut);
      for (let n of t) (e.stroke(n), e.fill(n));
      e.restore();
    },
    u = O$ * 0.45,
    d = O$ * 0.9;
  (l(3.02, 5.84, `rgba(38,22,8,0.6)`),
    l(u, d, gQ(e, i$(), 0, 0, i.flute)),
    l(0, 0, gQ(e, JQ(), c() * 256, c() * 256, i.flute)),
    e.save(),
    (e.globalCompositeOperation = `source-atop`),
    (e.fillStyle = `rgba(${Math.round(150 + c() * 110)},${Math.round(110 + c() * 90)},${Math.round(60 + c() * 100)},${(0.1 + c() * 0.1).toFixed(3)})`),
    e.fillRect(0, 0, a, o),
    (e.fillStyle =
      c() < 0.5
        ? `rgba(255,248,230,${(c() * 0.09).toFixed(3)})`
        : `rgba(30,18,8,${(c() * 0.09).toFixed(3)})`),
    e.fillRect(0, 0, a, o));
  for (let t = 0, n = 2 + Math.floor(c() * 3); t < n; t++) {
    let t = c() * a,
      n = c() * o,
      r = (0.15 + c() * 0.4) * Math.max(a, o),
      i = c() < 0.65,
      s = i ? `96,58,20` : `255,238,206`,
      l = e.createRadialGradient(t, n, 0, t, n, r);
    (l.addColorStop(0, `rgba(${s},${i ? 0.08 + c() * 0.07 : 0.06 + c() * 0.06})`),
      l.addColorStop(1, `rgba(${s},0)`),
      (e.fillStyle = l),
      e.fillRect(t - r, n - r, r * 2, r * 2));
  }
  if ((Math.max(a, o) > 260 && c() < 0.8 && n$(e, a, o, c), Math.max(a, o) > 260 && c() < 0.75)) {
    let t = Math.min(a, o) * (0.07 + c() * 0.08),
      n = c(),
      r = p$(
        h$(
          n < 0.5 ? (c() < 0.5 ? t * 0.5 : a - t * 0.5) : c() * a,
          n < 0.5 ? c() * o : c() < 0.5 ? t * 0.5 : o - t * 0.5,
          t * (0.9 + c() * 0.8),
          t * (0.5 + c() * 0.6),
          14,
          c,
          0.32,
          c() * 3,
        ),
        c,
        4,
      );
    ((e.fillStyle = gQ(e, t$(), c() * 256, c() * 64, i.flute)),
      e.fill(r),
      e.save(),
      e.clip(r),
      (e.strokeStyle = `rgba(60,36,14,0.4)`),
      (e.lineWidth = 2.4),
      e.translate(1, 1.4),
      e.stroke(r),
      e.restore(),
      (e.strokeStyle = `rgba(255,250,236,0.85)`),
      (e.lineWidth = 1.6),
      e.setLineDash([2 + c() * 4, 1 + c() * 2]),
      e.stroke(r),
      e.setLineDash([]));
  }
  if (Math.max(a, o) > 150 && c() < 0.7) {
    let t = c() * a,
      n = c() * o,
      r = (0.12 + c() * 0.2) * Math.max(a, o),
      i = e.createRadialGradient(t, n, 0, t, n, r);
    (i.addColorStop(0, `rgba(120,80,30,0.03)`),
      i.addColorStop(0.82, `rgba(120,80,30,0.04)`),
      i.addColorStop(0.94, `rgba(90,55,20,0.16)`),
      i.addColorStop(1, `rgba(90,55,20,0)`),
      (e.fillStyle = i),
      e.fillRect(t - r, n - r, r * 2, r * 2));
  }
  e.restore();
  for (let t of n)
    (e.save(),
      e.clip(t.cut),
      (e.lineWidth = 1.6),
      (e.strokeStyle = `rgba(255,242,214,0.6)`),
      e.translate(0.6, 0.8),
      e.stroke(t.cut),
      (e.strokeStyle = `rgba(255,250,236,0.75)`),
      (e.lineWidth = 1.1),
      e.setLineDash([1.5 + c() * 3, 2 + c() * 6, 0.8 + c() * 2, 3 + c() * 8]),
      e.stroke(t.cut),
      e.setLineDash([]),
      (e.strokeStyle = `rgba(46,26,8,0.45)`),
      e.translate(-1.2, -1.6),
      e.stroke(t.cut),
      e.restore());
  (e.save(), (e.strokeStyle = `rgba(46,26,10,0.7)`), (e.lineWidth = 0.8));
  for (let t of n)
    for (let [n, r, i, a] of t.slits) (e.beginPath(), e.moveTo(n, r), e.lineTo(i, a), e.stroke());
  e.restore();
}
function A$(e, { cuts: t }, n) {
  let { w: r, h: i } = n,
    a = cQ(n.seed + 31);
  (e.save(), (e.globalCompositeOperation = `source-atop`));
  let o = e.createLinearGradient(0, 0, r, i);
  (o.addColorStop(0, `rgba(255,246,226,0.12)`),
    o.addColorStop(0.5, `rgba(255,246,226,0)`),
    o.addColorStop(1, `rgba(40,20,5,${Math.min(0.22, 0.08 + Math.max(r, i) / 1800)})`),
    (e.fillStyle = o),
    e.fillRect(0, 0, r, i));
  let s = Math.max(r, i),
    c = Math.floor(s / 600) + +(s > 180 && a() < 0.4),
    l = Math.floor(s / 140);
  for (let t = 0; t < c; t++) {
    let t = a() < 0.6,
      n = 0.15 + a() * 0.7,
      o = (a() - 0.5) * 0.25,
      s = t ? r * n : -10,
      c = t ? -10 : i * n,
      l = t ? r * n + i * o : r + 10,
      u = t ? i + 10 : i * n + r * o,
      d = Math.hypot(l - s, u - c),
      f = -(u - c) / d,
      p = (l - s) / d,
      m = e.createLinearGradient(s, c, s + f * 14, c + p * 14);
    (m.addColorStop(0, `rgba(40,20,5,0.16)`),
      m.addColorStop(1, `rgba(40,20,5,0)`),
      e.save(),
      (e.lineCap = `round`),
      (e.fillStyle = m),
      e.beginPath(),
      e.moveTo(s, c),
      e.lineTo(l, u),
      e.lineTo(l + f * 14, u + p * 14),
      e.lineTo(s + f * 14, c + p * 14),
      e.fill());
    for (let [t, n, r] of [
      [`rgba(255,240,210,0.32)`, 1, -0.6],
      [`rgba(50,28,10,0.28)`, 0.9, 0.6],
    ]) {
      ((e.strokeStyle = t), (e.lineWidth = n), e.beginPath(), e.moveTo(s + f * r, c + p * r));
      for (let t = 0.05; t <= 1; t += 0.05)
        e.lineTo(
          s + (l - s) * t + f * (r + (a() - 0.5) * 1.2),
          c + (u - c) * t + p * (r + (a() - 0.5) * 1.2),
        );
      e.stroke();
    }
    e.restore();
  }
  let u = [];
  for (let e of t) {
    let t = e.verts,
      n = t.length;
    if (!(n < 4))
      for (let r = 0; r < n; r++) {
        let i = t[(r - 1 + n) % n],
          o = t[r],
          s = t[(r + 1) % n],
          c = Math.hypot(i[0] - o[0], i[1] - o[1]),
          l = Math.hypot(s[0] - o[0], s[1] - o[1]);
        if (c < 6 || l < 6) continue;
        let d = (i[0] - o[0]) / c,
          f = (i[1] - o[1]) / c,
          p = (s[0] - o[0]) / l,
          m = (s[1] - o[1]) / l,
          h = Math.acos(Math.max(-1, Math.min(1, d * p + f * m)));
        ((o[0] - i[0]) * (s[1] - o[1]) - (o[1] - i[1]) * (s[0] - o[0])) * e.sgn > 0 &&
          h < 2.4 &&
          u.push({ v: o, ax: d, ay: f, bx: p, by: m, key: a() });
      }
  }
  u.sort((e, t) => e.key - t.key);
  for (let { v: t, ax: n, ay: r, bx: i, by: o } of u.slice(0, l)) {
    let c = Math.max(6, Math.min(60, s * (0.06 + a() * 0.06))),
      l = a() < 0.7,
      u = [t[0] + n * c, t[1] + r * c],
      d = [t[0] + i * c, t[1] + o * c],
      f = (u[0] + d[0]) / 2,
      p = (u[1] + d[1]) / 2,
      m = new Path2D();
    (m.moveTo(t[0] - n * 4 - i * 4, t[1] - r * 4 - o * 4),
      m.lineTo(u[0], u[1]),
      m.lineTo(d[0], d[1]),
      m.closePath());
    let h = e.createLinearGradient(f, p, t[0], t[1]);
    (h.addColorStop(0, l ? `rgba(30,15,5,0.08)` : `rgba(255,246,226,0.06)`),
      h.addColorStop(1, l ? `rgba(30,15,5,0.42)` : `rgba(255,246,226,0.3)`),
      (e.fillStyle = h),
      e.fill(m));
    let g = d[0] - u[0],
      _ = d[1] - u[1],
      v = Math.hypot(g, _) || 1,
      y = t[0] - f,
      b = t[1] - p,
      x = Math.hypot(y, b) || 1,
      S = y / x,
      C = b / x;
    e.lineCap = `round`;
    for (let [t, n, r] of [
      [`rgba(40,22,8,0.42)`, 1.4, 0.5],
      [`rgba(255,240,210,0.55)`, 1.1, -0.9],
    ]) {
      ((e.strokeStyle = t), (e.lineWidth = n), e.beginPath());
      for (let t = 0; t <= 1.001; t += 0.1)
        e.lineTo(u[0] + g * t + S * (r + (a() - 0.5) * 0.8), u[1] + _ * t + C * (r + (a() - 0.5) * 0.8));
      e.stroke();
    }
    ((e.strokeStyle = `rgba(40,22,8,0.3)`), (e.lineWidth = 0.8));
    for (let t = 0, n = 2 + Math.floor(a() * 3); t < n; t++) {
      let t = 0.15 + a() * 0.7,
        n = u[0] + g * t,
        r = u[1] + _ * t,
        i = c * (0.25 + a() * 0.5);
      (e.beginPath(),
        e.moveTo(n + S * 1.5, r + C * 1.5),
        e.lineTo(n + S * i + (a() - 0.5) * v * 0.15, r + C * i + (a() - 0.5) * v * 0.15),
        e.stroke());
    }
  }
  e.restore();
}
