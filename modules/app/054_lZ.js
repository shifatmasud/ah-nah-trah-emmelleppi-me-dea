// bytes 1421379-1432621 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function lZ(e, t, n = {}) {
  let { U: r, T: i } = e,
    a = { ...iZ },
    { N: o, dx: s } = a,
    c = o / 2,
    l = Math.log2(o),
    u = o - 1,
    d = n.name ?? `wake`,
    f = PL(o * o, `vec4`),
    p = PL(o * o, `vec2`),
    m = new Float32Array(o);
  for (let e = 0; e < o / 2; e++)
    ((m[2 * e] = Math.cos((-2 * Math.PI * e) / o)), (m[2 * e + 1] = Math.sin((-2 * Math.PI * e) / o)));
  let h = cZ(m, 2, `vec2`).toReadOnly(),
    g = new Uint32Array(o);
  for (let e = 0; e < o; e++) {
    let t = 0;
    for (let n = 0; n < l; n++) t |= ((e >> n) & 1) << (l - 1 - n);
    g[e] = t;
  }
  let _ = cZ(g, 1, `uint`).toReadOnly(),
    v = {
      dt: Y(1 / 60),
      D: Y(2),
      clear: Y(1),
      mask: Y(n.mask === !1 ? 0 : 1),
      win: Y(new En()),
      mid: Y(new En(0, -1e4, 0, 1)),
      end: Y(new En(0, -1e4, 0, 1)),
      hull: Y(new En(iZ.hullA, iZ.hullC, iZ.hullEps, iZ.srcR)),
      amp: Y(new on()),
      drift: Y(new on()),
    },
    y = (e, t) => {
      let n = e.x.mul(t.x).add(e.y.mul(t.y)),
        r = e.y.mul(t.x).sub(e.x.mul(t.y)),
        i = v.hull.x,
        a = v.hull.y,
        o = W(X(n.div(i), r.div(a)).length(), 1e-4);
      return { f: U(1).div(wL(o.sub(1).div(v.hull.z)).add(1)), a: n, c: r, rn: o };
    },
    b = (e) => {
      let t = oR(e.mul(2 / Math.PI)).toVar(),
        n = e.sub(t.mul(Math.PI / 2)).toVar(),
        r = n.mul(n).toVar(),
        i = n
          .mul(r.mul(r.mul(r.mul(r.mul(1 / 362880).sub(1 / 5040)).add(1 / 120)).sub(1 / 6)).add(1))
          .toVar(),
        a = r
          .mul(r.mul(r.mul(r.mul(1 / 40320).sub(1 / 720)).add(1 / 24)).sub(0.5))
          .add(1)
          .toVar(),
        o = IL(t).bitAnd(IL(3)).toVar();
      return {
        sn: K(o.equal(IL(0)), i, K(o.equal(IL(1)), a, K(o.equal(IL(2)), i.negate(), a.negate()))),
        cs: K(o.equal(IL(0)), a, K(o.equal(IL(1)), i.negate(), K(o.equal(IL(2)), a.negate(), i))),
      };
    },
    x = (e, t) => X(e.x.mul(t.x).sub(e.y.mul(t.y)), e.x.mul(t.y).add(e.y.mul(t.x))),
    S = (e, t) => Q(x(e.xy, t), x(e.zw, t)),
    C = (e, t, n, r, i) => {
      let a = 1 << r,
        s = t.bitAnd(J(a - 1)),
        c = t
          .shiftRight(J(r))
          .shiftLeft(J(r + 1))
          .add(s),
        l = h.element(s.mul(J(o / (2 * a)))),
        u = (i ? X(l.x, l.y.negate()) : l).toVar();
      for (let t of n) {
        let n = c.add(J(t)).toVar(),
          r = n.add(J(a)).toVar(),
          o = e.element(n).toVar(),
          s = e.element(r).toVar();
        if (i) {
          let t = S(s, u).toVar();
          (e.element(n).assign(o.add(t)), e.element(r).assign(o.sub(t)));
        } else (e.element(n).assign(o.add(s)), e.element(r).assign(S(o.sub(s), u)));
      }
      jR();
    },
    w = (e, t, n) => {
      for (let r = l - 1; r >= 0; r--) C(e, t, n, r, !1);
    },
    T = (e, t, n) => {
      for (let r = 0; r < l; r++) C(e, t, n, r, !0);
    },
    E = (e, t) => {
      let n = e.sub(t).bitAnd(IL(u)).toVar();
      return { w: t.add(n), m: n };
    },
    D = ZI(() => {
      let e = AR(`vec4`, o),
        n = BL.x,
        l = MR.x,
        d = IL(l),
        p = IL(v.win.x),
        m = IL(v.win.y),
        h = IL(v.win.z),
        g = IL(v.win.w),
        _ = E(d, m),
        b = E(d, g),
        x = U(_.w).add(0.5).mul(s).toVar(),
        S = U(_.m),
        C = HL(S, U(u).sub(S)).toVar(),
        T = K(_.w.equal(b.w), U(1), U(0)).mul(U(1).sub(v.clear)).toVar(),
        D = l.mul(J(o));
      for (let o of [0, c]) {
        let c = n.add(J(o)),
          l = E(IL(c), p),
          d = E(IL(c), h),
          m = U(l.m),
          g = U(l.w).add(0.5).mul(s).toVar(),
          _ = K(l.w.equal(d.w), T, U(0)).toVar(),
          b = HL(C, HL(m, U(u).sub(m))),
          S = U(1).sub(b.div(a.sponge));
        (_.mulAssign(K(b.lessThan(a.sponge), wL(S.mul(S).mul(v.dt).mul(-25)), U(1))),
          H(v.mask.greaterThan(0), () => {
            let e = t.decodeDepth(i.bakeInfo.sample(X(g, x).add(v.drift).div(r.L).add(0.5)).level(0).x),
              n = wL(v.dt.mul(-a.maskRate).mul(U(1).sub(q(a.mask0, a.mask1, e))));
            _.mulAssign(K(e.greaterThan(0), n, U(0)));
          }));
        let w = U(0).toVar(),
          O = X(g.sub(v.mid.x), x.sub(v.mid.y)).toVar();
        (H(O.dot(O).lessThan(v.hull.w.mul(v.hull.w)), () => {
          w.assign(v.amp.x.mul(y(O, v.mid.zw).f));
        }),
          e.element(c).assign(Q(K(_.greaterThan(0), f.element(D.add(c)).xy.mul(_), X(0)), w, 0)));
      }
      (jR(), w(e, n, [0]));
      for (let t of [0, c]) {
        let r = n.add(J(t));
        f.element(D.add(r)).assign(e.element(r));
      }
    })()
      .compute(o * c, [c, 1, 1])
      .setName(`${d}Rows`),
    O = (2 * Math.PI) / (o * s),
    k = [
      D,
      ZI(() => {
        let e = AR(`vec4`, 2 * o),
          t = BL.x,
          n = MR.x,
          r = n.equal(J(0)),
          i = K(r, J(c), J(o).sub(n)),
          s = [n, i],
          l = [_.element(n).toVar(), _.element(i).toVar()];
        for (let n = 0; n < 2; n++)
          for (let r of [0, c]) {
            let i = t.add(J(r));
            e.element(i.add(J(n * o))).assign(f.element(i.mul(J(o)).add(l[n])));
          }
        (jR(), w(e, t, [0, o]));
        let d = [],
          p = (e) => K(e.lessThan(c), e, e.sub(o)).mul(O),
          m = [U(n), K(r, U(c), U(o).sub(U(n)))];
        for (let n = 0; n < 2; n++)
          for (let i of [0, c]) {
            let l = t.add(J(i)),
              f = _.element(l).toVar(),
              h = _.element(J(o).sub(f).bitAnd(J(u))).toVar(),
              g = n === 0 ? K(r, J(0), J(o)) : K(r, J(o), J(0)),
              y = e.element(l.add(J(n * o))).toVar(),
              x = e.element(h.add(g)).toVar(),
              S = p(m[n]).toVar(),
              C = p(U(f)).toVar(),
              w = S.mul(S).add(C.mul(C)),
              T = pR(w),
              E = X(y.x.add(x.x), y.y.sub(x.y)).mul(0.5).toVar(),
              D = X(y.y.add(x.y), x.x.sub(y.x)).mul(0.5).toVar(),
              O = y.zw,
              k = T.mul(vR(HL(T.mul(v.D), 10))).toVar(),
              A = w.mul(a.sig).add(a.g).toVar(),
              j = pR(k.mul(A)).toVar(),
              ee = w.mul(a.nu).add(a.gamma0).toVar(),
              M = b(j.mul(v.dt)),
              te = wL(ee.mul(v.dt).negate()),
              ne = M.cs.toVar(),
              re = M.sn.toVar(),
              ie = j.greaterThan(1e-6),
              ae = K(ie, k.div(W(j, 1e-6)).mul(re), k.mul(v.dt)),
              oe = K(ie, A.div(W(j, 1e-6)).mul(re), A.mul(v.dt)),
              se = ee.mul(ee).add(k.mul(A)),
              ce = O.mul(k.div(se).negate()).toVar(),
              le = O.mul(ee.div(se).negate()).toVar(),
              ue = E.sub(ce),
              de = D.sub(le),
              fe = K(w.greaterThan(0), U(1 / (o * o)), U(0)),
              pe = ce
                .add(ue.mul(ne).add(de.mul(ae)).mul(te))
                .mul(fe)
                .toVar(),
              me = le
                .add(de.mul(ne).sub(ue.mul(oe)).mul(te))
                .mul(fe)
                .toVar(),
              he = K(s[n].equal(J(c)), U(0), S),
              ge = K(f.equal(J(c)), U(0), C);
            d.push([
              l.add(J(n * o)),
              Q(
                pe.x.sub(me.y),
                pe.y.add(me.x),
                he.mul(pe.y).add(ge.mul(pe.x)).negate(),
                he.mul(pe.x).sub(ge.mul(pe.y)),
              ).toVar(),
            ]);
          }
        jR();
        for (let [t, n] of d) e.element(t).assign(n);
        (jR(), T(e, t, [0, o]));
        for (let n = 0; n < 2; n++)
          for (let r of [0, c]) {
            let i = t.add(J(r));
            f.element(i.mul(J(o)).add(l[n])).assign(e.element(i.add(J(n * o))));
          }
      })()
        .compute(c * c, [c, 1, 1])
        .setName(`${d}Cols`),
      ZI(() => {
        let e = AR(`vec4`, o),
          t = BL.x,
          n = MR.x,
          r = n.mul(J(o));
        for (let n of [0, c]) {
          let i = t.add(J(n));
          e.element(i).assign(f.element(r.add(i)));
        }
        (jR(), T(e, t, [0]));
        let i = U(E(IL(n), IL(v.win.y)).w)
          .add(0.5)
          .mul(s)
          .toVar();
        for (let n of [0, c]) {
          let a = t.add(J(n)),
            o = e.element(a).toVar();
          f.element(r.add(a)).assign(o);
          let c = X(
              U(E(IL(a), IL(v.win.x)).w)
                .add(0.5)
                .mul(s)
                .sub(v.end.x),
              i.sub(v.end.y),
            ).toVar(),
            l = X(0).toVar();
          (H(c.dot(c).lessThan(v.hull.w.mul(v.hull.w)), () => {
            let e = v.end.zw,
              { f: t, a: n, c: r, rn: i } = y(c, e),
              a = v.hull.x.mul(v.hull.x),
              o = v.hull.y.mul(v.hull.y),
              s = t.mul(t.oneMinus()).div(v.hull.z).div(i).mul(v.amp.y).negate();
            l.assign(
              X(n.mul(e.x).div(a).sub(r.mul(e.y).div(o)), n.mul(e.y).div(a).add(r.mul(e.x).div(o))).mul(s),
            );
          }),
            p.element(r.add(a)).assign(o.zw.add(l)));
        }
      })()
        .compute(o * c, [c, 1, 1])
        .setName(`${d}RowsInv`),
    ],
    A = sZ(a),
    j = (e, t = !1) => {
      let n = r.wakeWin.w,
        i = e.mul(n).sub(0.5).toVar(),
        a = EL(i).toVar(),
        c = i.sub(oR(r.wakeWin.xy.mul(n))).toVar(),
        l = X(0).toVar(),
        d = U(0).toVar(),
        m = HL(HL(c.x, c.y), HL(U(u - 1).sub(c.x), U(u - 1).sub(c.y)))
          .mul(s)
          .toVar();
      return (
        H(m.greaterThanEqual(0), () => {
          let e = i.sub(a),
            n = IL(a.x).bitAnd(IL(u)),
            r = IL(a.y).bitAnd(IL(u)),
            s = n.add(1).bitAnd(IL(u)),
            c = r.add(1).bitAnd(IL(u)),
            m = J(r.mul(o).add(n)).toVar(),
            h = J(r.mul(o).add(s)).toVar(),
            g = J(c.mul(o).add(n)).toVar(),
            _ = J(c.mul(o).add(s)).toVar(),
            v = (t, n, r, i) => G(G(t, n, e.x), G(r, i, e.x), e.y);
          (l.assign(v(p.element(m), p.element(h), p.element(g), p.element(_))),
            t && d.assign(v(f.element(m).x, f.element(h).x, f.element(g).x, f.element(_).x)));
        }),
        { slope: l, h: d, edge: m }
      );
    },
    ee = (e) => y(e.sub(v.end.xy), v.end.zw).rn,
    M = null,
    te = { x: 0, z: 0 },
    ne = {};
  function re(e) {
    ((v.dt.value = e.dt),
      (v.D.value = e.D),
      (v.clear.value = e.clear),
      v.win.value.set(e.oN[0], e.oN[1], e.oO[0], e.oO[1]),
      v.mid.value.set(e.mid.x, e.mid.z, e.mid.hx, e.mid.hz),
      v.end.value.set(e.end.x, e.end.z, e.end.hx, e.end.hz),
      v.hull.value.set(...e.hull),
      v.amp.value.set(e.mid.p, e.end.d0),
      v.drift.value.set(e.drift?.[0] ?? 0, e.drift?.[1] ?? 0),
      (M = e));
  }
  return {
    nodes: k,
    state: f,
    slopes: p,
    uniforms: v,
    planner: A,
    read: j,
    hullDist: ee,
    get last() {
      return M;
    },
    update(e, t, n = 1) {
      let i = A.st;
      (i.clear || !(i.since < a.alive)) && ((te.x = 0), (te.z = 0));
      let c = t.dx ?? 0,
        l = t.dz ?? 0;
      (e > 0 && Number.isFinite(c + l) && ((te.x += c), (te.z += l)),
        Object.assign(ne, t),
        (ne.x = t.x - te.x),
        (ne.z = t.z - te.z));
      let u = A.update(e, ne, n);
      return (
        u && ((u.drift = [te.x, te.z]), re(u), r.wakeWin.value.set(u.oN[0] * s, u.oN[1] * s, o * s, 1 / s)),
        r.wakeShift.value.set(i.sx + te.x, i.sz + te.z),
        u !== null
      );
    },
    apply: re,
    reset() {
      A.reset();
    },
    get fade() {
      return A.fade;
    },
    get source() {
      return A.st.on;
    },
  };
}
function uZ() {
  return NR.seaLevel + Math.max(1.25, 3 * $.waveHeight) + 0.25;
}
function dZ(e, { refine: t = !1 } = {}) {
  let n = NR.L,
    r = n / e,
    i = new Float32Array(e * e);
  for (let t = 0; t < e; t++)
    for (let a = 0; a < e; a++) {
      let o = 1 / 0;
      for (let e = 0; e <= 2; e++)
        for (let i = 0; i <= 2; i++) o = Math.min(o, YR(-n / 2 + (a + i / 2) * r, -n / 2 + (t + e / 2) * r));
      i[t * e + a] = o;
    }
  let a = new pi();
  return ((a.userData = { segments: e, refine: t, cellMin: i }), pZ(a), a);
}
function fZ(e, t) {
  let { segments: n, refine: r, cellMin: i } = e.userData,
    a = new Uint8Array(n * n);
  if (!r) return a;
  let o = new Uint8Array(n * n),
    s = Math.max(1.1, 3 * $.waveHeight);
  for (let e = 0; e < n; e++)
    for (let r = 0; r < n; r++) {
      let a = e * n + r;
      t[a] && i[a] > NR.seaLevel - s && (o[a] = 1);
    }
  for (let e = 0; e < n; e++)
    for (let r = 0; r < n; r++)
      if (t[e * n + r])
        for (let t = -1; t <= 1 && !a[e * n + r]; t++)
          for (let i = -1; i <= 1; i++) {
            let s = e + t,
              c = r + i;
            if (s >= 0 && c >= 0 && s < n && c < n && o[s * n + c]) {
              a[e * n + r] = 1;
              break;
            }
          }
  return a;
}
function pZ(e) {
  let { segments: t, cellMin: n } = e.userData,
    r = uZ(),
    i = new Uint8Array(t * t);
  for (let e = 0; e < t * t; e++) i[e] = +(n[e] < r);
  let a = fZ(e, i),
    o = NR.L,
    s = 2 * t + 1,
    c = o / (2 * t),
    l = new Int32Array(s * s).fill(-1),
    u = new Float32Array(s * s * 3),
    d = new Uint32Array(t * t * 8 * 3),
    f = [],
    p = Math.max(1, t >> 5),
    m = 0,
    h = 0,
    g = 0,
    _ = (e, t) => {
      let n = t * s + e;
      return (
        l[n] < 0 && ((l[n] = m), (u[m * 3] = -o / 2 + e * c), (u[m * 3 + 2] = -o / 2 + t * c), m++),
        l[n]
      );
    },
    v = (e, t, n) => {
      ((t[0] - e[0]) * (n[1] - e[1]) - (t[1] - e[1]) * (n[0] - e[0]) > 0 && ([t, n] = [n, t]),
        (d[h++] = _(e[0], e[1])),
        (d[h++] = _(t[0], t[1])),
        (d[h++] = _(n[0], n[1])));
    },
    y = (e, t, n) => {
      (v([e, t], [e, t + n], [e + n, t]), v([e + n, t], [e, t + n], [e + n, t + n]));
    };
  for (let e = 0; e < t; e++)
    for (let n = 0; n < t; n++) {
      n === 0 && e % p === 0 && f.push({ start: h, box: new Or() });
      let r = e * t + n;
      if (!i[r]) continue;
      let o = f[f.length - 1].box;
      ((o.min.x = Math.min(o.min.x, n)), (o.max.x = Math.max(o.max.x, n + 1)));
      let s = 2 * n,
        c = 2 * e;
      if (a[r]) {
        (y(s, c, 1), y(s + 1, c, 1), y(s, c + 1, 1), y(s + 1, c + 1, 1), g++);
        continue;
      }
      let l = e > 0 && a[r - t],
        u = e < t - 1 && a[r + t],
        d = n > 0 && a[r - 1],
        m = n < t - 1 && a[r + 1];
      if (!(l || u || d || m)) {
        y(s, c, 2);
        continue;
      }
      let _ = [[s, c]];
      (l && _.push([s + 1, c]),
        _.push([s + 2, c]),
        m && _.push([s + 2, c + 1]),
        _.push([s + 2, c + 2]),
        u && _.push([s + 1, c + 2]),
        _.push([s, c + 2]),
        d && _.push([s, c + 1]));
      for (let e = 0; e < _.length; e++) v([s + 1, c + 1], _[e], _[(e + 1) % _.length]);
    }
  (e.index && e.dispose(),
    e.setAttribute(`position`, new Zr(u.slice(0, m * 3), 3)),
    e.setIndex(new Zr(d.slice(0, h), 1)),
    e.setDrawRange(0, h));
  for (let e = 0; e < f.length; e++) {
    let n = f[e],
      i = n.box;
    ((n.end = f[e + 1]?.start ?? h),
      i.min.set((i.min.x * o) / t - o / 2, -r - 1, (e * p * o) / t - o / 2),
      i.max.set((i.max.x * o) / t - o / 2, r + 1, ((e + 1) * p * o) / t - o / 2));
  }
  return (
    (e.userData.rows = f.filter((e) => e.end > e.start)),
    (e.userData.mesh = {
      triangles: h / 3,
      vertices: m,
      fineCells: g,
      gridTriangles: t * t * 2,
      level: uZ(),
    }),
    e.userData.mesh
  );
}
function mZ(e, t) {
  let n = e.index.count,
    r = 0;
  for (let i of e.userData.rows) (!t || t.intersectsBox(i.box)) && ((n = Math.min(n, i.start)), (r = i.end));
  return (e.setDrawRange(n, Math.max(0, r - n)), r > n);
}
var hZ = 512,
  gZ = [
    { c: [-4, -25.5], r: 5, period: 70, len: 0.16, shape: [0.67, 0.65, 0.82] },
    { c: [12, -26.5], r: 4, period: 55, len: 0.2, shape: [0.82, 0.81, 0.92] },
    { c: [15.5, -15.5], r: 3.2, period: 45, len: 0.26, shape: [1.15, 1.37, 1.12] },
    { c: [-8.5, -12.5], r: 3, period: 50, len: 0.24, shape: [1.19, 1.64, 1.16] },
    { c: [-22, -19], r: 3.5, period: 60, len: 0.34, shape: [1.26, 0.91, 1.05] },
    { c: [4, -20], r: 3, period: 40, len: 0.12, shape: [1.04, 1.43, 1.3] },
    { c: [25, -11], r: 2.5, period: 48, len: 0.2, shape: [0.93, 0.96, 0.93] },
    { c: [-18, -27], r: 4, period: 65, len: 0.22, shape: [1, 1.27, 1.15] },
  ];
