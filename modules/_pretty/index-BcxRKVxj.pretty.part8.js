        Me = s.capNow.xy.sub(Ee.mul(s.capR.mul(0.72))).sub(De.mul(s.capR.mul(0.52))),
        Ne = (e, t, n, r, i, o, c) => {
          let l = e.sub(s.capNow.xy),
            u = CL(l, Ee),
            d = CL(l, De),
            f = s.capR.mul(1.45),
            p = s.capR.mul(0.9),
            m = pR(u.div(f).pow(2).add(d.div(p).pow(2)))
              .sub(1)
              .mul(s.capR),
            h = wL(W(m, 0).negate().div(0.16)).mul(q(-0.04, 0.04, m)),
            g = sR(a.mul(18).mul(s.wakeSwirl).mul(h)),
            _ = wL(u.sub(f.mul(0.85)).pow(2).negate().div(0.05)).mul(wL(d.mul(d).negate().div(0.06))),
            v = d.div(pR(d.mul(d).add(0.004))),
            y = a
              .mul(we)
              .mul(5.5)
              .mul(_)
              .mul(o.mul(v).add(i.mul(0.45))),
            b = CL(l, Te),
            x = CL(l, X(Te.y.negate(), Te.x)),
            S = wL(b.add(s.capR.mul(1.85)).pow(2).negate().div(0.14)).mul(wL(x.mul(x).negate().div(0.09))),
            C = a.mul(s.wakeSwirl).mul(we).mul(8.5).mul(s.shedPhase.sin()).mul(S).mul(c),
            w = CL(e.sub(je), e.sub(je)),
            T = CL(e.sub(Me), e.sub(Me)),
            E = wL(w.negate().div(0.016))
              .mul(ke)
              .add(wL(T.negate().div(0.016)).mul(Ae)),
            D = a.mul(11).mul(E).mul(i.negate());
          return r.sub(t.add(n)).mul(g).add(y).add(C).add(D);
        };
      H(Se.and(zL(b.sub(s.capNow.xy)).lessThan(s.capR.add(2.2))), () => {
        (pe.addAssign(Ne(be, pe, A.x, Ce.x, Ee.x, De.x, Te.y.negate())),
          me.addAssign(Ne(xe, me, A.y, Ce.y, Ee.y, De.y, Te.x)));
      });
      let Pe = q(0.3, 0.8, zL(X(ee.sub(j), M.sub(j))).div(i)),
        Fe = sR(U(1.6).sub(j).div(1.6)),
        Ie = sR(a.mul(6).mul(s.wallFriction).mul(Pe).mul(Fe));
      (pe.subAssign(pe.add(A.x).mul(Ie)), me.subAssign(me.add(A.y).mul(Ie)));
      let Le = s.simNu.mul(a).div(i.mul(i));
      (pe.addAssign(Le.mul(l.y.add(u.y).add(d.y).add(f.y).sub(c.y.mul(4)))),
        me.addAssign(Le.mul(l.z.add(u.z).add(d.z).add(f.z).sub(c.z.mul(4)))));
      let Re = U(1).add(s.simDrag.mul(a)),
        ze = i.div(a).mul(0.45);
      (pe.assign(_L(pe.div(Re), ze.negate(), ze)), me.assign(_L(me.div(Re), ze.negate(), ze)));
      let Be = h(b)
          .or(h(C))
          .or(ie.and(ae))
          .or(ie.and(j.negate().greaterThan(ne)))
          .or(ae.and(ee.negate().greaterThan(te))),
        Ve = h(b)
          .or(h(E))
          .or(ie.and(oe))
          .or(ie.and(j.negate().greaterThan(re)))
          .or(oe.and(M.negate().greaterThan(te))),
        He = y(b, te, j.negate()),
        Ue = y(C, ne, ee.negate()),
        We = y(E, re, M.negate());
      (pe.assign(K(He.or(Ue), s.capVel.x, K(Be, U(0), pe))),
        me.assign(K(He.or(We), s.capVel.y, K(Ve, U(0), me))));
      let Ge = K(r, U(0), n);
      xR(D, TR(e), Q(c.x.mul(Ge), pe.mul(Ge), me.mul(Ge), j.add(k.eta)));
    })()
      .compute([d / 16, d / 16, 1], [16, 16, 1])
      .setName(`swVelocity`),
    k = ZI(() => {
      let e = RL(jL.xy),
        { g: t, sponge: n, entered: r } = x(e),
        i = s.simCell,
        a = s.simDt,
        o = (t, n) => C.load(p(e.add(RL(t, n)))),
        l = o(0, 0),
        u = o(-1, 0),
        f = o(1, 0),
        g = o(0, -1),
        _ = o(0, 1),
        S = (e) => HL(W(e.w.add(e.x), 0), s.rippleDepth),
        w = l.y.mul(K(l.y.greaterThan(0), S(l), S(f))),
        T = u.y.mul(K(u.y.greaterThan(0), S(u), S(l))),
        D = l.z.mul(K(l.z.greaterThan(0), S(l), S(_))),
        O = g.z.mul(K(g.z.greaterThan(0), S(g), S(l))),
        k = l.x.sub(a.div(i).mul(w.sub(T).add(D).sub(O))).toVar();
      (k.assign(K(l.w.add(l.x).greaterThan(0), W(k, l.w.negate()), k)),
        k.mulAssign(U(1).sub(a.mul(wJ))),
        H(s.fishRipples.greaterThan(0), () => {
          let t = c.simSplat.element(J(e.y).mul(d).add(J(e.x)));
          (k.addAssign(U(aL(t)).mul(1e-5)), sL(t, IL(0)));
        }));
      let A = X(t).add(0.5).mul(i),
        j = U(0).toVar();
      H(zL(A.sub(s.capNow.xy)).lessThan(s.capR.mul(2.5).add(xJ).add(i)), () => {
        let e = m(A),
          t = l.w.sub(e).add(l.x),
          n = e.negate(),
          r = Q(s.capNow.xy, s.capPrev.zw),
          i = b(A, s.capNow),
          o = v(i.xin, s.capNow, t, n).sub(v(i.xin, r, t, n));
        k.addAssign(_L(o.mul(i.jac).mul(s.injectGain).mul(s.injectScale), -0.05, SJ));
        let c = y(A, t, n);
        j.assign(K(c, U(1), U(0)));
        let u = l.w.add(l.x).greaterThan(0.008),
          d = s.capNow.z.sub(s.capR).lessThan(t.add(0.02)).and(s.capNow.w.add(s.capR).greaterThan(n));
        H(u.and(d).and(c.not()), () => {
          let e = A.sub(s.capNow.xy),
            t = s.capDir,
            n = X(t.y.negate(), t.x),
            r = CL(e, t),
            i = CL(e, n),
            o = s.capR.mul(1.45),
            c = HL(s.capPaddle.w, 2.5),
            l = wL(r.sub(o.mul(1.05)).pow(2).negate().div(0.032)).mul(wL(i.mul(i).negate().div(0.045))),
            u = wL(r.add(o.mul(1.15)).pow(2).negate().div(0.045)).mul(wL(i.mul(i).negate().div(0.055)));
          k.addAssign(l.sub(u.mul(0.65)).mul(c).mul(a).mul(0.24));
          let d = G(s.capR.mul(0.72), U(0.05), s.capPaddle.z),
            f = s.capNow.xy.sub(t.mul(d)).add(n.mul(s.capR.mul(0.5))),
            p = s.capNow.xy.sub(t.mul(d)).sub(n.mul(s.capR.mul(0.5))),
            m = CL(A.sub(f), A.sub(f)),
            h = CL(A.sub(p), A.sub(p)),
            g = s.capPaddle.x.cos(),
            _ = s.capPaddle.y.mul(G(U(0.14), U(0.34), s.capPaddle.z)),
            v = wL(m.negate().div(0.012))
              .mul(g)
              .sub(wL(h.negate().div(0.012)).mul(g));
          k.addAssign(v.mul(_).mul(a));
        });
      });
      let ee = h(A).or(j.greaterThan(0.5)).or(r);
      k.assign(K(ee, U(0), _L(k.mul(n), -0.8, CJ)));
      let M = f.z.sub(l.z).sub(_.y.sub(l.y)).div(i);
      xR(E, TR(e), Q(k, l.y, l.z, M));
    })()
      .compute([d / 16, d / 16, 1], [16, 16, 1])
      .setName(`swHeight`),
    A = (e) => {
      let t = RL(EL(e.div(s.simCell))).sub(RL(s.simOrigin));
      return U(HL(HL(t.x, f.sub(1).sub(t.x)), HL(t.y, f.sub(1).sub(t.y))));
    },
    j = (e) => {
      let t = e.div(s.simCell),
        n = q(1, FR.sponge, A(e)),
        r = (e, n) => S.sample(t.add(X(e, n)).div(d)).level(0),
        i = r(0, 0),
        a = r(-1, 0),
        o = r(1, 0),
        c = r(0, -1),
        l = r(0, 1),
        u = r(-1, -1),
        f = s.simCell;
      return {
        eta: i.x.mul(n),
        slope: X(o.x.sub(a.x), l.x.sub(c.x)).div(f.mul(2)).mul(n),
        vel: X(i.y.add(a.y), i.z.add(c.z)).mul(0.5).mul(n),
        div: i.y.sub(a.y).add(i.z.sub(c.z)).div(f).mul(n),
        vort: i.w.add(a.w).add(c.w).add(u.w).mul(0.25).mul(n),
      };
    },
    ee = (e) => {
      let t = X(0).toVar(),
        n = A(e);
      return (
        H(n.greaterThan(1), () => {
          let r = e.div(s.simCell),
            i = q(1, FR.sponge, n),
            a = S.sample(r.add(X(-1, 0)).div(d)).level(0).x,
            o = S.sample(r.add(X(1, 0)).div(d)).level(0).x,
            c = S.sample(r.add(X(0, -1)).div(d)).level(0).x,
            l = S.sample(r.add(X(0, 1)).div(d)).level(0).x;
          t.assign(X(o.sub(a), l.sub(c)).div(s.simCell.mul(2)).mul(i));
        }),
        t
      );
    },
    M = 1 / 30,
    ne = NR.L / d,
    re = Y(0),
    ie = Y(0),
    ae = Y(0),
    oe = l.farRipples.map((e, t) => {
      let n = yR(e),
        r = gR(l.farRipples[1 - t]).toWriteOnly();
      return ZI(() => {
        let e = jL.xy,
          t = X(e).add(0.5).div(d).toVar(),
          i = t.sub(0.5).mul(s.L).toVar(),
          a = u.sample(t).level(0).x.add(m(i)).toVar(),
          o = Q(0).toVar();
        (H(a.greaterThan(0.015), () => {
          let t = (t, r) =>
              n
                .load(TR(_L(RL(e).add(RL(t, r)), 0, d - 1)))
                .x.mul(ie)
                .toVar(),
            r = t(-1, 0),
            c = t(1, 0),
            l = t(0, -1),
            u = t(0, 1),
            f = n.load(e).xy.mul(ie).toVar(),
            p = r.add(c).add(l).add(u).sub(f.x.mul(4)),
            m = HL(a, HL(s.rippleDepth, 1.5)).mul(9.81),
            h = q(0, 2, U(NR.L / 2).sub(W(eL(i.x), eL(i.y))))
              .mul(q(0.015, 0.14, a))
              .mul(0.993)
              .toVar(),
            g = f.y
              .add(p.mul(m).mul(M / (ne * ne)))
              .mul(h)
              .toVar(),
            _ = f.x.add(g.mul(M)).mul(h).toVar(),
            v = zL(i.sub(s.capNow.xy)).toVar();
          H(ae.greaterThan(0).and(v.lessThan(3.2)).and(A(i).greaterThan(FR.sponge)), () => {
            let e = (e, t) => S.sample(i.add(X(e, t)).div(s.simCell.mul(d))).level(0).x,
              t = e(-0.06, -0.06).add(e(0.06, -0.06)).add(e(-0.06, 0.06)).add(e(0.06, 0.06)).mul(0.25),
              n = q(0.5, 1.2, v)
                .mul(RJ(2, 3.2, v))
                .mul(0.55)
                .mul(h);
            (_.assign(G(_, _L(t, -0.06, 0.06), n)), g.mulAssign(n.oneMinus()));
          });
          let y = X(c.sub(r), u.sub(l)).mul(0.5 / ne);
          o.assign(Q(_L(_, -0.06, 0.06), _L(g, -0.7, 0.7), y));
        }),
          xR(r, e, o));
      })()
        .compute([d / 16, d / 16, 1], [16, 16, 1])
        .setName(`farRipples`);
    }),
    se = 0,
    ce = 0,
    le = 0;
  function ue(e, t, n, r) {
    for (
      le = n ? 12 : Math.max(0, le - t),
        ie.value = re.value,
        ae.value = +!!n,
        le || (re.value = ce = 0),
        ce += le ? t : 0,
        r && e.push(oe[se]);
      ce >= M &&
      (e.push(oe[se]),
      (se ^= 1),
      (c.farRipples.value = l.farRipples[se]),
      (re.value = 1),
      (ce -= M),
      ie.value);
    );
  }
  let de = IR.N,
    fe = gR(l.compTex).toWriteOnly(),
    pe = gR(l.compVelTex).toWriteOnly(),
    me = gR(l.swellCacheTex).toWriteOnly(),
    he = yR(l.foamA),
    ge = gR(l.bodySrcTex).toWriteOnly(),
    _e = new Uint8Array(de * de),
    ve = new ta(_e, de, de, te, g);
  ((ve.name = `simDryMask`), (ve.needsUpdate = !0));
  let ye = yR(ve),
    be = (e) => ye.load(TR(e)).x.greaterThan(0.5),
    xe = ZI(() => {
      let e = RL(jL.xy),
        a = X(e).add(0.5).div(de),
        o = a.sub(0.5).mul(s.L);
      H(be(e), () => {
        xR(me, TR(e), Q(0, 0, 0, n.decodeDepth(c.bakeInfo.sample(a).level(0).x)));
      }).Else(() => {
        let n = s.time,
          l = q(
            -0.85,
            0.85,
            fR(CL(o, X(0.92, 0.34)).sub(n.mul(0.35)))
              .mul(0.48)
              .add(fR(CL(o, X(-1.75, 1.05)).add(n.mul(0.52))).mul(0.34))
              .add(vL(CL(o, X(2.95, 2.15)).sub(n.mul(0.78))).mul(0.18)),
          )
            .mul(1.24)
            .add(0.38),
          d = 1 / gJ.N,
          f = u.sample(a).level(0).toVar(),
          p = a.mul(gJ.N).sub(0.5),
          m = EL(p),
          h = p.sub(m),
          g = h.mul(h),
          _ = g.mul(h),
          v = _.negate().add(g.mul(3)).sub(h.mul(3)).add(1).div(6),
          y = _.mul(3).sub(g.mul(6)).add(4).div(6),
          b = _.mul(-3).add(g.mul(3)).add(h.mul(3)).add(1).div(6),
          x = _.div(6),
          S = v.add(y),
          C = b.add(x),
          w = m.add(y.div(S)).sub(0.5).mul(d),
          T = m.add(x.div(C)).add(1.5).mul(d),
          E = (e) => K(eL(e.sub(f.x)).lessThan(0.1), e, f.x),
          D = E(u.sample(X(w.x, w.y)).level(0).x),
          O = E(u.sample(X(T.x, w.y)).level(0).x),
          k = E(u.sample(X(w.x, T.y)).level(0).x),
          ee = E(u.sample(X(T.x, T.y)).level(0).x),
          M = S.y
            .mul(S.x.mul(D).add(C.x.mul(O)))
            .add(C.y.mul(S.x.mul(k).add(C.x.mul(ee))))
            .toVar(),
          te = u.sample(a.add(X(-d, 0))).level(0).x,
          ne = u.sample(a.add(X(d, 0))).level(0).x,
          ie = u.sample(a.add(X(0, -d))).level(0).x,
          ae = u.sample(a.add(X(0, d))).level(0).x,
          oe = i(o).toVar(),
          se = W(M.sub(oe), 0).toVar(),
          ce = (e) => K(eL(e.sub(f.x)).lessThan(0.1), e, f.x),
          le = q(0.01, 0.075, se),
          ue = M,
          de = X(ce(ne).sub(ce(te)), ce(ae).sub(ce(ie)))
            .div(2 * (NR.L / gJ.N))
            .mul(le),
          _e = f.yz.mul(q(0, 0.012, se)).toVar();
        if (t.cpu.coastSdf) {
          let t = c.coastSdf.load(TR(e)),
            n = t.yz.mul(2).sub(1),
            r = W(CL(_e, n).negate(), 0);
          _e.addAssign(n.mul(r.mul(t.x).mul(0.85)));
        }
        let ve = oe.negate(),
          ye = f.w.toVar(),
          be = q(0.002, 0.015, se),
          xe = q(0.055, 0.008, se).mul(0.95).add(0.45),
          Se = ye.mul(be).mul(xe).mul(l).mul(s.foamBreak).mul(0.95),
          Ce = ye.mul(be).mul(0.9).toVar(),
          we = zL(_e),
          Te = W(
            Ce.mul(RJ(0.3, 2, W(ve, 0))),
            q(0.005, 0.025, se)
              .mul(q(0.6, 2, we))
              .mul(0.45),
          ).toVar(),
          Ee = U(0).toVar();
        (H(s.boreBoil.greaterThan(0), () => {
          Ee.assign(sR(ye.mul(be)));
        }),
          xR(me, TR(e), Q(ue, _e, ve)));
        let De = {
          eta: U(0).toVar(),
          slope: X(0).toVar(),
          vel: X(0).toVar(),
          div: U(0).toVar(),
          vort: U(0).toVar(),
        };
        H(A(o).greaterThan(1), () => {
          let e = j(o);
          (De.eta.assign(e.eta),
            De.slope.assign(e.slope),
            De.vel.assign(e.vel),
            De.div.assign(e.div),
            De.vort.assign(e.vort));
        });
        let Oe = K(ve.add(ue).add(De.eta).greaterThan(0.01), U(1), U(0)),
          ke = he.sample(a).level(0),
          Ae = Z(0).toVar();
        H(re.greaterThan(0).and(se.greaterThan(0.015)).and(A(o).lessThan(FR.sponge)), () => {
          let e = RJ(1, FR.sponge, A(o)).mul(q(0.015, 0.15, se));
          Ae.assign(c.farRipples.sample(a).level(0).xzw.mul(e));
        });
        let je = ue.add(De.eta.mul(Oe)).add(Ae.x),
          Me = de.add(Ae.yz),
          Ne = _e.add(De.vel.add(r.at(o, 2).mul(s.windDrift)).mul(Oe)).mul(q(0, 0.004, je.add(ve))),
          Pe = q(1.5, 6, eL(De.vort)).mul(q(0.15, 0.7, zL(De.vel))),
          Fe = sR(De.div.negate().sub(0.4)),
          Ie = (e) => U(1).sub(q(2, 3.5, zL(o.sub(e)))),
          Le = Ie(s.capNow.xy).toVar(),
          Re = s.ringsBound;
        H(Re.w.greaterThan(0).and(zL(o.sub(Re.xy)).lessThan(Re.z.add(3.5))), () => {
          for (let e of s.rings) {
            let t = s.time.sub(e.z),
              n = K(t.greaterThan(0).and(t.lessThan(4)), U(1), U(0));
            Le.assign(W(Le, Ie(e.xy).mul(n)));
          }
        });
        let ze = q(1.3, 1.85, zL(s.capVel)),
          Be = Pe.mul(OJ).add(Fe.mul(kJ)).mul(Oe).mul(Le).mul(ze).mul(sR(s.foamStir));
        (xR(ge, TR(e), Q(sR(Ce), sR(Te), Ee, 0)),
          xR(fe, TR(e), Q(je, Me.x, Me.y, ke.x)),
          xR(pe, TR(e), Q(Ne, Se, Be)));
      });
    })()
      .compute([de / 16, de / 16, 1], [16, 16, 1])
      .setName(`composite`),
    Se = LR.N,
    Ce = LR.flowN;
  if (Ce * 2 !== Se) throw Error(`il flow-UV deve essere a metà risoluzione della schiuma`);
  let we = NR.L / Se,
    Te = (e) => TR(_L(e, RL(0), RL(Se - 1))),
    Ee = yR(l.compVelTex),
    De = yR(l.foamHat),
    Oe = yR(l.compTex),
    ke = (e) => e.mul(HL(U(1), U(TJ).div(zL(e).add(1e-5)))),
    Ae = NR.L / Ce,
    je = (e) => TR(_L(e, RL(0), RL(Ce - 1))),
    Me = (e, t, n) => {
      let r = yR(e),
        a = yR(t),
        o = gR(l.foamHat).toWriteOnly(),
        u = gR(n).toWriteOnly();
      return ZI(() => {
        let e = RL(jL.xy);
        H(be(e).not(), () => {
          let t = X(e).add(0.5).div(Se),
            n = q(0.004, 0.055, Oe.load(TR(e)).x.sub(i(t.sub(0.5).mul(s.L)))),
            l = Ee.load(TR(e)).xy.mul(n).mul(s.dt),
            d = t.sub(l.div(s.L)),
            f = q(
              -0.006,
              0.004,
              Oe.sample(d)
                .level(0)
                .x.sub(i(d.sub(0.5).mul(s.L))),
            ),
            p = r.sample(d).level(0).x.mul(f);
          (xR(
            o,
            TR(e),
            Q(
              ((t, n) =>
                EL(
                  sR(t)
                    .mul(255)
                    .add(zJ(c, s, e, n)),
                ).div(255))(p, 0),
              0,
              0,
              0,
            ),
          ),
            H(
              e.x
                .bitAnd(IL(1))
                .equal(IL(0))
                .and(e.y.bitAnd(IL(1)).equal(IL(0))),
              () => {
                let t = e.shiftRight(RL(1)),
                  n = X(t).add(0.5).div(Ce),
                  r = 2 / Ce,
                  o = (e) => {
                    let t = n.add(e),
                      r = q(
                        0.002,
                        0.04,
                        Oe.sample(t)
                          .level(0)
                          .x.sub(i(t.sub(0.5).mul(s.L))),
                      );
                    return Ee.sample(t).level(0).xy.mul(r);
                  },
                  c = o(X(0, 0))
                    .mul(2)
                    .add(o(X(r, 0)))
                    .add(o(X(-r, 0)))
                    .add(o(X(0, r)))
                    .add(o(X(0, -r)))
                    .div(6),
                  l = Oe.sample(n)
                    .level(0)
                    .x.sub(i(n.sub(0.5).mul(s.L)))
                    .toVar(),
                  d = q(0.002, 0.04, l),
                  f = q(2.4, 0.5, zL(n.sub(0.5).mul(s.L).sub(s.capNow.xy))).toVar(),
                  p = Ee.sample(n).level(0).xy,
                  m = G(c, p, f.mul(0.85)).mul(d),
                  h = zL(m),
                  g = G(U(EJ), U(1.45), f),
                  _ = m
                    .mul(HL(U(1), g.div(h.add(1e-5))))
                    .mul(s.dt)
                    .toVar(),
                  v = a
                    .sample(n.sub(_.div(s.L)))
                    .level(0)
                    .toVar(),
                  y = a.load(je(t.add(RL(-1, 0)))).toVar(),
                  b = a.load(je(t.add(RL(1, 0)))).toVar(),
                  x = a.load(je(t.add(RL(0, -1)))).toVar(),
                  S = a.load(je(t.add(RL(0, 1)))).toVar(),
                  C = a.load(je(t.add(RL(-3, 0)))).toVar(),
                  w = a.load(je(t.add(RL(3, 0)))).toVar(),
                  T = a.load(je(t.add(RL(0, -3)))).toVar(),
                  E = a.load(je(t.add(RL(0, 3)))).toVar(),
                  D = U(1)
                    .sub(wL(s.dt.negate().div(0.25)))
                    .toVar(),
                  O = HL(s.dt.mul(28), U(0.5)).toVar(),
                  k = q(0.06, 0.008, l).toVar(),
                  A = q(0.008, 0.001, l).toVar(),
                  j = (e, t, n, r, i, a, o, c, l, u) => {
                    let d = e.sub(_),
                      p = t.add(n).add(r).add(i).mul(0.25),
                      m = a.add(o).add(c).add(l).mul(0.25),
                      h = W(zL(n.sub(t)), zL(i.sub(r))).div(2 * Ae),
                      g = W(zL(o.sub(a)), zL(l.sub(c))).div(6 * Ae),
                      v = G(D, O, W(q(0.12, 0.36, h), k)),
                      y = q(0.12, 0.36, g).mul(O).mul(f.mul(-0.85).add(1)),
                      b = G(G(d, p.sub(_), v), m.sub(_), y).mul(wL(s.dt.negate().mul(k).mul(1.1))),
                      x = G(G(e, p, O), m, O.mul(0.5)).mul(wL(s.dt.negate().mul(1.5)));
                    return K(u.greaterThan(0.5), X(0), ke(G(b, x, A)));
                  },
                  ee = j(v.xy, y.xy, b.xy, x.xy, S.xy, C.xy, w.xy, T.xy, E.xy, s.flowResetA),
                  M = j(v.zw, y.zw, b.zw, x.zw, S.zw, C.zw, w.zw, T.zw, E.zw, s.flowResetB);
                xR(u, TR(t), Q(ee, M));
              },
            ));
        });
      })()
        .compute([Se / 16, Se / 16, 1], [16, 16, 1])
        .setName(`foamForward`);
    },
    Ne = yR(l.bodySrcTex),
    Pe = yR(l.swellCacheTex),
    Fe = (e, n, r, a) => {
      let o = yR(e),
        d = gR(n).toWriteOnly(),
        f = yR(r),
        p = gR(a).toWriteOnly(),
        m = gR(l.terrainWaterTex).toWriteOnly();
      return ZI(() => {
        let e = RL(jL.xy);
        H(be(e), () => {
          H(s.foamImpact.greaterThan(0), () => {
            sL(c.foamSplat.element(J(e.y).mul(Se).add(J(e.x))), J(0));
          });
        }).Else(() => {
          let n = X(e).add(0.5).div(Se),
            r = n.sub(0.5).mul(s.L).toVar(),
            a = Oe.load(TR(e)).x.toVar(),
            l = i(r).toVar(),
            h = a.sub(l).toVar(),
            g = q(0.004, 0.055, h),
            _ = zL(r.sub(s.capNow.xy)).toVar(),
            v = Ee.load(TR(e)),
            y = v.xy.mul(g),
            b = o.load(TR(e)),
            x = De.load(TR(e)).x,
            S = De.sample(n.add(y.mul(s.dt).div(s.L))).level(0).x,
            C = x.add(b.x.sub(S).mul(0.5)),
            w = RL(EL(X(e).add(0.5).sub(y.mul(s.dt).div(we)).sub(0.5))),
            T = o.load(Te(w)).x,
            E = o.load(Te(w.add(RL(1, 0)))).x,
            D = o.load(Te(w.add(RL(0, 1)))).x,
            O = o.load(Te(w.add(RL(1, 1)))).x,
            k = n.sub(y.mul(s.dt).div(s.L)),
            A = q(
              -0.006,
              0.004,
              Oe.sample(k)
                .level(0)
                .x.sub(i(k.sub(0.5).mul(s.L))),
            ),
            j = _L(C, HL(HL(T, E), HL(D, O)), W(W(T, E), W(D, O))).mul(A),
            ee = Ee.load(Te(e.add(RL(1, 0)))).x,
            M = Ee.load(Te(e.sub(RL(1, 0)))).x,
            te = Ee.load(Te(e.add(RL(0, 1)))).y,
            ne = Ee.load(Te(e.sub(RL(0, 1)))).y,
            re = ee
              .sub(M)
              .add(te.sub(ne))
              .div(2 * we),
            ie = s.foamTau.mul(c.bakeInfo.sample(n).level(0).y.mul(1.5).add(1)).toVar(),
            ae = g.mul(0.78).div(ie),
            oe = wL(_L(re.negate(), ae.negate(), ae).mul(s.dt))
              .mul(wL(s.dt.negate().div(ie)))
              .toVar(),
            se = j.mul(oe).toVar(),
            ce = s.capNow.z.sub(s.capR).lessThan(a).and(s.capNow.w.add(s.capR).greaterThan(a)),
            le = RJ(s.capR.add(0.02), s.capR.add(0.3), _).mul(q(s.capR.mul(0.6), s.capR, _)),
            ue = q(1.3, 1.85, zL(s.capVel)),
            de = K(ce, le.mul(ue).mul(s.foamStir).mul(0.18), U(0)),
            fe = U(0).toVar();
          H(s.foamRock.greaterThan(0), () => {
            if (t.cpu.coastSdf) {
              let t = c.coastSdf.load(TR(e)),
                r = t.x;
              H(r.greaterThan(0.01), () => {
                let e = t.yz.mul(2).sub(1),
                  i = u.sample(n.add(e.mul(0.35 / NR.L))).level(0),
                  a = W(CL(i.yz, e.negate()), 0),
                  o = q(0.035, 0.35, a).mul(q(0.01, 0.24, i.x)),
                  c = sR(i.w.mul(0.85).add(o))
                    .mul(t.w.mul(0.55).add(0.45))
                    .mul(q(0, 0.05, a))
                    .mul(q(0.005, 0.04, h));
                fe.assign(
                  r
                    .mul(c)
                    .mul(s.foamRock)
                    .mul(KJ * 0.55),
                );
              });
            } else {
              let e = X(
                  i(r.add(X(we, 0))).sub(i(r.sub(X(we, 0)))),
                  i(r.add(X(0, we))).sub(i(r.sub(X(0, we)))),
                ).div(2 * we),
                t = zL(e),
                o = e.div(W(t, 0.001)),
                c = q(0.5, 1.2, t)
                  .mul(K(i(r.add(o.mul(1.5 * we))).greaterThan(a), U(1), U(0)))
                  .toVar();
              H(c.greaterThan(0.01), () => {
                let e = u.sample(n).level(0),
                  t = sR(e.w.add(q(0.04, 0.3, e.x).mul(q(0.15, 0.9, zL(e.yz)))));
                fe.assign(
                  c
                    .mul(t)
                    .mul(s.foamRock)
                    .mul(KJ * 0.45),
                );
              });
            }
          });
          let pe = v.z.add(v.w).add(de),
            me = U(0).toVar();
          H(s.foamImpact.greaterThan(0), () => {
            let t = c.foamSplat.element(J(e.y).mul(Se).add(J(e.x)));
            (me.assign(U(aL(t))), sL(t, J(0)));
          });
          let he = pe
            .mul(s.dt)
            .add(me.mul(s.foamImpact).mul(DJ / 64))
            .toVar();
          se.assign(sR(se.add(he)));
          let ge = HL(fe.mul(s.dt), W(U(GJ).sub(se), 0)).toVar();
          se.addAssign(ge);
          let _e = h.greaterThan(0.005),
            ve = W(q(0, 0.008, h), b.y.mul(wL(s.dt.negate().div(s.dryTau)))),
            ye = W(h, b.z.mul(2).sub(1).mul(BJ).sub(s.dt.mul(VJ).div(s.dryTau)))
              .div(BJ)
              .mul(0.5)
              .add(0.5),
            be = b.w.mul(UJ).add(HJ).sub(s.dt.mul(WJ).div(s.dryTau)),
            xe = K(_e, W(a, be), be).sub(HJ).div(UJ),
            Ce = q(0.003, 0.018, h),
            ke = wL(s.dt.negate().div(s.sandFoamTau)).toVar();
          se.assign(G(b.x.mul(ke), se, Ce));
          let Ae = sH(c, e),
            je = (e, t) =>
              K(
                s.stochastic.greaterThan(0.5),
                EL(
                  sR(e)
                    .mul(255)
                    .add(DL(cH(Ae, t).add(s.noiseShiftSim))),
                ).div(255),
                sR(e),
              ),
            Me = Z(je(se, 2), je(ve, 3), je(ye, 1)).toVar();
          xR(d, TR(e), Q(Me, je(xe, 0)));
          let Fe = Pe.load(TR(e)).yz,
            Ie = Pe.load(Te(e.add(RL(1, 0)))).y,
            Le = Pe.load(Te(e.sub(RL(1, 0)))).y,
            Re = Pe.load(Te(e.add(RL(0, 1)))).z,
            ze = Pe.load(Te(e.sub(RL(0, 1)))).z,
            Be = Ie.sub(Le)
              .add(Re.sub(ze))
              .div(2 * we),
            Ve = (e) => wL(_L(Be.negate(), -13.4, U(0.9).div(e)).mul(s.dt)),
            He = Pe.sample(n.sub(Fe.mul(s.dt.mul(0.5)).div(s.L))).level(0).yz,
            Ue = n.sub(He.mul(s.dt).div(s.L)).toVar(),
            We = f.sample(Ue).level(0),
            Ge = (e, t) => f.sample(Ue.add(X(e / Se, t / Se))).level(0),
            Ke = HL(s.dt.mul(PJ / (we * we)), 0.24),
            qe = We.add(Ge(1, 0).add(Ge(-1, 0)).add(Ge(0, 1)).add(Ge(0, -1)).sub(We.mul(4)).mul(Ke)).toVar(),
            Je = Ne.load(TR(e)).toVar(),
            Ye = s.capNow.z.sub(s.capR),
            Xe = K(
              _e.and(Ye.lessThan(l.add(0.1))),
              RJ(s.capR.mul(0.6), s.capR.add(0.35), _).mul(zL(s.capVel).add(0.15)),
              U(0),
            ),
            Ze = qe.x.mul(Ve(s.sedSettle)).toVar(),
            Qe = Je.y.mul(AJ).add(Xe.mul(jJ)).mul(s.sedAmount).mul(s.dt).toVar(),
            $e = s.whiteTau.mul(HL(W(h, 0.005).div(s.whiteDepth), 1)),
            et = qe.y
              .mul(wL(s.dt.negate().div($e)))
              .add(Je.x.mul(MJ).mul(s.whiteAmount).mul(s.dt))
              .add(me.mul(s.whiteAmount).mul(NJ / 64)),
            tt = K(_e, U(1), wL(s.dt.negate().div(FJ))).toVar(),
            nt = c.sandBed.element(J(e.y).mul(Se).add(J(e.x))),
            rt = U(nt).toVar(),
            it = Ze.mul(wL(s.dt.negate().div(s.sedSettle)))
              .mul(tt)
              .toVar(),
            at = HL(W(it.oneMinus(), 0), Qe.mul(rt.add(1)).mul(g)).toVar(),
            ot = HL(rt, at);
          nt.assign(sR(rt.sub(ot).add(Ze.sub(it))));
          let st = it.add(at).toVar(),
            ct = et.toVar(),
            lt = U(0).toVar();
          H(s.boreBoil.greaterThan(0), () => {
            let e = W(HL(h.div(LJ), 1), 0.1).mul(IJ);
            lt.assign(W(qe.z.mul(wL(s.dt.negate().div(e))), Je.z).mul(tt));
          });
          let ut = HL(
            f
              .sample(k)
              .level(0)
              .w.mul(G(ke, oe.mul(A), Ce))
              .mul(wL(s.dt.div(-1.2)))
              .add(he.add(ge).mul(Ce)),
            Me.x,
          );
          (xR(p, TR(e), Q(sR(st), sR(ct.mul(tt)), sR(lt), ut)), xR(m, TR(e), Q(a, Me)));
        });
      })()
        .compute([Se / 16, Se / 16, 1], [16, 16, 1])
        .setName(`foamCorrect`);
    },
    Ie = [
      [Me(l.foamA, l.flowA, l.flowB), Fe(l.foamA, l.foamB, l.bodyA, l.bodyB)],
      [Me(l.foamB, l.flowB, l.flowA), Fe(l.foamB, l.foamA, l.bodyB, l.bodyA)],
    ],
    Le = LR.localN,
    Re = Le * LR.localCell,
    ze = (e, t, n, i) => {
      let a = Pe.sample(t).level(0).yz,
        o = e.div(s.simCell),
        c = S.sample(o.div(d)).level(0),
        l = S.sample(o.add(X(-1, 0)).div(d)).level(0),
        u = S.sample(o.add(X(0, -1)).div(d)).level(0),
        f = X(c.y.add(l.y), c.z.add(u.z)).mul(0.5),
        p = q(0.7, 3.6, i);
      return a.add(f.mul(p)).add(r.at(e, 2).mul(s.windDrift)).mul(n);
    },
    Be = hR(new iE(2, 1, Uint32Array), `uint`, 2).toAtomic(),
    Ve = ZI(() => {
      (sL(Be.element(0), J(0)), sL(Be.element(1), J(0)));
    })()
      .compute(1)
      .setName(`foamBudgetReset`),
    He = (e) => {
      let t = yR(e),
        n = gR(l.locProposal).toWriteOnly();
      return ZI(() => {
        let e = jL.xy,
          r = X(e)
            .add(0.5 - Le / 2)
            .mul(LR.localCell),
          a = s.locFoamCenter.xy.add(r).toVar(),
          c = a.div(s.L).add(0.5).toVar(),
          l = Z(0).toVar(),
          u = U(0).toVar();
        (H(ye.sample(c).level(0).x.lessThan(0.5).and(h(a).not()), () => {
          let e = Oe.sample(c).level(0).toVar(),
            n = e.x.sub(i(a)).toVar(),
            d = q(0.004, 0.055, n).toVar(),
            f = a.sub(s.capNow.xy).div(s.capR).toVar(),
            p = CL(f, f).toVar(),
            m = ze(a, c, d, p).toVar(),
            h = X(0).toVar();
          H(n.greaterThan(0.002).and(n.lessThan(0.06)).and(o.count.greaterThan(0)), () => {
            let t = TR(_L(c.mul(o.n), 0, o.n - 1)),
              r = t.y.mul(J(o.n)).add(t.x);
            QI({ start: o.bins.element(r), end: o.bins.element(r.add(J(1))), type: `uint` }, ({ i: t }) => {
              let r = o.bins.element(t).toVar(),
                i = o.points.element(r).toVar();
              H(
                r.lessThan(o.count).and(i.w.greaterThan(s.pebbleBandLow)).and(i.w.lessThan(s.pebbleBandHigh)),
                () => {
                  let t = a.sub(i.xy),
                    r = zL(t),
                    o = r.div(i.z),
                    c = t.div(W(r, 0.001)),
                    l = RJ(0.22, 1.25, n.div(i.z)),
                    u = W(CL(m, c).negate(), 0)
                      .toVar()
                      .mul(l)
                      .mul(RJ(0.7, 2.2, o))
                      .toVar();
                  m.addAssign(c.mul(u));
                  let d = l.mul(RJ(0.52, 1.15, o)),
                    f = u
                      .mul(q(0.65, 1.2, o))
                      .mul(e.w)
                      .mul(s.dt)
                      .mul(35);
                  h.assign(W(h, X(d, f)));
                },
              );
            });
          });
          let g = a.sub(m.mul(s.dt)).sub(s.locFoamCenter.zw).toVar();
          (H(tL(eL(g).lessThan(X(Re / 2 - LR.localCell * 0.5))), () => {
            let e = t.sample(g.div(Re).add(0.5)).level(0).xyz;
            l.assign(e.mul(wL(Z(-1.65, -2.4, -3.2).mul(s.dt))));
          }),
            l.assign(Z(W(l.x, h.x), sR(l.y.add(h.y)).mul(h.x.oneMinus()), l.z)));
          let _ = HL(e.x.sub(s.capNow.z), s.capNow.w.sub(e.x)).add(s.capR);
          H(_.greaterThan(0).and(d.greaterThan(0)).and(p.lessThan(6.25)), () => {
            let e = q(0, s.capR, _).toVar(),
              t = CL(f, s.capDir).toVar(),
              n = CL(f, X(s.capDir.y.negate(), s.capDir.x)).toVar(),
              r = X(t, n).div(X(1.45, 0.9)),
              i = CL(r, r).div(e.mul(0.72).add(0.28)).toVar(),
              o = RJ(0.52, 1.35, i)
                .mul(d)
                .mul(q(0, 0.045, _)),
              c = s.capPaddle.w,
              u = Oe.sample(G(a, s.capNow.xy, 0.56).div(s.L).add(0.5)).level(0).w,
              p = q(0.88, 1.4, i)
                .mul(RJ(1.4, 2.65, i))
                .mul(q(-0.9, 0, t))
                .mul(u)
                .mul(d)
                .mul(c)
                .mul(s.dt)
                .mul(3.8),
              m = s.capPaddle.x.sin().mul(s.capPaddle.y),
              h = W(K(n.greaterThan(0), m, m.negate()), 0),
              g = X(t.add(G(0.96, 0.42, s.capPaddle.z)), eL(n).sub(0.58)),
              v = wL(CL(g, g).mul(-4.5))
                .mul(h)
                .mul(d)
                .mul(q(1.3, 1.85, c))
                .mul(s.foamStir)
                .mul(s.dt)
                .mul(115);
            l.assign(Z(W(l.x, o), sR(l.y.add(p)).mul(o.oneMinus()), sR(l.z.add(v))));
          });
          let v = r.div(Re),
            y = sR(e.w).toVar(),
            b = HL(l.y, y.oneMinus()).sub(l.x.mul(y));
          u.assign(b.mul(RJ(0.09, 0.24, CL(v, v))));
          let x = J(eL(u).mul(65535).add(0.5)).toVar();
          H(x.greaterThan(0), () => {
            iL(Be.element(K(u.lessThan(0), J(0), J(1))), x);
          });
        }),
          xR(n, e, Q(l, u)));
      })()
        .compute([Le / 16, Le / 16, 1], [16, 16, 1])
        .setName(`localFoam`);
    },
    Ue = (e) =>
      ZI(() => {
        let t = jL.xy,
          n = yR(l.locProposal).load(t).toVar(),
          r = U(aL(Be.element(0))).toVar(),
          i = U(aL(Be.element(1))).toVar(),
          a = HL(r, i).div(W(K(n.w.lessThan(0), r, i), 1));
        xR(gR(e).toWriteOnly(), t, Q(n.xyz, n.w.mul(a)));
      })()
        .compute([Le / 16, Le / 16, 1], [16, 16, 1])
        .setName(`foamBalance`),
    We = [
      [Ve, He(l.locFoamA), Ue(l.locFoamB)],
      [Ve, He(l.locFoamB), Ue(l.locFoamA)],
    ],
    Ge = (e, t = null) => {
      let n = e.sub(s.locFoamCenter.xy).div(Re).toVar(),
        r = CL(n, n).toVar(),
        i = s.locFoamOn.greaterThan(0.5).and(r.lessThan(0.24)),
        a = Z(0).toVar();
      return (
        H(t ? i.and(t) : i, () => {
          let e = c.locFoam.sample(n.add(0.5)).level(0);
          a.assign(Z(e.w, 0, e.z.mul(RJ(0.09, 0.24, r))));
        }),
        a
      );
    },
    Ke = 0,
    qe = 0,
    Je = NR.L / 2,
    Ye = !1,
    Xe = !1,
    Ze = 0,
    Qe = !1,
    $e = new En(0, 0, -100, -100),
    et = 0;
  function tt(e, t) {
    let n = s.simCell.value,
      r = Math.floor(e / n) - d / 2,
      i = Math.floor(t / n) - d / 2;
    (Qe ? s.simOriginPrev.value.copy(s.simOrigin.value) : (s.simOriginPrev.value.set(r, i), (Qe = !0)),
      s.simOrigin.value.set(r, i));
  }
  let nt = -1,
    rt = -1;
  function it(e) {
    let t = $.flowPeriod,
      n = e / t,
      r = e / t + 0.5,
      i = n - Math.floor(n),
      a = Math.floor(n),
      o = Math.floor(r);
    ((s.flowResetA.value = a === nt ? 0 : 1),
      (s.flowResetB.value = o === rt ? 0 : 1),
      (nt = a),
      (rt = o),
      (s.flowWeightB.value = Math.abs(2 * i - 1)));
  }
  let at = 0,
    ot = 0,
    st = 1,
    ct = !0,
    lt = [],
    ut = (e, t) => {
      let n = t.driftStep;
      if (n && (n.x !== 0 || n.y !== 0)) {
        let e = s.time.value;
        for (let t of s.rings) e - t.value.z < 4 && ((t.value.x += n.x), (t.value.y += n.y));
      }
      let r = t.submersion ?? 0;
      if (((at += e), r < 0.01 || r > 0.9 || at < ot)) return;
      let i = Math.min(t.relVelocity.length() / 1.2, 1);
      ((at = 0), (ot = 0.5 - 0.32 * i));
      let a = s.rings.shift();
      (a.value.set(t.position.x, t.position.z, s.time.value, (0.35 + 0.65 * i) * st), s.rings.push(a));
    },
    dt = () => {
      let e = s.time.value,
        t = 1 / 0,
        n = 1 / 0,
        r = -1 / 0,
        i = -1 / 0;
      for (let a of s.rings) {
        let o = e - a.value.z;
        o <= 0 ||
          o >= 4 ||
          !(a.value.w > 0) ||
          ((t = Math.min(t, a.value.x)),
          (r = Math.max(r, a.value.x)),
          (n = Math.min(n, a.value.y)),
          (i = Math.max(i, a.value.y)));
      }
      let a = s.ringsBound.value;
      t === 1 / 0 || !ct
        ? a.set(0, 0, 0, 0)
        : a.set(
            (t + r) / 2,
            (n + i) / 2,
            Math.hypot(r - t, i - n) / 2 + s.capR.value * 0.8 + 1.28 + 3 * 0.29 + 0.2,
            1,
          );
    },
    ft = 0;
  return {
    simSample: j,
    sampleSlope: ee,
    sampleLocalFoam: Ge,
    set ringGain(e) {
      st = e;
    },
    set ringsShown(e) {
      ct = e !== !1;
    },
    setDryMask(e, t) {
      let n = de,
        r = 0;
      if (!e || e.V !== n + 1) _e.fill(0);
      else {
        let { heights: i, V: a } = e,
          o = t + 0.3,
          s = new Uint8Array(n * n),
          c = new Uint8Array(n * n);
        for (let e = 0; e < n; e++)
          for (let t = 0; t < n; t++) {
            let r = e * a + t;
            s[e * n + t] = +(Math.min(i[r], i[r + 1], i[r + a], i[r + a + 1]) > o);
          }
        for (let e = 0; e < n; e++)
          for (let t = 0; t < n; t++) {
            let r = 1;
            for (let i = -3; i <= 3 && r; i++) t + i >= 0 && t + i < n && (r = s[e * n + t + i]);
            c[e * n + t] = r;
          }
        let l = 0;
        for (let e = 0; e < n; e++)
          for (let t = 0; t < n; t++) {
            let i = 1;
            for (let r = -3; r <= 3 && i; r++) e + r >= 0 && e + r < n && (i = c[(e + r) * n + t]);
            ((_e[e * n + t] = i ? 255 : 0), !i && e > l && (l = e), (r += i));
          }
        Je = -NR.L / 2 + (l + 1) * (NR.L / n);
      }
      return ((!e || e.V !== n + 1) && (Je = NR.L / 2), (ve.needsUpdate = !0), r / (n * n));
    },
    get lastSubsteps() {
      return et;
    },
    reset() {
      ((re.value = ce = le = 0),
        s.simOrigin.value.set(1e5, 1e5),
        s.locFoamCenter.value.set(1e5, 1e5, 1e5, 1e5),
        (Qe = !0));
    },
    enabled: !0,
    update(t, n, r = [], i = !1) {
      let o = 1 / $.simHz;
      Ze = Math.min(Ze + t, o * $.maxSubsteps);
      let u = 0;
      for (; Ze >= o;) ((Ze -= o), u++);
      let d = n.position.z - $.simWorld * 0.5 <= Je + 0.5;
      d ? (Ye &&= (s.simOrigin.value.set(1e5, 1e5), (Qe = !0), !1)) : ((u = 0), (Ye = !0));
      let f = s.locFoamCenter.value,
        p = d && s.locFoamOn.value > 0.5;
      (p || f.set(1e5, 1e5, 1e5, 1e5), this.enabled || (u = 0), (et = u));
      let m = lt;
      ((m.length = 0), ut(t, n), dt(), s.capNow.value.copy(n.capsule), s.capVel.value.copy(n.relVelocity));
      let h = n.facing ?? 0;
      s.capDir.value.set(Math.sin(h), Math.cos(h));
      let g = n.relVelocity.length(),
        _ = n.submersion ?? 0,
        v = +(!n.afloat && _ > 0.01),
        y = v ? 1.8 + g * 2.2 : 1.5 + g * 1.8;
      ft = (ft + 2 * Math.PI * y * t) % (2 * Math.PI);
      let b = _ > 0.01 ? Math.min(Math.max((g - 0.05) / 0.6, 0), 1) * (v ? 1 : 0.85) : 0;
      s.capPaddle.value.set(ft, b, v, g);
      let x = (0.2 * g) / (2 * n.radius);
      s.shedPhase.value = (s.shedPhase.value + 2 * Math.PI * x * t) % (2 * Math.PI);
      let S = a.prepare(t, n.position.x, n.position.z);
      for (let e = 0; e < S.length; e++) m.push(S[e]);
      if (((Xe ||= (m.push(xe), !0)), u > 0)) {
        (tt(n.position.x, n.position.z), s.capPrev.value.copy($e), (s.injectScale.value = 1 / u));
        for (let e = 0; e < u; e++) m.push(O, k);
        $e.copy(n.capsule);
      } else s.simOriginPrev.value.copy(s.simOrigin.value);
      (this.enabled || i) && ue(m, this.enabled ? t : 0, d && _ > 0.01, i);
      let C = Ke === 0 ? l.foamA : l.foamB;
      if (
        ((he.value = C),
        m.push(xe),
        this.enabled &&
          (it(s.time.value),
          m.push(...Ie[Ke]),
          (c.foam.value = Ke === 0 ? l.foamB : l.foamA),
          (c.body.value = Ke === 0 ? l.bodyB : l.bodyA),
          (c.flow.value = Ke === 0 ? l.flowB : l.flowA),
          (Ke ^= 1),
          p))
      ) {
        let e = LR.localCell;
        (f.set(Math.round(n.position.x / e) * e, Math.round(n.position.z / e) * e, f.x, f.y),
          m.push(...We[qe]),
          (c.locFoam.value = qe === 0 ? l.locFoamB : l.locFoamA),
          (qe ^= 1));
      }
      for (let e of r) m.push(e);
      (e.compute(m), a.afterSubmit());
    },
  };
}
var JJ = gJ.N,
  YJ = NR.L,
  XJ = YJ / JJ,
  ZJ = 1 / XJ,
  QJ = gJ.g,
  $J = gJ.dry,
  eY = gJ.epsU,
  tY = eY * eY,
  nY = 25,
  rY = 26,
  iY = 64,
  aY = 48,
  oY = 3098,
  sY = (e, t) => W(HL(e, t), Q(0)).add(HL(W(e, t), Q(0)));
