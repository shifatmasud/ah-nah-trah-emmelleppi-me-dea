    v = ZI(() => {
      let e = c.element(NL),
        t = l.element(NL);
      H(e.w.greaterThan(0), () => {
        let r = t.w.greaterThan(0.5),
          i = t.xyz.toVar();
        i.y.subAssign(a.dt.mul(K(r, U(3.5), U(9.81))));
        let c = n.at(e.xz);
        i.subAssign(i.sub(Z(c.x, 0, c.y)).mul(a.dt.mul(K(r, U(2.5), U(0.35)))));
        let l = e.xyz.add(i.mul(a.dt)).toVar(),
          d = e.w.sub(a.dt).toVar(),
          f = U(0).toVar();
        H(r, () => {
          f.assign(m(l.xz));
        }).Else(() => {
          f.assign(o.comp.sample(p(l.xz)).level(0).x);
        });
        let h = l.y.lessThan(f).and(i.y.lessThan(0)),
          g = W(l.x.abs(), l.z.abs()).greaterThan(s / 2 - 0.1);
        (H(h.or(g), () => {
          d.assign(0);
        }),
          H(h.and(r.not()).and(g.not()).and(a.foamImpact.greaterThan(0)), () => {
            let e = TR(_L(p(l.xz).mul(LR.N), 0, LR.N - 1)),
              t = G(0.3, 1, u.element(NL).y);
            iL(o.foamSplat.element(e.y.mul(LR.N).add(e.x)), J(W(t.mul(t).mul(t).mul(64).round(), 1)));
          }),
          e.assign(Q(l, d)),
          t.assign(Q(i, t.w)));
      });
    })()
      .compute(OX)
      .setName(`particlesUpdate`),
    y = c.toAttribute(),
    b = l.toAttribute(),
    x = u.toAttribute(),
    S = DR(X(), `vPCorner`),
    C = DR(U(), `vPLife`),
    w = DR(Z(), `vPWorld`),
    T = DR(U(), `vPSand`),
    E = DR(U(), `vPSun`).setInterpolation(`flat`),
    D = new Zy();
  ((D.name = `particles`),
    (D.transparent = !0),
    (D.depthWrite = !1),
    (D.side = 2),
    (D.forceSinglePass = !0),
    (D.vertexNode = ZI(() => {
      let e = Q(0, 0, 2, 1).toVar();
      return (
        H(y.w.greaterThan(0), () => {
          let t = $L.xy,
            n = sR(y.w.div(W(x.x, 0.001))),
            r = hL.mul(Q(y.xyz, 1)),
            a = hL.mul(Q(b.xyz, 0)).xy,
            o = zL(a),
            s = K(o.greaterThan(0.05), a.div(o), X(0, 1)),
            c = X(s.y, s.x.negate()),
            l = b.w.greaterThan(0.5),
            u = K(l, G(0.006, 0.015, x.y), G(0.03, 0.1, x.y).mul(n.mul(0.4).add(0.6)).mul(f.dropSize)),
            d = HL(o.mul(0.035).div(u).add(1), 6),
            p = c.mul(t.x.mul(u)).add(s.mul(t.y.mul(u).mul(d)));
          (S.assign(t),
            C.assign(n),
            T.assign(K(l, U(1), U(0))),
            w.assign(y.xyz),
            E.assign(1),
            i &&
              H(f.shadow.greaterThan(0), () => {
                E.assign(i.terrainVolume(y.xyz).mul(i.clouds(y.xz, y.y)));
              }),
            e.assign(pL.mul(Q(r.xy.add(p), r.z, 1))));
        }),
        e
      );
    })()),
    (D.fragmentNode = ZI(() => {
      let e = CL(S, S).mul(4),
        n = XL(w.sub(fL)),
        r = U(1).add(nR(sR(CL(n, a.sunDir)), 6).mul(3)),
        i = t.sunRadiance().mul(E),
        o = G(
          i.mul(r.mul(0.35)).add(t.skyUp()).mul(Z(f.dropColor)).mul(0.9),
          i.mul(0.45).add(t.skyUp()).mul(Z(f.sandColor)),
          T,
        ),
        s = U(1).sub(E.oneMinus().mul(T.oneMinus()).mul(0.6));
      return Q(
        o,
        nR(sR(U(1).sub(e)), 2)
          .mul(q(0, 0.25, C))
          .mul(G(0.8, 0.55, T))
          .mul(s),
      );
    })()));
  let O = new pi();
  O.setAttribute(`position`, new ti([0, 1, 0, -Math.sqrt(3) / 2, -0.5, 0, Math.sqrt(3) / 2, -0.5, 0], 3));
  let k = new Vi(O, D);
  ((k.count = OX), (k.frustumCulled = !1), (k.renderOrder = 3));
  let A = 0,
    j = 0,
    ee = 0,
    M = 0,
    te = (e, t) => Math.min(Math.floor(e), t),
    ne = [_, v],
    re = [],
    ie = 0,
    ae = 0,
    oe = Array.from({ length: MX }, () => ({ x: 0, y: 0, z: 0, dx: 0, dz: 0, v: 0, type: 0, n: 0 })).slice();
  function se(e, t, n, r, i, a, o, s) {
    if (((s = Math.round(s * nU.spray)), s <= 0)) return;
    let c = oe.pop();
    if (!c) {
      let e = 0;
      for (let t = 1; t < re.length; t++) re[t].n < re[e].n && (e = t);
      if (re[e].n >= s) return;
      c = re.splice(e, 1)[0];
    }
    ((c.x = e),
      (c.y = t),
      (c.z = n),
      (c.dx = r),
      (c.dz = i),
      (c.v = a),
      (c.type = o),
      (c.n = Math.min(s, jX)),
      re.push(c));
  }
  return {
    mesh: k,
    prepare(e, t, n = null) {
      let r = t.water.eta,
        i = t.position.y,
        a = t.capsule.w + (t.radius ?? 0),
        o = i < r && a > r,
        s = t.relVelocity.length(),
        c = 0;
      (A > j && i <= r && t.velocity.y < -1.2 && (c = Math.min(-t.velocity.y / 4, 2)), (A = i), (j = r));
      let l = t.body?.flight,
        u = (l ? l.phase !== `land` && t.swimming : t.afloat) ? 0 : s * s * 150 * e;
      o ? (ee += (u + c * 600) * $.sprayCharacter * nU.spray) : (ee = 0);
      let d = te(ee, kX / 2);
      ((ee = Math.min(ee - d, 1)), (f.charCount.value = d));
      let p = t.shake ?? 0;
      M = p > 0 ? M + p * 1800 * $.sprayCharacter * nU.spray * Math.min(e, 1 / 30) : 0;
      let m = te(M, 400);
      ((M = Math.min(M - m, 1)), (f.shakeCount.value = m));
      let h = Math.min(Math.max(($.windSpeed - 3) / 6, 0), 1.5);
      ((f.sandCount.value = Math.round(500 * $.sandBlow * nU.sandBlow * h * Math.min(e * 60, 2))),
        n && f.sandCenter.value.set(n.x, n.z),
        (f.splash.value = c),
        (f.charWaterY.value = r),
        (f.waveCandidates.value = Math.max(
          0,
          Math.min(
            kX - f.charCount.value - f.shakeCount.value - f.sandCount.value,
            Math.round(2500 * nU.spray * Math.min(e * 60, 2)),
          ),
        )));
      let g = 0,
        _ = 0;
      for (; re.length && _ < AX && g + re[0].n <= jX;) {
        let e = re.shift();
        ((g += e.n),
          f.burstA[_].value.set(e.x, e.y, e.z, g),
          f.burstB[_].value.set(e.dx, e.dz, e.v, e.type),
          oe.push(e),
          _++);
      }
      for (let e = _; e < AX; e++) f.burstA[e].value.w = g;
      return ((f.burstCount.value = g), ne);
    },
    splashes(e, t) {
      let n = $.splashCrown,
        r = e.water.eta,
        i = e.position.y,
        a = e.velocity.y,
        o = ie > ae && i <= r && a < -1.2 && e.swimming;
      if (((ie = i), (ae = r), !(n > 0))) return;
      let s = e.relVelocity;
      o &&
        se(
          e.position.x,
          r,
          e.position.z,
          0,
          0,
          1 + 0.3 * Math.min(-a, 4),
          NX.crown,
          n * (20 + 30 * Math.min(-a / 3, 1)),
        );
      for (let r of e.soundEvents)
        if (r.type === `step` || r.type === `lift`) {
          let e = t(r.x, r.z),
            i = DX(0.008, 0.03, e.d) * (1 - DX(0.1, 0.22, e.d));
          if (i < 0.05) continue;
          r.type === `step`
            ? se(r.x, e.y, r.z, s.x * 0.3, s.y * 0.3, 0.6 + 0.8 * r.run, NX.crown, n * (10 + 18 * r.run) * i)
            : r.run >= 0.5 &&
              se(r.x, e.y, r.z, -r.dx, -r.dz, 0.9 + 1 * r.run, NX.fling, n * (4 + 10 * r.run) * i);
        } else if (r.type === `land` && !r.water) {
          let e = t(r.x, r.z),
            i = DX(0.008, 0.03, e.d) * (1 - DX(0.1, 0.3, e.d));
          if (i < 0.05) continue;
          let a = Math.max(r.speed, 0);
          se(r.x, e.y, r.z, 0, 0, 1 + 0.3 * Math.min(a, 4), NX.crown, n * (20 + 30 * Math.min(a / 3, 1)) * i);
        }
    },
    burst: se,
    clearBursts() {
      for (; re.length;) oe.push(re.pop());
      f.burstCount.value = 0;
    },
    uniforms: f,
  };
}
var LX = 0.8,
  RX = 0.35,
  zX = 0.15,
  BX = 1.6,
  VX = 0.8,
  HX = 4,
  UX = 8,
  WX = 0.25,
  GX = 0.6,
  KX = 1.6,
  qX = 8 * Math.tan(Math.PI / 8);
function JX(e) {
  return function () {
    ((e |= 0), (e = (e + 1831565813) | 0));
    let t = Math.imul(e ^ (e >>> 15), 1 | e);
    return ((t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t), ((t ^ (t >>> 14)) >>> 0) / 4294967296);
  };
}
var YX = (e, t, n) => {
  let r = Math.min(Math.max((n - e) / (t - e), 0), 1);
  return r * r * (3 - 2 * r);
};
function XX({ ocean2d: e, windAt: t }) {
  let n = {},
    r = {
      x: 0,
      y: 0,
      copy(e) {
        return ((this.x = e.x), (this.y = e.y), this);
      },
      multiplyScalar(e) {
        return ((this.x *= e), (this.y *= e), this);
      },
    },
    i = JX(1),
    a = -1 / 0,
    o = 0,
    s = [],
    c = 0,
    l = (e) => e.a0 * Math.max(1 - e.age / e.life, 0) ** 1.5;
  function u(e, t, n, r, a) {
    let o = YX(zX, 0.4, n);
    for (let t of s) if (t.age < VX && Math.hypot(t.x0 - e.x, t.z0 - e.z) < BX) return;
    let u = 0.5 + 0.5 * o,
      d = i(),
      f = i(),
      p = i(),
      m = i(),
      h = i(),
      g = i(),
      _ = s.length;
    if (_ >= 48) {
      let e = 0;
      for (let t = 1; t < s.length; t++) l(s[t]) < l(s[e]) && (e = t);
      if (l(s[e]) >= u) return;
      _ = e;
    }
    let v = (d - 0.5) * 0.8,
      y = NR.seaLevel + t + 0.09 + 0.12 * f,
      b = e.x + r * 0.3 - a * v,
      x = e.z + a * 0.3 + r * v,
      S = 0.6 + 0.6 * o;
    ((s[_] = {
      x: b,
      y,
      z: x,
      x0: e.x,
      z0: e.z,
      floor: y - 0.05,
      vx: r * S,
      vy: 0.08,
      vz: a * S,
      age: 0,
      life: 1.65 + 1.1 * p,
      r0: 0.24 + 0.14 * m,
      r1: 0.8 + 0.34 * h,
      r: 0,
      a0: u,
      seed: g,
      edge: 1,
      cap: -1,
      wet: 1,
    }),
      c++);
  }
  function d(i) {
    let a = 1 - Math.exp(-i),
      o = Math.exp(-i / 1.5),
      c = 1 - Math.exp(-i / 0.3),
      l = NR.L / 2;
    for (let u = s.length - 1; u >= 0; u--) {
      let d = s[u];
      ((d.age += i), e.sampleCPU(d.x, d.z, n));
      let f = n.eta + n.depth;
      ((d.wet += (YX(0.02, 0.15, f) - d.wet) * c),
        f < 0.02 && (d.age += i),
        t(d.x, d.z, r),
        (d.vx += (r.x * 0.6 - d.vx) * a),
        (d.vz += (r.y * 0.6 - d.vz) * a),
        (d.vy *= o),
        (d.x += d.vx * i),
        (d.y += d.vy * i),
        (d.z += d.vz * i),
        (d.r = d.r1 - (d.r1 - d.r0) * Math.exp(-d.age / 1.2)),
        (d.y = Math.max(d.y, d.floor + 0.1 * d.r)),
        Math.max(Math.abs(d.x), Math.abs(d.z)) > l - 0.5 * d.r && (d.edge -= i / 0.3),
        (d.age >= d.life || d.edge <= 0) && s.splice(u, 1));
    }
  }
  let f = [],
    p = [],
    m = { alive: 0, drawn: 0, cover: 0, coverKept: 0, coverRaw: 0, evals: 0, births: 0 };
  function h(e, t, n) {
    ((f.length = 0), (p.length = 0));
    let r = 0;
    for (let t of s) {
      let n = t.x - e.x,
        i = t.y - e.y,
        a = t.z - e.z,
        o = n * e.F[0] + i * e.F[1] + a * e.F[2],
        s = n * e.R[0] + i * e.R[1] + a * e.R[2],
        c = n * e.U[0] + i * e.U[1] + a * e.U[2];
      if (
        ((t.vis = 0),
        o < -t.r ||
          Math.abs(s) > o * e.tx + t.r * Math.hypot(1, e.tx) ||
          Math.abs(c) > o * e.ty + t.r * Math.hypot(1, e.ty) ||
          o <= 0.05)
      )
        continue;
      let l = Math.hypot(n, i, a),
        u = YX(GX * t.r, KX * t.r, l),
        d = YX(0, 0.25, t.age) * Math.max(1 - t.age / t.life, 0) ** 1.5 * Math.max(t.edge, 0) * t.wet,
        p = t.a0 * d * u;
      if (p < 0.003) continue;
      let m = (t.r * e.f) / o,
        h = (s * e.f) / o,
        g = (c * e.f) / o,
        _ = RX + (0.65 * Math.abs(i)) / Math.max(l, 1e-6),
        v = Math.max(Math.min(h + m, e.W / 2) - Math.max(h - m, -e.W / 2), 0),
        y = Math.max(Math.min(g + m * _, e.H / 2) - Math.max(g - m * _, -e.H / 2), 0);
      ((t.area = Math.min(qX * m * m * _, v * y)),
        (t.alpha = p),
        (t.depth = o),
        (t.vis = 1),
        (r += t.area),
        f.push(t));
    }
    f.sort((e, t) => e.area - t.area);
    let i = LX * e.W * e.H,
      a = 0,
      o = 0;
    for (let e of f) {
      let n = a + e.area <= i;
      n && (a += e.area);
      let r = +!!n;
      ((e.cap =
        e.cap < 0 || !(t > 0) ? r : r > e.cap ? Math.min(e.cap + HX * t, 1) : Math.max(e.cap - UX * t, 0)),
        !(e.cap * e.alpha < 0.002) && ((o += e.area), p.push(e)));
    }
    p.sort((e, t) => t.depth - e.depth);
    for (let e = 0; e < p.length; e++) {
      let t = p[e],
        r = e * 8;
      ((n[r] = t.x),
        (n[r + 1] = t.y),
        (n[r + 2] = t.z),
        (n[r + 3] = t.r),
        (n[r + 4] = t.alpha * t.cap),
        (n[r + 5] = t.age / t.life),
        (n[r + 6] = t.seed),
        (n[r + 7] = t.depth));
    }
    return (
      (m.alive = s.length),
      (m.drawn = p.length),
      (m.cover = o / (e.W * e.H)),
      (m.coverKept = a / (e.W * e.H)),
      (m.coverRaw = r / (e.W * e.H)),
      p.length
    );
  }
  function g() {
    let { grid: t, breakers: n, sampleTime: r } = e;
    if (!(r - a < 0.099999 || !Number.isFinite(r))) {
      ((a = r), (o += n.length));
      for (let e of n) {
        let n = e.offset,
          r = t[n + 3],
          i = t[n];
        if (r < 0.55 || i <= 0.04 || i - e.bed < 0.08) continue;
        let a = t[n + 1],
          o = t[n + 2],
          s = Math.hypot(a, o);
        if (s < 0.45) continue;
        let c = Math.min(0.42, Math.max(i * 1.35, r * 0.26));
        c >= zX && u(e, i, c, a / s, o / s);
      }
    }
  }
  return {
    update(e) {
      !(e > 0) || e > WX || ($.mistOpacity > 0 && g(), d(e), (m.evals = o), (m.births = c));
    },
    prepareDraw: h,
    reset(e = 1) {
      ((i = JX(e)), (s.length = 0), (a = -1 / 0), (c = 0), (o = 0));
    },
    points: () => e.breakers,
    sprites: s,
    stats: m,
  };
}
var ZX = 0.95,
  QX = 0.75,
  $X = 0.5,
  eZ = 0.75,
  tZ = 0.35;
function nZ(e, t, n, r, i, a) {
  let { U: o, T: s } = e,
    c = XX({ windAt: (e, t, n) => i.atCPU(e, t, n), ocean2d: a }),
    l = new aa(new Float32Array(192), 4),
    u = new aa(new Float32Array(192), 4);
  (l.setUsage(pt), u.setUsage(pt));
  let d = FL(l),
    f = FL(u),
    p = new Float32Array(384),
    m = DR(X(), `vMistCorner`),
    h = DR(Z(), `vMistWorld`),
    g = DR(U(), `vMistSun`),
    _ = DR(U(), `vMistOpacity`),
    v = DR(X(), `vMistAge`),
    y = DR(X(), `vMistZR`),
    b = new Zy();
  ((b.name = `mist`),
    (b.transparent = !0),
    (b.depthWrite = !1),
    (b.side = 2),
    (b.forceSinglePass = !0),
    (b.blending = 5),
    (b.blendEquation = 100),
    (b.blendSrc = 201),
    (b.blendDst = 205),
    (b.blendSrcAlpha = 201),
    (b.blendDstAlpha = 205),
    (b.vertexNode = ZI(() => {
      let e = d.xyz,
        t = d.w,
        r = hL.mul(Q(e, 1)),
        i = XL(e.sub(fL)),
        a = $L.xy,
        o = a.mul(X(t, t.mul(G(RX, 1, eL(i.y))))),
        s = gL.element(0).xyz,
        c = gL.element(1).xyz;
      return (
        h.assign(e.add(s.mul(o.x)).add(c.mul(o.y))),
        m.assign(a),
        g.assign(n.terrainVolume(e).mul(n.clouds(e.xz, e.y))),
        _.assign(f.x),
        v.assign(f.zy),
        y.assign(X(r.z.negate(), t)),
        pL.mul(Q(r.xy.add(o), r.z, 1))
      );
    })()));
  let x = yR(r.refractionDepth);
  b.fragmentNode = ZI(() => {
    let e = sR(U(1).sub(CL(m, m))),
      n = v.x,
      r = v.y,
      i = s.pattern.sample(
        m
          .mul(0.45)
          .add(X(n.mul(7.3), n.mul(3.1)))
          .add(X(r.mul(0.12), r.mul(0.05))),
      ).x,
      a = s.pattern.sample(
        m
          .mul(1.1)
          .add(X(n.mul(2.3).add(0.37), n.mul(5.9)))
          .sub(X(r.mul(0.07), r.mul(0.15))),
      ).x,
      c = sR(i.mul(0.6).add(a.mul(0.4)).sub(0.3).mul(2.5)),
      l = e.mul(e.sqrt()).mul(G(tZ, 1, c)),
      u = sR(ZL(x.sample(uR).level(0), dL, uL).negate().sub(y.x).div(y.y.mul(0.35))),
      d = s.comp.sample(h.xz.div(NR.L).add(0.5)).level(0).x,
      f = q(NR.L / 2, NR.L / 2 - 0.6, W(eL(h.x), eL(h.z))),
      p = l
        .mul(_)
        .mul(o.mistOpacity)
        .mul(u)
        .mul(q(0, 0.25, h.y.sub(d)))
        .mul(f),
      b = HL(vH(CL(XL(h.sub(fL)), o.sunDir), QX, 0, $X).mul(0.25), yH);
    return Q(t.sunRadiance().mul(g.mul(b)).add(t.skyUp().mul(eZ)).mul(ZX).mul(p), p);
  })();
  let S = 1 / Math.cos(Math.PI / 8),
    C = [0, 0, 0],
    w = [];
  for (let e = 0; e < 8; e++) {
    let t = ((e + 0.5) * Math.PI) / 4;
    (C.push(Math.cos(t) * S, Math.sin(t) * S, 0), w.push(0, 1 + e, 1 + ((e + 1) % 8)));
  }
  let T = new pi();
  (T.setAttribute(`position`, new ti(C, 3)), T.setIndex(w));
  let E = new Vi(T, b);
  ((E.name = `mist`), (E.count = 1), (E.frustumCulled = !1), (E.renderOrder = 2.5));
  let D = { x: 0, y: 0, z: 0, F: [0, 0, -1], R: [1, 0, 0], U: [0, 1, 0], f: 1, W: 1, H: 1, tx: 1, ty: 1 },
    O = new An().elements;
  return {
    mesh: E,
    sim: c,
    update(e, t) {
      c.update(e, t);
    },
    prepare(e, t, n) {
      e.updateMatrixWorld();
      let r = e.matrixWorld.elements;
      for (let e = 0; e < 16; e++) O[e] = r[e];
      ((D.x = O[12]),
        (D.y = O[13]),
        (D.z = O[14]),
        (D.R[0] = O[0]),
        (D.R[1] = O[1]),
        (D.R[2] = O[2]),
        (D.U[0] = O[4]),
        (D.U[1] = O[5]),
        (D.U[2] = O[6]),
        (D.F[0] = -O[8]),
        (D.F[1] = -O[9]),
        (D.F[2] = -O[10]),
        (D.W = Math.max(t.x, 1)),
        (D.H = Math.max(t.y, 1)),
        (D.f = 0.5 * D.H * e.projectionMatrix.elements[5]),
        (D.tx = D.W / (2 * D.f)),
        (D.ty = D.H / (2 * D.f)));
      let i = c.prepareDraw(D, n, p),
        a = l.array,
        o = u.array;
      for (let e = 0; e < i; e++) {
        let t = e * 8,
          n = e * 4;
        ((a[n] = p[t]),
          (a[n + 1] = p[t + 1]),
          (a[n + 2] = p[t + 2]),
          (a[n + 3] = p[t + 3]),
          (o[n] = p[t + 4]),
          (o[n + 1] = p[t + 5]),
          (o[n + 2] = p[t + 6]),
          (o[n + 3] = p[t + 7]));
      }
      (i === 0 && (a.fill(0, 0, 4), o.fill(0, 0, 4)),
        (E.count = Math.max(i, 1)),
        (l.needsUpdate = !0),
        (u.needsUpdate = !0));
    },
    setOn(e) {
      (e || E.visible) &&
        ((E.visible = e), c.reset(), e || ((E.count = 1), l.array.fill(0, 0, 4), (l.needsUpdate = !0)));
    },
    reset() {
      c.reset();
    },
    stats: c.stats,
  };
}
function rZ(e) {
  let t = [],
    n = e.segments.map(([e, t, n, r, i]) => ({
      x: e,
      z: t,
      nx: n,
      nz: r,
      exposure: i,
      eta: 0,
      last: -1 / 0,
      armed: !0,
    })),
    r = -1 / 0;
  function i() {
    ((t.length = 0), (r = -1 / 0));
    for (let e of n) ((e.last = -1 / 0), (e.armed = !0));
  }
  function a() {
    t.length = 0;
    let { sampleTime: i, rocks: a } = e,
      o = i - r;
    if (!(o > 0)) return t;
    r = i;
    for (let e = 0; e < n.length; ++e) {
      let r = n[e],
        s = e * 4,
        c = a[s],
        l = a[s + 3],
        u = -(a[s + 1] * r.nx + a[s + 2] * r.nz),
        d = (c - r.eta) / o;
      if (
        ((r.eta = c),
        (u < 0.02 || l < 0.025 || d < -0.06) && (r.armed = !0),
        o > 0.25 ||
          !r.armed ||
          i - r.last < 1.2 ||
          $.sprayRock <= 0 ||
          l < 0.04 ||
          c < 0.015 ||
          d < 0.035 ||
          (u < 0.14 && !(c > 0.1 && d > 0.12 && u > 0.035)))
      )
        continue;
      let f = Math.min(0.4, 0.8 * c + 0.24 * u + 0.16 * d) * (0.45 + 0.55 * r.exposure);
      f < 0.12 ||
        ((r.last = i),
        (r.armed = !1),
        t.push({
          x: r.x,
          y: c,
          z: r.z,
          nx: r.nx,
          nz: r.nz,
          n: Math.round(34 * (f / 0.3) ** 2),
          v: Math.sqrt(39.24 * $.sprayRock * f),
        }));
    }
    return t;
  }
  return { update: a, reset: i };
}
var iZ = {
    N: 128,
    dx: 0.08,
    g: 9.81,
    sig: 0.074 / 1e3,
    gamma0: 0.25,
    nu: 0.0015,
    sponge: 13,
    hullA: 0.3,
    hullC: 0.19,
    hullEps: 0.12,
    d0: 0.02,
    srcR: 0.6,
    back: 0.25,
    vTau: 0.5,
    vFull: 1,
    vMin: 0.05,
    onTau: 0.2,
    dTau: 1,
    dMin: 0.3,
    dMax: 2,
    onD0: 0.3,
    onD1: 0.5,
    alive: 12,
    fade0: 10,
    teleport: 0.5,
    mask0: 0.05,
    mask1: 0.15,
    maskRate: 8,
    kickTau: 0.1,
    kickK: 3,
    bobA: 0.25,
    bobF1: 1.3,
    bobF2: 2.1,
    bobV0: 0.2,
    bobV1: 0.6,
  },
  aZ = (e, t, n) => {
    let r = Math.min(Math.max((n - e) / (t - e), 0), 1);
    return r * r * (3 - 2 * r);
  },
  oZ = (e) => Number.isFinite(e.x + e.z + e.facing + e.vx + e.vz + (e.scale ?? 1) + (e.kick ?? 0));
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
function lZ(e, t, n = {}) {
  let { U: r, T: i } = e,
    a = { ...iZ },
    { N: o, dx: s } = a,
    c = o / 2,
    l = Math.log2(o),
    u = o - 1,
    d = n.name ?? `wake`,
    f = PL(o * o, `vec4`),
    p = PL(o * o, `vec2`),
    m = new Float32Array(o);
  for (let e = 0; e < o / 2; e++)
    ((m[2 * e] = Math.cos((-2 * Math.PI * e) / o)), (m[2 * e + 1] = Math.sin((-2 * Math.PI * e) / o)));
  let h = cZ(m, 2, `vec2`).toReadOnly(),
    g = new Uint32Array(o);
  for (let e = 0; e < o; e++) {
    let t = 0;
    for (let n = 0; n < l; n++) t |= ((e >> n) & 1) << (l - 1 - n);
    g[e] = t;
  }
  let _ = cZ(g, 1, `uint`).toReadOnly(),
    v = {
      dt: Y(1 / 60),
      D: Y(2),
      clear: Y(1),
      mask: Y(n.mask === !1 ? 0 : 1),
      win: Y(new En()),
      mid: Y(new En(0, -1e4, 0, 1)),
      end: Y(new En(0, -1e4, 0, 1)),
      hull: Y(new En(iZ.hullA, iZ.hullC, iZ.hullEps, iZ.srcR)),
      amp: Y(new on()),
      drift: Y(new on()),
    },
    y = (e, t) => {
      let n = e.x.mul(t.x).add(e.y.mul(t.y)),
        r = e.y.mul(t.x).sub(e.x.mul(t.y)),
        i = v.hull.x,
        a = v.hull.y,
        o = W(X(n.div(i), r.div(a)).length(), 1e-4);
      return { f: U(1).div(wL(o.sub(1).div(v.hull.z)).add(1)), a: n, c: r, rn: o };
    },
    b = (e) => {
      let t = oR(e.mul(2 / Math.PI)).toVar(),
        n = e.sub(t.mul(Math.PI / 2)).toVar(),
        r = n.mul(n).toVar(),
        i = n
          .mul(r.mul(r.mul(r.mul(r.mul(1 / 362880).sub(1 / 5040)).add(1 / 120)).sub(1 / 6)).add(1))
          .toVar(),
        a = r
          .mul(r.mul(r.mul(r.mul(1 / 40320).sub(1 / 720)).add(1 / 24)).sub(0.5))
          .add(1)
          .toVar(),
        o = IL(t).bitAnd(IL(3)).toVar();
      return {
        sn: K(o.equal(IL(0)), i, K(o.equal(IL(1)), a, K(o.equal(IL(2)), i.negate(), a.negate()))),
        cs: K(o.equal(IL(0)), a, K(o.equal(IL(1)), i.negate(), K(o.equal(IL(2)), a.negate(), i))),
      };
    },
    x = (e, t) => X(e.x.mul(t.x).sub(e.y.mul(t.y)), e.x.mul(t.y).add(e.y.mul(t.x))),
    S = (e, t) => Q(x(e.xy, t), x(e.zw, t)),
    C = (e, t, n, r, i) => {
      let a = 1 << r,
        s = t.bitAnd(J(a - 1)),
        c = t
          .shiftRight(J(r))
          .shiftLeft(J(r + 1))
          .add(s),
        l = h.element(s.mul(J(o / (2 * a)))),
        u = (i ? X(l.x, l.y.negate()) : l).toVar();
      for (let t of n) {
        let n = c.add(J(t)).toVar(),
          r = n.add(J(a)).toVar(),
          o = e.element(n).toVar(),
          s = e.element(r).toVar();
        if (i) {
          let t = S(s, u).toVar();
          (e.element(n).assign(o.add(t)), e.element(r).assign(o.sub(t)));
        } else (e.element(n).assign(o.add(s)), e.element(r).assign(S(o.sub(s), u)));
      }
      jR();
    },
    w = (e, t, n) => {
      for (let r = l - 1; r >= 0; r--) C(e, t, n, r, !1);
    },
    T = (e, t, n) => {
      for (let r = 0; r < l; r++) C(e, t, n, r, !0);
    },
    E = (e, t) => {
      let n = e.sub(t).bitAnd(IL(u)).toVar();
      return { w: t.add(n), m: n };
    },
    D = ZI(() => {
      let e = AR(`vec4`, o),
        n = BL.x,
        l = MR.x,
        d = IL(l),
        p = IL(v.win.x),
        m = IL(v.win.y),
        h = IL(v.win.z),
        g = IL(v.win.w),
        _ = E(d, m),
        b = E(d, g),
        x = U(_.w).add(0.5).mul(s).toVar(),
        S = U(_.m),
        C = HL(S, U(u).sub(S)).toVar(),
        T = K(_.w.equal(b.w), U(1), U(0)).mul(U(1).sub(v.clear)).toVar(),
        D = l.mul(J(o));
      for (let o of [0, c]) {
        let c = n.add(J(o)),
          l = E(IL(c), p),
          d = E(IL(c), h),
          m = U(l.m),
          g = U(l.w).add(0.5).mul(s).toVar(),
          _ = K(l.w.equal(d.w), T, U(0)).toVar(),
          b = HL(C, HL(m, U(u).sub(m))),
          S = U(1).sub(b.div(a.sponge));
        (_.mulAssign(K(b.lessThan(a.sponge), wL(S.mul(S).mul(v.dt).mul(-25)), U(1))),
          H(v.mask.greaterThan(0), () => {
            let e = t.decodeDepth(i.bakeInfo.sample(X(g, x).add(v.drift).div(r.L).add(0.5)).level(0).x),
              n = wL(v.dt.mul(-a.maskRate).mul(U(1).sub(q(a.mask0, a.mask1, e))));
            _.mulAssign(K(e.greaterThan(0), n, U(0)));
          }));
        let w = U(0).toVar(),
          O = X(g.sub(v.mid.x), x.sub(v.mid.y)).toVar();
        (H(O.dot(O).lessThan(v.hull.w.mul(v.hull.w)), () => {
          w.assign(v.amp.x.mul(y(O, v.mid.zw).f));
        }),
          e.element(c).assign(Q(K(_.greaterThan(0), f.element(D.add(c)).xy.mul(_), X(0)), w, 0)));
      }
      (jR(), w(e, n, [0]));
      for (let t of [0, c]) {
        let r = n.add(J(t));
        f.element(D.add(r)).assign(e.element(r));
      }
    })()
      .compute(o * c, [c, 1, 1])
      .setName(`${d}Rows`),
    O = (2 * Math.PI) / (o * s),
    k = [
      D,
      ZI(() => {
        let e = AR(`vec4`, 2 * o),
          t = BL.x,
          n = MR.x,
          r = n.equal(J(0)),
          i = K(r, J(c), J(o).sub(n)),
          s = [n, i],
          l = [_.element(n).toVar(), _.element(i).toVar()];
        for (let n = 0; n < 2; n++)
          for (let r of [0, c]) {
            let i = t.add(J(r));
            e.element(i.add(J(n * o))).assign(f.element(i.mul(J(o)).add(l[n])));
          }
        (jR(), w(e, t, [0, o]));
        let d = [],
          p = (e) => K(e.lessThan(c), e, e.sub(o)).mul(O),
          m = [U(n), K(r, U(c), U(o).sub(U(n)))];
        for (let n = 0; n < 2; n++)
          for (let i of [0, c]) {
            let l = t.add(J(i)),
              f = _.element(l).toVar(),
              h = _.element(J(o).sub(f).bitAnd(J(u))).toVar(),
              g = n === 0 ? K(r, J(0), J(o)) : K(r, J(o), J(0)),
              y = e.element(l.add(J(n * o))).toVar(),
              x = e.element(h.add(g)).toVar(),
              S = p(m[n]).toVar(),
              C = p(U(f)).toVar(),
              w = S.mul(S).add(C.mul(C)),
              T = pR(w),
              E = X(y.x.add(x.x), y.y.sub(x.y)).mul(0.5).toVar(),
              D = X(y.y.add(x.y), x.x.sub(y.x)).mul(0.5).toVar(),
              O = y.zw,
              k = T.mul(vR(HL(T.mul(v.D), 10))).toVar(),
              A = w.mul(a.sig).add(a.g).toVar(),
              j = pR(k.mul(A)).toVar(),
              ee = w.mul(a.nu).add(a.gamma0).toVar(),
              M = b(j.mul(v.dt)),
              te = wL(ee.mul(v.dt).negate()),
              ne = M.cs.toVar(),
              re = M.sn.toVar(),
              ie = j.greaterThan(1e-6),
              ae = K(ie, k.div(W(j, 1e-6)).mul(re), k.mul(v.dt)),
              oe = K(ie, A.div(W(j, 1e-6)).mul(re), A.mul(v.dt)),
              se = ee.mul(ee).add(k.mul(A)),
              ce = O.mul(k.div(se).negate()).toVar(),
              le = O.mul(ee.div(se).negate()).toVar(),
              ue = E.sub(ce),
              de = D.sub(le),
              fe = K(w.greaterThan(0), U(1 / (o * o)), U(0)),
              pe = ce
                .add(ue.mul(ne).add(de.mul(ae)).mul(te))
                .mul(fe)
                .toVar(),
              me = le
                .add(de.mul(ne).sub(ue.mul(oe)).mul(te))
                .mul(fe)
                .toVar(),
              he = K(s[n].equal(J(c)), U(0), S),
              ge = K(f.equal(J(c)), U(0), C);
            d.push([
              l.add(J(n * o)),
              Q(
                pe.x.sub(me.y),
                pe.y.add(me.x),
                he.mul(pe.y).add(ge.mul(pe.x)).negate(),
                he.mul(pe.x).sub(ge.mul(pe.y)),
              ).toVar(),
            ]);
          }
        jR();
        for (let [t, n] of d) e.element(t).assign(n);
        (jR(), T(e, t, [0, o]));
        for (let n = 0; n < 2; n++)
          for (let r of [0, c]) {
            let i = t.add(J(r));
            f.element(i.mul(J(o)).add(l[n])).assign(e.element(i.add(J(n * o))));
          }
      })()
        .compute(c * c, [c, 1, 1])
        .setName(`${d}Cols`),
      ZI(() => {
        let e = AR(`vec4`, o),
          t = BL.x,
          n = MR.x,
          r = n.mul(J(o));
        for (let n of [0, c]) {
          let i = t.add(J(n));
          e.element(i).assign(f.element(r.add(i)));
        }
        (jR(), T(e, t, [0]));
        let i = U(E(IL(n), IL(v.win.y)).w)
          .add(0.5)
          .mul(s)
          .toVar();
        for (let n of [0, c]) {
          let a = t.add(J(n)),
            o = e.element(a).toVar();
          f.element(r.add(a)).assign(o);
          let c = X(
              U(E(IL(a), IL(v.win.x)).w)
                .add(0.5)
                .mul(s)
                .sub(v.end.x),
              i.sub(v.end.y),
            ).toVar(),
            l = X(0).toVar();
          (H(c.dot(c).lessThan(v.hull.w.mul(v.hull.w)), () => {
            let e = v.end.zw,
              { f: t, a: n, c: r, rn: i } = y(c, e),
              a = v.hull.x.mul(v.hull.x),
              o = v.hull.y.mul(v.hull.y),
              s = t.mul(t.oneMinus()).div(v.hull.z).div(i).mul(v.amp.y).negate();
            l.assign(
              X(n.mul(e.x).div(a).sub(r.mul(e.y).div(o)), n.mul(e.y).div(a).add(r.mul(e.x).div(o))).mul(s),
            );
          }),
            p.element(r.add(a)).assign(o.zw.add(l)));
        }
      })()
        .compute(o * c, [c, 1, 1])
        .setName(`${d}RowsInv`),
    ],
    A = sZ(a),
    j = (e, t = !1) => {
      let n = r.wakeWin.w,
        i = e.mul(n).sub(0.5).toVar(),
        a = EL(i).toVar(),
        c = i.sub(oR(r.wakeWin.xy.mul(n))).toVar(),
        l = X(0).toVar(),
        d = U(0).toVar(),
        m = HL(HL(c.x, c.y), HL(U(u - 1).sub(c.x), U(u - 1).sub(c.y)))
          .mul(s)
          .toVar();
      return (
        H(m.greaterThanEqual(0), () => {
          let e = i.sub(a),
            n = IL(a.x).bitAnd(IL(u)),
            r = IL(a.y).bitAnd(IL(u)),
            s = n.add(1).bitAnd(IL(u)),
            c = r.add(1).bitAnd(IL(u)),
            m = J(r.mul(o).add(n)).toVar(),
            h = J(r.mul(o).add(s)).toVar(),
            g = J(c.mul(o).add(n)).toVar(),
            _ = J(c.mul(o).add(s)).toVar(),
            v = (t, n, r, i) => G(G(t, n, e.x), G(r, i, e.x), e.y);
          (l.assign(v(p.element(m), p.element(h), p.element(g), p.element(_))),
            t && d.assign(v(f.element(m).x, f.element(h).x, f.element(g).x, f.element(_).x)));
        }),
        { slope: l, h: d, edge: m }
      );
    },
    ee = (e) => y(e.sub(v.end.xy), v.end.zw).rn,
    M = null,
    te = { x: 0, z: 0 },
    ne = {};
  function re(e) {
    ((v.dt.value = e.dt),
      (v.D.value = e.D),
      (v.clear.value = e.clear),
      v.win.value.set(e.oN[0], e.oN[1], e.oO[0], e.oO[1]),
      v.mid.value.set(e.mid.x, e.mid.z, e.mid.hx, e.mid.hz),
      v.end.value.set(e.end.x, e.end.z, e.end.hx, e.end.hz),
      v.hull.value.set(...e.hull),
      v.amp.value.set(e.mid.p, e.end.d0),
      v.drift.value.set(e.drift?.[0] ?? 0, e.drift?.[1] ?? 0),
      (M = e));
  }
  return {
    nodes: k,
    state: f,
    slopes: p,
    uniforms: v,
    planner: A,
    read: j,
    hullDist: ee,
    get last() {
      return M;
    },
    update(e, t, n = 1) {
      let i = A.st;
      (i.clear || !(i.since < a.alive)) && ((te.x = 0), (te.z = 0));
      let c = t.dx ?? 0,
        l = t.dz ?? 0;
      (e > 0 && Number.isFinite(c + l) && ((te.x += c), (te.z += l)),
        Object.assign(ne, t),
        (ne.x = t.x - te.x),
        (ne.z = t.z - te.z));
      let u = A.update(e, ne, n);
      return (
        u && ((u.drift = [te.x, te.z]), re(u), r.wakeWin.value.set(u.oN[0] * s, u.oN[1] * s, o * s, 1 / s)),
        r.wakeShift.value.set(i.sx + te.x, i.sz + te.z),
        u !== null
      );
    },
    apply: re,
    reset() {
      A.reset();
    },
    get fade() {
      return A.fade;
    },
    get source() {
      return A.st.on;
    },
  };
}
function uZ() {
  return NR.seaLevel + Math.max(1.25, 3 * $.waveHeight) + 0.25;
}
function dZ(e, { refine: t = !1 } = {}) {
  let n = NR.L,
    r = n / e,
    i = new Float32Array(e * e);
  for (let t = 0; t < e; t++)
    for (let a = 0; a < e; a++) {
      let o = 1 / 0;
      for (let e = 0; e <= 2; e++)
        for (let i = 0; i <= 2; i++) o = Math.min(o, YR(-n / 2 + (a + i / 2) * r, -n / 2 + (t + e / 2) * r));
      i[t * e + a] = o;
    }
  let a = new pi();
  return ((a.userData = { segments: e, refine: t, cellMin: i }), pZ(a), a);
}
function fZ(e, t) {
  let { segments: n, refine: r, cellMin: i } = e.userData,
    a = new Uint8Array(n * n);
  if (!r) return a;
  let o = new Uint8Array(n * n),
    s = Math.max(1.1, 3 * $.waveHeight);
  for (let e = 0; e < n; e++)
    for (let r = 0; r < n; r++) {
      let a = e * n + r;
      t[a] && i[a] > NR.seaLevel - s && (o[a] = 1);
    }
  for (let e = 0; e < n; e++)
    for (let r = 0; r < n; r++)
      if (t[e * n + r])
        for (let t = -1; t <= 1 && !a[e * n + r]; t++)
          for (let i = -1; i <= 1; i++) {
            let s = e + t,
              c = r + i;
            if (s >= 0 && c >= 0 && s < n && c < n && o[s * n + c]) {
              a[e * n + r] = 1;
              break;
            }
          }
  return a;
}
function pZ(e) {
  let { segments: t, cellMin: n } = e.userData,
    r = uZ(),
    i = new Uint8Array(t * t);
  for (let e = 0; e < t * t; e++) i[e] = +(n[e] < r);
  let a = fZ(e, i),
    o = NR.L,
    s = 2 * t + 1,
    c = o / (2 * t),
    l = new Int32Array(s * s).fill(-1),
    u = new Float32Array(s * s * 3),
    d = new Uint32Array(t * t * 8 * 3),
    f = [],
    p = Math.max(1, t >> 5),
    m = 0,
    h = 0,
    g = 0,
    _ = (e, t) => {
      let n = t * s + e;
      return (
        l[n] < 0 && ((l[n] = m), (u[m * 3] = -o / 2 + e * c), (u[m * 3 + 2] = -o / 2 + t * c), m++),
        l[n]
      );
    },
    v = (e, t, n) => {
      ((t[0] - e[0]) * (n[1] - e[1]) - (t[1] - e[1]) * (n[0] - e[0]) > 0 && ([t, n] = [n, t]),
        (d[h++] = _(e[0], e[1])),
        (d[h++] = _(t[0], t[1])),
        (d[h++] = _(n[0], n[1])));
    },
    y = (e, t, n) => {
      (v([e, t], [e, t + n], [e + n, t]), v([e + n, t], [e, t + n], [e + n, t + n]));
    };
  for (let e = 0; e < t; e++)
    for (let n = 0; n < t; n++) {
      n === 0 && e % p === 0 && f.push({ start: h, box: new Or() });
      let r = e * t + n;
      if (!i[r]) continue;
      let o = f[f.length - 1].box;
      ((o.min.x = Math.min(o.min.x, n)), (o.max.x = Math.max(o.max.x, n + 1)));
      let s = 2 * n,
        c = 2 * e;
      if (a[r]) {
        (y(s, c, 1), y(s + 1, c, 1), y(s, c + 1, 1), y(s + 1, c + 1, 1), g++);
        continue;
      }
      let l = e > 0 && a[r - t],
        u = e < t - 1 && a[r + t],
        d = n > 0 && a[r - 1],
        m = n < t - 1 && a[r + 1];
      if (!(l || u || d || m)) {
        y(s, c, 2);
        continue;
      }
      let _ = [[s, c]];
      (l && _.push([s + 1, c]),
        _.push([s + 2, c]),
        m && _.push([s + 2, c + 1]),
        _.push([s + 2, c + 2]),
        u && _.push([s + 1, c + 2]),
        _.push([s, c + 2]),
        d && _.push([s, c + 1]));
      for (let e = 0; e < _.length; e++) v([s + 1, c + 1], _[e], _[(e + 1) % _.length]);
    }
  (e.index && e.dispose(),
    e.setAttribute(`position`, new Zr(u.slice(0, m * 3), 3)),
    e.setIndex(new Zr(d.slice(0, h), 1)),
    e.setDrawRange(0, h));
  for (let e = 0; e < f.length; e++) {
    let n = f[e],
      i = n.box;
    ((n.end = f[e + 1]?.start ?? h),
      i.min.set((i.min.x * o) / t - o / 2, -r - 1, (e * p * o) / t - o / 2),
      i.max.set((i.max.x * o) / t - o / 2, r + 1, ((e + 1) * p * o) / t - o / 2));
  }
  return (
    (e.userData.rows = f.filter((e) => e.end > e.start)),
    (e.userData.mesh = {
      triangles: h / 3,
      vertices: m,
      fineCells: g,
      gridTriangles: t * t * 2,
      level: uZ(),
    }),
    e.userData.mesh
  );
}
function mZ(e, t) {
  let n = e.index.count,
    r = 0;
  for (let i of e.userData.rows) (!t || t.intersectsBox(i.box)) && ((n = Math.min(n, i.start)), (r = i.end));
  return (e.setDrawRange(n, Math.max(0, r - n)), r > n);
}
var hZ = 512,
  gZ = [
    { c: [-4, -25.5], r: 5, period: 70, len: 0.16, shape: [0.67, 0.65, 0.82] },
    { c: [12, -26.5], r: 4, period: 55, len: 0.2, shape: [0.82, 0.81, 0.92] },
    { c: [15.5, -15.5], r: 3.2, period: 45, len: 0.26, shape: [1.15, 1.37, 1.12] },
    { c: [-8.5, -12.5], r: 3, period: 50, len: 0.24, shape: [1.19, 1.64, 1.16] },
    { c: [-22, -19], r: 3.5, period: 60, len: 0.34, shape: [1.26, 0.91, 1.05] },
    { c: [4, -20], r: 3, period: 40, len: 0.12, shape: [1.04, 1.43, 1.3] },
    { c: [25, -11], r: 2.5, period: 48, len: 0.2, shape: [0.93, 0.96, 0.93] },
    { c: [-18, -27], r: 4, period: 65, len: 0.22, shape: [1, 1.27, 1.15] },
  ];
