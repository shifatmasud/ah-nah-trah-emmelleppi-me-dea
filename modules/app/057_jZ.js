// bytes 1447941-1464567 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function jZ(e = null) {
  let t = new AudioContext(),
    n = t.createGain();
  ((n.gain.value = $.sound ? $.volume : 0), n.connect(t.destination));
  let r = AZ(t, n),
    i = t.createGain();
  i.connect(r.input);
  let a = t.createGain();
  a.gain.value = $.musicVolume;
  let o = t.createGain();
  o.connect(r.input);
  let s = e ? MZ(t, e, r.input) : null,
    c = new Map(),
    l = {},
    u = null,
    d = !1,
    f = !1,
    p = fetch(`${kZ}audio.json`)
      .then((e) => e.json())
      .then((e) => {
        if ((Object.assign(l, e), s?.setRecordings(e.sea ?? {}, kZ), e.music)) {
          let r = new Audio();
          ((r.preload = `none`), (r.src = kZ + e.music), (r.loop = !0));
          let i = AZ(t, n);
          (r.addEventListener(`playing`, i.fadeIn, { once: !0 }),
            t.createMediaElementSource(r).connect(a),
            a.connect(i.input),
            (u = r),
            b());
        }
        return e;
      })
      .catch((e) => {
        (s?.setRecordings({}, kZ), console.warn(`audio non disponibile:`, e.message));
      }),
    m = null,
    h = () => (
      y(),
      (m ??= p
        .then(
          (e) =>
            e &&
            Promise.all(
              Object.entries(e)
                .filter(([e]) => e !== `music` && e !== `sea`)
                .flatMap(([, e]) => e)
                .map(async (e) => {
                  c.set(e, await t.decodeAudioData(await (await fetch(kZ + e)).arrayBuffer()));
                }),
            ),
        )
        .catch((e) => console.warn(`versi non disponibili:`, e.message)))
    ),
    g = 32e3,
    _ = {},
    v = !1;
  function y() {
    if (v) return;
    v = !0;
    let e = new Worker(new URL(`/assets/duckSfx.worker-BFila2q6.js`, `` + import.meta.url), {
      type: `module`,
    });
    ((e.onmessage = (n) => {
      let { kind: r, data: i, done: a } = n.data;
      if (a) {
        e.terminate();
        return;
      }
      let o = t.createBuffer(1, i.length, g);
      (o.copyToChannel(i, 0), (_[r] ??= []).push(o));
    }),
      (e.onerror = (e) => console.warn(`suoni della papera non disponibili:`, e.message)),
      e.postMessage({ rate: g }));
  }
  function b(e = !1) {
    if (!d || !u) return;
    let n = $.music && $.sound && t.state === `running`;
    (n !== f || e) && ((f = n), n && u.paused ? u.play().catch(() => {}) : !n && !u.paused && u.pause());
  }
  let x = (e) => {
    (e && h(),
      t.state === `running`
        ? b(!0)
        : t
            .resume()
            .then(() => b(!0))
            .catch(() => {}));
  };
  (window.addEventListener(`keydown`, x, { capture: !0 }),
    window.addEventListener(`pointerdown`, x, { capture: !0 }));
  function S() {
    d || ((d = !0), x());
  }
  let C = ``,
    w = (e) => {
      let t = e.filter((e) => e !== C && c.has(e)),
        n = t.length ? t : e,
        r = n[Math.floor(Math.random() * n.length)];
      return ((C = r), r);
    },
    T = new N(),
    E = new N(),
    D = new N(),
    O = (e, t) => {
      T.subVectors(e, t.position);
      let n = T.length();
      return (
        t.getWorldDirection(D),
        E.crossVectors(D, t.up).normalize(),
        {
          gain: 1 / (1 + Math.max(n - 2, 0) / 6),
          pan: n > 0.001 ? Math.max(-1, Math.min(1, E.dot(T) / n)) * 0.8 : 0,
        }
      );
    };
  function k(e, n, { when: r = 0, rate: i = 1, gain: a = 1, pan: o = 0 } = {}) {
    if (!e || t.state !== `running`) return;
    let s = t.createBufferSource();
    ((s.buffer = e), (s.playbackRate.value = i));
    let c = t.createGain();
    c.gain.value = a;
    let l = t.createStereoPanner();
    ((l.pan.value = o), s.connect(c).connect(l).connect(n), s.start(t.currentTime + r));
  }
  function A(e, t) {
    k(c.get(e), i, t);
  }
  let j = {},
    ee = [];
  function M(e, t) {
    (ee.push([e, +t.gain.toFixed(3)]), ee.length > 64 && ee.shift());
    let n = _[e];
    if (!n?.length) return;
    let r = Math.floor(Math.random() * n.length);
    (n.length > 1 && r === j[e] && (r = (r + 1) % n.length), (j[e] = r), k(n[r], o, t));
  }
  let te = { eta: 0, depth: 0, b: 0 };
  function ne(t, n, r) {
    let i = YR(t, n),
      a = NR.seaLevel + e(t, n, r, te).eta - i;
    return a > 0.01
      ? [`wade`, a]
      : ZR(t, n).grass > 0.4
        ? [`grass`, 0]
        : XR(t, n) > 0.5
          ? [`rock`, 0]
          : a > -0.01
            ? [`wetsand`, 0]
            : [`sand`, 0];
  }
  let re = new N(),
    ie = (e, t) => e + Math.random() * (t - e);
  function ae(t, n, r) {
    for (let i of t) {
      let { gain: t, pan: a } = O(re.set(i.x, i.y, i.z), n);
      if (i.type === `step`) {
        if (!e) continue;
        let [n, o] = ne(i.x, i.z, r),
          s = n === `wade` ? 0.6 + 0.4 * Math.min(o / 0.12, 1) : 1,
          c = Math.min(Math.max(i.run, 0), 1);
        M(n, {
          gain: t * s * (0.055 + 0.695 * c) * ie(0.85, 1),
          rate: (1 + 0.08 * c) * ie(0.92, 1.08),
          pan: a,
        });
      } else
        i.type === `paddle`
          ? M(`paddle`, {
              gain: t * Math.min(0.04 + 0.05 * i.speed, 0.1) * ie(0.8, 1),
              rate: ie(0.9, 1.1),
              pan: a,
            })
          : i.type === `splash`
            ? M(i.strength < 0.6 ? `splashSmall` : `splash`, {
                gain: t * (0.6 + 0.5 * i.strength),
                rate: ie(0.92, 1.06),
                pan: a,
              })
            : i.type === `land`
              ? i.water
                ? M(i.speed > 2 ? `splash` : `splashSmall`, {
                    gain: t * Math.min(0.6 + 0.15 * i.speed, 1.1),
                    rate: ie(0.92, 1.06),
                    pan: a,
                  })
                : M(`land`, { gain: t * Math.min(0.5 + 0.2 * i.speed, 1.1), rate: ie(0.92, 1.08), pan: a })
              : i.type === `flap` &&
                (M(`flap`, { gain: t * (0.25 + 0.45 * i.strength), rate: ie(0.9, 1.1), pan: a }),
                i.wet && M(`drips`, { when: 0.1, gain: t * 0.8, rate: ie(0.9, 1.1), pan: a }));
    }
  }
  let oe = 0,
    se = 0,
    ce = 0,
    le = -1;
  function ue() {
    let e = $.quackJoke;
    if (e <= 0) return !1;
    e !== le && ((le = e), (oe = 0), (se = 0), (ce = Math.floor(Math.random() / e)));
    let t = oe === ce;
    for (oe++; ce < oe;) ce = Math.floor((++se + Math.random()) / e);
    return t;
  }
  let de = new N(),
    fe = !1;
  function pe(e, c, u = 0, f = 1 / 60, p = null) {
    if (
      (IZ(n.gain, $.sound ? $.volume : 0, t.currentTime),
      (i.gain.value = $.audio ? $.audioVolume : 0),
      (a.gain.value = $.musicVolume),
      (o.gain.value = $.duckSounds),
      b(),
      d && t.state === `running` && (fe || ((fe = !0), r.fadeIn()), s?.update(c, u, f, p)),
      $.duckSounds > 0 && e.soundEvents?.length && ae(e.soundEvents, c, u),
      !$.audio || !e.voiceEvents?.length)
    )
      return;
    de.copy(e.position).y += 0.8 * ($.duckScale ?? 1);
    let { gain: m, pan: h } = O(de, c);
    for (let t of e.voiceEvents) {
      let e = t.openings?.length ? t.openings : [0];
      if (t.user && ue()) {
        A(w(l.gag ?? []), { when: e[0], rate: 0.96 + Math.random() * 0.08, gain: m, pan: h });
        continue;
      }
      let n = t.name === `Squawk` ? 1.08 : 1;
      e.forEach((t, r) =>
        A(w(l.quack ?? []), {
          when: t,
          rate: n * (0.9 + Math.random() * 0.22),
          gain: m * (0.75 + Math.random() * 0.25) * (1 - (0.25 * r) / Math.max(e.length - 1, 1)),
          pan: h,
        }),
      );
    }
  }
  return {
    ctx: t,
    master: n,
    ready: p,
    start: S,
    preload: h,
    update: pe,
    play: A,
    sea: s,
    moveLog: ee,
    get music() {
      return u;
    },
    get moveSoundsReady() {
      return Object.values(_).reduce((e, t) => e + t.length, 0);
    },
  };
}
function MZ(e, t, n) {
  let r = e.createGain();
  ((r.gain.value = 0), r.connect(n));
  let i = e.sampleRate * 4,
    a = e.createBuffer(1, i, e.sampleRate),
    o = e.createBuffer(1, i, e.sampleRate),
    s = a.getChannelData(0),
    c = o.getChannelData(0),
    l = 0;
  for (let e = 0; e < i; e++) {
    let t = Math.random() * 2 - 1;
    ((c[e] = t), (l = (l + 0.02 * t) / 1.02), (s[e] = l * 3.5));
  }
  for (let t of [s, c]) {
    let n = Math.floor(e.sampleRate * 0.05);
    for (let e = 0; e < n; e++) {
      let r = e / n;
      t[i - n + e] = t[i - n + e] * (1 - r) + t[e] * r;
    }
  }
  let u = (t, n, i, a) => {
      let o = e.createBiquadFilter();
      ((o.type = n), (o.frequency.value = i), (o.Q.value = a));
      let s = e.createGain();
      s.gain.value = 0;
      let c = e.createStereoPanner();
      return (o.connect(s).connect(c).connect(r), { buffer: t, f: o, g: s, p: c });
    },
    d = u(a, `lowpass`, 450, 0.5),
    f = u(o, `bandpass`, 1100, 0.6),
    p = u(o, `highpass`, 3e3, 0.4),
    m = { g: e.createGain(), p: e.createStereoPanner() };
  ((m.g.gain.value = 0), m.g.connect(m.p).connect(r));
  let h = null,
    g = ``,
    _ = new Map(),
    v = null,
    y = null;
  function b(e, t) {
    ((h = e), (g = t));
  }
  function x(t) {
    return (
      _.has(t) ||
        _.set(
          t,
          fetch(g + h[t].file)
            .then((e) => e.arrayBuffer())
            .then((t) => e.decodeAudioData(t))
            .catch((e) => (_.delete(t), console.warn(`mare: ${t} non disponibile`, e.message), null)),
        ),
      _.get(t)
    );
  }
  function S(t) {
    if ((v?.name ?? null) === t || y === t) return;
    y = t;
    let n = (t, n) => t.gain.setTargetAtTime(n, e.currentTime, 0.3),
      r = () => {
        if (!v) return;
        let e = v;
        (n(e.g, 0),
          setTimeout(() => {
            (e.src.stop(), e.src.disconnect(), e.name !== y && _.delete(e.name));
          }, 1500),
          (v = null));
      };
    if (!t) {
      r();
      return;
    }
    x(t).then((i) => {
      if (y !== t || !i) return;
      r();
      let { loopStart: a, loopEnd: o } = h[t],
        s = e.createBufferSource();
      ((s.buffer = i), (s.loop = !0), (s.loopStart = a), (s.loopEnd = Math.min(o, i.duration)));
      let c = e.createGain();
      ((c.gain.value = 0),
        s.connect(c).connect(m.g),
        s.start(0, a),
        n(c, 1),
        (v = { name: t, src: s, g: c }));
    });
  }
  let C = !1;
  function w() {
    C ||
      ((C = !0),
      [d, f, p].forEach((t, n) => {
        let r = e.createBufferSource();
        ((r.buffer = t.buffer), (r.loop = !0), r.connect(t.f), r.start(0, n * 1.3));
      }));
  }
  let T = null,
    E = null,
    D = [],
    O = 0,
    k = 0,
    A = 0,
    j = 0,
    ee = NR.L;
  function M(n, i, a, o) {
    if (!T) {
      T = [];
      for (let e = -ee / 2 + 0.5; e < ee / 2; e += 1)
        for (let n = -ee / 2 + 0.5; n < ee / 2; n += 1) {
          let r = t(n, e, 0).depth;
          r > -0.3 && r < 1.5 && T.push([n, e, T.length]);
        }
      E = new Float32Array(T.length).fill(NaN);
    }
    if (!$.sea || (!h && $.seaSound !== `generated`)) {
      IZ(r.gain, 0, e.currentTime);
      return;
    }
    let s = o ? o.x : n.position.x,
      c = o ? o.z : n.position.z;
    D.length = 0;
    for (let e of T) (e[0] - s) ** 2 + (e[1] - c) ** 2 < 400 && D.push(e);
    let l = Math.max(1, Math.ceil(D.length / 24)),
      u = 0,
      g = 0,
      _ = 0,
      v = 0,
      y = NZ.set(1, 0, 0).applyQuaternion(n.quaternion);
    for (let e = 0; e < D.length; e += l) {
      let [r, o, s] = D[e],
        c = t(r, o, i, PZ),
        l = E[s];
      if (((E[s] = c.eta), Number.isNaN(l))) continue;
      let d = 1 / (1 + Math.hypot(r - n.position.x, o - n.position.z, n.position.y - c.eta) / 6),
        f = Math.min(Math.max((c.b - 0.6) / 0.5, 0), 1),
        p = (Math.max(c.eta - l, 0) / Math.max(a, 0.001)) * f;
      ((u += p * d),
        (g += d),
        (_ = Math.max(_, d)),
        (v += p * d * Math.sign((r - n.position.x) * y.x + (o - n.position.z) * y.z)));
    }
    let b = g > 0 ? u / g : 0,
      x = 1 - Math.exp(-a / 0.05);
    ((O = b > O ? O + (b - O) * x : O * Math.exp(-a / 0.8)),
      (k += (Math.min(O, 1) - k) * (1 - Math.exp(-a / (O > k ? 0.4 : 2)))),
      (A = A * 0.95 + (u > 0 ? Math.max(-1, Math.min(1, v / u)) : 0) * 0.05),
      (j += (Math.min(O, 1) - j) * (1 - Math.exp(-a / (O > j ? 0.6 : 2.5)))));
    let C = e.currentTime,
      M = (e, t) => IZ(e, t, C);
    M(r.gain, $.seaVolume);
    let te = $.seaSound === `generated` || !h?.[$.seaSound];
    (te && w(), h && S(te ? null : $.seaSound));
    let ne = +!!te;
    (M(d.g.gain, (0.18 + 0.25 * _) * ne),
      M(f.g.gain, Math.min(O * 0.9, 1.2) * _ * ne),
      M(p.g.gain, Math.min(k * 0.25, 0.4) * _ * ne),
      M(f.p.pan, A * 0.7),
      M(p.p.pan, A * 0.5),
      M(m.g.gain, (1 - ne) * (0.45 + 0.55 * _) * (1 + 0.15 * j)),
      M(m.p.pan, A * 0.4));
  }
  return {
    start: w,
    update: M,
    state: () => ({
      crash: O,
      fizz: k,
      swell: j,
      pan: A,
      points: T?.length ?? 0,
      recording: v?.name ?? null,
    }),
    setRecordings: b,
  };
}
var NZ = new N(),
  PZ = { eta: 0, depth: 0, b: 0 },
  FZ = new WeakMap();
