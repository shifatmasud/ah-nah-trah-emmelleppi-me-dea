// bytes 1321259-1334805 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function HY(e, t, { nmax: n = 512, name: r = `bloomFFT`, margin: i = 0 } = {}) {
  let a = i ? n : Math.floor(n / 1.25),
    o = BY(new Float32Array(a * n * 4), 4, `vec4`),
    c = new Float32Array(n);
  for (let e = 0; e < n / 2; e++)
    ((c[2 * e] = Math.cos((-2 * Math.PI * e) / n)), (c[2 * e + 1] = Math.sin((-2 * Math.PI * e) / n)));
  let l = BY(c, 2, `vec2`).toReadOnly(),
    u = Y(new En(1, 1, 1, 1)),
    d = Y(0),
    p = yR(t),
    m = new wI(1, 1);
  ((m.type = C),
    (m.format = j),
    (m.magFilter = m.minFilter = f),
    (m.wrapS = m.wrapT = s),
    (m.generateMipmaps = !1),
    (m.colorSpace = ``),
    (m.name = r));
  let h = gR(m).toWriteOnly(),
    g = (e, t) => X(e.x.mul(t.x).sub(e.y.mul(t.y)), e.x.mul(t.y).add(e.y.mul(t.x))),
    _ = (e, t) => Q(g(e.xy, t), g(e.zw, t)),
    v = {},
    y = (e) =>
      (v[e] ??= {
        node: BY(new Float32Array((e / 2 + 1) * e * 4), 4, `vec4`).toReadOnly(),
        key: null,
        wanted: null,
        ready: !1,
        core: 0,
      }),
    b = {};
  function x(e) {
    if (b[e]) return b[e];
    let t = Math.log2(e),
      a = e / 2,
      s = n / e,
      c = BY(Uint32Array.from(RY(e)), 1, `uint`).toReadOnly(),
      f = y(e).node,
      m = (t, n, r, i, a) => {
        let o = 1 << i,
          c = n.bitAnd(J(o - 1)),
          u = n
            .shiftRight(J(i))
            .shiftLeft(J(i + 1))
            .add(c),
          d = l.element(c.mul(J((e / (2 * o)) * s))),
          f = (a ? X(d.x, d.y.negate()) : d).toVar();
        for (let e of r) {
          let n = u.add(J(e)).toVar(),
            r = n.add(J(o)).toVar(),
            i = t.element(n).toVar(),
            s = t.element(r).toVar();
          if (a) {
            let e = _(s, f).toVar();
            (t.element(n).assign(i.add(e)), t.element(r).assign(i.sub(e)));
          } else (t.element(n).assign(i.add(s)), t.element(r).assign(_(i.sub(s), f)));
        }
        jR();
      },
      g = (e, n, r) => {
        for (let i = t - 1; i >= 0; i--) m(e, n, r, i, !1);
      },
      v = (e, n, r) => {
        for (let i = 0; i < t; i++) m(e, n, r, i, !0);
      },
      x = ZI(() => {
        let t = AR(`vec4`, e),
          n = BL.x,
          r = MR.x;
        for (let e of [0, a]) {
          let a = n.add(J(e)),
            o = Q(0).toVar(),
            s = X(U(a), U(r));
          (H(
            i
              ? s.x
                  .greaterThanEqual(d)
                  .and(s.y.greaterThanEqual(d))
                  .and(s.x.lessThan(u.x.sub(d)))
                  .and(s.y.lessThan(u.y.sub(d)))
              : U(a).lessThan(u.x),
            () => {
              let e = (i ? s.sub(d) : s).add(0.5).mul(u.zw),
                t = u.zw.mul(0.25),
                n = (n, r) => p.sample(e.add(t.mul(X(n, r)))).level(0).rgb;
              o.assign(Q(n(-1, -1).add(n(1, -1)).add(n(-1, 1)).add(n(1, 1)).mul(0.25), 1));
            },
          ),
            t.element(a).assign(o));
        }
        (jR(), g(t, n, [0]));
        let s = r.mul(J(e));
        for (let e of [0, a]) {
          let r = n.add(J(e));
          o.element(s.add(r)).assign(t.element(r));
        }
      })()
        .compute(1, [a, 1, 1])
        .setName(`${r}Rows${e}`),
      S = ZI(() => {
        let t = AR(`vec4`, 2 * e),
          n = BL.x,
          r = MR.x,
          i = r.equal(J(0)),
          s = K(i, J(a), J(e).sub(r)),
          l = [c.element(r).toVar(), c.element(s).toVar()];
        for (let r = 0; r < 2; r++)
          for (let i of [0, a]) {
            let a = n.add(J(i)),
              s = Q(0).toVar();
            (H(U(a).lessThan(u.y), () => {
              s.assign(o.element(a.mul(J(e)).add(l[r])));
            }),
              t.element(a.add(J(r * e))).assign(s));
          }
        (jR(), g(t, n, [0, e]));
        let d = [];
        for (let o = 0; o < 2; o++)
          for (let s of [0, a]) {
            let l = n.add(J(s)),
              u = c
                .element(
                  J(e)
                    .sub(c.element(l))
                    .bitAnd(J(e - 1)),
                )
                .toVar(),
              p = o === 0 ? K(i, J(0), J(e)) : K(i, J(e), J(0)),
              m = o === 0 ? r.mul(J(e)).add(l) : K(i, J(a * e).add(l), r.mul(J(e)).add(u)),
              h = f.element(m).toVar(),
              g = t.element(l.add(J(o * e))).toVar(),
              _ = t.element(u.add(p)).toVar(),
              v = h.x.add(h.y).mul(0.5),
              y = h.x.sub(h.y).mul(0.5),
              b = h.z.add(h.y).mul(0.5),
              x = h.z.sub(h.y).mul(0.5);
            d.push([
              l.add(J(o * e)),
              Q(
                g.x.mul(v).add(_.x.mul(y)),
                g.y.mul(v).sub(_.y.mul(y)),
                g.z.mul(b).add(_.z.mul(x)),
                g.w.mul(b).sub(_.w.mul(x)),
              ).toVar(),
            ]);
          }
        jR();
        for (let [e, n] of d) t.element(e).assign(n);
        (jR(), v(t, n, [0, e]));
        for (let r = 0; r < 2; r++)
          for (let i of [0, a]) {
            let a = n.add(J(i));
            H(U(a).lessThan(u.y), () => {
              o.element(a.mul(J(e)).add(l[r])).assign(t.element(a.add(J(r * e))));
            });
          }
      })()
        .compute(1, [a, 1, 1])
        .setName(`${r}Cols${e}`),
      C = ZI(() => {
        let t = AR(`vec4`, e),
          n = BL.x,
          r = MR.x,
          i = r.mul(J(e));
        for (let e of [0, a]) {
          let r = n.add(J(e));
          t.element(r).assign(o.element(i.add(r)));
        }
        (jR(), v(t, n, [0]));
        for (let e of [0, a]) {
          let i = n.add(J(e));
          H(U(i).lessThan(u.x), () => {
            xR(h, TR(i, r), W(t.element(i), Q(0)));
          });
        }
      })()
        .compute(1, [a, 1, 1])
        .setName(`${r}RowsInv${e}`);
    return ((b[e] = { rows: x, cols: S, rowsInv: C }), b[e]);
  }
  let S = null,
    w = !1,
    T = 0,
    E = new Map();
  function D() {
    if (w || !E.size) return;
    let [e, t] = E.entries().next().value;
    (E.delete(e), (w = !0));
    let n = y(e);
    ((n.id = ++T), (n.sent = t.key), (n.sentRadius = t.radius), S.postMessage({ id: n.id, p: t }));
  }
  function O(e) {
    w = !1;
    let { id: t, N: n, spectrum: a, core: o } = e.data,
      s = y(n);
    if (t === s.id && (!i || s.sentRadius <= d.value - 1)) {
      let e = s.node.value;
      (e.array.set(a),
        (e.needsUpdate = !0),
        (s.key = s.sent),
        (s.radius = s.sentRadius),
        s.ready || `${r}${n}${(a.byteLength / 1024).toFixed(0)}`,
        (s.ready = !0),
        (s.core = o));
    }
    D();
  }
  function k(e, t) {
    let n = VY(e, t.reach, 1, 1).L,
      r = { ...t, N: e, L: n },
      i = JSON.stringify(r),
      a = y(e);
    a.wanted !== i &&
      ((a.wanted = i),
      (r.key = i),
      S ||
        ((S = new Worker(new URL(`/assets/bloomKernel.worker-Cb1BET8z.js`, `` + import.meta.url), {
          type: `module`,
        })),
        (S.onmessage = O)),
      E.set(e, r),
      D());
  }
  let A = 1,
    ee = 1,
    M = null,
    te = ``;
  function ne(e, t, n, r) {
    let a = `${e} ${t} ${n} ${r}`;
    if (a === te) return M;
    if (
      ((te = a),
      (M = VY(e, t, n, r, i)),
      (A = M.W),
      (ee = M.H),
      (d.value = M.pad),
      i && y(e).radius > M.pad - 1)
    ) {
      let t = y(e);
      (t.node.value.array.fill(0),
        (t.node.value.needsUpdate = !0),
        (t.radius = 0),
        (t.key = null),
        (t.ready = !1));
    }
    return (u.value.set(A, ee, 1 / (A - 2 * M.pad), 1 / (ee - 2 * M.pad)), m.setSize(A, ee), M);
  }
  let re = {};
  function ie(t, n) {
    p.value = n;
    let r = x(t),
      i = (re[t] ??= { list: [r.rows, r.cols, r.rowsInv], rows: [1, 1, 1], cols: [t / 2, 1, 1] });
    ((i.rows[0] = ee),
      (r.rows.dispatchSize = i.rows),
      (r.cols.dispatchSize = i.cols),
      (r.rowsInv.dispatchSize = i.rows),
      e.compute(i.list));
  }
  return {
    texture: m,
    get size() {
      return { W: A, H: ee };
    },
    ready: (e) => y(e).ready,
    core: (e) => y(e).core,
    current: (e) => y(e).key !== null && y(e).key === y(e).wanted,
    requestKernel: k,
    setLayout: ne,
    run: ie,
  };
}
var UY = NR.L / 2,
  WY = 1.35,
  GY = (e, t) => UY - Math.max(Math.abs(e), Math.abs(t));