function _Z() {
  let e = [0, 0, -0.48],
    t = [];
  for (let [n, r, i] of [
    [-0.405, 0.017, 0.031],
    [-0.24, 0.042, 0.075],
    [0.015, 0.063, 0.12],
    [0.23, 0.061, 0.109],
    [0.38, 0.041, 0.072],
  ]) {
    let a = e.length / 3;
    for (let o = 0; o < 6; o++) {
      let s = (o * Math.PI) / 3;
      e.push(-Math.sin(s) * r, Math.cos(s) * i, n);
      let c = a + o,
        l = a + ((o + 1) % 6);
      a === 1 ? t.push(0, l, c) : t.push(c - 6, l - 6, c, l - 6, l, c);
    }
  }
  let n = e.length / 3;
  e.push(0, -0.009, 0.5);
  for (let e = 0; e < 6; e++) t.push(n - 6 + e, n - 6 + ((e + 1) % 6), n);
  let r = (n, r, i) => {
    let a = e.length / 3;
    (e.push(...n, ...r, ...i, ...n, ...i, ...r), t.push(a, a + 1, a + 2, a + 3, a + 4, a + 5));
  };
  for (let e of [-1, 1])
    (r([0, 0, -0.385], [0, e * 0.147, -0.66], [0, 0, -0.546]),
      r([e * 0.042, 0, 0.235], [e * 0.044, -0.051, 0.203], [e * 0.104, -0.065, 0.037]));
  (r([0, 0.085, 0.185], [0, 0.064, -0.22], [0, 0.161, 0.055]),
    r([0, -0.072, -0.067], [0, -0.125, -0.226], [0, -0.042, -0.275]));
  let i = new pi();
  return (i.setAttribute(`position`, new ti(e, 3)), i.setIndex(t), i.computeVertexNormals(), i);
}
function vZ(e, t, n, r, i) {
  let { U: a, T: o } = e,
    s = NR.L,
    c = PL(hZ, `vec4`),
    l = PL(hZ, `vec4`),
    u = PL(hZ * 2, `vec4`),
    d = PL(hZ * 2, `vec4`);
  {
    let e = c.value.array,
      t = l.value.array,
      n = 1,
      r = () => (n = (n * 16807) % 2147483647) / 2147483647;
    for (let n = 0; n < hZ; n++) {
      let i = n % gZ.length,
        a = gZ[i],
        o = r() * Math.PI * 2,
        s = Math.sqrt(r()) * 1.5;
      (e.set([a.c[0] + a.r + Math.cos(o) * s, -1.6 - r(), a.c[1] + Math.sin(o) * s, i], n * 4),
        t.set([0, 0, 0.5, r() * 6.28], n * 4));
    }
    for (let n of [0, hZ * 4]) (u.value.array.set(e, n), d.value.array.set(t, n));
  }
  let f = {
      count: Y($.fishCount),
      size: Y($.fishSize),
      speed: Y($.fishSpeed),
      fear: Y($.fishFear),
      rd: Y(0, `uint`),
      wr: Y(hZ, `uint`),
    },
    p = () => {
      let e = f.rd.value;
      return ((f.rd.value = f.wr.value), (f.wr.value = e), _);
    },
    m = (e, t) => {
      let n = t(gZ[0]);
      for (let r = 1; r < gZ.length; r++) n = K(e.equal(r), t(gZ[r]), n);
      return n;
    },
    h = (e) => t.decodeDepth(o.bakeInfo.sample(e.div(s).add(0.5)).level(0).x),
    g = (e, t) =>
      m(e, (e) => U(e.len))
        .mul(ML(J(t).add(777)).mul(0.4).add(0.8))
        .mul(f.size),
    _ = ZI(() => {
      let e = NL;
      H(e.lessThan(J(f.count)), () => {
        let t = c.element(e),
          n = l.element(e),
          r = t.xyz.toVar(),
          p = n.xyz.toVar(),
          _ = t.w,
          v = IL(_),
          y = g(v, e).toVar(),
          b = HL(a.dt, 0.06).toVar(),
          x = Z(0).toVar(),
          S = Z(0).toVar(),
          C = Z(0).toVar(),
          w = U(0).toVar();
        QI({ start: J(v), end: J(f.count), type: `uint`, update: J(gZ.length) }, ({ i: t }) => {
          H(t.notEqual(e), () => {
            let e = u.element(t.add(f.rd)),
              n = r.sub(e.xyz),
              i = zL(n),
              a = y.mul(2.2);
            (H(i.lessThan(a).and(i.greaterThan(1e-4)), () => {
              x.addAssign(n.div(i).mul(a.sub(i).div(a)));
            }),
              H(i.lessThan(1.8), () => {
                (S.addAssign(d.element(t.add(f.rd)).xyz), C.addAssign(e.xyz), w.addAssign(1));
              }));
          });
        });
        let T = x.mul(6).toVar();
        H(w.greaterThan(0), () => {
          (T.addAssign(S.div(w).sub(p).mul(1.2)), T.addAssign(C.div(w).sub(r).mul(0.6)));
        });
        let E = m(v, (e) => X(...e.c)),
          D = m(v, (e) => U(e.r)),
          O = m(v, (e) => U(e.period)),
          k = a.time
            .div(O)
            .mul(Math.PI * 2)
            .add(_.mul(1.7)),
          A = E.add(X(vL(k), fR(k.mul(1.3))).mul(D)),
          j = h(A),
          ee = Z(A.x, j.mul(-0.5).max(-4).min(-0.6), A.y).sub(r);
        T.addAssign(ee.div(W(zL(ee), 1)).mul(0.9));
        let M = r.xz.div(s).add(0.5),
          te = h(r.xz),
          ne = te.negate(),
          re = o.comp.sample(M).level(0).x.toVar(),
          ie = o.oceanFlow.sample(M).level(0).yz.toVar(),
          ae = q(0.45, 1.6, te.add(re)).mul(q(0.12, 1, r.y.sub(ne))),
          oe = ie.mul(ae.mul(0.35).div(W(zL(ie), 1))).toVar();
        (T.y.addAssign(q(0.6, 0.15, r.y.sub(ne)).mul(6)), T.y.subAssign(q(0.6, 0.2, re.sub(r.y)).mul(6)));
        let se = p.xz.add(oe),
          ce = r.xz.add(se.div(W(zL(se), 1e-4)).mul(1.2)),
          le = h(ce),
          ue = 0.6,
          de = X(h(ce.add(X(ue, 0))).sub(h(ce.sub(X(ue, 0)))), h(ce.add(X(0, ue))).sub(h(ce.sub(X(0, ue))))),
          fe = q(1.4, 0.5, le);
        (T.addAssign(
          Z(de.x, 0, de.y)
            .div(W(zL(de), 0.001))
            .mul(fe.mul(5)),
        ),
          T.addAssign(p.mul(fe.mul(-1.5))));
        let pe = a.capNow,
          me = _L(r.y, pe.z, pe.w),
          he = r.sub(Z(pe.x, me, pe.y)),
          ge = zL(he),
          _e = f.fear.mul(2.6),
          ve = q(_e, _e.mul(0.35), ge)
            .mul(K(f.fear.greaterThan(0), U(1), U(0)))
            .toVar(),
          ye = Z(ML(e.add(J(a.frame))), 0, ML(e.mul(3).add(J(a.frame)))).sub(Z(0.5, 0, 0.5));
        T.addAssign(XL(Z(he.x, he.y.mul(0.3), he.z).add(ye.mul(0.8))).mul(ve.mul(22)));
        let { centers: be, count: xe } = i.casters,
          Se = re.sub(r.y).max(0).toVar();
        H(xe.greaterThan(0).and(Se.lessThan(3.5)).and(f.fear.greaterThan(0)), () => {
          let e = iR(a.sunDir.negate(), Z(0, 1, 0), 0.75),
            t = a.sunDir.xz
              .mul(re.div(W(a.sunDir.y, 0.1)))
              .add(e.xz.mul(Se.div(e.y.negate())))
              .toVar(),
            n = q(3.5, 0.4, Se).mul(HL(f.fear, 1)).toVar();
          QI({ start: J(0), end: xe, type: `uint` }, ({ i: e }) => {
            let i = be.element(e),
              a = r.xz.sub(i.xy.add(t)),
              o = q(2.8, 0.35, zL(a).div(i.z)).mul(i.w).mul(n).toVar(),
              s = q(0.15, 0.8, r.y.sub(ne));
            (T.addAssign(Z(a.x, s.mul(-0.55), a.y).mul(o.mul(9))), ve.assign(W(ve, o)));
          });
        });
        let Ce = s / 2 - 1.2;
        (T.x.subAssign(
          q(Ce - 2, Ce, r.x.abs())
            .mul(r.x.sign())
            .mul(6),
        ),
          T.z.subAssign(
            q(Ce - 2, Ce, r.z.abs())
              .mul(r.z.sign())
              .mul(6),
          ),
          p.addAssign(T.mul(b)),
          p.y.mulAssign(wL(b.mul(-2.45))));
        let we = zL(p),
          Te = U(0.25).mul(f.speed),
          Ee = G(U(0.9), U(3.2), ve).mul(f.speed);
        (p.assign(p.div(W(we, 1e-4)).mul(_L(we, Te, Ee))),
          r.addAssign(p.add(Z(oe.x, 0, oe.y)).mul(b)),
          r.y.assign(_L(r.y, ne.add(0.12), re.sub(0.12))),
          r.x.assign(_L(r.x, -Ce, Ce)),
          r.z.assign(_L(r.z, -Ce, Ce)),
          H(a.fishRipples.greaterThan(0), () => {
            let e = q(0.45, 0.12, re.sub(r.y));
            H(e.greaterThan(0), () => {
              let t = XL(p.xz.add(X(1e-4, 0))),
                n = IL(
                  a.fishRipples
                    .mul(e)
                    .mul(HL(zL(p.xz), 2))
                    .mul(y.div(0.2))
                    .mul(b)
                    .mul(0.036)
                    .mul(1e5)
                    .round(),
                ),
                i = a.simCell,
                s = IL(FR.N),
                c = (e, t) => {
                  let r = RL(EL(e.div(i))),
                    c = r.sub(RL(a.simOrigin));
                  H(
                    c.x
                      .greaterThanEqual(0)
                      .and(c.y.greaterThanEqual(0))
                      .and(c.x.lessThan(s))
                      .and(c.y.lessThan(s)),
                    () => {
                      let e = r.mod(s).add(s).mod(s);
                      iL(o.simSplat.element(e.y.mul(s).add(e.x)), n.mul(IL(t)));
                    },
                  );
                };
              (c(r.xz.add(t.mul(i)), 1), c(r.xz.sub(t.mul(i)), -1));
            });
          }));
        let De = n.w.add(b.mul(zL(p)).div(y).mul(2.4).add(b.mul(3))),
          Oe = Q(r, _),
          ke = Q(p, De.mod(Math.PI * 2 * 64));
        (t.assign(Oe), n.assign(ke), u.element(e.add(f.wr)).assign(Oe), d.element(e.add(f.wr)).assign(ke));
      });
    })()
      .compute(hZ)
      .setName(`fishBoids`),
    v = c.toAttribute(),
    y = l.toAttribute(),
    b = new aa(new Float32Array(hZ * 3), 3);
  for (let e = 0; e < hZ; e++) b.setXYZ(e, ...gZ[e % gZ.length].shape);
  let x = FL(b),
    S = DR(Z(), `vFishLocal`),
    C = DR(U(), `vFishSchool`),
    w = DR(Z(), `vFishN`),
    T = DR(Z(), `vFishView`),
    E = DR(Z(), `vFishSun`),
    D = DR(Z(), `vFishSky`),
    O = DR(U(), `vFishFlash`),
    k = new Zy();
  k.name = `fish`;
  let A = () => {
      let e = IL(v.w),
        t = g(e, NL),
        n = XL(y.xyz.add(Z(0, 0, 1e-4))),
        r = XL(yL(Z(0, 1, 0), n)),
        i = yL(n, r),
        o = q(
          0.84,
          1,
          vL(
            a.time
              .mul(v.w.mul(0.075).add(1.24))
              .add(v.w.mul(2.4))
              .sub(CL(v.xz, X(0.46, 0.21)))
              .add(ML(NL).mul(0.18)),
          ),
        ),
        s = o.mul(0.48),
        c = r.mul(vL(s)).add(i.mul(fR(s))),
        l = i.mul(vL(s)).sub(r.mul(fR(s))),
        u = G(x.z, x.y, q(-0.49, -0.24, $L.z)),
        d = Z(x.x, u, 1),
        f = $L.mul(d).toVar(),
        p = U(0.5).sub(f.z),
        m = fR(y.w.sub(f.z.mul(5.5)))
          .mul(p.mul(p))
          .mul(0.09);
      return (
        f.x.addAssign(m),
        {
          world: v.xyz.add(c.mul(f.x).add(l.mul(f.y)).add(n.mul(f.z)).mul(t)).toVar(),
          fwd: n,
          right: c,
          up: l,
          scale: d,
          flash: o,
        }
      );
    },
    j = (e) => K(NL.lessThan(J(f.count)), pL.mul(hL.mul(Q(e, 1))), Q(0, 0, 2, 1));
  ((k.vertexNode = ZI(() => {
    let { world: e, fwd: t, right: i, up: s, scale: c, flash: l } = A();
    O.assign(l);
    let u = JL.div(c),
      d = XL(i.mul(u.x).add(s.mul(u.y)).add(t.mul(u.z))).toVar();
    (S.assign($L), C.assign(v.w));
    let f = r.sample(e, d),
      p = o.comp.sample(e.xz.div(a.L).add(0.5)).level(0).x.toVar(),
      m = n.underwaterLight(e, p, U(1).toVar());
    return (
      E.assign(n.sunRadiance().mul(f).mul(m.sun)),
      D.assign(n.irradiance(d).mul(m.sky)),
      w.assign(d),
      T.assign(fL.sub(e)),
      j(e)
    );
  })()),
    (k.fragmentNode = ZI(() => {
      let e = X(S.z.add(0.72).mul(200 / 256), U(0.5).sub(S.y.mul(280 / 128))),
        t = o.fauna.sample(e).depth(IL(C.add(0.5))).rgb,
        r = S.y.div(0.12),
        i = XL(w),
        s = XL(T),
        c = sR(CL(i, a.sunDir)),
        l = U(0.35)
          .sub(q(0.2, 0.8, r).mul(0.25))
          .mul(q(0.01, 0.15, t.g)),
        u = sR(CL(i, XL(a.sunDir.add(s)))),
        d = q(0.72, 0.99, u).mul(O).mul(3.2),
        f = nR(u, 400).mul(16).add(d).mul(c).mul(l);
      return Q(
        n.ditherHDR(
          t
            .mul(E.mul(c).add(D))
            .add(E.mul(f))
            .add(D.mul(l.mul(0.5))),
        ),
        1,
      );
    })()));
  let ee = new Vi(_Z(), k);
  ((ee.count = Math.max($.fishCount, 1)),
    (ee.frustumCulled = !1),
    (ee.name = `fish`),
    (ee.userData.reactiveVertexNode = ZI(() => j(A().world))()));
  let M = DR(X(), `vFishShadowE`),
    te = DR(U(), `vFishShadowK`),
    ne = new Zy();
  ((ne.name = `fishShadow`),
    (ne.transparent = !0),
    (ne.blending = 5),
    (ne.blendEquation = 100),
    (ne.blendSrc = 200),
    (ne.blendDst = 202),
    (ne.depthTest = !1),
    (ne.depthWrite = !1),
    (ne.side = 2),
    (ne.forceSinglePass = !0),
    (ne.vertexNode = ZI(() => {
      let e = Q(0, 0, 2, 1).toVar(),
        t = v.xyz,
        n = h(t.xz).toVar();
      return (
        H(NL.lessThan(J(f.count)).and(n.greaterThan(0.05)), () => {
          let r = g(IL(v.w), NL),
            i = W(t.y.add(n), 0),
            o = iR(a.sunDir.negate(), Z(0, 1, 0), 0.7501875468867217),
            c = t.xz.add(o.xz.mul(i.div(W(o.y.negate(), 0.1)))),
            l = XL(y.xz.add(X(1e-4, 0))),
            u = X(l.y, l.x.negate()),
            d = r.mul(0.55).add(i.mul(0.06)),
            f = r.mul(0.18).add(i.mul(0.06)),
            p = $L.xy,
            m = c.add(l.mul(p.y.mul(d))).add(u.mul(p.x.mul(f)));
          (M.assign(p),
            te.assign(
              a.fishShadow.mul(wL(i.negate().div(0.6))).mul(r.mul(0.55).mul(r.mul(0.18)).div(d.mul(f))),
            ),
            e.assign(Q(m.x.div(s).mul(2), m.y.div(s).mul(-2), 0, 1)));
        }),
        e
      );
    })()),
    (ne.fragmentNode = ZI(() => {
      let e = q(1, 0.2, zL(M));
      return Q(1, U(1).sub(sR(te).mul(e)), 1, 1);
    })()));
  let re = new Vi(new Do(2, 2), ne);
  return (
    (re.count = Math.max($.fishCount, 1)),
    (re.frustumCulled = !1),
    (re.name = `fishShadow`),
    { mesh: ee, shadowMesh: re, update: _, step: p, uniforms: f, POOL: hZ, fishPos: c, fishVel: l }
  );
}
var yZ = 1536,
  bZ = 1664,
  xZ = 6,
  SZ = 4,
  CZ = 1.6,
  wZ = 0.003,
  TZ = 0.007;
