(function () {
  let e = { M: 128, frames: 64, loop: 8, patch: 9 },
    t = 9.81;
  function n(e, t, n, r) {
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
  function r(e, t, r) {
    let i = new Float32Array(r),
      a = new Float32Array(r);
    for (let o = 0; o < r; o++) {
      for (let n = 0; n < r; n++) ((i[n] = e[o * r + n]), (a[n] = t[o * r + n]));
      n(i, a, r, !0);
      for (let n = 0; n < r; n++) ((e[o * r + n] = i[n]), (t[o * r + n] = a[n]));
    }
    for (let o = 0; o < r; o++) {
      for (let n = 0; n < r; n++) ((i[n] = e[n * r + o]), (a[n] = t[n * r + o]));
      n(i, a, r, !0);
      for (let n = 0; n < r; n++) ((e[n * r + o] = i[n]), (t[n * r + o] = a[n]));
    }
  }
  function i(e) {
    return () => {
      ((e |= 0), (e = (e + 1831565813) | 0));
      let t = Math.imul(e ^ (e >>> 15), 1 | e);
      return ((t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t), ((t ^ (t >>> 14)) >>> 0) / 4294967296);
    };
  }
  function a(n = 20, a = 5.5) {
    let o = performance.now(),
      { M: s, frames: c, loop: l, patch: u } = e,
      d = i(1337),
      f = () => {
        let e = Math.max(d(), 1e-7),
          t = d();
        return Math.sqrt(-2 * Math.log(e)) * Math.cos(2 * Math.PI * t);
      },
      p = (n * Math.PI) / 180,
      m = Math.sin(p),
      h = Math.cos(p),
      g = (a * a) / t,
      _ = (2 * Math.PI) / l,
      v = new Float32Array(s * s),
      y = new Float32Array(s * s),
      b = new Float32Array(s * s),
      x = new Float32Array(s * s),
      S = new Float32Array(s * s);
    for (let e = 0; e < s; e++)
      for (let n = 0; n < s; n++) {
        let r = e * s + n,
          i = n < s / 2 ? n : n - s,
          a = e < s / 2 ? e : e - s,
          o = (2 * Math.PI * i) / u,
          c = (2 * Math.PI * a) / u,
          l = Math.hypot(o, c);
        if (((b[r] = o), (x[r] = c), l < 1e-6)) continue;
        let d = (o * m + c * h) / l,
          p = (Math.exp(-1 / (l * g * l * g)) / (l * l * l * l)) * Math.abs(d) ** 2;
        ((p *= Math.exp(-l * l * 0.02 * 0.02)), d < 0 && (p *= 0.25));
        let C = Math.sqrt(p / 2);
        ((v[r] = f() * C), (y[r] = f() * C), (S[r] = Math.max(1, Math.round(Math.sqrt(t * l) / _)) * _));
      }
    let C = new Float32Array(s * s),
      w = new Float32Array(s * s),
      T = new Float32Array(s * s * c * 2),
      E = 0;
    for (let e = 0; e < c; e++) {
      let t = (e / c) * l;
      for (let e = 0; e < s; e++)
        for (let n = 0; n < s; n++) {
          let r = e * s + n,
            i = ((s - e) % s) * s + ((s - n) % s),
            a = Math.cos(S[r] * t),
            o = Math.sin(S[r] * t),
            c = v[r] * a - y[r] * o + v[i] * a - y[i] * o,
            l = v[r] * o + y[r] * a - (v[i] * o + y[i] * a),
            u = b[r],
            d = x[r];
          ((C[r] = -u * l - d * c), (w[r] = u * c - d * l));
        }
      r(C, w, s);
      for (let t = 0; t < s * s; t++) {
        let n = (e * s * s + t) * 2;
        ((T[n] = C[t]), (T[n + 1] = w[t]), (E = Math.max(E, Math.abs(C[t]), Math.abs(w[t]))));
      }
    }
    let D = [];
    for (let e = 0; e < T.length; e += 97) D.push(Math.abs(T[e]));
    D.sort((e, t) => e - t);
    let O = D[Math.floor(D.length * 0.995)] || E,
      k = new Int8Array(s * s * c * 2);
    for (let e = 0; e < T.length; e++) k[e] = Math.round(Math.max(-1, Math.min(1, T[e] / O)) * 127);
    let A = 0;
    for (let e = 0; e < T.length; e++) A += (T[e] / O) ** 2;
    return ((A = Math.sqrt(A / T.length)), { data: k, rms: A, ms: performance.now() - o });
  }
  function o(e) {
    return () => {
      ((e |= 0), (e = (e + 1831565813) | 0));
      let t = Math.imul(e ^ (e >>> 15), 1 | e);
      return ((t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t), ((t ^ (t >>> 14)) >>> 0) / 4294967296);
    };
  }
  let s = [
    { alive: 90, r: [2.5, 4.5], grow: 0.8, life: [6, 11], amp: 1, sign: 1 },
    { alive: 35, r: [1.4, 2.1], grow: 0.15, life: [8, 16], amp: 0.5, sign: -1 },
    { alive: 120, r: [1.3, 1.8], grow: 0.3, life: [3, 5], amp: 0.3, sign: 0 },
  ];
  function c(e, t, n, r, i, a, o, s) {
    for (let c = 0; c < s; c++) {
      let l = i[c],
        u = t + o[c] * n;
      for (let t = 0; t < s; t++) e[u + a[t]] += l * r[t];
    }
  }
  function l(e, t, n, r) {
    let i = t * t,
      a = t - 1,
      o = t / 32,
      s = [];
    for (let e = 0; e < 10; e++) {
      let e, i, a;
      do ((e = Math.round((r() * 2 - 1) * 7)), (i = Math.round((r() * 2 - 1) * 7)), (a = Math.hypot(e, i)));
      while (a < 3 || a > 7);
      let o = (1 + Math.floor(r() * 3)) * (r() < 0.5 ? -1 : 1);
      s.push({
        kx: (2 * Math.PI * e) / t,
        kz: (2 * Math.PI * i) / t,
        w: (2 * Math.PI * o) / n,
        ph: r() * 2 * Math.PI,
        a: 1 / a,
      });
    }
    let c = s.length,
      l = new Float64Array(c * 32),
      d = new Float64Array(c * 32),
      f = new Float64Array(c),
      p = new Float64Array(c);
    for (let e = 0; e < c; e++)
      for (let t = 0; t < 32; t++)
        ((l[e * 32 + t] = Math.sin(s[e].kx * (t + 0.5) * o)),
          (d[e * 32 + t] = Math.cos(s[e].kx * (t + 0.5) * o)));
    let m = new Float32Array(1024 * n * 2),
      h = 0;
    for (let e = 0; e < n; e++)
      for (let t = 0; t < 32; t++) {
        for (let n = 0; n < c; n++) {
          let r = s[n],
            i = r.kz * (t + 0.5) * o + r.w * e + r.ph;
          ((f[n] = r.a * Math.sin(i)), (p[n] = r.a * Math.cos(i)));
        }
        for (let n = 0; n < 32; n++) {
          let r = 0,
            i = 0;
          for (let e = 0; e < c; e++) {
            let t = l[e * 32 + n] * p[e] + d[e * 32 + n] * f[e];
            ((r -= t * s[e].kz), (i += t * s[e].kx));
          }
          let a = ((e * 32 + t) * 32 + n) * 2;
          ((m[a] = r), (m[a + 1] = i), (h += r * r + i * i));
        }
      }
    let g = 2.2 / Math.sqrt(h / (1024 * n)),
      _ = new Float32Array(i * n);
    for (let r = 0; r < n; r++) u(e, _, m, r, t, 32, g, o, a, 31);
    return _;
  }
  function u(e, t, n, r, i, a, o, s, c, l) {
    let u = r * i * i,
      d = r * a * a;
    for (let r = 0; r < i; r++) {
      let f = (r + 0.5) / s - 0.5,
        p = Math.floor(f),
        m = f - p,
        h = (p & l) * a,
        g = ((p + 1) & l) * a;
      for (let a = 0; a < i; a++) {
        let f = (a + 0.5) / s - 0.5,
          p = Math.floor(f),
          _ = f - p,
          v = p & l,
          y = (p + 1) & l,
          b = (d + h + v) * 2,
          x = (d + h + y) * 2,
          S = (d + g + v) * 2,
          C = (d + g + y) * 2,
          w = ((n[b] * (1 - _) + n[x] * _) * (1 - m) + (n[S] * (1 - _) + n[C] * _) * m) * o,
          T = ((n[b + 1] * (1 - _) + n[x + 1] * _) * (1 - m) + (n[S + 1] * (1 - _) + n[C + 1] * _) * m) * o,
          E = a - w,
          D = r - T,
          O = Math.floor(E),
          k = Math.floor(D),
          A = E - O,
          j = D - k,
          M = u + (k & c) * i,
          N = u + ((k + 1) & c) * i,
          P = O & c,
          F = (O + 1) & c;
        t[u + r * i + a] =
          (e[M + P] * (1 - A) + e[M + F] * A) * (1 - j) + (e[N + P] * (1 - A) + e[N + F] * A) * j;
      }
    }
  }
  function d(e, t, n, r) {
    let i = Math.log2(t),
      a = t * t,
      o = t - 1,
      s = new Float32Array(Math.ceil((a * n * 2) / r));
    for (let c = 0, l = 0; c < a * n * 2; c += r, l++) {
      let n = c >> 1,
        r = n - (n & (a - 1)),
        u = (n & (a - 1)) >> i,
        d = n & o;
      s[l] = Math.abs(
        c & 1
          ? (e[r + ((u + 1) & o) * t + d] - e[r + ((u - 1) & o) * t + d]) * 0.5
          : (e[r + u * t + ((d + 1) & o)] - e[r + u * t + ((d - 1) & o)]) * 0.5,
      );
    }
    return s;
  }
  function f(e, t, n, r, i) {
    let a = n * n,
      o = n - 1,
      s = 0;
    for (let c = 0; c < r; c++) {
      let r = c * a;
      for (let a = 0; a < n; a++) {
        let c = r + a * n,
          l = r + ((a + 1) & o) * n,
          u = r + ((a - 1) & o) * n;
        for (let r = 0; r < n; r++) {
          let n = (e[c + ((r + 1) & o)] - e[c + ((r - 1) & o)]) * 0.5 * i,
            a = (e[l + r] - e[u + r]) * 0.5 * i;
          ((n = n > 1 ? 1 : n < -1 ? -1 : n), (a = a > 1 ? 1 : a < -1 ? -1 : a));
          let d = (c + r) * 2;
          ((t[d] = Math.floor(n * 127 + 0.5)), (t[d + 1] = Math.floor(a * 127 + 0.5)), (s += n * n + a * a));
        }
      }
    }
    return Math.sqrt(s / (a * r * 2));
  }
  function p(t = 4242) {
    let n = performance.now(),
      { M: r, frames: i } = e,
      a = o(t),
      u = new Float32Array(r * r * i),
      p = /* @__PURE__ */ new Float32Array(64),
      m = /* @__PURE__ */ new Float32Array(64),
      h = /* @__PURE__ */ new Int32Array(64),
      g = /* @__PURE__ */ new Int32Array(64),
      _ = r * r,
      v = r - 1;
    for (let e of s) {
      let t = (e.life[0] + e.life[1]) / 2,
        n = Math.round((e.alive * i) / t);
      for (let t = 0; t < n; t++) {
        let t = a() * r,
          n = a() * r,
          o = a() * i,
          s = e.life[0] + a() * (e.life[1] - e.life[0]),
          l = e.r[0] + a() * (e.r[1] - e.r[0]),
          d = e.amp * (0.6 + 0.8 * a()) * (e.sign === 0 ? (a() < 0.5 ? -1 : 1) : e.sign);
        for (let a = Math.ceil(o); a < o + s; a++) {
          let f = (a - o) / s,
            y = Math.sin(Math.PI * f) ** 2;
          if (y < 1e-4) continue;
          let b = l * (1 + e.grow * f),
            x = b * b,
            S = Math.ceil(b * 2.3),
            C = 2 * S + 1,
            w = Math.floor(t) - S + 0.5 - t,
            T = Math.floor(n) - S + 0.5 - n,
            E = Math.exp(-2 / x),
            D = Math.exp((-w * w) / x),
            O = Math.exp(-(2 * w + 1) / x),
            k = d * y * Math.exp((-T * T) / x),
            A = Math.exp(-(2 * T + 1) / x),
            j = Math.floor(t) - S,
            M = Math.floor(n) - S;
          for (let e = 0; e < C; e++)
            ((p[e] = D),
              (m[e] = k),
              (D *= O),
              (O *= E),
              (k *= A),
              (A *= E),
              (h[e] = (j + e) & v),
              (g[e] = (M + e) & v));
          c(u, (a % i) * _, r, p, m, h, g, C);
        }
      }
    }
    let y = l(u, r, i, a),
      b = d(y, r, i, 97);
    b.sort((e, t) => e - t);
    let x = 1 / (b[Math.floor(b.length * 0.995)] || 1),
      S = new Int8Array(_ * i * 2);
    return { data: S, rms: f(y, S, r, i, x), ms: performance.now() - n };
  }
  self.onmessage = (e) => {
    let t = e.data;
    if (t.type === `detail`) {
      let e = a(...(t.wind ?? []));
      self.postMessage({ type: `detail`, data: e.data, rms: e.rms, ms: e.ms }, [e.data.buffer]);
    } else if (t.type === `boil`) {
      let e = p();
      self.postMessage({ type: `boil`, data: e.data, rms: e.rms, ms: e.ms }, [e.data.buffer]);
    }
  };
})();
