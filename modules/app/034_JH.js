// bytes 1128186-1138417 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function JH(e) {
  document.body.classList.add(`touch`);
  let t = document.createElement(`div`);
  ((t.id = `touch`),
    (t.innerHTML = `
		<div class="stick" role="slider" aria-label="move the duck" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="knob"></div></div>
		<div class="buttons">
			<button type="button" data-key="KeyQ" aria-label="quack">Quack</button>
			<button type="button" data-key="Space" aria-label="fly">Fly</button>
		</div>`),
    document.body.appendChild(t));
  for (let e of [`pointermove`, `pointerup`, `pointercancel`])
    t.addEventListener(e, (e) => e.stopPropagation());
  let n = e.keys,
    r = e.stick,
    i = t.querySelector(`.stick`),
    a = i.querySelector(`.knob`),
    o = null,
    s = 0,
    c = 0,
    l = 1,
    u = 1,
    d = !1,
    f = () => {
      ((o = null),
        (r.active = !1),
        (r.x = r.y = 0),
        (a.style.transform = ``),
        i.setAttribute(`aria-valuenow`, `0`),
        i.style.setProperty(`--tx`, 0),
        i.style.setProperty(`--ty`, 0),
        i.classList.remove(`run`),
        n.delete(`ShiftLeft`),
        (d = !1));
    },
    p = (e) => {
      let t = e.clientX - s,
        o = e.clientY - c,
        f = Math.hypot(t, o),
        p = f / l,
        m = f > 0 ? t / f : 0,
        h = f > 0 ? o / f : 0,
        g = Math.min(p, 1),
        _ = g * u;
      ((a.style.transform = `translate(${m * _}px, ${h * _}px) scale(1.1)`),
        i.style.setProperty(`--tx`, (m * g).toFixed(2)),
        i.style.setProperty(`--ty`, (h * g).toFixed(2)));
      let v = p > UH;
      ((d = v && (d ? p > GH : p > WH)),
        (r.x = v ? m : 0),
        (r.y = v ? h : 0),
        (r.active = !0),
        i.setAttribute(`aria-valuenow`, d ? `100` : v ? `50` : `0`),
        i.classList.toggle(`run`, d),
        d ? n.add(`ShiftLeft`) : n.delete(`ShiftLeft`));
    };
  (i.addEventListener(`pointerdown`, (e) => {
    if (o !== null) return;
    ((o = e.pointerId), KH(i, o));
    let t = i.getBoundingClientRect();
    ((s = t.left + t.width / 2),
      (c = t.top + t.height / 2),
      (l = t.width / 2),
      (u = Math.max(1, (t.width - a.offsetWidth) / 2 + a.offsetWidth * 0.18)),
      p(e),
      e.preventDefault());
  }),
    i.addEventListener(`pointermove`, (e) => {
      e.pointerId === o && p(e);
    }));
  for (let e of [`pointerup`, `pointercancel`, `lostpointercapture`])
    i.addEventListener(e, (e) => {
      e.pointerId === o && f();
    });
  for (let e of t.querySelectorAll(`button`)) {
    let t = e.dataset.key,
      r = () => {
        (n.delete(t), e.classList.remove(`on`));
      };
    e.addEventListener(`pointerdown`, (r) => {
      (KH(e, r.pointerId), n.add(t), e.classList.add(`on`), r.preventDefault());
    });
    for (let t of [`pointerup`, `pointercancel`, `lostpointercapture`]) e.addEventListener(t, r);
    e.addEventListener(`contextmenu`, (e) => e.preventDefault());
  }
  return (
    window.addEventListener(`blur`, f),
    document.addEventListener(`visibilitychange`, () => {
      document.hidden && f();
    }),
    { element: t }
  );
}
var YH = [`low`, `medium`, `high`],
  XH = { low: `Beautiful`, medium: `Very beautiful`, high: `Extremely beautiful` },
  ZH = {
    high: {
      off: [],
      aa: `TAA`,
      dofScale: 0.5,
      dofLodPx: 1 / 0,
      ssrSteps: 1,
      ssrScale: 0.5,
      ssrJitter: 1,
      causticsRes: 512,
      causticsEvery: 2,
      causticsGrid: 383,
      terrainFar: 1,
      grass: 1,
      grassNear: 1,
      insects: 1,
      fish: 1,
      crabs: 1,
      spray: 1,
      sandBlow: 1,
      bloomFFT: 512,
      texRes: null,
      clouds: `volume`,
      duckMap: 128,
      wakeEvery: 1,
      ringsWithWake: 0.5,
      grassTipPx: 0.7,
      grassFarEnd: 0,
      grassPack: 1,
    },
    medium: {
      off: [
        `haze`,
        `ao`,
        `fog`,
        `boreBoil`,
        `foamShade`,
        `mist`,
        `rockSpray`,
        `duckSplash`,
        `sprayShadow`,
        `duckWake`,
        `breakerRefraction`,
      ],
      aa: `TAA`,
      dofScale: 0.25,
      dofLodPx: 8,
      ssrSteps: 1,
      ssrScale: 0.5,
      ssrJitter: 1,
      causticsRes: 384,
      causticsEvery: 2,
      causticsGrid: 255,
      terrainFar: 0.6,
      grass: 0.625,
      grassNear: 0.8,
      insects: 0.6,
      fish: 0.6,
      crabs: 0.8,
      spray: 0.8,
      sandBlow: 0.7,
      bloomFFT: 256,
      texRes: null,
      clouds: `lite`,
      duckMap: 96,
      wakeEvery: 1,
      ringsWithWake: 0.5,
      grassTipPx: 0.7,
      grassFarEnd: 0,
      grassPack: 1,
    },
    low: {
      off: [
        `haze`,
        `fog`,
        `contact`,
        `ao`,
        `godRays`,
        `glare`,
        `flare`,
        `hexTiling`,
        `glints`,
        `fishShadow`,
        `foamDetail`,
        `boreBoil`,
        `foamShade`,
        `localFoam`,
        `mist`,
        `rockSpray`,
        `duckSplash`,
        `sprayShadow`,
        `duckWake`,
        `breakerRefraction`,
      ],
      aa: `FXAA`,
      dofScale: 0.25,
      dofLodPx: 3,
      ssrSteps: 0.7,
      ssrScale: 0.25,
      ssrJitter: 0,
      causticsRes: 256,
      causticsEvery: 4,
      causticsGrid: 255,
      terrainFar: 0.25,
      grass: 0.25,
      grassNear: 0.6,
      insects: 0.3,
      fish: 0.35,
      crabs: 0.5,
      spray: 0.4,
      sandBlow: 0,
      bloomFFT: 256,
      texRes: `1k`,
      clouds: `lite`,
      duckMap: 96,
      wakeEvery: 1,
      ringsWithWake: 0.5,
      grassTipPx: 0.7,
      grassFarEnd: 0,
      grassPack: 1,
    },
  };
