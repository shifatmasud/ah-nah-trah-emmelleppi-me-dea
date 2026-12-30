// bytes 975747-996724 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function VR(e) {
  let t = e.N,
    n = e.heights,
    r = new Float32Array(t * t);
  for (let i = 0; i < NR.terraSmoothPasses; i++)
    for (let i = 0; i < 2; i++) {
      for (let e = 0; e < t; e++)
        for (let a = 0; a < t; a++) {
          let o = e * t + a;
          i === 0
            ? (r[o] = (n[e * t + Math.max(a - 1, 0)] + 2 * n[o] + n[e * t + Math.min(a + 1, t - 1)]) * 0.25)
            : (r[o] = (n[Math.max(e - 1, 0) * t + a] + 2 * n[o] + n[Math.min(e + 1, t - 1) * t + a]) * 0.25);
        }
      [n, r] = [r, n === e.heights ? new Float32Array(t * t) : n];
    }
  e.heights = n;
  for (let [n, r] of [
    [1, NR.terraMaskBlur.grass],
    [2, NR.terraMaskBlur.rock],
  ])
    HR(e.layers, t, n, r / (NR.L / (t - 1)));
}
function HR(e, t, n, r) {
  let i = Math.max(1, Math.round((Math.sqrt(4 * r * r + 1) - 1) / 2)),
    a = new Float32Array(t * t),
    o = new Float32Array(t * t);
  for (let r = 0; r < t * t; r++) a[r] = e[r * 4 + n];
  let s = 1 / (2 * i + 1),
    c = (e, n, r, a) => {
      let o = 0;
      for (let n = -i; n <= i; n++) o += e[r + Math.min(Math.max(n, 0), t - 1) * a];
      for (let c = 0; c < t; c++) {
        n[r + c * a] = o * s;
        let l = c + i + 1,
          u = c - i;
        o += e[r + (l < t ? l : t - 1) * a] - e[r + (u > 0 ? u : 0) * a];
      }
    };
  for (let e = 0; e < 3; e++) {
    for (let e = 0; e < t; e++) c(a, o, e * t, 1);
    for (let e = 0; e < t; e++) c(o, a, e, t);
  }
  for (let r = 0; r < t * t; r++) e[r * 4 + n] = Math.round(a[r]);
}
function UR(e, t, n, r, i = 1, a = 0) {
  let o = NR.L,
    s = Math.min(Math.max((n / o + 0.5) * (t - 1), 0), t - 1.0001),
    c = Math.min(Math.max((r / o + 0.5) * (t - 1), 0), t - 1.0001),
    l = Math.floor(s),
    u = Math.floor(c),
    d = s - l,
    f = c - u,
    p = e[(u * t + l) * i + a],
    m = e[(u * t + l + 1) * i + a],
    h = e[((u + 1) * t + l) * i + a],
    g = e[((u + 1) * t + l + 1) * i + a];
  return (p + (m - p) * d) * (1 - f) + (h + (g - h) * d) * f;
}
function WR(e, t, n) {
  let r = Math.imul(e, 374761393) + Math.imul(t, 668265263) + Math.imul(n, 2246822519);
  return ((r = Math.imul(r ^ (r >>> 13), 1274126177)), (r ^= r >>> 16), (r >>> 0) / 4294967295);
}
function GR(e, t, n) {
  let r = Math.floor(e),
    i = Math.floor(t),
    a = e - r,
    o = t - i,
    s = a * a * a * (a * (a * 6 - 15) + 10),
    c = o * o * o * (o * (o * 6 - 15) + 10),
    l = WR(r, i, n),
    u = WR(r + 1, i, n),
    d = WR(r, i + 1, n),
    f = WR(r + 1, i + 1, n);
  return l + (u - l) * s + (d + (f - d) * s - (l + (u - l) * s)) * c;
}
function KR(e, t, n, r = 1) {
  let i = 0,
    a = 0.5,
    o = 1;
  for (let s = 0; s < n; s++) ((i += (GR(e * o, t * o, r + s * 17) * 2 - 1) * a), (o *= 2.03), (a *= 0.5));
  return i;
}
var qR = null;
function JR(e) {
  ((qR = e), VR(e));
}
function YR(e, t) {
  return UR(qR.heights, qR.N, e, t);
}
function XR(e, t) {
  return UR(qR.layers, qR.N, e, t, 4, 2) / 255;
}
function ZR(e, t) {
  return { grass: UR(qR.layers, qR.N, e, t, 4, 1) / 255, ao: UR(qR.layers, qR.N, e, t, 4, 3) / 255 };
}
function QR(e, t) {
  return UR(qR.sediment, qR.N, e, t);
}
function $R(e, t) {
  return { flow: UR(qR.layers1, qR.N, e, t, 4, 0) / 255, curvature: UR(qR.layers1, qR.N, e, t, 4, 3) / 255 };
}
var ez = (e) => {
    let t = Math.min(Math.max(e, 0), 1);
    return t * t * (3 - 2 * t);
  },
  tz = (e, t) => 1 - ez(Math.min(e, 1) / Math.max(t, 0.001));