function _Z() {
  let e = [0, 0, -0.48],
    t = [];
  for (let [n, r, i] of [
    [-0.405, 0.017, 0.031],
    [-0.24, 0.042, 0.075],
    [0.015, 0.063, 0.12],
    [0.23, 0.061, 0.109],
    [0.38, 0.041, 0.072],
  ]) {
    let a = e.length / 3;
    for (let o = 0; o < 6; o++) {
      let s = (o * Math.PI) / 3;
      e.push(-Math.sin(s) * r, Math.cos(s) * i, n);
      let c = a + o,
        l = a + ((o + 1) % 6);
      a === 1 ? t.push(0, l, c) : t.push(c - 6, l - 6, c, l - 6, l, c);
    }
  }
  let n = e.length / 3;
  e.push(0, -0.009, 0.5);
  for (let e = 0; e < 6; e++) t.push(n - 6 + e, n - 6 + ((e + 1) % 6), n);
  let r = (n, r, i) => {
    let a = e.length / 3;
    (e.push(...n, ...r, ...i, ...n, ...i, ...r), t.push(a, a + 1, a + 2, a + 3, a + 4, a + 5));
  };
  for (let e of [-1, 1])
    (r([0, 0, -0.385], [0, e * 0.147, -0.66], [0, 0, -0.546]),
      r([e * 0.042, 0, 0.235], [e * 0.044, -0.051, 0.203], [e * 0.104, -0.065, 0.037]));
  (r([0, 0.085, 0.185], [0, 0.064, -0.22], [0, 0.161, 0.055]),
    r([0, -0.072, -0.067], [0, -0.125, -0.226], [0, -0.042, -0.275]));
  let i = new pi();
  return (i.setAttribute(`position`, new ti(e, 3)), i.setIndex(t), i.computeVertexNormals(), i);
}
