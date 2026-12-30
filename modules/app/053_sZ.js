// bytes 1419372-1421379 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function sZ(e) {
  let t = e.N * e.dx,
    n = {
      on: 0,
      Ds: null,
      vx: 0,
      vz: 0,
      since: 1 / 0,
      px: null,
      pz: null,
      pf: 0,
      ox: null,
      oy: null,
      clear: !0,
      acc: 0,
      frame: 0,
      sx: 0,
      sz: 0,
      t: 0,
      kT0: -1 / 0,
      kA: 0,
    };
  function r() {
    n.clear = !0;
  }
  function i(r, i, a = 1) {
    if (!(r > 0) || !oZ(i)) return null;
    let o = Number.isFinite(i.D) ? i.D : e.dMax;
    a = Math.max(1, a | 0);
    let s = i.scale ?? 1;
    ((n.t += r), i.kick > 0 && ((n.kT0 = n.t), (n.kA = i.kick * aZ(e.onD0 * s, e.onD1 * s, o))));
    let c = i.swimming ? aZ(e.onD0 * s, e.onD1 * s, o) : 0,
      l = r / e.onTau;
    ((n.on += Math.min(Math.max(c - n.on, -l), l)), n.on < 1e-4 && (n.on = 0));
    let u = Math.min(Math.max(o, e.dMin), e.dMax);
    n.Ds = n.Ds === null ? u : n.Ds + (u - n.Ds) * Math.min(r / e.dTau, 1);
    let d = Math.min(r / e.vTau, 1);
    ((n.vx += (i.vx - n.vx) * d), (n.vz += (i.vz - n.vz) * d));
    let f = n.since < e.alive;
    n.since = n.on > 0 || (n.kA > 0 && n.t - n.kT0 < e.kickTau) ? 0 : n.since + r;
    let p = n.since < e.alive;
    if (((n.acc += r), n.frame++, !p))
      return (
        (n.px = i.x),
        (n.pz = i.z),
        (n.pf = i.facing),
        (n.acc = 0),
        (n.frame = 0),
        (n.clear = !0),
        null
      );
    if ((f || (n.clear = !0), n.frame % a !== 0 && !n.clear))
      return ((n.sx = i.x - n.px), (n.sz = i.z - n.pz), null);
    let m = n.acc;
    ((n.acc = 0), (n.frame = 0));
    let h = Math.hypot(n.vx, n.vz),
      g = h > e.vMin ? (e.back * t * Math.min(h / e.vFull, 1)) / h : 0,
      _ = i.x - n.vx * g,
      v = i.z - n.vz * g,
      y = Math.round(_ / e.dx) - e.N / 2,
      b = Math.round(v / e.dx) - e.N / 2,
      x = n.ox ?? y,
      S = n.oy ?? b,
      C = i.x,
      w = i.z,
      T = i.facing;
    if (n.px !== null && !n.clear && Math.hypot(i.x - n.px, i.z - n.pz) <= e.teleport) {
      ((C = 0.5 * (n.px + i.x)), (w = 0.5 * (n.pz + i.z)));
      let e = i.facing - n.pf;
      ((e = Math.atan2(Math.sin(e), Math.cos(e))), (T = n.pf + 0.5 * e));
    }
    let E = n.t,
      D = E - m,
      O = (e, t) => {
        let n = 2 * Math.PI * e;
        return (Math.cos(n * D + t) - Math.cos(n * E + t)) / (n * m);
      },
      k = e.bobA * (1 - aZ(e.bobV0, e.bobV1, h)) * (0.6 * O(e.bobF1, 0) + 0.4 * O(e.bobF2, 1)),
      A = (n.kA * e.kickK * Math.max(0, Math.min(E, n.kT0 + e.kickTau) - Math.max(D, n.kT0))) / m,
      j = {
        dt: m,
        D: n.Ds,
        clear: +!!n.clear,
        oN: [y, b],
        oO: [x, S],
        mid: { x: C, z: w, hx: Math.sin(T), hz: Math.cos(T), p: e.g * e.d0 * s * (n.on * (1 + k) + A) },
        end: { x: i.x, z: i.z, hx: Math.sin(i.facing), hz: Math.cos(i.facing), d0: e.d0 * s * n.on },
        hull: [e.hullA * s, e.hullC * s, e.hullEps, e.srcR * s],
      };
    return (
      (n.ox = y),
      (n.oy = b),
      (n.px = i.x),
      (n.pz = i.z),
      (n.pf = i.facing),
      (n.clear = !1),
      (n.sx = 0),
      (n.sz = 0),
      j
    );
  }
  return {
    update: i,
    reset: r,
    st: n,
    get fade() {
      return 1 - aZ(e.fade0, e.alive, n.since);
    },
  };
}
var cZ = (e, t, n) => hR(new iE(e, t), n, e.length / t);