function EZ() {
  let e = [
      0, 0, 0.5, 0, 0, -0.5, 0.11, 0, 0.12, -0.11, 0, 0.12, 0, 0, 0.5, 0, 0, -0.5, 0, 0.1, 0.12, 0, -0.09,
      0.12,
    ],
    t = [0, 1, 0.2, 0, 1, -0.2, 0, 1, 0, 0, 1, 0, 1, 0, 0.2, 1, 0, -0.2, 1, 0, 0, 1, 0, 0],
    n = [0, 0, 0, 0, 0, 0, 0, 0],
    r = [0, 2, 1, 0, 1, 3, 4, 6, 5, 4, 5, 7];
  for (let i of [1, -1]) {
    let a = e.length / 3;
    (e.push(0, 0, 0.06, 1, 0, -0.12, 0, 0, -0.07),
      t.push(0, 1, 0, 0, 1, 0, 0, 1, 0),
      n.push(i, i, i),
      r.push(a, a + 1, a + 2));
  }
  let i = new pi();
  return (
    i.setAttribute(`position`, new ti(e, 3)),
    i.setAttribute(`normal`, new ti(t, 3)),
    i.setAttribute(`part`, new ti(n, 1)),
    i.setIndex(r),
    i
  );
}
function DZ(e, t) {
  let n = NR.L,
    { data: r, N: i } = e,
    a = 11,
    o = () => (a = (a * 16807) % 2147483647) / 2147483647,
    s = [];
  for (let e = 0; e < 2e4 && s.length < xZ; e++) {
    let e = Math.floor(o() * i),
      t = Math.floor(o() * i);
    if (r[t * i + e] < 200) continue;
    let a = -n / 2 + ((e + 0.5) * n) / i,
      c = -n / 2 + ((t + 0.5) * n) / i;
    Math.max(Math.abs(a), Math.abs(c)) > n / 2 - 4 ||
      s.some((e) => Math.hypot(e.x - a, e.z - c) < 8) ||
      s.push({ x: a, z: c, y: YR(a, c) + 1 + o() * 0.8, r: 0.3 + o() * 0.15 });
  }
  for (; s.length < xZ;) s.push({ x: 0, z: 14, y: YR(0, 14) + 1.4, r: 0.35 });
  let c = (e, t) =>
      r[Math.min(i - 1, Math.floor((t / n + 0.5) * i)) * i + Math.min(i - 1, Math.floor((e / n + 0.5) * i))],
    l = t?.length ? t.slice(0, SZ) : [];
  for (let e of [-1, 5, 15, 24, -27, -5, 9, 1]) {
    if (l.length === SZ) break;
    for (let t = -14; t < 20; t += 0.1)
      if (!(YR(e, t) < 1.2)) {
        XR(e, t) < 0.1 && c(e, t) === 0 && l.push({ x: e, z: t, y: YR(e, t), r: 1.6 });
        break;
      }
  }
  return { swarms: s, patches: l };
}
function OZ(e, t, n, r, i, a, o) {
  let { U: s, T: c } = e,
    l = NR.L,
    u = DZ(r, o),
    d = PL(bZ, `vec4`),
    f = PL(bZ, `vec4`),
    p = {
      midges: Y($.midgeCount),
      flies: Y($.flyCount),
      size: Y($.insectSize),
      swarmSize: Y($.swarmSize),
      speed: Y($.insectSpeed),
      minPx: Y($.insectMinPixels),
      backlight: Y($.insectBacklight),
      fear: Y($.insectFear),
      pxPerM: Y(1e3),
    },
    m = u.swarms.map((e) => Y(new En(e.x, e.y, e.z, e.r))),
    h = Array.from({ length: SZ }, (e, t) => {
      let n = u.patches[t % Math.max(u.patches.length, 1)] ?? { x: 0, y: 1.5, z: 6, r: 1.6 };
      return Y(new En(n.x, n.y, n.z, n.r));
    });
  {
    let e = d.value.array,
      t = f.value.array,
      n = 3,
      r = () => (n = (n * 16807) % 2147483647) / 2147483647,
      a = i.position;
    for (let n = 0; n < bZ; n++)
      if (n < 1536) {
        let i = u.swarms[n % xZ],
          o = n % xZ === 0 && $.duckSwarm ? { x: a.x, y: a.y + 1.4, z: a.z } : i;
        (e.set([o.x + (r() - 0.5) * 0.6, o.y + (r() - 0.5) * 0.3, o.z + (r() - 0.5) * 0.6, 1], n * 4),
          t.set([(r() - 0.5) * 0.3, 0, (r() - 0.5) * 0.3, 0], n * 4));
      } else {
        let i = h[(n - yZ) % SZ].value,
          a = r() * Math.PI * 2,
          o = Math.sqrt(r()) * i.w,
          s = i.x + Math.cos(a) * o,
          c = i.z + Math.sin(a) * o;
        (e.set([s, YR(s, c) + 0.0015, c, 1], n * 4),
          t.set([Math.cos(a) * 0.001, 0, Math.sin(a) * 0.001, -0.5 - r() * 4], n * 4));
      }
  }
  let g = (e, t) => {
      let n = e[0];
      for (let r = 1; r < e.length; r++) n = K(t.equal(J(r)), e[r], n);
      return n;
    },
    _ = (e) => e.greaterThanEqual(J(yZ)),
    v = (e) => K(_(e), e.sub(J(yZ)).lessThan(J(p.flies)), e.lessThan(J(p.midges))),
    y = ZI(() => {
      let e = NL;
      H(v(e), () => {
        let t = d.element(e),
          r = f.element(e),
          i = t.xyz.toVar(),
          o = r.xyz.toVar(),
          u = r.w.toVar(),
          v = HL(s.dt, 0.06).toVar(),
          y = e.mul(8).add(s.frame.toUint().mul(7919)).toVar(),
          b = Z(ML(y), ML(y.add(1)), ML(y.add(2)))
            .sub(0.5)
            .mul(Math.sqrt(12))
            .toVar(),
          x = n.terrainHeight(i.xz).toVar(),
          S = c.comp.sample(i.xz.div(l).add(0.5)).level(0).x.toVar(),
          C = W(x, S).toVar();
        H(_(e).not(), () => {
          let t = g(m, e.mod(J(xZ))),
            n = t.w.mul(p.swarmSize),
            r = U(0.22).mul(p.speed),
            a = r.div(n),
            s = i
              .sub(t.xyz)
              .mul(Z(1, 2.8, 1))
              .mul(a.mul(a))
              .add(o.mul(CZ))
              .negate();
          (o.addAssign(s.mul(v)),
            o.addAssign(b.mul(r.mul(Math.sqrt(2 * CZ))).mul(pR(v))),
            o.mulAssign(HL(U(1), p.speed.mul(2.5).div(W(zL(o), 1e-4)))),
            i.addAssign(o.mul(v)),
            i.y.assign(W(i.y, C.add(0.05))));
        }).Else(() => {
          let t = e.sub(J(yZ)),
            n = g(h, t.mod(J(SZ))),
            r = s.capNow,
            c = i.xz.sub(r.xy).toVar(),
            l = zL(c).toVar(),
            d = l
              .lessThan(p.fear.mul(0.9))
              .and(i.y.lessThan(r.w.add(0.6)))
              .toVar();
          H(u.lessThan(0), () => {
            (u.addAssign(v),
              i.y.assign(x.add(0.0015)),
              H(u.greaterThanEqual(0).or(d), () => {
                let e = X(ML(y.add(3)), ML(y.add(4))).sub(0.5),
                  t = XL(K(d, c, e).add(X(1e-4, 0)));
                (o.assign(Z(t.x, 0.9, t.y).mul(K(d, U(1.8), U(0.9)).mul(p.speed))),
                  u.assign(ML(y.add(5)).mul(4).add(1.5)));
              }));
          }).Else(() => {
            u.assign(W(u.sub(v), 0.001));
            let e = EL(s.time.mul(1.6).add(ML(t.add(911)).mul(50)))
                .toUint()
                .mul(131)
                .add(t.mul(7)),
              r = n.xz.add(
                X(ML(e), ML(e.add(1)))
                  .sub(0.5)
                  .mul(n.w.mul(2)),
              ),
              f = q(0.8, 0, u),
              m = x.add(G(ML(e.add(2)).mul(0.5).add(0.08), U(-0.05), f)),
              h = Z(r.x, m, r.y).sub(i).mul(6).sub(o.mul(2.2)).add(b.mul(9)).toVar();
            h.addAssign(
              Z(c.x, 0, c.y)
                .div(W(l, 0.05))
                .mul(K(d, U(30), U(0))),
            );
            let g = a.at(i.xz);
            (h.addAssign(Z(g.x, 0, g.y).mul(q(0.05, 0.6, i.y.sub(x)).mul(0.6))), o.addAssign(h.mul(v)));
            let _ = zL(o),
              w = K(d, U(3.5), U(2.2)).mul(p.speed);
            (o.mulAssign(_L(_, p.speed.mul(0.25), w).div(W(_, 1e-4))),
              i.addAssign(o.mul(v)),
              i.y.assign(W(i.y, C.add(0.004))),
              H(u.lessThan(0.01), () => {
                let e = S.lessThan(x.add(0.005));
                H(i.y.sub(x).lessThan(0.03).and(e).and(d.not()), () => {
                  let e = XL(o.xz.add(X(1e-4, 0)));
                  (o.assign(Z(e.x, 0, e.y).mul(0.001)),
                    i.y.assign(x.add(0.0015)),
                    u.assign(ML(y.add(6)).mul(5).add(0.8).negate()));
                }).ElseIf(e.not(), () => {
                  u.assign(1.5);
                });
              }));
          });
        });
        let w = l / 2 - 0.3;
        (i.x.assign(_L(i.x, -w, w)),
          i.z.assign(_L(i.z, -w, w)),
          t.assign(Q(i, n.sample(i.add(Z(0, 0.02, 0)), null))),
          r.assign(Q(o, u)));
      });
    })()
      .compute(bZ)
      .setName(`insects`),
    b = d.toAttribute(),
    x = f.toAttribute(),
    S = cL(`part`, `float`),
    C = DR(Z(), `vInsColor`),
    w = DR(U(), `vInsAlpha`),
    T = new Zy();
  ((T.name = `insects`), (T.transparent = !0), (T.depthWrite = !0), (T.forceSinglePass = !0), (T.side = 2));
  let E = () => {
    let e = NL,
      t = _(e),
      n = b.xyz,
      r = K(t, U(TZ), U(wZ))
        .mul(p.size)
        .mul(ML(e.add(4321)).mul(0.35).add(0.83)),
      i = K(t.and(x.w.lessThan(0)), U(1), U(0)),
      a = XL(Z(x.x, x.y.mul(0.25), x.z).add(Z(0, 0, 1e-7))),
      o = XL(yL(Z(0, 1, 0), a)),
      c = yL(a, o),
      l = zL(n.sub(fL)),
      u = r.mul(p.pxPerM).div(l),
      d = W(U(1), p.minPx.div(u)),
      f = HL(d, 3),
      m = U(1).div(d.mul(d).mul(f)),
      h = S,
      g = eL(S).greaterThan(0.5),
      v = ML(e.mul(17).add(s.frame.toUint().mul(7)))
        .mul(2.4)
        .sub(1.1)
        .mul(i.oneMinus()),
      y = 1.05,
      C = G(Z(h.mul(vL(v)), fR(v), 0), Z(h.mul(Math.cos(y)), 0.1, -Math.sin(y)), i),
      w = G(Z(0, 0, 1), Z(h.mul(Math.sin(y)), 0, Math.cos(y)), i),
      T = K(t, U(0.75), U(0.6)),
      E = $L,
      D = K(
        g,
        Z(h.mul(0.05), 0.07, 0.1)
          .add(C.mul(E.x.abs().mul(T)))
          .add(w.mul(E.z)),
        E.mul(Z(f, f, 1)),
      ),
      O = n.add(o.mul(D.x).add(c.mul(D.y)).add(a.mul(D.z)).mul(r.mul(d))).toVar();
    return {
      i: e,
      fly: t,
      landed: i,
      right: o,
      up: c,
      fwd: a,
      cov: m,
      sgn: h,
      isWing: g,
      D: C,
      Cd: w,
      world: O,
      clip: pL.mul(hL.mul(Q(O, 1))),
    };
  };
  ((T.vertexNode = ZI(() => {
    let e = Q(0, 0, 2, 1).toVar();
    return (
      H(v(NL), () => {
        let {
            fly: n,
            landed: r,
            right: i,
            up: a,
            fwd: o,
            cov: c,
            isWing: l,
            D: u,
            Cd: d,
            world: f,
            clip: m,
          } = E(),
          h = XL(f.sub(fL)).toVar(),
          g = t.sunRadiance().mul(b.w).toVar(),
          _ = nR(sR(CL(h, s.sunDir)), 6)
            .mul(p.backlight)
            .toVar();
        (H(l, () => {
          let e = XL(yL(u, d)),
            i = eL(CL(e, h)),
            a = vL(Z(0, 2.1, 4.2).add(i.mul(9)))
              .mul(0.5)
              .add(0.5),
            o = nR(eL(CL(e, XL(s.sunDir.sub(h)))), 60).mul(K(n, U(3), U(1.5)));
          (C.assign(
            t
              .skyUp()
              .mul(0.25)
              .add(g.mul(_.mul(2.5).add(0.08)))
              .add(g.mul(o).mul(a)),
          ),
            w.assign(G(U(0.22), U(0.5), r).mul(c)));
        }).Else(() => {
          let e = XL(i.mul(JL.x).add(a.mul(JL.y)).add(o.mul(JL.z))),
            r = K(n, Z(0.022, 0.024, 0.028), Z(0.07, 0.06, 0.04)),
            l = sR(CL(e, s.sunDir).mul(0.75).add(0.25));
          (C.assign(
            r
              .mul(g.mul(l).add(t.irradiance(e)))
              .add(g.mul(_).mul(K(n, Z(0.12, 0.08, 0.05), Z(0.35, 0.28, 0.16))))
              .add(t.sunPhong(e, h.negate(), 40, K(n, U(0.5), U(0.15))).mul(b.w)),
          ),
            w.assign(c));
        }),
          H(c.greaterThan(0.004), () => {
            e.assign(m);
          }));
      }),
      e
    );
  })()),
    (T.fragmentNode = ZI(() => Q(t.ditherHDR(C), w))()));
  let D = new Vi(EZ(), T);
  ((D.count = bZ),
    (D.frustumCulled = !1),
    (D.renderOrder = 4),
    (D.name = `insects`),
    D.layers.set(2),
    (D.visible = $.insects),
    (D.userData.reactiveVertexNode = ZI(() => {
      let e = Q(0, 0, 2, 1).toVar();
      return (
        H(v(NL), () => {
          let { cov: t, clip: n } = E();
          H(t.greaterThan(0.004), () => {
            e.assign(n);
          });
        }),
        e
      );
    })()));
  let O = 0,
    k = new N(i.position.x, i.position.y + 1.4, i.position.z),
    A = new N(),
    j = new on(),
    ee = [y];
  return {
    mesh: D,
    uniforms: p,
    MIDGE_POOL: yZ,
    FLY_POOL: 128,
    homes: u,
    insPos: d,
    insVel: f,
    prepare(e, t, n) {
      if (((D.visible = $.insects), !$.insects)) return [];
      ((O += e), (p.pxPerM.value = 0.5 * n.y * t.projectionMatrix.elements[5]));
      let r = i.position.y + 2 * i.centerHeight + 0.45;
      return (
        k.lerp(A.set(i.position.x, r, i.position.z), 1 - Math.exp(-e * 2)),
        u.swarms.forEach((e, t) => {
          let n = t === 0 && $.duckSwarm ? k : e;
          (a.atCPU(n.x, n.z, j).multiplyScalar(0.12),
            m[t].value.set(
              n.x + j.x + 0.25 * Math.sin(O * 0.23 + t * 1.7),
              n.y + 0.12 * Math.sin(O * 0.41 + t),
              n.z + j.y + 0.25 * Math.cos(O * 0.19 + t * 2.3),
              e.r,
            ));
        }),
        ee
      );
    },
  };
}
var kZ = `/assets/audio/`;
function AZ(e, t) {
  let n = e.createGain();
  return (
    (n.gain.value = 0),
    n.connect(t),
    {
      input: n,
      fadeIn: () => {
        let t = e.currentTime;
        (n.gain.setValueAtTime(0, t), n.gain.linearRampToValueAtTime(1, t + 2));
      },
    }
  );
}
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
function qZ(e, t, n, r) {
  let i = new Zy();
  ((i.name = e), (i.transparent = !0), (i.depthWrite = !1));
  let a = DR(Z(), `vStrandShade`);
  return (
    (i.vertexNode = ZI(() => {
      let e = cL(`aShade`, `vec3`),
        t = q(9, 15, SL(fL, $L));
      a.assign(Z(e.xy, t.oneMinus()));
      let i = r ? r($L) : $L;
      return n ? n(i, e.z) : pL.mul(hL.mul(Q(i, 1)));
    })()),
    (i.fragmentNode = ZI(() => Q(0, 0, 0, q(0.23, 1, CL(a.xy, a.xy)).oneMinus().mul(a.z).mul(t)))()),
    i
  );
}
function JZ() {
  let e = [],
    t = [];
  for (let t of [0, 0.28, 0.57, 0.81]) e.push(t, -0.5, 0, t, 0.5, 0);
  e.push(1, -0.42, 0, 0.94, 0.49, 0, 0.88, 0.08, 0.09);
  for (let e = 0; e < 3; e++) {
    let n = e * 2;
    t.push(n, n + 2, n + 1, n + 1, n + 2, n + 3);
  }
  t.push(6, 8, 10, 6, 10, 7, 7, 10, 9);
  let n = new pi();
  return (n.setAttribute(`position`, new ti(e, 3)), n.setIndex(t), n);
}
function YZ() {
  let e = new To(1, 1),
    t = [...e.attributes.position.array],
    n = [...e.attributes.normal.array],
    r = [...e.attributes.uv.array],
    i = 539,
    a = () => (i = (i * 16807) % 2147483647) / 2147483647;
  for (let e = 0; e < 72; e++) {
    let e = new N().setFromSphericalCoords(1, Math.acos(2 * a() - 1), a() * 2 * Math.PI),
      i = new N(e.z, 0, -e.x).normalize().applyAxisAngle(e, a() * 2 * Math.PI),
      o = new N().crossVectors(e, i),
      s = 0.19 + a() * 0.26;
    for (let [c, l, u] of [
      [0, -0.018, 0.84],
      [0, 0.018, 0.84],
      [s, 0, 1.04],
    ]) {
      let s = e.clone().multiplyScalar(u).addScaledVector(i, c).addScaledVector(o, l);
      (t.push(s.x, s.y, s.z), n.push(e.x, e.y, e.z), r.push(a(), a()));
    }
  }
  return (
    e.setAttribute(`position`, new ti(t, 3)),
    e.setAttribute(`normal`, new ti(n, 3)),
    e.setAttribute(`uv`, new ti(r, 2)),
    e
  );
}
function XZ(e) {
  let t = NR.L,
    { data: n, N: r } = e,
    i = (e, i) =>
      n[Math.min(r - 1, Math.floor((i / t + 0.5) * r)) * r + Math.min(r - 1, Math.floor((e / t + 0.5) * r))],
    a = [];
  for (let e = -t / 2 + 1; e <= t / 2 - 1; e += 0.25) {
    let n = 0.8 + 0.1 * KR(e * 0.1, 3.7, 2, 61),
      r = -14;
    for (; r < t / 2 - 1 && YR(e, r) < n;) r += 0.05;
    if (r >= t / 2 - 1.5 || XR(e, r) > 0.15 || i(e, r) > 0) continue;
    let o = 0;
    for (let [t, n] of [
      [0, 0],
      [0.4, 0],
      [-0.4, 0],
      [0, 0.4],
      [0, -0.4],
    ])
      o += $R(e + t, r + n).curvature / 5;
    let s = Math.min(Math.max((0.5 - o - 0.02) / 0.08, 0), 1),
      c = Math.min(1, Math.max(0, (KR(e * 0.12, 1.3, 3, 67) + 0.15) * 2.2 + 0.5 * s));
    a.push({ x: e, z: r, density: c, dir: 0 });
  }
  a.forEach((e, t) => {
    let n = a[Math.max(0, t - 2)],
      r = a[Math.min(a.length - 1, t + 2)];
    e.dir = Math.atan2(r.z - n.z, r.x - n.x);
  });
  let o = [];
  for (let e of [...a].sort((e, t) => t.density - e.density)) {
    if (o.length === 4) break;
    Math.abs(e.x) > t / 2 - 5 ||
      o.some((t) => Math.hypot(t.x - e.x, t.z - e.z) < 8) ||
      o.push({ x: e.x, z: e.z + 0.2, y: YR(e.x, e.z + 0.2), r: 1.6 });
  }
  return { points: a, patches: o };
}
function ZZ(e, t, n, r, i) {
  let { U: a } = e,
    o = 5,
    s = () => (o = (o * 16807) % 2147483647) / 2147483647,
    c = [],
    l = [],
    u = [];
  for (let e of r.points) {
    let t = Math.round(e.density * 26 + e.density * e.density * 30 + s() * 1.5);
    for (let n = 0; n < t; n++) {
      let t = (s() + s() + s() - 1.5) * (0.83 - 0.36 * e.density),
        r = 0.12 + s() * 0.33,
        i = e.dir + (s() - 0.5) * (s() < 0.7 ? 0.9 : Math.PI) + (n % 2) * Math.PI,
        a = e.x + (s() - 0.5) * 0.25 - Math.sin(e.dir) * t,
        o = e.z + Math.cos(e.dir) * t;
      c.push(a - Math.cos(i) * r * 0.5, o - Math.sin(i) * r * 0.5, i, r);
      let u = 0.007 + s() * 0.006,
        d = (s() - 0.5) * 2.7;
      l.push(u, Math.abs(d) < 0.001 ? 0.001 : d, s(), s() ** 1.5);
    }
    if (s() < e.density * 0.35) {
      let t = 0.02 + s() * 0.03,
        n = e.x + (s() - 0.5) * 0.3,
        r = e.z + (s() - 0.5) * 1;
      u.push(n, r, t, s());
    }
  }
  let d = c.length / 4,
    f = u.length / 4;
  function p(e, t) {
    for (let n = 0; n < e.length; n += 4 * t) {
      let t = e[n],
        r = e[n + 1],
        i = 0.06 + s() * 0.15;
      for (let a = 0; a < 6 && r - a > -NR.L / 2 + 1; a += 0.08)
        if (!(YR(t, r - a) > i)) {
          XR(t, r - a) < 0.12 && (e[n + 1] = r - a);
          break;
        }
    }
  }
  (p(c, 19), p(u, 5));
  let m = d + f,
    h = hR(new iE(new Float32Array(m ? c.concat(u) : [0, 0, 0, 0]), 4), `vec4`, m || 1).toReadOnly(),
    g = new iE(new Float32Array((m || 1) * 4), 4),
    _ = hR(g, `vec4`, m || 1),
    v = hR(g, `vec4`, m || 1).toReadOnly(),
    y = (e) => t.terrainHeight(e),
    b = ZI(() => {
      let t = NL,
        n = h.element(t),
        r = _.element(t),
        i = n.xy.add(r.xy).toVar(),
        o = i.div(a.L).add(0.5),
        s = e.T.comp.sample(o).level(0).x.sub(y(i)).toVar(),
        c = q(0.002, 0.045, s),
        l = HL(a.dt, 0.06);
      H(c.greaterThan(0).or(r.w.greaterThan(0)), () => {
        let i = e.T.oceanFlow.sample(o).level(0).yz.toVar(),
          a = i.div(W(zL(i), 1)).mul(c),
          u = t.greaterThanEqual(J(d)).select(0.21, 0.34),
          f = r.xy.add(
            a
              .mul(u)
              .sub(r.xy.mul(c.mul(0.65)))
              .mul(l),
          ),
          p = n.z.add(r.z),
          m = CL(a, X(fR(p).negate(), vL(p)))
            .mul(l)
            .mul(2),
          h = HL(s.max(0), 0.044).mul(c);
        r.assign(Q(f, r.z.add(m), G(r.w, h, l.mul(14)).sub(l.mul(0.002)).max(0)));
      });
    })()
      .compute(m || 1)
      .setName(`wrackDrift`),
    x = (e, t) => y(e.add(t)).sub(y(e)),
    S = new aa(new Float32Array(c), 4),
    C = FL(S),
    w = FL(new aa(new Float32Array(l), 4)),
    T = new aa(new Float32Array(d), 1),
    E = FL(T),
    D = DR(Z(), `vWrackColor`),
    O = DR(X(), `vWrackUV`),
    k = (e) =>
      t
        .surface(e.xz)
        .x.mul(t.capsuleShadow(e.add(Z(0, 0.02, 0))))
        .mul(t.clouds(e.xz, e.y)),
    A = new Zy();
  ((A.name = `wrack`),
    (A.side = 2),
    (A.vertexNode = ZI(() => {
      let e = $L.x.add($L.z.mul(w.w)),
        t = $L.y,
        r = v.element(NL).toVar(),
        i = C.z.add(r.z),
        a = C.w,
        o = w.x,
        s = w.y,
        c = i.add(s.mul(e)),
        l = X(fR(c).sub(fR(i)), vL(i).sub(vL(c))).mul(a.div(s)),
        u = X(fR(c).negate(), vL(c)),
        d = w.z,
        f = e.mul(e).mul(e).mul(e),
        p = fR(e.mul(6).add(d.mul(20))).mul(0.85),
        m = fR(e.mul(5).add(d.mul(13)))
          .mul(0.5)
          .add(0.5),
        h = f.mul(d.mul(d)).mul(a).mul(0.12),
        g = t.mul(o).mul(U(1).sub(p.mul(p).mul(0.5))),
        _ = C.xy
          .add(r.xy)
          .add(l)
          .add(u.mul(g))
          .sub(X(vL(c), fR(c)).mul(h.mul(0.7))),
        b = q(0, 0.28, e),
        S = d.mul(0.005).add(m.mul(0.009)).mul(b).add(0.001).add(t.mul(o).mul(p)).add(h),
        T = G(E.add(x(C.xy, r.xy)), y(_), b)
          .add(S)
          .add(r.w.mul(b)),
        A = Z(_.x, T, _.y).toVar(),
        j = G(Z(0.092, 0.079, 0.034), Z(0.45, 0.37, 0.24), w.w)
          .mul(e.mul(0.43).add(0.76))
          .mul(ML(NL.add(99)).mul(0.42).add(0.79)),
        ee = XL(Z(u.x.mul(p).negate(), 1, u.y.mul(p).negate())),
        M = d.mul(4).floor().add(0.5).add(t.mul(0.86));
      return (
        O.assign(X(e, M.mul(0.25))),
        D.assign(n.diffuse(j, ee, k(A), { ao: U(0.75) })),
        pL.mul(hL.mul(Q(A, 1)))
      );
    })()),
    (A.fragmentNode = ZI(() => Q(n.ditherHDR(D.mul(e.T.strand.sample(O).depth(4).rgb)), 1))()));
  let j = new Vi(JZ(), A);
  ((j.count = d), (j.frustumCulled = !1), (j.name = `wrack`));
  let ee = FL(new aa(new Float32Array(u.length ? u : [0, 0, 0, 0]), 4)),
    M = new aa(new Float32Array(f || 1), 1),
    te = FL(M),
    ne = YZ(),
    re = DR(Z(), `vBallColor`),
    ie = new Zy();
  ((ie.name = `wrackBalls`),
    (ie.side = 2),
    (ie.vertexNode = ZI(() => {
      let e = ee.z,
        t = ee.w,
        r = ML($L.x.mul(13.7).add($L.y.mul(7.3)).add($L.z.mul(3.1)).add(t.mul(50)).toUint())
          .mul(0.15)
          .add(0.925),
        i = Z(t.mul(0.46).add(0.98), 0.8, 0.93),
        a = $L.mul(i).mul(e).mul(r),
        o = vL(t.mul(6.28)),
        s = fR(t.mul(6.28)),
        c = Z(a.x.mul(o).sub(a.z.mul(s)), a.y, a.x.mul(s).add(a.z.mul(o))),
        l = v.element(NL.add(J(d))).xy.toVar(),
        u = ee.xy.add(l),
        f = zL(l),
        p = l.div(W(f, 1e-5)),
        m = f.mul(0.68).div(e),
        h = (e) => {
          let t = CL(e.xz, p),
            n = vL(m),
            r = fR(m),
            i = e.xz.add(p.mul(t.mul(n.sub(1)).add(e.y.mul(r))));
          return Z(i.x, e.y.mul(n).sub(t.mul(r)), i.y);
        },
        g = Z(u.x, te.add(x(ee.xy, l)).add(e.mul(0.66)), u.y)
          .add(h(c))
          .toVar(),
        _ = JL.div(i),
        y = XL(h(Z(_.x.mul(o).sub(_.z.mul(s)), _.y, _.x.mul(s).add(_.z.mul(o))))),
        b = ML($L.x.mul(31.1).add($L.z.mul(17.3)).add($L.y.mul(5.7)).add(t.mul(9)).toUint()),
        S = G(Z(0.19, 0.123, 0.071), Z(0.43, 0.315, 0.19), b),
        C = k(g).mul(y.y.mul(0.5).add(0.5));
      return (re.assign(n.diffuse(S, y, C, { ao: y.y.mul(0.35).add(0.6) })), pL.mul(hL.mul(Q(g, 1))));
    })()),
    (ie.fragmentNode = ZI(() =>
      Q(n.ditherHDR(re.mul(e.T.strand.sample(wR().mul(X(2, 1))).depth(5).rgb)), 1),
    )()));
  let ae = new Vi(ne, ie);
  ((ae.count = f), (ae.frustumCulled = !1), (ae.visible = f > 0), (ae.name = `wrackBalls`));
  let oe = new ir();
  (oe.add(j, ae), (oe.name = `wrack`));
  let se = new Vi(
    new pi(),
    qZ(`wrackContact`, 0.6, null, (e) => {
      let t = v.element(OR.div(J(4)).add(J(d))).xy.toVar();
      return e.add(Z(t.x, x(e.xz, t), t.y));
    }),
  );
  ((se.frustumCulled = !1), (se.name = `wrackContact`), (se.visible = f > 0), oe.add(se));
  let ce;
  function le() {
    if (ce === i.attributes.position) return;
    ce = i.attributes.position;
    let e = HZ(i);
    for (let t = 0; t < d; t++) T.setX(t, e(S.getX(t), S.getY(t)));
    T.needsUpdate = !0;
    let t = UZ(e);
    for (let n = 0; n < f; n++) {
      let r = n * 4,
        i = u[r],
        a = u[r + 1],
        o = u[r + 2],
        s = u[r + 3],
        c = Math.cos(s * 6.28),
        l = Math.sin(s * 6.28);
      (M.setX(n, e(i, a)), t.add(i, a, c, l, o * (0.98 + s * 0.46) * 1.44, o * 1.34, M.getX(n)));
    }
    ((M.needsUpdate = !0), se.geometry.dispose(), (se.geometry = t.build()));
  }
  return (
    le(),
    { group: oe, ribbons: j, balls: ae, count: d, nBalls: f, U: a, update: le, step: b, motion: g }
  );
}
function QZ(e, t) {
  let n = [],
    r = [],
    i = [],
    a = [],
    o = new dr(),
    s = Array(t).fill(0);
  function c(e, t, a, c, l = s) {
    return (
      n.push(e / 1e3, t / 1e3, a / 1e3),
      o.setHex(c).toArray(r, r.length),
      i.push(...l),
      n.length / 3 - 1
    );
  }
  function l(e, t, n = !0) {
    let r = Math.max(e.length, t.length);
    for (let i = 0; i < (n ? r : r - 1); i++) {
      let n = (i + 1) % r;
      (e.length > 1 && a.push(e[i], e[n], t[i] ?? t[0]), t.length > 1 && a.push(e[n] ?? e[0], t[n], t[i]));
    }
  }
  function u() {
    let o = new pi();
    return (
      o.setAttribute(`position`, new ti(n, 3)),
      o.setAttribute(`aCol`, new ti(r, 3)),
      o.setAttribute(e, new ti(i, t)),
      o.setIndex(a),
      o.computeVertexNormals(),
      o
    );
  }
  return { vertex: c, join: l, build: u };
}
var $Z = 40;
function eQ() {
  let { vertex: e, join: t, build: n } = QZ(`aLeg`, 2),
    r = 13744021,
    i = 15851455,
    a = 9921342,
    o = 12094041,
    s = [
      [25, 12],
      [23, -6],
      [15, -16],
      [0, -19],
      [-15, -16],
      [-23, -6],
      [-25, 12],
      [-20, 17],
      [-8, 15],
      [0, 17],
      [8, 15],
      [20, 17],
    ],
    c = [e(0, 5, 0, a)];
  for (let [n, a, l] of [
    [0.82, 8, o],
    [1, 16, 8476475],
    [1.015, 18, i],
    [0.74, 22, r],
  ]) {
    let r = s.map(([t, r], i) => e(n * t, a, n * r, a === 22 && i % 3 == 0 ? 9728851 : l));
    (t(c, r), (c = r));
  }
  t(c, [e(0, 23, 1, 12490079)]);
  function l(n, r) {
    let i = r.map((e) => new N().fromArray(e)),
      a,
      o = new N(0, 0, 1);
    r.forEach(([s, c, l, u, d, f], p) => {
      let m = i[Math.min(p + 1, r.length - 1)]
          .clone()
          .sub(i[Math.max(p - 1, 0)])
          .normalize(),
        h = m.clone().cross(o).normalize();
      o = h.clone().cross(m);
      let g = Array.from({ length: u ? n : 1 }, (t, r) => {
        let i = (2 * Math.PI * r) / n,
          a = new N(s, c, l).addScaledVector(o, u * Math.cos(i)).addScaledVector(h, u * Math.sin(i));
        return e(a.x, a.y, a.z, d, f);
      });
      (a && t(a, g), (a = g));
    });
  }
  for (let e of [-1, 1]) {
    for (let [t, n] of [-13, -6, 2, 10].entries()) {
      let o = [e, t + 1],
        s = [44, 58, 61, 52][t];
      l(3, [
        [15 * e, 12, n * 0.8, 3.1, a],
        [s * e * 0.71, 23 - Math.abs(t - 2) * 2, n * 1.63, 3.4, r, o],
        [s * e * 0.94, 10, n * 2.26, 2, i, o],
        [s * e, -1, n * 2.56, 0, a, o],
      ]);
    }
    l(7, [
      [13 * e, 16, 10, 3, a],
      [14 * e, 25, 13, 2.5, i],
      [14 * e, 27, 13, 3.4, 4470834],
      [14 * e, 30, 13, 3.5, 1251356],
      [14 * e, 32, 13, 2.5, 3946803],
      [14 * e, 33, 13, 0, 7631979],
    ]);
    let t = e > 0 ? 1 : 0.77;
    (l(6, [
      [17 * e, 11, 10, 4, a],
      [29 * e, 14, 20, 4.5, o],
      [21 * e, 13, 26, 7 * t, r],
      [13 * e, 11, 29, 5 * t, i],
      [5 * e, 8, 31, 0, o],
    ]),
      l(5, [
        [17 * e, 14, 27, 3.4 * t, o],
        [11 * e, 19, 30, 2.4 * t, i, [e, -1]],
        [4 * e, 14, 31, 0, a, [e, -1]],
      ]));
  }
  return n();
}
function tQ(e, t, n, r, i) {
  let a = NR.L,
    { data: o, N: s } = i,
    c = (e, t) =>
      o[
        Math.min(s - 1, Math.max(0, Math.floor((t / a + 0.5) * s))) * s +
          Math.min(s - 1, Math.max(0, Math.floor((e / a + 0.5) * s)))
      ] / 255,
    l = (e, t) => {
      if (Math.abs(e) > a / 2 - 1 || Math.abs(t) > a / 2 - 1) return !1;
      let n = YR(e, t) - NR.seaLevel;
      return n > 0.03 && n < 0.9 && c(e, t) < 0.05 && XR(e, t) < 0.3;
    },
    u = 7,
    d = () => (u = (u * 16807) % 2147483647) / 2147483647,
    f = [];
  for (let e = 0; f.length < $Z && e < 2e4; e++) {
    let e = (d() - 0.5) * a,
      t = (d() - 0.5) * a;
    l(e, t) &&
      f.push({
        x: e,
        z: t,
        home: [e, t],
        yaw: d() * Math.PI * 2,
        state: `idle`,
        t: d() * 3,
        vx: 0,
        vz: 0,
        gait: d() * 10,
        moving: 0,
        size: 0.8 + d() * 0.5,
      });
  }
  let p = new aa(new Float32Array(160), 4),
    m = new aa(new Float32Array(160), 4);
  (p.setUsage(pt), m.setUsage(pt));
  let h = FL(p),
    g = FL(m),
    _ = new aa(new Float32Array(80), 2).setUsage(pt),
    v = FL(_),
    y = cL(`aLeg`, `vec2`),
    b = DR(Z(), `vCrabColor`),
    x = DR(X(), `vCrabUV`),
    S = new Zy();
  ((S.name = `crabs`),
    (S.vertexNode = ZI(() => {
      let e = $L.mul(g.z).toVar(),
        r = eL(y.x).greaterThan(0.5).and(y.y.greaterThan(0.5)),
        i = g.x.add(y.y.mul(Math.PI)).add(y.x.mul(Math.PI / 2)),
        a = fR(i).max(0).mul(g.y.mul(0.008).add(0.0015)).mul(g.z),
        o = vL(i).mul(g.y.mul(0.006).add(0.001)).mul(g.z);
      (e.y.addAssign(K(r, a, U(0))),
        e.y.addAssign(K(y.y.lessThan(0), fR(i).mul(0.002).mul(g.z), U(0))),
        e.x.addAssign(K(r, o.mul(y.x), U(0))));
      let s = vL(h.w),
        c = fR(h.w),
        l = (e) => Z(e.x.mul(s).add(e.z.mul(c)), e.y, e.z.mul(s).sub(e.x.mul(c))),
        u = l(e).toVar();
      u.y.addAssign(CL(u.xz, v));
      let d = h.xyz.add(u),
        f = l(JL),
        p = XL(f.sub(Z(v.x, 0, v.y).mul(f.y)));
      x.assign(X($L.x.mul(7.23), $L.z.add($L.y.mul(0.32)).mul(-10.94)).add(0.5));
      let m = cL(`aCol`, `vec3`);
      return (
        b.assign(t.diffuse(m, p, n.sample(d, p, { capsule: !0 }), { ao: p.y.mul(0.3).add(0.7) })),
        pL.mul(hL.mul(Q(d, 1)))
      );
    })()),
    (S.fragmentNode = ZI(() => Q(t.ditherHDR(b.mul(e.T.fauna.sample(x).depth(8).rgb)), 1))()));
  let C = new Vi(eQ(), S);
  ((C.frustumCulled = !1), (C.name = `crabs`));
  let w = new on(),
    T = { eta: 0, depth: 0, b: 0 };
  function E(e, t, n) {
    let i = Math.min(Math.round($.crabCount * nU.crabs), f.length);
    ((C.count = Math.max(i, 1)), (C.visible = i > 0));
    let a = n.position;
    for (let n = 0; n < i; n++) {
      let i = f[n];
      ((i.t -= e), w.set(i.x - a.x, i.z - a.z));
      let o = w.length(),
        s = YR(i.x, i.z),
        c = NR.seaLevel + r(i.x, i.z, t, T).eta - s,
        u = 0;
      if (o < $.crabFear)
        ((i.state = `flee`),
          (i.t = 1.2),
          w.normalize(),
          (i.vx = w.x),
          (i.vz = w.y),
          (i.yaw = Math.atan2(w.x, w.y) + Math.PI / 2),
          (u = 1.2));
      else if (c > 0.02) {
        let e = 0.2,
          t = YR(i.x + e, i.z) - YR(i.x - e, i.z),
          n = YR(i.x, i.z + e) - YR(i.x, i.z - e),
          r = Math.hypot(t, n) || 1;
        ((i.vx = t / r), (i.vz = n / r), (i.state = `flee`), (i.t = 0.6), (u = 0.8));
      } else if (i.state === `flee` && i.t > 0) u = 1;
      else if (i.state === `walk` && i.t > 0) u = 0.15;
      else if (i.t <= 0) {
        if (i.state !== `idle`) ((i.state = `idle`), (i.t = 1 + Math.random() * 4));
        else {
          ((i.state = `walk`), (i.t = 1 + Math.random() * 2));
          let e = Math.random() * Math.PI * 2,
            t = i.home[0] - i.x,
            n = i.home[1] - i.z;
          (Math.hypot(t, n) > 3 && (e = Math.atan2(t, n)),
            (i.vx = Math.sin(e)),
            (i.vz = Math.cos(e)),
            (i.yaw = e + (Math.PI / 2) * (Math.random() < 0.5 ? 1 : -1)));
        }
      }
      if (u > 0) {
        let t = i.x + i.vx * u * e * $.crabSpeed,
          n = i.z + i.vz * u * e * $.crabSpeed;
        l(t, n) || c > 0.02 ? ((i.x = t), (i.z = n)) : i.state === `walk` && (i.t = 0);
      }
      ((i.moving += (Math.min(u / 1.2, 1) - i.moving) * (1 - Math.exp(-e * 8))),
        (i.gait += e * (4 + 26 * i.moving) * $.crabSpeed));
      let d = n * 4;
      if (
        ((p.array[d] = i.x),
        (p.array[d + 1] = (u > 0 ? YR(i.x, i.z) : s) - 0.002),
        (p.array[d + 2] = i.z),
        (p.array[d + 3] = i.yaw),
        (m.array[d] = i.gait),
        (m.array[d + 1] = i.moving),
        (m.array[d + 2] = i.size),
        (m.array[d + 3] = 0),
        u > 0 || !i.fitted)
      ) {
        let e = 0.055 * i.size;
        (_.setXY(
          n,
          (YR(i.x + e, i.z) - YR(i.x - e, i.z)) / (2 * e),
          (YR(i.x, i.z + e) - YR(i.x, i.z - e)) / (2 * e),
        ),
          (i.fitted = !0),
          (_.needsUpdate = !0));
      }
    }
    ((p.needsUpdate = !0), (m.needsUpdate = !0));
  }
  return { mesh: C, update: E, count: f.length, MAX: $Z, list: f };
}
var nQ = 8;
function rQ() {
  let { vertex: e, join: t, build: n } = QZ(`aWing`, 2),
    r = 16184815,
    i = 10267327,
    a = 2369333,
    o = 16758057;
  function s(n, i) {
    let a;
    for (let [o, s, c, l, u, d = r] of i) {
      let r = Array.from({ length: c ? n : 1 }, (t, r) => {
        let i = (2 * Math.PI * r) / n;
        return e(c * Math.cos(i), s + l * Math.sin(i), o, Math.sin(i) > 0.1 ? u : d);
      });
      (a && t(a, r), (a = r));
    }
  }
  (s(8, [
    [-228, 5, 0, 0, r],
    [-185, 7, 36, 12, r],
    [-155, 6, 45, 25, r],
    [-80, 2, 60, 49, i],
    [15, -4, 66, 63, i],
    [92, -6, 55, 55, i],
    [154, 3, 35, 36, r],
    [203, 16, 38, 40, r],
    [234, 17, 34, 36, r],
    [257, 12, 21, 21, r],
    [267, 9, 0, 0, r],
  ]),
    s(6, [
      [245, 11, 16, 15, o, o],
      [290, 9, 10, 11, o, 14518305],
      [311, 7, 8, 12, o, 13517344],
      [328, -2, 0, 0, o, o],
    ]));
  let c;
  for (let n = -6; n <= 6; n++) {
    let a = n / 6,
      o = [e(a * 38, 5, -137, i), e(a * 75, 6 - 13 * a * a, -298 + 30 * a * a + 6 * (n % 2) ** 2, r)];
    (c && t(o, c, !1), (c = o));
  }
  for (let n of [-1, 1]) {
    (t(
      Array.from({ length: 8 }, (t, r) =>
        e(34 * n, 23 + 6 * Math.cos((r * Math.PI) / 4), 230 + 7 * Math.sin((r * Math.PI) / 4), 6568467),
      ),
      [e(37 * n, 23, 230, 460806)],
    ),
      (c = null));
    for (let [o, s, l, u, d] of [
      [23, 93, -132, 29, i],
      [72, 90, -141, 32, i],
      [105, 80, -141, 27, i],
      [210, 84, -116, 28, i],
      [300, 112, -79, 24, i],
      [358, 111, -67, 21, i],
      [445, 72, -81, 13, i],
      [484, 41, -95, 10, 7503250],
      [520, 12, -101, 6, a],
      [548, -13, -119, 4, a],
      [559, -24, -107, 3, a],
      [580, -44, -132, 2, a],
      [589, -53, -117, 2, a],
      [609, -78, -142, 1, a],
      [619, -89, -128, 1, r],
      [643, -124, -146, 0, a],
      [657, -148, -151, 0, r],
    ]) {
      let i = [n, an.smoothstep(o, 210, 358)],
        a = s - l,
        f = [
          e(n * o, u, s, d, i),
          e(n * o, u + a * 0.07, s - a * 0.32, d, i),
          e(n * o, u, l + a * 0.13, d, i),
          e(n * o, u - a * 0.04, l, o < 484 ? r : d, i),
        ];
      (c && t(c, f, !1), (c = f));
    }
  }
  return n();
}
function iQ(e, t, n, r) {
  let { U: i } = e,
    a = 31,
    o = () => (a = (a * 16807) % 2147483647) / 2147483647,
    s = Array.from({ length: nQ }, () => ({
      angle: o() * Math.PI * 2,
      radius: 14 + o() * 16,
      dir: o() < 0.5 ? 1 : -1,
      cx: (o() - 0.5) * 20,
      cz: (o() - 0.5) * 20,
      drift: o() * 100,
      h: 0,
      hPhase: o() * 10,
      speed: 7 + o() * 2.5,
      flap: o() * 6,
      flapping: o() < 0.5,
      t: o() * 3,
      bank: 0,
      lift: 0,
      tailwind: 0,
      pitch: 0,
      lastY: null,
      size: 0.85 + o() * 0.3,
    }));
  s[1].angle = 0.65;
  let c = new aa(new Float32Array(32), 4),
    l = new aa(new Float32Array(32), 4);
  (c.setUsage(pt), l.setUsage(pt));
  let u = FL(c),
    d = FL(l),
    f = new aa(new Float32Array(nQ), 1).setUsage(pt),
    p = FL(f),
    m = cL(`aWing`, `vec2`),
    h = cL(`aCol`, `vec3`),
    g = () => {
      let e = m.x,
        t = fR(d.x).mul(0.5).mul(d.y).add(0.08),
        n = fR(d.x.sub(0.6)).mul(0.35).mul(d.y).add(0.05),
        r = (e, t) => {
          let n = vL(t),
            r = fR(t);
          return Z(e.x.mul(n).sub(e.y.mul(r)), e.x.mul(r).add(e.y.mul(n)), e.z);
        },
        i = t.mul(e),
        a = n.mul(e).mul(m.y),
        o = Z(e.mul(0.04), 0.022, 0),
        s = Z(e.mul(0.3), 0.024, 0),
        c = r(r($L.sub(s), a).add(s).sub(o), i)
          .add(o)
          .mul(d.w),
        l = r(JL, i.add(a)),
        f = vL(d.z),
        h = fR(d.z),
        g = (e) => Z(e.x.mul(f).sub(e.y.mul(h)), e.x.mul(h).add(e.y.mul(f)), e.z),
        _ = vL(u.w),
        v = fR(u.w),
        y = (e) => Z(e.x.mul(_).add(e.z.mul(v)), e.y, e.z.mul(_).sub(e.x.mul(v))),
        b = vL(p),
        x = fR(p),
        S = (e) => Z(e.x, e.y.mul(b).add(e.z.mul(x)), e.z.mul(b).sub(e.y.mul(x)));
      return { P: u.xyz.add(y(S(g(c)))), N: XL(y(S(g(l)))) };
    },
    _ = DR(Z(), `vGullColor`),
    v = DR(X(), `vGullUV`),
    y = new Zy();
  ((y.name = `gulls`),
    (y.side = 2),
    (y.vertexNode = ZI(() => {
      let { P: e, N: r } = g();
      v.assign(X(eL($L.x).div(0.67), U(0.15).sub($L.z).div(0.33)));
      let a = XL(fL.sub(e)),
        o = K(CL(r, a).lessThan(0), r.negate(), r).toVar(),
        s = n.sample(e, o, { capsule: !1 }),
        c = nR(sR(CL(a.negate(), i.sunDir)), 4)
          .mul(0.5)
          .mul(K(CL(r, i.sunDir).mul(CL(r, a)).lessThan(0), U(1), U(0))),
        l = t.diffuse(h, o, s, { ao: o.y.mul(0.25).add(0.75) });
      return (_.assign(l.add(t.sunRadiance().mul(h).mul(c).mul(s))), pL.mul(hL.mul(Q(e, 1))));
    })()),
    (y.fragmentNode = ZI(() => Q(t.ditherHDR(_.mul(e.T.fauna.sample(v).depth(9).rgb)), 1))()));
  let b = new Vi(rQ(), y);
  ((b.frustumCulled = !1),
    (b.name = `gulls`),
    (b.count = 0),
    (b.userData.reactiveVertexNode = ZI(() => pL.mul(hL.mul(Q(g().P, 1))))()));
  let x = new Zy();
  ((x.name = `gullShadow`),
    (x.side = 1),
    (x.forceSinglePass = !0),
    (x.transparent = !0),
    (x.depthWrite = !1));
  let S = DR(Q(), `vGullShade`);
  ((x.vertexNode = ZI(() => {
    let e = i.sunDir.xz.div(W(i.sunDir.y, 0.1)),
      t = u.xz.sub(e.mul(u.y)).toVar();
    for (let r = 0; r < 2; r++) t = u.xz.sub(e.mul(u.y.sub(n.terrainHeight(t)))).toVar();
    let r = $L.xy,
      a = X(vL(u.w), fR(u.w).negate()),
      o = fR(d.x).mul(d.y).mul(0.65).add(0.1),
      s = r.x.mul(vL(d.z)).mul(vL(o)),
      c = r.x.mul(fR(d.z)).add(eL(r.x).mul(fR(o))),
      l = X(a.y.negate(), a.x),
      f = s.sub(CL(e, a).mul(c)).mul(r.x.sign()).clamp(eL(r.x).mul(0.52), eL(r.x).mul(1.65)),
      p = CL(e, l).mul(c).clamp(eL(r.x).mul(-0.85), eL(r.x).mul(0.85)),
      m = a.mul(f.mul(r.x.sign())).add(l.mul(r.y.sub(p))),
      h = t.add(m.mul(d.w)).toVar(),
      g = n.terrainHeight(h).toVar(),
      _ = n
        .surface(h)
        .x.mul(n.clouds(h, g))
        .mul(q(0.1, 0.18, i.sunDir.y))
        .mul(q(-0.06, 0.1, g))
        .mul(q(0, 0.2, U(NR.L / 2).sub(W(eL(h.x), eL(h.y)))));
    return (
      S.assign(Q(r, u.y.sub(g).clamp(0, 25).mul(0.006), _)),
      pL.mul(hL.mul(Q(h.x, g.add(0.009), h.y, 1)))
    );
  })()),
    (x.fragmentNode = ZI(() => {
      let e = eL(S.x),
        t = S.z,
        n = zL(X(e.sub(0.3).mul(0.26), S.y.add(e.mul(e).mul(0.21)))),
        r = zL(X(e, S.y.mul(0.44)));
      return Q(
        0,
        0,
        0,
        q(0.01, 0.13, n.min(r).sub(t.mul(0.45)))
          .oneMinus()
          .mul(q(0.54, 0.78, e).oneMinus())
          .mul(U(0.44).div(t.mul(10).add(1)))
          .mul(S.w),
      );
    })()));
  let C = new Vi(new Do(1.6, 1, 12, 6), x);
  ((C.frustumCulled = !1), b.add(C));
  let w = new on(),
    T = {
      count: Y(0, `uint`),
      centers: SR(
        s.map(() => new En()),
        `vec4`,
      ),
    };
  function E(e, t) {
    let n = Math.min(Math.max(Math.round($.gulls), 0), nQ);
    ((b.count = Math.max(n, 1)), (C.count = b.count), (b.visible = n > 0), (T.count.value = 0));
    let a = i.sunDir.value;
    for (let i = 0; i < n; i++) {
      let n = s[i];
      ((n.t -= e),
        n.t <= 0 && ((n.flapping = !n.flapping), (n.t = n.flapping ? 1.5 + o() * 1.5 : 3 + o() * 4)));
      let u = i === 2,
        d = i === 1,
        p = u || d ? 18 : n.radius,
        m = d ? 10 : u ? 9 : n.cx + Math.sin(t * 0.03 + n.drift) * 6,
        h = d ? -4 : u ? 6 : n.cz + Math.cos(t * 0.025 + n.drift) * 6,
        g = Math.cos(n.angle),
        _ = Math.sin(n.angle);
      r.atCPU(m + g * p, h + _ * p, w);
      let v = (w.y * g - w.x * _) * n.dir,
        y = an.smoothstep(w.length() - r.uniforms.speed.value, 0, 1.4) * an.smoothstep(-v, 0, 2.5);
      ((n.lift += (y - n.lift) * (1 - Math.exp(-e * (y > n.lift ? 3 : 1.1)))),
        (n.tailwind += (an.clamp(v * 0.42, -2, 2) - n.tailwind) * (1 - Math.exp(-e * 2.4))));
      let b = (n.angle + Math.PI / 2) * 0.5,
        x = d ? an.smoothstep(Math.cos(b), 0.76, 0.993) : 0,
        S = d && Math.sin(b) * n.dir > 0,
        C = Math.max((n.flapping ? 1 - n.lift : 0) * (1 - x), S ? 4 * x * (1 - x) : 0);
      ((l.array[i * 4 + 1] += (C - l.array[i * 4 + 1]) * (1 - Math.exp(-e * 3))),
        (n.flap += e * 2 * Math.PI * 2.8 * (0.3 + 0.7 * l.array[i * 4 + 1])));
      let E = n.speed + n.tailwind,
        D = (n.dir * E) / p;
      n.angle += D * e;
      let O = m + Math.cos(n.angle) * p,
        k = h + Math.sin(n.angle) * p,
        A = Math.sin(t * 0.21 + n.hPhase),
        j =
          NR.seaLevel +
          n.lift * 0.85 +
          (u ? Math.max(4, $.gullHeight * 0.55) + A * 0.65 : $.gullHeight + A * 2.5 + i * 0.8),
        ee = NR.seaLevel + 1.15,
        M = d ? Math.max(YR(O, k) + 1.1, an.lerp(j, ee, x)) : j;
      if (e > 0 && n.lastY !== null) {
        let t = Math.atan2(M - n.lastY, E * e);
        n.pitch += (an.clamp(t, -0.68, 0.68) - n.pitch) * (1 - Math.exp(-e * 6));
      }
      ((n.lastY = M), f.setX(i, n.pitch));
      let te = Math.atan2(-Math.sin(n.angle) * n.dir, Math.cos(n.angle) * n.dir);
      n.bank += (Math.atan((E * D) / 9.81) - n.bank) * (1 - Math.exp(-e * 2));
      let ne = i * 4;
      if (
        ((c.array[ne] = O),
        (c.array[ne + 1] = M),
        (c.array[ne + 2] = k),
        (c.array[ne + 3] = te),
        (l.array[ne] = n.flap),
        (l.array[ne + 2] = n.bank),
        (l.array[ne + 3] = n.size),
        a.y > 0.1)
      ) {
        let e = O - (a.x * M) / a.y,
          t = k - (a.z * M) / a.y;
        if (Math.max(Math.abs(e), Math.abs(t)) < NR.L / 2 + 10) {
          let r = an.smoothstep(a.y, 0.1, 0.18) / (1 + M * 0.12);
          T.centers.array[T.count.value++].set(e, t, n.size, r);
        }
      }
    }
    ((c.needsUpdate = !0), (l.needsUpdate = !0), (f.needsUpdate = !0));
  }
  return { mesh: b, update: E, MAX: nQ, positions: c.array, casters: T };
}
function aQ() {
  let e = {
    onChange() {
      return e;
    },
    hide() {
      return e;
    },
    controllersRecursive() {
      return [];
    },
  };
  return e;
}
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
function HQ(e, t, n, r, i, a = 1, o = !0) {
  (e.save(), (e.strokeStyle = r), (e.lineCap = e.lineJoin = `round`), (e.globalAlpha = a));
  for (let { pts: r, press: i } of t) {
    if (r.length < 3) {
      ((e.lineWidth = n), e.beginPath(), e.moveTo(...r[0]), e.lineTo(...r[r.length - 1]), e.stroke());
      continue;
    }
    for (let t = 0; t < r.length - 1; t += 2) {
      ((e.lineWidth = n * i(t)), e.beginPath(), e.moveTo(...r[t]));
      for (let n = t + 1; n <= Math.min(t + 2, r.length - 1); n++) e.lineTo(...r[n]);
      e.stroke();
    }
  }
  if (o) {
    ((e.globalAlpha = a * 0.6), (e.lineWidth = n * 0.5), e.translate(i * 0.2, -i * 0.14));
    for (let {
      pts: n,
      again: [r, i],
    } of t)
      if (!(i - r < 3)) {
        (e.beginPath(), e.moveTo(...n[r]));
        for (let t = r + 1; t < Math.min(i, n.length); t++) e.lineTo(...n[t]);
        e.stroke();
      }
  }
  e.restore();
}
function UQ(e, t, n, r, i, a = {}) {
  let {
      style: o = `ink`,
      color: s = `#2b1a10`,
      ink: c = `#2b1a10`,
      shadow: l = null,
      weight: u = 1.25,
      align: d = `left`,
      seed: f = 1,
      wobble: p = 1,
      track: m = +(o === `poster`),
    } = a,
    h = i / 10,
    g = LQ(t, i, m),
    _ = VQ(RQ(t, d === `center` ? n - g / 2 : d === `right` ? n - g : n, r, i, f, p, m), h, cQ(f * 7 + 3), p);
  return (
    o === `poster`
      ? (l && (e.save(), e.translate(h * 0.9, h * 0.8), HQ(e, _, h * (u + 1.3), l, h, 1, !1), e.restore()),
        HQ(e, _, h * (u + 1.3), c, h, 1, !1),
        HQ(e, _, h * u * 1.2, s, h))
      : HQ(e, _, h * u * 1.2, s, h),
    g
  );
}
function WQ(e, t, n = {}) {
  let r = Math.min(window.devicePixelRatio || 1, 3),
    i = n.track ?? +(n.style === `poster`),
    a = e.split(`
`),
    o = t * 1.45,
    s = t * 0.4,
    c = Math.max(...a.map((e) => LQ(e, t, i))) + s * 2,
    l = t * 1.6 + s + o * (a.length - 1),
    u = document.createElement(`canvas`);
  ((u.width = Math.ceil(c * r)),
    (u.height = Math.ceil(l * r)),
    (u.style.width = `${c}px`),
    (u.style.height = `${l}px`));
  let d = u.getContext(`2d`);
  return (
    d.scale(r, r),
    a.forEach((e, r) =>
      UQ(d, e, c / 2, s * 0.8 + t + r * o, t, { align: `center`, ...n, seed: (n.seed ?? 1) + r }),
    ),
    _Q(d, c, l, mQ()),
    u
  );
}
function GQ(e, t, n = t) {
  let r = Float32Array.from({ length: t * n }, () => e());
  return (e, i) => {
    let a = ((e % t) + t) % t,
      o = ((i % n) + n) % n,
      s = Math.floor(a),
      c = Math.floor(o),
      l = a - s,
      u = o - c,
      d = l * l * (3 - 2 * l),
      f = u * u * (3 - 2 * u),
      p = (s + 1) % t,
      m = (c + 1) % n,
      h = r[c * t + s],
      g = r[c * t + p],
      _ = r[m * t + s],
      v = r[m * t + p];
    return h + (g - h) * d + (_ - h + (h - g - _ + v) * d) * f;
  };
}
function KQ(e, t) {
  let n = document.createElement(`canvas`);
  return ((n.width = e), (n.height = t), { c: n, g: n.getContext(`2d`) });
}
var qQ = null;
function JQ() {
  if (qQ) return qQ;
  let e = cQ(7),
    t = KQ(256, 256),
    n = t.g.createImageData(256, 256),
    r = n.data,
    i = GQ(e, 6),
    a = GQ(e, 24),
    o = GQ(e, 96),
    s = GQ(e, 10),
    c = GQ(e, 1, 7),
    l = GQ(e, 4, 12);
  for (let e = 0; e < 256; e++)
    for (let t = 0; t < 256; t++) {
      let n = t / 256,
        u = e / 256,
        d = i(n * 6, u * 6) * 0.45 + a(n * 24, u * 24) * 0.33 + o(n * 96, u * 96) * 0.22,
        f = ((t + (c(0, u * 7) - 0.5) * 4.8 - 1.25) / 8) * Math.PI * 2,
        p = Math.cos(f),
        m = -Math.sin(f),
        h = 0.35 + l(n * 4, u * 12) * 0.9,
        g =
          (l(n * 4 + 0.03, u * 12) - l(n * 4 - 0.03, u * 12)) * 8 +
          (i(n * 6 + 0.03, u * 6) - i(n * 6 - 0.03, u * 6)) * 3,
        _ =
          1 +
          (d - 0.5) * 0.26 +
          h * (p * 0.04 + m * 0.08) -
          h * (0.5 - 0.5 * p) * 0.03 -
          Math.max(0, -p) ** 6 * 0.04 +
          g * 0.08,
        v = (s(n * 10, u * 10) - 0.5) * 14,
        y = (e * 256 + t) * 4;
      ((r[y] = 196 * _ + v),
        (r[y + 1] = 154 * _ + v * 0.3),
        (r[y + 2] = 106 * _ - v * 0.6),
        (r[y + 3] = 255));
    }
  t.g.putImageData(n, 0, 0);
  let { c: u, g: d } = KQ(512, 512);
  ((d.imageSmoothingQuality = `high`),
    d.drawImage(t.c, 0, 0, 512, 512),
    (t.c.width = t.c.height = 0),
    d.scale(2, 2),
    (d.lineCap = `round`));
  let f = (e, t, n, r) => {
    for (let i of [-256, 0, 256])
      for (let a of [-256, 0, 256])
        e + i + n < 0 || e + i - n > 256 || t + a + n < 0 || t + a - n > 256 || r(e + i, t + a);
  };
  for (let t = 0; t < 2900; t++) {
    let n = t >= 2600,
      r = e() * 256,
      i = e() * 256,
      a = e() * Math.PI,
      o = n ? 6 + e() * 12 : 1.2 + e() * e() * 6;
    ((d.strokeStyle = e() < 0.55 ? `rgb(236,206,160)` : `rgb(112,78,44)`),
      (d.globalAlpha = n ? 0.04 + e() * 0.08 : 0.04 + e() * 0.11),
      (d.lineWidth = n ? 0.25 + e() * 0.3 : 0.3 + e() * 0.35));
    let s = (Math.cos(a) * o) / 2,
      c = (Math.sin(a) * o) / 2,
      l = (e() - 0.5) * o * 0.3;
    f(r, i, o, (e, t) => {
      (d.beginPath(),
        d.moveTo(e - s, t - c),
        d.quadraticCurveTo(e - (c / o) * l * 2, t + (s / o) * l * 2, e + s, t + c),
        d.stroke());
    });
  }
  for (let t = 0; t < 320; t++) {
    let t = e() * 256,
      n = e() * 256,
      r = e() < 0.8,
      i = r ? 0.2 + e() * e() * 0.6 : 0.3 + e() * 0.6;
    ((d.fillStyle = r ? `rgb(64,42,22)` : `rgb(240,222,190)`),
      (d.globalAlpha = r ? 0.25 + e() * 0.4 : 0.12 + e() * 0.15),
      f(t, n, i, (t, n) => {
        (d.beginPath(), d.ellipse(t, n, i, i * (0.6 + e() * 0.4), e() * 3, 0, Math.PI * 2), d.fill());
      }));
  }
  for (let t = 0; t < 14; t++) {
    let t = e() * 256,
      n = e() * 256,
      r = e() * Math.PI,
      i = 20 + e() * 70,
      a = (e() - 0.5) * i * 0.2;
    ((d.strokeStyle = e() < 0.7 ? `rgb(242,220,178)` : `rgb(96,64,36)`),
      (d.globalAlpha = 0.07 + e() * 0.1),
      (d.lineWidth = 0.4 + e() * 0.5));
    let o = (Math.cos(r) * i) / 2,
      s = (Math.sin(r) * i) / 2;
    f(t, n, i, (e, t) => {
      (d.beginPath(),
        d.moveTo(e - o, t - s),
        d.quadraticCurveTo(e - (s / i) * a * 2, t + (o / i) * a * 2, e + o, t + s),
        d.stroke());
    });
  }
  return ((qQ = u), u);
}
var YQ = null;
function XQ() {
  if (YQ) return YQ;
  let e = cQ(59),
    { c: t, g: n } = KQ(128, 128),
    r = n.createImageData(128, 128),
    i = r.data,
    a = Array.from({ length: 8 }, () => 0.55 + e() * 0.7),
    o = Array.from({ length: 8 }, () => (e() - 0.5) * 1.2),
    s = GQ(e, 2, 6),
    c = GQ(e, 1, 5);
  for (let e = 0; e < 128; e++)
    for (let t = 0; t < 128; t++) {
      let n = (t + 0.5) / 2,
        r = Math.floor(n / 8) % 8,
        l = ((n - 1.25 - o[r] - (c(0, (e / 128) * 5) - 0.5) * 4.8) / 8) * Math.PI * 2,
        u = Math.cos(l),
        d = -Math.sin(l),
        f = a[r] * (0.6 + 0.8 * s((n / 64) * 2, (e / 128) * 6)),
        p = (u * 0.35 + d * 0.7 - (0.5 - 0.5 * u) * 0.3) * f,
        m = (e * 128 + t) * 4,
        h = p > 0;
      ((i[m] = h ? 255 : 30),
        (i[m + 1] = h ? 246 : 15),
        (i[m + 2] = h ? 228 : 5),
        (i[m + 3] = Math.round(255 * Math.min(1, Math.abs(p)))));
    }
  return (n.putImageData(r, 0, 0), (YQ = t), t);
}
var ZQ = null;
function QQ() {
  if (ZQ) return ZQ;
  let e = cQ(47),
    { c: t, g: n } = KQ(512, 512),
    r = n.createImageData(512, 512),
    i = r.data,
    a = GQ(e, 3),
    o = GQ(e, 9);
  for (let e = 0; e < 512; e++)
    for (let t = 0; t < 512; t++) {
      let n = t / 512,
        r = e / 512,
        s = a(n * 3, r * 3) * 0.7 + o(n * 9, r * 9) * 0.3;
      i[(e * 256 * 2 + t) * 4 + 3] = Math.round(255 * (0.3 + 0.7 * Math.min(1, Math.max(0, s * 1.6 - 0.3))));
    }
  return (n.putImageData(r, 0, 0), (ZQ = t), t);
}
function $Q(e, t, n, r, i = 0.14, a = 0, o = 0, s = null) {
  ((t.fillStyle = gQ(t, XQ(), 0, 0, s)),
    t.fillRect(0, 0, n, r),
    t.save(),
    (t.globalCompositeOperation = `destination-in`),
    (t.fillStyle = gQ(t, QQ(), a, o)),
    t.fillRect(0, 0, n, r),
    t.restore(),
    e.save(),
    (e.globalCompositeOperation = `source-atop`),
    (e.globalAlpha = i),
    e.setTransform(1, 0, 0, 1, 0, 0),
    e.drawImage(t.canvas, 0, 0),
    e.restore());
}
var e$ = null;
function t$() {
  if (e$) return e$;
  let e = cQ(53),
    { c: t, g: n } = KQ(16, 32),
    r = n.createImageData(16, 32),
    i = r.data,
    a = GQ(e, 4, 8);
  for (let e = 0; e < 32; e++)
    for (let t = 0; t < 16; t++) {
      let n = (((t + 0.5) / 2 - 1.25) / 8) * Math.PI * 2,
        r = Math.cos(n),
        o = -Math.sin(n),
        s = 1 + r * 0.1 + o * 0.14 - Math.max(0, -r) ** 5 * 0.22 + (a(t / 4, e / 4) - 0.5) * 0.1,
        c = (e * 16 + t) * 4;
      ((i[c] = 216 * s), (i[c + 1] = 182 * s), (i[c + 2] = 132 * s), (i[c + 3] = 255));
    }
  return (n.putImageData(r, 0, 0), (e$ = t), t);
}
function n$(e, t, n, r) {
  (e.save(), (e.fillStyle = e.strokeStyle = `#1e1a18`), (e.lineCap = e.lineJoin = `round`));
  let i = Math.min(t, n),
    a = t * (0.08 + r() * 0.6),
    o = n * (0.08 + r() * 0.7),
    s = i * (0.18 + r() * 0.1),
    c = s * 0.4;
  e.globalAlpha = 0.22 + r() * 0.1;
  for (let t = 0; t < s;) {
    let n = 0.8 + r() * 2.6;
    (r() < 0.62 && e.fillRect(a + t, o, n, c), (t += n + 0.8 + r() * 2));
  }
  let l = t * (0.15 + r() * 0.7),
    u = n * (0.15 + r() * 0.65),
    d = i * (0.05 + r() * 0.03);
  ((e.lineWidth = d * 0.22), (e.globalAlpha = 0.2 + r() * 0.12));
  for (let t of [-d * 0.9, d * 0.9])
    (e.beginPath(),
      e.moveTo(l + t, u + d),
      e.lineTo(l + t, u - d * 0.3),
      e.moveTo(l + t - d * 0.5, u + d * 0.25),
      e.lineTo(l + t, u - d * 0.3),
      e.lineTo(l + t + d * 0.5, u + d * 0.25),
      e.stroke());
  (e.beginPath(), e.moveTo(l - d * 1.8, u + d * 1.35), e.lineTo(l + d * 1.8, u + d * 1.35), e.stroke());
  let f = t * (0.1 + r() * 0.7),
    p = n * (0.1 + r() * 0.7),
    m = i * 0.16,
    h = i * 0.07;
  ((e.globalAlpha = 0.14 + r() * 0.1),
    (e.lineWidth = 1.2),
    e.save(),
    e.translate(f, p),
    e.rotate((r() - 0.5) * 0.3),
    e.strokeRect(0, 0, m, h));
  for (let t = 0; t < 3; t++) e.fillRect(m * 0.1 + t * m * 0.3, h * 0.35, m * 0.2, h * 0.3);
  (e.restore(), e.restore());
}
var r$ = null;
function i$() {
  if (r$) return r$;
  let { c: e, g: t } = KQ(16, 16);
  (t.scale(2, 2),
    (t.fillStyle = `rgb(128,92,56)`),
    t.fillRect(0, 0, 8, 8),
    (t.fillStyle = `rgba(46,28,14,0.8)`));
  for (let [e, n] of [
    [2, 1.4],
    [6, 6.6],
    [2, 9.4],
    [6, -1.4],
  ])
    (t.beginPath(), t.ellipse(e, n, 2.3, 1.7, 0, 0, Math.PI * 2), t.fill());
  ((t.strokeStyle = `rgb(218,180,128)`), (t.lineWidth = 1.25), (t.lineCap = `round`), t.beginPath());
  for (let e = -1; e <= 9; e += 0.5) {
    let n = 4 + 2.4 * Math.sin((e / 8) * Math.PI * 2);
    e < 0 ? t.moveTo(e, n) : t.lineTo(e, n);
  }
  return (t.stroke(), (r$ = e), e);
}
var a$ = null;
function o$() {
  if (a$) return a$;
  let e = cQ(17),
    { c: t, g: n } = KQ(32, 512),
    r = n.createImageData(32, 512),
    i = r.data,
    a = GQ(e, 1, 6),
    o = GQ(e, 1, 23),
    s = GQ(e, 16, 14),
    c = GQ(e, 4, 40);
  for (let e = 0; e < 512; e++)
    for (let t = 0; t < 32; t++) {
      let n = (t + 0.5) / 32,
        r = e / 512,
        l = n * 4.2 + (a(0, r * 6) - 0.5) * 1.6 + (o(0, r * 23) - 0.5) * 0.35,
        u = l - Math.floor(l),
        d = Math.max(0, Math.min(1, (u - 0.72) / 0.16)) * (1 - Math.max(0, Math.min(1, (u - 0.94) / 0.06))),
        f = 0.92 + s(n * 16, r * 14) * 0.14 + (c(n * 4, r * 40) - 0.5) * 0.06,
        p =
          (0.58 + 0.46 * Math.sin(Math.PI * Math.min(1, Math.max(0, n * 0.96 + 0.02))) ** 0.6) * f +
          0.1 * Math.exp(-(((n - 0.36) / 0.12) ** 2)),
        m = (e * 32 + t) * 4;
      ((i[m] = (224 - 52 * d) * p),
        (i[m + 1] = (186 - 58 * d) * p),
        (i[m + 2] = (134 - 52 * d) * p),
        (i[m + 3] = 255));
    }
  return (n.putImageData(r, 0, 0), (a$ = t), t);
}
var s$ = null,
  c$ = () => (s$ ??= o$().toDataURL(`image/png`));
