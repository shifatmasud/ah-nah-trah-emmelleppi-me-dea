// bytes 12-965 of https://ah-nah-trah.emmelleppi.me/assets/boot.worker-D4X7Dhb9.js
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
