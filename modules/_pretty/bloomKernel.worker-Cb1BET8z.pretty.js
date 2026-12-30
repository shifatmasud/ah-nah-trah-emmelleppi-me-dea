(function () {
  let e = /* @__PURE__ */ new Map();
  function t(t) {
    let n = e.get(t);
    if (n) return n;
    let r = Math.log2(t),
      i = new Uint32Array(t);
    for (let e = 0; e < t; e++) {
      let t = 0;
      for (let n = 0; n < r; n++) t |= ((e >> n) & 1) << (r - 1 - n);
      i[e] = t;
    }
    let a = new Float64Array(t / 2),
      o = new Float64Array(t / 2);
    for (let e = 0; e < t / 2; e++)
      ((a[e] = Math.cos((-2 * Math.PI * e) / t)), (o[e] = Math.sin((-2 * Math.PI * e) / t)));
    return ((n = { rev: i, cos: a, sin: o }), e.set(t, n), n);
  }
  function n(e, n, r) {
    let { rev: i, cos: a, sin: o } = t(r);
    for (let t = 0; t < r; t++) {
      let r = i[t];
      if (t < r) {
        let i = e[t];
        ((e[t] = e[r]), (e[r] = i), (i = n[t]), (n[t] = n[r]), (n[r] = i));
      }
    }
    for (let t = 1, i = r >> 1; t < r; t <<= 1, i >>= 1)
      for (let s = 0; s < r; s += t << 1)
        for (let r = 0; r < t; r++) {
          let c = a[r * i],
            l = o[r * i],
            u = s + r,
            d = u + t,
            f = e[d] * c - n[d] * l,
            p = e[d] * l + n[d] * c;
          ((e[d] = e[u] - f), (n[d] = n[u] - p), (e[u] += f), (n[u] += p));
        }
  }
  function r(e, t, r, i = null) {
    let a = new Float64Array(r),
      o = new Float64Array(r);
    for (let s = 0; s < r; s++) {
      if (i && !i[s]) continue;
      let c = s * r;
      for (let n = 0; n < r; n++) ((a[n] = e[c + n]), (o[n] = t[c + n]));
      n(a, o, r);
      for (let n = 0; n < r; n++) ((e[c + n] = a[n]), (t[c + n] = o[n]));
    }
    for (let i = 0; i < r; i++) {
      for (let n = 0; n < r; n++) ((a[n] = e[n * r + i]), (o[n] = t[n * r + i]));
      n(a, o, r);
      for (let n = 0; n < r; n++) ((e[n * r + i] = a[n]), (t[n * r + i] = o[n]));
    }
  }
  function i(e, t, n, r) {
    if (t < 3) return 1;
    let i = (2 * Math.PI) / t,
      a = (e - n) % i;
    a < 0 && (a += i);
    let o = Math.cos(Math.PI / t) / Math.cos(a - Math.PI / t);
    return o + (1 - o) * r;
  }
  let a = /* @__PURE__ */ new Map();
  function o(e, t, n, o, s) {
    let c = `${e}|${t}|${n}|${o}|${s}`,
      l = a.get(c);
    if (l) return l;
    a.size > 4 && a.clear();
    let u = 2 * e,
      d = e / (2 * t),
      f = new Float64Array(u * u),
      p = new Float64Array(u * u),
      m = new Uint8Array(u),
      h = u / 2,
      g = Math.max(0, Math.floor(h - d - 2)),
      _ = Math.min(u - 1, Math.ceil(h + d + 2)),
      v = (e, t) => Math.hypot(e, t) <= d * i(Math.atan2(t, e), n, o, s);
    for (let e = g; e <= _; e++)
      for (let t = g; t <= _; t++) {
        let r = t - h,
          a = e - h,
          c = Math.hypot(r, a),
          l = d * i(Math.atan2(a, r), n, o, s),
          p;
        if (c < l - 1) p = 1;
        else if (c > l + 1) p = 0;
        else {
          p = 0;
          for (let e = 0; e < 4; e++)
            for (let t = 0; t < 4; t++) p += v(r + (t - 1.5) / 4, a + (e - 1.5) / 4) ? 1 / 16 : 0;
        }
        p > 0 && ((f[e * u + t] = p), (m[e] = 1));
      }
    (r(f, p, u, m), (l = new Float32Array(u * u)));
    let y = 0;
    for (let e = 0; e < u; e++)
      for (let t = 0; t < u; t++) {
        let n = ((e + h) % u) * u + ((t + h) % u),
          r = f[n] * f[n] + p[n] * p[n];
        ((l[e * u + t] = r), (y += r));
      }
    for (let e = 0; e < l.length; e++) l[e] /= y;
    return ((l.M = u), a.set(c, l), l);
  }
  function s(e, t, n) {
    let r = e.M,
      i = t + r / 2,
      a = n + r / 2,
      o = Math.floor(i),
      s = Math.floor(a);
    if (o < 0 || s < 0 || o >= r - 1 || s >= r - 1) return 0;
    let c = i - o,
      l = a - s,
      u = s * r + o;
    return (e[u] * (1 - c) + e[u + 1] * c) * (1 - l) + (e[u + r] * (1 - c) + e[u + r + 1] * c) * l;
  }
  let c = [
    [580, 610, 640],
    [515, 545, 575],
    [440, 465, 490],
  ];
  function l(e) {
    let { N: t, L: n } = e,
      r = t / 2,
      i = e.reach * n,
      a = Math.max(2, Math.min(i * e.length, r - 1)),
      l = Math.max(1, e.width),
      u = 1.8 * l,
      d = [new Float64Array(t * t), new Float64Array(t * t), new Float64Array(t * t)],
      f = (e, n) => ((n + t) % t) * t + ((e + t) % t);
    if (e.star > 0) {
      let n = o(t, l, e.blades, e.rotation, e.roundness),
        r = e.chroma > 0.001,
        i = c.map((t) => t.map((t) => 1 + e.chroma * (t / 550 - 1))),
        p = [0, 0, 0],
        m = Math.ceil(a);
      for (let e = -m; e <= m; e++)
        for (let t = -m; t <= m; t++) {
          let o = Math.hypot(t, e);
          if (o >= a) continue;
          let c = 1 - (o / a) ** 2,
            l = c * c * (1 - Math.exp(-((o / u) ** 4)));
          if (l <= 0) continue;
          let m = f(t, e);
          for (let a = 0; a < 3; a++) {
            if (!r && a > 0) {
              ((d[a][m] = d[0][m]), (p[a] += d[0][m]));
              continue;
            }
            let o = 0;
            for (let c of r ? i[a] : [1]) {
              let r = 2 / c;
              o +=
                ((s(n, (t * 2 - 0.5) / c, (e * 2 - 0.5) / c) +
                  s(n, (t * 2 + 0.5) / c, (e * 2 - 0.5) / c) +
                  s(n, (t * 2 - 0.5) / c, (e * 2 + 0.5) / c) +
                  s(n, (t * 2 + 0.5) / c, (e * 2 + 0.5) / c)) *
                  r *
                  r) /
                4;
            }
            ((o *= l / (r ? 3 : 1)), (d[a][m] = o), (p[a] += o));
          }
        }
      for (let t = 0; t < 3; t++) {
        let n = e.star / Math.max(p[t], 1e-30),
          r = d[t];
        for (let e = 0; e < r.length; e++) r[e] *= n;
      }
    }
    let p = 0;
    if (e.star < 1) {
      let t = e.scatter,
        r = n / 1920;
      for (let n = 0; n < 6; n++) {
        let i = (n < 5 ? (1 - t) * t ** n : t ** n) * (1 - e.star),
          o = 2.4 * 2 ** n * r,
          s = Math.min(Math.max(o - 0.5, 0), 1),
          c = s * s * (3 - 2 * s);
        if (((p += i * (1 - c)), i * c <= 0)) continue;
        let l = Math.min(o * 4, a),
          u = Math.ceil(l),
          m = 0,
          h = [];
        for (let e = -u; e <= u; e++)
          for (let t = -u; t <= u; t++) {
            let n = t * t + e * e,
              r = Math.max(1 - n / (l * l), 0),
              i = Math.exp(-n / (2 * o * o)) * r * r;
            (h.push(i), (m += i));
          }
        let g = 0,
          _ = (i * c) / m;
        for (let e = -u; e <= u; e++)
          for (let t = -u; t <= u; t++) {
            let n = h[g++] * _,
              r = f(t, e);
            ((d[0][r] += n), (d[1][r] += n), (d[2][r] += n));
          }
      }
    }
    return { K: d, core: p };
  }
  function u(e, n) {
    let i = n / 2,
      a = Float64Array.from(e[0]),
      o = Float64Array.from(e[1]),
      s = Float64Array.from(e[2]),
      c = new Float64Array(n * n);
    (r(a, o, n), r(s, c, n));
    let { rev: l } = t(n),
      u = new Float32Array((i + 1) * n * 4),
      d = 1 / (n * n);
    for (let e = 0; e <= i; e++)
      for (let t = 0; t < n; t++) {
        let r = l[t] * n + e,
          i = (e * n + t) * 4;
        ((u[i] = a[r] * d), (u[i + 1] = o[r] * d), (u[i + 2] = s[r] * d));
      }
    return u;
  }
  function d(e) {
    let { N: t } = e,
      n = Math.max(1, Math.min(e.radius, t / 2 - 2)),
      r = new Float64Array(t * t),
      a = Math.ceil(n) + 1,
      o = (t, r) => {
        let a = Math.atan2(r, t),
          o = Math.hypot(t, r);
        return (
          (o <= n * i(a, e.blades, e.rotation, e.roundness) ? 0.5 : 0) +
          (o <= n * i(a + Math.PI, e.blades, e.rotation, e.roundness) ? 0.5 : 0)
        );
      },
      s = 0;
    for (let e = -a; e <= a; e++)
      for (let n = -a; n <= a; n++) {
        let i = 0;
        for (let t = 0; t < 4; t++)
          for (let r = 0; r < 4; r++) i += o(n + (r - 1.5) / 4, e + (t - 1.5) / 4) / 16;
        i <= 0 || ((r[((e + t) % t) * t + ((n + t) % t)] = i), (s += i));
      }
    for (let e = 0; e < r.length; e++) r[e] /= s;
    return { K: [r, r, r], core: 0 };
  }
  function f(e) {
    let { K: t, core: n } = e.type === `disc` ? d(e) : l(e);
    return { spectrum: u(t, e.N), core: n };
  }
  self.onmessage = (e) => {
    let { id: t, p: n } = e.data,
      { spectrum: r, core: i } = f(n);
    self.postMessage({ id: t, N: n.N, spectrum: r, core: i }, [r.buffer]);
  };
})();