function l$(e, t, n, r, i, a, o) {
  (e.save(), e.translate(t, n), e.rotate(a));
  let s = new Path2D(),
    c = Math.max(4, Math.round(i / 2.2));
  (s.moveTo(-r / 2, -i / 2), s.lineTo(r / 2, -i / 2));
  for (let e = 1; e < c; e++)
    s.lineTo(r / 2 + (o() - 0.5) * i * 0.22 + (e % 2) * i * 0.06, -i / 2 + (i * e) / c);
  (s.lineTo(r / 2, i / 2), s.lineTo(-r / 2, i / 2));
  for (let e = c - 1; e > 0; e--)
    s.lineTo(-r / 2 + (o() - 0.5) * i * 0.22 - (e % 2) * i * 0.06, -i / 2 + (i * e) / c);
  (s.closePath(),
    e.save(),
    e.translate(0.5, 0.8),
    (e.fillStyle = `rgba(40,24,8,0.22)`),
    e.fill(s),
    e.restore(),
    (e.fillStyle = `rgba(233,221,186,0.86)`),
    e.fill(s),
    e.save(),
    e.clip(s));
  for (let t = -r / 2; t < r / 2; t += 0.9 + o() * 0.8)
    ((e.fillStyle = o() < 0.5 ? `rgba(255,252,238,0.22)` : `rgba(150,128,82,0.12)`),
      e.fillRect(t, -i / 2, 0.45, i));
  let l = e.createLinearGradient(0, -i / 2, 0, i / 2);
  (l.addColorStop(0, `rgba(120,96,50,0.18)`),
    l.addColorStop(0.3, `rgba(255,255,245,0.16)`),
    l.addColorStop(0.7, `rgba(255,255,245,0)`),
    l.addColorStop(1, `rgba(120,96,50,0.22)`),
    (e.fillStyle = l),
    e.fillRect(-r / 2 - 4, -i / 2, r + 8, i),
    e.restore(),
    (e.strokeStyle = `rgba(110,86,44,0.3)`),
    (e.lineWidth = 0.6),
    e.stroke(s),
    e.restore());
}
var u$ = sQ,
  d$ = [168, 143, 107],
  f$ = [62, 42, 22];
