// bytes 1155821-1172891 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function kU(e, t, n) {
  let { U: r, T: i } = t,
    a = NR.L,
    s = new Dn(wU, wU, { format: te, type: C, depthBuffer: !1 });
  ((s.texture.minFilter = s.texture.magFilter = f),
    (s.texture.wrapS = s.texture.wrapT = o),
    (s.texture.generateMipmaps = !1),
    (s.texture.name = `sandTrail`));
  let c = yR(s.texture),
    u = new Dn(DU, DU, { format: te, type: C, depthBuffer: !1 });
  ((u.texture.minFilter = u.texture.magFilter = l),
    (u.texture.generateMipmaps = !1),
    (u.texture.name = `sandTrailNear`));
  let d = yR(u.texture),
    p = {
      dt: Y(0),
      box: Y(new En(1, 1, -1, -1)),
      win: Y(new En(-8, -8, 16, 0)),
      prevWin: Y(new on(-8, -8)),
      print0: Y(new En()),
      print1: Y(new En()),
      printOn: Y(new on()),
      printLen: Y(0.2),
      printDepth: Y($.duckPrintDepth),
      near: Y(new on()),
      dryK: Y(1),
    },
    m = (e, t, n) => {
      let r = t.zw,
        i = e.sub(t.xy),
        a = CL(i, r),
        o = CL(i, X(r.y, r.x.negate())),
        s = p.printLen,
        c = zL(X(a, o)),
        l = rL(o, a),
        u = s.mul(
          eL(vL(l.mul(2 * Math.PI)))
            .mul(0.16)
            .add(0.8),
        ),
        d = q(0.62, 0.5, eL(l)),
        f = q(u, u.sub(s.mul(0.12)), c)
          .mul(d)
          .mul(q(0, s.mul(0.15), a))
          .mul(0.55),
        m = (e) => {
          let t = X(Math.cos(e), Math.sin(e)).mul(s),
            n = _L(CL(X(a, o), t).div(CL(t, t)), 0.15, 1),
            r = zL(X(a, o).sub(t.mul(n))).div(s.mul(0.065)),
            i = W(U(1).sub(r.mul(r)), 0);
          return i.mul(i);
        },
        h = W(W(m(-0.5), m(0)), m(0.5)),
        g = W(U(1).sub(c.div(s.mul(0.13)).pow(2)), 0).mul(0.7),
        _ = W(W(f, h), g).mul(p.printDepth).mul(n).negate(),
        v = c.sub(u).div(s.mul(0.14));
      return X(
        _,
        q(0, 0.3, v)
          .mul(q(1, 0.3, v))
          .mul(d)
          .mul(p.printDepth.mul(n).mul(0.35)),
      );
    },
    h = () => EL(cR.xy),
    g = new Zy();
  ((g.name = `sandTrailNear`),
    (g.fragmentNode = ZI(() => {
      let e = h().add(p.near).mod(wU);
      return Q(c.load(TR(e)).x, 0, 0, 1);
    })()));
  let _ = new IT(g),
    v = () => {
      let e = h().add(0.5).div(wU),
        t = p.win.z,
        o = e.mul(t),
        s = (e) => e.add(DL(o.sub(e).div(t)).mul(t)),
        c = s(p.win.xy).toVar(),
        l = zL(s(p.prevWin).sub(c)).greaterThan(t.mul(0.25)),
        u = U(p.dryK).toVar(),
        d = p.box;
      return (
        H(l.or(p.win.w.greaterThan(0.5)), () => {
          u.assign(0);
        }).ElseIf(
          c.x
            .greaterThanEqual(d.x)
            .and(c.y.greaterThanEqual(d.y))
            .and(c.x.lessThanEqual(d.z))
            .and(c.y.lessThanEqual(d.w)),
          () => {
            let e = c.div(a).add(0.5),
              t = n.terrainHeight(c).toVar(),
              o = i.comp.sample(e).level(0).x.sub(t).toVar();
            H(o.greaterThan(0.002), () => {
              let a = i.compVel.sample(e).level(0).xy.toVar(),
                s = zL(a).toVar(),
                l = c.sub(a.mul(0.08).div(W(s, 0.15))),
                d = t.sub(n.terrainHeight(l)).mul(45).clamp(-0.35, 0.35),
                f = HL(s, 1.8).mul(d.add(1)).add(0.32),
                m = q(0.002, 0.027, o).mul(f);
              u.mulAssign(wL(p.dt.negate().mul(m).div(W(r.trailWetTau, 0.001))));
            });
          },
        ),
        { xz: c, k: u }
      );
    },
    y = new pr(),
    b = new Bs(-1, 1, 1, -1, 0, 1),
    x = new Do(2, 2),
    S = (e) => {
      let t = new Zy();
      return ((t.name = e), (t.depthTest = t.depthWrite = !1), (t.side = 2), t);
    },
    w = S(`sandTrailDecay`);
  ((w.blending = 5),
    (w.blendEquation = 100),
    (w.blendSrc = 200),
    (w.blendDst = 202),
    (w.blendSrcAlpha = 200),
    (w.blendDstAlpha = 201),
    (w.vertexNode = Q(QL.xy, 0, 1)),
    (w.fragmentNode = ZI(() => Q(v().k, 0, 0, 1))()));
  let T = new Vi(x, w),
    E = S(`sandTrailStamp`);
  ((E.blending = 0),
    (E.vertexNode = ZI(() => {
      let e = U(NL),
        t = X(e.mod(2), EL(e.div(2))).mul(-2048),
        n = QL.xy.mul(0.5).add(0.5).mul(DU).add(p.near).add(t).div(wU);
      return Q(n.x.mul(2).sub(1), U(1).sub(n.y.mul(2)), 0, 1);
    })()),
    (E.fragmentNode = ZI(() => {
      let { xz: e, k: t } = v(),
        n = h().sub(p.near).add(wU).mod(wU),
        r = d.load(TR(n)).x.mul(t).toVar();
      for (let [t, n] of [
        [p.print0, p.printOn.x],
        [p.print1, p.printOn.y],
      ])
        H(n.greaterThan(0.01).and(zL(e.sub(t.xy)).lessThan(p.printLen.mul(1.3))), () => {
          let i = m(e, t, n);
          r.assign(K(i.x.lessThan(-1e-4), HL(r, i.x), K(r.greaterThan(-0.001), W(r, TU(i.y)), r)));
        });
      return Q(r, 0, 0, 1);
    })()));
  let D = new Vi(x, E);
  ((D.count = 4), (D.renderOrder = 1));
  for (let e of [T, D]) ((e.frustumCulled = !1), (e.matrixAutoUpdate = !1), y.add(e));
  let O = [],
    k = [],
    A = 0,
    j = 0,
    ee = 0,
    M = !0;
  function ne() {
    let t = e.getClearAlpha(),
      n = e.getClearColor(new dr()),
      r = e.getRenderTarget();
    (e.setClearColor(new dr(0, 0, 0), 1),
      e.setRenderTarget(s),
      e.clear(),
      e.setRenderTarget(r),
      e.setClearColor(n, t),
      (O.length = 0),
      (k.length = 0),
      (j = 0),
      (ee = 0),
      (M = !0),
      p.box.value.set(1, 1, -1, -1));
  }
  ne();
  function re(t, n, r = 1) {
    if (
      ((A += t), (j += t), (ee += t), $.trail ? k.push(...n.footEvents) : (k.length = 0), !M && r % OU !== 1)
    )
      return;
    let i = n.position,
      a = p.win.value;
    (p.prevWin.value.set(a.x, a.y), (a.w = +!!M), (M = !1));
    let o = 16 / wU;
    (a.set(Math.round((i.x - 8) / o) * o, Math.round((i.z - 8) / o) * o, 16, a.w),
      a.w > 0 && p.prevWin.value.set(a.x, a.y),
      p.printOn.value.set(0, 0));
    let c = (e) => e.size * 1.3 + o,
      l = 0,
      d = 0,
      f = 0;
    for (; k.length && f < 2;) {
      let e = k[0];
      if (f === 1) {
        let t = (l + e.x) / 2,
          n = (d + e.z) / 2,
          r = (DU / 2) * o,
          i = p.print0.value,
          a = (e, i, a) => Math.abs(e - t) + a < r && Math.abs(i - n) + a < r;
        if (!a(i.x, i.y, c(e)) || !a(e.x, e.z, c(e))) break;
        ((l = t), (d = n));
      } else ((l = e.x), (d = e.z));
      (k.shift(), (f ? p.print1 : p.print0).value.set(e.x, e.z, e.dx, e.dz), (p.printLen.value = e.size));
      let t = CU(e.x, e.z);
      (f ? (p.printOn.value.y = t) : (p.printOn.value.x = t), O.push({ x: e.x, z: e.z, t: A }), f++);
    }
    let m = (e) => ((e % wU) + wU) % wU;
    p.near.value.set(m(Math.floor(l / o) - DU / 2), m(Math.floor(d / o) - DU / 2));
    let h = 5 * $.trailTau;
    for (; O.length && A - O[0].t > h;) O.shift();
    let g = p.box.value,
      v = p.printOn.value.x > 0 || p.printOn.value.y > 0;
    if (O.length === 0 && !v && a.w === 0) {
      (g.set(1, 1, -1, -1), (j = 0), (ee = 0));
      return;
    }
    g.set(1 / 0, 1 / 0, -1 / 0, -1 / 0);
    for (let e of O) g.set(Math.min(g.x, e.x), Math.min(g.y, e.z), Math.max(g.z, e.x), Math.max(g.w, e.z));
    let x = p.printLen.value * 1.5;
    ((g.x = Math.max(g.x - x, a.x)),
      (g.y = Math.max(g.y - x, a.y)),
      (g.z = Math.min(g.z + x, a.x + a.z)),
      (g.w = Math.min(g.w + x, a.y + a.z)),
      O.length === 0 && g.set(1, 1, -1, -1),
      (p.dt.value = ee),
      (ee = 0));
    let S = Math.exp(-j / $.trailTau);
    ((p.dryK.value = S <= 0.99 ? S : 1), S <= 0.99 && (j = 0));
    let C = e.autoClear;
    ((e.autoClear = !1),
      (D.visible = v || a.w > 0),
      D.visible && (e.setRenderTarget(u), _.render(e)),
      e.setRenderTarget(s),
      e.render(y, b),
      e.setRenderTarget(null),
      (e.autoClear = C));
  }
  return { update: re, reset: ne, uniforms: p, texture: c, rt: s };
}
var AU = new N(0.073, 0.899, -0.45),
  jU = new N(1, 2 / 16, -0.205).normalize(),
  MU = 0.036,
  NU = 0.028,
  PU = 0.007,
  FU = 0.002,
  IU = 0.003,
  LU = 0.0025,
  RU = 96,
  zU = 24,
  BU = (e) => e.y - (AU.y + NU - 0.32 * (e.z - AU.z) - 0.006 * an.smoothstep(e.z, -0.46, -0.37)),
  VU = 0.3,
  HU = 0.38,
  UU = 0.2,
  WU = class {
    constructor() {
      ((this.N = Math.round(NR.L / 0.25)), (this.dist = new Float32Array(this.N * this.N)), this.build());
    }
    build(e = $.gogglesLevel) {
      let t = this.N,
        n = NR.L,
        r = n / t,
        i = (e, n) => n * t + e,
        a = new Uint8Array(t * t);
      for (let o = 0; o < t; o++)
        for (let s = 0; s < t; s++) a[i(s, o)] = +(YR((s + 0.5) * r - n / 2, (o + 0.5) * r - n / 2) > e);
      let o = new Int32Array(t * t).fill(-1),
        s = new Int32Array(t * t),
        c = -1,
        l = 0;
      for (let e = 0, n = 0; e < t * t; e++) {
        if (!a[e] || o[e] >= 0) continue;
        let r = 0,
          u = 0;
        for (s[r++] = e, o[e] = n; r;) {
          let e = s[--r];
          u++;
          let c = e % t,
            l = (e - c) / t;
          for (let [e, u] of [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
          ]) {
            let d = c + e,
              f = l + u;
            if (d < 0 || f < 0 || d >= t || f >= t) continue;
            let p = i(d, f);
            a[p] && o[p] < 0 && ((o[p] = n), (s[r++] = p));
          }
        }
        (u > l && ((l = u), (c = n)), n++);
      }
      let u = (e) => o[e] !== c,
        d = this.dist;
      for (let e of [!0, !1]) {
        let n = new Float32Array(t * t);
        for (let r = 0; r < t * t; r++) n[r] = u(r) === e ? 1e9 : 0;
        let a = (e, r, a, o, s) => {
          let c = e + a,
            l = r + o;
          if (c < 0 || l < 0 || c >= t || l >= t) return;
          let u = i(e, r);
          n[u] = Math.min(n[u], n[i(c, l)] + s);
        };
        for (let e = 0; e < t; e++)
          for (let n = 0; n < t; n++)
            (a(n, e, -1, 0, 3), a(n, e, 0, -1, 3), a(n, e, -1, -1, 4), a(n, e, 1, -1, 4));
        for (let e = t - 1; e >= 0; e--)
          for (let n = t - 1; n >= 0; n--)
            (a(n, e, 1, 0, 3), a(n, e, 0, 1, 3), a(n, e, 1, 1, 4), a(n, e, -1, 1, 4));
        for (let i = 0; i < t * t; i++) u(i) === e && (d[i] = (e ? 1 : -1) * (n[i] / 3 - 0.5) * r);
      }
      this.islands = new Set(o).size - +!!o.includes(-1) - 1;
    }
    sample(e, t) {
      let n = this.N,
        r = NR.L / n,
        i = Math.min(Math.max(Math.floor((e + NR.L / 2) / r), 0), n - 1),
        a = Math.min(Math.max(Math.floor((t + NR.L / 2) / r), 0), n - 1);
      return this.dist[a * n + i];
    }
  };
