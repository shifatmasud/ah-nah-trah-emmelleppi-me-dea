// bytes 1534163-1553152 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function t1(e, t) {
  let n = e * 0.32,
    r = v$(e, n, t),
    { g: i } = r,
    a = cQ(101),
    o = p$(X$(e * 0.02, n * 0.04, e * 0.98, n * 0.96, a, 0.1), a, 1.5);
  (D$(r, [o], e * 0.014, (t) => {
    ((t.fillStyle = `#fff3c4`), t.fillRect(0, 0, e, n), P$(t, 10, 0, 0, e, n, `#ffe08a`, 0.6, 6, a));
  }),
    M$(i, o, e * 0.008));
  let s = Math.min(n * 0.5, (e * 0.8) / LQ(Q$, 1, 0.8));
  return (
    UQ(y$(r, !0), Q$, e / 2, n * 0.5 + s * 0.5, s, {
      color: u$,
      align: `center`,
      weight: 1.7,
      seed: 3,
      track: 0.8,
    }),
    j$(r, { scribble: !1 }),
    (r.strings = [
      [e * 0.14, n * 0.1],
      [e * 0.86, n * 0.09],
    ]),
    (r.front = !0),
    e1(r, r.strings, Math.max(2.2, e * 0.011), a),
    r
  );
}
var n1 = {
  noteA: { text: `Yeah yeah, we know. Ducks don't do salt water.`, color: `#ffd84a`, doodle: `underline` },
  noteB: {
    text: `But this one goes and does whatever the heck it wants.`,
    color: `#8fd8ff`,
    doodle: `arrow`,
  },
};
function r1(e, t) {
  let n = Math.min(24, Math.max(13, e * 0.088)),
    r = Z$(t, n, e * 0.8);
  return { size: n, rows: r, h: Math.round(n * (1.42 * r.length + 1.9) + e * 0.06) };
}
function i1(e, { text: t, color: n, doodle: r }, i, a, o = !1) {
  let { size: s, rows: c, h: l } = r1(e, t),
    u = v$(e, l, a),
    { g: d } = u,
    f = cQ(i),
    p = p$(X$(3, 3, e - 3, l - 3, f, 0.1, 0.016), f, 1.5);
  (D$(u, [p], 3.5, (t) => {
    ((t.fillStyle = n), t.fillRect(0, 0, e, l), P$(t, 10, 0, 0, e, l, `#ffffff`, 0.35, 6, f));
  }),
    M$(d, p, Math.max(1.8, e * 0.008)));
  let m = y$(u),
    h = l * 0.06 + s * 1.55;
  (c.forEach((t, n) =>
    UQ(y$(u, !0), t, e / 2, h + n * s * 1.42, s, { align: `center`, color: u$, seed: i + n, weight: 1.5 }),
  ),
    m.save(),
    (m.strokeStyle = `#e8322a`),
    (m.lineWidth = Math.max(2, s * 0.16)));
  let g = h + (c.length - 1) * s * 1.42 + s * 0.45;
  if (r === `underline`) {
    let t = LQ(c[c.length - 1], s);
    m.beginPath();
    for (let n = -t / 2; n <= t / 2; n += 4)
      m.lineTo(e / 2 + n, g + Math.sin(n * 0.35) * 2 + (f() - 0.5) * 1.5);
    m.stroke();
  } else {
    let t = e * 0.88,
      n = Math.max(l * 0.62, g - s * 1.2),
      r = e * 0.83,
      i = l * 0.93;
    (m.beginPath(),
      m.moveTo(t, n),
      m.quadraticCurveTo(t + e * 0.04, (n + i) / 2, r, i),
      m.moveTo(r - s * 0.45, i - s * 0.5),
      m.lineTo(r, i),
      m.lineTo(r + s * 0.5, i - s * 0.32),
      m.stroke());
  }
  return (
    m.restore(),
    j$(u, { scribble: !1 }),
    o
      ? ((u.sticks = [[e * 0.5, l * 0.92]]), u)
      : ((u.strings = [
          [e * 0.1, l * 0.05 + 4],
          [e * 0.9, l * 0.05 + 4],
        ]),
        (u.front = !0),
        e1(u, u.strings, Math.max(2.4, e * 0.014), f),
        u)
  );
}
var a1 = {
    backdrop: (e, t, n) => B$(e.backdrop.w, e.backdrop.h, Math.min(t, 1.5) * 0.66, e.horizon, n),
    sun: (e, t, n) => V$(e.sun.w, t, n),
    cloudA: (e, t, n) => H$(e.cloudA.w, 12, t, n),
    cloudB: (e, t, n) => H$(e.cloudB.w, 13, t, n),
    gullA: (e, t, n) => U$(e.gullA.w, 14, t, n),
    gullB: (e, t, n) => U$(e.gullB.w, 15, t, n),
    waveBack: (e, t, n) => W$(e.waveBack.w, e.waveBack.h, 16, [`#7fd8e8`, `#3fa6d8`, `#2f7fc8`], t, n),
    waveMid: (e, t, n) => W$(e.waveMid.w, e.waveMid.h, 17, [`#5cc8e8`, `#2f8fd8`, `#2a6fc0`], t, n),
    waveFront: (e, t, n) => W$(e.waveFront.w, e.waveFront.h, 18, [`#48b8e0`, `#2a78cc`, `#1f56a8`], t, n),
    stack: (e, t, n) => G$(e.stack.w, e.stack.h, t, n),
    cliff: (e, t, n) => K$(e.cliff.w, e.cliff.h, t, n),
    duck: (e, t, n) => q$(e.duck.w, t, n),
    dune: (e, t, n) => J$(e.dune.w, e.dune.h, t, n),
    crab: (e, t, n) => Y$(e.crab.w, t, n),
    sign: (e, t) => t1(e.sign.w, t),
    noteA: (e, t) => i1(e.noteA.w, n1.noteA, 131, t, !e.portrait),
    noteB: (e, t) => i1(e.noteB.w, n1.noteB, 141, t, !e.portrait),
    peek: (e, t, n) => q$(e.peek.w, t, n),
  },
  o1 = (e, t, n, r = 0) => {
    let i = a1[e](t, n, r);
    return i.done ? i : j$(i);
  };