function IZ(e, t, n) {
  let r = FZ.get(e);
  (r !== void 0 && Math.abs(r - t) < 1e-4) || (FZ.set(e, t), e.setTargetAtTime(t, n, 0.05));
}
function LZ() {
  return document.hidden
    ? new Promise((e) => {
        function t() {
          document.hidden || (document.removeEventListener(`visibilitychange`, t), e());
        }
        document.addEventListener(`visibilitychange`, t);
      })
    : Promise.resolve();
}
async function RZ(e, t, n = () => {}, r = [], { wait: i = null, timeout: a = 0 } = {}) {
  let o = e._pipelines,
    s = e.backend,
    c = [],
    l = 0,
    { getForRender: u, getForCompute: d } = Object.getPrototypeOf(o),
    f = Object.getPrototypeOf(s).compute;
  ((o.getForRender = (e, t) => u.call(o, e, t ?? c)),
    (o.getForCompute = (e, t, n) => d.call(o, e, t, n ?? c)),
    (s.compute = function (e, t, n, r, i) {
      this.get(r).pipeline && f.call(this, e, t, n, r, i);
    }));
  let p = 0,
    m = 0,
    h = async () => {
      let e = performance.now();
      (await (i ? i(`a warm-up frame`) : s.device.queue.onSubmittedWorkDone()), (m += performance.now() - e));
    },
    g = (e, t) => {
      if (!a) return e;
      let n = null,
        r = new Promise((e, r) => {
          n = setTimeout(
            () =>
              r(
                Error(
                  `${t} shader pipeline${t === 1 ? `` : `s`} did not compile in ${Math.round(a / 1e3)} s`,
                ),
              ),
            a,
          );
        });
      return Promise.race([e, r]).finally(() => clearTimeout(n));
    },
    _ = async (e) => {
      for (let r = 0; r < 12; r++) {
        (!i && document.hidden && (await LZ()), t(), await h());
        let a = c.slice(p);
        if (((p = c.length), a.length === 0 && r + 1 >= e)) return r + 1;
        (n(l, c.length), (RZ.compiling = a.length));
        try {
          await g(Promise.all(a.map((e) => e.then(() => n(++l, c.length)))), a.length);
        } finally {
          RZ.compiling = 0;
        }
      }
      return 12;
    },
    v = [],
    y = async (e, t = 1) => {
      let n = performance.now(),
        r = c.length,
        i = await _(t);
      v.push({ label: e, frames: i, ms: performance.now() - n, pipelines: c.length - r });
    };
  try {
    await y(`base`, r.length ? 4 : 3);
    for (let [e, t] of r.entries()) {
      t.apply();
      try {
        await y(t.label ?? `variant ${e}`);
      } finally {
        t.restore();
      }
    }
    r.length && (await y(`back to base`));
  } finally {
    (delete o.getForRender, delete o.getForCompute, delete s.compute);
  }
  return ((RZ.phases = v), (RZ.gpuWait = m), c.length);
}
var zZ = 24,
  BZ = 0.8;
