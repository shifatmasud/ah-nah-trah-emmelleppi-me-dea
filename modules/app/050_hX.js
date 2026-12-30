// bytes 1374018-1396952 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function hX(e, t, n, r, i, a, o, s, c) {
  let { U: l, T: u } = e,
    d = wY(e, r),
    f = yR(a.refractionColor),
    p = yR(a.refractionDepth),
    m = (e) => f.sample(e).level(0).rgb,
    h = (e) => p.sample(e).level(0),
    g = (e) => ZL(h(e), dL, uL),
    _ = (e) => ZL(a.sceneDepthTexture.sample(e).level(0), dL, uL),
    v = (e, t) => a.sceneColorTexture.sample(e).level(t).rgb,
    y = 1 / 1.333,
    b = 0.015,
    x = (e, t, n, r) => {
      let i = W(t.y, 0),
        a = LL(
          U(1).sub(
            U(1)
              .sub(i.mul(i))
              .mul(y * y),
          ),
        ),
        o = U(1).sub(i.mul(a).mul(y)),
        s = e.xz.add(t.xz.mul(CL(e.xz, t.xz).mul(a.mul(a).mul(y * y)))).mul(
          o
            .mul(n)
            .mul(l.refraction)
            .mul(-1 / 0.03),
        ),
        c = hL.element(0).xyz.mul(s.x).add(hL.element(2).xyz.mul(s.y)),
        u = pL.mul(Q(r.add(c), 1)),
        d = u.xy.div(W(u.w, 0.001)).mul(X(0.5, -0.5)).add(0.5).sub(uR),
        f = d.mul(X(lR.x.div(lR.y), 1));
      return uR.add(d.mul(LL(U(1).add(CL(f, f).mul(1 / (b * b))))));
    },
    S = (e, t, n, r) => {
      let i = AL(e, h(e), mL),
        a = gL.mul(Q(i, 1)).y,
        o = sR(r.sub(a).div(W(t, 0.01)));
      return { posD: i, f: o, w: sR(n.sub(i.z).mul(50)), uvS: G(uR, e, o) };
    },
    C = () => Z(l.scatter),
    w = (e, t, n, i) => {
      let a = U(0).toVar(),
        o = X(0.5).toVar(),
        s = U(0).toVar(),
        c = U(0).toVar(),
        u = HL(l.ssrDistance, l.ssrCeiling.sub(e.y).div(W(t.y, 0.02))).toVar();
      H(
        l.ssrEnabled.greaterThan(0.5).and(n.greaterThan(l.ssrMinFresnel)).and(u.greaterThan(0.1)).and(i),
        () => {
          let n = q(12, 4, zL(fL.sub(e)))
              .mul(0.5)
              .add(1),
            i = _L(l.ssrSteps.mul(u).div(l.ssrDistance).mul(n).ceil(), 4, l.ssrSteps.mul(n)),
            d = hL.mul(Q(e, 1)).toVar(),
            f = hL.mul(Q(e.add(t.mul(u)), 1)).toVar(),
            p = pL.mul(d).toVar(),
            m = pL.mul(f).toVar(),
            h = u.toVar();
          H(W(eL(m.x), eL(m.y)).greaterThan(m.w), () => {
            let e = (e) => Q(e.w.add(e.xy), e.w.sub(e.xy)),
              t = W(e(p), Q(0)),
              n = e(m),
              r = t.div(W(t.sub(n), Q(1e-6))),
              i = HL(HL(r.x, r.y), HL(r.z, r.w));
            h.assign(u.mul(sR(i)).mul(0.99999));
          });
          let g = (e) => {
              let t = e.div(u),
                n = G(p, m, t);
              return {
                clip: n,
                uv: X(n.x.div(n.w).mul(0.5).add(0.5), n.y.div(n.w).mul(-0.5).add(0.5)),
                z: G(d.z, f.z, t),
              };
            },
            v = G(U(0.5), r.blueNoise(1), l.ssrJitter).toVar(),
            y = U(1).toVar();
          QI({ start: IL(0), end: IL(i) }, ({ i: e }) => {
            let t = HL(h, u.mul(nR(U(e).add(v).add(1).div(i), 1.8))).toVar(),
              n = g(t);
            H(
              n.clip.w
                .lessThanEqual(0)
                .or(n.uv.x.lessThan(0))
                .or(n.uv.x.greaterThan(1))
                .or(n.uv.y.lessThan(0))
                .or(n.uv.y.greaterThan(1)),
              () => {
                YI();
              },
            );
            let r = _(n.uv).sub(n.z);
            (H(r.greaterThan(0).and(y.greaterThan(0.5)), () => {
              let e = s.toVar(),
                i = t.toVar(),
                l = n.uv.toVar(),
                u = r.toVar();
              (QI(iX, () => {
                let t = e.add(i).mul(0.5),
                  n = g(t),
                  r = _(n.uv).sub(n.z);
                H(r.greaterThan(0), () => {
                  (i.assign(t), l.assign(n.uv), u.assign(r));
                }).Else(() => {
                  e.assign(t);
                });
              }),
                H(u.lessThan(i.mul(0.08).add(0.35)), () => {
                  (a.assign(1), c.assign(i), o.assign(l), YI());
                }));
            }),
              H(t.greaterThanEqual(h), () => {
                YI();
              }),
              y.assign(K(r.greaterThan(0), U(0), U(1))),
              H(y.greaterThan(0.5), () => {
                s.assign(t);
              }));
          });
        },
      );
      let d = HL(o, o.oneMinus()).mul(lR),
        f = q(X(1), W(lR.mul(0.11), X(4)), d),
        p = f.x.mul(f.y),
        m = q(l.ssrMinFresnel, l.ssrMinFresnel.mul(1.5).add(0.002), n);
      return {
        weight: a
          .mul(p)
          .mul(sR(c.div(l.ssrDistance).oneMinus().mul(3)))
          .mul(m),
        uv: o,
        t: c,
      };
    },
    T = new Zy();
  ((T.name = `waterSurface`),
    (T.transparent = !0),
    (T.depthWrite = !0),
    (T.positionNode = ZI(() => {
      let e = $L.xz.div(l.L).add(0.5),
        t = u.comp.sample(e).level(0),
        r = $L.xz,
        i = 0.125,
        a = zL(
          X(
            n.terrainHeight(r.add(X(i, 0))).sub(n.terrainHeight(r.sub(X(i, 0)))),
            n.terrainHeight(r.add(X(0, i))).sub(n.terrainHeight(r.sub(X(0, i)))),
          ),
        ).div(2 * i),
        o = t.x.sub(n.terrainHeight(r)),
        s = q(-0.14, -0.02, o)
          .mul(U(1).sub(q(0.02, 0.1, o)))
          .mul(0.08)
          .mul(q(0.6, 0.3, a));
      return $L.add(Z(0, t.x.add(s), 0));
    })()));
  let E = (e = zL(kL(tR.xz)), r = !1, a = null, c = null) => {
      let d = e.toVar(),
        f = tR,
        p = u.comp.sample(f.xz.div(l.L).add(0.5)).level(0).toVar(),
        m = Z(f).toVar(),
        h = f.y.sub(p.x).toVar(),
        g = XL(f.sub(fL)),
        _ = U(1).toVar(),
        v = p.x.toVar();
      a
        ? H(h.greaterThan(0.002).and(c), () => {
            let e = a,
              t = u.comp.sample(e.xz.div(l.L).add(0.5)).level(0).toVar();
            v.assign(t.x);
            let r = h,
              i = e.y.sub(t.x).toVar();
            H(i.lessThan(0), () => {
              let t = _L(r.div(W(r.sub(i), 1e-4)), 0, 1).toVar(),
                n = G(f, e, t),
                a = u.comp.sample(n.xz.div(l.L).add(0.5)).level(0).toVar(),
                o = n.y.sub(a.x).toVar(),
                s = o.greaterThan(0),
                c = K(s, t, U(0)),
                d = K(s, U(1), t),
                h = K(s, o, r),
                g = K(s, i, o),
                _ = G(c, d, _L(h.div(W(h.sub(g), 1e-4)), 0, 1)),
                v = G(f, e, _).toVar(),
                y = v.xz.div(l.L).add(0.5);
              (p.assign(u.comp.sample(y).level(0)), m.assign(v));
            }).Else(() => {
              let i = zL(e.sub(f)),
                a = _L(
                  K(g.y.lessThan(-0.02), h.div(g.y.negate()), i.mul(0.5)).div(W(i, 1e-4)),
                  0.05,
                  0.92,
                ).toVar(),
                o = G(f, e, a).toVar(),
                s = u.comp.sample(o.xz.div(l.L).add(0.5)).level(0).toVar(),
                c = o.y.sub(s.x).toVar();
              H(c.lessThan(0), () => {
                let t = _L(r.div(W(r.sub(c), 1e-4)), 0, 1).mul(a),
                  i = G(f, e, t).toVar(),
                  o = i.xz.div(l.L).add(0.5);
                (p.assign(u.comp.sample(o).level(0)),
                  m.assign(i),
                  v.assign(e.y.add(W(p.x.sub(n.terrainHeight(i.xz)), 0))));
              }).Else(() => {
                (m.assign(e), p.assign(t), _.assign(0));
              });
            });
          })
        : H(h.greaterThan(0.002).and(g.y.lessThan(-0.001)), () => {
            let e = f.add(g.mul(HL(h.div(g.y.negate()), 1.2))),
              t = e.xz.div(l.L).add(0.5);
            (p.assign(u.comp.sample(t).level(0)), m.assign(Z(e.x, p.x, e.z)));
          });
      let y = m.xz.div(l.L).add(0.5),
        b = u.body.sample(y).level(0).toVar(),
        x = tR.xz.div(l.L).add(0.5),
        S = kR(u.bakeInfo.sample(x).level(0)),
        C = t.decodeDepth(S.x),
        w = p.x.sub(n.terrainHeight(m.xz)).toVar(),
        T = u.flow.sample(y).level(0),
        E = l.flowWeightB,
        D = E.oneMinus(),
        O = m.xz.add(T.xy),
        k = m.xz.add(T.zw),
        A = zL(fL.sub(m)),
        j = l.time.div(RR.loop),
        ee = (e) => X(e.x.mul(0.8).sub(e.y.mul(0.6)), e.x.mul(0.6).add(e.y.mul(0.8))),
        M = (e) => X(e.x.mul(0.8).add(e.y.mul(0.6)), e.y.mul(0.8).sub(e.x.mul(0.6))),
        te = (e) => [
          u.detail.sample(Z(e.div(RR.patch), j)).toVar(),
          u.detail.sample(Z(ee(e).div(RR.patch * 0.41), j.add(0.37))).toVar(),
        ],
        ne = te(O),
        re = te(k),
        ie = (e) => aH(e[0].xy).add(M(aH(e[1].xy)).mul(0.55)),
        ae = q(20, 110, A).oneMinus(),
        oe = kR(o.seaGust(tR.xz)).mul(l.windRipples),
        se = W(
          U(1)
            .add(oe)
            .mul(HL(o.uniforms.speed.div(3.5), 2).mul(0.5).add(0.5)),
          0.15,
        ),
        ce = sR(VL(W(d.mul(2 / 0.058), 1)).div(7.3)),
        le = ae.mul(pR(U(1).sub(ce))),
        ue = l.detailStrength.mul(0.055),
        de = q(0.008, 0.1, w).toVar(),
        fe = G(U(0.14), U(1), de).toVar(),
        pe = ie(ne).mul(D).add(ie(re).mul(E)).toVar(),
        me = o.uniforms.dir.mul(CL(pe, o.uniforms.dir)),
        he = pe
          .add(me.mul(sR(oe).mul(0.22)))
          .mul(ue.mul(l.detailNorm))
          .mul(le)
          .mul(se)
          .mul(fe)
          .toVar(),
        ge = q(0.006, 0.018, w).mul(q(0.085, 0.028, w)),
        _e = q(0.032, 0.008, d),
        ve = T.xy.mul(D).add(T.zw.mul(E)),
        ye = zL(ve),
        be = ge
          .mul(_e)
          .mul(q(0.04, 0.24, ye))
          .toVar();
      H(be.greaterThan(0.005), () => {
        let e = ve.div(W(ye, 1e-4)),
          t = X(e.y.negate(), e.x),
          n = CL(m.xz, e),
          r = CL(m.xz, t),
          i = r.mul(48).add(n.mul(30)).add(l.time.mul(5.5)),
          a = r.mul(-48).add(n.mul(30)).add(l.time.mul(5.2)),
          o = fR(r.mul(11).add(n.mul(3.5)))
            .mul(0.5)
            .add(0.5),
          s = be.mul(o.mul(0.65).add(0.35)).mul(0.022),
          c = t.mul(0.85).add(e.mul(0.53)),
          u = t.mul(-0.85).add(e.mul(0.53));
        he.addAssign(c.mul(vL(i).mul(s)).add(u.mul(vL(a).mul(s))));
      });
      let xe = U(0).toVar(),
        Se = X(0).toVar(),
        Ce = U(0).toVar();
      H(l.boreBoil.greaterThan(0).and(b.z.greaterThan(cX * 0.5)), () => {
        let e = l.boilNorm.div(pR(D.mul(D).add(E.mul(E)))),
          t = aH(ne[0].zw).mul(D).add(aH(re[0].zw).mul(E)).mul(e).toVar(),
          n = M(aH(ne[1].zw))
            .mul(D)
            .add(M(aH(re[1].zw)).mul(E))
            .mul(e),
          r = U(1).sub(q(0.04, 0.12, d)),
          i = U(1).sub(q(0.015, 0.05, d)),
          a = G(U(1), HL(zL(t), 4).mul(0.35).add(0.6), r.mul(uX)),
          o = q(cX, lX, b.z.mul(a)),
          s = l.boreBoil.mul(fX);
        (xe.assign(o),
          Se.assign(
            t
              .mul(r.mul(oX))
              .add(n.mul(i.mul(sX)))
              .mul(o.mul(s)),
          ),
          he.assign(he.mul(o.mul(-0.2).add(1)).add(Se)));
        let c = U(1)
          .sub(r.mul(r))
          .mul(oX * oX)
          .add(U(1).sub(i.mul(i)).mul(1));
        Ce.assign(o.mul(l.boreBoil.mul(dX).add(s.mul(s).mul(2).mul(c))));
      });
      let we = m.xz.sub(l.capNow.xy),
        Te = zL(we),
        Ee = Te.sub(l.capR),
        De = l.capNow.z.sub(l.capR).lessThan(p.x).and(l.capNow.w.add(l.capR).greaterThan(p.x)),
        Oe = HL(zL(l.capVel), 3),
        ke = U(1)
          .sub(q(0.012, 0.03, d))
          .toVar(),
        Ae = X(0).toVar();
      (H(De.and(Ee.lessThan(4)), () => {
        let e = wL(Ee.negate().div(U(0.35).add(Oe.mul(0.15)))).mul(q(0, 0.02, Ee)),
          t = vL(Ee.mul(pX).sub(l.time.mul(mX)))
            .mul(Oe.mul(0.09).add(0.05))
            .mul(e);
        Ae.assign(we.div(W(Te, 0.001)).mul(t.mul(0.5)));
      }),
        s &&
          H(l.wakeSrc.greaterThan(0), () => {
            Ae.mulAssign(G(U(1), l.pruaK, l.wakeSrc));
          }));
      let je = l.ringsBound;
      (H(je.w.greaterThan(0).and(zL(m.xz.sub(je.xy)).lessThan(je.z)), () => {
        for (let e of l.rings) {
          let t = l.time.sub(e.z),
            n = m.xz.sub(e.xy),
            r = zL(n),
            i = l.capR.mul(0.8).add(t.mul(0.32)),
            a = t.mul(0.06).add(0.05),
            o = r.sub(i).div(a),
            s = e.w
              .mul(wL(t.negate().div(1.4)))
              .div(i.mul(1.2).add(1))
              .mul(wL(o.mul(o).negate()))
              .mul(K(t.greaterThan(0).and(t.lessThan(4)), U(1), U(0))),
            c = vL(r.mul(pX).sub(t.mul(mX)))
              .mul(s)
              .mul(0.3);
          Ae.addAssign(n.div(W(r, 0.001)).mul(c));
        }
      }),
        Ae.mulAssign(ke.mul(l.charRipples)),
        s &&
          H(l.wakeOn.greaterThan(0), () => {
            let e = m.xz.sub(l.wakeShift).toVar(),
              t = s.read(e),
              n = HL(l.wakeK, 1),
              i = r ? n : n.add(W(l.wakeK.sub(1), 0).mul(q(3, 5, s.hullDist(e)))),
              a = q(0.5, 2.5, t.edge)
                .mul(q(0.05, 0.2, w))
                .mul(l.wakeOn.mul(i)),
              o = t.slope.mul(r ? a.mul(q(0.8, 2, Te)) : a).toVar(),
              c = U(1)
                .sub(q(0.05, 0.15, d))
                .toVar();
            (Ae.addAssign(o.mul(c)), Ce.addAssign(U(1).sub(c.mul(c)).mul(CL(o, o))));
          }));
      let Me = i.sampleSlope(m.xz).mul(q(0.002, 0.015, w)),
        Ne = p.yz.add(Me).add(he).add(Ae),
        Pe = XL(Z(Ne.x.negate(), 1, Ne.y.negate())),
        Fe = XL(fL.sub(m)),
        Ie = sR(CL(Pe, Fe)),
        Le = G(U(0.1), U(1), de),
        Re = ue
          .mul(ue)
          .mul(2.605)
          .mul(se.mul(se))
          .mul(fe.mul(fe))
          .mul(U(1).sub(D.mul(D).add(E.mul(E)).mul(le.mul(le)))),
        ze = l.glitter.mul(0.18).mul(o.uniforms.speed.mul(0.00512).add(0.003)).mul(se.mul(se)).mul(Le),
        Be = l.roughness.mul(l.roughness),
        Ve = b.y.mul(0.004).mul(HL(l.whiteDensity.div(3), 1)),
        He = pR(pR(Be.mul(Be).add(Re).add(ze).add(Ve).add(Ce))).toVar(),
        Ue = l.fresnelF0,
        We = G(l.reflectionStrength, U(1), q(0.7, 0.95, U(1).sub(Ie))),
        Ge = sR(
          Ue.add(
            U(1)
              .sub(Ue)
              .mul(nR(U(1).sub(Ie), 5)),
          ).mul(We),
        ),
        Ke = rR(Fe.negate(), Pe);
      return {
        P: m,
        uv: y,
        C: p,
        body: b,
        info: S,
        d: C,
        vertThick: w,
        wA: D,
        wB: E,
        pA: O,
        pB: k,
        flow: T,
        capD: we,
        capR: Te,
        rOut: Ee,
        crossing: De,
        speed: Oe,
        N: Pe,
        V: Fe,
        ndv: Ie,
        rough: He,
        F0: Ue,
        fres: Ge,
        Rup: XL(Z(Ke.x, W(Ke.y, 0.02), Ke.z)),
        boilW: xe,
        boilSlope: Se,
        hitRay: _,
        waterAtU: v,
      };
    },
    D = new Zy();
  ((D.name = `waterReflection`),
    (D.positionNode = T.positionNode),
    (D.fragmentNode = ZI(() => {
      let e = zL(kL(tR.xz)).toVar(),
        t = a.sceneDepthTexture.sample(uR).level(0).toVar(),
        n = ZL(t, dL, uL).lessThan(eR.z.add(0.05)),
        r = Q(0).toVar();
      return (
        H(n, () => {
          let i = AL(uR, t, mL),
            a = gL.mul(Q(i, 1)).xyz.toVar(),
            o = E(e, !0, a, t.lessThan(0.9999)),
            s = q(0.001, 0.018, o.vertThick).mul(o.hitRay),
            c = q(yY, 0.005, o.vertThick),
            l = w(o.P, o.Rup, o.fres, n.and(s.greaterThan(0))),
            u = l.weight
              .mul(s)
              .mul(G(U(1), q(0.025, 0.14, l.t), c))
              .toVar(),
            d = Z(0).toVar();
          (H(u.greaterThan(0), () => {
            d.assign(v(l.uv, o.rough.mul(8).add(l.t.mul(0.03)).add(c.mul(0.8))));
          }),
            r.assign(Q(d.mul(u), u)));
        }),
        r
      );
    })()),
    (T.fragmentNode = ZI(() => {
      let e = h(uR).toVar(),
        t = m(uR).toVar(),
        o = AL(uR, e, mL).toVar(),
        s = gL.mul(Q(o, 1)).xyz.toVar(),
        c = s.y,
        {
          P: u,
          uv: f,
          C: p,
          body: g,
          vertThick: _,
          wA: v,
          wB: y,
          flow: b,
          rOut: w,
          crossing: T,
          speed: D,
          N: O,
          V: k,
          ndv: A,
          rough: j,
          F0: ee,
          fres: M,
          Rup: te,
          hitRay: ne,
          waterAtU: re,
        } = E(zL(kL(tR.xz)), !1, s, e.lessThan(0.9999)),
        ie = d.coords(u, b.xy, b.zw, bL(u).toVar(), xL(u).toVar()),
        ae = bL(_).toVar(),
        oe = xL(_).toVar(),
        se = hL.mul(Q(u, 1)).z,
        ce = W(re.sub(c), 0),
        le = ne.toVar(),
        ue = bL(c).toVar(),
        de = xL(c).toVar(),
        fe = kL(ce).toVar(),
        pe = wL(W(w, 0).negate().div(0.25)).mul(K(T, U(1), U(0))),
        me = U(0.03).add(pe.mul(D).mul(0.05)),
        he = U(0).toVar(),
        ge = U(0).toVar(),
        _e = U(0).toVar();
      H(ce.lessThan(me.mul(12)), () => {
        let e = 0.1,
          t = n.terrainHeight(s.xz),
          r = zL(
            X(
              n.terrainHeight(s.xz.add(X(e, 0))).sub(n.terrainHeight(s.xz.sub(X(e, 0)))),
              n.terrainHeight(s.xz.add(X(0, e))).sub(n.terrainHeight(s.xz.sub(X(0, e)))),
            ),
          ).div(2 * e),
          i = q(0.025, 0.07, c.sub(t)),
          a = G(r, zL(gH(ue, de, ie.dPx, ie.dPy)), W(i, pe));
        _e.assign(q(0.4, 1.2, a));
        let o = q(0.65, 1.4, a),
          d = ce.div(_L(a, 0.02, 2)),
          f = q(0.002, 0.015, _)
            .mul(q(5e-4, 0.008, ce))
            .mul(le),
          p = fR(u.x.mul(7.3).add(u.z.mul(5.1)).sub(l.time.mul(0.55))).mul(
            vL(u.x.mul(-4.7).add(u.z.mul(8.9)).add(l.time.mul(0.35))),
          ),
          m = fR(u.x.mul(19).sub(u.z.mul(14.5)).add(l.time.mul(0.9))),
          h = q(-0.75, 0.75, p.mul(0.68).add(m.mul(0.32))),
          g = pe.oneMinus(),
          v = me.mul(G(U(1), G(U(0.55), U(1.55), h), g)),
          y = G(U(1), G(U(0.35), U(1.05), h), g);
        he.assign(HL(wL(d.negate().div(v)).mul(o).mul(f).mul(l.contactFoam).mul(0.62).mul(y), 0.92));
        let b = G(U(1), G(U(0.3), U(1), h), g);
        ge.assign(
          wL(ce.div(W(fe, 1e-5)).negate())
            .mul(q(0.02, 0.005, d))
            .mul(_e)
            .mul(f)
            .mul(l.meniscus)
            .mul(0.28)
            .mul(b),
        );
      });
      let ve = O.toVar(),
        ye = k.toVar(),
        be = X(0).toVar(),
        xe = U(0).toVar(),
        Se = t.toVar(),
        Ce = () => {
          let e = uR.add(ve.xz.mul(l.refraction).mul(sR(ce.mul(3)))),
            t = AL(e, h(e), mL),
            n = gL.mul(Q(t, 1)).y,
            r = t.z.lessThan(se).and(n.lessThan(u.y));
          (be.assign(K(r, e, uR)),
            xe.assign(K(r, t.z, o.z)),
            H(r, () => {
              Se.assign(m(e));
            }));
        };
      H(l.breakerRefraction.greaterThan(0), () => {
        let e = HL(ce, 3),
          n = S(x(ve, ye, e, o).toVar(), e, se, p.x),
          r = n.f.toVar(),
          i = n.w.toVar(),
          a = n.uvS.toVar();
        (be.assign(G(uR, a, i)),
          xe.assign(G(o.z, G(o.z, n.posD.z, r), i)),
          H(i.mul(r).greaterThan(0.001), () => {
            Se.assign(G(t, m(a), i));
          }));
      }).Else(() => {
        Ce();
      });
      let we = W(se.sub(xe), 0).toVar(),
        Te = xe.negate().mul(2).div(pL.element(1).element(1).mul(lR.y)),
        Ee = _L(
          VL(W(W(we.sub(l.depthBlurStart), 0).mul(l.depthBlur).div(W(Te, 1e-4)), 1)).sub(0.5),
          0,
          3,
        ).toVar();
      H(Ee.greaterThan(0.02), () => {
        let e = a.sampleBlur(be, W(Ee, 1)),
          t = e.rgb.div(W(e.a, 0.001)),
          n = sR(Ee).mul(sR(e.a.mul(2).sub(1)));
        Se.assign(G(Se, t, n));
      });
      let De = n.sample(u, null, { cloudsNode: kR(n.clouds(tR.xz, tR.y)) }).toVar(),
        Oe = r.waterAbsorption(u.xz).toVar(),
        ke = g.x.mul(l.sedDensity),
        Ae = i.sampleLocalFoam(u.xz),
        je = d.disturbed(p.w, Ae).toVar(),
        Me = { macro: U(0.5).toVar(), clump: U(0.3).toVar() };
      H(
        g.y.mul(l.foamDetail).greaterThan(0.001).or(W(je, Ae.b).greaterThan(0.015)).or(he.greaterThan(0.015)),
        () => {
          let e = d.macroSample(ie);
          (Me.macro.assign(e.macro), Me.clump.assign(e.clump));
        },
      );
      let Ne = he.mul(G(U(1), G(U(0.42), U(1.05), Me.macro), pe.oneMinus())),
        Pe = W(je, Ne).toVar(),
        Fe = q(1, 0.5, Ne.div(W(je, 0.001))).mul(U(1).sub(_e.mul(q(3 * _Y, _Y, ce)))),
        Ie = sR(g.w.div(W(p.w, 0.02))).toVar(),
        Le = U(0).toVar();
      H(l.foamShade.greaterThan(0).and(l.foamRoll.greaterThan(0)).and(je.greaterThan(0.08)), () => {
        let e = q(0.22, 0.82, Ie)
            .mul(q(0.08, 0.34, je))
            .mul(_e.oneMinus()),
          t = q(5e-4, 0.004, _).mul(q(0.038, 0.012, _));
        Le.assign(
          sR(
            e
              .mul(t)
              .mul(q(0.06, 0.015, ie.pxM))
              .mul(HL(l.foamRoll, 2)),
          ),
        );
      });
      let Re = d.sample(ie, Pe, W(Pe, Ae.b).greaterThan(0.015), Me, { fresh: Ie, dW: Fe, lip: Le }, Ae.b),
        ze = g.y
          .mul(l.whiteDensity)
          .mul(q(0.15, 0.85, Me.macro).mul(1.5))
          .toVar(),
        Be = Oe.add(ke),
        Ve = Be.add(ze),
        He = r.skyUp().add(r.sunRadiance().mul(De).mul(sR(l.sunDir.y)).mul(0.35)),
        Ue = He.add(r.sunRadiance().mul(De).mul(sR(l.sunDir.y)).mul(0.15)),
        We = pR(W(U(1).sub(U(1).sub(A.mul(A)).div(1.777)), 0.05)),
        Ge = We.mul(1.2).add(1),
        Ke = HL(we, l.whiteDepth.div(We)),
        qe = W(we.sub(Ke), 0),
        Je = q(0.04, 0.25, we)
          .mul(q(1.4, 0.35, we))
          .mul(De)
          .mul(sR(g.x.mul(2.5)).oneMinus()),
        Ye = C().mul(G(Z(1), Z(0.88, 1.18, 1.12), Je)),
        Xe = nR(sR(CL(XL(k.xz.negate()), XL(l.sunDir.xz))), 2)
          .mul(q(0.45, 0.08, l.sunDir.y))
          .mul(De),
        Ze = Z(l.sedColor).mul(G(Z(1), Z(1.28, 1.06, 0.78), Xe)),
        Qe = Ye.mul(Oe).add(Ze.mul(ke)),
        $e = Z(l.whiteColor).mul(wL(Oe.mul(Ke.mul(-0.8)))),
        et = W(Ve.mul(Ge), Z(1e-6)),
        tt = W(Be.mul(Ge), Z(1e-6)),
        nt = Qe.mul(He)
          .add($e.mul(ze).mul(Ue))
          .div(et)
          .mul(Z(1).sub(wL(et.mul(Ke).negate()))),
        rt = Qe.mul(He)
          .div(tt)
          .mul(Z(1).sub(wL(tt.mul(qe).negate())))
          .mul(wL(Be.mul(We.mul(1.2)).mul(Ke).negate())),
        it = nt.add(wL(Ve.mul(Ke).negate()).mul(rt.add(wL(Be.mul(qe).negate()).mul(Se)))),
        at = O.toVar(),
        ot = te.toVar(),
        st = M.toVar(),
        ct = q(0.012, 0.028, _)
          .mul(q(0.065, 0.028, _))
          .mul(_e.oneMinus())
          .toVar();
      H(ct.greaterThan(0.002), () => {
        let e = gH(ae, oe, ie.dPx, ie.dPy),
          t = zL(e),
          n = W(zL(ie.dPx.xz), zL(ie.dPy.xz)),
          r = ct.mul(q(0.06, 0.015, n)).mul(q(0.02, 0.12, t)),
          i = e.div(W(t, 1e-4)),
          a = XL(Z(O.x.sub(i.x.mul(r.mul(0.05))), O.y, O.z.sub(i.y.mul(r.mul(0.05)))));
        at.assign(a);
        let o = rR(k.negate(), a);
        ot.assign(XL(Z(o.x, W(o.y, 0.02), o.z)));
        let s = sR(CL(a, k)),
          c = G(l.reflectionStrength, U(1), q(0.7, 0.95, U(1).sub(s)));
        st.assign(
          sR(
            ee
              .add(
                U(1)
                  .sub(ee)
                  .mul(nR(U(1).sub(s), 5)),
              )
              .mul(c),
          ),
        );
      });
      let lt = r.envRadiance(ot, j.mul(9)),
        ut = a.sampleSSR(uR),
        dt = { weight: ut.a },
        ft = lt.mul(dt.weight.oneMinus()).add(ut.rgb),
        pt = r.sunSpecular(at, k, j, ee).mul(De).mul(dt.weight.oneMinus()),
        mt = nR(sR(CL(at, XL(l.sunDir.add(k)))), 56)
          .mul(De)
          .mul(dt.weight.oneMinus())
          .mul(q(0.06, 0.22, _))
          .mul(q(0.02, 0.15, l.sunDir.y))
          .mul(sR(l.glitter))
          .toVar(),
        ht = Z(0).toVar();
      H(mt.greaterThan(0.006), () => {
        let e = EL(W(VL(W(ie.pxM.mul(1.15), 0.012).div(0.012)), 0)),
          t = TL(e).mul(0.012),
          n = u.xz.div(t).add(X(l.time.mul(0.85), l.time.mul(-0.55))),
          i = X(u.x.mul(0.8).sub(u.z.mul(0.6)), u.x.mul(0.6).add(u.z.mul(0.8)))
            .div(t.mul(1.37))
            .add(X(l.time.mul(-0.62), l.time.mul(0.72))),
          a = (e) => {
            let t = EL(e),
              n = DL(fR(CL(t, X(127.1, 311.7))).mul(43758.5453)),
              r = DL(fR(CL(t, X(269.5, 183.3))).mul(43758.5453)),
              i = DL(fR(CL(t, X(419.2, 371.9))).mul(43758.5453)),
              a = zL(DL(e).sub(X(n, r).mul(0.5).add(0.25)));
            return nR(
              fR(l.time.mul(i.mul(7).add(5)).add(n.mul(6.283)))
                .mul(0.5)
                .add(0.5),
              8,
            )
              .mul(q(0.18, 0.02, a))
              .mul(q(0.84, 0.99, i));
          },
          o = W(a(n), a(i)).mul(TL(e.mul(-0.35)));
        ht.assign(r.sunRadiance().mul(mt.mul(o).mul(2.2)));
      });
      let gt = G(it, ft, st).add(pt).add(ht).toVar(),
        _t = nR(sR(CL(XL(k.xz.negate()), XL(l.sunDir.xz))), 3)
          .mul(q(-0.1, 0.3, l.sunDir.y).mul(q(1, 0.3, l.sunDir.y)))
          .toVar(),
        vt = l.waveHeight.mul(0.55);
      H(l.crestGlow.greaterThan(0).and(_t.greaterThan(0.001)), () => {
        let e = W(vt, 0.02),
          t = q(0.1, 0.9, p.x.div(e))
            .mul(q(0.04, 0.3, zL(p.yz).div(e)).mul(0.7).add(0.3))
            .mul(q(0.02, 0.08, vt))
            .mul(q(0.2, 0.8, _))
            .toVar();
        gt.addAssign(
          C()
            .mul(Z(0.7, 1.25, 1.05))
            .mul(r.sunRadiance())
            .mul(De)
            .mul(_t.mul(t).mul(M.oneMinus()).mul(l.crestGlow).mul(0.6)),
        );
      });
      let yt = d.normal(Re, ie, O),
        bt = fR(s.x.mul(13.7).add(s.z.mul(9.3)))
          .mul(vL(s.x.mul(-7.1).add(s.z.mul(17.9))))
          .add(fR(s.x.mul(31.3).sub(s.z.mul(24.7))).mul(0.45))
          .mul(0.0036)
          .mul(_e.oneMinus()),
        xt = HL(ce, _.add(0.015)).add(bt),
        St = W(q(0, G(U(vY), U(_Y), _e), xt), sR(he.div(W(je, 0.001)).sub(1))).mul(le),
        Ct = Re.cover
          .mul(St)
          .div(W(U(1).sub(Re.cover.mul(St.oneMinus())), 0.001))
          .min(1)
          .toVar(),
        wt = Z(0).toVar();
      (H(Ct.greaterThan(0.001), () => {
        wt.assign(d.shade(Re, ie, yt, k, De, U(1), !0));
      }),
        gt.addAssign(r.skyUp().add(r.sunRadiance().mul(De).mul(0.15)).mul(ge)));
      let Tt = q(0.001, G(U(yY), U(0.022), _e), xt).mul(le),
        Et = q(0.001, 0.012, HL(ce, _)).mul(le).mul(_e.oneMinus()).mul(st).mul(0.72),
        Dt = t.add(ut.rgb.sub(t.mul(dt.weight)).mul(Et));
      gt.assign(G(Dt, gt, Tt));
      let Ot = Re.castShadow.mul(St).mul(q(0.008, 0.024, _));
      return (
        H(Ot.greaterThan(0.002), () => {
          gt.mulAssign(U(1).sub(Ot.mul(De).mul(0.18)));
        }),
        gt.assign(G(gt, wt, Ct)),
        H(Tt.lessThan(0.001).and(Ct.lessThan(0.001)), () => {
          XI();
        }),
        Q(r.ditherHDR(gt), 1)
      );
    })()));
  let O = new Zy();
  ((O.name = `waterSurfaceDebug`),
    (O.positionNode = T.positionNode),
    (O.fragmentNode = ZI(() => {
      let {
          P: e,
          uv: t,
          C: n,
          body: r,
          info: o,
          d,
          vertThick: f,
          wA: p,
          wB: m,
          pA: g,
          pB: _,
          N: v,
          V: y,
          rough: C,
          boilW: w,
          boilSlope: T,
        } = E(),
        D = Z(0.1).toVar(),
        O = l.debugView,
        k = kR(yR(c.texture).sample(tR.xz.div(l.L).add(0.5)).level(0)),
        A = (e) => G(Z(0.05, 0.2, 0.8), Z(0.9, 0.25, 0.1), sR(e.mul(0.5).add(0.5)));
      (D.assign(K(O.equal(BR.height), A(n.x.mul(1.2)), D)), D.assign(K(O.equal(BR.foam), Z(n.w), D)));
      let j = i.simSample(e.xz);
      D.assign(K(O.equal(BR.sim), A(j.eta.mul(12)), D));
      let ee = u.compVel.sample(t).level(0);
      (D.assign(K(O.equal(BR.velocity), Z(ee.x.mul(0.8).add(0.5), ee.y.mul(0.8).add(0.5), sR(zL(ee.xy))), D)),
        D.assign(K(O.equal(BR.vorticity), A(j.vort.mul(0.25)), D)));
      let M = k.yz;
      D.assign(K(O.equal(BR.currents), Z(M.x.mul(1.5).add(0.5), M.y.mul(1.5).add(0.5), sR(zL(M).mul(2))), D));
      let te = (e) => q(0.9, 0.97, W(DL(e.x.mul(0.5)), DL(e.y.mul(0.5))));
      (D.assign(K(O.equal(BR.caustics), Z(u.caustics.sample(t).level(0).x.mul(0.5)), D)),
        D.assign(K(O.equal(BR.flowUV), Z(te(g).mul(p), te(_).mul(m), 0.2), D)),
        D.assign(K(O.equal(BR.depth), Z(sR(d.div(5)), sR(d.negate().div(2)), o.y), D)),
        D.assign(K(O.equal(BR.breaking), Z(k.w, sR(ee.z), 0), D)),
        D.assign(K(O.equal(BR.normals), v.mul(0.5).add(0.5), D)),
        D.assign(K(O.equal(BR.roughness), Z(sR(C.mul(2))), D)),
        D.assign(K(O.equal(BR.sediment), Z(r.x), D)),
        D.assign(K(O.equal(BR.whitewater), Z(r.y), D)),
        D.assign(K(O.equal(BR.boreBoil), Z(r.z, w, sR(zL(T).mul(2))), D)),
        D.assign(K(O.equal(BR.swash), sR(Z(M.y.negate(), M.y, f.mul(5))), D)));
      let ne = K(n.w.greaterThan(0.015), U(1), U(0));
      if ((D.assign(K(O.equal(BR.foamAge), Z(sR(r.w.div(W(n.w, 0.02))).mul(ne), 0, n.w.mul(ne)), D)), s)) {
        let t = s.read(e.xz.sub(l.wakeShift), !0),
          n = sR(Z(t.slope.mul(4).add(0.5), t.h.mul(20).add(0.5)));
        D.assign(K(O.equal(BR.wake), K(t.edge.greaterThanEqual(0), n, Z(0.06)), D));
      }
      let re = a.ssrTexture.sample(uR).level(0);
      D.assign(K(O.equal(BR.reflections), Z(0.1, 0, 0).mul(re.a.oneMinus()).add(re.rgb), D));
      let ie = hL.mul(Q(e, 1)).z,
        ae = AL(uR, h(uR), mL),
        oe = W(n.x.sub(gL.mul(Q(ae, 1)).y), 0),
        se = (e) => zL(e.sub(uR).mul(lR)),
        ce = Z(0.05, 0.1, 0.6),
        le = Z(0, 0.6, 0.2),
        ue = Z(0.9, 0.8, 0.1),
        de = Z(0.8, 0.1, 0.1),
        fe = HL(oe, 3),
        pe = x(v, y, fe, ae),
        me = S(pe, fe, ie, n.x),
        he = me.w.mul(me.f),
        ge = K(he.greaterThanEqual(0.95), le, K(he.greaterThanEqual(0.5), ue, de)),
        _e = uR.add(v.xz.mul(l.refraction).mul(sR(oe.mul(3)))),
        ve = AL(_e, h(_e), mL),
        ye = gL.mul(Q(ve, 1)).y,
        be = ve.z.lessThan(ie).and(ye.lessThan(e.y)),
        xe = l.breakerRefraction.greaterThan(0),
        Se = K(xe, se(pe), se(_e)),
        Ce = K(xe, ge, K(be, le, de));
      D.assign(K(O.equal(BR.refraction), K(Se.lessThan(0.5), ce, Ce), D));
      let we = K(xe, se(G(uR, me.uvS, me.w)), K(be, se(_e), U(0))),
        Te = xe.and(we.greaterThan(lR.y.mul(b * 1.001)));
      return (D.assign(K(O.equal(BR.refractionShift), K(Te, de, G(ce, ue, sR(we.div(20)))), D)), Q(D, 1));
    })()));
  let k = new Zy();
  ((k.name = `waterSides`), (k.transparent = !0), (k.depthWrite = !1));
  let A = (e) => _L(e.div(l.L).add(0.5), 0.5 / IR.N, 1 - 0.5 / IR.N);
  ((k.positionNode = ZI(() => {
    let e = cL(`aTop`, `float`),
      t = cL(`aTerrainH`, `float`),
      n = u.comp.sample(A($L.xz)).level(0).x,
      r = G(t, W(n, t), e);
    return Z($L.x, r, $L.z);
  })()),
    (k.fragmentNode = ZI(() => {
      let e = tR,
        t = u.comp.sample(A(e.xz)).level(0),
        n = W(t.x.sub(e.y), 0),
        i = eR.z,
        o = pL.mul(Q(eR, 1)),
        s = pL.mul(Q(eR.add(Z(0, l.sideBlur, 0)), 1)),
        c = _L(
          VL(
            W(
              eL(s.y.div(s.w).sub(o.y.div(o.w)))
                .mul(0.5)
                .mul(lR.y),
              1,
            ),
          ).sub(0.5),
          1,
          3,
        ),
        d = X(fR(e.y.mul(7).add(l.time)), vL(e.x.add(e.z).mul(5).add(l.time.mul(0.7)))).mul(0.002),
        f = a.sampleBlur(_L(uR.add(d), 0, 1), c),
        p = f.a,
        m = u.body.sample(A(e.xz)).level(0),
        h = m.x.mul(l.sedDensity),
        _ = m.y.mul(l.whiteDensity).mul(U(1).sub(q(l.whiteDepth.mul(0.5), l.whiteDepth, n))),
        v = r.waterAbsorption(e.xz).toVar(),
        y = v.add(h).add(_),
        b = C()
          .mul(v)
          .add(Z(l.sedColor).mul(h))
          .add(Z(l.whiteColor).mul(_).mul(1.5))
          .div(W(y, Z(1e-6))),
        x = r.skyUp().mul(wL(y.mul(n.mul(1.2)).negate())),
        S = G(b.mul(x), f.rgb.div(W(p, 0.001)), sR(p.mul(3))),
        w = W(i.sub(g(uR)), 0)
          .add(n.mul(0.6))
          .mul(l.sideClarity),
        T = wL(y.mul(w).negate()),
        E = S.mul(T)
          .add(b.mul(x).mul(Z(1).sub(T)))
          .toVar();
      H(l.godRays.greaterThan(0), () => {
        let e = a.raysTexture.sample(uR).level(0);
        E.addAssign(e.rgb.div(W(e.a, 0.001)).mul(sR(e.a.mul(4))));
      });
      let D = q(0, 0.06, n).oneMinus().mul(0.35);
      E.addAssign(r.skyUp().mul(D));
      let O = q(0, 0.25, n).oneMinus().mul(t.w).mul(l.foamOpacity);
      E.assign(G(E, r.skyUp().add(r.sunRadiance().mul(0.3)).mul(Z(l.foamColor)), O.mul(0.8)));
      let k = XL(fL.sub(e)),
        j = XL(YL),
        ee = nR(U(1).sub(sR(eL(CL(j, k)))), 4).mul(0.5);
      return (E.addAssign(r.envRadiance(rR(k.negate(), j), U(3)).mul(ee)), Q(r.ditherHDR(E), 1));
    })()));
  let j = new Zy();
  return (
    (j.name = `waterSidesRays`),
    (j.depthTest = !1),
    (j.depthWrite = !1),
    (j.positionNode = k.positionNode),
    (j.fragmentNode = ZI(() => {
      let e = tR,
        i = Z(0).toVar();
      return (
        H(l.godRays.greaterThan(0), () => {
          let a = XL(e.sub(fL)).toVar(),
            o = W(XL(eR).z.negate(), 0.05),
            s = HL(W(eR.z.sub(_(uR)), 0).div(o), 8).toVar(),
            c = iR(l.sunDir.negate(), Z(0, 1, 0), 1 / 1.333).toVar(),
            d = r.caustics.SHAFT_DEPTH,
            f = r.blueNoise(3),
            p = Z(0).toVar(),
            m = s.div(6),
            h = r.waterAbsorption(e.xz.add(a.xz.mul(s.mul(0.5)))).toVar();
          QI(6, ({ i }) => {
            let o = U(i).add(f).mul(m),
              s = e.add(a.mul(o)),
              g = s.xz.div(l.L).add(0.5),
              _ = u.comp.sample(g).level(0).x.sub(s.y),
              v = t.decodeDepth(u.bakeInfo.sample(g).level(0).x);
            H(_.greaterThan(0).and(s.y.greaterThan(v.negate())), () => {
              let e = s.xz.add(c.xz.mul(U(d).sub(_).div(W(c.y.negate(), 0.2)))),
                t = l.godRaysSoft.add(VL(eL(_.sub(d)).mul(0.15).add(1))).toVar(),
                i = U(1).add(r.caustics.sampleShaft(e, t).sub(1).mul(TL(t))),
                a = sR(_.div(d)).mul(wL(W(_.sub(d), 0).div(-6))),
                u = W(U(1).add(i.sub(1).mul(a).mul(l.godRaysContrast)), 0),
                f = wL(h.mul(_.div(W(c.y.negate(), 0.2)).add(o.mul(l.sideClarity))).negate());
              p.addAssign(f.mul(u.mul(n.terrainVolume(s))));
            });
          });
          let g = CL(c, a.negate()),
            v = U(0.64)
              .div(nR(U(1 + 0.36).sub(g.mul(1.2)), 1.5))
              .mul(0.7)
              .add(0.3)
              .mul(1 / (4 * Math.PI));
          i.assign(r.sunRadiance().mul(C()).mul(v).mul(p.mul(m)).mul(l.godRays).mul(0.6));
        }),
        Q(i, 1)
      );
    })()),
    { surface: T, sides: k, sidesRays: j, reflection: D, debugSurface: O }
  );
}
var gX = 255,
  _X = 255,
  vX = 512,
  yX = 6,
  bX = 6,
  xX = (e) => Array.from({ length: e }, () => ({})),
  SX = 1 / 1.333,
  CX = 3;