function cY(e, t, n, r = null) {
  let i = new Float32Array(JJ * JJ),
    a = new Float32Array(JJ * JJ),
    o = Math.E - 1,
    c = 0;
  for (let e = 0; e < JJ; e++) {
    let t = -YJ / 2 + (e + 0.5) * XJ,
      r = 0;
    if (e < gJ.spongeNorth) {
      let t = 1 - e / gJ.spongeNorth;
      r = (Math.exp(t ** 3) - 1) / o;
    }
    let s = Math.min(Math.max((-1 - t) / 10, 0), 1);
    for (let l = 0; l < JJ; l++) {
      let u = -YJ / 2 + (l + 0.5) * XJ,
        d = e * JJ + l,
        f = n(u, t);
      ((i[d] = Math.max(f, -gJ.maxDepth)), f < 1.6 && e > c && (c = e));
      let p = 0;
      if (l < gJ.spongeSide) {
        let e = 1 - l / gJ.spongeSide;
        p = (Math.exp(e ** 3) - 1) / o;
      } else if (l >= JJ - gJ.spongeSide) {
        let e = 1 - (JJ - 1 - l) / gJ.spongeSide;
        p = (Math.exp(e ** 3) - 1) / o;
      }
      a[d] = Math.max(r, p * s * 0.65);
    }
  }
  let l = Math.min(c + 4, JJ),
    u = Math.ceil(l / 16),
    d = new Float32Array(JJ * JJ * 4);
  if (r?.data && r.data.length === JJ * JJ * 4) d.set(r.data);
  else for (let e = 0; e < JJ * JJ; e++) d[e * 4] = Math.max(-i[e], 0);
  let p = r?.meta?.warmTime ?? 40,
    m = t.cpu.coastSdf?.segments ?? [],
    h = new Uint32Array(m.length),
    g = (e) => Math.min(Math.max(Math.floor((e + YJ / 2) / XJ), 0), JJ - 1);
  for (let e = 0; e < m.length; e++) {
    let [t, n, r, i] = m[e];
    h[e] = g(t + r * 0.35) + JJ * g(n + i * 0.35);
  }
  let _ = m.length ? hR(new iE(h, 1), `uint`, m.length).toReadOnly() : null,
    v = oY + m.length,
    y = new iE(i, 1),
    b = new iE(a, 1),
    x = new iE(new Float32Array(d), 4),
    S = new iE(new Float32Array(d), 4),
    w = new iE(new Float32Array(JJ * JJ * 4), 4),
    T = new iE(new Float32Array(JJ * JJ * 4), 4),
    E = new iE(new Float32Array(v * 4), 4),
    D = hR(y, `float`, JJ * JJ).toReadOnly(),
    O = hR(b, `float`, JJ * JJ).toReadOnly(),
    k = hR(x, `vec4`, JJ * JJ),
    A = hR(S, `vec4`, JJ * JJ),
    ee = hR(w, `vec4`, JJ * JJ),
    M = hR(T, `vec4`, JJ * JJ),
    te = hR(E, `vec4`, v),
    ne = new wI(JJ, JJ);
  ((ne.type = C),
    (ne.format = j),
    (ne.minFilter = f),
    (ne.magFilter = f),
    (ne.wrapS = ne.wrapT = s),
    (ne.generateMipmaps = !1),
    (ne.name = `ocean2dTex`));
  let re = gR(ne).toWriteOnly(),
    ie = Y(0.008),
    ae = Y(p),
    oe = Y($.waveHeight),
    se = Y(($.direction * Math.PI) / 180),
    ce = Y($.period),
    le = Y($.oceanCf),
    ue = Y($.oceanBreakThresh),
    de = Y($.oceanBreakThresh + gJ.brkSpan),
    fe = Y(Math.floor((25 / YJ + 0.5) * JJ)),
    pe = Y(Math.floor((-1.6 / YJ + 0.5) * JJ)),
    me = (e, t) =>
      J(
        _L(t, IL(0), IL(l - 1))
          .mul(JJ)
          .add(_L(e, IL(0), IL(JJ - 1))),
      ),
    he = (e) =>
      ZI(() => {
        let t = RL(jL.xy);
        H(t.y.lessThan(l), () => {
          let n = J(t.y.mul(JJ).add(t.x)),
            r = e.element(n),
            i = D.element(n),
            a = W(r.x, 0),
            o = a.mul(a),
            s = o.add(W(o, tY)),
            c = a.greaterThan($J),
            l = K(c, a.mul(2).mul(r.y).div(s), U(0)),
            u = K(c, a.mul(2).mul(r.z).div(s), U(0));
          M.element(n).assign(Q(a, l, u, a.add(i)));
        });
      })()
        .compute([JJ / 16, u, 1], [16, 16, 1])
        .setName(`ocean2dPrep`),
    ge = (e, t, n, r, i, a) => {
      let o = Q(0).toVar();
      return (
        H(e.greaterThan($J).or(r.greaterThan($J)), () => {
          let s = pR(W(e, 0).mul(QJ)),
            c = pR(W(r, 0).mul(QJ)),
            l = K(e.lessThanEqual($J), i.sub(c.mul(2)), HL(t.sub(s), i.sub(c))),
            u = K(r.lessThanEqual($J), t.add(s.mul(2)), W(t.add(s), i.add(c))),
            d = e.mul(t),
            f = d.mul(t).add(e.mul(e).mul(0.5 * QJ)),
            p = d.mul(n),
            m = r.mul(i),
            h = m.mul(i).add(r.mul(r).mul(0.5 * QJ)),
            g = m.mul(a),
            _ = U(1).div(W(u.sub(l), 1e-6)),
            v = u
              .mul(d)
              .sub(l.mul(m))
              .add(l.mul(u).mul(r.sub(e)))
              .mul(_),
            y = u
              .mul(f)
              .sub(l.mul(h))
              .add(l.mul(u).mul(r.mul(i).sub(e.mul(t))))
              .mul(_),
            b = u
              .mul(p)
              .sub(l.mul(g))
              .add(l.mul(u).mul(r.mul(a).sub(e.mul(n))))
              .mul(_),
            x = K(l.greaterThanEqual(0), d, K(u.lessThanEqual(0), m, v)),
            S = K(l.greaterThanEqual(0), f, K(u.lessThanEqual(0), h, y)),
            C = K(l.greaterThanEqual(0), p, K(u.lessThanEqual(0), g, b));
          o.assign(Q(x, S, C, 0));
        }),
        o
      );
    },
    _e = (e, t, n) =>
      K(t.x.greaterThan($J).and(e.x.greaterThan($J)).and(n.x.greaterThan($J)), sY(t.sub(e), n.sub(t)), Q(0)),
    ve = (e, t, n, r) =>
      ZI(() => {
        let i = RL(jL.xy);
        H(i.y.lessThan(l), () => {
          let a = i.x,
            o = i.y,
            s = J(o.mul(JJ).add(a)),
            c = e.element(s).toVar(),
            u = M.element(s).toVar(),
            d = M.element(me(a.sub(1), o)).toVar(),
            f = M.element(me(a.add(1), o)).toVar(),
            p = M.element(me(a, o.sub(1))).toVar(),
            m = M.element(me(a, o.add(1))).toVar(),
            h = u.x
              .greaterThan($J)
              .or(c.w.greaterThan(1e-4))
              .or(d.x.greaterThan($J))
              .or(f.x.greaterThan($J))
              .or(p.x.greaterThan($J))
              .or(m.x.greaterThan($J)),
            g = Q(0).toVar();
          if (
            (H(h, () => {
              let e = M.element(me(a.sub(2), o)),
                t = M.element(me(a.add(2), o)),
                n = M.element(me(a, o.sub(2))),
                r = M.element(me(a, o.add(2))),
                i = _e(d, u, f).toVar(),
                h = _e(p, u, m).toVar(),
                _ = _e(e, d, u),
                v = _e(u, f, t),
                y = _e(n, p, u),
                b = _e(u, m, r),
                x = u.sub(i.mul(0.5)).toVar(),
                S = u.add(i.mul(0.5)).toVar(),
                C = u.sub(h.mul(0.5)).toVar(),
                w = u.add(h.mul(0.5)).toVar(),
                T = x.w.sub(x.x).toVar(),
                E = S.w.sub(S.x).toVar(),
                k = C.w.sub(C.x).toVar(),
                A = w.w.sub(w.x).toVar(),
                j = Q(0).toVar();
              H(a.lessThan(JJ - 1), () => {
                let e = f.sub(v.mul(0.5)),
                  t = e.w.sub(e.x),
                  n = W(E, t),
                  r = W(U(0), S.w.sub(n)),
                  i = W(U(0), e.w.sub(n)),
                  a = ge(r, S.y, S.z, i, e.y, e.z);
                j.assign(
                  Q(
                    a.x,
                    a.y.add(
                      S.x
                        .mul(S.x)
                        .sub(r.mul(r))
                        .mul(0.5 * QJ),
                    ),
                    a.z,
                    0,
                  ),
                );
              }).Else(() => {
                j.assign(ge(S.x, S.y, S.z, S.x, S.y, S.z));
              });
              let ee = Q(0).toVar();
              H(a.greaterThan(0), () => {
                let e = d.add(_.mul(0.5)),
                  t = W(e.w.sub(e.x), T),
                  n = W(U(0), e.w.sub(t)),
                  r = W(U(0), x.w.sub(t)),
                  i = ge(n, e.y, e.z, r, x.y, x.z);
                ee.assign(
                  Q(
                    i.x,
                    i.y.add(
                      x.x
                        .mul(x.x)
                        .sub(r.mul(r))
                        .mul(0.5 * QJ),
                    ),
                    i.z,
                    0,
                  ),
                );
              }).Else(() => {
                ee.assign(ge(x.x, x.y, x.z, x.x, x.y, x.z));
              });
              let te = Q(0).toVar();
              H(o.lessThan(l - 1), () => {
                let e = m.sub(b.mul(0.5)),
                  t = e.w.sub(e.x),
                  n = W(A, t),
                  r = W(U(0), w.w.sub(n)),
                  i = W(U(0), e.w.sub(n)),
                  a = ge(r, w.z, w.y, i, e.z, e.y);
                te.assign(
                  Q(
                    a.x,
                    a.z,
                    a.y.add(
                      w.x
                        .mul(w.x)
                        .sub(r.mul(r))
                        .mul(0.5 * QJ),
                    ),
                    0,
                  ),
                );
              }).Else(() => {
                te.assign(Q(0, 0, w.x.mul(w.x).mul(0.5 * QJ), 0));
              });
              let ne = Q(0).toVar();
              H(o.greaterThan(0), () => {
                let e = p.add(y.mul(0.5)),
                  t = W(e.w.sub(e.x), k),
                  n = W(U(0), e.w.sub(t)),
                  r = W(U(0), C.w.sub(t)),
                  i = ge(n, e.z, e.y, r, C.z, C.y);
                ne.assign(
                  Q(
                    i.x,
                    i.z,
                    i.y.add(
                      C.x
                        .mul(C.x)
                        .sub(r.mul(r))
                        .mul(0.5 * QJ),
                    ),
                    0,
                  ),
                );
              }).Else(() => {
                let e = ge(C.x, C.z, C.y, C.x, C.z, C.y);
                ne.assign(Q(e.x, e.z, e.y, 0));
              });
              let re = x.x
                  .add(S.x)
                  .mul(-0.5 * QJ)
                  .mul(E.sub(T))
                  .mul(ZJ),
                fe = C.x
                  .add(w.x)
                  .mul(-0.5 * QJ)
                  .mul(A.sub(k))
                  .mul(ZJ),
                pe = j.x.sub(ee.x).add(te.x.sub(ne.x)).mul(-ZJ).toVar(),
                he = j.y.sub(ee.y).add(te.y.sub(ne.y)).mul(-ZJ).add(re),
                ve = j.z.sub(ee.z).add(te.z.sub(ne.z)).mul(-ZJ).add(fe),
                ye = W(U(0), c.x.add(ie.mul(pe))).toVar(),
                be = c.y.add(ie.mul(he)).toVar(),
                xe = c.z.add(ie.mul(ve)).toVar();
              H(ye.greaterThan($J), () => {
                let e = ye.mul(ye),
                  t = e.add(W(e, tY)),
                  n = ye.mul(2).mul(be).div(t),
                  r = ye.mul(2).mul(xe).div(t),
                  i = pR(n.mul(n).add(r.mul(r))),
                  a = U(1).add(ie.mul(le).mul(i).div(W(ye, 0.015)));
                (be.divAssign(a), xe.divAssign(a));
              }).Else(() => {
                (ye.assign(0), be.assign(0), xe.assign(0));
              });
              let Se = O.element(s),
                Ce = D.element(s);
              H(Se.greaterThan(0).and(Ce.lessThan(-0.2)), () => {
                let e = X(
                    U(a)
                      .add(0.5)
                      .mul(XJ)
                      .sub(YJ / 2),
                    U(o)
                      .add(0.5)
                      .mul(XJ)
                      .sub(YJ / 2),
                  ),
                  t = Ce.negate(),
                  n = bJ(e, ae, t, oe, se, ce),
                  r = W(U(0), t.add(n.eta)),
                  i = r.mul(n.vel.x),
                  s = r.mul(n.vel.y),
                  c = U(1).sub(wL(ie.mul(Se).mul(-gJ.spongeRate)));
                (ye.addAssign(r.sub(ye).mul(c)),
                  be.addAssign(i.sub(be).mul(c)),
                  xe.addAssign(s.sub(xe).mul(c)));
              });
              let we = K(ye.greaterThan(0.008), pe.div(pR(W(ye, 0.035).mul(QJ))), U(0)),
                Te = q(ue, de, we),
                Ee = W(c.w.mul(wL(ie.negate().div(gJ.brkTau))), Te);
              g.assign(Q(ye, be, xe, Ee));
            }),
            r)
          ) {
            let e = t.element(s);
            n.element(s).assign(e.add(g).mul(0.5));
          } else n.element(s).assign(g);
        });
      })()
        .compute([JJ / 16, u, 1], [16, 16, 1])
        .setName(r ? `ocean2dFluxRK2` : `ocean2dFlux`),
    ye = (e) =>
      ZI(() => {
        let t = RL(jL.xy),
          n = J(t.y.mul(JJ).add(t.x)),
          r = e.element(n),
          i = D.element(n),
          a = W(r.x, 0),
          o = a.mul(a),
          s = o.add(W(o, tY)),
          c = a.greaterThan($J),
          l = K(c, a.mul(2).mul(r.y).div(s), U(0)),
          u = K(c, a.mul(2).mul(r.z).div(s), U(0)),
          d = e.element(me(t.x.sub(1), t.y)).x,
          f = e.element(me(t.x.add(1), t.y)).x,
          p = e.element(me(t.x, t.y.sub(1))).x,
          h = e.element(me(t.x, t.y.add(1))).x,
          g = e.element(me(t.x.sub(1), t.y.sub(1))).x,
          v = e.element(me(t.x.add(1), t.y.sub(1))).x,
          y = e.element(me(t.x.sub(1), t.y.add(1))).x,
          b = e.element(me(t.x.add(1), t.y.add(1))).x,
          x = D.element(me(t.x.sub(1), t.y)),
          S = D.element(me(t.x.add(1), t.y)),
          C = D.element(me(t.x, t.y.sub(1))),
          w = D.element(me(t.x, t.y.add(1))),
          T = D.element(me(t.x.sub(1), t.y.sub(1))),
          E = D.element(me(t.x.add(1), t.y.sub(1))),
          O = D.element(me(t.x.sub(1), t.y.add(1))),
          k = D.element(me(t.x.add(1), t.y.add(1))),
          A = (e) => q(2e-4, 0.006, e),
          j = A(d),
          ee = A(f),
          M = A(p),
          ne = A(h),
          ie = A(g).mul(0.7),
          ae = A(v).mul(0.7),
          oe = A(y).mul(0.7),
          se = A(b).mul(0.7),
          ce = j.add(ee).add(M).add(ne).add(ie).add(ae).add(oe).add(se),
          le = j
            .mul(x.add(d))
            .add(ee.mul(S.add(f)))
            .add(M.mul(C.add(p)))
            .add(ne.mul(w.add(h)))
            .add(ie.mul(T.add(g)))
            .add(ae.mul(E.add(v)))
            .add(oe.mul(O.add(y)))
            .add(se.mul(k.add(b)))
            .div(W(ce, 1e-4)),
          ue = q(
            0.32,
            0.52,
            pR(
              S.sub(x)
                .mul(S.sub(x))
                .add(w.sub(C).mul(w.sub(C))),
            ).mul(ZJ * 0.5),
          ),
          de = q(0, 0.45, ce),
          he = G(HL(le, i.sub(0.002)), HL(i, le).sub(0.08), ue),
          ge = G(G(i.sub(0.22), he, de), i.add(a), q(2e-4, 0.005, a));
        (xR(re, TR(t), Q(ge, l, u, r.w)),
          H(
            t.x
              .bitAnd(IL(3))
              .equal(IL(0))
              .and(t.y.bitAnd(IL(3)).equal(IL(0))),
            () => {
              let e = t.y.shiftRight(IL(2));
              H(e.lessThan(aY), () => {
                let n = t.x.shiftRight(IL(2));
                te.element(J(rY).add(J(e.mul(iY).add(n)))).assign(Q(ge, l, u, r.w));
              });
            },
          ),
          _ &&
            H(n.lessThan(J(m.length)), () => {
              let t = _.element(n),
                r = e.element(t),
                i = W(r.x, 0),
                a = r.yz.div(W(i, 0.02));
              te.element(J(oY).add(n)).assign(Q(D.element(t).add(i), a, i));
            }),
          H(t.x.lessThan(5).and(t.y.lessThan(5)), () => {
            let n = _L(fe.add(t.x).sub(2), IL(0), IL(JJ - 1)),
              r = J(
                _L(pe.add(t.y).sub(2), IL(0), IL(JJ - 1))
                  .mul(JJ)
                  .add(n),
              ),
              i = e.element(r),
              a = D.element(r),
              o = W(i.x, 0),
              s = o.mul(o),
              c = s.add(W(s, tY)),
              l = o.greaterThan($J),
              u = K(l, o.mul(2).mul(i.y).div(c), U(0)),
              d = K(l, o.mul(2).mul(i.z).div(c), U(0)),
              f = a.add(o).sub(q(0, 0.006, o).oneMinus().mul(0.08));
            te.element(J(t.y.mul(5).add(t.x))).assign(Q(f, u, d, i.w));
          }),
          H(t.x.equal(5).and(t.y.equal(0)), () => {
            te.element(J(nY)).assign(Q(U(fe), U(pe), 0, 0));
          }));
      })()
        .compute([JJ / 16, JJ / 16, 1], [16, 16, 1])
        .setName(`ocean2dExport`),
    be = he(k),
    xe = he(A),
    Se = he(ee),
    Ce = ve(k, k, ee, !1),
    we = ve(A, A, ee, !1),
    Te = ve(ee, k, A, !0),
    Ee = ve(ee, A, k, !0),
    De = ye(k),
    Oe = ye(A),
    ke = new Float32Array(v * 4);
  function Ae(e, t, n) {
    let r = (t, n, r) => {
      let a = r * JJ + n,
        o = Math.max(e[a * 4], 0),
        s = i[a],
        c = o * o,
        l = c + Math.max(c, tY),
        u = o > $J ? (2 * o * e[a * 4 + 1]) / l : 0,
        d = o > $J ? (2 * o * e[a * 4 + 2]) / l : 0,
        f = Math.min(Math.max(o / 0.006, 0), 1),
        p = f * f * (3 - 2 * f),
        m = s + o - (1 - p) * 0.08;
      ((ke[t * 4] = m), (ke[t * 4 + 1] = u), (ke[t * 4 + 2] = d), (ke[t * 4 + 3] = e[a * 4 + 3]));
    };
    for (let e = 0; e < aY; e++) for (let t = 0; t < iY; t++) r(rY + e * iY + t, t * 4, e * 4);
    for (let e = 0; e < 5; e++)
      for (let i = 0; i < 5; i++) {
        let a = Math.min(Math.max(t + i - 2, 0), JJ - 1),
          o = Math.min(Math.max(n + e - 2, 0), JJ - 1);
        r(e * 5 + i, a, o);
      }
    ((ke[100] = t), (ke[101] = n));
  }
  Ae(d, fe.value, pe.value);
  let je = 0,
    Me = p,
    Ne = !1,
    Pe = 0,
    Fe = !1,
    Ie = [];
  function Le(e, t, r = null, i = null) {
    let a = (e / YJ + 0.5) * JJ - 0.5,
      o = (t / YJ + 0.5) * JJ - 0.5,
      s = ke[100],
      c = ke[101],
      l = a - (s - 2),
      u = o - (c - 2),
      d = 0,
      f = 0,
      p = 0,
      m = 0;
    if (l >= 0 && l <= 4 && u >= 0 && u <= 4) {
      let e = Math.min(Math.floor(l), 3),
        t = Math.min(Math.floor(u), 3),
        n = l - e,
        r = u - t,
        i = (t * 5 + e) * 4,
        a = i + 4,
        o = i + 20,
        s = o + 4,
        c = (e) => {
          let t = ke[i + e] + (ke[a + e] - ke[i + e]) * n;
          return t + (ke[o + e] + (ke[s + e] - ke[o + e]) * n - t) * r;
        };
      ((d = c(0)), (f = c(1)), (p = c(2)), (m = c(3)));
    } else {
      let n = Math.min(Math.max((e / YJ + 0.5) * iY - 0.125, 0), 63),
        r = Math.min(Math.max((t / YJ + 0.5) * (JJ / 4) - 0.125, 0), 47),
        i = Math.min(Math.floor(n), 62),
        a = Math.min(Math.floor(r), 46),
        o = n - i,
        s = r - a,
        c = (rY + a * iY + i) * 4,
        l = c + 4,
        u = c + 256,
        h = u + 4,
        g = (e) => {
          let t = ke[c + e] + (ke[l + e] - ke[c + e]) * o;
          return t + (ke[u + e] + (ke[h + e] - ke[u + e]) * o - t) * s;
        };
      ((d = g(0)), (f = g(1)), (p = g(2)), (m = g(3)));
    }
    let h = n(e, t);
    return (r && ((r.eta = d), (r.depth = -h), (r.b = m)), i && ((i.x = f), (i.z = p)), r);
  }
  let Re = [];
  for (let e = 0; e < aY; e++)
    for (let t = 0; t < iY; t++) {
      let n = i[4 * (e * JJ + t)];
      n < -2 ||
        n > 0.45 ||
        Re.push({
          x: (4 * t + 0.5) * XJ - YJ / 2,
          z: (4 * e + 0.5) * XJ - YJ / 2,
          bed: n,
          offset: (rY + e * iY + t) * 4,
        });
    }
  let ze = -1 / 0;
  function Be() {
    if (Ne || (Pe++, Pe < 2)) return;
    ((Pe = 0), (Ne = !0));
    let t = Me;
    e.getArrayBufferAsync(E)
      .then((e) => {
        (e && e.byteLength === ke.byteLength && (ke.set(new Float32Array(e)), (ze = t)), (Ne = !1));
      })
      .catch(() => {
        Ne = !1;
      });
  }
  return {
    enabled: !0,
    texture: ne,
    activeRows: l,
    warmTime: p,
    get nodes() {
      return Ie;
    },
    sampleCPU: Le,
    breakers: Re,
    grid: ke,
    rocks: ke.subarray(oY * 4),
    segments: m,
    get sampleTime() {
      return ze;
    },
    prepare(e, t = 25, n = -1.6) {
      if (
        ((Ie.length = 0),
        (oe.value = $.waveHeight),
        (se.value = ($.direction * Math.PI) / 180),
        (ce.value = $.period),
        (le.value = $.oceanCf),
        (ue.value = $.oceanBreakThresh),
        (de.value = $.oceanBreakThresh + gJ.brkSpan),
        (fe.value = Math.min(Math.max(Math.floor((t / YJ + 0.5) * JJ), 0), JJ - 1)),
        (pe.value = Math.min(Math.max(Math.floor((n / YJ + 0.5) * JJ), 0), JJ - 1)),
        !Fe)
      )
        return (Ie.push(je === 0 ? De : Oe), (Fe = !0), Ie);
      if (!this.enabled) return Ie;
      if (e > 0) {
        let t = Math.min(Math.max(Math.ceil(e / gJ.dtMax), 1), gJ.maxSubsteps),
          n = Math.min(e / t, gJ.dtMax);
        ((ie.value = n), (ae.value = Me));
        for (let e = 0; e < t; e++)
          je === 0 ? (Ie.push(be, Ce, Se, Te), (je = 1)) : (Ie.push(xe, we, Se, Ee), (je = 0));
        ((Me += n * t), Ie.push(je === 0 ? De : Oe));
      }
      return Ie;
    },
    afterSubmit() {
      this.enabled && Be();
    },
    get warmNodes() {
      return [be, Ce, Se, Te, xe, we, Ee, De, Oe];
    },
  };
}
var lY = 1024,
  uY = 512,
  dY = 96,
  fY = 90,
  pY = (e, t, n, r) => {
    let i = e.sub(t),
      a = n.sub(t),
      o = _L(CL(i, a).div(CL(a, a)), 0, 1);
    return zL(i.sub(a.mul(o))).sub(r);
  };
