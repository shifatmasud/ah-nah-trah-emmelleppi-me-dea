// bytes 1334805-1374018 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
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