((ZH.high.strand = 1), (ZH.medium.strand = 0.6), (ZH.low.strand = 0.3));
for (let e of Object.values(ZH)) e.grassTuftGap = 1;
for (let e of [`grassSheen`, `grassViewWidth`, `grassDuckBend`, `grassArch`, `grassTrail`])
  ((ZH.high[e] = 1), (ZH.medium[e] = ZH.low[e] = 0));
var QH = qH() ? `mobile` : `desktop`,
  $H = {
    high: {
      causticsGrid: 255,
      ringsWithWake: 0,
      grassSheen: 0,
      grassViewWidth: 0,
      grassDuckBend: 0,
      grassArch: 0,
      grassTrail: 0,
    },
    medium: { causticsEvery: 3, grass: 0.5, grassFarEnd: 0 },
    low: { grassFarEnd: 0 },
  };
if (QH === `mobile`) {
  for (let e of YH) Object.assign(ZH[e], $H[e]);
  ZH.medium.off.includes(`localFoam`) || ZH.medium.off.push(`localFoam`);
}
var eU = ``
    .split(`,`)
    .map((e) => e.trim())
    .filter(Boolean),
  tU = {};
for (let e of ``.split(`,`).filter(Boolean)) {
  let [t, n = ``] = e.split(`:`).map((e) => e.trim());
  if (ZH[t] && !e.includes(`:`)) {
    let { off: e, aa: n, ...r } = ZH[t];
    Object.assign(tU, r);
    continue;
  }
  if (!(t in ZH.high) || t === `off`) {
    console.warn(
      `?q: leva sconosciuta "${t}" (valide: ${Object.keys(ZH.high)
        .filter((e) => e !== `off`)
        .join(`, `)})`,
    );
    continue;
  }
  tU[t] = n === `null` ? null : n === `Infinity` ? 1 / 0 : n !== `` && !isNaN(+n) ? +n : n;
}
for (let e of Object.values(ZH)) Object.assign(e, tU);
Object.keys(tU).length && console.info(`?q: leve sovrascritte in ogni livello ${JSON.stringify(tU)}`);
var nU = { tier: `high`, ...ZH.high },
  rU = [`grass`, `grassNear`, `insects`, `fish`, `crabs`, `spray`, `sandBlow`];
