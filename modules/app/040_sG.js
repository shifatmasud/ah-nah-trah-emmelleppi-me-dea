// bytes 1198507-1237656 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function sG(e, t) {
  let n = e.getObjectByName(iG(t)),
    r = t.values;
  if (!n) return !1;
  if (/\.quaternion$/.test(t.name)) {
    let e = n.quaternion;
    for (let t = 0; t + 3 < r.length; t += 4) {
      let n = Math.abs(r[t] * e.x + r[t + 1] * e.y + r[t + 2] * e.z + r[t + 3] * e.w);
      if (2 * Math.acos(Math.min(1, n)) > KW) return !1;
    }
    return !0;
  }
  let i = /\.position$/.test(t.name) ? n.position : /\.scale$/.test(t.name) ? n.scale : null;
  if (!i) return !1;
  for (let e = 0; e + 2 < r.length; e += 3)
    if (Math.abs(r[e] - i.x) > 1e-4 || Math.abs(r[e + 1] - i.y) > 1e-4 || Math.abs(r[e + 2] - i.z) > 1e-4)
      return !1;
  return !0;
}
function cG(e, t, n, r, i) {
  let a = e.getObjectByName(`pelvis`);
  if (!a || t.stand < 0) return null;
  let o = new hc(e),
    s = o.clipAction(n[t.stand]);
  (s.play(), s.setEffectiveTimeScale(0), s.setEffectiveWeight(1), (s.time = 0), o.update(0));
  let c = a.quaternion.clone(),
    l = a.position.clone();
  s.setEffectiveWeight(0);
  let u = o.clipAction(r);
  (u.play(), u.setEffectiveTimeScale(0), u.setEffectiveWeight(1), (u.time = i), o.update(0));
  let d = a.quaternion.angleTo(c) / QW,
    f = a.position.distanceTo(l) / $W;
  (o.stopAllAction(), o.uncacheRoot(e), e.updateMatrixWorld(!0));
  let p = Math.max(d, f);
  return Number.isFinite(p) ? Math.min(BW, Math.max(YW, p)) : null;
}
var lG = 6;
function uG(e, t, n, r) {
  let i = [];
  if (
    (e.traverse((e) => {
      /^(foot|toe|toe2|toe2b|toe4|toe4b|toe_end|ball)_[LR]$/.test(e.name) && i.push(e);
    }),
    !i.length || !n)
  )
    return null;
  let a = new hc(e),
    o = new N();
  e.updateMatrixWorld(!0);
  let s = e.matrixWorld.clone().invert(),
    c = (e) => {
      let t = a.clipAction(e);
      return (t.play(), t.setEffectiveTimeScale(0), t.setEffectiveWeight(0), t);
    },
    l = c(n),
    u = r.map((e) => [l, c(e), e.duration]);
  t && u.push([c(t), l, n.duration]);
  let d = 1 / 0;
  for (let [t, n, r] of u) {
    (t.setEffectiveWeight(0.5), n.setEffectiveWeight(0.5));
    let c = t.getClip().duration;
    for (let l = 0; l < lG; l++)
      for (let u = 0; u < lG; u++) {
        ((t.time = (c * l) / lG), (n.time = (r * u) / lG), a.update(0), e.updateMatrixWorld(!0));
        for (let e of i) d = Math.min(d, e.getWorldPosition(o).applyMatrix4(s).y);
      }
    (t.setEffectiveWeight(0), n.setEffectiveWeight(0));
  }
  return (a.stopAllAction(), a.uncacheRoot(e), e.updateMatrixWorld(!0), Number.isFinite(d) ? d : null);
}
function dG(e, t, n, r, i, a = {}) {
  let o = new Map(),
    s = [`foot_L`, `foot_R`, `toe_end_L`, `toe_end_R`].map((t) => e.getObjectByName(t));
  if (s.some((e) => !e))
    return (
      i.push(
        `duckGait: no foot_L / foot_R / toe_end_L / toe_end_R joints: no Stand lift, prints from the frame pose`,
      ),
      o
    );
  let c = new hc(e),
    l = n.map((e) => {
      let t = c.clipAction(e);
      return (t.setLoop(We, 1 / 0), t.play(), t.setEffectiveTimeScale(0), t.setEffectiveWeight(0), t);
    }),
    u = new N(),
    d = [
      [0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0],
    ],
    f = () => {
      e.updateMatrixWorld(!0);
      for (let t = 0; t < 2; t++)
        for (let n = 0; n < 2; n++)
          (e.worldToLocal(s[t + 2 * n].getWorldPosition(u)),
            (d[t][3 * n] = u.x),
            (d[t][3 * n + 1] = u.y),
            (d[t][3 * n + 2] = u.z));
      return d;
    },
    p = (e, t) => {
      for (let n = 0; n < l.length; n++) ((l[n].time = t[n]), l[n].setEffectiveWeight(e[n]));
      return (c.update(0), f());
    };
  (t.stand >= 0 && IW(t, (e, t) => p(e, t).map((e) => e[1]), i), LW(t, p), t.stand >= 0 && RW(t, p));
  let m = e.getObjectByName(`pelvis`);
  if (t.stand >= 0 && r.length && m) {
    let e = new Float64Array(l.length),
      n = new Float64Array(l.length);
    e[t.stand] = 1;
    let i = p(e, n).map((e) => e.slice()),
      s = m.quaternion.clone(),
      u = m.position.clone();
    for (let e of l) e.setEffectiveWeight(0);
    for (let e of r) {
      let t = c.clipAction(e);
      (t.setLoop(We, 1 / 0), t.play(), t.setEffectiveTimeScale(0), t.setEffectiveWeight(1));
      let n = 0,
        r = 0,
        l = 0;
      for (let a = 0; a <= 8; a++) {
        ((t.time = (e.duration * a) / 8), c.update(0));
        let o = f();
        for (let e = 0; e < 2; e++)
          for (let t = 0; t < 6; t += 3)
            n = Math.max(
              n,
              Math.hypot(o[e][t] - i[e][t], o[e][t + 1] - i[e][t + 1], o[e][t + 2] - i[e][t + 2]),
            );
        ((r = Math.max(r, m.quaternion.angleTo(s))), (l = Math.max(l, m.position.distanceTo(u))));
      }
      t.stop();
      let d = n <= XW && r <= ZW && l <= 0.005,
        p = (e) => (Number.isFinite(e) ? e : BW),
        h = n <= XW ? (d ? YW : Math.min(BW, Math.max(YW, p(r / QW), p(l / $W)))) : null;
      ((a[e.name] = { feet: n, pelvis: r, pelvisPos: l, standLegged: d, take: h }),
        h !== null && o.set(e.name, h));
    }
  }
  return (c.stopAllAction(), c.uncacheRoot(e), e.updateMatrixWorld(!0), o);
}
var fG = 0.6,
  pG = 0.3,
  mG = 0.06,
  hG = 0.1,
  gG = 0.3,
  _G = 0.25,
  vG = 0.035,
  yG = 0.03,
  bG = 0.015,
  xG = 0.005,
  SG = 0.045,
  CG = 0.05,
  wG = 12,
  TG = 0.09,
  EG = 2,
  DG = 120,
  OG = 150,
  kG = (45 * Math.PI) / 180,
  AG = (20 * Math.PI) / 180,
  jG = 0.002,
  MG = 0.015,
  NG = 0.04,
  PG = 0.8,
  FG = (25 * Math.PI) / 180,
  IG = 0.06,
  LG = 0.12,
  RG = 0.2,
  zG = 1e-6,
  BG = 1e-6,
  VG = (e, t, n, r, i, a) => {
    if (a <= 0) return;
    let o = e[t] - r,
      s = e[n],
      c = s + i * o,
      l = Math.exp(-i * a);
    ((e[t] = r + (o + c * a) * l), (e[n] = (s - i * c * a) * l));
  },
  HG = (e, t, n) => {
    let r = Math.min(Math.max((n - e) / (t - e), 0), 1);
    return r * r * (3 - 2 * r);
  };
