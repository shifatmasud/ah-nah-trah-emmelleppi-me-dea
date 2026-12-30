// bytes 1237656-1238761 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function yJ({ sedimentEncoding: e, ...t }) {
  let n = JSON.stringify(t),
    r = 2166136261;
  for (let e = 0; e < n.length; e++) r = Math.imul(r ^ n.charCodeAt(e), 16777619);
  return {
    terrain: (r >>> 0).toString(16).padStart(8, `0`),
    smoothing: NR.terraSmoothPasses,
    size: NR.L,
    waveHeight: $.waveHeight,
    direction: $.direction,
    period: $.period,
    cf: $.oceanCf,
    breakThreshold: $.oceanBreakThresh,
    waves: _J,
    scale: vJ,
    solver: gJ,
  };
}
function bJ(e, t, n, r, i, a) {
  let o = U(gJ.g),
    s = n.max(0.25),
    c = pR(o.mul(s)),
    l = r.mul(vJ),
    u = U(0),
    d = U(0),
    f = U(0);
  for (let n = 0; n < _J.length; n++) {
    let [r, o, p, m] = _J[n],
      h = U((2 * Math.PI) / r).div(a),
      g = h.div(c),
      _ = i.add((o * Math.PI) / 180),
      v = X(fR(_), vL(_)),
      y = g.mul(CL(e, v)).sub(h.mul(t)).add(m),
      b = l.mul(p).mul(vL(y).add(vL(y.mul(2)).mul(0.14))),
      x = b.mul(c.div(s));
    ((u = u.add(b)), (d = d.add(x.mul(v.x))), (f = f.add(x.mul(v.y))));
  }
  return { eta: u, vel: X(d, f) };
}
var xJ = 0.4,
  SJ = 0.05,
  CJ = 0.8,
  wJ = 0.05,
  TJ = 0.38,
  EJ = 0.7,
  DJ = 0.4,
  OJ = 0.25,
  kJ = 0.15,
  AJ = 0.25,
  jJ = 0.8,
  MJ = 0.85,
  NJ = 0.15,
  PJ = 0.06,
  FJ = 0.3,
  IJ = 1.2,
  LJ = 0.3,
  RJ = (e, t, n) => U(1).sub(q(e, t, n)),
  zJ = (e, t, n, r) => DL(lH(e, n, r).add(t.noiseShiftSim));
if (LR.N !== IR.N) throw Error(`schiuma e composite devono condividere la griglia`);
var BJ = 0.06,
  VJ = 0.01,
  HJ = -0.5,
  UJ = 1.5,
  WJ = 0.12,
  GJ = 0.55,
  KJ = 6;
