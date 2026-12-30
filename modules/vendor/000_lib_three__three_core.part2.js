    getPoint() {
      Et(`Curve: .getPoint() not implemented.`);
    }
    getPointAt(e, t) {
      let n = this.getUtoTmapping(e);
      return this.getPoint(n, t);
    }
    getPoints(e = 5) {
      let t = [];
      for (let n = 0; n <= e; n++) t.push(this.getPoint(n / e));
      return t;
    }
    getSpacedPoints(e = 5) {
      let t = [];
      for (let n = 0; n <= e; n++) t.push(this.getPointAt(n / e));
      return t;
    }
    getLength() {
      let e = this.getLengths();
      return e[e.length - 1];
    }
    getLengths(e = this.arcLengthDivisions) {
      if (this.cacheArcLengths && this.cacheArcLengths.length === e + 1 && !this.needsUpdate)
        return this.cacheArcLengths;
      this.needsUpdate = !1;
      let t = [],
        n,
        r = this.getPoint(0),
        i = 0;
      t.push(0);
      for (let a = 1; a <= e; a++) ((n = this.getPoint(a / e)), (i += n.distanceTo(r)), t.push(i), (r = n));
      return ((this.cacheArcLengths = t), t);
    }
    updateArcLengths() {
      ((this.needsUpdate = !0), this.getLengths());
    }
    getUtoTmapping(e, t = null) {
      let n = this.getLengths(),
        r = 0,
        i = n.length,
        a;
      a = t || e * n[i - 1];
      let o = 0,
        s = i - 1,
        c;
      for (; o <= s;)
        if (((r = Math.floor(o + (s - o) / 2)), (c = n[r] - a), c < 0)) o = r + 1;
        else if (c > 0) s = r - 1;
        else {
          s = r;
          break;
        }
      if (((r = s), n[r] === a)) return r / (i - 1);
      let l = n[r],
        u = n[r + 1] - l,
        d = (a - l) / u;
      return (r + d) / (i - 1);
    }
    getTangent(e, t) {
      let n = 1e-4,
        r = e - n,
        i = e + n;
      (r < 0 && (r = 0), i > 1 && (i = 1));
      let a = this.getPoint(r),
        o = this.getPoint(i),
        s = t || (a.isVector2 ? new on() : new N());
      return (s.copy(o).sub(a).normalize(), s);
    }
    getTangentAt(e, t) {
      let n = this.getUtoTmapping(e);
      return this.getTangent(n, t);
    }
    computeFrenetFrames(e, t = !1) {
      let n = new N(),
        r = [],
        i = [],
        a = [],
        o = new N(),
        s = new An();
      for (let t = 0; t <= e; t++) {
        let n = t / e;
        r[t] = this.getTangentAt(n, new N());
      }
      ((i[0] = new N()), (a[0] = new N()));
      let c = Number.MAX_VALUE,
        l = Math.abs(r[0].x),
        u = Math.abs(r[0].y),
        d = Math.abs(r[0].z);
      (l <= c && ((c = l), n.set(1, 0, 0)),
        u <= c && ((c = u), n.set(0, 1, 0)),
        d <= c && n.set(0, 0, 1),
        o.crossVectors(r[0], n).normalize(),
        i[0].crossVectors(r[0], o),
        a[0].crossVectors(r[0], i[0]));
      for (let t = 1; t <= e; t++) {
        if (
          ((i[t] = i[t - 1].clone()),
          (a[t] = a[t - 1].clone()),
          o.crossVectors(r[t - 1], r[t]),
          o.length() > 2 ** -52)
        ) {
          o.normalize();
          let e = Math.acos(Lt(r[t - 1].dot(r[t]), -1, 1));
          i[t].applyMatrix4(s.makeRotationAxis(o, e));
        }
        a[t].crossVectors(r[t], i[t]);
      }
      if (t === !0) {
        let t = Math.acos(Lt(i[0].dot(i[e]), -1, 1));
        ((t /= e), r[0].dot(o.crossVectors(i[0], i[e])) > 0 && (t = -t));
        for (let n = 1; n <= e; n++)
          (i[n].applyMatrix4(s.makeRotationAxis(r[n], t * n)), a[n].crossVectors(r[n], i[n]));
      }
      return { tangents: r, normals: i, binormals: a };
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      return ((this.arcLengthDivisions = e.arcLengthDivisions), this);
    }
    toJSON() {
      let e = { metadata: { version: 4.7, type: `Curve`, generator: `Curve.toJSON` } };
      return ((e.arcLengthDivisions = this.arcLengthDivisions), (e.type = this.type), e);
    }
    fromJSON(e) {
      return ((this.arcLengthDivisions = e.arcLengthDivisions), this);
    }
  },
  Qa = class extends Za {
    constructor(e = 0, t = 0, n = 1, r = 1, i = 0, a = Math.PI * 2, o = !1, s = 0) {
      (super(),
        (this.isEllipseCurve = !0),
        (this.type = `EllipseCurve`),
        (this.aX = e),
        (this.aY = t),
        (this.xRadius = n),
        (this.yRadius = r),
        (this.aStartAngle = i),
        (this.aEndAngle = a),
        (this.aClockwise = o),
        (this.aRotation = s));
    }
    getPoint(e, t = new on()) {
      let n = t,
        r = Math.PI * 2,
        i = this.aEndAngle - this.aStartAngle,
        a = Math.abs(i) < 2 ** -52;
      for (; i < 0;) i += r;
      for (; i > r;) i -= r;
      (i < 2 ** -52 && (i = a ? 0 : r), this.aClockwise === !0 && !a && (i === r ? (i = -r) : (i -= r)));
      let o = this.aStartAngle + e * i,
        s = this.aX + this.xRadius * Math.cos(o),
        c = this.aY + this.yRadius * Math.sin(o);
      if (this.aRotation !== 0) {
        let e = Math.cos(this.aRotation),
          t = Math.sin(this.aRotation),
          n = s - this.aX,
          r = c - this.aY;
        ((s = n * e - r * t + this.aX), (c = n * t + r * e + this.aY));
      }
      return n.set(s, c);
    }
    copy(e) {
      return (
        super.copy(e),
        (this.aX = e.aX),
        (this.aY = e.aY),
        (this.xRadius = e.xRadius),
        (this.yRadius = e.yRadius),
        (this.aStartAngle = e.aStartAngle),
        (this.aEndAngle = e.aEndAngle),
        (this.aClockwise = e.aClockwise),
        (this.aRotation = e.aRotation),
        this
      );
    }
    toJSON() {
      let e = super.toJSON();
      return (
        (e.aX = this.aX),
        (e.aY = this.aY),
        (e.xRadius = this.xRadius),
        (e.yRadius = this.yRadius),
        (e.aStartAngle = this.aStartAngle),
        (e.aEndAngle = this.aEndAngle),
        (e.aClockwise = this.aClockwise),
        (e.aRotation = this.aRotation),
        e
      );
    }
    fromJSON(e) {
      return (
        super.fromJSON(e),
        (this.aX = e.aX),
        (this.aY = e.aY),
        (this.xRadius = e.xRadius),
        (this.yRadius = e.yRadius),
        (this.aStartAngle = e.aStartAngle),
        (this.aEndAngle = e.aEndAngle),
        (this.aClockwise = e.aClockwise),
        (this.aRotation = e.aRotation),
        this
      );
    }
  },
  $a = class extends Qa {
    constructor(e, t, n, r, i, a) {
      (super(e, t, n, n, r, i, a), (this.isArcCurve = !0), (this.type = `ArcCurve`));
    }
  };
function eo() {
  let e = 0,
    t = 0,
    n = 0,
    r = 0;
  function i(i, a, o, s) {
    ((e = i), (t = o), (n = -3 * i + 3 * a - 2 * o - s), (r = 2 * i - 2 * a + o + s));
  }
  return {
    initCatmullRom: function (e, t, n, r, a) {
      i(t, n, a * (n - e), a * (r - t));
    },
    initNonuniformCatmullRom: function (e, t, n, r, a, o, s) {
      let c = (t - e) / a - (n - e) / (a + o) + (n - t) / o,
        l = (n - t) / o - (r - t) / (o + s) + (r - n) / s;
      ((c *= o), (l *= o), i(t, n, c, l));
    },
    calc: function (i) {
      let a = i * i,
        o = a * i;
      return e + t * i + n * a + r * o;
    },
  };
}
var to = new N(),
  no = new N(),
  ro = new eo(),
  io = new eo(),
  ao = new eo(),
  oo = class extends Za {
    constructor(e = [], t = !1, n = `centripetal`, r = 0.5) {
      (super(),
        (this.isCatmullRomCurve3 = !0),
        (this.type = `CatmullRomCurve3`),
        (this.points = e),
        (this.closed = t),
        (this.curveType = n),
        (this.tension = r));
    }
    getPoint(e, t = new N()) {
      let n = t,
        r = this.points,
        i = r.length,
        a = (i - +!this.closed) * e,
        o = Math.floor(a),
        s = a - o;
      this.closed
        ? (o += o > 0 ? 0 : (Math.floor(Math.abs(o) / i) + 1) * i)
        : s === 0 && o === i - 1 && ((o = i - 2), (s = 1));
      let c, l;
      this.closed || o > 0 ? (c = r[(o - 1) % i]) : (no.subVectors(r[0], r[1]).add(r[0]), (c = no));
      let u = r[o % i],
        d = r[(o + 1) % i];
      if (
        (this.closed || o + 2 < i
          ? (l = r[(o + 2) % i])
          : (to.subVectors(r[i - 1], r[i - 2]).add(r[i - 1]), (l = to)),
        this.curveType === `centripetal` || this.curveType === `chordal`)
      ) {
        let e = this.curveType === `chordal` ? 0.5 : 0.25,
          t = c.distanceToSquared(u) ** +e,
          n = u.distanceToSquared(d) ** +e,
          r = d.distanceToSquared(l) ** +e;
        (n < 1e-4 && (n = 1),
          t < 1e-4 && (t = n),
          r < 1e-4 && (r = n),
          ro.initNonuniformCatmullRom(c.x, u.x, d.x, l.x, t, n, r),
          io.initNonuniformCatmullRom(c.y, u.y, d.y, l.y, t, n, r),
          ao.initNonuniformCatmullRom(c.z, u.z, d.z, l.z, t, n, r));
      } else
        this.curveType === `catmullrom` &&
          (ro.initCatmullRom(c.x, u.x, d.x, l.x, this.tension),
          io.initCatmullRom(c.y, u.y, d.y, l.y, this.tension),
          ao.initCatmullRom(c.z, u.z, d.z, l.z, this.tension));
      return (n.set(ro.calc(s), io.calc(s), ao.calc(s)), n);
    }
    copy(e) {
      (super.copy(e), (this.points = []));
      for (let t = 0, n = e.points.length; t < n; t++) {
        let n = e.points[t];
        this.points.push(n.clone());
      }
      return ((this.closed = e.closed), (this.curveType = e.curveType), (this.tension = e.tension), this);
    }
    toJSON() {
      let e = super.toJSON();
      e.points = [];
      for (let t = 0, n = this.points.length; t < n; t++) {
        let n = this.points[t];
        e.points.push(n.toArray());
      }
      return ((e.closed = this.closed), (e.curveType = this.curveType), (e.tension = this.tension), e);
    }
    fromJSON(e) {
      (super.fromJSON(e), (this.points = []));
      for (let t = 0, n = e.points.length; t < n; t++) {
        let n = e.points[t];
        this.points.push(new N().fromArray(n));
      }
      return ((this.closed = e.closed), (this.curveType = e.curveType), (this.tension = e.tension), this);
    }
  };
