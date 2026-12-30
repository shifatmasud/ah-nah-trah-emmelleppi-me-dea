// bytes 1483641-1500183 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function oQ({ R: e, sim: t, ocean2d: n, pipeline: r, objects: i }) {
  let a = e.U,
    o = r.post,
    {
      terrain: s,
      section: c,
      plinth: l,
      waterSurface: u,
      waterSides: d,
      waterSidesRays: f,
      character: p,
      wrack: m,
      strand: h,
      crabs: g,
      gulls: _,
      clouds: v,
      background: y,
      particles: b,
      fish: x,
      grass: S,
      insects: C,
      mist: w,
      wake: T,
    } = i,
    E = () => r.setGrade(),
    D =
      (...e) =>
      (t) =>
        e.forEach((e) => {
          e.visible = t;
        }),
    O = [
      [
        `ocean2d`,
        `Compute`,
        `ocean 2D (NSWE)`,
        () => {
          n.enabled = !1;
        },
        () => {
          n.enabled = !0;
        },
      ],
      [
        `waterSim`,
        `Compute`,
        `water simulation + foam`,
        () => {
          t.enabled = !1;
        },
        () => {
          t.enabled = !0;
        },
      ],
      [
        `localFoam`,
        `Compute`,
        `local fluid foam (2.5 cm)`,
        () => {
          a.locFoamOn.value = 0;
        },
        () => {
          a.locFoamOn.value = +!!$.localFoam;
        },
      ],
      [`spray`, `Compute`, `spray particles`, () => D(b.mesh)(!1), () => D(b.mesh)(!0)],
      [`mist`, `Compute`, `breaker mist`, () => w.setOn(!1), () => w.setOn(!0)],
      [`rockSpray`, `Compute`, `spray against rocks`, () => {}, () => {}],
      [`duckSplash`, `Compute`, `duck splashes`, () => {}, () => {}],
      [
        `sprayShadow`,
        `Compute`,
        `spray shadows`,
        () => {
          b.uniforms.shadow.value = 0;
        },
        () => {
          b.uniforms.shadow.value = 1;
        },
      ],
      [
        `dropFoam`,
        `Compute`,
        `drop foam`,
        () => {
          a.foamImpact.value = 0;
        },
        () => {
          a.foamImpact.value = $.foamImpact;
        },
      ],
      [`fish`, `Compute`, `fish`, () => D(x.mesh, x.shadowMesh)(!1), () => D(x.mesh, x.shadowMesh)(!0)],
      [
        `fishShadow`,
        `Compute`,
        `fish shadows`,
        () => {
          a.fishShadow.value = 0;
        },
        () => {
          a.fishShadow.value = $.fishShadow;
        },
      ],
      [
        `fishRipples`,
        `Compute`,
        `fish ripples`,
        () => {
          a.fishRipples.value = 0;
        },
        () => {
          a.fishRipples.value = $.fishRipples;
        },
      ],
      [`grass`, `Compute`, `grass blades`, () => D(S.mesh)(!1), () => D(S.mesh)($.grass)],
      [`grassCompute`, `Compute`, `grass blade selection`, () => {}, () => {}],
      [`grassTufts`, `Compute`, `dune grass clumps`, () => {}, () => {}],
      [`grassSoilSand`, `Compute`, `sand between clumps`, () => {}, () => {}],
      [`grassTuftShadow`, `Compute`, `clump shadows`, () => {}, () => {}],
      [
        `grassSheen`,
        `Compute`,
        `grass leaf sheen`,
        () => {
          S.sheen = !1;
        },
        () => {
          S.sheen = !0;
        },
      ],
      [
        `grassTuftWind`,
        `Compute`,
        `grass clump sway`,
        () => {
          S.tuftWind = !1;
        },
        () => {
          S.tuftWind = !0;
        },
      ],
      [
        `grassDuckBend`,
        `Compute`,
        `grass under the duck`,
        () => {
          S.duckBend = !1;
        },
        () => {
          S.duckBend = !0;
        },
      ],
      [
        `grassSpikes`,
        `Compute`,
        `grass seed heads`,
        () => {
          S.spikes = !1;
        },
        () => {
          S.spikes = !0;
        },
      ],
      [
        `grassTrail`,
        `Compute`,
        `grass footprint trail`,
        () => {
          S.trailCrush = !1;
        },
        () => {
          S.trailCrush = !0;
        },
      ],
      [
        `grassCrop`,
        `Compute`,
        `grass candidates in view`,
        () => {
          S.crop = !1;
        },
        () => {
          S.crop = !0;
        },
      ],
      [
        `grassTipAA`,
        `Compute`,
        `grass blade tips`,
        () => {
          S.tipAA = !1;
        },
        () => {
          S.tipAA = !0;
        },
      ],
      [
        `grassArch`,
        `Compute`,
        `grass dune leaf arch`,
        () => {
          S.arch = !1;
        },
        () => {
          S.arch = !0;
        },
      ],
      [`insects`, `Compute`, `insects`, () => D(C.mesh)(!1), () => D(C.mesh)($.insects)],
      [
        `duckWake`,
        `Compute`,
        `duck wake (Kelvin)`,
        () => {
          ((a.wakeOn.value = 0), (a.wakeSrc.value = 0));
        },
        () => T?.reset(),
      ],
      [`caustics`, `Compute`, `caustics pass`, () => {}, () => {}],
      [`trail`, `Compute`, `footprints update`, () => {}, () => {}],
      [`terrain`, `Meshes`, `terrain`, () => D(s)(!1), () => D(s)(!0)],
      [`diorama`, `Meshes`, `diorama sides + base`, () => D(c, l)(!1), () => D(c, l)(!0)],
      [`waterSurface`, `Meshes`, `water surface`, () => D(u)(!1), () => D(u)(!0)],
      [`waterSides`, `Meshes`, `water walls`, () => D(d, f)(!1), () => D(d, f)(!0)],
      [`character`, `Meshes`, `duck`, () => D(p)(!1), () => D(p)(!0)],
      [`wrack`, `Meshes`, `beached posidonia`, () => D(m)(!1), () => D(m)($.wrack)],
      [`strand`, `Meshes`, `3D pebbles and shells`, () => D(h)(!1), () => D(h)($.pebbles > 0)],
      [`background`, `Meshes`, `sky background`, () => D(y)(!1), () => D(y)(!0)],
      [`crabs`, `Meshes`, `crabs`, () => D(g)(!1), () => D(g)($.crabCount > 0)],
      [`gulls`, `Meshes`, `gulls`, () => D(_)(!1), () => D(_)($.gulls > 0)],
      [`clouds`, `Meshes`, `clouds`, () => v.setOn(!1), () => v.setOn(!0)],
      [
        `hexTiling`,
        `Shading & post`,
        `terrain hex-tiling`,
        () => {
          a.tileBreak.value = 0;
        },
        () => {
          a.tileBreak.value = +!!$.tileBreak;
        },
      ],
      [
        `glints`,
        `Shading & post`,
        `sand glints`,
        () => {
          a.glint.value = 0;
        },
        () => {
          a.glint.value = $.glint;
        },
      ],
      [
        `foamDetail`,
        `Shading & post`,
        `foam detail`,
        () => {
          a.foamDetail.value = 0;
        },
        () => {
          a.foamDetail.value = 1;
        },
      ],
      [
        `cloudShadows`,
        `Shading & post`,
        `cloud shadows`,
        () => {
          a.cloudStrength.value = 0;
        },
        () => {
          a.cloudStrength.value = $.cloudStrength;
        },
      ],
      [
        `duckShadow`,
        `Shading & post`,
        `duck shadow`,
        () => {
          a.duckBound.value.set(0, -100, 0, 0.01);
        },
        () => {},
      ],
      [`duckRings`, `Shading & post`, `duck ripple rings`, () => {}, () => {}],
      [
        `crestLight`,
        `Shading & post`,
        `backlit crests`,
        () => {
          a.crestGlow.value = 0;
        },
        () => {
          a.crestGlow.value = $.crestGlow;
        },
      ],
      [
        `boreBoil`,
        `Shading & post`,
        `bore turbulence`,
        () => {
          a.boreBoil.value = 0;
        },
        () => {
          a.boreBoil.value = $.boreBoil;
        },
      ],
      [
        `breakerRefraction`,
        `Shading & post`,
        `breaker refraction`,
        () => {
          a.breakerRefraction.value = 0;
        },
        () => {
          a.breakerRefraction.value = 1;
        },
      ],
      [
        `foamShade`,
        `Shading & post`,
        `foam relief & self-shadow`,
        () => {
          a.foamShade.value = 0;
        },
        () => {
          a.foamShade.value = 1;
        },
      ],
      [
        `waterTaaMotion`,
        `Shading & post`,
        `water TAA motion`,
        () => {
          r.state.waterMotion = !1;
        },
        () => {
          r.state.waterMotion = $.taaWaterMotion;
        },
      ],
      [
        `ssr`,
        `Shading & post`,
        `SSR reflections`,
        () => {
          ((a.ssrEnabled.value = 0), (r.state.ssr = !1));
        },
        () => {
          ((a.ssrEnabled.value = +!!$.ssr), (r.state.ssr = $.ssr));
        },
      ],
      [
        `sideBlur`,
        `Shading & post`,
        `water wall blur`,
        () => {
          r.state.sideBlur = !1;
        },
        () => {
          r.state.sideBlur = !0;
        },
      ],
      [
        `godRays`,
        `Shading & post`,
        `sun rays in walls`,
        () => {
          a.godRays.value = 0;
        },
        () => {
          a.godRays.value = $.godRays;
        },
      ],
      [
        `contact`,
        `Shading & post`,
        `contact shadows`,
        () => {
          r.contact.on.value = 0;
        },
        E,
      ],
      [
        `ao`,
        `Shading & post`,
        `ambient occlusion`,
        () => {
          r.contact.aoOn.value = 0;
        },
        E,
      ],
      [
        `haze`,
        `Shading & post`,
        `heat haze`,
        () => {
          r.haze.on.value = 0;
        },
        E,
      ],
      [
        `fog`,
        `Shading & post`,
        `low-sun haze`,
        () => {
          r.fog.on.value = 0;
        },
        E,
      ],
      [
        `autoExposure`,
        `Shading & post`,
        `auto exposure`,
        () => {
          r.autoExposure.on.value = 0;
        },
        E,
      ],
      [
        `bloom`,
        `Shading & post`,
        `bloom`,
        () => {
          o.bloomOn.value = 0;
        },
        E,
      ],
      [
        `glare`,
        `Shading & post`,
        `glint glare`,
        () => {
          o.glints.value = 0;
        },
        E,
      ],
      [
        `flare`,
        `Shading & post`,
        `lens flare`,
        () => {
          r.flare.on.value = 0;
        },
        E,
      ],
      [
        `dof`,
        `Shading & post`,
        `depth of field`,
        () => {
          r.state.dof = !1;
        },
        () => {
          r.state.dof = !0;
        },
      ],
      [
        `taa`,
        `Shading & post`,
        `antialiasing (TAA / FXAA)`,
        () => {
          r.aaMode !== `nessuno` && r.setAA(`nessuno`);
        },
        () => {},
      ],
    ].map(([e, t, n, r, i]) => ({ key: e, group: t, label: n, off: r, on: i })),
    k = Object.fromEntries(O.map((e) => [e.key, !0])),
    A = { ...k },
    j = new Set();
  function ee() {
    for (let e of O) {
      let t = k[e.key] && !j.has(e.key);
      t !== A[e.key] && ((A[e.key] = t), t ? e.on() : e.off());
    }
  }
  function M(e, t) {
    ((k[e] = t), ee());
  }
  function te(e) {
    ((j = new Set(e)), ee());
  }
  function ne() {
    for (let e of O) A[e.key] || e.off();
  }
  return {
    items: O,
    state: k,
    active: A,
    set: M,
    setForcedOff: te,
    enforce: ne,
    get forced() {
      return j;
    },
  };
}
var sQ = `#1c1816`;
function cQ(e) {
  let t = e >>> 0;
  return () => {
    t = (t + 1831565813) >>> 0;
    let e = t;
    return (
      (e = Math.imul(e ^ (e >>> 15), e | 1)),
      (e ^= e + Math.imul(e ^ (e >>> 7), e | 61)),
      ((e ^ (e >>> 14)) >>> 0) / 4294967296
    );
  };
}
function lQ(e) {
  let t = document.createElement(`canvas`);
  t.width = t.height = e * 2;
  let n = t.getContext(`2d`);
  return (n.scale(2, 2), (n.lineCap = n.lineJoin = `round`), { c: t, g: n });
}
function uQ(e, t, n, r, i) {
  (e.save(), (e.globalCompositeOperation = `destination-out`));
  for (let i = 0; i < r; i++)
    ((e.globalAlpha = 0.35 + n() * 0.65),
      e.beginPath(),
      e.ellipse(n() * t, n() * t, 0.3 + n() * 0.9, 0.25 + n() * 0.5, n() * 3, 0, Math.PI * 2),
      e.fill());
  for (let r = 0; r < t; r += 8)
    for (let a = 0; a < t;) {
      let o = 5 + n() * 24;
      (n() < 0.6 &&
        ((e.globalAlpha = Math.min(1, i * (0.25 + n() * 0.9))),
        e.fillRect(r + 4 + (n() - 0.5) * 1.4, a, 0.8 + n() * 1.1, Math.min(o, t - a))),
        (a += o));
    }
  e.restore();
}
var dQ = null;
function fQ() {
  if (dQ) return dQ;
  let { c: e, g: t } = lQ(256),
    n = cQ(23),
    r = hQ(n, 256);
  t.strokeStyle = `#000`;
  for (let e = 0; e < 700; e++) {
    let e = n() * 256,
      i = n() * 256,
      a = r(e, i) + (n() - 0.5) * 0.35,
      o = 30 + n() * 50,
      s = 7 + n() * 9,
      c = 2.4 + n() * 1.2,
      l = Math.cos(a),
      u = Math.sin(a),
      d = [],
      f = 1;
    for (let t = -o / 2; t <= o / 2; t += c * (0.75 + n() * 0.5)) {
      let r = (f * s) / 2 + (n() - 0.5) * s * 0.25;
      (d.push([e + l * t - u * r, i + u * t + l * r]), (f = -f));
    }
    let p = 1.5 + n() * 0.9,
      m = 0.85 + n() * 0.15,
      h = o / 2 + s;
    for (let [n, r] of [[p, m]]) {
      ((t.lineWidth = n), (t.globalAlpha = r));
      for (let n of [-256, 0, 256])
        for (let r of [-256, 0, 256])
          e + n + h < 0 ||
            e + n - h > 256 ||
            i + r + h < 0 ||
            i + r - h > 256 ||
            (t.beginPath(),
            d.forEach(([e, i], a) => (a ? t.lineTo(e + n, i + r) : t.moveTo(e + n, i + r))),
            t.stroke());
    }
  }
  return (uQ(t, 256, n, 900, 0.35), (dQ = e), e);
}
var pQ = null;
function mQ() {
  if (pQ) return pQ;
  let { c: e, g: t } = lQ(128),
    n = cQ(29);
  return (t.fillRect(0, 0, 128, 128), uQ(t, 128, n, 400, 0.6), (pQ = e), e);
}
function hQ(e, t, n = 6) {
  let r = Array.from({ length: n }, () => [e() * t, e() * t, e() * Math.PI]);
  return (e, n) => {
    let i = 0,
      a = 1 / 0;
    for (let [o, s, c] of r) {
      let r = Math.min(Math.abs(e - o), t - Math.abs(e - o)),
        l = Math.min(Math.abs(n - s), t - Math.abs(n - s)),
        u = r * r + l * l;
      u < a && ((a = u), (i = c));
    }
    return i;
  };
}
function gQ(e, t, n = 0, r = 0, i = null) {
  let a = e.createPattern(t, `repeat`),
    o = 0.5 * (i?.pitch ?? 1),
    s = new DOMMatrix()
      .rotate(i?.angle ?? 0)
      .scale(o, o)
      .translate(Math.round(n / 8) * 8 * 2, r * 2);
  return (a.setTransform?.(s), a);
}
function _Q(e, t, n, r, i = 0, a = 0, o = null) {
  (e.save(),
    (e.globalCompositeOperation = `destination-in`),
    (e.globalAlpha = 1),
    (e.fillStyle = gQ(e, r, i, a, o)),
    e.fillRect(0, 0, t, n),
    e.restore());
}
var vQ = null;
function yQ() {
  if (vQ) return vQ;
  let e = cQ(67),
    t = document.createElement(`canvas`);
  t.width = t.height = 256;
  let n = t.getContext(`2d`),
    r = n.createImageData(256, 256),
    i = r.data;
  for (let t = 0; t < i.length; t += 4) {
    let n = e() < 0.5,
      r = e() * e() * 70;
    ((i[t] = i[t + 1] = i[t + 2] = n ? 255 : 10), (i[t + 3] = r));
  }
  return (n.putImageData(r, 0, 0), (vQ = t), t);
}
var bQ = null;
function xQ() {
  if (bQ) return bQ;
  let { c: e, g: t } = lQ(256),
    n = cQ(71);
  for (let e = 0; e < 14; e++) {
    let e = n() * 256,
      r = n() * 256,
      i = 14 + n() * 40,
      a = n() < 0.7,
      o = t.createRadialGradient(e, r, 0, e, r, i);
    (o.addColorStop(0, a ? `rgba(70,40,15,${0.08 + n() * 0.1})` : `rgba(255,250,235,${0.08 + n() * 0.08})`),
      o.addColorStop(1, `rgba(0,0,0,0)`),
      (t.fillStyle = o));
    for (let n of [-256, 0, 256])
      for (let a of [-256, 0, 256]) t.fillRect(e + n - i, r + a - i, i * 2, i * 2);
  }
  for (let e = 0; e < 900; e++)
    ((t.fillStyle = n() < 0.8 ? `rgb(40,24,10)` : `rgb(255,245,225)`),
      (t.globalAlpha = 0.1 + n() * 0.35),
      t.beginPath(),
      t.ellipse(n() * 256, n() * 256, 0.3 + n() * 1.1, 0.3 + n() * 0.7, n() * 3, 0, Math.PI * 2),
      t.fill());
  t.strokeStyle = `rgb(50,30,12)`;
  for (let e = 0; e < 40; e++) {
    let e = n() * 256,
      r = n() * 256,
      i = n() * Math.PI,
      a = 3 + n() * 14;
    ((t.globalAlpha = 0.08 + n() * 0.14),
      (t.lineWidth = 0.4 + n() * 0.5),
      t.beginPath(),
      t.moveTo(e - (Math.cos(i) * a) / 2, r - (Math.sin(i) * a) / 2),
      t.lineTo(e + (Math.cos(i) * a) / 2, r + (Math.sin(i) * a) / 2),
      t.stroke());
  }
  return ((bQ = e), e);
}
function SQ(e, t, n, r = 0, i = 0, a = 1) {
  (e.save(),
    (e.globalCompositeOperation = `source-atop`),
    (e.globalAlpha = 0.9 * a),
    (e.fillStyle = gQ(e, yQ(), r, i)),
    e.fillRect(0, 0, t, n),
    (e.globalAlpha = 0.75 * a),
    (e.fillStyle = gQ(e, xQ(), i, r)),
    e.fillRect(0, 0, t, n),
    e.restore());
}
var CQ = (...e) => [e, !1],
  wQ = (...e) => [e, !0],
  TQ = (e, t, n, r, i, a, o = 14) => {
    let s = [];
    for (let c = 0; c <= o; c++) {
      let l = ((i + ((a - i) * c) / o) * Math.PI) / 180;
      s.push([e + Math.cos(l) * n, t + Math.sin(l) * r]);
    }
    return s;
  },
  EQ = (...e) => [TQ(...e), !1],
  DQ = (e, t) => CQ([e - 0.15, t - 0.1], [e + 0.12, t + 0.12]),
  OQ = (e = 2.4, t = 2.4) => EQ(e, 7.3, t, 2.7, -15, -380, 20),
  kQ = (e = 2.5) => EQ(e, 7.3, 2.5, 2.7, 190, -170, 20),
  AQ = (e, t) =>
    wQ([e, 6.8], [e + t * 0.17, 5.1], [e + t / 2, 4.6], [e + t * 0.83, 5.1], [e + t, 6.6], [e + t, 10]),
  jQ = {
    A: [6.4, CQ([0, 10], [3.2, 0], [6.4, 10]), CQ([1.3, 6.5], [5.1, 6.5])],
    B: [
      5.8,
      CQ([0, 10], [0, 0]),
      CQ([0, 0], [2.6, 0], ...TQ(2.6, 2.45, 2.5, 2.45, -90, 90, 10), [0, 4.9]),
      CQ([0, 4.9], [3, 4.9], ...TQ(3, 7.45, 2.8, 2.55, -90, 90, 10), [0, 10]),
    ],
    C: [6.2, EQ(3.4, 5, 3.3, 5, -40, -320, 18)],
    D: [6, CQ([0, 0], [0, 10]), CQ([0, 0], [2, 0], ...TQ(2, 5, 4, 5, -90, 90, 14), [0, 10])],
    E: [5.2, CQ([5.2, 0], [0, 0], [0, 10], [5.2, 10]), CQ([0, 5], [4, 5])],
    F: [5, CQ([5, 0], [0, 0], [0, 10]), CQ([0, 5], [3.8, 5])],
    G: [6.6, EQ(3.4, 5, 3.3, 5, -40, -340, 18), CQ([6.5, 6.8], [6.5, 5.4], [3.8, 5.4])],
    H: [5.8, CQ([0, 0], [0, 10]), CQ([5.8, 0], [5.8, 10]), CQ([0, 5], [5.8, 5])],
    I: [4, CQ([2, 0], [2, 10]), CQ([0.2, 0], [3.8, 0]), CQ([0.2, 10], [3.8, 10])],
    J: [5.4, CQ([5.4, 0], [5.4, 7.2], ...TQ(2.8, 7.2, 2.6, 2.8, 0, 170, 10))],
    K: [5.6, CQ([0, 0], [0, 10]), CQ([5.4, 0], [0, 6.2]), CQ([1.9, 4.2], [5.6, 10])],
    L: [5, CQ([0, 0], [0, 10], [5, 10])],
    M: [7.4, CQ([0, 10], [0.4, 0], [3.7, 6.6], [7, 0], [7.4, 10])],
    N: [6, CQ([0, 10], [0, 0], [6, 10], [6, 0])],
    O: [6.8, EQ(3.4, 5, 3.4, 5, -100, 275, 24)],
    P: [5.6, CQ([0, 10], [0, 0], [2.6, 0], ...TQ(2.6, 2.7, 2.8, 2.7, -90, 90, 10), [0, 5.4])],
    Q: [6.8, EQ(3.4, 5, 3.4, 5, -100, 275, 24), CQ([4, 7.2], [7, 10.6])],
    R: [
      5.8,
      CQ([0, 10], [0, 0], [2.6, 0], ...TQ(2.6, 2.7, 2.8, 2.7, -90, 90, 10), [0, 5.4]),
      CQ([2.2, 5.4], [5.8, 10]),
    ],
    S: [
      5.6,
      wQ(
        [5.4, 1.5],
        [4.4, 0.25],
        [2.8, 0],
        [1.2, 0.4],
        [0.3, 1.9],
        [0.9, 3.6],
        [2.8, 4.7],
        [4.6, 5.6],
        [5.6, 7.2],
        [5.2, 9.1],
        [3.4, 10],
        [1.6, 9.8],
        [0, 8.5],
      ),
    ],
    T: [6.2, CQ([0, 0], [6.2, 0]), CQ([3.1, 0], [3.1, 10])],
    U: [5.8, CQ([0, 0], [0, 7.1], ...TQ(2.9, 7.1, 2.9, 2.9, 180, 0, 12), [5.8, 0])],
    V: [6.2, CQ([0, 0], [3.1, 10], [6.2, 0])],
    W: [8, CQ([0, 0], [1.9, 10], [4, 3.2], [6.1, 10], [8, 0])],
    X: [5.8, CQ([0, 0], [5.8, 10]), CQ([5.8, 0], [0, 10])],
    Y: [6.2, CQ([0, 0], [3.1, 5.2], [6.2, 0]), CQ([3.1, 5.2], [3.1, 10])],
    Z: [5.8, CQ([0, 0], [5.8, 0], [0, 10], [5.8, 10])],
    0: [5.6, EQ(2.8, 5, 2.8, 5, -90, 270, 22)],
    1: [4.4, CQ([0.6, 2.2], [2.6, 0], [2.6, 10]), CQ([0.6, 10], [4.4, 10])],
    2: [
      5.6,
      wQ([0.3, 2.6], [1.1, 0.8], [2.8, 0], [4.6, 0.6], [5.3, 2.4], [4.6, 4.4], [2.8, 6.4], [0, 10]),
      CQ([0, 10], [5.6, 10]),
    ],
    3: [
      5.4,
      wQ([0.2, 1.2], [1.8, 0], [3.8, 0.1], [5, 1.4], [4.6, 3.4], [2.4, 4.8]),
      wQ([2.4, 4.8], [4.6, 5.6], [5.4, 7.6], [4.4, 9.6], [2.4, 10], [0.8, 9.6], [0, 8.6]),
    ],
    4: [6, CQ([4.4, 10], [4.4, 0], [0, 7], [6, 7])],
    5: [
      5.6,
      CQ([5.2, 0], [0.8, 0], [0.4, 4.4]),
      wQ([0.4, 4.4], [2.2, 3.8], [4.4, 4.4], [5.5, 6.6], [5, 9], [3, 10], [1.2, 9.7], [0, 8.7]),
    ],
    6: [
      5.6,
      wQ(
        [4.8, 0.6],
        [3, 0],
        [1.2, 1],
        [0.2, 4],
        [0.3, 7.6],
        [1.4, 9.6],
        [3, 10],
        [4.8, 9.2],
        [5.5, 7.2],
        [4.8, 5.4],
        [3, 4.8],
        [1.2, 5.4],
        [0.3, 6.8],
      ),
    ],
    7: [5.6, CQ([0, 0], [5.6, 0], [2, 10])],
    8: [5.6, EQ(2.8, 2.5, 2.4, 2.5, -90, 270, 18), EQ(2.8, 7.4, 2.8, 2.6, -90, 270, 18)],
    9: [
      5.6,
      wQ(
        [5.2, 3.4],
        [4.4, 4.8],
        [2.6, 5.2],
        [0.8, 4.4],
        [0.2, 2.4],
        [1, 0.6],
        [2.8, 0],
        [4.6, 0.6],
        [5.4, 2.6],
        [5.3, 6],
        [4.4, 9],
        [2.6, 10],
        [0.8, 9.4],
      ),
    ],
    ".": [1.2, DQ(0.6, 9.5)],
    ",": [1.4, CQ([0.9, 9.2], [0.3, 11.4])],
    "!": [1.4, CQ([0.8, 0], [0.6, 6.8]), DQ(0.6, 9.5)],
    "?": [
      5,
      wQ([0.2, 2.2], [1.2, 0.5], [2.8, 0], [4.4, 0.6], [4.8, 2.4], [3.8, 4], [2.6, 5], [2.5, 7]),
      DQ(2.5, 9.5),
    ],
    ":": [1.2, DQ(0.6, 5), DQ(0.6, 9.5)],
    "·": [1.4, DQ(0.7, 7.2)],
    "-": [3.6, CQ([0.4, 7.2], [3.2, 7])],
    "'": [1.2, CQ([0.7, 0], [0.5, 2.8])],
    "(": [2.6, EQ(3.4, 5, 3, 6, 235, 125, 10)],
    ")": [2.6, EQ(-0.8, 5, 3, 6, -55, 55, 10)],
    "/": [4, CQ([0, 10.4], [4, -0.4])],
    "&": [
      6.2,
      wQ(
        [6, 10],
        [1.6, 4],
        [1.4, 1.4],
        [2.8, 0],
        [4.2, 1.2],
        [3.6, 3.4],
        [0.6, 6],
        [0.4, 8.4],
        [2, 10],
        [4, 9.6],
        [6, 6.4],
      ),
    ],
    " ": [3],
  },
  MQ = {
    a: [5, OQ(), CQ([4.8, 4.7], [4.8, 10])],
    b: [5, CQ([0, 0], [0, 10]), kQ()],
    c: [4.8, EQ(2.5, 7.3, 2.5, 2.7, -35, -325, 18)],
    d: [5, OQ(), CQ([4.8, 0], [4.8, 10])],
    e: [5, CQ([0.2, 7.4], [4.9, 7.4]), EQ(2.55, 7.35, 2.45, 2.7, 0, -310, 18)],
    f: [4, wQ([4, 0.9], [3.1, 0.1], [2.1, 0.4], [1.6, 1.8], [1.6, 10]), CQ([0, 4.8], [3.6, 4.7])],
    g: [
      5,
      EQ(2.4, 7.2, 2.4, 2.6, -15, -380, 20),
      wQ([4.8, 4.7], [4.8, 9], [4.7, 12], [3.6, 13.3], [1.8, 13.4], [0.4, 12.6]),
    ],
    h: [4.8, CQ([0, 0], [0, 10]), AQ(0, 4.8)],
    i: [1.4, CQ([0.7, 4.8], [0.7, 10]), DQ(0.7, 2.6)],
    j: [3, wQ([2.4, 4.8], [2.4, 11], [2, 12.8], [1, 13.4], [0, 12.9]), DQ(2.4, 2.6)],
    k: [4.6, CQ([0, 0], [0, 10]), CQ([4.2, 4.6], [0, 7.9]), CQ([1.4, 6.9], [4.6, 10])],
    l: [1.6, wQ([0.6, 0], [0.6, 8.8], [0.9, 9.8], [1.6, 10])],
    m: [7.8, CQ([0, 4.6], [0, 10]), AQ(0, 3.9), AQ(3.9, 3.9)],
    n: [4.8, CQ([0, 4.6], [0, 10]), AQ(0, 4.8)],
    o: [5.2, EQ(2.6, 7.3, 2.6, 2.7, -100, -455, 22)],
    p: [5, CQ([0, 4.6], [0, 13.4]), kQ()],
    q: [5, OQ(), wQ([4.8, 4.6], [4.8, 13.4], [5.6, 12.8])],
    r: [3.8, CQ([0, 4.6], [0, 10]), wQ([0, 7.2], [0.7, 5.4], [2, 4.6], [3.8, 4.8])],
    s: [
      4.4,
      wQ(
        [4.2, 5.4],
        [3.1, 4.6],
        [1.5, 4.6],
        [0.3, 5.5],
        [0.8, 6.9],
        [2.4, 7.3],
        [3.9, 8],
        [4.4, 9.2],
        [3.4, 10],
        [1.4, 10],
        [0, 9.2],
      ),
    ],
    t: [4, wQ([1.8, 1.4], [1.8, 9], [2.5, 9.9], [3.9, 9.6]), CQ([0, 4.8], [3.8, 4.7])],
    u: [4.8, wQ([0, 4.6], [0, 8.4], [0.8, 9.7], [2.4, 10], [4, 9.5], [4.8, 8]), CQ([4.8, 4.6], [4.8, 10])],
    v: [4.8, CQ([0, 4.6], [2.4, 10], [4.8, 4.6])],
    w: [6.8, CQ([0, 4.6], [1.7, 10], [3.4, 6.2], [5.1, 10], [6.8, 4.6])],
    x: [4.6, CQ([0, 4.6], [4.6, 10]), CQ([4.6, 4.6], [0, 10])],
    y: [4.8, CQ([0, 4.6], [2.5, 9.8]), CQ([4.8, 4.6], [1.4, 13.4])],
    z: [4.6, CQ([0, 4.6], [4.6, 4.6], [0, 10], [4.8, 10])],
  },
  NQ = 1.4,
  PQ = `aehrndgbmtyk`,
  FQ = (e) => jQ[e] ?? MQ[e] ?? jQ[e.toUpperCase()] ?? jQ[`?`],
  IQ = (e) => e.replace(/…/g, `...`).replace(/[’‘]/g, `'`);
