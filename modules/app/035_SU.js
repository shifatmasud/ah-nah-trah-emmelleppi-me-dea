// bytes 1138417-1155605 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function SU(e, t, n, r, i, a) {
  let { U: o, T: s } = e,
    c = NR.L,
    l = yR(r.texture),
    u = {
      s0: Y(cU),
      d0: Y($.grassNear),
      falloff: Y(Math.max(-Math.log2($.grassKeep) / 2, 0.25)),
      total: Y(0),
      cam: Y(new N()),
      vp: Y(new An()),
      p00: Y(1),
      p11: Y(1),
      terraLod: Y(2),
      tip: Y(new En(0.7, 0.6, 0, 2)),
      leeward: Y(0),
      sheen: Y(0),
      viewWidth: Y(0),
      duckMotion: Y(new on()),
      duckBend: Y(0),
      trailBox: Y(new En(1, 1, -1, -1)),
      trailWin: Y(new En()),
      tuftWind: Y(0),
      arch: Y(new N(0, 0, 1)),
      tints: Y(new un().fromArray(LH(0).tints)),
      levels: Array.from({ length: sU }, () => Y(new En())),
      sizes: Array.from({ length: sU }, () => Y(new on())),
      order: Y(new N()),
      thin: Y(1),
      widthK: Y(1),
    },
    d = PL(lU, `uvec4`),
    f = new TI(new Uint32Array([21, 0, 0, 0, 0]), 1),
    p = hR(f, `uint`, 5).toAtomic(),
    m = ZI(() => {
      sL(p.element(1), J(0));
    })()
      .compute(1)
      .setName(`grassReset`),
    h = ZI(() => {
      oL(p.element(1), J(lU));
    })()
      .compute(1)
      .setName(`grassClamp`),
    g = ZI(() => {
      let e = U(NL).toVar();
      H(e.lessThan(u.total), () => {
        let n = U(0).toVar(),
          r = Q(u.levels[0]).toVar(),
          f = X(u.sizes[0]).toVar();
        for (let t = 1; t < sU; t++)
          H(e.greaterThanEqual(u.levels[t].w), () => {
            (n.assign(t), r.assign(u.levels[t]), f.assign(u.sizes[t]));
          });
        let m = u.order.x.greaterThan(0.5),
          h = K(m, f.y, f.x),
          g = e.sub(r.w),
          _ = EL(g.div(h)),
          v = g.sub(_.mul(h)),
          y = K(m, _, v),
          b = K(m, v, _),
          x = r.x.add(K(u.order.y.greaterThan(0.5), f.x.sub(1).sub(y), y)).toVar(),
          S = r.y.add(K(u.order.z.greaterThan(0.5), f.y.sub(1).sub(b), b)).toVar(),
          C = n.greaterThanEqual(3),
          w = x.mod(2).lessThan(0.5).and(S.mod(2).lessThan(0.5));
        H(C.or(w.not()), () => {
          let e = u.s0.mul(TL(n)),
            r = TL(n),
            f = J(x.mul(r))
              .add(J(S.mul(r)).mul(J(16384)))
              .mul(J(4))
              .toVar(),
            m = ML(f),
            h = ML(f.add(J(1))),
            g = ML(f.add(J(2))),
            _ = X(x.add(0.5).add(m.sub(0.5).mul(0.9)), S.add(0.5).add(h.sub(0.5).mul(0.9)))
              .mul(e)
              .sub(c / 2)
              .toVar();
          H(g.lessThan(u.thin), () => {
            let e = l.sample(_.div(c).add(0.5)).level(0).toVar(),
              r = e.x.toVar();
            H(g.lessThan(r.mul(u.thin)), () => {
              let l = t.terrainHeight(_).sub(0.02).toVar(),
                f = zL(u.cam.sub(Z(_.x, l.add(0.15), _.y))).toVar(),
                m = VL(W(f.div(u.d0), 1)).mul(u.falloff),
                h = (e, t) =>
                  J(
                    EL(
                      sR(e)
                        .mul((1 << t) - 1)
                        .add(0.5),
                    ),
                  ),
                v = h(_.x.div(c).add(0.5), 16)
                  .bitOr(h(_.y.div(c).add(0.5), 16).shiftLeft(J(16)))
                  .toVar(),
                y = K(C, U(1), yU(n, m, bU(v), o.grassFadeBand))
                  .mul(xU(f, v, o.grassFarEnd))
                  .toVar(),
                b = o.grassHeight.mul(0.5).add(0.15),
                x = u.vp.mul(Q(_.x, l.add(b.mul(0.5)), _.y, 1)),
                S = x.w
                  .greaterThan(b.negate())
                  .and(eL(x.x).lessThan(x.w.add(b.mul(u.p00))))
                  .and(eL(x.y).lessThan(x.w.add(b.mul(u.p11))));
              H(y.greaterThan(0.01).and(S), () => {
                let m = Q(0).toVar(),
                  y = o.duneGap.lessThan(1);
                H(y, () => {
                  (m.assign(zH(_, o)),
                    r.mulAssign(BH(m.z, o)),
                    H(g.greaterThanEqual(r.mul(u.thin)), () => {
                      $I();
                    }));
                });
                let b = t.surface(_).toVar(),
                  x = t.clouds(_, l).toVar();
                H(y.and(o.duneShadow.greaterThan(0)), () => {
                  let e = t.terrainVolume(Z(_.x, l.add(0.06), _.y)).toVar(),
                    n = sR(b.x.div(W(e, 0.1)));
                  x.mulAssign(G(U(1), n, q(0.1, 0.8, e)));
                });
                let S = h(l.sub(dU).div(fU), 12)
                    .bitOr(J(n).shiftLeft(J(12)))
                    .bitOr(h(r, 8).shiftLeft(J(14)))
                    .bitOr(h(e.y, 4).shiftLeft(J(22)))
                    .bitOr(h(x, 6).shiftLeft(J(26))),
                  C = ML(v).mul(1048575).toUint().mul(J(4)),
                  w = ML(C).toConst(),
                  T = w.toVar(),
                  E = X(ML(C.add(J(2))), ML(C.add(J(3)))).toVar();
                H(y, () => {
                  let e = o.duneGap.oneMinus().mul(q(0, 0.35, m.z)),
                    t = T.mul(0.68).add(m.z.mul(0.25)).add(m.w.mul(0.16));
                  (T.assign(G(T, t, e.mul(q(1, 0.78, w)))), E.assign(m.xy.mul(e.mul(0.45)).add(128 / 255)));
                });
                let D = K(m.z.greaterThan(0.06), EL(DL(m.w.mul(31.7)).mul(15)).add(1), 0),
                  O = u.trailBox,
                  k = u.trailWin,
                  A = U(0).toVar();
                H(
                  _.x
                    .greaterThan(O.x)
                    .and(_.y.greaterThan(O.y))
                    .and(_.x.lessThan(O.z))
                    .and(_.y.lessThan(O.w)),
                  () => {
                    let e = (e) => a.texture.sample(e.div(a.uniforms.win.z)).level(0).x,
                      t = ML(C.add(J(1))).mul(Math.PI * 2),
                      n = X(vL(t), fR(t)).mul(0.085),
                      r = HL(e(_), HL(e(_.add(n)), e(_.sub(n))).mul(0.8)).negate(),
                      i = q(k.z, k.z.sub(2), zL(_.sub(k.xy)));
                    A.assign(sR(r.mul(k.w).sub(0.08)).mul(i));
                  },
                );
                let j = h(T, 8)
                    .bitOr(J(D).shiftLeft(J(8)))
                    .bitOr(h(A, 4).shiftLeft(J(12)))
                    .bitOr(h(E.x, 8).shiftLeft(J(16)))
                    .bitOr(h(E.y, 8).shiftLeft(J(24))),
                  ee = _.div(o.grassTile).toVar(),
                  { Wv: M, Vv: te } = lz(ee),
                  ne = M.map((e, t) =>
                    nR(W(e, 0), 4)
                      .mul(o.tileBreak)
                      .add(K(o.tileBreak.lessThan(0.5), U(+(t === 0)), U(0))),
                  ),
                  re = ne[0].add(ne[1]).add(ne[2]),
                  ie = ne
                    .reduce(
                      (e, t, n) =>
                        e.add(
                          s.grassAR
                            .sample(uz(ee, te[n], Math.PI * 2, o.tileBreak).uvI)
                            .level(5)
                            .rgb.mul(t),
                        ),
                      Z(0),
                    )
                    .div(re),
                  ae = q(o.terrainFarStart, o.terrainFarEnd, f),
                  oe = G(
                    G(ie, s.terraAlbedo.sample(_.div(c).add(0.5)).level(u.terraLod).rgb, ae),
                    o.sandMean,
                    HH(b.z, f, o),
                  ).mul(Z(1).add(Z(0.28, 0.2, 0.1).mul(b.w.sub(0.5).mul(o.macroVariation)))),
                  se = G(
                    s.grassAR.sample(ee).level(5).rgb,
                    oe,
                    q(o.grassFarFade.mul(0.27), o.grassFarFade, f),
                  ).toVar();
                se.addAssign(o.grassPaletteD.mul(se));
                let ce = m.w
                  .sub(0.5)
                  .mul(m.z)
                  .mul(o.grassTuftColor)
                  .mul(q(32, 8, f));
                se.mulAssign(Z(1).add(Z(-0.38, 0.09, 0.24).mul(ce)));
                let le = h(se.x, 8)
                    .bitOr(h(se.y, 8).shiftLeft(J(8)))
                    .bitOr(h(se.z, 8).shiftLeft(J(16)))
                    .bitOr(h(i.gust(_), 8).shiftLeft(J(24))),
                  ue = iL(p.element(1), J(1)).toVar();
                H(ue.lessThan(J(lU)), () => {
                  d.element(ue).assign(ER(v, S, le, j));
                });
              });
            });
          });
        });
      });
    })()
      .compute(1)
      .setName(`grassCull`),
    _ = (e, r, a) =>
      ZI(() => {
        let s = d.element(r > 1 ? NL.mul(J(r)).add(J($L.z)) : NL).toVar(),
          l = s.x,
          f = s.y,
          p = s.z,
          m = s.w,
          h = Z(
            U(l.bitAnd(J(65535)))
              .div(65535)
              .sub(0.5)
              .mul(c),
            U(f.bitAnd(J(4095)))
              .div(4095)
              .mul(fU)
              .add(dU),
            U(l.shiftRight(J(16)))
              .div(65535)
              .sub(0.5)
              .mul(c),
          ).toVar(),
          g = U(f.shiftRight(J(12)).bitAnd(J(3))),
          _ = U(f.shiftRight(J(14)).bitAnd(J(255))).div(255),
          v = U(f.shiftRight(J(22)).bitAnd(J(15)))
            .div(15)
            .mul(o.grassFlow)
            .toVar(),
          y = CR(m).toVar(),
          b = o.duneGap.lessThan(1),
          x = l,
          S = U(m.shiftRight(J(8)).bitAnd(J(15))).toVar(),
          C = e
            ? U(m.shiftRight(J(12)).bitAnd(J(15)))
                .div(15)
                .toVar()
            : null,
          w = ML(l.add(J(73))).toVar(),
          T = DL(w.mul(256)).toVar(),
          E = l.mul(J(747796405)).add(J(2891336453)),
          D = E.shiftRight(E.shiftRight(J(28)).add(J(4)))
            .bitXor(E)
            .mul(J(277803737)),
          O = CR(D.shiftRight(J(22)).bitXor(D)).toVar(),
          k = CR(p).toVar(),
          A = $L.y,
          j = $L.x,
          ee = zL(fL.sub(h)),
          M = VL(W(ee.div(u.d0), 1))
            .mul(u.falloff)
            .toVar(),
          te = K(g.greaterThanEqual(3), U(1), yU(g, M, bU(l), o.grassFadeBand))
            .mul(xU(ee, l, o.grassFarEnd))
            .toVar(),
          ne = o.grassTuftFrom.mul(
            ML(l.add(J(11)))
              .mul(0.5)
              .add(1),
          ),
          re = K(o.grassTuftFrom.greaterThan(0), sR(ee.sub(ne).div(o.grassTuftFrom.mul(0.25))), U(0)).toVar(),
          ie = eL(A.sub(0.3))
            .lessThan(0.05)
            .or(eL(A.sub(0.82)).lessThan(0.05)),
          ae = K(y.x.greaterThanEqual(u.tip.w), re.oneMinus(), 0).toVar(),
          oe = K(A.equal(0.58), 0.2, K(A.equal(0.82), 0.07, 0)),
          se = G(A.add(oe.mul(ae)), K(ie, U(0), U(1)), re).toVar(),
          ce = K(A.lessThan(0.45), J(0), K(A.lessThan(0.9), J(1), J(2))),
          le = ML(x.add(ce.mul(J(7919)))).toVar(),
          ue = ML(x.add(ce.mul(J(7919))).add(J(5))),
          de = K(A.lessThan(0.45), U(0), K(A.lessThan(0.9), U(1), U(2))),
          fe = O.w
            .mul(Math.PI * 2)
            .add(de.mul(2.094))
            .add(le.sub(0.5).mul(1.2)),
          pe = X(vL(fe), fR(fe)).mul(o.grassTuftSpread).mul(le.mul(0.5).add(0.75)).mul(re),
          me = HL(TL(M.mul(-2)).mul(re.mul(2).add(1)), 1).toVar(),
          he = ee.mul(2).div(pL.element(1).element(1).mul(lR.y)),
          ge = G(0.009, 0.02, T).mul(u.widthK).toVar(),
          _e = U(1).sub(se.mul(0.85)),
          ve = G(_e, K(A.greaterThan(0.7), 1, 0.3), ae),
          ye = W(ge.mul(ve), he.mul(W(o.grassMinPixels.mul(W(_e, u.tip.y)), u.tip.x))).mul(te.sqrt()),
          be = W(sR(ge.mul(_e).div(he.mul(0.7))), u.tip.z),
          xe = G(0.4, se, be)
            .mul(G(1, 0.7, ae))
            .toVar(),
          Se = W(ge, he.mul(W(o.grassMinPixels, u.tip.x.mul(1.65)))).mul(te.sqrt()),
          Ce = q(o.grassFarFade.mul(0.27), o.grassFarFade, ee),
          we = G(0.1, 0.46, nR(y.x, 1.3)).toVar(),
          Te = hU(_, o.grassEdgeShort).toVar(),
          Ee = we
            .mul(o.grassHeight)
            .mul(te)
            .mul(v.mul(0.5).add(1))
            .mul(Te)
            .mul(G(U(1), ue.mul(0.45).add(0.6), re))
            .toVar(),
          De = K(b, w, y.z),
          Oe = e
            ? G(
                De.mul(Math.PI * 2),
                O.z
                  .mul(Math.PI * 2)
                  .add(Math.PI / 2)
                  .add(De.sub(0.5).mul(0.6)),
                u.arch.x,
              )
            : De.mul(Math.PI * 2),
          ke = Z(vL(Oe), 0, fR(Oe)),
          Ae = XL(fL.sub(h)),
          je = W(Ae.y.div(W(zL(Ae.xz), 0.001)), 0.02),
          Me = me.mul(_).mul(u.thin).div(u.s0.mul(u.s0)).mul(Se).mul(Ee).mul(0.37).div(je),
          Ne = me.mul(u.thin).sqrt().oneMinus().mul(wL(Me.negate())).mul(o.grassThinContrast).toVar(),
          Pe = X(vL(O.z.mul(Math.PI * 2)), fR(O.z.mul(Math.PI * 2))),
          Fe = y.zw
            .sub(128 / 255)
            .mul(3.9)
            .toVar(),
          Ie = K(b, Pe.mul(G(0.52, 1, o.duneGap)).add(Fe), Pe).mul(
            T.mul(0.5)
              .add(0.12)
              .mul(G(1, 0.5, ae)),
          ),
          Le = i.uniforms.dir,
          Re = CL(h.xz, Le),
          ze = k.a,
          Be = K(o.grassWaveCoherence.greaterThan(0), U(2.3), _L(pR(U(0.257).div(we)), 0.7, 1.4).mul(2.3)),
          Ve = Re.mul(0.9),
          He = fR(o.time.mul(Be).sub(Ve).add(O.y.mul(6.28).mul(o.grassWaveCoherence.oneMinus()))).toVar();
        H(u.tuftWind.greaterThan(0), () => {
          let e = fR(
              o.time
                .mul(2.3)
                .sub(Ve)
                .add(S.mul((2 * Math.PI) / 15))
                .add(O.y.sub(0.5).mul(1.88)),
            ),
            t = HL(S, 1).mul(u.tuftWind).mul(o.grassWaveCoherence.oneMinus());
          He.assign(G(He, e, t));
        });
        let Ue = He.mul(0.35).add(0.45),
          We = HL(i.uniforms.speed.div(3.5), 2.5),
          Ge = Ue.mul(ze.mul(0.8).add(0.2)).mul(o.grassWind).mul(0.55).mul(We),
          Ke = h.xz.sub(o.capNow.xy),
          qe = zL(Ke),
          Je = q(0.6, 0.2, o.capNow.z.sub(o.capR).sub(h.y)),
          Ye,
          Xe = null,
          Ze,
          Qe,
          $e,
          et = null;
        if (e) {
          let e = Ie.mul(u.arch.y.mul(u.arch.x).add(1)).add(Le.mul(Ge)).toVar(),
            t = G(qe, HL(qe, zL(Ke.add(e.mul(HL(Ee, 0.5)).mul(0.65)))), u.duckBend),
            n = q(o.capR.add(o.grassDuckGap), o.capR.mul(0.6), t).mul(Je).toConst(),
            r = n.mul(u.duckBend).mul(sR(o.grassDuckPush)).toConst();
          Ye = Ke.div(W(qe, 0.001))
            .add(u.duckMotion.mul(u.duckBend))
            .mul(n)
            .mul(o.grassDuckPush)
            .mul(u.duckBend.mul(0.375).add(1));
          let i = W(r, C);
          ((Xe = W(u.arch.x.mul(re.oneMinus()).mul(ae.oneMinus()).mul(n.oneMinus()), sR(i.mul(3))).toConst()),
            (Ze = G(e, Pe.mul(1.65), C).mul(r.oneMinus()).add(Ye).add(pe).toVar()));
          let a = CL(Ze, Ze).toConst(),
            s = G(xH / 2, 0.92, i.mul(q(0.18, 0.1, Ee))),
            c = se.mul(HL(LL(W(a, 1e-6)).mul(s), 1)).toConst(),
            l = a.mul(c).mul(c).toConst(),
            d = l
              .mul(l.mul(1 / 120).sub(1 / 6))
              .add(1)
              .toConst(),
            f = () => l.mul(l.mul(1 / 24).sub(0.5)).add(1);
          ((Qe = Z(Ze.x, 0, Ze.y).mul(Ee.mul(se).mul(G(se, c.mul(d).mul(d), Xe)))),
            ($e = Ee.mul(se)
              .mul(G(U(1).sub(HL(a, 1.5).mul(0.3).mul(se)), d.mul(f()), Xe))
              .toVar()),
            (et = Z(Ze.x, 0, Ze.y)
              .mul(G(se.mul(2), c.mul(d).mul(f()).mul(2), Xe))
              .add(Z(0, G(U(1), l.mul(d).mul(d).mul(-2).add(1), Xe), 0))));
        } else {
          ((Ye = Ke.div(W(qe, 0.001))
            .mul(q(o.capR.add(o.grassDuckGap), o.capR.mul(0.6), qe))
            .mul(Je)
            .mul(o.grassDuckPush)),
            (Ze = Ie.add(Le.mul(Ge)).add(Ye).add(pe).toVar()));
          let e = HL(CL(Ze, Ze), 1.5);
          ((Qe = Z(Ze.x, 0, Ze.y).mul(Ee.mul(se).mul(se))),
            ($e = Ee.mul(se)
              .mul(U(1).sub(e.mul(0.3).mul(se)))
              .toVar()));
        }
        let tt = CL(ke, Ae),
          nt = ye.mul(q(3.5, 8, ee).mul(tt.mul(tt)).mul(u.viewWidth).add(1)),
          rt = h
            .add(ke.mul(j.mul(nt)))
            .add(Qe)
            .add(Z(0, $e, 0))
            .toVar(),
          it = XL(
            XL(yL(ke, XL(e ? et : Z(Ze.x.mul(se).mul(2), 1, Ze.y.mul(se).mul(2))))).add(ke.mul(j.mul(0.9))),
          ),
          at = XL(fL.sub(rt)),
          ot = XL(G(it.mul(K(CL(it, at).lessThan(0), U(-1), U(1))), Z(0, 1, 0), G(0.45, 1, Ne))),
          st = k.rgb,
          ct = CL(st, Z(0.3, 0.55, 0.15)),
          lt = q(0.78, 1, se).mul(be).mul(o.grassTuftColor).mul(0.55),
          ut = G(Z(ct), st, G(u.tints.element(2).y.mul(lt.oneMinus()), 0.4, ae)),
          dt = G(
            G(u.tints.element(0), u.tints.element(1), O.x.mul(G(1, O.x, u.tints.element(2).x))),
            Z(0.7, 1.05, 0.62),
            v.mul(0.7),
          ),
          ft = st.mul(G(Z(1), Z(0.82, 1.04, 0.74), v)).mul(0.7),
          pt = G(dt, u.tints.element(1).mul(0.95), ae),
          mt = G(ut.mul(pt).mul(G(0.75, 1.1, xe)), ft, W(Ce.mul(0.75), Ne)),
          ht = o.sunDir,
          gt = e ? $e.add(0.02).mul(G(U(1), u.arch.z, Xe)) : $e.add(0.02),
          _t = W(o.grassHeight.mul(pU).mul(Te).sub(gt), 0).mul(_).mul(o.grassCanopy).mul(o.grassCanopyK),
          vt = e ? _t.mul(C.mul(0.5).oneMinus()) : _t,
          yt = sR(CL(Fe, ht.xz).negate()).mul(u.leeward).add(1),
          bt = wL(vt.mul(yt).div(W(ht.y, 0.08)).negate()),
          xt = wL(vt.mul(0.6).negate()).mul(0.7).add(0.3),
          St = U(f.shiftRight(J(26)).bitAnd(J(63))).div(63),
          Ct = t.sample(rt, null, { cloudsNode: St }).mul(bt),
          wt = G(sR(CL(ot, ht).mul(0.7).add(0.3)), sR(CL(ot, ht)), Ne),
          Tt = sR(CL(at.negate(), ht.add(ot.mul(0.3)))),
          Et = HL(mt.mul(5.2).mul(nR(Tt, 3)).mul(xe).mul(lt.add(1)), Z(yH))
            .mul(0.64)
            .mul(Ne.oneMinus());
        return (
          a.assign(mt.mul(n.sunRadiance().mul(Ct).mul(wt.add(Et)).add(n.irradiance(ot).mul(xt)))),
          H(u.sheen.greaterThan(0), () => {
            let e = u.sheen
              .mul(q(6, 10, ee).oneMinus())
              .mul(be)
              .mul(Ct)
              .mul(xe);
            a.addAssign(n.sunPhong(ot, at, 18, e));
          }),
          a.mulAssign(q(0.35, 0.85, ze).mul(xe).mul(o.grassGustSheen).mul(0.6).add(1)),
          H(o.debugView.equal(BR.grassTufts), () => {
            a.assign(Z(0, _, 0));
          }),
          H(o.debugView.equal(BR.grassLevels), () => {
            let e = K(
              g.lessThan(0.5),
              Z(1, 0.15, 0.1),
              K(g.lessThan(1.5), Z(0.1, 0.9, 0.15), K(g.lessThan(2.5), Z(0.15, 0.35, 1), Z(1))),
            );
            a.assign(e.mul(te.mul(0.75).add(0.25)));
          }),
          rt
        );
      })(),
    v = (e) => {
      let t = DR(Z(), `vGrassColor`),
        r = new Zy();
      return (
        (r.name = e > 1 ? `grassPack${e}` : `grass`),
        (r.side = 2),
        (r.userData.vColor = t),
        (r.userData.K = e),
        (r.userData.pos = [_(!1, e, t), null]),
        (r.positionNode = r.userData.pos[0]),
        (r.fragmentNode = ZI(() => Q(n.ditherHDR(t), 0))()),
        r
      );
    },
    y = v(1),
    b = 0,
    x = _U();
  x.setIndirect(f);
  let S = new Vi(x, y);
  ((S.frustumCulled = !1), (S.count = lU), (S.visible = $.grass), (S.name = `grass`));
  let C = r.box,
    w = new An(),
    T = new N(),
    E = new N(),
    D = [0, 0, 0, 0];
  function O(e, t, n) {
    let r = e.projectionMatrix.elements,
      i = r[0],
      a = r[5],
      o = r[8],
      s = r[9];
    ((D[0] = D[2] = 1 / 0), (D[1] = D[3] = -1 / 0));
    for (let r of [-n, t]) {
      let t = (r * (o - 1)) / i - n,
        c = (r * (o + 1)) / i + n,
        l = (r * (s - 1)) / a - n,
        u = (r * (s + 1)) / a + n;
      for (let n of [t, c])
        for (let t of [l, u])
          (E.set(n, t, -r).applyMatrix4(e.matrixWorld),
            (D[0] = Math.min(D[0], E.x)),
            (D[1] = Math.max(D[1], E.x)),
            (D[2] = Math.min(D[2], E.z)),
            (D[3] = Math.max(D[3], E.z)));
    }
  }
  let k = { candidates: 0 },
    A = null,
    j = null,
    ee = null,
    M = ``,
    te = x.index.count,
    ne = [null, { geometry: x, material: y, clamp: h, indirect: f }],
    re = 1,
    ie = {},
    ae = (e, t) => {
      let n = hR(t, `uint`, 5),
        r = lU - (lU % e);
      return ZI(() => {
        oL(p.element(1), J(lU));
        let t = HL(aL(p.element(1)), J(r)).toVar(),
          i = J(e)
            .sub(t.mod(J(e)))
            .mod(J(e))
            .toVar();
        (H(t.greaterThan(J(0)), () => {
          let n = d.element(t.sub(J(1))).toVar();
          for (let r = 0; r < e - 1; r++)
            H(J(r).lessThan(i), () => {
              d.element(t.add(J(r))).assign(n);
            });
        }),
          n.element(1).assign(t.add(i).div(J(e))));
      })()
        .compute(1)
        .setName(`grassClampPack${e}`);
    };
  function oe(e) {
    if (((e = Math.min(Math.max(Math.round(e) || 1, 1), uU)), e !== re)) {
      if (!ne[e]) {
        let t = new TI(new Uint32Array([te * e, 0, 0, 0, 0]), 1),
          n = vU(x, e);
        (n.setIndirect(t), (ne[e] = { geometry: n, material: v(e), clamp: ae(e, t), indirect: t }));
      }
      ((S.geometry.indirectOffset = 0),
        (re = de.pack = e),
        (S.geometry = ne[e].geometry),
        (S.material = ne[e].material),
        (S.count = Math.floor(lU / e)),
        (A = j = null),
        (M = ``));
    }
  }
  function se(e) {
    if (!S.visible) return [];
    (oe(de.packOverride || nU.grassPack || 1),
      (S.geometry.indirectOffset =
        de.drawRepeat > 1 ? (ie[de.drawRepeat] ??= Array(de.drawRepeat).fill(0)) : 0));
    let t = cU / Math.sqrt(Math.max($.grassDensity, 0.05));
    ((u.s0.value = t),
      (u.thin.value = nU.grass),
      (u.leeward.value = o.duneGap.value < 1 && o.duneShadow.value ? 0.5 : 0),
      (u.sheen.value = de.sheen ? nU.grassSheen * 0.018 : 0),
      (u.tuftWind.value = de.tuftWind && o.duneGap.value < 1 ? o.grassTuftWind.value : 0),
      (u.widthK.value = Math.min(1 / Math.sqrt(Math.max(nU.grass, 0.1)), 1.6)),
      (o.grassCanopyK.value = nU.grass * u.widthK.value));
    let n = (e) => e?.image?.width || e?.mipmaps?.[0]?.width || 1024,
      r = de.tipAA && o.grassTipPx.value > 0;
    ((u.viewWidth.value = r ? nU.grassViewWidth * 0.32 : 0),
      (u.duckBend.value = de.duckBend ? nU.grassDuckBend : 0));
    let i = a.uniforms.box.value,
      l = a.uniforms.win.value,
      d = de.trailCrush && $.trail ? o.grassTrail.value * nU.grassTrail : 0;
    d > 0 && i.x < i.z && i.y < i.w
      ? (u.trailBox.value.set(i.x - 0.1, i.y - 0.1, i.z + 0.1, i.w + 0.1),
        u.trailWin.value.set(
          l.x + l.z / 2,
          l.y + l.z / 2,
          l.z / 2 - 0.2,
          d / Math.max(a.uniforms.printDepth.value, 1e-4),
        ))
      : u.trailBox.value.set(1, 1, -1, -1);
    let f = u.tip.value;
    ((f.w = de.spikes && o.grassSpikes.value > 0 ? 1.001 - o.grassSpikes.value : 2),
      (f.x = r ? o.grassTipPx.value : 0),
      (f.y = r ? 0.6 : 0),
      (f.z = +!r));
    let p = Math.min(Math.max(o.grassArch.value * (nU.grassArch ?? 1) || 0, 0), 1.5),
      h = S.material,
      v = h.userData.pos,
      y = p > 0 || nU.grassDuckBend || nU.grassTrail ? 1 : 0;
    (y && !v[1] && (v[1] = _(!0, h.userData.K, h.userData.vColor)),
      h.positionNode !== v[y] && ((h.positionNode = v[y]), (h.needsUpdate = !0)));
    let x = de.arch ? p : 0;
    (x !== b && ((b = x), u.arch.value.set(...EH(x))),
      (u.terraLod.value = Math.max(
        Math.log2((o.grassTile.value * 32 * n(s.terraAlbedo.value)) / (n(s.grassAR.value) * c)),
        0,
      )));
    let E = $.grassNear * nU.grassNear,
      te = Math.max(-Math.log2(Math.min(Math.max($.grassKeep, 0.05), 0.99)) / 2, 0.25);
    ((u.d0.value = E),
      (u.falloff.value = te),
      e.updateMatrixWorld(),
      u.cam.value.setFromMatrixPosition(e.matrixWorld),
      w.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse),
      u.vp.value.copy(w),
      (u.p00.value = e.projectionMatrix.elements[0]),
      (u.p11.value = e.projectionMatrix.elements[5]));
    let ae = u.cam.value.x,
      se = u.cam.value.z;
    e.getWorldDirection(T);
    let ce = Math.abs(T.x) > Math.abs(T.z);
    u.order.value.set(+!!ce, +(T.x < 0), +(T.z < 0));
    let le = Math.max(0, u.cam.value.y - C.yMax - $.grassHeight * 0.5),
      ue = $.grassHeight * 0.5 + 0.15,
      fe = u.cam.value.y,
      pe = Math.hypot(
        Math.max(Math.abs(ae - C.x0), Math.abs(ae - C.x1)),
        Math.max(Math.abs(se - C.z0), Math.abs(se - C.z1)),
        Math.max(Math.abs(fe - dU), Math.abs(fe - C.yMax - $.grassHeight)),
      ),
      me = 0,
      he = o.grassFarEnd.value > 0 ? o.grassFarEnd.value : 1 / 0;
    for (let n = 0; n < sU; n++) {
      let r = t * 2 ** n,
        i = Math.floor(c / r),
        a = C.x0,
        o = C.x1,
        s = C.z0,
        l = C.z1,
        d = 1 / 0;
      if (n < 3 || he < 1 / 0) {
        d = Math.min(n < 3 ? E * 2 ** ((n + 1) / te) : 1 / 0, he);
        let e = d > le ? Math.sqrt(d * d - le * le) : -1;
        ((a = Math.max(a, ae - e)),
          (o = Math.min(o, ae + e)),
          (s = Math.max(s, se - e)),
          (l = Math.min(l, se + e)));
      }
      de.crop &&
        (O(e, Math.min(d, pe) + ue + 0.5, ue),
        (a = Math.max(a, D[0] - r)),
        (o = Math.min(o, D[1] + r)),
        (s = Math.max(s, D[2] - r)),
        (l = Math.min(l, D[3] + r)));
      let f = Math.min(Math.max(Math.floor((a + c / 2) / r), 0), i),
        p = Math.min(Math.max(Math.ceil((o + c / 2) / r), 0), i),
        m = Math.min(Math.max(Math.floor((s + c / 2) / r), 0), i),
        h = Math.min(Math.max(Math.ceil((l + c / 2) / r), 0), i),
        g = Math.max(p - f, 0),
        _ = Math.max(h - m, 0);
      (u.levels[n].value.set(f, m, Math.max(g, 1), me),
        u.sizes[n].value.set(Math.max(g, 1), Math.max(_, 1)),
        (me += g * _));
    }
    ((u.total.value = me), (k.candidates = me), (g.count = Math.max(me, 1)));
    let ge = ne[re].clamp;
    if (((A ??= [m, g, ge]), (j ??= re > 1 ? [m, ge] : [m]), me > 0 && de.repeat > 1)) {
      let e = `${de.repeat}${de.repeatResetOnly ? `r` : ``}`;
      if (M !== e) {
        if (((M = e), (ee = []), de.repeatResetOnly)) for (let e = 0; e < 2 * de.repeat - 1; e++) ee.push(m);
        else for (let e = 0; e < de.repeat - 1; e++) ee.push(m, g);
        ee.push(...(de.repeatResetOnly ? [g] : [m, g]), ge);
      }
      return ee;
    }
    return me > 0 ? A : j;
  }
  let ce = NaN,
    le = NaN;
  function ue() {
    let e = o.grassPalette.value,
      t = o.grassPaletteChroma.value;
    if (e === ce && t === le) return;
    ((ce = e), (le = t));
    let n = LH(e, t);
    (o.grassPaletteD.value.fromArray(n.De), u.tints.value.fromArray(n.tints));
  }
  ue();
  let de = {
    mesh: S,
    prepare: se,
    stats: k,
    uniforms: u,
    field: r,
    maxBlades: lU,
    indirect: f,
    buffer: d.value,
    repeat: 1,
    repeatResetOnly: !1,
    crop: !0,
    tipAA: !0,
    arch: !0,
    syncPalette: ue,
    sheen: !0,
    tuftWind: !0,
    duckBend: !0,
    spikes: !0,
    trailCrush: !0,
    bladeTris: te / 3,
    pack: 1,
    packMax: uU,
    packOverride: 0,
    drawRepeat: 1,
    setPack: oe,
    packIndirect: (e) => ne[e]?.indirect ?? null,
  };
  return de;
}
