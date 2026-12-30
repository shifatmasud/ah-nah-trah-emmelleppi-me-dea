// bytes 1441459-1447941 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function OZ(e, t, n, r, i, a, o) {
  let { U: s, T: c } = e,
    l = NR.L,
    u = DZ(r, o),
    d = PL(bZ, `vec4`),
    f = PL(bZ, `vec4`),
    p = {
      midges: Y($.midgeCount),
      flies: Y($.flyCount),
      size: Y($.insectSize),
      swarmSize: Y($.swarmSize),
      speed: Y($.insectSpeed),
      minPx: Y($.insectMinPixels),
      backlight: Y($.insectBacklight),
      fear: Y($.insectFear),
      pxPerM: Y(1e3),
    },
    m = u.swarms.map((e) => Y(new En(e.x, e.y, e.z, e.r))),
    h = Array.from({ length: SZ }, (e, t) => {
      let n = u.patches[t % Math.max(u.patches.length, 1)] ?? { x: 0, y: 1.5, z: 6, r: 1.6 };
      return Y(new En(n.x, n.y, n.z, n.r));
    });
  {
    let e = d.value.array,
      t = f.value.array,
      n = 3,
      r = () => (n = (n * 16807) % 2147483647) / 2147483647,
      a = i.position;
    for (let n = 0; n < bZ; n++)
      if (n < 1536) {
        let i = u.swarms[n % xZ],
          o = n % xZ === 0 && $.duckSwarm ? { x: a.x, y: a.y + 1.4, z: a.z } : i;
        (e.set([o.x + (r() - 0.5) * 0.6, o.y + (r() - 0.5) * 0.3, o.z + (r() - 0.5) * 0.6, 1], n * 4),
          t.set([(r() - 0.5) * 0.3, 0, (r() - 0.5) * 0.3, 0], n * 4));
      } else {
        let i = h[(n - yZ) % SZ].value,
          a = r() * Math.PI * 2,
          o = Math.sqrt(r()) * i.w,
          s = i.x + Math.cos(a) * o,
          c = i.z + Math.sin(a) * o;
        (e.set([s, YR(s, c) + 0.0015, c, 1], n * 4),
          t.set([Math.cos(a) * 0.001, 0, Math.sin(a) * 0.001, -0.5 - r() * 4], n * 4));
      }
  }
  let g = (e, t) => {
      let n = e[0];
      for (let r = 1; r < e.length; r++) n = K(t.equal(J(r)), e[r], n);
      return n;
    },
    _ = (e) => e.greaterThanEqual(J(yZ)),
    v = (e) => K(_(e), e.sub(J(yZ)).lessThan(J(p.flies)), e.lessThan(J(p.midges))),
    y = ZI(() => {
      let e = NL;
      H(v(e), () => {
        let t = d.element(e),
          r = f.element(e),
          i = t.xyz.toVar(),
          o = r.xyz.toVar(),
          u = r.w.toVar(),
          v = HL(s.dt, 0.06).toVar(),
          y = e.mul(8).add(s.frame.toUint().mul(7919)).toVar(),
          b = Z(ML(y), ML(y.add(1)), ML(y.add(2)))
            .sub(0.5)
            .mul(Math.sqrt(12))
            .toVar(),
          x = n.terrainHeight(i.xz).toVar(),
          S = c.comp.sample(i.xz.div(l).add(0.5)).level(0).x.toVar(),
          C = W(x, S).toVar();
        H(_(e).not(), () => {
          let t = g(m, e.mod(J(xZ))),
            n = t.w.mul(p.swarmSize),
            r = U(0.22).mul(p.speed),
            a = r.div(n),
            s = i
              .sub(t.xyz)
              .mul(Z(1, 2.8, 1))
              .mul(a.mul(a))
              .add(o.mul(CZ))
              .negate();
          (o.addAssign(s.mul(v)),
            o.addAssign(b.mul(r.mul(Math.sqrt(2 * CZ))).mul(pR(v))),
            o.mulAssign(HL(U(1), p.speed.mul(2.5).div(W(zL(o), 1e-4)))),
            i.addAssign(o.mul(v)),
            i.y.assign(W(i.y, C.add(0.05))));
        }).Else(() => {
          let t = e.sub(J(yZ)),
            n = g(h, t.mod(J(SZ))),
            r = s.capNow,
            c = i.xz.sub(r.xy).toVar(),
            l = zL(c).toVar(),
            d = l
              .lessThan(p.fear.mul(0.9))
              .and(i.y.lessThan(r.w.add(0.6)))
              .toVar();
          H(u.lessThan(0), () => {
            (u.addAssign(v),
              i.y.assign(x.add(0.0015)),
              H(u.greaterThanEqual(0).or(d), () => {
                let e = X(ML(y.add(3)), ML(y.add(4))).sub(0.5),
                  t = XL(K(d, c, e).add(X(1e-4, 0)));
                (o.assign(Z(t.x, 0.9, t.y).mul(K(d, U(1.8), U(0.9)).mul(p.speed))),
                  u.assign(ML(y.add(5)).mul(4).add(1.5)));
              }));
          }).Else(() => {
            u.assign(W(u.sub(v), 0.001));
            let e = EL(s.time.mul(1.6).add(ML(t.add(911)).mul(50)))
                .toUint()
                .mul(131)
                .add(t.mul(7)),
              r = n.xz.add(
                X(ML(e), ML(e.add(1)))
                  .sub(0.5)
                  .mul(n.w.mul(2)),
              ),
              f = q(0.8, 0, u),
              m = x.add(G(ML(e.add(2)).mul(0.5).add(0.08), U(-0.05), f)),
              h = Z(r.x, m, r.y).sub(i).mul(6).sub(o.mul(2.2)).add(b.mul(9)).toVar();
            h.addAssign(
              Z(c.x, 0, c.y)
                .div(W(l, 0.05))
                .mul(K(d, U(30), U(0))),
            );
            let g = a.at(i.xz);
            (h.addAssign(Z(g.x, 0, g.y).mul(q(0.05, 0.6, i.y.sub(x)).mul(0.6))), o.addAssign(h.mul(v)));
            let _ = zL(o),
              w = K(d, U(3.5), U(2.2)).mul(p.speed);
            (o.mulAssign(_L(_, p.speed.mul(0.25), w).div(W(_, 1e-4))),
              i.addAssign(o.mul(v)),
              i.y.assign(W(i.y, C.add(0.004))),
              H(u.lessThan(0.01), () => {
                let e = S.lessThan(x.add(0.005));
                H(i.y.sub(x).lessThan(0.03).and(e).and(d.not()), () => {
                  let e = XL(o.xz.add(X(1e-4, 0)));
                  (o.assign(Z(e.x, 0, e.y).mul(0.001)),
                    i.y.assign(x.add(0.0015)),
                    u.assign(ML(y.add(6)).mul(5).add(0.8).negate()));
                }).ElseIf(e.not(), () => {
                  u.assign(1.5);
                });
              }));
          });
        });
        let w = l / 2 - 0.3;
        (i.x.assign(_L(i.x, -w, w)),
          i.z.assign(_L(i.z, -w, w)),
          t.assign(Q(i, n.sample(i.add(Z(0, 0.02, 0)), null))),
          r.assign(Q(o, u)));
      });
    })()
      .compute(bZ)
      .setName(`insects`),
    b = d.toAttribute(),
    x = f.toAttribute(),
    S = cL(`part`, `float`),
    C = DR(Z(), `vInsColor`),
    w = DR(U(), `vInsAlpha`),
    T = new Zy();
  ((T.name = `insects`), (T.transparent = !0), (T.depthWrite = !0), (T.forceSinglePass = !0), (T.side = 2));
  let E = () => {
    let e = NL,
      t = _(e),
      n = b.xyz,
      r = K(t, U(TZ), U(wZ))
        .mul(p.size)
        .mul(ML(e.add(4321)).mul(0.35).add(0.83)),
      i = K(t.and(x.w.lessThan(0)), U(1), U(0)),
      a = XL(Z(x.x, x.y.mul(0.25), x.z).add(Z(0, 0, 1e-7))),
      o = XL(yL(Z(0, 1, 0), a)),
      c = yL(a, o),
      l = zL(n.sub(fL)),
      u = r.mul(p.pxPerM).div(l),
      d = W(U(1), p.minPx.div(u)),
      f = HL(d, 3),
      m = U(1).div(d.mul(d).mul(f)),
      h = S,
      g = eL(S).greaterThan(0.5),
      v = ML(e.mul(17).add(s.frame.toUint().mul(7)))
        .mul(2.4)
        .sub(1.1)
        .mul(i.oneMinus()),
      y = 1.05,
      C = G(Z(h.mul(vL(v)), fR(v), 0), Z(h.mul(Math.cos(y)), 0.1, -Math.sin(y)), i),
      w = G(Z(0, 0, 1), Z(h.mul(Math.sin(y)), 0, Math.cos(y)), i),
      T = K(t, U(0.75), U(0.6)),
      E = $L,
      D = K(
        g,
        Z(h.mul(0.05), 0.07, 0.1)
          .add(C.mul(E.x.abs().mul(T)))
          .add(w.mul(E.z)),
        E.mul(Z(f, f, 1)),
      ),
      O = n.add(o.mul(D.x).add(c.mul(D.y)).add(a.mul(D.z)).mul(r.mul(d))).toVar();
    return {
      i: e,
      fly: t,
      landed: i,
      right: o,
      up: c,
      fwd: a,
      cov: m,
      sgn: h,
      isWing: g,
      D: C,
      Cd: w,
      world: O,
      clip: pL.mul(hL.mul(Q(O, 1))),
    };
  };
  ((T.vertexNode = ZI(() => {
    let e = Q(0, 0, 2, 1).toVar();
    return (
      H(v(NL), () => {
        let {
            fly: n,
            landed: r,
            right: i,
            up: a,
            fwd: o,
            cov: c,
            isWing: l,
            D: u,
            Cd: d,
            world: f,
            clip: m,
          } = E(),
          h = XL(f.sub(fL)).toVar(),
          g = t.sunRadiance().mul(b.w).toVar(),
          _ = nR(sR(CL(h, s.sunDir)), 6)
            .mul(p.backlight)
            .toVar();
        (H(l, () => {
          let e = XL(yL(u, d)),
            i = eL(CL(e, h)),
            a = vL(Z(0, 2.1, 4.2).add(i.mul(9)))
              .mul(0.5)
              .add(0.5),
            o = nR(eL(CL(e, XL(s.sunDir.sub(h)))), 60).mul(K(n, U(3), U(1.5)));
          (C.assign(
            t
              .skyUp()
              .mul(0.25)
              .add(g.mul(_.mul(2.5).add(0.08)))
              .add(g.mul(o).mul(a)),
          ),
            w.assign(G(U(0.22), U(0.5), r).mul(c)));
        }).Else(() => {
          let e = XL(i.mul(JL.x).add(a.mul(JL.y)).add(o.mul(JL.z))),
            r = K(n, Z(0.022, 0.024, 0.028), Z(0.07, 0.06, 0.04)),
            l = sR(CL(e, s.sunDir).mul(0.75).add(0.25));
          (C.assign(
            r
              .mul(g.mul(l).add(t.irradiance(e)))
              .add(g.mul(_).mul(K(n, Z(0.12, 0.08, 0.05), Z(0.35, 0.28, 0.16))))
              .add(t.sunPhong(e, h.negate(), 40, K(n, U(0.5), U(0.15))).mul(b.w)),
          ),
            w.assign(c));
        }),
          H(c.greaterThan(0.004), () => {
            e.assign(m);
          }));
      }),
      e
    );
  })()),
    (T.fragmentNode = ZI(() => Q(t.ditherHDR(C), w))()));
  let D = new Vi(EZ(), T);
  ((D.count = bZ),
    (D.frustumCulled = !1),
    (D.renderOrder = 4),
    (D.name = `insects`),
    D.layers.set(2),
    (D.visible = $.insects),
    (D.userData.reactiveVertexNode = ZI(() => {
      let e = Q(0, 0, 2, 1).toVar();
      return (
        H(v(NL), () => {
          let { cov: t, clip: n } = E();
          H(t.greaterThan(0.004), () => {
            e.assign(n);
          });
        }),
        e
      );
    })()));
  let O = 0,
    k = new N(i.position.x, i.position.y + 1.4, i.position.z),
    A = new N(),
    j = new on(),
    ee = [y];
  return {
    mesh: D,
    uniforms: p,
    MIDGE_POOL: yZ,
    FLY_POOL: 128,
    homes: u,
    insPos: d,
    insVel: f,
    prepare(e, t, n) {
      if (((D.visible = $.insects), !$.insects)) return [];
      ((O += e), (p.pxPerM.value = 0.5 * n.y * t.projectionMatrix.elements[5]));
      let r = i.position.y + 2 * i.centerHeight + 0.45;
      return (
        k.lerp(A.set(i.position.x, r, i.position.z), 1 - Math.exp(-e * 2)),
        u.swarms.forEach((e, t) => {
          let n = t === 0 && $.duckSwarm ? k : e;
          (a.atCPU(n.x, n.z, j).multiplyScalar(0.12),
            m[t].value.set(
              n.x + j.x + 0.25 * Math.sin(O * 0.23 + t * 1.7),
              n.y + 0.12 * Math.sin(O * 0.41 + t),
              n.z + j.y + 0.25 * Math.cos(O * 0.19 + t * 2.3),
              e.r,
            ));
        }),
        ee
      );
    },
  };
}
var kZ = `/assets/audio/`;
function AZ(e, t) {
  let n = e.createGain();
  return (
    (n.gain.value = 0),
    n.connect(t),
    {
      input: n,
      fadeIn: () => {
        let t = e.currentTime;
        (n.gain.setValueAtTime(0, t), n.gain.linearRampToValueAtTime(1, t + 2));
      },
    }
  );
}