function iU(e) {
  return ZH[e] ? e : e === `ultra` ? `high` : e === `minimum` ? `low` : null;
}
function aU({ U: e, pipeline: t, perf: n, caustics: r, fish: i, insects: a, clouds: o = null }) {
  let s = { fish: i.uniforms, insects: a.uniforms },
    c = { ...ZH.high },
    l = n.items.map((e) => e.key),
    u = eU.filter((e) => l.includes(e));
  if (eU.length) {
    let e = eU.filter((e) => !l.includes(e));
    console.info(
      `?off: spente in ogni livello ${u.join(`, `) || `niente`}` +
        (e.length ? `; sconosciute ${e.join(`, `)} (valide: ${l.join(`, `)})` : ``),
    );
  }
  `${l.join(`, `)}`;
  function d(t, i = !1) {
    ((t = iU(t) ?? `high`), ($.quality = t), (c = { ...ZH[t] }), (nU.tier = t));
    for (let e of Object.keys(c)) (i || !rU.includes(e)) && e !== `off` && (nU[e] = c[e]);
    (n.setForcedOff([...c.off, ...u]),
      (e.grassTipPx.value = nU.grassTipPx),
      (nU.grassPack = Math.min(Math.max(Math.round(+nU.grassPack) || 1, 1), 3)),
      (e.duckMapN.value = Math.min(128, Math.max(32, Math.round((+nU.duckMap || 128) / 8) * 8))),
      r.setResolution(nU.causticsRes),
      r.setGrid(nU.causticsGrid),
      `${t}${QH}${[...n.forced].join(`, `) || `nothing`}${n.active.taa ? nU.aa : `none`}${nU.dofScale}${nU.ssrScale}${nU.bloomFFT}${nU.causticsRes}${nU.causticsGrid}${nU.terrainFar}${nU.grass}`,
      Number.isFinite(+nU.grassFarEnd) && nU.grassFarEnd > 0 && nU.grassFarEnd + ``,
      nU.grassPack > 1 && `${nU.grassPack}`,
      `${nU.texRes ?? `params`}${nU.clouds}${e.duckMapN.value}`);
  }
  function f(e) {
    let t = Math.min(e / 1.2, 1);
    for (let e of rU) {
      let n = c[e] - nU[e];
      nU[e] = Math.abs(n) < 0.001 ? c[e] : nU[e] + Math.sign(n) * Math.min(Math.abs(n), t);
    }
  }
  let p = -1;
  function m() {
    let r = n.active.taa ? ($.aa === `TAA` ? nU.aa : $.aa) : `nessuno`;
    t.aaMode !== r && t.setAA(r);
    let a = Math.round($.fishCount * nU.fish);
    ((s.fish.count.value = a),
      (i.mesh.count = i.shadowMesh.count = Math.max(a, 1)),
      (s.insects.midges.value = Math.round($.midgeCount * nU.insects)),
      (s.insects.flies.value = Math.round($.flyCount * nU.insects)),
      (e.ssrSteps.value = Math.max(4, Math.round($.ssrSteps * nU.ssrSteps))),
      (e.ssrJitter.value = nU.ssrJitter),
      (e.terrainFarStart.value = $.terrainFarStart * nU.terrainFar),
      (e.grassNear.value = $.grassNear * nU.grassNear));
    let c = +$.grassFarEnd,
      l = +nU.grassFarEnd,
      u = Math.min(c > 0 ? c : 1 / 0, l > 0 ? l : 1 / 0);
    ((e.grassFarEnd.value = Number.isFinite(u) ? u : 0),
      e.grassFarEnd.value !== p &&
        ((p = e.grassFarEnd.value), p > 0 && `${p}`, `${$.grassFarEnd}${nU.grassFarEnd}`),
      (e.terrainFarEnd.value = $.terrainFarEnd * nU.terrainFar),
      o?.setLook($.cloudsLook === `volume` || $.cloudsLook === `lite` ? $.cloudsLook : nU.clouds));
  }
  return {
    Q: nU,
    TIERS: ZH,
    apply: d,
    update: f,
    enforce: m,
    get tier() {
      return nU.tier;
    },
    describe: () =>
      `${XH[nU.tier]} (${nU.tier}, ${QH})${u.length ? ` − ${u.join(`, `)}` : ``}${Object.keys(tU).length ? ` + ?q` : ``}${nU.grassPack > 1 ? ` · grass ${nU.grassPack} blades per instance` : ``}`,
  };
}
var oU = 512,
  sU = 4,
  cU = 0.05,
  lU = 3 << 16,
  uU = 3,
  dU = -1,
  fU = 8,
  pU = 0.35,
  mU = (e, t, n) => {
    let r = Math.min(Math.max((n - e) / (t - e), 0), 1);
    return r * r * (3 - 2 * r);
  },
  hU = (e, t) => G(t.oneMinus(), 1, q(0.15, 0.85, e));