function mY(e, t, n, r, i = null) {
  let { U: a } = t,
    o = NR.L,
    { heights: s, V: c } = n.userData,
    l = new Uint16Array(c * c);
  for (let e = 0; e < c * c; e++) l[e] = qr.toHalfFloat(s[e]);
  let u = new ta(l, c, c, te, C);
  ((u.magFilter = u.minFilter = f), (u.generateMipmaps = !1), (u.needsUpdate = !0));
  let d = yR(u),
    p = -1 / 0;
  for (let e = 0; e < c * c; e++) p = Math.max(p, s[e]);
  let m = (e) =>
      d
        .sample(
          e
            .div(o)
            .add(0.5)
            .mul((c - 1) / c)
            .add(0.5 / c),
        )
        .level(0).x,
    h = { dir: Y(new on(0, 1)), tanE: Y(1), soft: a.shadowSoft, hMax: Y(p) },
    g = i ? yR(i) : null,
    _ = (e) => (g ? g.sample(e.div(o).add(0.5)).level(0).x : U(0)),
    v = (e, t = null) => {
      let n = t !== null && g !== null,
        r = m(e).toVar(),
        i = r.add(0.04),
        s = U(1).toVar(),
        c = U(-100).toVar(),
        l = U(0).toVar(),
        u = U(0).toVar(),
        d = U(0).toVar(),
        f = a.grassHeight.mul(pU),
        p = a.duneGap.lessThan(1).and(a.duneShadow.greaterThan(0)),
        v = HL(U(fY), W(h.hMax.add(n ? f : 0).sub(r), 0).div(W(h.tanE, 0.001))).toVar();
      QI(dY, ({ i: r }) => {
        let g = v.mul(nR(U(r).add(1).div(dY), 1.5)).toVar(),
          y = e.add(h.dir.mul(g)).toVar();
        H(
          eL(y.x)
            .greaterThan(o / 2)
            .or(eL(y.y).greaterThan(o / 2)),
          () => {
            YI();
          },
        );
        let b = m(y).sub(g.mul(h.tanE)).toVar();
        (s.assign(HL(s, i.sub(b).div(g.mul(h.soft)))),
          n &&
            (H(i.sub(b).lessThan(f), () => {
              let n = _(y).toVar();
              (H(p.and(n.greaterThan(0)), () => {
                let r = G(d, g, t.jitter),
                  i = zH(e.add(h.dir.mul(r)), a),
                  o = r
                    .lessThan(a.grassTuftSize.mul(1.1))
                    .and(t.clump.z.greaterThan(0))
                    .and(i.w.equal(t.clump.w));
                n.mulAssign(K(o, U(0), BH(i.z, a)));
              }),
                H(i.sub(b).lessThan(f.mul(hU(n, a.grassEdgeShort))), () => {
                  u.addAssign(n.mul(g.sub(d)));
                }));
            }),
            d.assign(g)),
          H(b.greaterThan(c), () => {
            (c.assign(b), l.assign(g));
          }));
      });
      let y = _L(s, -1, 1),
        b = y.add(1).pow(2).mul(U(2).sub(y)).mul(0.25);
      if (n) {
        let e = u.mul(h.tanE.mul(h.tanE).add(1).sqrt()),
          n = K(p, BH(t.clump.z, a), U(1));
        b = b.mul(wL(e.mul(a.grassCanopy).mul(a.grassOn).mul(t.field.mul(n).oneMinus()).negate()));
      }
      return { vis: b, hs: c, sOcc: l };
    },
    y = () => wR().sub(0.5).mul(o),
    b = new Dn(lY, lY, { depthBuffer: !1 });
  ((b.texture.name = `terrainSurface`),
    (b.texture.minFilter = b.texture.magFilter = f),
    (b.texture.generateMipmaps = !1));
  let x = yR(r),
    S = new Zy();
  ((S.name = `shadowBakeSurface`),
    (S.fragmentNode = ZI(() => {
      let e = y().toVar(),
        t = _(e).toVar(),
        n = Q(0).toVar();
      H(a.duneGap.lessThan(1).and(t.greaterThan(0)), () => {
        n.assign(zH(e, a));
      });
      let r = DL(CL(e, X(12.078, 9.117))).toVar(),
        i = v(e, { field: t, clump: n, jitter: r }),
        s = GL(e.div(1.3), 4, 2.1, 0.55).mul(0.5).add(0.5).toVar(),
        c = x.sample(e.div(o).add(0.5)).level(0).toVar(),
        l = c.x.toVar();
      return (
        H(VH(a), () => {
          (l.assign(c.x.add(2).div(3)),
            H(t.greaterThan(0.05), () => {
              let n = CL(e, X(0.84, 0.54)),
                r = CL(e, X(-0.54, 0.84)),
                i = GL(X(n.mul(0.94), r.mul(1.86).add(s)), 3, 2.03, 0.58)
                  .mul(0.37)
                  .add(s.sub(0.5).mul(0.48))
                  .add(c.y.sub(0.5).mul(0.72))
                  .add(0.32),
                o = a.duneGap.oneMinus().mul(a.duneSand).div(0.34),
                u = sR(i.mul(o)).mul(q(0.05, 0.65, t));
              l.mulAssign(u.oneMinus());
            }));
        }),
        Q(i.vis, sR(s), l, c.y)
      );
    })()));
  let w = new Dn(uY, uY, { depthBuffer: !1, type: C, format: re });
  ((w.texture.name = `terrainShadowVolume`),
    (w.texture.minFilter = w.texture.magFilter = f),
    (w.texture.generateMipmaps = !1));
  let T = new Zy();
  ((T.name = `shadowBakeVolume`),
    (T.fragmentNode = ZI(() => {
      let e = v(y());
      return Q(e.hs, W(e.sOcc.mul(h.soft), 0.03), 0, 1);
    })()));
  let E = new IT(S),
    D = new IT(T),
    O = yR(b.texture),
    k = yR(w.texture),
    A,
    j;
  function ee(e, t) {
    let n = e.grassTufts ? Math.max(0, Math.min(a.grassTuftGap.value, Number.isFinite(t) ? t : 1, 1)) : 1,
      r = e.grassSoilSand ? a.grassSoilSand.value : 0,
      i = +!!e.grassTuftShadow;
    (n !== a.duneGap.value ||
      (n !== 1 &&
        (r !== a.duneSand.value ||
          i !== a.duneShadow.value ||
          A !== a.grassTuftSize.value ||
          j !== a.grassTuftBoost.value))) &&
      ((a.duneGap.value = n), (a.duneSand.value = r), (a.duneShadow.value = i), M(a.sunDir.value));
  }
  function M(t) {
    ((A = a.grassTuftSize.value), (j = a.grassTuftBoost.value));
    let n = Math.hypot(t.x, t.z);
    (n < 1e-4 ? h.dir.value.set(1, 0) : h.dir.value.set(t.x / n, t.z / n),
      (h.tanE.value = t.y / Math.max(n, 1e-4)));
    let r = e.getRenderTarget();
    (e.setRenderTarget(b), E.render(e), e.setRenderTarget(w), D.render(e), e.setRenderTarget(r));
  }
  let ne = a.duckEll,
    ie = a.duckCaps,
    ae = (e, t) => {
      let n = e.sub(ne[4 * t].xyz),
        r = Z(CL(n, ne[4 * t + 1].xyz), CL(n, ne[4 * t + 2].xyz), CL(n, ne[4 * t + 3].xyz)),
        i = Z(ne[4 * t + 1].w, ne[4 * t + 2].w, ne[4 * t + 3].w),
        a = zL(r.div(i)),
        o = W(zL(r.div(i.mul(i))), 1e-4);
      return a.mul(a.sub(1)).div(o);
    },
    oe = (e, t, n) => {
      let r = W(n.sub(eL(e.sub(t))), 0).div(n);
      return HL(e, t).sub(r.mul(r).mul(n).mul(0.25));
    },
    se = a.duckWing,
    ce = (e, t) => e.x.mul(t.y).sub(e.y.mul(t.x)),
    le = (e, t) => {
      let n = e.sub(t.mul(_L(CL(e, t).div(W(CL(t, t), 1e-8)), 0, 1)));
      return CL(n, n);
    },
    ue = (e, t, n, r) => {
      let i = se[4 * r],
        a = se[4 * r + 1],
        o = se[4 * r + 2],
        s = se[4 * r + 3],
        c = X(e, t),
        l = X(i.w, 0),
        u = X(a.w, o.w),
        d = s.xy,
        f = c.sub(l),
        p = c.sub(u),
        m = u.sub(l),
        h = d.sub(u),
        g = X(e.sub(_L(e, 0, i.w)), t),
        _ = HL(HL(CL(g, g), le(f, m)), HL(le(p, h), le(c, d))),
        v = ce(u, c),
        y = t.greaterThanEqual(0).and(ce(m, f).greaterThanEqual(0)).and(v.lessThanEqual(0)),
        b = v.greaterThanEqual(0).and(ce(h, p).greaterThanEqual(0)).and(ce(c, d).greaterThanEqual(0)),
        x = s.z;
      return K(y.or(b), K(n.greaterThan(x.mul(x)), pR(n).sub(x), pR(_).negate()), pR(_.add(n)).sub(x));
    },
    de = (e) => {
      let t = W(a.duckShadowBlend, 1e-4),
        n = ae(e, 0).toVar();
      for (let r = 1; r < 6; r++) n.assign(oe(n, ae(e, r), t));
      for (let r = 0; r < ie.length / 2; r++)
        n.assign(oe(n, pY(e, ie[2 * r].xyz, ie[2 * r + 1].xyz, ie[2 * r].w), t));
      for (let r = 0; r < 2; r++) {
        let i = se[4 * r + 3],
          a = e.sub(se[4 * r].xyz),
          o = CL(a, se[4 * r + 1].xyz).toVar(),
          s = CL(a, se[4 * r + 2].xyz).toVar(),
          c = W(CL(a, a).sub(o.mul(o)).sub(s.mul(s)), 0).toVar(),
          l = U(0).toVar();
        (H(i.w.greaterThan(0.5), () => {
          l.assign(ue(o, s, c, r));
        }).Else(() => {
          l.assign(pR(le(X(o, s), i.xy).add(c)).sub(i.z));
        }),
          n.assign(oe(n, l, t)));
      }
      return n;
    },
    fe = PL(16384, `vec4`);
  {
    let e = fe.value.array;
    for (let t = 0; t < e.length; t += 4) e[t] = e[t + 2] = 1e3;
  }
  let pe = ZI(() => {
      let e = J(a.duckMapN),
        t = NL;
      H(t.lessThan(e.mul(e)), () => {
        let n = t.shiftRight(6),
          r = t.bitAnd(63),
          i = e.shiftRight(3),
          o = n.mod(i).shiftLeft(3).add(r.bitAnd(7)).toVar(),
          s = n.div(i).shiftLeft(3).add(r.shiftRight(3)).toVar(),
          c = a.duckMapU.w,
          l = a.duckMapV.w.reciprocal(),
          u = U(o).add(0.5).mul(l).sub(c),
          d = U(s).add(0.5).mul(l).sub(c),
          f = a.sunDir,
          p = a.duckBound.w,
          m = a.duckMapC.add(a.duckMapU.xyz.mul(u)).add(a.duckMapV.xyz.mul(d)).toVar(),
          h = p.negate().toVar(),
          g = U(1e3).toVar(),
          _ = U(0).toVar(),
          v = U(1e9).toVar(),
          y = U(1e3).toVar(),
          b = U(0).toVar(),
          x = U(-1e3).toVar(),
          S = U(0).toVar(),
          C = U(-1e3).toVar(),
          w = U(0).toVar(),
          T = U(-1e3).toVar(),
          E = U(0).toVar(),
          D = U(0).toVar();
        (QI(32, ({ i: e }) => {
          let t = de(m.add(f.mul(h))).toVar();
          (H(D.greaterThan(0.5), () => {
            (C.assign(h), w.assign(t), D.assign(0));
          }),
            H(t.lessThan(g), () => {
              (g.assign(t), _.assign(h), x.assign(T), S.assign(E), C.assign(-1e3), D.assign(1));
            }));
          let n = h.add(p);
          (H(n.greaterThan(0.01).and(t.lessThan(v.mul(n))), () => {
            (v.assign(t.div(n)), y.assign(t), b.assign(h));
          }),
            T.assign(h),
            E.assign(t),
            H(h.greaterThanEqual(p), () => {
              YI();
            }));
          let r = _L(eL(t).mul(K(t.lessThan(0), 0.5, 0.9)), 0.005, 0.25),
            i = p.sub(h).div(W(U(31).sub(U(e)), 1));
          h.assign(HL(h.add(W(r, i)), p));
        }),
          H(x.greaterThan(-100).and(C.greaterThan(-100)), () => {
            let e = _.sub(x).toVar(),
              t = C.sub(_).toVar(),
              n = g.sub(S).div(W(e, 1e-6)),
              r = w
                .sub(g)
                .div(W(t, 1e-6))
                .sub(n)
                .div(W(e.add(t), 1e-6))
                .toVar();
            H(r.greaterThan(1e-6), () => {
              let i = n.add(r.mul(e)),
                a = _L(i.div(r.mul(2)).negate(), e.negate(), t).toVar(),
                o = g.add(i.mul(a)).add(r.mul(a).mul(a)).toVar();
              H(o.lessThan(g), () => {
                (_.addAssign(a), g.assign(o));
              });
            });
          }),
          fe.element(s.mul(e).add(o)).assign(Q(g, _, y, b)));
      });
    })()
      .compute(16384)
      .setName(`duckShadowMap`),
    me = new N(),
    he = new N(),
    ge = new N(),
    _e = 0;
  function ve() {
    _e = 0;
  }
  function ye() {
    let e = a.sunDir.value,
      t = a.duckBound.value,
      n = a.duckMapN.value;
    (me.set(e.z, 0, -e.x),
      me.lengthSq() < 1e-8 && me.set(1, 0, 0),
      me.normalize(),
      he.crossVectors(e, me).normalize());
    let r = Math.max(a.shadowSoft.value, 0.005),
      i = 30;
    for (let n = t.w; n < 30; n += 0.25)
      if (t.y - e.y * n < YR(t.x - e.x * n, t.z - e.z * n)) {
        i = n;
        break;
      }
    let o = t.w + an.clamp(0.5 * r * i + 0.05, 0.25, 1.2);
    (o > _e || o < _e - 0.1) && (_e = Math.ceil(o / 0.05) * 0.05);
    let s = (2 * _e) / n;
    ge.set(t.x, t.y, t.z);
    let c = ge.dot(me),
      l = ge.dot(he);
    (a.duckMapC.value
      .copy(ge)
      .addScaledVector(me, Math.round(c / s) * s - c)
      .addScaledVector(he, Math.round(l / s) * s - l),
      a.duckMapU.value.set(me.x, me.y, me.z, _e),
      a.duckMapV.value.set(he.x, he.y, he.z, n / (2 * _e)));
  }
  let be = (e) => {
      let t = a.sunDir,
        n = W(a.shadowSoft, 0.005),
        r = U(1).toVar(),
        i = a.duckBound.xyz.sub(e),
        o = CL(i, t),
        s = zL(i.sub(t.mul(o))),
        c = a.duckBound.w;
      H(o.greaterThan(c.negate()).and(s.lessThan(c.add(W(o, 0).add(c).mul(n)).add(0.03))), () => {
        let i = e.sub(a.duckMapC),
          o = CL(i, t),
          s = X(CL(i, a.duckMapU.xyz), CL(i, a.duckMapV.xyz)),
          c = a.duckMapN,
          l = s.add(a.duckMapU.w).mul(a.duckMapV.w).sub(0.5),
          u = _L(l, 0, c.sub(1)),
          d = zL(l.sub(u)).div(a.duckMapV.w),
          f = HL(EL(u), c.sub(2)),
          p = u.sub(f),
          m = J(c),
          h = J(f.y).mul(m).add(J(f.x)).toVar(),
          g = fe.element(h).toVar(),
          _ = fe.element(h.add(1)).toVar(),
          v = fe.element(h.add(m)).toVar(),
          y = fe.element(h.add(m).add(1)).toVar(),
          b = G(G(g, _, p.x), G(v, y, p.x), p.y),
          x = l.sub(u).div(a.duckMapV.w).toVar(),
          S = G(_.sub(g), y.sub(v), p.y),
          C = G(v.sub(g), y.sub(_), p.x),
          w = _L(S.xz.mul(x.x).add(C.xz.mul(x.y)).mul(a.duckMapV.w), 0, d).toVar(),
          T = b.y.sub(o),
          E = b.w.sub(o),
          D = K(T.greaterThan(0.01), b.x.add(w.x).div(n.mul(W(T, 0.01))), U(1)),
          O = K(E.greaterThan(0.01), b.z.add(w.y).div(n.mul(W(E, 0.01))), U(1));
        r.assign(HL(D, O));
      });
      let l = _L(r, -1, 1);
      return l.add(1).pow(2).mul(U(2).sub(l)).mul(0.25);
    },
    xe = (e) => e.div(o).add(0.5),
    Se = (e) => O.sample(xe(e)).level(0),
    Ce = (e) => {
      let t = k.sample(xe(e.xz)).level(0);
      return q(t.x.sub(t.y), t.x.add(t.y), e.y);
    },
    we = (e) => DL(fR(CL(UL(e, 289), X(127.1, 311.7))).mul(43758.5453)),
    Te = (e) => {
      let t = EL(e),
        n = DL(e),
        r = n.mul(n).mul(n.mul(-2).add(3)),
        i = we(t),
        a = we(t.add(X(1, 0))),
        o = we(t.add(X(0, 1))),
        s = we(t.add(X(1, 1)));
      return G(G(i, a, r.x), G(o, s, r.x), r.y);
    },
    Ee = SR(
      Array.from({ length: 6 }, () => new En()),
      `vec4`,
    ),
    De = SR(
      Array.from({ length: 6 }, () => new En()),
      `vec4`,
    ),
    Oe = Y(0, `int`),
    ke = (e) => {
      let t = Math.min(e.length, 6);
      for (let n = 0; n < t; n++)
        (Ee.array[n].set(e[n].x, e[n].y, e[n].z, e[n].R), De.array[n].set(e[n].vis, 0, 0, 0));
      Oe.value = t;
    },
    Ae = ZI(([e, t]) => {
      let n = U(1).toVar();
      return (
        H(a.cloudStrength.greaterThan(0), () => {
          let r = W(zL(a.sunDir.xz), 1e-4),
            i = a.sunDir.xz.div(r),
            o = HL(U(1).add(r.div(W(a.sunDir.y, 0.05)).mul(0.5)), 3),
            s = (e) => X(CL(e, i).div(o), CL(e, X(i.y.negate(), i.x))),
            c = s(e.add(a.cloudOffset)).div(a.cloudScale),
            l = s(e.add(a.cloudOffset.mul(0.8))).div(a.cloudScale.mul(0.45)),
            u = Te(c)
              .mul(0.65)
              .add(Te(l.add(17.3)).mul(0.35)),
            d = U(1).sub(a.cloudCoverage);
          (n.assign(U(1).sub(q(d.sub(a.cloudSoftness), d.add(a.cloudSoftness), u).mul(a.cloudStrength))),
            H(Oe.greaterThan(0), () => {
              let r = XL(a.sunDir.mul(Z(1, 1 / 0.62, 1)));
              QI({ start: IL(0), end: Oe, type: `int`, condition: `<` }, ({ i }) => {
                let o = Ee.element(i),
                  s = Z(e.x, t, e.y)
                    .sub(o.xyz)
                    .mul(Z(1, 1 / 0.62, 1))
                    .div(o.w),
                  c = CL(s, r).negate(),
                  l = q(1, 0.5, pR(W(CL(s, s).sub(c.mul(c)), 0)))
                    .mul(q(0, 0.3, c))
                    .mul(De.element(i).x);
                n.mulAssign(U(1).sub(l.mul(a.cloudStrength)));
              });
            }));
        }),
        n
      );
    }),
    je = (e, t = U(0.5)) => Ae(e, t);
  function Me(e, t, { terrain: n = `volume`, capsule: r = !0, cloudsNode: i = null } = {}) {
    let a = t ? e.add(t.mul(0.02)) : e,
      o = n === `volume` ? Ce(a) : U(1);
    return (r && (o = o.mul(be(a))), o.mul(i ?? je(a.xz, a.y)));
  }
  return {
    bake: M,
    syncTufts: ee,
    sample: Me,
    surface: Se,
    capsuleShadow: be,
    duckMap: fe,
    duckMapNode: pe,
    updateDuckMap: ye,
    skipDuckMap: ve,
    terrainVolume: Ce,
    clouds: je,
    setCloudCasters: ke,
    terrainHeight: m,
    surfaceRT: b,
    volumeRT: w,
    heightTex: u,
    textures: { surface: O, volume: k },
  };
}
var hY = 0.34,
  gY = 0.8,
  _Y = 0.015,
  vY = 0.04,
  yY = 0.075,
  bY = 0.026,
  xY = 0.005,
  SY = 0.03,
  CY = 0.82;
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
function PY(e, t, n, r, i, a = null) {
  let { U: o, T: s } = e,
    c = hR(s.sandBed.value, `float`, LR.N * LR.N).toReadOnly(),
    l = wY(e, n),
    u = (e, t, n, r, i, a, s, c = null) => {
      let l = n.toVar(),
        u = U(a).toVar(),
        { Wv: d, Vv: f } = lz(l),
        p = q(4, 32, W(CL(r, r), CL(i, i)).sqrt().mul(1024)),
        m = G(U(4), U(20), c ? W(p, c) : p).toVar(),
        h = d.map((e, t) =>
          nR(W(e, 0), m)
            .mul(o.tileBreak)
            .add(K(o.tileBreak.lessThan(0.5), U(+(t === 0)), U(0)))
            .toVar(),
        ),
        g = h[0].add(h[1]).add(h[2]).toVar(),
        _ = Q(0).toVar(),
        v = Z(0).toVar(),
        y = U(0).toVar();
      for (let n = 0; n < 3; n++) {
        let a = h[n].div(g).toVar();
        H(a.greaterThan(0.004), () => {
          let { uvI: c, rot: d, rotT: p } = uz(l, f[n], s, o.tileBreak, !0),
            m = d(r),
            h = d(i),
            g = MY(e, e.sample(c).grad(m, h).toVar()),
            b = Q(g.albedo, g.ao).toVar(),
            x = p(OY(t.sample(c).grad(m, h), u)),
            S = U(g.height).toVar(),
            C = a.mul(S.add(0.15).pow(3));
          (_.addAssign(b.mul(C)), v.addAssign(Z(x, S).mul(C)), y.addAssign(C));
        });
      }
      let b = _.div(y),
        x = v.div(y);
      return { albedo: b.rgb, ao: b.a, height: x.z, nxy: x.xy };
    },
    d = (e, t, n, r, i, a, o = null) => {
      let s = u(e, t, n.uv, n.dx, n.dy, i, a, o),
        c = XL(Z(s.nxy.x.add(r.x), r.y, s.nxy.y.add(r.z)));
      return { ...s, N: c };
    },
    f = (e, t, n, r, i, a, o, s, c = null) => {
      let l = a.mul(a),
        d = l.mul(l),
        f = d.div(d.x.add(d.y).add(d.z)).toVar(),
        p = Z(0).toVar(),
        m = Z(0).toVar(),
        h = X(0).toVar(),
        g = U(0).toVar(),
        _ = (e, t, n, r, i) => {
          (p.addAssign(t.mul(e)), m.addAssign(n.mul(e)), h.addAssign(X(r, i).mul(e)), g.addAssign(e));
        };
      return (
        H(f.x.greaterThan(0.01), () => {
          let c = n.zy.div(o),
            l = r.zy.div(o),
            u = i.zy.div(o),
            d = t.sample(c).grad(l, u),
            p = MY(e, e.sample(c).grad(l, u).toVar()),
            m = kY(d, U(s));
          _(f.x, p.albedo, Z(a.x, m.y.add(a.y), m.x.mul(dR(a.x)).add(a.z)), p.ao, p.height);
        }),
        H(f.z.greaterThan(0.01), () => {
          let c = n.xy.div(o),
            l = r.xy.div(o),
            u = i.xy.div(o),
            d = t.sample(c).grad(l, u),
            p = MY(e, e.sample(c).grad(l, u).toVar()),
            m = kY(d, U(s));
          _(f.z, p.albedo, Z(m.x.mul(dR(a.z)).add(a.x), m.y.add(a.y), a.z), p.ao, p.height);
        }),
        H(f.y.greaterThan(0.01), () => {
          let l = o.mul(3),
            d = u(e, t, n.xz.div(l), r.xz.div(l), i.xz.div(l), s, 0.5, c);
          _(f.y, d.albedo, Z(d.nxy.x.add(a.x), a.y, d.nxy.y.add(a.z)), d.ao, d.height);
        }),
        { albedo: p.div(g), ao: h.x.div(g), height: h.y.div(g), N: XL(m) }
      );
    },
    p = 1.15,
    m = (e, t, r, i, a, s) => {
      let c = 0.0025,
        l = W(VL(t.div(c)), 0),
        u = EL(l),
        d = XL(o.sunDir.add(i)),
        f = d.xz
          .mul(r.y.div(W(d.y, 0.05)))
          .sub(r.xz)
          .toVar(),
        m = (t) => {
          let n = TL(t).mul(c),
            r = e.xz.div(n),
            { hi: i, lo: a } = NY(EL(r), 911),
            s = i.x.mul(Math.PI * 2),
            l = X(vL(s), fR(s)).mul(pR(i.y).mul(p)),
            u = HL(TL(t).mul(0.07), p * 0.7),
            d = q(u, u.mul(0.3), zL(l.sub(f))),
            m = K(i.z.lessThan(o.glintDensity), U(1), U(0)),
            h = q(0.45, 0.15, zL(DL(r).sub(a.xy.mul(0.5).add(0.25))));
          return d
            .mul(m)
            .mul(h)
            .mul(a.z.mul(0.7).add(0.3))
            .mul(TL(t.mul(-1.5)));
        },
        h = G(m(u), m(u.add(1)), l.sub(u)),
        g = sR(CL(r, o.sunDir));
      return n.sunRadiance().mul(h.mul(a).mul(g).mul(s).mul(60));
    },
    h = (e, t) => ({ sample: (n) => e.sample(n).depth(t) }),
    g = (e, t, n, r) => {
      let i = e.r,
        a = t.w;
      return {
        albedo: G(e.rgb, t.xyz.mul(G(n, r, i.mul(i))), a),
        ao: G(e.a, U(1), a),
        height: G(jY(e), i, a),
      };
    },
    _ = (e, t, n, r) => ({ ...h(e, t), decode: (e) => g(e, n, t ? r.z : r.x, t ? r.w : r.y) }),
    v = (e) => _(s.sandAR, e, e ? o.sandDec1 : o.sandDec0, o.sandLuma),
    y = (e) => _(s.rockAR, e, e ? o.rockDec1 : o.rockDec0, o.rockLuma),
    b = (e, t) => ({ ...e, albedo: HL(e.albedo.mul(t), 0.9) }),
    x = (e, t, n) => {
      (e.albedo.assign(G(e.albedo, t.albedo, n)),
        e.ao.assign(G(e.ao, t.ao, n)),
        e.height.assign(G(e.height, t.height, n)),
        e.N.assign(XL(G(e.N, t.N, n))));
    },
    S = new Zy();
  ((S.name = `terrain`),
    (S.fragmentNode = ZI(() => {
      let e = tR,
        u = XL(qL).toVar(),
        p = kR(
          ZI(() => {
            let e = U(HJ).toVar();
            return (
              H(tR.y.lessThan(o.wetTop).and(qL.y.lessThan(0.9)), () => {
                e.assign(
                  s.foam
                    .sample(tR.xz.add(qL.xz.mul(0.3)).div(o.L).add(0.5))
                    .level(0)
                    .w.mul(UJ)
                    .add(HJ),
                );
              }),
              e
            );
          })(),
        ).toVar(),
        _ = fL.sub(e).toVar(),
        S = zL(_).toVar(),
        C = _.div(S).toVar(),
        w = bL(e).toVar(),
        T = xL(e).toVar(),
        E = e.xz.div(o.L).add(0.5),
        D = e.y.negate().toVar(),
        O = t.surface(e.xz).toVar(),
        k = e.y.sub(1).toVar(),
        A = Q(0).toVar();
      H(e.y.lessThan(o.wetTop), () => {
        let e = s.terrainWater.sample(E).level(0);
        (k.assign(e.x),
          H(D.lessThan(0.6), () => {
            A.assign(Q(e.yzw, 0));
          }).Else(() => {
            A.assign(Q(0, 1, 1, 0));
          }));
      });
      let j = q(2, 3, D).toVar(),
        ee = q(o.dofLodDist, o.dofLodDist.mul(1.25), S).toVar(),
        M = q(o.terrainFarStart, o.terrainFarEnd, S)
          .mul(q(0.55, 0.85, u.y))
          .toVar(),
        te = j.lessThan(0.999).and(M.lessThan(0.999)).toVar(),
        ne = cL(`aMask`, `vec4`),
        re = cL(`aShape`, `vec4`),
        ie = q(0.03, 0.12, U(0.5).sub(re.y)).toVar(),
        ae = q(0.03, 0.12, re.y.sub(0.5)).toVar(),
        oe = q(o.swashFlatStart, o.swashFlatFull, e.y)
          .mul(U(1).sub(q(o.swashRoughStart, o.swashRoughFull, e.y)))
          .mul(o.wetSmooth)
          .toVar(),
        se = oe.max(A.y.mul(0.6).mul(o.wetSmooth)).toVar(),
        ce = U(1).sub(u.y),
        le = ne.w.mul(1),
        ue = q(0, 1, U(1).sub(le.div(W(o.sedThin, 0.001))))
          .mul(o.sedOutcrop)
          .mul(q(0.4, 0.62, O.y)),
        de = W(ne.z, ue).mul(q(-2.4, -1, e.y)),
        fe = q(0.9, 0.97, u.y)
          .mul(q(2.6, 3.4, e.y))
          .mul(o.rockTopClear),
        pe = O.y.sub(0.5).toVar(),
        me = q(0.12, 0.95, de.add(pe.mul(0.85))),
        he = q(0.86, 0.97, u.y)
          .mul(q(1.4, 0.3, e.y))
          .mul(q(-0.1, 0.15, pe))
          .mul(q(1, 0.55, de))
          .mul(o.rockLedgeSand),
        ge = W(q(0.22, 0.5, ce.add(pe.mul(0.12))), me.mul(fe.oneMinus()).mul(he.oneMinus())).toVar(),
        _e = K(VH(o), O.z.mul(3).sub(2), O.z),
        ve = ne.x.add(_e.sub(0.5).mul(0.5)).toVar(),
        ye = sR(_e.negate().mul(0.5)).mul(ne.x).toVar(),
        be = q(0.25, 0.75, ve.add(ye.mul(0.58)).toVar())
          .mul(ge.oneMinus())
          .toVar(),
        xe = q(0.3, 0.8, be)
          .mul(q(0, 0.57, ye).oneMinus())
          .toVar(),
        Se = U(1).sub(ge).sub(be).toVar(),
        Ce = G(U(1), U(14), se),
        we = {
          uv: e.xz.div(o.sandTile).toVar(),
          dx: w.xz.div(o.sandTile).mul(Ce).toVar(),
          dy: T.xz.div(o.sandTile).mul(Ce).toVar(),
        },
        Te = K(o.grassFarEnd.greaterThan(0), q(o.grassFarEnd, o.grassFarEnd.mul(0.65), S), U(1)).toVar(),
        Ee = W(q(o.grassNear, o.grassNear.mul(4), S), Te.oneMinus())
          .mul(o.grassOn)
          .mul(o.grassGroundGust)
          .toVar(),
        De = kR(i.gust(tR.xz)).toVar(),
        Oe = i.uniforms.dir,
        ke = o.grassWaveCoherence.oneMinus().mul(Math.PI),
        Ae = K(ke.greaterThan(1e-4), fR(ke).div(W(ke, 1e-4)), U(1)),
        je = fR(o.time.mul(2.3).sub(CL(e.xz, Oe).mul(0.9)).add(ke))
          .mul(Ae)
          .mul(0.35)
          .add(0.45)
          .mul(De.mul(0.8).add(0.2))
          .mul(o.grassWind)
          .mul(0.55)
          .mul(HL(i.uniforms.speed.div(3.5), 2.5))
          .mul(Ee)
          .toVar(),
        Me = {
          uv: e.xz
            .sub(Oe.mul(je.mul(0.03)))
            .div(o.grassTile)
            .toVar(),
          dx: w.xz.div(o.grassTile).toVar(),
          dy: T.xz.div(o.grassTile).toVar(),
        },
        Ne = o.sandNormal.mul(G(U(1), U(0.18), se)).toVar(),
        Pe = () => ({ albedo: Z(0).toVar(), ao: U(1).toVar(), height: U(0).toVar(), N: Z(u).toVar() }),
        Fe = (e, t) => {
          (e.albedo.assign(t.albedo), e.ao.assign(t.ao), e.height.assign(t.height), e.N.assign(t.N));
        },
        Ie = q(o.swashFlatFull.sub(0.35), o.swashFlatFull, e.y)
          .mul(q(o.swashRoughFull.add(0.1), o.swashRoughStart, e.y.add(pe.mul(0.16))))
          .mul(o.wetSand)
          .toVar(),
        Le = q(0.35, 0.65, re.z).mul(o.boulderRock).toVar(),
        Re = {
          uv: e.xz.div(o.wetSandTile).toVar(),
          dx: w.xz.div(o.wetSandTile).toVar(),
          dy: T.xz.div(o.wetSandTile).toVar(),
        },
        ze = Pe(),
        Be = Pe(),
        Ve = Pe();
      (H(te.and(Se.greaterThan(0.001)).and(Ie.lessThan(0.999)), () => {
        H(ye.greaterThan(0.1).and(ne.x.greaterThan(0.8)), () => {
          let e = v(0),
            t = MY(e, e.sample(we.uv).grad(we.dx, we.dy).toVar()),
            n = OY(h(s.sandNA, 0).sample(we.uv).grad(we.dx, we.dy), Ne);
          Fe(ze, { ...t, N: XL(u.add(Z(n.x, 0, n.y))) });
        }).Else(() => Fe(ze, d(v(0), h(s.sandNA, 0), we, u, Ne, 0.6, ee)));
      }),
        H(te.and(Se.greaterThan(0.001)).and(Ie.greaterThan(0.001)), () =>
          x(ze, b(d(v(1), h(s.sandNA, 1), Re, u, o.wetSandNormal, 0.6, ee), o.wetSandGain), Ie),
        ),
        H(te.and(be.greaterThan(0.001)), () =>
          Fe(Be, d(s.grassAR, s.grassNA, Me, u, o.grassNormal, Math.PI * 2, ee)),
        ),
        H(te.and(ge.greaterThan(0.001)).and(Le.lessThan(0.999)), () =>
          Fe(Ve, f(y(0), h(s.rockNA, 0), e, w, T, u, o.rockTile, o.rockNormal, ee)),
        ),
        H(te.and(ge.greaterThan(0.001)).and(Le.greaterThan(0.001)), () =>
          x(
            Ve,
            b(f(y(1), h(s.rockNA, 1), e, w, T, u, o.boulderTile, o.boulderNormal, ee), o.boulderGain),
            Le,
          ),
        ));
      let He = o.sandMicro
        .mul(q(6, 2, S))
        .mul(se.oneMinus())
        .mul(ee.oneMinus())
        .mul(Ie.oneMinus())
        .toVar();
      H(te.and(Se.greaterThan(0.001)).and(He.greaterThan(0)), () => {
        let e = OY(s.sandNA.sample(we.uv.mul(4)).grad(we.dx.mul(4), we.dy.mul(4)).depth(0), Ne.mul(0.6));
        ze.N.assign(XL(ze.N.add(Z(e.x, 0, e.y).mul(He))));
      });
      let Ue = ze.height.mul(0.5).add(Se),
        We = Be.height.mul(0.5).add(be),
        Ge = Ve.height.mul(0.8).add(ge).sub(0.15),
        Ke = W(W(Ue, We), Ge).sub(o.blendSoft),
        qe = W(Ue.sub(Ke), 0).mul(K(Se.greaterThan(0.001), U(1), U(0))),
        Je = W(We.sub(Ke), 0).mul(K(be.greaterThan(0.001), U(1), U(0))),
        Ye = W(Ge.sub(Ke), 0).mul(K(ge.greaterThan(0.001), U(1), U(0))),
        Xe = W(qe.add(Je).add(Ye), 1e-4),
        Ze = K(
          VH(o),
          q(0.001, 0.16, HL(be, Se))
            .mul(q(0, 0.12, ge).oneMinus())
            .mul(0.78),
          0,
        ).toVar(),
        Qe = G(qe.div(Xe), Se, Ze).toVar(),
        $e = G(Je.div(Xe), be, Ze).toVar(),
        et = G(Ye.div(Xe), ge, Ze).toVar(),
        tt = ze.albedo.mul(Qe).add(Be.albedo.mul($e)).add(Ve.albedo.mul(et)).toVar(),
        nt = ze.ao.mul(Qe).add(Be.ao.mul($e)).add(Ve.ao.mul(et)).toVar(),
        rt = XL(ze.N.mul(Qe).add(Be.N.mul($e)).add(Ve.N.mul(et))).toVar(),
        it = U(0).toVar(),
        at = r.uniforms.box;
      H(
        Qe.greaterThan(0.01)
          .and(e.x.greaterThan(at.x))
          .and(e.z.greaterThan(at.y))
          .and(e.x.lessThan(at.z))
          .and(e.z.lessThan(at.w)),
        () => {
          let t = r.uniforms.win.z,
            n = e.xz.div(t),
            i = (e) => {
              let t = n.add(e).mul(wU).sub(0.5),
                i = EL(t),
                a = t.sub(i),
                o = a.mul(a),
                s = o.mul(a),
                c = s.negate().add(o.mul(3)).sub(a.mul(3)).add(1).div(6),
                l = s.mul(3).sub(o.mul(6)).add(4).div(6),
                u = s.mul(-3).add(o.mul(3)).add(a.mul(3)).add(1).div(6),
                d = s.div(6),
                f = c.add(l),
                p = u.add(d),
                m = i.add(l.div(f)).sub(0.5).div(wU),
                h = i.add(d.div(p)).add(1.5).div(wU),
                g = (e, t) => r.texture.sample(X(e, t)).level(0).x;
              return EU(
                f.y
                  .mul(f.x.mul(g(m.x, m.y)).add(p.x.mul(g(h.x, m.y))))
                  .add(p.y.mul(f.x.mul(g(m.x, h.y)).add(p.x.mul(g(h.x, h.y)))))
                  .toVar(),
              );
            },
            a = W(t.div(wU), W(zL(w.xz), zL(T.xz))).toVar(),
            o = a.div(t),
            s = i(X(0)).toVar(),
            c = X(i(X(o, 0)).sub(i(X(o.negate(), 0))), i(X(0, o)).sub(i(X(0, o.negate())))).div(a.mul(2)),
            l = sR(s.abs().div(0.01)).mul(Qe);
          (it.assign(sR(s.negate().div(0.02)).mul(Qe)),
            rt.assign(XL(G(rt, u, l.mul(0.85)).add(Z(c.x.negate(), 0, c.y.negate()).mul(Qe.mul(1.5))))),
            nt.mulAssign(G(U(1), U(0.65), it)));
        },
      );
      let ot = W(
        q(o.pebbleBandLow, o.pebbleBandLow.add(0.2), e.y)
          .mul(q(o.pebbleBandHigh, o.pebbleBandHigh.sub(0.3), e.y))
          .mul(q(0.25, 0.65, O.w)),
        q(0.02, 0.4, ge).mul(0.85),
      )
        .mul(Qe)
        .mul(o.pebbles)
        .toVar();
      (H(te.and(ot.greaterThan(0.02)), () => {
        let t = e.xz.div(o.pebbleTile).toVar(),
          n = w.xz.div(o.pebbleTile).toVar(),
          r = T.xz.div(o.pebbleTile).toVar(),
          i = s.pebbles.sample(t).grad(n, r).toVar(),
          a = G(U(0.95), U(0.08), sR(ot)),
          c = q(a, a.add(0.06), i.a).toVar();
        H(c.greaterThan(0.001), () => {
          let e = 1 / 1024,
            a = s.pebbles.sample(t.add(X(e, 0))).grad(n, r).a,
            o = s.pebbles.sample(t.add(X(0, e))).grad(n, r).a,
            l = U(40.96),
            d = XL(Z(i.a.sub(a).mul(l).add(u.x), u.y, i.a.sub(o).mul(l).add(u.z)));
          (tt.assign(G(tt, i.rgb, c)),
            rt.assign(XL(G(rt, d, c))),
            nt.mulAssign(G(U(1), i.a.mul(0.3).add(0.7), c)));
        });
      }),
        H(j.greaterThan(0.001).and(M.lessThan(0.999)), () => {
          let t = Z(0).toVar();
          (H(ge.lessThan(1), () => {
            t.assign(
              g(s.sandAR.sample(we.uv).grad(we.dx, we.dy).depth(0), o.sandDec0, o.sandLuma.x, o.sandLuma.y)
                .albedo,
            );
          }),
            H(ge.greaterThan(0.001), () => {
              let n = eL(u),
                r = n.y.greaterThan(W(n.x, n.z)),
                i = n.x.greaterThan(n.z),
                a = (e) => K(r, e.xz.div(o.rockTile.mul(3)), K(i, e.zy, e.xy).div(o.rockTile)),
                c = Le.greaterThan(0.5),
                l = s.rockAR
                  .sample(a(e))
                  .grad(a(w), a(T))
                  .depth(K(c, IL(1), IL(0)));
              t.assign(
                G(
                  t,
                  g(
                    l,
                    K(c, o.rockDec1, o.rockDec0),
                    K(c, o.rockLuma.z, o.rockLuma.x),
                    K(c, o.rockLuma.w, o.rockLuma.y),
                  ).albedo,
                  ge,
                ),
              );
            }),
            tt.assign(G(tt, t, j)),
            nt.assign(G(nt, U(1), j)),
            rt.assign(XL(G(rt, u, j))));
        }),
        H(M.greaterThan(0.001), () => {
          let e = w.xz.div(o.L),
            t = T.xz.div(o.L),
            n = s.terraAlbedo.sample(E).grad(e, t).rgb,
            r = s.terraNormal.sample(E).grad(e, t).rgb.mul(2).sub(1),
            i = HH(O.z, S, o).mul(ge.oneMinus()).mul(ne.x);
          (tt.assign(G(tt, G(n, o.sandMean, i), M)),
            rt.assign(XL(G(rt, XL(Z(r.x, r.z, r.y)), M))),
            nt.assign(G(nt, U(1), M)));
        }),
        nt.mulAssign(ne.y));
      let st = O.w.sub(0.5).mul(o.macroVariation);
      (tt.mulAssign(Z(1).add(Z(0.28, 0.2, 0.1).mul(st))),
        tt.addAssign(o.grassPaletteD.mul(tt).mul($e)),
        tt.mulAssign(G(Z(1), Z(0.78, 0.86, 0.8), q(0, 3, D))));
      let ct = q(
        0.005,
        0.24,
        kR(
          ZI(() => {
            let e = _L(tR.xz.div(o.L).add(0.5).mul(LR.N), 0, LR.N - 1);
            return c.element(J(e.y).mul(LR.N).add(J(e.x)));
          })(),
        ),
      )
        .mul(Qe)
        .mul(0.32);
      tt.assign(G(tt, o.sandMean.mul(Z(1.12, 1.07, 0.94)), ct));
      let lt = xe
        .mul(o.grassOn)
        .mul(q(o.grassNear.mul(4), o.grassNear, S))
        .mul(Te)
        .toVar();
      tt.mulAssign(G(U(1), U(0.8), xe.mul(o.grassOn)));
      let ut = q(0, 0.3, ve).mul(Qe).mul(ge.oneMinus()).mul(o.grassFringe);
      tt.mulAssign(G(Z(1), Z(0.84, 0.82, 0.7), ut));
      let dt = ye.mul(M.oneMinus()).toVar(),
        ft = HL(dt.mul(1.4), U(1.8).sub(dt.mul(1.4)))
          .mul(ge.oneMinus())
          .toVar();
      (tt.assign(G(tt, o.sandMean.mul(Z(0.74, 0.69, 0.53)), ft)),
        rt.assign(G(rt, u, ft.mul(0.82))),
        nt.assign(G(nt, ne.y, ft)));
      let pt = q(0.15, 0.45, re.x).mul($e).mul(o.grassFlow);
      tt.mulAssign(G(Z(1), Z(0.82, 1.04, 0.74), pt));
      let mt = q(0.02, 0.45, ge).mul(Qe);
      (tt.mulAssign(G(U(1), U(0.72), mt)),
        tt.mulAssign(G(U(1), U(0.75), it)),
        H(
          et
            .greaterThan(0.001)
            .and(e.y.lessThan(o.rockTideBand.mul(1.6).add(0.04)))
            .and(e.y.greaterThan(-0.7)),
          () => {
            let t = o.rockTideBand.mul(pe.mul(0.6).add(1)).add(Ve.height.sub(0.5).mul(0.06)),
              n = q(t, t.sub(0.07), e.y)
                .mul(q(-0.7, -0.35, e.y))
                .mul(et)
                .mul(o.rockTideDark);
            tt.mulAssign(G(Z(1), Z(0.42, 0.4, 0.33), n));
          },
        ));
      let ht = ae.mul(o.curvCrest).mul(2).add(1).div(ie.mul(o.curvWet).mul(1.5).add(1)),
        gt = A.z.mul(2).sub(1).mul(BJ).toVar(),
        _t = bL(gt).toVar(),
        vt = xL(gt).toVar(),
        yt = W(W(eL(_t).add(eL(vt)), 0.001).mul(2.5), 0.0045),
        bt = q(yt.negate(), yt, gt),
        xt = nR(A.y, ht).mul(bt).toVar(),
        St = U(0).toVar();
      H(u.y.lessThan(0.9).and(e.y.lessThan(o.wetTop)), () => {
        let t = p.add(Ve.height.sub(0.5).mul(et).mul(0.04)).sub(e.y),
          n = eL(w.y).add(eL(T.y)).max(0.003),
          r = q(0.9, 0.65, u.y).toVar();
        (St.assign(q(n.negate(), n, t).mul(r)), xt.assign(xt.mul(r.oneMinus()).add(St)));
      });
      let Ct = xt.mul(0.42).add(ie.mul(0.15)).mul(o.puddles),
        wt = q(Ct, Ct.sub(0.07), ze.height)
          .mul(Qe)
          .mul(q(0.92, 0.98, u.y))
          .mul(sR(D.mul(4)).oneMinus())
          .mul(xt)
          .mul(M.oneMinus())
          .toVar();
      rt.assign(XL(G(rt, u, wt)));
      let Tt = W(xt, sR(D.mul(4)))
        .max(mt.mul(q(0.9, 0.1, e.y)).mul(0.6))
        .max(it.mul(A.y).mul(1.3))
        .max(oe)
        .max(wt)
        .min(1)
        .toVar();
      (tt.mulAssign(G(1, 0.55, Tt)), tt.mulAssign(ae.mul(o.curvCrest).mul(Tt.oneMinus()).mul(0.16).add(1)));
      let Et = sR(D.mul(4)).toVar(),
        Dt = W(Et, q(0.025, 0.14, W(k.sub(e.y), 0))).toVar(),
        Ot = n.underwaterLight(e, k, Dt, { fish: !0 }),
        kt = O.x
          .mul(t.capsuleShadow(e.add(u.mul(0.02))))
          .mul(kR(t.clouds(tR.xz, tR.y)))
          .toVar();
      H(lt.greaterThan(0.001), () => {
        let e = o.grassCanopy
          .mul(o.grassHeight)
          .mul(pU)
          .mul(xe)
          .mul(hU(xe, o.grassEdgeShort))
          .mul(o.grassCanopyK)
          .div(W(o.sunDir.y, 0.08));
        kt.mulAssign(G(U(1), wL(e.negate()), lt));
      });
      let At = n.diffuse(tt, rt, kt, { ao: nt, sunScale: Ot.sun, skyScale: Ot.sky }).toVar();
      H(Ee.mul($e).greaterThan(0.001), () => {
        At.mulAssign(
          q(0.35, 0.85, De).mul(o.grassGustSheen).mul(0.3).mul(Ee).add(je.mul(0.12)).mul($e).add(1),
        );
      });
      let jt = k.sub(e.y).toVar(),
        Mt = U(1).sub(ze.height).mul(M.oneMinus()),
        Nt = U(DY)
          .mul(G(U(0.55), U(1.45), Mt))
          .add(ie.mul(2.2))
          .add(it.mul(3.5)),
        Pt = W(
          wt,
          q(0.12, 0.55, it)
            .mul(q(0.15, 0.55, A.y))
            .mul(bt)
            .mul(Qe)
            .mul(0.92)
            .toVar(),
        ),
        Ft = q(0.001, 0.04, jt).toVar(),
        It = nR(A.y, o.dryTau.div(Nt)).mul(bt).max(Pt).max(Ft).toVar(),
        Lt = et.mul(St).toVar(),
        Rt = q(0.4, 1.2, pR(W(U(1).sub(u.y.mul(u.y)), 0)).div(W(u.y, 0.15))),
        zt = fR(e.x.mul(13.7).add(e.z.mul(9.3)))
          .mul(vL(e.x.mul(-7.1).add(e.z.mul(17.9))))
          .add(fR(e.x.mul(31.3).sub(e.z.mul(24.7))).mul(0.45))
          .mul(0.0036)
          .mul(Rt.oneMinus()),
        Bt = q(0.001, G(U(yY), U(0.022), Rt), jt.add(zt))
          .oneMinus()
          .mul(q(0.08, 0.35, D).oneMinus())
          .toVar(),
        Vt = G(Tt.mul(0.2), U(1), It).mul(Qe).add(Lt.mul(0.5)).mul(Bt).toVar();
      H(Vt.greaterThan(0.002), () => {
        let e = W(Pt, Ft).mul(Rt.oneMinus()).mul(Qe),
          t = G(u, Z(0, 1, 0), e),
          r = W(Qe.mul(It).mul(0.86).max(Pt.mul(0.98)), Lt.mul(0.6)),
          i = XL(G(rt, t, r)),
          a = G(G(U(0.14), U(0.11), Pt), U(0.18), Ft),
          s = G(G(U(0.48), a, It), U(0.35), Lt),
          c = sR(CL(i, C)),
          l = sR(
            o.fresnelF0
              .add(
                U(1)
                  .sub(o.fresnelF0)
                  .mul(nR(U(1).sub(c), 5)),
              )
              .mul(G(o.reflectionStrength, U(1), q(0.7, 0.95, U(1).sub(c)))),
          ),
          d = rR(C.negate(), i),
          f = XL(Z(d.x, W(d.y, 0.02), d.z));
        (At.mulAssign(U(1).sub(l.mul(It).mul(Qe).mul(Bt))),
          At.addAssign(n.sunSpecular(i, C, s, o.fresnelF0).mul(kt).mul(Vt)),
          At.addAssign(n.envRadiance(f, s.mul(9)).mul(l).mul(Vt).mul(nt)));
      });
      let Ht = Qe.mul(U(1).sub(Tt.mul(0.7)))
          .mul(It.oneMinus())
          .mul(Et.oneMinus())
          .mul(o.glint)
          .mul(j.oneMinus())
          .mul(ee.oneMinus())
          .toVar(),
        Ut = W(zL(w.xz), zL(T.xz)).toVar();
      H(Ht.mul(kt).greaterThan(0.001).and(ye.lessThan(0.1)), () => {
        At.addAssign(m(e, Ut, rt, C, kt, Ht));
      });
      let Wt = W(zL(gH(_t, vt, w, T)), 1e-4).toVar(),
        Gt = gt.div(Wt).toVar(),
        Kt = l.staticCoords(e, w, T),
        qt = q(0, G(U(vY), U(_Y), Rt), jt.add(zt))
          .oneMinus()
          .mul(q(0.38, 0.72, u.y))
          .mul(Qe.add(et.mul(0.25)))
          .toVar(),
        Jt = kR(
          ZI(() => {
            let e = X(0).toVar();
            return (
              H(tR.y.lessThan(o.wetTop).and(tR.y.greaterThan(-0.6)), () => {
                let t = tR.xz.div(o.L).add(0.5);
                e.assign(X(s.body.sample(t).level(0).w, s.foam.sample(t).level(0).x));
              }),
              e
            );
          })(),
        ).toVar(),
        Yt = sR(Jt.x.div(W(Jt.y, 0.02))).toVar(),
        Xt = U(0).toVar(),
        Zt = U(0).toVar(),
        Qt = q(0, 0.04, Gt).mul(bt).toVar(),
        $t = A.y.greaterThan(0.005).and(qt.greaterThan(0.002)).and(Qt.greaterThan(0.002)),
        en = a ? a.sampleLocalFoam(e.xz, $t).mul(Qt).toVar() : Z(0),
        tn = l.disturbed(A.x, en).toVar(),
        nn = tn.mul(q(0, 0.04, Gt)).toVar();
      H(o.foamShade.greaterThan(0).and(o.foamRoll.greaterThan(0)).and(tn.greaterThan(0.02)), () => {
        let e = W(zL(w.xz), zL(T.xz)),
          t = q(0.06, 0.015, e),
          n = HL(o.foamRoll, 2),
          r = q(0.22, 0.82, Yt).mul(q(0.08, 0.34, tn)),
          i = q(5e-4, 0.004, jt).mul(q(0.038, 0.012, jt));
        Zt.assign(sR(r.mul(i).mul(t).mul(n)));
        let a = U(0.8 * _Y).div(Wt.mul(W(e, 1e-4)));
        Xt.assign(
          r
            .mul(q(5e-4, 0.003, jt))
            .mul(q(0.8 * _Y, 0.3 * _Y, jt))
            .mul(q(1, 3, a))
            .mul(HL(o.foamRoll, 1)),
        );
        let s = q(0.004, -0.002, jt),
          c = q(0.004, 0.022, Gt).mul(q(0.16, 0.035, Gt)),
          l = s
            .mul(c)
            .mul(q(0.03, 0.18, tn))
            .mul(t)
            .mul(HL(o.foamRoll, 1.5))
            .mul(0.24),
          u = q(0, G(0.04, 0.008, sR(r.add(l.mul(3)))), Gt);
        nn.assign(
          HL(
            tn
              .mul(u)
              .mul(Xt.mul(o.foamRoll.mul(TY)).add(1))
              .add(l),
            1,
          ),
        );
      });
      let rn = W(nn, en.b).greaterThan(0.015),
        an = l.sample(
          Kt,
          nn,
          rn.and(qt.greaterThan(0.002)),
          null,
          { fresh: Yt, dW: U(1), roll: Xt, lip: Zt },
          en.b,
        ),
        on = l.normal(an, Kt, rt),
        sn = an.castShadow.mul(qt).mul(q(0, 0.04, Gt));
      return (
        H(sn.greaterThan(0.002), () => {
          At.mulAssign(U(1).sub(sn.mul(kt).mul(0.16)));
        }),
        H(an.cover.mul(qt).greaterThan(0.002), () => {
          At.assign(G(At, l.shade(an, Kt, on, C, kt, nt, !1), an.cover.mul(qt)));
        }),
        H(o.debugView.equal(BR.foamAge), () => {
          let e = K(A.x.greaterThan(0.015), U(1), U(0));
          At.assign(
            Z(Yt.mul(e), sR(jt.sub(gt).div(0.01).add(0.5)).mul(K(A.y.greaterThan(0.01), U(1), U(0))), A.x),
          );
        }),
        H(o.debugView.equal(BR.grassTufts), () => {
          let e = te.and(be.greaterThan(0.001)).and(Se.greaterThan(0.001));
          At.assign(Z(K(e, 1, 0), be, Se));
        }),
        Q(n.ditherHDR(At), 1)
      );
    })()));
  let C = new Zy();
  ((C.name = `terrainSection`),
    (C.fragmentNode = ZI(() => {
      let e = tR,
        r = XL(YL),
        i = cL(`aTerrainH`, `float`).sub(e.y),
        a = e.x.add(e.z),
        c = X(a, e.y).div(o.rockTile.div(0.7)).toVar(),
        l = u(y(0), h(s.rockNA, 0), c, bL(c).toVar(), xL(c).toVar(), o.rockNormal, 0.12),
        d = Z(eL(r.z), 0, eL(r.x)),
        f = XL(r.add(d.mul(l.nxy.x)).add(Z(0, l.nxy.y.negate(), 0))),
        p = s.pattern
          .sample(X(a.div(90), e.y.div(5)))
          .x.sub(0.5)
          .mul(o.macroVariation),
        m = Q(
          g(
            s.sandAR
              .sample(X(a, e.y.mul(5)).div(3))
              .depth(0)
              .bias(2.5),
            o.sandDec0,
            o.sandLuma.x,
            o.sandLuma.y,
          ).albedo,
          1,
        ),
        _ = cL(`aColumn`, `vec3`),
        v = W(_.x, o.sectionSandMin.mul(_.y.oneMinus())).toVar(),
        b = s.pattern.sample(X(a.div(7), 0.31)).x.sub(0.5),
        x = s.pattern.sample(X(a.div(1.9), 0.67)).x.sub(0.5),
        S = W(v.mul(b.mul(0.5).add(1)).add(x.mul(HL(v, 0.4)).mul(0.5)), 0).toVar(),
        C = q(-0.05, 0.05, i.sub(S).add(l.height.sub(0.5).mul(0.25))),
        w = q(0.5, 0.56, i.div(W(S, 0.05)).toVar().add(b.mul(0.22)).add(x.mul(0.06)))
          .mul(o.sectionStrata)
          .toVar(),
        T = W(eL(bL(e.y)), eL(xL(e.y))),
        E = s.pattern
          .sample(X(a.div(9), e.y.div(0.16)))
          .x.sub(0.5)
          .mul(q(0.04, 0.015, T)),
        D = s.pattern
          .sample(X(a.div(2.3), e.y.div(0.045)).add(0.37))
          .x.sub(0.5)
          .mul(q(0.012, 0.005, T)),
        O = E.mul(0.3).add(D.mul(0.16)).mul(o.sectionStrata),
        k = _.z.mul(q(0.26, 0.08, i.add(x.mul(0.1)))),
        A = q(0.03, 0.3, i),
        j = m.rgb
          .mul(O.add(1))
          .mul(G(Z(1), Z(0.84, 0.76, 0.63), A))
          .mul(G(Z(1), Z(0.86, 0.66, 0.44), w))
          .mul(G(Z(1), Z(0.3, 0.25, 0.19), k)),
        ee = l.albedo.mul(Z(1).add(Z(0.35, 0.25, 0.15).mul(p))),
        M = G(o.sectionDarkFloor, U(1), wL(i.mul(o.sectionDarkRate).negate())),
        te = G(j, ee, C)
          .mul(G(1, 0.62, q(-0.4, 0.2, e.y).oneMinus()))
          .mul(M),
        ne = XL(G(r, f, C)),
        re = n.diffuse(te, ne, t.sample(e, r, { terrain: `none` }), { ao: G(U(1), l.ao, C) });
      return Q(n.ditherHDR(re), 1);
    })()));
  let w = new Zy();
  ((w.name = `plinth`),
    (w.fragmentNode = ZI(() => {
      let e = tR,
        r = XL(YL),
        i = s.pattern.sample(X(e.x.add(e.z).mul(0.01), e.y.mul(0.8))).x,
        a = Z(o.plinthColor).mul(G(0.8, 1.2, i));
      return Q(n.ditherHDR(n.diffuse(a, r, t.sample(e, r, { terrain: `none` }))), 1);
    })()));
  let T = (e, r) => {
      let i = t.sample(e, r, { capsule: !1 }).toVar(),
        a = s.comp.sample(e.xz.div(o.L).add(0.5)).level(0).x.toVar(),
        c = q(a.sub(0.06), a, e.y).oneMinus().toVar(),
        l = n.underwaterLight(e, a, c);
      return { sh: i, sun: l.sun, sky: l.sky };
    },
    E = (e) => {
      let t = new Zy();
      ((t.name = `duck`), (t.side = e.side));
      let r = yR(e.map),
        i = yR(e.normalMap),
        a = e.userData.duckAtlas === 8,
        s = a && e.roughnessMap ? yR(e.roughnessMap) : null;
      return (
        (t.fragmentNode = ZI(() => {
          let t = tR,
            c = wR(),
            l = XL(YL).toVar(),
            u = XL(_R).toVar(),
            d = yL(l, u).mul(cL(`tangent`, `vec4`).w),
            f = i.sample(c).xyz.mul(2).sub(1).toVar(),
            p = f.xy.mul(X(e.normalScale.x, e.normalScale.y)).mul(X(1, o.duckNormalFlip)).mul(o.duckNormal),
            m = XL(u.mul(p.x).add(d.mul(p.y)).add(l.mul(f.z))),
            h = K(OL, m, m.negate()).toVar(),
            g = XL(fL.sub(t)).toVar(),
            _ = q(o.capWetLine.sub(0.02), o.capWetLine.add(0.02), t.y).oneMinus().toVar(),
            v = Z(r.sample(c).rgb).toVar(),
            y = sR(CL(h, g)).toVar(),
            b = G(Z(CL(v, Z(0.2126, 0.7152, 0.0722))), v, o.duckSaturation)
              .mul(o.duckBrightness)
              .mul(G(1, 0.72, _))
              .toVar(),
            x = T(t, l),
            S = sR(CL(h, o.sunDir).add(o.duckWrap).div(o.duckWrap.add(1))),
            C = n.sunRadiance().mul(x.sh).mul(x.sun),
            w = n.irradiance(h).mul(x.sky).toVar(),
            E = b.mul(C.mul(S).add(w.mul(o.duckAmbient))).toVar(),
            D = nR(y.oneMinus(), 3);
          if (s) {
            let e = s.sample(c).rgb.toVar(),
              t = sR(e.g.oneMinus().mul(255 / 150))
                .mul(o.duckSheen)
                .toVar(),
              n = D.mul(1.38).add(y.oneMinus().mul(0.17));
            E.addAssign(
              w
                .mul(b.add(0.19))
                .mul(n)
                .mul(t)
                .mul(G(1, 0.28, _)),
            );
            let r = e.r.mul(o.duckHeadIridescence),
              i = e.b.mul(o.duckWingIridescence),
              a = q(0.34, 0.85, y.mul(0.72).add(S.mul(0.28))).toVar(),
              l = G(Z(0.025, 0.26, 1), Z(0.015, 1, 0.24), a),
              u = G(Z(0.78, 0.04, 1), Z(0.018, 0.61, 1), a),
              d = l.mul(r).add(u.mul(i).mul(0.9)),
              f = w.mul(o.duckAmbient).add(C.mul(S).mul(0.56)),
              p = nR(sR(CL(rR(g.negate(), h), o.sunDir)), 8),
              m = v.g.mul(0.72).add(v.b.mul(0.32)).add(p.mul(0.12));
            (E.mulAssign(r.mul(0.29).add(i.mul(0.46)).oneMinus()),
              E.addAssign(f.mul(d).mul(m).mul(o.duckBrightness)));
          } else E.addAssign(w.mul(b.add(0.2)).mul(D).mul(o.duckSheen));
          if (
            (E.addAssign(n.sunPhong(h, g, U(48), _.mul(0.35).mul(o.duckSpecular)).mul(x.sh).mul(x.sun)), a)
          ) {
            let e = bL(c).toVar(),
              t = xL(c).toVar();
            H(c.x.greaterThan(0.88).and(c.y.greaterThan(0.88)), () => {
              let i = c
                  .sub(0.9375)
                  .mul(2048 / 5)
                  .toVar(),
                a = i.div(23),
                s = pR(W(CL(a, a).oneMinus(), 0.001)),
                f = pR(W(a.y.mul(a.y).oneMinus(), 0.001)),
                p = d.mul(f).add(l.mul(a.y)),
                m = l.mul(f).sub(d.mul(a.y)),
                h = u.mul(s).add(m.mul(a.x)).div(f),
                _ = m.mul(s).sub(u.mul(a.x)).div(f),
                v = iR(g.negate(), l, 1 / 1.336),
                y = W(s.mul(23).sub(18.2), 0).div(W(CL(v, _).negate(), 0.35)),
                b = i.add(X(CL(v, h), CL(v, p)).mul(y)),
                S = r.sample(b.mul(5 / 2048).add(0.9375)).grad(e, t).rgb,
                T = q(4, 14, i.y.add(i.x.mul(1.6 / 18.4)).negate()).oneMinus(),
                D = C.mul(sR(CL(_, o.sunDir)))
                  .mul(0.12)
                  .add(w.mul(0.56));
              E.assign(S.mul(D).mul(T.mul(0.88).add(0.12)));
              let O = EL(o.time.div(4.6)),
                k = O.mul(4.6)
                  .add(2.3)
                  .add(fR(O.mul(2.4)).mul(1.1)),
                A = o.time.sub(k);
              H(eL(A).lessThan(0.11), () => {
                let e = q(-0.075, 0, A)
                    .sub(q(0, 0.11, A))
                    .mul(46)
                    .sub(23)
                    .sub(i.x)
                    .sub(i.y.mul(0.23)),
                  t = w.add(C.mul(0.16)).mul(Z(0.082, 0.097, 0.11));
                E.assign(G(E, t, q(-0.8, 0.8, e).mul(0.55).mul(T)));
              });
              let j = rR(g.negate(), l),
                ee = n.envRadiance(j, U(3)),
                M = nR(sR(CL(l, g)).oneMinus(), 5)
                  .mul(0.12)
                  .add(0.033),
                te = q(0.08, 0.46, j.y).mul(0.97).add(0.03),
                ne = n.sunPhong(l, g, U(1500), U(2.4)).mul(x.sh).mul(x.sun),
                re = ee.mul(x.sky).mul(M).mul(te);
              E.addAssign(re.add(ne).mul(T));
            });
          }
          return Q(n.ditherHDR(E), 1);
        })()),
        t
      );
    },
    D = Y(1),
    O = (e, t = !1) => {
      let r = new Zy();
      return (
        (r.name = t ? `gogglesStrap` : `goggles`),
        (r.side = 2),
        (r.fragmentNode = ZI(() => {
          t && H(cL(`strapS`, `float`).greaterThan(D), () => XI());
          let r = tR,
            i = XL(YL).toVar(),
            a = XL(fL.sub(r)),
            s = T(r, i),
            c = Z(o.gogglesFrame).mul(e).mul(cL(`siliconeTone`, `float`)),
            l = n
              .diffuse(c, i, s.sh, { sunScale: s.sun, skyScale: s.sky.mul(o.gogglesSky) })
              .add(n.sunSpecular(i, a, o.gogglesRough, U(0.04)).mul(s.sh).mul(s.sun))
              .toVar();
          return (
            l.addAssign(
              n
                .irradiance(i)
                .mul(nR(U(1).sub(sR(CL(i, a))), 4))
                .mul(o.gogglesRim)
                .mul(s.sky),
            ),
            Q(n.ditherHDR(l), 1)
          );
        })()),
        r
      );
    },
    k = new Zy();
  ((k.name = `gogglesLens`),
    (k.fragmentNode = ZI(() => {
      let e = tR,
        t = XL(YL).toVar(),
        r = XL(fL.sub(e)).toVar(),
        i = T(e, t),
        a = G(Z(o.gogglesLens), Z(1), q(0.1, 0.9, wR().y).mul(0.12)),
        s = G(o.gogglesMirror, U(1), nR(U(1).sub(sR(CL(t, r))), 5)),
        c = n.envRadiance(rR(r.negate(), t), o.gogglesLensBlur).mul(a).mul(s).mul(i.sky).toVar();
      return (
        c.addAssign(
          n
            .sunSpecular(t, r, o.gogglesLensRough, U(0.6))
            .mul(G(a, Z(1), 0.5))
            .mul(o.gogglesGlint)
            .mul(i.sh)
            .mul(i.sun),
        ),
        c.addAssign(n.diffuse(a.mul(0.04), t, i.sh, { sunScale: i.sun, skyScale: i.sky })),
        c.mulAssign(G(0.18, 1, q(0.02, 0.16, wR().y))),
        Q(n.ditherHDR(c), 1)
      );
    })()));
  let A = new Zy();
  ((A.name = `swimCap`),
    (A.side = 2),
    (A.fragmentNode = ZI(() => {
      H(cL(`capV`, `float`).lessThan(U(1).sub(D)), () => XI());
      let e = tR,
        t = XL(YL).toVar(),
        r = XL(fL.sub(e)),
        i = T(e, t),
        a = n
          .diffuse(Z(o.capColor), t, i.sh, { sunScale: i.sun, skyScale: i.sky })
          .add(n.sunSpecular(t, r, o.capRough, U(0.04)).mul(i.sh).mul(i.sun))
          .toVar(),
        s = U(0.04).add(nR(U(1).sub(sR(CL(t, r))), 5).mul(0.96));
      return (
        a.addAssign(n.envRadiance(rR(r.negate(), t), o.capRough.mul(8)).mul(s).mul(i.sky)),
        Q(n.ditherHDR(a), 1)
      );
    })()));
  let j = { frame: O(U(1)), strap: O(o.gogglesStrap, !0), lens: k, cap: A, reveal: D },
    ee = new Zy();
  return (
    (ee.name = `background`),
    (ee.side = 1),
    (ee.depthWrite = !1),
    (ee.fragmentNode = ZI(() => {
      let e = uR,
        t = G(o.bgTop, o.bgBottom, e.y),
        r = W(U(1).sub(zL(e.sub(0.5)).mul(o.bgVignette)), 0),
        i = t.mul(r).toVar();
      return (
        H(o.skyBackground.greaterThan(0.5), () => {
          i.assign(s.env.sample(hH(XL(tR.sub(fL)))).level(0).rgb);
        }),
        Q(n.ditherHDR(i), 0)
      );
    })()),
    { terrain: S, section: C, plinth: w, duckMaterial: E, goggles: j, background: ee, lin: EY }
  );
}
var FY = new Map();
function IY(e) {
  let t = FY.get(e);
  if (t) return t;
  let n = Math.log2(e),
    r = new Uint32Array(e);
  for (let t = 0; t < e; t++) {
    let e = 0;
    for (let r = 0; r < n; r++) e |= ((t >> r) & 1) << (n - 1 - r);
    r[t] = e;
  }
  let i = new Float64Array(e / 2),
    a = new Float64Array(e / 2);
  for (let t = 0; t < e / 2; t++)
    ((i[t] = Math.cos((-2 * Math.PI * t) / e)), (a[t] = Math.sin((-2 * Math.PI * t) / e)));
  return ((t = { rev: r, cos: i, sin: a }), FY.set(e, t), t);
}
function LY(e, t, n, r) {
  if (t < 3) return 1;
  let i = (2 * Math.PI) / t,
    a = (e - n) % i;
  a < 0 && (a += i);
  let o = Math.cos(Math.PI / t) / Math.cos(a - Math.PI / t);
  return o + (1 - o) * r;
}
var RY = (e) => IY(e).rev,
  zY = 0.25,
  BY = (e, t, n) => hR(new iE(e, t), n, e.length / t);