function nz(e, t, n) {
  let r = new Int32Array(t * t).fill(-1),
    i = [],
    a = [];
  for (let o = 0; o < t * t; o++) {
    if (e[o] < 0.5 || r[o] >= 0) continue;
    let s = i.length,
      c = 0;
    for (r[o] = s, a.push(o); a.length;) {
      let n = a.pop(),
        i = n % t,
        o = (n - i) / t;
      c++;
      for (let n = -1; n <= 1; n++)
        for (let c = -1; c <= 1; c++) {
          let l = i + c,
            u = o + n;
          if (l < 0 || u < 0 || l >= t || u >= t) continue;
          let d = u * t + l;
          e[d] >= 0.5 && r[d] < 0 && ((r[d] = s), a.push(d));
        }
    }
    i.push(c * n * n < NR.boulderMaxArea);
  }
  let o = new Float32Array(t * t);
  for (let e = 0; e < t * t; e++) o[e] = r[e] >= 0 && i[r[e]] ? 1 : 0;
  let s = (e) => {
    let n = new Float32Array(t * t);
    for (let r = 0; r < t; r++)
      for (let i = 0; i < t; i++) {
        let a = 0,
          s = 0;
        for (let n = -1; n <= 1; n++)
          for (let c = -1; c <= 1; c++) {
            let l = i + c,
              u = r + n;
            l < 0 || u < 0 || l >= t || u >= t || ((a = e(a, o[u * t + l])), s++);
          }
        n[r * t + i] = e === Math.max ? a : a / s;
      }
    o = n;
  };
  (s(Math.max), s(Math.max), s((e, t) => e + t), s((e, t) => e + t));
  let c = new Uint8Array(t * t);
  for (let e = 0; e < t * t; e++) c[e] = Math.round(o[e] * 255);
  return c;
}
function rz() {
  let e = NR.terrainSegments,
    t = NR.L,
    n = e + 1,
    r = new Float32Array(n * n),
    i = new Float32Array(n * n * 3),
    a = new Float32Array(n * n),
    o = new Uint8Array(n * n * 4),
    s = new Uint8Array(n * n * 4),
    c = new N(),
    l = 0,
    u = 0,
    d = 0,
    f = qR.N,
    p = (e, n) => {
      let r = Math.min(Math.max((e / t + 0.5) * (f - 1), 0), f - 1.0001),
        i = Math.min(Math.max((n / t + 0.5) * (f - 1), 0), f - 1.0001),
        a = Math.floor(r),
        o = Math.floor(i);
      ((l = o * f + a), (u = r - a), (d = i - o));
    },
    m = (e, t, n) => {
      let r = e[l * t + n],
        i = e[(l + 1) * t + n],
        a = e[(l + f) * t + n],
        o = e[(l + f + 1) * t + n];
      return (r + (i - r) * u) * (1 - d) + (a + (o - a) * u) * d;
    },
    h = n + 2,
    g = t / e,
    _ = new Float32Array(h * h);
  for (let e = 0; e < h; e++)
    for (let n = 0; n < h; n++) _[e * h + n] = YR(-t / 2 + (n - 1) * g, -t / 2 + (e - 1) * g);
  for (let e = 0; e < n; e++)
    for (let l = 0; l < n; l++) {
      let u = -t / 2 + l * g,
        d = -t / 2 + e * g,
        f = (e * n + l) * 3,
        v = (e + 1) * h + (l + 1);
      ((r[e * n + l] = _[v]),
        c.set(_[v - 1] - _[v + 1], 2 * g, _[v - h] - _[v + h]).normalize(),
        (i[f] = c.x),
        (i[f + 1] = c.y),
        (i[f + 2] = c.z));
      let y = 0,
        b = 0,
        x = 0,
        S = 0,
        C = 0,
        w = 0;
      for (let e = -1; e <= 1; e++)
        for (let t = -1; t <= 1; t++)
          (p(u + (t * g) / 3, d + (e * g) / 3),
            (y += m(qR.layers, 4, 2)),
            (b += m(qR.layers, 4, 1)),
            (x += m(qR.layers, 4, 3)),
            (S += Math.min(m(qR.sediment, 1, 0), 1)),
            p(u + (t * g) / 2, d + (e * g) / 2),
            (C += m(qR.layers1, 4, 0)),
            (w += m(qR.layers1, 4, 3)));
      ((a[e * n + l] = y / 9 / 255),
        (o[(e * n + l) * 4] = Math.round(b / 9)),
        (o[(e * n + l) * 4 + 1] = Math.round(x / 9)),
        (o[(e * n + l) * 4 + 3] = Math.round((S / 9 / 1) * 255)),
        (s[(e * n + l) * 4] = Math.round(C / 9)),
        (s[(e * n + l) * 4 + 1] = Math.round(w / 9)));
    }
  for (let e = 0; e < n * n; e++) o[e * 4 + 2] = Math.round(Math.min(Math.max(a[e], 0), 1) * 255);
  let v = nz(a, n, t / e);
  for (let e = 0; e < n * n; e++) s[e * 4 + 2] = v[e];
  let y = new pi();
  return (
    (y.userData = { heights: r, normals: i, rock: a, mask: o, shape: s, V: n, step: g }),
    iz(y),
    y.computeBoundingSphere(),
    y
  );
}
function iz(e) {
  let { V: t, heights: n, normals: r, mask: i, shape: a } = e.userData,
    o = t - 1;
  if (o & (o - 1)) throw Error(`RTIN: griglia ${t}² non è (2^k + 1)²`);
  let s = o * o * 2 - 2,
    c = s - o * o,
    l = new Uint16Array(s * 4);
  for (let e = 0; e < s; e++) {
    let t = e + 2,
      n = 0,
      r = 0,
      i = 0,
      a = 0,
      s = 0,
      c = 0;
    for (t & 1 ? (i = a = s = o) : (n = r = c = o); (t >>= 1) > 1;) {
      let e = (n + i) >> 1,
        o = (r + a) >> 1;
      (t & 1 ? ((i = n), (a = r), (n = s), (r = c)) : ((n = i), (r = a), (i = s), (a = c)), (s = e), (c = o));
    }
    let u = e * 4;
    ((l[u] = n), (l[u + 1] = r), (l[u + 2] = i), (l[u + 3] = a));
  }
  let u = new Float32Array(t * t);
  for (let e = 0; e <= o; e++) u[e] = u[o * t + e] = u[e * t] = u[e * t + o] = 1 / 0;
  let d = 1 / Math.max($.terrainMeshError, 1e-4),
    f = 1 / Math.max($.terrainMeshMaskError, 0.001) / 255,
    p = 1 / Math.max($.terrainMeshNormalError, 0.001),
    m = 1 / Math.max($.terrainMeshShapeError, 0.001) / 255;
  for (let e = s - 1; e >= 0; e--) {
    let o = e * 4,
      s = l[o],
      h = l[o + 1],
      g = l[o + 2],
      _ = l[o + 3],
      v = (s + g) >> 1,
      y = (h + _) >> 1,
      b = h * t + s,
      x = _ * t + g,
      S = y * t + v,
      C = Math.abs((n[b] + n[x]) * 0.5 - n[S]) * d;
    C = Math.max(C, Math.abs((i[b * 4] + i[x * 4]) * 0.5 - i[S * 4]) * f * 2.5);
    for (let e = 1; e < 4; e++)
      C = Math.max(C, Math.abs((i[b * 4 + e] + i[x * 4 + e]) * 0.5 - i[S * 4 + e]) * f);
    for (let e = 0; e < 2; e++)
      C = Math.max(C, Math.abs((a[b * 4 + e] + a[x * 4 + e]) * 0.5 - a[S * 4 + e]) * m);
    for (let e = 0; e < 3; e++)
      C = Math.max(C, Math.abs((r[b * 3 + e] + r[x * 3 + e]) * 0.5 - r[S * 3 + e]) * p);
    if ((C > u[S] && (u[S] = C), e < c)) {
      let e = v + y - h,
        n = y + s - v,
        r = ((h + n) >> 1) * t + ((s + e) >> 1),
        i = ((_ + n) >> 1) * t + ((g + e) >> 1);
      u[S] = Math.max(u[S], u[r], u[i]);
    }
  }
  let h = new Uint32Array(o * o * 6),
    g = 0,
    _ = (e, n, r) => {
      let i = e % t,
        a = (e / t) | 0,
        o = n % t,
        s = (n / t) | 0,
        c = r % t,
        l = (r / t) | 0,
        u = (o - i) * (l - a) - (s - a) * (c - i);
      ((h[g++] = e), u < 0 ? ((h[g++] = n), (h[g++] = r)) : ((h[g++] = r), (h[g++] = n)));
    },
    v = (e, n, r, i, a, o) => {
      let s = (e + r) >> 1,
        c = (n + i) >> 1;
      Math.abs(e - a) + Math.abs(n - o) > 1 && u[c * t + s] > 1
        ? (v(a, o, e, n, s, c), v(r, i, a, o, s, c))
        : _(n * t + e, i * t + r, o * t + a);
    };
  (v(0, 0, o, o, o, 0), v(o, o, 0, 0, 0, o));
  let y = new Int32Array(t * t).fill(-1),
    b = 0;
  for (let e = 0; e < g; e++) {
    let t = h[e];
    (y[t] < 0 && (y[t] = b++), (h[e] = y[t]));
  }
  let x = NR.L,
    S = x / o,
    C = new Float32Array(b * 3),
    w = new Int8Array(b * 3),
    T = new Uint8Array(b * 4),
    E = new Uint8Array(b * 4);
  for (let e = 0; e < t * t; e++) {
    let o = y[e];
    if (!(o < 0)) {
      ((C[o * 3] = -x / 2 + (e % t) * S), (C[o * 3 + 1] = n[e]), (C[o * 3 + 2] = -x / 2 + ((e / t) | 0) * S));
      for (let t = 0; t < 3; t++) w[o * 3 + t] = Math.round(Math.max(-1, Math.min(1, r[e * 3 + t])) * 127);
      for (let t = 0; t < 4; t++) ((T[o * 4 + t] = i[e * 4 + t]), (E[o * 4 + t] = a[e * 4 + t]));
    }
  }
  return (
    e.index && e.dispose(),
    e.setIndex(new Zr(h.slice(0, g), 1)),
    e.setAttribute(`position`, new Zr(C, 3)),
    e.setAttribute(`normal`, new Zr(w, 3, !0)),
    e.setAttribute(`aMask`, new Zr(T, 4, !0)),
    e.setAttribute(`aShape`, new Zr(E, 4, !0)),
    e.setDrawRange(0, g),
    (e.userData.mesh = { triangles: g / 3, vertices: b, gridTriangles: o * o * 2 }),
    e.userData.mesh
  );
}
function az(e = 256) {
  let t = NR.L / 2,
    n = [
      { a: [-t, -t], b: [t, -t], n: [0, -1] },
      { a: [t, -t], b: [t, t], n: [1, 0] },
      { a: [t, t], b: [-t, t], n: [0, 1] },
      { a: [-t, t], b: [-t, -t], n: [-1, 0] },
    ],
    r = [],
    i = [],
    a = [],
    o = [],
    s = [],
    c = [],
    l = 0;
  for (let t of n) {
    for (let n = 0; n <= e; n++) {
      let c = n / e,
        l = t.a[0] + (t.b[0] - t.a[0]) * c,
        u = t.a[1] + (t.b[1] - t.a[1]) * c,
        d = YR(l, u);
      (r.push(l, NR.baseBottom, u, l, d, u),
        i.push(t.n[0], 0, t.n[1], t.n[0], 0, t.n[1]),
        a.push(d, d),
        o.push(0, 1));
      let f = XR(l, u),
        p = ZR(l, u).grass,
        m = QR(l, u);
      s.push(m, f, p, m, f, p);
    }
    let n = t.a[0],
      u = t.a[1],
      d = t.b[0] - n,
      f = -(t.b[1] - u),
      p = d,
      m = f * t.n[0] + p * t.n[1] < 0;
    for (let t = 0; t < e; t++) {
      let e = l + t * 2,
        n = e + 1,
        r = e + 2,
        i = e + 3;
      m ? c.push(e, i, r, e, n, i) : c.push(e, r, i, e, i, n);
    }
    l += (e + 1) * 2;
  }
  let u = new pi();
  return (
    u.setAttribute(`position`, new ti(r, 3)),
    u.setAttribute(`normal`, new ti(i, 3)),
    u.setAttribute(`aTerrainH`, new ti(a, 1)),
    u.setAttribute(`aTop`, new ti(o, 1)),
    u.setAttribute(`aColumn`, new ti(s, 3)),
    u.setIndex(c),
    u.computeBoundingSphere(),
    u
  );
}
function oz() {
  let e = NR.L,
    t = new Float32Array(65536),
    n = new Float32Array(65536),
    r = new Uint8Array(262144);
  for (let i = 0; i < 256; i++)
    for (let a = 0; a < 256; a++) {
      let o = -e / 2 + ((a + 0.5) * e) / 256,
        s = -e / 2 + ((i + 0.5) * e) / 256,
        c = i * 256 + a;
      ((t[c] = Math.min(Math.max(0.5 + 0.7 * KR(o / 1.6, s / 1.6, 3, 71), 0), 1)),
        (n[c] = Math.min(
          Math.max(0.5 + 0.5 * (0.65 * KR(o / 7.6, s / 7.6, 2, 83) + 0.35 * KR(o / 2.9, s / 2.9, 2, 89)), 0),
          1,
        )),
        (r[c * 4] = Math.round(t[c] * 255)),
        (r[c * 4 + 1] = Math.round(n[c] * 255)),
        (r[c * 4 + 3] = 255));
    }
  let i = new ta(r, 256, 256, j, g);
  ((i.magFilter = i.minFilter = f), (i.generateMipmaps = !1), (i.needsUpdate = !0));
  let a = (t, n, r) => {
    let i = Math.min(Math.max((n / e + 0.5) * 256 - 0.5, 0), 254.999),
      a = Math.min(Math.max((r / e + 0.5) * 256 - 0.5, 0), 254.999),
      o = Math.floor(i),
      s = Math.floor(a),
      c = i - o,
      l = a - s,
      u = t[s * 256 + o],
      d = t[s * 256 + o + 1],
      f = t[(s + 1) * 256 + o],
      p = t[(s + 1) * 256 + o + 1];
    return (u + (d - u) * c) * (1 - l) + (f + (p - f) * c) * l;
  };
  return { texture: i, grassEdge: (e, n) => a(t, e, n), macro: (e, t) => a(n, e, t) };
}
var sz = Math.sqrt(3),
  cz = (e, t) => {
    let n = RL(e).add(4e4),
      r = J(n.x)
        .add(J(n.y).mul(J(65537)))
        .mul(J(3))
        .add(J(t));
    return Z(ML(r), ML(r.add(J(1))), ML(r.add(J(2))));
  };
