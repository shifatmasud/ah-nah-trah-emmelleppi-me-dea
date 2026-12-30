import { BENCH_AT as e, BLOCK as t, t as n } from "./bench-D6Yba8-K.js";
var r = (e, t = 2) => (Number.isFinite(e) ? e.toFixed(t) : `—`),
  i = (e) => String(e).replace(/[&<>]/g, (e) => ({ "&": `&amp;`, "<": `&lt;`, ">": `&gt;` })[e]);
function a({
  container: a,
  renderer: o,
  resume: s,
  bench: c,
  perf: l,
  quality: u,
  timestamps: d,
  grass: f,
  meshes: p,
}) {
  let m = document.createElement(`details`);
  ((m.id = `report`),
    (m.innerHTML = `
		<summary>Performance report</summary>
		<div class="report-body">
			<div class="report-live"></div>
			<div class="report-actions">
				<button type="button">Measure cost of each part</button>
				<button type="button" class="report-grass">Measure grass</button>
				<button type="button" class="report-grass-draw">Measure grass draw</button>
				<button type="button" class="report-copy" hidden>Copy</button>
				<span class="report-progress"></span>
			</div>
			<div class="report-result"></div>
		</div>`),
    a.appendChild(m));
  let h = m.querySelector(`.report-live`),
    g = m.querySelector(`button`),
    _ = m.querySelector(`.report-grass`),
    v = m.querySelector(`.report-grass-draw`),
    y = m.querySelector(`.report-copy`),
    b = m.querySelector(`.report-progress`),
    x = m.querySelector(`.report-result`),
    S = ``,
    C = null;
  try {
    ((C = localStorage.getItem(e)), localStorage.removeItem(e));
  } catch {}
  (C && ((b.textContent = `last measurement stopped at: ${C}`), (m.open = !0)),
    y.addEventListener(`click`, () => {
      navigator.clipboard?.writeText(S).then(
        () => {
          ((y.textContent = `Copied`), setTimeout(() => (y.textContent = `Copy`), 1500));
        },
        () => (y.textContent = `Copy failed`),
      );
    }),
    m.addEventListener(`keydown`, (e) => e.stopPropagation()));
  let w = !1,
    T = 0,
    E = !1,
    D = () => {
      !E &&
        f.mesh.visible &&
        ((E = !0),
        o.getArrayBufferAsync(f.indirect).then(
          (e) => {
            ((T = new Uint32Array(e)[1]), (E = !1));
          },
          () => {
            E = !1;
          },
        ));
    };
  function O(e) {
    if (!m.open) return;
    D();
    let t = o.info,
      n = f.bladeTris,
      i = f.mesh.visible ? T * n : 0,
      a = f.mesh.visible ? (f.mesh.count * f.mesh.geometry.index.count) / 3 : 0,
      s = t.render.triangles - a + i,
      c = p.terrain.userData.mesh,
      g = p.water.userData.mesh,
      _ = o.domElement,
      v = (_.width * _.height) / 1e6,
      y = l.items.filter((e) => !l.state[e.key]).map((e) => e.label),
      b = l.items.filter((e) => l.state[e.key] && l.forced.has(e.key)).map((e) => e.label),
      x = [
        [`FPS`, `${r(e.fps, 0)}   (${r(1e3 / e.fps, 1)} ms per frame; last 30 s ${r(e.fps30, 1)})`],
        [`CPU per frame`, `${r(e.cpu)} ms`],
        [
          `GPU render / compute`,
          d
            ? o.backend.trackTimestamp
              ? `${r(e.gpuRender)} / ${r(e.gpuCompute)} ms`
              : `off (Performance → GPU timers)`
            : `n/a (no timestamp-query)`,
        ],
        [`Resolution`, `${_.width}×${_.height} (${r(v, 1)} MP), pixel ratio ${o.getPixelRatio()}`],
        [`Draw calls / triangles`, `${t.render.drawCalls} / ${(s / 1e6).toFixed(2)} M per frame`],
        [
          `Terrain / water mesh`,
          `${(c.triangles / 1e3).toFixed(0)}k / ${(g.triangles / 1e3).toFixed(0)}k triangles (water drawn 2×: scene, SSR at ½ density)`,
        ],
        [
          `Grass blades`,
          f.mesh.visible
            ? `${T.toLocaleString(`en`)} (${(i / 1e3).toFixed(0)}k triangles${f.pack > 1 ? `, ${f.pack} per instance` : ``})`
            : `off`,
        ],
        [`Render passes / compute calls`, `${t.render.frameCalls} / ${t.compute.frameCalls}`],
        [`Pipelines`, `${o._pipelines.caches.size}`],
        [
          `GPU memory (tracked)`,
          `${r(t.memory.total / 1048576, 0)} MB (textures ${r(t.memory.texturesSize / 1048576, 0)} MB)`,
        ],
        [`Quality`, u.describe()],
        [`Lowered by quality`, b.length ? b.join(`, `) : `nothing`],
        [`Switched off (GUI)`, y.length ? y.join(`, `) : `nothing`],
      ];
    h.innerHTML = `<table>${x.map(([e, t]) => `<tr><th>${e}</th><td>${t}</td></tr>`).join(``)}</table>`;
  }
  let k = (e) =>
    e.all?.length > 1 ? ` (${r(Math.min(...e.all))}…${r(Math.max(...e.all))}, ${e.all.length} runs)` : ``;
  function A(
    {
      full: e,
      rows: t,
      sync: a,
      timer: s,
      drift: c,
      gpuRetries: l = 0,
      grass: d = null,
      grassDraw: p = null,
      view: m,
      moved: h,
      repeats: g,
      frames: _,
      mode: v,
    },
    b = ``,
  ) {
    let C = o.domElement,
      w = document.querySelector(`script[type="module"][src*="/index-"]`)?.src.split(`/`).pop(),
      T = null;
    if (w && m && !h && !b && !d && !p && t.length) {
      let e = [u.describe(), C.width, C.height, a, v, _, g, m, t.map((e) => e.key)];
      try {
        T = n(localStorage, w, e, t);
      } catch {}
    }
    let E = m
        ? [
            `Build: ${w || `dev`} · Camera: ${m.slice(0, 3)} → ${m.slice(3, 6)} · FOV ${m[6]}°, zoom ${m[7]}`,
            `${g} runs, alternating order · Median cost ± MAD (ms) · ? = noisy or too few samples`,
            ...(h ? [`View or resolution changed. Comparison skipped.`] : []),
            ...(T ? [`Δ vs ${T} (ms), stable samples only`] : []),
          ]
        : [],
      D = (e) => (Number.isFinite(e.delta) ? ` Δ${e.delta >= 0 ? `+` : ``}${r(e.delta)}` : ``),
      O = (e) => `${r(e.ms)} ± ${r(e.mad)}${e.uncertain ? ` ?` : ``}${D(e)}`,
      A = (e) => `${r(Math.min(...e), 3)}…${r(Math.max(...e), 3)}`;
    t.sort((e, t) => t.ms - e.ms);
    let j = Math.max(...t.map((e) => e.ms), 0.01),
      M = !a && e.cpu > 0.8 * e.min,
      N =
        `<p>Full frame <b>${r(e.min)} ms</b> (${r(1e3 / e.min, 0)} fps unthrottled) at ${C.width}×${C.height}, CPU ${r(e.cpu)} ms per frame.` +
        (a
          ? ` Waiting for the GPU after every frame (phone): the full frame is CPU + GPU + queue latency, the costs compare fine.`
          : ``) +
        ` Full frame ${r(c.first)} ms at the start, ${r(c.last)} ms at the end${c.last > c.first * 1.1 ? ` (the GPU slowed down while measuring: each part is compared with the full frames just before and after it)` : ``}.` +
        (M ? ` <b>Mostly CPU-bound</b>: parts that only cost GPU time look almost free here.` : ``) +
        (l ? ` The GPU was asked again ${l} time${l === 1 ? `` : `s`} after a wait with no answer.` : ``) +
        `</p>`,
      P = b
        ? `<p><b>Incomplete</b>: ${i(b)}. ${t.length} part${t.length === 1 ? `` : `s`} measured before that.</p>`
        : ``,
      F = d
        ? [
            `grass: ${d.blades.toLocaleString(`en`)} blades drawn${f.pack > 1 ? ` (${f.pack} per instance)` : ``}, ${d.candidates.toLocaleString(`en`)} candidates`,
            `grass blade selection, ×${d.rep} method: ${r(d.compute, 3)} ms per pass (${r(Math.min(...d.computeAll), 3)}…${r(Math.max(...d.computeAll), 3)}, ${d.computeAll.length} runs), of which CPU ${r(d.computeCpu, 3)} ms, GPU ≈ ${r(d.computeGpu, 3)} ms`,
            `same dispatches with resets only: ${r(d.dispatch, 3)} ms per pass (CPU ${r(d.dispatchCpu, 3)}); work on the candidates ≈ ${r(d.candidatesWork, 3)} ms (${r(Math.min(...d.candidatesAll), 3)}…${r(Math.max(...d.candidatesAll), 3)})`,
            ...(d.noCrop
              ? [
                  `without the candidate crop: ${d.noCrop.candidates.toLocaleString(`en`)} candidates, ${r(d.noCrop.compute, 3)} ms per pass, work on the candidates ≈ ${r(d.noCrop.candidatesWork, 3)} ms; the crop saves ≈ ${r(d.noCrop.saved, 3)} ms (${r(Math.min(...d.noCrop.savedAll), 3)}…${r(Math.max(...d.noCrop.savedAll), 3)})`,
                ]
              : []),
          ]
        : [],
      I = p
        ? [
            `grass draw ×1 and ×${p.draws} (same frame): ${p.blades.toLocaleString(`en`)} blades; in the game ${p.inGame} per instance; A/A noise ≈ ${r(p.noise, 3)} ms (${A(p.aaAll)})`,
            ...p.packs.map(
              (e, t) =>
                `${e} per instance: ${r(p.perDraw[t], 3)} ms per draw (${A(p.perDrawAll[t])})` +
                (e > 1
                  ? `, saves ≈ ${r(p.saves[t - 1], 3)} ms (${A(p.savesAll[t - 1])}), in the frame drawn once ≈ ${r(p.saves1[t - 1], 3)} ms`
                  : ``),
            ),
          ]
        : [];
    ((S = [
      ...(b ? [`INCOMPLETE: ${b}`] : []),
      `${u.describe()} · ${C.width}×${C.height} · full ${r(e.min)} ms (p25 ${r(e.p25)}), CPU ${r(e.cpu)} ms${a ? ` · sync` : ``} · timer ${r(s, 3)} ms · full first ${r(c.first)} last ${r(c.last)} ms` +
        (l ? ` · GPU asked again ${l}×` : ``),
      ...E,
      ...F,
      ...I,
      ...t.map((e) => `${e.label}: ${O(e)} ms${k(e)}`),
    ].join(`
`)),
      (y.hidden = !1));
    let L = t
        .map((t) => {
          let n = Math.max(t.ms, 0),
            i = (100 * n) / e.min;
          return `<tr><td>${t.label}</td><td class="g">${t.group}</td><td>${O(t)}</td><td class="n">${t.uncertain ? `` : `${r(i, 0)}%`}</td><td class="bar"><i style="width:${((100 * n) / j).toFixed(1)}%"></i></td></tr>`;
        })
        .join(``),
      R = d
        ? `<p>Grass: <b>${d.blades.toLocaleString(`en`)}</b> blades drawn, ${d.candidates.toLocaleString(`en`)} candidates. Blade selection (compute run ×1 and ×${d.rep}): <b>${r(d.compute, 3)} ms</b> per pass, of which CPU ${r(d.computeCpu, 3)} ms (GPU ≈ <b>${r(d.computeGpu, 3)} ms</b>); work on the candidates (minus the same dispatches with resets only) ≈ <b>${r(d.candidatesWork, 3)} ms</b>. ` +
          (d.noCrop
            ? `Without the candidate crop: ${d.noCrop.candidates.toLocaleString(`en`)} candidates, work ≈ ${r(d.noCrop.candidatesWork, 3)} ms: <b>the crop saves ≈ ${r(d.noCrop.saved, 3)} ms</b>. `
            : ``) +
          `"grass blades" is the blades minus the terrain they hid; "grass blades + terrain" switches both off together.</p>`
        : ``,
      z = p
        ? `<p>Grass draw: ${p.blades.toLocaleString(`en`)} blades, one draw ≈ <b>${r(p.perDraw[0], 3)} ms</b> with 1 blade per instance` +
          p.packs
            .slice(1)
            .map(
              (e, t) =>
                `; <b>${e} per instance save ≈ ${r(p.saves[t], 3)} ms</b> (in the frame drawn once ≈ ${r(p.saves1[t], 3)} ms)`,
            )
            .join(``) +
          ` (A/A noise ≈ ${r(p.noise, 3)} ms). ×${p.draws} extra draws give an upper bound; the frame drawn once is what the game sees.</p>`
        : ``;
    x.innerHTML =
      P +
      N +
      E.map((e) => `<p>${i(e)}</p>`).join(``) +
      R +
      z +
      (t.length === 0
        ? ``
        : `<table class="costs"><tr><th>part</th><th>group</th><th>ms</th><th>frame</th><th></th></tr>${L}</table><p class="note">Cost = full frame minus the frame with that part switched off, measured on the current view. Parts overlap on the GPU, so the costs do not add up to the frame time. Keep the tab visible while measuring.</p>`);
  }
  let j = (e, t) =>
    e.addEventListener(`click`, async () => {
      if (w) return;
      ((w = !0), (g.disabled = _.disabled = v.disabled = !0), e.blur(), o.setAnimationLoop(null));
      let n = performance.now(),
        r = { done: 0, total: 0, label: ``, since: n },
        i = () => `${r.label} (${r.done + 1}/${r.total})`,
        a = (e) => `${Math.floor(e / 60)}:${String(Math.floor(e % 60)).padStart(2, `0`)}`,
        l = () => {
          if (r.done >= r.total) return;
          let e = performance.now(),
            t = c.waiting(),
            i = r.done >= 3 ? `, ~${a((((r.since - n) / r.done) * (r.total - r.done)) / 1e3)} left` : ``;
          b.textContent = `measuring ${r.done + 1}/${r.total}: ${r.label}… ${Math.floor((e - r.since) / 1e3)} s${i}${t ? ` (${t})` : ``}`;
        },
        u = setInterval(l, 1e3);
      try {
        A(
          await t((e, t, n) => {
            (Object.assign(r, { done: e, total: t, label: n, since: performance.now() }),
              e < t ? l() : (b.textContent = ``));
          }),
        );
      } catch (e) {
        let t = `${e?.message ?? e}`,
          n = r.total ? `error at ${i()}: ${t}` : `error: ${t}`;
        ((b.textContent = n),
          c.stalled() &&
            ((b.textContent = `${n}. The game stays paused until the GPU answers again: if it does not, reload the page`),
            c.whenBack(() => {
              b.textContent = `${n}. The GPU answers again: the game is running`;
            })),
          e?.partial && A(e.partial, `stopped at ${i()}: ${t}`));
      } finally {
        (clearInterval(u), c.whenBack(s), (g.disabled = _.disabled = v.disabled = !1), (w = !1));
      }
    });
  return (
    j(g, (e) => c.measureCosts({ onProgress: e, repeats: 3, frames: t })),
    j(_, (e) => c.measureGrass({ onProgress: e })),
    j(v, (e) => c.measureGrassDraw({ onProgress: e })),
    { update: O, element: m }
  );
}
export { a as createReport };