function VY(e, t, n, r, i = 0) {
  let a = Math.floor(e / (1 + Math.max(t, zY)));
  for (let t = a; t > 0; t--) {
    let a = n >= r ? t : Math.max(1, Math.round((t * n) / r)),
      o = n >= r ? Math.max(1, Math.round((t * r) / n)) : t,
      s = i ? Math.ceil(o * i) + 1 : 0;
    if (t + 2 * s <= e) return { L: t, W: a + 2 * s, H: o + 2 * s, pad: s };
  }
  throw Error(`FFT grid too small for the requested margin`);
}
function HY(e, t, { nmax: n = 512, name: r = `bloomFFT`, margin: i = 0 } = {}) {
  let a = i ? n : Math.floor(n / 1.25),
    o = BY(new Float32Array(a * n * 4), 4, `vec4`),
    c = new Float32Array(n);
  for (let e = 0; e < n / 2; e++)
    ((c[2 * e] = Math.cos((-2 * Math.PI * e) / n)), (c[2 * e + 1] = Math.sin((-2 * Math.PI * e) / n)));
  let l = BY(c, 2, `vec2`).toReadOnly(),
    u = Y(new En(1, 1, 1, 1)),
    d = Y(0),
    p = yR(t),
    m = new wI(1, 1);
  ((m.type = C),
    (m.format = j),
    (m.magFilter = m.minFilter = f),
    (m.wrapS = m.wrapT = s),
    (m.generateMipmaps = !1),
    (m.colorSpace = ``),
    (m.name = r));
  let h = gR(m).toWriteOnly(),
    g = (e, t) => X(e.x.mul(t.x).sub(e.y.mul(t.y)), e.x.mul(t.y).add(e.y.mul(t.x))),
    _ = (e, t) => Q(g(e.xy, t), g(e.zw, t)),
    v = {},
    y = (e) =>
      (v[e] ??= {
        node: BY(new Float32Array((e / 2 + 1) * e * 4), 4, `vec4`).toReadOnly(),
        key: null,
        wanted: null,
        ready: !1,
        core: 0,
      }),
    b = {};
  function x(e) {
    if (b[e]) return b[e];
    let t = Math.log2(e),
      a = e / 2,
      s = n / e,
      c = BY(Uint32Array.from(RY(e)), 1, `uint`).toReadOnly(),
      f = y(e).node,
      m = (t, n, r, i, a) => {
        let o = 1 << i,
          c = n.bitAnd(J(o - 1)),
          u = n
            .shiftRight(J(i))
            .shiftLeft(J(i + 1))
            .add(c),
          d = l.element(c.mul(J((e / (2 * o)) * s))),
          f = (a ? X(d.x, d.y.negate()) : d).toVar();
        for (let e of r) {
          let n = u.add(J(e)).toVar(),
            r = n.add(J(o)).toVar(),
            i = t.element(n).toVar(),
            s = t.element(r).toVar();
          if (a) {
            let e = _(s, f).toVar();
            (t.element(n).assign(i.add(e)), t.element(r).assign(i.sub(e)));
          } else (t.element(n).assign(i.add(s)), t.element(r).assign(_(i.sub(s), f)));
        }
        jR();
      },
      g = (e, n, r) => {
        for (let i = t - 1; i >= 0; i--) m(e, n, r, i, !1);
      },
      v = (e, n, r) => {
        for (let i = 0; i < t; i++) m(e, n, r, i, !0);
      },
      x = ZI(() => {
        let t = AR(`vec4`, e),
          n = BL.x,
          r = MR.x;
        for (let e of [0, a]) {
          let a = n.add(J(e)),
            o = Q(0).toVar(),
            s = X(U(a), U(r));
          (H(
            i
              ? s.x
                  .greaterThanEqual(d)
                  .and(s.y.greaterThanEqual(d))
                  .and(s.x.lessThan(u.x.sub(d)))
                  .and(s.y.lessThan(u.y.sub(d)))
              : U(a).lessThan(u.x),
            () => {
              let e = (i ? s.sub(d) : s).add(0.5).mul(u.zw),
                t = u.zw.mul(0.25),
                n = (n, r) => p.sample(e.add(t.mul(X(n, r)))).level(0).rgb;
              o.assign(Q(n(-1, -1).add(n(1, -1)).add(n(-1, 1)).add(n(1, 1)).mul(0.25), 1));
            },
          ),
            t.element(a).assign(o));
        }
        (jR(), g(t, n, [0]));
        let s = r.mul(J(e));
        for (let e of [0, a]) {
          let r = n.add(J(e));
          o.element(s.add(r)).assign(t.element(r));
        }
      })()
        .compute(1, [a, 1, 1])
        .setName(`${r}Rows${e}`),
      S = ZI(() => {
        let t = AR(`vec4`, 2 * e),
          n = BL.x,
          r = MR.x,
          i = r.equal(J(0)),
          s = K(i, J(a), J(e).sub(r)),
          l = [c.element(r).toVar(), c.element(s).toVar()];
        for (let r = 0; r < 2; r++)
          for (let i of [0, a]) {
            let a = n.add(J(i)),
              s = Q(0).toVar();
            (H(U(a).lessThan(u.y), () => {
              s.assign(o.element(a.mul(J(e)).add(l[r])));
            }),
              t.element(a.add(J(r * e))).assign(s));
          }
        (jR(), g(t, n, [0, e]));
        let d = [];
        for (let o = 0; o < 2; o++)
          for (let s of [0, a]) {
            let l = n.add(J(s)),
              u = c
                .element(
                  J(e)
                    .sub(c.element(l))
                    .bitAnd(J(e - 1)),
                )
                .toVar(),
              p = o === 0 ? K(i, J(0), J(e)) : K(i, J(e), J(0)),
              m = o === 0 ? r.mul(J(e)).add(l) : K(i, J(a * e).add(l), r.mul(J(e)).add(u)),
              h = f.element(m).toVar(),
              g = t.element(l.add(J(o * e))).toVar(),
              _ = t.element(u.add(p)).toVar(),
              v = h.x.add(h.y).mul(0.5),
              y = h.x.sub(h.y).mul(0.5),
              b = h.z.add(h.y).mul(0.5),
              x = h.z.sub(h.y).mul(0.5);
            d.push([
              l.add(J(o * e)),
              Q(
                g.x.mul(v).add(_.x.mul(y)),
                g.y.mul(v).sub(_.y.mul(y)),
                g.z.mul(b).add(_.z.mul(x)),
                g.w.mul(b).sub(_.w.mul(x)),
              ).toVar(),
            ]);
          }
        jR();
        for (let [e, n] of d) t.element(e).assign(n);
        (jR(), v(t, n, [0, e]));
        for (let r = 0; r < 2; r++)
          for (let i of [0, a]) {
            let a = n.add(J(i));
            H(U(a).lessThan(u.y), () => {
              o.element(a.mul(J(e)).add(l[r])).assign(t.element(a.add(J(r * e))));
            });
          }
      })()
        .compute(1, [a, 1, 1])
        .setName(`${r}Cols${e}`),
      C = ZI(() => {
        let t = AR(`vec4`, e),
          n = BL.x,
          r = MR.x,
          i = r.mul(J(e));
        for (let e of [0, a]) {
          let r = n.add(J(e));
          t.element(r).assign(o.element(i.add(r)));
        }
        (jR(), v(t, n, [0]));
        for (let e of [0, a]) {
          let i = n.add(J(e));
          H(U(i).lessThan(u.x), () => {
            xR(h, TR(i, r), W(t.element(i), Q(0)));
          });
        }
      })()
        .compute(1, [a, 1, 1])
        .setName(`${r}RowsInv${e}`);
    return ((b[e] = { rows: x, cols: S, rowsInv: C }), b[e]);
  }
  let S = null,
    w = !1,
    T = 0,
    E = new Map();
  function D() {
    if (w || !E.size) return;
    let [e, t] = E.entries().next().value;
    (E.delete(e), (w = !0));
    let n = y(e);
    ((n.id = ++T), (n.sent = t.key), (n.sentRadius = t.radius), S.postMessage({ id: n.id, p: t }));
  }
  function O(e) {
    w = !1;
    let { id: t, N: n, spectrum: a, core: o } = e.data,
      s = y(n);
    if (t === s.id && (!i || s.sentRadius <= d.value - 1)) {
      let e = s.node.value;
      (e.array.set(a),
        (e.needsUpdate = !0),
        (s.key = s.sent),
        (s.radius = s.sentRadius),
        s.ready || `${r}${n}${(a.byteLength / 1024).toFixed(0)}`,
        (s.ready = !0),
        (s.core = o));
    }
    D();
  }
  function k(e, t) {
    let n = VY(e, t.reach, 1, 1).L,
      r = { ...t, N: e, L: n },
      i = JSON.stringify(r),
      a = y(e);
    a.wanted !== i &&
      ((a.wanted = i),
      (r.key = i),
      S ||
        ((S = new Worker(new URL(`/assets/bloomKernel.worker-Cb1BET8z.js`, `` + import.meta.url), {
          type: `module`,
        })),
        (S.onmessage = O)),
      E.set(e, r),
      D());
  }
  let A = 1,
    ee = 1,
    M = null,
    te = ``;
  function ne(e, t, n, r) {
    let a = `${e} ${t} ${n} ${r}`;
    if (a === te) return M;
    if (
      ((te = a),
      (M = VY(e, t, n, r, i)),
      (A = M.W),
      (ee = M.H),
      (d.value = M.pad),
      i && y(e).radius > M.pad - 1)
    ) {
      let t = y(e);
      (t.node.value.array.fill(0),
        (t.node.value.needsUpdate = !0),
        (t.radius = 0),
        (t.key = null),
        (t.ready = !1));
    }
    return (u.value.set(A, ee, 1 / (A - 2 * M.pad), 1 / (ee - 2 * M.pad)), m.setSize(A, ee), M);
  }
  let re = {};
  function ie(t, n) {
    p.value = n;
    let r = x(t),
      i = (re[t] ??= { list: [r.rows, r.cols, r.rowsInv], rows: [1, 1, 1], cols: [t / 2, 1, 1] });
    ((i.rows[0] = ee),
      (r.rows.dispatchSize = i.rows),
      (r.cols.dispatchSize = i.cols),
      (r.rowsInv.dispatchSize = i.rows),
      e.compute(i.list));
  }
  return {
    texture: m,
    get size() {
      return { W: A, H: ee };
    },
    ready: (e) => y(e).ready,
    core: (e) => y(e).core,
    current: (e) => y(e).key !== null && y(e).key === y(e).wanted,
    requestKernel: k,
    setLayout: ne,
    run: ie,
  };
}
var UY = NR.L / 2,
  WY = 1.35,
  GY = (e, t) => UY - Math.max(Math.abs(e), Math.abs(t));