function GU(e) {
  e.sort((e, t) => e[0] - t[0] || e[1] - t[1]);
  let t = (e, t, n) => (t[0] - e[0]) * (n[1] - e[1]) - (t[1] - e[1]) * (n[0] - e[0]),
    n = [],
    r = [];
  for (let r of e) {
    for (; n.length >= 2 && t(n[n.length - 2], n[n.length - 1], r) <= 0;) n.pop();
    n.push(r);
  }
  for (let n = e.length - 1; n >= 0; n--) {
    let i = e[n];
    for (; r.length >= 2 && t(r[r.length - 2], r[r.length - 1], i) <= 0;) r.pop();
    r.push(i);
  }
  return n.slice(0, -1).concat(r.slice(0, -1));
}
function KU(e, t, n) {
  let r = 0;
  for (let i = 0; i < e.length; i++) {
    let a = e[i],
      o = e[(i + 1) % e.length],
      s = o[0] - a[0],
      c = o[1] - a[1],
      l = n[0] * c - n[1] * s;
    if (Math.abs(l) < 1e-12) continue;
    let u = ((a[0] - t[0]) * c - (a[1] - t[1]) * s) / l,
      d = ((a[0] - t[0]) * n[1] - (a[1] - t[1]) * n[0]) / l;
    u > 0 && d >= -1e-9 && d <= 1 + 1e-9 && (r = Math.max(r, u));
  }
  return r;
}
function qU(e) {
  let t = [],
    n = [],
    r = [],
    i = [],
    a = [];
  for (let o of e)
    for (let e = 0; e < 4; e++) {
      let s = t.length / 3;
      o.forEach(({ top: r, bottom: s, lug: c }, l) => {
        let u = r.clone().sub(s).normalize(),
          d = o[Math.min(l + 1, o.length - 1)].top.clone().sub(o[Math.max(l - 1, 0)].top),
          f = u.clone().cross(d).normalize(),
          p = [f, u.clone().negate(), f.clone().negate(), u][e];
        for (let u = 0; u < 2; u++) {
          let d = (e + u) % 4,
            m = (d === 0 || d === 3 ? r : s).clone();
          (d < 2 && m.addScaledVector(f, FU + c * 0.002),
            t.push(m.x, m.y, m.z),
            n.push(p.x, p.y, p.z),
            a.push((1 - 0.86 * c) * (e === 0 ? 1 : 0.52)),
            i.push(1 - Math.abs((2 * l) / (o.length - 1) - 1)));
        }
      });
      for (let e = 0; e < o.length - 1; e++) {
        let t = s + e * 2,
          n = t + 2;
        r.push(t, n, t + 1, n, n + 1, t + 1);
      }
    }
  let o = new pi();
  return (
    o.setAttribute(`position`, new ti(t, 3)),
    o.setAttribute(`normal`, new ti(n, 3)),
    o.setAttribute(`strapS`, new ti(i, 1)),
    o.setAttribute(`siliconeTone`, new ti(a, 1)),
    o.setIndex(r),
    o
  );
}
var JU = new N(0, 0.88, -0.397),
  YU = -30,
  XU = 2,
  ZU = 3;