function lz(e) {
  let t = e.mul(2 * sz),
    n = X(t.x.sub(t.y.mul(0.57735027)), t.y.mul(1.15470054)),
    r = EL(n).toVar(),
    i = DL(n).toVar(),
    a = U(1).sub(i.x).sub(i.y),
    o = K(a.lessThan(0), U(1), U(0)).toVar(),
    s = o.mul(2).sub(1);
  return {
    Wv: [a.negate().mul(s), o.sub(i.y.mul(s)), o.sub(i.x.mul(s))],
    Vv: [r.add(X(o, o)), r.add(X(o, o.oneMinus())), r.add(X(o.oneMinus(), o))],
  };
}
function uz(e, t, n, r, i = !1) {
  let a = X(t.x.add(t.y.mul(0.5)), t.y.mul(0.8660254)).div(2 * sz),
    o = (e) => (i ? e.toVar() : e),
    s = o(cz(t, 17).mul(r)),
    c = s.x.sub(0.5).mul(n),
    l = o(vL(c)),
    u = o(fR(c)),
    d = (e) => X(l.mul(e.x).sub(u.mul(e.y)), u.mul(e.x).add(l.mul(e.y)));
  return {
    uvI: K(r.lessThan(0.5), e, d(e.sub(a)).add(a).add(s.yz.mul(7.3))),
    rot: d,
    rotT: (e) => X(l.mul(e.x).add(u.mul(e.y)), u.negate().mul(e.x).add(l.mul(e.y))),
  };
}
var dz = 9.81;
function fz(e, t, n, r) {
  for (let r = 1, i = 0; r < n; r++) {
    let a = n >> 1;
    for (; i & a; a >>= 1) i ^= a;
    if (((i ^= a), r < i)) {
      let n = e[r];
      ((e[r] = e[i]), (e[i] = n), (n = t[r]), (t[r] = t[i]), (t[i] = n));
    }
  }
  for (let i = 2; i <= n; i <<= 1) {
    let a = ((2 * Math.PI) / i) * (r ? 1 : -1),
      o = Math.cos(a),
      s = Math.sin(a);
    for (let r = 0; r < n; r += i) {
      let n = 1,
        a = 0;
      for (let c = 0; c < i / 2; c++) {
        let l = e[r + c],
          u = t[r + c],
          d = e[r + c + i / 2] * n - t[r + c + i / 2] * a,
          f = e[r + c + i / 2] * a + t[r + c + i / 2] * n;
        ((e[r + c] = l + d), (t[r + c] = u + f), (e[r + c + i / 2] = l - d), (t[r + c + i / 2] = u - f));
        let p = n * o - a * s;
        ((a = n * s + a * o), (n = p));
      }
    }
  }
}
function pz(e, t, n) {
  let r = new Float32Array(n),
    i = new Float32Array(n);
  for (let a = 0; a < n; a++) {
    for (let o = 0; o < n; o++) ((r[o] = e[a * n + o]), (i[o] = t[a * n + o]));
    fz(r, i, n, !0);
    for (let o = 0; o < n; o++) ((e[a * n + o] = r[o]), (t[a * n + o] = i[o]));
  }
  for (let a = 0; a < n; a++) {
    for (let o = 0; o < n; o++) ((r[o] = e[o * n + a]), (i[o] = t[o * n + a]));
    fz(r, i, n, !0);
    for (let o = 0; o < n; o++) ((e[o * n + a] = r[o]), (t[o * n + a] = i[o]));
  }
}
function mz(e) {
  return () => {
    ((e |= 0), (e = (e + 1831565813) | 0));
    let t = Math.imul(e ^ (e >>> 15), 1 | e);
    return ((t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t), ((t ^ (t >>> 14)) >>> 0) / 4294967296);
  };
}
function hz(e = 20, t = 5.5) {
  let n = performance.now(),
    { M: r, frames: i, loop: a, patch: o } = RR,
    s = mz(1337),
    c = () => {
      let e = Math.max(s(), 1e-7),
        t = s();
      return Math.sqrt(-2 * Math.log(e)) * Math.cos(2 * Math.PI * t);
    },
    l = (e * Math.PI) / 180,
    u = Math.sin(l),
    d = Math.cos(l),
    f = (t * t) / dz,
    p = (2 * Math.PI) / a,
    m = new Float32Array(r * r),
    h = new Float32Array(r * r),
    g = new Float32Array(r * r),
    _ = new Float32Array(r * r),
    v = new Float32Array(r * r);
  for (let e = 0; e < r; e++)
    for (let t = 0; t < r; t++) {
      let n = e * r + t,
        i = t < r / 2 ? t : t - r,
        a = e < r / 2 ? e : e - r,
        s = (2 * Math.PI * i) / o,
        l = (2 * Math.PI * a) / o,
        y = Math.hypot(s, l);
      if (((g[n] = s), (_[n] = l), y < 1e-6)) continue;
      let b = (s * u + l * d) / y,
        x = (Math.exp(-1 / (y * f * y * f)) / (y * y * y * y)) * Math.abs(b) ** 2;
      ((x *= Math.exp(-y * y * 0.02 * 0.02)), b < 0 && (x *= 0.25));
      let S = Math.sqrt(x / 2);
      ((m[n] = c() * S), (h[n] = c() * S), (v[n] = Math.max(1, Math.round(Math.sqrt(dz * y) / p)) * p));
    }
  let y = new Float32Array(r * r),
    b = new Float32Array(r * r),
    x = new Float32Array(r * r * i * 2),
    S = 0;
  for (let e = 0; e < i; e++) {
    let t = (e / i) * a;
    for (let e = 0; e < r; e++)
      for (let n = 0; n < r; n++) {
        let i = e * r + n,
          a = ((r - e) % r) * r + ((r - n) % r),
          o = Math.cos(v[i] * t),
          s = Math.sin(v[i] * t),
          c = m[i] * o - h[i] * s + m[a] * o - h[a] * s,
          l = m[i] * s + h[i] * o - (m[a] * s + h[a] * o),
          u = g[i],
          d = _[i];
        ((y[i] = -u * l - d * c), (b[i] = u * c - d * l));
      }
    pz(y, b, r);
    for (let t = 0; t < r * r; t++) {
      let n = (e * r * r + t) * 2;
      ((x[n] = y[t]), (x[n + 1] = b[t]), (S = Math.max(S, Math.abs(y[t]), Math.abs(b[t]))));
    }
  }
  let C = [];
  for (let e = 0; e < x.length; e += 97) C.push(Math.abs(x[e]));
  C.sort((e, t) => e - t);
  let w = C[Math.floor(C.length * 0.995)] || S,
    T = new Int8Array(r * r * i * 2);
  for (let e = 0; e < x.length; e++) T[e] = Math.round(Math.max(-1, Math.min(1, x[e] / w)) * 127);
  let E = 0;
  for (let e = 0; e < x.length; e++) E += (x[e] / w) ** 2;
  return ((E = Math.sqrt(E / x.length)), { data: T, rms: E, ms: performance.now() - n });
}
function gz(e, t, n) {
  let r = Math.imul(e, 374761393) + Math.imul(t, 668265263) + Math.imul(n, 2246822519);
  return ((r = Math.imul(r ^ (r >>> 13), 1274126177)), (r ^= r >>> 16), (r >>> 0) / 4294967295);
}
function _z(e, t, n, r) {
  let i = e * n,
    a = t * n,
    o = Math.floor(i),
    s = Math.floor(a),
    c = i - o,
    l = a - s,
    u = c * c * (3 - 2 * c),
    d = l * l * (3 - 2 * l),
    f = (e) => ((e % n) + n) % n,
    p = gz(f(o), f(s), r),
    m = gz(f(o + 1), f(s), r),
    h = gz(f(o), f(s + 1), r),
    g = gz(f(o + 1), f(s + 1), r);
  return p + (m - p) * u + (h - p) * d + (p - m - h + g) * u * d;
}
function vz(e, t, n, r, i) {
  let a = 0,
    o = 0.5,
    s = 0;
  for (let c = 0; c < r; c++) ((a += _z(e, t, n << c, i + c) * o), (s += o), (o *= 0.5));
  return a / s;
}
var yz = (e, t, n) => {
  let r = Math.min(Math.max((n - e) / (t - e), 0), 1);
  return r * r * (3 - 2 * r);
};
function bz() {
  let e = new Uint8Array(65536);
  for (let t = 0; t < 256; t++)
    for (let n = 0; n < 256; n++)
      e[t * 256 + n] = Math.round(vz((n + 0.5) / 256, (t + 0.5) / 256, 8, 4, 3) * 255);
  let t = new ta(e, 256, 256, te, g);
  return (
    (t.wrapS = t.wrapT = o),
    (t.magFilter = f),
    (t.minFilter = m),
    (t.generateMipmaps = !0),
    (t.colorSpace = ``),
    (t.needsUpdate = !0),
    t
  );
}
function xz(e, t, n) {
  let r = (e - 0.5) * 2 * Math.PI,
    i = (t - 0.5) * Math.PI;
  return ((n[0] = Math.cos(i) * Math.cos(r)), (n[1] = Math.sin(i)), (n[2] = Math.cos(i) * Math.sin(r)), n);
}
var Sz = [0.16, 0.36, 0.78],
  Cz = [0.72, 0.82, 0.92],
  wz = [0.22, 0.2, 0.17],
  Tz = [1, 0.93, 0.82];