function s1(e, t) {
  let n = Math.round(e * 0.6),
    r = v$(e, n, t),
    { g: i } = r,
    a = cQ(151),
    o = h$(e * 0.47, n * 0.4, e * 0.44, n * 0.34, 16, a, 0.05),
    s = p$(
      [...o.slice(0, 3), [e * 0.8, n * 0.74], [e * 0.97, n * 0.97], [e * 0.62, n * 0.74], ...o.slice(3)],
      a,
      1.5,
    );
  (D$(r, [s], 3, (t) => {
    ((t.fillStyle = `#fff6dc`), t.fillRect(0, 0, e, n));
  }),
    M$(i, s, Math.max(1.6, e * 0.012)));
  let c = Math.min(n * 0.3, (e * 0.6) / (LQ(`wait pls`, 1) || 1));
  return (
    UQ(y$(r, !0), `wait pls`, e * 0.47, n * 0.4 + c * 0.4, c, {
      align: `center`,
      color: u$,
      seed: 77,
      weight: 1.5,
    }),
    j$(r, { scribble: !1 }),
    r
  );
}
function c1(e, t, n) {
  let r = v$(e, t, n),
    { g: i } = r,
    a = cQ(121),
    o = p$(X$(8, 8, e - 8, t - 8, a, 0.06, 0.006), a, 1.5);
  return (
    D$(r, [o], 3.2, (n) => {
      ((n.fillStyle = `#ffe9a8`), n.fillRect(0, 0, e, t), P$(n, 12, 0, 0, e, t, `#ffd27a`, 0.5, 8, a));
    }),
    M$(i, o, 2.2),
    M$(i, p$(X$(17, 17, e - 8 - 9, t - 8 - 9, a, 0.05, 0.008), a, 2), 1.4, 0.8, `#e8322a`),
    j$(r, { scribble: !1 }),
    l$(r.g, 22, 14, 46, 15, -0.6, a),
    l$(r.g, e - 8 - 14, 14, 46, 15, 0.55, a),
    r
  );
}
function l1(e, t, n, r, i = 1) {
  let a = v$(e, t, r),
    { g: o } = a,
    s = cQ(i),
    c = p$(X$(3, 3, e - 3, t - 3, s, 0.18, 0.02), s, 1);
  (D$(
    a,
    [c],
    2,
    (r) => {
      ((r.fillStyle = n), r.fillRect(0, 0, e, t));
    },
    { spillAmp: 1.5 },
  ),
    M$(o, c, 1.6),
    j$(a, { scribble: !1 }));
  let l = a.c.toDataURL(`image/png`);
  return (C$(a.c), l);
}
function u1(e, t, n, r = 1, i = null) {
  let a = v$(e, e, n),
    { g: o } = a,
    s = cQ(r),
    c = e / 2,
    l = p$(h$(c, c, c - 3, c - 3, Math.max(10, Math.round(e / 5)), s, 0.025), s, 0.8);
  (D$(
    a,
    [l],
    Math.max(1.5, e * 0.03),
    (n) => {
      ((n.fillStyle = t), n.fillRect(0, 0, e, e));
    },
    { spillAmp: 1.2 },
  ),
    M$(o, l, Math.max(1.4, e * 0.022)),
    i && M$(o, p$(h$(c, c, c * 0.7, c * 0.7, 14, s, 0.04), s, 1), Math.max(1.2, e * 0.018), 0.85, i),
    j$(a, { scribble: !1 }));
  let u = a.c.toDataURL(`image/png`);
  return (C$(a.c), u);
}
function d1(e, t, n) {
  let r = v$(e, e, n),
    { g: i } = r,
    a = cQ(t ? 61 : 62),
    o = (t) => t.map(([t, n]) => [t * e, n * e]),
    s = p$(h$(e * 0.38, e * 0.38, e * 0.24, e * 0.24, 14, a, 0.02), a, 0.4),
    c = p$(
      o([
        [0.24, 0.5],
        [0.52, 0.5],
        [0.58, 0.97],
        [0.12, 0.97],
      ]),
      a,
      0.4,
    ),
    l = t
      ? [
          p$(
            o([
              [0.56, 0.26],
              [0.99, 0.22],
              [0.97, 0.33],
              [0.6, 0.42],
            ]),
            a,
            0.3,
          ),
          p$(
            o([
              [0.6, 0.48],
              [0.95, 0.56],
              [0.92, 0.65],
              [0.57, 0.57],
            ]),
            a,
            0.3,
          ),
        ]
      : [
          p$(
            o([
              [0.56, 0.3],
              [0.99, 0.37],
              [0.98, 0.48],
              [0.58, 0.55],
            ]),
            a,
            0.3,
          ),
        ],
    u = e * 0.47,
    d = e * 0.34,
    f = e * 0.115,
    p = p$(h$(u, d, f, f * 0.95, 12, a, 0.02), a, 0.3),
    m = p$(
      [
        ...h$(e * 0.38, e * 0.38, e * 0.25, e * 0.25, 14, a, 0.01, Math.PI).slice(0, 8),
        [e * 0.63, e * 0.32],
        [e * 0.38, e * 0.29],
        [e * 0.13, e * 0.35],
      ],
      a,
      0.5,
    );
  D$(r, [s, c, p, ...l], Math.max(1.2, e * 0.035), (t) => {
    ((t.fillStyle = `#2f7d4f`),
      t.fillRect(0, 0, e, e),
      (t.fillStyle = `#8a5236`),
      t.fillRect(0, e * 0.8, e, e),
      (t.fillStyle = `#f2a52c`));
    for (let e of l) t.fill(e);
    ((t.fillStyle = `#23201e`),
      t.fill(m),
      t.save(),
      t.clip(m),
      (t.strokeStyle = `rgba(255,255,255,0.45)`),
      (t.lineWidth = e * 0.03),
      t.beginPath(),
      t.arc(e * 0.36, e * 0.4, e * 0.19, 1.15 * Math.PI, 1.5 * Math.PI),
      t.stroke(),
      t.restore());
  });
  for (let t of [s, ...l]) M$(i, t, Math.max(0.9, e * 0.024));
  (M$(i, c, Math.max(0.9, e * 0.024), 0.45), M$(i, m, Math.max(0.9, e * 0.02)));
  let h = y$(r);
  ((h.strokeStyle = `#fbfaf3`),
    (h.lineWidth = e * 0.06),
    h.beginPath(),
    h.moveTo(e * 0.16, e * 0.77),
    h.lineTo(e * 0.56, e * 0.76),
    h.stroke(),
    (h.lineCap = `round`),
    (h.strokeStyle = u$),
    (h.lineWidth = e * 0.075),
    h.beginPath(),
    h.moveTo(e * 0.14, e * 0.42),
    h.quadraticCurveTo(e * 0.3, e * 0.33, u, d),
    h.stroke(),
    (h.strokeStyle = `#efebe3`),
    (h.lineWidth = e * 0.05),
    h.stroke(),
    (h.fillStyle = `#efebe3`),
    h.beginPath(),
    h.ellipse(u, d, f, f * 0.95, 0.15, 0, Math.PI * 2),
    h.fill(),
    (h.fillStyle = `#ff8a1f`),
    h.beginPath(),
    h.ellipse(u + f * 0.06, d, f * 0.66, f * 0.62, 0.15, 0, Math.PI * 2),
    h.fill(),
    (h.fillStyle = `rgba(255,240,200,0.9)`),
    h.beginPath(),
    h.ellipse(u - f * 0.2, d - f * 0.22, f * 0.2, f * 0.13, -0.5, 0, Math.PI * 2),
    h.fill(),
    (h.strokeStyle = u$),
    (h.lineWidth = Math.max(0.9, e * 0.02)),
    h.beginPath(),
    h.ellipse(u, d, f, f * 0.95, 0.15, 0, Math.PI * 2),
    h.stroke(),
    h.beginPath(),
    h.ellipse(u + f * 0.06, d, f * 0.66, f * 0.62, 0.15, 0, Math.PI * 2),
    h.stroke(),
    j$(r, { scribble: !1 }));
  let g = r.c.toDataURL(`image/png`);
  return (C$(r.c), g);
}
function f1() {
  let e = document.createElement(`canvas`);
  return (
    (e.width = e.height = 256),
    e.getContext(`2d`).drawImage(JQ(), 0, 0, 256, 256),
    e.toDataURL(`image/png`)
  );
}
var p1 = () => Math.min(window.devicePixelRatio || 1, 2),
  m1 = (e) => `url(${e})`;
