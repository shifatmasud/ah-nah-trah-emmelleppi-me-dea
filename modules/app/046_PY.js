// bytes 1296046-1320417 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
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
