// bytes 1570630-1583449 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function e0() {
  let e = document.getElementById(`loader`),
    t = e.querySelector(`.status`),
    n = e.querySelector(`#loader-live`),
    r = e.querySelector(`form`),
    i = e.querySelector(`.panel`),
    a = performance.now();
  (e.style.setProperty(`--kraft`, `url(${f1()})`),
    J1(e.querySelector(`h1`), Q$, 26, { color: u$, weight: 1.7, seed: 3, track: 0.8 }),
    J1(r.querySelector(`legend`), `Quality`, 19, { seed: 21 }),
    r.querySelectorAll(`.tiers label span`).forEach((e, t) => {
      let n = e.textContent.trim();
      J1(
        e,
        n,
        13.5,
        { seed: 30 + t },
        n.replace(
          ` `,
          `
`,
        ),
      );
    }),
    J1(r.querySelector(`button`), `Start`, 28, { style: `poster`, color: `#fff7e6`, weight: 1.5, seed: 40 }),
    r.querySelector(`button`).setAttribute(`aria-label`, `Start`));
  let o = i.querySelector(`.credits`);
  (J1(
    o.querySelector(`.credits-text`),
    `A WebGPU project by Marco Ludovico Perego, built with Three.js`,
    14,
    { seed: 51, weight: 1.3 },
    `A WebGPU project by
Marco Ludovico Perego
built with Three.js`,
  ),
    o.style.setProperty(
      `--disc`,
      `url(${u1(34, `#fff6dc`, Math.min(window.devicePixelRatio || 1, 2), 61)})`,
    ));
  let s = ``,
    c = (e) => {
      let r = q1(e);
      r !== s && ((s = r), l?.caption(r), l || J1(t, r, 14, { seed: r.length }), n && (n.textContent = r));
    },
    l = null;
  try {
    l = G1(e, { panel: i, reduced: matchMedia(`(prefers-reduced-motion: reduce)`).matches });
  } catch (e) {
    console.warn(`teatrino della landing non disponibile:`, e.message);
  }
  l && (e.classList.add(`stage-on`), (window.__stage = l));
  let u = null,
    d = 0;
  function f() {
    let e = Math.min(window.devicePixelRatio || 1, 2),
      t = i.offsetWidth,
      n = i.offsetHeight;
    if (t < 40 || n < 40) return;
    let r = i.querySelector(`.tiers label > span`),
      a = i.querySelector(`button`);
    (r?.offsetWidth > 10 &&
      (i.style.setProperty(`--chip`, `url(${l1(r.offsetWidth, r.offsetHeight, `#fff6dc`, e, 3)})`),
      i.style.setProperty(`--chip-on`, `url(${l1(r.offsetWidth, r.offsetHeight, `#ffb030`, e, 4)})`)),
      a?.offsetWidth > 10 &&
        i.style.setProperty(`--start`, `url(${l1(a.offsetWidth, a.offsetHeight, `#e8322a`, e, 5)})`));
    let o = ++d,
      s = c1(t, n, e);
    s.c.toBlob((e) => {
      ((s.c.width = s.c.height = 0),
        e &&
          o === d &&
          (u && URL.revokeObjectURL(u),
          (u = URL.createObjectURL(e)),
          i.style.setProperty(`--board`, `url(${u})`),
          i.classList.add(`boarded`)));
    });
  }
  l || (e.classList.add(`plain`), f());
  let p = [],
    m = null,
    h = a,
    g = () => {
      (m && p.push({ step: m, ms: performance.now() - h }), (m = null));
    };
  async function _(e) {
    (g(), (m = e), (h = performance.now()), c(e), await $1(), document.hidden && (await LZ()));
  }
  function v(e) {
    c(e);
  }
  function y() {
    let e = iU(null);
    if (e) return e;
    try {
      return iU(localStorage.getItem(Y1)) ?? `high`;
    } catch {
      return `high`;
    }
  }
  let b = !1,
    x = null,
    S = 0;
  function C({ tier: t = y(), touch: n = !1 } = {}) {
    return (
      (r.elements.tier.value = YH.includes(t) ? t : `high`),
      (x = () => {
        (e.classList.add(`choose`), n || r.querySelector(`button`).focus({ preventScroll: !0 }));
      }),
      new Promise((t) => {
        let n = () => {
          let n = r.elements.tier.value;
          try {
            localStorage.setItem(Y1, n);
          } catch {}
          ((b = !0),
            (S = performance.now()),
            `${n}`,
            l
              ? (e.classList.add(`chosen`),
                r.querySelectorAll(`input, button`).forEach((e) => {
                  e.disabled = !0;
                }))
              : e.classList.remove(`choose`),
            l?.loading(),
            p.push({ step: `Start (${n}) after`, ms: performance.now() - a }),
            t(n));
        };
        (r.addEventListener(
          `submit`,
          (e) => {
            (e.preventDefault(),
              r.querySelector(`button`).classList.add(`pressed`),
              document.activeElement?.blur?.(),
              l?.kick(),
              n());
          },
          { once: !0 },
        ),
          r.addEventListener(`keydown`, (e) => {
            e.stopPropagation();
            let t = YH.length,
              n = YH.indexOf(r.elements.tier.value),
              i =
                e.key === `ArrowRight` || e.key === `ArrowUp`
                  ? 1
                  : e.key === `ArrowLeft` || e.key === `ArrowDown`
                    ? -1
                    : 0,
              a = /^[1-3]$/.test(e.key) ? e.key - 1 : -1;
            if (i && e.target.type !== `radio`) r.elements.tier.value = YH[(n + i + t) % t];
            else if (a >= 0 && a < t) r.elements.tier.value = YH[a];
            else return;
            e.preventDefault();
          }));
      })
    );
  }
  async function w() {
    if ((await _(`ready: choose the quality and press Start`), c(`Ready!`), l)) {
      for (let e = 0; e < 30 && l.shownAt === null; e++) await Z1(100);
      let e = (l.shownAt ?? performance.now()) + X1.landingAt * 1e3 - performance.now();
      e > 0 && (k(`paced: landing held ${e.toFixed(0)} ms`), await Z1(e));
    }
    (x?.(), l?.landing());
  }
  let T = !1;
  function E() {
    if (l && !T) {
      let e = S + X1.revealAfter * 1e3 - performance.now();
      if (e > 0) {
        (k(`paced: reveal held ${e.toFixed(0)} ms`),
          (T = !0),
          p.push({ step: `total`, ms: performance.now() - a }),
          setTimeout(E, e));
        return;
      }
    }
    if (
      (g(),
      T || p.push({ step: `total`, ms: performance.now() - a }),
      (T = !0),
      e.classList.remove(`busy`),
      l)
    ) {
      (e.classList.add(`leaving`),
        l.exit().then(() => {
          (l.dispose(),
            (l = null),
            (window.__stage = null),
            e.classList.remove(`stage-on`, `leaving`),
            e.classList.add(`gone`),
            (e.hidden = !0),
            (i.style.transform = i.style.top = i.style.transformOrigin = i.style.visibility = ``),
            document.body.classList.remove(`booting`));
        }));
      return;
    }
    (e.classList.add(`gone`),
      document.body.classList.remove(`booting`),
      setTimeout(() => {
        e.classList.contains(`gone`) && (e.hidden = !0);
      }, 500));
  }
  function D(n) {
    ((e.hidden = !1),
      e.classList.remove(`gone`, `choose`),
      e.classList.add(`busy`, `plain`),
      J1(t, q1(n), 14, { seed: 7 }),
      f());
  }
  function O(n = null) {
    (l?.dispose(), (l = null), (window.__stage = null), document.body.classList.remove(`booting`));
    let r = e.classList.contains(`gone`) || e.classList.contains(`busy`);
    if (
      (e.classList.remove(`stage-on`, `choose`, `busy`, `leaving`),
      (i.style.transform = i.style.visibility = ``),
      !n)
    ) {
      (e.classList.add(`gone`), (e.hidden = !0));
      return;
    }
    ((e.hidden = !1),
      e.classList.remove(`gone`),
      e.classList.toggle(`late`, r),
      e.classList.add(`plain`, `failed`),
      J1(t, n.replace(/\n/g, ` `), 14, { seed: 9 }, n),
      f());
  }
  let k = (e) => p.push({ step: e, ms: 0 });
  return {
    step: _,
    progress: v,
    landing: C,
    ready: w,
    initialTier: y,
    done: E,
    busy: D,
    fail: O,
    note: k,
    timings: p,
    get chosen() {
      return b;
    },
  };
}
var t0 = {
    mobile: [
      `core-features-and-limits`,
      `depth32float-stencil8`,
      `texture-compression-etc2`,
      `texture-compression-astc`,
      `indirect-first-instance`,
      `rg11b10ufloat-renderable`,
      `shader-f16`,
    ],
  },
  n0 = [];
function r0(e) {
  for (let t of [GPUTexture, GPUBuffer]) {
    let n = t.prototype.destroy;
    n.deferred ||
      ((t.prototype.destroy = function () {
        let t = () => n.call(this);
        e.queue.onSubmittedWorkDone().then(t, t);
      }),
      (t.prototype.destroy.deferred = !0));
  }
}
function i0({ onError: e = () => {}, onLost: t = () => {} } = {}) {
  if (typeof GPUAdapter > `u`) return null;
  let n = t0[null] ?? null,
    r = GPUAdapter.prototype.requestDevice;
  return (
    (GPUAdapter.prototype.requestDevice = async function (i = {}) {
      let a = (i.requiredFeatures ?? []).filter((e) => !n || n.includes(e)),
        o;
      try {
        o = await r.call(this, { ...i, requiredFeatures: a });
      } catch (e) {
        throw e;
      }
      return (
        r0(o),
        o.lost.then((e) => {
          t(e);
        }),
        o.addEventListener(`uncapturederror`, (t) => {
          let n = t.error?.message ?? String(t.error);
          n.includes(`previous error`) || n0.length >= 20 || (n0.push(n), e(n, n0.length));
        }),
        o
      );
    }),
    n && console.info(`profilo GPU "null": feature limitate a ${n.join(`, `)}`),
    null
  );
}
function a0(e) {
  return () => {
    ((e |= 0), (e = (e + 1831565813) | 0));
    let t = Math.imul(e ^ (e >>> 15), 1 | e);
    return ((t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t), ((t ^ (t >>> 14)) >>> 0) / 4294967296);
  };
}
var o0 = [
    { alive: 90, r: [2.5, 4.5], grow: 0.8, life: [6, 11], amp: 1, sign: 1 },
    { alive: 35, r: [1.4, 2.1], grow: 0.15, life: [8, 16], amp: 0.5, sign: -1 },
    { alive: 120, r: [1.3, 1.8], grow: 0.3, life: [3, 5], amp: 0.3, sign: 0 },
  ],
  s0 = 2.3,
  c0 = 2.2,
  l0 = 10,
  u0 = 32;
function d0(e, t, n, r, i, a, o, s) {
  for (let c = 0; c < s; c++) {
    let l = i[c],
      u = t + o[c] * n;
    for (let t = 0; t < s; t++) e[u + a[t]] += l * r[t];
  }
}
function f0(e, t, n, r) {
  let i = u0,
    a = t * t,
    o = t - 1,
    s = t / i,
    c = [];
  for (let e = 0; e < l0; e++) {
    let e, i, a;
    do ((e = Math.round((r() * 2 - 1) * 7)), (i = Math.round((r() * 2 - 1) * 7)), (a = Math.hypot(e, i)));
    while (a < 3 || a > 7);
    let o = (1 + Math.floor(r() * 3)) * (r() < 0.5 ? -1 : 1);
    c.push({
      kx: (2 * Math.PI * e) / t,
      kz: (2 * Math.PI * i) / t,
      w: (2 * Math.PI * o) / n,
      ph: r() * 2 * Math.PI,
      a: 1 / a,
    });
  }
  let l = c.length,
    u = new Float64Array(l * i),
    d = new Float64Array(l * i),
    f = new Float64Array(l),
    p = new Float64Array(l);
  for (let e = 0; e < l; e++)
    for (let t = 0; t < i; t++)
      ((u[e * i + t] = Math.sin(c[e].kx * (t + 0.5) * s)),
        (d[e * i + t] = Math.cos(c[e].kx * (t + 0.5) * s)));
  let m = new Float32Array(1024 * n * 2),
    h = 0;
  for (let e = 0; e < n; e++)
    for (let t = 0; t < i; t++) {
      for (let n = 0; n < l; n++) {
        let r = c[n],
          i = r.kz * (t + 0.5) * s + r.w * e + r.ph;
        ((f[n] = r.a * Math.sin(i)), (p[n] = r.a * Math.cos(i)));
      }
      for (let n = 0; n < i; n++) {
        let r = 0,
          a = 0;
        for (let e = 0; e < l; e++) {
          let t = u[e * i + n] * p[e] + d[e * i + n] * f[e];
          ((r -= t * c[e].kz), (a += t * c[e].kx));
        }
        let o = ((e * i + t) * i + n) * 2;
        ((m[o] = r), (m[o + 1] = a), (h += r * r + a * a));
      }
    }
  let g = c0 / Math.sqrt(h / (1024 * n)),
    _ = new Float32Array(a * n);
  for (let r = 0; r < n; r++) p0(e, _, m, r, t, i, g, s, o, 31);
  return _;
}
function p0(e, t, n, r, i, a, o, s, c, l) {
  let u = r * i * i,
    d = r * a * a;
  for (let r = 0; r < i; r++) {
    let f = (r + 0.5) / s - 0.5,
      p = Math.floor(f),
      m = f - p,
      h = (p & l) * a,
      g = ((p + 1) & l) * a;
    for (let a = 0; a < i; a++) {
      let f = (a + 0.5) / s - 0.5,
        p = Math.floor(f),
        _ = f - p,
        v = p & l,
        y = (p + 1) & l,
        b = (d + h + v) * 2,
        x = (d + h + y) * 2,
        S = (d + g + v) * 2,
        C = (d + g + y) * 2,
        w = ((n[b] * (1 - _) + n[x] * _) * (1 - m) + (n[S] * (1 - _) + n[C] * _) * m) * o,
        T = ((n[b + 1] * (1 - _) + n[x + 1] * _) * (1 - m) + (n[S + 1] * (1 - _) + n[C + 1] * _) * m) * o,
        E = a - w,
        D = r - T,
        O = Math.floor(E),
        k = Math.floor(D),
        A = E - O,
        j = D - k,
        ee = u + (k & c) * i,
        M = u + ((k + 1) & c) * i,
        te = O & c,
        ne = (O + 1) & c;
      t[u + r * i + a] =
        (e[ee + te] * (1 - A) + e[ee + ne] * A) * (1 - j) + (e[M + te] * (1 - A) + e[M + ne] * A) * j;
    }
  }
}
function m0(e, t, n, r) {
  let i = Math.log2(t),
    a = t * t,
    o = t - 1,
    s = new Float32Array(Math.ceil((a * n * 2) / r));
  for (let c = 0, l = 0; c < a * n * 2; c += r, l++) {
    let n = c >> 1,
      r = n - (n & (a - 1)),
      u = (n & (a - 1)) >> i,
      d = n & o;
    s[l] = Math.abs(
      c & 1
        ? (e[r + ((u + 1) & o) * t + d] - e[r + ((u - 1) & o) * t + d]) * 0.5
        : (e[r + u * t + ((d + 1) & o)] - e[r + u * t + ((d - 1) & o)]) * 0.5,
    );
  }
  return s;
}
function h0(e, t, n, r, i) {
  let a = n * n,
    o = n - 1,
    s = 0;
  for (let c = 0; c < r; c++) {
    let r = c * a;
    for (let a = 0; a < n; a++) {
      let c = r + a * n,
        l = r + ((a + 1) & o) * n,
        u = r + ((a - 1) & o) * n;
      for (let r = 0; r < n; r++) {
        let n = (e[c + ((r + 1) & o)] - e[c + ((r - 1) & o)]) * 0.5 * i,
          a = (e[l + r] - e[u + r]) * 0.5 * i;
        ((n = n > 1 ? 1 : n < -1 ? -1 : n), (a = a > 1 ? 1 : a < -1 ? -1 : a));
        let d = (c + r) * 2;
        ((t[d] = Math.floor(n * 127 + 0.5)), (t[d + 1] = Math.floor(a * 127 + 0.5)), (s += n * n + a * a));
      }
    }
  }
  return Math.sqrt(s / (a * r * 2));
}
function g0(e = 4242) {
  let t = performance.now(),
    { M: n, frames: r } = RR,
    i = a0(e),
    a = new Float32Array(n * n * r),
    o = new Float32Array(64),
    s = new Float32Array(64),
    c = new Int32Array(64),
    l = new Int32Array(64),
    u = n * n,
    d = n - 1;
  for (let e of o0) {
    let t = (e.life[0] + e.life[1]) / 2,
      f = Math.round((e.alive * r) / t);
    for (let t = 0; t < f; t++) {
      let t = i() * n,
        f = i() * n,
        p = i() * r,
        m = e.life[0] + i() * (e.life[1] - e.life[0]),
        h = e.r[0] + i() * (e.r[1] - e.r[0]),
        g = e.amp * (0.6 + 0.8 * i()) * (e.sign === 0 ? (i() < 0.5 ? -1 : 1) : e.sign);
      for (let i = Math.ceil(p); i < p + m; i++) {
        let _ = (i - p) / m,
          v = Math.sin(Math.PI * _) ** 2;
        if (v < 1e-4) continue;
        let y = h * (1 + e.grow * _),
          b = y * y,
          x = Math.ceil(y * s0),
          S = 2 * x + 1,
          C = Math.floor(t) - x + 0.5 - t,
          w = Math.floor(f) - x + 0.5 - f,
          T = Math.exp(-2 / b),
          E = Math.exp((-C * C) / b),
          D = Math.exp(-(2 * C + 1) / b),
          O = g * v * Math.exp((-w * w) / b),
          k = Math.exp(-(2 * w + 1) / b),
          A = Math.floor(t) - x,
          j = Math.floor(f) - x;
        for (let e = 0; e < S; e++)
          ((o[e] = E),
            (s[e] = O),
            (E *= D),
            (D *= T),
            (O *= k),
            (k *= T),
            (c[e] = (A + e) & d),
            (l[e] = (j + e) & d));
        d0(a, (i % r) * u, n, o, s, c, l, S);
      }
    }
  }
  let f = f0(a, n, r, i),
    p = m0(f, n, r, 97);
  p.sort((e, t) => e - t);
  let m = 1 / (p[Math.floor(p.length * 0.995)] || 1),
    h = new Int8Array(u * r * 2);
  return { data: h, rms: h0(f, h, n, r, m), ms: performance.now() - t };
}
var _0 = `modulepreload`,
  v0 = function (e) {
    return `/` + e;
  },
  y0 = {},
  b0 = function (e, t, n) {
    let r = Promise.resolve();
    if (t && t.length > 0) {
      let e = document.getElementsByTagName(`link`),
        i = document.querySelector(`meta[property=csp-nonce]`),
        a = i?.nonce || i?.getAttribute(`nonce`);
      function o(e) {
        return Promise.all(
          e.map((e) =>
            Promise.resolve(e).then(
              (e) => ({ status: `fulfilled`, value: e }),
              (e) => ({ status: `rejected`, reason: e }),
            ),
          ),
        );
      }
      function s(e) {
        return import.meta.resolve ? import.meta.resolve(e) : new URL(e, import.meta.url).href;
      }
      r = o(
        t
          .map((t) => {
            if (((t = v0(t, n)), (t = s(t)), t in y0)) return;
            y0[t] = !0;
            let r = t.endsWith(`.css`);
            for (let n = e.length - 1; n >= 0; n--) {
              let i = e[n];
              if (i.href === t && (!r || i.rel === `stylesheet`)) return;
            }
            let i = document.createElement(`link`);
            if (
              ((i.rel = r ? `stylesheet` : _0),
              r || (i.as = `script`),
              (i.crossOrigin = ``),
              (i.href = t),
              a && i.setAttribute(`nonce`, a),
              document.head.appendChild(i),
              r)
            )
              return new Promise((e, n) => {
                (i.addEventListener(`load`, e),
                  i.addEventListener(`error`, () => n(Error(`Unable to preload CSS for ${t}`))));
              });
          })
          .filter((e) => e !== void 0),
      );
    }
    function i(e) {
      let t = new Event(`vite:preloadError`, { cancelable: !0 });
      if (((t.payload = e), window.dispatchEvent(t), !t.defaultPrevented)) throw e;
    }
    return r.then((t) => {
      for (let e of t || []) e.status === `rejected` && i(e.reason);
      return e().catch(i);
    });
  },
  x0 = document.getElementById(`hud-text`),
  S0 = n.has(`perf`) || !1;
document.getElementById(`hud`).hidden = !S0;
var C0 = !1,
  w0 = `This sea needs WebGPU.
Try Chrome or Edge on a computer,
Safari 26 on iPhone or iPad,
or Chrome on a recent Android phone.`,
  T0 = e0();
function E0(e, t = !1) {
  if ((`${e}`, !t)) {
    T0.fail(e);
    return;
  }
  T0.fail();
  let n = document.getElementById(`error`);
  ((n.style.display = `flex`), (n.textContent = e));
}
function D0(e, t) {
  let n = document.getElementById(`gpu-error`);
  (t === 1 &&
    (n.dataset.first = e
      .split(
        `
`,
      )
      .filter(Boolean)
      .slice(0, 4).join(`
`)),
    (n.textContent = `WebGPU error: the scene may be incomplete (tap to close)\n\n${n.dataset.first}${t > 1 ? `\n\n+ ${t - 1} more` : ``}`),
    (n.hidden = !1),
    (n.onclick = () => {
      n.hidden = !0;
    }));
}
function O0() {
  return [$.windDirection, $.windSpeed];
}
var k0 = O0();
function A0() {
  let e = {},
    t = {};
  return (
    ((n) => {
      try {
        let r = new Worker(new URL(`/assets/boot.worker-D4X7Dhb9.js`, `` + import.meta.url), {
          type: `module`,
        });
        ((r.onmessage = (t) => {
          ((e[t.data.type] = t.data), r.terminate());
        }),
          (r.onerror = () => r.terminate()),
          r.postMessage(n),
          (t[n.type] = r));
      } catch {}
    })({ type: `detail`, wind: k0 }),
    {
      take(n) {
        return (e[n] || t[n]?.terminate(), e[n] ?? null);
      },
    }
  );
}
var j0 = 1500;
function M0(e) {
  let t = () => (e === `detail` ? hz(...k0) : g0()),
    n = null,
    r,
    i = new Promise((e) => {
      r = e;
    }),
    a = (e) => {
      (n?.terminate(), (n = null), r(e));
    };
  try {
    ((n = new Worker(new URL(`/assets/boot.worker-D4X7Dhb9.js`, `` + import.meta.url), { type: `module` })),
      (n.onmessage = (e) => a({ ...e.data, where: `worker` })),
      (n.onerror = () => a({ ...t(), where: `here` })),
      n.postMessage(e === `detail` ? { type: e, wind: k0 } : { type: e }));
  } catch {
    a({ ...t(), where: `here` });
  }
  return (
    (i.within = (e) => {
      let r = setTimeout(() => {
        n && a({ ...t(), where: `here (worker too slow)` });
      }, e);
      return i.finally(() => clearTimeout(r));
    }),
    i
  );
}
function N0(e = new N()) {
  let t = an.degToRad($.sunElevation),
    n = an.degToRad($.sunAzimuth);
  return e.set(Math.cos(t) * Math.sin(n), Math.sin(t), Math.cos(t) * Math.cos(n)).normalize();
}