new An();
var UG = new An(),
  WG = new N(),
  GG = new N(),
  KG = new N(),
  qG = new N(),
  JG = new N(),
  YG = new N(),
  XG = new N(),
  ZG = new N(),
  QG = new N(),
  $G = new N(),
  eK = new N(),
  tK = new N(),
  nK = new N(),
  rK = new N(),
  iK = new N(),
  aK = new N(),
  oK = new N(),
  sK = new N(),
  cK = new N(),
  lK = new N(),
  uK = new N(),
  dK = new on(),
  fK = new sn(),
  pK = new sn(),
  mK = new sn(),
  hK = new sn(),
  gK = new sn(),
  _K = new sn(),
  vK = new sn(),
  yK = new sn(),
  bK = new sn(),
  xK = new sn(),
  SK = new sn(),
  CK = new sn(),
  wK = (e, t, n) => {
    (CK.slerpQuaternions(bK, n, 0.5).invert().premultiply(e.quaternion),
      e.quaternion.copy(CK.multiply(vK.slerpQuaternions(bK, t.quaternion, 0.5))));
  },
  TK = (e, t) => (e.matrixWorld.decompose(WG, t, GG), t),
  EK = class {
    constructor(e, t) {
      this.mesh = t;
      let n = (t) => e.getObjectByName(t);
      if (
        ((this.legs = [`L`, `R`].map((e) => ({
          side: e,
          thigh: n(`thigh_${e}`),
          knee: n(`knee_${e}`),
          heel: n(`heel_${e}`),
          shin: n(`shin_${e}`),
          ball: n(`ball_${e}`),
          foot: n(`foot_${e}`),
          tip: n(`toe_end_${e}`),
          anchor: new on(),
          locked: !1,
          settled: !1,
          off: new on(),
          low: 0,
          h: 0,
          hPrev: 0,
          rel: new on(),
          stepT: -1,
          stepSwing: !1,
          lift: 0,
          shift: new on(),
          relT: -1,
          relDur: hG,
          dy: 0,
          dyR: 0,
          dyV: 0,
          target: new N(),
          align: new sn(),
          on: !1,
          err: 0,
          act: !1,
        }))),
        (this.ok = this.legs.every((e) => e.thigh && e.knee && e.shin && e.foot && e.tip && e.thigh.parent)),
        (this.saved = this.ok
          ? this.legs
              .flatMap((e) => [e.thigh, e.knee, e.shin, e.foot, e.heel, e.ball].filter(Boolean))
              .map((e) => ({ bone: e, read: new sn(), wrote: new sn(), set: !1 }))
          : []),
        this.ok || console.warn(`duck: foot IK off (leg joints missing: thigh, knee, shin, foot, toe_end)`),
        this.ok)
      )
        for (let e of this.legs) {
          ((e.lf = e.knee.position.length()),
            (e.lt = e.shin.position.length()),
            (e.lm = e.foot.position.length()));
          let t = (t) => Math.sqrt(e.lf * e.lf + e.lt * e.lt + 2 * e.lf * e.lt * Math.cos(t));
          ((e.dk = t(kG)), (e.dm = t(AG)));
        }
      ((this.gain = 0),
        (this.full = 0),
        (this.bodyY = 0),
        (this.bodyV = 0),
        (this.active = !1),
        (this.landings = []));
    }
    reset() {
      for (let e of this.legs)
        ((e.locked = !1),
          (e.stepT = -1),
          (e.lift = 0),
          e.off.set(0, 0),
          e.shift.set(0, 0),
          (e.relT = -1),
          (e.dy = 0),
          (e.dyR = 0),
          (e.dyV = 0),
          (e.on = !1),
          (e.err = 0));
      ((this.bodyY = 0), (this.bodyV = 0));
    }
    update(e, t, n, r, i, a, o = !1) {
      if (((this.active = !1), (this.landings.length = 0), !this.ok)) return !1;
      this.restore();
      let s = e > 0 ? e : 0;
      if (
        ((this.gain = Math.min(Math.max(this.gain + ((t ? 1 : -1) * s) / RG, 0), 1)), !t && this.gain === 0)
      )
        return (this.reset(), (this.full = +!!n), !1);
      this.full = Math.min(Math.max(this.full + ((n ? 1 : -1) * s) / LG, 0), 1);
      let c = this.gain,
        l = this.full,
        u = c * l,
        d = this.mesh,
        f = r && n && l > 0.5;
      (UG.copy(d.matrixWorld).invert(),
        qG.setFromMatrixPosition(d.matrixWorld),
        (qG.y -= a),
        KG.setFromMatrixColumn(d.matrixWorld, 1).normalize());
      let p = (e, t) => qG.y - (KG.x * (e - qG.x) + KG.z * (t - qG.z)) / KG.y,
        m = 0,
        h = 0;
      for (let e = 0; e < 2; e++) {
        let t = this.legs[e],
          r = this.legs[1 - e];
        (YG.setFromMatrixPosition(t.foot.matrixWorld),
          XG.setFromMatrixPosition(t.tip.matrixWorld),
          ZG.copy(YG).applyMatrix4(UG),
          QG.copy(XG).applyMatrix4(UG),
          (t.on = ZG.y <= 0.045000000000000005 && QG.y <= 0.0157));
        let a = 1 - HG(0.045000000000000005, 0.095, ZG.y);
        ((t.low = a), (t.hPrev = t.h), (t.h = ZG.y));
        let d = IG * i;
        (JG.set(
          YR(YG.x - d, YG.z) - YR(YG.x + d, YG.z),
          2 * d,
          YR(YG.x, YG.z - d) - YR(YG.x, YG.z + d),
        ).normalize(),
          yK.setFromUnitVectors(KG, JG));
        let g = 2 * Math.acos(Math.min(Math.abs(yK.w), 1)),
          _ = PG * a * u;
        if ((t.align.slerpQuaternions(bK, yK, g > 1e-6 ? Math.min(_, FG / g) : 0), t.stepT >= 0)) {
          t.stepT += s;
          let e = Math.min(t.stepT / _G, 1);
          (t.off.copy(t.rel).multiplyScalar(1 - HG(0, 1, e)),
            (t.lift = vG * i * Math.sin(Math.PI * e)),
            !o && !t.on && (t.stepSwing = !0),
            (e >= 1 || !n || l < 0.5) &&
              (e >= 1 && !t.stepSwing
                ? this.landings.push({ side: t.side, x: YG.x, z: YG.z })
                : (t.rel.copy(t.off), (t.relT = 0), (t.relDur = hG)),
              (t.stepT = -1),
              (t.lift = 0),
              e >= 1 && t.off.set(0, 0)));
        } else if (t.on && f) {
          if (
            (t.locked ||
              ((t.locked = !0),
              (t.settled = !1),
              (t.relT = -1),
              t.anchor.set(YG.x + t.off.x, YG.z + t.off.y)),
            !t.settled)
          ) {
            let e = HG(0.045000000000000005, 0.03900000000000001, ZG.y);
            (t.anchor.lerp(dK.set(YG.x, YG.z), 1 - e),
              (e === 1 || ZG.y > t.hPrev - 2e-4) && (t.settled = !0));
          }
          t.off.set(t.anchor.x - YG.x, t.anchor.y - YG.z);
          let e = t.off.length(),
            n = mG * i;
          (e > n && (t.off.multiplyScalar(n / e), t.anchor.set(YG.x + t.off.x, YG.z + t.off.y)),
            t.settled &&
              (r.stepT < 0 || (!o && r.stepT > 0.5 * _G)) &&
              (e >= 0.95 * n || (o && r.locked && e > yG * i)) &&
              ((t.locked = !1), t.rel.copy(t.off), (t.stepT = 0), (t.stepSwing = !1), (t.relT = -1)));
        } else if (
          (t.locked && ((t.locked = !1), t.rel.copy(t.off), (t.relT = 0), (t.relDur = t.on ? gG : hG)),
          t.relT >= 0)
        ) {
          t.relT += s;
          let e = 1 - HG(0, t.relDur, t.relT);
          (t.off.copy(t.rel).multiplyScalar(e), e === 0 && (t.relT = -1));
        } else t.off.set(0, 0);
        let v = YG.x + t.off.x * u,
          y = YG.z + t.off.y * u;
        t.shift.set(v - YG.x, y - YG.z);
        let b = YR(v, y) + (YG.y - p(YG.x, YG.z)),
          x = Math.min(Math.max(b - YG.y, -0.08 * i), TG * i);
        XG.sub(YG).applyQuaternion(t.align).add(YG);
        let S = XG.x + v - YG.x,
          C = XG.z + y - YG.z,
          w = Math.max(YR(S, C) + jG * i - XG.y, YR(v, y) + MG * i - YG.y),
          T = Math.min(w, (l * TG + (1 - l) * NG) * i),
          E = l * a,
          D = Math.min(Math.max(E * x + (1 - E) * Math.max(T, 0), T), TG * i) * c,
          O = EG * i * s;
        ((t.dyR += Math.min(Math.max(D - t.dyR, -O), O)),
          VG(t, `dy`, `dyV`, t.dyR, t.dy < T * c ? OG : DG, s),
          t.target.set(v, YG.y + t.dy + t.lift * c, y));
        let k = a * c * HG(0, 0.3, l);
        ((m = Math.max(m, (t.dy - xG * i) * k)), (h = Math.max(h, (-t.dy - bG * i) * k)));
      }
      let g = Math.min(Math.max(m > 0 && h > 0 ? (m - h) / 2 : m - h, -0.06 * i), CG * i);
      (VG(this, `bodyY`, `bodyV`, g, wG, s),
        Math.abs(this.bodyY) < 1e-5 &&
          Math.abs(this.bodyV) < 1e-4 &&
          g === 0 &&
          ((this.bodyY = 0), (this.bodyV = 0)));
      let _ = this.bodyY * c;
      _ !== 0 && ((d.position.y += _), d.updateMatrixWorld(!0));
      for (let e of this.legs) this.solve(e);
      return ((this.active = !0), !0);
    }
    restore() {
      let e = !1;
      for (let t of this.saved)
        (t.set && t.bone.quaternion.equals(t.wrote) && (t.bone.quaternion.copy(t.read), (e = !0)),
          (t.set = !1));
      if (e) for (let e of this.legs) e.thigh.updateMatrixWorld(!0);
    }
    shiftOf(e) {
      return this.active ? this.legs[+(e === `R`)].shift : null;
    }
    solve(e) {
      (YG.setFromMatrixPosition(e.foot.matrixWorld),
        nK.copy(e.target),
        (nK.y = Math.min(nK.y, YG.y + SG * GG.setFromMatrixScale(e.thigh.matrixWorld).x)),
        oK.subVectors(nK, YG));
      let t = 2 * Math.acos(Math.min(Math.abs(e.align.w), 1));
      if (((e.act = oK.lengthSq() > BG * BG || t > zG), !e.act)) {
        e.err = 0;
        return;
      }
      let n = GG.setFromMatrixScale(e.thigh.matrixWorld).x;
      ($G.setFromMatrixPosition(e.thigh.matrixWorld),
        eK.setFromMatrixPosition(e.knee.matrixWorld),
        tK.setFromMatrixPosition(e.shin.matrixWorld),
        TK(e.thigh.parent, fK),
        TK(e.thigh, pK),
        TK(e.knee, mK),
        TK(e.shin, hK),
        TK(e.foot, gK));
      let r = e.lm * n,
        i = e.lf * n,
        a = e.lt * n;
      rK.copy(tK).addScaledVector(oK, fG * this.full);
      let o = !1;
      if (oK.y > 0) {
        ((rK.y = tK.y + oK.y * pG * e.low),
          sK.setFromMatrixColumn(this.mesh.matrixWorld, 2).setY(0).normalize(),
          cK.subVectors(rK, nK));
        let t = cK.dot(sK),
          n = t * t - cK.lengthSq() + r * r;
        if (n >= 0) {
          let e = Math.sqrt(n),
            r = Math.abs(-t + e) < Math.abs(-t - e) ? -t + e : -t - e;
          (rK.addScaledVector(sK, r), (o = !0));
        }
      }
      (o || (rK.sub(nK), rK.lengthSq() < 1e-12 && rK.subVectors(tK, YG), rK.setLength(r).add(nK)),
        sK.subVectors(rK, $G));
      let s = sK.length();
      sK.divideScalar(Math.max(s, 1e-9));
      let c = e.dk * n,
        l = e.dm * n;
      if (s > c) {
        let e = c + (l - c) * Math.tanh((s - c) / (l - c));
        (rK.addScaledVector(sK, e - s), nK.addScaledVector(sK, e - s), (s = e));
      }
      let u = Math.min(Math.max(s, Math.abs(i - a) + 1e-4 * n), (i + a) * 0.999),
        d = cK.subVectors(eK, $G).dot(sK);
      (cK.addScaledVector(sK, -d),
        cK.lengthSq() < 1e-12 && cK.set(0, 0, -1).addScaledVector(sK, -sK.z),
        cK.normalize());
      let f = Math.min(Math.max((i * i + u * u - a * a) / (2 * i * u), -1), 1);
      (iK
        .copy($G)
        .addScaledVector(sK, i * f)
        .addScaledVector(cK, i * Math.sqrt(1 - f * f)),
        aK.copy($G).addScaledVector(sK, u),
        _K.setFromUnitVectors(lK.subVectors(eK, $G).normalize(), uK.subVectors(iK, $G).normalize()));
      let p = pK.premultiply(_K);
      (lK.subVectors(tK, eK).applyQuaternion(_K).normalize(),
        vK.setFromUnitVectors(lK, uK.subVectors(aK, iK).normalize()));
      let m = mK.premultiply(_K).premultiply(vK);
      _K.setFromUnitVectors(lK.subVectors(YG, tK).normalize(), uK.subVectors(nK, aK).normalize());
      let h = hK.premultiply(_K),
        g = gK.premultiply(e.align);
      (xK.copy(e.shin.quaternion), SK.copy(e.foot.quaternion));
      for (let t of this.saved)
        (t.bone === e.thigh ||
          t.bone === e.knee ||
          t.bone === e.shin ||
          t.bone === e.foot ||
          t.bone === e.heel ||
          t.bone === e.ball) &&
          t.read.copy(t.bone.quaternion);
      (e.thigh.quaternion.copy(yK.copy(fK).invert().multiply(p)),
        e.knee.quaternion.copy(yK.copy(p).invert().multiply(m)),
        e.shin.quaternion.copy(yK.copy(m).invert().multiply(h)),
        e.foot.quaternion.copy(yK.copy(h).invert().multiply(g)),
        e.heel && wK(e.heel, e.shin, xK),
        e.ball && wK(e.ball, e.foot, SK));
      for (let t of this.saved)
        (t.bone === e.thigh ||
          t.bone === e.knee ||
          t.bone === e.shin ||
          t.bone === e.foot ||
          t.bone === e.heel ||
          t.bone === e.ball) &&
          (t.wrote.copy(t.bone.quaternion), (t.set = !0));
      (e.thigh.updateMatrixWorld(!0), (e.err = YG.setFromMatrixPosition(e.foot.matrixWorld).distanceTo(nK)));
    }
  },
  DK = 0.98,
  OK = 0.28,
  kK = 0.68,
  AK = 0.3,
  jK = 0.2,
  MK = [0.7, 3],
  NK = 0.15,
  PK = 0.5,
  FK = 0.03,
  IK = 0.13,
  LK = 0.5,
  RK = 0.1,
  zK = 0.6;