function VZ(e) {
  let { T: t, tex: n } = e,
    r = { dir: Y(new on(0, 1)), speed: Y($.windSpeed), gustiness: Y($.windGustiness), offset: Y(new on()) };
  function i() {
    let e = an.degToRad($.windDirection);
    (r.dir.value.set(Math.sin(e), Math.cos(e)),
      (r.speed.value = $.windSpeed),
      (r.gustiness.value = $.windGustiness));
  }
  i();
  let a = (e, n = 1) => q(0.3, 0.72, t.pattern.sample(e.sub(r.offset).div(zZ)).level(n).x),
    o = (e) => {
      let t = e.add(r.dir.mul(r.speed).mul(BZ * 0.45));
      return G(a(e, 2), a(t, 2), 0.38)
        .sub(0.5)
        .mul(2)
        .mul(r.gustiness.div(0.68).min(1.25))
        .mul(q(0, 1.5, r.speed));
    },
    s = (e, t = 1) => r.dir.mul(r.speed).mul(r.gustiness.oneMinus().add(r.gustiness.mul(2).mul(a(e, t)))),
    { data: c, width: l } = n.patternTex.image,
    u = (e, t, n) => {
      let r = Math.min(Math.max((n - e) / (t - e), 0), 1);
      return r * r * (3 - 2 * r);
    };
  function d(e, t) {
    let n = (((((e - r.offset.value.x) / zZ) % 1) + 1) % 1) * l - 0.5,
      i = (((((t - r.offset.value.y) / zZ) % 1) + 1) % 1) * l - 0.5,
      a = Math.floor(n),
      o = Math.floor(i),
      s = n - a,
      d = i - o,
      f = (e, t) => c[((t + l) % l) * l + ((e + l) % l)] / 255,
      p = (f(a, o) * (1 - s) + f(a + 1, o) * s) * (1 - d) + (f(a, o + 1) * (1 - s) + f(a + 1, o + 1) * s) * d;
    return u(0.3, 0.72, p);
  }
  function f(e, t, n = new on()) {
    let i = r.speed.value * (1 - r.gustiness.value + 2 * r.gustiness.value * d(e, t));
    return n.copy(r.dir.value).multiplyScalar(i);
  }
  return {
    uniforms: r,
    apply: i,
    gust: a,
    seaGust: o,
    at: s,
    gustCPU: d,
    atCPU: f,
    update(e) {
      (r.offset.value.addScaledVector(r.dir.value, r.speed.value * BZ * e),
        (r.offset.value.x %= 1536),
        (r.offset.value.y %= 1536));
    },
  };
}
function HZ(e) {
  let { V: t, heights: n, step: r } = e.userData,
    i = t - 1,
    a = NR.L / 2,
    o = new Uint8Array(t * t),
    s = e.attributes.position.array;
  for (let e = 0; e < s.length; e += 3) o[(s[e] + a) / r + t * ((s[e + 2] + a) / r)] = 1;
  return (e, s) => {
    let c = (e + a) / r,
      l = (s + a) / r,
      u = 0,
      d = 0,
      f = i,
      p = i,
      m = c > l ? i : 0,
      h = i - m;
    for (; Math.abs(u - m) + Math.abs(d - h) > 1;) {
      let e = (u + f) / 2,
        n = (d + p) / 2;
      if (!o[e + n * t]) break;
      ((c - e) * (f - u) + (l - n) * (p - d) > 0 ? ((u = m), (d = h)) : ((f = m), (p = h)), (m = e), (h = n));
    }
    let g = n[h * t + m],
      _ = (c - m) * (u - m) + (l - h) * (d - h),
      v = (c - m) * (f - m) + (l - h) * (p - h);
    return g + (_ * (n[d * t + u] - g) + v * (n[p * t + f] - g)) / ((u - m) ** 2 + (d - h) ** 2);
  };
}
function UZ(e) {
  let t = [],
    n = [],
    r = [];
  function i(i, a, o, s, c, l, u) {
    let d = t.length / 3;
    for (let r of [-1, 1])
      for (let d of [-1, 1]) {
        let f = i + o * r * c - s * d * l,
          p = a + s * r * c + o * d * l;
        (t.push(f, e(f, p) + 0.0016, p), n.push(r, d, u));
      }
    r.push(d, d + 1, d + 2, d + 1, d + 3, d + 2);
  }
  function a() {
    let e = new pi();
    return (
      e.setAttribute(`position`, new ti(t, 3)),
      e.setAttribute(`aShade`, new ti(n, 3)),
      e.setIndex(r),
      e
    );
  }
  return { add: i, build: a };
}
function WZ(e, t) {
  let n = HZ(e),
    r = 193,
    i = () => (r = (r * 16807) % 2147483647) / 2147483647,
    a = [],
    o = [],
    s = [],
    c = [],
    l = [],
    u = [],
    d = UZ(n),
    f = [9536117, 6777194, 5656656, 13611924, 15194828, 10851714, 10122595],
    p = [16772045, 15981500, 16776175, 15049612, 16310222],
    m = new dr(),
    h = [];
  function g(e, t, r, h) {
    let g = h === 3,
      _ = h < 2,
      v = i() * 2 * Math.PI,
      y = Math.cos(v),
      b = Math.sin(v),
      x = _ ? f : p;
    m.setHex(x[Math.floor(i() * x.length)]);
    let S = g ? 1 : 0.6 + 0.37 * i(),
      C = r * (_ ? 0.21 + 0.34 * i() : 0.37),
      w = n(e, t),
      T = i();
    u.push(e, t, r * Math.sqrt(S), w);
    function E(i, c, l, u) {
      let d = e + r * (y * i - b * c * S),
        f = t + r * (b * i + y * c * S);
      a.push(d, n(d, f) + C * l, f);
      let p = _ ? 0.28 + T * 0.19 : 0.48;
      return (o.push(0.5 + i * p, 0.5 + c * p, h, w), s.push(m.r * u, m.g * u, m.b * u), a.length / 3 - 1);
    }
    let D = g && i() < 0.29,
      O = g ? (D ? 10 : 16) : _ ? 8 : 11,
      k = g ? E(0, -1, -0.08, 0.58) : E(0.07, _ ? 0 : -0.36, 1, 1.24),
      A = [],
      j = [];
    for (let e = 0; e < (g ? O + 1 : O); e++)
      if (g) {
        let t = ((e - 8) * Math.PI) / 44,
          n = (1.96 - 2.45 * t * t) * (e % 2 ? 0.965 : 1),
          r = Math.sin(t) * n,
          i = Math.cos(t) * n,
          a = (D && e === O ? 0 : 1 - (t / 0.58) ** 2) * (e % 2 ? 0.81 : 1);
        (A.push(E(r * 0.59, i * 0.59 - 1, a, e % 2 ? 0.92 : 1.3)),
          j.push(E(r, i - 1, -0.045, e % 2 ? 0.53 : 0.84)));
      } else {
        let t = (e * 2 * Math.PI) / O,
          n = _ ? 0.84 + 0.2 * i() : 0.96 + 0.04 * i(),
          r = Math.sin(t) * n,
          a = Math.cos(t) * n;
        (A.push(E(r * 0.65, a * 0.65 - (_ ? 0 : 0.11), 0.59 + 0.16 * i(), 1.02)),
          j.push(E(r, a, -0.12, 0.33)));
      }
    for (let e = 0; e < O; e++) {
      let t = (e + 1) % A.length;
      c.push(k, A[e], A[t], A[e], j[e], j[t], A[e], j[t], A[t]);
    }
    l.push(c.length);
    let ee = D ? -0.2 : 0,
      M = g ? 0.05 : 0;
    d.add(
      e + r * (y * ee - b * M),
      t + r * (b * ee + y * M),
      y,
      b,
      r * (g ? 0.88 : 1.32),
      r * (g ? 1.22 : S * 1.32),
      w,
    );
  }
  for (let e = 0; e < 180 && t.points.length; e++) {
    let e = t.points[Math.floor(i() * t.points.length)],
      n = 0.25 + i() * 3.2,
      r = e.x + Math.sin(e.dir) * n,
      a = e.z - Math.cos(e.dir) * n,
      o = 2 + Math.floor(7 * i());
    for (let e = 0; e < o; e++) {
      let e = r + (i() - 0.5) * 0.66,
        t = a + (i() - 0.5) * 0.4;
      if (Math.max(Math.abs(e), Math.abs(t)) > NR.L / 2 - 0.2) continue;
      let n = YR(e, t);
      if (n < 0.07 || n > 1.25 || XR(e, t) > 0.16 || ZR(e, t).grass > 0.03) continue;
      let o = i(),
        s = o < 0.54 ? 0 : o < 0.74 ? 1 : o < 0.91 ? 2 : 3,
        c = 0.012 + i() ** 2 * (s === 2 ? 0.019 : 0.034);
      h.some((n) => (e - n.x) ** 2 + (t - n.z) ** 2 < (c + n.r) ** 2) ||
        (h.push({ x: e, z: t, r: c }), g(e, t, c, s));
    }
  }
  let _ = new pi();
  return (
    _.setAttribute(`position`, new ti(a, 3)),
    _.setAttribute(`aMap`, new ti(o, 4)),
    _.setAttribute(`aTint`, new ti(s, 3)),
    _.setIndex(c),
    _.computeVertexNormals(),
    (_.userData.ends = l),
    (_.userData.obstacles = u),
    { geo: _, shade: d.build() }
  );
}
function GZ(e, t) {
  let n = WZ(e, t),
    r = n.geo.userData.obstacles,
    i = NR.L / 128,
    a = Array.from({ length: 16384 }, () => []),
    o = (e) => Math.max(0, Math.min(127, Math.floor(e / i + 64)));
  for (let e = 0; e < r.length; e += 4) {
    let t = r[e],
      n = r[e + 1],
      i = r[e + 2];
    if (i < 0.022) continue;
    let s = i * 2.2;
    for (let r = o(n - s); r <= o(n + s); r++)
      for (let n = o(t - s); n <= o(t + s); n++) a[r * 128 + n].push(e / 4);
  }
  let s = Array(a.length + 1);
  (a.forEach((e, t) => {
    ((s[t] = s.length), s.push(...e));
  }),
    (s[a.length] = s.length));
  let c = new iE(new Float32Array(r.length ? r : [0, 0, 0, 0]), 4),
    l = {
      n: 128,
      count: Y(0, `uint`),
      bins: hR(new iE(new Uint32Array(s), 1), `uint`, s.length).toReadOnly(),
      points: hR(c, `vec4`, c.count).toReadOnly(),
    };
  return { ...n, centers: c, field: l };
}
function KZ(e, t, n, r, i, a) {
  let { U: o, T: s } = e,
    c = (e) => e.greaterThan(o.pebbleBandLow).and(e.lessThan(o.pebbleBandHigh)),
    l = (e, t) => K(c(t), pL.mul(hL.mul(Q(e, 1))), Q(0, 0, 2, 1)),
    u = DR(Z(), `vStrandMap`),
    d = DR(Z(), `vStrandColor`),
    f = new Zy();
  ((f.name = `strand`),
    (f.vertexNode = ZI(() => {
      let e = cL(`aMap`, `vec4`),
        r = $L.toVar();
      r.y.subAssign(q(9, 15, SL(fL, $L)).mul(0.03));
      let i = t
          .surface(r.xz)
          .x.mul(t.capsuleShadow(r.add(Z(0, 0.02, 0))))
          .mul(t.clouds(r.xz, r.y)),
        a = s.terrainWater.sample(r.xz.div(o.L).add(0.5)).level(0).toVar(),
        c = a.z
          .max(q(-0.004, 0.004, a.x.sub($L.y)))
          .saturate()
          .toVar(),
        f = q(0.14, 0.75, e.w).mul(0.14).add(0.86).mul(c.mul(-0.35).add(1)),
        p = XL(fL.sub(r)),
        m = n.sunPhong(JL, p, 48, c.pow(4).mul(i).mul(0.42));
      return (
        u.assign(e.xyz),
        d.assign(n.diffuse(cL(`aTint`, `vec3`).mul(f), JL, i, { ao: U(0.83) }).add(m)),
        H(e.z.greaterThanEqual(2), () => {
          let t = eL(CL(JL, p)).saturate().oneMinus(),
            n = t.mul(7.5).add(e.y.mul(3.2)).add(e.z.mul(1.8)),
            r = vL(Z(0, 2.094, 4.189).add(n))
              .mul(0.4)
              .add(0.6),
            i = t.mul(0.19).add(0.04).mul(c.mul(0.55).add(0.45));
          d.addAssign(d.mul(r).mul(i));
        }),
        l(r, e.w)
      );
    })()),
    (f.fragmentNode = ZI(() => {
      let e = s.strand.sample(u.xy).depth(IL(u.z.add(0.5)));
      return Q(n.ditherHDR(d.mul(e.rgb)), 1);
    })()));
  let { geo: p, shade: m, centers: h, field: g } = a,
    _ = new Vi(p, f);
  _.name = `strand`;
  let v = new Vi(m, qZ(`strandContact`, 0.4, l));
  ((v.name = `strandContact`), _.add(v));
  let y = r.attributes.position;
  function b() {
    if (y !== r.attributes.position) {
      y = r.attributes.position;
      let e = WZ(r, i);
      (h.array.set(e.geo.userData.obstacles),
        (h.needsUpdate = !0),
        _.geometry.dispose(),
        v.geometry.dispose(),
        (_.geometry = e.geo),
        (v.geometry = e.shade));
    }
    let e = _.geometry.userData.ends,
      t = Math.round(e.length * an.clamp(nU.strand, 0, 1) * Math.min($.pebbles / 0.22, 1));
    ((_.visible = t > 0),
      (g.count.value = t),
      _.geometry.setDrawRange(0, e[t - 1] ?? 0),
      v.geometry.setDrawRange(0, t * 6));
  }
  return { mesh: _, update: b };
}