function LQ(e, t, n = 0) {
  let r = 0;
  for (let t of IQ(e)) r += FQ(t)[0] + NQ + n;
  return (Math.max(0, r - NQ - n) * t) / 10;
}
function RQ(e, t, n, r, i, a, o) {
  let s = r / 10,
    c = cQ(i),
    l = (c() - 0.5) * 0.14 * a,
    u = c() * 6.28,
    d = (c() - 0.5) * 0.05 * a,
    f = [],
    p = t,
    m = !1;
  for (let r of IQ(e)) {
    let [e, ...i] = FQ(r),
      h = 1;
    (r === ` ` && (m = !1),
      a > 0 &&
        !m &&
        MQ[r] &&
        PQ.includes(r) &&
        c() < 1 / 12 &&
        (([e, ...i] = jQ[r.toUpperCase()]), (h = 0.64), (m = !0)));
    let g = (c() - 0.5) * 0.26 * a,
      _ = (1 + (c() - 0.5) * 0.34 * a) * h,
      v = l + (c() - 0.5) * 0.22 * a,
      y = (p - t) / s,
      b = ((c() - 0.5) * 1.5 + Math.sin(y * 0.09 + u) * 0.8) * a + y * d + 3 * (1 - h),
      x = e / 2,
      S = Math.cos(g),
      C = Math.sin(g),
      w = 0.45 * a;
    for (let [e, t] of i) {
      let r = (c() - 0.5) * 0.5 * a,
        i = (c() - 0.5) * 0.5 * a;
      f.push([
        e.map(([e, t]) => {
          let a = e + r + (c() - 0.5) * w,
            o = t + i + (c() - 0.5) * w,
            l = (a - x + v * (10 - o)) * _,
            u = (o - 7) * _;
          return [p + (x + S * l - C * u) * s, n + (-3 + C * l + S * u + b) * s];
        }),
        t,
      ]);
    }
    p += (e * h + NQ + o + (c() - 0.5) * 1 * a) * s;
  }
  return f;
}
function zQ(e, t) {
  let n = Array.from({ length: t }, () => e());
  return (e) => {
    let r = ((e % t) + t) % t,
      i = Math.floor(r),
      a = r - i,
      o = a * a * (3 - 2 * a);
    return n[i] + (n[(i + 1) % t] - n[i]) * o;
  };
}
function BQ(e, t, n) {
  let r = e.length,
    i = [];
  if (r < 2) return [e[0], e[0]];
  for (let a = 0; a < r - 1; a++) {
    let o = e[Math.max(0, a - 1)],
      s = e[a],
      c = e[a + 1],
      l = e[Math.min(r - 1, a + 2)],
      u = Math.max(1, Math.ceil(Math.hypot(c[0] - s[0], c[1] - s[1]) / n));
    for (let e = 0; e < u; e++) {
      let n = e / u;
      if (!t) {
        i.push([s[0] + (c[0] - s[0]) * n, s[1] + (c[1] - s[1]) * n]);
        continue;
      }
      let r = n * n,
        a = r * n,
        d = (e, t, i, o) =>
          0.5 * (2 * t + (i - e) * n + (2 * e - 5 * t + 4 * i - o) * r + (3 * t - e - 3 * i + o) * a);
      i.push([d(o[0], s[0], c[0], l[0]), d(o[1], s[1], c[1], l[1])]);
    }
  }
  return (i.push(e[r - 1]), i);
}
function VQ(e, t, n, r) {
  return e.map(([e, i]) => {
    let a = BQ(e, i, Math.max(0.6, t * 0.5)),
      o = a.length,
      s = zQ(n, 7),
      c = zQ(n, 5),
      l = t * 0.34 * r,
      u = n() * 7,
      d = 0,
      f = a.map((e, n) => {
        n && (d += Math.hypot(e[0] - a[n - 1][0], e[1] - a[n - 1][1]));
        let r = a[Math.max(0, n - 1)],
          i = a[Math.min(o - 1, n + 1)],
          c = i[0] - r[0],
          f = i[1] - r[1],
          p = Math.hypot(c, f) || 1,
          m = (s(d / (t * 3) + u) - 0.5) * 2 * l;
        return [e[0] - (f / p) * m, e[1] + (c / p) * m];
      });
    if (d > t * 1.5)
      for (let [e, i] of [
        [0, 1],
        [o - 1, o - 2],
      ]) {
        let a = t * n() * 0.45 * r,
          o = f[e],
          s = f[i],
          c = Math.hypot(o[0] - s[0], o[1] - s[1]) || 1,
          l = [o[0] + ((o[0] - s[0]) / c) * a, o[1] + ((o[1] - s[1]) / c) * a];
        e ? f.push(l) : f.unshift(l);
      }
    let p = n() * 0.35,
      m = 0.65 + n() * 0.35;
    return {
      pts: f,
      press: (e) => 0.68 + 0.62 * c((e / f.length) * 5 + u),
      again: [Math.floor(p * f.length), Math.ceil(Math.min(1, Math.max(p + 0.3, m)) * f.length)],
    };
  });
}
