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
function S(t) {
  let { renderer: o, params: l, perf: f, camera: p, controls: m, pipeline: S, trail: C, quality: w } = t,
    T = () => {
      if (document.hidden) throw Error(`measurement stopped because the page is hidden`);
      t.frame();
    };
  _ = g(o.backend.device);
  let E = () => n(o, T, void 0, [], { wait: _.wait, timeout: h }),
    D = async (e) => {
      if (_.stalled) throw Error(`the GPU has not answered since the last measurement stopped`);
      _.start();
      try {
        return await e();
      } catch (e) {
        let t = await _.explain(e);
        throw (u && d(`${u}: ${t?.message ?? t}`), t);
      } finally {
        _.stop();
      }
    },
    O = () =>
      _.whenBack(() => {
        ((S.dof.reset.value = 1), (S.autoExposure.reset.value = 1));
        try {
          document.hidden || C.reset();
        } catch (e) {
          `${e?.message ?? e}`;
        }
      }),
    k = (e) => D(() => A(e));
  async function A({
    frames: t = s ? 60 : 30,
    repeats: n = 1,
    mode: i = `wall`,
    keys: a = null,
    groups: c = [],
    onProgress: u = () => {},
  } = {}) {
    if (i === `timestamp` && !o.backend.trackTimestamp)
      throw Error(`GPU timers off (Performance → GPU timers, or ?timestamps)`);
    let d = i === `timestamp` ? x : b,
      p = (t) => r(t.key, e, l, f.active),
      m = f.items.filter((e) => p(e) && (!a || a.includes(e.key)));
    for (let e of c) {
      let t = e.map((e) => f.items.find((t) => t.key === e));
      t.some((e) => !e || !p(e)) ||
        m.push({ key: e.join(`+`), group: `Together`, label: t.map((e) => e.label).join(` + `), keys: e });
    }
    let h = l.followCharacter;
    l.followCharacter = !1;
    try {
      return await j(d, m, { frames: t, repeats: n, mode: i, onProgress: u });
    } finally {
      l.followCharacter = h;
    }
  }
  async function j(e, t, { frames: n, repeats: r, mode: l, onProgress: u }) {
    let h = (t.length + 1) * r,
      g = () => [...p.position.toArray(), ...m.target.toArray(), p.fov, p.zoom].map((e) => +e.toFixed(3)),
      y = g(),
      b = [o.domElement.width, o.domElement.height],
      x = () =>
        b[0] !== o.domElement.width ||
        b[1] !== o.domElement.height ||
        g().some((e, t) => Math.abs(e - y[t]) > 0.01),
      S = v(),
      C = !1,
      D = 0,
      k = 0,
      A = _.retries,
      j = async () => {
        k += await E();
      },
      M = (e) => {
        (x() && (C = !0),
          u(D++, h, e),
          d(`${e} (${D}/${h}, ${w?.tier ?? `?`}, ${s ? `sync` : `blocks`})`),
          `${D}${h}${e}`);
      },
      N = {},
      P = (e, t) => {
        let n = N[e];
        N[e] = n
          ? {
              min: Math.min(n.min, t.min),
              p25: Math.min(n.p25, t.p25),
              cpu: Math.min(n.cpu, t.cpu),
              compute: Math.min(n.compute, t.compute),
            }
          : t;
      },
      F = {},
      I = [],
      L = (e) => ({
        full: N[``],
        rows: e.map((e) => ({
          key: e.key,
          group: e.group,
          label: e.label,
          ...a(F[e.key], l === `wall` ? S / c : 0),
          ...N[e.key],
        })),
        view: y,
        moved: C || x(),
        repeats: r,
        frames: n,
        mode: l,
        sync: s,
        timer: S,
        drift: { first: I[0], last: I[I.length - 1] },
        median: i,
        gpuRetries: _.retries - A,
      });
    try {
      for (let i = 0; i < r; i++) {
        (M(`full frame`), await j());
        let r = await e(o, T, n);
        (P(``, r), I.push(r.min));
        for (let a of i % 2 ? [...t].reverse() : t) {
          M(a.label);
          let t = a.keys ?? [a.key];
          for (let e of t) f.set(e, !1);
          try {
            await j();
            let i = await e(o, T, n);
            P(a.key, i);
            for (let e of t) f.set(e, !0);
            await j();
            let s = await e(o, T, n);
            (P(``, s), I.push(s.min), (F[a.key] ??= []).push((r.min + s.min) / 2 - i.min), (r = s));
          } finally {
            for (let e of t) f.set(e, !0);
          }
        }
      }
      (await j(), d(null));
    } catch (e) {
      throw (I.length && e && typeof e == `object` && (e.partial = L(t.filter((e) => F[e.key]))), e);
    } finally {
      k && O();
    }
    return (u(h, h, ``), L(t));
  }
  let M = (e) => D(() => N(e));
  async function N({ repeats: e = 6, frames: n = s ? 60 : 30, rep: r = 8, onProgress: i = () => {} } = {}) {
    let { grass: a } = t;
    if (!f.active.grass || !f.active.grassCompute || !a.mesh.visible)
      throw Error(`grass blades or blade selection are off (Performance, GUI or quality tier)`);
    let c = new Uint32Array(await o.getArrayBufferAsync(a.indirect))[1],
      l = a.stats.candidates,
      u = null,
      p = await A({
        keys: [`grass`, `grassCompute`, `terrain`],
        groups: [[`grass`, `terrain`]],
        repeats: e,
        frames: n,
        onProgress: (t, n, r) => {
          ((u = n), i(t, n + 4 * e + 1, r));
        },
      }),
      m = f.items.some((e) => e.key === `grassCrop`) && f.active.grassCrop,
      h = f.state.grassCrop,
      g = m ? [!0, !1] : [!0],
      _ = u + 5 * e * g.length + 1,
      v = g.map(() => ({ ones: [], perRun: [], cpuRun: [], resetRun: [], resetCpuRun: [], candidates: 0 })),
      y = u,
      x = (e) => {
        (i(y++, _, e), d(`${e} (${y}/${_}, ${w?.tier ?? `?`}, ${s ? `sync` : `blocks`})`), `${y}${_}${e}`);
      };
    try {
      await E();
      for (let t = 0; t < e; t++)
        for (let e = 0; e < g.length; e++) {
          let t = v[e],
            i = g[e] ? `` : `, no crop`;
          (m && f.set(`grassCrop`, g[e]), x(`grass compute ×1${i}`));
          let s = await b(o, T, n);
          (t.ones.push(s.min), (t.candidates = a.stats.candidates));
          for (let e of [!1, !0]) {
            (x(`grass ${e ? `reset` : `compute`} ×${r}${i}`), (a.repeat = r), (a.repeatResetOnly = e));
            let c = await b(o, T, n);
            ((a.repeat = 1), (a.repeatResetOnly = !1), x(`grass compute ×1${i}`));
            let l = await b(o, T, n);
            (t.ones.push(l.min),
              (e ? t.resetRun : t.perRun).push((c.min - (s.min + l.min) / 2) / (r - 1)),
              (e ? t.resetCpuRun : t.cpuRun).push((c.cpu - (s.cpu + l.cpu) / 2) / (r - 1)),
              (s = l));
          }
        }
      d(null);
    } finally {
      ((a.repeat = 1), (a.repeatResetOnly = !1), m && f.set(`grassCrop`, h));
    }
    i(_, _, ``);
    let S = (e) => {
        let t = p.median(e.perRun),
          n = p.median(e.cpuRun),
          r = e.perRun.map((t, n) => t - e.resetRun[n]);
        return {
          candidates: e.candidates,
          compute: t,
          computeCpu: n,
          computeGpu: s ? t - n : t,
          dispatch: p.median(e.resetRun),
          dispatchCpu: p.median(e.resetCpuRun),
          candidatesWork: p.median(r),
          candidatesAll: r,
          computeAll: e.perRun,
          ones: e.ones,
        };
      },
      C = S(v[0]),
      D = null;
    if (m) {
      D = S(v[1]);
      let e = D.candidatesAll.map((e, t) => e - C.candidatesAll[t]);
      ((D.saved = p.median(e)), (D.savedAll = e));
    }
    return { ...p, grass: { blades: c, rep: r, ...C, candidates: C.candidates || l, noCrop: D } };
  }
  let P = (e) => D(() => F(e));
  async function F({ repeats: e = 6, frames: n = s ? 60 : 30, draws: r = 4, onProgress: a = () => {} } = {}) {
    let { grass: c } = t;
    if (!f.active.grass || !f.active.grassCompute || !c.mesh.visible)
      throw Error(`grass blades or blade selection are off (Performance, GUI or quality tier)`);
    let l = new Uint32Array(await o.getArrayBufferAsync(c.indirect))[1],
      u = Array.from({ length: c.packMax }, (e, t) => t + 1),
      p = c.pack,
      m = e * (u.length + 1) * 3 + 1,
      h = 0,
      g = 0,
      _ = (e) => {
        (a(h++, m, e), d(`${e} (${h}/${m}, ${w?.tier ?? `?`}, ${s ? `sync` : `blocks`})`), `${h}${m}${e}`);
      },
      y = u.map(() => []),
      x = u.map(() => []),
      S = [],
      C = u.slice(1).map(() => []),
      D = u.slice(1).map(() => []),
      k = null,
      A = null;
    try {
      for (let e of u) ((c.packOverride = e), (g += await E()));
      for (let t = 0; t < e; t++) {
        let e = [1, ...(t % 2 ? u.slice(1).reverse() : u.slice(1)), 1],
          i = [];
        for (let t of e) {
          ((c.packOverride = t), (g += await E()), _(`grass draw ×1, ${t} per instance`));
          let e = await b(o, T, n);
          (_(`grass draw ×${r}, ${t} per instance`), (c.drawRepeat = r));
          let a = await b(o, T, n);
          ((c.drawRepeat = 1), _(`grass draw ×1, ${t} per instance`));
          let s = await b(o, T, n),
            l = (a.min - (e.min + s.min) / 2) / (r - 1),
            u = (e.min + s.min) / 2;
          (i.push({ K: t, perDraw: l, frame1: u }),
            y[t - 1].push(l),
            x[t - 1].push(u),
            t === 1 && ((k ??= e), (A = s)));
        }
        let a = i[0],
          s = i[i.length - 1];
        S.push(a.perDraw - s.perDraw);
        for (let e of i.slice(1, -1))
          (C[e.K - 2].push((a.perDraw + s.perDraw) / 2 - e.perDraw),
            D[e.K - 2].push((a.frame1 + s.frame1) / 2 - e.frame1));
      }
      d(null);
    } finally {
      ((c.packOverride = 0), (c.drawRepeat = 1), g && O());
    }
    a(m, m, ``);
    let j = {
      blades: l,
      draws: r,
      packs: u,
      inGame: p,
      perDraw: y.map(i),
      perDrawAll: y,
      aa: i(S),
      aaAll: S,
      noise: i(S.map(Math.abs)),
      saves: C.map(i),
      savesAll: C,
      saves1: D.map(i),
      saves1All: D,
    };
    return { full: k, rows: [], sync: s, timer: v(), drift: { first: k?.min, last: A?.min }, grassDraw: j };
  }
  async function I({
    frames: e = 30,
    repeats: n = 2,
    views: r = y,
    mode: i = `wall`,
    keys: a = null,
    groups: s = [],
  } = {}) {
    let c = i === `timestamp` ? `render` : `frame`,
      u = l.followCharacter,
      d = p.position.clone(),
      f = m.target.clone();
    ((l.followCharacter = !1), o.setAnimationLoop(null));
    let h = [];
    try {
      for (let [t, [o, l]] of Object.entries(r)) {
        (p.position.set(...o), m.target.set(...l), m.update());
        let { full: r, rows: u } = await k({ frames: e, repeats: n, mode: i, keys: a, groups: s });
        h.push({
          view: t,
          config: `full`,
          [`${c} min ms`]: +r.min.toFixed(2),
          [`${c} p25 ms`]: +r.p25.toFixed(2),
          "cost ≈ ms": ``,
        });
        for (let e of u)
          h.push({
            view: t,
            config: `- ${e.label}`,
            [`${c} min ms`]: +e.min.toFixed(2),
            [`${c} p25 ms`]: +e.p25.toFixed(2),
            "cost ≈ ms": +e.ms.toFixed(2),
            ...(i === `timestamp` ? { "compute ms": +e.compute.toFixed(2) } : {}),
          });
      }
    } finally {
      (p.position.copy(d), m.target.copy(f), m.update(), (l.followCharacter = u), _.whenBack(t.resume));
    }
    return (
      console.table(h),
      console.info(
        `mode ${i}, ${o.domElement.width}×${o.domElement.height} (${((o.domElement.width * o.domElement.height) / 1e6).toFixed(1)} MP), DPR ${o.getPixelRatio()}`,
      ),
      h
    );
  }
  return (
    (I.measureCosts = k),
    (I.measureGrass = M),
    (I.measureGrassDraw = P),
    (I.whenBack = (e) => _.whenBack(e)),
    (I.stalled = () => _.stalled),
    (I.waiting = () => {
      let e = _.pendingFor;
      return e >= 3e3
        ? `waiting for the GPU for ${Math.round(e / 1e3)} s`
        : n.compiling
          ? `compiling shaders`
          : ``;
    }),
    I
  );
}
async function C(e, { quality: t, renderer: n }) {
  let r = [[`grass`, `terrain`]],
    i = {
      ...y,
      sky: [
        [-4, 1.2, -14],
        [0, 17, 2],
      ],
    };
  await new Promise((e) => setTimeout(e, 5e3));
  let a = n.domElement,
    o = `${a.width}×${a.height}`;
  try {
    let n = await e({ keys: null, views: i, repeats: 3, groups: r });
    for (let e of n)
      (`${t?.tier}${o}${e.view}${e.config}${e[`frame min ms`]}${e[`frame p25 ms`]}`,
        e[`cost ≈ ms`] === `` || `${e[`cost ≈ ms`]}`);
  } catch (e) {
    `${e?.message ?? e}`;
  }
}
export { l as BENCH_AT, c as BLOCK, C as autoBench, S as createBench, o as t };
