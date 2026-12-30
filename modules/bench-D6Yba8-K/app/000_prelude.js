// bytes 0-4127 of https://ah-nah-trah.emmelleppi.me/assets/bench-D6Yba8-K.js
import { n as e, r as t, t as n } from "./index-BcxRKVxj.js";
function r(e, t, n, r) {
  if (!r[e]) return !1;
  switch (e) {
    case `grassSheen`:
    case `grassDuckBend`:
    case `grassTrail`:
    case `grassArch`:
      return (
        r.grass &&
        n.grass &&
        t[e] > 0 &&
        (e !== `grassTrail` || (n.trail && n.grassTrail > 0)) &&
        (e !== `grassArch` || n.grassArch > 0)
      );
    case `grassTipAA`:
      return r.grass && n.grass && t.grassTipPx > 0;
    case `grass`:
    case `grassCrop`:
    case `grassCompute`:
      return r.grass && n.grass && t.grass > 0;
    case `waterTaaMotion`:
      return r.taa && t.aa === `TAA` && n.aa === `TAA` && n.taaWaterMotion;
    case `fishShadow`:
    case `fishRipples`:
    case `fish`:
      return r.fish && n.fishCount > 0 && t.fish > 0 && (e === `fish` || n[e] > 0);
    case `strand`:
      return n.pebbles > 0 && t.strand > 0;
    case `crabs`:
      return n.crabCount > 0 && t.crabs > 0;
    case `gulls`:
      return n.gulls > 0;
    case `wrack`:
    case `insects`:
    case `localFoam`:
    case `ssr`:
    case `trail`:
      return n[e];
    default:
      return !0;
  }
}
function i(e) {
  let t = [...e].sort((e, t) => e - t),
    n = t.length >> 1;
  return t.length % 2 ? t[n] : (t[n - 1] + t[n]) / 2;
}
function a(e, t) {
  let n = i(e),
    r = i(e.map((e) => Math.abs(e - n)));
  return { ms: n, mad: r, uncertain: e.length < 3 || Math.min(...e) <= 0 || n <= Math.max(2 * r, t), all: e };
}
function o(e, t, n, r) {
  let i = `shore.costs.v1`,
    a = JSON.stringify(n),
    o = JSON.parse(e.getItem(i) || `[]`),
    s = o.find((e) => e.signature === a && e.build !== t),
    c = Object.fromEntries(r.map((e) => [e.key, { ms: e.ms, uncertain: e.uncertain }])),
    l = o.filter((e) => e.signature !== a || e.build !== t);
  if ((e.setItem(i, JSON.stringify([{ signature: a, build: t, costs: c }, ...l].slice(0, 8))), !s))
    return null;
  for (let e of r) {
    let t = s.costs[e.key];
    t && Number.isFinite(t.ms) && !t.uncertain && !e.uncertain && (e.delta = e.ms - t.ms);
  }
  return s.build;
}
var s = t() || !1,
  c = s ? 20 : 10,
  l = `shore.bench.at`,
  u = ``,
  d = (e) => {
    u = e || ``;
    try {
      e ? localStorage.setItem(l, e) : localStorage.removeItem(l);
    } catch {}
  },
  f = 1500,
  p = 2e4,
  m = 12e4,
  h = 12e4;
function g(e) {
  let t = e.queue,
    n = null,
    r = null,
    i = null,
    a = 0,
    o = 0,
    s = !1,
    c = !1,
    l = [],
    u = (e) => Error(`the graphics device was lost (${n?.reason || `unknown reason`}) while ${e}`),
    d = () => {
      let e = r;
      if (!e) return;
      let i = performance.now() - e.since;
      n
        ? e.fail(u(`waiting for ${e.what}`))
        : i >= e.limit
          ? ((s = !0),
            e.fail(Error(`the GPU did not answer for ${Math.round(i / 1e3)} s (waiting for ${e.what})`)))
          : i >= e.retryAt && ((e.retryAt += f), o++, t.onSubmittedWorkDone().then(e.done, e.done));
    };
  e.lost.then((e) => {
    ((n = e), d());
  });
  let h = () => {
    s &&
      !c &&
      ((c = !0),
      setTimeout(() => {
        c = s = !1;
        let e = l.splice(0);
        if (!n) for (let t of e) t();
      }, 300));
  };
  return {
    wait: (e = `a frame`, i = 1) =>
      new Promise((a, o) => {
        if (n) return o(u(`waiting for ${e}`));
        let s = {
          since: performance.now(),
          what: e,
          limit: Math.min(p * i, m),
          retryAt: f,
          failed: !1,
          done: null,
          fail: null,
        };
        ((s.done = () => {
          (h(), !s.failed && (r === s && (r = null), a()));
        }),
          (s.fail = (e) => {
            ((s.failed = !0), r === s && (r = null), o(e));
          }),
          (r = s),
          t.onSubmittedWorkDone().then(s.done, s.done));
      }),
    start() {
      a++ === 0 && (i = setInterval(d, 250));
    },
    stop() {
      --a > 0 || (clearInterval(i), (i = null), (r = null));
    },
    async explain(e) {
      if ((n || (await new Promise((e) => setTimeout(e, 100))), !n)) return e;
      let t = u(`measuring`);
      return ((t.partial = e?.partial), t);
    },
    whenBack(e) {
      n || (s ? l.push(e) : e());
    },
    get stalled() {
      return s;
    },
    get retries() {
      return o;
    },
    get pendingFor() {
      return r ? performance.now() - r.since : 0;
    },
  };
}
var _ = null;
function v() {
  let e = 1 / 0;
  for (let t = 0; t < 5; t++) {
    let t = performance.now(),
      n = t;
    for (; n === t;) n = performance.now();
    e = Math.min(e, n - t);
  }
  return e;
}
var y = {
  overview: [
    [38, 30, -62],
    [-2, 1, 4],
  ],
  "low camera": [
    [-2, 1.6, -9],
    [-2, 0.2, -1],
  ],
  meadow: [
    [5, 5.3, 9],
    [2, 3.1, 14],
  ],
};
async function b(e, t, n) {
  let r = [],
    i = 0,
    a = 0;
  for (let e = 0; e < 2; e++) (t(), await _.wait());
  for (let o = 0; o < Math.max(1, Math.round(n / c)); o++) {
    await _.wait();
    let n = performance.now();
    for (let n = 0; n < c; n++) {
      e.info.frame++;
      let n = performance.now();
      (t(), (i += performance.now() - n), a++, s && (await _.wait()));
    }
    (s ? await _.wait() : await _.wait(`a block of ${c} frames`, c),
      r.push((performance.now() - n) / c),
      e.backend.trackTimestamp &&
        (await e.resolveTimestampsAsync(`render`), await e.resolveTimestampsAsync(`compute`)));
  }
  return (r.sort((e, t) => e - t), { min: r[0], p25: r[r.length >> 2], cpu: i / a, compute: 0 });
}
async function x(e, t, n) {
  let r = [],
    i = [];
  for (let a = 0; a < n + 5; a++) {
    (e.info.frame++, t());
    let n = await e.resolveTimestampsAsync(`render`),
      o = await e.resolveTimestampsAsync(`compute`);
    (a >= 5 && (typeof n == `number` && r.push(n), typeof o == `number` && i.push(o)),
      await new Promise((e) => setTimeout(e, 16)));
  }
  return (
    r.sort((e, t) => e - t),
    i.sort((e, t) => e - t),
    { min: r[0], p25: r[r.length >> 2], cpu: 0, compute: i[i.length >> 1] }
  );
}