function p$(e, t, n) {
  let r = e.map(([e, r]) => [e + (t() - 0.5) * n, r + (t() - 0.5) * n]),
    i = new Path2D(),
    a = r.length,
    o = [],
    s = (e) => [(r[e][0] + r[(e + 1) % a][0]) / 2, (r[e][1] + r[(e + 1) % a][1]) / 2],
    c = s(a - 1);
  i.moveTo(c[0], c[1]);
  for (let e = 0; e < a; e++) {
    let t = c,
      n = r[e];
    ((c = s(e)), i.quadraticCurveTo(n[0], n[1], c[0], c[1]));
    let a = Math.min(
      12,
      Math.max(
        1,
        Math.ceil((Math.hypot(n[0] - t[0], n[1] - t[1]) + Math.hypot(c[0] - n[0], c[1] - n[1])) / 5),
      ),
    );
    for (let e = 0; e < a; e++) {
      let r = e / a,
        i = 1 - r;
      o.push([
        i * i * t[0] + 2 * i * r * n[0] + r * r * c[0],
        i * i * t[1] + 2 * i * r * n[1] + r * r * c[1],
      ]);
    }
  }
  return (i.closePath(), (i.pts = o), i);
}
function m$(e, t) {
  let n = Array.from({ length: t }, () => e());
  return (e) => {
    let r = ((e % t) + t) % t,
      i = Math.floor(r),
      a = r - i,
      o = a * a * (3 - 2 * a);
    return n[i] + (n[(i + 1) % t] - n[i]) * o;
  };
}
function h$(e, t, n, r, i, a, o = 0.04, s = 0) {
  let c = [];
  for (let l = 0; l < i; l++) {
    let u = s + (l / i) * Math.PI * 2,
      d = 1 + (a() - 0.5) * 2 * o;
    c.push([e + Math.cos(u) * n * d, t + Math.sin(u) * r * d]);
  }
  return c;
}
function g$(e, t, n) {
  let r = document.createElement(`canvas`);
  ((r.width = Math.max(1, Math.round(e * n))), (r.height = Math.max(1, Math.round(t * n))));
  let i = r.getContext(`2d`);
  return (i.scale(n, n), (i.lineCap = i.lineJoin = `round`), { c: r, g: i });
}
var _$ = new WeakMap();
function v$(e, t, n) {
  let { c: r, g: i } = g$(e, t, n),
    a = { c: r, g: i, w: e, h: t, k: r.width / e, seed: Math.round(e * 7 + t * 13) },
    o = cQ(a.seed + 3);
  return ((a.flute = { angle: o() < 0.5 ? 0 : 90, pitch: 0.85 + o() * 0.45 }), _$.set(i, a), a);
}
function y$(e, t = !1) {
  return (
    e.lines ||
      ((e.lines = g$(e.w, e.h, e.k)),
      _$.set(e.lines.g, e),
      (e.lines.doodle = x$(e.lines.g, cQ(e.seed + 77))),
      _$.set(e.lines.doodle, e)),
    t ? e.lines.g : e.lines.doodle
  );
}
var b$ = [
  `moveTo`,
  `lineTo`,
  `quadraticCurveTo`,
  `bezierCurveTo`,
  `arc`,
  `arcTo`,
  `ellipse`,
  `rect`,
  `roundRect`,
  `closePath`,
];
function x$(e, t) {
  let n = new Path2D(),
    r = (n) => {
      let r = e.lineWidth * 1.3,
        i = e.globalAlpha,
        a = 1 + +(t() < 0.5);
      for (let o = 0; o < a; o++) {
        let a = o ? r * (0.4 + t() * 0.6) : r * 0.15;
        (e.save(),
          e.translate((t() - 0.5) * 2 * a, (t() - 0.5) * 2 * a),
          (e.lineWidth = r * (o ? 0.45 + t() * 0.3 : 0.9 + t() * 0.25)),
          (e.globalAlpha = i * (o ? 0.45 + t() * 0.2 : 1)),
          e.stroke(n),
          e.restore());
      }
    };
  return new Proxy(e, {
    get(e, t) {
      if (t === `beginPath`)
        return () => {
          n = new Path2D();
        };
      if (b$.includes(t)) return (...e) => n[t](...e);
      if (t === `stroke`) return (e) => r(e instanceof Path2D ? e : n);
      if (t === `fill`) return (...t) => (t[0] instanceof Path2D ? e.fill(...t) : e.fill(n, ...t));
      if (t === `clip`) return (...t) => (t[0] instanceof Path2D ? e.clip(...t) : e.clip(n, ...t));
      let i = e[t];
      return typeof i == `function` ? i.bind(e) : i;
    },
    set(e, t, n) {
      return ((e[t] = n), !0);
    },
  });
}
var S$ = (e) => {
    let t = _$.get(e);
    return t ? y$(t, !0) : e;
  },
  C$ = (...e) => e.forEach((e) => e && (e.width = e.height = 0));
function w$(e, t) {
  (e.save(), e.setTransform(1, 0, 0, 1, 0, 0), e.drawImage(t, 0, 0), e.restore());
}
function T$(e, t, n) {
  let r = e.pts,
    i = r.length,
    a = 0,
    o = 0,
    s = [0];
  for (let e = 0; e < i; e++) {
    let t = r[e],
      n = r[(e + 1) % i];
    ((a += t[0] * n[1] - n[0] * t[1]), (o += Math.hypot(n[0] - t[0], n[1] - t[1])), s.push(o));
  }
  let c = a > 0 ? 1 : -1,
    l = Math.max(3, Math.round(o / (t * 14 + 10))),
    u = m$(n, l),
    d = [],
    f = n() * t * 3,
    p = 0;
  for (; f < o - t;) {
    for (; s[p + 1] < f;) p++;
    let e = r[(p - 1 + i) % i],
      a = r[(p + 1) % i],
      m = a[0] - e[0],
      h = a[1] - e[1],
      g = Math.hypot(m, h) || 1,
      _ = t * (0.45 + 2 * u((f / o) * l));
    (n() < 0.1 && (_ *= 2),
      d.push([r[p][0] + ((c * h) / g) * _, r[p][1] - ((c * m) / g) * _]),
      (f += Math.max(5, t * (2.5 + 4.5 * n()))));
  }
  let m = new Path2D(),
    h = [],
    g = d.length;
  (d.forEach((e, t) => (t ? m.lineTo(e[0], e[1]) : m.moveTo(e[0], e[1]))), m.closePath());
  for (let e = 0; e < g; e++) {
    let r = d[(e - 1 + g) % g],
      i = d[e],
      a = d[(e + 1) % g],
      o = i[0] - r[0],
      s = i[1] - r[1];
    if ((o * (a[1] - i[1]) - s * (a[0] - i[0])) * c < 0 && n() < 0.6) {
      let e = Math.hypot(o, s) || 1,
        r = t * (0.5 + n() * 0.9) + 1.5;
      h.push([i[0], i[1], i[0] + (o / e) * r, i[1] + (s / e) * r]);
    }
  }
  return { cut: m, slits: h, sgn: c, verts: d };
}
function E$(e, t, n, r) {
  let i = e.pts,
    a = i.length,
    o = Math.max(3, Math.round(a / 9)),
    s = m$(r, o),
    c = new Path2D();
  for (let e = 0; e < a; e++) {
    let r = i[(e - 1 + a) % a],
      l = i[(e + 1) % a],
      u = l[0] - r[0],
      d = l[1] - r[1],
      f = Math.hypot(u, d) || 1,
      p = t * Math.max(0, s((e / a) * o) * 1.6 - 0.45),
      m = i[e][0] + ((n * d) / f) * p,
      h = i[e][1] - ((n * u) / f) * p;
    e ? c.lineTo(m, h) : c.moveTo(m, h);
  }
  return (c.closePath(), c);
}
function D$(e, t, n, r, { spillAmp: i = Math.max(1.5, n * 0.9) } = {}) {
  let a = cQ(e.seed + t.length),
    o = t.map((e) => T$(e, n, a));
  e.cut = { paths: t, cuts: o, rim: n };
  let s = new Path2D();
  t.forEach((e, t) => {
    (s.addPath(e), s.addPath(E$(e, i, o[t].sgn, a)));
  });
  let { g: c } = e;
  (c.save(), c.clip(s, `nonzero`), r(c), c.restore());
}
var O$ = 5.6;
function k$(e, { paths: t, cuts: n, rim: r }, i) {
  let { w: a, h: o } = i,
    s = r * 0.45,
    c = cQ(i.seed + 9),
    l = (r, i, a) => {
      (e.save(), e.translate(r, i), (e.fillStyle = e.strokeStyle = a), (e.lineWidth = s * 2));
      for (let t of n) e.fill(t.cut);
      for (let n of t) (e.stroke(n), e.fill(n));
      e.restore();
    },
    u = O$ * 0.45,
    d = O$ * 0.9;
  (l(3.02, 5.84, `rgba(38,22,8,0.6)`),
    l(u, d, gQ(e, i$(), 0, 0, i.flute)),
    l(0, 0, gQ(e, JQ(), c() * 256, c() * 256, i.flute)),
    e.save(),
    (e.globalCompositeOperation = `source-atop`),
    (e.fillStyle = `rgba(${Math.round(150 + c() * 110)},${Math.round(110 + c() * 90)},${Math.round(60 + c() * 100)},${(0.1 + c() * 0.1).toFixed(3)})`),
    e.fillRect(0, 0, a, o),
    (e.fillStyle =
      c() < 0.5
        ? `rgba(255,248,230,${(c() * 0.09).toFixed(3)})`
        : `rgba(30,18,8,${(c() * 0.09).toFixed(3)})`),
    e.fillRect(0, 0, a, o));
  for (let t = 0, n = 2 + Math.floor(c() * 3); t < n; t++) {
    let t = c() * a,
      n = c() * o,
      r = (0.15 + c() * 0.4) * Math.max(a, o),
      i = c() < 0.65,
      s = i ? `96,58,20` : `255,238,206`,
      l = e.createRadialGradient(t, n, 0, t, n, r);
    (l.addColorStop(0, `rgba(${s},${i ? 0.08 + c() * 0.07 : 0.06 + c() * 0.06})`),
      l.addColorStop(1, `rgba(${s},0)`),
      (e.fillStyle = l),
      e.fillRect(t - r, n - r, r * 2, r * 2));
  }
  if ((Math.max(a, o) > 260 && c() < 0.8 && n$(e, a, o, c), Math.max(a, o) > 260 && c() < 0.75)) {
    let t = Math.min(a, o) * (0.07 + c() * 0.08),
      n = c(),
      r = p$(
        h$(
          n < 0.5 ? (c() < 0.5 ? t * 0.5 : a - t * 0.5) : c() * a,
          n < 0.5 ? c() * o : c() < 0.5 ? t * 0.5 : o - t * 0.5,
          t * (0.9 + c() * 0.8),
          t * (0.5 + c() * 0.6),
          14,
          c,
          0.32,
          c() * 3,
        ),
        c,
        4,
      );
    ((e.fillStyle = gQ(e, t$(), c() * 256, c() * 64, i.flute)),
      e.fill(r),
      e.save(),
      e.clip(r),
      (e.strokeStyle = `rgba(60,36,14,0.4)`),
      (e.lineWidth = 2.4),
      e.translate(1, 1.4),
      e.stroke(r),
      e.restore(),
      (e.strokeStyle = `rgba(255,250,236,0.85)`),
      (e.lineWidth = 1.6),
      e.setLineDash([2 + c() * 4, 1 + c() * 2]),
      e.stroke(r),
      e.setLineDash([]));
  }
  if (Math.max(a, o) > 150 && c() < 0.7) {
    let t = c() * a,
      n = c() * o,
      r = (0.12 + c() * 0.2) * Math.max(a, o),
      i = e.createRadialGradient(t, n, 0, t, n, r);
    (i.addColorStop(0, `rgba(120,80,30,0.03)`),
      i.addColorStop(0.82, `rgba(120,80,30,0.04)`),
      i.addColorStop(0.94, `rgba(90,55,20,0.16)`),
      i.addColorStop(1, `rgba(90,55,20,0)`),
      (e.fillStyle = i),
      e.fillRect(t - r, n - r, r * 2, r * 2));
  }
  e.restore();
  for (let t of n)
    (e.save(),
      e.clip(t.cut),
      (e.lineWidth = 1.6),
      (e.strokeStyle = `rgba(255,242,214,0.6)`),
      e.translate(0.6, 0.8),
      e.stroke(t.cut),
      (e.strokeStyle = `rgba(255,250,236,0.75)`),
      (e.lineWidth = 1.1),
      e.setLineDash([1.5 + c() * 3, 2 + c() * 6, 0.8 + c() * 2, 3 + c() * 8]),
      e.stroke(t.cut),
      e.setLineDash([]),
      (e.strokeStyle = `rgba(46,26,8,0.45)`),
      e.translate(-1.2, -1.6),
      e.stroke(t.cut),
      e.restore());
  (e.save(), (e.strokeStyle = `rgba(46,26,10,0.7)`), (e.lineWidth = 0.8));
  for (let t of n)
    for (let [n, r, i, a] of t.slits) (e.beginPath(), e.moveTo(n, r), e.lineTo(i, a), e.stroke());
  e.restore();
}
function A$(e, { cuts: t }, n) {
  let { w: r, h: i } = n,
    a = cQ(n.seed + 31);
  (e.save(), (e.globalCompositeOperation = `source-atop`));
  let o = e.createLinearGradient(0, 0, r, i);
  (o.addColorStop(0, `rgba(255,246,226,0.12)`),
    o.addColorStop(0.5, `rgba(255,246,226,0)`),
    o.addColorStop(1, `rgba(40,20,5,${Math.min(0.22, 0.08 + Math.max(r, i) / 1800)})`),
    (e.fillStyle = o),
    e.fillRect(0, 0, r, i));
  let s = Math.max(r, i),
    c = Math.floor(s / 600) + +(s > 180 && a() < 0.4),
    l = Math.floor(s / 140);
  for (let t = 0; t < c; t++) {
    let t = a() < 0.6,
      n = 0.15 + a() * 0.7,
      o = (a() - 0.5) * 0.25,
      s = t ? r * n : -10,
      c = t ? -10 : i * n,
      l = t ? r * n + i * o : r + 10,
      u = t ? i + 10 : i * n + r * o,
      d = Math.hypot(l - s, u - c),
      f = -(u - c) / d,
      p = (l - s) / d,
      m = e.createLinearGradient(s, c, s + f * 14, c + p * 14);
    (m.addColorStop(0, `rgba(40,20,5,0.16)`),
      m.addColorStop(1, `rgba(40,20,5,0)`),
      e.save(),
      (e.lineCap = `round`),
      (e.fillStyle = m),
      e.beginPath(),
      e.moveTo(s, c),
      e.lineTo(l, u),
      e.lineTo(l + f * 14, u + p * 14),
      e.lineTo(s + f * 14, c + p * 14),
      e.fill());
    for (let [t, n, r] of [
      [`rgba(255,240,210,0.32)`, 1, -0.6],
      [`rgba(50,28,10,0.28)`, 0.9, 0.6],
    ]) {
      ((e.strokeStyle = t), (e.lineWidth = n), e.beginPath(), e.moveTo(s + f * r, c + p * r));
      for (let t = 0.05; t <= 1; t += 0.05)
        e.lineTo(
          s + (l - s) * t + f * (r + (a() - 0.5) * 1.2),
          c + (u - c) * t + p * (r + (a() - 0.5) * 1.2),
        );
      e.stroke();
    }
    e.restore();
  }
  let u = [];
  for (let e of t) {
    let t = e.verts,
      n = t.length;
    if (!(n < 4))
      for (let r = 0; r < n; r++) {
        let i = t[(r - 1 + n) % n],
          o = t[r],
          s = t[(r + 1) % n],
          c = Math.hypot(i[0] - o[0], i[1] - o[1]),
          l = Math.hypot(s[0] - o[0], s[1] - o[1]);
        if (c < 6 || l < 6) continue;
        let d = (i[0] - o[0]) / c,
          f = (i[1] - o[1]) / c,
          p = (s[0] - o[0]) / l,
          m = (s[1] - o[1]) / l,
          h = Math.acos(Math.max(-1, Math.min(1, d * p + f * m)));
        ((o[0] - i[0]) * (s[1] - o[1]) - (o[1] - i[1]) * (s[0] - o[0])) * e.sgn > 0 &&
          h < 2.4 &&
          u.push({ v: o, ax: d, ay: f, bx: p, by: m, key: a() });
      }
  }
  u.sort((e, t) => e.key - t.key);
  for (let { v: t, ax: n, ay: r, bx: i, by: o } of u.slice(0, l)) {
    let c = Math.max(6, Math.min(60, s * (0.06 + a() * 0.06))),
      l = a() < 0.7,
      u = [t[0] + n * c, t[1] + r * c],
      d = [t[0] + i * c, t[1] + o * c],
      f = (u[0] + d[0]) / 2,
      p = (u[1] + d[1]) / 2,
      m = new Path2D();
    (m.moveTo(t[0] - n * 4 - i * 4, t[1] - r * 4 - o * 4),
      m.lineTo(u[0], u[1]),
      m.lineTo(d[0], d[1]),
      m.closePath());
    let h = e.createLinearGradient(f, p, t[0], t[1]);
    (h.addColorStop(0, l ? `rgba(30,15,5,0.08)` : `rgba(255,246,226,0.06)`),
      h.addColorStop(1, l ? `rgba(30,15,5,0.42)` : `rgba(255,246,226,0.3)`),
      (e.fillStyle = h),
      e.fill(m));
    let g = d[0] - u[0],
      _ = d[1] - u[1],
      v = Math.hypot(g, _) || 1,
      y = t[0] - f,
      b = t[1] - p,
      x = Math.hypot(y, b) || 1,
      S = y / x,
      C = b / x;
    e.lineCap = `round`;
    for (let [t, n, r] of [
      [`rgba(40,22,8,0.42)`, 1.4, 0.5],
      [`rgba(255,240,210,0.55)`, 1.1, -0.9],
    ]) {
      ((e.strokeStyle = t), (e.lineWidth = n), e.beginPath());
      for (let t = 0; t <= 1.001; t += 0.1)
        e.lineTo(u[0] + g * t + S * (r + (a() - 0.5) * 0.8), u[1] + _ * t + C * (r + (a() - 0.5) * 0.8));
      e.stroke();
    }
    ((e.strokeStyle = `rgba(40,22,8,0.3)`), (e.lineWidth = 0.8));
    for (let t = 0, n = 2 + Math.floor(a() * 3); t < n; t++) {
      let t = 0.15 + a() * 0.7,
        n = u[0] + g * t,
        r = u[1] + _ * t,
        i = c * (0.25 + a() * 0.5);
      (e.beginPath(),
        e.moveTo(n + S * 1.5, r + C * 1.5),
        e.lineTo(n + S * i + (a() - 0.5) * v * 0.15, r + C * i + (a() - 0.5) * v * 0.15),
        e.stroke());
    }
  }
  e.restore();
}
function j$(e, { scribble: t = !0, passes: n = 2 } = {}) {
  let { w: r, h: i, k: a } = e,
    o = cQ(e.seed + 5),
    s = g$(r, i, a);
  if ((e.cut && k$(s.g, e.cut, e), SQ(e.g, r, i, o() * 256, o() * 256), t && n > 1)) {
    let t = g$(r, i, a);
    (w$(t.g, e.c), _Q(t.g, r, i, fQ(), o() * 256, o() * 256, e.flute), w$(s.g, t.c), C$(t.c));
  }
  (t && _Q(e.g, r, i, fQ(), o() * 256, o() * 256, e.flute),
    w$(s.g, e.c),
    e.lines && (_Q(e.lines.g, r, i, mQ(), o() * 128, o() * 128, e.flute), w$(s.g, e.lines.c), C$(e.lines.c)),
    e.cut && A$(s.g, e.cut, e));
  let c = g$(r, i, a);
  return (
    $Q(s.g, c.g, r, i, 0.19, o() * 256, o() * 256, e.flute),
    C$(c.c),
    C$(e.c),
    (e.c = s.c),
    (e.g = s.g),
    (e.lines = null),
    (e.done = !0),
    e
  );
}
function M$(e, t, n, r = 1, i = u$) {
  let a = S$(e),
    o = t.pts,
    s = o?.length ?? 0;
  if (((n *= 1.9), a.save(), (a.strokeStyle = i), (a.globalAlpha = r), s < 6)) {
    ((a.lineWidth = n), a.stroke(t), a.restore());
    return;
  }
  let c = cQ(s * 31 + Math.round(o[0][0] * 7 + o[0][1] * 3)),
    l = m$(c, 9),
    u = m$(c, 11),
    d = m$(c, 11),
    f = (e, t, n) => {
      let r = o[((e % s) + s) % s],
        i = (e / s) * 11 + n;
      return [r[0] + (u(i) - 0.5) * t, r[1] + (d(i + 5) - 0.5) * t];
    },
    p = s < 30 ? 1 : 2 + +(c() < 0.4),
    m = Math.floor(c() * s);
  for (let e = 0; e < 2; e++) {
    let t = n * (e === 0 ? 0.45 : 1.1),
      i = e * 3.7;
    a.globalAlpha = r * (e === 0 ? 1 : 0.5);
    for (let r = 0; r < p; r++) {
      if (e === 1 && (r !== Math.floor(c() * p) || c() < 0.4)) continue;
      let o = e === 1 ? 0.5 : 1,
        u = m + Math.floor((r * s) / p) - 1 - Math.floor(c() * 2),
        d = u + Math.floor((s / p) * o) + 2 + Math.floor(c() * 3),
        h = f(d, t, i),
        g = f(d - 1, t, i),
        _ = Math.hypot(h[0] - g[0], h[1] - g[1]) || 1,
        v = n * (0.6 + c() * 1.6),
        y = [h[0] + ((h[0] - g[0]) / _) * v, h[1] + ((h[1] - g[1]) / _) * v];
      for (let r = u; r < d; r += 3) {
        ((a.lineWidth = n * (e === 0 ? 1 : 0.55) * (0.8 + 0.4 * l((r / s) * 9 + i))),
          a.beginPath(),
          a.moveTo(...f(r, t, i)));
        for (let e = r + 1; e <= Math.min(r + 3, d); e++) a.lineTo(...f(e, t, i));
        (r + 3 >= d && a.lineTo(...y), a.stroke());
      }
    }
  }
  a.restore();
}
function N$(e, t, n, r, i, a, o, s, c, l = 1) {
  (e.save(), (e.strokeStyle = u$), (e.globalAlpha = s * 0.55), (e.lineWidth = l * 2.2));
  let u = Math.cos(o),
    d = Math.sin(o),
    f = Math.hypot(r - t, i - n),
    p = (t + r) / 2,
    m = (n + i) / 2;
  e.beginPath();
  let h = 1;
  for (let t = -f / 2; t < f / 2; t += a * 1.4) {
    let n = p - d * t + (c() - 0.5) * a,
      r = m + u * t + (c() - 0.5) * a;
    (e.lineTo(n + (h * u * f) / 2, r + (h * d * f) / 2), (h = -h));
  }
  (e.stroke(), e.restore());
}
function P$(e, t, n, r, i, a, o, s, c, l, u = 0) {
  (e.save(), (e.strokeStyle = o), (e.globalAlpha = s), (e.lineWidth = c));
  for (let o = 0; o < t; o++) {
    let t = n + l() * (i - n),
      o = r + l() * (a - r),
      s = (i - n) * (0.15 + l() * 0.35),
      d = u + (l() - 0.5) * 0.25;
    (e.beginPath(),
      e.moveTo(t, o),
      e.quadraticCurveTo(
        t + Math.cos(d) * s * 0.5,
        o + Math.sin(d) * s * 0.5 + (l() - 0.5) * c * 2,
        t + Math.cos(d) * s,
        o + Math.sin(d) * s,
      ),
      e.stroke());
  }
  e.restore();
}
var F$ = (e) => [parseInt(e.slice(1, 3), 16), parseInt(e.slice(3, 5), 16), parseInt(e.slice(5, 7), 16)],
  I$ = ([e, t, n], r, i = 1) =>
    `rgba(${Math.min(255, Math.round(e * r))},${Math.min(255, Math.round(t * r))},${Math.min(255, Math.round(n * r))},${i})`;