function gU(e, t) {
  let n = performance.now(),
    { heights: r, normals: i, rock: a, V: o, step: s } = e.userData,
    c = NR.L,
    l = (e, t, n, r = 1, i = 0) => {
      let a = Math.min(Math.max((t + c / 2) / s, 0), o - 1.001),
        l = Math.min(Math.max((n + c / 2) / s, 0), o - 1.001),
        u = Math.floor(a),
        d = Math.floor(l),
        f = a - u,
        p = l - d,
        m = (d * o + u) * r + i,
        h = m + o * r,
        g = e[m],
        _ = e[m + r],
        v = e[h],
        y = e[h + r];
      return (g + (_ - g) * f) * (1 - p) + (v + (y - v) * f) * p;
    },
    u = new Uint8Array(oU * oU),
    d = new Uint8Array(oU * oU),
    p = { x0: 1 / 0, z0: 1 / 0, x1: -1 / 0, z1: -1 / 0, yMax: -1 / 0 },
    m = 0.5,
    h = [
      [0, 0],
      [m, 0],
      [-0.5, 0],
      [0, m],
      [0, -0.5],
      [m * 0.7, m * 0.7],
      [-0.35, m * 0.7],
      [m * 0.7, -0.35],
      [-0.35, -0.35],
    ],
    _ = () => {
      (u.fill(0),
        d.fill(0),
        Object.assign(p, { x0: 1 / 0, z0: 1 / 0, x1: -1 / 0, z1: -1 / 0, yMax: -1 / 0 }));
      for (let e = 0; e < oU; e++)
        for (let n = 0; n < oU; n++) {
          let o = -c / 2 + ((n + 0.5) * c) / oU,
            s = -c / 2 + ((e + 0.5) * c) / oU,
            f = l(r, o, s);
          if (f < 1) continue;
          let m = l(i, o, s, 3, 1),
            g = 1 - m;
          if (g > 0.3) continue;
          let _ = tz(QR(o, s), $.sedThin) * $.sedOutcrop,
            v = Math.max(l(a, o, s), _) * mU(-2.4, -1, f),
            y = mU(0.9, 0.97, m) * mU(2.6, 3.4, f) * $.rockTopClear,
            b = 0.2,
            x = Math.max(mU(0.22, 0.5, g + b * 0.12), mU(0.12, 0.95, v + b * 0.85) * (1 - y)),
            S = ZR(o, s).grass,
            C = mU(0.3, 0.8, mU(0.25, 0.75, S + (t.grassEdge(o, s) - 0.5) * 0.5) * (1 - x));
          if ($.grassSparse > 0 && C < 1) {
            let e = 0;
            for (let [t, n] of h) e = Math.max(e, ZR(o + t, s + n).grass);
            let t = mU(0.05, 0.35, KR(o / 0.7, s / 0.7, 2, 97));
            C = Math.max(C, $.grassSparse * mU(0.1, 0.6, e) * t * (1 - x));
          }
          C <= 0 ||
            ((u[e * oU + n] = Math.round(C * 255)),
            (d[e * oU + n] = Math.round(mU(0.15, 0.45, $R(o, s).flow) * 255)),
            (p.x0 = Math.min(p.x0, o)),
            (p.x1 = Math.max(p.x1, o)),
            (p.z0 = Math.min(p.z0, s)),
            (p.z1 = Math.max(p.z1, s)),
            (p.yMax = Math.max(p.yMax, f)));
        }
      let e = c / oU;
      ((p.x0 -= e), (p.z0 -= e), (p.x1 += e), (p.z1 += e));
    },
    v = new Uint8Array(oU * oU * 2),
    y = () => {
      for (let e = 0; e < oU * oU; e++) ((v[e * 2] = u[e]), (v[e * 2 + 1] = d[e]));
    };
  (_(), y());
  let b = new ta(v, oU, oU, re, g);
  return (
    (b.minFilter = b.magFilter = f),
    (b.generateMipmaps = !1),
    (b.name = `grassField`),
    (b.needsUpdate = !0),
    {
      texture: b,
      data: u,
      N: oU,
      box: p,
      ms: performance.now() - n,
      fill() {
        (_(), y(), (b.needsUpdate = !0));
      },
    }
  );
}
function _U() {
  let e = [0, 0.3, 0.58, 0.82],
    t = [];
  for (let n of e) t.push(-0.5, n, 0, 0.5, n, 0);
  t.push(0, 1, 0);
  let n = [];
  for (let t = 0; t < e.length - 1; t++) {
    let e = t * 2;
    n.push(e, e + 1, e + 3, e, e + 3, e + 2);
  }
  n.push(6, 7, 8);
  let r = new pi();
  return (r.setAttribute(`position`, new ti(t, 3)), r.setIndex(n), r);
}
function vU(e, t) {
  let n = e.getAttribute(`position`).array,
    r = e.index.array,
    i = n.length / 3,
    a = [],
    o = [];
  for (let e = 0; e < t; e++) {
    for (let t = 0; t < n.length; t += 3) a.push(n[t], n[t + 1], e);
    for (let t of r) o.push(t + e * i);
  }
  let s = new pi();
  return (
    s.setAttribute(`position`, new ti(a, 3)),
    s.setIndex(o),
    e.boundingSphere || e.computeBoundingSphere(),
    e.boundingBox || e.computeBoundingBox(),
    (s.boundingSphere = e.boundingSphere.clone()),
    (s.boundingBox = e.boundingBox.clone()),
    s
  );
}
var yU = (e, t, n, r) => sR(e.add(1).sub(t).sub(n.mul(r.oneMinus())).div(r)),
  bU = (e) => ML(e.add(J(7))),
  xU = (e, t, n) =>
    K(
      n.greaterThan(0),
      sR(
        n
          .mul(U(1).sub(ML(t.add(J(13))).mul(0.35)))
          .sub(e)
          .div(n.mul(0.15)),
      ),
      U(1),
    );
