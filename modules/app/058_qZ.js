// bytes 1464567-1466731 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function qZ(e, t, n, r) {
  let i = new Zy();
  ((i.name = e), (i.transparent = !0), (i.depthWrite = !1));
  let a = DR(Z(), `vStrandShade`);
  return (
    (i.vertexNode = ZI(() => {
      let e = cL(`aShade`, `vec3`),
        t = q(9, 15, SL(fL, $L));
      a.assign(Z(e.xy, t.oneMinus()));
      let i = r ? r($L) : $L;
      return n ? n(i, e.z) : pL.mul(hL.mul(Q(i, 1)));
    })()),
    (i.fragmentNode = ZI(() => Q(0, 0, 0, q(0.23, 1, CL(a.xy, a.xy)).oneMinus().mul(a.z).mul(t)))()),
    i
  );
}
function JZ() {
  let e = [],
    t = [];
  for (let t of [0, 0.28, 0.57, 0.81]) e.push(t, -0.5, 0, t, 0.5, 0);
  e.push(1, -0.42, 0, 0.94, 0.49, 0, 0.88, 0.08, 0.09);
  for (let e = 0; e < 3; e++) {
    let n = e * 2;
    t.push(n, n + 2, n + 1, n + 1, n + 2, n + 3);
  }
  t.push(6, 8, 10, 6, 10, 7, 7, 10, 9);
  let n = new pi();
  return (n.setAttribute(`position`, new ti(e, 3)), n.setIndex(t), n);
}
function YZ() {
  let e = new To(1, 1),
    t = [...e.attributes.position.array],
    n = [...e.attributes.normal.array],
    r = [...e.attributes.uv.array],
    i = 539,
    a = () => (i = (i * 16807) % 2147483647) / 2147483647;
  for (let e = 0; e < 72; e++) {
    let e = new N().setFromSphericalCoords(1, Math.acos(2 * a() - 1), a() * 2 * Math.PI),
      i = new N(e.z, 0, -e.x).normalize().applyAxisAngle(e, a() * 2 * Math.PI),
      o = new N().crossVectors(e, i),
      s = 0.19 + a() * 0.26;
    for (let [c, l, u] of [
      [0, -0.018, 0.84],
      [0, 0.018, 0.84],
      [s, 0, 1.04],
    ]) {
      let s = e.clone().multiplyScalar(u).addScaledVector(i, c).addScaledVector(o, l);
      (t.push(s.x, s.y, s.z), n.push(e.x, e.y, e.z), r.push(a(), a()));
    }
  }
  return (
    e.setAttribute(`position`, new ti(t, 3)),
    e.setAttribute(`normal`, new ti(n, 3)),
    e.setAttribute(`uv`, new ti(r, 2)),
    e
  );
}
function XZ(e) {
  let t = NR.L,
    { data: n, N: r } = e,
    i = (e, i) =>
      n[Math.min(r - 1, Math.floor((i / t + 0.5) * r)) * r + Math.min(r - 1, Math.floor((e / t + 0.5) * r))],
    a = [];
  for (let e = -t / 2 + 1; e <= t / 2 - 1; e += 0.25) {
    let n = 0.8 + 0.1 * KR(e * 0.1, 3.7, 2, 61),
      r = -14;
    for (; r < t / 2 - 1 && YR(e, r) < n;) r += 0.05;
    if (r >= t / 2 - 1.5 || XR(e, r) > 0.15 || i(e, r) > 0) continue;
    let o = 0;
    for (let [t, n] of [
      [0, 0],
      [0.4, 0],
      [-0.4, 0],
      [0, 0.4],
      [0, -0.4],
    ])
      o += $R(e + t, r + n).curvature / 5;
    let s = Math.min(Math.max((0.5 - o - 0.02) / 0.08, 0), 1),
      c = Math.min(1, Math.max(0, (KR(e * 0.12, 1.3, 3, 67) + 0.15) * 2.2 + 0.5 * s));
    a.push({ x: e, z: r, density: c, dir: 0 });
  }
  a.forEach((e, t) => {
    let n = a[Math.max(0, t - 2)],
      r = a[Math.min(a.length - 1, t + 2)];
    e.dir = Math.atan2(r.z - n.z, r.x - n.x);
  });
  let o = [];
  for (let e of [...a].sort((e, t) => t.density - e.density)) {
    if (o.length === 4) break;
    Math.abs(e.x) > t / 2 - 5 ||
      o.some((t) => Math.hypot(t.x - e.x, t.z - e.z) < 8) ||
      o.push({ x: e.x, z: e.z + 0.2, y: YR(e.x, e.z + 0.2), r: 1.6 });
  }
  return { points: a, patches: o };
}
