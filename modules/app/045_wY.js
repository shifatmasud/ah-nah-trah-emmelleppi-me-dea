// bytes 1288780-1296046 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function wY(e, t) {
  let { U: n, T: r } = e,
    i = (e, t, r, i, a) => {
      let o = e.xz.add(t).toVar(),
        s = e.xz.add(r).toVar(),
        c = bL(o).toVar(),
        l = xL(o).toVar(),
        u = bL(s).toVar(),
        d = xL(s).toVar(),
        f = fR(e.x.mul(0.37).add(e.z.mul(0.23))).mul(vL(e.z.mul(0.41).sub(e.x.mul(0.19)))),
        p = sR(n.flowWeightB),
        m = K(
          p.lessThan(1e-4),
          U(0),
          K(p.greaterThan(0.9999), U(1), nR(W(p, 1e-4), wL(f.mul(0.42)))),
        ).toVar(),
        h = m.oneMinus().toVar(),
        g = zL(o.sub(s)).toVar(),
        _ = W(zL(i.xz), zL(a.xz)).toVar();
      return {
        isStatic: !1,
        wA: h,
        wB: m,
        distAB: g,
        qA: o,
        qB: s,
        qAx: c,
        qAy: l,
        qBx: u,
        qBy: d,
        dPx: i,
        dPy: a,
        pxM: _,
        mbFoot: _.div(W(n.foamMesoScale, 0.05)).mul(180).toVar(),
      };
    },
    a = (e, t, r) => {
      let i = e.xz.toVar(),
        a = t.xz.toVar(),
        o = r.xz.toVar(),
        s = W(zL(t.xz), zL(r.xz)).toVar(),
        c = s.div(W(n.foamMesoScale, 0.05)).mul(180).toVar();
      return {
        isStatic: !0,
        wA: U(1),
        wB: U(0),
        distAB: U(0),
        qA: i,
        qB: i,
        qAx: a,
        qAy: o,
        qBx: a,
        qBy: o,
        dPx: t,
        dPy: r,
        pxM: s,
        mbFoot: c,
      };
    },
    o = (e, t) => {
      let n = e.distAB.div(W(t.mul(0.25), 0.05)),
        r = wL(n.mul(n).negate());
      return LL(W(e.wA.mul(e.wA).add(e.wB.mul(e.wB)).add(e.wA.mul(e.wB).mul(r).mul(2)), 1e-4));
    },
    s = (e, t, n, r, i) => sR(r.add(t.sub(r).mul(e.wA).add(n.sub(r).mul(e.wB)).mul(o(e, i)))),
    c = (e, t, n, i, a) => r.foamTex.sample(t.div(a)).depth(e).grad(n.div(a), i.div(a)),
    l = (e) => {
      let t = c(0, e.qA, e.qAx, e.qAy, n.foamScale);
      if (e.isStatic) return { macro: t.r, clump: t.b };
      let r = c(0, e.qB, e.qBx, e.qBy, n.foamScale);
      return {
        macro: s(e, t.r, r.r, n.foamMean.x, n.foamScale),
        clump: s(e, t.b, r.b, n.foamMean.z, n.foamScale),
      };
    },
    u = (e, t) => sR(e.add(t.x)),
    d = (e, t, r, i = null, a = null, u = U(0)) => {
      let d = U(0).toVar(),
        f = U(0).toVar(),
        p = U(0).toVar(),
        m = U(0).toVar(),
        h = U(0).toVar(),
        g = U(0.9).toVar(),
        _ = X(0).toVar(),
        v = U(1).toVar(),
        y = U(0).toVar(),
        b = U(0).toVar();
      H(r, () => {
        let r = i || l(e),
          x = r.macro.toVar();
        h.assign(r.clump);
        let S = c(0, e.qA, e.qAx, e.qAy, n.foamMesoScale),
          C = e.isStatic ? null : c(0, e.qB, e.qBx, e.qBy, n.foamMesoScale),
          w = (e.isStatic ? S.g : s(e, S.g, C.g, n.foamMean.y, n.foamMesoScale)).toVar(),
          T = (e.isStatic ? S.a : s(e, S.a, C.a, n.foamMean.w, n.foamMesoScale)).toVar(),
          E = (e.isStatic ? S.b : s(e, S.b, C.b, n.foamMean.z, n.foamMesoScale)).toVar(),
          D = U(0.5).toVar();
        H(n.foamDetail.greaterThan(0.01).and(e.pxM.lessThan(0.055)), () => {
          let t = c(1, e.qA, e.qAx, e.qAy, n.foamMesoScale),
            r = t.rg.mul(2).sub(1);
          if (e.isStatic) (_.assign(r), D.assign(t.b), g.assign(t.a));
          else {
            let i = c(1, e.qB, e.qBx, e.qBy, n.foamMesoScale),
              a = i.rg.mul(2).sub(1);
            (_.assign(r.mul(e.wA).add(a.mul(e.wB)).mul(o(e, n.foamMesoScale))),
              D.assign(s(e, t.b, i.b, U(0.5), n.foamMesoScale)),
              g.assign(t.a.mul(e.wA).add(i.a.mul(e.wB))));
          }
        });
        let O = U(1).toVar(),
          k = U(1).toVar(),
          A = U(0).toVar();
        if (a) {
          (O.assign(G(U(1), a.fresh, a.dW)), a.lip && A.assign(a.lip));
          let e = W(O, A).toVar();
          (k.assign(G(n.foamOldOpacity, U(1), e.mul(U(2).sub(e)))),
            H(n.foamShade.greaterThan(0), () => {
              (y.assign(
                G(U(xY), U(bY), e)
                  .mul(G(0.25, 1, W(G(h, E, 0.38), A.mul(0.9))).mul(G(0.65, 1, w)))
                  .mul(a.dW),
              ),
                a.roll && y.addAssign(a.roll.mul(SY).mul(w.mul(0.55).add(0.45))),
                a.lip && y.addAssign(A.mul(SY * 0.95).mul(w.mul(0.55).add(0.45))));
            }));
        }
        v.assign(W(O, A));
        let j = W(q(0.3, 0.9, O), A),
          ee = t.mul(G(U(0.8), U(1.18), O)).add(A.mul(0.42)),
          M = a ? n.foamMacroWeight.mul(a.dW) : n.foamMacroWeight,
          te = HL(ee, U(1).sub(M.mul(G(U(0.47), U(0.12), j)))),
          ne = W(O.mul(q(0.4, 0.85, t)), A.mul(0.95)),
          re = n.foamMacroWeight.mul(G(U(1), U(0.22), ne)),
          ie = G(
            h.mul(0.55).add(w.mul(0.45)),
            x.mul(w.mul(0.48).add(0.52)).add(
              w
                .sub(0.5)
                .mul(0.14)
                .mul(q(0.08, 0.4, x)),
            ),
            re,
          ),
          ae = q(0.24, 0.68, t).mul(M),
          oe = ie.add(E.sub(n.foamMean.z).mul(ae).mul(0.8)).add(x.sub(n.foamMean.x).mul(ae).mul(0.66)),
          se = q(0.028, 0.003, e.pxM).mul(n.foamDetail).mul(n.foamBubbles).mul(ne.mul(-0.55).add(1)),
          ce = sR(oe.sub(T.oneMinus().mul(0.22).mul(se)).add(D.sub(0.5).mul(0.2).mul(se))),
          le = U(1).sub(te),
          ue = G(U(0.078), U(0.13), ne),
          de = _L(e.pxM.div(W(n.foamMesoScale, 0.15)).mul(1.1).add(ue), ue, 0.25),
          fe = q(le.sub(de), le.add(de), ce),
          pe = a ? a.dW : U(1),
          me = q(le.sub(0.22), le.add(0.16), r.clump),
          he = me
            .mul(me)
            .mul(q(0.06, 0.34, t))
            .mul(G(U(0.22), U(0.34), ne))
            .mul(pe),
          ge = q(le.sub(de.mul(1.7)).sub(0.04), le.add(de.mul(0.7)), ce)
            .mul(T.mul(0.6).add(0.4))
            .mul(0.45),
          _e = G(U(0.62), U(1), sR(w.mul(0.6).add(T.mul(0.4)))),
          ve = fe.mul(G(_e, U(1), A.mul(0.45))),
          ye = ve.add(ve.oneMinus().mul(ge)),
          be = ye.add(ye.oneMinus().mul(he)),
          xe = q(0.015, 0.08, t),
          Se = q(0.42, 0.75, T.mul(0.55).add(w.mul(0.45)))
            .mul(u)
            .mul(q(0.015, 0.08, u));
        (f.assign(W(ve, Se)),
          m.assign(sR(he.mul(ye.oneMinus()).mul(1.8))),
          p.assign(sR(ge.mul(ve.oneMinus()).add(he.mul(ye.oneMinus())))),
          d.assign(sR(W(be.mul(xe).mul(k), Se).mul(n.foamOpacity))),
          a &&
            H(n.foamShade.greaterThan(0).and(e.pxM.lessThan(0.025)).and(t.greaterThan(0.05)), () => {
              let r = n.sunDir.xz,
                i = HL(U(0.028).add(A.mul(0.028)).div(W(n.sunDir.y, 0.32)), 0.09),
                a = r.div(W(zL(r), 1e-4)).mul(i),
                o = (e.isStatic ? e.qA : K(e.wA.greaterThan(e.wB), e.qA, e.qB)).add(a),
                s = e.isStatic ? e.qAx : K(e.wA.greaterThan(e.wB), e.qAx, e.qBx),
                l = e.isStatic ? e.qAy : K(e.wA.greaterThan(e.wB), e.qAy, e.qBy),
                u = c(0, o, s, l, n.foamScale),
                d = q(le.sub(0.16), le.add(0.2), u.r).mul(u.b.mul(0.6).add(0.4)),
                f = A.mul(w.mul(0.5).add(0.5)).mul(0.9),
                p = q(0.025, 0.005, e.pxM);
              b.assign(
                sR(
                  W(d, f)
                    .mul(q(0.05, 0.24, t))
                    .mul(p)
                    .mul(fe.oneMinus().mul(0.85).add(0.15)),
                ),
              );
            }));
      });
      let x = U(0).toVar(),
        S = U(0).toVar();
      return (
        a &&
          H(n.foamShade.greaterThan(0), () => {
            (x.assign(bL(y)), S.assign(xL(y)));
          }),
        {
          cover: d,
          core: f,
          edge: p,
          halo: m,
          clump: h,
          ao: g,
          nxy: _,
          fresh: v,
          thick: y,
          tx: x,
          ty: S,
          castShadow: b,
        }
      );
    },
    f = (e, t, r) => {
      let i = q(0.045, 0.004, t.pxM).mul(n.foamDetail),
        a = e.nxy.mul(n.foamNormal).mul(i).mul(0.65),
        o = K(n.foamShade.greaterThan(0), a.add(gH(e.tx, e.ty, t.dPx, t.dPy)), a),
        s = o.div(W(zL(o), 1)),
        c = a.div(W(zL(a), 1));
      return ((e.Ns = XL(r.sub(Z(c.x, 0, c.y)))), XL(r.sub(Z(s.x, 0, s.y))));
    },
    p = (e) => {
      let t = EL(e),
        n = DL(e),
        r = (e) => DL(fR(CL(t, X(127.1 + e, 311.7 - e))).mul(43758.5453)),
        i = X(r(0), r(17)).mul(0.5).add(0.25),
        a = K(r(41).lessThan(0.33), U(1), U(0));
      return q(0.22, 0.05, zL(n.sub(i)))
        .mul(a)
        .mul(r(73).mul(0.7).add(0.3));
    };
  return {
    coords: i,
    staticCoords: a,
    macroSample: l,
    disturbed: u,
    sample: d,
    normal: f,
    shade: (e, r, i, a, o, s = U(1), c = !1) => {
      let l = sR(e.thick.div(bY)),
        u = G(0.84, 1.12, W(e.clump, l)),
        d = Z(n.foamColor)
          .mul(gY)
          .mul(e.ao.mul(0.42).add(0.58))
          .mul(u)
          .mul(G(U(CY), U(1), e.fresh)),
        f = sR(c ? e.halo.mul(1.25).add(e.edge.mul(0.52)) : e.halo.mul(0.4).add(e.edge.mul(0.2))),
        m = G(d, d.mul(Z(0.62, 0.9, 0.95)), f).toVar(),
        h = sR(CL(i, n.sunDir).add(hY).div(1.34)),
        g = sR(CL(i, a)),
        _ = rR(a.negate(), i),
        v = U(0.02)
          .add(nR(U(1).sub(g), 5).mul(0.98))
          .mul(0.42)
          .mul(n.foamDetail),
        y = m.mul(t.sunRadiance().mul(h).mul(o).add(t.irradiance(i).mul(s))),
        b = t.irradiance(XL(Z(_.x, W(_.y, 0.02), _.z))).mul(s),
        x = y.mul(v.oneMinus()).add(b.mul(v)).toVar();
      H(n.foamShade.greaterThan(0), () => {
        let r = nR(sR(CL(a.negate(), n.sunDir)), 3)
          .mul(q(-0.05, 0.25, n.sunDir.y))
          .mul(l)
          .mul(e.fresh.mul(0.55).add(0.45))
          .mul(0.3);
        x.addAssign(
          Z(n.foamColor)
            .mul(Z(1, 0.97, 0.91))
            .mul(t.sunRadiance())
            .mul(o)
            .mul(r),
        );
      });
      let S = e.Ns ? K(n.foamShade.greaterThan(0), e.Ns, i) : i;
      return (
        x.addAssign(t.sunSpecular(S, a, U(0.24), U(0.02)).mul(o).mul(n.foamSpecular).mul(e.halo.oneMinus())),
        H(n.foamSparkle.greaterThan(0).and(r.mbFoot.lessThan(0.7)).and(n.foamDetail.greaterThan(0.5)), () => {
          let a = r.qA.div(W(n.foamMesoScale, 0.05)).mul(180),
            s = (
              r.isStatic
                ? p(a)
                : p(a)
                    .mul(r.wA)
                    .add(p(r.qB.div(W(n.foamMesoScale, 0.05)).mul(180)).mul(r.wB))
            )
              .mul(q(0.7, 0.3, r.mbFoot))
              .mul(q(0.2, 0.55, e.core));
          x.addAssign(
            t
              .sunRadiance()
              .mul(o)
              .mul(s)
              .mul(n.foamSparkle)
              .mul(sR(CL(i, n.sunDir)).mul(0.6).add(0.4)),
          );
        }),
        x
      );
    },
  };
}
var TY = 0.8,
  EY = (e) => nR(e, Z(2.2)),
  DY = 3.2,
  OY = (e, t) => e.xy.mul(2).sub(1).mul(X(t, t.negate())),
  kY = (e, t) => {
    let n = OY(e, t);
    return Z(n, pR(sR(U(1).sub(CL(n, n)))));
  },
  AY = Z(0.3, 0.59, 0.11),
  jY = (e) => e.a.mul(0.6).add(pR(CL(e.rgb, AY)).mul(0.4)),
  MY = (e, t) => (e.decode ? e.decode(t) : { albedo: t.rgb, ao: t.a, height: jY(t) }),
  NY = (e, t) => {
    let n = cz(e, t).mul(4096);
    return { hi: EL(n).mul(1 / 4096), lo: DL(n) };
  };