function so(e, t, n, r, i) {
  let a = (r - t) * 0.5,
    o = (i - n) * 0.5,
    s = e * e,
    c = e * s;
  return (2 * n - 2 * r + a + o) * c + (-3 * n + 3 * r - 2 * a - o) * s + a * e + n;
}
function co(e, t) {
  let n = 1 - e;
  return n * n * t;
}
function lo(e, t) {
  return 2 * (1 - e) * e * t;
}
function uo(e, t) {
  return e * e * t;
}
function fo(e, t, n, r) {
  return co(e, t) + lo(e, n) + uo(e, r);
}
function po(e, t) {
  let n = 1 - e;
  return n * n * n * t;
}
function mo(e, t) {
  let n = 1 - e;
  return 3 * n * n * e * t;
}
function ho(e, t) {
  return 3 * (1 - e) * e * e * t;
}
function go(e, t) {
  return e * e * e * t;
}
function _o(e, t, n, r, i) {
  return po(e, t) + mo(e, n) + ho(e, r) + go(e, i);
}
var vo = class extends Za {
    constructor(e = new on(), t = new on(), n = new on(), r = new on()) {
      (super(),
        (this.isCubicBezierCurve = !0),
        (this.type = `CubicBezierCurve`),
        (this.v0 = e),
        (this.v1 = t),
        (this.v2 = n),
        (this.v3 = r));
    }
    getPoint(e, t = new on()) {
      let n = t,
        r = this.v0,
        i = this.v1,
        a = this.v2,
        o = this.v3;
      return (n.set(_o(e, r.x, i.x, a.x, o.x), _o(e, r.y, i.y, a.y, o.y)), n);
    }
    copy(e) {
      return (
        super.copy(e),
        this.v0.copy(e.v0),
        this.v1.copy(e.v1),
        this.v2.copy(e.v2),
        this.v3.copy(e.v3),
        this
      );
    }
    toJSON() {
      let e = super.toJSON();
      return (
        (e.v0 = this.v0.toArray()),
        (e.v1 = this.v1.toArray()),
        (e.v2 = this.v2.toArray()),
        (e.v3 = this.v3.toArray()),
        e
      );
    }
    fromJSON(e) {
      return (
        super.fromJSON(e),
        this.v0.fromArray(e.v0),
        this.v1.fromArray(e.v1),
        this.v2.fromArray(e.v2),
        this.v3.fromArray(e.v3),
        this
      );
    }
  },
  yo = class extends Za {
    constructor(e = new N(), t = new N(), n = new N(), r = new N()) {
      (super(),
        (this.isCubicBezierCurve3 = !0),
        (this.type = `CubicBezierCurve3`),
        (this.v0 = e),
        (this.v1 = t),
        (this.v2 = n),
        (this.v3 = r));
    }
    getPoint(e, t = new N()) {
      let n = t,
        r = this.v0,
        i = this.v1,
        a = this.v2,
        o = this.v3;
      return (n.set(_o(e, r.x, i.x, a.x, o.x), _o(e, r.y, i.y, a.y, o.y), _o(e, r.z, i.z, a.z, o.z)), n);
    }
    copy(e) {
      return (
        super.copy(e),
        this.v0.copy(e.v0),
        this.v1.copy(e.v1),
        this.v2.copy(e.v2),
        this.v3.copy(e.v3),
        this
      );
    }
    toJSON() {
      let e = super.toJSON();
      return (
        (e.v0 = this.v0.toArray()),
        (e.v1 = this.v1.toArray()),
        (e.v2 = this.v2.toArray()),
        (e.v3 = this.v3.toArray()),
        e
      );
    }
    fromJSON(e) {
      return (
        super.fromJSON(e),
        this.v0.fromArray(e.v0),
        this.v1.fromArray(e.v1),
        this.v2.fromArray(e.v2),
        this.v3.fromArray(e.v3),
        this
      );
    }
  },
  bo = class extends Za {
    constructor(e = new on(), t = new on()) {
      (super(), (this.isLineCurve = !0), (this.type = `LineCurve`), (this.v1 = e), (this.v2 = t));
    }
    getPoint(e, t = new on()) {
      let n = t;
      return (
        e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)),
        n
      );
    }
    getPointAt(e, t) {
      return this.getPoint(e, t);
    }
    getTangent(e, t = new on()) {
      return t.subVectors(this.v2, this.v1).normalize();
    }
    getTangentAt(e, t) {
      return this.getTangent(e, t);
    }
    copy(e) {
      return (super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this);
    }
    toJSON() {
      let e = super.toJSON();
      return ((e.v1 = this.v1.toArray()), (e.v2 = this.v2.toArray()), e);
    }
    fromJSON(e) {
      return (super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this);
    }
  },
  xo = class extends Za {
    constructor(e = new N(), t = new N()) {
      (super(), (this.isLineCurve3 = !0), (this.type = `LineCurve3`), (this.v1 = e), (this.v2 = t));
    }
    getPoint(e, t = new N()) {
      let n = t;
      return (
        e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)),
        n
      );
    }
    getPointAt(e, t) {
      return this.getPoint(e, t);
    }
    getTangent(e, t = new N()) {
      return t.subVectors(this.v2, this.v1).normalize();
    }
    getTangentAt(e, t) {
      return this.getTangent(e, t);
    }
    copy(e) {
      return (super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this);
    }
    toJSON() {
      let e = super.toJSON();
      return ((e.v1 = this.v1.toArray()), (e.v2 = this.v2.toArray()), e);
    }
    fromJSON(e) {
      return (super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this);
    }
  },
  So = class extends Za {
    constructor(e = new on(), t = new on(), n = new on()) {
      (super(),
        (this.isQuadraticBezierCurve = !0),
        (this.type = `QuadraticBezierCurve`),
        (this.v0 = e),
        (this.v1 = t),
        (this.v2 = n));
    }
    getPoint(e, t = new on()) {
      let n = t,
        r = this.v0,
        i = this.v1,
        a = this.v2;
      return (n.set(fo(e, r.x, i.x, a.x), fo(e, r.y, i.y, a.y)), n);
    }
    copy(e) {
      return (super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this);
    }
    toJSON() {
      let e = super.toJSON();
      return ((e.v0 = this.v0.toArray()), (e.v1 = this.v1.toArray()), (e.v2 = this.v2.toArray()), e);
    }
    fromJSON(e) {
      return (
        super.fromJSON(e),
        this.v0.fromArray(e.v0),
        this.v1.fromArray(e.v1),
        this.v2.fromArray(e.v2),
        this
      );
    }
  },
  Co = class extends Za {
    constructor(e = new N(), t = new N(), n = new N()) {
      (super(),
        (this.isQuadraticBezierCurve3 = !0),
        (this.type = `QuadraticBezierCurve3`),
        (this.v0 = e),
        (this.v1 = t),
        (this.v2 = n));
    }
    getPoint(e, t = new N()) {
      let n = t,
        r = this.v0,
        i = this.v1,
        a = this.v2;
      return (n.set(fo(e, r.x, i.x, a.x), fo(e, r.y, i.y, a.y), fo(e, r.z, i.z, a.z)), n);
    }
    copy(e) {
      return (super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this);
    }
    toJSON() {
      let e = super.toJSON();
      return ((e.v0 = this.v0.toArray()), (e.v1 = this.v1.toArray()), (e.v2 = this.v2.toArray()), e);
    }
    fromJSON(e) {
      return (
        super.fromJSON(e),
        this.v0.fromArray(e.v0),
        this.v1.fromArray(e.v1),
        this.v2.fromArray(e.v2),
        this
      );
    }
  },
  wo = Object.freeze({
    __proto__: null,
    ArcCurve: $a,
    CatmullRomCurve3: oo,
    CubicBezierCurve: vo,
    CubicBezierCurve3: yo,
    EllipseCurve: Qa,
    LineCurve: bo,
    LineCurve3: xo,
    QuadraticBezierCurve: So,
    QuadraticBezierCurve3: Co,
    SplineCurve: class extends Za {
      constructor(e = []) {
        (super(), (this.isSplineCurve = !0), (this.type = `SplineCurve`), (this.points = e));
      }
      getPoint(e, t = new on()) {
        let n = t,
          r = this.points,
          i = (r.length - 1) * e,
          a = Math.floor(i),
          o = i - a,
          s = r[a === 0 ? a : a - 1],
          c = r[a],
          l = r[a > r.length - 2 ? r.length - 1 : a + 1],
          u = r[a > r.length - 3 ? r.length - 1 : a + 2];
        return (n.set(so(o, s.x, c.x, l.x, u.x), so(o, s.y, c.y, l.y, u.y)), n);
      }
      copy(e) {
        (super.copy(e), (this.points = []));
        for (let t = 0, n = e.points.length; t < n; t++) {
          let n = e.points[t];
          this.points.push(n.clone());
        }
        return this;
      }
      toJSON() {
        let e = super.toJSON();
        e.points = [];
        for (let t = 0, n = this.points.length; t < n; t++) {
          let n = this.points[t];
          e.points.push(n.toArray());
        }
        return e;
      }
      fromJSON(e) {
        (super.fromJSON(e), (this.points = []));
        for (let t = 0, n = e.points.length; t < n; t++) {
          let n = e.points[t];
          this.points.push(new on().fromArray(n));
        }
        return this;
      }
    },
  }),
  To = class e extends Xa {
    constructor(e = 1, t = 0) {
      let n = (1 + Math.sqrt(5)) / 2,
        r = [
          -1,
          n,
          0,
          1,
          n,
          0,
          -1,
          -n,
          0,
          1,
          -n,
          0,
          0,
          -1,
          n,
          0,
          1,
          n,
          0,
          -1,
          -n,
          0,
          1,
          -n,
          n,
          0,
          -1,
          n,
          0,
          1,
          -n,
          0,
          -1,
          -n,
          0,
          1,
        ];
      (super(
        r,
        [
          0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3,
          9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1,
        ],
        e,
        t,
      ),
        (this.type = `IcosahedronGeometry`),
        (this.parameters = { radius: e, detail: t }));
    }
    static fromJSON(t) {
      return new e(t.radius, t.detail);
    }
  },
  Eo = class e extends pi {
    constructor(e = [new on(0, -0.5), new on(0.5, 0), new on(0, 0.5)], t = 12, n = 0, r = Math.PI * 2) {
      (super(),
        (this.type = `LatheGeometry`),
        (this.parameters = { points: e, segments: t, phiStart: n, phiLength: r }),
        (t = Math.floor(t)),
        (r = Lt(r, 0, Math.PI * 2)));
      let i = [],
        a = [],
        o = [],
        s = [],
        c = [],
        l = 1 / t,
        u = new N(),
        d = new on(),
        f = new N(),
        p = new N(),
        m = new N(),
        h = 0,
        g = 0;
      for (let t = 0; t <= e.length - 1; t++)
        switch (t) {
          case 0:
            ((h = e[t + 1].x - e[t].x),
              (g = e[t + 1].y - e[t].y),
              (f.x = g * 1),
              (f.y = -h),
              (f.z = g * 0),
              m.copy(f),
              f.normalize(),
              s.push(f.x, f.y, f.z));
            break;
          case e.length - 1:
            s.push(m.x, m.y, m.z);
            break;
          default:
            ((h = e[t + 1].x - e[t].x),
              (g = e[t + 1].y - e[t].y),
              (f.x = g * 1),
              (f.y = -h),
              (f.z = g * 0),
              p.copy(f),
              (f.x += m.x),
              (f.y += m.y),
              (f.z += m.z),
              f.normalize(),
              s.push(f.x, f.y, f.z),
              m.copy(p));
        }
      for (let i = 0; i <= t; i++) {
        let f = n + i * l * r,
          p = Math.sin(f),
          m = Math.cos(f);
        for (let n = 0; n <= e.length - 1; n++) {
          ((u.x = e[n].x * p),
            (u.y = e[n].y),
            (u.z = e[n].x * m),
            a.push(u.x, u.y, u.z),
            (d.x = i / t),
            (d.y = n / (e.length - 1)),
            o.push(d.x, d.y));
          let r = s[3 * n + 0] * p,
            l = s[3 * n + 1],
            f = s[3 * n + 0] * m;
          c.push(r, l, f);
        }
      }
      for (let n = 0; n < t; n++)
        for (let t = 0; t < e.length - 1; t++) {
          let r = t + n * e.length,
            a = r,
            o = r + e.length,
            s = r + e.length + 1,
            c = r + 1;
          (i.push(a, o, c), i.push(s, c, o));
        }
      (this.setIndex(i),
        this.setAttribute(`position`, new ti(a, 3)),
        this.setAttribute(`uv`, new ti(o, 2)),
        this.setAttribute(`normal`, new ti(c, 3)));
    }
    copy(e) {
      return (super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this);
    }
    static fromJSON(t) {
      return new e(t.points, t.segments, t.phiStart, t.phiLength);
    }
  },
  Do = class e extends pi {
    constructor(e = 1, t = 1, n = 1, r = 1) {
      (super(),
        (this.type = `PlaneGeometry`),
        (this.parameters = { width: e, height: t, widthSegments: n, heightSegments: r }));
      let i = e / 2,
        a = t / 2,
        o = Math.floor(n),
        s = Math.floor(r),
        c = o + 1,
        l = s + 1,
        u = e / o,
        d = t / s,
        f = [],
        p = [],
        m = [],
        h = [];
      for (let e = 0; e < l; e++) {
        let t = e * d - a;
        for (let n = 0; n < c; n++) {
          let r = n * u - i;
          (p.push(r, -t, 0), m.push(0, 0, 1), h.push(n / o), h.push(1 - e / s));
        }
      }
      for (let e = 0; e < s; e++)
        for (let t = 0; t < o; t++) {
          let n = t + c * e,
            r = t + c * (e + 1),
            i = t + 1 + c * (e + 1),
            a = t + 1 + c * e;
          (f.push(n, r, a), f.push(r, i, a));
        }
      (this.setIndex(f),
        this.setAttribute(`position`, new ti(p, 3)),
        this.setAttribute(`normal`, new ti(m, 3)),
        this.setAttribute(`uv`, new ti(h, 2)));
    }
    copy(e) {
      return (super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this);
    }
    static fromJSON(t) {
      return new e(t.width, t.height, t.widthSegments, t.heightSegments);
    }
  },
  Oo = class e extends pi {
    constructor(e = 1, t = 32, n = 16, r = 0, i = Math.PI * 2, a = 0, o = Math.PI) {
      (super(),
        (this.type = `SphereGeometry`),
        (this.parameters = {
          radius: e,
          widthSegments: t,
          heightSegments: n,
          phiStart: r,
          phiLength: i,
          thetaStart: a,
          thetaLength: o,
        }),
        (t = Math.max(3, Math.floor(t))),
        (n = Math.max(2, Math.floor(n))));
      let s = Math.min(a + o, Math.PI),
        c = 0,
        l = [],
        u = new N(),
        d = new N(),
        f = [],
        p = [],
        m = [],
        h = [];
      for (let f = 0; f <= n; f++) {
        let g = [],
          _ = f / n,
          v = a + _ * o,
          y = e * Math.cos(v),
          b = Math.sqrt(e * e - y * y),
          x = 0;
        f === 0 && a === 0 ? (x = 0.5 / t) : f === n && s === Math.PI && (x = -0.5 / t);
        for (let e = 0; e <= t; e++) {
          let n = e / t,
            a = r + n * i;
          ((u.x = -b * Math.cos(a)),
            (u.y = y),
            (u.z = b * Math.sin(a)),
            p.push(u.x, u.y, u.z),
            d.copy(u).normalize(),
            m.push(d.x, d.y, d.z),
            h.push(n + x, 1 - _),
            g.push(c++));
        }
        l.push(g);
      }
      for (let e = 0; e < n; e++)
        for (let r = 0; r < t; r++) {
          let t = l[e][r + 1],
            i = l[e][r],
            o = l[e + 1][r],
            c = l[e + 1][r + 1];
          ((e !== 0 || a > 0) && f.push(t, i, c), (e !== n - 1 || s < Math.PI) && f.push(i, o, c));
        }
      (this.setIndex(f),
        this.setAttribute(`position`, new ti(p, 3)),
        this.setAttribute(`normal`, new ti(m, 3)),
        this.setAttribute(`uv`, new ti(h, 2)));
    }
    copy(e) {
      return (super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this);
    }
    static fromJSON(t) {
      return new e(
        t.radius,
        t.widthSegments,
        t.heightSegments,
        t.phiStart,
        t.phiLength,
        t.thetaStart,
        t.thetaLength,
      );
    }
  },
  ko = class e extends pi {
    constructor(e = new Co(new N(-1, -1, 0), new N(-1, 1, 0), new N(1, 1, 0)), t = 64, n = 1, r = 8, i = !1) {
      (super(),
        (this.type = `TubeGeometry`),
        (this.parameters = { path: e, tubularSegments: t, radius: n, radialSegments: r, closed: i }));
      let a = e.computeFrenetFrames(t, i);
      ((this.tangents = a.tangents), (this.normals = a.normals), (this.binormals = a.binormals));
      let o = new N(),
        s = new N(),
        c = new on(),
        l = new N(),
        u = [],
        d = [],
        f = [],
        p = [];
      (m(),
        this.setIndex(p),
        this.setAttribute(`position`, new ti(u, 3)),
        this.setAttribute(`normal`, new ti(d, 3)),
        this.setAttribute(`uv`, new ti(f, 2)));
      function m() {
        for (let e = 0; e < t; e++) h(e);
        (h(i === !1 ? t : 0), _(), g());
      }
      function h(i) {
        l = e.getPointAt(i / t, l);
        let c = a.normals[i],
          f = a.binormals[i];
        for (let e = 0; e <= r; e++) {
          let t = (e / r) * Math.PI * 2,
            i = Math.sin(t),
            a = -Math.cos(t);
          ((s.x = a * c.x + i * f.x),
            (s.y = a * c.y + i * f.y),
            (s.z = a * c.z + i * f.z),
            s.normalize(),
            d.push(s.x, s.y, s.z),
            (o.x = l.x + n * s.x),
            (o.y = l.y + n * s.y),
            (o.z = l.z + n * s.z),
            u.push(o.x, o.y, o.z));
        }
      }
      function g() {
        for (let e = 1; e <= t; e++)
          for (let t = 1; t <= r; t++) {
            let n = (r + 1) * (e - 1) + (t - 1),
              i = (r + 1) * e + (t - 1),
              a = (r + 1) * e + t,
              o = (r + 1) * (e - 1) + t;
            (p.push(n, i, o), p.push(i, a, o));
          }
      }
      function _() {
        for (let e = 0; e <= t; e++)
          for (let n = 0; n <= r; n++) ((c.x = e / t), (c.y = n / r), f.push(c.x, c.y));
      }
    }
    copy(e) {
      return (super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this);
    }
    toJSON() {
      let e = super.toJSON();
      return ((e.path = this.parameters.path.toJSON()), e);
    }
    static fromJSON(t) {
      return new e(
        new wo[t.path.type]().fromJSON(t.path),
        t.tubularSegments,
        t.radius,
        t.radialSegments,
        t.closed,
      );
    }
  },
  Ao = class extends Si {
    constructor(e) {
      (super(),
        (this.isShadowMaterial = !0),
        (this.type = `ShadowMaterial`),
        (this.color = new dr(0)),
        (this.transparent = !0),
        (this.fog = !0),
        this.setValues(e));
    }
    copy(e) {
      return (super.copy(e), this.color.copy(e.color), (this.fog = e.fog), this);
    }
  },
  jo = class extends Si {
    constructor(e) {
      (super(),
        (this.isMeshStandardMaterial = !0),
        (this.type = `MeshStandardMaterial`),
        (this.defines = { STANDARD: `` }),
        (this.color = new dr(16777215)),
        (this.roughness = 1),
        (this.metalness = 0),
        (this.map = null),
        (this.lightMap = null),
        (this.lightMapIntensity = 1),
        (this.aoMap = null),
        (this.aoMapIntensity = 1),
        (this.emissive = new dr(0)),
        (this.emissiveIntensity = 1),
        (this.emissiveMap = null),
        (this.bumpMap = null),
        (this.bumpScale = 1),
        (this.normalMap = null),
        (this.normalMapType = 0),
        (this.normalScale = new on(1, 1)),
        (this.displacementMap = null),
        (this.displacementScale = 1),
        (this.displacementBias = 0),
        (this.roughnessMap = null),
        (this.metalnessMap = null),
        (this.alphaMap = null),
        (this.envMap = null),
        (this.envMapRotation = new Bn()),
        (this.envMapIntensity = 1),
        (this.wireframe = !1),
        (this.wireframeLinewidth = 1),
        (this.wireframeLinecap = `round`),
        (this.wireframeLinejoin = `round`),
        (this.flatShading = !1),
        (this.fog = !0),
        this.setValues(e));
    }
    copy(e) {
      return (
        super.copy(e),
        (this.defines = { STANDARD: `` }),
        this.color.copy(e.color),
        (this.roughness = e.roughness),
        (this.metalness = e.metalness),
        (this.map = e.map),
        (this.lightMap = e.lightMap),
        (this.lightMapIntensity = e.lightMapIntensity),
        (this.aoMap = e.aoMap),
        (this.aoMapIntensity = e.aoMapIntensity),
        this.emissive.copy(e.emissive),
        (this.emissiveMap = e.emissiveMap),
        (this.emissiveIntensity = e.emissiveIntensity),
        (this.bumpMap = e.bumpMap),
        (this.bumpScale = e.bumpScale),
        (this.normalMap = e.normalMap),
        (this.normalMapType = e.normalMapType),
        this.normalScale.copy(e.normalScale),
        (this.displacementMap = e.displacementMap),
        (this.displacementScale = e.displacementScale),
        (this.displacementBias = e.displacementBias),
        (this.roughnessMap = e.roughnessMap),
        (this.metalnessMap = e.metalnessMap),
        (this.alphaMap = e.alphaMap),
        (this.envMap = e.envMap),
        this.envMapRotation.copy(e.envMapRotation),
        (this.envMapIntensity = e.envMapIntensity),
        (this.wireframe = e.wireframe),
        (this.wireframeLinewidth = e.wireframeLinewidth),
        (this.wireframeLinecap = e.wireframeLinecap),
        (this.wireframeLinejoin = e.wireframeLinejoin),
        (this.flatShading = e.flatShading),
        (this.fog = e.fog),
        this
      );
    }
  },
  Mo = class extends jo {
    constructor(e) {
      (super(),
        (this.isMeshPhysicalMaterial = !0),
        (this.defines = { STANDARD: ``, PHYSICAL: `` }),
        (this.type = `MeshPhysicalMaterial`),
        (this.anisotropyRotation = 0),
        (this.anisotropyMap = null),
        (this.clearcoatMap = null),
        (this.clearcoatRoughness = 0),
        (this.clearcoatRoughnessMap = null),
        (this.clearcoatNormalScale = new on(1, 1)),
        (this.clearcoatNormalMap = null),
        (this.ior = 1.5),
        Object.defineProperty(this, "reflectivity", {
          get: function () {
            return Lt((2.5 * (this.ior - 1)) / (this.ior + 1), 0, 1);
          },
          set: function (e) {
            this.ior = (1 + 0.4 * e) / (1 - 0.4 * e);
          },
        }),
        (this.iridescenceMap = null),
        (this.iridescenceIOR = 1.3),
        (this.iridescenceThicknessRange = [100, 400]),
        (this.iridescenceThicknessMap = null),
        (this.sheenColor = new dr(0)),
        (this.sheenColorMap = null),
        (this.sheenRoughness = 1),
        (this.sheenRoughnessMap = null),
        (this.transmissionMap = null),
        (this.thickness = 0),
        (this.thicknessMap = null),
        (this.attenuationDistance = 1 / 0),
        (this.attenuationColor = new dr(1, 1, 1)),
        (this.specularIntensity = 1),
        (this.specularIntensityMap = null),
        (this.specularColor = new dr(1, 1, 1)),
        (this.specularColorMap = null),
        (this._anisotropy = 0),
        (this._clearcoat = 0),
        (this._dispersion = 0),
        (this._iridescence = 0),
        (this._retroreflectivity = 0),
        (this._sheen = 0),
        (this._transmission = 0),
        this.setValues(e));
    }
    get anisotropy() {
      return this._anisotropy;
    }
    set anisotropy(e) {
      (this._anisotropy > 0 != e > 0 && this.version++, (this._anisotropy = e));
    }
    get clearcoat() {
      return this._clearcoat;
    }
    set clearcoat(e) {
      (this._clearcoat > 0 != e > 0 && this.version++, (this._clearcoat = e));
    }
    get iridescence() {
      return this._iridescence;
    }
    set iridescence(e) {
      (this._iridescence > 0 != e > 0 && this.version++, (this._iridescence = e));
    }
    get dispersion() {
      return this._dispersion;
    }
    set dispersion(e) {
      (this._dispersion > 0 != e > 0 && this.version++, (this._dispersion = e));
    }
    get retroreflectivity() {
      return this._retroreflectivity;
    }
    set retroreflectivity(e) {
      (this._retroreflectivity > 0 != e > 0 && this.version++, (this._retroreflectivity = e));
    }
    get sheen() {
      return this._sheen;
    }
    set sheen(e) {
      (this._sheen > 0 != e > 0 && this.version++, (this._sheen = e));
    }
    get transmission() {
      return this._transmission;
    }
    set transmission(e) {
      (this._transmission > 0 != e > 0 && this.version++, (this._transmission = e));
    }
    copy(e) {
      return (
        super.copy(e),
        (this.defines = { STANDARD: ``, PHYSICAL: `` }),
        (this.anisotropy = e.anisotropy),
        (this.anisotropyRotation = e.anisotropyRotation),
        (this.anisotropyMap = e.anisotropyMap),
        (this.clearcoat = e.clearcoat),
        (this.clearcoatMap = e.clearcoatMap),
        (this.clearcoatRoughness = e.clearcoatRoughness),
        (this.clearcoatRoughnessMap = e.clearcoatRoughnessMap),
        (this.clearcoatNormalMap = e.clearcoatNormalMap),
        this.clearcoatNormalScale.copy(e.clearcoatNormalScale),
        (this.dispersion = e.dispersion),
        (this.ior = e.ior),
        (this.iridescence = e.iridescence),
        (this.iridescenceMap = e.iridescenceMap),
        (this.iridescenceIOR = e.iridescenceIOR),
        (this.iridescenceThicknessRange = [...e.iridescenceThicknessRange]),
        (this.iridescenceThicknessMap = e.iridescenceThicknessMap),
        (this.retroreflectivity = e.retroreflectivity),
        (this.sheen = e.sheen),
        this.sheenColor.copy(e.sheenColor),
        (this.sheenColorMap = e.sheenColorMap),
        (this.sheenRoughness = e.sheenRoughness),
        (this.sheenRoughnessMap = e.sheenRoughnessMap),
        (this.transmission = e.transmission),
        (this.transmissionMap = e.transmissionMap),
        (this.thickness = e.thickness),
        (this.thicknessMap = e.thicknessMap),
        (this.attenuationDistance = e.attenuationDistance),
        this.attenuationColor.copy(e.attenuationColor),
        (this.specularIntensity = e.specularIntensity),
        (this.specularIntensityMap = e.specularIntensityMap),
        this.specularColor.copy(e.specularColor),
        (this.specularColorMap = e.specularColorMap),
        this
      );
    }
  },
  No = class extends Si {
    constructor(e) {
      (super(),
        (this.isMeshPhongMaterial = !0),
        (this.type = `MeshPhongMaterial`),
        (this.color = new dr(16777215)),
        (this.specular = new dr(1118481)),
        (this.shininess = 30),
        (this.map = null),
        (this.lightMap = null),
        (this.lightMapIntensity = 1),
        (this.aoMap = null),
        (this.aoMapIntensity = 1),
        (this.emissive = new dr(0)),
        (this.emissiveIntensity = 1),
        (this.emissiveMap = null),
        (this.bumpMap = null),
        (this.bumpScale = 1),
        (this.normalMap = null),
        (this.normalMapType = 0),
        (this.normalScale = new on(1, 1)),
        (this.displacementMap = null),
        (this.displacementScale = 1),
        (this.displacementBias = 0),
        (this.specularMap = null),
        (this.alphaMap = null),
        (this.envMap = null),
        (this.envMapRotation = new Bn()),
        (this.combine = 0),
        (this.reflectivity = 1),
        (this.envMapIntensity = 1),
        (this.refractionRatio = 0.98),
        (this.wireframe = !1),
        (this.wireframeLinewidth = 1),
        (this.wireframeLinecap = `round`),
        (this.wireframeLinejoin = `round`),
        (this.flatShading = !1),
        (this.fog = !0),
        this.setValues(e));
    }
    copy(e) {
      return (
        super.copy(e),
        this.color.copy(e.color),
        this.specular.copy(e.specular),
        (this.shininess = e.shininess),
        (this.map = e.map),
        (this.lightMap = e.lightMap),
        (this.lightMapIntensity = e.lightMapIntensity),
        (this.aoMap = e.aoMap),
        (this.aoMapIntensity = e.aoMapIntensity),
        this.emissive.copy(e.emissive),
        (this.emissiveMap = e.emissiveMap),
        (this.emissiveIntensity = e.emissiveIntensity),
        (this.bumpMap = e.bumpMap),
        (this.bumpScale = e.bumpScale),
        (this.normalMap = e.normalMap),
        (this.normalMapType = e.normalMapType),
        this.normalScale.copy(e.normalScale),
        (this.displacementMap = e.displacementMap),
        (this.displacementScale = e.displacementScale),
        (this.displacementBias = e.displacementBias),
        (this.specularMap = e.specularMap),
        (this.alphaMap = e.alphaMap),
        (this.envMap = e.envMap),
        this.envMapRotation.copy(e.envMapRotation),
        (this.combine = e.combine),
        (this.reflectivity = e.reflectivity),
        (this.envMapIntensity = e.envMapIntensity),
        (this.refractionRatio = e.refractionRatio),
        (this.wireframe = e.wireframe),
        (this.wireframeLinewidth = e.wireframeLinewidth),
        (this.wireframeLinecap = e.wireframeLinecap),
        (this.wireframeLinejoin = e.wireframeLinejoin),
        (this.flatShading = e.flatShading),
        (this.fog = e.fog),
        this
      );
    }
  },
  Po = class extends Si {
    constructor(e) {
      (super(),
        (this.isMeshToonMaterial = !0),
        (this.defines = { TOON: `` }),
        (this.type = `MeshToonMaterial`),
        (this.color = new dr(16777215)),
        (this.map = null),
        (this.gradientMap = null),
        (this.lightMap = null),
        (this.lightMapIntensity = 1),
        (this.aoMap = null),
        (this.aoMapIntensity = 1),
        (this.emissive = new dr(0)),
        (this.emissiveIntensity = 1),
        (this.emissiveMap = null),
        (this.bumpMap = null),
        (this.bumpScale = 1),
        (this.normalMap = null),
        (this.normalMapType = 0),
        (this.normalScale = new on(1, 1)),
        (this.displacementMap = null),
        (this.displacementScale = 1),
        (this.displacementBias = 0),
        (this.alphaMap = null),
        (this.wireframe = !1),
        (this.wireframeLinewidth = 1),
        (this.wireframeLinecap = `round`),
        (this.wireframeLinejoin = `round`),
        (this.fog = !0),
        this.setValues(e));
    }
    copy(e) {
      return (
        super.copy(e),
        this.color.copy(e.color),
        (this.map = e.map),
        (this.gradientMap = e.gradientMap),
        (this.lightMap = e.lightMap),
        (this.lightMapIntensity = e.lightMapIntensity),
        (this.aoMap = e.aoMap),
        (this.aoMapIntensity = e.aoMapIntensity),
        this.emissive.copy(e.emissive),
        (this.emissiveMap = e.emissiveMap),
        (this.emissiveIntensity = e.emissiveIntensity),
        (this.bumpMap = e.bumpMap),
        (this.bumpScale = e.bumpScale),
        (this.normalMap = e.normalMap),
        (this.normalMapType = e.normalMapType),
        this.normalScale.copy(e.normalScale),
        (this.displacementMap = e.displacementMap),
        (this.displacementScale = e.displacementScale),
        (this.displacementBias = e.displacementBias),
        (this.alphaMap = e.alphaMap),
        (this.wireframe = e.wireframe),
        (this.wireframeLinewidth = e.wireframeLinewidth),
        (this.wireframeLinecap = e.wireframeLinecap),
        (this.wireframeLinejoin = e.wireframeLinejoin),
        (this.fog = e.fog),
        this
      );
    }
  },
  Fo = class extends Si {
    constructor(e) {
      (super(),
        (this.isMeshNormalMaterial = !0),
        (this.type = `MeshNormalMaterial`),
        (this.bumpMap = null),
        (this.bumpScale = 1),
        (this.normalMap = null),
        (this.normalMapType = 0),
        (this.normalScale = new on(1, 1)),
        (this.displacementMap = null),
        (this.displacementScale = 1),
        (this.displacementBias = 0),
        (this.wireframe = !1),
        (this.wireframeLinewidth = 1),
        (this.flatShading = !1),
        this.setValues(e));
    }
    copy(e) {
      return (
        super.copy(e),
        (this.bumpMap = e.bumpMap),
        (this.bumpScale = e.bumpScale),
        (this.normalMap = e.normalMap),
        (this.normalMapType = e.normalMapType),
        this.normalScale.copy(e.normalScale),
        (this.displacementMap = e.displacementMap),
        (this.displacementScale = e.displacementScale),
        (this.displacementBias = e.displacementBias),
        (this.wireframe = e.wireframe),
        (this.wireframeLinewidth = e.wireframeLinewidth),
        (this.flatShading = e.flatShading),
        this
      );
    }
  },
  Io = class extends Si {
    constructor(e) {
      (super(),
        (this.isMeshLambertMaterial = !0),
        (this.type = `MeshLambertMaterial`),
        (this.color = new dr(16777215)),
        (this.map = null),
        (this.lightMap = null),
        (this.lightMapIntensity = 1),
        (this.aoMap = null),
        (this.aoMapIntensity = 1),
        (this.emissive = new dr(0)),
        (this.emissiveIntensity = 1),
        (this.emissiveMap = null),
        (this.bumpMap = null),
        (this.bumpScale = 1),
        (this.normalMap = null),
        (this.normalMapType = 0),
        (this.normalScale = new on(1, 1)),
        (this.displacementMap = null),
        (this.displacementScale = 1),
        (this.displacementBias = 0),
        (this.specularMap = null),
        (this.alphaMap = null),
        (this.envMap = null),
        (this.envMapRotation = new Bn()),
        (this.combine = 0),
        (this.reflectivity = 1),
        (this.envMapIntensity = 1),
        (this.refractionRatio = 0.98),
        (this.wireframe = !1),
        (this.wireframeLinewidth = 1),
        (this.wireframeLinecap = `round`),
        (this.wireframeLinejoin = `round`),
        (this.flatShading = !1),
        (this.fog = !0),
        this.setValues(e));
    }
    copy(e) {
      return (
        super.copy(e),
        this.color.copy(e.color),
        (this.map = e.map),
        (this.lightMap = e.lightMap),
        (this.lightMapIntensity = e.lightMapIntensity),
        (this.aoMap = e.aoMap),
        (this.aoMapIntensity = e.aoMapIntensity),
        this.emissive.copy(e.emissive),
        (this.emissiveMap = e.emissiveMap),
        (this.emissiveIntensity = e.emissiveIntensity),
        (this.bumpMap = e.bumpMap),
        (this.bumpScale = e.bumpScale),
        (this.normalMap = e.normalMap),
        (this.normalMapType = e.normalMapType),
        this.normalScale.copy(e.normalScale),
        (this.displacementMap = e.displacementMap),
        (this.displacementScale = e.displacementScale),
        (this.displacementBias = e.displacementBias),
        (this.specularMap = e.specularMap),
        (this.alphaMap = e.alphaMap),
        (this.envMap = e.envMap),
        this.envMapRotation.copy(e.envMapRotation),
        (this.combine = e.combine),
        (this.reflectivity = e.reflectivity),
        (this.envMapIntensity = e.envMapIntensity),
        (this.refractionRatio = e.refractionRatio),
        (this.wireframe = e.wireframe),
        (this.wireframeLinewidth = e.wireframeLinewidth),
        (this.wireframeLinecap = e.wireframeLinecap),
        (this.wireframeLinejoin = e.wireframeLinejoin),
        (this.flatShading = e.flatShading),
        (this.fog = e.fog),
        this
      );
    }
  },
  Lo = class extends Si {
    constructor(e) {
      (super(),
        (this.isMeshMatcapMaterial = !0),
        (this.defines = { MATCAP: `` }),
        (this.type = `MeshMatcapMaterial`),
        (this.color = new dr(16777215)),
        (this.matcap = null),
        (this.map = null),
        (this.bumpMap = null),
        (this.bumpScale = 1),
        (this.normalMap = null),
        (this.normalMapType = 0),
        (this.normalScale = new on(1, 1)),
        (this.displacementMap = null),
        (this.displacementScale = 1),
        (this.displacementBias = 0),
        (this.alphaMap = null),
        (this.wireframe = !1),
        (this.wireframeLinewidth = 1),
        (this.flatShading = !1),
        (this.fog = !0),
        this.setValues(e));
    }
    copy(e) {
      return (
        super.copy(e),
        (this.defines = { MATCAP: `` }),
        this.color.copy(e.color),
        (this.matcap = e.matcap),
        (this.map = e.map),
        (this.bumpMap = e.bumpMap),
        (this.bumpScale = e.bumpScale),
        (this.normalMap = e.normalMap),
        (this.normalMapType = e.normalMapType),
        this.normalScale.copy(e.normalScale),
        (this.displacementMap = e.displacementMap),
        (this.displacementScale = e.displacementScale),
        (this.displacementBias = e.displacementBias),
        (this.alphaMap = e.alphaMap),
        (this.wireframe = e.wireframe),
        (this.wireframeLinewidth = e.wireframeLinewidth),
        (this.flatShading = e.flatShading),
        (this.fog = e.fog),
        this
      );
    }
  },
  Ro = class extends ba {
    constructor(e) {
      (super(),
        (this.isLineDashedMaterial = !0),
        (this.type = `LineDashedMaterial`),
        (this.scale = 1),
        (this.dashSize = 3),
        (this.gapSize = 1),
        this.setValues(e));
    }
    copy(e) {
      return (
        super.copy(e),
        (this.scale = e.scale),
        (this.dashSize = e.dashSize),
        (this.gapSize = e.gapSize),
        this
      );
    }
  };