function h1(e, t, n, r) {
  let i = WQ(t, n, r);
  (i.setAttribute(`aria-hidden`, `true`), e.replaceChildren(i));
}
function g1(e) {
  e.classList.add(`crayon`);
  let t = p1(),
    n = e.querySelector(`button`),
    r = e.querySelector(`input`),
    i = n.offsetWidth || 34;
  (e.style.setProperty(`--duck-on`, m1(d1(i, !0, t))),
    e.style.setProperty(`--duck-off`, m1(d1(i, !1, t))),
    e.style.setProperty(`--thumb`, m1(u1(24, `#ffb030`, t, 7))),
    e.style.setProperty(`--track`, m1(l1(Math.max(40, r.offsetWidth), 12, `#d8c49c`, t, 9))),
    e.style.setProperty(`--board`, m1(l1(e.offsetWidth, e.offsetHeight, `#fff3d6`, t, 8))),
    n.addEventListener(`click`, () => {
      (n.classList.remove(`quack`, `hush`),
        n.offsetWidth,
        n.classList.add(n.getAttribute(`aria-pressed`) === `true` ? `quack` : `hush`));
    }),
    n.addEventListener(`animationend`, () => n.classList.remove(`quack`, `hush`)));
}
function _1(e) {
  e.classList.add(`crayon`);
  let t = p1(),
    n = e.querySelector(`.stick`),
    r = n.querySelector(`.knob`);
  (n.style.setProperty(`--disc`, m1(u1(n.offsetWidth, `#fff3d6`, t, 11, `#c8a46e`))),
    n.style.setProperty(`--knob`, m1(u1(r.offsetWidth, `#ffb030`, t, 12))),
    n.style.setProperty(`--knob-run`, m1(u1(r.offsetWidth, `#e8322a`, t, 13))));
  let i = { KeyQ: `#ffd84a`, Space: `#8fd8ff` };
  e.querySelectorAll(`button`).forEach((e, n) => {
    (e.style.setProperty(`--btn`, m1(u1(e.offsetWidth, i[e.dataset.key] ?? `#fff3d6`, t, 20 + n))),
      h1(e, e.textContent.trim(), 15, { color: u$, weight: 1.5, seed: 30 + n }));
  });
}
function v1(e, { touch: t = !1, ms: n = 9e3 } = {}) {
  let r = document.createElement(`div`);
  ((r.id = `hint`),
    r.setAttribute(`role`, `note`),
    r.setAttribute(`aria-label`, e.replace(/\n/g, ` `)),
    r.classList.toggle(`top`, t),
    h1(r, e, t ? 13.5 : 14.5, { color: u$, weight: 1.4, seed: 5 }),
    document.body.append(r),
    r.style.setProperty(`--board`, m1(l1(r.offsetWidth, r.offsetHeight, `#fff6dc`, p1(), 14))),
    requestAnimationFrame(() => r.classList.add(`on`)));
  let i = !1,
    a = () => {
      i || ((i = !0), r.classList.remove(`on`), setTimeout(() => r.remove(), 600));
    };
  setTimeout(a, n);
  let o = null;
  (r.addEventListener(`pointerdown`, (e) => {
    if (!(i || o)) {
      o = {
        id: e.pointerId,
        x0: e.clientX,
        y0: e.clientY,
        x: e.clientX,
        y: e.clientY,
        t: e.timeStamp,
        vx: 0,
        vy: 0,
      };
      try {
        r.setPointerCapture(e.pointerId);
      } catch {}
      (r.classList.add(`drag`), e.preventDefault());
    }
  }),
    r.addEventListener(`pointermove`, (e) => {
      if (!o || e.pointerId !== o.id) return;
      let t = Math.max(1, e.timeStamp - o.t) / 1e3;
      ((o.vx = o.vx * 0.5 + ((e.clientX - o.x) / t) * 0.5),
        (o.vy = o.vy * 0.5 + ((e.clientY - o.y) / t) * 0.5),
        (o.x = e.clientX),
        (o.y = e.clientY),
        (o.t = e.timeStamp));
      let n = o.x - o.x0,
        i = o.y - o.y0;
      r.style.transform = `translate(calc(-50% + ${n.toFixed(1)}px), ${i.toFixed(1)}px) rotate(${(n * 0.06).toFixed(2)}deg)`;
    }));
  let s = (e) => {
    if (!o || e.pointerId !== o.id) return;
    let t = o.x - o.x0,
      n = o.y - o.y0,
      s = Math.hypot(o.vx, o.vy);
    if (((o = null), r.classList.remove(`drag`), Math.hypot(t, n) < 6)) return a();
    if (Math.hypot(t, n) > 90 || s > 700) {
      let e = Math.max(1, Math.hypot(t, n)),
        a = (t / e) * (innerWidth + 200),
        o = (n / e) * (innerHeight + 200);
      ((i = !0),
        r.classList.add(`fling`),
        (r.style.transform = `translate(calc(-50% + ${a.toFixed(0)}px), ${o.toFixed(0)}px) rotate(${(t * 0.5).toFixed(0)}deg)`),
        setTimeout(() => r.remove(), 600));
      return;
    }
    r.style.transform = ``;
  };
  return (r.addEventListener(`pointerup`, s), r.addEventListener(`pointercancel`, s), a);
}
function y1(e, t) {
  let n = p1(),
    r = (e, t, n = {}) => {
      let r = WQ(e, t, { color: u$, weight: 1.4, ...n });
      return (r.setAttribute(`aria-hidden`, `true`), r);
    };
  (h1(e, `i`, 24, { color: u$, weight: 2, seed: 9 }),
    e.style.setProperty(`--disc`, m1(u1(44, `#fff3d6`, n, 77))));
  let i = [...document.querySelectorAll(`#loader .credits a`)].map((e) => e.cloneNode(!0)),
    a = document.querySelector(`#loader .duck-credit`).cloneNode(!0),
    o = [
      [`W A S D`, `or the arrow keys: move`, 84],
      [`Shift`, `run`, 81],
      [`Space`, `fly`, 82],
      [`Q`, `quack`, 83],
      [`drag`, `look around`, 84],
      [`wheel`, `zoom`, 85],
    ],
    s = !1;
  function c() {
    s = !0;
    let e = document.createElement(`button`);
    ((e.type = `button`),
      (e.className = `close`),
      e.setAttribute(`aria-label`, `Close`),
      e.append(r(`x`, 16, { weight: 1.8, seed: 4 })),
      e.addEventListener(`click`, () => l(!1)));
    let c = document.createElement(`div`);
    ((c.className = `title`), c.append(r(Q$, 20, { weight: 1.7, track: 0.8, seed: 3 })));
    let u = document.createElement(`div`);
    u.className = `credits`;
    let d = document.createElement(`div`);
    ((d.className = `who`),
      d.append(
        r(
          `A WebGPU project by
Marco Ludovico Perego
built with Three.js`,
          14,
          { weight: 1.3, seed: 51 },
        ),
      ),
      u.append(d, ...i));
    let f = document.createElement(`div`);
    ((f.className = `how`), f.append(r(`How to play`, 16, { seed: 61 })));
    let p = document.createElement(`div`);
    ((p.className = `keys`),
      o.forEach(([e, t, n], i) => {
        let a = document.createElement(`span`),
          o = document.createElement(`span`);
        ((a.className = `key`),
          (o.className = `what`),
          a.append(r(e, 13, { weight: 1.5, seed: 70 + i })),
          o.append(r(t, 13.5, { seed: n })),
          p.append(a, o));
      }));
    let m = document.createElement(`p`);
    ((m.className = `sr`),
      (m.textContent = `ah nah trah. A WebGPU project by Marco Ludovico Perego, built with Three.js. How to play: ${o.map(([e, t]) => `${e}, ${t}`).join(`; `)}.`),
      t.append(e, c, u, a, f, p, m),
      (t.hidden = !1),
      t.style.setProperty(`--board`, m1(l1(t.offsetWidth, t.offsetHeight, `#fff6dc`, n, 14))),
      e.style.setProperty(`--disc`, m1(u1(28, `#ffd84a`, n, 33))),
      u.style.setProperty(`--disc`, m1(u1(34, `#fff6dc`, n, 61))),
      p
        .querySelectorAll(`.key`)
        .forEach((e, t) =>
          e.style.setProperty(`--chip`, m1(l1(e.offsetWidth, e.offsetHeight, `#f6ead0`, n, 90 + t))),
        ));
  }
  function l(n = t.hidden) {
    (n && !s && c(),
      (t.hidden = !n),
      e.setAttribute(`aria-expanded`, String(n)),
      requestAnimationFrame(() => t.classList.toggle(`on`, n)));
  }
  return (
    e.addEventListener(`click`, () => l()),
    window.addEventListener(`keydown`, (e) => {
      e.key === `Escape` && !t.hidden && l(!1);
    }),
    document.addEventListener(`pointerdown`, (n) => {
      !t.hidden && !t.contains(n.target) && !e.contains(n.target) && l(!1);
    }),
    (e.hidden = !1),
    l
  );
}
var b1 = (e) => {
  e.style.setProperty(`display`, `none`, `important`);
  let t = e.parentElement;
  t &&
    t !== document.body &&
    t !== document.documentElement &&
    t.children.length === 1 &&
    t.style.setProperty(`display`, `none`, `important`);
};
function x1() {
  let e = () => {
    (document.querySelectorAll(`iframe`).forEach(b1),
      new MutationObserver((e) => {
        for (let t of e)
          for (let e of t.addedNodes)
            e.nodeType === 1 && (e.tagName === `IFRAME` ? b1(e) : e.querySelectorAll(`iframe`).forEach(b1));
      }).observe(document.documentElement, { childList: !0, subtree: !0 }));
  };
  document.readyState === `complete` ? e() : window.addEventListener(`load`, e, { once: !0 });
}
var S1 = `#version 300 es
in vec2 aCorner;
uniform vec2 uRes, uRectMin, uRectMax, uAnchor, uPos, uPivot, uShift;
uniform vec4 uUv;           // origine e misura (px del pezzo) di una ripetizione della texture
uniform float uRot, uScaleX;
out vec2 vUv;
void main() {
	vec2 local = mix( uRectMin, uRectMax, aCorner );
	vUv = ( local - uUv.xy ) / uUv.zw;
	vec2 p = local - uAnchor - uPivot;
	p.x *= uScaleX;
	float c = cos( uRot ), s = sin( uRot );
	p = vec2( c * p.x - s * p.y, s * p.x + c * p.y ) + uPivot;
	vec2 q = ( uPos + p + uShift ) / uRes * 2.0 - 1.0;
	gl_Position = vec4( q.x, - q.y, 0.0, 1.0 );
}`,
  C1 = `#version 300 es
precision mediump float;
#define SAT 0.8
in vec2 vUv;
uniform sampler2D uTex;
uniform int uMode;          // 0 texture, 1 ombra della texture, 2 colore pieno (ombre dei bastoncini)
uniform vec4 uColor;
uniform float uBias, uLight;
uniform vec2 uPx;           // dimensioni del canvas in px del device
uniform vec2 uSpot;
out vec4 o;
void main() {
	if ( uMode == 1 ) {
		float a = texture( uTex, vUv, uBias ).a * uColor.a * uLight;
		o = vec4( uColor.rgb * a, a );
		return;
	}
	vec4 c = uMode == 0 ? texture( uTex, vUv ) : vec4( uColor.rgb * uColor.a, uColor.a );
	// colori un po' smorzati (SAT): i pastelli puri erano troppo sgargianti; la luminanza resta
	c.rgb = mix( vec3( dot( c.rgb, vec3( 0.2126, 0.7152, 0.0722 ) ) ), c.rgb, SAT );
	// faro: pieno al centro alto, i lati più scuri; luce calda
	vec2 q = vec2( gl_FragCoord.x / uPx.x, 1.0 - gl_FragCoord.y / uPx.y );
	float d = length( ( q - uSpot ) * vec2( uPx.x / uPx.y, 1.0 ) );
	float light = uLight * mix( 0.62, 1.1, 1.0 - smoothstep( 0.2, 1.25, d ) );
	// da foto (2026-10-12 sera): un po' di contrasto (curva a S), la grana della pellicola fissa (rumore per
	// pixel dello schermo), i colori un filo più caldi e meno saturi. Sui valori senza l'alfa premoltiplicata
	vec3 col = c.rgb * light * vec3( 1.0, 0.97, 0.91 );
	if ( c.a > 0.002 ) {
		vec3 u = col / c.a;
		u = mix( u, u * u * ( 3.0 - 2.0 * u ), 0.22 );
		float grain = fract( sin( dot( gl_FragCoord.xy, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ) - 0.5;
		u += grain * 0.045;
		col = u * c.a;
	}
	o = vec4( col, c.a );
}`,
  w1 = `#version 300 es
in vec2 aPos;
uniform vec2 uRes;
void main() {
	vec2 q = aPos / uRes * 2.0 - 1.0;
	gl_Position = vec4( q.x, - q.y, 0.0, 1.0 );
}`,
  T1 = `#version 300 es
precision mediump float;
uniform vec4 uColor;
uniform float uLight;
uniform vec2 uPx, uSpot;
out vec4 o;
void main() {
	vec2 q = vec2( gl_FragCoord.x / uPx.x, 1.0 - gl_FragCoord.y / uPx.y );
	float d = length( ( q - uSpot ) * vec2( uPx.x / uPx.y, 1.0 ) );
	float light = uLight * mix( 0.7, 1.08, 1.0 - smoothstep( 0.25, 1.3, d ) );
	o = vec4( uColor.rgb * uColor.a * light, uColor.a );
}`,
  E1 = (e) => (e <= 0 ? 1 : Math.exp(-3.2 * e) * (Math.cos(6.4 * e) + 0.5 * Math.sin(6.4 * e))),
  D1 = (e) => (e <= 0 ? 0 : e >= 1 ? 1 : e * e * e),
  O1 = (e) => (e <= 0 ? 0 : e >= 1 ? 1 : e * e * (3 - 2 * e)),
  k1 = (e, t, n) => O1((n - e) / (t - e));
