// bytes 1278216-1288780 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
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
