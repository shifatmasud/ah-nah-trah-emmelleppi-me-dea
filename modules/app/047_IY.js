// bytes 1320417-1321259 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function IY(e) {
  let t = FY.get(e);
  if (t) return t;
  let n = Math.log2(e),
    r = new Uint32Array(e);
  for (let t = 0; t < e; t++) {
    let e = 0;
    for (let r = 0; r < n; r++) e |= ((t >> r) & 1) << (n - 1 - r);
    r[t] = e;
  }
  let i = new Float64Array(e / 2),
    a = new Float64Array(e / 2);
  for (let t = 0; t < e / 2; t++)
    ((i[t] = Math.cos((-2 * Math.PI * t) / e)), (a[t] = Math.sin((-2 * Math.PI * t) / e)));
  return ((t = { rev: r, cos: i, sin: a }), FY.set(e, t), t);
}
function LY(e, t, n, r) {
  if (t < 3) return 1;
  let i = (2 * Math.PI) / t,
    a = (e - n) % i;
  a < 0 && (a += i);
  let o = Math.cos(Math.PI / t) / Math.cos(a - Math.PI / t);
  return o + (1 - o) * r;
}
var RY = (e) => IY(e).rev,
  zY = 0.25,
  BY = (e, t, n) => hR(new iE(e, t), n, e.length / t);
function VY(e, t, n, r, i = 0) {
  let a = Math.floor(e / (1 + Math.max(t, zY)));
  for (let t = a; t > 0; t--) {
    let a = n >= r ? t : Math.max(1, Math.round((t * n) / r)),
      o = n >= r ? Math.max(1, Math.round((t * r) / n)) : t,
      s = i ? Math.ceil(o * i) + 1 : 0;
    if (t + 2 * s <= e) return { L: t, W: a + 2 * s, H: o + 2 * s, pad: s };
  }
  throw Error(`FFT grid too small for the requested margin`);
}
