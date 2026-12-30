// bytes 1432621-1441459 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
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
