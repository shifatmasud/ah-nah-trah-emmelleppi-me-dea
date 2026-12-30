// bytes 1238761-1266583 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function qJ(e, t, n, r, i, a, o) {
  let { U: s, T: c, tex: l } = t,
    u = yR(a.texture),
    d = FR.N,
    f = IL(d),
    p = (e) => TR(e.add(f).mod(f)),
    m = (e) => n.decodeDepth(c.bakeInfo.sample(n.worldToUV(e)).level(0).x),
    h = (e) => W(eL(e.x), eL(e.y)).greaterThan(NR.L / 2),
    _ = (e, t) => {
      let n = e.sub(t.xy),
        r = s.capDir,
        i = X(r.y.negate(), r.x),
        a = CL(n, r),
        o = CL(n, i),
        c = s.capR.mul(1.45),
        l = s.capR.mul(0.9);
      return a.div(c).pow(2).add(o.div(l).pow(2));
    },
    v = (e, t, n, r) => {
      let i = _(e, t),
        a = s.capR.mul(pR(W(U(1).sub(i), 0))),
        o = W(t.z.sub(a), r),
        c = HL(t.w.add(a), n);
      return K(i.lessThan(1), W(c.sub(o), 0), U(0));
    },
    y = (e, t, n) => v(e, s.capNow, t, n).greaterThan(0.02),
    b = (e, t) => {
      let n = e.sub(t.xy),
        r = W(zL(n), 1e-4),
        i = r.sub(s.capR).div(xJ),
        a = sR(i).mul(s.capR);
      return {
        xin: t.xy.add(n.div(r).mul(a)),
        jac: K(i.greaterThan(0).and(i.lessThan(1)), a.mul(s.capR).div(r.mul(xJ)), U(0)),
      };
    },
    x = (e) => {
      let t = RL(s.simOrigin),
        n = RL(s.simOriginPrev),
        r = e.sub(t).mod(f).add(f).mod(f),
        i = t.add(r),
        a = U(HL(HL(r.x, f.sub(1).sub(r.x)), HL(r.y, f.sub(1).sub(r.y))));
      return {
        g: i,
        sponge: G(0.9, 1, q(0, FR.sponge, a)),
        entered: tL(i.greaterThanEqual(n))
          .and(tL(i.lessThan(n.add(f))))
          .not(),
      };
    },
    S = yR(l.simA),
    C = yR(l.simB),
    w = (e, t, n, r, i, a, o, s, c, l) => {
      let u = X(t.y, t.z.add(n.z).add(a.z).add(o.z).mul(0.25)).add(c),
        f = X(t.y.add(r.y).add(i.y).add(s.y).mul(0.25), t.z).add(c);
      return {
        velU: u,
        velV: f,
        uAt: X(e).add(X(1, 0.5)).sub(u.mul(l)).sub(X(0.5, 0)).div(d),
        vAt: X(e).add(X(0.5, 1)).sub(f.mul(l)).sub(X(0, 0.5)).div(d),
      };
    },
    T = yR(l.swellCacheTex),
    E = gR(l.simA).toWriteOnly(),
    D = gR(l.simB).toWriteOnly(),
    O = ZI(() => {
      let e = RL(jL.xy),
        { g: t, sponge: n, entered: r } = x(e),
        i = s.simCell,
        a = s.simDt,
        o = (t, n) => S.load(p(e.add(RL(t, n)))),
        c = o(0, 0),
        l = o(1, 0),
        u = o(-1, 0),
        d = o(0, 1),
        f = o(0, -1),
        g = o(1, -1),
        _ = o(-1, 1),
        v = o(-1, -1),
        b = X(t).add(0.5).mul(i),
        C = b.add(X(i, 0)),
        E = b.add(X(0, i)),
        O = T.sample(b.div(s.L).add(0.5)).level(0),
        k = { eta: O.x, d: O.w },
        A = O.yz,
        j = k.d,
        ee = m(C),
        M = m(E),
        te = k.eta.add(c.x),
        ne = k.eta.add(l.x),
        re = k.eta.add(d.x),
        ie = j.add(te).lessThan(0.01),
        ae = ee.add(ne).lessThan(0.01),
        oe = M.add(re).lessThan(0.01),
        se = a.div(i),
        { uAt: ce, vAt: le } = w(e, c, l, u, d, f, g, _, A, se),
        ue = S.sample(ce).level(0).y,
        de = S.sample(le).level(0).z,
        fe = s.gEff.mul(se),
        pe = ue.sub(fe.mul(l.x.sub(c.x))).toVar(),
        me = de.sub(fe.mul(d.x.sub(c.x))).toVar(),
        he = (e) => eL(e.w),
        ge = X(he(l).add(he(g)).sub(he(u)).sub(he(v)).mul(0.25), he(c).sub(he(f))),
        _e = ge.div(zL(ge).add(1e-4));
      pe.addAssign(a.mul(s.vorticity).mul(i).mul(_e.y).mul(c.w.add(f.w).mul(0.5)));
      let ve = X(he(c).sub(he(u)), he(d).add(he(_)).sub(he(f)).sub(he(v)).mul(0.25)),
        ye = ve.div(zL(ve).add(1e-4));
      me.subAssign(a.mul(s.vorticity).mul(i).mul(ye.x).mul(c.w.add(u.w).mul(0.5)));
      let be = b.add(X(i.mul(0.5), 0)),
        xe = b.add(X(0, i.mul(0.5))),
        Se = s.capNow.z.sub(s.capR).lessThan(te).and(s.capNow.w.add(s.capR).greaterThan(j.negate())),
        Ce = s.capVel,
        we = zL(Ce),
        Te = Ce.div(W(we, 0.001)),
        Ee = s.capDir,
        De = X(Ee.y.negate(), Ee.x),
        Oe = s.capPaddle.x.sin(),
        ke = W(Oe, 0).mul(s.capPaddle.y),
        Ae = W(Oe.negate(), 0).mul(s.capPaddle.y),
        je = s.capNow.xy.sub(Ee.mul(s.capR.mul(0.72))).add(De.mul(s.capR.mul(0.52))),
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