function L$(e, t, n, r, i, a, o, s) {
  let c = F$(a),
    l = i - r;
  (e.save(), (e.lineCap = `round`));
  for (let i = 0; i < s; i++) {
    let i = (n - t) * (0.12 + o() * 0.3),
      a = l * (0.22 + o() * 0.3),
      s = 0.9 + o() * 0.2,
      u = t - i * 0.3 + o() * (n - t + i * 0.3),
      d = r - a * 0.3 + o() * (l + a * 0.3),
      f = (o() - 0.5) * 0.08,
      p = Math.cos(f),
      m = Math.sin(f),
      h = (o() - 0.5) * a * 1.2,
      g = new Path2D();
    (g.moveTo(u, d),
      g.quadraticCurveTo(u + (p * i) / 2 - m * h, d + (m * i) / 2 + p * h, u + p * i, d + m * i),
      (e.globalAlpha = 0.9),
      (e.strokeStyle = I$(c, s)),
      (e.lineWidth = a),
      e.stroke(g));
    for (let t = 0, n = 5 + Math.floor(o() * 6); t < n; t++) {
      let t = (o() - 0.5) * a * 0.85,
        n = o() < 0.5;
      ((e.globalAlpha = 0.12 + o() * 0.2),
        (e.strokeStyle = I$(c, n ? s * 1.18 : s * 0.8)),
        (e.lineWidth = 0.5 + o() * 0.9),
        e.save(),
        e.translate(-m * t, p * t),
        e.stroke(g),
        e.restore());
    }
    ((e.globalAlpha = 0.22),
      (e.lineWidth = 0.9),
      (e.strokeStyle = I$(c, 1.3)),
      e.save(),
      e.translate(m * a * 0.48, -p * a * 0.48),
      e.stroke(g),
      e.restore(),
      (e.strokeStyle = I$(c, 0.62)),
      e.save(),
      e.translate(-m * a * 0.5, p * a * 0.5),
      e.stroke(g),
      e.restore());
  }
  e.restore();
}
function R$(e, t, n, r, i, a, o) {
  for (let [s, c] of i) {
    let i = new Path2D(),
      l = Math.max(4, Math.round((n - t) / 36));
    i.moveTo(t - 10, r + 10);
    for (let e = 0; e <= l; e++) i.lineTo(t - 10 + ((n - t + 20) * e) / l, s + (a() - 0.5) * o * 2);
    (i.lineTo(n + 10, r + 10), i.closePath(), (e.fillStyle = c), e.fill(i));
  }
}
var z$ = 26;
function B$(e, t, n, r = 0.7, i = 0) {
  let a = cQ(11 + i * 7),
    o = t + z$,
    s = v$(e, o, n),
    c = cQ(11),
    l = [
      [-40, -20],
      [-40, -40],
      [-20, -40],
      [e + 20, -40],
      [e + 40, -40],
      [e + 40, -20],
      [e + 40, t + 8],
    ];
  for (let n = 1; n < 10; n++) l.push([e + 40 - ((e + 80) * n) / 10, t + 6 + c() * 12]);
  (l.push([-40, t + 8]),
    D$(
      s,
      [p$(l, c, 2)],
      5,
      (n) => {
        let i = [
          [-20, `#3b5fc9`],
          [r * t * 0.32, `#6f63c9`],
          [r * t * 0.55, `#c86aa8`],
          [r * t * 0.72, `#ff8a4a`],
          [r * t * 0.88, `#ffd23f`],
          [r * t, `#38a6d8`],
          [r * t + (t - r * t) * 0.45, `#2a84c4`],
        ];
        R$(n, 0, e, o, i, c, 7);
        for (let r = i.length - 1; r >= 0; r--) {
          let s = i[r][0],
            c = r + 1 < i.length ? i[r + 1][0] : o + 10;
          L$(n, -20, e + 20, s, c, i[r][1], a, Math.round(24 + ((c - s) / t) * 120 + e / 40));
        }
      },
      { spillAmp: 0 },
    ),
    j$(s, { scribble: !1 }));
  let u = e * 0.62,
    d = new Path2D();
  d.moveTo(u, -10);
  for (let e = 0; e <= o; e += 24) d.lineTo(u + (c() - 0.5) * 1.6, e);
  (s.g.save(),
    (s.g.globalCompositeOperation = `source-atop`),
    (s.g.strokeStyle = `rgba(36,20,6,0.42)`),
    (s.g.lineWidth = 2.2),
    s.g.translate(-0.8, 0),
    s.g.stroke(d),
    s.g.translate(1.6, 0),
    (s.g.strokeStyle = `rgba(255,238,206,0.4)`),
    (s.g.lineWidth = 0.8),
    s.g.stroke(d),
    s.g.restore());
  for (let n = t * 0.08; n < t; n += t * (0.2 + c() * 0.12))
    l$(s.g, u + (c() - 0.5) * 6, n, Math.min(e, t) * 0.1, Math.min(e, t) * 0.035, (c() - 0.5) * 0.25, c);
  let f = s.g.createRadialGradient(
    e / 2,
    t * 0.45,
    Math.min(e, t) * 0.25,
    e / 2,
    t * 0.45,
    Math.hypot(e, t) * 0.65,
  );
  return (
    f.addColorStop(0, `rgba(0,0,0,0)`),
    f.addColorStop(1, `rgba(30,14,30,0.4)`),
    (s.g.globalCompositeOperation = `source-atop`),
    (s.g.fillStyle = f),
    s.g.fillRect(0, 0, e, o),
    (s.g.globalCompositeOperation = `source-over`),
    s
  );
}
function V$(e, t, n = 0) {
  let r = e + e * 0.04 * 2,
    i = v$(r, r, t),
    { g: a } = i,
    o = cQ(21),
    s = r / 2,
    c = e * 0.3,
    l = [];
  for (let t = 0; t < 24; t++) {
    let r = (t / 24) * Math.PI * 2 - Math.PI / 2 + (n * Math.PI) / 12,
      i = t % 2 ? c * 1.08 : e * (t % 4 ? 0.45 : 0.49);
    l.push([s + Math.cos(r) * i, s + Math.sin(r) * i]);
  }
  let u = p$(l, o, 1.2),
    d = p$(h$(s, s, c, c, 18, o, 0.03), o, 1.5);
  (D$(i, [u, d], e * 0.022, (e) => {
    ((e.fillStyle = `#ff9418`),
      e.fillRect(0, 0, r, r),
      P$(e, 14, 0, 0, r, r, `#ffb85a`, 0.4, 3, o, 0.8),
      (e.fillStyle = `#ffd21f`),
      e.fill(d),
      P$(e, 10, s - c, s - c, s + c, s + c, `#ffe27a`, 0.35, 4, o, -0.6));
  }),
    M$(a, u, e * 0.012),
    M$(a, d, e * 0.016));
  let f = y$(i);
  ((f.strokeStyle = u$), (f.lineWidth = e * 0.022));
  for (let e of [-1, 1])
    (f.beginPath(),
      f.arc(s + e * c * 0.36, s - c * 0.12, c * 0.13, 0.15 * Math.PI, 0.85 * Math.PI),
      f.stroke());
  (f.beginPath(),
    f.arc(s, s + c * 0.12, c * 0.3, 0.2 * Math.PI, 0.8 * Math.PI),
    f.stroke(),
    (f.fillStyle = `rgba(240,90,80,0.7)`));
  for (let e of [-1, 1])
    (f.beginPath(),
      f.ellipse(s + e * c * 0.58, s + c * 0.18, c * 0.14, c * 0.09, 0, 0, Math.PI * 2),
      f.fill());
  return (
    (i.strings = [
      [s - c * 0.5, s - c * 0.86],
      [s + c * 0.5, s - c * 0.86],
    ]),
    i
  );
}
function H$(e, t, n, r = 0) {
  let i = e * 0.52,
    a = v$(e, i, n),
    { g: o } = a,
    s = cQ(t + r * 7),
    c = i * 0.8,
    l = [];
  for (let t = 0; t < 5; t++) {
    let n = t === 1 || t === 2;
    l.push({
      x: e * (0.16 + (0.68 * t) / 4),
      y: c - i * (n ? 0.3 : 0.16),
      R: e * (n ? 0.17 : 0.12) * (0.9 + s() * 0.2),
    });
  }
  let u = [],
    d = e * 0.05,
    f = e * 0.95;
  for (let t = d; t <= f + 0.1; t += e / 48) {
    let e = c - i * 0.06;
    for (let n of l) {
      let r = t - n.x;
      Math.abs(r) < n.R && (e = Math.min(e, n.y - Math.sqrt(n.R * n.R - r * r)));
    }
    u.push([t, e]);
  }
  (u.push([f, c]), u.push([e * 0.7, c + i * 0.06]), u.push([e * 0.3, c + i * 0.05]), u.push([d, c]));
  let p = p$(u, s, 1.2);
  return (
    D$(a, [p], e * 0.02, (t) => {
      (R$(
        t,
        0,
        e,
        i,
        [
          [-10, `#fffaf2`],
          [i * 0.68, `#d8cbd6`],
        ],
        s,
        i * 0.04,
      ),
        P$(t, 8, 0, i * 0.2, e, i * 0.6, `#ffffff`, 0.5, 5, s),
        t.save(),
        (t.strokeStyle = u$),
        (t.globalAlpha = 0.35),
        (t.lineWidth = e * 0.007));
      for (let e of l.slice(1, 4))
        (t.beginPath(), t.arc(e.x, e.y + e.R * 0.35, e.R * 0.55, 1.15 * Math.PI, 1.75 * Math.PI), t.stroke());
      t.restore();
    }),
    M$(o, p, e * 0.011),
    (a.strings = [
      [l[1].x, l[1].y - l[1].R * 0.8],
      [l[3].x, l[3].y - l[3].R * 0.8],
    ]),
    a
  );
}
function U$(e, t, n, r = 0) {
  let i = e * 0.5,
    a = v$(e, i, n),
    { g: o } = a,
    s = cQ(t),
    c = p$(
      (r
        ? [
            [0.02, 0.72],
            [0.18, 0.48],
            [0.36, 0.36],
            [0.5, 0.5],
            [0.64, 0.36],
            [0.82, 0.46],
            [0.98, 0.7],
            [0.84, 0.62],
            [0.66, 0.58],
            [0.55, 0.8],
            [0.45, 0.8],
            [0.34, 0.58],
            [0.16, 0.64],
          ]
        : [
            [0.02, 0.42],
            [0.18, 0.12],
            [0.36, 0.2],
            [0.5, 0.5],
            [0.64, 0.2],
            [0.82, 0.1],
            [0.98, 0.4],
            [0.84, 0.32],
            [0.66, 0.42],
            [0.55, 0.72],
            [0.45, 0.72],
            [0.34, 0.42],
            [0.16, 0.34],
          ]
      ).map(([t, n]) => [t * e, n * i]),
      s,
      1.2,
    );
  return (
    D$(a, [c], e * 0.03, (t) => {
      ((t.fillStyle = `#fbfaf6`),
        t.fillRect(0, 0, e, i),
        (t.fillStyle = `#7d8590`),
        t.fillRect(0, 0, e * 0.14, i),
        t.fillRect(e * 0.86, 0, e * 0.14, i),
        (t.fillStyle = `#f2a03a`),
        t.beginPath(),
        t.ellipse(e * 0.5, i * 0.66, e * 0.035, i * 0.05, 0, 0, Math.PI * 2),
        t.fill());
    }),
    M$(o, c, e * 0.022),
    (a.strings = [[e * 0.5, i * 0.5]]),
    a
  );
}
function W$(e, t, n, r, i, a = 0) {
  let o = v$(e, t, i),
    { g: s } = o,
    c = cQ(n + a * 7),
    l = Math.max(90, t * 1.05),
    u = t * 0.22,
    d = t * 0.16,
    f = [];
  for (let t = -l * 0.5; t <= e + l; t += l) {
    let e = a
      ? [
          [0, 0.55],
          [0.3, 0.14],
          [0.54, -0.36],
          [0.7, -0.62],
          [0.84, -0.5],
          [0.8, -0.22],
          [0.9, 0.2],
          [1, 0.55],
        ]
      : [
          [0, 0.55],
          [0.28, 0.1],
          [0.5, -0.42],
          [0.66, -0.7],
          [0.8, -0.55],
          [0.76, -0.3],
          [0.86, 0.15],
          [1, 0.55],
        ];
    for (let [n, r] of e) f.push([t + n * l, u + d + r * d]);
  }
  (f.push([e + l, t]), f.push([-l * 0.5, t]));
  let p = p$(f, c, 1.5);
  D$(o, [p], t * 0.025, (n) => {
    (R$(
      n,
      0,
      e,
      t,
      [
        [-10, r[0]],
        [u + d * 1.3, r[1]],
        [u + d + (t - u - d) * 0.55, r[2]],
      ],
      c,
      d * 0.25,
    ),
      P$(n, Math.round(e / 30), 0, u + d, e, t, r[0], 0.35, 3, c),
      n.save(),
      (n.strokeStyle = `#f4fbff`),
      (n.lineWidth = t * 0.06),
      (n.globalAlpha = 0.9),
      n.translate(0, t * 0.035),
      n.stroke(p),
      n.restore());
  });
  let m = y$(o);
  (M$(s, p, Math.max(1.6, t * 0.018)),
    m.save(),
    (m.strokeStyle = u$),
    (m.lineWidth = Math.max(1.2, t * 0.012)));
  for (let n = -l * 0.5; n <= e + l; n += l) {
    let e = n + l * 0.66,
      r = u + d - 0.25 * d;
    m.beginPath();
    for (let t = 0; t < 1.6 * Math.PI; t += 0.2) {
      let n = d * 0.42 * (1 - t / (2.2 * Math.PI)),
        i = e + Math.cos(t + Math.PI) * n,
        a = r + Math.sin(t + Math.PI) * n;
      t === 0 ? m.moveTo(i, a) : m.lineTo(i, a);
    }
    (m.stroke(), (m.globalAlpha = 0.6), m.beginPath());
    let i = u + d * 2 + c() * (t - u - d * 2) * 0.6;
    (m.moveTo(n + l * 0.1, i),
      m.quadraticCurveTo(n + l * 0.35, i - 4, n + l * 0.6, i),
      m.stroke(),
      (m.globalAlpha = 1));
  }
  return (
    m.restore(),
    (o.sticks = [
      [e * 0.3, t * 0.9],
      [e * 0.7, t * 0.9],
    ]),
    o
  );
}
function G$(e, t, n, r = 0) {
  let i = v$(e, t, n),
    { g: a } = i,
    o = cQ(31),
    s = p$(
      [
        [0.04, 1],
        [0.1, 0.72],
        [0.2, 0.55],
        [0.16, 0.36],
        [0.3, 0.18],
        [0.46, 0.06],
        [0.62, 0.1],
        [0.74, 0.26],
        [0.7, 0.42],
        [0.84, 0.58],
        [0.9, 0.8],
        [0.97, 1],
      ].map(([n, r]) => [n * e, r * t]),
      o,
      2,
    );
  D$(i, [s], e * 0.025, (n) => {
    ((n.fillStyle = `#a08e7a`),
      n.fillRect(0, 0, e, t),
      (n.fillStyle = `#6f5f52`),
      n.fill(
        p$(
          [
            [e * 0.62, -5],
            [e + 5, -5],
            [e + 5, t + 5],
            [e * 0.7, t + 5],
            [e * 0.66, t * 0.5],
          ],
          o,
          3,
        ),
      ));
    for (let r = 0; r < 9; r++) {
      let r = e * (0.2 + o() * 0.6),
        i = t * (0.15 + o() * 0.75),
        a = e * (0.08 + o() * 0.1);
      ((n.fillStyle = o() < 0.5 ? `rgba(255,240,220,0.18)` : `rgba(40,25,15,0.16)`),
        n.fill(p$(h$(r, i, a, a * 0.7, 6, o, 0.25), o, 2)));
    }
    (N$(n, e * 0.55, 0, e, t, 5, 1.1, 0.3, o),
      (n.fillStyle = `#6f9a3a`),
      n.fill(p$(h$(e * (0.46 + r * 0.04), t * 0.08, e * 0.2, t * 0.05, 9, o, 0.2), o, 2)),
      (n.fillStyle = `#f4fbff`),
      n.fill(p$(h$(e * 0.5, t * 0.99, e * (0.55 + r * 0.08), t * (0.06 + r * 0.035), 14, o, 0.25), o, 3)));
  });
  let c = y$(i);
  (M$(a, s, e * 0.016), c.save(), (c.strokeStyle = u$), (c.lineWidth = e * 0.008));
  for (let n = 0; n < 5; n++) {
    let n = e * (0.25 + o() * 0.5),
      r = t * (0.2 + o() * 0.6);
    (c.beginPath(), c.moveTo(n, r));
    for (let i = 0; i < 3; i++)
      ((n += (o() - 0.5) * e * 0.12), (r += t * (0.03 + o() * 0.05)), c.lineTo(n, r));
    c.stroke();
  }
  return (c.restore(), (i.sticks = [[e * 0.5, t * 0.95]]), i);
}
function K$(e, t, n, r = 0) {
  let i = v$(e, t, n),
    { g: a } = i,
    o = cQ(41),
    s = t * 0.36,
    c = p$(
      [
        [0, s - t * 0.02],
        [0.25, s - t * 0.06],
        [0.5, s - t * 0.02],
        [0.7, s + t * 0.06],
        [0.8, s + t * 0.2],
        [0.86, s + t * 0.38],
        [0.95, s + t * 0.5],
        [1, t],
        [0, t],
      ].map(([t, n]) => [t * e, n]),
      o,
      2,
    ),
    l = p$(
      [
        [e * 0.3, s],
        [e * 0.33, s - t * 0.18],
        [e * 0.36, s - t * 0.28],
        [e * 0.39, s - t * 0.28],
        [e * 0.36, s - t * 0.16],
        [e * 0.35, s],
      ],
      o,
      1,
    ),
    u = p$(h$(e * (0.38 + r * 0.03), s - t * (0.3 + r * 0.01), e * 0.2, t * 0.075, 14, o, 0.18), o, 2);
  D$(i, [c, l, u], e * 0.012, (n) => {
    (R$(
      n,
      0,
      e,
      t,
      [
        [-10, `#c39f72`],
        [s + (t - s) * 0.55, `#9c7f60`],
      ],
      o,
      t * 0.03,
    ),
      n.save(),
      (n.strokeStyle = `rgba(70,45,25,0.35)`),
      (n.lineWidth = 2));
    for (let r = 1; r < 7; r++) {
      let i = s + ((t - s) * r) / 7;
      (n.beginPath(), n.moveTo(0, i));
      for (let t = 0; t <= e; t += 24) n.lineTo(t, i + (o() - 0.5) * 6 + t * 0.05);
      n.stroke();
    }
    (n.restore(),
      N$(n, e * 0.6, s, e, t, 5, 1.15, 0.28, o),
      (n.fillStyle = `#7ea444`),
      n.fill(
        p$(
          [
            [-5, s - t * 0.06],
            [e * 0.3, s - t * 0.1],
            [e * 0.62, s - t * 0.04],
            [e * 0.76, s + t * 0.08],
            [e * 0.6, s + t * 0.06],
            [e * 0.3, s + t * 0.03],
            [-5, s + t * 0.04],
          ],
          o,
          2,
        ),
      ),
      (n.fillStyle = `#7a4b2a`),
      n.fill(l),
      (n.fillStyle = `#3f6f3a`),
      n.fill(u),
      P$(n, 6, e * 0.2, s - t * 0.34, e * 0.56, s - t * 0.27, `#5f9150`, 0.6, 4, o));
  });
  let d = y$(i);
  (M$(a, c, e * 0.008),
    M$(a, l, e * 0.007),
    M$(a, u, e * 0.008),
    d.save(),
    (d.strokeStyle = `#3e6a25`),
    (d.lineWidth = 1.6));
  for (let n = 0; n < 18; n++) {
    let n = o() * e * 0.72,
      i = s - t * 0.04 + o() * t * 0.05;
    for (let e = -1; e <= 1; e++)
      (d.beginPath(),
        d.moveTo(n, i),
        d.lineTo(n + e * 4 + (r ? 3 : -1) + (o() - 0.5) * 3, i - 8 - o() * 6),
        d.stroke());
  }
  return (d.restore(), (i.sticks = [[e * 0.5, t * 0.95]]), i);
}
function q$(e, t, n = 0, r = !1) {
  let i = e * 0.86,
    a = v$(e, i, t),
    { g: o } = a,
    s = cQ(51),
    c = (t) => t.map(([t, n]) => [t * e, n * i]),
    l = p$(
      c([
        [0.05, 0.56],
        [0.02, 0.44],
        [0.1, 0.48],
        [0.22, 0.54],
        [0.42, 0.51],
        [0.6, 0.54],
        [0.78, 0.6],
        [0.84, 0.75],
        [0.76, 0.92],
        [0.5, 0.97],
        [0.2, 0.93],
        [0.08, 0.8],
      ]),
      s,
      1.5,
    ),
    u = 0.66,
    d = 0.3,
    f = 0.19,
    p = p$(h$(e * u, i * d, e * f, i * f * 1.08, 16, s, 0.025), s, 1),
    m = p$(
      c([
        [0.56, 0.4],
        [0.78, 0.4],
        [0.8, 0.64],
        [0.54, 0.66],
      ]),
      s,
      1,
    ),
    h = n
      ? [
          p$(
            c([
              [0.8, 0.3],
              [0.95, 0.26],
              [0.99, 0.31],
              [0.93, 0.36],
              [0.8, 0.37],
            ]),
            s,
            0.8,
          ),
          p$(
            c([
              [0.8, 0.39],
              [0.93, 0.42],
              [0.97, 0.47],
              [0.9, 0.5],
              [0.8, 0.45],
            ]),
            s,
            0.8,
          ),
        ]
      : [
          p$(
            c([
              [0.8, 0.31],
              [0.95, 0.33],
              [0.99, 0.38],
              [0.94, 0.43],
              [0.8, 0.42],
            ]),
            s,
            0.8,
          ),
        ],
    g = p$(
      [
        ...h$(e * u, i * d, e * 0.202, i * 0.21720000000000003, 14, s, 0.01, Math.PI).slice(0, 8),
        [e * 0.8405, i * 0.27999999999999997],
        [e * 0.7100000000000001, i * 0.26],
        [e * 0.56, i * 0.31],
        [e * 0.46, i * 0.33999999999999997],
      ],
      s,
      0.6,
    );
  D$(a, r ? [p, m, ...h, g] : [l, p, m, ...h, g], e * 0.022, (t) => {
    ((t.fillStyle = `#ddd8cf`),
      t.fillRect(0, 0, e, i),
      (t.fillStyle = `#7b4a2d`),
      t.fill(p$(h$(e * 0.73, i * 0.7, e * 0.14, i * 0.19, 12, s, 0.05), s, 1)),
      (t.fillStyle = `#3a3532`),
      t.fill(
        p$(
          c([
            [0.02, 0.44],
            [0.16, 0.52],
            [0.14, 0.66],
            [0.04, 0.6],
          ]),
          s,
          1,
        ),
      ),
      N$(t, 0, i * 0.78, e, i, 4, -0.3, 0.22, s),
      (t.fillStyle = `#1f6b4a`),
      t.fill(m),
      t.fill(p),
      P$(t, 4, e * 0.52, i * 0.18, e * 0.8, i * 0.42, `#3fa07a`, 0.6, 3, s, -0.5),
      (t.strokeStyle = `#fbfaf3`),
      (t.lineWidth = i * 0.035),
      t.beginPath(),
      t.moveTo(e * 0.55, i * 0.56),
      t.quadraticCurveTo(e * 0.68, i * 0.6, e * 0.8, i * 0.54),
      t.stroke(),
      (t.fillStyle = `#f08a24`));
    for (let e of h) t.fill(e);
    if (
      ((t.fillStyle = `#23201e`),
      t.fill(g),
      t.save(),
      t.clip(g),
      (t.fillStyle = `rgba(0,0,0,0.35)`),
      t.fillRect(e * 0.47000000000000003, i * 0.27, e * f * 2, i * 0.08),
      (t.strokeStyle = `rgba(255,255,255,0.5)`),
      (t.lineWidth = e * 0.018),
      t.beginPath(),
      t.arc(e * 0.64, i * 0.32, e * f * 0.75, 1.12 * Math.PI, 1.45 * Math.PI),
      t.stroke(),
      (t.strokeStyle = `rgba(255,255,255,0.2)`),
      (t.lineWidth = e * 0.008),
      t.beginPath(),
      t.arc(e * u, i * 0.4, e * f * 1.05, 1.2 * Math.PI, 1.8 * Math.PI),
      t.stroke(),
      t.restore(),
      r)
    )
      return;
    let n = p$(
      c([
        [0.2, 0.62],
        [0.42, 0.58],
        [0.58, 0.66],
        [0.54, 0.8],
        [0.32, 0.82],
        [0.16, 0.74],
      ]),
      s,
      1,
    );
    ((t.fillStyle = `#a9a39a`),
      t.fill(n),
      (t.fillStyle = `#2f5fb3`),
      t.fillRect(e * 0.24, i * 0.7, e * 0.14, i * 0.05),
      M$(t, n, e * 0.01, 0.9));
  });
  let _ = y$(a);
  (r || M$(o, l, e * 0.016), M$(o, m, e * 0.012, r ? 1 : 0.5), M$(o, p, e * 0.016));
  for (let t of h) M$(o, t, e * 0.012);
  M$(o, g, e * 0.013);
  let v = e * 0.73,
    y = i * 0.33499999999999996,
    b = e * 0.075;
  return (
    _.save(),
    (_.lineCap = `round`),
    (_.strokeStyle = u$),
    (_.lineWidth = i * 0.05),
    _.beginPath(),
    _.moveTo(e * 0.465, i * 0.37),
    _.quadraticCurveTo(e * 0.6000000000000001, i * 0.32, v, y),
    _.stroke(),
    (_.strokeStyle = `#efebe3`),
    (_.lineWidth = i * 0.034),
    _.stroke(),
    (_.fillStyle = `#efebe3`),
    _.beginPath(),
    _.ellipse(v, y, b, b * 0.95, 0.15, 0, Math.PI * 2),
    _.fill(),
    (_.fillStyle = `#ff8a1f`),
    _.beginPath(),
    _.ellipse(v + b * 0.06, y, b * 0.66, b * 0.62, 0.15, 0, Math.PI * 2),
    _.fill(),
    (_.fillStyle = `rgba(255,240,200,0.9)`),
    _.beginPath(),
    _.ellipse(v - b * 0.18, y - b * 0.22, b * 0.2, b * 0.13, -0.5, 0, Math.PI * 2),
    _.fill(),
    (_.strokeStyle = u$),
    (_.lineWidth = e * 0.011),
    _.beginPath(),
    _.ellipse(v, y, b, b * 0.95, 0.15, 0, Math.PI * 2),
    _.stroke(),
    _.beginPath(),
    _.ellipse(v + b * 0.06, y, b * 0.66, b * 0.62, 0.15, 0, Math.PI * 2),
    _.stroke(),
    _.restore(),
    (a.sticks = [[e * 0.45, i * 0.9]]),
    a
  );
}
function J$(e, t, n, r = 0) {
  let i = v$(e, t, n),
    { g: a } = i,
    o = cQ(61),
    s = [];
  for (let n = 0; n <= e; n += e / 10)
    s.push([n, t * (0.22 + 0.12 * Math.sin((n / e) * 7 + 1) + o() * 0.04)]);
  (s.push([e, t]), s.push([0, t]));
  let c = p$(s, o, 2);
  D$(i, [c], t * 0.03, (n) => {
    R$(
      n,
      0,
      e,
      t,
      [
        [-10, `#f1d39a`],
        [t * 0.62, `#dcae6c`],
      ],
      o,
      t * 0.05,
    );
  });
  let l = y$(i);
  (M$(a, c, Math.max(1.6, t * 0.014)), l.save(), (l.lineWidth = 2));
  for (let n = 0; n < 9; n++) {
    let n = (0.05 + 0.9 * o()) * e,
      i = t * (0.24 + 0.12 * Math.sin((n / e) * 7 + 1)) + 4;
    for (let e = 0; e < 6; e++) {
      let t = r ? -1 : 1;
      ((l.strokeStyle = e % 2 ? `#6d9a3c` : `#4f7a2a`),
        l.beginPath(),
        l.moveTo(n + e * 2, i),
        l.quadraticCurveTo(
          n + e * 2 + (e - 2.5) * 3 * t + r * 4,
          i - 14,
          n + (e - 2.5) * 7 * t + r * 6,
          i - 22 - o() * 10,
        ),
        l.stroke());
    }
  }
  l.restore();
  let u = e * 0.2,
    d = t * 0.62,
    f = t * 0.13,
    p = [];
  for (let e = 0; e < 10; e++) {
    let t = (e / 10) * Math.PI * 2 - Math.PI / 2 + r * 0.3,
      n = e % 2 ? f * 0.45 : f;
    p.push([u + Math.cos(t) * n, d + Math.sin(t) * n]);
  }
  let m = p$(p, o, 1);
  ((l.fillStyle = `#f07a3a`), l.fill(m), M$(a, m, 1.6));
  for (let [n, i] of [
    [0.72, 0.7],
    [0.8, 0.55],
  ]) {
    let s = p$(h$((n + r * 0.006) * e, (i - r * 0.01) * t, t * 0.06, t * 0.045, 9, o, 0.08), o, 1);
    ((l.fillStyle = `#fff3e4`), l.fill(s), M$(a, s, 1.3));
  }
  return i;
}
function Y$(e, t, n = 0) {
  let r = e * 0.7,
    i = v$(e, r, t),
    { g: a } = i,
    o = cQ(71),
    s = p$(h$(e * 0.5, r * 0.62, e * 0.3, r * 0.22, 14, o, 0.04), o, 1),
    c = p$(h$(e * 0.12, r * (0.35 - n * 0.1), e * 0.11, r * 0.13, 10, o, 0.05), o, 1),
    l = p$(h$(e * 0.88, r * (0.35 - n * 0.1), e * 0.11, r * 0.13, 10, o, 0.05), o, 1),
    u = [
      p$(h$(e * 0.4, r * 0.3, e * 0.06, r * 0.08, 8, o, 0.02), o, 0.5),
      p$(h$(e * 0.6, r * 0.3, e * 0.06, r * 0.08, 8, o, 0.02), o, 0.5),
    ];
  D$(i, [s, c, l, ...u], e * 0.03, (t) => {
    ((t.fillStyle = `#d9482e`),
      t.fillRect(0, 0, e, r),
      N$(t, 0, r * 0.62, e, r, 4, 0.2, 0.25, o),
      (t.fillStyle = `#fff`));
    for (let e of u) t.fill(e);
    t.fillStyle = u$;
    for (let n of [0.41, 0.61]) (t.beginPath(), t.arc(e * n, r * 0.3, e * 0.025, 0, Math.PI * 2), t.fill());
  });
  let d = y$(i);
  for (let t of [s, c, l, ...u]) M$(a, t, e * 0.02);
  (d.save(), (d.strokeStyle = u$), (d.lineWidth = e * 0.025));
  for (let t of [-1, 1])
    for (let n = 0; n < 3; n++)
      (d.beginPath(),
        d.moveTo(e * (0.5 + t * 0.22), r * (0.66 + n * 0.06)),
        d.lineTo(e * (0.5 + t * (0.36 + n * 0.03)), r * (0.82 + n * 0.05)),
        d.stroke());
  return (d.restore(), i);
}
function X$(e, t, n, r, i, a = 0.12, o = 0.012) {
  let s = n - e,
    c = r - t,
    l = Math.min(s, c) * a,
    u = () => (i() - 0.5) * Math.max(s, c) * o * 2,
    d = [
      [e + l * i(), t],
      [n - l * i(), t + u()],
      [n, t + l * i()],
      [n + u(), r - l * i()],
      [n - l * i(), r],
      [e + l * i(), r + u()],
      [e, r - l * i()],
      [e + u(), t + l * i()],
    ],
    f = [];
  return (
    d.forEach((e, t) => {
      let n = d[(t + 1) % 8];
      if ((f.push(e), t % 2 == 0))
        for (let t = 1; t < 3; t++)
          f.push([e[0] + ((n[0] - e[0]) * t) / 3 + u() * 0.4, e[1] + ((n[1] - e[1]) * t) / 3 + u() * 0.4]);
    }),
    f.map(([i, a]) => [Math.min(Math.max(i, e), n), Math.min(Math.max(a, t), r)])
  );
}
function Z$(e, t, n) {
  let r = [],
    i = ``;
  for (let a of e.split(` `)) {
    let e = i ? i + ` ` + a : a;
    i && LQ(e, t) > n ? (r.push(i), (i = a)) : (i = e);
  }
  return (i && r.push(i), r);
}
var Q$ = `AH NAH TRAH`,
  $$ = (e, t = 1) => `rgba(${e[0]},${e[1]},${e[2]},${t})`;
function e1(e, t, n, r) {
  let { g: i } = e;
  i.save();
  for (let [e, a] of t) {
    i.globalCompositeOperation = `source-atop`;
    let t = i.createRadialGradient(e, a, n * 0.8, e, a, n * 2.1);
    (t.addColorStop(0, `rgba(60,34,12,0.55)`),
      t.addColorStop(1, `rgba(60,34,12,0)`),
      (i.fillStyle = t),
      i.fillRect(e - n * 2.2, a - n * 2.2, n * 4.4, n * 4.4),
      (i.globalCompositeOperation = `destination-out`),
      i.beginPath(),
      i.ellipse(e, a, n, n * (0.8 + r() * 0.2), r() * 3, 0, Math.PI * 2),
      i.fill(),
      (i.globalCompositeOperation = `source-over`));
    let o = e + (r() - 0.5) * 4,
      s = a + n + 4 + r() * 5;
    for (let [t, c] of [
      [$$(f$, 0.85), 1.9],
      [$$(d$), 1],
    ])
      ((i.strokeStyle = t),
        (i.lineWidth = c),
        i.beginPath(),
        i.moveTo(e, a - n * 0.3),
        i.quadraticCurveTo(e + (r() - 0.5) * 3, a + n, o, s),
        i.stroke());
    ((i.fillStyle = $$(f$, 0.9)),
      i.beginPath(),
      i.ellipse(e, a - n * 0.35, 2.3, 1.8, r(), 0, Math.PI * 2),
      i.fill(),
      (i.fillStyle = $$(d$)),
      i.beginPath(),
      i.ellipse(e - 0.3, a - n * 0.45, 1.5, 1.1, r(), 0, Math.PI * 2),
      i.fill());
  }
  i.restore();
}
function t1(e, t) {
  let n = e * 0.32,
    r = v$(e, n, t),
    { g: i } = r,
    a = cQ(101),
    o = p$(X$(e * 0.02, n * 0.04, e * 0.98, n * 0.96, a, 0.1), a, 1.5);
  (D$(r, [o], e * 0.014, (t) => {
    ((t.fillStyle = `#fff3c4`), t.fillRect(0, 0, e, n), P$(t, 10, 0, 0, e, n, `#ffe08a`, 0.6, 6, a));
  }),
    M$(i, o, e * 0.008));
  let s = Math.min(n * 0.5, (e * 0.8) / LQ(Q$, 1, 0.8));
  return (
    UQ(y$(r, !0), Q$, e / 2, n * 0.5 + s * 0.5, s, {
      color: u$,
      align: `center`,
      weight: 1.7,
      seed: 3,
      track: 0.8,
    }),
    j$(r, { scribble: !1 }),
    (r.strings = [
      [e * 0.14, n * 0.1],
      [e * 0.86, n * 0.09],
    ]),
    (r.front = !0),
    e1(r, r.strings, Math.max(2.2, e * 0.011), a),
    r
  );
}
var n1 = {
  noteA: { text: `Yeah yeah, we know. Ducks don't do salt water.`, color: `#ffd84a`, doodle: `underline` },
  noteB: {
    text: `But this one goes and does whatever the heck it wants.`,
    color: `#8fd8ff`,
    doodle: `arrow`,
  },
};
function r1(e, t) {
  let n = Math.min(24, Math.max(13, e * 0.088)),
    r = Z$(t, n, e * 0.8);
  return { size: n, rows: r, h: Math.round(n * (1.42 * r.length + 1.9) + e * 0.06) };
}
function i1(e, { text: t, color: n, doodle: r }, i, a, o = !1) {
  let { size: s, rows: c, h: l } = r1(e, t),
    u = v$(e, l, a),
    { g: d } = u,
    f = cQ(i),
    p = p$(X$(3, 3, e - 3, l - 3, f, 0.1, 0.016), f, 1.5);
  (D$(u, [p], 3.5, (t) => {
    ((t.fillStyle = n), t.fillRect(0, 0, e, l), P$(t, 10, 0, 0, e, l, `#ffffff`, 0.35, 6, f));
  }),
    M$(d, p, Math.max(1.8, e * 0.008)));
  let m = y$(u),
    h = l * 0.06 + s * 1.55;
  (c.forEach((t, n) =>
    UQ(y$(u, !0), t, e / 2, h + n * s * 1.42, s, { align: `center`, color: u$, seed: i + n, weight: 1.5 }),
  ),
    m.save(),
    (m.strokeStyle = `#e8322a`),
    (m.lineWidth = Math.max(2, s * 0.16)));
  let g = h + (c.length - 1) * s * 1.42 + s * 0.45;
  if (r === `underline`) {
    let t = LQ(c[c.length - 1], s);
    m.beginPath();
    for (let n = -t / 2; n <= t / 2; n += 4)
      m.lineTo(e / 2 + n, g + Math.sin(n * 0.35) * 2 + (f() - 0.5) * 1.5);
    m.stroke();
  } else {
    let t = e * 0.88,
      n = Math.max(l * 0.62, g - s * 1.2),
      r = e * 0.83,
      i = l * 0.93;
    (m.beginPath(),
      m.moveTo(t, n),
      m.quadraticCurveTo(t + e * 0.04, (n + i) / 2, r, i),
      m.moveTo(r - s * 0.45, i - s * 0.5),
      m.lineTo(r, i),
      m.lineTo(r + s * 0.5, i - s * 0.32),
      m.stroke());
  }
  return (
    m.restore(),
    j$(u, { scribble: !1 }),
    o
      ? ((u.sticks = [[e * 0.5, l * 0.92]]), u)
      : ((u.strings = [
          [e * 0.1, l * 0.05 + 4],
          [e * 0.9, l * 0.05 + 4],
        ]),
        (u.front = !0),
        e1(u, u.strings, Math.max(2.4, e * 0.014), f),
        u)
  );
}
var a1 = {
    backdrop: (e, t, n) => B$(e.backdrop.w, e.backdrop.h, Math.min(t, 1.5) * 0.66, e.horizon, n),
    sun: (e, t, n) => V$(e.sun.w, t, n),
    cloudA: (e, t, n) => H$(e.cloudA.w, 12, t, n),
    cloudB: (e, t, n) => H$(e.cloudB.w, 13, t, n),
    gullA: (e, t, n) => U$(e.gullA.w, 14, t, n),
    gullB: (e, t, n) => U$(e.gullB.w, 15, t, n),
    waveBack: (e, t, n) => W$(e.waveBack.w, e.waveBack.h, 16, [`#7fd8e8`, `#3fa6d8`, `#2f7fc8`], t, n),
    waveMid: (e, t, n) => W$(e.waveMid.w, e.waveMid.h, 17, [`#5cc8e8`, `#2f8fd8`, `#2a6fc0`], t, n),
    waveFront: (e, t, n) => W$(e.waveFront.w, e.waveFront.h, 18, [`#48b8e0`, `#2a78cc`, `#1f56a8`], t, n),
    stack: (e, t, n) => G$(e.stack.w, e.stack.h, t, n),
    cliff: (e, t, n) => K$(e.cliff.w, e.cliff.h, t, n),
    duck: (e, t, n) => q$(e.duck.w, t, n),
    dune: (e, t, n) => J$(e.dune.w, e.dune.h, t, n),
    crab: (e, t, n) => Y$(e.crab.w, t, n),
    sign: (e, t) => t1(e.sign.w, t),
    noteA: (e, t) => i1(e.noteA.w, n1.noteA, 131, t, !e.portrait),
    noteB: (e, t) => i1(e.noteB.w, n1.noteB, 141, t, !e.portrait),
    peek: (e, t, n) => q$(e.peek.w, t, n),
  },
  o1 = (e, t, n, r = 0) => {
    let i = a1[e](t, n, r);
    return i.done ? i : j$(i);
  };
