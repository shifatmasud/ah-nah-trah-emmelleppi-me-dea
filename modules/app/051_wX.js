// bytes 1396952-1402978 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function wX(e, t, n, r = null) {
  let { U: i, T: a } = t,
    o = NR.L,
    s = new Dn(vX, vX, { type: C, format: re, depthBuffer: !1 });
  ((s.texture.minFilter = m),
    (s.texture.magFilter = f),
    (s.texture.generateMipmaps = !0),
    (s.texture.mipmaps = xX(yX)));
  let c = new pr(),
    l = new Bs(-1, 1, 1, -1, 0, 1),
    u = gX,
    d = 0,
    p = EX(gX),
    h = new pi();
  (h.setAttribute(`position`, p.attributes.position), h.setIndex(p.index));
  let g = () => {
    (TX(p, gX, o, t.cpu.info, d), h.setDrawRange(0, p.userData.still * 3));
  };
  g();
  let _ = (e) => {
      let t = DR(X(), `vCausticRef`),
        s = DR(X(), `vCausticHit`),
        c = e === null ? null : DR(U(), `vCausticAtt`),
        l = new Zy();
      ((l.name = `caustics`),
        (l.transparent = !0),
        (l.blending = 5),
        (l.blendEquation = 100),
        (l.blendSrc = 201),
        (l.blendDst = 201),
        (l.depthTest = !1),
        (l.depthWrite = !1),
        (l.side = 2),
        (l.forceSinglePass = !0),
        (l.vertexNode = ZI(() => {
          let l = $L.xy.mul(o).toVar(),
            u = l.div(o).add(0.5).toVar(),
            d = a.comp.sample(u).level(0).toVar(),
            f = n.decodeDepth(a.bakeInfo.sample(u).level(0).x).toVar(),
            p = W(d.x.add(f), 0).toVar(),
            m = (e === null ? p : HL(p, e)).toVar(),
            h = X(l).toVar(),
            g = X(l).toVar();
          return (
            H(p.greaterThan(0), () => {
              let e = i.time.div(RR.loop),
                t = X(l.x.mul(0.8).sub(l.y.mul(0.6)), l.x.mul(0.6).add(l.y.mul(0.8))),
                n = aH(a.detail.sample(Z(t.div(RR.patch * 0.41), e.add(0.37))).level(0).xy),
                o = G(U(0.14), U(1), q(0.008, 0.1, p)),
                s = aH(a.detail.sample(Z(l.div(RR.patch), e)).level(0).xy)
                  .add(X(n.x.mul(0.8).add(n.y.mul(0.6)), n.y.mul(0.8).sub(n.x.mul(0.6))).mul(0.55))
                  .mul(i.detailStrength.mul(i.detailNorm).mul(0.055))
                  .mul(o),
                c = r ? r.sampleSlope(l).mul(q(0.01, 0.05, p)) : X(0),
                f = d.yz.add(c).add(s),
                _ = XL(Z(f.x.negate(), 1, f.y.negate())),
                v = i.sunDir.negate(),
                y = iR(v, _, SX),
                b = iR(v, Z(0, 1, 0), SX),
                x = m.div(W(y.y.negate(), 0.1)),
                S = a.body.sample(u).level(0),
                C = wL(
                  S.x
                    .mul(i.sedDensity)
                    .mul(m)
                    .add(S.y.mul(i.whiteDensity).mul(HL(m, i.whiteDepth)))
                    .negate(),
                );
              (h.assign(l.add(b.xz.mul(m.div(b.y.negate())))), g.assign(G(h, l.add(y.xz.mul(x)), C)));
            }),
            s.assign(g),
            t.assign(h),
            c && c.assign(K(f.greaterThan(0.03), U(1), U(0))),
            Q(g.x.div(o).mul(2), g.y.div(o).mul(-2), 0, 1)
          );
        })()),
        (l.fragmentNode = ZI(() => {
          let e = (e, t) => eL(e.x.mul(t.y).sub(e.y.mul(t.x))),
            n = e(bL(t), xL(t)),
            r = e(bL(s), xL(s)),
            i = HL(n.div(W(r, 1e-10)), 16);
          return Q(c ? i.mul(c) : i, 0, 0, 1);
        })()));
      let u = new Vi(e === null ? p : h, l);
      return ((u.frustumCulled = !1), u);
    },
    v = _(null);
  c.add(v);
  let y = new ir();
  ((y.renderOrder = 1), c.add(y));
  let b = new Dn(256, 256, { type: C, format: te, depthBuffer: !1 });
  ((b.texture.minFilter = b.texture.magFilter = f), (b.texture.generateMipmaps = !1));
  let x = new pr(),
    S = _(CX);
  x.add(S);
  let w = () => {
      let e = new Dn(256, 256, { type: C, format: te, depthBuffer: !1 });
      return (
        (e.texture.minFilter = m),
        (e.texture.magFilter = f),
        (e.texture.generateMipmaps = !0),
        (e.texture.mipmaps = xX(bX)),
        e
      );
    },
    T = [w(), w()],
    E = 0,
    D = -1,
    O = yR(b.texture),
    k = yR(T[1].texture),
    A = Y(1),
    j = new Zy();
  ((j.name = `shaftSmooth`),
    (j.fragmentNode = ZI(() => Q(G(k.sample(wR()).level(0).x, O.sample(wR()).level(0).x, A), 0, 0, 1))()));
  let ee = new IT(j),
    M = new dr(),
    ne = new dr(0, 1, 0),
    ie = yR(s.texture),
    ae = yR(T[0].texture);
  return (
    (a.caustics = ie),
    {
      sample: (e, t = U(0)) => {
        let n = W(t, 0),
          r = W(VL(n.mul(i.causticDepthBlur).add(1)).sub(i.causticLodBias), 0),
          a = e.div(o).add(0.5),
          s = Z(ie.sample(a).level(r).x).toVar();
        return (
          H(i.causticDispersion.greaterThan(0), () => {
            let e = i.sunDir.xz,
              t = W(zL(e), 0.001),
              c = W(n, pR(n).mul(0.55)).mul(q(0.03, 0.14, n)),
              l = e.div(t).mul(c.mul(i.causticDispersion).mul(0.022)).div(o);
            (s.x.assign(ie.sample(a.add(l)).level(r).x), s.z.assign(ie.sample(a.sub(l)).level(r).x));
          }),
          G(Z(1), s, wL(n.negate().div(W(i.causticDepthFade, 0.01))))
        );
      },
      sampleWithFish: (e, t = U(0)) => {
        let n = W(t, 0),
          r = W(VL(n.mul(i.causticDepthBlur).add(1)).sub(i.causticLodBias), 0),
          a = e.div(o).add(0.5),
          s = ie.sample(a).level(r).toVar(),
          c = Z(s.x).toVar();
        return (
          H(i.causticDispersion.greaterThan(0), () => {
            let e = i.sunDir.xz,
              t = W(zL(e), 0.001),
              s = W(n, pR(n).mul(0.55)).mul(q(0.03, 0.14, n)),
              l = e.div(t).mul(s.mul(i.causticDispersion).mul(0.022)).div(o);
            (c.x.assign(ie.sample(a.add(l)).level(r).x), c.z.assign(ie.sample(a.sub(l)).level(r).x));
          }),
          { caust: G(Z(1), c, wL(n.negate().div(W(i.causticDepthFade, 0.01)))), fish: s.y }
        );
      },
      setShadowCaster(e) {
        (y.clear(), e && y.add(e));
      },
      sampleShaft: (e, t = U(0)) => ae.sample(e.div(o).add(0.5)).level(t).x,
      SHAFT_DEPTH: CX,
      shaftTexture: b.texture,
      texture: s.texture,
      mesh: v,
      scene: c,
      camera: l,
      setGrid(e) {
        if (e === u) return;
        u = e;
        let n = v.geometry,
          r = p;
        (e !== _X && ((r = EX(e)), TX(r, e, o, t.cpu.info, d)), (v.geometry = r), n !== p && n.dispose());
      },
      setReach(e) {
        e !== d && ((d = e), g(), v.geometry !== p && TX(v.geometry, u, o, t.cpu.info, d));
      },
      get grid() {
        return u;
      },
      setResolution(e) {
        s.width !== e && (s.setSize(e, e), (i.causticLodBias.value = Math.log2(vX / e)));
      },
      render({ shafts: t = !0 } = {}) {
        let n = e.getClearAlpha();
        if (
          (e.getClearColor(M),
          e.setClearColor(ne, 1),
          e.setRenderTarget(s),
          (y.visible = i.fishShadow.value > 0),
          e.render(c, l),
          e.setClearColor(0, 0),
          i.godRays.value > 0 && t)
        ) {
          (e.setRenderTarget(b), e.render(x, l));
          let t = performance.now() / 1e3;
          ((A.value = D < 0 ? 1 : 1 - Math.exp(-(t - D) / Math.max(i.godRaysSmooth.value, 0.001))), (D = t));
          let n = T[1 - E];
          ((k.value = T[E].texture), e.setRenderTarget(n), ee.render(e), (E ^= 1), (ae.value = n.texture));
        } else D = -1;
        (e.setRenderTarget(null), e.setClearColor(M, n));
      },
    }
  );
}
function TX(e, t, n, r, i = 0) {
  let a = PR.N,
    o = (e, t) => r[(Math.min(Math.max(t, 0), a - 1) * a + Math.min(Math.max(e, 0), a - 1)) * 2],
    s = (e, t) => {
      let r = (e / n + 0.5) * a - 0.5,
        i = (t / n + 0.5) * a - 0.5,
        s = Math.floor(r),
        c = Math.floor(i),
        l = r - s,
        u = i - c,
        d =
          (((o(s, c) * (1 - l) + o(s + 1, c) * l) * (1 - u) +
            (o(s, c + 1) * (1 - l) + o(s + 1, c + 1) * l) * u) /
            255) *
            2 -
          1;
      return Math.sign(d) * d * d * PR.dMax;
    },
    c = t + 1,
    l = e.index.array,
    u = e.attributes.position.array,
    d = new Uint8Array(c * c);
  for (let e = 0; e < c * c; e++) {
    let t = s(u[e * 3] * n, u[e * 3 + 1] * n);
    d[e] = t > 0 ? 3 : +(t > -i);
  }
  let f = 0,
    p = 0;
  for (let e = 0; e < 2; e++) {
    for (let n = 0; n < t; n++)
      for (let r = 0; r < t; r++) {
        let t = n * c + r,
          i = t + 1,
          a = t + c,
          o = a + 1;
        (d[t] | d[i] | d[a] | d[o]) === (e === 0 ? 3 : 1) &&
          ((l[f++] = t), (l[f++] = a), (l[f++] = i), (l[f++] = i), (l[f++] = a), (l[f++] = o));
      }
    e === 0 && (p = f);
  }
  (e.setDrawRange(0, f),
    (e.index.needsUpdate = !0),
    (e.userData.triangles = f / 3),
    (e.userData.still = p / 3));
}
function EX(e) {
  let t = e + 1,
    n = new Float32Array(t * t * 3);
  for (let r = 0; r < t; r++)
    for (let i = 0; i < t; i++) {
      let a = (r * t + i) * 3;
      ((n[a] = i / e - 0.5), (n[a + 1] = 0.5 - r / e));
    }
  let r = new Uint32Array(e * e * 6),
    i = 0;
  for (let n = 0; n < e; n++)
    for (let a = 0; a < e; a++) {
      let e = n * t + a,
        o = e + 1,
        s = e + t,
        c = s + 1;
      ((r[i++] = e), (r[i++] = s), (r[i++] = o), (r[i++] = o), (r[i++] = s), (r[i++] = c));
    }
  let a = new pi();
  return (a.setAttribute(`position`, new Zr(n, 3)), a.setIndex(new Zr(r, 1)), a);
}
var DX = (e, t, n) => {
    let r = Math.min(Math.max((n - e) / (t - e), 0), 1);
    return r * r * (3 - 2 * r);
  },
  OX = 16384,
  kX = 4096,
  AX = 16,
  jX = 1024,
  MX = 32,
  NX = { crown: 0, rock: 1, fling: 2 },
  PX = Math.PI * 2,
  FX = 1.8;