function BK(e, t, n) {
  ((e.wetDepth = Math.max(e.wetDepth - n * 0.05, t - e.position.y)), (e.wetLine = e.position.y + e.wetDepth));
}
var VK = () => $.speed * (1 + $.runBoost / 100),
  HK = [`Graze`, `Idle2`],
  UK = (e, t, n) => {
    let r = Math.min(Math.max((n - e) / (t - e), 0), 1);
    return r * r * (3 - 2 * r);
  },
  WK = 0.08,
  GK = 0.35,
  KK = { sprint: GK, runFast: 0.5 * GK },
  qK = 0.01,
  JK = 0.22,
  YK = 0.125,
  XK = 0.1,
  ZK = 8,
  QK = 0.75,
  $K = [0, 0.15, 0.3],
  eq = 2,
  tq = { x: 0, z: 0 },
  nq = { x: 0, z: 0, a: 0 };
function rq(e, t, n, r) {
  return (
    (r.x = (YR(e + n, t) - YR(e - n, t)) / (2 * n)),
    (r.z = (YR(e, t + n) - YR(e, t - n)) / (2 * n)),
    r
  );
}
function iq(e, t, n, r, i, a, o, s, c) {
  let l = XK * i,
    u = l * s * QK,
    d = Math.max(YR(e, t), o),
    f = 0,
    p = !1;
  for (let i = 1; i <= ZK; i++) {
    let s = Math.max(YR(e + n * l * i, t + r * l * i), o),
      m = (s - d) * a;
    if (((d = s), m > u)) {
      if (((f += m), (p = !0), f > c)) break;
    } else if (p) break;
  }
  return f;
}
function aq(e, t, n, r, i) {
  let a = Math.tan(($.duckMaxSlope * Math.PI) / 180),
    o = $.duckStepUp * n,
    s = rq(e, t, YK * n, tq),
    c = Math.hypot(s.x, s.z);
  return (
    (r.a = 0),
    c <= a
      ? r
      : ((r.x = s.x / c),
        (r.z = s.z / c),
        (i || iq(e, t, -r.x, -r.z, n, -1, -1 / 0, a, o) > o) && (r.a = (9.81 * (c - a)) / (1 + c * c)),
        r)
  );
}
function oq(e, t, n, r, i, a) {
  let o = Math.tan(($.duckMaxSlope * Math.PI) / 180),
    s = $.duckStepUp * i;
  for (let c = 0; c < 2; c++) {
    let l = e.length();
    if (l < 1e-4) return;
    let u = e.x / l,
      d = e.y / l,
      f = t + u * JK * i,
      p = n + d * JK * i,
      m = rq(f, p, YK * i, tq),
      h = Math.hypot(m.x, m.z),
      g;
    if (a) {
      let e = -1 / 0;
      for (let t of $K) e = Math.max(e, YR(f + u * t * i, p + d * t * i));
      g = e > r + 0.05 * i;
    } else if (h > o && m.x * u + m.z * d > 0) {
      let e = Math.max(YR(f, p), r) - r;
      g = e > s || e + iq(f, p, m.x / h, m.z / h, i, 1, r, o, s - e) > s;
    } else g = !1;
    if (!g) return;
    if (h < 1e-4 || c === 1) {
      e.set(0, 0);
      return;
    }
    let _ = m.x / h,
      v = m.z / h,
      y = e.x * _ + e.y * v;
    if (y > 0) e.set(e.x - y * _, e.y - y * v);
    else {
      e.set(0, 0);
      return;
    }
  }
}
var sq = [
    { joint: `pelvis`, c: [0, 0.425, -0.027], r: [0.27, 0.238, 0.456], pitch: -0.036 },
    { joint: `pelvis`, c: [0, 0.329, 0.138], r: [0.179, 0.112, 0.471], pitch: 0.115 },
    { joint: `head`, c: [0, 0.839, -0.375], r: [0.097, 0.123, 0.167], pitch: -0.552 },
    { joint: `beak`, c: [0, 0.821, -0.48], r: [0.058, 0.045, 0.237], pitch: 0.423 },
    { joint: `foot_L`, c: [-0.106, 0.025, -0.122], r: [0.105, 0.025, 0.102], pitch: 0 },
    { joint: `foot_R`, c: [0.106, 0.025, -0.122], r: [0.105, 0.025, 0.102], pitch: 0 },
  ],
  cq = [
    { ja: `chest`, a: [0, 0.488, -0.409], jb: `neck_2`, b: [0, 0.659, -0.326], r: 0.098 },
    { ja: `shin_L`, a: [-0.113, 0.175, -0.008], jb: `shin_L`, b: [-0.12, 0.035, -0.03], r: 0.02 },
    { ja: `shin_R`, a: [0.113, 0.175, -0.008], jb: `shin_R`, b: [0.12, 0.035, -0.03], r: 0.021 },
  ],
  lq = new N(0, 1, 0),
  uq = [7, 4, 0],
  dq = 0.015,
  fq = 0.05,
  pq = Math.cos((20 * Math.PI) / 180),
  mq = [new N(), new N(), new N(), new N()],
  hq = new N(),
  gq = new N(),
  _q = new N(),
  vq = new N(),
  yq = new N(),
  bq = new N(),
  xq = new N(),
  Sq = new N(),
  Cq = new sn(),
  wq = new sn(),
  Tq = new sn(),
  Eq = new sn(),
  Dq = new N(),
  Oq = new on(),
  kq = new N(),
  Aq = new sn(),
  jq = new sn(),
  Mq = new N(),
  Nq = new N(),
  Pq = new N(),
  Fq = new N(),
  Iq = new N(),
  Lq = new N(),
  Rq = new N(),
  zq = new N(),
  Bq = new N(),
  Vq = new N(),
  Hq = new N(),
  Uq = new N(),
  Wq = new N(),
  Gq = 1.1,
  Kq = 1.3,
  qq = 0.02,
  Jq = 0.5,
  Yq = 1,
  Xq = 0.25,
  Zq = 1 / 0.6,
  Qq = 1 / 0.4,
  $q = 4,
  eJ = new Set([`runFast`, `sprint`]),
  tJ = class {
    constructor(e = () => Math.random()) {
      ((this.rand = e), this.reset());
    }
    reset() {
      ((this.amt = 0), (this.burst = !1), (this.hold = 0), (this.gap = null), (this.since = 1 / 0));
    }
    update(e, t, n, r, i) {
      let a = 0;
      if (r >= 1) return ((this.amt = 1), 1);
      if (r > 0) {
        let o = Math.max(i - 1 / Qq, 0.2),
          s = (e) => Math.max(e - 0.1, 0.05),
          c = (e, t) => s(e) * (1 / r - 1) * t;
        (this.gap === null && (this.gap = c(o * 0.7, 0.3 + this.rand())),
          t
            ? this.burst
              ? ((this.hold -= e),
                this.hold <= 0 &&
                  ((this.burst = !1), (this.gap = c(this.holdUsed, 0.5 + this.rand())), (this.since = 0)))
              : ((this.gap -= e),
                (this.since += e),
                (this.gap <= 0 || (n && this.since >= $q)) &&
                  ((this.burst = !0), (this.hold = this.holdUsed = o * (0.4 + 0.6 * this.rand()))))
            : this.burst &&
              ((this.burst = !1),
              (this.gap = c(this.holdUsed ?? o * 0.7, 0.5 + this.rand())),
              (this.since = 0)),
          (a = +!!this.burst));
      }
      return ((this.amt += Math.max(-2.5 * e, Math.min(Zq * e, a - this.amt))), this.amt);
    }
  },
  nJ = 0.1,
  rJ = 0.25,
  iJ = 0.15,
  aJ = 0.5,
  oJ = 40,
  sJ = new Set([`runFast`, `sprint`]),
  cJ = 0.15,
  lJ = (10 * Math.PI) / 180,
  uJ = [`L`, `R`].map((e) => ({ side: e, toeJ: `toe_${e}`, footJ: `foot_${e}`, endJ: `toe_end_${e}` })),
  dJ = { L: uJ[0], R: uJ[1] };