function s1(e, t) {
  let n = Math.round(e * 0.6),
    r = v$(e, n, t),
    { g: i } = r,
    a = cQ(151),
    o = h$(e * 0.47, n * 0.4, e * 0.44, n * 0.34, 16, a, 0.05),
    s = p$(
      [...o.slice(0, 3), [e * 0.8, n * 0.74], [e * 0.97, n * 0.97], [e * 0.62, n * 0.74], ...o.slice(3)],
      a,
      1.5,
    );
  (D$(r, [s], 3, (t) => {
    ((t.fillStyle = `#fff6dc`), t.fillRect(0, 0, e, n));
  }),
    M$(i, s, Math.max(1.6, e * 0.012)));
  let c = Math.min(n * 0.3, (e * 0.6) / (LQ(`wait pls`, 1) || 1));
  return (
    UQ(y$(r, !0), `wait pls`, e * 0.47, n * 0.4 + c * 0.4, c, {
      align: `center`,
      color: u$,
      seed: 77,
      weight: 1.5,
    }),
    j$(r, { scribble: !1 }),
    r
  );
}
function c1(e, t, n) {
  let r = v$(e, t, n),
    { g: i } = r,
    a = cQ(121),
    o = p$(X$(8, 8, e - 8, t - 8, a, 0.06, 0.006), a, 1.5);
  return (
    D$(r, [o], 3.2, (n) => {
      ((n.fillStyle = `#ffe9a8`), n.fillRect(0, 0, e, t), P$(n, 12, 0, 0, e, t, `#ffd27a`, 0.5, 8, a));
    }),
    M$(i, o, 2.2),
    M$(i, p$(X$(17, 17, e - 8 - 9, t - 8 - 9, a, 0.05, 0.008), a, 2), 1.4, 0.8, `#e8322a`),
    j$(r, { scribble: !1 }),
    l$(r.g, 22, 14, 46, 15, -0.6, a),
    l$(r.g, e - 8 - 14, 14, 46, 15, 0.55, a),
    r
  );
}
function l1(e, t, n, r, i = 1) {
  let a = v$(e, t, r),
    { g: o } = a,
    s = cQ(i),
    c = p$(X$(3, 3, e - 3, t - 3, s, 0.18, 0.02), s, 1);
  (D$(
    a,
    [c],
    2,
    (r) => {
      ((r.fillStyle = n), r.fillRect(0, 0, e, t));
    },
    { spillAmp: 1.5 },
  ),
    M$(o, c, 1.6),
    j$(a, { scribble: !1 }));
  let l = a.c.toDataURL(`image/png`);
  return (C$(a.c), l);
}
function u1(e, t, n, r = 1, i = null) {
  let a = v$(e, e, n),
    { g: o } = a,
    s = cQ(r),
    c = e / 2,
    l = p$(h$(c, c, c - 3, c - 3, Math.max(10, Math.round(e / 5)), s, 0.025), s, 0.8);
  (D$(
    a,
    [l],
    Math.max(1.5, e * 0.03),
    (n) => {
      ((n.fillStyle = t), n.fillRect(0, 0, e, e));
    },
    { spillAmp: 1.2 },
  ),
    M$(o, l, Math.max(1.4, e * 0.022)),
    i && M$(o, p$(h$(c, c, c * 0.7, c * 0.7, 14, s, 0.04), s, 1), Math.max(1.2, e * 0.018), 0.85, i),
    j$(a, { scribble: !1 }));
  let u = a.c.toDataURL(`image/png`);
  return (C$(a.c), u);
}
function d1(e, t, n) {
  let r = v$(e, e, n),
    { g: i } = r,
    a = cQ(t ? 61 : 62),
    o = (t) => t.map(([t, n]) => [t * e, n * e]),
    s = p$(h$(e * 0.38, e * 0.38, e * 0.24, e * 0.24, 14, a, 0.02), a, 0.4),
    c = p$(
      o([
        [0.24, 0.5],
        [0.52, 0.5],
        [0.58, 0.97],
        [0.12, 0.97],
      ]),
      a,
      0.4,
    ),
    l = t
      ? [
          p$(
            o([
              [0.56, 0.26],
              [0.99, 0.22],
              [0.97, 0.33],
              [0.6, 0.42],
            ]),
            a,
            0.3,
          ),
          p$(
            o([
              [0.6, 0.48],
              [0.95, 0.56],
              [0.92, 0.65],
              [0.57, 0.57],
            ]),
            a,
            0.3,
          ),
        ]
      : [
          p$(
            o([
              [0.56, 0.3],
              [0.99, 0.37],
              [0.98, 0.48],
              [0.58, 0.55],
            ]),
            a,
            0.3,
          ),
        ],
    u = e * 0.47,
    d = e * 0.34,
    f = e * 0.115,
    p = p$(h$(u, d, f, f * 0.95, 12, a, 0.02), a, 0.3),
    m = p$(
      [
        ...h$(e * 0.38, e * 0.38, e * 0.25, e * 0.25, 14, a, 0.01, Math.PI).slice(0, 8),
        [e * 0.63, e * 0.32],
        [e * 0.38, e * 0.29],
        [e * 0.13, e * 0.35],
      ],
      a,
      0.5,
    );
  D$(r, [s, c, p, ...l], Math.max(1.2, e * 0.035), (t) => {
    ((t.fillStyle = `#2f7d4f`),
      t.fillRect(0, 0, e, e),
      (t.fillStyle = `#8a5236`),
      t.fillRect(0, e * 0.8, e, e),
      (t.fillStyle = `#f2a52c`));
    for (let e of l) t.fill(e);
    ((t.fillStyle = `#23201e`),
      t.fill(m),
      t.save(),
      t.clip(m),
      (t.strokeStyle = `rgba(255,255,255,0.45)`),
      (t.lineWidth = e * 0.03),
      t.beginPath(),
      t.arc(e * 0.36, e * 0.4, e * 0.19, 1.15 * Math.PI, 1.5 * Math.PI),
      t.stroke(),
      t.restore());
  });
  for (let t of [s, ...l]) M$(i, t, Math.max(0.9, e * 0.024));
  (M$(i, c, Math.max(0.9, e * 0.024), 0.45), M$(i, m, Math.max(0.9, e * 0.02)));
  let h = y$(r);
  ((h.strokeStyle = `#fbfaf3`),
    (h.lineWidth = e * 0.06),
    h.beginPath(),
    h.moveTo(e * 0.16, e * 0.77),
    h.lineTo(e * 0.56, e * 0.76),
    h.stroke(),
    (h.lineCap = `round`),
    (h.strokeStyle = u$),
    (h.lineWidth = e * 0.075),
    h.beginPath(),
    h.moveTo(e * 0.14, e * 0.42),
    h.quadraticCurveTo(e * 0.3, e * 0.33, u, d),
    h.stroke(),
    (h.strokeStyle = `#efebe3`),
    (h.lineWidth = e * 0.05),
    h.stroke(),
    (h.fillStyle = `#efebe3`),
    h.beginPath(),
    h.ellipse(u, d, f, f * 0.95, 0.15, 0, Math.PI * 2),
    h.fill(),
    (h.fillStyle = `#ff8a1f`),
    h.beginPath(),
    h.ellipse(u + f * 0.06, d, f * 0.66, f * 0.62, 0.15, 0, Math.PI * 2),
    h.fill(),
    (h.fillStyle = `rgba(255,240,200,0.9)`),
    h.beginPath(),
    h.ellipse(u - f * 0.2, d - f * 0.22, f * 0.2, f * 0.13, -0.5, 0, Math.PI * 2),
    h.fill(),
    (h.strokeStyle = u$),
    (h.lineWidth = Math.max(0.9, e * 0.02)),
    h.beginPath(),
    h.ellipse(u, d, f, f * 0.95, 0.15, 0, Math.PI * 2),
    h.stroke(),
    h.beginPath(),
    h.ellipse(u + f * 0.06, d, f * 0.66, f * 0.62, 0.15, 0, Math.PI * 2),
    h.stroke(),
    j$(r, { scribble: !1 }));
  let g = r.c.toDataURL(`image/png`);
  return (C$(r.c), g);
}
function f1() {
  let e = document.createElement(`canvas`);
  return (
    (e.width = e.height = 256),
    e.getContext(`2d`).drawImage(JQ(), 0, 0, 256, 256),
    e.toDataURL(`image/png`)
  );
}
var p1 = () => Math.min(window.devicePixelRatio || 1, 2),
  m1 = (e) => `url(${e})`;
function h1(e, t, n, r) {
  let i = WQ(t, n, r);
  (i.setAttribute(`aria-hidden`, `true`), e.replaceChildren(i));
}
function g1(e) {
  e.classList.add(`crayon`);
  let t = p1(),
    n = e.querySelector(`button`),
    r = e.querySelector(`input`),
    i = n.offsetWidth || 34;
  (e.style.setProperty(`--duck-on`, m1(d1(i, !0, t))),
    e.style.setProperty(`--duck-off`, m1(d1(i, !1, t))),
    e.style.setProperty(`--thumb`, m1(u1(24, `#ffb030`, t, 7))),
    e.style.setProperty(`--track`, m1(l1(Math.max(40, r.offsetWidth), 12, `#d8c49c`, t, 9))),
    e.style.setProperty(`--board`, m1(l1(e.offsetWidth, e.offsetHeight, `#fff3d6`, t, 8))),
    n.addEventListener(`click`, () => {
      (n.classList.remove(`quack`, `hush`),
        n.offsetWidth,
        n.classList.add(n.getAttribute(`aria-pressed`) === `true` ? `quack` : `hush`));
    }),
    n.addEventListener(`animationend`, () => n.classList.remove(`quack`, `hush`)));
}
function _1(e) {
  e.classList.add(`crayon`);
  let t = p1(),
    n = e.querySelector(`.stick`),
    r = n.querySelector(`.knob`);
  (n.style.setProperty(`--disc`, m1(u1(n.offsetWidth, `#fff3d6`, t, 11, `#c8a46e`))),
    n.style.setProperty(`--knob`, m1(u1(r.offsetWidth, `#ffb030`, t, 12))),
    n.style.setProperty(`--knob-run`, m1(u1(r.offsetWidth, `#e8322a`, t, 13))));
  let i = { KeyQ: `#ffd84a`, Space: `#8fd8ff` };
  e.querySelectorAll(`button`).forEach((e, n) => {
    (e.style.setProperty(`--btn`, m1(u1(e.offsetWidth, i[e.dataset.key] ?? `#fff3d6`, t, 20 + n))),
      h1(e, e.textContent.trim(), 15, { color: u$, weight: 1.5, seed: 30 + n }));
  });
}
function v1(e, { touch: t = !1, ms: n = 9e3 } = {}) {
  let r = document.createElement(`div`);
  ((r.id = `hint`),
    r.setAttribute(`role`, `note`),
    r.setAttribute(`aria-label`, e.replace(/\n/g, ` `)),
    r.classList.toggle(`top`, t),
    h1(r, e, t ? 13.5 : 14.5, { color: u$, weight: 1.4, seed: 5 }),
    document.body.append(r),
    r.style.setProperty(`--board`, m1(l1(r.offsetWidth, r.offsetHeight, `#fff6dc`, p1(), 14))),
    requestAnimationFrame(() => r.classList.add(`on`)));
  let i = !1,
    a = () => {
      i || ((i = !0), r.classList.remove(`on`), setTimeout(() => r.remove(), 600));
    };
  setTimeout(a, n);
  let o = null;
  (r.addEventListener(`pointerdown`, (e) => {
    if (!(i || o)) {
      o = {
        id: e.pointerId,
        x0: e.clientX,
        y0: e.clientY,
        x: e.clientX,
        y: e.clientY,
        t: e.timeStamp,
        vx: 0,
        vy: 0,
      };
      try {
        r.setPointerCapture(e.pointerId);
      } catch {}
      (r.classList.add(`drag`), e.preventDefault());
    }
  }),
    r.addEventListener(`pointermove`, (e) => {
      if (!o || e.pointerId !== o.id) return;
      let t = Math.max(1, e.timeStamp - o.t) / 1e3;
      ((o.vx = o.vx * 0.5 + ((e.clientX - o.x) / t) * 0.5),
        (o.vy = o.vy * 0.5 + ((e.clientY - o.y) / t) * 0.5),
        (o.x = e.clientX),
        (o.y = e.clientY),
        (o.t = e.timeStamp));
      let n = o.x - o.x0,
        i = o.y - o.y0;
      r.style.transform = `translate(calc(-50% + ${n.toFixed(1)}px), ${i.toFixed(1)}px) rotate(${(n * 0.06).toFixed(2)}deg)`;
    }));
  let s = (e) => {
    if (!o || e.pointerId !== o.id) return;
    let t = o.x - o.x0,
      n = o.y - o.y0,
      s = Math.hypot(o.vx, o.vy);
    if (((o = null), r.classList.remove(`drag`), Math.hypot(t, n) < 6)) return a();
    if (Math.hypot(t, n) > 90 || s > 700) {
      let e = Math.max(1, Math.hypot(t, n)),
        a = (t / e) * (innerWidth + 200),
        o = (n / e) * (innerHeight + 200);
      ((i = !0),
        r.classList.add(`fling`),
        (r.style.transform = `translate(calc(-50% + ${a.toFixed(0)}px), ${o.toFixed(0)}px) rotate(${(t * 0.5).toFixed(0)}deg)`),
        setTimeout(() => r.remove(), 600));
      return;
    }
    r.style.transform = ``;
  };
  return (r.addEventListener(`pointerup`, s), r.addEventListener(`pointercancel`, s), a);
}
function y1(e, t) {
  let n = p1(),
    r = (e, t, n = {}) => {
      let r = WQ(e, t, { color: u$, weight: 1.4, ...n });
      return (r.setAttribute(`aria-hidden`, `true`), r);
    };
  (h1(e, `i`, 24, { color: u$, weight: 2, seed: 9 }),
    e.style.setProperty(`--disc`, m1(u1(44, `#fff3d6`, n, 77))));
  let i = [...document.querySelectorAll(`#loader .credits a`)].map((e) => e.cloneNode(!0)),
    a = document.querySelector(`#loader .duck-credit`).cloneNode(!0),
    o = [
      [`W A S D`, `or the arrow keys: move`, 84],
      [`Shift`, `run`, 81],
      [`Space`, `fly`, 82],
      [`Q`, `quack`, 83],
      [`drag`, `look around`, 84],
      [`wheel`, `zoom`, 85],
    ],
    s = !1;
  function c() {
    s = !0;
    let e = document.createElement(`button`);
    ((e.type = `button`),
      (e.className = `close`),
      e.setAttribute(`aria-label`, `Close`),
      e.append(r(`x`, 16, { weight: 1.8, seed: 4 })),
      e.addEventListener(`click`, () => l(!1)));
    let c = document.createElement(`div`);
    ((c.className = `title`), c.append(r(Q$, 20, { weight: 1.7, track: 0.8, seed: 3 })));
    let u = document.createElement(`div`);
    u.className = `credits`;
    let d = document.createElement(`div`);
    ((d.className = `who`),
      d.append(
        r(
          `A WebGPU project by
Marco Ludovico Perego
built with Three.js`,
          14,
          { weight: 1.3, seed: 51 },
        ),
      ),
      u.append(d, ...i));
    let f = document.createElement(`div`);
    ((f.className = `how`), f.append(r(`How to play`, 16, { seed: 61 })));
    let p = document.createElement(`div`);
    ((p.className = `keys`),
      o.forEach(([e, t, n], i) => {
        let a = document.createElement(`span`),
          o = document.createElement(`span`);
        ((a.className = `key`),
          (o.className = `what`),
          a.append(r(e, 13, { weight: 1.5, seed: 70 + i })),
          o.append(r(t, 13.5, { seed: n })),
          p.append(a, o));
      }));
    let m = document.createElement(`p`);
    ((m.className = `sr`),
      (m.textContent = `ah nah trah. A WebGPU project by Marco Ludovico Perego, built with Three.js. How to play: ${o.map(([e, t]) => `${e}, ${t}`).join(`; `)}.`),
      t.append(e, c, u, a, f, p, m),
      (t.hidden = !1),
      t.style.setProperty(`--board`, m1(l1(t.offsetWidth, t.offsetHeight, `#fff6dc`, n, 14))),
      e.style.setProperty(`--disc`, m1(u1(28, `#ffd84a`, n, 33))),
      u.style.setProperty(`--disc`, m1(u1(34, `#fff6dc`, n, 61))),
      p
        .querySelectorAll(`.key`)
        .forEach((e, t) =>
          e.style.setProperty(`--chip`, m1(l1(e.offsetWidth, e.offsetHeight, `#f6ead0`, n, 90 + t))),
        ));
  }
  function l(n = t.hidden) {
    (n && !s && c(),
      (t.hidden = !n),
      e.setAttribute(`aria-expanded`, String(n)),
      requestAnimationFrame(() => t.classList.toggle(`on`, n)));
  }
  return (
    e.addEventListener(`click`, () => l()),
    window.addEventListener(`keydown`, (e) => {
      e.key === `Escape` && !t.hidden && l(!1);
    }),
    document.addEventListener(`pointerdown`, (n) => {
      !t.hidden && !t.contains(n.target) && !e.contains(n.target) && l(!1);
    }),
    (e.hidden = !1),
    l
  );
}
var b1 = (e) => {
  e.style.setProperty(`display`, `none`, `important`);
  let t = e.parentElement;
  t &&
    t !== document.body &&
    t !== document.documentElement &&
    t.children.length === 1 &&
    t.style.setProperty(`display`, `none`, `important`);
};
function x1() {
  let e = () => {
    (document.querySelectorAll(`iframe`).forEach(b1),
      new MutationObserver((e) => {
        for (let t of e)
          for (let e of t.addedNodes)
            e.nodeType === 1 && (e.tagName === `IFRAME` ? b1(e) : e.querySelectorAll(`iframe`).forEach(b1));
      }).observe(document.documentElement, { childList: !0, subtree: !0 }));
  };
  document.readyState === `complete` ? e() : window.addEventListener(`load`, e, { once: !0 });
}
var S1 = `#version 300 es
in vec2 aCorner;
uniform vec2 uRes, uRectMin, uRectMax, uAnchor, uPos, uPivot, uShift;
uniform vec4 uUv;           // origine e misura (px del pezzo) di una ripetizione della texture
uniform float uRot, uScaleX;
out vec2 vUv;
void main() {
	vec2 local = mix( uRectMin, uRectMax, aCorner );
	vUv = ( local - uUv.xy ) / uUv.zw;
	vec2 p = local - uAnchor - uPivot;
	p.x *= uScaleX;
	float c = cos( uRot ), s = sin( uRot );
	p = vec2( c * p.x - s * p.y, s * p.x + c * p.y ) + uPivot;
	vec2 q = ( uPos + p + uShift ) / uRes * 2.0 - 1.0;
	gl_Position = vec4( q.x, - q.y, 0.0, 1.0 );
}`,
  C1 = `#version 300 es
precision mediump float;
#define SAT 0.8
in vec2 vUv;
uniform sampler2D uTex;
uniform int uMode;          // 0 texture, 1 ombra della texture, 2 colore pieno (ombre dei bastoncini)
uniform vec4 uColor;
uniform float uBias, uLight;
uniform vec2 uPx;           // dimensioni del canvas in px del device
uniform vec2 uSpot;
out vec4 o;
void main() {
	if ( uMode == 1 ) {
		float a = texture( uTex, vUv, uBias ).a * uColor.a * uLight;
		o = vec4( uColor.rgb * a, a );
		return;
	}
	vec4 c = uMode == 0 ? texture( uTex, vUv ) : vec4( uColor.rgb * uColor.a, uColor.a );
	// colori un po' smorzati (SAT): i pastelli puri erano troppo sgargianti; la luminanza resta
	c.rgb = mix( vec3( dot( c.rgb, vec3( 0.2126, 0.7152, 0.0722 ) ) ), c.rgb, SAT );
	// faro: pieno al centro alto, i lati più scuri; luce calda
	vec2 q = vec2( gl_FragCoord.x / uPx.x, 1.0 - gl_FragCoord.y / uPx.y );
	float d = length( ( q - uSpot ) * vec2( uPx.x / uPx.y, 1.0 ) );
	float light = uLight * mix( 0.62, 1.1, 1.0 - smoothstep( 0.2, 1.25, d ) );
	// da foto (2026-10-12 sera): un po' di contrasto (curva a S), la grana della pellicola fissa (rumore per
	// pixel dello schermo), i colori un filo più caldi e meno saturi. Sui valori senza l'alfa premoltiplicata
	vec3 col = c.rgb * light * vec3( 1.0, 0.97, 0.91 );
	if ( c.a > 0.002 ) {
		vec3 u = col / c.a;
		u = mix( u, u * u * ( 3.0 - 2.0 * u ), 0.22 );
		float grain = fract( sin( dot( gl_FragCoord.xy, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ) - 0.5;
		u += grain * 0.045;
		col = u * c.a;
	}
	o = vec4( col, c.a );
}`,
  w1 = `#version 300 es
in vec2 aPos;
uniform vec2 uRes;
void main() {
	vec2 q = aPos / uRes * 2.0 - 1.0;
	gl_Position = vec4( q.x, - q.y, 0.0, 1.0 );
}`,
  T1 = `#version 300 es
precision mediump float;
uniform vec4 uColor;
uniform float uLight;
uniform vec2 uPx, uSpot;
out vec4 o;
void main() {
	vec2 q = vec2( gl_FragCoord.x / uPx.x, 1.0 - gl_FragCoord.y / uPx.y );
	float d = length( ( q - uSpot ) * vec2( uPx.x / uPx.y, 1.0 ) );
	float light = uLight * mix( 0.7, 1.08, 1.0 - smoothstep( 0.25, 1.3, d ) );
	o = vec4( uColor.rgb * uColor.a * light, uColor.a );
}`,
  E1 = (e) => (e <= 0 ? 1 : Math.exp(-3.2 * e) * (Math.cos(6.4 * e) + 0.5 * Math.sin(6.4 * e))),
  D1 = (e) => (e <= 0 ? 0 : e >= 1 ? 1 : e * e * e),
  O1 = (e) => (e <= 0 ? 0 : e >= 1 ? 1 : e * e * (3 - 2 * e)),
  k1 = (e, t, n) => O1((n - e) / (t - e));
function A1(e, t, n = 260) {
  let r = Math.min(e, t),
    i = t > e * 1.1,
    a = Math.round(Math.max(8, e * 0.024)),
    o = Math.round(Math.min(e * (i ? 0.64 : 0.32), 450)),
    s = Math.round(6 + t * 0.012),
    c = o * 0.32,
    l = s + c,
    u = Math.round(i ? (e - a * 5) / 2 : Math.min(e * 0.27, 340)),
    d = r1(u, n1.noteA.text),
    f = r1(u, n1.noteB.text),
    p = i ? l - 6 + t * 0.03 : t * 0.4,
    m = i ? l + 10 + t * 0.03 : t * 0.43,
    h = i ? Math.max(p + d.h, m + f.h) : l,
    g = l + (i ? 0 : 16),
    _ = Math.max(g + t * 0.3, t - 14 - n) - g,
    v = Math.round(t * (i ? 0.12 : 0.16)),
    y = Math.max(t * 0.45, g + _ * (i ? 0.6 : 0.58), i ? h + v * 0.3 : 0),
    b = (e) => g + Math.max(0, y - g - v * 0.6) * e,
    x = y + v * (i ? 1.3 : 0.6),
    S = y + v * (i ? 0.9 : 0.15),
    C = Math.round(i ? Math.min(Math.max(x - h - 4, t * 0.1), t * 0.26) : t * 0.36),
    w = Math.round(i ? Math.min(Math.max(S - h - 4, t * 0.08), t * 0.2) : t * 0.26),
    T = {
      sun: [e * 0.92, s + c * 0.5, 0.22],
      cloudA: [e * 0.09, s + c * 0.3, 0.28],
      cloudB: [e * 0.84, l - 8, 0.2],
      gullA: [e / 2, h - 8],
      gullB: [e - a, h - 26],
    },
    E = (e, t, n) => (i ? T[e].slice(0, 2) : [t, n]);
  return {
    W: e,
    H: t,
    portrait: i,
    horizon: (y - v * 0.55 + 8) / (t + 8),
    order: i
      ? [`backdrop`, `noteA`, `noteB`, ...j1, `peek`, `sign`]
      : [`backdrop`, ...j1, `noteA`, `noteB`, `peek`, `sign`],
    backdrop: {
      w: e + 24,
      h: t + 8,
      x: -12,
      y: -8,
      ax: 0,
      ay: 0,
      par: 0.12,
      gap: 0,
      from: null,
      delay: 0,
      motion: `still`,
    },
    peek: {
      w: Math.round(r * (i ? 0.34 : 0.2)),
      x: e,
      y: t * (i ? 0.8 : 0.84),
      ax: 0.5,
      ay: 1,
      par: 1.08,
      gap: 14,
      from: null,
      delay: 0,
      motion: `peek`,
    },
    sun: {
      w: Math.round(r * (i ? T.sun[2] : 0.18)),
      ...N1(E(`sun`, e * 0.64, b(0.3))),
      ax: 0.5,
      ay: 0.5,
      par: 0.22,
      gap: 20,
      from: `top`,
      delay: 0.45,
      motion: `hang`,
    },
    cloudA: {
      w: Math.round(r * (i ? T.cloudA[2] : 0.26)),
      ...N1(E(`cloudA`, e * 0.4, b(0.22))),
      ax: 0.5,
      ay: 0.5,
      par: 0.28,
      gap: 18,
      from: `top`,
      delay: 0.6,
      motion: `hang`,
    },
    cloudB: {
      w: Math.round(r * (i ? T.cloudB[2] : 0.22)),
      ...N1(E(`cloudB`, e * 0.52, b(0.62))),
      ax: 0.5,
      ay: 0.5,
      par: 0.32,
      gap: 18,
      from: `top`,
      delay: 0.75,
      motion: `hang`,
    },
    gullA: {
      w: Math.round(r * 0.09),
      ...N1(E(`gullA`, e * 0.32, b(0.82))),
      ax: 0.5,
      ay: 0.5,
      par: 0.36,
      gap: 16,
      from: `top`,
      delay: 0.95,
      motion: `hang`,
    },
    gullB: {
      w: Math.round(r * 0.07),
      ...N1(E(`gullB`, e * 0.74, b(0.9))),
      ax: 0.5,
      ay: 0.5,
      par: 0.38,
      gap: 16,
      from: `top`,
      delay: 1.05,
      motion: `hang`,
    },
    waveBack: {
      w: Math.round(e * 1.4),
      h: v,
      x: e / 2,
      y: y - v * 0.55,
      ax: 0.5,
      ay: 0,
      par: 0.42,
      gap: 10,
      from: `bottom`,
      delay: 0.5,
      motion: `wave`,
      phase: 0,
    },
    stack: {
      w: Math.round(i ? w * 0.6 : r * 0.15),
      h: w,
      x: e - a - r * (i ? 0.12 : 0.22),
      y: S,
      ax: 0.5,
      ay: 1,
      par: 0.46,
      gap: 14,
      from: `right`,
      delay: 0.85,
      motion: `bob`,
    },
    cliff: {
      w: Math.round(e * (i ? 0.36 : 0.26)),
      h: C,
      x: -14,
      y: x,
      ax: 0,
      ay: 1,
      par: 0.48,
      gap: 14,
      from: `left`,
      delay: 0.9,
      motion: `bob`,
    },
    waveMid: {
      w: Math.round(e * 1.45),
      h: v,
      x: e / 2,
      y,
      ax: 0.5,
      ay: 0,
      par: 0.5,
      gap: 10,
      from: `bottom`,
      delay: 0.62,
      motion: `wave`,
      phase: 2.1,
    },
    duck: {
      w: Math.round(r * (i ? 0.24 : 0.16)),
      x: e * (i ? 0.34 : 0.46),
      y: y + v * 0.4,
      ax: 0.5,
      ay: 1,
      par: 0.54,
      gap: 12,
      from: `bottom`,
      delay: 1.15,
      motion: `duck`,
    },
    waveFront: {
      w: Math.round(e * 1.5),
      h: v,
      x: e / 2,
      y: y + v * 0.5,
      ax: 0.5,
      ay: 0,
      par: 0.62,
      gap: 10,
      from: `bottom`,
      delay: 0.74,
      motion: `wave`,
      phase: 4.2,
    },
    dune: {
      w: Math.round(e * 1.2),
      h: Math.round(Math.max(t - y - v * 1.15, t * 0.12)),
      x: e / 2,
      y: t + 6,
      ax: 0.5,
      ay: 1,
      par: 0.72,
      gap: 14,
      from: `bottom`,
      delay: 0.35,
      motion: `still`,
    },
    crab: {
      w: Math.round(r * 0.09),
      x: a + r * 0.12,
      y: t - t * 0.02,
      ax: 0.5,
      ay: 1,
      par: 0.76,
      gap: 8,
      from: `bottom`,
      delay: 1.4,
      motion: `crab`,
    },
    sign: {
      w: o,
      x: e / 2,
      y: s,
      ax: 0.5,
      ay: 0,
      par: 1.25,
      gap: 26,
      from: `top`,
      delay: 0.2,
      motion: `hang`,
    },
    noteA: {
      w: u,
      h: d.h,
      x: i ? a * 2 + u / 2 : a + u / 2 + e * 0.01,
      y: p,
      ax: 0.5,
      ay: 0,
      par: i ? 0.17 : 0.95,
      gap: i ? 6 : 22,
      from: i ? `top` : `bottom`,
      delay: 1.3,
      motion: i ? `hang` : `bob`,
    },
    noteB: {
      w: u,
      h: f.h,
      x: i ? e - a * 2 - u / 2 : e - a - u / 2 - e * 0.01,
      y: m,
      ax: 0.5,
      ay: 0,
      par: i ? 0.19 : 1,
      gap: i ? 6 : 22,
      from: i ? `top` : `bottom`,
      delay: 2.1,
      motion: i ? `hang` : `bob`,
    },
    panel: { par: 0.92, delay: 1.3 },
  };
}
var j1 = [
    `sun`,
    `cloudA`,
    `cloudB`,
    `gullA`,
    `gullB`,
    `waveBack`,
    `stack`,
    `cliff`,
    `waveMid`,
    `duck`,
    `waveFront`,
    `dune`,
    `crab`,
  ],
  M1 = [`sign`, ...j1, `noteA`, `noteB`],
  N1 = ([e, t]) => ({ x: e, y: t }),
  P1 = [`backdrop`, `peek`],
  F1 = {
    duck: [2.8, 0.35],
    peek: [2.6, 0.35],
    sun: [0.9, 0.45],
    gullA: [0.45, 0.22],
    gullB: [0.5, 0.25],
    backdrop: [1.1, 0.55],
    waveBack: [0.8, 0.4],
    waveMid: [0.8, 0.4],
    waveFront: [0.8, 0.4],
    cloudA: [1.6, 0.8],
    cloudB: [1.7, 0.85],
    crab: [2.2, 0.3],
    dune: [1.3, 0.65],
    cliff: [1.2, 0.6],
    stack: [1, 0.5],
  },
  I1 = (e) => [...e].reduce((e, t) => (e * 31 + t.charCodeAt(0)) % 997, 7) / 997,
  L1 = [`backdrop`],
  R1 = 4,
  z1 = 0.95,
  B1 = 8,
  V1 = 128,
  H1 = {
    g: 1400,
    ks: 1500,
    cs: 30,
    air: 0.5,
    spin: 1.4,
    twist: 4,
    twist1: 6,
    maxTilt: 0.6,
    drag: 45,
    dragDamp: 9,
    dragMax: 2200,
    dragTurn: 0.45,
    tap: 55,
    brush: 0.04,
    brushMax: 30,
    step: 1 / 240,
  },
  U1 = (e) => -Math.max(140, e * 0.22),
  W1 = (e, t, n) => {
    let r = Math.cos(e),
      i = Math.sin(e);
    return [r * t - i * n, i * t + r * n];
  };
