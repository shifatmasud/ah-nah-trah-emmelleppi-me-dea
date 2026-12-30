(function () {
  let e = {
    sand: { dur: 0.24, variants: 8 },
    wetsand: { dur: 0.26, variants: 8 },
    grass: { dur: 0.32, variants: 8 },
    rock: { dur: 0.14, variants: 6 },
    wade: { dur: 0.4, variants: 8 },
    paddle: { dur: 0.5, variants: 8 },
    splashSmall: { dur: 0.7, variants: 4 },
    splash: { dur: 1.1, variants: 4 },
    land: { dur: 0.36, variants: 4 },
    flap: { dur: 0.3, variants: 8 },
    drips: { dur: 0.45, variants: 4 },
  };
  function t(e) {
    let t = e | 0;
    return () => {
      t = (t + 1831565813) | 0;
      let e = Math.imul(t ^ (t >>> 15), 1 | t);
      return ((e = (e + Math.imul(e ^ (e >>> 7), 61 | e)) ^ e), ((e ^ (e >>> 14)) >>> 0) / 4294967296);
    };
  }
  function n(e, t, n, r) {
    let i = (2 * Math.PI * Math.min(t, r * 0.45)) / r,
      a = Math.cos(i),
      o = Math.sin(i) / (2 * n),
      s,
      c,
      l;
    e === `lowpass`
      ? ((s = (1 - a) / 2), (c = 1 - a), (l = s))
      : e === `highpass`
        ? ((s = (1 + a) / 2), (c = -(1 + a)), (l = s))
        : ((s = o), (c = 0), (l = -o));
    let u = 1 + o,
      d = (-2 * a) / u,
      f = (1 - o) / u;
    ((s /= u), (c /= u), (l /= u));
    let p = 0,
      m = 0,
      h = 0,
      g = 0;
    return (e) => {
      let t = s * e + c * p + l * m - d * h - f * g;
      return ((m = p), (p = e), (g = h), (h = t), t);
    };
  }
  let r = (e) => [
      [`lowpass`, e, 0.7],
      [`lowpass`, e, 0.7],
    ],
    i = (e, t, n) => (e < 0 ? 0 : e < t ? 0.5 - 0.5 * Math.cos((Math.PI * e) / t) : Math.exp(-(e - t) / n));
  function a(e, t, r, { t0: a = 0, attack: o, decay: s, amp: c, filters: l }) {
    let u = l.map(([e, r, i]) => n(e, r, i, t)),
      d = Math.floor(a * t),
      f = Math.min(e.length - d, Math.ceil((o + s * 7) * t));
    for (let n = 0; n < f; n++) {
      let a = r() * 2 - 1;
      for (let e of u) a = e(a);
      e[d + n] += a * c * i(n / t, o, s);
    }
  }
  function o(e, t, r, { t0: a = 0, attack: o, decay: s, rate: c, amp: l, grain: u = 0.0015, bands: d }) {
    let f = d.map(([e, r, i, a]) => ({ f: n(e, r, i, t), w: a })),
      p = Math.floor(a * t),
      m = Math.min(e.length - p, Math.ceil((o + s * 6) * t)),
      h = Math.exp(-1 / (u * t)),
      g = 0;
    for (let n = 0; n < m; n++) {
      let a = i(n / t, o, s);
      (r() < (c * a) / t && (g += (0.3 + 0.7 * r()) * a), (g *= h));
      let u = g * (r() * 2 - 1),
        d = 0;
      for (let e of f) d += e.f(u) * e.w;
      e[p + n] += d * l;
    }
  }
  function s(e, t, n, r, i, a = 0.05) {
    let o = 3260 / r,
      s = (0.13 * o + 0.0072 * o ** 1.5) * 0.5,
      c = Math.floor(n * t),
      l = Math.min(e.length - c, Math.ceil((6 / s) * t)),
      u = Math.max(5e-4, 0.5 / o),
      d = 0;
    for (let n = 0; n < l; n++) {
      let r = n / t;
      ((d += (2 * Math.PI * o * (1 + a * s * r)) / t),
        (e[c + n] += i * Math.sin(d) * Math.exp(-s * r) * (1 - Math.exp(-r / u))));
    }
  }
  function c(e, t, n, { t0: r = 0, n: i, rMin: a, rMax: o, spread: c, amp: l }) {
    for (let u = 0; u < i; u++) {
      let i = a * (o / a) ** +(n() * n());
      s(
        e,
        t,
        r + -Math.log(1 - n() * 0.98) * c,
        i,
        l * (i / o) ** 0.5 * (0.5 + 0.5 * n()),
        0.03 + 0.05 * n(),
      );
    }
  }
  function l(e, t, { t0: n = 0, f0: r, f1: a, attack: o, decay: s, amp: c }) {
    let l = Math.floor(n * t),
      u = Math.min(e.length - l, Math.ceil((o + s * 6) * t)),
      d = 0;
    for (let n = 0; n < u; n++) {
      let u = n / t;
      ((d += (2 * Math.PI * (a + (r - a) * Math.exp(-u / s))) / t),
        (e[l + n] += c * Math.sin(d) * i(u, o, s)));
    }
  }
  function u(e, t, { t0: n = 0, f0: r, f1: a, rise: o, attack: s, decay: c, amp: l }) {
    let u = Math.floor(n * t),
      d = Math.min(e.length - u, Math.ceil((s + c * 6) * t)),
      f = 0;
    for (let n = 0; n < d; n++) {
      let d = n / t;
      ((f += (2 * Math.PI * (a - (a - r) * Math.exp(-d / o))) / t),
        (e[u + n] += l * Math.sin(f) * i(d, s, c)));
    }
  }
  function d(e, t, n, { t0: r, n: i, spread: o, amp: c }) {
    for (let l = 0; l < i; l++) {
      let i = r + (o * (-Math.log(1 - n() * 0.98) - Math.log(1 - n() * 0.98))) / 2,
        l = c * (0.4 + 0.6 * n()) * Math.exp(-(i - r) / (3 * o));
      (a(e, t, n, {
        t0: i,
        attack: 3e-4,
        decay: 0.0015,
        amp: l * 0.5,
        filters: [[`bandpass`, 3500 + 2500 * n(), 1]],
      }),
        n() < 0.75 && s(e, t, i + 0.001, 0.9 + 2 * n(), l * (0.6 + 0.4 * n()), 0.08));
    }
  }
  let f = {
    sand(e, t, n) {
      a(e, t, n, { attack: 0.003, decay: 0.018, amp: 0.5, filters: r(220) });
      let i = [
        [`bandpass`, 2200 * (0.85 + 0.3 * n()), 1.2, 1],
        [`bandpass`, 4800 * (0.85 + 0.3 * n()), 1, 0.6],
      ];
      return (
        o(e, t, n, { attack: 0.004, decay: 0.035 + 0.015 * n(), rate: 2500, amp: 1, bands: i }),
        o(e, t, n, { t0: 0.035 + 0.03 * n(), attack: 0.006, decay: 0.025, rate: 1800, amp: 0.4, bands: i }),
        0.5
      );
    },
    wetsand(e, t, n) {
      return (
        a(e, t, n, { attack: 0.003, decay: 0.025, amp: 0.8, filters: r(300) }),
        a(e, t, n, { t0: 0.01, attack: 0.008, decay: 0.05, amp: 0.45, filters: r(700) }),
        o(e, t, n, {
          attack: 0.005,
          decay: 0.03,
          rate: 900,
          amp: 0.6,
          bands: [[`bandpass`, 1100 * (0.85 + 0.3 * n()), 2, 1]],
        }),
        c(e, t, n, { t0: 0.02, n: 2 + Math.floor(n() * 2), rMin: 0.8, rMax: 1.6, spread: 0.03, amp: 0.15 }),
        0.5
      );
    },
    grass(e, t, n) {
      return (
        a(e, t, n, { attack: 0.004, decay: 0.02, amp: 0.25, filters: r(180) }),
        o(e, t, n, {
          attack: 0.015,
          decay: 0.06 + 0.03 * n(),
          rate: 6e3,
          grain: 8e-4,
          amp: 0.8,
          bands: [
            [`highpass`, 1800, 0.7, 0.6],
            [`bandpass`, 5e3 * (0.85 + 0.3 * n()), 0.8, 1],
          ],
        }),
        0.32
      );
    },
    rock(e, t, n) {
      return (
        a(e, t, n, { attack: 0.001, decay: 0.009, amp: 1, filters: [[`lowpass`, 900, 0.8]] }),
        o(e, t, n, {
          attack: 5e-4,
          decay: 0.004,
          rate: 4e3,
          grain: 6e-4,
          amp: 0.4,
          bands: [
            [`bandpass`, 2600 * (0.9 + 0.2 * n()), 8, 1],
            [`bandpass`, 4100 * (0.9 + 0.2 * n()), 6, 0.7],
          ],
        }),
        o(e, t, n, {
          t0: 0.004,
          attack: 0.002,
          decay: 0.015,
          rate: 1200,
          amp: 0.25,
          bands: [[`bandpass`, 5e3, 1, 1]],
        }),
        0.38
      );
    },
    wade(e, t, n) {
      return (
        a(e, t, n, {
          attack: 0.002,
          decay: 0.03,
          amp: 1,
          filters: [[`bandpass`, 1400 * (0.85 + 0.3 * n()), 0.7]],
        }),
        o(e, t, n, {
          t0: 0.01,
          attack: 0.01,
          decay: 0.05,
          rate: 1500,
          amp: 0.35,
          bands: [[`highpass`, 3e3, 0.7, 1]],
        }),
        c(e, t, n, { t0: 0.005, n: 4 + Math.floor(n() * 5), rMin: 1.5, rMax: 5, spread: 0.05, amp: 0.5 }),
        l(e, t, { f0: 220, f1: 140, attack: 0.003, decay: 0.025, amp: 0.25 }),
        0.5
      );
    },
    paddle(e, t, n) {
      return (
        a(e, t, n, { attack: 0.06, decay: 0.12, amp: 0.6, filters: r(500) }),
        a(e, t, n, {
          t0: 0.02,
          attack: 0.04,
          decay: 0.09,
          amp: 0.35,
          filters: [[`bandpass`, 320 * (0.8 + 0.4 * n()), 1.2]],
        }),
        0.3
      );
    },
    splashSmall(e, t, n) {
      return (
        a(e, t, n, {
          attack: 0.004,
          decay: 0.025,
          amp: 0.6,
          filters: [
            [`bandpass`, 800 * (0.85 + 0.3 * n()), 0.8],
            [`lowpass`, 3500, 0.7],
          ],
        }),
        u(e, t, {
          t0: 0.02,
          f0: 200 * (0.9 + 0.2 * n()),
          f1: 600 * (0.9 + 0.2 * n()),
          rise: 0.06,
          attack: 0.004,
          decay: 0.03,
          amp: 0.8,
        }),
        d(e, t, n, { t0: 0.05, n: 8 + Math.floor(n() * 5), spread: 0.1, amp: 0.4 }),
        a(e, t, n, { t0: 0.04, attack: 0.04, decay: 0.12, amp: 0.2, filters: r(450) }),
        0.55
      );
    },
    splash(e, t, n) {
      return (
        a(e, t, n, {
          attack: 0.004,
          decay: 0.035,
          amp: 0.8,
          filters: [
            [`bandpass`, 600 * (0.85 + 0.3 * n()), 0.8],
            [`lowpass`, 3e3, 0.7],
          ],
        }),
        u(e, t, {
          t0: 0.03,
          f0: 130 * (0.9 + 0.2 * n()),
          f1: 420 * (0.9 + 0.2 * n()),
          rise: 0.09,
          attack: 0.005,
          decay: 0.045,
          amp: 1,
        }),
        d(e, t, n, { t0: 0.07, n: 20 + Math.floor(n() * 10), spread: 0.16, amp: 0.35 }),
        a(e, t, n, { t0: 0.05, attack: 0.05, decay: 0.22, amp: 0.25, filters: r(450) }),
        0.75
      );
    },
    land(e, t, n) {
      a(e, t, n, { attack: 0.003, decay: 0.035, amp: 1, filters: r(160) });
      let i = [
        [`bandpass`, 2e3 * (0.85 + 0.3 * n()), 1.2, 1],
        [`bandpass`, 4500, 1, 0.6],
      ];
      return (
        o(e, t, n, { attack: 0.004, decay: 0.06, rate: 4e3, amp: 0.8, bands: i }),
        o(e, t, n, { t0: 0.03, attack: 0.02, decay: 0.12, rate: 600, amp: 0.3, bands: i }),
        0.6
      );
    },
    flap(e, t, n) {
      return (
        a(e, t, n, {
          attack: 0.045 + 0.015 * n(),
          decay: 0.07,
          amp: 1,
          filters: [
            [`bandpass`, 1500 * (0.85 + 0.3 * n()), 0.6],
            [`highpass`, 600, 0.7],
          ],
        }),
        a(e, t, n, { attack: 0.05, decay: 0.06, amp: 0.15, filters: r(350) }),
        o(e, t, n, {
          attack: 0.04,
          decay: 0.05,
          rate: 2500,
          grain: 0.001,
          amp: 0.2,
          bands: [[`bandpass`, 3500 * (0.85 + 0.3 * n()), 1, 1]],
        }),
        0.4
      );
    },
    drips(e, t, n) {
      return (
        o(e, t, n, {
          attack: 0.03,
          decay: 0.12,
          rate: 350,
          grain: 0.0012,
          amp: 1,
          bands: [
            [`bandpass`, 3e3 * (0.85 + 0.3 * n()), 3, 1],
            [`bandpass`, 1500, 2, 0.4],
          ],
        }),
        0.2
      );
    },
  };
  function p(r, i, a) {
    let { dur: o } = e[r],
      s = new Float32Array(Math.ceil(o * a)),
      c = t(2654435761 * (i + 1) + r.length * 7919 + r.charCodeAt(0)),
      l = f[r](s, a, c),
      u = n(`highpass`, 30, 0.7, a),
      d = 0,
      p = Math.floor(0.015 * a);
    for (let e = 0; e < s.length; e++)
      ((s[e] = u(s[e])), e > s.length - p && (s[e] *= (s.length - e) / p), (d = Math.max(d, Math.abs(s[e]))));
    if (d > 0) for (let e = 0; e < s.length; e++) s[e] *= l / d;
    return s;
  }
  self.onmessage = (t) => {
    let { rate: n } = t.data;
    for (let [t, { variants: r }] of Object.entries(e))
      for (let e = 0; e < r; e++) {
        let r = p(t, e, n);
        self.postMessage({ kind: t, data: r }, [r.buffer]);
      }
    self.postMessage({ done: !0 });
  };
})();