function fJ(e, t, n, r, i) {
  let a = (e, t) => (2 * Math.max(e, 0)) / (Math.abs(t) + r);
  if (i || (t < 0 && e <= (-t * rJ) / 2)) return a(e, t);
  let o = (t - (n * rJ) / 2) / n,
    s = (2 * (e + (t * rJ) / 2)) / n,
    c = Math.max(o + Math.sqrt(Math.max(o * o + s, 0)), 0),
    l = t - n * c;
  return c + a((-l * rJ) / 2, l);
}
var pJ = (e, t, n, r, i) => {
    let a = Dq.copy(n)
      .sub(e)
      .multiplyScalar(r * r)
      .addScaledVector(t, -2 * r);
    (t.addScaledVector(a, i), e.addScaledVector(t, i));
  },
  mJ = class {
    constructor(e, t, n) {
      ((this.wet = 0), (this.dryT = 0), (this.shakeT = -1), (this.walkedOut = !1), (this.wetGround = 0));
      let r = e.scene;
      (r.traverse((e) => {
        e.isSkinnedMesh && ((e.material = t(e.material)), (e.frustumCulled = !1), (this.skinnedMesh = e));
      }),
        (this.mesh = new ir()),
        (this.mesh.name = `duck`),
        this.mesh.add(r),
        (this.model = r));
      let i = (e) => r.getObjectByName(e);
      this.j = {};
      for (let e of [
        `pelvis`,
        `chest`,
        `neck_2`,
        `head`,
        `beak`,
        `beak_end`,
        `shin_L`,
        `foot_L`,
        `toe_L`,
        `toe_end_L`,
        `shin_R`,
        `foot_R`,
        `toe_R`,
        `toe_end_R`,
        `wing_f7_L`,
        `wing_f7_R`,
      ])
        this.j[e] = i(e);
      let a = (e) => (e && e !== r ? a(e.parent).add(e.position) : new N()),
        o = (e, t) => new N(...t).sub(a(this.j[e]));
      ((this.shadowEll = sq.map((e) => {
        let t = Math.cos(e.pitch),
          n = Math.sin(e.pitch);
        return {
          joint: this.j[e.joint],
          c: o(e.joint, e.c),
          r: e.r,
          axes: [new N(1, 0, 0), new N(0, t, -n), new N(0, n, t)],
        };
      })),
        (this.shadowCaps = cq.map((e) => ({
          ja: this.j[e.ja],
          a: o(e.ja, e.a),
          jb: this.j[e.jb],
          b: o(e.jb, e.b),
          r: e.r,
        }))));
      let s = this.skinnedMesh.geometry,
        c = this.skinnedMesh.skeleton.bones,
        l = s.attributes.position,
        u = s.attributes.skinIndex,
        d = s.attributes.skinWeight,
        f = new N();
      this.shadowWings = [];
      for (let e of [`L`, `R`]) {
        let t = i(`wing_${e}`),
          n = uq.map((t) => c.indexOf(i(`wing_f${t}_${e}`)));
        if (!t || n.includes(-1)) continue;
        let r = a(t),
          o = n.map(() => ({ d: -1, p: null }));
        for (let e = 0; e < l.count; e++) {
          let t = -1,
            i = 0;
          for (let n = 0; n < 4; n++)
            d.getComponent(e, n) > i && ((i = d.getComponent(e, n)), (t = u.getComponent(e, n)));
          let a = n.indexOf(t);
          if (i < 0.5 || a < 0) continue;
          f.fromBufferAttribute(l, e);
          let s = f.distanceTo(r);
          s > o[a].d && (o[a] = { d: s, p: f.clone() });
        }
        o.some((e) => !e.p) ||
          this.shadowWings.push({
            wing: t,
            tips: o.map((e, t) => ({ bone: c[n[t]], p: e.p.sub(a(c[n[t]])) })),
          });
      }
      ((this.animator = new oG(r, e.animations)),
        (this.feet = new EK(r, this.mesh)),
        (this.goggles = n ? new eW(r, this.skinnedMesh, this.j.head, n) : null),
        (this.up = new N(0, 1, 0)),
        (this.upVel = new N()),
        (this.wingY = [0, 0]),
        (this.wingLo = 1 / 0),
        (this.moving = !1),
        (this.u = 0),
        (this.wadeF = 1),
        (this.deep = !0),
        (this.steam = 0),
        (this.bursts = new tJ()),
        (this.wingAmt = 0),
        (this.shakeW = 0),
        (this.shallow = !1),
        (this.vel = new on()),
        (this.drift = new on()),
        (this.driftAdd = new on()),
        (this.driftDone = new on()),
        (this.hvOut = new on()),
        (this._water = { eta: 0, depth: 0, b: 0 }),
        (this._wv = { x: 0, z: 0 }),
        (this.landed = !1),
        (this.flight = null),
        (this.slipping = !1),
        (this.spaceHeld = !1),
        (this.quackHeld = !1),
        (this.voices = []),
        (this.wingL = 0),
        (this.wingR = 0),
        (this.idleT = 0),
        (this.idleNext = 6 + Math.random() * 6),
        (this.variant = null),
        (this.prevEta = null),
        (this.startle = 0),
        (this.startleCool = 0),
        (this.lookAt = new N()),
        (this.lookW = 0));
    }
    reseed() {
      ((this.idleT = 0), (this.variant = null), (this.idleNext = 6 + Math.random() * 6), this.bursts.reset());
    }
    idleState(e) {
      let t = this.animator;
      if (((this.idleT += e), this.variant)) {
        if (this.idleT < this.variant.until) return this.variant.name;
        ((this.variant = null), (this.idleT = 0), (this.idleNext = 6 + Math.random() * 8));
      }
      if (this.idleT > this.idleNext) {
        let e = HK.filter((e) => t.has(e) && e !== t.rest);
        if (e.length) {
          let n = e[Math.floor(Math.random() * e.length)];
          return ((this.variant = { name: n, until: this.idleT + t.duration(n) - BW }), n);
        }
      }
      return (Math.random() < e / 15 && this.voice(`Quack`), t.rest ?? `Idle`);
    }
    voice(e, t = !1) {
      (this.animator.call(e),
        this.voices.push({ name: e, user: t, openings: this.animator.beakOpenings[e] ?? [0] }));
    }
    get scale() {
      return $.duckScale;
    }
    get centerHeight() {
      return 0.45 * this.scale;
    }
    reset(e) {
      ((e.swimming = !1),
        (this.flight = null),
        (this.slipping = !1),
        (this.variant = null),
        (this.landed = !1),
        (this.moving = !1),
        (this.u = 0),
        (this.wadeF = 1),
        (this.deep = !0),
        (this.shallow = !1),
        (this.steam = 0),
        this.bursts.reset(),
        (this.wingAmt = 0),
        this.vel.set(0, 0),
        this.drift.set(0, 0),
        this.driftAdd.set(0, 0),
        this.driftDone.set(0, 0),
        this.hvOut.set(0, 0),
        (this.wet = 0),
        (this.dryT = 0),
        (this.shakeT = -1),
        (this.walkedOut = !1),
        (this.wetGround = 0),
        (this.wingLo = 1 / 0),
        this.animator.reset(),
        this.feet.reset());
    }
    update(e, t, n, r, i) {
      let a = this.scale,
        o = e.position,
        s = e.keys,
        c = this.animator,
        l = $.duckDrift,
        u = $.timeScale,
        d = l > 0 || this.drift.x !== 0 || this.drift.y !== 0,
        f = i(o.x, o.z, r, this._water, d ? this._wv : null);
      e.water = f;
      let p = YR(o.x, o.z),
        m = NR.seaLevel + f.eta,
        h = m - p,
        g = s.has(`ShiftLeft`) || s.has(`ShiftRight`),
        _ = s.has(`Space`),
        v = s.has(`KeyQ`);
      e.submersion > 0.3
        ? ((this.wet = 1), (this.dryT = 0), (this.walkedOut = !1), (this.wetGround = p))
        : this.wet > 0.5 &&
          this.walkedOut &&
          !e.swimming &&
          e.grounded &&
          e.submersion < 0.02 &&
          !this.flight &&
          ((this.dryT += t),
          this.dryT > 0.35 &&
            this.shakeT < 0 &&
            $.duckShake &&
            c.wingShare <= qK &&
            ((this.shakeT = 0),
            (this.wet = 0),
            c.startOverlay(`ShakeWings`, Kq),
            c.startOverlay(`ShakeBody`, Kq)));
      let y = 0;
      (this.shakeT >= 0 &&
        ((this.shakeT += t),
        this.shakeT > Gq || this.flight || e.swimming
          ? (this.shakeT = -1)
          : (y = UK(0, 0.14, this.shakeT) * (1 - UK(Gq * 0.62, Gq, this.shakeT)))),
        (e.shake = y * c.wingFree),
        (e.wingsWet = e.shake),
        (this.shakeW = y * 0.78),
        c.setOverlay(`ShakeWings`, this.shakeW),
        c.setOverlay(`ShakeBody`, y * 0.3));
      let b = t > 0 && this.prevEta !== null ? (f.eta - this.prevEta) / t : 0;
      ((this.prevEta = f.eta),
        (this.startleCool = Math.max(this.startleCool - t, 0)),
        (this.startle = Math.max(this.startle - t, 0)),
        $.duckStartle > 0 &&
          !this.flight &&
          this.startleCool === 0 &&
          h > 0.02 &&
          b > $.duckStartle &&
          (this.voice(`Squawk`), (this.startle = 0.5), (this.startleCool = 6)));
      let x = this.flight;
      !e.swimming && h > AK * a
        ? ((e.swimming = !0),
          x ||
            e.soundEvents.push({
              type: `splash`,
              x: o.x,
              y: m,
              z: o.z,
              strength: Math.min(0.3 + (0.25 * e.horizontalVelocity.length()) / a, 0.9),
            }))
        : e.swimming && h < jK * a && (e.swimming = !1);
      let S = c.oneshot.TakeOff,
        C = c.oneshot.Land;
      if (_ && !this.spaceHeld && !x && e.grounded && c.has(`TakeOff`)) {
        let t = n.lengthSq() > 0 ? new on(n.x, n.z) : new on(Math.sin(e.facing), Math.cos(e.facing)),
          r = c.gait,
          i = !e.swimming && c.state === `Gait` && c.gaitShare > 0.5 && r && sJ.has(r.family);
        ((this.flight = {
          phase: `takeoff`,
          t: i ? S.at : 0,
          dir: t.normalize(),
          touched: !1,
          g0: i ? 0 : c.gaitShare,
          run: i ? e.horizontalVelocity.length() : 0,
        }),
          i && c.setState(`TakeOff`, S.at, cJ),
          this.voice(`Squawk`));
      }
      ((this.spaceHeld = _), v && !this.quackHeld && this.voice(`Quack`, !0), (this.quackHeld = v));
      let w = e.swimming ? 1 : 1 - 0.5 * Math.min(Math.max(h / (AK * a), 0), 1),
        T = Oq.set(n.x, n.z),
        E,
        D,
        O = this.flight,
        k = 9.81 * $.duckFlyGravity;
      O && (O.phase === `air` || (O.phase === `land` && !O.touched))
        ? (T.lengthSq() === 0 && T.copy(O.dir),
          (E = O.speed),
          (D = 2.5),
          O.launch &&
            O.launch.t < nJ &&
            !O.run &&
            ((E = O.speed * Math.min(1, (O.launch.t + t) / nJ)), (D = 1 / Math.max(t, 1e-6))))
        : O && O.run && O.phase === `takeoff`
          ? ((E = 0), (D = 0))
          : O && O.phase === `takeoff` && O.g0 > 0.01 && c.gaitShare <= 0.5
            ? ((E = 0), (D = oJ))
            : O && O.handoff && O.touched && T.lengthSq() > 0
              ? ((E = Math.min((g ? VK() : $.speed) * w, e.horizontalVelocity.length())), (D = 5))
              : O
                ? ((E = 0), (D = O.phase === `takeoff` ? 8 : 5))
                : ((E = e.swimming ? $.swimSpeed * (g ? $.swimSprint : 1) : (g ? VK() : $.speed) * w),
                  (D = e.swimming ? 2.5 : e.grounded ? 10 : 3));
      let A = e.horizontalVelocity,
        j = O && (O.phase === `air` || (O.phase === `land` && !O.touched)),
        ee = n.lengthSq() < 1e-6,
        M = !j && e.grounded && !e.swimming ? aq(o.x, o.z, a, nq, this.slipping || ee).a : 0;
      ((this.slipping = M > 0),
        M > 0 && (D = Math.min(D, eq)),
        d &&
          ((A.x !== this.hvOut.x || A.y !== this.hvOut.y) && (this.drift.set(0, 0), this.driftAdd.set(0, 0)),
          A.sub(this.driftAdd)));
      let te = A.length();
      if (
        ((A.x += (T.x * E - A.x) * Math.min(D * t, 1)),
        (A.y += (T.y * E - A.y) * Math.min(D * t, 1)),
        (this.wadeF += ((O || e.swimming ? 1 : w) - this.wadeF) * Math.min(D * t, 1)),
        $.duckAccel > 0 && !O && e.grounded && !e.swimming)
      ) {
        let e = A.length(),
          n = te + $.duckAccel * a * t;
        e > n && A.multiplyScalar(n / e);
      }
      if (M > 0) {
        let e = A.x * nq.x + A.y * nq.z;
        (e > 0 && A.set(A.x - e * nq.x, A.y - e * nq.z), (A.x -= nq.x * M * t), (A.y -= nq.z * M * t));
      }
      let ne = 0,
        re = 0;
      if (d) {
        let n = t * u,
          r = l > 0 && e.swimming && !this.flight && this.deep,
          i = r ? UK($.duckFloat, $.duckFloat + IK, (NR.seaLevel - p) / a) : 0,
          o = 0,
          s = 0;
        if (i > 0) {
          ((o = l * i * this._wv.x), (s = l * i * this._wv.z));
          let e = Math.hypot(o, s);
          e > zK && ((o *= zK / e), (s *= zK / e));
        }
        let c = n > 0 ? 1 - Math.exp(-n / (i > 0 ? LK : RK)) : 0;
        ((this.drift.x += (o - this.drift.x) * c),
          (this.drift.y += (s - this.drift.y) * c),
          !r && Math.hypot(this.drift.x, this.drift.y) < 1e-4 && this.drift.set(0, 0),
          this.driftAdd.set(this.drift.x * u, this.drift.y * u),
          A.add(this.driftAdd),
          (ne = A.x),
          (re = A.y));
      }
      if ((oq(A, o.x, o.z, o.y, a, j), d && (A.x !== ne || A.y !== re))) {
        let e = ne - A.x,
          t = re - A.y,
          n = Math.hypot(e, t),
          r = Math.min(Math.max((this.driftAdd.x * e + this.driftAdd.y * t) / n, 0), n);
        ((this.driftAdd.x -= (e / n) * r),
          (this.driftAdd.y -= (t / n) * r),
          u > 0 && this.drift.set(this.driftAdd.x / u, this.driftAdd.y / u),
          A.x === 0 && A.y === 0 && (this.drift.set(0, 0), this.driftAdd.set(0, 0)));
      }
      let ie = o.x,
        ae = o.z;
      ((o.x += A.x * t), (o.z += A.y * t));
      let oe = o.x,
        se = o.z,
        ce = NR.L / 2 - OK * a - 0.05;
      ((o.x = Math.min(Math.max(o.x, -ce), ce)),
        (o.z = Math.min(Math.max(o.z, -ce), ce)),
        t > 0 ? this.vel.set((o.x - ie) / t, (o.z - ae) / t) : this.vel.copy(A),
        this.driftDone.copy(this.driftAdd),
        d && (o.x !== oe && (this.driftDone.x = 0), o.z !== se && (this.driftDone.y = 0)),
        e.driftStep.set(this.driftDone.x * t, this.driftDone.y * t));
      let le = YR(o.x, o.z),
        ue = NR.seaLevel + i(o.x, o.z, r).eta - $.duckFloat * a,
        de = e.swimming ? Math.max(ue, le) : le;
      if (O) {
        if (((O.t += t), O.phase === `takeoff` && O.t >= S.at)) {
          let r = nJ,
            i = $.duckFlyHeight * a,
            s = (k * r) / 2,
            c = s + Math.sqrt(s * s + 2 * k * i),
            l = c - k * r,
            u = r + fJ((l * r) / 2, l, k, iJ * a, !1);
          ((O.speed = ($.duckFlyDistance * a) / (u - r / 2)),
            (O.launch = { t: 0, V: c }),
            (e.velocity.y = 0),
            e.swimming && e.soundEvents.push({ type: `splash`, x: o.x, y: m, z: o.z, strength: 0.5 }));
          let f = new on(n.x, n.z);
          (f.lengthSq() > 0 && O.dir.copy(f.normalize()),
            O.run
              ? A.copy(O.dir).multiplyScalar(O.run)
              : A.copy(O.dir).multiplyScalar(O.speed * Math.min(1, t / r)),
            d && A.add(this.driftAdd),
            (e.grounded = !1),
            (O.phase = `air`),
            (O.air = 0));
        }
        if (O.phase === `air` || (O.phase === `land` && !O.touched)) {
          O.air = (O.air ?? 0) + t;
          let n = e.velocity.y,
            s = iJ * a,
            l = (e) => fJ(e, n, k, s, O.flare),
            u = l(o.y - de),
            d = de,
            f = e.swimming;
          for (let e = 0; e < 2; e++) {
            let e = o.x + A.x * Math.min(u, 3),
              t = o.z + A.y * Math.min(u, 3),
              n = YR(e, t),
              s = NR.seaLevel + i(e, t, r).eta;
            ((f = s - n > AK * a), (d = f ? Math.max(n, s - $.duckFloat * a) : n), (u = l(o.y - d)));
          }
          O.launch &&
            O.launch.t < nJ &&
            ((e.velocity.y += (O.launch.V * Math.min(t, nJ - O.launch.t)) / nJ), (O.launch.t += t));
          let p = o.y - d;
          if (
            (O.flare && p > Math.max(-e.velocity.y, s) * rJ && (O.flare = !1),
            e.velocity.y < 0 && !(O.launch && O.launch.t < nJ) && (O.flare || p <= (-e.velocity.y * rJ) / 2))
          ) {
            O.flare = !0;
            let n = e.velocity.y;
            e.velocity.y = Math.min(n + Math.max(0, (n * n - s * s) / (2 * Math.max(p, 1e-4))) * t, -s);
          } else e.velocity.y -= k * t;
          ((o.y += e.velocity.y * t),
            O.phase === `air` &&
              O.air > S.len - S.at &&
              (u <= C.at || O.air > 4) &&
              ((O.phase = `land`), c.setState(`Land`, Math.max(C.at - u, 0))),
            O.phase === `land` &&
              !O.handoff &&
              !f &&
              c.landTake !== null &&
              c.has(`Gait`) &&
              u <= c.landTake &&
              A.length() > aJ * a &&
              ((O.handoff = !0), c.setState(VW, u)),
            o.y <= de &&
              (e.grounded ||
                e.soundEvents.push({
                  type: `land`,
                  x: o.x,
                  y: o.y,
                  z: o.z,
                  water: e.swimming,
                  speed: -e.velocity.y,
                }),
              (o.y = de),
              (e.velocity.y = 0),
              (e.grounded = !0),
              O.phase === `land` &&
                !O.touched &&
                !O.handoff &&
                ((this.landed = !0),
                e.swimming || (A.set(0, 0), this.drift.set(0, 0), this.driftAdd.set(0, 0))),
              O.phase === `land` && (O.touched = !0)));
        }
        O.phase === `land` &&
          O.touched &&
          c.time(`Land`) >= c.duration(`Land`) - 0.08 &&
          (this.flight = null);
      }
      if (!O || O.phase === `takeoff` || O.touched) {
        if (!e.grounded) {
          ((e.velocity.y -= 9.81 * t), (o.y += e.velocity.y * t));
          let n =
              A.lengthSq() > 1e-6 ? A.clone().normalize() : new on(Math.sin(e.facing), Math.cos(e.facing)),
            r = de;
          for (let e of [0.5, 1, 1.5]) r = Math.min(r, YR(o.x + n.x * e * a, o.z + n.y * e * a));
          (!this.flight &&
            !e.swimming &&
            $.duckGlideHeight > 0 &&
            o.y - r > $.duckGlideHeight * a &&
            e.velocity.y < -0.3 &&
            ((this.flight = {
              phase: `air`,
              t: S.len,
              air: S.len - S.at,
              dir: n,
              speed: Math.max(A.length(), 1.2 * a),
              touched: !1,
            }),
            (e.velocity.y *= 0.5)),
            o.y <= de &&
              (e.velocity.y < -1.5 * a &&
                e.soundEvents.push({
                  type: `land`,
                  x: o.x,
                  y: o.y,
                  z: o.z,
                  water: e.swimming,
                  speed: -e.velocity.y,
                }),
              (o.y = de),
              (e.velocity.y = 0),
              (e.grounded = !0)));
        } else if (e.swimming && de === ue) {
          let n = o.y;
          ((o.y += (ue - o.y) * Math.min(14 * t, 1)), (e.velocity.y = t > 0 ? (o.y - n) / t : 0));
        } else o.y > de + 0.05 * a ? (e.grounded = !1) : ((o.y = de), (e.velocity.y = 0));
      }
      (o.y < le && (o.y = le), (e.submersion = Math.min(Math.max((m - o.y) / (DK * a), 0), 1)));
      let fe = e.relVelocity.copy(A);
      if ((d && fe.sub(this.driftAdd), this.hvOut.copy(A), fe.length() > 0.02 * a)) {
        let n = Math.atan2(fe.x, fe.y) - e.facing;
        ((n = Math.atan2(Math.sin(n), Math.cos(n))), (e.facing += n * Math.min((e.swimming ? 5 : 9) * t, 1)));
      }
      let pe = 0.25 * a,
        me = kq.set(0, 0, 0),
        he =
          this.flight &&
          !(this.flight.phase === `land` && this.flight.touched) &&
          this.flight.phase !== `takeoff`;
      if (he && this.flight.phase === `air`)
        me.set(Math.sin(lJ) * Math.sin(e.facing), Math.cos(lJ), Math.sin(lJ) * Math.cos(e.facing));
      else if (he) me.set(0, 1, 0);
      else if (e.swimming && !(this.shallow && $.duckFootIK && o.y <= le + 0.01 * a)) {
        let e = (i(o.x + pe, o.z, r).eta - i(o.x - pe, o.z, r).eta) / (2 * pe),
          t = (i(o.x, o.z + pe, r).eta - i(o.x, o.z - pe, r).eta) / (2 * pe);
        me.set(-e * $.duckTilt, 1, -t * $.duckTilt);
      } else {
        let e = (YR(o.x + pe, o.z) - YR(o.x - pe, o.z)) / (2 * pe),
          t = (YR(o.x, o.z + pe) - YR(o.x, o.z - pe)) / (2 * pe);
        me.set(-e * 0.35, 1, -t * 0.35);
      }
      (me.normalize(), pJ(this.up, this.upVel, me, e.swimming ? 5 : 9, Math.min(t, 1 / 30)));
      let ge = this.vel.length();
      if (
        (d &&
          (this.driftAdd.x !== 0 || this.driftAdd.y !== 0) &&
          (ge = Math.min(
            Math.hypot(this.vel.x - this.driftDone.x, this.vel.y - this.driftDone.y),
            fe.length(),
          )),
        this.slipping)
      ) {
        let e = Math.hypot(n.x, n.z);
        ge = e > 1e-6 ? Math.max(0, (this.vel.x * n.x + this.vel.y * n.z) / e) : 0;
      }
      this.u = ge / a;
      let _e = 0.05 * a,
        ve = 0.03 * a;
      ((this.moving = this.moving ? ge > ve : ge > _e),
        this.moving && e.submersion <= 0.3 && le > this.wetGround + qq * a && (this.walkedOut = !0));
      let ye = c.footY,
        be = Math.min(ye.Swim ?? 0, ye.SwimIdle ?? 0, ye.blend ?? 0);
      if (e.swimming && !this.flight && be < 0) {
        let t = Math.sin(e.facing) * NK * a,
          n = Math.cos(e.facing) * NK * a,
          r = Math.max(
            le,
            YR(o.x + t, o.z + n),
            YR(o.x - t, o.z - n),
            YR(o.x + (this.vel.x - this.driftDone.x) * PK, o.z + (this.vel.y - this.driftDone.y) * PK),
          ),
          i = NR.seaLevel - $.duckFloat * a;
        this.deep = be - (r - i) / a >= (this.deep ? 0 : FK);
      } else this.deep = !0;
      this.shallow = e.swimming && !this.flight && !this.deep;
      let xe,
        Se = this.flight;
      ((xe = Se
        ? Se.phase === `land`
          ? Se.handoff
            ? c.has(`Gait`)
              ? VW
              : `Walk`
            : `Land`
          : Se.phase === `takeoff` || Se.t < S.len
            ? `TakeOff`
            : e.velocity.y > 0.2 * a
              ? `Fly`
              : `Glide`
        : e.swimming && this.deep
          ? this.moving
            ? `Swim`
            : `SwimIdle`
          : e.swimming && !this.moving
            ? (c.rest ?? `Idle`)
            : this.moving
              ? c.has(`Gait`)
                ? VW
                : `Walk`
              : this.slipping
                ? (c.rest ?? `Idle`)
                : this.idleState(t)),
        ((xe !== c.rest && !HK.includes(xe)) || this.slipping) && ((this.idleT = 0), (this.variant = null)),
        xe !== `Land` && c.setState(xe));
      let Ce = c.swimRange ?? MK;
      c.setRate(`Swim`, Math.min(Math.max(this.u / (c.swimSpeed ?? $.swimStride), Ce[0]), Ce[1]));
      let we = 0,
        Te = 0;
      if (e.swimming && !this.flight) {
        let t = Math.acos(Math.min(this.up.y / this.up.length(), 1)) + 0.12 * this.upVel.length(),
          n = UK($.duckWingTilt * 0.5, $.duckWingTilt, t) * $.duckWingBalance,
          r = Math.max(
            -1,
            Math.min(1, (this.up.x * Math.cos(e.facing) - this.up.z * Math.sin(e.facing)) / 0.12),
          );
        ((we = n * (1 + 0.6 * r)), (Te = n * (1 - 0.6 * r)));
      }
      this.startle > 0 &&
        !this.flight &&
        c.wingShare <= qK &&
        ((we = Math.max(we, 0.85)), (Te = Math.max(Te, 0.85)));
      let Ee = 0;
      if (e.swimming && !this.flight && this.deep && g && this.moving && c.swimRange && c.swimSpeed) {
        let e = c.swimRange[1] * c.swimSpeed;
        Ee = Jq * UK(e, 1.25 * e, this.u);
      }
      {
        let n = c.gait,
          r = !this.flight && !e.swimming && c.state === `Gait` && n && c.gaitShare > 0.5 && eJ.has(n.family),
          i = $.duckWingSlope,
          s = e.horizontalVelocity.length(),
          l = !1;
        if (r && i > 0 && s > 0.3 * a) {
          let t = 0.4 * a,
            n = (e.horizontalVelocity.x / s) * t,
            r = (e.horizontalVelocity.y / s) * t;
          l =
            (Math.atan(Math.abs(YR(o.x + n, o.z + r) - YR(o.x - n, o.z - r)) / (2 * t)) * 180) / Math.PI >= i;
        }
        ((this.wingAmt = this.bursts.update(t, r || Ee > 0, l, $.duckWingShare / 100, $.duckWingMax)),
          (c.wingAmt = this.wingAmt),
          (Ee *= this.wingAmt));
      }
      (Ee > 0 && this.steam === 0 && c.startOverlay(`ShakeWings`, Yq),
        (this.steam += (Ee - this.steam) * Math.min(t * (Ee > this.steam ? 4 : 2), 1)),
        Ee === 0 && this.steam < 0.001 && (this.steam = 0),
        this.steam > 0 &&
          (c.setOverlay(`ShakeWings`, Math.max(this.shakeW, this.steam)),
          (e.wingsWet = Math.max(e.wingsWet, this.steam * Xq))),
        (this.wingL += (we - this.wingL) * Math.min(t * (we > this.wingL ? 6 : 1.5), 1)),
        (this.wingR += (Te - this.wingR) * Math.min(t * (Te > this.wingR ? 6 : 1.5), 1)),
        c.setOverlay(`WingsL`, Math.min(this.wingL, 1)),
        c.setOverlay(`WingsR`, Math.min(this.wingR, 1)));
      let De = !this.flight && !e.swimming && this.wadeF < 1 ? this.u / Math.max(this.wadeF, 0.5) : this.u,
        Oe = c.gait?.families;
      (this.shallow && !g && Oe && Oe.length > 1 && (De = Math.min(De, 0.98 * Oe[1].down)),
        c.update(t, this.u, De),
        BK(e, m, t),
        this.sync(e),
        this.footprints(e));
      {
        let n = this.flight,
          r = c.gait,
          i = !e.swimming || (this.shallow && o.y <= YR(o.x, o.z) + 0.01 * a);
        e.afloat = !i;
        let s = e.grounded && i && !(n && n.phase !== `takeoff` && !n.touched),
          l = c.state === `Gait` && r && r.capped && c.legShare > 0.5;
        this.feet.update(
          t,
          $.duckFootIK,
          s,
          !this.slipping && !l,
          a,
          c.lift * a,
          !this.moving && !this.slipping,
        );
        for (let t of e.footEvents) {
          let e = this.feet.shiftOf(t.side);
          e && ((t.x += e.x), (t.z += e.y));
        }
        if (this.feet.landings.length)
          for (let t of this.feet.landings)
            this.touch(e, dJ[t.side], !e.swimming && e.submersion < 0.25, -1, 0, !0);
      }
      (this.look(e, t), this.sounds(e), this.goggles?.update(t, e));
    }
    look(e, t) {
      let n = e.swimming && !this.flight && e.lookTarget && $.duckLook > 0;
      n &&
        (this.lookW < 0.01
          ? this.lookAt.copy(e.lookTarget)
          : this.lookAt.lerp(e.lookTarget, 1 - Math.exp(-t * 4)));
      let r = this.j.head,
        i = this.j.beak_end;
      (r.getWorldPosition(bq), i.getWorldPosition(xq));
      let a = xq.sub(bq).normalize(),
        o = Sq.copy(this.lookAt).sub(bq),
        s = Math.hypot(o.x, o.z),
        c = Math.abs(Math.atan2(a.x * o.z - a.z * o.x, a.x * o.x + a.z * o.z));
      o.normalize();
      let l = n && (c < (80 * Math.PI) / 180 || s < 0.8 * this.scale);
      if (((this.lookW += ((l ? $.duckLook : 0) - this.lookW) * (1 - Math.exp(-t * 2.5))), this.lookW < 0.01))
        return;
      let u = Math.acos(Math.min(Math.max(a.dot(o), -1), 1));
      Cq.identity().slerp(wq.setFromUnitVectors(a, o), u > 0 ? Math.min(1, (75 * Math.PI) / 180 / u) : 1);
      for (let [e, t] of [
        [this.j.neck_2, 0.4],
        [r, 0.6],
      ])
        (wq.identity().slerp(Cq, t * this.lookW),
          e.getWorldQuaternion(Tq),
          e.parent.getWorldQuaternion(Eq),
          e.quaternion.copy(Eq.invert().multiply(wq.multiply(Tq))),
          e.updateMatrixWorld(!0));
    }
    sync(e) {
      let t = this.scale,
        n = e.position,
        r = this.mesh;
      (r.position.copy(n), (r.position.y += this.animator.lift * t), r.scale.setScalar(t));
      let i = Aq.setFromAxisAngle(lq, e.facing + Math.PI),
        a = jq.setFromUnitVectors(lq, Mq.copy(this.up).normalize());
      (r.quaternion.copy(a).multiply(i), r.updateMatrixWorld(!0));
      let o = OK * t;
      ((e.radius = o), e.capsule.set(n.x, n.z, n.y + o, n.y + Math.max(kK * t - o, o)));
    }
    shadowShape(e) {
      let t = this.scale,
        n = Lq,
        r = 0,
        i = !0,
        a = (e, t) => {
          ((i &&= (n.copy(e), !1)), (r = Math.max(r, n.distanceTo(e) + t)));
        };
      for (let n = 0; n < this.shadowEll.length; n++) {
        let r = this.shadowEll[n],
          i = r.joint.matrixWorld,
          o = Nq.copy(r.c).applyMatrix4(i);
        e.duckEll[4 * n].value.set(o.x, o.y, o.z, 0);
        for (let a = 0; a < r.axes.length; a++) {
          let o = Iq.copy(r.axes[a]).transformDirection(i);
          e.duckEll[4 * n + a + 1].value.set(o.x, o.y, o.z, r.r[a] * t);
        }
        a(o, Math.max(r.r[0], r.r[1], r.r[2]) * t);
      }
      for (let n = 0; n < this.shadowCaps.length; n++) {
        let r = this.shadowCaps[n],
          i = Pq.copy(r.a).applyMatrix4(r.ja.matrixWorld),
          o = Fq.copy(r.b).applyMatrix4(r.jb.matrixWorld);
        (e.duckCaps[2 * n].value.set(i.x, i.y, i.z, r.r * t),
          e.duckCaps[2 * n + 1].value.set(o.x, o.y, o.z, 0),
          a(i, r.r * t),
          a(o, r.r * t));
      }
      for (let n = 0; n < this.shadowWings.length; n++) {
        let r = this.shadowWings[n],
          i = mq;
        i[0].setFromMatrixPosition(r.wing.matrixWorld);
        for (let e = 0; e < 3; e++) i[e + 1].copy(r.tips[e].p).applyMatrix4(r.tips[e].bone.matrixWorld);
        let o = +(_q.subVectors(i[1], i[0]).normalize().dot(vq.subVectors(i[3], i[0]).normalize()) < pq),
          s = (o ? dq : fq) * t,
          c = hq.set(0, 0, 0),
          l = gq.set(0, 0, 0);
        for (let e = 0; e < 4; e++) {
          let t = i[e],
            n = i[(e + 1) % 4];
          ((c.x += (t.y - n.y) * (t.z + n.z)),
            (c.y += (t.z - n.z) * (t.x + n.x)),
            (c.z += (t.x - n.x) * (t.y + n.y)),
            l.addScaledVector(t, 0.25));
        }
        let u = _q.subVectors(i[1], i[0]);
        (c.lengthSq() < 1e-12 && c.crossVectors(u, lq),
          c.lengthSq() < 1e-12 && c.set(1, 0, 0),
          c.normalize());
        for (let e = 0; e < 4; e++) i[e].addScaledVector(c, -yq.subVectors(i[e], l).dot(c));
        let d = u.subVectors(i[1], i[0]).length();
        u.divideScalar(Math.max(d, 1e-6));
        let f = vq.crossVectors(c, u),
          p = yq.subVectors(i[3], i[0]).dot(u),
          m = yq.dot(f),
          h = m < 0 ? -1 : 1;
        f.multiplyScalar(h);
        let g = yq.subVectors(i[2], i[0]).dot(u),
          _ = yq.dot(f);
        (e.duckWing[4 * n].value.set(i[0].x, i[0].y, i[0].z, d),
          e.duckWing[4 * n + 1].value.set(u.x, u.y, u.z, g),
          e.duckWing[4 * n + 2].value.set(f.x, f.y, f.z, _),
          e.duckWing[4 * n + 3].value.set(p, m * h, s, o));
        for (let e = 0; e < 4; e++) a(i[e], s);
      }
      e.duckBound.value.set(n.x, n.y, n.z, r);
    }
    footprints(e) {
      let t = !e.swimming && e.submersion < 0.25,
        n = this.animator;
      if (!this.slipping)
        for (let r = 0; r < n.eventCount; r++) {
          let i = n.events[r];
          i.type === `down`
            ? this.touch(e, dJ[i.side], t, i.lag, i.run, !0)
            : i.type === `up` && this.lift(e, dJ[i.side], i.run);
        }
      if (this.landed) {
        for (let n of uJ) this.touch(e, n, t, -1, 0, !1);
        this.landed = !1;
      }
    }
    touch(e, { side: t, toeJ: n, footJ: r, endJ: i }, a, o, s, c) {
      let l = this.scale,
        u = this.j[n].getWorldPosition(Rq);
      if (!(u.y - YR(u.x, u.z) >= WK * l)) {
        if (a) {
          let n,
            a,
            s = 0,
            c = 0;
          o >= 0 && this.animator.touchdownFoot(t, Bq, Vq)
            ? ((n = this.model.localToWorld(Bq)),
              (a = this.model.localToWorld(Vq)),
              (s = this.vel.x * o),
              (c = this.vel.y * o))
            : ((n = this.j[r].getWorldPosition(Bq)), (a = this.j[i].getWorldPosition(Vq)));
          let u = a.x - n.x,
            d = a.z - n.z,
            f = Math.hypot(u, d);
          f > 1e-4 &&
            e.footEvents.push({
              x: n.x - s,
              z: n.z - c,
              dx: u / f,
              dz: d / f,
              size: 0.2 * l,
              side: t,
              lag: o,
            });
        }
        c &&
          (!e.swimming || this.shallow) &&
          e.soundEvents.push({ type: `step`, x: u.x, y: u.y, z: u.z, run: s });
      }
    }
    lift(e, { toeJ: t }, n) {
      let r = this.scale,
        i = this.j[t].getWorldPosition(Rq);
      if (i.y - YR(i.x, i.z) >= WK * r || (e.swimming && !this.shallow)) return;
      let a = e.relVelocity,
        o = a.length(),
        s = o > 0.05 ? a.x / o : Math.sin(e.facing),
        c = o > 0.05 ? a.y / o : Math.cos(e.facing);
      e.soundEvents.push({ type: `lift`, x: i.x, y: i.y, z: i.z, run: n, dx: s, dz: c });
    }
    sounds(e) {
      let t = this.mesh,
        n = this.animator,
        r = e.position;
      for (let t = 0; t < n.eventCount; t++) {
        let i = n.events[t];
        if (i.type === `paddle` && e.swimming && !this.flight) {
          let t = this.j[dJ[i.side].toeJ].getWorldPosition(Rq);
          e.soundEvents.push({ type: `paddle`, x: t.x, y: t.y, z: t.z, speed: this.u });
        } else
          i.type === `flap` &&
            n.wingAmt >= 0.25 &&
            e.soundEvents.push({
              type: `flap`,
              x: r.x,
              y: r.y + 0.5 * this.scale,
              z: r.z,
              strength: (Object.hasOwn(KK, i.kind) ? KK[i.kind] : GK) * n.wingAmt,
              beat: !0,
              kind: i.kind,
              wet: e.wingsWet > 0.05,
            });
      }
      let i = this.j.wing_f7_L,
        a = this.j.wing_f7_R;
      if (!i || !a) return;
      let o = (t.worldToLocal(i.getWorldPosition(zq)).y + t.worldToLocal(a.getWorldPosition(zq)).y) / 2,
        [s, c] = this.wingY;
      (s > o &&
        s >= c &&
        s - this.wingLo > 0.12 &&
        (n.wingShare <= 0.5 &&
          e.soundEvents.push({
            type: `flap`,
            x: r.x,
            y: r.y + 0.5 * this.scale,
            z: r.z,
            strength: Math.min((s - this.wingLo) / 0.5, 1),
            wet: e.wingsWet > 0.05,
          }),
        (this.wingLo = s)),
        (this.wingLo = Math.min(this.wingLo, o)),
        (this.wingY[1] = s),
        (this.wingY[0] = o));
    }
  },
  hJ = class {
    constructor(e, t, n, r) {
      ((this.swellCPU = n),
        (this.U = r),
        (this.body = new mJ(e, t.duckMaterial, t.goggles)),
        (this.mesh = new ir()),
        (this.mesh.name = `character`),
        this.mesh.add(this.body.mesh),
        (this.position = new N(0.5, 0, 2)),
        (this.position.y = YR(this.position.x, this.position.z)),
        (this.velocity = new N()),
        (this.horizontalVelocity = new on()),
        (this.relVelocity = new on()),
        (this.driftStep = new on()),
        (this.capsule = new En()),
        (this.radius = OK),
        (this.facing = 0),
        (this.grounded = !0),
        (this.swimming = !1),
        (this.afloat = !1),
        (this.submersion = 0),
        (this.wetLine = -100),
        (this.wetDepth = -100),
        (this.water = { eta: 0, depth: 0 }),
        (this.footEvents = []),
        (this.soundEvents = []),
        (this.shake = 0),
        (this.wingsWet = 0),
        (this.voiceEvents = []),
        (this.lookTarget = null),
        (this.keys = new Set()),
        (this.stick = { x: 0, y: 0, active: !1 }));
      let i = (e) => e.code;
      (window.addEventListener(`keydown`, (e) => {
        e.target instanceof HTMLInputElement ||
          (this.keys.add(i(e)), e.code === `Space` && e.preventDefault());
      }),
        window.addEventListener(`keyup`, (e) => this.keys.delete(i(e))),
        window.addEventListener(`blur`, () => this.keys.clear()),
        this.body.reset(this),
        this.body.sync(this),
        this.U && this.body.shadowShape(this.U, this));
    }
    reseed() {
      this.body.reseed();
    }
    get centerHeight() {
      return this.body.centerHeight;
    }
    get animator() {
      return this.body.animator;
    }
    get goggles() {
      return this.body.goggles;
    }
    gaitInfo() {
      let e = this.animator,
        t = $.duckScale,
        n = e.gait;
      return n && e.gaitShare > 0.5
        ? `${n.describe(t)}${Math.abs(t - 1) > 1e-6 ? ` · u ${n.u.toFixed(2)} m/s at scale 1` : ``}`
        : e.state === `Swim`
          ? `swim · ${(this.body.u * t).toFixed(2)} m/s · Swim ${e.actions.Swim.rate.toFixed(2)}×${e.swimSpeed === null ? ` (swimStride fallback)` : ``}`
          : e.state === `Gait`
            ? `gait`
            : e.state.toLowerCase();
    }
    runInfo() {
      let e = this.animator.gait,
        t = $.duckScale,
        n = VK();
      if (!e) return `run (Shift): ${n.toFixed(2)} m/s (no gait extras)`;
      let r = e.families,
        i = (e) => {
          let t = 0;
          for (; t < r.length - 1 && e > r[t].hi;) t++;
          return r[t].name;
        },
        a = r
          .map((e, n) =>
            n === 0 ? `${e.name} <${(e.up * t).toFixed(2)}` : `${e.name} >${(r[n - 1].up * t).toFixed(2)}`,
          )
          .join(`, `),
        o = r[r.length - 1].v * 2 * t,
        s =
          Math.abs(t - 1) > 1e-6
            ? ` (scale ${t}: ladder × ${t}; W ${$.speed.toFixed(2)} m/s → ${i($.speed / t)})`
            : ``,
        c = n > o ? ` · capped above ${o.toFixed(2)} m/s: feet slide` : ``;
      return `run (Shift): ${n.toFixed(2)} m/s → ${i(n / t)} · ${a} m/s${s}${c}`;
    }
    update(e, t, n) {
      (!Number.isFinite(e) || e < 0) && (e = 0);
      let r = this.keys,
        i = this.stick,
        a = i.active
          ? -i.y
          : (r.has(`KeyW`) || r.has(`ArrowUp`) ? 1 : 0) - (r.has(`KeyS`) || r.has(`ArrowDown`) ? 1 : 0),
        o = i.active
          ? i.x
          : (r.has(`KeyD`) || r.has(`ArrowRight`) ? 1 : 0) - (r.has(`KeyA`) || r.has(`ArrowLeft`) ? 1 : 0),
        s = Hq;
      (t.getWorldDirection(s), (s.y = 0), s.normalize());
      let c = Uq.set(-s.z, 0, s.x),
        l = Wq.set(0, 0, 0).addScaledVector(s, a).addScaledVector(c, o);
      ((i.active ? l.lengthSq() > 1 : l.lengthSq() > 0) && l.normalize(),
        (this.footEvents.length = 0),
        (this.soundEvents.length = 0),
        (this.body.voices.length = 0),
        this.body.update(this, e, l, n, this.swellCPU),
        (this.voiceEvents = this.body.voices),
        this.U && this.body.shadowShape(this.U, this));
    }
  },
  gJ = {
    N: 256,
    g: 9.81,
    dry: 1e-4,
    epsU: 0.015,
    spongeNorth: 20,
    spongeSide: 10,
    spongeRate: 2.2,
    brkSpan: 0.23,
    brkTau: 0.7,
    maxDepth: 6.5,
    dtMax: 0.01,
    maxSubsteps: 4,
  },
  _J = [
    [1, 0, 0.62, 0],
    [0.86, -7.5, 0.48, 1.7],
    [1.17, 6.5, 0.45, 3.9],
    [0.72, -14, 0.3, 5.1],
  ],
  vJ = 0.34;