function Ez(e, t, n) {
  let r = e[1],
    i = Math.max(0, e[0] * t[0] + e[1] * t[1] + e[2] * t[2]),
    a = yz(-0.08, 0.02, r),
    o = (0.55 * i ** 10 + 0.18 * i ** 3) * a,
    s = 30 * Math.exp(-(1 - i) * 2500) * a;
  if (r >= 0) {
    let e = (1 - r) ** 3;
    for (let t = 0; t < 3; t++) n[t] = Sz[t] + (Cz[t] - Sz[t]) * e + Tz[t] * (o + s);
  } else {
    let e = yz(0, 0.25, -r);
    for (let t = 0; t < 3; t++) n[t] = Cz[t] * 0.7 + (wz[t] - Cz[t] * 0.7) * e + Tz[t] * (o + s);
  }
  return n;
}
var Dz = 1024,
  Oz = 512,
  kz = [0.282095, 0.488603, 0.488603, 0.488603, 1.092548, 1.092548, 0.315392, 1.092548, 0.546274],
  Az = [1, 2 / 3, 2 / 3, 2 / 3, 1 / 4, 1 / 4, 1 / 4, 1 / 4, 1 / 4];
function jz(e, t, n, r) {
  r && r.env.image.width !== t && (r = null);
  let i = [0, 0, 0],
    a = [1, 0, 0, 0, 0, 0, 0, 0, 0],
    c = t / 64,
    l = n / 32,
    u = r ? r.sh.fill(0) : new Float32Array(27);
  for (let n = 0; n < 32; n++) {
    let r = ((n + 0.5) / 32 - 0.5) * Math.PI,
      o = ((2 * Math.PI) / 64) * Math.cos(r) * (Math.PI / 32);
    for (let r = 0; r < 64; r++) {
      let s = 0,
        d = 0,
        f = 0;
      for (let i = 0; i < l; i++)
        for (let a = 0; a < c; a++) {
          let o = ((n * l + i) * t + (r * c + a)) * 4;
          ((s += e[o]), (d += e[o + 1]), (f += e[o + 2]));
        }
      let p = o / (c * l);
      xz((r + 0.5) / 64, (n + 0.5) / 32, i);
      let m = i[0],
        h = i[1],
        g = i[2];
      ((a[1] = h),
        (a[2] = g),
        (a[3] = m),
        (a[4] = m * h),
        (a[5] = h * g),
        (a[6] = 3 * g * g - 1),
        (a[7] = m * g),
        (a[8] = m * m - h * h));
      for (let e = 0; e < 9; e++) {
        let t = a[e] * kz[e] * p;
        ((u[e * 3] += s * t), (u[e * 3 + 1] += d * t), (u[e * 3 + 2] += f * t));
      }
    }
  }
  for (let e = 0; e < 9; e++) for (let t = 0; t < 3; t++) u[e * 3 + t] *= kz[e] * Az[e];
  let d = (e, t = new Uint16Array(e.length)) => {
    for (let n = 0; n < e.length; n++) t[n] = qr.toHalfFloat(e[n]);
    return t;
  };
  if (r) return (d(e, r.env.image.data), (r.env.needsUpdate = !0), r);
  let p = new ta(d(e), t, n, j, C);
  return (
    (p.wrapS = o),
    (p.wrapT = s),
    (p.magFilter = f),
    (p.minFilter = m),
    (p.generateMipmaps = !0),
    (p.colorSpace = ``),
    (p.needsUpdate = !0),
    { env: p, sh: u }
  );
}
function Mz(e, t = null) {
  let n = Dz,
    r = Oz,
    i = new Float32Array(n * r * 4),
    a = [0, 0, 0],
    o = [0, 0, 0],
    s = [e.x, e.y, e.z];
  for (let e = 0; e < r; e++)
    for (let t = 0; t < n; t++) {
      (xz((t + 0.5) / n, (e + 0.5) / r, a), Ez(a, s, o));
      let c = (e * n + t) * 4;
      ((i[c] = o[0]), (i[c + 1] = o[1]), (i[c + 2] = o[2]), (i[c + 3] = 1));
    }
  return jz(i, n, r, t);
}
var Nz = (e, t, n) => 0.2126 * e + 0.7152 * t + 0.0722 * n;
function Pz(e, t, n, r = [0, 0, 0]) {
  let { data: i, w: a, h: o } = e,
    s = (((t % 1) + 1) % 1) * a - 0.5,
    c = Math.min(Math.max(n - 0.5, 0), o - 1),
    l = Math.floor(s),
    u = Math.floor(c),
    d = s - l,
    f = c - u,
    p = Math.min(u + 1, o - 1),
    m = ((l % a) + a) % a,
    h = (m + 1) % a;
  for (let e = 0; e < 3; e++) {
    let t = i[(u * a + m) * 4 + e],
      n = i[(u * a + h) * 4 + e],
      o = i[(p * a + m) * 4 + e],
      s = i[(p * a + h) * 4 + e];
    r[e] = (t + (n - t) * d) * (1 - f) + (o + (s - o) * d) * f;
  }
  return r;
}
function Fz(e, t, n, r = null) {
  let i = e.w,
    a = e.w / 2,
    o = (Math.PI / 2 - (n * Math.PI) / 180) / (2 * Math.PI) + 0.5,
    s = t.uSun - o,
    c = new Float32Array(i * a * 4),
    l = [0, 0, 0],
    u = 0,
    d = 0;
  for (let n = 0; n < a; n++) {
    let r = (n + 0.5) / a,
      o = (1 - r) * e.h,
      f = (r - 0.5) * Math.PI;
    for (let r = 0; r < i; r++) {
      Pz(e, (r + 0.5) / i + s, o, l);
      let a = Nz(l[0], l[1], l[2]),
        p = a > t.clampMax ? t.clampMax / a : 1,
        m = (n * i + r) * 4;
      if (((c[m] = l[0] * p), (c[m + 1] = l[1] * p), (c[m + 2] = l[2] * p), (c[m + 3] = 1), f > 0)) {
        let e = Math.cos(f);
        ((u += a * p * e), (d += e));
      }
    }
  }
  let f = 0.8 / Math.max(u / d, 1e-6);
  for (let e = 0; e < c.length; e += 4) ((c[e] *= f), (c[e + 1] *= f), (c[e + 2] *= f));
  return jz(c, i, a, r);
}
var Iz = class extends bs {
    constructor(e) {
      (super(e), (this.type = C));
    }
    parse(e) {
      let t = function (e, t) {
          switch (e) {
            case 1:
              throw Error(`THREE.HDRLoader: Read Error: ` + (t || ``));
            case 2:
              throw Error(`THREE.HDRLoader: Write Error: ` + (t || ``));
            case 3:
              throw Error(`THREE.HDRLoader: Bad File Format: ` + (t || ``));
            default:
            case 4:
              throw Error(`THREE.HDRLoader: Memory Error: ` + (t || ``));
          }
        },
        n = function (e, t, n) {
          t ||= 1024;
          let r = e.pos,
            i = -1,
            a = 0,
            o = ``,
            s = String.fromCharCode.apply(null, new Uint16Array(e.subarray(r, r + 128)));
          for (
            ;
            0 >
              (i = s.indexOf(`
`)) &&
            a < t &&
            r < e.byteLength;
          )
            ((o += s),
              (a += s.length),
              (r += 128),
              (s = String.fromCharCode.apply(null, new Uint16Array(e.subarray(r, r + 128)))));
          return -1 < i && (!1 !== n && (e.pos += a + i + 1), o + s.slice(0, i));
        },
        r = function (e) {
          let r = /^#\?(\S+)/,
            i = /^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,
            a = /^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,
            o = /^\s*FORMAT=(\S+)\s*$/,
            s = /^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,
            c = {
              valid: 0,
              string: ``,
              comments: ``,
              programtype: `RGBE`,
              format: ``,
              gamma: 1,
              exposure: 1,
              width: 0,
              height: 0,
            },
            l,
            u;
          for (
            (e.pos >= e.byteLength || !(l = n(e))) && t(1, `no header found`),
              (u = l.match(r)) || t(3, `bad initial token`),
              c.valid |= 1,
              c.programtype = u[1],
              c.string +=
                l +
                `
`;
            (l = n(e)), !1 !== l;
          ) {
            if (
              ((c.string +=
                l +
                `
`),
              l.charAt(0) === `#`)
            ) {
              c.comments +=
                l +
                `
`;
              continue;
            }
            if (
              ((u = l.match(i)) && (c.gamma = parseFloat(u[1])),
              (u = l.match(a)) && (c.exposure = parseFloat(u[1])),
              (u = l.match(o)) && ((c.valid |= 2), (c.format = u[1])),
              (u = l.match(s)) &&
                ((c.valid |= 4), (c.height = parseInt(u[1], 10)), (c.width = parseInt(u[2], 10))),
              c.valid & 2 && c.valid & 4)
            )
              break;
          }
          return (
            c.valid & 2 || t(3, `missing format specifier`),
            c.valid & 4 || t(3, `missing image size specifier`),
            c
          );
        },
        i = function (e, n, r) {
          let i = n;
          if (i < 8 || i > 32767 || e[0] !== 2 || e[1] !== 2 || e[2] & 128) return new Uint8Array(e);
          i !== ((e[2] << 8) | e[3]) && t(3, `wrong scanline width`);
          let a = new Uint8Array(4 * n * r);
          a.length || t(4, `unable to allocate buffer space`);
          let o = 0,
            s = 0,
            c = 4 * i,
            l = new Uint8Array(4),
            u = new Uint8Array(c),
            d = r;
          for (; d > 0 && s < e.byteLength;) {
            (s + 4 > e.byteLength && t(1),
              (l[0] = e[s++]),
              (l[1] = e[s++]),
              (l[2] = e[s++]),
              (l[3] = e[s++]),
              (l[0] != 2 || l[1] != 2 || ((l[2] << 8) | l[3]) != i) && t(3, `bad rgbe scanline format`));
            let n = 0,
              r;
            for (; n < c && s < e.byteLength;) {
              r = e[s++];
              let i = r > 128;
              if ((i && (r -= 128), (r === 0 || n + r > c) && t(3, `bad scanline data`), i)) {
                let t = e[s++];
                for (let e = 0; e < r; e++) u[n++] = t;
              } else (u.set(e.subarray(s, s + r), n), (n += r), (s += r));
            }
            let f = i;
            for (let e = 0; e < f; e++) {
              let t = 0;
              ((a[o] = u[e + t]),
                (t += i),
                (a[o + 1] = u[e + t]),
                (t += i),
                (a[o + 2] = u[e + t]),
                (t += i),
                (a[o + 3] = u[e + t]),
                (o += 4));
            }
            d--;
          }
          return a;
        },
        a = function (e, t, n, r) {
          let i = 2 ** (e[t + 3] - 128) / 255;
          ((n[r + 0] = e[t + 0] * i), (n[r + 1] = e[t + 1] * i), (n[r + 2] = e[t + 2] * i), (n[r + 3] = 1));
        },
        o = function (e, t, n, r) {
          let i = 2 ** (e[t + 3] - 128) / 255;
          ((n[r + 0] = qr.toHalfFloat(Math.min(e[t + 0] * i, 65504))),
            (n[r + 1] = qr.toHalfFloat(Math.min(e[t + 1] * i, 65504))),
            (n[r + 2] = qr.toHalfFloat(Math.min(e[t + 2] * i, 65504))),
            (n[r + 3] = qr.toHalfFloat(1)));
        },
        s = new Uint8Array(e);
      s.pos = 0;
      let c = r(s),
        l = c.width,
        u = c.height,
        d = i(s.subarray(s.pos), l, u),
        p,
        m,
        h;
      switch (this.type) {
        case S:
          h = d.length / 4;
          let e = new Float32Array(h * 4);
          for (let t = 0; t < h; t++) a(d, t * 4, e, t * 4);
          ((p = e), (m = S));
          break;
        case C:
          h = d.length / 4;
          let t = new Uint16Array(h * 4);
          for (let e = 0; e < h; e++) o(d, e * 4, t, e * 4);
          ((p = t), (m = C));
          break;
        default:
          throw Error(`THREE.HDRLoader: Unsupported type: ` + this.type);
      }
      return {
        width: l,
        height: u,
        data: p,
        header: c.string,
        gamma: c.gamma,
        exposure: c.exposure,
        type: m,
        colorSpace: nt,
        minFilter: f,
        magFilter: f,
        generateMipmaps: !1,
        flipY: !0,
      };
    }
    setDataType(e) {
      return ((this.type = e), this);
    }
  },
  Lz = class {
    constructor(e = 4) {
      ((this.pool = e),
        (this.queue = []),
        (this.workers = []),
        (this.workersResolve = []),
        (this.workerStatus = 0),
        (this.workerCreator = null));
    }
    _initWorker(e) {
      if (!this.workers[e]) {
        let t = this.workerCreator();
        (t.addEventListener(`message`, this._onMessage.bind(this, e)), (this.workers[e] = t));
      }
    }
    _getIdleWorker() {
      for (let e = 0; e < this.pool; e++) if (!(this.workerStatus & (1 << e))) return e;
      return -1;
    }
    _onMessage(e, t) {
      let n = this.workersResolve[e];
      if ((n && n(t), this.queue.length)) {
        let { resolve: t, msg: n, transfer: r } = this.queue.shift();
        ((this.workersResolve[e] = t), this.workers[e].postMessage(n, r));
      } else this.workerStatus ^= 1 << e;
    }
    setWorkerCreator(e) {
      this.workerCreator = e;
    }
    setWorkerLimit(e) {
      this.pool = e;
    }
    postMessage(e, t) {
      return new Promise((n) => {
        let r = this._getIdleWorker();
        r === -1
          ? this.queue.push({ resolve: n, msg: e, transfer: t })
          : (this._initWorker(r),
            (this.workerStatus |= 1 << r),
            (this.workersResolve[r] = n),
            this.workers[r].postMessage(e, t));
      });
    }
    dispose() {
      (this.workers.forEach((e) => e.terminate()),
        (this.workersResolve.length = 0),
        (this.workers.length = 0),
        (this.queue.length = 0),
        (this.workerStatus = 0));
    }
  },
  Rz = 1000054e3,
  zz = 1000054001,
  Bz = 1000054004,
  Vz = 1000054005,
  Hz = 1000066e3,
  Uz = 1000066004,
  Wz = class {
    constructor(e, t, n, r) {
      ((this._dataView = void 0),
        (this._littleEndian = void 0),
        (this._offset = void 0),
        (this._dataView = new DataView(e.buffer, e.byteOffset + t, n)),
        (this._littleEndian = r),
        (this._offset = 0));
    }
    _nextUint8() {
      let e = this._dataView.getUint8(this._offset);
      return ((this._offset += 1), e);
    }
    _nextUint16() {
      let e = this._dataView.getUint16(this._offset, this._littleEndian);
      return ((this._offset += 2), e);
    }
    _nextUint32() {
      let e = this._dataView.getUint32(this._offset, this._littleEndian);
      return ((this._offset += 4), e);
    }
    _nextUint64() {
      let e =
        this._dataView.getUint32(this._offset, this._littleEndian) +
        2 ** 32 * this._dataView.getUint32(this._offset + 4, this._littleEndian);
      return ((this._offset += 8), e);
    }
    _nextInt32() {
      let e = this._dataView.getInt32(this._offset, this._littleEndian);
      return ((this._offset += 4), e);
    }
    _nextUint8Array(e) {
      let t = new Uint8Array(this._dataView.buffer, this._dataView.byteOffset + this._offset, e);
      return ((this._offset += e), t);
    }
    _skip(e) {
      return ((this._offset += e), this);
    }
    _scan(e, t = 0) {
      let n = this._offset,
        r = 0;
      for (; this._dataView.getUint8(this._offset) !== t && r < e;) (r++, this._offset++);
      return (
        r < e && this._offset++,
        new Uint8Array(this._dataView.buffer, this._dataView.byteOffset + n, r)
      );
    }
  };
new Uint8Array([0]);
var Gz = [171, 75, 84, 88, 32, 50, 48, 187, 13, 10, 26, 10];
