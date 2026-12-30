// bytes 1466731-1478364 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function ZZ(e, t, n, r, i) {
  let { U: a } = e,
    o = 5,
    s = () => (o = (o * 16807) % 2147483647) / 2147483647,
    c = [],
    l = [],
    u = [];
  for (let e of r.points) {
    let t = Math.round(e.density * 26 + e.density * e.density * 30 + s() * 1.5);
    for (let n = 0; n < t; n++) {
      let t = (s() + s() + s() - 1.5) * (0.83 - 0.36 * e.density),
        r = 0.12 + s() * 0.33,
        i = e.dir + (s() - 0.5) * (s() < 0.7 ? 0.9 : Math.PI) + (n % 2) * Math.PI,
        a = e.x + (s() - 0.5) * 0.25 - Math.sin(e.dir) * t,
        o = e.z + Math.cos(e.dir) * t;
      c.push(a - Math.cos(i) * r * 0.5, o - Math.sin(i) * r * 0.5, i, r);
      let u = 0.007 + s() * 0.006,
        d = (s() - 0.5) * 2.7;
      l.push(u, Math.abs(d) < 0.001 ? 0.001 : d, s(), s() ** 1.5);
    }
    if (s() < e.density * 0.35) {
      let t = 0.02 + s() * 0.03,
        n = e.x + (s() - 0.5) * 0.3,
        r = e.z + (s() - 0.5) * 1;
      u.push(n, r, t, s());
    }
  }
  let d = c.length / 4,
    f = u.length / 4;
  function p(e, t) {
    for (let n = 0; n < e.length; n += 4 * t) {
      let t = e[n],
        r = e[n + 1],
        i = 0.06 + s() * 0.15;
      for (let a = 0; a < 6 && r - a > -NR.L / 2 + 1; a += 0.08)
        if (!(YR(t, r - a) > i)) {
          XR(t, r - a) < 0.12 && (e[n + 1] = r - a);
          break;
        }
    }
  }
  (p(c, 19), p(u, 5));
  let m = d + f,
    h = hR(new iE(new Float32Array(m ? c.concat(u) : [0, 0, 0, 0]), 4), `vec4`, m || 1).toReadOnly(),
    g = new iE(new Float32Array((m || 1) * 4), 4),
    _ = hR(g, `vec4`, m || 1),
    v = hR(g, `vec4`, m || 1).toReadOnly(),
    y = (e) => t.terrainHeight(e),
    b = ZI(() => {
      let t = NL,
        n = h.element(t),
        r = _.element(t),
        i = n.xy.add(r.xy).toVar(),
        o = i.div(a.L).add(0.5),
        s = e.T.comp.sample(o).level(0).x.sub(y(i)).toVar(),
        c = q(0.002, 0.045, s),
        l = HL(a.dt, 0.06);
      H(c.greaterThan(0).or(r.w.greaterThan(0)), () => {
        let i = e.T.oceanFlow.sample(o).level(0).yz.toVar(),
          a = i.div(W(zL(i), 1)).mul(c),
          u = t.greaterThanEqual(J(d)).select(0.21, 0.34),
          f = r.xy.add(
            a
              .mul(u)
              .sub(r.xy.mul(c.mul(0.65)))
              .mul(l),
          ),
          p = n.z.add(r.z),
          m = CL(a, X(fR(p).negate(), vL(p)))
            .mul(l)
            .mul(2),
          h = HL(s.max(0), 0.044).mul(c);
        r.assign(Q(f, r.z.add(m), G(r.w, h, l.mul(14)).sub(l.mul(0.002)).max(0)));
      });
    })()
      .compute(m || 1)
      .setName(`wrackDrift`),
    x = (e, t) => y(e.add(t)).sub(y(e)),
    S = new aa(new Float32Array(c), 4),
    C = FL(S),
    w = FL(new aa(new Float32Array(l), 4)),
    T = new aa(new Float32Array(d), 1),
    E = FL(T),
    D = DR(Z(), `vWrackColor`),
    O = DR(X(), `vWrackUV`),
    k = (e) =>
      t
        .surface(e.xz)
        .x.mul(t.capsuleShadow(e.add(Z(0, 0.02, 0))))
        .mul(t.clouds(e.xz, e.y)),
    A = new Zy();
  ((A.name = `wrack`),
    (A.side = 2),
    (A.vertexNode = ZI(() => {
      let e = $L.x.add($L.z.mul(w.w)),
        t = $L.y,
        r = v.element(NL).toVar(),
        i = C.z.add(r.z),
        a = C.w,
        o = w.x,
        s = w.y,
        c = i.add(s.mul(e)),
        l = X(fR(c).sub(fR(i)), vL(i).sub(vL(c))).mul(a.div(s)),
        u = X(fR(c).negate(), vL(c)),
        d = w.z,
        f = e.mul(e).mul(e).mul(e),
        p = fR(e.mul(6).add(d.mul(20))).mul(0.85),
        m = fR(e.mul(5).add(d.mul(13)))
          .mul(0.5)
          .add(0.5),
        h = f.mul(d.mul(d)).mul(a).mul(0.12),
        g = t.mul(o).mul(U(1).sub(p.mul(p).mul(0.5))),
        _ = C.xy
          .add(r.xy)
          .add(l)
          .add(u.mul(g))
          .sub(X(vL(c), fR(c)).mul(h.mul(0.7))),
        b = q(0, 0.28, e),
        S = d.mul(0.005).add(m.mul(0.009)).mul(b).add(0.001).add(t.mul(o).mul(p)).add(h),
        T = G(E.add(x(C.xy, r.xy)), y(_), b)
          .add(S)
          .add(r.w.mul(b)),
        A = Z(_.x, T, _.y).toVar(),
        j = G(Z(0.092, 0.079, 0.034), Z(0.45, 0.37, 0.24), w.w)
          .mul(e.mul(0.43).add(0.76))
          .mul(ML(NL.add(99)).mul(0.42).add(0.79)),
        ee = XL(Z(u.x.mul(p).negate(), 1, u.y.mul(p).negate())),
        M = d.mul(4).floor().add(0.5).add(t.mul(0.86));
      return (
        O.assign(X(e, M.mul(0.25))),
        D.assign(n.diffuse(j, ee, k(A), { ao: U(0.75) })),
        pL.mul(hL.mul(Q(A, 1)))
      );
    })()),
    (A.fragmentNode = ZI(() => Q(n.ditherHDR(D.mul(e.T.strand.sample(O).depth(4).rgb)), 1))()));
  let j = new Vi(JZ(), A);
  ((j.count = d), (j.frustumCulled = !1), (j.name = `wrack`));
  let ee = FL(new aa(new Float32Array(u.length ? u : [0, 0, 0, 0]), 4)),
    M = new aa(new Float32Array(f || 1), 1),
    te = FL(M),
    ne = YZ(),
    re = DR(Z(), `vBallColor`),
    ie = new Zy();
  ((ie.name = `wrackBalls`),
    (ie.side = 2),
    (ie.vertexNode = ZI(() => {
      let e = ee.z,
        t = ee.w,
        r = ML($L.x.mul(13.7).add($L.y.mul(7.3)).add($L.z.mul(3.1)).add(t.mul(50)).toUint())
          .mul(0.15)
          .add(0.925),
        i = Z(t.mul(0.46).add(0.98), 0.8, 0.93),
        a = $L.mul(i).mul(e).mul(r),
        o = vL(t.mul(6.28)),
        s = fR(t.mul(6.28)),
        c = Z(a.x.mul(o).sub(a.z.mul(s)), a.y, a.x.mul(s).add(a.z.mul(o))),
        l = v.element(NL.add(J(d))).xy.toVar(),
        u = ee.xy.add(l),
        f = zL(l),
        p = l.div(W(f, 1e-5)),
        m = f.mul(0.68).div(e),
        h = (e) => {
          let t = CL(e.xz, p),
            n = vL(m),
            r = fR(m),
            i = e.xz.add(p.mul(t.mul(n.sub(1)).add(e.y.mul(r))));
          return Z(i.x, e.y.mul(n).sub(t.mul(r)), i.y);
        },
        g = Z(u.x, te.add(x(ee.xy, l)).add(e.mul(0.66)), u.y)
          .add(h(c))
          .toVar(),
        _ = JL.div(i),
        y = XL(h(Z(_.x.mul(o).sub(_.z.mul(s)), _.y, _.x.mul(s).add(_.z.mul(o))))),
        b = ML($L.x.mul(31.1).add($L.z.mul(17.3)).add($L.y.mul(5.7)).add(t.mul(9)).toUint()),
        S = G(Z(0.19, 0.123, 0.071), Z(0.43, 0.315, 0.19), b),
        C = k(g).mul(y.y.mul(0.5).add(0.5));
      return (re.assign(n.diffuse(S, y, C, { ao: y.y.mul(0.35).add(0.6) })), pL.mul(hL.mul(Q(g, 1))));
    })()),
    (ie.fragmentNode = ZI(() =>
      Q(n.ditherHDR(re.mul(e.T.strand.sample(wR().mul(X(2, 1))).depth(5).rgb)), 1),
    )()));
  let ae = new Vi(ne, ie);
  ((ae.count = f), (ae.frustumCulled = !1), (ae.visible = f > 0), (ae.name = `wrackBalls`));
  let oe = new ir();
  (oe.add(j, ae), (oe.name = `wrack`));
  let se = new Vi(
    new pi(),
    qZ(`wrackContact`, 0.6, null, (e) => {
      let t = v.element(OR.div(J(4)).add(J(d))).xy.toVar();
      return e.add(Z(t.x, x(e.xz, t), t.y));
    }),
  );
  ((se.frustumCulled = !1), (se.name = `wrackContact`), (se.visible = f > 0), oe.add(se));
  let ce;
  function le() {
    if (ce === i.attributes.position) return;
    ce = i.attributes.position;
    let e = HZ(i);
    for (let t = 0; t < d; t++) T.setX(t, e(S.getX(t), S.getY(t)));
    T.needsUpdate = !0;
    let t = UZ(e);
    for (let n = 0; n < f; n++) {
      let r = n * 4,
        i = u[r],
        a = u[r + 1],
        o = u[r + 2],
        s = u[r + 3],
        c = Math.cos(s * 6.28),
        l = Math.sin(s * 6.28);
      (M.setX(n, e(i, a)), t.add(i, a, c, l, o * (0.98 + s * 0.46) * 1.44, o * 1.34, M.getX(n)));
    }
    ((M.needsUpdate = !0), se.geometry.dispose(), (se.geometry = t.build()));
  }
  return (
    le(),
    { group: oe, ribbons: j, balls: ae, count: d, nBalls: f, U: a, update: le, step: b, motion: g }
  );
}
function QZ(e, t) {
  let n = [],
    r = [],
    i = [],
    a = [],
    o = new dr(),
    s = Array(t).fill(0);
  function c(e, t, a, c, l = s) {
    return (
      n.push(e / 1e3, t / 1e3, a / 1e3),
      o.setHex(c).toArray(r, r.length),
      i.push(...l),
      n.length / 3 - 1
    );
  }
  function l(e, t, n = !0) {
    let r = Math.max(e.length, t.length);
    for (let i = 0; i < (n ? r : r - 1); i++) {
      let n = (i + 1) % r;
      (e.length > 1 && a.push(e[i], e[n], t[i] ?? t[0]), t.length > 1 && a.push(e[n] ?? e[0], t[n], t[i]));
    }
  }
  function u() {
    let o = new pi();
    return (
      o.setAttribute(`position`, new ti(n, 3)),
      o.setAttribute(`aCol`, new ti(r, 3)),
      o.setAttribute(e, new ti(i, t)),
      o.setIndex(a),
      o.computeVertexNormals(),
      o
    );
  }
  return { vertex: c, join: l, build: u };
}
var $Z = 40;
function eQ() {
  let { vertex: e, join: t, build: n } = QZ(`aLeg`, 2),
    r = 13744021,
    i = 15851455,
    a = 9921342,
    o = 12094041,
    s = [
      [25, 12],
      [23, -6],
      [15, -16],
      [0, -19],
      [-15, -16],
      [-23, -6],
      [-25, 12],
      [-20, 17],
      [-8, 15],
      [0, 17],
      [8, 15],
      [20, 17],
    ],
    c = [e(0, 5, 0, a)];
  for (let [n, a, l] of [
    [0.82, 8, o],
    [1, 16, 8476475],
    [1.015, 18, i],
    [0.74, 22, r],
  ]) {
    let r = s.map(([t, r], i) => e(n * t, a, n * r, a === 22 && i % 3 == 0 ? 9728851 : l));
    (t(c, r), (c = r));
  }
  t(c, [e(0, 23, 1, 12490079)]);
  function l(n, r) {
    let i = r.map((e) => new N().fromArray(e)),
      a,
      o = new N(0, 0, 1);
    r.forEach(([s, c, l, u, d, f], p) => {
      let m = i[Math.min(p + 1, r.length - 1)]
          .clone()
          .sub(i[Math.max(p - 1, 0)])
          .normalize(),
        h = m.clone().cross(o).normalize();
      o = h.clone().cross(m);
      let g = Array.from({ length: u ? n : 1 }, (t, r) => {
        let i = (2 * Math.PI * r) / n,
          a = new N(s, c, l).addScaledVector(o, u * Math.cos(i)).addScaledVector(h, u * Math.sin(i));
        return e(a.x, a.y, a.z, d, f);
      });
      (a && t(a, g), (a = g));
    });
  }
  for (let e of [-1, 1]) {
    for (let [t, n] of [-13, -6, 2, 10].entries()) {
      let o = [e, t + 1],
        s = [44, 58, 61, 52][t];
      l(3, [
        [15 * e, 12, n * 0.8, 3.1, a],
        [s * e * 0.71, 23 - Math.abs(t - 2) * 2, n * 1.63, 3.4, r, o],
        [s * e * 0.94, 10, n * 2.26, 2, i, o],
        [s * e, -1, n * 2.56, 0, a, o],
      ]);
    }
    l(7, [
      [13 * e, 16, 10, 3, a],
      [14 * e, 25, 13, 2.5, i],
      [14 * e, 27, 13, 3.4, 4470834],
      [14 * e, 30, 13, 3.5, 1251356],
      [14 * e, 32, 13, 2.5, 3946803],
      [14 * e, 33, 13, 0, 7631979],
    ]);
    let t = e > 0 ? 1 : 0.77;
    (l(6, [
      [17 * e, 11, 10, 4, a],
      [29 * e, 14, 20, 4.5, o],
      [21 * e, 13, 26, 7 * t, r],
      [13 * e, 11, 29, 5 * t, i],
      [5 * e, 8, 31, 0, o],
    ]),
      l(5, [
        [17 * e, 14, 27, 3.4 * t, o],
        [11 * e, 19, 30, 2.4 * t, i, [e, -1]],
        [4 * e, 14, 31, 0, a, [e, -1]],
      ]));
  }
  return n();
}
function tQ(e, t, n, r, i) {
  let a = NR.L,
    { data: o, N: s } = i,
    c = (e, t) =>
      o[
        Math.min(s - 1, Math.max(0, Math.floor((t / a + 0.5) * s))) * s +
          Math.min(s - 1, Math.max(0, Math.floor((e / a + 0.5) * s)))
      ] / 255,
    l = (e, t) => {
      if (Math.abs(e) > a / 2 - 1 || Math.abs(t) > a / 2 - 1) return !1;
      let n = YR(e, t) - NR.seaLevel;
      return n > 0.03 && n < 0.9 && c(e, t) < 0.05 && XR(e, t) < 0.3;
    },
    u = 7,
    d = () => (u = (u * 16807) % 2147483647) / 2147483647,
    f = [];
  for (let e = 0; f.length < $Z && e < 2e4; e++) {
    let e = (d() - 0.5) * a,
      t = (d() - 0.5) * a;
    l(e, t) &&
      f.push({
        x: e,
        z: t,
        home: [e, t],
        yaw: d() * Math.PI * 2,
        state: `idle`,
        t: d() * 3,
        vx: 0,
        vz: 0,
        gait: d() * 10,
        moving: 0,
        size: 0.8 + d() * 0.5,
      });
  }
  let p = new aa(new Float32Array(160), 4),
    m = new aa(new Float32Array(160), 4);
  (p.setUsage(pt), m.setUsage(pt));
  let h = FL(p),
    g = FL(m),
    _ = new aa(new Float32Array(80), 2).setUsage(pt),
    v = FL(_),
    y = cL(`aLeg`, `vec2`),
    b = DR(Z(), `vCrabColor`),
    x = DR(X(), `vCrabUV`),
    S = new Zy();
  ((S.name = `crabs`),
    (S.vertexNode = ZI(() => {
      let e = $L.mul(g.z).toVar(),
        r = eL(y.x).greaterThan(0.5).and(y.y.greaterThan(0.5)),
        i = g.x.add(y.y.mul(Math.PI)).add(y.x.mul(Math.PI / 2)),
        a = fR(i).max(0).mul(g.y.mul(0.008).add(0.0015)).mul(g.z),
        o = vL(i).mul(g.y.mul(0.006).add(0.001)).mul(g.z);
      (e.y.addAssign(K(r, a, U(0))),
        e.y.addAssign(K(y.y.lessThan(0), fR(i).mul(0.002).mul(g.z), U(0))),
        e.x.addAssign(K(r, o.mul(y.x), U(0))));
      let s = vL(h.w),
        c = fR(h.w),
        l = (e) => Z(e.x.mul(s).add(e.z.mul(c)), e.y, e.z.mul(s).sub(e.x.mul(c))),
        u = l(e).toVar();
      u.y.addAssign(CL(u.xz, v));
      let d = h.xyz.add(u),
        f = l(JL),
        p = XL(f.sub(Z(v.x, 0, v.y).mul(f.y)));
      x.assign(X($L.x.mul(7.23), $L.z.add($L.y.mul(0.32)).mul(-10.94)).add(0.5));
      let m = cL(`aCol`, `vec3`);
      return (
        b.assign(t.diffuse(m, p, n.sample(d, p, { capsule: !0 }), { ao: p.y.mul(0.3).add(0.7) })),
        pL.mul(hL.mul(Q(d, 1)))
      );
    })()),
    (S.fragmentNode = ZI(() => Q(t.ditherHDR(b.mul(e.T.fauna.sample(x).depth(8).rgb)), 1))()));
  let C = new Vi(eQ(), S);
  ((C.frustumCulled = !1), (C.name = `crabs`));
  let w = new on(),
    T = { eta: 0, depth: 0, b: 0 };
  function E(e, t, n) {
    let i = Math.min(Math.round($.crabCount * nU.crabs), f.length);
    ((C.count = Math.max(i, 1)), (C.visible = i > 0));
    let a = n.position;
    for (let n = 0; n < i; n++) {
      let i = f[n];
      ((i.t -= e), w.set(i.x - a.x, i.z - a.z));
      let o = w.length(),
        s = YR(i.x, i.z),
        c = NR.seaLevel + r(i.x, i.z, t, T).eta - s,
        u = 0;
      if (o < $.crabFear)
        ((i.state = `flee`),
          (i.t = 1.2),
          w.normalize(),
          (i.vx = w.x),
          (i.vz = w.y),
          (i.yaw = Math.atan2(w.x, w.y) + Math.PI / 2),
          (u = 1.2));
      else if (c > 0.02) {
        let e = 0.2,
          t = YR(i.x + e, i.z) - YR(i.x - e, i.z),
          n = YR(i.x, i.z + e) - YR(i.x, i.z - e),
          r = Math.hypot(t, n) || 1;
        ((i.vx = t / r), (i.vz = n / r), (i.state = `flee`), (i.t = 0.6), (u = 0.8));
      } else if (i.state === `flee` && i.t > 0) u = 1;
      else if (i.state === `walk` && i.t > 0) u = 0.15;
      else if (i.t <= 0) {
        if (i.state !== `idle`) ((i.state = `idle`), (i.t = 1 + Math.random() * 4));
        else {
          ((i.state = `walk`), (i.t = 1 + Math.random() * 2));
          let e = Math.random() * Math.PI * 2,
            t = i.home[0] - i.x,
            n = i.home[1] - i.z;
          (Math.hypot(t, n) > 3 && (e = Math.atan2(t, n)),
            (i.vx = Math.sin(e)),
            (i.vz = Math.cos(e)),
            (i.yaw = e + (Math.PI / 2) * (Math.random() < 0.5 ? 1 : -1)));
        }
      }
      if (u > 0) {
        let t = i.x + i.vx * u * e * $.crabSpeed,
          n = i.z + i.vz * u * e * $.crabSpeed;
        l(t, n) || c > 0.02 ? ((i.x = t), (i.z = n)) : i.state === `walk` && (i.t = 0);
      }
      ((i.moving += (Math.min(u / 1.2, 1) - i.moving) * (1 - Math.exp(-e * 8))),
        (i.gait += e * (4 + 26 * i.moving) * $.crabSpeed));
      let d = n * 4;
      if (
        ((p.array[d] = i.x),
        (p.array[d + 1] = (u > 0 ? YR(i.x, i.z) : s) - 0.002),
        (p.array[d + 2] = i.z),
        (p.array[d + 3] = i.yaw),
        (m.array[d] = i.gait),
        (m.array[d + 1] = i.moving),
        (m.array[d + 2] = i.size),
        (m.array[d + 3] = 0),
        u > 0 || !i.fitted)
      ) {
        let e = 0.055 * i.size;
        (_.setXY(
          n,
          (YR(i.x + e, i.z) - YR(i.x - e, i.z)) / (2 * e),
          (YR(i.x, i.z + e) - YR(i.x, i.z - e)) / (2 * e),
        ),
          (i.fitted = !0),
          (_.needsUpdate = !0));
      }
    }
    ((p.needsUpdate = !0), (m.needsUpdate = !0));
  }
  return { mesh: C, update: E, count: f.length, MAX: $Z, list: f };
}
var nQ = 8;
function rQ() {
  let { vertex: e, join: t, build: n } = QZ(`aWing`, 2),
    r = 16184815,
    i = 10267327,
    a = 2369333,
    o = 16758057;
  function s(n, i) {
    let a;
    for (let [o, s, c, l, u, d = r] of i) {
      let r = Array.from({ length: c ? n : 1 }, (t, r) => {
        let i = (2 * Math.PI * r) / n;
        return e(c * Math.cos(i), s + l * Math.sin(i), o, Math.sin(i) > 0.1 ? u : d);
      });
      (a && t(a, r), (a = r));
    }
  }
  (s(8, [
    [-228, 5, 0, 0, r],
    [-185, 7, 36, 12, r],
    [-155, 6, 45, 25, r],
    [-80, 2, 60, 49, i],
    [15, -4, 66, 63, i],
    [92, -6, 55, 55, i],
    [154, 3, 35, 36, r],
    [203, 16, 38, 40, r],
    [234, 17, 34, 36, r],
    [257, 12, 21, 21, r],
    [267, 9, 0, 0, r],
  ]),
    s(6, [
      [245, 11, 16, 15, o, o],
      [290, 9, 10, 11, o, 14518305],
      [311, 7, 8, 12, o, 13517344],
      [328, -2, 0, 0, o, o],
    ]));
  let c;
  for (let n = -6; n <= 6; n++) {
    let a = n / 6,
      o = [e(a * 38, 5, -137, i), e(a * 75, 6 - 13 * a * a, -298 + 30 * a * a + 6 * (n % 2) ** 2, r)];
    (c && t(o, c, !1), (c = o));
  }
  for (let n of [-1, 1]) {
    (t(
      Array.from({ length: 8 }, (t, r) =>
        e(34 * n, 23 + 6 * Math.cos((r * Math.PI) / 4), 230 + 7 * Math.sin((r * Math.PI) / 4), 6568467),
      ),
      [e(37 * n, 23, 230, 460806)],
    ),
      (c = null));
    for (let [o, s, l, u, d] of [
      [23, 93, -132, 29, i],
      [72, 90, -141, 32, i],
      [105, 80, -141, 27, i],
      [210, 84, -116, 28, i],
      [300, 112, -79, 24, i],
      [358, 111, -67, 21, i],
      [445, 72, -81, 13, i],
      [484, 41, -95, 10, 7503250],
      [520, 12, -101, 6, a],
      [548, -13, -119, 4, a],
      [559, -24, -107, 3, a],
      [580, -44, -132, 2, a],
      [589, -53, -117, 2, a],
      [609, -78, -142, 1, a],
      [619, -89, -128, 1, r],
      [643, -124, -146, 0, a],
      [657, -148, -151, 0, r],
    ]) {
      let i = [n, an.smoothstep(o, 210, 358)],
        a = s - l,
        f = [
          e(n * o, u, s, d, i),
          e(n * o, u + a * 0.07, s - a * 0.32, d, i),
          e(n * o, u, l + a * 0.13, d, i),
          e(n * o, u - a * 0.04, l, o < 484 ? r : d, i),
        ];
      (c && t(c, f, !1), (c = f));
    }
  }
  return n();
}
