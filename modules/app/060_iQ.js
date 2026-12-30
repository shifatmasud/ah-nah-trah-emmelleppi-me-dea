// bytes 1478364-1483641 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function iQ(e, t, n, r) {
  let { U: i } = e,
    a = 31,
    o = () => (a = (a * 16807) % 2147483647) / 2147483647,
    s = Array.from({ length: nQ }, () => ({
      angle: o() * Math.PI * 2,
      radius: 14 + o() * 16,
      dir: o() < 0.5 ? 1 : -1,
      cx: (o() - 0.5) * 20,
      cz: (o() - 0.5) * 20,
      drift: o() * 100,
      h: 0,
      hPhase: o() * 10,
      speed: 7 + o() * 2.5,
      flap: o() * 6,
      flapping: o() < 0.5,
      t: o() * 3,
      bank: 0,
      lift: 0,
      tailwind: 0,
      pitch: 0,
      lastY: null,
      size: 0.85 + o() * 0.3,
    }));
  s[1].angle = 0.65;
  let c = new aa(new Float32Array(32), 4),
    l = new aa(new Float32Array(32), 4);
  (c.setUsage(pt), l.setUsage(pt));
  let u = FL(c),
    d = FL(l),
    f = new aa(new Float32Array(nQ), 1).setUsage(pt),
    p = FL(f),
    m = cL(`aWing`, `vec2`),
    h = cL(`aCol`, `vec3`),
    g = () => {
      let e = m.x,
        t = fR(d.x).mul(0.5).mul(d.y).add(0.08),
        n = fR(d.x.sub(0.6)).mul(0.35).mul(d.y).add(0.05),
        r = (e, t) => {
          let n = vL(t),
            r = fR(t);
          return Z(e.x.mul(n).sub(e.y.mul(r)), e.x.mul(r).add(e.y.mul(n)), e.z);
        },
        i = t.mul(e),
        a = n.mul(e).mul(m.y),
        o = Z(e.mul(0.04), 0.022, 0),
        s = Z(e.mul(0.3), 0.024, 0),
        c = r(r($L.sub(s), a).add(s).sub(o), i)
          .add(o)
          .mul(d.w),
        l = r(JL, i.add(a)),
        f = vL(d.z),
        h = fR(d.z),
        g = (e) => Z(e.x.mul(f).sub(e.y.mul(h)), e.x.mul(h).add(e.y.mul(f)), e.z),
        _ = vL(u.w),
        v = fR(u.w),
        y = (e) => Z(e.x.mul(_).add(e.z.mul(v)), e.y, e.z.mul(_).sub(e.x.mul(v))),
        b = vL(p),
        x = fR(p),
        S = (e) => Z(e.x, e.y.mul(b).add(e.z.mul(x)), e.z.mul(b).sub(e.y.mul(x)));
      return { P: u.xyz.add(y(S(g(c)))), N: XL(y(S(g(l)))) };
    },
    _ = DR(Z(), `vGullColor`),
    v = DR(X(), `vGullUV`),
    y = new Zy();
  ((y.name = `gulls`),
    (y.side = 2),
    (y.vertexNode = ZI(() => {
      let { P: e, N: r } = g();
      v.assign(X(eL($L.x).div(0.67), U(0.15).sub($L.z).div(0.33)));
      let a = XL(fL.sub(e)),
        o = K(CL(r, a).lessThan(0), r.negate(), r).toVar(),
        s = n.sample(e, o, { capsule: !1 }),
        c = nR(sR(CL(a.negate(), i.sunDir)), 4)
          .mul(0.5)
          .mul(K(CL(r, i.sunDir).mul(CL(r, a)).lessThan(0), U(1), U(0))),
        l = t.diffuse(h, o, s, { ao: o.y.mul(0.25).add(0.75) });
      return (_.assign(l.add(t.sunRadiance().mul(h).mul(c).mul(s))), pL.mul(hL.mul(Q(e, 1))));
    })()),
    (y.fragmentNode = ZI(() => Q(t.ditherHDR(_.mul(e.T.fauna.sample(v).depth(9).rgb)), 1))()));
  let b = new Vi(rQ(), y);
  ((b.frustumCulled = !1),
    (b.name = `gulls`),
    (b.count = 0),
    (b.userData.reactiveVertexNode = ZI(() => pL.mul(hL.mul(Q(g().P, 1))))()));
  let x = new Zy();
  ((x.name = `gullShadow`),
    (x.side = 1),
    (x.forceSinglePass = !0),
    (x.transparent = !0),
    (x.depthWrite = !1));
  let S = DR(Q(), `vGullShade`);
  ((x.vertexNode = ZI(() => {
    let e = i.sunDir.xz.div(W(i.sunDir.y, 0.1)),
      t = u.xz.sub(e.mul(u.y)).toVar();
    for (let r = 0; r < 2; r++) t = u.xz.sub(e.mul(u.y.sub(n.terrainHeight(t)))).toVar();
    let r = $L.xy,
      a = X(vL(u.w), fR(u.w).negate()),
      o = fR(d.x).mul(d.y).mul(0.65).add(0.1),
      s = r.x.mul(vL(d.z)).mul(vL(o)),
      c = r.x.mul(fR(d.z)).add(eL(r.x).mul(fR(o))),
      l = X(a.y.negate(), a.x),
      f = s.sub(CL(e, a).mul(c)).mul(r.x.sign()).clamp(eL(r.x).mul(0.52), eL(r.x).mul(1.65)),
      p = CL(e, l).mul(c).clamp(eL(r.x).mul(-0.85), eL(r.x).mul(0.85)),
      m = a.mul(f.mul(r.x.sign())).add(l.mul(r.y.sub(p))),
      h = t.add(m.mul(d.w)).toVar(),
      g = n.terrainHeight(h).toVar(),
      _ = n
        .surface(h)
        .x.mul(n.clouds(h, g))
        .mul(q(0.1, 0.18, i.sunDir.y))
        .mul(q(-0.06, 0.1, g))
        .mul(q(0, 0.2, U(NR.L / 2).sub(W(eL(h.x), eL(h.y)))));
    return (
      S.assign(Q(r, u.y.sub(g).clamp(0, 25).mul(0.006), _)),
      pL.mul(hL.mul(Q(h.x, g.add(0.009), h.y, 1)))
    );
  })()),
    (x.fragmentNode = ZI(() => {
      let e = eL(S.x),
        t = S.z,
        n = zL(X(e.sub(0.3).mul(0.26), S.y.add(e.mul(e).mul(0.21)))),
        r = zL(X(e, S.y.mul(0.44)));
      return Q(
        0,
        0,
        0,
        q(0.01, 0.13, n.min(r).sub(t.mul(0.45)))
          .oneMinus()
          .mul(q(0.54, 0.78, e).oneMinus())
          .mul(U(0.44).div(t.mul(10).add(1)))
          .mul(S.w),
      );
    })()));
  let C = new Vi(new Do(1.6, 1, 12, 6), x);
  ((C.frustumCulled = !1), b.add(C));
  let w = new on(),
    T = {
      count: Y(0, `uint`),
      centers: SR(
        s.map(() => new En()),
        `vec4`,
      ),
    };
  function E(e, t) {
    let n = Math.min(Math.max(Math.round($.gulls), 0), nQ);
    ((b.count = Math.max(n, 1)), (C.count = b.count), (b.visible = n > 0), (T.count.value = 0));
    let a = i.sunDir.value;
    for (let i = 0; i < n; i++) {
      let n = s[i];
      ((n.t -= e),
        n.t <= 0 && ((n.flapping = !n.flapping), (n.t = n.flapping ? 1.5 + o() * 1.5 : 3 + o() * 4)));
      let u = i === 2,
        d = i === 1,
        p = u || d ? 18 : n.radius,
        m = d ? 10 : u ? 9 : n.cx + Math.sin(t * 0.03 + n.drift) * 6,
        h = d ? -4 : u ? 6 : n.cz + Math.cos(t * 0.025 + n.drift) * 6,
        g = Math.cos(n.angle),
        _ = Math.sin(n.angle);
      r.atCPU(m + g * p, h + _ * p, w);
      let v = (w.y * g - w.x * _) * n.dir,
        y = an.smoothstep(w.length() - r.uniforms.speed.value, 0, 1.4) * an.smoothstep(-v, 0, 2.5);
      ((n.lift += (y - n.lift) * (1 - Math.exp(-e * (y > n.lift ? 3 : 1.1)))),
        (n.tailwind += (an.clamp(v * 0.42, -2, 2) - n.tailwind) * (1 - Math.exp(-e * 2.4))));
      let b = (n.angle + Math.PI / 2) * 0.5,
        x = d ? an.smoothstep(Math.cos(b), 0.76, 0.993) : 0,
        S = d && Math.sin(b) * n.dir > 0,
        C = Math.max((n.flapping ? 1 - n.lift : 0) * (1 - x), S ? 4 * x * (1 - x) : 0);
      ((l.array[i * 4 + 1] += (C - l.array[i * 4 + 1]) * (1 - Math.exp(-e * 3))),
        (n.flap += e * 2 * Math.PI * 2.8 * (0.3 + 0.7 * l.array[i * 4 + 1])));
      let E = n.speed + n.tailwind,
        D = (n.dir * E) / p;
      n.angle += D * e;
      let O = m + Math.cos(n.angle) * p,
        k = h + Math.sin(n.angle) * p,
        A = Math.sin(t * 0.21 + n.hPhase),
        j =
          NR.seaLevel +
          n.lift * 0.85 +
          (u ? Math.max(4, $.gullHeight * 0.55) + A * 0.65 : $.gullHeight + A * 2.5 + i * 0.8),
        ee = NR.seaLevel + 1.15,
        M = d ? Math.max(YR(O, k) + 1.1, an.lerp(j, ee, x)) : j;
      if (e > 0 && n.lastY !== null) {
        let t = Math.atan2(M - n.lastY, E * e);
        n.pitch += (an.clamp(t, -0.68, 0.68) - n.pitch) * (1 - Math.exp(-e * 6));
      }
      ((n.lastY = M), f.setX(i, n.pitch));
      let te = Math.atan2(-Math.sin(n.angle) * n.dir, Math.cos(n.angle) * n.dir);
      n.bank += (Math.atan((E * D) / 9.81) - n.bank) * (1 - Math.exp(-e * 2));
      let ne = i * 4;
      if (
        ((c.array[ne] = O),
        (c.array[ne + 1] = M),
        (c.array[ne + 2] = k),
        (c.array[ne + 3] = te),
        (l.array[ne] = n.flap),
        (l.array[ne + 2] = n.bank),
        (l.array[ne + 3] = n.size),
        a.y > 0.1)
      ) {
        let e = O - (a.x * M) / a.y,
          t = k - (a.z * M) / a.y;
        if (Math.max(Math.abs(e), Math.abs(t)) < NR.L / 2 + 10) {
          let r = an.smoothstep(a.y, 0.1, 0.18) / (1 + M * 0.12);
          T.centers.array[T.count.value++].set(e, t, n.size, r);
        }
      }
    }
    ((c.needsUpdate = !0), (l.needsUpdate = !0), (f.needsUpdate = !0));
  }
  return { mesh: b, update: E, MAX: nQ, positions: c.array, casters: T };
}
function aQ() {
  let e = {
    onChange() {
      return e;
    },
    hide() {
      return e;
    },
    controllersRecursive() {
      return [];
    },
  };
  return e;
}