function QU(e) {
  let t = Math.round(120 / XU) + 1,
    n = Math.round(360 / ZU),
    r = new Float32Array(7320),
    i = 180 / Math.PI;
  for (let a of e) {
    let e = a[0] - JU.x,
      o = a[1] - JU.y,
      s = a[2] - JU.z,
      c = Math.hypot(e, o, s),
      l = Math.round((Math.asin(o / c) * i - YU) / XU);
    if (l < 0 || l >= t) continue;
    let u = ((Math.round((Math.atan2(e, -s) * i) / ZU) % n) + n) % n;
    r[l * n + u] = Math.max(r[l * n + u], c);
  }
  let a = (e, t, r) => e[Math.min(Math.max(t, 0), 60) * n + (((r % n) + n) % n)];
  for (let e = 0; e < 8; e++) {
    let e = r.slice(),
      i = 0;
    for (let o = 0; o < t; o++)
      for (let t = 0; t < n; t++) {
        if (r[o * n + t] > 0) continue;
        let s = 0,
          c = 0;
        for (let [e, n] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ]) {
          let i = a(r, o + e, t + n);
          i > 0 && ((s += i), c++);
        }
        c ? (e[o * n + t] = s / c) : i++;
      }
    if (((r = e), !i)) break;
  }
  let o = r.subarray(7200).reduce((e, t) => Math.max(e, t), 0);
  r.fill(o, 7200);
  let s = [0.03, 0.1, 0.22, 0.3, 0.22, 0.1, 0.03],
    c = new Float32Array(7320),
    l = new Float32Array(7320);
  for (let e = 0; e < t; e++)
    for (let t = 0; t < n; t++) c[e * n + t] = s.reduce((n, i, o) => n + i * a(r, e, t + o - 3), 0);
  for (let e = 0; e < t; e++)
    for (let t = 0; t < n; t++) l[e * n + t] = s.reduce((n, r, i) => n + r * a(c, e + i - 3, t), 0);
  let u = (e, t) => {
      let r = Math.min(Math.max((e * i - YU) / XU, 0), 60),
        o = ((((t * i) / ZU) % n) + n) % n,
        s = Math.floor(r),
        c = Math.floor(o),
        u = r - s,
        d = o - c,
        f = (e, t) => a(l, s + e, c + t);
      return (f(0, 0) * (1 - d) + f(0, 1) * d) * (1 - u) + (f(1, 0) * (1 - d) + f(1, 1) * d) * u;
    },
    d = (e, t, n) => {
      let r = u(e, t) + n,
        a = new N(Math.cos(e) * Math.sin(t) * r, Math.sin(e) * r, -Math.cos(e) * Math.cos(t) * r),
        o = 0.98 - 4.4 * a.x * a.x - 2.9 * a.z * a.z;
      return (a.add(JU), (a.y = an.lerp(a.y, o + n, an.smoothstep(e * i, 65, 80))), a);
    },
    f = (e, t, n) => {
      let r = YU / i,
        a = 89.5 / i;
      for (let i = 0; i < 30; i++) {
        let i = (r + a) / 2;
        t(d(i, e, n)) < 0 ? (r = i) : (a = i);
      }
      return (r + a) / 2;
    };
  return { point: d, elevationAt: (e, t, n) => f(e, (e) => e.y - t, n), elevationWhere: f };
}
function $U(e) {
  let t = [],
    n = [],
    r = (e) => {
      for (let r = 0; r < RU; r++) {
        let { p: a, v: o } = e((2 * Math.PI * r) / RU, i[r]);
        (t.push(a.x, a.y, a.z), n.push(o));
      }
    },
    i = new Float32Array(RU);
  for (let t = 0; t < RU; t++) i[t] = e.elevationWhere((2 * Math.PI * t) / RU, BU, LU);
  let a = [
    [0, -5],
    [-0.016, 1],
    [-0.01, 3.2],
    [0.008, 4],
    [0.034, 3.9],
    [0.052, 2.4],
  ];
  for (let [t, n] of a) r((r, i) => ({ p: e.point(i + t, r, n / 1e3), v: 0 }));
  let o = (88 * Math.PI) / 180;
  for (let t = 0; t < zU; t++)
    r((n, r) => {
      let i = t / 23,
        a = an.lerp(r + 0.074, o, i),
        s = a - r,
        c = an.smoothstep(-Math.cos(n), -0.65, 0.1),
        l = 24 * s + 4.7 * Math.cos(n) + 0.7 * Math.sin(5 * n + 3 * s),
        u =
          c *
          (1 - an.smoothstep(s, 0.18, 0.86)) *
          (0.00115 * Math.sin(l) + 48e-5 * Math.sin(1.53 * l + 2 * n));
      return { p: e.point(a, n, LU + u), v: t / zU };
    });
  let s = e.point(Math.PI / 2, 0, LU);
  (t.push(s.x, s.y, s.z), n.push(1));
  let c = zU + a.length,
    l = c * RU,
    u = [];
  for (let e = 0; e < c - 1; e++)
    for (let t = 0; t < RU; t++) {
      let n = e * RU + t,
        r = e * RU + ((t + 1) % RU);
      u.push(n, n + RU, r, r, n + RU, r + RU);
    }
  for (let e = 0; e < RU; e++) u.push((c - 1) * RU + e, l, (c - 1) * RU + ((e + 1) % RU));
  let d = new pi();
  (d.setAttribute(`position`, new ti(t, 3)),
    d.setAttribute(`capV`, new ti(n, 1)),
    d.setIndex(u),
    d.computeVertexNormals());
  let f = 1248,
    p = d.attributes.normal,
    m = new N(t[f * 3], t[3745], t[3746]).sub(JU);
  if (m.x * p.getX(f) + m.y * p.getY(f) + m.z * p.getZ(f) < 0) {
    for (let e = 0; e < u.length; e += 3) [u[e + 1], u[e + 2]] = [u[e + 2], u[e + 1]];
    (d.setIndex(u), d.computeVertexNormals());
  }
  return d;
}
var eW = class {
    constructor(e, t, n, r) {
      ((this.group = new ir()),
        (this.group.name = `goggles`),
        (this.zone = new WU()),
        (this.on = !1),
        (this.t = 0),
        (this.hold = !1));
      let i = new N();
      for (let t = n; t && t !== e; t = t.parent) i.add(t.position);
      let a = AU.clone().setX(0);
      this.group.position.copy(a).sub(i);
      let o = t.geometry,
        s = o.attributes.position,
        c = [],
        l = o.index;
      for (let e = 0; e < l.count; e += 3) {
        let t = l.getX(e),
          n = l.getX(e + 1),
          r = l.getX(e + 2);
        if (!(Math.max(s.getY(t), s.getY(n), s.getY(r)) < 0.81))
          for (let e = 0; e <= 6; e++)
            for (let i = 0; i <= 6 - e; i++) {
              let a = e / 6,
                o = i / 6,
                l = 1 - a - o;
              c.push(
                [0, 1, 2].map(
                  (e) => s.getComponent(t, e) * a + s.getComponent(n, e) * o + s.getComponent(r, e) * l,
                ),
              );
            }
      }
      let u = [
          [25, -18, 0.06],
          [36, -18, 0.09],
          [35, -5, 0.16],
          [33, 2, 0.2],
          [32, 3, 0.06],
          [34, 4, 0.68],
          [35, 6, 1],
          [34, 10, 1],
          [32, 12, 1],
          [30, 12.5, 0.9],
          [29, 12, 0.1],
          [28, 9, 0.04],
        ],
        d = new Eo(
          u.map(([e, t]) => new on(e / 1e3, t / 1e3)),
          40,
        ),
        f = Float32Array.from({ length: d.attributes.position.count }, (e, t) => u[t % u.length][2]);
      d.setAttribute(`siliconeTone`, new Zr(f, 1));
      let p = 0.056,
        m = Math.asin(0.029 / p),
        h = new Oo(p, 40, 8, 0, Math.PI * 2, 0, m);
      h.translate(0, 0.011 - p * Math.cos(m), 0);
      let g = new N(-jU.z, 0, jU.x).normalize();
      for (let e of [1, -1]) {
        let t = jU.clone().setX(jU.x * e),
          n = g.clone().setX(g.x * e),
          i = new ir();
        (i.add(new Vi(d, r.frame), new Vi(h, r.lens)),
          (i.scale.x = NU / MU),
          i.quaternion.setFromRotationMatrix(new An().makeBasis(t.clone().cross(n), t, n)),
          (i.position.x = e * AU.x),
          this.group.add(i));
      }
      let _ = (e, t) =>
          AU.clone()
            .addScaledVector(jU, t)
            .addScaledVector(g, e * 0.032),
        v = (e) => Math.atan2(e.x, JU.z - e.z),
        y = _(-1, 0.007),
        b = _(1, 0.005),
        x = GU(c.filter((e) => Math.abs(e[1] - AU.y) <= IU).map((e) => [e[0], e[2]])),
        S = [];
      for (let e = 0; e <= 24; e++) {
        let t = v(y) * (1 - (2 * e) / 24),
          n = [Math.sin(t), -Math.cos(t)],
          r = KU(x, [0, JU.z], n) + IU + 7e-4,
          i = new N(n[0] * r, AU.y, JU.z + n[1] * r);
        ((e === 0 || e === 24) && i.copy(y).setX(e === 0 ? y.x : -y.x), S.push(i.sub(a)));
      }
      let C = new ko(new oo(S), 36, IU, 8),
        w = C.attributes.position,
        T = new Float32Array(w.count);
      for (let e = 0; e < w.count; e++) {
        let t = Math.abs(w.getX(e)) / y.x,
          n = an.smoothstep(t, 0.72, 0.98);
        (w.setY(e, w.getY(e) * (1.25 + n) + 0.007 * (1 - t * t)), (T[e] = 1 - 0.74 * n));
      }
      (C.computeVertexNormals(),
        C.setAttribute(`siliconeTone`, new Zr(T, 1)),
        this.group.add(new Vi(C, r.frame)));
      let E = (e, t, r) => {
          let a = new Vi(e, t);
          return ((a.name = r), (a.frustumCulled = !1), a.position.copy(i).negate(), n.add(a), a);
        },
        D = QU(c),
        O = v(b),
        k = 2 * Math.PI - O,
        A = Array.from({ length: 65 }, (e, t) => O + ((k - O) * t) / 64),
        j = (e) => Math.min(e, A.length - 1 - e),
        ee = (e) => 1 - an.smoothstep(j(e), 2, 3),
        M = (e, t) => {
          let n = 0.0042,
            r = A.map((n, r) => {
              let i = an.smoothstep(j(r), 3, 27) * (e > 0 ? 0.013 : 0.005);
              return AU.y + e * (i + (t ? PU + 0.002 * ee(r) : 0));
            }),
            i = A.map((e, t) => {
              let i = r[t],
                a = D.point(D.elevationAt(e, i, n), e, n);
              return [a.x, a.z];
            });
          i.push([b.x, b.z], [-b.x, b.z]);
          let a = GU(i);
          return A.map((e, t) => {
            let n = r[t];
            if (t === 0 || t === A.length - 1) return new N(t === 0 ? b.x : -b.x, n, b.z);
            let i = [Math.sin(e), -Math.cos(e)],
              o = KU(a, [0, JU.z], i);
            return new N(i[0] * o, n, JU.z + i[1] * o);
          });
        },
        te = [1, -1].map((e) => {
          let t = M(e, e > 0),
            n = M(e, e < 0);
          return t.map((e, t) => ({ top: e, bottom: n[t], lug: ee(t) }));
        });
      ((this.strap = E(qU(te).translate(-a.x, -a.y, -a.z), r.strap, `gogglesStrap`)),
        this.strap.position.copy(this.group.position),
        (this.cap = E($U(D), r.cap, `swimCap`)),
        (this.reveal = r.reveal),
        this.group.traverse((e) => {
          e.isMesh && (e.frustumCulled = !1);
        }),
        n.add(this.group),
        this.apply());
    }
    apply() {
      let e = this.t,
        t = this.on ? 1 + 2.70158 * (e - 1) ** 3 + 1.70158 * (e - 1) ** 2 : e * e;
      (this.group.scale.setScalar(Math.max(t, 0)),
        (this.group.visible = e > 0.001),
        (this.reveal.value = this.on ? 1 - (1 - e) ** 3 : e * e),
        this.strap.scale.setScalar(an.clamp(t, 0, 1)),
        (this.strap.visible = e > 0.001),
        (this.cap.visible = e > 0.001 && ($.swimCap || this.hold)));
    }
    update(e, t) {
      if (this.hold) return;
      let n = $.goggles;
      if (n === `always`) this.on = !0;
      else if (n === `never`) this.on = !1;
      else {
        let e = this.zone.sample(t.position.x, t.position.z);
        !this.on && e > VU ? (this.on = !0) : this.on && e < -0.3 && (this.on = !1);
      }
      ((this.t = Math.min(Math.max(this.t + (this.on ? e / HU : -e / UU), 0), 1)), this.apply());
    }
    get warmVariant() {
      let e = {};
      return {
        label: `goggles`,
        apply: () => {
          ((e.t = this.t), (e.on = this.on), (this.on = !0), (this.t = 1), (this.hold = !0), this.apply());
        },
        restore: () => {
          ((this.on = e.on), (this.t = e.t), (this.hold = !1), this.apply());
        },
      };
    }
  },
  tW = 0.15,
  nW = 0.4,
  rW = 0.5,
  iW = 0.7,
  aW = 0.8,
  oW = `Stand`,
  sW = 0.5,
  cW = 0.06,
  lW = Object.freeze([`L`, `R`]),
  uW = {
    walk: `ground`,
    walkSlow: `ground`,
    run: `ground`,
    runFast: `ground`,
    sprint: `ground`,
    swim: `water`,
    swimIdle: `water`,
    idle: `stand`,
    idle2: `stand`,
    graze: `stand`,
    fly: `air`,
    glide: `air`,
    takeoff: `oneshot`,
    land: `oneshot`,
  },
  dW = { run: 1, runFast: aW, sprint: iW },
  fW = (e, t) => (Object.prototype.hasOwnProperty.call(e, t) ? e[t] : void 0),
  pW = 0.001,
  mW = 0.01,
  hW = 100,
  gW = 0,
  _W = 1,
  vW = 2,
  yW = [`down`, `up`, `flap`];