function G1(e, { panel: t = null, reduced: n = !1 } = {}) {
  let r = document.createElement(`canvas`);
  r.className = `stage`;
  let i = r.getContext(`webgl2`, {
    alpha: !0,
    premultipliedAlpha: !0,
    antialias: !0,
    depth: !1,
    stencil: !1,
    powerPreference: `low-power`,
  });
  if (!i) return null;
  e.prepend(r);
  let a = (e, t) => {
      let n = i.createShader(e);
      if ((i.shaderSource(n, t), i.compileShader(n), !i.getShaderParameter(n, i.COMPILE_STATUS)))
        throw Error(i.getShaderInfoLog(n));
      return n;
    },
    o = (e, t, n) => {
      let r = i.createProgram();
      if (
        (i.attachShader(r, a(i.VERTEX_SHADER, e)),
        i.attachShader(r, a(i.FRAGMENT_SHADER, t)),
        i.linkProgram(r),
        !i.getProgramParameter(r, i.LINK_STATUS))
      )
        throw Error(i.getProgramInfoLog(r));
      let o = {};
      for (let e of n) o[e] = i.getUniformLocation(r, e);
      return [r, o];
    },
    [s, c] = o(S1, C1, [
      `uRes`,
      `uUv`,
      `uRectMin`,
      `uRectMax`,
      `uAnchor`,
      `uPos`,
      `uPivot`,
      `uShift`,
      `uRot`,
      `uScaleX`,
      `uTex`,
      `uMode`,
      `uColor`,
      `uBias`,
      `uLight`,
      `uPx`,
      `uSpot`,
    ]),
    [l, u] = o(w1, T1, [`uRes`, `uColor`, `uLight`, `uPx`, `uSpot`]),
    d = i.createVertexArray();
  i.bindVertexArray(d);
  let f = i.createBuffer();
  (i.bindBuffer(i.ARRAY_BUFFER, f),
    i.bufferData(i.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), i.STATIC_DRAW));
  let p = i.getAttribLocation(s, `aCorner`);
  (i.enableVertexAttribArray(p), i.vertexAttribPointer(p, 2, i.FLOAT, !1, 0, 0));
  let m = i.createVertexArray();
  i.bindVertexArray(m);
  let h = i.createBuffer();
  i.bindBuffer(i.ARRAY_BUFFER, h);
  let g = i.getAttribLocation(l, `aPos`);
  (i.enableVertexAttribArray(g), i.vertexAttribPointer(g, 2, i.FLOAT, !1, 0, 0));
  let _ = new Float32Array(1024);
  (i.bindVertexArray(d),
    i.useProgram(s),
    i.enable(i.BLEND),
    i.blendFunc(i.ONE, i.ONE_MINUS_SRC_ALPHA),
    i.uniform1i(c.uTex, 0));
  let v = 0,
    y = 0,
    b = 1,
    x = null,
    S = {},
    C = [],
    w = {},
    T = {},
    E = {},
    D = (e, t, n, r) => {
      let i = Math.max(1, Math.ceil(n / R1)),
        a = Math.max(1, Math.ceil(r / R1)),
        o = document.createElement(`canvas`);
      ((o.width = i), (o.height = a));
      let s = o.getContext(`2d`, { willReadFrequently: !0 });
      s.drawImage(t, 0, 0, i, a);
      let c = s.getImageData(0, 0, i, a).data,
        l = new Uint8Array(i * a);
      for (let e = 0; e < l.length; e++) l[e] = c[e * 4 + 3];
      E[e] = { mw: i, mh: a, a: l };
    },
    O = (e, t, n = i.CLAMP_TO_EDGE) => {
      (i.bindTexture(i.TEXTURE_2D, e),
        i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0),
        i.texImage2D(i.TEXTURE_2D, 0, i.RGBA, i.RGBA, i.UNSIGNED_BYTE, t),
        i.generateMipmap(i.TEXTURE_2D),
        i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, i.LINEAR_MIPMAP_LINEAR),
        i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MAG_FILTER, i.LINEAR),
        i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_S, i.CLAMP_TO_EDGE),
        i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_T, n));
    },
    k = (e, t) => {
      let n = t.c;
      (L1.includes(e) || D(e, n, t.w, t.h), O((w[e] ??= i.createTexture()), n), (n.width = n.height = 0));
    },
    A = null,
    j = () => (A || O((A = i.createTexture()), o$(), i.REPEAT), A),
    ee = (e) => {
      let t = (S[e] = o1(e, x, b));
      ((x[e].w = t.w), (x[e].h = t.h), k(e, t));
    },
    M = (e) => {
      if (!S[e] || n) return;
      let t = o1(e, x, b, 1);
      (O((T[e] ??= i.createTexture()), t.c), (t.c.width = t.c.height = 0));
    },
    te = (e, t) => {
      let n = F1[e];
      return !n || !T[e] ? w[e] : (t + I1(e) * n[0]) % n[0] < n[1] ? T[e] : w[e];
    },
    ne = null,
    re = null,
    ie = null,
    ae = 0,
    oe = (e, n) => {
      if (!t || e < 40 || n < 40) return;
      (ue[0] > 10 &&
        (t.style.setProperty(`--chip`, `url(${l1(ue[0], ue[1], `#fff6dc`, b, 3)})`),
        t.style.setProperty(`--chip-on`, `url(${l1(ue[0], ue[1], `#ffb030`, b, 4)})`)),
        de[0] > 10 && t.style.setProperty(`--start`, `url(${l1(de[0], de[1], `#e8322a`, b, 5)})`),
        t.style.setProperty(`--wood`, `url(${c$()})`));
      let r = ++ae,
        i = c1(e, n, b);
      i.c.toBlob((e) => {
        ((i.c.width = i.c.height = 0),
          e &&
            r === ae &&
            !se &&
            (ie && URL.revokeObjectURL(ie),
            (ie = URL.createObjectURL(e)),
            t.style.setProperty(`--board`, `url(${ie})`),
            t.classList.add(`boarded`)));
      });
    },
    se = !1,
    ce = 0,
    le = 0,
    ue = [0, 0],
    de = [0, 0],
    fe = () => {
      let e = C.shift();
      e === `board` ? oe(ce, le) : e.endsWith(`#2`) ? M(e.slice(0, -2)) : ee(e);
    };
  function pe(n = !1) {
    ((v = Math.max(1, e.clientWidth)), (y = Math.max(1, e.clientHeight)));
    let a = matchMedia(`(pointer: coarse)`).matches;
    if (
      ((b = Math.min(devicePixelRatio || 1, a ? 1.5 : 2)),
      (r.width = Math.round(v * b)),
      (r.height = Math.round(y * b)),
      t)
    ) {
      let n = e.classList.contains(`choose`);
      (e.classList.add(`choose`), (le = t.offsetHeight), (ce = t.offsetWidth));
      let r = t.querySelector(`.tiers label > span`),
        i = t.querySelector(`button`);
      ((ue = r ? [r.offsetWidth, r.offsetHeight] : ue),
        (de = i ? [i.offsetWidth, i.offsetHeight] : de),
        n || e.classList.remove(`choose`));
    }
    ((x = A1(v, y, le)), (S = {}));
    for (let e in me) delete me[e];
    for (let e in T) (i.deleteTexture(T[e]), delete T[e]);
    if (((C = [...P1, ...M1, `board`, ...Object.keys(F1).map((e) => e + `#2`)]), n))
      for (let e = Se === null ? P1.length : C.length; e > 0; e--) fe();
  }
  let me = {},
    he = {},
    ge = {},
    _e = { x: 0, y: 0, tx: 0, ty: 0, vx: 0 },
    ve = performance.now(),
    ye = 0,
    be = `loadA`,
    xe = 0,
    Se = null,
    Ce = 0,
    we = 0,
    Te = null,
    Ee = () => (performance.now() - ve) / 1e3,
    De = (e) => {
      if (((be = e), (xe = Ee()), (Ce = we), e === `landing`)) for (Se = xe; C.length;) fe();
      e === `loadB` && (Ue = (((1.2 - xe) % 6) + 6) % 6);
    };
  function Oe(e) {
    let t = e.touches ? e.touches[0] : e;
    t && ((_e.tx = (t.clientX / v - 0.5) * 2), (_e.ty = (t.clientY / y - 0.5) * 2));
  }
  function ke(e) {
    e.gamma != null &&
      ((_e.tx = Math.max(-1, Math.min(1, e.gamma / 25))),
      (_e.ty = Math.max(-1, Math.min(1, (e.beta - 45) / 25))));
  }
  n ||
    (addEventListener(`pointermove`, Oe, { passive: !0 }),
    addEventListener(`touchmove`, Oe, { passive: !0 }),
    addEventListener(`deviceorientation`, ke, { passive: !0 }));
  let Ae = 0,
    je = () => {
      (clearTimeout(Ae),
        (Ae = setTimeout(() => {
          (Math.abs(e.clientWidth - v) > 2 || Math.abs(e.clientHeight - y) > 2) && pe(!0);
        }, 200)));
    };
  addEventListener(`resize`, je);
  let Me = (e) => x[e]?.motion === `hang`;
  function Ne(e) {
    let t = x[e],
      n = S[e]?.strings;
    if (!n) return null;
    let r = me[e];
    if (r && r.n === n.length && r.w === t.w) return r;
    let i = [t.w / 2, t.h / 2],
      a = t.x - t.ax * t.w,
      o = t.y - t.ay * t.h,
      s = U1(y),
      c = n.map(([e]) => [a + e, s]),
      l = n.map(([, e]) => o + e - s);
    return (
      (r = me[e] =
        {
          x: 0,
          y: H1.g / (H1.ks * n.length),
          vx: 0,
          vy: 0,
          a: 0,
          va: 0,
          kicked: -1,
          n: n.length,
          w: t.w,
          c: i,
          q: n.map((e) => [...e]),
          com: [a + i[0], o + i[1]],
          A: c,
          len: l,
          I: (t.w * t.w + t.h * t.h) / 12,
        }),
      r
    );
  }
  let Pe = (e, t) => W1(e.a, t[0] - e.c[0], t[1] - e.c[1]);
  function Fe(e, t, n, r) {
    let [i, a] = Pe(e, t);
    ((e.vx += n), (e.vy += r), (e.va += (i * r - a * n) / e.I));
  }
  function Ie(e, t, n, r) {
    let i = Math.max(1, Math.ceil(t / H1.step)),
      a = t / i;
    for (let t = 0; t < i; t++) {
      let t = n,
        i = H1.g,
        o = -(e.n > 1 ? H1.twist : H1.twist1) * e.a * e.I,
        s = e.com[0] + e.x,
        c = e.com[1] + e.y;
      for (let n = 0; n < e.n; n++) {
        let [r, a] = Pe(e, e.q[n]),
          l = s + r - e.A[n][0],
          u = c + a - e.A[n][1],
          d = Math.hypot(l, u) || 1;
        if (d <= e.len[n]) continue;
        let f = l / d,
          p = u / d,
          m = (e.vx - e.va * a) * f + (e.vy + e.va * r) * p,
          h = Math.max(0, H1.ks * (d - e.len[n]) + H1.cs * m);
        ((t -= h * f), (i -= h * p), (o += r * (-h * p) - a * (-h * f)));
      }
      if (r) {
        let [n, a] = Pe(e, r.q),
          l = H1.drag * (r.x - s - n) - H1.dragDamp * (e.vx - e.va * a),
          u = H1.drag * (r.y - c - a) - H1.dragDamp * (e.vy + e.va * n),
          d = Math.hypot(l, u);
        (d > H1.dragMax && ((l *= H1.dragMax / d), (u *= H1.dragMax / d)),
          (t += l),
          (i += u),
          (o += (n * u - a * l) * H1.dragTurn));
      }
      let l = Math.exp(-H1.air * a),
        u = Math.exp(-H1.spin * a);
      ((e.vx = (e.vx + t * a) * l),
        (e.vy = (e.vy + i * a) * l),
        (e.va = (e.va + (o / e.I) * a) * u),
        (e.x += e.vx * a),
        (e.y += e.vy * a),
        (e.a += e.va * a),
        Math.abs(e.a) > H1.maxTilt && ((e.a = Math.sign(e.a) * H1.maxTilt), (e.va = 0)));
    }
  }
  let Le = {},
    Re = 0,
    ze = null,
    Be = null,
    Ve = -1,
    He = 0,
    Ue = 0.8,
    We = 0,
    Ge = null;
  function Ke(e, t, n) {
    let r = x[e],
      i = Le[e];
    if (!i || i.f !== Re || Math.abs(i.scaleX) < 0.15) return null;
    let a = Math.cos(i.rot),
      o = Math.sin(i.rot),
      s = t - i.x - i.sx - i.pv[0],
      c = n - i.y - i.sy - i.pv[1];
    return [(a * s + o * c) / i.scaleX + i.pv[0] + r.ax * r.w, -o * s + a * c + i.pv[1] + r.ay * r.h];
  }
  function qe(e, t) {
    for (let n = x.order.length - 1; n >= 0; n--) {
      let r = x.order[n];
      if (L1.includes(r)) continue;
      let i = Ke(r, e, t),
        a = x[r];
      if (!i || i[0] < 0 || i[1] < 0 || i[0] >= a.w || i[1] >= a.h) continue;
      let o = E[r];
      if (
        !o ||
        o.a[Math.min(o.mh - 1, Math.floor(i[1] / R1)) * o.mw + Math.min(o.mw - 1, Math.floor(i[0] / R1))] > 70
      )
        return r;
    }
    return null;
  }
  function Je(e) {
    let t = (he[e] ??= { x: 0, y: 0, vx: 0, vy: 0 });
    e === `peek`
      ? ((Ve = Ee()), (t.vy -= 110))
      : e === `crab`
        ? ((t.vx += (Math.random() < 0.5 ? -1 : 1) * 260), (t.vy -= 50))
        : e === `duck`
          ? (t.vy -= 190)
          : (t.vy -= e === `dune` ? 50 : x[e].h > y * 0.2 ? 80 : 140);
  }
  function Ye(e) {
    if (n || be === `reveal` || ze) return;
    let t = qe(e.clientX, e.clientY);
    if (t) {
      if ((e.preventDefault(), !Me(t) || !Ne(t))) return Je(t);
      ((ze = {
        name: t,
        id: e.pointerId,
        q: Ke(t, e.clientX, e.clientY),
        px: e.clientX,
        py: e.clientY,
        x0: e.clientX,
        y0: e.clientY,
        t0: Ee(),
        moved: !1,
      }),
        r.setPointerCapture?.(e.pointerId),
        (r.style.cursor = `grabbing`));
    }
  }
  function Xe(e) {
    if (ze && e.pointerId === ze.id) {
      ((ze.px = e.clientX),
        (ze.py = e.clientY),
        Math.hypot(ze.px - ze.x0, ze.py - ze.y0) > 6 && (ze.moved = !0));
      return;
    }
    if (n || be === `reveal`) return;
    let t = qe(e.clientX, e.clientY);
    e.pointerType === `mouse` && (r.style.cursor = t ? (Me(t) ? `grab` : `pointer`) : ``);
    let i = Be;
    if (((Be = { x: e.clientX, y: e.clientY, t: e.timeStamp }), !t || !Me(t) || !i)) return;
    let a = (e.timeStamp - i.t) / 1e3,
      o = Ne(t),
      s = Ke(t, e.clientX, e.clientY);
    if (a <= 0 || a > 0.1 || !o || !s) return;
    let c = (e) => Math.max(-H1.brushMax, Math.min(H1.brushMax, e * H1.brush));
    Fe(o, s, c((e.clientX - i.x) / a), c((e.clientY - i.y) / a) * 0.5);
  }
  function Ze(e) {
    if (ze && e.pointerId === ze.id) {
      if (!ze.moved && Ee() - ze.t0 < 0.35) {
        let e = Ne(ze.name);
        e && ze.q && Fe(e, ze.q, ze.q[0] < e.c[0] ? H1.tap : -H1.tap, 0);
      }
      (r.releasePointerCapture?.(e.pointerId), (r.style.cursor = ``), (ze = null));
    }
  }
  n ||
    (r.addEventListener(`pointerdown`, Ye),
    r.addEventListener(`pointermove`, Xe),
    r.addEventListener(`pointerup`, Ze),
    r.addEventListener(`pointercancel`, Ze));
  let Qe = (e) =>
    ({
      top: [0, -(e.y + e.h * 1.4 + 60)],
      bottom: [0, y - e.y + e.h * 1.2 + 60],
      left: [-(e.x + e.w + 60), 0],
      right: [v - e.x + e.w + 60, 0],
    })[e.from] ?? [0, 0];
  function $e(e, t, n, r, a, o, s, l, u, { bias: d = 0, t: f = null, uv: p = null } = {}) {
    (i.uniform4f(c.uUv, ...(p ?? [0, 0, e.w, e.h])),
      i.uniform2f(c.uRectMin, t[0], t[1]),
      i.uniform2f(c.uRectMax, t[2], t[3]),
      i.uniform2f(c.uAnchor, e.ax * e.w, e.ay * e.h),
      i.uniform2f(c.uPos, s[0], s[1]),
      i.uniform2f(c.uPivot, u[0], u[1]),
      i.uniform2f(c.uShift, l[0], l[1]),
      i.uniform1f(c.uRot, a),
      i.uniform1f(c.uScaleX, o),
      i.uniform1i(c.uMode, n),
      i.uniform4f(c.uColor, r[0], r[1], r[2], r[3]),
      i.uniform1f(c.uBias, d),
      n !== 2 && i.bindTexture(i.TEXTURE_2D, f),
      i.drawArrays(i.TRIANGLE_STRIP, 0, 4));
  }
  let et = [...f$.map((e) => e / 255), 0.9],
    tt = [...d$.map((e) => e / 255), 1];
  function nt(e, t, n = 0, r = 0) {
    let a = 0;
    for (let t of e) a += (t.length - 1) * 12;
    if (!a) return;
    (_.length < a && (_ = new Float32Array(a * 2)),
      i.useProgram(l),
      i.bindVertexArray(m),
      i.bindBuffer(i.ARRAY_BUFFER, h));
    let o = t
      ? [[1.6, t]]
      : [
          [2.1, et],
          [1.1, tt],
        ];
    for (let [t, a] of o) {
      let o = 0;
      for (let i of e)
        for (let e = 0; e < i.length - 1; e++) {
          let [a, s] = i[e],
            [c, l] = i[e + 1],
            u = Math.hypot(c - a, l - s) || 1,
            d = (c - a) / u,
            f = (l - s) / u,
            p = (-f * t) / 2,
            m = (d * t) / 2,
            h = t * 0.4,
            g = a - d * h + n,
            v = s - f * h + r,
            y = c + d * h + n,
            b = l + f * h + r;
          (_.set([g + p, v + m, g - p, v - m, y + p, b + m, y + p, b + m, g - p, v - m, y - p, b - m], o),
            (o += 12));
        }
      (i.bufferData(i.ARRAY_BUFFER, _.subarray(0, o), i.STREAM_DRAW),
        i.uniform4f(u.uColor, ...a),
        i.drawArrays(i.TRIANGLES, 0, o / 2));
    }
    (i.useProgram(s), i.bindVertexArray(d));
  }
  function rt(e, t, n, r, i) {
    return r.map((n, r) => {
      let [a, o] = W1(t.rot, (n[0] - e.c[0]) * i, n[1] - e.c[1]),
        s = e.com[0] + t.ex + e.x + a + t.sx,
        c = e.com[1] + t.ey + e.y + o + t.sy,
        l = e.A[r][0] + t.ex + t.sx,
        u = e.A[r][1] + Math.min(t.ey, 0) + t.sy,
        [d, f] = Pe(e, n),
        p = Math.hypot(e.com[0] + e.x + d - e.A[r][0], e.com[1] + e.y + f - e.A[r][1]),
        m = Math.sqrt(Math.max(0, e.len[r] * e.len[r] - p * p)) * 0.45;
      if (m < 0.8)
        return [
          [l, u],
          [s, c],
        ];
      let h = s - l,
        g = c - u,
        _ = Math.hypot(h, g) || 1,
        v = n[0] < e.c[0] ? -1 : 1,
        y = (l + s) / 2 - (g / _) * m * v,
        b = (u + c) / 2 + (h / _) * m * v + m * 0.3,
        x = [];
      for (let e = 0; e <= 12; e++) {
        let t = e / 12,
          n = 1 - t;
        x.push([n * n * l + 2 * n * t * y + t * t * s, n * n * u + 2 * n * t * b + t * t * c]);
      }
      return x;
    });
  }
  function it(e, t) {
    let n = he[e];
    return n
      ? ((n.vx += (-110 * n.x - 7 * n.vx) * t),
        (n.vy += (-110 * n.y - 7 * n.vy) * t),
        (n.x += n.vx * t),
        (n.y += n.vy * t),
        Math.abs(n.x) + Math.abs(n.y) + (Math.abs(n.vx) + Math.abs(n.vy)) * 0.05 < 0.05 && delete he[e],
        n)
      : null;
  }
  let at = performance.now(),
    ot = 0,
    st = !1,
    ct = 0;
  function lt(e) {
    if (((ot = requestAnimationFrame(lt)), document.hidden)) return;
    let a = Ee();
    if ((be === `loadA` || (be === `loadB` && a - xe > 1.95)) && (st = !st)) return;
    let o = Math.min((e - at) / 1e3, 0.05);
    if (((at = e), C.length && Se === null)) {
      let e = performance.now(),
        t = C[0];
      (fe(),
        (ct += performance.now() - e),
        t === `peek` &&
          console.info(`teatrino: fondale e papera disegnati in ${ct.toFixed(0)} ms a ${v}×${y} (×${b})`),
        C.length || console.info(`teatrino: tutti i disegni ${ct.toFixed(0)} ms`));
    }
    if (P1.some((e) => !S[e])) return;
    (Ge === null && ((Ge = performance.now()), (Ue = (((0.8 - a) % 6) + 6) % 6)),
      Re++,
      (ye = Math.min(1, ye + o / 1.1)));
    let d = +(be === `landing`);
    we = n ? d : Ce + (d - Ce) * O1((a - xe) / 1.7);
    let f = n ? 0 : Math.sin(a * 0.31) * 0.25,
      p = n ? 0 : Math.sin(a * 0.23 + 1) * 0.18,
      m = _e.x + (_e.tx + f - _e.x) * Math.min(1, o * 3),
      h = _e.y + (_e.ty + p - _e.y) * Math.min(1, o * 3),
      g = (m - _e.x) / Math.max(o, 0.001),
      _ = (g - _e.vx) / Math.max(o, 0.001);
    ((_e.vx = g), (_e.x = m), (_e.y = h));
    let w = v * 0.035,
      T = y * 0.02,
      E = 1 - we,
      D = [0.5 * E + 0.42 * we + Math.sin(a * 0.4) * 0.04 * E, 0.45 * E + 0.36 * we];
    (i.viewport(0, 0, r.width, r.height), i.clearColor(0, 0, 0, 0), i.clear(i.COLOR_BUFFER_BIT));
    for (let [e, t] of [
      [u, l],
      [c, s],
    ])
      (i.useProgram(t),
        i.uniform2f(e.uRes, v, y),
        i.uniform2f(e.uPx, r.width, r.height),
        i.uniform1f(e.uLight, ye),
        i.uniform2f(e.uSpot, ...D));
    let k = be === `loadA` || be === `loadB`,
      A = be === `reveal`;
    for (let e = 0; e < x.order.length; e++) {
      let t = x.order[e],
        r = x[t];
      if (!S[t]) continue;
      let s = M1.includes(t),
        l = 0,
        u = 0,
        d = 0,
        f = 0,
        p = 0,
        m = 1,
        h = r.phase ?? e * 1.7;
      if (s) {
        if (Se === null || be === `reveal`) continue;
        let e = Qe(r),
          t;
        if (be === `landing`) {
          let e = a - Se - 0.3;
          t = n ? 0 : e < r.delay ? 1 : E1(e - r.delay);
        } else if (((t = n ? 1 : D1((a - xe - r.delay * 0.25) / z1)), t >= 1)) continue;
        ((l = e[0] * t), (u = e[1] * t));
      } else if (t === `backdrop`) {
        if (be === `reveal`) {
          let e = n ? 1 : D1((a - xe - 0.35) / 1.3);
          if (((u = -(r.h + 60) * e), e < 1)) A = !1;
          else continue;
        }
      } else if (t === `peek`) {
        if (n || ((He += (+!!k - He) * Math.min(1, o / 0.35)), He < 0.01)) continue;
        let e = (a + Ue) % 6,
          t = (k1(1.6, 2.1, e) - k1(3.9, 4.4, e)) * He;
        if (
          (Math.floor((Ve + Ue) / 6) === Math.floor((a + Ue) / 6) && (t *= 1 - k1(Ve, Ve + 0.25, a)), t <= 0)
        )
          continue;
        ((We = t),
          (d = v + r.w * (0.5 - 0.62 * t) - r.x),
          (f = Math.sin(a * 3) * 2),
          (p = Math.sin(a * 2.2) * 0.05 * t - 0.06 * t),
          (m = -1));
      }
      let g = [-_e.x * w * r.par, -_e.y * T * r.par],
        C = r.motion === `hang` ? Ne(t) : null,
        E = [0, 0];
      if (C) {
        if (!n) {
          let n = Se === null ? null : Se + 0.3 + r.delay + 0.18;
          if (n !== null && C.kicked !== n && a > n) {
            let t = e % 2 ? 1 : -1;
            ((C.vx += 30 * t), (C.va += 0.12 * t), (C.kicked = n));
          }
          let i = ze?.name === t && ze.q ? { q: ze.q, x: ze.px - l - g[0], y: ze.py - u - g[1] } : null;
          (Ie(C, o, Math.max(-400, Math.min(400, -_ * r.par * 3)) + Math.sin(a * 0.7 + h) * 5, i),
            (m =
              1 -
              0.05 * (0.5 + 0.5 * Math.sin(a * 0.7 + h)) * (t === `sign` || t.startsWith(`note`) ? 0.3 : 1)));
        }
        ((d = C.x), (f = C.y), (p = C.a), (E = [C.c[0] - r.ax * r.w, C.c[1] - r.ay * r.h]));
      } else if (!n) {
        r.motion === `wave`
          ? ((d = Math.sin(a * 0.8 + h) * v * 0.025), (f = Math.cos(a * 1.1 + h) * 3))
          : r.motion === `bob`
            ? ((f = Math.sin(a * 0.9 + h) * 2), (p = Math.sin(a * 0.7 + h) * 0.01))
            : r.motion === `duck`
              ? ((d = Math.sin(a * 0.35) * v * 0.12),
                (f = Math.sin(a * 1.9) * 5),
                (p = Math.sin(a * 1.9 + 0.7) * 0.07),
                Math.cos(a * 0.35) < 0 && (m = -1))
              : r.motion === `crab` &&
                ((d = Math.sin(a * 0.6) * v * 0.06), (f = -Math.abs(Math.sin(a * 6)) * 2));
        let e = it(t, o);
        e && ((d += e.x), (f += e.y), (p += e.vy * 4e-4));
      }
      let D = [r.x + l + d, r.y + u + f],
        ee = (Le[t] = {
          f: Re,
          x: D[0],
          y: D[1],
          rot: p,
          scaleX: m,
          sx: g[0],
          sy: g[1],
          pv: E,
          ex: l,
          ey: u,
        }),
        M = C ? rt(C, ee, r, S[t].strings, m) : null,
        ie = t === `peek` ? [] : (S[t].sticks ?? []);
      if (r.gap > 0) {
        let e = [D[0] + r.gap * 0.55, D[1] + r.gap * 0.85],
          n = [-_e.x * w * (r.par - 0.12), -_e.y * T * (r.par - 0.12)],
          i = Math.log2(Math.max(1, (r.gap * b) / 5));
        ($e(r, [0, 0, r.w, r.h], 1, [0.16, 0.08, 0.04, 0.42], p, m, e, n, E, { bias: i, t: te(t, a) }),
          $e(
            r,
            [0, 0, r.w, r.h],
            1,
            [0.1, 0.05, 0.02, 0.34],
            p,
            m,
            [D[0] + r.gap * 0.12, D[1] + r.gap * 0.22],
            n,
            E,
            { bias: Math.log2(Math.max(1, (r.gap * b) / 16)), t: te(t, a) },
          ));
        for (let [t, i] of ie)
          $e(r, [t - B1 / 2, i, t + B1 / 2, i + y], 2, [0.16, 0.08, 0.04, 0.3 * ye], p, m, e, n, E);
        M && nt(M, [0.12, 0.06, 0.02, 0.22 * ye], e[0] - D[0] + n[0] - g[0], e[1] - D[1] + n[1] - g[1]);
      }
      for (let [e, t] of ie)
        $e(r, [e - B1 / 2, t, e + B1 / 2, t + y], 0, [0, 0, 0, 0], p, m, D, g, E, {
          t: j(),
          uv: [e - B1 / 2, t, B1, V1],
        });
      let ae = S[t].front;
      if (
        (M && !ae && nt(M),
        i.uniform1f(c.uLight, ye * (1 + 0.05 * Math.sin(e * 2.3 + 1))),
        $e(r, [0, 0, r.w, r.h], 0, [0, 0, 0, 0], p, m, D, g, E, { t: te(t, a) }),
        i.uniform1f(c.uLight, ye),
        t === `peek` && We > 0.25)
      ) {
        ne ||
          ((ne = s1(Math.round(r.w * 0.95), b)),
          O((re = i.createTexture()), ne.c),
          (ne.c.width = ne.c.height = 0));
        let e = D[0] - r.w * 0.49,
          t = D[1] - r.h * 0.64,
          n = { w: ne.w, h: ne.h, ax: 0.5, ay: 1 },
          o = k1(0.25, 0.9, We),
          s = t - r.h * 0.06,
          c = [e - r.w * 0.03 - n.w * 0.5, s + (y - s + n.h * 1.3) * (1 - o)],
          l = Math.sin(a * 0.9 + 1.3) * 0.025,
          u = n.w / 2,
          d = n.h * 0.9,
          f = [c[0] + 8, c[1] + 10];
        ($e(n, [0, 0, n.w, n.h], 1, [0.16, 0.08, 0.04, 0.35], l, 1, f, g, [0, 0], { bias: 1.5, t: re }),
          $e(n, [u - B1 / 2, d, u + B1 / 2, d + y], 2, [0.16, 0.08, 0.04, 0.3 * ye], l, 1, f, g, [0, 0]),
          $e(n, [u - B1 / 2, d, u + B1 / 2, d + y], 0, [0, 0, 0, 0], l, 1, c, g, [0, 0], {
            t: j(),
            uv: [u - B1 / 2, d, B1, V1],
          }),
          $e(n, [0, 0, n.w, n.h], 0, [0, 0, 0, 0], l, 1, c, g, [0, 0], { t: re }));
      }
      ((We = t === `peek` ? 0 : We), M && ae && nt(M));
    }
    if (t) {
      let e = x.panel,
        r = (ge.panel ??= { a: 0, v: 0, kicked: !1, pulled: !1 }),
        i = y;
      if (be === `landing`) i = n ? 0 : y * (a - Se < e.delay ? 1 : E1(a - Se - e.delay));
      else if (be === `loadB`) {
        let e = (a - xe) / 1.15;
        i =
          (n ? 0 : -y * 0.07 * Math.sin(Math.min(1, e / 0.35) * Math.PI)) +
          y * D1(Math.max(0, e - 0.3) / 0.7);
      }
      !n &&
        (be === `landing` || be === `loadB`) &&
        (be === `landing` && !r.kicked && a - Se > e.delay + 0.2 && ((r.v += 0.18), (r.kicked = !0)),
        be === `loadB` && !r.pulled && ((r.v -= 0.35), (r.pulled = !0)),
        (r.v += (-7 * r.a - 1.6 * r.v + _ * 0.006) * o),
        (r.a += r.v * o));
      let s = n ? 0 : r.a + Math.sin(a * 1.3 + 0.4) * 0.006;
      ((t.style.transform = `translate(calc(-50% + ${(-_e.x * w * e.par).toFixed(1)}px), ${(i - _e.y * T * e.par).toFixed(1)}px) rotate(${s.toFixed(4)}rad)`),
        (t.style.visibility = i < y * 0.98 ? `visible` : `hidden`));
    }
    A && Te && (Te(), (Te = null));
  }
  return (
    pe(),
    (ot = requestAnimationFrame(lt)),
    {
      canvas: r,
      get shownAt() {
        return Ge;
      },
      caption() {},
      landing() {
        be === `loadA` && De(`landing`);
      },
      kick(e = 0.3) {
        ge.panel && !n && (ge.panel.v += e);
      },
      loading() {
        be === `landing` && De(`loadB`);
      },
      exit() {
        return (
          De(`reveal`),
          (ze = null),
          (r.style.cursor = ``),
          new Promise((e) => {
            ((Te = e), n && e());
          })
        );
      },
      dispose() {
        ((se = !0),
          cancelAnimationFrame(ot),
          clearTimeout(Ae),
          removeEventListener(`pointermove`, Oe),
          removeEventListener(`touchmove`, Oe),
          removeEventListener(`deviceorientation`, ke),
          removeEventListener(`resize`, je),
          r.removeEventListener(`pointerdown`, Ye),
          r.removeEventListener(`pointermove`, Xe),
          r.removeEventListener(`pointerup`, Ze),
          r.removeEventListener(`pointercancel`, Ze));
        for (let e in w) i.deleteTexture(w[e]);
        for (let e in T) i.deleteTexture(T[e]);
        (re && i.deleteTexture(re),
          A && i.deleteTexture(A),
          i.deleteBuffer(h),
          i.getExtension(`WEBGL_lose_context`)?.loseContext(),
          r.remove(),
          ie && URL.revokeObjectURL(ie),
          (ie = null),
          t?.classList.remove(`boarded`),
          t?.style.removeProperty(`--board`));
      },
    }
  );
}
var K1 = [
    [/^loading textures/, `Unpacking sand, grass and rocks`],
    [/^preparing the terrain/, `Shaping the dunes`],
    [/^baking the shore/, `Teaching the waves where the shore is`],
    [/^building the terrain/, `Building the beach`],
    [/^water, light/, `Pouring the sea`],
    [/^water surface/, `Planting grass, letting the fish in`],
    [/^the duck/, `Waking up the duck`],
    [/^sun and shadows/, `Hanging the sun`],
    [/^ready/, `Ready!`],
    [/^terrain textures/, `Fetching the sand up close`],
    [/^control panel/, `Wiring the control panel`],
    [/^compiling shaders/, `Rehearsing the shaders`],
  ],
  q1 = (e) => K1.find(([t]) => t.test(e))?.[1] ?? e;
function J1(e, t, n, r = {}, i = t) {
  e.textContent = ``;
  let a = document.createElement(`span`);
  ((a.className = `sr`), (a.textContent = t));
  let o = WQ(i, n, r);
  (o.setAttribute(`aria-hidden`, `true`), e.append(a, o));
}
var Y1 = `shore.tier`,
  X1 = { landingAt: 2.6, revealAfter: 2.3 },
  Z1 = (e) => new Promise((t) => setTimeout(t, e)),
  Q1 = new MessageChannel(),
  $1 = () =>
    globalThis.scheduler?.yield
      ? globalThis.scheduler.yield()
      : new Promise((e) => {
          ((Q1.port1.onmessage = () => e()), Q1.port2.postMessage(0));
        });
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