function KY() {
  let e = 97,
    t = () => (e = (e * 16807) % 2147483647) / 2147483647,
    n = {
      A: SR(
        Array.from({ length: 6 }, () => new En()),
        `vec4`,
      ),
      B: SR(
        Array.from({ length: 6 }, () => new En()),
        `vec4`,
      ),
      fade: Y($.cloudsFade),
      half: UY,
    },
    r = Array.from({ length: 6 }, () => ({ x: 0, y: 0, z: 0, R: 0, yaw: 0, seed: 0, life: 0, on: !1 })),
    i = (e) => {
      ((e.R = $.cloudsSize * (0.6 + 0.8 * t())),
        (e.y = NR.seaLevel + $.cloudsHeight + (t() - 0.5) * 5),
        (e.yaw = t() * Math.PI * 2),
        (e.seed = t() * 100));
    },
    a = (e, n, a) => {
      i(e);
      let o = -a,
        s = n,
        c = UY * (Math.abs(o) + Math.abs(s)) * 0.85,
        l = null,
        u = -1;
      for (let i = 0; i < 8; i++) {
        let i = (t() * 2 - 1) * c,
          d = 0;
        for (; GY(o * i - n * d, s * i - a * d) > -e.R * WY && d < UY * 4;) d += 1;
        let f = o * i - n * d,
          p = s * i - a * d,
          m = 1 / 0;
        for (let t of r) t !== e && t.on && (m = Math.min(m, Math.hypot(t.x - f, t.z - p) - t.R - e.R));
        m > u && ((u = m), (l = [f, p]));
      }
      ((e.x = l[0]), (e.z = l[1]));
    },
    o = (e) => {
      i(e);
      for (
        let n = 0;
        n < 12 &&
        ((e.x = (t() * 2 - 1) * (UY - e.R)),
        (e.z = (t() * 2 - 1) * (UY - e.R)),
        !r.every((t) => t === e || !t.on || Math.hypot(t.x - e.x, t.z - e.z) > (t.R + e.R) * 1.1));
        n++
      );
    },
    s = `volume`,
    c = !0,
    l = () => ($.clouds ? Math.min(Math.max(Math.round($.cloudsCount), 0), 6) : 0),
    u = !0;
  function d(e, t) {
    let i = l(),
      s = t.uniforms.dir.value,
      c = Math.hypot(s.x, s.y) || 1,
      d = s.x / c,
      f = s.y / c,
      p = $.cloudsSpeed;
    n.fade.value = Math.max($.cloudsFade, 0.5);
    for (let t = 0; t < 6; t++) {
      let n = r[t];
      if (t >= i) {
        n.on = !1;
        continue;
      }
      (n.on || ((n.on = !0), o(n), (n.life = +!!u)),
        (n.life = Math.min(1, n.life + e / 3)),
        (n.x += d * p * e),
        (n.z += f * p * e),
        GY(n.x, n.z) < -n.R * WY && n.x * d + n.z * f > 0 && a(n, d, f));
    }
    u = !1;
    for (let e = 0; e < 6; e++) {
      let t = r[e],
        i = t.y - t.R * 0.3;
      (n.A.array[e].set(t.x, t.y, t.z, t.on ? t.R : 0), n.B.array[e].set(t.life, t.seed, i, t.yaw));
    }
  }
  return {
    update: d,
    uniforms: n,
    MAX: 6,
    setLook(e) {
      s = e === `lite` ? `lite` : `volume`;
    },
    get look() {
      return s;
    },
    setOn(e) {
      c = e;
    },
    get volume() {
      return c && (s === `volume` || s === `lite`) && l() > 0;
    },
    clouds: r,
  };
}
var qY = { steps: 28, light: [0.8, 2, 3.8, 6.4], detail: !0 },
  JY = { steps: 24, light: [1.5, 4.5], detail: !1 },
  YY = 32;