function KY() {
  let e = 97,
    t = () => (e = (e * 16807) % 2147483647) / 2147483647,
    n = {
      A: SR(
        Array.from({ length: 6 }, () => new En()),
        `vec4`,
      ),
      B: SR(
        Array.from({ length: 6 }, () => new En()),
        `vec4`,
      ),
      fade: Y($.cloudsFade),
      half: UY,
    },
    r = Array.from({ length: 6 }, () => ({ x: 0, y: 0, z: 0, R: 0, yaw: 0, seed: 0, life: 0, on: !1 })),
    i = (e) => {
      ((e.R = $.cloudsSize * (0.6 + 0.8 * t())),
        (e.y = NR.seaLevel + $.cloudsHeight + (t() - 0.5) * 5),
        (e.yaw = t() * Math.PI * 2),
        (e.seed = t() * 100));
    },
    a = (e, n, a) => {
      i(e);
      let o = -a,
        s = n,
        c = UY * (Math.abs(o) + Math.abs(s)) * 0.85,
        l = null,
        u = -1;
      for (let i = 0; i < 8; i++) {
        let i = (t() * 2 - 1) * c,
          d = 0;
        for (; GY(o * i - n * d, s * i - a * d) > -e.R * WY && d < UY * 4;) d += 1;
        let f = o * i - n * d,
          p = s * i - a * d,
          m = 1 / 0;
        for (let t of r) t !== e && t.on && (m = Math.min(m, Math.hypot(t.x - f, t.z - p) - t.R - e.R));
        m > u && ((u = m), (l = [f, p]));
      }
      ((e.x = l[0]), (e.z = l[1]));
    },
    o = (e) => {
      i(e);
      for (
        let n = 0;
        n < 12 &&
        ((e.x = (t() * 2 - 1) * (UY - e.R)),
        (e.z = (t() * 2 - 1) * (UY - e.R)),
        !r.every((t) => t === e || !t.on || Math.hypot(t.x - e.x, t.z - e.z) > (t.R + e.R) * 1.1));
        n++
      );
    },
    s = `volume`,
    c = !0,
    l = () => ($.clouds ? Math.min(Math.max(Math.round($.cloudsCount), 0), 6) : 0),
    u = !0;
  function d(e, t) {
    let i = l(),
      s = t.uniforms.dir.value,
      c = Math.hypot(s.x, s.y) || 1,
      d = s.x / c,
      f = s.y / c,
      p = $.cloudsSpeed;
    n.fade.value = Math.max($.cloudsFade, 0.5);
    for (let t = 0; t < 6; t++) {
      let n = r[t];
      if (t >= i) {
        n.on = !1;
        continue;
      }
      (n.on || ((n.on = !0), o(n), (n.life = +!!u)),
        (n.life = Math.min(1, n.life + e / 3)),
        (n.x += d * p * e),
        (n.z += f * p * e),
        GY(n.x, n.z) < -n.R * WY && n.x * d + n.z * f > 0 && a(n, d, f));
    }
    u = !1;
    for (let e = 0; e < 6; e++) {
      let t = r[e],
        i = t.y - t.R * 0.3;
      (n.A.array[e].set(t.x, t.y, t.z, t.on ? t.R : 0), n.B.array[e].set(t.life, t.seed, i, t.yaw));
    }
  }
  return {
    update: d,
    uniforms: n,
    MAX: 6,
    setLook(e) {
      s = e === `lite` ? `lite` : `volume`;
    },
    get look() {
      return s;
    },
    setOn(e) {
      c = e;
    },
    get volume() {
      return c && (s === `volume` || s === `lite`) && l() > 0;
    },
    clouds: r,
  };
}
var qY = { steps: 28, light: [0.8, 2, 3.8, 6.4], detail: !0 },
  JY = { steps: 24, light: [1.5, 4.5], detail: !1 },
  YY = 32;
