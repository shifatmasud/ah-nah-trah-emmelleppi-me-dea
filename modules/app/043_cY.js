// bytes 1266583-1278216 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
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