function XY() {
  let e = YY,
    t = new Uint8Array(1024 * e),
    n = 1234567,
    r = () => (n = (n * 16807) % 2147483647) / 2147483647,
    i = e / 4,
    a = [];
  for (let e = 0; e < 64; e++) a.push([r(), r(), r()]);
  let s = Float32Array.from({ length: 512 }, r),
    c = (e, t, n) => s[(((n % 8) + 8) % 8) * 8 * 8 + (((t % 8) + 8) % 8) * 8 + (((e % 8) + 8) % 8)],
    l = (e) => e * e * (3 - 2 * e),
    u = (e, t, n) => {
      let r = Math.floor(e),
        i = Math.floor(t),
        a = Math.floor(n),
        o = l(e - r),
        s = l(t - i),
        u = l(n - a),
        d = (e, t, n) => e + (t - e) * n;
      return d(
        d(d(c(r, i, a), c(r + 1, i, a), o), d(c(r, i + 1, a), c(r + 1, i + 1, a), o), s),
        d(d(c(r, i, a + 1), c(r + 1, i, a + 1), o), d(c(r, i + 1, a + 1), c(r + 1, i + 1, a + 1), o), s),
        u,
      );
    };
  for (let n = 0; n < e; n++)
    for (let r = 0; r < e; r++)
      for (let o = 0; o < e; o++) {
        let s = (o + 0.5) / i,
          c = (r + 0.5) / i,
          l = (n + 0.5) / i,
          d = Math.floor(s),
          f = Math.floor(c),
          p = Math.floor(l),
          m = 9;
        for (let e = -1; e <= 1; e++)
          for (let t = -1; t <= 1; t++)
            for (let n = -1; n <= 1; n++) {
              let r = d + n,
                i = f + t,
                o = p + e,
                u = a[(((o % 4) + 4) % 4) * 4 * 4 + (((i % 4) + 4) % 4) * 4 + (((r % 4) + 4) % 4)],
                h = r + u[0] - s,
                g = i + u[1] - c,
                _ = o + u[2] - l;
              m = Math.min(m, h * h + g * g + _ * _);
            }
        let h = 1 - Math.min(Math.sqrt(m), 1),
          g =
            u((o / e) * 8, (r / e) * 8, (n / e) * 8) * 0.65 +
            u((o / e) * 8 * 2, (r / e) * 8 * 2, (n / e) * 8 * 2) * 0.35;
        t[(n * e + r) * e + o] = Math.round(Math.min(1, Math.max(0, h * 0.62 + g * 0.38)) * 255);
      }
  let d = new kn(t, e, e, e);
  return (
    (d.format = te),
    (d.type = g),
    (d.minFilter = d.magFilter = f),
    (d.wrapS = d.wrapT = d.wrapR = o),
    (d.generateMipmaps = !1),
    (d.unpackAlignment = 1),
    (d.needsUpdate = !0),
    (d.name = `cloudNoise`),
    d
  );
}
function ZY({ U: e, lighting: t, depth: n, projInv: r, camWorld: i, clouds: a }) {
  let { A: o, B: s, fade: c, half: l } = a.uniforms,
    u = { density: Y(1), time: Y(0), baseY: Y(15) },
    d = bR(XY()),
    p = Z(u.time.mul(0.004), u.time.mul(0.002), 0),
    m = (e) => {
      let t = U(1e9).toVar(),
        n = Z(0).toVar(),
        r = U(0).toVar(),
        i = U(0).toVar(),
        a = U(0).toVar(),
        u = U(1).toVar();
      QI(6, ({ i: c }) => {
        let l = o.element(c),
          d = s.element(c);
        H(l.w.greaterThan(0), () => {
          let o = e.sub(l.xyz).div(l.w).toVar(),
            s = zL(o.mul(Z(1, 1 / 0.62, 1)));
          H(s.lessThan(t), () => {
            (t.assign(s), n.assign(o), r.assign(d.x), a.assign(d.y), i.assign(d.z), u.assign(l.w));
          });
        });
      });
      let f = U(-1).toVar();
      H(t.lessThan(1.6), () => {
        let o = d
            .sample(
              n
                .mul(0.45)
                .add(Z(a.mul(0.37), a.mul(0.21), a.mul(0.53)))
                .add(p),
            )
            .level(0).x,
          s = q(-0.3, 0.5, n.y).mul(0.6).add(0.4);
        f.assign(
          t
            .oneMinus()
            .add(o.sub(0.5).mul(0.95).mul(s))
            .mul(r)
            .mul(q(i.sub(0.3), i.add(u.mul(0.2)), e.y)),
        );
      });
      let m = q(0, c, U(l).sub(W(eL(e.x), eL(e.z))));
      return { s: f.mul(m), u: n, seed: a };
    },
    h = (e, t) => {
      let { s: n, u: r, seed: i } = m(e);
      if (!t) return sR(n.mul(3).sub(0.25));
      let a = U(0).toVar();
      return (
        H(n.greaterThan(0), () => {
          let e = d.sample(r.mul(1.7).sub(p.mul(3)).add(i.mul(0.11))).level(0).x;
          a.assign(sR(n.mul(3).sub(e.oneMinus().mul(0.55))));
        }),
        a
      );
    },
    g = (e, t) => U(1 - e * e).div(nR(U(1 + e * e).sub(t.mul(2 * e)), 1.5)),
    _ = ({ steps: a, light: s, detail: c }) =>
      ZI(() => {
        let l = n.sample(wR()).level(0).x,
          d = i.mul(Q(0, 0, 0, 1)).xyz.toVar(),
          f = i
            .mul(Q(AL(wR(), l, r), 1))
            .xyz.sub(d)
            .toVar(),
          p = XL(f).toVar(),
          _ = K(l.greaterThanEqual(0.99999), U(1e5), zL(f)),
          v = U(1e9).toVar(),
          y = U(-1).toVar();
        (QI(6, ({ i: e }) => {
          let t = o.element(e);
          H(t.w.greaterThan(0), () => {
            let e = d.sub(t.xyz),
              n = t.w.mul(1.25),
              r = CL(e, p),
              i = r.mul(r).sub(CL(e, e).sub(n.mul(n)));
            H(i.greaterThan(0), () => {
              let e = pR(i);
              (v.assign(HL(v, r.negate().sub(e))), y.assign(W(y, r.negate().add(e))));
            });
          });
        }),
          v.assign(W(v, 0)),
          y.assign(HL(y, _)));
        let b = Z(0).toVar(),
          x = U(1).toVar();
        return (
          H(y.greaterThan(v), () => {
            let n = y.sub(v).div(a).toVar(),
              r = v.add(n.mul(t.blueNoise(2))).toVar(),
              i = e.sunDir,
              o = CL(p, i),
              l = g(0.55, o).mul(0.75).add(g(-0.25, o).mul(0.25)),
              f = t.sunRadiance().mul(l),
              _ = t.skyUp(),
              S = u.density.mul(0.6);
            QI(a, () => {
              let e = d.add(p.mul(r)).toVar(),
                t = h(e, c);
              (H(t.greaterThan(0.002), () => {
                let r = U(0).toVar(),
                  a = 0;
                for (let t of s) (r.addAssign(sR(m(e.add(i.mul(t))).s.mul(3)).mul(t - a)), (a = t));
                let o = wL(r.mul(S).mul(-0.9)),
                  c = wL(t.mul(S).mul(-4)).oneMinus().mul(0.6).add(0.4),
                  l = q(-3, 4, e.y.sub(u.baseY)),
                  d = f
                    .mul(o)
                    .mul(c)
                    .add(_.mul(G(0.3, 0.75, l))),
                  p = wL(t.mul(S).mul(n).negate());
                (b.addAssign(d.mul(x).mul(p.oneMinus())),
                  x.mulAssign(p),
                  H(x.lessThan(0.03), () => {
                    YI();
                  }));
              }),
                r.addAssign(n));
            });
          }),
          Q(b, x.oneMinus())
        );
      })(),
    v = new Dn(1, 1, { type: C, depthBuffer: !1 });
  ((v.texture.name = `clouds`),
    (v.texture.minFilter = v.texture.magFilter = f),
    (v.texture.generateMipmaps = !1));
  let y = (e, t) => {
      let n = new Zy();
      return ((n.name = t), (n.fragmentNode = _(e)), new IT(n));
    },
    b = { full: y(qY, `cloudsMarch`), lite: y(JY, `cloudsMarchLite`) },
    x = yR(v.texture),
    S = Y(0),
    w = Y(new on(1, 1)),
    T = new Zy();
  ((T.name = `cloudsApply`),
    (T.depthTest = !1),
    (T.depthWrite = !1),
    (T.transparent = !0),
    (T.blending = 5),
    (T.blendEquation = 100),
    (T.blendSrc = 201),
    (T.blendDst = 205),
    (T.blendSrcAlpha = 200),
    (T.blendDstAlpha = 201),
    (T.fragmentNode = ZI(() => {
      let e = x.sample(wR()).level(0).toVar();
      return (
        H(S.greaterThan(0), () => {
          let t = w.mul(0.5);
          e.assign(
            x
              .sample(wR().add(X(t.x, t.y)))
              .level(0)
              .add(x.sample(wR().add(X(t.x.negate(), t.y))).level(0))
              .add(x.sample(wR().add(X(t.x, t.y.negate()))).level(0))
              .add(x.sample(wR().sub(t)).level(0))
              .mul(0.25),
          );
        }),
        H(e.a.lessThan(0.003), () => {
          XI();
        }),
        e
      );
    })()));
  let E = new IT(T);
  return {
    uniforms: u,
    rt: v,
    setSize(e, t, n, r = !1) {
      let i = r ? 2 : 1;
      v.setSize(n ? Math.max(1, e >> i) : 1, n ? Math.max(1, t >> i) : 1);
    },
    render(e, t, { density: n, time: r, baseY: i, lite: a = !1 }) {
      ((u.density.value = n),
        (u.time.value = r),
        (u.baseY.value = i),
        e.setRenderTarget(v),
        (a ? b.lite : b.full).render(e),
        e.setRenderTarget(t),
        (S.value = +!!a),
        w.value.set(1 / v.width, 1 / v.height));
      let o = e.autoClear;
      ((e.autoClear = !1), E.render(e), (e.autoClear = o));
    },
  };
}
function QY(e, t, n, r, i) {
  let a = 1 / i;
  if (!e) return { k: -1e8, b: 1e8, n0: a, n1: a };
  let o = r / 1080,
    s = Math.max(1, t * o),
    c = Math.max(s + 0.25, n * o, a);
  return { k: -1 / ((c - s) * i), b: s / (c - s), n0: s, n1: c };
}
var $Y = 64;
function eX(e) {
  let t = e.yz.mul(255).sub(128).div(127);
  return t.mul(eL(t)).mul($Y).mul(e.w);
}
function tX(e, t, n) {
  let r = [];
  t.traverse((t) => {
    if (!t.isMesh) return;
    let i = new Zy();
    ((i.name = t.isSkinnedMesh ? `duckMotion` : `gearMotion`),
      (i.side = t.material.side),
      (i.depthFunc = 4),
      (i.depthWrite = !1));
    let a = t.isSkinnedMesh ? new $i(t.geometry, i) : new Vi(t.geometry, i);
    ((a.matrixAutoUpdate = !1), (a.frustumCulled = !1), (a.userData.source = t));
    let o = Y(new An()),
      s = DR(Q(), `vOldPose`),
      c = DR(Q(), `vFixedPose`),
      l,
      u;
    if (t.isSkinnedMesh) {
      (a.bind(t.skeleton, t.bindMatrix), (l = new Float32Array(t.skeleton.boneMatrices.length)));
      let e = lL(l, `mat4`, t.skeleton.bones.length),
        n = Y(t.bindMatrix);
      u = () => {
        let t = cL(`skinIndex`, `uvec4`),
          r = cL(`skinWeight`, `vec4`),
          i = n.mul(Q(QL, 1)),
          a = (n) => e.element(t[n]).mul(r[n]).mul(i);
        return a(`x`).add(a(`y`)).add(a(`z`)).add(a(`w`));
      };
    }
    ((i.positionNode = ZI(() => {
      let e = u ? u() : Q(QL, 1);
      return (s.assign(n.prevVP.mul(o.mul(e))), c.assign(n.prevVP.mul(WL.mul(Q($L, 1)))), $L);
    })()),
      (i.fragmentNode = ZI(() => {
        let e = (e) => e.xy.div(W(e.w, 1e-5)),
          t = e(s).sub(e(c)).mul(X(0.5, -0.5)).mul(n.size),
          r = s.w
            .lessThanEqual(0)
            .or(c.w.lessThanEqual(0))
            .or(W(eL(t.x), eL(t.y)).greaterThan($Y)),
          i = dR(t).mul(eL(t).div($Y).sqrt()).mul(127).add(128).div(255);
        return K(r, Q(1, 0, 0, 0), Q(0, i, U(1)));
      })()),
      e.add(a),
      r.push({ src: t, proxy: a, bones: l, prevWorld: o.value, seen: !1 }));
  });
  function i({ src: e, prevWorld: t, bones: n }) {
    (t.copy(e.matrixWorld), n && (t.multiply(e.bindMatrixInverse), n.set(e.skeleton.boneMatrices)));
  }
  return {
    prepare() {
      for (let e of r) {
        let t = !0;
        for (let n = e.src; n && t; n = n.parent) t = n.visible;
        ((e.proxy.visible = t),
          t &&
            (e.proxy.matrix.copy(e.src.matrixWorld),
            (e.proxy.matrixWorldNeedsUpdate = !0),
            (!e.seen || n.reset.value) && i(e)),
          (e.seen = t));
      }
    },
    commit() {
      for (let e of r) e.seen && i(e);
    },
  };
}
var nX = jF.prototype.getOutputType;
jF.prototype.getOutputType = function (e = 0) {
  let t = this.renderer.getRenderTarget()?.textures[e];
  return t && t.type === 35899 ? `vec4` : nX.call(this, e);
};
