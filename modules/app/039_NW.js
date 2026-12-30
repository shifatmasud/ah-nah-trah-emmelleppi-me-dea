// bytes 1175935-1198507 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
var NW = class {
  constructor(e, t = {}) {
    this.warnings = [];
    let n = [];
    for (let t of Array.isArray(e) ? e : [])
      FW(t)
        ? n.push(t)
        : this.warnings.push(
            `duckGait: ground entry ${DW(t && t.name)} ignored (not from readGaits or invalid)`,
          );
    if (!n.length) throw Error(`GaitController: no valid ground gait (readGaits( clips ).ground is empty)`);
    let r = n.map((e) => {
        let t = xW(e.contacts.L[0]);
        return {
          name: e.name,
          kind: e.kind,
          family: e.family,
          period: e.period,
          stride: e.stride,
          speed: e.speed,
          shift: t,
          td: [0, bW(e.contacts.R[0] - t)],
          lo: [bW(e.contacts.L[1] - t), bW(e.contacts.R[1] - t)],
          wing: Float64Array.from(e.wingbeat, (e) => bW(e - t)),
          run: fW(dW, e.kind) ?? 0,
          fam: -1,
        };
      }),
      i = (e, t) =>
        EW(e.td[1], t.td[1]) <= 0.01 && EW(e.lo[0], t.lo[0]) <= 0.01 && EW(e.lo[1], t.lo[1]) <= 0.01,
      a = [];
    for (let e of r) {
      let t = a.find((t) => (e.family === null ? t.key === null && i(t.members[0], e) : t.key === e.family));
      (t
        ? e.family !== null &&
          !i(t.members[0], e) &&
          this.warnings.push(
            `duckGait: family ${e.family}: ${e.name} has other contacts than ${t.members[0].name} (blended feet will scrub)`,
          )
        : a.push((t = { key: e.family, members: [] })),
        t.members.push(e));
    }
    for (let e of a)
      (e.members.sort((e, t) => e.speed - t.speed),
        (e.members = e.members.filter((e, t, n) => {
          let r = t > 0 && e.speed - n[t - 1].speed <= 1e-6 * e.speed;
          return (
            r &&
              this.warnings.push(
                `duckGait: ${e.name} has the speed of ${n[t - 1].name} in the same family: ignored`,
              ),
            !r
          );
        })),
        (e.v = e.members[e.members.length - 1].speed));
    (a.sort((e, t) => e.v - t.v),
      (this.clips = []),
      (this.families = a.map((e, t) => {
        for (let n of e.members) ((n.fam = t), this.clips.push(n));
        return {
          name: e.key ?? e.members[e.members.length - 1].kind,
          v: e.v,
          lo: 0,
          hi: 1 / 0,
          up: 1 / 0,
          down: 0,
          members: e.members.map((e) => e.name),
          idx: Int32Array.from(e.members, (e) => this.clips.indexOf(e)),
          phaseStart: 0,
          entryErr: null,
        };
      })));
    let o = this.families,
      s = o.length;
    for (let e = 0; e < s; e++)
      (o.slice(0, e).some((t) => t.name === o[e].name) && (o[e].name += `#${e}`),
        (o[e].lo = e > 0 ? Math.sqrt(o[e - 1].v * o[e].v) : 0),
        (o[e].hi = e < s - 1 ? Math.sqrt(o[e].v * o[e + 1].v) : 1 / 0),
        (o[e].up = o[e].hi * 1.1),
        (o[e].down = o[e].lo * 0.9));
    ((this.stand = -1),
      t &&
        t.stand &&
        ((this.stand = this.clips.length),
        this.clips.push({
          name: oW,
          kind: `stand`,
          family: null,
          period: 0,
          stride: 0,
          speed: 0,
          shift: 0,
          td: [0, 0],
          lo: [0, 0],
          wing: new Float64Array(),
          run: 0,
          fam: -1,
        })));
    let c = this.clips.filter((e) => e.fam >= 0),
      l = 0;
    for (let e of c) l += xW(e.td[1] - 0.5);
    this.td = Float64Array.of(0, bW(0.5 + l / c.length));
    for (let e of c)
      EW(e.td[1], this.td[1]) > 0.02 &&
        this.warnings.push(
          `duckGait: ${e.name}: right touchdown at φ ${e.td[1].toFixed(3)}, the others at ${this.td[1].toFixed(3)} (I1): its prints come off by ${(EW(e.td[1], this.td[1]) * e.period * 1e3).toFixed(0)} ms`,
        );
    for (let e of o) {
      let t = this.clips[e.idx[0]].lo[1];
      e.phaseStart = bW(t + bW(this.td[1] - t) / 2);
    }
    let u = this.clips.length;
    ((this.weights = new Float64Array(u)),
      (this.times = new Float64Array(u)),
      (this.fw = new Float64Array(s)),
      (this.fwB = new Float64Array(s)),
      (this.bodyWeights = new Float64Array(u)),
      (this.down = new Uint8Array(2)),
      (this._lastDown = new Int32Array(2)));
    let d = 0;
    for (let e of this.clips) d = Math.max(d, e.wing.length);
    let f = 4 + d;
    ((this._cR = new Float64Array(f)),
      (this._cT = new Int8Array(f)),
      (this._cS = new Int8Array(f)),
      (this.events = Array.from({ length: 8 + d }, () => ({
        type: ``,
        side: ``,
        kind: ``,
        run: 0,
        planted: !1,
        lag: 0,
      }))),
      (this.eventCount = 0),
      (this._n = 0),
      (this.clock = 0),
      (this.u = 0),
      (this.cadence = 0),
      (this.stride = 0),
      (this.rateMax = 0),
      (this.capped = !1),
      (this.run = 0),
      (this.liftC = 0),
      (this.lift = 0),
      (this.tdFeet = null),
      (this.entryErr = null),
      (this.dom = this.families[0].idx[0]),
      this.enter(0));
  }
  enter(e, t = e, n = null) {
    ((e = PW(e)), (t = PW(t)));
    let r = this.families,
      i = 0;
    for (; i < r.length - 1 && t > r[i].hi;) i++;
    ((this.fam = i),
      (this.family = r[i].name),
      (this.prev = -1),
      (this.switchT = -1 / 0),
      this.fw.fill(0),
      (this.fw[i] = 1),
      this.fwB.fill(0),
      (this.fwB[i] = 1),
      (this.phase = r[i].phaseStart),
      (this.u = e),
      this._mix(e, 1),
      this.bodyWeights.set(this.weights),
      this._times(),
      (this.dom = r[i].idx[0]),
      this._dominant());
    let a = 0,
      o = 0;
    for (let e = 0; e < this.clips.length; e++)
      ((a += this.weights[e] * this.clips[e].stride), (o += this.weights[e] * this.clips[e].run));
    CW(n) && n >= 0 && a > 1e-6 && ((this.phase = bW(this.td[0] - (e / a) * n)), this._times());
    for (let e = 0; e < 2; e++) this.down[e] = +!!this._inStance(e, this.phase);
    return (
      (this.stride = a),
      (this.run = o),
      this._lift(),
      (this.cadence = 0),
      (this.capped = !1),
      (this.rateMax = 0),
      (this.eventCount = 0),
      this
    );
  }
  update(e, t, n = t) {
    ((!(e > 0) || !Number.isFinite(e)) && (e = 0),
      (t = PW(t)),
      (this.u = t),
      (this.clock += e),
      this._select(PW(n)),
      this._mix(t, this._fade(this.fw, e / tW)),
      this._mixInto(this.bodyWeights, this.fwB, t, this._fade(this.fwB, e / nW)));
    let r = this.clips,
      i = this.weights,
      a = 0,
      o = 0;
    for (let e = 0; e < r.length; e++) ((a += i[e] * r[e].stride), (o += i[e] * r[e].run));
    let s = a > 1e-6 ? t / a : 0,
      c = 0;
    for (let e = 0; e < r.length; e++)
      i[e] > 0 && e !== this.stand && (c = Math.max(c, s * r[e].period * Math.min(1, i[e] / rW)));
    ((this.capped = c > 2),
      (this.cadence = this.capped ? (s * 2) / c : s),
      (this.rateMax = Math.min(c, 2)),
      (this.stride = a),
      (this.run = o),
      this._lift());
    let l = this.phase,
      u = Math.min(this.cadence * e, 0.999);
    return (
      (this.phase = bW(l + u)),
      this._times(),
      this._dominant(),
      this._events(l, this.phase, u, e),
      this
    );
  }
  stance(e) {
    return this.down[+(e === `R` || e === 1)] === 1;
  }
  touchdownFoot(e, t) {
    let n = this.tdFeet,
      r = +(e === `R` || e === 1);
    if (!n) return !1;
    for (let e = 0; e < 6; e++) t[e] = 0;
    for (let e = 0; e < this.clips.length; e++) {
      let i = this.weights[e];
      if (i > 0) for (let a = 0; a < 6; a++) t[a] += i * n[e * 12 + r * 6 + a];
    }
    return !0;
  }
  kindWeight(e) {
    let t = 0;
    for (let n = 0; n < this.clips.length; n++) this.clips[n].kind === e && (t += this.weights[n]);
    return t;
  }
  rate(e) {
    return e === this.stand ? 0 : this.cadence * this.clips[e].period;
  }
  describe(e = 1) {
    let t = ``;
    for (let e = 0; e < this.clips.length; e++)
      this.weights[e] >= 0.005 && (t += ` ${this.clips[e].name} ${this.weights[e].toFixed(2)}`);
    return `${this.family} · ${(this.u * e).toFixed(2)} m/s · ${this.cadence.toFixed(2)} Hz · stride ${(this.stride * e).toFixed(2)} m ·${t}${this.capped ? ` · capped` : ``}`;
  }
  _select(e) {
    let t = this.families,
      n = this.fam;
    for (; n < t.length - 1 && e > t[n].up;) n++;
    for (; n > 0 && e < t[n].down;) n--;
    n !== this.fam &&
      ((n === this.prev && this.clock - this.switchT < 0.249999999) ||
        ((this.prev = this.fam), (this.fam = n), (this.family = t[n].name), (this.switchT = this.clock)));
  }
  _fade(e, t) {
    let n = this.fam,
      r = Math.min(1, e[n] + t),
      i = 0;
    for (let t = 0; t < e.length; t++) t !== n && (i += e[t]);
    let a = i > 0 ? (1 - r) / i : 0;
    for (let t = 0; t < e.length; t++) t !== n && (e[t] *= a);
    e[n] = i > 0 ? r : 1;
    let o = 0;
    for (let t = 0; t < e.length; t++) o += e[t];
    return ((!(o > 0) || !Number.isFinite(o)) && (e.fill(0), (e[n] = 1), (o = 1)), o);
  }
  _mix(e, t) {
    this._mixInto(this.weights, this.fw, e, t);
  }
  _mixInto(e, t, n, r) {
    let i = this.clips,
      a = this.families;
    e.fill(0);
    for (let o = 0; o < a.length; o++) {
      let s = t[o] / r;
      if (!(s > 0)) continue;
      let c = a[o].idx,
        l = c.length - 1,
        u = i[c[0]].speed;
      if (n <= u) {
        let t = o === 0 && this.stand >= 0 ? Math.sqrt(n / u) : 1;
        ((e[c[0]] += s * t), t < 1 && (e[this.stand] += s * (1 - t)));
        continue;
      }
      let d = !1;
      for (let t = 0; t < l && !d; t++) {
        let r = i[c[t]].speed,
          a = i[c[t + 1]].speed;
        if (n <= a) {
          let i = (n - r) / (a - r);
          ((e[c[t]] += s * (1 - i)), (e[c[t + 1]] += s * i), (d = !0));
        }
      }
      d || (e[c[l]] += s);
    }
  }
  _lift() {
    let e = this.stand,
      t = this.weights[this.families[0].idx[0]],
      n = e >= 0 ? this.weights[e] : 0;
    this.lift = this.liftC > 0 && t > 0 && n > 0 ? (this.liftC * t * n) / (t + n) : 0;
  }
  _times() {
    let e = this.clips;
    for (let t = 0; t < e.length; t++)
      this.times[t] = t === this.stand ? 0 : bW(this.phase + e[t].shift) * e[t].period;
  }
  _dominant() {
    let e = -1,
      t = 0;
    for (let n = 0; n < this.clips.length; n++)
      n !== this.stand && this.weights[n] > t && ((t = this.weights[n]), (e = n));
    e >= 0 && (this.dom = e);
  }
  _inStance(e, t) {
    let n = this.td[e];
    return bW(t - n) < bW(this.clips[this.dom].lo[e] - n);
  }
  _events(e, t, n, r) {
    ((this.eventCount = 0), (this._lastDown[0] = this._lastDown[1] = -1));
    let i = this.clips[this.dom],
      a = this._cR,
      o = this._cT,
      s = this._cS;
    this._n = 0;
    for (let n = 0; n < 2; n++) (this._cand(this.td[n], gW, n, e, t), this._cand(i.lo[n], _W, n, e, t));
    for (let n = 0; n < i.wing.length; n++) this._cand(i.wing[n], vW, -1, e, t);
    let c = this.cadence;
    for (let e = 0; e < this._n; e++) {
      let t = s[e],
        i = c > 0 ? Math.min(Math.max((n - a[e]) / c, 0), r) : 0;
      if (o[e] === gW) {
        this.down[t] && this._up(t, i);
        let e = this._push(gW, t, i);
        (e && ((e.planted = !0), (this._lastDown[t] = this.eventCount - 1)), (this.down[t] = 1));
      } else o[e] === _W ? this.down[t] && this._up(t, i) : this._push(vW, -1, i);
    }
    for (let e = 0; e < 2; e++) this.down[e] && !this._inStance(e, this.phase) && this._up(e, 0);
  }
  _cand(e, t, n, r, i) {
    if (!SW(r, i, e)) return;
    let a = bW(e - r),
      o = this._cR,
      s = this._cT,
      c = this._cS,
      l = this._n++;
    for (; l > 0 && o[l - 1] > a;) ((o[l] = o[l - 1]), (s[l] = s[l - 1]), (c[l] = c[l - 1]), l--);
    ((o[l] = a), (s[l] = t), (c[l] = n));
  }
  _up(e, t) {
    (this._push(_W, e, t),
      (this.down[e] = 0),
      this._lastDown[e] >= 0 && (this.events[this._lastDown[e]].planted = !1),
      (this._lastDown[e] = -1));
  }
  _push(e, t, n) {
    if (this.eventCount >= this.events.length) return null;
    let r = this.events[this.eventCount++];
    return (
      (r.type = yW[e]),
      (r.side = t < 0 ? `` : lW[t]),
      (r.kind = this.clips[this.dom].kind),
      (r.run = this.run),
      (r.planted = !1),
      (r.lag = n),
      r
    );
  }
};
function PW(e) {
  return e > 0 && Number.isFinite(e) ? Math.min(e, hW) : 0;
}
function FW(e) {
  return !e ||
    typeof e != `object` ||
    typeof e.name != `string` ||
    !wW(e.period) ||
    !wW(e.stride) ||
    !wW(e.speed) ||
    !e.contacts ||
    !lW.every(
      (t) =>
        Array.isArray(e.contacts[t]) &&
        e.contacts[t].length === 2 &&
        TW(e.contacts[t][0]) &&
        TW(e.contacts[t][1]) &&
        EW(e.contacts[t][0], e.contacts[t][1]) >= 0.001,
    ) ||
    !Array.isArray(e.wingbeat) ||
    !e.wingbeat.every(TW)
    ? !1
    : e.family === null || typeof e.family == `string`;
}
function IW(e, t, n = e.warnings) {
  if (!e || ((e.liftC = 0), (e.lift = 0), e.stand < 0 || typeof t != `function`)) return 0;
  let r = e.clips,
    i = r.length,
    a = e.families[0].idx[0],
    o = r[a],
    s = new Float64Array(i),
    c = new Float64Array(i),
    l = (n) => {
      (s.fill(0), (s[a] = n), (s[e.stand] = 1 - n));
      let l = [1 / 0, 1 / 0];
      for (let n = 0; n < 2; n++) {
        let a = e.td[n],
          u = bW(o.lo[n] - a);
        for (let o = 0; o < 32; o++) {
          let d = bW(a + (u * (o + 0.5)) / 32);
          for (let t = 0; t < i; t++) c[t] = t === e.stand ? 0 : bW(d + r[t].shift) * r[t].period;
          let f = t(s, c)[n];
          CW(f) && (l[n] = Math.min(l[n], f));
        }
      }
      return l;
    },
    u = l(1),
    d = l(sW),
    f = Math.min(d[0] - u[0], d[1] - u[1]);
  if (!CW(f))
    return (n?.push(`duckGait: Stand lift: the pose function gave no finite foot heights (no lift)`), 0);
  let p = f < 0 ? -f / (sW * 0.5) : 0;
  return (
    p > 0.06 &&
      (n?.push(
        `duckGait: Stand lift ${(p * 1e3).toFixed(1)} mm per k(1 − k) clamped to ${cW * 1e3} (the ${o.name} + Stand blend sinks ${(-f * 1e3).toFixed(1)} mm: check the Idle legs)`,
      ),
      (p = cW)),
    (e.liftC = p),
    e._lift(),
    p
  );
}
function LW(e, t) {
  let n = e.clips,
    r = n.length,
    i = new Float64Array(r * 12),
    a = new Float64Array(r),
    o = new Float64Array(r);
  for (let s = 0; s < r; s++)
    for (let c = 0; c < 2; c++) {
      (a.fill(0), (a[s] = 1));
      for (let t = 0; t < r; t++) o[t] = t === e.stand ? 0 : bW(e.td[c] + n[t].shift) * n[t].period;
      let l = t(a, o)[c];
      for (let e = 0; e < 6; e++) i[s * 12 + c * 6 + e] = CW(l[e]) ? l[e] : 0;
    }
  return ((e.tdFeet = i), i);
}
function RW(e, t) {
  if (!e || e.stand < 0 || typeof t != `function`) return 0;
  let n = e.clips,
    r = n.length,
    i = new Float64Array(r),
    a = new Float64Array(r);
  i[e.stand] = 1;
  let o = t(i, a).map((e) => Array.from(e)),
    s = 0;
  for (let c of e.families) {
    let l = c.idx[0],
      u = n[l];
    (i.fill(0), (i[l] = 1));
    let d = null,
      f = 1 / 0;
    for (let s = 0; s < 200; s++) {
      let c = s / 200;
      if (!(bW(c - e.td[0]) < bW(u.lo[0] - e.td[0]) && bW(c - e.td[1]) < bW(u.lo[1] - e.td[1]))) continue;
      for (let t = 0; t < r; t++) a[t] = t === e.stand ? 0 : bW(c + n[t].shift) * n[t].period;
      let l = t(i, a),
        p = 0;
      for (let e = 0; e < 2; e++)
        for (let t = 0; t < 6; t += 3)
          p += Math.hypot(l[e][t] - o[e][t], l[e][t + 1] - o[e][t + 1], l[e][t + 2] - o[e][t + 2]);
      CW(p) && p < f && ((f = p), (d = c));
    }
    d !== null && ((c.phaseStart = d), (c.entryErr = f / 4), s++);
  }
  return ((e.entryErr = e.families[0].entryErr ?? null), s && e.enter(0), s);
}
var zW = class {
    constructor(e) {
      let t = e && e.power ? e.power : null,
        n = [],
        r = [];
      for (let e = 0; e < 2; e++)
        if (t) for (let i of t[lW[e]]) (n.push(i[0]), r.push(e));
        else (n.push(e * 0.5), r.push(e));
      ((this.fallback = !t),
        (this.at = Float64Array.from(n)),
        (this.side = Int8Array.from(r)),
        (this.events = Array.from({ length: n.length }, () => ({ type: `paddle`, side: `` }))),
        (this.eventCount = 0));
    }
    update(e, t) {
      this.eventCount = 0;
      let n = bW(e),
        r = bW(t);
      if (!(bW(r - n) < 0.5)) return this;
      for (let e = 0; e < this.at.length; e++)
        SW(n, r, this.at[e]) && (this.events[this.eventCount++].side = lW[this.side[e]]);
      return this;
    }
  },
  BW = 0.28,
  VW = `Gait`,
  HW = new Set([`Quack`, `Squawk`]),
  UW = new Set([`LegTest`]),
  WW = new Set([`TakeOff`, `Land`]),
  GW = { TakeOff: { key: `liftoff`, len: 0.8, at: 0.333 }, Land: { key: `touchdown`, len: 1, at: 0.633 } },
  KW = (0.5 * Math.PI) / 180,
  qW = 0.5,
  JW = new Set([`WingsL`, `WingsR`, `ShakeWings`, `ShakeBody`]),
  YW = 0.07,
  XW = 0.005,
  ZW = (3 * Math.PI) / 180,
  QW = (125 * Math.PI) / 180,
  $W = 0.5,
  eG = `SwimIdle`,
  tG = 0.1,
  nG = new Set([`Swim`, `SwimIdle`]),
  rG = 0.37,
  iG = (e) => e.name.slice(0, e.name.lastIndexOf(`.`)),
  aG = (e, t, n) => {
    let r = t - e;
    return r > 0 ? e + Math.min(r, n) : e - Math.min(-r, n);
  },
  oG = class {
    constructor(e, t, { warn: n = (e) => console.warn(e) } = {}) {
      ((this.mixer = new hc(e)), (this.actions = {}), (this.overlays = {}), (this.warnings = []));
      let r = (t ?? []).filter((e) => e && !UW.has(e.name)),
        i = Object.fromEntries(r.map((e) => [e.name, e])),
        a = OW(r);
      this.warnings.push(...a.warnings);
      let o = a.classes.Idle?.cls;
      ((o === `ground` || o === `oneshot` || o === `water`) &&
        (this.warnings.push(
          `duckGait: Idle has ${o} extras (kind ${a.classes.Idle.kind}): ignored, the Idle is the rest pose`,
        ),
        (a.ground = a.ground.filter((e) => e.name !== `Idle`)),
        delete a.oneshot.Idle,
        a.swim?.name === `Idle` && (a.swim = null),
        a.swimIdle?.name === `Idle` && (a.swimIdle = null),
        delete a.classes.Idle),
        i.Idle ||
          this.warnings.push(
            `duckGait: no Idle clip: no Stand pose (the gait shortens its stride only down to the slowest clip) and the duck rests in another clip`,
          ));
      let s = new Set();
      for (let e of HW) for (let t of i[e]?.tracks ?? []) s.add(iG(t));
      let c = (t, n) => {
        let r = t.tracks.filter((t) => !s.has(iG(t)) || (!n && !sG(e, t)));
        return r.length === t.tracks.length ? t : new ss(t.name, t.duration, r);
      };
      if (((this.gait = null), a.ground.length))
        try {
          this.gait = new NW(a.ground, { stand: !!i.Idle });
        } catch (e) {
          this.warnings.push(`duckGait: ${e.message}`);
        }
      let l = new Set();
      this.gait
        ? (this.warnings.push(...this.gait.warnings),
          this.gait.clips.forEach((e, t) => {
            t !== this.gait.stand && l.add(e.name);
          }))
        : this.warnings.push(
            `duckGait: no ground gait in the clip extras: Walk plays as a plain clip at rate 1, without footprints or step sounds`,
          );
      let u = new Set(),
        d = [`thigh_L`, `thigh_R`].map((t) => e.getObjectByName(t));
      if (d.every(Boolean) && e.getObjectByName(`pelvis`)) {
        u.add(`pelvis`);
        for (let e of d) e.traverse((e) => u.add(e.name));
      }
      let f = (e) => [
        new ss(
          `${e.name}:legs`,
          e.duration,
          e.tracks.filter((e) => u.has(iG(e))),
        ),
        new ss(
          `${e.name}:body`,
          e.duration,
          e.tracks.filter((e) => !u.has(iG(e))),
        ),
      ];
      ((this.gaitActions = []),
        (this.gaitBody = []),
        (this.gaitW = 0),
        (this.gaitShare = 0),
        (this.legShare = 0),
        (this.wingShare = 0),
        (this.wingFree = 1),
        (this.wingAmt = 1),
        (this.gaitWings = []),
        (this.lift = 0),
        (this._wingIdx = []),
        (this.legSplit = !1),
        (this.landTake = null),
        (this._contactIn = null));
      let p = new Map(),
        m = null;
      if (((this.standInfo = {}), this.gait)) {
        let t = this.gait;
        m = [];
        for (let e = 0; e < t.clips.length; e++) {
          let n;
          if (e === t.stand) {
            let e = c(i.Idle, !0);
            n = new ss(oW, e.duration, e.tracks.slice());
          } else n = c(i[t.clips[e].name], !0);
          (m.push(n), t.clips[e].wing.length > 0 && this._wingIdx.push(e));
        }
        let n = (e) => a.classes[e.name]?.cls ?? (e.name === `Idle` || e.name === `Idle2` ? `stand` : null),
          o = r.filter((e) => !HW.has(e.name) && !l.has(e.name) && n(e) === `stand`);
        ((p = dG(e, t, m, u.size && t.stand >= 0 ? o : [], this.warnings, this.standInfo)),
          (this.legSplit = u.size > 0 && t.stand >= 0 && p.size > 0));
        let s = a.oneshot.Land;
        if (this.legSplit && i.Land && s?.kind === `land`) {
          let n = cG(e, t, m, i.Land, s.at);
          n !== null && (p.set(`Land`, n), (this.landTake = n));
        }
      }
      this.standLegged = [];
      for (let e of r) {
        if (HW.has(e.name) || l.has(e.name)) continue;
        let t = a.classes[e.name],
          n = t ? t.cls === `oneshot` : WW.has(e.name),
          r = c(e, !1),
          i = (this.legSplit && p.has(e.name) ? f(r) : [r]).map((e) => {
            let t = this.mixer.clipAction(e);
            return (
              n ? (t.setLoop(Ue, 1), (t.clampWhenFinished = !0)) : t.setLoop(We, 1 / 0),
              t.play(),
              t.setEffectiveWeight(0),
              t
            );
          }),
          o = {
            action: i.length > 1 ? i[1] : i[0],
            legs: i.length > 1 ? i[0] : null,
            w: 0,
            rate: 1,
            once: n,
            dur: r.duration,
            take: i.length > 1 ? p.get(e.name) : 0,
            lam: 0,
          };
        ((this.actions[e.name] = o), o.legs && this.standLegged.push(o));
      }
      if (m) {
        let e = (e) => {
            let t = this.mixer.clipAction(e);
            return (t.setLoop(We, 1 / 0), t.play(), t.setEffectiveTimeScale(0), t.setEffectiveWeight(0), t);
          },
          t = /^wing(_f\d)?_[LR]\./;
        for (let n = 0; n < m.length; n++) {
          let r = m[n],
            [i, a] = this.legSplit ? f(r) : [r, null];
          (this.gaitActions.push(e(i)),
            a && this._wingIdx.includes(n) && a.tracks.some((e) => t.test(e.name))
              ? (this.gaitBody.push(
                  e(
                    new ss(
                      `${a.name}:nowings`,
                      a.duration,
                      a.tracks.filter((e) => !t.test(e.name)),
                    ),
                  ),
                ),
                this.gaitWings.push(
                  e(
                    new ss(
                      `${a.name}:wings`,
                      a.duration,
                      a.tracks.filter((e) => t.test(e.name)),
                    ),
                  ),
                ))
              : (this.gaitBody.push(a ? e(a) : null), this.gaitWings.push(null)));
        }
      }
      let h = (e, t, n) => {
        let r = this.mixer.clipAction(t);
        (r.setLoop(n ? Ue : We, n ? 1 : 1 / 0),
          r.play(),
          r.setEffectiveWeight(0),
          (this.overlays[e] = { action: r, w: 0, wing: JW.has(e) }));
      };
      if (i.Glide)
        for (let e of [`L`, `R`]) {
          let t = RegExp(`^wing(_f\\d)?_${e}\\.`);
          h(
            `Wings${e}`,
            new ss(
              `Wings${e}`,
              i.Glide.duration,
              i.Glide.tracks.filter((e) => t.test(e.name)),
            ),
            !1,
          );
        }
      for (let e of HW) i[e] && h(e, i[e], !0);
      if (i.Fly) {
        let e = /^wing(_f\d)?_[LR]\./,
          t = /^(spine|chest|neck_1|neck_2|tail)\./;
        (h(
          `ShakeWings`,
          new ss(
            `ShakeWings`,
            i.Fly.duration,
            i.Fly.tracks.filter((t) => e.test(t.name)),
          ),
          !1,
        ),
          h(
            `ShakeBody`,
            new ss(
              `ShakeBody`,
              i.Fly.duration,
              i.Fly.tracks.filter((e) => t.test(e.name) && /quaternion$/.test(e.name)),
            ),
            !1,
          ));
      }
      this.beakOpenings = {};
      for (let e of HW) {
        let t = i[e]?.tracks.find((e) => /beak_lower\.quaternion$/.test(e.name));
        if (!t) continue;
        let n = (e) => (2 * Math.acos(Math.min(1, Math.abs(t.values[e * 4 + 3]))) * 180) / Math.PI,
          r = [];
        for (let e = 1; e < t.times.length; e++) n(e) > 3 && n(e - 1) <= 3 && r.push(t.times[e - 1]);
        this.beakOpenings[e] = r;
      }
      this.oneshot = {};
      for (let [e, t] of Object.entries(GW)) {
        let n = a.oneshot[e];
        if (n && n.kind === (e === `TakeOff` ? `takeoff` : `land`))
          this.oneshot[e] = {
            len: n.len,
            at: n.at,
            pelvisVy: n.pelvisVy ?? null,
            pelvisVz: n.pelvisVz ?? null,
          };
        else {
          let n = i[e]?.duration > 0 ? i[e].duration : t.len;
          ((this.oneshot[e] = { len: n, at: Math.min(t.at, n), pelvisVy: null, pelvisVz: null }),
            i[e] &&
              this.warnings.push(
                `duckGait: ${e} has no events.${t.key} in the extras: the v5 timing (${t.at} s) is used`,
              ));
        }
      }
      let g = a.swim && a.swim.name === `Swim` ? a.swim : null;
      (a.swim &&
        !g &&
        this.warnings.push(
          `duckGait: the swim extras are on ${a.swim.name}, the swim state plays Swim: ignored`,
        ),
        (this.swimSpeed = g ? g.speed : null),
        (this.swimRange = g && g.speedRange ? [g.speedRange[0] / g.speed, g.speedRange[1] / g.speed] : null),
        !g &&
          i.Swim &&
          this.warnings.push(
            `duckGait: Swim has no extras: playback rate from swimStride, paddles at phases 0 and 0.5`,
          ),
        (this.strokes = new zW(g)));
      let _ = a.swimIdle && a.swimIdle.name === `SwimIdle` ? a.swimIdle : null;
      if (
        ((this.footY = {
          Swim: g?.footDepth ? rG - g.footDepth : null,
          SwimIdle: _?.footDepth ? rG - _.footDepth : null,
          blend: null,
        }),
        this.footY.Swim !== null && this.footY.SwimIdle !== null && i.SwimIdle)
      ) {
        let t = m || [];
        this.footY.blend = uG(e, i.Swim, i.SwimIdle, t);
      }
      let v = Object.keys(this.actions).find((e) => a.classes[e]?.cls === `stand`);
      ((this.rest = this.actions.Idle
        ? `Idle`
        : (v ?? (this.gait ? `Gait` : (Object.keys(this.actions)[0] ?? null)))),
        !this.actions.Idle && this.rest && this.warnings.push(`duckGait: the duck rests in ${this.rest}`),
        (this.initial = this.rest),
        (this.state = this.initial),
        (this.stateFade = null),
        (this.target = this.initial),
        this.actions[this.initial]
          ? (this.actions[this.initial].w = 1)
          : this.initial === `Gait` && (this.gaitW = 1),
        (this.actionList = Object.entries(this.actions)),
        (this.overlayList = Object.entries(this.overlays)));
      let y = (this.gait ? this.gait.events.length : 0) + this.strokes.events.length;
      ((this.events = Array.from({ length: y }, () => ({
        type: ``,
        side: ``,
        kind: ``,
        run: 0,
        planted: !1,
        lag: 0,
      }))),
        (this.eventCount = 0),
        (this._td = new Float64Array(6)),
        (this.root = e),
        (this._tdSave = new Float64Array(this.gaitActions.length)));
      let b = [`foot_L`, `foot_R`, `toe_end_L`, `toe_end_R`].map((t) => e.getObjectByName(t));
      this._feetJ = b.every(Boolean) ? b : null;
      for (let e of this.warnings) n(e);
    }
    has(e) {
      return e === `Gait` ? !!this.gait : !!this.actions[e];
    }
    setState(e, t = null, n = null) {
      if (e === `Gait`) {
        this.gait &&
          (this.state !== `Gait` && this.gaitW === 0 && t !== null && (this._contactIn = t),
          (this.state = VW),
          (this.stateFade = null));
        return;
      }
      let r = this.actions[e];
      r &&
        (e !== this.state &&
          ((r.w === 0 || r.once) && (r.action.reset(), r.legs?.reset()),
          (this.state = e),
          (this.stateFade = n > 0 ? n : null)),
        t !== null && ((r.action.time = t), r.legs && (r.legs.time = t)));
    }
    time(e) {
      return this.actions[e] ? this.actions[e].action.time : 0;
    }
    duration(e) {
      return this.actions[e] ? this.actions[e].dur : 0;
    }
    setRate(e, t) {
      this.actions[e] && Number.isFinite(t) && (this.actions[e].rate = t);
    }
    setOverlay(e, t) {
      this.overlays[e] && (this.overlays[e].w = t);
    }
    startOverlay(e, t = 1) {
      let n = this.overlays[e];
      n && (n.action.reset(), n.action.setEffectiveTimeScale(t));
    }
    call(e) {
      let t = this.overlays[e];
      t && (t.action.reset(), (t.w = 1));
    }
    reset() {
      for (let [, e] of this.actionList) e.w = 0;
      for (let [, e] of this.overlayList) e.w = 0;
      ((this.gaitW = this.gaitShare = this.legShare = this.wingShare = this.lift = 0),
        (this.wingFree = 1),
        (this.eventCount = 0),
        (this.state = this.target = this.initial),
        (this.stateFade = null));
      let e = this.actions[this.initial];
      (e ? ((e.w = 1), e.action.reset(), e.legs?.reset()) : this.initial === `Gait` && (this.gaitW = 1),
        this.gait?.enter(0));
    }
    update(e, t = 0, n = t) {
      (!(e >= 0) || !Number.isFinite(e)) && (e = 0);
      let r = e / (this.stateFade && this.state !== `Gait` ? this.stateFade : BW),
        i = this.gait,
        a = this.state,
        o = this.actions.Swim;
      if (o && this.actions.SwimIdle) {
        if (a === `Swim`) {
          let e = this.gaitW;
          for (let [t, n] of this.actionList) nG.has(t) || (e += n.w);
          e > 0.01 && (a = eG);
        } else !nG.has(a) && !this.actions[a]?.once && o.w > 0.01 && (a = eG);
      }
      this.target = a;
      let s = this.actions[a]?.once ? e / tG : r,
        c = 0;
      for (let [e, t] of this.actionList)
        ((t.w = aG(t.w, +(e === a), e === `Swim` && e !== a ? s : r)), (c += t.w));
      let l = this.gaitW;
      i && ((this.gaitW = aG(this.gaitW, +(a === `Gait`), r)), (c += this.gaitW));
      let u = i && c > 0 ? this.gaitW / c : 0,
        d = 0;
      if (this.legSplit && c > 0)
        for (let e of this.standLegged) ((e.lam = Math.min(1, (u * BW) / e.take)), (d += (e.w / c) * e.lam));
      ((this.gaitShare = u), (this.legShare = Math.min(1, u + d)));
      for (let [, e] of this.actionList) {
        let t = c > 0 ? e.w / c : 0;
        (e.action.setEffectiveWeight(t),
          e.action.setEffectiveTimeScale(e.rate),
          e.legs && (e.legs.setEffectiveWeight(t * (1 - e.lam)), e.legs.setEffectiveTimeScale(e.rate)));
      }
      if (((this.eventCount = 0), (this.wingShare = 0), (this.lift = 0), u > 0)) {
        (l === 0 && i.enter(t, n, this._contactIn === null ? null : this._contactIn + e),
          (this._contactIn = null),
          i.update(e, t, n));
        let r = this.legShare;
        for (let e = 0; e < this.gaitActions.length; e++) {
          let t = this.gaitActions[e],
            n = this.gaitBody[e];
          ((t.time = i.times[e]),
            t.setEffectiveWeight(r * i.weights[e]),
            n && ((n.time = i.times[e]), n.setEffectiveWeight(u * i.bodyWeights[e])));
          let a = this.gaitWings[e];
          a && ((a.time = i.times[e]), a.setEffectiveWeight(u * i.bodyWeights[e] * this.wingAmt));
        }
        let a = this.legSplit ? i.bodyWeights : i.weights;
        for (let e of this._wingIdx) this.wingShare += a[e];
        if (
          ((this.wingShare = Math.min(
            this.wingShare * u * (this.gaitWings.some(Boolean) ? this.wingAmt : 1),
            1,
          )),
          (this.lift = i.lift * r),
          r > qW)
        )
          for (let e = 0; e < i.eventCount; e++) this._push(i.events[e]);
      } else {
        for (let e of this.gaitActions) e.setEffectiveWeight(0);
        for (let e of this.gaitBody) e?.setEffectiveWeight(0);
        for (let e of this.gaitWings) e?.setEffectiveWeight(0);
      }
      this.wingFree = 1 - this.wingShare;
      let f = this.actions.Swim,
        p = !!f && c > 0 && f.w / c > qW,
        m = p ? f.action.time / f.dur : 0;
      for (let [e, t] of this.overlayList)
        (HW.has(e) &&
          t.w > 0 &&
          (!t.action.enabled || t.action.time >= t.action.getClip().duration - 0.001) &&
          (t.w = 0),
          t.action.setEffectiveWeight(t.wing ? t.w * this.wingFree : t.w));
      if ((this.mixer.update(e), p)) {
        let e = this.strokes.update(m, f.action.time / f.dur);
        for (let t = 0; t < e.eventCount; t++) this._push(e.events[t]);
      }
    }
    touchdownFoot(e, t, n) {
      let r = this.gait;
      if (!r || !r.tdFeet) return !1;
      if (this.legShare >= 1 - 1e-6 || !this._feetJ) {
        if (!r.touchdownFoot(e, this._td)) return !1;
        let i = this._td;
        return (t.set(i[0], i[1], i[2]), n.set(i[3], i[4], i[5]), !0);
      }
      let i = +(e === `R` || e === 1),
        a = this.gaitActions,
        o = this._tdSave,
        s = this.root;
      for (let e = 0; e < a.length; e++)
        ((o[e] = a[e].time),
          (a[e].time = e === r.stand ? 0 : bW(r.td[i] + r.clips[e].shift) * r.clips[e].period));
      (this.mixer.update(0),
        s.updateMatrixWorld(!0),
        s.worldToLocal(this._feetJ[i].getWorldPosition(t)),
        s.worldToLocal(this._feetJ[i + 2].getWorldPosition(n)));
      for (let e = 0; e < a.length; e++) a[e].time = o[e];
      return (this.mixer.update(0), s.updateMatrixWorld(!0), !0);
    }
    _push(e) {
      if (this.eventCount >= this.events.length) return;
      let t = this.events[this.eventCount++];
      ((t.type = e.type),
        (t.side = e.side),
        (t.kind = e.kind ?? ``),
        (t.run = e.run ?? 0),
        (t.planted = e.planted ?? !1),
        (t.lag = e.lag ?? 0));
    }
  };