function bW(e) {
  let t = e - Math.floor(e);
  return t < 1 ? t : 0;
}
function xW(e) {
  return bW(e + 0.5) - 0.5;
}
function SW(e, t, n) {
  return e < t ? e < n && n <= t : e > t && (n > e || n <= t);
}
var CW = (e) => typeof e == `number` && Number.isFinite(e),
  wW = (e) => CW(e) && e > 0,
  TW = (e) => CW(e) && e >= 0 && e <= 1,
  EW = (e, t) => Math.abs(xW(e - t)),
  DW = (e) => {
    let t;
    try {
      t = typeof e == `number` ? String(e) : (JSON.stringify(e) ?? String(e));
    } catch {
      t = `?`;
    }
    return t.length > 80 ? t.slice(0, 77) + `...` : t;
  };
function OW(e) {
  let t = {
    ground: [],
    swim: null,
    swimIdle: null,
    oneshot: Object.create(null),
    classes: Object.create(null),
    warnings: [],
  };
  if (!e || typeof e[Symbol.iterator] != `function`) return (t.warnings.push(`duckGait: no clip list`), t);
  for (let n of e) {
    let e = n && n.userData && typeof n.userData == `object` ? n.userData.duckGait : void 0;
    if (e === void 0) continue;
    let r = n && typeof n.name == `string` && n.name ? n.name : `(unnamed)`,
      i = (e) => t.warnings.push(`duckGait: clip ${r}: ${e}`),
      a = (e) => i(`ignored (${e})`);
    if (!e || typeof e != `object` || Array.isArray(e)) {
      a(`extras are not an object`);
      continue;
    }
    if (e.version !== 1) {
      a(`version ${DW(e.version)}, this runtime reads 1`);
      continue;
    }
    let o = n.duration;
    if (!wW(o)) {
      a(`clip duration ${DW(o)}`);
      continue;
    }
    let s = typeof e.kind == `string` && e.kind ? e.kind : null;
    if (!s) {
      a(`kind ${DW(e.kind)}`);
      continue;
    }
    let c = fW(uW, s);
    if (!c) {
      let t = e.contacts;
      if (e.cycle === !0 && t && Array.isArray(t.L) && t.L.length && Array.isArray(t.R) && t.R.length)
        c = `ground`;
      else {
        a(`unknown kind ${DW(s)}`);
        continue;
      }
    }
    let l = null;
    if (
      ((l =
        c === `ground`
          ? AW(r, s, o, e, i)
          : c === `water`
            ? jW(r, s, o, e, i)
            : c === `oneshot`
              ? MW(s, o, e, i)
              : e.period !== void 0 && !(CW(e.period) && Math.abs(e.period - o) <= pW)
                ? `period ${DW(e.period)} is not the clip duration ${o}`
                : !0),
      typeof l == `string`)
    ) {
      a(l);
      continue;
    }
    if (((t.classes[r] = { kind: s, cls: c, cycle: e.cycle === !0 }), c === `ground`)) t.ground.push(l);
    else if (c === `water`) {
      let e = s === `swimIdle` ? `swimIdle` : `swim`;
      t[e] ? i(`second ${s} clip ignored (${t[e].name} is used)`) : (t[e] = l);
    } else c === `oneshot` && (t.oneshot[r] = l);
  }
  return t;
}