function zo(e, t) {
  return !e || e.constructor === t
    ? e
    : typeof t.BYTES_PER_ELEMENT == `number`
      ? new t(e)
      : Array.prototype.slice.call(e);
}
function Bo(e) {
  return e !== void 0 && e.inTangents !== void 0 && e.outTangents !== void 0;
}
function Vo(e) {
  function t(t, n) {
    return e[t] - e[n];
  }
  let n = e.length,
    r = Array(n);
  for (let e = 0; e !== n; ++e) r[e] = e;
  return (r.sort(t), r);
}
function Ho(e, t, n) {
  let r = e.length,
    i = new e.constructor(r);
  for (let a = 0, o = 0; o !== r; ++a) {
    let r = n[a] * t;
    for (let n = 0; n !== t; ++n) i[o++] = e[r + n];
  }
  return i;
}
function Uo(e, t, n, r) {
  let i = 1,
    a = e[0];
  for (; a !== void 0 && a[r] === void 0;) a = e[i++];
  if (a === void 0) return;
  let o = a[r];
  if (o !== void 0) {
    if (Array.isArray(o))
      do ((o = a[r]), o !== void 0 && (t.push(a.time), n.push(...o)), (a = e[i++]));
      while (a !== void 0);
    else if (o.toArray !== void 0)
      do ((o = a[r]), o !== void 0 && (t.push(a.time), o.toArray(n, n.length)), (a = e[i++]));
      while (a !== void 0);
    else
      do ((o = a[r]), o !== void 0 && (t.push(a.time), n.push(o)), (a = e[i++]));
      while (a !== void 0);
  }
}
var Wo = class {
    constructor(e, t, n, r) {
      ((this.parameterPositions = e),
        (this._cachedIndex = 0),
        (this.resultBuffer = r === void 0 ? new t.constructor(n) : r),
        (this.sampleValues = t),
        (this.valueSize = n),
        (this.settings = null),
        (this.DefaultSettings_ = {}));
    }
    evaluate(e) {
      let t = this.parameterPositions,
        n = this._cachedIndex,
        r = t[n],
        i = t[n - 1];
      validate_interval: {
        seek: {
          let a;
          linear_scan: {
            forward_scan: if (!(e < r)) {
              for (let a = n + 2; ;) {
                if (r === void 0) {
                  if (e < i) break forward_scan;
                  return ((n = t.length), (this._cachedIndex = n), this.copySampleValue_(n - 1));
                }
                if (n === a) break;
                if (((i = r), (r = t[++n]), e < r)) break seek;
              }
              a = t.length;
              break linear_scan;
            }
            if (!(e >= i)) {
              let o = t[1];
              e < o && ((n = 2), (i = o));
              for (let a = n - 2; ;) {
                if (i === void 0) return ((this._cachedIndex = 0), this.copySampleValue_(0));
                if (n === a) break;
                if (((r = i), (i = t[--n - 1]), e >= i)) break seek;
              }
              ((a = n), (n = 0));
              break linear_scan;
            }
            break validate_interval;
          }
          for (; n < a;) {
            let r = (n + a) >>> 1;
            e < t[r] ? (a = r) : (n = r + 1);
          }
          if (((r = t[n]), (i = t[n - 1]), i === void 0))
            return ((this._cachedIndex = 0), this.copySampleValue_(0));
          if (r === void 0) return ((n = t.length), (this._cachedIndex = n), this.copySampleValue_(n - 1));
        }
        ((this._cachedIndex = n), this.intervalChanged_(n, i, r));
      }
      return this.interpolate_(n, i, e, r);
    }
    getSettings_() {
      return this.settings || this.DefaultSettings_;
    }
    copySampleValue_(e) {
      let t = this.resultBuffer,
        n = this.sampleValues,
        r = this.valueSize,
        i = e * r;
      for (let e = 0; e !== r; ++e) t[e] = n[i + e];
      return t;
    }
    interpolate_() {
      throw Error(`THREE.Interpolant: Call to abstract method.`);
    }
    intervalChanged_() {}
  },
  Go = class extends Wo {
    constructor(e, t, n, r) {
      (super(e, t, n, r),
        (this._weightPrev = -0),
        (this._offsetPrev = -0),
        (this._weightNext = -0),
        (this._offsetNext = -0),
        (this.DefaultSettings_ = { endingStart: Xe, endingEnd: Xe }));
    }
    intervalChanged_(e, t, n) {
      let r = this.parameterPositions,
        i = e - 2,
        a = e + 1,
        o = r[i],
        s = r[a];
      if (o === void 0)
        switch (this.getSettings_().endingStart) {
          case Ze:
            ((i = e), (o = 2 * t - n));
            break;
          case Qe:
            ((i = r.length - 2), (o = t + r[i] - r[i + 1]));
            break;
          default:
            ((i = e), (o = n));
        }
      if (s === void 0)
        switch (this.getSettings_().endingEnd) {
          case Ze:
            ((a = e), (s = 2 * n - t));
            break;
          case Qe:
            ((a = 1), (s = n + r[1] - r[0]));
            break;
          default:
            ((a = e - 1), (s = t));
        }
      let c = (n - t) * 0.5,
        l = this.valueSize;
      ((this._weightPrev = c / (t - o)),
        (this._weightNext = c / (s - n)),
        (this._offsetPrev = i * l),
        (this._offsetNext = a * l));
    }
    interpolate_(e, t, n, r) {
      let i = this.resultBuffer,
        a = this.sampleValues,
        o = this.valueSize,
        s = e * o,
        c = s - o,
        l = this._offsetPrev,
        u = this._offsetNext,
        d = this._weightPrev,
        f = this._weightNext,
        p = (n - t) / (r - t),
        m = p * p,
        h = m * p,
        g = -d * h + 2 * d * m - d * p,
        _ = (1 + d) * h + (-1.5 - 2 * d) * m + (-0.5 + d) * p + 1,
        v = (-1 - f) * h + (1.5 + f) * m + 0.5 * p,
        y = f * h - f * m;
      for (let e = 0; e !== o; ++e) i[e] = g * a[l + e] + _ * a[c + e] + v * a[s + e] + y * a[u + e];
      return i;
    }
  },
  Ko = class extends Wo {
    constructor(e, t, n, r) {
      super(e, t, n, r);
    }
    interpolate_(e, t, n, r) {
      let i = this.resultBuffer,
        a = this.sampleValues,
        o = this.valueSize,
        s = e * o,
        c = s - o,
        l = (n - t) / (r - t),
        u = 1 - l;
      for (let e = 0; e !== o; ++e) i[e] = a[c + e] * u + a[s + e] * l;
      return i;
    }
  },
  qo = class extends Wo {
    constructor(e, t, n, r) {
      super(e, t, n, r);
    }
    interpolate_(e) {
      return this.copySampleValue_(e - 1);
    }
  },
  Jo = class extends Wo {
    interpolate_(e, t, n, r) {
      let i = this.resultBuffer,
        a = this.sampleValues,
        o = this.valueSize,
        s = e * o,
        c = s - o,
        l = this.inTangents,
        u = this.outTangents;
      if (!l || !u) {
        let e = (n - t) / (r - t),
          l = 1 - e;
        for (let t = 0; t !== o; ++t) i[t] = a[c + t] * l + a[s + t] * e;
        return i;
      }
      let d = o * 2,
        f = e - 1;
      for (let p = 0; p !== o; ++p) {
        let o = a[c + p],
          m = a[s + p],
          h = f * d + p * 2,
          g = u[h],
          _ = u[h + 1],
          v = e * d + p * 2,
          y = l[v],
          b = l[v + 1],
          x = Zo(n, t, g, y, r);
        i[p] = Yo(x, o, _, b, m);
      }
      return i;
    }
  };