function A1(e, t, n = 260) {
  let r = Math.min(e, t),
    i = t > e * 1.1,
    a = Math.round(Math.max(8, e * 0.024)),
    o = Math.round(Math.min(e * (i ? 0.64 : 0.32), 450)),
    s = Math.round(6 + t * 0.012),
    c = o * 0.32,
    l = s + c,
    u = Math.round(i ? (e - a * 5) / 2 : Math.min(e * 0.27, 340)),
    d = r1(u, n1.noteA.text),
    f = r1(u, n1.noteB.text),
    p = i ? l - 6 + t * 0.03 : t * 0.4,
    m = i ? l + 10 + t * 0.03 : t * 0.43,
    h = i ? Math.max(p + d.h, m + f.h) : l,
    g = l + (i ? 0 : 16),
    _ = Math.max(g + t * 0.3, t - 14 - n) - g,
    v = Math.round(t * (i ? 0.12 : 0.16)),
    y = Math.max(t * 0.45, g + _ * (i ? 0.6 : 0.58), i ? h + v * 0.3 : 0),
    b = (e) => g + Math.max(0, y - g - v * 0.6) * e,
    x = y + v * (i ? 1.3 : 0.6),
    S = y + v * (i ? 0.9 : 0.15),
    C = Math.round(i ? Math.min(Math.max(x - h - 4, t * 0.1), t * 0.26) : t * 0.36),
    w = Math.round(i ? Math.min(Math.max(S - h - 4, t * 0.08), t * 0.2) : t * 0.26),
    T = {
      sun: [e * 0.92, s + c * 0.5, 0.22],
      cloudA: [e * 0.09, s + c * 0.3, 0.28],
      cloudB: [e * 0.84, l - 8, 0.2],
      gullA: [e / 2, h - 8],
      gullB: [e - a, h - 26],
    },
    E = (e, t, n) => (i ? T[e].slice(0, 2) : [t, n]);
  return {
    W: e,
    H: t,
    portrait: i,
    horizon: (y - v * 0.55 + 8) / (t + 8),
    order: i
      ? [`backdrop`, `noteA`, `noteB`, ...j1, `peek`, `sign`]
      : [`backdrop`, ...j1, `noteA`, `noteB`, `peek`, `sign`],
    backdrop: {
      w: e + 24,
      h: t + 8,
      x: -12,
      y: -8,
      ax: 0,
      ay: 0,
      par: 0.12,
      gap: 0,
      from: null,
      delay: 0,
      motion: `still`,
    },
    peek: {
      w: Math.round(r * (i ? 0.34 : 0.2)),
      x: e,
      y: t * (i ? 0.8 : 0.84),
      ax: 0.5,
      ay: 1,
      par: 1.08,
      gap: 14,
      from: null,
      delay: 0,
      motion: `peek`,
    },
    sun: {
      w: Math.round(r * (i ? T.sun[2] : 0.18)),
      ...N1(E(`sun`, e * 0.64, b(0.3))),
      ax: 0.5,
      ay: 0.5,
      par: 0.22,
      gap: 20,
      from: `top`,
      delay: 0.45,
      motion: `hang`,
    },
    cloudA: {
      w: Math.round(r * (i ? T.cloudA[2] : 0.26)),
      ...N1(E(`cloudA`, e * 0.4, b(0.22))),
      ax: 0.5,
      ay: 0.5,
      par: 0.28,
      gap: 18,
      from: `top`,
      delay: 0.6,
      motion: `hang`,
    },
    cloudB: {
      w: Math.round(r * (i ? T.cloudB[2] : 0.22)),
      ...N1(E(`cloudB`, e * 0.52, b(0.62))),
      ax: 0.5,
      ay: 0.5,
      par: 0.32,
      gap: 18,
      from: `top`,
      delay: 0.75,
      motion: `hang`,
    },
    gullA: {
      w: Math.round(r * 0.09),
      ...N1(E(`gullA`, e * 0.32, b(0.82))),
      ax: 0.5,
      ay: 0.5,
      par: 0.36,
      gap: 16,
      from: `top`,
      delay: 0.95,
      motion: `hang`,
    },
    gullB: {
      w: Math.round(r * 0.07),
      ...N1(E(`gullB`, e * 0.74, b(0.9))),
      ax: 0.5,
      ay: 0.5,
      par: 0.38,
      gap: 16,
      from: `top`,
      delay: 1.05,
      motion: `hang`,
    },
    waveBack: {
      w: Math.round(e * 1.4),
      h: v,
      x: e / 2,
      y: y - v * 0.55,
      ax: 0.5,
      ay: 0,
      par: 0.42,
      gap: 10,
      from: `bottom`,
      delay: 0.5,
      motion: `wave`,
      phase: 0,
    },
    stack: {
      w: Math.round(i ? w * 0.6 : r * 0.15),
      h: w,
      x: e - a - r * (i ? 0.12 : 0.22),
      y: S,
      ax: 0.5,
      ay: 1,
      par: 0.46,
      gap: 14,
      from: `right`,
      delay: 0.85,
      motion: `bob`,
    },
    cliff: {
      w: Math.round(e * (i ? 0.36 : 0.26)),
      h: C,
      x: -14,
      y: x,
      ax: 0,
      ay: 1,
      par: 0.48,
      gap: 14,
      from: `left`,
      delay: 0.9,
      motion: `bob`,
    },
    waveMid: {
      w: Math.round(e * 1.45),
      h: v,
      x: e / 2,
      y,
      ax: 0.5,
      ay: 0,
      par: 0.5,
      gap: 10,
      from: `bottom`,
      delay: 0.62,
      motion: `wave`,
      phase: 2.1,
    },
    duck: {
      w: Math.round(r * (i ? 0.24 : 0.16)),
      x: e * (i ? 0.34 : 0.46),
      y: y + v * 0.4,
      ax: 0.5,
      ay: 1,
      par: 0.54,
      gap: 12,
      from: `bottom`,
      delay: 1.15,
      motion: `duck`,
    },
    waveFront: {
      w: Math.round(e * 1.5),
      h: v,
      x: e / 2,
      y: y + v * 0.5,
      ax: 0.5,
      ay: 0,
      par: 0.62,
      gap: 10,
      from: `bottom`,
      delay: 0.74,
      motion: `wave`,
      phase: 4.2,
    },
    dune: {
      w: Math.round(e * 1.2),
      h: Math.round(Math.max(t - y - v * 1.15, t * 0.12)),
      x: e / 2,
      y: t + 6,
      ax: 0.5,
      ay: 1,
      par: 0.72,
      gap: 14,
      from: `bottom`,
      delay: 0.35,
      motion: `still`,
    },
    crab: {
      w: Math.round(r * 0.09),
      x: a + r * 0.12,
      y: t - t * 0.02,
      ax: 0.5,
      ay: 1,
      par: 0.76,
      gap: 8,
      from: `bottom`,
      delay: 1.4,
      motion: `crab`,
    },
    sign: {
      w: o,
      x: e / 2,
      y: s,
      ax: 0.5,
      ay: 0,
      par: 1.25,
      gap: 26,
      from: `top`,
      delay: 0.2,
      motion: `hang`,
    },
    noteA: {
      w: u,
      h: d.h,
      x: i ? a * 2 + u / 2 : a + u / 2 + e * 0.01,
      y: p,
      ax: 0.5,
      ay: 0,
      par: i ? 0.17 : 0.95,
      gap: i ? 6 : 22,
      from: i ? `top` : `bottom`,
      delay: 1.3,
      motion: i ? `hang` : `bob`,
    },
    noteB: {
      w: u,
      h: f.h,
      x: i ? e - a * 2 - u / 2 : e - a - u / 2 - e * 0.01,
      y: m,
      ax: 0.5,
      ay: 0,
      par: i ? 0.19 : 1,
      gap: i ? 6 : 22,
      from: i ? `top` : `bottom`,
      delay: 2.1,
      motion: i ? `hang` : `bob`,
    },
    panel: { par: 0.92, delay: 1.3 },
  };
}
var j1 = [
    `sun`,
    `cloudA`,
    `cloudB`,
    `gullA`,
    `gullB`,
    `waveBack`,
    `stack`,
    `cliff`,
    `waveMid`,
    `duck`,
    `waveFront`,
    `dune`,
    `crab`,
  ],
  M1 = [`sign`, ...j1, `noteA`, `noteB`],
  N1 = ([e, t]) => ({ x: e, y: t }),
  P1 = [`backdrop`, `peek`],
  F1 = {
    duck: [2.8, 0.35],
    peek: [2.6, 0.35],
    sun: [0.9, 0.45],
    gullA: [0.45, 0.22],
    gullB: [0.5, 0.25],
    backdrop: [1.1, 0.55],
    waveBack: [0.8, 0.4],
    waveMid: [0.8, 0.4],
    waveFront: [0.8, 0.4],
    cloudA: [1.6, 0.8],
    cloudB: [1.7, 0.85],
    crab: [2.2, 0.3],
    dune: [1.3, 0.65],
    cliff: [1.2, 0.6],
    stack: [1, 0.5],
  },
  I1 = (e) => [...e].reduce((e, t) => (e * 31 + t.charCodeAt(0)) % 997, 7) / 997,
  L1 = [`backdrop`],
  R1 = 4,
  z1 = 0.95,
  B1 = 8,
  V1 = 128,
  H1 = {
    g: 1400,
    ks: 1500,
    cs: 30,
    air: 0.5,
    spin: 1.4,
    twist: 4,
    twist1: 6,
    maxTilt: 0.6,
    drag: 45,
    dragDamp: 9,
    dragMax: 2200,
    dragTurn: 0.45,
    tap: 55,
    brush: 0.04,
    brushMax: 30,
    step: 1 / 240,
  },
  U1 = (e) => -Math.max(140, e * 0.22),
  W1 = (e, t, n) => {
    let r = Math.cos(e),
      i = Math.sin(e);
    return [r * t - i * n, i * t + r * n];
  };
