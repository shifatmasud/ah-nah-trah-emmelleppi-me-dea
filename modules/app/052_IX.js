// bytes 1402978-1419372 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function IX(e, t, n, r = null, i = null) {
  let { U: a, T: o } = e,
    s = NR.L,
    c = PL(OX, `vec4`),
    l = PL(OX, `vec4`),
    u = PL(OX, `vec2`),
    d = PL(1, `uint`).toAtomic(),
    f = {
      waveCandidates: Y(0),
      charCount: Y(0),
      splash: Y(0),
      charWaterY: Y(0),
      shakeCount: Y(0),
      sandCount: Y(0),
      sandCenter: Y(new on()),
      sandColor: Y(new dr(0.62, 0.52, 0.38)),
      sprayWave: Y($.sprayWave),
      dropSize: Y($.dropSize),
      dropColor: Y(new dr($.dropColor)),
      sprayVelocity: Y($.sprayVelocity),
      burstCount: Y(0),
      shadow: Y(1),
      burstA: Array.from({ length: AX }, () => Y(new En())),
      burstB: Array.from({ length: AX }, () => Y(new En())),
    },
    p = (e) => e.div(s).add(0.5),
    m = (e) => {
      let t = o.bakeInfo.sample(p(e)).level(0).x.mul(2).sub(1);
      return U(NR.seaLevel).sub(t.mul(t.abs()).mul(PR.dMax));
    },
    h = r ? yR(r.texture) : null,
    g = (e) => ML(NL.add(a.frame.mul(7919).toUint()).mul(16).add(e)),
    _ = ZI(() => {
      let e = NL,
        t = J(f.charCount),
        r = t.add(J(f.shakeCount)),
        i = r.add(J(f.sandCount)),
        _ = i.add(J(f.waveCandidates)),
        v = Z(0).toVar(),
        y = Z(0).toVar(),
        b = U(0).toVar(),
        x = U(0).toVar(),
        S = g(7).toVar();
      (H(e.lessThan(_), () => {
        H(e.lessThan(t), () => {
          let e = g(0).mul(PX),
            t = X(vL(e), fR(e)),
            n = zL(a.capVel).mul(0.7).add(f.splash.mul(1.6)).add(0.25),
            r = a.capNow.xy.add(t.mul(a.capR.add(0.04)));
          v.assign(Z(r.x, f.charWaterY.add(0.02), r.y));
          let i = t.mul(g(1).mul(1.3).add(0.3).mul(n)).add(a.capVel.mul(g(2).mul(0.4).add(0.5)));
          (y.assign(Z(i.x, g(3).mul(2.2).add(0.6).mul(n), i.y).mul(f.sprayVelocity)),
            b.assign(g(4).mul(0.9).add(0.5)));
        })
          .ElseIf(e.lessThan(r), () => {
            let e = g(0).lessThan(0.5),
              t = K(e, a.duckWing[0], a.duckWing[4]),
              n = t.xyz,
              r = G(n, n.add(K(e, a.duckWing[1], a.duckWing[5]).xyz.mul(t.w)), g(1).sqrt()).toVar(),
              i = XL(r.xz.sub(a.capNow.xy).add(X(1e-4, 0)));
            v.assign(r);
            let o = g(2).mul(1.6).add(0.8);
            (y.assign(
              Z(i.x.mul(o), g(3).mul(1.5).add(0.5), i.y.mul(o)).mul(f.sprayVelocity.mul(0.6).add(0.4)),
            ),
              b.assign(g(4).mul(0.5).add(0.5)));
          })
          .ElseIf(e.lessThan(i), () => {
            let e = g(0).mul(PX),
              t = g(1).sqrt().mul(14),
              r = f.sandCenter.add(X(vL(e), fR(e)).mul(t)).toVar(),
              i = m(r),
              a = n.gust(r),
              c = U(1).sub(o.terrainWater.sample(p(r)).level(0).z),
              l = h ? h.sample(p(r)).level(0).x : U(0),
              u = W(r.x.abs(), r.y.abs()).lessThan(s / 2 - 0.5),
              d = q(0.55, 0.9, a)
                .mul(q(0.6, 0.95, c))
                .mul(q(0.25, 0.05, l))
                .mul(q(0.15, 0.35, i)),
              _ = u.and(g(2).lessThan(d)),
              S = n.at(r);
            (v.assign(Z(r.x, i.add(0.01), r.y)),
              y.assign(
                Z(S.x.mul(g(3).mul(0.5).add(0.4)), g(4).mul(0.9).add(0.3), S.y.mul(g(3).mul(0.5).add(0.4))),
              ),
              b.assign(K(_, g(5).mul(0.9).add(0.5), U(0))),
              x.assign(1));
          })
          .Else(() => {
            let e = X(g(0), g(1)).sub(0.5).mul(s),
              t = o.compVel.sample(p(e)).level(0),
              n = o.comp.sample(p(e)).level(0).x,
              r = zL(t.xy).toVar(),
              i = g(2).lessThan(sR(t.z.mul(f.sprayWave)).mul(q(0.12, 0.65, r))),
              a = t.xy.div(W(r, 1e-4));
            S.assign(g(7).mul(g(7)).mul(0.68).sub(0.24));
            let c = X(a.y.negate(), a.x).mul(g(5).sub(0.5).mul(1.2)),
              l = a.mul(g(3).mul(2.4).add(0.6)).add(c);
            (v.assign(Z(e.x, n.add(0.05), e.y)),
              y.assign(
                Z(
                  l.x,
                  g(4)
                    .mul(3)
                    .add(1)
                    .mul(sR(t.z.mul(0.8)).add(0.3)),
                  l.y,
                ).mul(f.sprayVelocity),
              ),
              b.assign(K(i, g(6).mul(0.8).add(0.6), U(0))));
          });
      }).ElseIf(e.greaterThanEqual(J(kX)).and(e.lessThan(J(kX).add(J(f.burstCount)))), () => {
        let t = U(e.sub(J(kX))),
          n = Q(f.burstA[15]).toVar(),
          r = Q(f.burstB[15]).toVar();
        for (let e = 14; e >= 0; e--) {
          let i = t.lessThan(f.burstA[e].w);
          (n.assign(K(i, f.burstA[e], n)), r.assign(K(i, f.burstB[e], r)));
        }
        let i = r.z.toVar(),
          a = r.w.toVar(),
          o = X(r.x, r.y).toVar();
        H(a.lessThan(0.5).or(a.greaterThan(1.5)), () => {
          S.assign(g(7).mul(g(7)).mul(g(7)).mul(0.43).sub(0.33));
        });
        let s = g(0).mul(PX),
          c = X(vL(s), fR(s)).toVar();
        (H(a.lessThan(0.5), () => {
          let e = g(2)
              .mul(20)
              .add(55)
              .mul(Math.PI / 180),
            t = HL(i.mul(g(3).mul(0.6).add(0.7)), FX);
          (v.assign(n.xyz.add(Z(c.x, 0, c.y).mul(g(1).mul(0.03).add(0.04))).add(Z(0, 0.01, 0))),
            y.assign(
              Z(c.x.mul(vL(e)), fR(e), c.y.mul(vL(e)))
                .mul(t)
                .add(Z(o.x, 0, o.y)),
            ));
        })
          .ElseIf(a.lessThan(1.5), () => {
            S.assign(g(7).mul(g(7)).mul(0.8).sub(0.22));
            let e = X(o.y.negate(), o.x),
              t = n.xz.add(e.mul(g(1).sub(0.5).mul(0.75))).add(o.mul(0.05));
            v.assign(Z(t.x, n.y.add(0.02), t.y));
            let r = o.mul(g(3).mul(0.6).add(0.3)).add(e.mul(g(4).sub(0.5).mul(0.6)));
            y.assign(Z(r.x, i.mul(g(2).mul(0.6).add(0.7)), r.y));
          })
          .Else(() => {
            let e = XL(Z(o.x.mul(0.766), 0.643, o.y.mul(0.766)).add(Z(c.x, g(1).sub(0.5), c.y).mul(0.45)));
            (v.assign(n.xyz.add(Z(0, 0.02, 0))), y.assign(e.mul(i.mul(g(3).mul(0.4).add(0.8)))));
          }),
          b.assign(g(6).mul(0.6).add(0.4)));
      }),
        H(b.greaterThan(0), () => {
          let e = iL(d.element(0), J(1)).mod(J(OX)).toVar();
          (c.element(e).assign(Q(v, b)), l.element(e).assign(Q(y, x)), u.element(e).assign(X(b, S)));
        }));
    })()
      .compute(5120)
      .setName(`particlesEmit`),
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