function XY() {
  let e = YY,
    t = new Uint8Array(1024 * e),
    n = 1234567,
    r = () => (n = (n * 16807) % 2147483647) / 2147483647,
    i = e / 4,
    a = [];
  for (let e = 0; e < 64; e++) a.push([r(), r(), r()]);
  let s = Float32Array.from({ length: 512 }, r),
    c = (e, t, n) => s[(((n % 8) + 8) % 8) * 8 * 8 + (((t % 8) + 8) % 8) * 8 + (((e % 8) + 8) % 8)],
    l = (e) => e * e * (3 - 2 * e),
    u = (e, t, n) => {
      let r = Math.floor(e),
        i = Math.floor(t),
        a = Math.floor(n),
        o = l(e - r),
        s = l(t - i),
        u = l(n - a),
        d = (e, t, n) => e + (t - e) * n;
      return d(
        d(d(c(r, i, a), c(r + 1, i, a), o), d(c(r, i + 1, a), c(r + 1, i + 1, a), o), s),
        d(d(c(r, i, a + 1), c(r + 1, i, a + 1), o), d(c(r, i + 1, a + 1), c(r + 1, i + 1, a + 1), o), s),
        u,
      );
    };
  for (let n = 0; n < e; n++)
    for (let r = 0; r < e; r++)
      for (let o = 0; o < e; o++) {
        let s = (o + 0.5) / i,
          c = (r + 0.5) / i,
          l = (n + 0.5) / i,
          d = Math.floor(s),
          f = Math.floor(c),
          p = Math.floor(l),
          m = 9;
        for (let e = -1; e <= 1; e++)
          for (let t = -1; t <= 1; t++)
            for (let n = -1; n <= 1; n++) {
              let r = d + n,
                i = f + t,
                o = p + e,
                u = a[(((o % 4) + 4) % 4) * 4 * 4 + (((i % 4) + 4) % 4) * 4 + (((r % 4) + 4) % 4)],
                h = r + u[0] - s,
                g = i + u[1] - c,
                _ = o + u[2] - l;
              m = Math.min(m, h * h + g * g + _ * _);
            }
        let h = 1 - Math.min(Math.sqrt(m), 1),
          g =
            u((o / e) * 8, (r / e) * 8, (n / e) * 8) * 0.65 +
            u((o / e) * 8 * 2, (r / e) * 8 * 2, (n / e) * 8 * 2) * 0.35;
        t[(n * e + r) * e + o] = Math.round(Math.min(1, Math.max(0, h * 0.62 + g * 0.38)) * 255);
      }
  let d = new kn(t, e, e, e);
  return (
    (d.format = te),
    (d.type = g),
    (d.minFilter = d.magFilter = f),
    (d.wrapS = d.wrapT = d.wrapR = o),
    (d.generateMipmaps = !1),
    (d.unpackAlignment = 1),
    (d.needsUpdate = !0),
    (d.name = `cloudNoise`),
    d
  );
}
function ZY({ U: e, lighting: t, depth: n, projInv: r, camWorld: i, clouds: a }) {
  let { A: o, B: s, fade: c, half: l } = a.uniforms,
    u = { density: Y(1), time: Y(0), baseY: Y(15) },
    d = bR(XY()),
    p = Z(u.time.mul(0.004), u.time.mul(0.002), 0),
    m = (e) => {
      let t = U(1e9).toVar(),
        n = Z(0).toVar(),
        r = U(0).toVar(),
        i = U(0).toVar(),
        a = U(0).toVar(),
        u = U(1).toVar();
      QI(6, ({ i: c }) => {
        let l = o.element(c),
          d = s.element(c);
        H(l.w.greaterThan(0), () => {
          let o = e.sub(l.xyz).div(l.w).toVar(),
            s = zL(o.mul(Z(1, 1 / 0.62, 1)));
          H(s.lessThan(t), () => {
            (t.assign(s), n.assign(o), r.assign(d.x), a.assign(d.y), i.assign(d.z), u.assign(l.w));
          });
        });
      });
      let f = U(-1).toVar();
      H(t.lessThan(1.6), () => {
        let o = d
            .sample(
              n
                .mul(0.45)
                .add(Z(a.mul(0.37), a.mul(0.21), a.mul(0.53)))
                .add(p),
            )
            .level(0).x,
          s = q(-0.3, 0.5, n.y).mul(0.6).add(0.4);
        f.assign(
          t
            .oneMinus()
            .add(o.sub(0.5).mul(0.95).mul(s))
            .mul(r)
            .mul(q(i.sub(0.3), i.add(u.mul(0.2)), e.y)),
        );
      });
      let m = q(0, c, U(l).sub(W(eL(e.x), eL(e.z))));
      return { s: f.mul(m), u: n, seed: a };
    },
    h = (e, t) => {
      let { s: n, u: r, seed: i } = m(e);
      if (!t) return sR(n.mul(3).sub(0.25));
      let a = U(0).toVar();
      return (
        H(n.greaterThan(0), () => {
          let e = d.sample(r.mul(1.7).sub(p.mul(3)).add(i.mul(0.11))).level(0).x;
          a.assign(sR(n.mul(3).sub(e.oneMinus().mul(0.55))));
        }),
        a
      );
    },
    g = (e, t) => U(1 - e * e).div(nR(U(1 + e * e).sub(t.mul(2 * e)), 1.5)),
    _ = ({ steps: a, light: s, detail: c }) =>
      ZI(() => {
        let l = n.sample(wR()).level(0).x,
          d = i.mul(Q(0, 0, 0, 1)).xyz.toVar(),
          f = i
            .mul(Q(AL(wR(), l, r), 1))
            .xyz.sub(d)
            .toVar(),
          p = XL(f).toVar(),
          _ = K(l.greaterThanEqual(0.99999), U(1e5), zL(f)),
          v = U(1e9).toVar(),
          y = U(-1).toVar();
        (QI(6, ({ i: e }) => {
          let t = o.element(e);
          H(t.w.greaterThan(0), () => {
            let e = d.sub(t.xyz),
              n = t.w.mul(1.25),
              r = CL(e, p),
              i = r.mul(r).sub(CL(e, e).sub(n.mul(n)));
            H(i.greaterThan(0), () => {
              let e = pR(i);
              (v.assign(HL(v, r.negate().sub(e))), y.assign(W(y, r.negate().add(e))));
            });
          });
        }),
          v.assign(W(v, 0)),
          y.assign(HL(y, _)));
        let b = Z(0).toVar(),
          x = U(1).toVar();
        return (
          H(y.greaterThan(v), () => {
            let n = y.sub(v).div(a).toVar(),
              r = v.add(n.mul(t.blueNoise(2))).toVar(),
              i = e.sunDir,
              o = CL(p, i),
              l = g(0.55, o).mul(0.75).add(g(-0.25, o).mul(0.25)),
              f = t.sunRadiance().mul(l),
              _ = t.skyUp(),
              S = u.density.mul(0.6);
            QI(a, () => {
              let e = d.add(p.mul(r)).toVar(),
                t = h(e, c);
              (H(t.greaterThan(0.002), () => {
                let r = U(0).toVar(),
                  a = 0;
                for (let t of s) (r.addAssign(sR(m(e.add(i.mul(t))).s.mul(3)).mul(t - a)), (a = t));
                let o = wL(r.mul(S).mul(-0.9)),
                  c = wL(t.mul(S).mul(-4)).oneMinus().mul(0.6).add(0.4),
                  l = q(-3, 4, e.y.sub(u.baseY)),
                  d = f
                    .mul(o)
                    .mul(c)
                    .add(_.mul(G(0.3, 0.75, l))),
                  p = wL(t.mul(S).mul(n).negate());
                (b.addAssign(d.mul(x).mul(p.oneMinus())),
                  x.mulAssign(p),
                  H(x.lessThan(0.03), () => {
                    YI();
                  }));
              }),
                r.addAssign(n));
            });
          }),
          Q(b, x.oneMinus())
        );
      })(),
    v = new Dn(1, 1, { type: C, depthBuffer: !1 });
  ((v.texture.name = `clouds`),
    (v.texture.minFilter = v.texture.magFilter = f),
    (v.texture.generateMipmaps = !1));
  let y = (e, t) => {
      let n = new Zy();
      return ((n.name = t), (n.fragmentNode = _(e)), new IT(n));
    },
    b = { full: y(qY, `cloudsMarch`), lite: y(JY, `cloudsMarchLite`) },
    x = yR(v.texture),
    S = Y(0),
    w = Y(new on(1, 1)),
    T = new Zy();
  ((T.name = `cloudsApply`),
    (T.depthTest = !1),
    (T.depthWrite = !1),
    (T.transparent = !0),
    (T.blending = 5),
    (T.blendEquation = 100),
    (T.blendSrc = 201),
    (T.blendDst = 205),
    (T.blendSrcAlpha = 200),
    (T.blendDstAlpha = 201),
    (T.fragmentNode = ZI(() => {
      let e = x.sample(wR()).level(0).toVar();
      return (
        H(S.greaterThan(0), () => {
          let t = w.mul(0.5);
          e.assign(
            x
              .sample(wR().add(X(t.x, t.y)))
              .level(0)
              .add(x.sample(wR().add(X(t.x.negate(), t.y))).level(0))
              .add(x.sample(wR().add(X(t.x, t.y.negate()))).level(0))
              .add(x.sample(wR().sub(t)).level(0))
              .mul(0.25),
          );
        }),
        H(e.a.lessThan(0.003), () => {
          XI();
        }),
        e
      );
    })()));
  let E = new IT(T);
  return {
    uniforms: u,
    rt: v,
    setSize(e, t, n, r = !1) {
      let i = r ? 2 : 1;
      v.setSize(n ? Math.max(1, e >> i) : 1, n ? Math.max(1, t >> i) : 1);
    },
    render(e, t, { density: n, time: r, baseY: i, lite: a = !1 }) {
      ((u.density.value = n),
        (u.time.value = r),
        (u.baseY.value = i),
        e.setRenderTarget(v),
        (a ? b.lite : b.full).render(e),
        e.setRenderTarget(t),
        (S.value = +!!a),
        w.value.set(1 / v.width, 1 / v.height));
      let o = e.autoClear;
      ((e.autoClear = !1), E.render(e), (e.autoClear = o));
    },
  };
}
function QY(e, t, n, r, i) {
  let a = 1 / i;
  if (!e) return { k: -1e8, b: 1e8, n0: a, n1: a };
  let o = r / 1080,
    s = Math.max(1, t * o),
    c = Math.max(s + 0.25, n * o, a);
  return { k: -1 / ((c - s) * i), b: s / (c - s), n0: s, n1: c };
}
var $Y = 64;
function eX(e) {
  let t = e.yz.mul(255).sub(128).div(127);
  return t.mul(eL(t)).mul($Y).mul(e.w);
}
function tX(e, t, n) {
  let r = [];
  t.traverse((t) => {
    if (!t.isMesh) return;
    let i = new Zy();
    ((i.name = t.isSkinnedMesh ? `duckMotion` : `gearMotion`),
      (i.side = t.material.side),
      (i.depthFunc = 4),
      (i.depthWrite = !1));
    let a = t.isSkinnedMesh ? new $i(t.geometry, i) : new Vi(t.geometry, i);
    ((a.matrixAutoUpdate = !1), (a.frustumCulled = !1), (a.userData.source = t));
    let o = Y(new An()),
      s = DR(Q(), `vOldPose`),
      c = DR(Q(), `vFixedPose`),
      l,
      u;
    if (t.isSkinnedMesh) {
      (a.bind(t.skeleton, t.bindMatrix), (l = new Float32Array(t.skeleton.boneMatrices.length)));
      let e = lL(l, `mat4`, t.skeleton.bones.length),
        n = Y(t.bindMatrix);
      u = () => {
        let t = cL(`skinIndex`, `uvec4`),
          r = cL(`skinWeight`, `vec4`),
          i = n.mul(Q(QL, 1)),
          a = (n) => e.element(t[n]).mul(r[n]).mul(i);
        return a(`x`).add(a(`y`)).add(a(`z`)).add(a(`w`));
      };
    }
    ((i.positionNode = ZI(() => {
      let e = u ? u() : Q(QL, 1);
      return (s.assign(n.prevVP.mul(o.mul(e))), c.assign(n.prevVP.mul(WL.mul(Q($L, 1)))), $L);
    })()),
      (i.fragmentNode = ZI(() => {
        let e = (e) => e.xy.div(W(e.w, 1e-5)),
          t = e(s).sub(e(c)).mul(X(0.5, -0.5)).mul(n.size),
          r = s.w
            .lessThanEqual(0)
            .or(c.w.lessThanEqual(0))
            .or(W(eL(t.x), eL(t.y)).greaterThan($Y)),
          i = dR(t).mul(eL(t).div($Y).sqrt()).mul(127).add(128).div(255);
        return K(r, Q(1, 0, 0, 0), Q(0, i, U(1)));
      })()),
      e.add(a),
      r.push({ src: t, proxy: a, bones: l, prevWorld: o.value, seen: !1 }));
  });
  function i({ src: e, prevWorld: t, bones: n }) {
    (t.copy(e.matrixWorld), n && (t.multiply(e.bindMatrixInverse), n.set(e.skeleton.boneMatrices)));
  }
  return {
    prepare() {
      for (let e of r) {
        let t = !0;
        for (let n = e.src; n && t; n = n.parent) t = n.visible;
        ((e.proxy.visible = t),
          t &&
            (e.proxy.matrix.copy(e.src.matrixWorld),
            (e.proxy.matrixWorldNeedsUpdate = !0),
            (!e.seen || n.reset.value) && i(e)),
          (e.seen = t));
      }
    },
    commit() {
      for (let e of r) e.seen && i(e);
    },
  };
}
var nX = jF.prototype.getOutputType;
jF.prototype.getOutputType = function (e = 0) {
  let t = this.renderer.getRenderTarget()?.textures[e];
  return t && t.type === 35899 ? `vec4` : nX.call(this, e);
};
function rX(e, t, n, r, { shadow: i, lighting: a, grassField: o, luts: c = null } = {}) {
  let { U: u, T: d } = r,
    p = u.debugView,
    h = new on(),
    _ = e.hasFeature(`rg11b10ufloat-renderable`) && !0,
    v = new Dn(1, 1, _ ? { type: O, format: A, depthBuffer: !0 } : { type: C, depthBuffer: !0 });
  ((v.texture.name = `sceneColor`),
    (v.texture.generateMipmaps = !0),
    (v.texture.minFilter = m),
    (v.depthTexture = new Ka(1, 1)),
    (v.depthTexture.name = `sceneDepth`));
  let y = new Va(1, 1);
  ((y.name = `refractionColor`), (y.minFilter = m), (y.generateMipmaps = !1));
  let b = new Ka(1, 1);
  b.name = `refractionDepth`;
  let x = yR(b),
    S = yR(v.depthTexture),
    w = Y(new An()),
    T = Y(new An()),
    E = (e) => {
      let t = S.sample(e).level(0),
        n = AL(e, t, w),
        r = T.mul(Q(n, 1)).xyz,
        i = W(eL(r.x), eL(r.z))
          .lessThan(NR.L / 2 - 0.05)
          .and(t.lessThan(1)),
        a = d.comp.sample(r.xz.div(NR.L).add(0.5)).level(0).x;
      return K(i, sR(a.sub(r.y).mul(10)), U(0));
    },
    D = Array.from({ length: 8 }, (e, t) => {
      let n = t * 2.39996,
        r = Math.sqrt((t + 0.5) / 8),
        i = 0.25 + 0.75 * ((t + 1) / 8) ** 2,
        a = Math.sqrt(Math.max(1 - r * r, 0)) * 0.8 + 0.1;
      return [Math.cos(n) * r * i, Math.sin(n) * r * i, a * i];
    }),
    k = Y(0.1),
    ee = Y(600),
    M = Y(new An()),
    ne = NR.L / (i.heightTex.image.width - 1),
    ie = {
      on: Y(+($.contactShadows > 0)),
      aoOn: Y(+($.aoStrength > 0)),
      aoStrength: Y($.aoStrength),
      aoRadius: Y($.aoRadius),
      strength: Y($.contactShadows),
      length: Y($.contactLength),
      thickness: Y($.contactThickness),
      proj: Y(new An()),
      sunView: Y(new N()),
    },
    ae = new Dn(1, 1, { format: te, type: g, depthBuffer: !1 });
  ((ae.texture.minFilter = ae.texture.magFilter = f),
    (ae.texture.generateMipmaps = !1),
    (ae.texture.name = `contactShadow`));
  let oe = (e) => CL(e, Z(0.2126, 0.7152, 0.0722)),
    se = o ? yR(o.texture) : null,
    ce = new Zy();
  ((ce.name = `contactMarch`),
    (ce.fragmentNode = ZI(() => {
      let e = wR(),
        t = S.sample(e).level(0),
        n = U(1).toVar(),
        r = AL(e, t, w).toVar(),
        o = T.mul(Q(r, 1)).xyz.toVar(),
        s = XL(yL(xL(o), bL(o))).toVar(),
        c = K(CL(s, T.mul(Q(0, 0, 0, 1)).xyz.sub(o)).lessThan(0), s.negate(), s).toVar(),
        l = XL(yL(xL(r), bL(r))),
        d = K(CL(l, r).greaterThan(0), l.negate(), l).toVar(),
        f = r.z.negate();
      return (
        H(t.lessThan(1).and(f.lessThan(25)), () => {
          let e = i.terrainHeight(o.xz).toVar();
          H(eL(o.y.sub(e)).lessThan(0.03), () => {
            let e = i.terrainHeight,
              t = X(ne, 0),
              n = X(0, ne),
              r = XL(Z(e(o.xz.sub(t)).sub(e(o.xz.add(t))), 2 * ne, e(o.xz.sub(n)).sub(e(o.xz.add(n)))));
            (c.assign(r), d.assign(M.mul(Q(r, 0)).xyz));
          });
          let t = U(0).toVar(),
            s = a.blueNoise(2),
            l = f.mul(0.002).add(0.01),
            p = ie.thickness.add(f.mul(0.004));
          H(ie.on.greaterThan(0), () =>
            QI(8, ({ i: e }) => {
              let n = U(e).add(s).div(8).mul(ie.length),
                i = r.add(ie.sunView.mul(n)),
                a = zL(o.add(u.sunDir.mul(n)).sub(u.duckBound.xyz)).greaterThan(u.duckBound.w),
                c = ie.proj.mul(Q(i, 1)),
                d = X(c.x.div(c.w).mul(0.5).add(0.5), c.y.div(c.w).mul(-0.5).add(0.5)),
                f = d.x.greaterThan(0).and(d.x.lessThan(1)).and(d.y.greaterThan(0)).and(d.y.lessThan(1)),
                m = ZL(S.sample(d).level(0), k, ee).sub(i.z);
              H(f.and(a).and(m.greaterThan(l)).and(m.lessThan(p)), () => {
                (t.assign(U(1).sub(n.div(ie.length).mul(0.6))), YI());
              });
            }),
          );
          let m = se
              ? ie.aoOn.greaterThan(0).and(
                  o.y
                    .greaterThan(e.add(0.02))
                    .and(se.sample(o.xz.div(NR.L).add(0.5)).level(0).x.greaterThan(0))
                    .not(),
                )
              : ie.aoOn.greaterThan(0),
            h = U(0).toVar();
          (H(m, () => {
            let e = XL(yL(K(eL(d.y).lessThan(0.99), Z(0, 1, 0), Z(1, 0, 0)), d)),
              t = yL(d, e),
              n = a.blueNoise(3).mul(Math.PI * 2),
              i = vL(n),
              o = fR(n),
              s = e.mul(i).add(t.mul(o)),
              c = t.mul(i).sub(e.mul(o)),
              l = ie.aoRadius;
            for (let [e, t, n] of D) {
              let i = r.add(s.mul(e).add(c.mul(t)).add(d.mul(n)).mul(l)).add(d.mul(0.02)),
                a = ie.proj.mul(Q(i, 1)),
                o = X(a.x.div(a.w).mul(0.5).add(0.5), a.y.div(a.w).mul(-0.5).add(0.5)),
                u = ZL(S.sample(o).level(0), k, ee).sub(i.z);
              h.addAssign(q(0.02, 0.06, u).mul(q(l.mul(1.5), l, u)));
            }
            h.assign(h.div(D.length));
          }),
            H(t.greaterThan(0).or(h.greaterThan(0)), () => {
              let e = sR(CL(c, u.sunDir)),
                r = i.terrainVolume(o.add(c.mul(0.15))).mul(i.clouds(o.xz, o.y)),
                s = oe(a.sunRadiance()).mul(e).mul(r),
                l = s.div(s.add(oe(a.irradiance(c))).add(1e-4)),
                d = q(25, 17.5, f);
              n.assign(
                U(1)
                  .sub(t.mul(l).mul(ie.strength).mul(d))
                  .mul(U(1).sub(h.mul(l.oneMinus()).mul(ie.aoStrength).mul(d))),
              );
            }));
        }),
        Q(n, 0, 0, 1)
      );
    })()));
  let le = new IT(ce),
    ue = yR(ae.texture),
    de = new Zy();
  ((de.name = `contactApply`),
    (de.depthTest = !1),
    (de.depthWrite = !1),
    (de.transparent = !0),
    (de.blending = 5),
    (de.blendEquation = 100),
    (de.blendSrc = 200),
    (de.blendDst = 202),
    (de.blendSrcAlpha = 200),
    (de.blendDstAlpha = 201),
    (de.fragmentNode = ZI(() => {
      let e = ue.sample(wR()).level(0).x;
      return (
        H(e.greaterThan(0.997), () => {
          XI();
        }),
        Q(Z(e), 1)
      );
    })()));
  let fe = new IT(de),
    pe = [],
    me = [],
    he = v.texture;
  for (let e = 1; e <= 3; e++) {
    let t = new Dn(1, 1, { type: C, depthBuffer: !1 });
    ((t.texture.minFilter = t.texture.magFilter = f),
      (t.texture.generateMipmaps = !1),
      (t.texture.name = `sideBlur${e}`));
    let n = Y(new on()),
      r = yR(he),
      i = e === 1,
      a = new Zy();
    ((a.name = `blurDown${e}`),
      (a.fragmentNode = ZI(() => {
        let e = wR(),
          t = (t, a) => {
            let o = e.add(X(t, a).mul(n)),
              s = r.sample(o).level(0);
            if (!i) return s;
            let c = E(o);
            return Q(HL(s.rgb, 8).mul(c), c);
          };
        if (i) return t(-0.5, -0.5).add(t(0.5, -0.5)).add(t(-0.5, 0.5)).add(t(0.5, 0.5)).mul(0.25);
        let a = t(0, 0),
          o = t(-2, -2).add(t(2, -2)).add(t(-2, 2)).add(t(2, 2)),
          s = t(0, -2).add(t(-2, 0)).add(t(2, 0)).add(t(0, 2)),
          c = t(-1, -1).add(t(1, -1)).add(t(-1, 1)).add(t(1, 1));
        return a.mul(0.125).add(o.mul(0.03125)).add(s.mul(0.0625)).add(c.mul(0.125));
      })()),
      pe.push({ rt: t, texel: Y(new on()), node: yR(t.texture) }),
      me.push({ quad: new IT(a), rt: t, srcTexel: n }),
      (he = t.texture));
  }
  let ge = (e, t) => {
      let n = X(1).div(e.texel),
        r = t.mul(n).sub(0.5),
        i = EL(r),
        a = r.sub(i),
        o = a.mul(a),
        s = o.mul(a),
        c = U(1).sub(a).pow(3).div(6),
        l = s.mul(3).sub(o.mul(6)).add(4).div(6),
        u = s.mul(-3).add(o.mul(3)).add(a.mul(3)).add(1).div(6),
        d = s.div(6),
        f = c.add(l),
        p = u.add(d),
        m = i.add(l.div(f)).sub(0.5).mul(e.texel),
        h = i.add(d.div(p)).add(1.5).mul(e.texel),
        g = (t, n) => e.node.sample(X(t, n)).level(0);
      return g(m.x, m.y)
        .mul(f.x)
        .add(g(h.x, m.y).mul(p.x))
        .mul(f.y)
        .add(g(m.x, h.y).mul(f.x).add(g(h.x, h.y).mul(p.x)).mul(p.y));
    },
    _e = (e, t) => {
      let n = e.toVar(),
        r = Q(0).toVar(),
        i = W(HL(t, 3), 1).toVar();
      for (let e = 0; e < 3; e++) {
        let t = W(U(1).sub(i.sub(e + 1).abs()), 0);
        H(t.greaterThan(0), () => {
          r.addAssign(ge(pe[e], n).mul(t));
        });
      }
      return r;
    },
    ve = new Dn(1, 1, { type: C, depthBuffer: !0 }),
    ye = !1;
  ((ve.texture.name = `ssr`),
    (ve.texture.minFilter = ve.texture.magFilter = f),
    (ve.texture.generateMipmaps = !1));
  let be = new pr(),
    xe = new Dn(1, 1, { type: C, depthBuffer: !1 });
  ((xe.texture.name = `godRays`),
    (xe.texture.minFilter = xe.texture.magFilter = f),
    (xe.texture.generateMipmaps = !1));
  let Se = new pr(),
    Ce = {
      near: Y(0.1),
      far: Y(600),
      focus: Y(20),
      nearI: Y(1 / 20),
      farI: Y(1 / 20),
      lens: Y(0),
      radius: Y(0),
      dofOn: Y(0),
      highlight: Y($.dofAntiFlicker),
      halfSize: Y(new on(1, 1)),
      dofScale: Y(0.5),
      nearK: Y(-1e8),
      nearB: Y(1e8),
      alpha: Y(1 - $.taaHistory),
      clip: Y($.taaClip),
      sharpen: Y($.taaSharpen),
      sparkle: Y($.taaSparkle),
      size: Y(new on(1, 1)),
      prevVP: Y(new An()),
      reproject: Y(new An()),
      reset: Y(1),
      waterReactive: Y($.taaWater),
      waterMove: Y(0),
    },
    we = yR(v.texture),
    Te = new Dn(1, 1, { type: g, depthBuffer: !0 });
  ((Te.depthTexture = v.depthTexture),
    (Te.texture.minFilter = Te.texture.magFilter = l),
    (Te.texture.generateMipmaps = !1),
    (Te.texture.name = `taaReactive`));
  let Ee = new pr(),
    De,
    Oe = yR(Te.texture),
    ke = yR(v.depthTexture),
    Ae = [`taaA`, `taaB`].map((e) => {
      let t = new Dn(1, 1, _ ? { type: O, format: A, depthBuffer: !1 } : { type: C, depthBuffer: !1 });
      return (
        (t.texture.minFilter = t.texture.magFilter = f),
        (t.texture.generateMipmaps = !1),
        (t.texture.name = e),
        t
      );
    }),
    je = 0,
    Me = yR(Ae[1].texture),
    Ne = yR(Ae[0].texture),
    Pe = (e) => CL(e, Z(0.2126, 0.7152, 0.0722)),
    Fe = (e) => Z(CL(e, Z(0.25, 0.5, 0.25)), CL(e, Z(0.5, 0, -0.5)), CL(e, Z(-0.25, 0.5, -0.25))),
    Ie = (e) => Z(e.x.add(e.y).sub(e.z), e.x.add(e.z), e.x.sub(e.y).sub(e.z)),
    Le = (e, t, n) => {
      let r = t.mul(n),
        i = EL(r.sub(0.5)).add(0.5),
        a = r.sub(i),
        o = a.mul(a.mul(U(1).sub(a.mul(0.5))).sub(0.5)),
        s = a.mul(a.mul(U(2).sub(a.mul(1.5))).add(0.5)),
        c = a.mul(a).mul(a.mul(0.5).sub(0.5)),
        l = a.mul(a.oneMinus()).mul(0.5).add(1),
        u = i.add(s.div(l)).div(n),
        d = i.sub(1).div(n),
        f = i.add(2).div(n),
        p = (t, n) => e.sample(X(t, n)).level(0).rgb,
        m = l.x.mul(o.y),
        h = o.x.mul(l.y),
        g = l.x.mul(l.y),
        _ = c.x.mul(l.y),
        v = l.x.mul(c.y);
      return W(
        p(u.x, d.y)
          .mul(m)
          .add(p(d.x, u.y).mul(h))
          .add(p(u.x, u.y).mul(g))
          .add(p(f.x, u.y).mul(_))
          .add(p(u.x, f.y).mul(v))
          .div(m.add(h).add(g).add(_).add(v)),
        Z(0),
      );
    },
    Re = new Zy();
  ((Re.name = `taaResolve`),
    (Re.fragmentNode = ZI(() => {
      let e = wR().toVar(),
        t = X(1).div(Ce.size),
        n = (e) => e.div(Pe(e).add(1)),
        r = Z(0).toVar(),
        i = Z(0).toVar(),
        o = U(0).toVar(),
        s = n(we.sample(e).level(0).rgb).toVar();
      for (let [a, c] of [
        [0, -1],
        [-1, 0],
        [0, 0],
        [1, 0],
        [0, 1],
      ]) {
        let l = a === 0 && c === 0 ? s : n(we.sample(e.add(t.mul(X(a, c)))).level(0).rgb),
          u = Fe(l);
        (r.addAssign(u), i.addAssign(u.mul(u)), (a !== 0 || c !== 0) && o.addAssign(Pe(l)));
      }
      let c = r.div(5),
        l = W(i.div(5).sub(c.mul(c)), Z(0)).sqrt(),
        u = cR.xy,
        f = ke.load(u).toVar(),
        p = Q(e.mul(X(2, -2)).add(X(-1, 1)), f, 1).toVar(),
        m = Ce.reproject.mul(p).toVar(),
        h = ZL(f, Ce.near, Ce.far),
        g = ZL(x.load(u), Ce.near, Ce.far),
        v = h.greaterThan(g.add(0.005)).toVar();
      H(v.and(Ce.waterMove.greaterThan(0)), () => {
        let e = w.mul(p).toVar(),
          t = T.mul(Q(e.xyz.div(e.w), 1)).xz,
          n = d.compVel.sample(t.div(NR.L).add(0.5)).level(0).xy;
        m.subAssign(Ce.prevVP.mul(Q(n.x, 0, n.y, 0)).mul(Ce.waterMove.mul(e.w)));
      });
      let y = m.xy.div(W(m.w, 1e-6)).mul(X(0.5, -0.5)).add(0.5).toVar(),
        b = Oe.load(u).toVar();
      y.addAssign(eX(b).div(Ce.size));
      let S = m.w
          .lessThanEqual(0)
          .or(y.x.lessThan(0))
          .or(y.x.greaterThan(1))
          .or(y.y.lessThan(0))
          .or(y.y.greaterThan(1)),
        C = Fe(n(Le(Me, y, Ce.size))),
        E = c,
        D = l.mul(Ce.clip).add(1e-4),
        O = C.sub(E),
        k = W(W(eL(O.x.div(D.x)), eL(O.y.div(D.y))), W(eL(O.z.div(D.z)), 1)),
        A = Ie(E.add(O.div(k))),
        j = sR(Pe(s).sub(o.div(4).mul(Ce.sparkle).add(0.06)).mul(6)),
        ee = sR(zL(y.sub(e).mul(Ce.size)).mul(0.02)),
        M = K(v, Ce.waterReactive, U(0)),
        te = G(A, s, W(W(Ce.alpha.add(ee.mul(0.1)), W(b.x, M)), W(j, K(S, U(1), Ce.reset)))),
        ne = W(te.div(W(U(1).sub(Pe(te)), 0.001)), Z(0));
      return Q(_ ? a.ditherULP(ne, a.blueNoise(3)) : ne, 1);
    })()));
  let ze = new IT(Re),
    Be = { amount: Y($.heatHaze), on: Y(+($.heatHaze > 0)) },
    Ve = new Dn(1, 1, { type: C, format: re, depthBuffer: !1 });
  ((Ve.texture.minFilter = Ve.texture.magFilter = f), (Ve.texture.generateMipmaps = !1));
  let He = new Zy();
  ((He.name = `heatHaze`),
    (He.fragmentNode = ZI(() => {
      let e = wR().toVar(),
        t = X(0).toVar();
      {
        let n = ke.sample(e).level(0);
        H(n.lessThan(1), () => {
          let r = AL(e, n, w),
            a = T.mul(Q(r, 1)).xyz,
            o = T.mul(Q(0, 0, 0, 1)).xyz,
            s = zL(a.sub(o)),
            c = XL(a.xz.sub(o.xz).add(X(1e-4, 0))).mul(1.5),
            l = a.xz.sub(c).toVar(),
            f = i.terrainHeight(l),
            p = o.y.sub(a.y).div(W(s, 0.001)),
            m = 0.6,
            h = sR(U(1).sub(a.y.sub(f).div(m))),
            g = HL(s, U(m).div(W(p, 0.015))).mul(h),
            _ = l.div(NR.L).add(0.5),
            v = d.terrainWater.sample(_).level(0),
            y = v.z,
            b = v.x.greaterThan(f.add(0.01)),
            x = se ? se.sample(_).level(0).x : U(0),
            S = i
              .surface(l)
              .x.mul(i.clouds(l, f))
              .mul(sR(u.sunDir.y.mul(2))),
            C = U(1)
              .sub(y)
              .mul(U(1).sub(x.mul(0.8)))
              .mul(S)
              .mul(K(b, U(0), U(1)))
              .mul(q(0.3, 1, f)),
            E = HL(g.mul(C).mul(0.1), 2.5).mul(Be.amount);
          H(E.greaterThan(0.05), () => {
            let e = a.xz.mul(0.45),
              n = d.pattern.sample(e.add(X(0.11, 0.07).mul(u.time))).level(0).x,
              r = d.pattern.sample(e.mul(1.37).add(X(-0.05, 0.13).mul(u.time)).add(0.5)).level(0).x,
              i = d.pattern.sample(e.mul(0.83).add(X(0.09, -0.12).mul(u.time)).add(0.25)).level(0).x,
              o = X(n.sub(r), i.sub(r)).mul(4);
            t.assign(o.mul(X(0.35, 1)).mul(E).div(Ce.size));
          });
        });
      }
      return Q(t, 0, 1);
    })()));
  let Ue = new IT(He),
    We = yR(Ve.texture),
    Ge = ZI(() => {
      let e = wR().toVar();
      return (
        H(Be.on.greaterThan(0), () => {
          let t = We.sample(e).level(0).xy;
          H(CL(t, t).greaterThan(1e-12), () => {
            let n = ZL(ke.sample(e).level(0), Ce.near, Ce.far),
              r = e.add(t),
              i = ZL(ke.sample(r).level(0), Ce.near, Ce.far);
            e.assign(K(i.lessThan(n.add(1)), r, e));
          });
        }),
        e
      );
    })(),
    Ke = ZI(() => {
      let e = Ge,
        t = X(1).div(Ce.size),
        n = (n, r) => Ne.sample(e.add(t.mul(X(n, r)))).level(0).rgb,
        r = n(0, 0),
        i = n(1, 0).add(n(-1, 0)).add(n(0, 1)).add(n(0, -1)).mul(0.25);
      return r.add(_L(r.sub(i).mul(Ce.sharpen), r.mul(-0.3), r.mul(0.3)));
    })(),
    qe = ZI(() => {
      let e = Ge,
        t = X(1).div(Ce.size),
        n = (e) => we.sample(e).level(0).rgb,
        r = (e) => {
          let t = Pe(e);
          return t.div(t.add(1));
        },
        i = n(e).toVar(),
        a = r(i),
        o = r(n(e.add(t.mul(X(-0.5, -0.5))))).toVar(),
        s = r(n(e.add(t.mul(X(0.5, -0.5))))).toVar(),
        c = r(n(e.add(t.mul(X(-0.5, 0.5))))).toVar(),
        l = r(n(e.add(t.mul(X(0.5, 0.5))))).toVar(),
        u = HL(a, HL(HL(o, s), HL(c, l))).toVar(),
        d = W(a, W(W(o, s), W(c, l))).toVar(),
        f = Z(i).toVar();
      return (
        H(d.sub(u).greaterThan(W(U(0.0312), d.mul(0.125))), () => {
          let i = X(c.add(l).sub(o.add(s)), o.add(c).sub(s.add(l))).toVar(),
            a = W(
              o
                .add(s)
                .add(c)
                .add(l)
                .mul(0.25 / 8),
              1 / 128,
            ),
            p = U(1).div(HL(eL(i.x), eL(i.y)).add(a));
          i.assign(_L(i.mul(p), X(-8), X(8)).mul(t));
          let m = n(e.add(i.mul(1 / 3 - 0.5)))
              .add(n(e.add(i.mul(2 / 3 - 0.5))))
              .mul(0.5)
              .toVar(),
            h = m
              .mul(0.5)
              .add(
                n(e.sub(i.mul(0.5)))
                  .add(n(e.add(i.mul(0.5))))
                  .mul(0.25),
              )
              .toVar(),
            g = r(h);
          f.assign(K(g.lessThan(u).or(g.greaterThan(d)), m, h));
        }),
        f
      );
    })(),
    Je = Array.from({ length: 8 }, (e, t) => {
      let n = (e, t) => {
        let n = 1,
          r = 0;
        for (let i = t; i > 0; i = Math.floor(i / e)) ((n /= e), (r += (i % e) * n));
        return r;
      };
      return [n(2, t + 1) - 0.5, n(3, t + 1) - 0.5];
    }),
    Ye = (e) => {
      let t = [[0, 0, 0]];
      for (let n = 1; n < e; n++) {
        let r = 7 * n,
          i = n / (e - 1);
        for (let e = 0; e < r; e++) {
          let a = (2 * Math.PI * (e + (n % 2) * 0.5)) / r;
          t.push([i * Math.cos(a), i * Math.sin(a), i]);
        }
      }
      return t;
    },
    Xe = (e) => {
      let t = new Dn(1, 1, { type: C, depthBuffer: !1 });
      return (
        (t.texture.minFilter = t.texture.magFilter = f),
        (t.texture.generateMipmaps = !1),
        (t.texture.name = e),
        t
      );
    },
    Ze = Xe(`dofPrefilter`),
    Qe = Xe(`dofBokeh`),
    $e = yR(Ze.texture),
    et = yR(Qe.texture),
    nt = (e) => {
      let t = ZL(ke.sample(e).level(0), Ce.near, Ce.far).negate(),
        n = Ce.radius.div(Ce.dofScale),
        r = U(1).div(W(t, 0.001)),
        i = W(Ce.farI.sub(r), 0).add(HL(Ce.nearI.sub(r), 0));
      return _L(Ce.lens.mul(i), n.negate(), n);
    },
    rt = (e) => {
      let t = new Zy();
      return (
        (t.name = `dofPrefilter`),
        (t.fragmentNode = ZI(() => {
          let t = wR(),
            n = X(1).div(Ce.size).mul(U(0.5).div(Ce.dofScale)),
            r = [];
          for (let e = -1; e <= 2; e++)
            for (let i = -1; i <= 2; i++) r.push(nt(t.add(n.mul(X(i - 0.5, e - 0.5)))).toVar());
          let i = (e, t) => r[(t + 1) * 4 + e + 1],
            a = [
              [0, 0],
              [1, 0],
              [0, 1],
              [1, 1],
            ],
            o = a.map(([e, t]) => i(e, t)),
            s = HL(HL(o[0], o[1]), HL(o[2], o[3])),
            c = W(W(o[0], o[1]), W(o[2], o[3])),
            l = K(s.negate().greaterThan(c), s, c).toVar(),
            u = Z(0).toVar(),
            d = U(0).toVar(),
            f = Z(0).toVar();
          a.forEach(([r, a], s) => {
            let c = t.add(n.mul(X(r - 0.5, a - 0.5))),
              p = HL(e.sample(c).level(0).rgb, Z(64)).toVar(),
              m = o[s],
              h = sR(U(1).sub(eL(m.sub(l)).div(W(eL(l).mul(0.5), 1)))),
              g = HL(HL(eL(i(r - 1, a)), eL(i(r + 1, a))), HL(eL(i(r, a - 1)), eL(i(r, a + 1)))),
              _ = K(eL(m).lessThan(2), U(1), sR(g.div(eL(m).mul(0.5)))),
              v = h.mul(_).div(Pe(p).mul(Ce.highlight).add(1));
            (u.addAssign(p.mul(v)), d.addAssign(v), f.addAssign(p.mul(0.25)));
          });
          let p = X(o[0], eL(o[0])).toVar();
          for (let e = 1; e < 4; e++) p.assign(K(eL(o[e]).lessThan(p.y), X(o[e], eL(o[e])), p));
          let m = d.greaterThan(0.001);
          return (l.assign(K(m, l, p.x)), u.assign(K(m, u.div(W(d, 0.001)), f)), Q(u, l.mul(Ce.dofScale)));
        })()),
        new IT(t)
      );
    },
    it = [];
  function at(e) {
    let t = Math.round($.apertureBlades),
      n = ($.apertureRotation * Math.PI) / 180;
    e.KERNEL.forEach(([r, i, a], o) => {
      let s = a > 0 ? LY(Math.atan2(i, r), t, n, $.apertureRoundness) : 1;
      e.pos.array[o].set(r * s, i * s);
    });
  }
  let ot = (e) => {
      let t = Ye(e),
        n = SR(
          t.map(([e, t]) => new on(e, t)),
          `vec2`,
        ),
        r = { KERNEL: t, pos: n };
      (at(r), it.push(r));
      let i = new Zy();
      return (
        (i.name = `dofBokeh${t.length}`),
        (i.fragmentNode = ZI(() => {
          let e = wR(),
            r = X(1).div(Ce.halfSize),
            i = $e.sample(e).level(0).toVar(),
            a = (e) => EL(e.mul(Ce.halfSize)).add(0.5).mul(r),
            o = Q(0).toVar(),
            s = Q(0).toVar();
          t.forEach(([, , t], c) => {
            let l = t === 0 ? i : $e.sample(a(e.add(n.element(c).mul(Ce.radius).mul(r)))).level(0),
              u = Ce.radius.mul(t),
              d = sR(W(HL(i.a, l.a), 0).sub(u).add(1).div(1)),
              f = sR(l.a.negate().sub(u).add(1).div(1)).mul(sR(l.a.mul(Ce.nearK).sub(Ce.nearB)));
            (o.addAssign(Q(l.rgb, 1).mul(d)), s.addAssign(Q(l.rgb, 1).mul(f)));
          });
          let c = o.rgb.div(W(o.a, 1e-4)),
            l = s.rgb.div(W(s.a, 1e-4)),
            u = sR(s.a.mul(Math.PI / t.length));
          return Q(G(c, l, u), u);
        })()),
        new IT(i)
      );
    },
    st = [],
    ct = { scene: rt(we), taa: rt(Ne) },
    lt = (e) =>
      ZI(() => {
        let t = Ge,
          n = Z(e).toVar(),
          r = Z(n).toVar();
        return (
          H(Ce.dofOn.greaterThan(0), () => {
            let e = nt(t).toVar(),
              i = X(1).div(Ce.halfSize),
              a = t.mul(Ce.halfSize).sub(0.5),
              o = EL(a),
              s = a.sub(o),
              c = Q(0).toVar(),
              l = U(1e-4).toVar();
            for (let [t, n] of [
              [0, 0],
              [1, 0],
              [0, 1],
              [1, 1],
            ]) {
              let r = o.add(X(t + 0.5, n + 0.5)).mul(i),
                a = (t ? s.x : s.x.oneMinus()).mul(n ? s.y : s.y.oneMinus()),
                u = $e.sample(r).level(0).a.div(Ce.dofScale),
                d = a.mul(sR(U(1).sub(eL(u.sub(e)).div(W(eL(e).mul(0.5), 2)))).add(0.001));
              (c.addAssign(et.sample(r).level(0).mul(d)), l.addAssign(d));
            }
            c.divAssign(l);
            let u = q(1, 3, e),
              d = u.add(c.a).sub(u.mul(c.a));
            r.assign(G(n, c.rgb, d));
          }),
          r
        );
      })(),
    ut = {
      bloom: Y($.bloomStrength),
      bloomOn: Y(+($.bloomStrength > 0)),
      threshold: Y($.bloomThreshold),
      keep: Y($.bloomThreshold > 0 ? 0 : 1),
      scatter: Y($.bloomScatter),
      glints: Y($.bloomGlints),
      glintThreshold: Y($.bloomGlintThreshold),
      glintSize: Y($.bloomGlintSize),
      glintStar: Y($.bloomGlintStar),
      knee: Y($.bloomKnee),
      clampMax: Y($.bloomClamp),
      tint: Y(new dr($.bloomTint)),
      bloomSat: Y($.bloomSaturation),
      glintHalo: Y($.bloomGlintHalo),
      glintSoft: Y($.bloomGlintSoftness),
      glintClamp: Y($.bloomGlintClamp),
      glintTint: Y(new dr($.bloomGlintTint)),
      glintSat: Y($.bloomGlintSaturation),
      glintArms: Y($.bloomGlintArms),
      glintAngle: Y(($.bloomGlintAngle * Math.PI) / 180),
      glintLength: Y($.bloomGlintLength),
      fftOn: Y(0),
      core: Y(0),
      karis: Y(1),
      fftTexel: Y(new on(1, 1)),
      wb: Y(new N(1, 1, 1)),
      saturation: Y($.saturation),
      contrast: Y($.contrast),
      vignette: Y($.vignette),
      tanHalf: Y(new on(1, 1)),
      grain: Y($.grain),
      outputDither: Y(+!!$.outputDither),
      grainSeed: Y(0),
    },
    dt = (e) => {
      let t = new Dn(1, 1, _ ? { type: O, format: A, depthBuffer: !1 } : { type: C, depthBuffer: !1 });
      return (
        (t.texture.minFilter = t.texture.magFilter = f),
        (t.texture.generateMipmaps = !1),
        (t.texture.name = e),
        t
      );
    },
    ft = Array.from({ length: 6 }, (e, t) => ({ rt: dt(`bloomDown${t}`), texel: Y(new on()) })),
    pt = Array.from({ length: 5 }, (e, t) => ({ rt: dt(`bloomUp${t}`) })),
    mt = (e) => {
      let t = W(e.r, W(e.g, e.b)),
        n = ut.threshold.mul(ut.knee).add(1e-4),
        r = _L(t.sub(ut.threshold).add(n), 0, n.mul(2));
      return e.mul(W(r.mul(r).div(n.mul(4)), t.sub(ut.threshold)).div(W(t, 1e-4)));
    },
    ht = (e) => Q(_ ? a.ditherULP(W(e, Z(0)), a.blueNoise(2)) : e, 1),
    gt = (e, t, n, r) => {
      let i = new Zy();
      return (
        (i.name = r),
        (i.fragmentNode = ZI(() => {
          let r = wR(),
            i = (i, a) => {
              let o = e.sample(r.add(X(i, a).mul(t))).level(0).rgb;
              if (!n) return o;
              let s = W(o.r, W(o.g, o.b));
              return mt(o.mul(HL(U(1), ut.clampMax.div(W(s, 1e-4)))));
            };
          if (n) {
            let e = Z(0),
              t = U(0);
            for (let [n, r] of [
              [-1, -1],
              [1, -1],
              [-1, 1],
              [1, 1],
            ]) {
              let a = i(n, r),
                o = U(1).div(Pe(a).mul(ut.karis).add(1));
              ((e = e.add(a.mul(o))), (t = t.add(o)));
            }
            return ht(e.div(t));
          }
          let a = i(-2, -2),
            o = i(0, -2),
            s = i(2, -2),
            c = i(-2, 0),
            l = i(0, 0),
            u = i(2, 0),
            d = i(-2, 2),
            f = i(0, 2),
            p = i(2, 2),
            m = i(-1, -1),
            h = i(1, -1),
            g = i(-1, 1),
            _ = i(1, 1),
            v = [
              [m.add(h).add(g).add(_), 0.5],
              [a.add(o).add(c).add(l), 0.125],
              [o.add(s).add(l).add(u), 0.125],
              [c.add(l).add(d).add(f), 0.125],
              [l.add(u).add(f).add(p), 0.125],
            ].map(([e, t]) => [e.mul(0.25), t]);
          return ht(v.reduce((e, [t, n]) => e.add(t.mul(n)), Z(0)));
        })()),
        new IT(i)
      );
    },
    _t = (e, t, n, r) => {
      let i = new Zy();
      return (
        (i.name = r),
        (i.fragmentNode = ZI(() => {
          let r = wR(),
            i = (n, i) => e.sample(r.add(X(n, i).mul(t))).level(0).rgb,
            a = i(-1, -1)
              .add(i(1, -1))
              .add(i(-1, 1))
              .add(i(1, 1))
              .add(i(0, -1).add(i(-1, 0)).add(i(1, 0)).add(i(0, 1)).mul(2))
              .add(i(0, 0).mul(4))
              .div(16);
          return ht(G(n.sample(r).level(0).rgb, a, ut.scatter));
        })()),
        new IT(i)
      );
    },
    vt = Y(new on()),
    yt = { scene: gt(we, vt, !0, `bloomDown0`), taa: gt(Ne, vt, !0, `bloomDown0`) },
    bt = [null];
  for (let e = 1; e < 6; e++) bt.push(gt(yR(ft[e - 1].rt.texture), ft[e - 1].texel, !1, `bloomDown${e}`));
  let xt = [];
  for (let e = 4; e >= 0; e--) {
    let t = e === 4 ? ft[e + 1].rt.texture : pt[e + 1].rt.texture;
    xt[e] = _t(yR(t), ft[e + 1].texel, yR(ft[e].rt.texture), `bloomUp${e}`);
  }
  let St = yR(pt[0].rt.texture),
    Ct = Array.from({ length: 6 }, () => [1, 1]),
    wt = null,
    Tt = 0,
    Et = 0,
    Dt = !0,
    Ot = () => ({
      reach: $.bloomFFTReach,
      blades: Math.round($.apertureBlades),
      rotation: ($.apertureRotation * Math.PI) / 180,
      roundness: $.apertureRoundness,
      star: $.bloomStar,
      length: $.bloomStarLength,
      width: $.bloomStarWidth,
      chroma: $.bloomStarChroma,
      scatter: $.bloomScatter,
    });
  function kt() {
    let t =
      $n.warmFFT ||
      ($.bloomMethod === `fft` && ut.bloomOn.value ? Math.min($.bloomFFTSize, nU.bloomFFT ?? 0) : 0);
    if (!t) return 0;
    if (((wt ??= HY(e, ft[0].rt.texture)), $n.warmFFT)) return t;
    if (((Dt || t !== Et) && (wt.requestKernel(t, Ot()), (Et = t), (Dt = !1)), wt.ready(t))) Tt = t;
    else if (!Tt || !wt.ready(Tt)) return -1;
    return Tt;
  }
  let At = Y(new on(1, 1)),
    jt = Y(0),
    Mt = yR(ve.texture),
    Nt = (e) => {
      let t = Q(0).toVar();
      return (
        H(jt.greaterThan(0.5), () => {
          t.assign(Pt(Mt, e, At));
        }).Else(() => {
          t.assign(Mt.sample(e).level(0));
        }),
        t
      );
    },
    Pt = (e, t, n) => {
      let r = t.div(n).sub(0.5),
        i = EL(r),
        a = r.sub(i),
        o = a.mul(a),
        s = o.mul(a),
        c = U(1).sub(a).pow(3).div(6),
        l = s.mul(3).sub(o.mul(6)).add(4).div(6),
        u = s.mul(-3).add(o.mul(3)).add(a.mul(3)).add(1).div(6),
        d = s.div(6),
        f = c.add(l),
        p = u.add(d),
        m = i.add(l.div(f)).sub(0.5).mul(n),
        h = i.add(d.div(p)).add(1.5).mul(n),
        g = (t, n) => e.sample(X(t, n)).level(0);
      return g(m.x, m.y)
        .mul(f.x)
        .add(g(h.x, m.y).mul(p.x))
        .mul(f.y)
        .add(g(m.x, h.y).mul(f.x).add(g(h.x, h.y).mul(p.x)).mul(p.y));
    },
    Ft = {
      on: Y(+!!$.autoExposure),
      key: Y($.aeKey),
      strength: Y($.aeStrength),
      min: Y($.aeMin),
      max: Y($.aeMax),
      speed: Y($.aeSpeed),
      dt: Y(1 / 60),
      reset: Y(1),
    },
    It = [0, 1].map((e) => {
      let t = new Dn(1, 1, { type: C, depthBuffer: !1 });
      return (
        (t.texture.minFilter = t.texture.magFilter = l),
        (t.texture.generateMipmaps = !1),
        (t.texture.name = `autoExposure${e}`),
        t
      );
    }),
    Lt = 0,
    Rt = yR(It[1].texture),
    zt = yR(It[0].texture),
    Bt = (e) => {
      let t = new Zy();
      return (
        (t.name = `autoExposure`),
        (t.fragmentNode = ZI(() => {
          let t = U(0).toVar(),
            n = U(0).toVar();
          QI(9, 16, ({ i: r, j: i }) => {
            let a = X(U(i).add(0.5).div(16), U(r).add(0.5).div(9)),
              o = a.sub(0.5),
              s = wL(CL(o, o).mul(-6)),
              c = Pe(HL(e.sample(a).level(0).rgb, Z(64)));
            (t.addAssign(VL(W(c, 1e-4)).mul(s)), n.addAssign(s));
          });
          let r = t.div(n),
            i = _L(VL(Ft.key).sub(r).mul(Ft.strength), Ft.min, Ft.max),
            a = Rt.sample(X(0.5)).level(0).x,
            o = U(1).sub(wL(Ft.dt.mul(Ft.speed).negate()));
          return Q(K(Ft.reset.greaterThan(0), i, a.add(i.sub(a).mul(o))), r, 0, 1);
        })()),
        new IT(t)
      );
    },
    Vt = { scene: Bt(we), taa: Bt(Ne), bloom: Bt(yR(ft[4].rt.texture)) },
    Ht = [
      [1, !0, 0],
      [2.2, !1, Math.PI / 6],
    ],
    Ut = () => {
      let e = new Dn(1, 1, { type: C, format: te, depthBuffer: !1 });
      return ((e.texture.minFilter = e.texture.magFilter = l), (e.texture.generateMipmaps = !1), e);
    },
    Wt = Ut(),
    Gt = [Ut(), Ut()],
    Kt = Y(new on(1, 1)),
    qt = Y(2),
    Jt = Y(1),
    Yt = (e) => {
      let t = new Zy();
      return (
        (t.name = `glintTiles`),
        (t.fragmentNode = ZI(() => {
          let t = EL(wR().mul(Kt)).mul(8),
            n = U(0).toVar();
          return (
            QI(8, ({ i: r }) => {
              QI(8, ({ i }) => {
                let a = t.add(X(U(i), U(r)).add(0.5)).mul(vt);
                n.assign(W(n, Pe(e.sample(a).level(0).rgb)));
              });
            }),
            Q(n, 0, 0, 1)
          );
        })()),
        new IT(t)
      );
    },
    Xt = (e, t) => {
      let n = new Zy();
      n.name = `glintDilate`;
      let r = yR(e.texture);
      return (
        (n.fragmentNode = ZI(() => {
          let e = wR(),
            n = U(0).toVar();
          for (let i = -8; i <= 8; i++)
            H(U(Math.abs(i)).lessThanEqual(qt), () => {
              n.assign(W(n, r.sample(e.add(X(t[0] * i, t[1] * i).div(Kt))).level(0).x));
            });
          return Q(n, 0, 0, 1);
        })()),
        new IT(n)
      );
    },
    Zt = { scene: Yt(we), taa: Yt(Ne) },
    Qt = Xt(Wt, [1, 0]),
    $t = Xt(Gt[0], [0, 1]),
    en = yR(Gt[1].texture),
    tn = (e, t) => {
      let n = Z(0).toVar(),
        r = EL(wR().div(vt).div(8)).add(0.5).div(Kt),
        i = U(0).toVar();
      return (
        H(ut.glints.greaterThan(0), () => {
          i.assign(
            K(en.sample(r).level(0).x.mul(t).greaterThan(ut.glintThreshold).or(Jt.equal(0)), U(1), U(0)),
          );
        }),
        H(i.greaterThan(0.5), () => {
          let r = wR(),
            i = (n, i) => {
              let a = e.sample(r.add(n.mul(ut.glintSize).mul(vt))).level(0).rgb,
                o = W(Pe(a).mul(t), 1e-4);
              return a
                .mul(HL(U(1), ut.glintClamp.div(o)))
                .mul(nR(W(U(1).sub(ut.glintThreshold.div(o)), 0), ut.glintSoft))
                .mul(i);
            },
            a = Z(0);
          for (let [e, t, n] of Ht)
            for (let r = 0; r < 6; r++) {
              let o = n + (r * Math.PI) / 3;
              a = a.add(i(X(Math.cos(o) * e, Math.sin(o) * e), t ? U(1) : ut.glintHalo));
            }
          (n.assign(a.div(ut.glintHalo.add(1).mul(6))),
            H(ut.glintStar.greaterThan(0), () => {
              let e = Z(0).toVar();
              for (let t = 0; t < 8; t++)
                H(U(t).lessThan(ut.glintArms), () => {
                  let n = ut.glintAngle.add(
                      U(t)
                        .mul(2 * Math.PI)
                        .div(ut.glintArms),
                    ),
                    r = X(vL(n), fR(n)).mul(ut.glintLength);
                  e.addAssign(i(r.mul(3), 0.6).add(i(r.mul(6), 0.25)));
                });
              n.addAssign(e.div(ut.glintArms.mul(0.85)).mul(ut.glintStar));
            }),
            n.assign(
              G(Z(Pe(n)), n, ut.glintSat)
                .mul(ut.glintTint)
                .mul(ut.glints),
            ));
        }),
        n
      );
    },
    nn = 0.2,
    rn = [
      [-0.42, [1, 0.55, 0.3]],
      [-0.75, [0.55, 0.9, 0.5]],
      [-1.25, [0.5, 0.65, 1]],
      [0.55, [0.95, 0.8, 0.45]],
      [-0.22, [1, 0.5, 0.85]],
      [-1.9, [0.6, 0.85, 1]],
      [0.3, [0.8, 0.95, 0.6]],
      [1.35, [1, 0.7, 0.55]],
    ],
    sn = {
      on: Y(+($.flareStrength > 0)),
      strength: Y($.flareStrength),
      threshold: Y($.flareThreshold),
      ghosts: Y($.flareGhosts),
      chroma: Y($.flareChroma),
      halo: Y($.flareHalo),
      haloRadius: Y($.flareHaloRadius),
      aspect: Y(1),
      uvScale: Y(new on(1, 1)),
      texel: Y(new on(1, 1)),
    },
    cn = dt(`flareSource`),
    ln = dt(`lensFlare`),
    un = (e) => {
      let t = new Zy();
      return (
        (t.name = `flareSource`),
        (t.fragmentNode = ZI(() => {
          let t = wR(),
            n = Z(0);
          for (let r of [-1.5, -0.5, 0.5, 1.5])
            for (let i of [-1.5, -0.5, 0.5, 1.5]) {
              let a = e.sample(t.add(X(i, r).mul(vt))).level(0).rgb,
                o = W(a.r, W(a.g, a.b));
              n = n.add(a.mul(W(o.sub(sn.threshold), 0).div(W(o, 1e-4))));
            }
          return ht(HL(n.div(16), Z(256)));
        })()),
        new IT(t)
      );
    },
    dn = { scene: un(we), taa: un(Ne) },
    fn = null,
    pn = !0,
    mn = 0,
    hn = yR(cn.texture),
    gn = new Zy();
  ((gn.name = `lensFlare`),
    (gn.fragmentNode = ZI(() => {
      let e = X(sn.aspect, 1),
        t = wR().sub(0.5).mul(e).toVar(),
        n = (e) => hn.sample(e.mul(sn.uvScale).add(0.5)).level(0).rgb,
        r = sn.chroma.mul(0.05).toVar(),
        i = (e) => Z(n(e.mul(r.add(1))).r, n(e).g, n(e.mul(U(1).sub(r))).b),
        a = Z(0).toVar();
      return (
        rn.forEach(([e, n], r) => {
          H(U(r).lessThan(sn.ghosts), () => {
            a.addAssign(i(t.div(e)).mul(Z(...n).mul(Math.min(1 / (e * e), 4))));
          });
        }),
        H(sn.halo.greaterThan(0), () => {
          let e = t.sub(t.div(W(zL(t), 1e-4)).mul(sn.haloRadius)),
            n = nR(sR(U(1).sub(zL(e).div(0.6))), 5);
          a.addAssign(i(e).mul(n.mul(sn.halo)));
        }),
        ht(a.mul(sn.strength.mul(0.1)))
      );
    })()));
  let _n = new IT(gn),
    vn = yR(ln.texture),
    yn = (e) => ({
      type: `disc`,
      reach: zY,
      radius: Math.round(Math.min($.flareGhostSize, nn) * e * 10) / 10,
      blades: Math.round($.apertureBlades),
      rotation: ($.apertureRotation * Math.PI) / 180,
      roundness: $.apertureRoundness,
    }),
    bn = {
      on: Y(+($.fogDensity > 0)),
      density: Y($.fogDensity),
      height: Y($.fogHeight),
      glow: Y($.fogSunGlow),
      lowSun: Y($.fogLowSun),
    },
    xn = (e) => {
      H(bn.on.greaterThan(0), () => {
        let t = ke.sample(wR()).level(0);
        H(t.lessThan(1), () => {
          let n = AL(wR(), t, w),
            r = T.mul(Q(n, 1)).xyz,
            i = T.mul(Q(0, 0, 0, 1)).xyz,
            o = zL(n),
            s = r.sub(i),
            c = NR.L / 2,
            l = K(eL(s.x).lessThan(1e-4), U(1e-4), s.x),
            d = K(eL(s.z).lessThan(1e-4), U(1e-4), s.z),
            f = U(-c).sub(i.x).div(l),
            p = U(c).sub(i.x).div(l),
            m = U(-c).sub(i.z).div(d),
            h = U(c).sub(i.z).div(d),
            g = W(W(HL(f, p), HL(m, h)), 0).toVar(),
            _ = HL(HL(W(f, p), W(m, h)), 1).toVar();
          H(s.y.lessThan(-1e-4), () => {
            _.assign(HL(_, W(U(NR.seaLevel).sub(i.y).div(s.y), 0)));
          });
          let v = W(_.sub(g), 0).mul(o),
            y = i.y.add(s.y.mul(g.add(_).mul(0.5))),
            b = U(1).sub(bn.lowSun.mul(q(0.08, 0.5, u.sunDir.y))),
            x = bn.density.mul(wL(W(y, 0).negate().div(bn.height))).mul(b),
            S = U(1).sub(wL(x.mul(v).negate())),
            C = r.sub(i).div(W(o, 0.001)),
            E = 0.75,
            D = CL(C, u.sunDir),
            O = U((1 - E * E) / (4 * Math.PI)).div(nR(U(1.5625).sub(D.mul(2 * E)), 1.5)),
            k = a.irradiance(C).add(a.sunRadiance().mul(O).mul(bn.glow));
          e.assign(G(e, k, S));
        });
      });
    },
    Sn = (e, t) =>
      ZI(() => {
        let n = Z(e).toVar();
        (H(ut.bloomOn.greaterThan(0), () => {
          let e = Z(0).toVar(),
            t = U(1).toVar();
          H(ut.fftOn.greaterThan(0), () => {
            let n = Pt(St, wR(), ut.fftTexel);
            (e.assign(n.rgb), t.assign(n.a));
          }).Else(() => {
            e.assign(St.sample(wR()).level(0).rgb);
          });
          let r = G(Z(Pe(e)), e, ut.bloomSat).mul(ut.tint),
            i = W(n.r, W(n.g, n.b)),
            a = mt(n.mul(HL(U(1), ut.clampMax.div(W(i, 1e-4))))).mul(ut.core.mul(U(1).sub(ut.keep)));
          n.assign(n.mul(U(1).sub(ut.bloom.mul(ut.keep).mul(t))).add(r.add(a).mul(ut.bloom)));
        }),
          xn(n));
        let r = K(Ft.on.greaterThan(0), TL(zt.sample(X(0.5)).level(0).x), U(1)).toVar();
        (H(sn.on.greaterThan(0), () => {
          n.addAssign(Pt(vn, wR(), sn.texel).rgb);
        }),
          n.addAssign(tn(t, r)),
          n.mulAssign(r),
          n.mulAssign(ut.wb),
          n.assign(W(G(Z(Pe(n)), n, ut.saturation), Z(0))),
          n.assign(nR(n.div(0.18).add(1e-6), Z(ut.contrast)).mul(0.18)));
        let i = wR().sub(0.5).mul(2).mul(ut.tanHalf),
          a = U(1).div(CL(i, i).add(1));
        return n.mul(G(U(1), a.mul(a), ut.vignette));
      })(),
    Cn = { strength: Y(0), size: Y(2) },
    wn = new kn(
      new Uint8Array([
        0, 0, 0, 255, 255, 0, 0, 255, 0, 255, 0, 255, 255, 255, 0, 255, 0, 0, 255, 255, 255, 0, 255, 255, 0,
        255, 255, 255, 255, 255, 255, 255,
      ]),
      2,
      2,
      2,
    ),
    Tn = (e) => (
      (e.format = j),
      (e.type = g),
      (e.minFilter = e.magFilter = f),
      (e.wrapS = e.wrapT = e.wrapR = s),
      (e.generateMipmaps = !1),
      (e.unpackAlignment = 1),
      (e.needsUpdate = !0),
      e
    ),
    En = bR(Tn(wn)),
    On = (e) =>
      ZI(() => {
        let t = Q(e).toVar();
        return (
          H(Cn.strength.greaterThan(0), () => {
            let e = sR(t.rgb),
              n = En.sample(e.mul(Cn.size.sub(1).div(Cn.size)).add(U(0.5).div(Cn.size))).level(0).rgb;
            t.assign(Q(G(e, n, Cn.strength), t.a));
          }),
          t
        );
      })(),
    jn = new Map();
  async function Mn(e) {
    if (!e || e === `nessuna`) {
      Cn.strength.value = 0;
      return;
    }
    let t = jn.get(e);
    if (!t) {
      let n = (c ?? (await (await fetch(`/assets/lut/luts.json`)).json())).find((t) => t.name === e);
      if (!n) return;
      let r = new Uint8Array(await (await fetch(`/assets/lut/${e}.bin`)).arrayBuffer());
      ((t = Tn(new kn(r, n.size, n.size, n.size))), (t.name = `lut_${e}`), jn.set(e, t));
    }
    $.lut === e && ((En.value = t), (Cn.size.value = t.image.width), (Cn.strength.value = $.lutStrength));
  }
  let Nn = (e) =>
      ZI(() => {
        let t = Q(e).toVar(),
          n = ML(J(cR.x).add(J(cR.y).mul(8192)).add(J(ut.grainSeed))).sub(0.5),
          r = Pe(t.rgb),
          i = U(1).sub(r.mul(2).sub(1).pow(2)).mul(0.7).add(0.3),
          a = sH(d, cR.xy),
          o = DL(cH(a, 0).add(u.noiseShift).add(0.37))
            .add(DL(cH(a, 1).add(u.noiseShift).add(0.71)))
            .sub(1);
        return Q(t.rgb.add(n.mul(ut.grain).mul(i)).add(o.div(255).mul(ut.outputDither)), 1);
      })(),
    Pn = ZI(() => {
      let e = wR(),
        t = pe[1].node.sample(e).level(0);
      return K(e.x.lessThan(0.5), t.rgb.div(W(t.a, 0.001)), Z(t.a));
    })(),
    Fn = (e) =>
      Q(
        K(
          p.equal(BR.sideBlur),
          Pn,
          K(
            p.equal(BR.bloom),
            St.sample(wR()).level(0).rgb,
            K(p.equal(BR.contact), Z(ue.sample(wR()).level(0).x), e),
          ),
        ),
        1,
      ),
    In = new CI(e);
  In.outputColorTransform = !1;
  let Ln = { ACES: 4, AgX: 6, Neutral: 7 },
    Rn = {},
    zn = { TAA: () => lt(Ke), FXAA: () => lt(qe), nessuno: () => lt(we.sample(Ge).level(0).rgb) },
    Bn = $.aa;
  function Vn(e) {
    (e === `SMAA` && (e = `FXAA`), e !== `TAA` && e !== `FXAA` && (e = `nessuno`));
    let t = Ln[$.toneMapping] ? $.toneMapping : `ACES`;
    ((Rn[`${e} ${t}`] ??= Nn(On(aR(Fn(Sn(zn[e](), e === `TAA` ? Ne : we)), Ln[t], tt)))),
      (Bn = e),
      (Ce.reset.value = 1),
      (In.outputNode = Rn[`${e} ${t}`]),
      (In.needsUpdate = !0));
  }
  Vn($.aa);
  function Hn() {
    let e = Math.round(1 / Ce.dofScale.value);
    (Ce.halfSize.value.set(Math.max(1, Math.floor(h.x / e)), Math.max(1, Math.floor(h.y / e))),
      Ze.setSize(Ce.halfSize.value.x, Ce.halfSize.value.y),
      Qe.setSize(Ce.halfSize.value.x, Ce.halfSize.value.y));
  }
  let Un = null,
    Wn = null,
    Gn = () =>
      +(Bn === `TAA`) |
      (ie.on.value || ie.aoOn.value ? 2 : 0) |
      (Be.on.value ? 4 : 0) |
      (ut.glints.value > 0 ? 8 : 0) |
      ($n.ssr ? 16 : 0) |
      (u.godRays.value > 0 ? 32 : 0) |
      (sn.on.value ? 64 : 0) |
      (ut.bloomOn.value ? 128 : 0) |
      ($.bloomMethod === `fft` ? 256 : 0) |
      (nU.ssrScale < 0.5 ? 512 : 0) |
      (Un && Wn.volume ? 1024 : 0) |
      (Un && Wn.volume && Wn.look === `lite` ? 2048 : 0),
    Kn = -1,
    qn = (e, t, n, r) => e.setSize(t ? Math.max(1, n) : 1, t ? Math.max(1, r) : 1),
    Jn = 2;
  function Yn(e, t, r) {
    let i = n.position,
      a = Math.hypot(
        Math.max(0, Math.abs(i.x) - NR.L / 2),
        Math.max(0, i.y - NR.seaLevel - 2),
        Math.max(0, Math.abs(i.z) - NR.L / 2),
      ),
      o = a > (Jn === 4 ? 28 : 34),
      s = a > (Jn >= 3 ? 13 : 17),
      c = Math.max(2, Math.floor(Math.min(e, t) / 180)),
      l = nU.ssrScale < 0.5 ? 4 : Math.min(c, o ? 4 : s ? 3 : 2);
    (l !== Jn && (ye = !1),
      (Jn = l),
      qn(ve, r, Math.floor(e / l), Math.floor(t / l)),
      At.value.set(1 / ve.width, 1 / ve.height));
  }
  function Xn(e, t) {
    (`${e}${t}${Gn()}${Kn}`, (Kn = Gn()));
    let n = !!(Kn & 1),
      r = !!(Kn & 2),
      i = !!(Kn & 4),
      a = !!(Kn & 8),
      o = !!(Kn & 16),
      s = !!(Kn & 32),
      c = !!(Kn & 64),
      l = !!(Kn & 128),
      u = l && !(Kn & 256);
    (h.set(e, t),
      (v.texture.mipmaps = Array.from(
        { length: Math.min(5, Math.floor(Math.log2(Math.max(e, t, 1))) + 1) },
        () => ({}),
      )),
      Ce.size.value.set(e, t),
      (Ce.reset.value = 1),
      v.setSize(e, t));
    for (let n of [y, b]) ((n.image.width = e), (n.image.height = t), (n.needsUpdate = !0));
    for (let r of Ae) qn(r, n, e, t);
    (qn(Te, n, e, t), qn(ae, r, e >> 1, t >> 1), qn(Ve, i, e >> 1, t >> 1));
    let d = Math.ceil(e / 8),
      f = Math.ceil(t / 8);
    for (let e of [Wt, ...Gt]) qn(e, a, d, f);
    (Kt.value.set(d, f),
      Hn(),
      Yn(e, t, o),
      (jt.value = 1),
      (ye = !1),
      qn(xe, s, e >> 1, t >> 1),
      Un?.setSize(e, t, !!(Kn & 1024), !!(Kn & 2048)),
      vt.value.set(1 / e, 1 / t),
      qn(cn, c, e >> 2, t >> 2),
      qn(ln, c, e >> 3, t >> 3),
      sn.texel.value.set(1 / Math.max(1, e >> 3), 1 / Math.max(1, t >> 3)),
      (sn.aspect.value = e / t));
    let p = e,
      m = t;
    for (let e = 0; e < 6; e++)
      ((p = Math.max(1, p >> 1)),
        (m = Math.max(1, m >> 1)),
        qn(ft[e].rt, l, p, m),
        ft[e].texel.value.set(1 / p, 1 / m),
        (Ct[e] = [p, m]),
        e < 5 && qn(pt[e].rt, u, p, m));
    let g = e,
      _ = t;
    for (let e = 0; e < 3; e++)
      (me[e].srcTexel.value.set(1 / g, 1 / _),
        (g = Math.max(1, g >> 1)),
        (_ = Math.max(1, _ >> 1)),
        me[e].rt.setSize(g, _),
        pe[e].texel.value.set(1 / g, 1 / _));
  }
  let Zn = new dr(),
    Qn = performance.now(),
    $n = {
      ssr: $.ssr,
      sideBlur: !0,
      dof: !0,
      warmDof: 0,
      warmFFT: 0,
      warmAll: !1,
      waterMotion: $.taaWaterMotion,
    },
    er = new An(),
    tr = 0,
    nr = 0,
    rr = new _a(),
    ir = new ai(),
    ar = () => {
      if ($n.warmAll) return !0;
      rr.setFromProjectionMatrix(er);
      for (let e of Wn.clouds)
        if (
          e.on &&
          e.R > 0 &&
          (ir.center.set(e.x, e.y, e.z), (ir.radius = e.R * 1.25), rr.intersectsSphere(ir))
        )
          return !0;
      return !1;
    };
  function or() {
    let r = e.autoClear,
      i = e.getClearAlpha();
    e.getClearColor(Zn);
    let a = Bn === `TAA`;
    if ((n.updateMatrixWorld(), er.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), a)) {
      let [e, t] = Je[tr % Je.length];
      n.setViewOffset(h.x, h.y, e, t, h.x, h.y);
    }
    tr++;
    let o = u.time.value - nr;
    ((nr = u.time.value),
      (Ce.waterMove.value = a && $n.waterMotion && o > 0 && o < 0.25 ? o : 0),
      (Ce.near.value = n.near),
      (Ce.far.value = n.far),
      (Ce.lens.value = $.dofAperture * 0.5 * 0.5 * h.y * n.projectionMatrix.elements[5]));
    let s = Math.max($.dofFocusRange, 0);
    ((Ce.nearI.value = 1 / Math.max(Ce.focus.value - s, 0.05)), (Ce.farI.value = 1 / (Ce.focus.value + s)));
    let c = Math.min(($.dofMaxBlur * h.y) / 1080, Ce.lens.value * Ce.farI.value);
    Ce.dofScale.value !== nU.dofScale && ((Ce.dofScale.value = nU.dofScale), Hn());
    let l = QY($.dofNearRamp, $.dofNearFrom, $.dofNearFull, h.y, Ce.dofScale.value);
    ((Ce.nearK.value = l.k),
      (Ce.nearB.value = l.b),
      (Ce.radius.value = c * Ce.dofScale.value),
      (Ce.dofOn.value = c > 1 && $n.dof ? 1 : 0));
    let d = (nU.dofLodPx * h.y) / 1080,
      f = Ce.farI.value - d / Math.max(Ce.lens.value, 1e-6);
    ((u.dofLodDist.value = Ce.dofOn.value && Number.isFinite(d) && c > d && f > 1e-4 ? 1 / f : 1e6),
      w.value.copy(n.projectionMatrixInverse),
      T.value.copy(n.matrixWorld),
      a && Ce.reproject.value.multiplyMatrices(Ce.prevVP.value, n.matrixWorld).multiply(w.value),
      M.value.copy(n.matrixWorldInverse),
      ie.proj.value.copy(n.projectionMatrix),
      ie.sunView.value.copy(u.sunDir.value).transformDirection(n.matrixWorldInverse),
      (k.value = n.near),
      (ee.value = n.far),
      (u.noiseShift.value = a ? (tr * 0.6180339887498949) % 1 : 0),
      Gn() !== Kn && Xn(h.x, h.y));
    let p = $n.cropWater(),
      m = !$n.wallsVisible || $n.wallsVisible(),
      g = $n.ssr && p;
    (g && Yn(h.x, h.y, !0),
      n.layers.set(0),
      e.setClearColor(0, 0),
      (v.texture.generateMipmaps = g),
      e.setRenderTarget(v),
      e.render(t, n),
      (v.texture.generateMipmaps = !1),
      (ie.on.value || ie.aoOn.value) &&
        (e.setRenderTarget(ae),
        le.render(e),
        e.setRenderTarget(v),
        (e.autoClear = !1),
        fe.render(e),
        (e.autoClear = r)));
    let _ = (p && u.depthBlur.value > 0) || m;
    if ($n.sideBlur && _) for (let t of me) (e.setRenderTarget(t.rt), t.quad.render(e));
    if (
      (g
        ? (e.setRenderTarget(ve), e.render(be, n), (ye = !1))
        : p && !ye && (e.setRenderTarget(ve), e.clear(), (ye = !0)),
      u.godRays.value > 0 && Se.children.length && m && (e.setRenderTarget(xe), e.render(Se, n)),
      e.setRenderTarget(v),
      (p || m) && e.copyFramebufferToTexture(y),
      e.copyFramebufferToTexture(b),
      n.layers.set(2),
      (e.autoClear = !1),
      e.setRenderTarget(v),
      (t.matrixWorldAutoUpdate = !1),
      e.render(t, n),
      (t.matrixWorldAutoUpdate = !0),
      (e.autoClear = r),
      n.layers.set(0),
      Kn & 1024 &&
        ar() &&
        Un.render(e, v, {
          density: $.cloudsDensity,
          time: (performance.now() / 1e3) % 3600,
          baseY: NR.seaLevel + $.cloudsHeight - 3,
          lite: !!(Kn & 2048),
        }),
      a)
    ) {
      for (let e of Ee.children) {
        let t = e.userData.source;
        ((e.visible = t.visible), t.count !== void 0 && (e.count = t.count));
      }
      (De?.prepare(), n.layers.set(0), e.setClearColor(0, 0), e.setRenderTarget(Te));
      let t = e.autoClearDepth,
        i = e.autoClearStencil;
      ((e.autoClear = !0),
        (e.autoClearDepth = !1),
        (e.autoClearStencil = !1),
        e.render(Ee, n),
        De?.commit(),
        (e.autoClear = r),
        (e.autoClearDepth = t),
        (e.autoClearStencil = i),
        n.clearViewOffset(),
        (Me.value = Ae[1 - je].texture),
        (Ne.value = Ae[je].texture),
        e.setRenderTarget(Ae[je]),
        ze.render(e),
        (je ^= 1));
    }
    if (Ce.dofOn.value || $n.warmDof) {
      (e.setRenderTarget(Ze), (a ? ct.taa : ct.scene).render(e), e.setRenderTarget(Qe));
      let t = $n.warmDof || Math.min(5, Math.max(2, Math.ceil(Ce.radius.value / 2.5) + 1));
      (st[t] ??= ot(t)).render(e);
    }
    let x = kt(),
      S = x < 0;
    if (
      (S && ((x = 0), (ut.bloomOn.value = 0)),
      (ut.fftOn.value = +!!x),
      (ut.core.value = x && !$n.warmFFT ? wt.core(x) : 0),
      (ut.karis.value = x ? $.bloomFFTAntiFlicker : 1),
      x)
    ) {
      let { W: t, H: n } = wt.setLayout(x, $.bloomFFTReach, h.x, h.y);
      ut.fftTexel.value.set(1 / t, 1 / n);
      let r = 0;
      for (; r < 5 && Ct[r + 1][0] >= t && Ct[r + 1][1] >= n;) r++;
      (e.setRenderTarget(ft[0].rt), (a ? yt.taa : yt.scene).render(e));
      for (let t = 1; t <= r; t++) (e.setRenderTarget(ft[t].rt), bt[t].render(e));
      (wt.run(x, ft[r].rt.texture), (St.value = wt.texture));
    } else if (ut.bloomOn.value) {
      ((St.value = pt[0].rt.texture), e.setRenderTarget(ft[0].rt), (a ? yt.taa : yt.scene).render(e));
      for (let t = 1; t < 6; t++) (e.setRenderTarget(ft[t].rt), bt[t].render(e));
      for (let t = 4; t >= 0; t--) (e.setRenderTarget(pt[t].rt), xt[t].render(e));
    }
    if (sn.on.value) {
      fn ??= HY(e, cn.texture, { nmax: 256, name: `flareFFT`, margin: nn });
      let { W: t, H: n, pad: r } = fn.setLayout(256, zY, h.x, h.y),
        i = n - 2 * r;
      (sn.uvScale.value.set((t - 2 * r) / (t * sn.aspect.value), i / n),
        (pn || i !== mn) && (fn.requestKernel(256, yn(i)), (pn = !1), (mn = i)),
        e.setRenderTarget(cn),
        (a ? dn.taa : dn.scene).render(e),
        fn.run(256, cn.texture),
        (hn.value = fn.texture),
        e.setRenderTarget(ln),
        _n.render(e));
    }
    if (Ft.on.value) {
      let t = performance.now();
      ((Ft.dt.value = Math.min((t - Qn) / 1e3, 0.1)),
        (Qn = t),
        (Rt.value = It[1 - Lt].texture),
        (zt.value = It[Lt].texture),
        e.setRenderTarget(It[Lt]),
        (ut.bloomOn.value && ut.keep.value && !x ? Vt.bloom : a ? Vt.taa : Vt.scene).render(e),
        (Lt ^= 1),
        (Ft.reset.value = 0));
    }
    if ((Be.on.value && (e.setRenderTarget(Ve), Ue.render(e)), ut.glints.value > 0)) {
      let t =
          (ut.glintStar.value > 0 ? Math.max(2.2, 6 * ut.glintLength.value) : 2.2) * ut.glintSize.value + 1,
        n = Math.ceil(t / 8);
      ((Jt.value = +(n <= 8)),
        Jt.value &&
          ((qt.value = n),
          e.setRenderTarget(Wt),
          (a ? Zt.taa : Zt.scene).render(e),
          e.setRenderTarget(Gt[0]),
          Qt.render(e),
          e.setRenderTarget(Gt[1]),
          $t.render(e)));
    }
    let C = Math.tan(an.degToRad(n.fov) * 0.5);
    (ut.tanHalf.value.set(C * n.aspect, C),
      (ut.grainSeed.value = (tr % 64) * 131071),
      e.setRenderTarget(null),
      In.render(),
      S && (ut.bloomOn.value = 1),
      a && (Ce.reset.value = 0),
      Ce.prevVP.value.copy(er),
      e.setClearColor(Zn, i));
  }
  function sr(e, t) {
    let n = e.material,
      r = new Zy();
    r.name = `${n.name}Reactive`;
    let i = e.userData.reactiveVertexNode ?? n.vertexNode;
    (i && (r.vertexNode = i),
      n.positionNode && (r.positionNode = n.positionNode),
      (r.fragmentNode = Q(U(t), 0, 0, 0)),
      (r.side = n.side),
      (r.depthWrite = !1),
      (r.blending = 5),
      (r.blendEquation = 104),
      (r.blendSrc = r.blendDst = 201));
    let a = new Vi(e.geometry, r);
    ((a.frustumCulled = !1), e.count !== void 0 && (a.count = e.count), (a.userData.source = e), Ee.add(a));
  }
  function cr() {
    ((ut.bloom.value = $.bloomStrength),
      (ut.bloomOn.value = +($.bloomStrength > 0)),
      (ut.threshold.value = $.bloomThreshold),
      (ut.keep.value = $.bloomThreshold > 0 ? 0 : 1),
      (ut.scatter.value = $.bloomScatter),
      (ut.glints.value = $.bloomGlints),
      (ut.glintThreshold.value = $.bloomGlintThreshold),
      (ut.glintSize.value = $.bloomGlintSize),
      (ut.glintStar.value = $.bloomGlintStar),
      (ut.knee.value = $.bloomKnee),
      (ut.clampMax.value = $.bloomClamp),
      ut.tint.value.set($.bloomTint),
      (ut.bloomSat.value = $.bloomSaturation),
      (ut.glintHalo.value = $.bloomGlintHalo),
      (ut.glintSoft.value = $.bloomGlintSoftness),
      (ut.glintClamp.value = $.bloomGlintClamp),
      ut.glintTint.value.set($.bloomGlintTint),
      (ut.glintSat.value = $.bloomGlintSaturation),
      (ut.glintArms.value = $.bloomGlintArms),
      (ut.glintAngle.value = ($.bloomGlintAngle * Math.PI) / 180),
      (ut.glintLength.value = $.bloomGlintLength));
    for (let e of it) at(e);
    ((Dt = !0),
      (Cn.strength.value = $.lut !== `nessuna` && En.value !== wn ? $.lutStrength : 0),
      (ut.saturation.value = $.saturation),
      (ut.contrast.value = $.contrast),
      (ut.vignette.value = $.vignette),
      (ut.grain.value = $.grain),
      (ut.outputDither.value = +!!$.outputDither),
      $.autoExposure && !Ft.on.value && (Ft.reset.value = 1),
      (Ft.on.value = +!!$.autoExposure),
      (Ft.key.value = $.aeKey),
      (Ft.strength.value = $.aeStrength),
      (Ft.min.value = $.aeMin),
      (Ft.max.value = $.aeMax),
      (Ft.speed.value = $.aeSpeed),
      (ie.on.value = +($.contactShadows > 0)),
      (ie.strength.value = $.contactShadows),
      (ie.aoOn.value = +($.aoStrength > 0)),
      (ie.aoStrength.value = $.aoStrength),
      (ie.aoRadius.value = $.aoRadius),
      (ie.length.value = $.contactLength),
      (ie.thickness.value = $.contactThickness),
      (sn.on.value = +($.flareStrength > 0)),
      (sn.strength.value = $.flareStrength),
      (sn.threshold.value = $.flareThreshold),
      (sn.ghosts.value = $.flareGhosts),
      (sn.chroma.value = $.flareChroma),
      (sn.halo.value = $.flareHalo),
      (sn.haloRadius.value = $.flareHaloRadius),
      (pn = !0),
      (bn.on.value = +($.fogDensity > 0)),
      (bn.density.value = $.fogDensity),
      (bn.height.value = $.fogHeight),
      (bn.glow.value = $.fogSunGlow),
      (bn.lowSun.value = $.fogLowSun),
      (Be.amount.value = $.heatHaze),
      (Be.on.value = +($.heatHaze > 0)));
    let e = $.temperature,
      t = $.tint,
      n = new N(1 + 0.18 * e + 0.04 * t, 1 - 0.08 * t, 1 - 0.18 * e + 0.04 * t);
    ut.wb.value.copy(n.divideScalar(0.2126 * n.x + 0.7152 * n.y + 0.0722 * n.z));
  }
  (cr(), Mn($.lut));
  function lr(e) {
    Ce.focus.value = e;
  }
  function ur() {
    let e = [2, 3, 4, 5].map((e) => ({
        label: `bokeh ${e} rings`,
        apply() {
          $n.warmDof = e;
        },
        restore() {
          $n.warmDof = 0;
        },
      })),
      t = $.bloomMethod === `fft` ? Math.min($.bloomFFTSize, nU.bloomFFT ?? 0) : 0;
    return (
      t &&
        e.push({
          label: `bloom FFT ${t}`,
          apply() {
            $n.warmFFT = t;
          },
          restore() {
            $n.warmFFT = 0;
          },
        }),
      e
    );
  }
  return {
    get aaMode() {
      return Bn;
    },
    trackDuck(e) {
      De = tX(Ee, e, Ce);
    },
    get fftBloom() {
      return wt;
    },
    get fftSize() {
      return ut.fftOn.value ? Tt || $n.warmFFT : 0;
    },
    get frameIndex() {
      return tr;
    },
    set frameIndex(e) {
      tr = e;
    },
    render: or,
    setSize: Xn,
    setAA: Vn,
    setFocus: lr,
    setGrade: cr,
    setLUT: Mn,
    markReactive: sr,
    sampleBlur: _e,
    warmVariants: ur,
    sceneRT: v,
    ssrRT: ve,
    ssrScene: be,
    raysScene: Se,
    raysRT: xe,
    levels: pe,
    size: h,
    state: $n,
    compactHDR: _,
    dof: Ce,
    post: ut,
    bloomRT: { down: ft.map((e) => e.rt), up: pt.map((e) => e.rt) },
    contactRT: ae,
    contact: ie,
    haze: Be,
    fog: bn,
    autoExposure: Ft,
    aeRT: It,
    flare: sn,
    flareRT: ln,
    get flareFFT() {
      return fn;
    },
    async readExposure() {
      if (!Ft.on.value) return null;
      let t = await e.readRenderTargetPixelsAsync(It[1 - Lt], 0, 0, 1, 1);
      return { ev: qr.fromHalfFloat(t[0]), logLum: qr.fromHalfFloat(t[1]) };
    },
    dofRT: { pre: Ze, bokeh: Qe },
    taa: { rts: Ae, maskRT: Te },
    ssrTexture: yR(ve.texture),
    sampleSSR: Nt,
    raysTexture: yR(xe.texture),
    sceneColorTexture: yR(v.texture),
    refractionColor: y,
    refractionDepth: b,
    sceneDepthTexture: yR(v.depthTexture),
    setClouds(e) {
      ((Wn = e), (Un = ZY({ U: u, lighting: a, depth: ke, projInv: w, camWorld: T, clouds: e })), (Kn = -1));
    },
  };
}
var iX = 4,
  aX = 0.16,
  oX = 0.35,
  sX = 1,
  cX = 0.15,
  lX = 0.5,
  uX = 0.5,
  dX = 0.012,
  fX = aX / Math.hypot(oX, sX),
  pX = (2 * Math.PI) / 0.11,
  mX = Math.sqrt(9.81 * pX + (0.074 / 1e3) * pX ** 3);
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
function wX(e, t, n, r = null) {
  let { U: i, T: a } = t,
    o = NR.L,
    s = new Dn(vX, vX, { type: C, format: re, depthBuffer: !1 });
  ((s.texture.minFilter = m),
    (s.texture.magFilter = f),
    (s.texture.generateMipmaps = !0),
    (s.texture.mipmaps = xX(yX)));
  let c = new pr(),
    l = new Bs(-1, 1, 1, -1, 0, 1),
    u = gX,
    d = 0,
    p = EX(gX),
    h = new pi();
  (h.setAttribute(`position`, p.attributes.position), h.setIndex(p.index));
  let g = () => {
    (TX(p, gX, o, t.cpu.info, d), h.setDrawRange(0, p.userData.still * 3));
  };
  g();
  let _ = (e) => {
      let t = DR(X(), `vCausticRef`),
        s = DR(X(), `vCausticHit`),
        c = e === null ? null : DR(U(), `vCausticAtt`),
        l = new Zy();
      ((l.name = `caustics`),
        (l.transparent = !0),
        (l.blending = 5),
        (l.blendEquation = 100),
        (l.blendSrc = 201),
        (l.blendDst = 201),
        (l.depthTest = !1),
        (l.depthWrite = !1),
        (l.side = 2),
        (l.forceSinglePass = !0),
        (l.vertexNode = ZI(() => {
          let l = $L.xy.mul(o).toVar(),
            u = l.div(o).add(0.5).toVar(),
            d = a.comp.sample(u).level(0).toVar(),
            f = n.decodeDepth(a.bakeInfo.sample(u).level(0).x).toVar(),
            p = W(d.x.add(f), 0).toVar(),
            m = (e === null ? p : HL(p, e)).toVar(),
            h = X(l).toVar(),
            g = X(l).toVar();
          return (
            H(p.greaterThan(0), () => {
              let e = i.time.div(RR.loop),
                t = X(l.x.mul(0.8).sub(l.y.mul(0.6)), l.x.mul(0.6).add(l.y.mul(0.8))),
                n = aH(a.detail.sample(Z(t.div(RR.patch * 0.41), e.add(0.37))).level(0).xy),
                o = G(U(0.14), U(1), q(0.008, 0.1, p)),
                s = aH(a.detail.sample(Z(l.div(RR.patch), e)).level(0).xy)
                  .add(X(n.x.mul(0.8).add(n.y.mul(0.6)), n.y.mul(0.8).sub(n.x.mul(0.6))).mul(0.55))
                  .mul(i.detailStrength.mul(i.detailNorm).mul(0.055))
                  .mul(o),
                c = r ? r.sampleSlope(l).mul(q(0.01, 0.05, p)) : X(0),
                f = d.yz.add(c).add(s),
                _ = XL(Z(f.x.negate(), 1, f.y.negate())),
                v = i.sunDir.negate(),
                y = iR(v, _, SX),
                b = iR(v, Z(0, 1, 0), SX),
                x = m.div(W(y.y.negate(), 0.1)),
                S = a.body.sample(u).level(0),
                C = wL(
                  S.x
                    .mul(i.sedDensity)
                    .mul(m)
                    .add(S.y.mul(i.whiteDensity).mul(HL(m, i.whiteDepth)))
                    .negate(),
                );
              (h.assign(l.add(b.xz.mul(m.div(b.y.negate())))), g.assign(G(h, l.add(y.xz.mul(x)), C)));
            }),
            s.assign(g),
            t.assign(h),
            c && c.assign(K(f.greaterThan(0.03), U(1), U(0))),
            Q(g.x.div(o).mul(2), g.y.div(o).mul(-2), 0, 1)
          );
        })()),
        (l.fragmentNode = ZI(() => {
          let e = (e, t) => eL(e.x.mul(t.y).sub(e.y.mul(t.x))),
            n = e(bL(t), xL(t)),
            r = e(bL(s), xL(s)),
            i = HL(n.div(W(r, 1e-10)), 16);
          return Q(c ? i.mul(c) : i, 0, 0, 1);
        })()));
      let u = new Vi(e === null ? p : h, l);
      return ((u.frustumCulled = !1), u);
    },
    v = _(null);
  c.add(v);
  let y = new ir();
  ((y.renderOrder = 1), c.add(y));
  let b = new Dn(256, 256, { type: C, format: te, depthBuffer: !1 });
  ((b.texture.minFilter = b.texture.magFilter = f), (b.texture.generateMipmaps = !1));
  let x = new pr(),
    S = _(CX);
  x.add(S);
  let w = () => {
      let e = new Dn(256, 256, { type: C, format: te, depthBuffer: !1 });
      return (
        (e.texture.minFilter = m),
        (e.texture.magFilter = f),
        (e.texture.generateMipmaps = !0),
        (e.texture.mipmaps = xX(bX)),
        e
      );
    },
    T = [w(), w()],
    E = 0,
    D = -1,
    O = yR(b.texture),
    k = yR(T[1].texture),
    A = Y(1),
    j = new Zy();
  ((j.name = `shaftSmooth`),
    (j.fragmentNode = ZI(() => Q(G(k.sample(wR()).level(0).x, O.sample(wR()).level(0).x, A), 0, 0, 1))()));
  let ee = new IT(j),
    M = new dr(),
    ne = new dr(0, 1, 0),
    ie = yR(s.texture),
    ae = yR(T[0].texture);
  return (
    (a.caustics = ie),
    {
      sample: (e, t = U(0)) => {
        let n = W(t, 0),
          r = W(VL(n.mul(i.causticDepthBlur).add(1)).sub(i.causticLodBias), 0),
          a = e.div(o).add(0.5),
          s = Z(ie.sample(a).level(r).x).toVar();
        return (
          H(i.causticDispersion.greaterThan(0), () => {
            let e = i.sunDir.xz,
              t = W(zL(e), 0.001),
              c = W(n, pR(n).mul(0.55)).mul(q(0.03, 0.14, n)),
              l = e.div(t).mul(c.mul(i.causticDispersion).mul(0.022)).div(o);
            (s.x.assign(ie.sample(a.add(l)).level(r).x), s.z.assign(ie.sample(a.sub(l)).level(r).x));
          }),
          G(Z(1), s, wL(n.negate().div(W(i.causticDepthFade, 0.01))))
        );
      },
      sampleWithFish: (e, t = U(0)) => {
        let n = W(t, 0),
          r = W(VL(n.mul(i.causticDepthBlur).add(1)).sub(i.causticLodBias), 0),
          a = e.div(o).add(0.5),
          s = ie.sample(a).level(r).toVar(),
          c = Z(s.x).toVar();
        return (
          H(i.causticDispersion.greaterThan(0), () => {
            let e = i.sunDir.xz,
              t = W(zL(e), 0.001),
              s = W(n, pR(n).mul(0.55)).mul(q(0.03, 0.14, n)),
              l = e.div(t).mul(s.mul(i.causticDispersion).mul(0.022)).div(o);
            (c.x.assign(ie.sample(a.add(l)).level(r).x), c.z.assign(ie.sample(a.sub(l)).level(r).x));
          }),
          { caust: G(Z(1), c, wL(n.negate().div(W(i.causticDepthFade, 0.01)))), fish: s.y }
        );
      },
      setShadowCaster(e) {
        (y.clear(), e && y.add(e));
      },
      sampleShaft: (e, t = U(0)) => ae.sample(e.div(o).add(0.5)).level(t).x,
      SHAFT_DEPTH: CX,
      shaftTexture: b.texture,
      texture: s.texture,
      mesh: v,
      scene: c,
      camera: l,
      setGrid(e) {
        if (e === u) return;
        u = e;
        let n = v.geometry,
          r = p;
        (e !== _X && ((r = EX(e)), TX(r, e, o, t.cpu.info, d)), (v.geometry = r), n !== p && n.dispose());
      },
      setReach(e) {
        e !== d && ((d = e), g(), v.geometry !== p && TX(v.geometry, u, o, t.cpu.info, d));
      },
      get grid() {
        return u;
      },
      setResolution(e) {
        s.width !== e && (s.setSize(e, e), (i.causticLodBias.value = Math.log2(vX / e)));
      },
      render({ shafts: t = !0 } = {}) {
        let n = e.getClearAlpha();
        if (
          (e.getClearColor(M),
          e.setClearColor(ne, 1),
          e.setRenderTarget(s),
          (y.visible = i.fishShadow.value > 0),
          e.render(c, l),
          e.setClearColor(0, 0),
          i.godRays.value > 0 && t)
        ) {
          (e.setRenderTarget(b), e.render(x, l));
          let t = performance.now() / 1e3;
          ((A.value = D < 0 ? 1 : 1 - Math.exp(-(t - D) / Math.max(i.godRaysSmooth.value, 0.001))), (D = t));
          let n = T[1 - E];
          ((k.value = T[E].texture), e.setRenderTarget(n), ee.render(e), (E ^= 1), (ae.value = n.texture));
        } else D = -1;
        (e.setRenderTarget(null), e.setClearColor(M, n));
      },
    }
  );
}
function TX(e, t, n, r, i = 0) {
  let a = PR.N,
    o = (e, t) => r[(Math.min(Math.max(t, 0), a - 1) * a + Math.min(Math.max(e, 0), a - 1)) * 2],
    s = (e, t) => {
      let r = (e / n + 0.5) * a - 0.5,
        i = (t / n + 0.5) * a - 0.5,
        s = Math.floor(r),
        c = Math.floor(i),
        l = r - s,
        u = i - c,
        d =
          (((o(s, c) * (1 - l) + o(s + 1, c) * l) * (1 - u) +
            (o(s, c + 1) * (1 - l) + o(s + 1, c + 1) * l) * u) /
            255) *
            2 -
          1;
      return Math.sign(d) * d * d * PR.dMax;
    },
    c = t + 1,
    l = e.index.array,
    u = e.attributes.position.array,
    d = new Uint8Array(c * c);
  for (let e = 0; e < c * c; e++) {
    let t = s(u[e * 3] * n, u[e * 3 + 1] * n);
    d[e] = t > 0 ? 3 : +(t > -i);
  }
  let f = 0,
    p = 0;
  for (let e = 0; e < 2; e++) {
    for (let n = 0; n < t; n++)
      for (let r = 0; r < t; r++) {
        let t = n * c + r,
          i = t + 1,
          a = t + c,
          o = a + 1;
        (d[t] | d[i] | d[a] | d[o]) === (e === 0 ? 3 : 1) &&
          ((l[f++] = t), (l[f++] = a), (l[f++] = i), (l[f++] = i), (l[f++] = a), (l[f++] = o));
      }
    e === 0 && (p = f);
  }
  (e.setDrawRange(0, f),
    (e.index.needsUpdate = !0),
    (e.userData.triangles = f / 3),
    (e.userData.still = p / 3));
}
function EX(e) {
  let t = e + 1,
    n = new Float32Array(t * t * 3);
  for (let r = 0; r < t; r++)
    for (let i = 0; i < t; i++) {
      let a = (r * t + i) * 3;
      ((n[a] = i / e - 0.5), (n[a + 1] = 0.5 - r / e));
    }
  let r = new Uint32Array(e * e * 6),
    i = 0;
  for (let n = 0; n < e; n++)
    for (let a = 0; a < e; a++) {
      let e = n * t + a,
        o = e + 1,
        s = e + t,
        c = s + 1;
      ((r[i++] = e), (r[i++] = s), (r[i++] = o), (r[i++] = o), (r[i++] = s), (r[i++] = c));
    }
  let a = new pi();
  return (a.setAttribute(`position`, new Zr(n, 3)), a.setIndex(new Zr(r, 1)), a);
}
var DX = (e, t, n) => {
    let r = Math.min(Math.max((n - e) / (t - e), 0), 1);
    return r * r * (3 - 2 * r);
  },
  OX = 16384,
  kX = 4096,
  AX = 16,
  jX = 1024,
  MX = 32,
  NX = { crown: 0, rock: 1, fling: 2 },
  PX = Math.PI * 2,
  FX = 1.8;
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