function Yo(e, t, n, r, i) {
  let a = 1 - e;
  return a * a * a * t + 3 * a * a * e * n + 3 * a * e * e * r + e * e * e * i;
}
function Xo(e, t, n, r, i) {
  let a = 1 - e;
  return 3 * a * a * (n - t) + 6 * a * e * (r - n) + 3 * e * e * (i - r);
}
function Zo(e, t, n, r, i) {
  let a = (e - t) / (i - t);
  for (let o = 0; o < 8; o++) {
    let o = Yo(a, t, n, r, i) - e;
    if (Math.abs(o) < 1e-10) break;
    let s = Xo(a, t, n, r, i);
    if (Math.abs(s) < 1e-10) break;
    a = Math.max(0, Math.min(1, a - o / s));
  }
  return a;
}
var Qo = class {
  constructor(e, t, n, r) {
    if (e === void 0) throw Error(`THREE.KeyframeTrack: track name is undefined`);
    if (t === void 0 || t.length === 0) throw Error(`THREE.KeyframeTrack: no keyframes in track named ` + e);
    ((this.name = e),
      (this.times = zo(t, this.TimeBufferType)),
      (this.values = zo(n, this.ValueBufferType)),
      this.setInterpolation(r || this.DefaultInterpolation));
  }
  static toJSON(e) {
    let t = e.constructor,
      n;
    if (t.toJSON !== this.toJSON) n = t.toJSON(e);
    else {
      n = { name: e.name, times: zo(e.times, Array), values: zo(e.values, Array) };
      let t = e.getInterpolation();
      (t !== e.DefaultInterpolation && (n.interpolation = t),
        Bo(e.settings) &&
          (n.settings = {
            inTangents: zo(e.settings.inTangents, Array),
            outTangents: zo(e.settings.outTangents, Array),
          }));
    }
    return ((n.type = e.ValueTypeName), n);
  }
  InterpolantFactoryMethodDiscrete(e) {
    return new qo(this.times, this.values, this.getValueSize(), e);
  }
  InterpolantFactoryMethodLinear(e) {
    return new Ko(this.times, this.values, this.getValueSize(), e);
  }
  InterpolantFactoryMethodSmooth(e) {
    return new Go(this.times, this.values, this.getValueSize(), e);
  }
  InterpolantFactoryMethodBezier(e) {
    let t = new Jo(this.times, this.values, this.getValueSize(), e);
    return (
      this.settings &&
        ((t.inTangents = this.settings.inTangents), (t.outTangents = this.settings.outTangents)),
      t
    );
  }
  setInterpolation(e) {
    let t;
    switch (e) {
      case Ke:
        t = this.InterpolantFactoryMethodDiscrete;
        break;
      case qe:
        t = this.InterpolantFactoryMethodLinear;
        break;
      case Je:
        t = this.InterpolantFactoryMethodSmooth;
        break;
      case Ye:
        t = this.InterpolantFactoryMethodBezier;
    }
    if (t === void 0) {
      let t = `unsupported interpolation for ` + this.ValueTypeName + ` keyframe track named ` + this.name;
      if (this.createInterpolant === void 0) {
        if (e !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
        else throw Error(t);
      }
      return (Et(`KeyframeTrack:`, t), this);
    }
    return ((this.createInterpolant = t), this);
  }
  getInterpolation() {
    switch (this.createInterpolant) {
      case this.InterpolantFactoryMethodDiscrete:
        return Ke;
      case this.InterpolantFactoryMethodLinear:
        return qe;
      case this.InterpolantFactoryMethodSmooth:
        return Je;
      case this.InterpolantFactoryMethodBezier:
        return Ye;
    }
  }
  getValueSize() {
    return this.values.length / this.times.length;
  }
  shift(e) {
    if (e !== 0) {
      let t = this.times;
      for (let n = 0, r = t.length; n !== r; ++n) t[n] += e;
    }
    return this;
  }
  scale(e) {
    if (e !== 1) {
      let t = this.times;
      for (let n = 0, r = t.length; n !== r; ++n) t[n] *= e;
      Bo(this.settings) && ($o(this.settings.inTangents, e), $o(this.settings.outTangents, e));
    }
    return this;
  }
  trim(e, t) {
    let n = this.times,
      r = n.length,
      i = 0,
      a = r - 1;
    for (; i !== r && n[i] < e;) ++i;
    for (; a !== -1 && n[a] > t;) --a;
    if ((++a, i !== 0 || a !== r)) {
      i >= a && ((a = Math.max(a, 1)), (i = a - 1));
      let e = this.getValueSize();
      ((this.times = n.slice(i, a)), (this.values = this.values.slice(i * e, a * e)));
    }
    return this;
  }
  validate() {
    let e = !0,
      t = this.getValueSize();
    t - Math.floor(t) !== 0 && (Dt(`KeyframeTrack: Invalid value size in track.`, this), (e = !1));
    let n = this.times,
      r = this.values,
      i = n.length;
    i === 0 && (Dt(`KeyframeTrack: Track is empty.`, this), (e = !1));
    let a = null;
    for (let t = 0; t !== i; t++) {
      let r = n[t];
      if (typeof r == `number` && isNaN(r)) {
        (Dt(`KeyframeTrack: Time is not a valid number.`, this, t, r), (e = !1));
        break;
      }
      if (a !== null && a > r) {
        (Dt(`KeyframeTrack: Out of order keys.`, this, t, r, a), (e = !1));
        break;
      }
      a = r;
    }
    if (r !== void 0 && bt(r))
      for (let t = 0, n = r.length; t !== n; ++t) {
        let n = r[t];
        if (isNaN(n)) {
          (Dt(`KeyframeTrack: Value is not a valid number.`, this, t, n), (e = !1));
          break;
        }
      }
    return e;
  }
  optimize() {
    let e = this.times.slice(),
      t = this.values.slice(),
      n = this.getValueSize(),
      r = this.getInterpolation() === Je,
      i = e.length - 1,
      a = 1;
    for (let o = 1; o < i; ++o) {
      let i = !1,
        s = e[o];
      if (s !== e[o + 1] && (o !== 1 || s !== e[0])) {
        if (r) i = !0;
        else {
          let e = o * n,
            r = e - n,
            a = e + n;
          for (let o = 0; o !== n; ++o) {
            let n = t[e + o];
            if (n !== t[r + o] || n !== t[a + o]) {
              i = !0;
              break;
            }
          }
        }
      }
      if (i) {
        if (o !== a) {
          e[a] = e[o];
          let r = o * n,
            i = a * n;
          for (let e = 0; e !== n; ++e) t[i + e] = t[r + e];
        }
        ++a;
      }
    }
    if (i > 0) {
      e[a] = e[i];
      for (let e = i * n, r = a * n, o = 0; o !== n; ++o) t[r + o] = t[e + o];
      ++a;
    }
    return (
      a === e.length
        ? ((this.times = e), (this.values = t))
        : ((this.times = e.slice(0, a)), (this.values = t.slice(0, a * n))),
      this
    );
  }
  clone() {
    let e = this.times.slice(),
      t = this.values.slice(),
      n = this.constructor,
      r = new n(this.name, e, t);
    return (
      (r.createInterpolant = this.createInterpolant),
      Bo(this.settings) &&
        (r.settings = {
          inTangents: this.settings.inTangents.slice(),
          outTangents: this.settings.outTangents.slice(),
        }),
      r
    );
  }
};
function $o(e, t) {
  for (let n = 0, r = e.length; n !== r; n += 2) e[n] *= t;
}
((Qo.prototype.ValueTypeName = ``),
  (Qo.prototype.TimeBufferType = Float32Array),
  (Qo.prototype.ValueBufferType = Float32Array),
  (Qo.prototype.DefaultInterpolation = qe));
var es = class extends Qo {
  constructor(e, t, n) {
    super(e, t, n);
  }
};
((es.prototype.ValueTypeName = `bool`),
  (es.prototype.ValueBufferType = Array),
  (es.prototype.DefaultInterpolation = Ke),
  (es.prototype.InterpolantFactoryMethodLinear = void 0),
  (es.prototype.InterpolantFactoryMethodSmooth = void 0));
var ts = class extends Qo {
  constructor(e, t, n, r) {
    super(e, t, n, r);
  }
};
ts.prototype.ValueTypeName = `color`;
var ns = class extends Qo {
  constructor(e, t, n, r) {
    super(e, t, n, r);
  }
};
ns.prototype.ValueTypeName = `number`;
var rs = class extends Wo {
    constructor(e, t, n, r) {
      super(e, t, n, r);
    }
    interpolate_(e, t, n, r) {
      let i = this.resultBuffer,
        a = this.sampleValues,
        o = this.valueSize,
        s = (n - t) / (r - t),
        c = e * o;
      for (let e = c + o; c !== e; c += 4) sn.slerpFlat(i, 0, a, c - o, a, c, s);
      return i;
    }
  },
  is = class extends Qo {
    constructor(e, t, n, r) {
      super(e, t, n, r);
    }
    InterpolantFactoryMethodLinear(e) {
      return new rs(this.times, this.values, this.getValueSize(), e);
    }
  };
((is.prototype.ValueTypeName = `quaternion`), (is.prototype.InterpolantFactoryMethodSmooth = void 0));
var as = class extends Qo {
  constructor(e, t, n) {
    super(e, t, n);
  }
};
((as.prototype.ValueTypeName = `string`),
  (as.prototype.ValueBufferType = Array),
  (as.prototype.DefaultInterpolation = Ke),
  (as.prototype.InterpolantFactoryMethodLinear = void 0),
  (as.prototype.InterpolantFactoryMethodSmooth = void 0));
var os = class extends Qo {
  constructor(e, t, n, r) {
    super(e, t, n, r);
  }
};
os.prototype.ValueTypeName = `vector`;
var ss = class {
  constructor(e = ``, t = -1, n = [], r = $e) {
    ((this.name = e),
      (this.tracks = n),
      (this.duration = t),
      (this.blendMode = r),
      (this.uuid = It()),
      (this.userData = {}),
      this.duration < 0 && this.resetDuration());
  }
  static parse(e) {
    let t = [],
      n = e.tracks,
      r = 1 / (e.fps || 1);
    for (let e = 0, i = n.length; e !== i; ++e) t.push(ls(n[e]).scale(r));
    let i = new this(e.name, e.duration, t, e.blendMode);
    return ((i.uuid = e.uuid), (i.userData = JSON.parse(e.userData || `{}`)), i);
  }
  static toJSON(e) {
    let t = [],
      n = e.tracks,
      r = {
        name: e.name,
        duration: e.duration,
        tracks: t,
        uuid: e.uuid,
        blendMode: e.blendMode,
        userData: JSON.stringify(e.userData),
      };
    for (let e = 0, r = n.length; e !== r; ++e) t.push(Qo.toJSON(n[e]));
    return r;
  }
  static CreateFromMorphTargetSequence(e, t, n, r) {
    let i = t.length,
      a = [];
    for (let e = 0; e < i; e++) {
      let o = [],
        s = [];
      (o.push((e + i - 1) % i, e, (e + 1) % i), s.push(0, 1, 0));
      let c = Vo(o);
      ((o = Ho(o, 1, c)),
        (s = Ho(s, 1, c)),
        !r && o[0] === 0 && (o.push(i), s.push(s[0])),
        a.push(new ns(`.morphTargetInfluences[` + t[e].name + `]`, o, s).scale(1 / n)));
    }
    return new this(e, -1, a);
  }
  static findByName(e, t) {
    let n = e;
    if (!Array.isArray(e)) {
      let t = e;
      n = (t.geometry && t.geometry.animations) || t.animations;
    }
    for (let e = 0; e < n.length; e++) if (n[e].name === t) return n[e];
    return null;
  }
  static CreateClipsFromMorphTargetSequences(e, t, n) {
    let r = {},
      i = /^([\w-]*?)([\d]+)$/;
    for (let t = 0, n = e.length; t < n; t++) {
      let n = e[t],
        a = n.name.match(i);
      if (a && a.length > 1) {
        let e = a[1],
          t = r[e];
        (t || (r[e] = t = []), t.push(n));
      }
    }
    let a = [];
    for (let e in r) a.push(this.CreateFromMorphTargetSequence(e, r[e], t, n));
    return a;
  }
  resetDuration() {
    let e = this.tracks,
      t = 0;
    for (let n = 0, r = e.length; n !== r; ++n) {
      let e = this.tracks[n];
      t = Math.max(t, e.times[e.times.length - 1]);
    }
    return ((this.duration = t), this);
  }
  trim() {
    for (let e = 0; e < this.tracks.length; e++) this.tracks[e].trim(0, this.duration);
    return this;
  }
  validate() {
    let e = !0;
    for (let t = 0; t < this.tracks.length; t++) e &&= this.tracks[t].validate();
    return e;
  }
  optimize() {
    for (let e = 0; e < this.tracks.length; e++) this.tracks[e].optimize();
    return this;
  }
  clone() {
    let e = [];
    for (let t = 0; t < this.tracks.length; t++) e.push(this.tracks[t].clone());
    let t = new this.constructor(this.name, this.duration, e, this.blendMode);
    return ((t.userData = JSON.parse(JSON.stringify(this.userData))), t);
  }
  toJSON() {
    return this.constructor.toJSON(this);
  }
};
function cs(e) {
  switch (e.toLowerCase()) {
    case `scalar`:
    case `double`:
    case `float`:
    case `number`:
    case `integer`:
      return ns;
    case `vector`:
    case `vector2`:
    case `vector3`:
    case `vector4`:
      return os;
    case `color`:
      return ts;
    case `quaternion`:
      return is;
    case `bool`:
    case `boolean`:
      return es;
    case `string`:
      return as;
  }
  throw Error(`THREE.KeyframeTrack: Unsupported typeName: ` + e);
}
function ls(e) {
  if (e.type === void 0) throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);
  let t = cs(e.type);
  if (e.times === void 0) {
    let t = [],
      n = [];
    (Uo(e.keys, t, n, `value`), (e.times = t), (e.values = n));
  }
  let n;
  return (
    (n = t.parse === void 0 ? new t(e.name, e.times, e.values, e.interpolation) : t.parse(e)),
    Bo(e.settings) &&
      (n.settings = {
        inTangents: zo(e.settings.inTangents, Float32Array),
        outTangents: zo(e.settings.outTangents, Float32Array),
      }),
    n
  );
}
var us = {
  enabled: !1,
  files: {},
  add: function (e, t) {
    this.enabled !== !1 && (ds(e) || (this.files[e] = t));
  },
  get: function (e) {
    if (this.enabled !== !1 && !ds(e)) return this.files[e];
  },
  remove: function (e) {
    delete this.files[e];
  },
  clear: function () {
    this.files = {};
  },
};
function ds(e) {
  try {
    let t = e.slice(e.indexOf(`:`) + 1);
    return new URL(t).protocol === `blob:`;
  } catch {
    return !1;
  }
}
var fs = class {
    constructor(e, t, n) {
      let r = this,
        i = !1,
        a = 0,
        o = 0,
        s,
        c = [];
      ((this.onStart = void 0),
        (this.onLoad = e),
        (this.onProgress = t),
        (this.onError = n),
        (this._abortController = null),
        (this.itemStart = function (e) {
          (o++, i === !1 && r.onStart !== void 0 && r.onStart(e, a, o), (i = !0));
        }),
        (this.itemEnd = function (e) {
          (a++,
            r.onProgress !== void 0 && r.onProgress(e, a, o),
            a === o && ((i = !1), r.onLoad !== void 0 && r.onLoad()));
        }),
        (this.itemError = function (e) {
          r.onError !== void 0 && r.onError(e);
        }),
        (this.resolveURL = function (e) {
          return ((e = e.normalize(`NFC`)), s ? s(e) : e);
        }),
        (this.setURLModifier = function (e) {
          return ((s = e), this);
        }),
        (this.addHandler = function (e, t) {
          return (c.push(e, t), this);
        }),
        (this.removeHandler = function (e) {
          let t = c.indexOf(e);
          return (t !== -1 && c.splice(t, 2), this);
        }),
        (this.getHandler = function (e) {
          for (let t = 0, n = c.length; t < n; t += 2) {
            let n = c[t],
              r = c[t + 1];
            if ((n.global && (n.lastIndex = 0), n.test(e))) return r;
          }
          return null;
        }),
        (this.abort = function () {
          return (this.abortController.abort(), (this._abortController = null), this);
        }));
    }
    get abortController() {
      return ((this._abortController ||= new AbortController()), this._abortController);
    }
  },
  ps = new fs(),
  ms = class {
    constructor(e) {
      ((this.manager = e === void 0 ? ps : e),
        (this.crossOrigin = `anonymous`),
        (this.withCredentials = !1),
        (this.path = ``),
        (this.resourcePath = ``),
        (this.requestHeader = {}),
        typeof __THREE_DEVTOOLS__ < `u` &&
          __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`, { detail: this })));
    }
    load() {}
    loadAsync(e, t) {
      let n = this;
      return new Promise(function (r, i) {
        n.load(e, r, t, i);
      });
    }
    parse() {}
    setCrossOrigin(e) {
      return ((this.crossOrigin = e), this);
    }
    setWithCredentials(e) {
      return ((this.withCredentials = e), this);
    }
    setPath(e) {
      return ((this.path = e), this);
    }
    setResourcePath(e) {
      return ((this.resourcePath = e), this);
    }
    setRequestHeader(e) {
      return ((this.requestHeader = e), this);
    }
    abort() {
      return this;
    }
  };
ms.DEFAULT_MATERIAL_NAME = `__DEFAULT`;
var hs = {},
  gs = class extends Error {
    constructor(e, t) {
      (super(e), (this.response = t));
    }
  },
  _s = class extends ms {
    constructor(e) {
      (super(e),
        (this.mimeType = ``),
        (this.responseType = ``),
        (this._abortController = new AbortController()));
    }
    load(e, t, n, r) {
      (e === void 0 && (e = ``),
        this.path !== void 0 && (e = this.path + e),
        (e = this.manager.resolveURL(e)));
      let i = us.get(`file:${e}`);
      if (i !== void 0) {
        (this.manager.itemStart(e),
          setTimeout(() => {
            (t && t(i), this.manager.itemEnd(e));
          }, 0));
        return;
      }
      if (hs[e] !== void 0) {
        hs[e].push({ onLoad: t, onProgress: n, onError: r });
        return;
      }
      ((hs[e] = []), hs[e].push({ onLoad: t, onProgress: n, onError: r }));
      let a = new Request(e, {
          headers: new Headers(this.requestHeader),
          credentials: this.withCredentials ? `include` : `same-origin`,
          signal:
            typeof AbortSignal.any == `function`
              ? AbortSignal.any([this._abortController.signal, this.manager.abortController.signal])
              : this._abortController.signal,
        }),
        o = this.mimeType,
        s = this.responseType;
      (fetch(a)
        .then((t) => {
          if (t.status === 200 || t.status === 0) {
            if (
              (t.status === 0 && Et(`FileLoader: HTTP Status 0 received.`),
              typeof ReadableStream > `u` || t.body === void 0 || t.body.getReader === void 0)
            )
              return t;
            let n = hs[e],
              r = t.body.getReader(),
              i = t.headers.get(`X-File-Size`) || t.headers.get(`Content-Length`),
              a = i ? parseInt(i) : 0,
              o = a !== 0,
              s = 0,
              c = new ReadableStream({
                start(e) {
                  t();
                  function t() {
                    r.read().then(
                      ({ done: r, value: i }) => {
                        if (r) e.close();
                        else {
                          s += i.byteLength;
                          let r = new ProgressEvent(`progress`, { lengthComputable: o, loaded: s, total: a });
                          for (let e = 0, t = n.length; e < t; e++) {
                            let t = n[e];
                            t.onProgress && t.onProgress(r);
                          }
                          (e.enqueue(i), t());
                        }
                      },
                      (t) => {
                        e.error(t);
                      },
                    );
                  }
                },
              });
            return new Response(c);
          }
          throw new gs(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`, t);
        })
        .then((e) => {
          switch (s) {
            case `arraybuffer`:
              return e.arrayBuffer();
            case `blob`:
              return e.blob();
            case `document`:
              return e.text().then((e) => new DOMParser().parseFromString(e, o));
            case `json`:
              return e.json();
            default:
              if (o === ``) return e.text();
              {
                let t = /charset="?([^;"\s]*)"?/i.exec(o),
                  n = t && t[1] ? t[1].toLowerCase() : void 0,
                  r = new TextDecoder(n);
                return e.arrayBuffer().then((e) => r.decode(e));
              }
          }
        })
        .then((t) => {
          us.add(`file:${e}`, t);
          let n = hs[e];
          delete hs[e];
          for (let e = 0, r = n.length; e < r; e++) {
            let r = n[e];
            r.onLoad && r.onLoad(t);
          }
        })
        .catch((t) => {
          let n = hs[e];
          if (n === void 0) throw (this.manager.itemError(e), t);
          delete hs[e];
          for (let e = 0, r = n.length; e < r; e++) {
            let r = n[e];
            r.onError && r.onError(t);
          }
          this.manager.itemError(e);
        })
        .finally(() => {
          this.manager.itemEnd(e);
        }),
        this.manager.itemStart(e));
    }
    setResponseType(e) {
      return ((this.responseType = e), this);
    }
    setMimeType(e) {
      return ((this.mimeType = e), this);
    }
    abort() {
      return (this._abortController.abort(), (this._abortController = new AbortController()), this);
    }
  },
  vs = new WeakMap(),
  ys = class extends ms {
    constructor(e) {
      super(e);
    }
    load(e, t, n, r) {
      (this.path !== void 0 && (e = this.path + e), (e = this.manager.resolveURL(e)));
      let i = this,
        a = us.get(`image:${e}`);
      if (a !== void 0) {
        if (a.complete === !0)
          (i.manager.itemStart(e),
            setTimeout(function () {
              (t && t(a), i.manager.itemEnd(e));
            }, 0));
        else {
          let e = vs.get(a);
          (e === void 0 && ((e = []), vs.set(a, e)), e.push({ onLoad: t, onError: r }));
        }
        return a;
      }
      let o = xt(`img`);
      function s() {
        (l(), t && t(this));
        let n = vs.get(this) || [];
        for (let e = 0; e < n.length; e++) {
          let t = n[e];
          t.onLoad && t.onLoad(this);
        }
        (vs.delete(this), i.manager.itemEnd(e));
      }
      function c(t) {
        (l(), r && r(t), us.remove(`image:${e}`));
        let n = vs.get(this) || [];
        for (let e = 0; e < n.length; e++) {
          let r = n[e];
          r.onError && r.onError(t);
        }
        (vs.delete(this), i.manager.itemError(e), i.manager.itemEnd(e));
      }
      function l() {
        (o.removeEventListener(`load`, s, !1), o.removeEventListener(`error`, c, !1));
      }
      return (
        o.addEventListener(`load`, s, !1),
        o.addEventListener(`error`, c, !1),
        e.slice(0, 5) !== `data:` && this.crossOrigin !== void 0 && (o.crossOrigin = this.crossOrigin),
        us.add(`image:${e}`, o),
        i.manager.itemStart(e),
        (o.src = e),
        o
      );
    }
  },
  bs = class extends ms {
    constructor(e) {
      super(e);
    }
    load(e, t, n, r) {
      let i = this,
        a = new ta(),
        o = new _s(this.manager);
      return (
        o.setResponseType(`arraybuffer`),
        o.setRequestHeader(this.requestHeader),
        o.setPath(this.path),
        o.setWithCredentials(i.withCredentials),
        o.load(
          e,
          function (e) {
            let n;
            try {
              n = i.parse(e);
            } catch (e) {
              r === void 0 ? Dt(e) : r(e);
              return;
            }
            (i._applyTexData(a, n), t && t(a, n));
          },
          n,
          r,
        ),
        a
      );
    }
    createDataTexture(e) {
      let t = new ta();
      return (this._applyTexData(t, this.parse(e)), t);
    }
    _applyTexData(e, t) {
      (t.image === void 0
        ? t.data !== void 0 &&
          ((e.image.width = t.width), (e.image.height = t.height), (e.image.data = t.data))
        : (e.image = t.image),
        (e.wrapS = t.wrapS === void 0 ? s : t.wrapS),
        (e.wrapT = t.wrapT === void 0 ? s : t.wrapT),
        (e.magFilter = t.magFilter === void 0 ? f : t.magFilter),
        (e.minFilter = t.minFilter === void 0 ? f : t.minFilter),
        (e.anisotropy = t.anisotropy === void 0 ? 1 : t.anisotropy),
        t.colorSpace !== void 0 && (e.colorSpace = t.colorSpace),
        t.flipY !== void 0 && (e.flipY = t.flipY),
        t.format !== void 0 && (e.format = t.format),
        t.type !== void 0 && (e.type = t.type),
        t.mipmaps !== void 0 && ((e.mipmaps = t.mipmaps), (e.minFilter = m)),
        t.mipmapCount === 1 && (e.minFilter = f),
        t.generateMipmaps !== void 0 && (e.generateMipmaps = t.generateMipmaps),
        (e.needsUpdate = !0));
    }
  },
  xs = class extends ms {
    constructor(e) {
      super(e);
    }
    load(e, t, n, r) {
      let i = new Tn(),
        a = new ys(this.manager);
      return (
        a.setCrossOrigin(this.crossOrigin),
        a.setPath(this.path),
        a.load(
          e,
          function (e) {
            ((i.image = e), (i.needsUpdate = !0), t !== void 0 && t(i));
          },
          n,
          r,
        ),
        i
      );
    }
  },
  Ss = class extends rr {
    constructor(e, t = 1) {
      (super(), (this.isLight = !0), (this.type = `Light`), (this.color = new dr(e)), (this.intensity = t));
    }
    copy(e, t) {
      return (super.copy(e, t), this.color.copy(e.color), (this.intensity = e.intensity), this);
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return ((t.object.color = this.color.getHex()), (t.object.intensity = this.intensity), t);
    }
  },
  Cs = class extends Ss {
    constructor(e, t, n) {
      (super(e, n),
        (this.isHemisphereLight = !0),
        (this.type = `HemisphereLight`),
        this.position.copy(rr.DEFAULT_UP),
        this.updateMatrix(),
        (this.groundColor = new dr(t)));
    }
    copy(e, t) {
      return (super.copy(e, t), this.groundColor.copy(e.groundColor), this);
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return ((t.object.groundColor = this.groundColor.getHex()), t);
    }
  },
  ws = new An(),
  Ts = new N(),
  Es = new N(),
  Ds = class {
    constructor(e) {
      ((this.camera = e),
        (this.intensity = 1),
        (this.bias = 0),
        (this.biasNode = null),
        (this.normalBias = 0),
        (this.radius = 1),
        (this.blurSamples = 8),
        (this.mapSize = new on(512, 512)),
        (this.mapType = g),
        (this.map = null),
        (this.mapPass = null),
        (this.matrix = new An()),
        (this.autoUpdate = !0),
        (this.needsUpdate = !1),
        (this._frustum = new _a()),
        (this._frameExtents = new on(1, 1)),
        (this._viewportCount = 1),
        (this._viewports = [new En(0, 0, 1, 1)]));
    }
    getViewportCount() {
      return this._viewportCount;
    }
    getCamera() {
      return this.camera;
    }
    getFrustum() {
      return this._frustum;
    }
    updateMatrices(e) {
      let t = this.camera;
      (Ts.setFromMatrixPosition(e.matrixWorld),
        t.position.copy(Ts),
        Es.setFromMatrixPosition(e.target.matrixWorld),
        t.lookAt(Es),
        t.updateMatrixWorld(),
        this._updateMatrix(t, this.matrix, this._frustum));
    }
    _updateMatrix(e, t, n, r) {
      (ws.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse),
        n.setFromProjectionMatrix(ws, e.coordinateSystem, e.reversedDepth));
      let i = this._frameExtents,
        a = r ? r.z / i.x : 1,
        o = r ? r.w / i.y : 1,
        s = r ? r.x / i.x : 0,
        c = r ? r.y / i.y : 0;
      (e.coordinateSystem === 2001 || e.reversedDepth
        ? t.set(0.5 * a, 0, 0, 0.5 * a + s, 0, 0.5 * o, 0, 0.5 * o + c, 0, 0, 1, 0, 0, 0, 0, 1)
        : t.set(0.5 * a, 0, 0, 0.5 * a + s, 0, 0.5 * o, 0, 0.5 * o + c, 0, 0, 0.5, 0.5, 0, 0, 0, 1),
        t.multiply(ws));
    }
    getViewport(e) {
      return this._viewports[e];
    }
    getFrameExtents() {
      return this._frameExtents;
    }
    dispose() {
      (this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose());
    }
    copy(e) {
      return (
        (this.camera = e.camera.clone()),
        (this.intensity = e.intensity),
        (this.bias = e.bias),
        (this.radius = e.radius),
        (this.autoUpdate = e.autoUpdate),
        (this.needsUpdate = e.needsUpdate),
        (this.normalBias = e.normalBias),
        (this.blurSamples = e.blurSamples),
        this.mapSize.copy(e.mapSize),
        (this.biasNode = e.biasNode),
        this
      );
    }
    clone() {
      return new this.constructor().copy(this);
    }
    toJSON() {
      let e = {};
      return (
        (e.intensity = this.intensity),
        (e.bias = this.bias),
        (e.normalBias = this.normalBias),
        (e.radius = this.radius),
        (e.blurSamples = this.blurSamples),
        (e.mapSize = this.mapSize.toArray()),
        (e.camera = this.camera.toJSON(!1).object),
        delete e.camera.matrix,
        e
      );
    }
  },
  Os = new N(),
  ks = new sn(),
  As = new N(),
  js = class extends rr {
    constructor() {
      (super(),
        (this.isCamera = !0),
        (this.type = `Camera`),
        (this.matrixWorldInverse = new An()),
        (this.projectionMatrix = new An()),
        (this.projectionMatrixInverse = new An()),
        (this.coordinateSystem = mt),
        (this._reversedDepth = !1));
    }
    get reversedDepth() {
      return this._reversedDepth;
    }
    copy(e, t) {
      return (
        super.copy(e, t),
        this.matrixWorldInverse.copy(e.matrixWorldInverse),
        this.projectionMatrix.copy(e.projectionMatrix),
        this.projectionMatrixInverse.copy(e.projectionMatrixInverse),
        (this.coordinateSystem = e.coordinateSystem),
        this
      );
    }
    getWorldDirection(e) {
      return super.getWorldDirection(e).negate();
    }
    updateMatrixWorld(e) {
      (super.updateMatrixWorld(e),
        this.matrixWorld.decompose(Os, ks, As),
        As.x === 1 && As.y === 1 && As.z === 1
          ? this.matrixWorldInverse.copy(this.matrixWorld).invert()
          : this.matrixWorldInverse.compose(Os, ks, As.set(1, 1, 1)).invert());
    }
    updateWorldMatrix(e, t, n = !1) {
      (super.updateWorldMatrix(e, t, n),
        this.matrixWorld.decompose(Os, ks, As),
        As.x === 1 && As.y === 1 && As.z === 1
          ? this.matrixWorldInverse.copy(this.matrixWorld).invert()
          : this.matrixWorldInverse.compose(Os, ks, As.set(1, 1, 1)).invert());
    }
    clone() {
      return new this.constructor().copy(this);
    }
  },
  Ms = new N(),
  Ns = new on(),
  Ps = new on(),
  Fs = class extends js {
    constructor(e = 50, t = 1, n = 0.1, r = 2e3) {
      (super(),
        (this.isPerspectiveCamera = !0),
        (this.type = `PerspectiveCamera`),
        (this.fov = e),
        (this.zoom = 1),
        (this.near = n),
        (this.far = r),
        (this.focus = 10),
        (this.aspect = t),
        (this.view = null),
        (this.filmGauge = 35),
        (this.filmOffset = 0),
        this.updateProjectionMatrix());
    }
    copy(e, t) {
      return (
        super.copy(e, t),
        (this.fov = e.fov),
        (this.zoom = e.zoom),
        (this.near = e.near),
        (this.far = e.far),
        (this.focus = e.focus),
        (this.aspect = e.aspect),
        (this.view = e.view === null ? null : Object.assign({}, e.view)),
        (this.filmGauge = e.filmGauge),
        (this.filmOffset = e.filmOffset),
        this
      );
    }
    setFocalLength(e) {
      let t = (0.5 * this.getFilmHeight()) / e;
      ((this.fov = Ft * 2 * Math.atan(t)), this.updateProjectionMatrix());
    }
    getFocalLength() {
      let e = Math.tan(Pt * 0.5 * this.fov);
      return (0.5 * this.getFilmHeight()) / e;
    }
    getEffectiveFOV() {
      return Ft * 2 * Math.atan(Math.tan(Pt * 0.5 * this.fov) / this.zoom);
    }
    getFilmWidth() {
      return this.filmGauge * Math.min(this.aspect, 1);
    }
    getFilmHeight() {
      return this.filmGauge / Math.max(this.aspect, 1);
    }
    getViewBounds(e, t, n) {
      (Ms.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse),
        t.set(Ms.x, Ms.y).multiplyScalar(-e / Ms.z),
        Ms.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse),
        n.set(Ms.x, Ms.y).multiplyScalar(-e / Ms.z));
    }
    getViewSize(e, t) {
      return (this.getViewBounds(e, Ns, Ps), t.subVectors(Ps, Ns));
    }
    setViewOffset(e, t, n, r, i, a) {
      ((this.aspect = e / t),
        this.view === null &&
          (this.view = {
            enabled: !0,
            fullWidth: 1,
            fullHeight: 1,
            offsetX: 0,
            offsetY: 0,
            width: 1,
            height: 1,
          }),
        (this.view.enabled = !0),
        (this.view.fullWidth = e),
        (this.view.fullHeight = t),
        (this.view.offsetX = n),
        (this.view.offsetY = r),
        (this.view.width = i),
        (this.view.height = a),
        this.updateProjectionMatrix());
    }
    clearViewOffset() {
      (this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix());
    }
    updateProjectionMatrix() {
      let e = this.near,
        t = (e * Math.tan(Pt * 0.5 * this.fov)) / this.zoom,
        n = 2 * t,
        r = this.aspect * n,
        i = -0.5 * r,
        a = this.view;
      if (this.view !== null && this.view.enabled) {
        let e = a.fullWidth,
          o = a.fullHeight;
        ((i += (a.offsetX * r) / e), (t -= (a.offsetY * n) / o), (r *= a.width / e), (n *= a.height / o));
      }
      let o = this.filmOffset;
      (o !== 0 && (i += (e * o) / this.getFilmWidth()),
        this.projectionMatrix.makePerspective(
          i,
          i + r,
          t,
          t - n,
          e,
          this.far,
          this.coordinateSystem,
          this.reversedDepth,
        ),
        this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return (
        (t.object.fov = this.fov),
        (t.object.zoom = this.zoom),
        (t.object.near = this.near),
        (t.object.far = this.far),
        (t.object.focus = this.focus),
        (t.object.aspect = this.aspect),
        this.view !== null && (t.object.view = Object.assign({}, this.view)),
        (t.object.filmGauge = this.filmGauge),
        (t.object.filmOffset = this.filmOffset),
        t
      );
    }
  },
  Is = class extends Ds {
    constructor() {
      (super(new Fs(50, 1, 0.5, 500)), (this.isSpotLightShadow = !0), (this.focus = 1), (this.aspect = 1));
    }
    updateMatrices(e) {
      let t = this.camera,
        n = Ft * 2 * e.angle * this.focus,
        r = (this.mapSize.width / this.mapSize.height) * this.aspect,
        i = e.distance || t.far;
      ((n !== t.fov || r !== t.aspect || i !== t.far) &&
        ((t.fov = n), (t.aspect = r), (t.far = i), t.updateProjectionMatrix()),
        super.updateMatrices(e));
    }
    copy(e) {
      return (super.copy(e), (this.focus = e.focus), (this.aspect = e.aspect), this);
    }
    toJSON() {
      let e = super.toJSON();
      return ((e.focus = this.focus), (e.aspect = this.aspect), e);
    }
  },
  Ls = class extends Ss {
    constructor(e, t, n = 0, r = Math.PI / 3, i = 0, a = 2) {
      (super(e, t),
        (this.isSpotLight = !0),
        (this.type = `SpotLight`),
        this.position.copy(rr.DEFAULT_UP),
        this.updateMatrix(),
        (this.target = new rr()),
        (this.distance = n),
        (this.angle = r),
        (this.penumbra = i),
        (this.decay = a),
        (this.map = null),
        (this.shadow = new Is()));
    }
    get power() {
      return this.intensity * Math.PI;
    }
    set power(e) {
      this.intensity = e / Math.PI;
    }
    dispose() {
      (super.dispose(), this.shadow.dispose());
    }
    copy(e, t) {
      return (
        super.copy(e, t),
        (this.distance = e.distance),
        (this.angle = e.angle),
        (this.penumbra = e.penumbra),
        (this.decay = e.decay),
        (this.target = e.target.clone()),
        (this.map = e.map),
        (this.shadow = e.shadow.clone()),
        this
      );
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return (
        (t.object.distance = this.distance),
        (t.object.angle = this.angle),
        (t.object.decay = this.decay),
        (t.object.penumbra = this.penumbra),
        (t.object.target = this.target.uuid),
        this.map && this.map.isTexture && (t.object.map = this.map.toJSON(e).uuid),
        (t.object.shadow = this.shadow.toJSON()),
        t
      );
    }
  },
  Rs = class extends Ds {
    constructor() {
      (super(new Fs(90, 1, 0.5, 500)), (this.isPointLightShadow = !0));
    }
  },
  zs = class extends Ss {
    constructor(e, t, n = 0, r = 2) {
      (super(e, t),
        (this.isPointLight = !0),
        (this.type = `PointLight`),
        (this.distance = n),
        (this.decay = r),
        (this.shadow = new Rs()));
    }
    get power() {
      return this.intensity * 4 * Math.PI;
    }
    set power(e) {
      this.intensity = e / (4 * Math.PI);
    }
    dispose() {
      (super.dispose(), this.shadow.dispose());
    }
    copy(e, t) {
      return (
        super.copy(e, t),
        (this.distance = e.distance),
        (this.decay = e.decay),
        (this.shadow = e.shadow.clone()),
        this
      );
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return (
        (t.object.distance = this.distance),
        (t.object.decay = this.decay),
        (t.object.shadow = this.shadow.toJSON()),
        t
      );
    }
  },
  Bs = class extends js {
    constructor(e = -1, t = 1, n = 1, r = -1, i = 0.1, a = 2e3) {
      (super(),
        (this.isOrthographicCamera = !0),
        (this.type = `OrthographicCamera`),
        (this.zoom = 1),
        (this.view = null),
        (this.left = e),
        (this.right = t),
        (this.top = n),
        (this.bottom = r),
        (this.near = i),
        (this.far = a),
        this.updateProjectionMatrix());
    }
    copy(e, t) {
      return (
        super.copy(e, t),
        (this.left = e.left),
        (this.right = e.right),
        (this.top = e.top),
        (this.bottom = e.bottom),
        (this.near = e.near),
        (this.far = e.far),
        (this.zoom = e.zoom),
        (this.view = e.view === null ? null : Object.assign({}, e.view)),
        this
      );
    }
    setViewOffset(e, t, n, r, i, a) {
      (this.view === null &&
        (this.view = {
          enabled: !0,
          fullWidth: 1,
          fullHeight: 1,
          offsetX: 0,
          offsetY: 0,
          width: 1,
          height: 1,
        }),
        (this.view.enabled = !0),
        (this.view.fullWidth = e),
        (this.view.fullHeight = t),
        (this.view.offsetX = n),
        (this.view.offsetY = r),
        (this.view.width = i),
        (this.view.height = a),
        this.updateProjectionMatrix());
    }
    clearViewOffset() {
      (this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix());
    }
    updateProjectionMatrix() {
      let e = (this.right - this.left) / (2 * this.zoom),
        t = (this.top - this.bottom) / (2 * this.zoom),
        n = (this.right + this.left) / 2,
        r = (this.top + this.bottom) / 2,
        i = n - e,
        a = n + e,
        o = r + t,
        s = r - t;
      if (this.view !== null && this.view.enabled) {
        let e = (this.right - this.left) / this.view.fullWidth / this.zoom,
          t = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
        ((i += e * this.view.offsetX),
          (a = i + e * this.view.width),
          (o -= t * this.view.offsetY),
          (s = o - t * this.view.height));
      }
      (this.projectionMatrix.makeOrthographic(
        i,
        a,
        o,
        s,
        this.near,
        this.far,
        this.coordinateSystem,
        this.reversedDepth,
      ),
        this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return (
        (t.object.zoom = this.zoom),
        (t.object.left = this.left),
        (t.object.right = this.right),
        (t.object.top = this.top),
        (t.object.bottom = this.bottom),
        (t.object.near = this.near),
        (t.object.far = this.far),
        this.view !== null && (t.object.view = Object.assign({}, this.view)),
        t
      );
    }
  },
  Vs = class extends Ds {
    constructor() {
      (super(new Bs(-5, 5, 5, -5, 0.5, 500)), (this.isDirectionalLightShadow = !0));
    }
  },
  Hs = class extends Ss {
    constructor(e, t) {
      (super(e, t),
        (this.isDirectionalLight = !0),
        (this.type = `DirectionalLight`),
        this.position.copy(rr.DEFAULT_UP),
        this.updateMatrix(),
        (this.target = new rr()),
        (this.shadow = new Vs()));
    }
    dispose() {
      (super.dispose(), this.shadow.dispose());
    }
    copy(e) {
      return (super.copy(e), (this.target = e.target.clone()), (this.shadow = e.shadow.clone()), this);
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return ((t.object.shadow = this.shadow.toJSON()), (t.object.target = this.target.uuid), t);
    }
  },
  Us = class extends Ss {
    constructor(e, t) {
      (super(e, t), (this.isAmbientLight = !0), (this.type = `AmbientLight`));
    }
  },
  Ws = class extends Ss {
    constructor(e, t, n = 10, r = 10) {
      (super(e, t),
        (this.isRectAreaLight = !0),
        (this.type = `RectAreaLight`),
        (this.width = n),
        (this.height = r));
    }
    get power() {
      return this.intensity * this.width * this.height * Math.PI;
    }
    set power(e) {
      this.intensity = e / (this.width * this.height * Math.PI);
    }
    copy(e) {
      return (super.copy(e), (this.width = e.width), (this.height = e.height), this);
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return ((t.object.width = this.width), (t.object.height = this.height), t);
    }
  },
  Gs = class {
    constructor() {
      ((this.isSphericalHarmonics3 = !0), (this.coefficients = []));
      for (let e = 0; e < 9; e++) this.coefficients.push(new N());
    }
    set(e) {
      for (let t = 0; t < 9; t++) this.coefficients[t].copy(e[t]);
      return this;
    }
    zero() {
      for (let e = 0; e < 9; e++) this.coefficients[e].set(0, 0, 0);
      return this;
    }
    getAt(e, t) {
      let n = e.x,
        r = e.y,
        i = e.z,
        a = this.coefficients;
      return (
        t.copy(a[0]).multiplyScalar(0.282095),
        t.addScaledVector(a[1], 0.488603 * r),
        t.addScaledVector(a[2], 0.488603 * i),
        t.addScaledVector(a[3], 0.488603 * n),
        t.addScaledVector(a[4], n * r * 1.092548),
        t.addScaledVector(a[5], r * i * 1.092548),
        t.addScaledVector(a[6], 0.315392 * (3 * i * i - 1)),
        t.addScaledVector(a[7], n * i * 1.092548),
        t.addScaledVector(a[8], 0.546274 * (n * n - r * r)),
        t
      );
    }
    getIrradianceAt(e, t) {
      let n = e.x,
        r = e.y,
        i = e.z,
        a = this.coefficients;
      return (
        t.copy(a[0]).multiplyScalar(0.886227),
        t.addScaledVector(a[1], 1.023328 * r),
        t.addScaledVector(a[2], 1.023328 * i),
        t.addScaledVector(a[3], 1.023328 * n),
        t.addScaledVector(a[4], 0.858086 * n * r),
        t.addScaledVector(a[5], 0.858086 * r * i),
        t.addScaledVector(a[6], 0.743125 * i * i - 0.247708),
        t.addScaledVector(a[7], 0.858086 * n * i),
        t.addScaledVector(a[8], 0.429043 * (n * n - r * r)),
        t
      );
    }
    add(e) {
      for (let t = 0; t < 9; t++) this.coefficients[t].add(e.coefficients[t]);
      return this;
    }
    addScaledSH(e, t) {
      for (let n = 0; n < 9; n++) this.coefficients[n].addScaledVector(e.coefficients[n], t);
      return this;
    }
    scale(e) {
      for (let t = 0; t < 9; t++) this.coefficients[t].multiplyScalar(e);
      return this;
    }
    lerp(e, t) {
      for (let n = 0; n < 9; n++) this.coefficients[n].lerp(e.coefficients[n], t);
      return this;
    }
    equals(e) {
      for (let t = 0; t < 9; t++) if (!this.coefficients[t].equals(e.coefficients[t])) return !1;
      return !0;
    }
    copy(e) {
      return this.set(e.coefficients);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    fromArray(e, t = 0) {
      let n = this.coefficients;
      for (let r = 0; r < 9; r++) n[r].fromArray(e, t + r * 3);
      return this;
    }
    toArray(e = [], t = 0) {
      let n = this.coefficients;
      for (let r = 0; r < 9; r++) n[r].toArray(e, t + r * 3);
      return e;
    }
    static getBasisAt(e, t) {
      let n = e.x,
        r = e.y,
        i = e.z;
      ((t[0] = 0.282095),
        (t[1] = 0.488603 * r),
        (t[2] = 0.488603 * i),
        (t[3] = 0.488603 * n),
        (t[4] = 1.092548 * n * r),
        (t[5] = 1.092548 * r * i),
        (t[6] = 0.315392 * (3 * i * i - 1)),
        (t[7] = 1.092548 * n * i),
        (t[8] = 0.546274 * (n * n - r * r)));
    }
  },
  Ks = class extends Ss {
    constructor(e = new Gs(), t = 1) {
      (super(void 0, t), (this.isLightProbe = !0), (this.sh = e));
    }
    copy(e) {
      return (super.copy(e), this.sh.copy(e.sh), this);
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return ((t.object.sh = this.sh.toArray()), t);
    }
  },
  qs = class {
    static extractUrlBase(e) {
      let t = e.lastIndexOf(`/`);
      return t === -1 ? `./` : e.slice(0, t + 1);
    }
    static resolveURL(e, t) {
      return typeof e != `string` || e === ``
        ? ``
        : (/^https?:\/\//i.test(t) && /^\//.test(e) && (t = t.replace(/(^https?:\/\/[^\/]+).*/i, `$1`)),
          /^(https?:)?\/\//i.test(e) || /^data:.*,.*$/i.test(e) || /^blob:.*$/i.test(e) ? e : t + e);
    }
  },
  Js = new WeakMap(),
  Ys = class extends ms {
    constructor(e) {
      (super(e),
        (this.isImageBitmapLoader = !0),
        typeof createImageBitmap > `u` && Et(`ImageBitmapLoader: createImageBitmap() not supported.`),
        typeof fetch > `u` && Et(`ImageBitmapLoader: fetch() not supported.`),
        (this.options = { premultiplyAlpha: `none` }),
        (this._abortController = new AbortController()));
    }
    setOptions(e) {
      return ((this.options = e), this);
    }
    load(e, t, n, r) {
      (e === void 0 && (e = ``),
        this.path !== void 0 && (e = this.path + e),
        (e = this.manager.resolveURL(e)));
      let i = this,
        a = us.get(`image-bitmap:${e}`);
      if (a !== void 0) {
        if ((i.manager.itemStart(e), a.then)) {
          a.then((n) => {
            Js.has(a) === !0
              ? (r && r(Js.get(a)), i.manager.itemError(e), i.manager.itemEnd(e))
              : (t && t(n), i.manager.itemEnd(e));
          });
          return;
        }
        setTimeout(function () {
          (t && t(a), i.manager.itemEnd(e));
        }, 0);
        return;
      }
      let o = {};
      ((o.credentials = this.crossOrigin === `anonymous` ? `same-origin` : `include`),
        (o.headers = this.requestHeader),
        (o.signal =
          typeof AbortSignal.any == `function`
            ? AbortSignal.any([this._abortController.signal, this.manager.abortController.signal])
            : this._abortController.signal));
      let s = fetch(e, o)
        .then(function (e) {
          return e.blob();
        })
        .then(function (e) {
          return createImageBitmap(e, Object.assign({}, i.options, { colorSpaceConversion: `none` }));
        })
        .then(function (n) {
          return (us.add(`image-bitmap:${e}`, n), t && t(n), i.manager.itemEnd(e), n);
        })
        .catch(function (t) {
          (r && r(t),
            Js.set(s, t),
            us.remove(`image-bitmap:${e}`),
            i.manager.itemError(e),
            i.manager.itemEnd(e));
        });
      (us.add(`image-bitmap:${e}`, s), i.manager.itemStart(e));
    }
    abort() {
      return (this._abortController.abort(), (this._abortController = new AbortController()), this);
    }
  },
  Xs = -90,
  Zs = 1,
  Qs = class extends rr {
    constructor(e, t, n) {
      (super(),
        (this.type = `CubeCamera`),
        (this.renderTarget = n),
        (this.coordinateSystem = null),
        (this.activeMipmapLevel = 0));
      let r = new Fs(Xs, Zs, e, t);
      ((r.layers = this.layers), this.add(r));
      let i = new Fs(Xs, Zs, e, t);
      ((i.layers = this.layers), this.add(i));
      let a = new Fs(Xs, Zs, e, t);
      ((a.layers = this.layers), this.add(a));
      let o = new Fs(Xs, Zs, e, t);
      ((o.layers = this.layers), this.add(o));
      let s = new Fs(Xs, Zs, e, t);
      ((s.layers = this.layers), this.add(s));
      let c = new Fs(Xs, Zs, e, t);
      ((c.layers = this.layers), this.add(c));
    }
    updateCoordinateSystem() {
      let e = this.coordinateSystem,
        t = this.children.concat(),
        [n, r, i, a, o, s] = t;
      for (let e of t) this.remove(e);
      if (e === 2e3)
        (n.up.set(0, 1, 0),
          n.lookAt(1, 0, 0),
          r.up.set(0, 1, 0),
          r.lookAt(-1, 0, 0),
          i.up.set(0, 0, -1),
          i.lookAt(0, 1, 0),
          a.up.set(0, 0, 1),
          a.lookAt(0, -1, 0),
          o.up.set(0, 1, 0),
          o.lookAt(0, 0, 1),
          s.up.set(0, 1, 0),
          s.lookAt(0, 0, -1));
      else if (e === 2001)
        (n.up.set(0, -1, 0),
          n.lookAt(-1, 0, 0),
          r.up.set(0, -1, 0),
          r.lookAt(1, 0, 0),
          i.up.set(0, 0, 1),
          i.lookAt(0, 1, 0),
          a.up.set(0, 0, -1),
          a.lookAt(0, -1, 0),
          o.up.set(0, -1, 0),
          o.lookAt(0, 0, 1),
          s.up.set(0, -1, 0),
          s.lookAt(0, 0, -1));
      else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: ` + e);
      for (let e of t) (this.add(e), e.updateMatrixWorld());
    }
    update(e, t) {
      this.parent === null && this.updateMatrixWorld();
      let { renderTarget: n, activeMipmapLevel: r } = this;
      this.coordinateSystem !== e.coordinateSystem &&
        ((this.coordinateSystem = e.coordinateSystem), this.updateCoordinateSystem());
      let [i, a, o, s, c, l] = this.children,
        u = e.getRenderTarget(),
        d = e.getActiveCubeFace(),
        f = e.getActiveMipmapLevel(),
        p = e.xr.enabled;
      e.xr.enabled = !1;
      let m = n.texture.generateMipmaps;
      n.texture.generateMipmaps = !1;
      let h = !1;
      ((h = e.isWebGLRenderer === !0 ? e.state.buffers.depth.getReversed() : e.reversedDepthBuffer),
        e.setRenderTarget(n, 0, r),
        h && e.autoClear === !1 && e.clearDepth(),
        e.render(t, i),
        e.setRenderTarget(n, 1, r),
        h && e.autoClear === !1 && e.clearDepth(),
        e.render(t, a),
        e.setRenderTarget(n, 2, r),
        h && e.autoClear === !1 && e.clearDepth(),
        e.render(t, o),
        e.setRenderTarget(n, 3, r),
        h && e.autoClear === !1 && e.clearDepth(),
        e.render(t, s),
        e.setRenderTarget(n, 4, r),
        h && e.autoClear === !1 && e.clearDepth(),
        e.render(t, c),
        (n.texture.generateMipmaps = m),
        e.setRenderTarget(n, 5, r),
        h && e.autoClear === !1 && e.clearDepth(),
        e.render(t, l),
        e.setRenderTarget(u, d, f),
        (e.xr.enabled = p),
        (n.texture.needsPMREMUpdate = !0));
    }
  },
  $s = class extends Fs {
    constructor(e = []) {
      (super(), (this.isArrayCamera = !0), (this.isMultiViewCamera = !1), (this.cameras = e));
    }
  },
  ec = class {
    constructor(e, t, n) {
      ((this.binding = e), (this.valueSize = n));
      let r, i, a;
      switch (t) {
        case `quaternion`:
          ((r = this._slerp),
            (i = this._slerpAdditive),
            (a = this._setAdditiveIdentityQuaternion),
            (this.buffer = new Float64Array(n * 6)),
            (this._workIndex = 5));
          break;
        case `string`:
        case `bool`:
          ((r = this._select),
            (i = this._select),
            (a = this._setAdditiveIdentityOther),
            (this.buffer = Array(n * 5)));
          break;
        default:
          ((r = this._lerp),
            (i = this._lerpAdditive),
            (a = this._setAdditiveIdentityNumeric),
            (this.buffer = new Float64Array(n * 5)));
      }
      ((this._mixBufferRegion = r),
        (this._mixBufferRegionAdditive = i),
        (this._setIdentity = a),
        (this._origIndex = 3),
        (this._addIndex = 4),
        (this.cumulativeWeight = 0),
        (this.cumulativeWeightAdditive = 0),
        (this.useCount = 0),
        (this.referenceCount = 0));
    }
    accumulate(e, t) {
      let n = this.buffer,
        r = this.valueSize,
        i = e * r + r,
        a = this.cumulativeWeight;
      if (a === 0) {
        for (let e = 0; e !== r; ++e) n[i + e] = n[e];
        a = t;
      } else {
        a += t;
        let e = t / a;
        this._mixBufferRegion(n, i, 0, e, r);
      }
      this.cumulativeWeight = a;
    }
    accumulateAdditive(e) {
      let t = this.buffer,
        n = this.valueSize,
        r = n * this._addIndex;
      (this.cumulativeWeightAdditive === 0 && this._setIdentity(),
        this._mixBufferRegionAdditive(t, r, 0, e, n),
        (this.cumulativeWeightAdditive += e));
    }
    apply(e) {
      let t = this.valueSize,
        n = this.buffer,
        r = e * t + t,
        i = this.cumulativeWeight,
        a = this.cumulativeWeightAdditive,
        o = this.binding;
      if (((this.cumulativeWeight = 0), (this.cumulativeWeightAdditive = 0), i < 1)) {
        let e = t * this._origIndex;
        this._mixBufferRegion(n, r, e, 1 - i, t);
      }
      a > 0 && this._mixBufferRegionAdditive(n, r, this._addIndex * t, 1, t);
      for (let e = t, i = t + t; e !== i; ++e)
        if (n[e] !== n[e + t]) {
          o.setValue(n, r);
          break;
        }
    }
    saveOriginalState() {
      let e = this.binding,
        t = this.buffer,
        n = this.valueSize,
        r = n * this._origIndex;
      e.getValue(t, r);
      for (let e = n, i = r; e !== i; ++e) t[e] = t[r + (e % n)];
      (this._setIdentity(), (this.cumulativeWeight = 0), (this.cumulativeWeightAdditive = 0));
    }
    restoreOriginalState() {
      let e = this.valueSize * 3;
      this.binding.setValue(this.buffer, e);
    }
    _setAdditiveIdentityNumeric() {
      let e = this._addIndex * this.valueSize,
        t = e + this.valueSize;
      for (let n = e; n < t; n++) this.buffer[n] = 0;
    }
    _setAdditiveIdentityQuaternion() {
      (this._setAdditiveIdentityNumeric(), (this.buffer[this._addIndex * this.valueSize + 3] = 1));
    }
    _setAdditiveIdentityOther() {
      let e = this._origIndex * this.valueSize,
        t = this._addIndex * this.valueSize;
      for (let n = 0; n < this.valueSize; n++) this.buffer[t + n] = this.buffer[e + n];
    }
    _select(e, t, n, r, i) {
      if (r >= 0.5) for (let r = 0; r !== i; ++r) e[t + r] = e[n + r];
    }
    _slerp(e, t, n, r) {
      sn.slerpFlat(e, t, e, t, e, n, r);
    }
    _slerpAdditive(e, t, n, r, i) {
      let a = this._workIndex * i;
      (sn.multiplyQuaternionsFlat(e, a, e, t, e, n), sn.slerpFlat(e, t, e, t, e, a, r));
    }
    _lerp(e, t, n, r, i) {
      let a = 1 - r;
      for (let o = 0; o !== i; ++o) {
        let i = t + o;
        e[i] = e[i] * a + e[n + o] * r;
      }
    }
    _lerpAdditive(e, t, n, r, i) {
      for (let a = 0; a !== i; ++a) {
        let i = t + a;
        e[i] = e[i] + e[n + a] * r;
      }
    }
  },
  tc = `\\[\\]\\.:\\/`,
  nc = RegExp(`[\\[\\]\\.:\\/]`, `g`),
  rc = `[^\\[\\]\\.:\\/]`,
  ic = `[^` + tc.replace(`\\.`, ``) + `]`,
  ac = `((?:WC+[\\/:])*)`.replace(`WC`, rc),
  oc = `(WCOD+)?`.replace(`WCOD`, ic),
  sc = `(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`, rc),
  cc = `\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`, rc),
  lc = RegExp(`^` + ac + oc + sc + cc + `$`),
  uc = [`material`, `materials`, `bones`, `map`],
  dc = class {
    constructor(e, t, n) {
      let r = n || fc.parseTrackName(t);
      ((this._targetGroup = e), (this._bindings = e.subscribe_(t, r)));
    }
    getValue(e, t) {
      this.bind();
      let n = this._targetGroup.nCachedObjects_,
        r = this._bindings[n];
      r !== void 0 && r.getValue(e, t);
    }
    setValue(e, t) {
      let n = this._bindings;
      for (let r = this._targetGroup.nCachedObjects_, i = n.length; r !== i; ++r) n[r].setValue(e, t);
    }
    bind() {
      let e = this._bindings;
      for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].bind();
    }
    unbind() {
      let e = this._bindings;
      for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].unbind();
    }
  },
  fc = class e {
    constructor(t, n, r) {
      ((this.path = n),
        (this.parsedPath = r || e.parseTrackName(n)),
        (this.node = e.findNode(t, this.parsedPath.nodeName)),
        (this.rootNode = t),
        (this.getValue = this._getValue_unbound),
        (this.setValue = this._setValue_unbound));
    }
    static create(t, n, r) {
      return t && t.isAnimationObjectGroup ? new e.Composite(t, n, r) : new e(t, n, r);
    }
    static sanitizeNodeName(e) {
      return e.replace(/\s/g, `_`).replace(nc, ``);
    }
    static parseTrackName(e) {
      let t = lc.exec(e);
      if (t === null) throw Error(`THREE.PropertyBinding: Cannot parse trackName: ` + e);
      let n = {
          nodeName: t[2],
          objectName: t[3],
          objectIndex: t[4],
          propertyName: t[5],
          propertyIndex: t[6],
        },
        r = n.nodeName && n.nodeName.lastIndexOf(`.`);
      if (r !== void 0 && r !== -1) {
        let e = n.nodeName.substring(r + 1);
        uc.indexOf(e) !== -1 && ((n.nodeName = n.nodeName.substring(0, r)), (n.objectName = e));
      }
      if (n.propertyName === null || n.propertyName.length === 0)
        throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: ` + e);
      return n;
    }
    static findNode(e, t) {
      if (t === void 0 || t === `` || t === `.` || t === -1 || t === e.name || t === e.uuid) return e;
      if (e.skeleton) {
        let n = e.skeleton.getBoneByName(t);
        if (n !== void 0) return n;
      }
      if (e.children) {
        let n = function (e) {
            for (let r = 0; r < e.length; r++) {
              let i = e[r];
              if (i.name === t || i.uuid === t) return i;
              let a = n(i.children);
              if (a) return a;
            }
            return null;
          },
          r = n(e.children);
        if (r) return r;
      }
      return null;
    }
    _getValue_unavailable() {}
    _setValue_unavailable() {}
    _getValue_direct(e, t) {
      e[t] = this.targetObject[this.propertyName];
    }
    _getValue_array(e, t) {
      let n = this.resolvedProperty;
      for (let r = 0, i = n.length; r !== i; ++r) e[t++] = n[r];
    }
    _getValue_arrayElement(e, t) {
      e[t] = this.resolvedProperty[this.propertyIndex];
    }
    _getValue_toArray(e, t) {
      this.resolvedProperty.toArray(e, t);
    }
    _setValue_direct(e, t) {
      this.targetObject[this.propertyName] = e[t];
    }
    _setValue_direct_setNeedsUpdate(e, t) {
      ((this.targetObject[this.propertyName] = e[t]), (this.targetObject.needsUpdate = !0));
    }
    _setValue_direct_setMatrixWorldNeedsUpdate(e, t) {
      ((this.targetObject[this.propertyName] = e[t]), (this.targetObject.matrixWorldNeedsUpdate = !0));
    }
    _setValue_array(e, t) {
      let n = this.resolvedProperty;
      for (let r = 0, i = n.length; r !== i; ++r) n[r] = e[t++];
    }
    _setValue_array_setNeedsUpdate(e, t) {
      let n = this.resolvedProperty;
      for (let r = 0, i = n.length; r !== i; ++r) n[r] = e[t++];
      this.targetObject.needsUpdate = !0;
    }
    _setValue_array_setMatrixWorldNeedsUpdate(e, t) {
      let n = this.resolvedProperty;
      for (let r = 0, i = n.length; r !== i; ++r) n[r] = e[t++];
      this.targetObject.matrixWorldNeedsUpdate = !0;
    }
    _setValue_arrayElement(e, t) {
      this.resolvedProperty[this.propertyIndex] = e[t];
    }
    _setValue_arrayElement_setNeedsUpdate(e, t) {
      ((this.resolvedProperty[this.propertyIndex] = e[t]), (this.targetObject.needsUpdate = !0));
    }
    _setValue_arrayElement_setMatrixWorldNeedsUpdate(e, t) {
      ((this.resolvedProperty[this.propertyIndex] = e[t]), (this.targetObject.matrixWorldNeedsUpdate = !0));
    }
    _setValue_fromArray(e, t) {
      this.resolvedProperty.fromArray(e, t);
    }
    _setValue_fromArray_setNeedsUpdate(e, t) {
      (this.resolvedProperty.fromArray(e, t), (this.targetObject.needsUpdate = !0));
    }
    _setValue_fromArray_setMatrixWorldNeedsUpdate(e, t) {
      (this.resolvedProperty.fromArray(e, t), (this.targetObject.matrixWorldNeedsUpdate = !0));
    }
    _getValue_unbound(e, t) {
      (this.bind(), this.getValue(e, t));
    }
    _setValue_unbound(e, t) {
      (this.bind(), this.setValue(e, t));
    }
    bind() {
      let t = this.node,
        n = this.parsedPath,
        r = n.objectName,
        i = n.propertyName,
        a = n.propertyIndex;
      if (
        (t || ((t = e.findNode(this.rootNode, n.nodeName)), (this.node = t)),
        (this.getValue = this._getValue_unavailable),
        (this.setValue = this._setValue_unavailable),
        !t)
      ) {
        Et(`PropertyBinding: No target node found for track: ` + this.path + `.`);
        return;
      }
      if (r) {
        let e = n.objectIndex;
        switch (r) {
          case `materials`:
            if (!t.material) {
              Dt(`PropertyBinding: Can not bind to material as node does not have a material.`, this);
              return;
            }
            if (!t.material.materials) {
              Dt(
                `PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,
                this,
              );
              return;
            }
            t = t.material.materials;
            break;
          case `bones`:
            if (!t.skeleton) {
              Dt(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`, this);
              return;
            }
            t = t.skeleton.bones;
            for (let n = 0; n < t.length; n++)
              if (t[n].name === e) {
                e = n;
                break;
              }
            break;
          case `map`:
            if (`map` in t) {
              t = t.map;
              break;
            }
            if (!t.material) {
              Dt(`PropertyBinding: Can not bind to material as node does not have a material.`, this);
              return;
            }
            if (!t.material.map) {
              Dt(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`, this);
              return;
            }
            t = t.material.map;
            break;
          default:
            if (t[r] === void 0) {
              Dt(`PropertyBinding: Can not bind to objectName of node undefined.`, this);
              return;
            }
            t = t[r];
        }
        if (e !== void 0) {
          if (t[e] === void 0) {
            Dt(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`, this, t);
            return;
          }
          t = t[e];
        }
      }
      let o = t[i];
      if (o === void 0) {
        let e = n.nodeName;
        Dt(
          `PropertyBinding: Trying to update property for track: ` + e + `.` + i + ` but it wasn't found.`,
          t,
        );
        return;
      }
      let s = this.Versioning.None;
      ((this.targetObject = t),
        t.isMaterial === !0
          ? (s = this.Versioning.NeedsUpdate)
          : t.isObject3D === !0 && (s = this.Versioning.MatrixWorldNeedsUpdate));
      let c = this.BindingType.Direct;
      if (a !== void 0) {
        if (i === `morphTargetInfluences`) {
          if (!t.geometry) {
            Dt(
              `PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,
              this,
            );
            return;
          }
          if (!t.geometry.morphAttributes) {
            Dt(
              `PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,
              this,
            );
            return;
          }
          t.morphTargetDictionary[a] !== void 0 && (a = t.morphTargetDictionary[a]);
        }
        ((c = this.BindingType.ArrayElement), (this.resolvedProperty = o), (this.propertyIndex = a));
      } else
        o.fromArray !== void 0 && o.toArray !== void 0
          ? ((c = this.BindingType.HasFromToArray), (this.resolvedProperty = o))
          : Array.isArray(o)
            ? ((c = this.BindingType.EntireArray), (this.resolvedProperty = o))
            : (this.propertyName = i);
      ((this.getValue = this.GetterByBindingType[c]),
        (this.setValue = this.SetterByBindingTypeAndVersioning[c][s]));
    }
    unbind() {
      ((this.node = null),
        (this.getValue = this._getValue_unbound),
        (this.setValue = this._setValue_unbound));
    }
  };
((fc.Composite = dc),
  (fc.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 }),
  (fc.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 }),
  (fc.prototype.GetterByBindingType = [
    fc.prototype._getValue_direct,
    fc.prototype._getValue_array,
    fc.prototype._getValue_arrayElement,
    fc.prototype._getValue_toArray,
  ]),
  (fc.prototype.SetterByBindingTypeAndVersioning = [
    [
      fc.prototype._setValue_direct,
      fc.prototype._setValue_direct_setNeedsUpdate,
      fc.prototype._setValue_direct_setMatrixWorldNeedsUpdate,
    ],
    [
      fc.prototype._setValue_array,
      fc.prototype._setValue_array_setNeedsUpdate,
      fc.prototype._setValue_array_setMatrixWorldNeedsUpdate,
    ],
    [
      fc.prototype._setValue_arrayElement,
      fc.prototype._setValue_arrayElement_setNeedsUpdate,
      fc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate,
    ],
    [
      fc.prototype._setValue_fromArray,
      fc.prototype._setValue_fromArray_setNeedsUpdate,
      fc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate,
    ],
  ]));
var pc = class {
    constructor(e, t, n = null, r = t.blendMode) {
      ((this._mixer = e), (this._clip = t), (this._localRoot = n), (this.blendMode = r));
      let i = t.tracks,
        a = i.length,
        o = Array(a),
        s = { endingStart: Xe, endingEnd: Xe };
      for (let e = 0; e !== a; ++e) {
        let t = i[e].createInterpolant(null);
        ((o[e] = t), (t.settings = s));
      }
      ((this._interpolantSettings = s),
        (this._interpolants = o),
        (this._propertyBindings = Array(a)),
        (this._cacheIndex = null),
        (this._byClipCacheIndex = null),
        (this._timeScaleInterpolant = null),
        (this._restoreTimeScale = null),
        (this._weightInterpolant = null),
        (this.loop = We),
        (this._loopCount = -1),
        (this._startTime = null),
        (this.time = 0),
        (this.timeScale = 1),
        (this._effectiveTimeScale = 1),
        (this.weight = 1),
        (this._effectiveWeight = 1),
        (this.repetitions = 1 / 0),
        (this.paused = !1),
        (this.enabled = !0),
        (this.clampWhenFinished = !1),
        (this.zeroSlopeAtStart = !0),
        (this.zeroSlopeAtEnd = !0));
    }
    play() {
      return (this._mixer._activateAction(this), this);
    }
    stop() {
      return (this._mixer._deactivateAction(this), this.reset());
    }
    reset() {
      return (
        (this.paused = !1),
        (this.enabled = !0),
        (this.time = 0),
        (this._loopCount = -1),
        (this._startTime = null),
        this.stopFading().stopWarping()
      );
    }
    isRunning() {
      return (
        this.enabled &&
        !this.paused &&
        this.timeScale !== 0 &&
        this._startTime === null &&
        this._mixer._isActiveAction(this)
      );
    }
    isScheduled() {
      return this._mixer._isActiveAction(this);
    }
    startAt(e) {
      return ((this._startTime = e), this);
    }
    setLoop(e, t) {
      return ((this.loop = e), (this.repetitions = t), this);
    }
    setEffectiveWeight(e) {
      return ((this.weight = e), (this._effectiveWeight = this.enabled ? e : 0), this.stopFading());
    }
    getEffectiveWeight() {
      return this._effectiveWeight;
    }
    fadeIn(e) {
      return this._scheduleFading(e, 0, 1);
    }
    fadeOut(e) {
      return this._scheduleFading(e, 1, 0);
    }
    crossFadeFrom(e, t, n = !1) {
      if ((e.fadeOut(t), this.fadeIn(t), n === !0)) {
        let n = this._clip.duration,
          r = e._clip.duration,
          i = r / n,
          a = n / r;
        ((e._restoreTimeScale = e.timeScale),
          (this._restoreTimeScale = this.timeScale),
          e.warp(1, i, t),
          this.warp(a, 1, t));
      }
      return this;
    }
    crossFadeTo(e, t, n = !1) {
      return e.crossFadeFrom(this, t, n);
    }
    stopFading() {
      let e = this._weightInterpolant;
      return (
        e !== null && ((this._weightInterpolant = null), this._mixer._takeBackControlInterpolant(e)),
        this
      );
    }
    setEffectiveTimeScale(e) {
      return ((this.timeScale = e), (this._effectiveTimeScale = this.paused ? 0 : e), this.stopWarping());
    }
    getEffectiveTimeScale() {
      return this._effectiveTimeScale;
    }
    setDuration(e) {
      return ((this.timeScale = this._clip.duration / e), this.stopWarping());
    }
    syncWith(e) {
      return ((this.time = e.time), (this.timeScale = e.timeScale), this.stopWarping());
    }
    halt(e) {
      return this.warp(this._effectiveTimeScale, 0, e);
    }
    warp(e, t, n) {
      let r = this._mixer,
        i = r.time,
        a = this.timeScale,
        o = this._timeScaleInterpolant;
      o === null && ((o = r._lendControlInterpolant()), (this._timeScaleInterpolant = o));
      let s = o.parameterPositions,
        c = o.sampleValues;
      return ((s[0] = i), (s[1] = i + n), (c[0] = e / a), (c[1] = t / a), this);
    }
    stopWarping() {
      let e = this._timeScaleInterpolant;
      return (
        e !== null && ((this._timeScaleInterpolant = null), this._mixer._takeBackControlInterpolant(e)),
        (this._restoreTimeScale = null),
        this
      );
    }
    getMixer() {
      return this._mixer;
    }
    getClip() {
      return this._clip;
    }
    getRoot() {
      return this._localRoot || this._mixer._root;
    }
    _update(e, t, n, r) {
      if (!this.enabled) {
        this._updateWeight(e);
        return;
      }
      let i = this._startTime;
      if (i !== null) {
        let r = (e - i) * n;
        r < 0 || n === 0 ? (t = 0) : ((this._startTime = null), (t = n * r));
      }
      t *= this._updateTimeScale(e);
      let a = this._updateTime(t),
        o = this._updateWeight(e);
      if (o > 0) {
        let e = this._interpolants,
          t = this._propertyBindings;
        switch (this.blendMode) {
          case et:
            for (let n = 0, r = e.length; n !== r; ++n) (e[n].evaluate(a), t[n].accumulateAdditive(o));
            break;
          case $e:
          default:
            for (let n = 0, i = e.length; n !== i; ++n) (e[n].evaluate(a), t[n].accumulate(r, o));
        }
      }
    }
    _updateWeight(e) {
      let t = 0;
      if (this.enabled) {
        t = this.weight;
        let n = this._weightInterpolant;
        if (n !== null) {
          let r = n.evaluate(e)[0];
          ((t *= r), e > n.parameterPositions[1] && (this.stopFading(), r === 0 && (this.enabled = !1)));
        }
      }
      return ((this._effectiveWeight = t), t);
    }
    _updateTimeScale(e) {
      let t = 0;
      if (!this.paused) {
        t = this.timeScale;
        let n = this._timeScaleInterpolant;
        if (n !== null) {
          let r = n.evaluate(e)[0];
          ((t *= r),
            e > n.parameterPositions[1] &&
              (t === 0
                ? (this.paused = !0)
                : (this._restoreTimeScale !== null && (t = this._restoreTimeScale), (this.timeScale = t)),
              this.stopWarping()));
        }
      }
      return ((this._effectiveTimeScale = t), t);
    }
    _updateTime(e) {
      let t = this._clip.duration,
        n = this.loop,
        r = this.time + e,
        i = this._loopCount,
        a = n === Ge;
      if (e === 0) return i === -1 ? r : a && (i & 1) == 1 ? t - r : r;
      if (n === 2200) {
        i === -1 && ((this._loopCount = 0), this._setEndings(!0, !0, !1));
        handle_stop: {
          if (r >= t) r = t;
          else if (r < 0) r = 0;
          else {
            this.time = r;
            break handle_stop;
          }
          (this.clampWhenFinished ? (this.paused = !0) : (this.enabled = !1),
            (this.time = r),
            this._mixer.dispatchEvent({ type: `finished`, action: this, direction: e < 0 ? -1 : 1 }));
        }
      } else {
        if (
          (i === -1 &&
            (e >= 0
              ? ((i = 0), this._setEndings(!0, this.repetitions === 0, a))
              : this._setEndings(this.repetitions === 0, !0, a)),
          r >= t || r < 0)
        ) {
          let n = Math.floor(r / t);
          ((r -= t * n), (i += Math.abs(n)));
          let o = this.repetitions - i;
          if (o <= 0)
            (this.clampWhenFinished ? (this.paused = !0) : (this.enabled = !1),
              (r = e > 0 ? t : 0),
              (this.time = r),
              this._mixer.dispatchEvent({ type: `finished`, action: this, direction: e > 0 ? 1 : -1 }));
          else {
            if (o === 1) {
              let t = e < 0;
              this._setEndings(t, !t, a);
            } else this._setEndings(!1, !1, a);
            ((this._loopCount = i),
              (this.time = r),
              this._mixer.dispatchEvent({ type: `loop`, action: this, loopDelta: n }));
          }
        } else ((this._loopCount = i), (this.time = r));
        if (a && (i & 1) == 1) return t - r;
      }
      return r;
    }
    _setEndings(e, t, n) {
      let r = this._interpolantSettings;
      n
        ? ((r.endingStart = Ze), (r.endingEnd = Ze))
        : ((r.endingStart = e ? (this.zeroSlopeAtStart ? Ze : Xe) : Qe),
          (r.endingEnd = t ? (this.zeroSlopeAtEnd ? Ze : Xe) : Qe));
    }
    _scheduleFading(e, t, n) {
      let r = this._mixer,
        i = r.time,
        a = this._weightInterpolant;
      a === null && ((a = r._lendControlInterpolant()), (this._weightInterpolant = a));
      let o = a.parameterPositions,
        s = a.sampleValues;
      return ((o[0] = i), (s[0] = t), (o[1] = i + e), (s[1] = n), this);
    }
  },
  mc = new Float32Array(1),
  hc = class extends jt {
    constructor(e) {
      (super(),
        (this._root = e),
        this._initMemoryManager(),
        (this._accuIndex = 0),
        (this.time = 0),
        (this.timeScale = 1),
        typeof __THREE_DEVTOOLS__ < `u` &&
          __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`, { detail: this })));
    }
    _bindAction(e, t) {
      let n = e._localRoot || this._root,
        r = e._clip.tracks,
        i = r.length,
        a = e._propertyBindings,
        o = e._interpolants,
        s = n.uuid,
        c = this._bindingsByRootAndName,
        l = c[s];
      l === void 0 && ((l = {}), (c[s] = l));
      for (let e = 0; e !== i; ++e) {
        let i = r[e],
          c = i.name,
          u = l[c];
        if (u !== void 0) (++u.referenceCount, (a[e] = u));
        else {
          if (((u = a[e]), u !== void 0)) {
            u._cacheIndex === null && (++u.referenceCount, this._addInactiveBinding(u, s, c));
            continue;
          }
          let r = t && t._propertyBindings[e].binding.parsedPath;
          ((u = new ec(fc.create(n, c, r), i.ValueTypeName, i.getValueSize())),
            ++u.referenceCount,
            this._addInactiveBinding(u, s, c),
            (a[e] = u));
        }
        o[e].resultBuffer = u.buffer;
      }
    }
    _activateAction(e) {
      if (!this._isActiveAction(e)) {
        if (e._cacheIndex === null) {
          let t = (e._localRoot || this._root).uuid,
            n = e._clip.uuid,
            r = this._actionsByClip[n];
          (this._bindAction(e, r && r.knownActions[0]), this._addInactiveAction(e, n, t));
        }
        let t = e._propertyBindings;
        for (let e = 0, n = t.length; e !== n; ++e) {
          let n = t[e];
          n.useCount++ === 0 && (this._lendBinding(n), n.saveOriginalState());
        }
        this._lendAction(e);
      }
    }
    _deactivateAction(e) {
      if (this._isActiveAction(e)) {
        let t = e._propertyBindings;
        for (let e = 0, n = t.length; e !== n; ++e) {
          let n = t[e];
          --n.useCount === 0 && (n.restoreOriginalState(), this._takeBackBinding(n));
        }
        this._takeBackAction(e);
      }
    }
    _initMemoryManager() {
      ((this._actions = []),
        (this._nActiveActions = 0),
        (this._actionsByClip = {}),
        (this._bindings = []),
        (this._nActiveBindings = 0),
        (this._bindingsByRootAndName = {}),
        (this._controlInterpolants = []),
        (this._nActiveControlInterpolants = 0));
      let e = this;
      this.stats = {
        actions: {
          get total() {
            return e._actions.length;
          },
          get inUse() {
            return e._nActiveActions;
          },
        },
        bindings: {
          get total() {
            return e._bindings.length;
          },
          get inUse() {
            return e._nActiveBindings;
          },
        },
        controlInterpolants: {
          get total() {
            return e._controlInterpolants.length;
          },
          get inUse() {
            return e._nActiveControlInterpolants;
          },
        },
      };
    }
    _isActiveAction(e) {
      let t = e._cacheIndex;
      return t !== null && t < this._nActiveActions;
    }
    _addInactiveAction(e, t, n) {
      let r = this._actions,
        i = this._actionsByClip,
        a = i[t];
      if (a === void 0)
        ((a = { knownActions: [e], actionByRoot: {} }), (e._byClipCacheIndex = 0), (i[t] = a));
      else {
        let t = a.knownActions;
        ((e._byClipCacheIndex = t.length), t.push(e));
      }
      ((e._cacheIndex = r.length), r.push(e), (a.actionByRoot[n] = e));
    }
    _removeInactiveAction(e) {
      let t = this._actions,
        n = t[t.length - 1],
        r = e._cacheIndex;
      ((n._cacheIndex = r), (t[r] = n), t.pop(), (e._cacheIndex = null));
      let i = e._clip.uuid,
        a = this._actionsByClip,
        o = a[i],
        s = o.knownActions,
        c = s[s.length - 1],
        l = e._byClipCacheIndex;
      ((c._byClipCacheIndex = l), (s[l] = c), s.pop(), (e._byClipCacheIndex = null));
      let u = o.actionByRoot,
        d = (e._localRoot || this._root).uuid;
      (delete u[d], s.length === 0 && delete a[i], this._removeInactiveBindingsForAction(e));
    }
    _removeInactiveBindingsForAction(e) {
      let t = e._propertyBindings;
      for (let e = 0, n = t.length; e !== n; ++e) {
        let n = t[e];
        --n.referenceCount === 0 && this._removeInactiveBinding(n);
      }
    }
    _lendAction(e) {
      let t = this._actions,
        n = e._cacheIndex,
        r = this._nActiveActions++,
        i = t[r];
      ((e._cacheIndex = r), (t[r] = e), (i._cacheIndex = n), (t[n] = i));
    }
    _takeBackAction(e) {
      let t = this._actions,
        n = e._cacheIndex,
        r = --this._nActiveActions,
        i = t[r];
      ((e._cacheIndex = r), (t[r] = e), (i._cacheIndex = n), (t[n] = i));
    }
    _addInactiveBinding(e, t, n) {
      let r = this._bindingsByRootAndName,
        i = this._bindings,
        a = r[t];
      (a === void 0 && ((a = {}), (r[t] = a)), (a[n] = e), (e._cacheIndex = i.length), i.push(e));
    }
    _removeInactiveBinding(e) {
      let t = this._bindings,
        n = e.binding,
        r = n.rootNode.uuid,
        i = n.path,
        a = this._bindingsByRootAndName,
        o = a[r],
        s = t[t.length - 1],
        c = e._cacheIndex;
      ((s._cacheIndex = c), (t[c] = s), t.pop(), delete o[i], Object.keys(o).length === 0 && delete a[r]);
    }
    _lendBinding(e) {
      let t = this._bindings,
        n = e._cacheIndex,
        r = this._nActiveBindings++,
        i = t[r];
      ((e._cacheIndex = r), (t[r] = e), (i._cacheIndex = n), (t[n] = i));
    }
    _takeBackBinding(e) {
      let t = this._bindings,
        n = e._cacheIndex,
        r = --this._nActiveBindings,
        i = t[r];
      ((e._cacheIndex = r), (t[r] = e), (i._cacheIndex = n), (t[n] = i));
    }
    _lendControlInterpolant() {
      let e = this._controlInterpolants,
        t = this._nActiveControlInterpolants++,
        n = e[t];
      return (
        n === void 0 &&
          ((n = new Ko(new Float32Array(2), new Float32Array(2), 1, mc)), (n.__cacheIndex = t), (e[t] = n)),
        n
      );
    }
    _takeBackControlInterpolant(e) {
      let t = this._controlInterpolants,
        n = e.__cacheIndex,
        r = --this._nActiveControlInterpolants,
        i = t[r];
      ((e.__cacheIndex = r), (t[r] = e), (i.__cacheIndex = n), (t[n] = i));
    }
    clipAction(e, t, n) {
      let r = t || this._root,
        i = r.uuid,
        a = typeof e == `string` ? ss.findByName(r, e) : e,
        o = a === null ? e : a.uuid,
        s = this._actionsByClip[o],
        c = null;
      if ((n === void 0 && (n = a === null ? $e : a.blendMode), s !== void 0)) {
        let e = s.actionByRoot[i];
        if (e !== void 0 && e.blendMode === n) return e;
        ((c = s.knownActions[0]), a === null && (a = c._clip));
      }
      if (a === null) return null;
      let l = new pc(this, a, t, n);
      return (this._bindAction(l, c), this._addInactiveAction(l, o, i), l);
    }
    existingAction(e, t) {
      let n = t || this._root,
        r = n.uuid,
        i = typeof e == `string` ? ss.findByName(n, e) : e,
        a = i ? i.uuid : e,
        o = this._actionsByClip[a];
      return o === void 0 ? null : o.actionByRoot[r] || null;
    }
    stopAllAction() {
      let e = this._actions,
        t = this._nActiveActions;
      for (let n = t - 1; n >= 0; --n) e[n].stop();
      return this;
    }
    update(e) {
      e *= this.timeScale;
      let t = this._actions,
        n = this._nActiveActions,
        r = (this.time += e),
        i = Math.sign(e),
        a = (this._accuIndex ^= 1);
      for (let o = 0; o !== n; ++o) t[o]._update(r, e, i, a);
      let o = this._bindings,
        s = this._nActiveBindings;
      for (let e = 0; e !== s; ++e) o[e].apply(a);
      return this;
    }
    setTime(e) {
      this.time = 0;
      for (let e = 0; e < this._actions.length; e++) this._actions[e].time = 0;
      return this.update(e);
    }
    getRoot() {
      return this._root;
    }
    uncacheClip(e) {
      let t = this._actions,
        n = e.uuid,
        r = this._actionsByClip,
        i = r[n];
      if (i !== void 0) {
        let e = i.knownActions;
        for (let n = 0, r = e.length; n !== r; ++n) {
          let r = e[n];
          this._deactivateAction(r);
          let i = r._cacheIndex,
            a = t[t.length - 1];
          ((r._cacheIndex = null),
            (r._byClipCacheIndex = null),
            (a._cacheIndex = i),
            (t[i] = a),
            t.pop(),
            this._removeInactiveBindingsForAction(r));
        }
        delete r[n];
      }
    }
    uncacheRoot(e) {
      let t = e.uuid,
        n = this._actionsByClip;
      for (let e in n) {
        let r = n[e].actionByRoot[t];
        r !== void 0 && (this._deactivateAction(r), this._removeInactiveAction(r));
      }
      let r = this._bindingsByRootAndName[t];
      if (r !== void 0)
        for (let e in r) {
          let t = r[e];
          (t.restoreOriginalState(), this._removeInactiveBinding(t));
        }
    }
    uncacheAction(e, t) {
      let n = this.existingAction(e, t);
      n !== null && (this._deactivateAction(n), this._removeInactiveAction(n));
    }
  },
  gc = class extends mi {
    constructor(e, t, n = 1) {
      (super(e, t), (this.isInstancedInterleavedBuffer = !0), (this.meshPerAttribute = n));
    }
    copy(e) {
      return (super.copy(e), (this.meshPerAttribute = e.meshPerAttribute), this);
    }
    clone(e) {
      let t = super.clone(e);
      return ((t.meshPerAttribute = this.meshPerAttribute), t);
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return ((t.isInstancedInterleavedBuffer = !0), (t.meshPerAttribute = this.meshPerAttribute), t);
    }
  },
  _c = class {
    constructor(e = 1, t = 0, n = 0) {
      ((this.radius = e), (this.phi = t), (this.theta = n));
    }
    set(e, t, n) {
      return ((this.radius = e), (this.phi = t), (this.theta = n), this);
    }
    copy(e) {
      return ((this.radius = e.radius), (this.phi = e.phi), (this.theta = e.theta), this);
    }
    makeSafe() {
      let e = 1e-6;
      return ((this.phi = Lt(this.phi, e, Math.PI - e)), this);
    }
    setFromVector3(e) {
      return this.setFromCartesianCoords(e.x, e.y, e.z);
    }
    setFromCartesianCoords(e, t, n) {
      return (
        (this.radius = Math.sqrt(e * e + t * t + n * n)),
        this.radius === 0
          ? ((this.theta = 0), (this.phi = 0))
          : ((this.theta = Math.atan2(e, n)), (this.phi = Math.acos(Lt(t / this.radius, -1, 1)))),
        this
      );
    }
    clone() {
      return new this.constructor().copy(this);
    }
  },
  vc = class e {
    static {
      e.prototype.isMatrix2 = !0;
    }
    constructor(e, t, n, r) {
      ((this.elements = [1, 0, 0, 1]), e !== void 0 && this.set(e, t, n, r));
    }
    identity() {
      return (this.set(1, 0, 0, 1), this);
    }
    fromArray(e, t = 0) {
      for (let n = 0; n < 4; n++) this.elements[n] = e[n + t];
      return this;
    }
    set(e, t, n, r) {
      let i = this.elements;
      return ((i[0] = e), (i[2] = t), (i[1] = n), (i[3] = r), this);
    }
  },
  yc = class extends jt {
    constructor(e, t = null) {
      (super(),
        (this.object = e),
        (this.domElement = t),
        (this.enabled = !0),
        (this.state = -1),
        (this.keys = {}),
        (this.mouseButtons = { LEFT: null, MIDDLE: null, RIGHT: null }),
        (this.touches = { ONE: null, TWO: null }));
    }
    connect(e) {
      (this.domElement !== null && this.disconnect(), (this.domElement = e));
    }
    disconnect() {}
    dispose() {}
    update() {}
  };
function bc(e, t, n, r) {
  let i = xc(r);
  switch (n) {
    case k:
      return e * t;
    case te:
      return ((e * t) / i.components) * i.byteLength;
    case ne:
      return ((e * t) / i.components) * i.byteLength;
    case re:
      return ((e * t * 2) / i.components) * i.byteLength;
    case ie:
      return ((e * t * 2) / i.components) * i.byteLength;
    case A:
      return ((e * t * 3) / i.components) * i.byteLength;
    case j:
      return ((e * t * 4) / i.components) * i.byteLength;
    case oe:
      return ((e * t * 4) / i.components) * i.byteLength;
    case se:
    case ce:
      return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case le:
    case ue:
      return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case fe:
    case me:
      return (Math.max(e, 16) * Math.max(t, 8)) / 4;
    case de:
    case pe:
      return (Math.max(e, 8) * Math.max(t, 8)) / 2;
    case he:
    case ge:
    case ve:
    case ye:
      return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case _e:
    case be:
    case xe:
      return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case Se:
      return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case Ce:
      return Math.floor((e + 4) / 5) * Math.floor((t + 3) / 4) * 16;
    case we:
      return Math.floor((e + 4) / 5) * Math.floor((t + 4) / 5) * 16;
    case Te:
      return Math.floor((e + 5) / 6) * Math.floor((t + 4) / 5) * 16;
    case Ee:
      return Math.floor((e + 5) / 6) * Math.floor((t + 5) / 6) * 16;
    case De:
      return Math.floor((e + 7) / 8) * Math.floor((t + 4) / 5) * 16;
    case Oe:
      return Math.floor((e + 7) / 8) * Math.floor((t + 5) / 6) * 16;
    case ke:
      return Math.floor((e + 7) / 8) * Math.floor((t + 7) / 8) * 16;
    case Ae:
      return Math.floor((e + 9) / 10) * Math.floor((t + 4) / 5) * 16;
    case je:
      return Math.floor((e + 9) / 10) * Math.floor((t + 5) / 6) * 16;
    case Me:
      return Math.floor((e + 9) / 10) * Math.floor((t + 7) / 8) * 16;
    case Ne:
      return Math.floor((e + 9) / 10) * Math.floor((t + 9) / 10) * 16;
    case Pe:
      return Math.floor((e + 11) / 12) * Math.floor((t + 9) / 10) * 16;
    case Fe:
      return Math.floor((e + 11) / 12) * Math.floor((t + 11) / 12) * 16;
    case Ie:
    case Le:
    case Re:
      return Math.ceil(e / 4) * Math.ceil(t / 4) * 16;
    case ze:
    case Be:
      return Math.ceil(e / 4) * Math.ceil(t / 4) * 8;
    case Ve:
    case He:
      return Math.ceil(e / 4) * Math.ceil(t / 4) * 16;
  }
  throw Error(`Unable to determine texture byte length for ${n} format.`);
}
function xc(e) {
  switch (e) {
    case g:
    case _:
      return { byteLength: 1, components: 1 };
    case y:
    case v:
    case C:
      return { byteLength: 2, components: 1 };
    case w:
    case T:
      return { byteLength: 2, components: 4 };
    case x:
    case b:
    case S:
      return { byteLength: 4, components: 1 };
    case D:
    case O:
      return { byteLength: 4, components: 3 };
  }
  throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`);
}
(typeof __THREE_DEVTOOLS__ < `u` &&
  __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`, { detail: { revision: `186` } })),
  typeof window < `u` &&
    (window.__THREE__
      ? Et(`WARNING: Multiple instances of Three.js being imported.`)
      : (window.__THREE__ = `186`)));
