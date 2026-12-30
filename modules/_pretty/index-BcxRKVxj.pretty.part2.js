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
var Sc =
    `alphaMap.alphaTest.anisotropy.anisotropyMap.anisotropyRotation.aoMap.aoMapIntensity.attenuationColor.attenuationDistance.bumpMap.bumpScale.clearcoat.clearcoatMap.clearcoatNormalMap.clearcoatNormalScale.clearcoatRoughness.color.dashOffset.dashSize.dispersion.displacementBias.displacementMap.displacementScale.emissive.emissiveIntensity.emissiveMap.envMap.envMapIntensity.envMapRotation.gapSize.gradientMap.ior.iridescence.iridescenceIOR.iridescenceMap.iridescenceThickness.iridescenceThicknessMap.lightMap.lightMapIntensity.linewidth.map.matcap.metalness.metalnessMap.normalMap.normalScale.opacity.reflectivity.retroreflectivity.rotation.roughness.roughnessMap.scale.sheen.sheenColor.sheenColorMap.sheenRoughness.sheenRoughnessMap.shininess.size.specular.specularColor.specularColorMap.specularIntensity.specularIntensityMap.specularMap.steps.thickness.transmission.transmissionMap.wireframe`.split(
      `.`,
    ),
  Cc = new WeakMap(),
  wc = new WeakMap(),
  Tc = new WeakMap(),
  Ec = new WeakMap(),
  Dc = class {
    constructor(e) {
      ((this.renderObjects = new WeakMap()),
        (this.hasNode = this.containsNode(e)),
        (this.hasAnimation = e.object.isSkinnedMesh === !0),
        (this.refreshUniforms = Sc),
        (this.renderId = 0));
    }
    firstInitialization(e) {
      return this.renderObjects.has(e) === !1 && (this.getRenderObjectData(e), !0);
    }
    hasDynamicInstancing(e) {
      return (
        e.isInstancedMesh === !0 &&
        (e.instanceMatrix.usage === 35048 || (e.instanceColor !== null && e.instanceColor.usage === 35048))
      );
    }
    needsVelocity(e) {
      let t = e.getMRT();
      return t !== null && t.has(`velocity`);
    }
    getRenderObjectData(e) {
      let t = this.renderObjects.get(e);
      if (t === void 0) {
        let { geometry: n, object: r } = e;
        ((t = {
          geometryId: n.id,
          geometryVersion: this.getGeometryData(n)._version,
          materialVersion: this.getMaterialData(e.material)._version,
          worldMatrix: r.matrixWorld.clone(),
        }),
          r.center && (t.center = r.center.clone()),
          r.morphTargetInfluences && (t.morphTargetInfluences = r.morphTargetInfluences.slice()),
          r.isInstancedMesh === !0 &&
            ((t.instanceMatrixVersion = r.instanceMatrix.version),
            (t.instanceColorVersion = r.instanceColor === null ? null : r.instanceColor.version),
            (t.morphTextureVersion = r.morphTexture === null ? null : r.morphTexture.version)),
          r.isBatchedMesh === !0 &&
            ((t.matricesTextureVersion = r._matricesTexture.version),
            (t.colorsTextureVersion = r._colorsTexture === null ? null : r._colorsTexture.version),
            (t.indirectTextureVersion = r._indirectTexture.version)),
          e.bundle !== null && (t.version = e.bundle.version));
        let { width: i, height: a } = e.context;
        ((t.bufferWidth = i), (t.bufferHeight = a));
        let { environmentIntensity: o, environmentRotation: s } = e.scene;
        ((t.environmentIntensity = o),
          (t.environmentRotation = s.clone()),
          (t.lights = this.getLightsData(e.lightsNode.getBuiltinLights(), [])),
          this.renderObjects.set(e, t));
      }
      return t;
    }
    getAttributesData(e) {
      let t = {};
      for (let n in e) {
        let r = e[n];
        t[n] = {
          id: r.isInterleavedBufferAttribute ? r.data.uuid : r.id,
          version: r.isInterleavedBufferAttribute ? r.data.version : r.version,
        };
      }
      return t;
    }
    containsNode(e) {
      let t = e.material;
      for (let e in t) if (t[e] && t[e].isNode) return !0;
      return !!(
        e.context.modelViewMatrix ||
        e.context.modelNormalViewMatrix ||
        e.context.getAO ||
        e.context.getShadow
      );
    }
    getGeometryData(e) {
      let t = Tc.get(e);
      return (
        t === void 0 &&
          ((t = {
            _renderId: -1,
            _version: 0,
            attributes: this.getAttributesData(e.attributes),
            indexId: e.index ? e.index.id : null,
            indexVersion: e.index ? e.index.version : null,
            drawRange: { start: e.drawRange.start, count: e.drawRange.count },
          }),
          e.addEventListener(`dispose`, () => {
            t._version++;
          }),
          Tc.set(e, t)),
        t
      );
    }
    getTextureData(e) {
      let t = Ec.get(e);
      if (t === void 0) {
        t = { _version: 0 };
        let n = () => {
          t._version++;
        };
        (e.renderTarget === null
          ? e.addEventListener(`dispose`, n)
          : e.renderTarget.addEventListener(`dispose`, n),
          Ec.set(e, t));
      }
      return t;
    }
    getMaterialData(e) {
      let t = wc.get(e);
      if (t === void 0) {
        t = { _renderId: -1, _version: 0 };
        for (let n of this.refreshUniforms) {
          let r = e[n];
          r !== void 0 &&
            (r === null
              ? (t[n] = null)
              : typeof r == `object` && r.clone !== void 0
                ? r.isTexture === !0
                  ? (t[n] = { id: r.id, version: 0, cacheVersion: this.getTextureData(r)._version })
                  : (t[n] = r.clone())
                : (t[n] = r));
        }
        wc.set(e, t);
      }
      return t;
    }
    equals(e, t, n) {
      let { object: r, material: i, geometry: a } = e,
        o = this.getRenderObjectData(e);
      if (o.worldMatrix.equals(r.matrixWorld) !== !0) return (o.worldMatrix.copy(r.matrixWorld), !1);
      let s = this.getMaterialData(e.material);
      if (s._renderId !== n) {
        s._renderId = n;
        let e = !1;
        for (let t in s) {
          let n = s[t],
            r = i[t];
          if (t !== `_renderId` && t !== `_version`) {
            if (n === null || r == null)
              n !== (r === void 0 ? null : r) &&
                ((s[t] =
                  r == null
                    ? null
                    : r.isTexture === !0
                      ? { id: r.id, version: r.version, cacheVersion: this.getTextureData(r)._version }
                      : typeof r == `object` && r.clone !== void 0
                        ? r.clone()
                        : r),
                (e = !0));
            else if (n.equals !== void 0) n.equals(r) === !1 && (n.copy(r), (e = !0));
            else if (r.isTexture === !0) {
              let t = this.getTextureData(r);
              (n.id !== r.id || n.version !== r.version || n.cacheVersion !== t._version) &&
                ((n.id = r.id), (n.version = r.version), (n.cacheVersion = t._version), (e = !0));
            } else n !== r && ((s[t] = r), (e = !0));
          }
        }
        e === !0 && s._version++;
      }
      if (o.materialVersion !== s._version) return ((o.materialVersion = s._version), !1);
      let { width: c, height: l } = e.context;
      if (o.bufferWidth !== c || o.bufferHeight !== l) return ((o.bufferWidth = c), (o.bufferHeight = l), !1);
      if (o.geometryId !== a.id)
        return ((o.geometryId = a.id), (o.geometryVersion = this.getGeometryData(a)._version), !1);
      let u = this.getGeometryData(e.geometry);
      if (u._renderId !== n) {
        u._renderId = n;
        let e = !1,
          t = a.attributes,
          r = u.attributes,
          i = 0,
          o = 0;
        for (let e in t) i++;
        for (let n in r) {
          o++;
          let i = r[n],
            a = t[n];
          if (a === void 0) {
            (delete r[n], (e = !0));
            continue;
          }
          let s = a.isInterleavedBufferAttribute ? a.data.uuid : a.id,
            c = a.isInterleavedBufferAttribute ? a.data.version : a.version;
          (i.id !== s || i.version !== c) && ((i.id = s), (i.version = c), (e = !0));
        }
        o !== i && ((u.attributes = this.getAttributesData(t)), (e = !0));
        let s = a.index,
          c = s ? s.id : null,
          l = s ? s.version : null;
        ((u.indexId !== c || u.indexVersion !== l) && ((u.indexId = c), (u.indexVersion = l), (e = !0)),
          (u.drawRange.start !== a.drawRange.start || u.drawRange.count !== a.drawRange.count) &&
            ((u.drawRange.start = a.drawRange.start), (u.drawRange.count = a.drawRange.count), (e = !0)),
          e === !0 && u._version++);
      }
      if (o.geometryVersion !== u._version) return ((o.geometryVersion = u._version), !1);
      if (o.morphTargetInfluences) {
        let e = !1;
        for (let t = 0; t < o.morphTargetInfluences.length; t++)
          o.morphTargetInfluences[t] !== r.morphTargetInfluences[t] &&
            ((o.morphTargetInfluences[t] = r.morphTargetInfluences[t]), (e = !0));
        if (e) return !1;
      }
      if (r.isInstancedMesh === !0) {
        let e = r.instanceColor === null ? null : r.instanceColor.version,
          t = r.morphTexture === null ? null : r.morphTexture.version;
        if (
          o.instanceMatrixVersion !== r.instanceMatrix.version ||
          o.instanceColorVersion !== e ||
          o.morphTextureVersion !== t
        )
          return (
            (o.instanceMatrixVersion = r.instanceMatrix.version),
            (o.instanceColorVersion = e),
            (o.morphTextureVersion = t),
            !1
          );
      }
      if (r.isBatchedMesh === !0) {
        let e = r._colorsTexture === null ? null : r._colorsTexture.version;
        if (
          o.matricesTextureVersion !== r._matricesTexture.version ||
          o.colorsTextureVersion !== e ||
          o.indirectTextureVersion !== r._indirectTexture.version
        )
          return (
            (o.matricesTextureVersion = r._matricesTexture.version),
            (o.colorsTextureVersion = e),
            (o.indirectTextureVersion = r._indirectTexture.version),
            !1
          );
      }
      if (o.lights)
        for (let e = 0; e < t.length; e++) {
          let n = o.lights[e],
            r = t[e];
          if (
            n.map !== r.map ||
            n.cacheVersion !== r.cacheVersion ||
            n.shadowMapWidth !== r.shadowMapWidth ||
            n.shadowMapHeight !== r.shadowMapHeight
          )
            return (
              (n.map = r.map),
              (n.cacheVersion = r.cacheVersion),
              (n.shadowMapWidth = r.shadowMapWidth),
              (n.shadowMapHeight = r.shadowMapHeight),
              !1
            );
        }
      let d = e.scene;
      return d.environment !== null &&
        i.envMap === null &&
        (o.environmentIntensity !== d.environmentIntensity ||
          o.environmentRotation.equals(d.environmentRotation) === !1)
        ? ((o.environmentIntensity = d.environmentIntensity),
          o.environmentRotation.copy(d.environmentRotation),
          !1)
        : o.center && o.center.equals(r.center) === !1
          ? (o.center.copy(r.center), !1)
          : (e.bundle !== null && (o.version = e.bundle.version), !0);
    }
    getLightsData(e, t) {
      t.length = 0;
      for (let n of e) {
        let e = null;
        (n.isSpotLight === !0 &&
          n.map !== null &&
          (e = { map: n.map.version, cacheVersion: this.getTextureData(n.map)._version }),
          n.castShadow === !0 &&
            n.shadow !== void 0 &&
            (e === null && (e = {}),
            (e.shadowMapWidth = n.shadow.mapSize.width),
            (e.shadowMapHeight = n.shadow.mapSize.height)),
          e !== null && t.push(e));
      }
      return t;
    }
    getLights(e, t) {
      let n = Cc.get(e);
      return (
        n === void 0 && ((n = { renderId: -1, lightsData: [] }), Cc.set(e, n)),
        n.renderId === t
          ? n.lightsData
          : ((n.renderId = t), this.getLightsData(e.getBuiltinLights(), n.lightsData), n.lightsData)
      );
    }
    needsRefresh(e, t) {
      if (
        this.hasNode ||
        this.hasAnimation ||
        this.hasDynamicInstancing(e.object) ||
        this.firstInitialization(e) ||
        this.needsVelocity(t.renderer)
      )
        return vt.FULL;
      let { renderId: n } = t,
        r = vt.NONE;
      this.renderId !== n && ((this.renderId = n), (r = vt.SHARED));
      let i = e.object.static === !0,
        a =
          e.bundle !== null &&
          e.bundle.static === !0 &&
          this.getRenderObjectData(e).version === e.bundle.version;
      if (i || a) return r;
      let o = this.getLights(e.lightsNode, n);
      return (this.equals(e, o, n) === !1 && (r = vt.FULL), r);
    }
  },
  Oc = [/^StackTrace\.js$/, /^TSLCore\.js$/, /^.*Node\.js$/, /^three\.webgpu.*\.js$/];
function kc(e) {
  let t = /(?:at\s+(.+?)\s+\()?(?:(.+?)@)?([^@\s()]+):(\d+):(\d+)/;
  return e
    .split(
      `
`,
    )
    .map((e) => {
      let n = e.match(t);
      if (!n) return null;
      let r = n[1] || n[2] || ``,
        i = n[3].split(`?`)[0],
        a = parseInt(n[4], 10),
        o = parseInt(n[5], 10);
      return { fn: r, file: i.split(`/`).pop(), line: a, column: o };
    })
    .filter((e) => e && !Oc.some((t) => t.test(e.file)));
}
var Ac = class {
  constructor(e = null) {
    ((this.isStackTrace = !0), (this.stack = kc(e || Error().stack)));
  }
  getLocation() {
    if (this.stack.length === 0) return `[Unknown location]`;
    let e = this.stack[0],
      t = e.fn;
    return `${t ? `"${t}()" at ` : ``}"${e.file}:${e.line}"`;
  }
  getError(e) {
    return this.stack.length === 0
      ? e
      : `${e}\n${this.stack.map((e) => {
          let t = `${e.file}:${e.line}:${e.column}`;
          return e.fn ? `    at ${e.fn} (${t})` : `    at ${t}`;
        }).join(`
`)}`;
  }
};
function jc(e, t = 0) {
  let n = 3735928559 ^ t,
    r = 1103547991 ^ t;
  if (Array.isArray(e))
    for (let t = 0, i; t < e.length; t++)
      ((i = e[t]), (n = Math.imul(n ^ i, 2654435761)), (r = Math.imul(r ^ i, 1597334677)));
  else
    for (let t = 0, i; t < e.length; t++)
      ((i = e.charCodeAt(t)), (n = Math.imul(n ^ i, 2654435761)), (r = Math.imul(r ^ i, 1597334677)));
  return (
    (n = Math.imul(n ^ (n >>> 16), 2246822507)),
    (n ^= Math.imul(r ^ (r >>> 13), 3266489909)),
    (r = Math.imul(r ^ (r >>> 16), 2246822507)),
    (r ^= Math.imul(n ^ (n >>> 13), 3266489909)),
    4294967296 * (2097151 & r) + (n >>> 0)
  );
}
var Mc = (e) => jc(e),
  Nc = (e) => jc(e),
  Pc = (...e) => jc(e),
  Fc = new Map([
    [1, `float`],
    [2, `vec2`],
    [3, `vec3`],
    [4, `vec4`],
    [9, `mat3`],
    [16, `mat4`],
  ]),
  Ic = new WeakMap();
function Lc(e) {
  return Fc.get(e);
}
function Rc(e) {
  if (/[iu]?vec\d/.test(e))
    return e.startsWith(`ivec`) ? Int32Array : e.startsWith(`uvec`) ? Uint32Array : Float32Array;
  if (/mat\d/.test(e) || /float/.test(e)) return Float32Array;
  if (/uint/.test(e)) return Uint32Array;
  if (/int/.test(e)) return Int32Array;
  throw Error(`THREE.NodeUtils: Unsupported type: ${e}`);
}
function zc(e) {
  if (/float|int|uint|bool/.test(e)) return 1;
  if (/vec2/.test(e)) return 2;
  if (/vec3/.test(e)) return 3;
  if (/vec4/.test(e) || /mat2/.test(e)) return 4;
  if (/mat3/.test(e)) return 9;
  if (/mat4/.test(e)) return 16;
  Dt(`TSL: Unsupported type: ${e}`, new Ac());
}
function Bc(e) {
  if (/float|int|uint|bool/.test(e)) return 1;
  if (/vec2/.test(e)) return 2;
  if (/vec3/.test(e)) return 3;
  if (/vec4/.test(e) || /mat2/.test(e)) return 4;
  if (/mat3/.test(e)) return 12;
  if (/mat4/.test(e)) return 16;
  Dt(`TSL: Unsupported type: ${e}`, new Ac());
}
function Vc(e) {
  if (/float|int|uint|bool/.test(e)) return 1;
  if (/vec2/.test(e)) return 2;
  if (/vec3/.test(e) || /vec4/.test(e)) return 4;
  if (/mat2/.test(e)) return 2;
  if (/mat3/.test(e) || /mat4/.test(e)) return 4;
  Dt(`TSL: Unsupported type: ${e}`, new Ac());
}
function Hc(e) {
  if (e == null) return null;
  let t = typeof e;
  return e.isNode === !0
    ? `node`
    : t === `number`
      ? `float`
      : t === `boolean`
        ? `bool`
        : t === `string`
          ? `string`
          : t === `function`
            ? `shader`
            : e.isVector2 === !0
              ? `vec2`
              : e.isVector3 === !0
                ? `vec3`
                : e.isVector4 === !0
                  ? `vec4`
                  : e.isMatrix2 === !0
                    ? `mat2`
                    : e.isMatrix3 === !0
                      ? `mat3`
                      : e.isMatrix4 === !0
                        ? `mat4`
                        : e.isColor === !0
                          ? `color`
                          : e instanceof ArrayBuffer
                            ? `ArrayBuffer`
                            : null;
}
function Uc(e) {
  if (e.isDepthTexture === !0) return `float`;
  let t = e.format,
    n;
  n =
    t === 1028 || t === 1029 || t === 1026 || t === 1027 || t === 1021
      ? 1
      : t === 1030 || t === 1031
        ? 2
        : t === 1022 || t === 1032
          ? 3
          : 4;
  let r;
  if (((r = e.type === 1014 ? `uint` : e.type === 1013 ? `int` : `float`), n === 1)) return r;
  let i = Lc(n);
  return (r !== `float` && (i = r[0] + i), i);
}
function Wc(e, ...t) {
  let n = e ? e.slice(-4) : void 0;
  return (
    t.length === 1 &&
      (n === `vec2`
        ? (t = [t[0], t[0]])
        : n === `vec3`
          ? (t = [t[0], t[0], t[0]])
          : n === `vec4` && (t = [t[0], t[0], t[0], t[0]])),
    e === `color`
      ? new dr(...t)
      : n === `vec2`
        ? new on(...t)
        : n === `vec3`
          ? new N(...t)
          : n === `vec4`
            ? new En(...t)
            : n === `mat2`
              ? new vc(...t)
              : n === `mat3`
                ? new un(...t)
                : n === `mat4`
                  ? new An(...t)
                  : e === `bool`
                    ? t[0] || !1
                    : e === `float` || e === `int` || e === `uint`
                      ? t[0] || 0
                      : e === `string`
                        ? t[0] || ``
                        : e === `ArrayBuffer`
                          ? qc(t[0])
                          : null
  );
}
function Gc(e) {
  let t = Ic.get(e);
  return (t === void 0 && ((t = {}), Ic.set(e, t)), t);
}
function Kc(e) {
  let t = ``,
    n = new Uint8Array(e);
  for (let e = 0; e < n.length; e++) t += String.fromCharCode(n[e]);
  return btoa(t);
}
function qc(e) {
  return Uint8Array.from(atob(e), (e) => e.charCodeAt(0)).buffer;
}
function Jc(e) {
  return (
    e[0] !== void 0 && e[0] !== null && (e[0].isNode || Object.getPrototypeOf(e[0]) !== Object.prototype)
  );
}
var Yc = { VERTEX: `vertex`, FRAGMENT: `fragment` },
  Xc = { NONE: `none`, FRAME: `frame`, RENDER: `render`, OBJECT: `object` },
  Zc = {
    BOOLEAN: `bool`,
    INTEGER: `int`,
    FLOAT: `float`,
    VECTOR2: `vec2`,
    VECTOR3: `vec3`,
    VECTOR4: `vec4`,
    MATRIX2: `mat2`,
    MATRIX3: `mat3`,
    MATRIX4: `mat4`,
  },
  Qc = { READ_ONLY: `readOnly`, WRITE_ONLY: `writeOnly`, READ_WRITE: `readWrite` },
  $c = [`fragment`, `vertex`],
  el = [`setup`, `analyze`, `generate`],
  tl = [...$c, `compute`],
  nl = [`x`, `y`, `z`, `w`],
  rl = { analyze: `setup`, generate: `analyze` },
  il = 0,
  al = class e extends jt {
    static get type() {
      return `Node`;
    }
    constructor(t = null) {
      (super(),
        (this.nodeType = t),
        (this.updateType = Xc.NONE),
        (this.updateBeforeType = Xc.NONE),
        (this.updateAfterType = Xc.NONE),
        (this.version = 0),
        (this.name = ``),
        (this.global = !1),
        (this.parents = !1),
        (this.isNode = !0),
        (this._beforeNodes = null),
        (this._cacheKey = null),
        (this._uuid = null),
        (this._cacheKeyVersion = 0),
        (this.id = il++),
        (this.stackTrace = null),
        e.captureStackTrace === !0 && (this.stackTrace = new Ac()));
    }
    set needsUpdate(e) {
      e === !0 && this.version++;
    }
    get uuid() {
      return (this._uuid === null && (this._uuid = an.generateUUID()), this._uuid);
    }
    get type() {
      return this.constructor.type;
    }
    onUpdate(e, t) {
      return ((this.updateType = t), (this.update = e.bind(this)), this);
    }
    onFrameUpdate(e) {
      return this.onUpdate(e, Xc.FRAME);
    }
    onRenderUpdate(e) {
      return this.onUpdate(e, Xc.RENDER);
    }
    onObjectUpdate(e) {
      return this.onUpdate(e, Xc.OBJECT);
    }
    onReference(e) {
      return ((this.updateReference = e.bind(this)), this);
    }
    updateReference() {
      return this;
    }
    isGlobal() {
      return this.global;
    }
    *getChildren() {
      for (let { childNode: e } of this._getChildren()) yield e;
    }
    dispose() {
      this.dispatchEvent({ type: `dispose` });
    }
    traverse(e) {
      e(this);
      for (let t of this.getChildren()) t.traverse(e);
    }
    _getChildren(e = new Set()) {
      let t = [];
      e.add(this);
      for (let n of Object.getOwnPropertyNames(this)) {
        let r = this[n];
        if (!(n.startsWith(`_`) === !0 || e.has(r))) {
          if (Array.isArray(r) === !0)
            for (let e = 0; e < r.length; e++) {
              let i = r[e];
              i && i.isNode === !0 && t.push({ property: n, index: e, childNode: i });
            }
          else if (r && r.isNode === !0) t.push({ property: n, childNode: r });
          else if (r && Object.getPrototypeOf(r) === Object.prototype)
            for (let e in r) {
              if (e.startsWith(`_`) === !0) continue;
              let i = r[e];
              i && i.isNode === !0 && t.push({ property: n, index: e, childNode: i });
            }
        }
      }
      return t;
    }
    getCacheKey(e = !1, t = null) {
      if (((e ||= this.version !== this._cacheKeyVersion), e === !0 || this._cacheKey === null)) {
        t === null && (t = new Set());
        let n = [];
        for (let { property: r, childNode: i } of this._getChildren(t))
          n.push(Mc(r.slice(0, -4)), i.getCacheKey(e, t));
        ((this._cacheKey = Pc(Nc(n), this.customCacheKey())), (this._cacheKeyVersion = this.version));
      }
      return this._cacheKey;
    }
    customCacheKey() {
      return this.id;
    }
    getScope() {
      return this;
    }
    getHash() {
      return String(this.id);
    }
    getUpdateType() {
      return this.updateType;
    }
    getUpdateBeforeType() {
      return this.updateBeforeType;
    }
    getUpdateAfterType() {
      return this.updateAfterType;
    }
    getElementType(e) {
      let t = this.getNodeType(e);
      return e.getElementType(t);
    }
    getMemberType() {
      return `void`;
    }
    getNodeType(e, t = null) {
      let n = e.getDataFromNode(this),
        r;
      return (
        t === null
          ? ((r = n.type), r === void 0 && ((r = this.generateNodeType(e)), (n.type = r)))
          : ((n.typeFromOutput = n.typeFromOutput || {}),
            (r = n.typeFromOutput[t]),
            r === void 0 && ((r = this.generateNodeType(e, t)), (n.typeFromOutput[t] = r))),
        r
      );
    }
    generateNodeType(e, t = null) {
      let n = e.getNodeProperties(this);
      return n.outputNode ? n.outputNode.getNodeType(e, t) : this.nodeType;
    }
    getShared(e) {
      let t = this.getHash(e),
        n = e.getNodeFromHash(t),
        r = null;
      if (n && n !== this) r = n;
      else if (e.context.overrideNodes) {
        let t = e.context.overrideNodes.get(this);
        if (t) {
          let n = e.getDataFromNode(this);
          n.isOverwritten === !0
            ? (r = n.sharedNode)
            : ((n.isOverwritten = !0), (r = t(e).overrideNode(this, null)), (n.sharedNode = r));
        }
      }
      return r || this;
    }
    getArrayCount() {
      return null;
    }
    setup(e) {
      let t = e.getNodeProperties(this),
        n = 0;
      for (let e of this.getChildren()) t[`node` + n++] = e;
      return t.outputNode || null;
    }
    analyze(e, t = null) {
      let n = e.increaseUsage(this);
      if (this.parents === !0) {
        let n = e.getDataFromNode(this, `any`);
        ((n.stages = n.stages || {}),
          (n.stages[e.shaderStage] = n.stages[e.shaderStage] || []),
          n.stages[e.shaderStage].push(t));
      }
      if (n === 1) {
        let t = e.getNodeProperties(this);
        for (let n of Object.values(t)) n && n.isNode === !0 && n.build(e, this);
      }
    }
    generate(e, t) {
      let { outputNode: n } = e.getNodeProperties(this);
      if (n && n.isNode === !0) return n.build(e, t);
    }
    updateBefore() {
      Et(`Abstract function.`);
    }
    updateAfter() {
      Et(`Abstract function.`);
    }
    update() {
      Et(`Abstract function.`);
    }
    before(e) {
      return (this._beforeNodes === null && (this._beforeNodes = []), this._beforeNodes.push(e), this);
    }
    build(e, t = null) {
      let n = this.getShared(e);
      if (this !== n) return n.build(e, t);
      if (this._beforeNodes !== null) {
        let n = this._beforeNodes;
        this._beforeNodes = null;
        for (let r of n) r.build(e, t);
        this._beforeNodes = n;
      }
      let r = e.getDataFromNode(this);
      ((r.buildStages = r.buildStages || {}), (r.buildStages[e.buildStage] = !0));
      let i = rl[e.buildStage];
      if (i && r.buildStages[i] !== !0) {
        let t = e.getBuildStage();
        (e.setBuildStage(i), this.build(e), e.setBuildStage(t));
      }
      e.addChain(this);
      let a = null,
        o = e.getBuildStage();
      if (o === `setup`) {
        (e.addNode(this), this.updateReference(e));
        let t = e.getNodeProperties(this);
        if (t.initialized !== !0) {
          ((t.initialized = !0), (t.outputNode = this.setup(e) || t.outputNode || null));
          for (let n of Object.values(t))
            if (n && n.isNode === !0) {
              if (n.parents === !0) {
                let t = e.getNodeProperties(n);
                ((t.parents = t.parents || []), t.parents.push(this));
              }
              n.build(e);
            }
          e.addSequentialNode(this);
        }
        a = t.outputNode;
      } else if (o === `analyze`) this.analyze(e, t);
      else if (o === `generate`) {
        if (this.generate.length < 2) {
          let n = this.getNodeType(e),
            r = e.getDataFromNode(this);
          ((a = r.snippet),
            a === void 0
              ? r.generated === void 0
                ? ((r.generated = !0), (a = this.generate(e) || ``), (r.snippet = a))
                : (Et(`Node: Recursion detected.`, this), (a = `/* Recursion detected. */`))
              : r.flowCodes !== void 0 &&
                e.context.nodeBlock !== void 0 &&
                e.addFlowCodeHierarchy(this, e.context.nodeBlock),
            (a = e.format(a, n, t)));
        } else a = this.generate(e, t) || ``;
        a === `` &&
          t !== null &&
          t !== `void` &&
          t !== `OutputType` &&
          (Dt(`TSL: Invalid generated code, expected a "${t}".`), (a = e.generateConst(t)));
      }
      return (e.removeChain(this), a);
    }
    getSerializeChildren() {
      return this._getChildren();
    }
    serialize(e) {
      let t = this.getSerializeChildren(),
        n = {};
      for (let { property: r, index: i, childNode: a } of t)
        i === void 0
          ? (n[r] = a.toJSON(e.meta).uuid)
          : (n[r] === void 0 && (n[r] = Number.isInteger(i) ? [] : {}), (n[r][i] = a.toJSON(e.meta).uuid));
      Object.keys(n).length > 0 && (e.inputNodes = n);
    }
    deserialize(e) {
      if (e.inputNodes !== void 0) {
        let t = e.meta.nodes;
        for (let n in e.inputNodes)
          if (Array.isArray(e.inputNodes[n])) {
            let r = [];
            for (let i of e.inputNodes[n]) r.push(t[i]);
            this[n] = r;
          } else if (typeof e.inputNodes[n] == `object`) {
            let r = {};
            for (let i in e.inputNodes[n]) r[i] = t[e.inputNodes[n][i]];
            this[n] = r;
          } else {
            let r = e.inputNodes[n];
            this[n] = t[r];
          }
      }
    }
    toJSON(e) {
      let { uuid: t, type: n } = this,
        r = e === void 0 || typeof e == `string`;
      r && (e = { textures: {}, images: {}, nodes: {} });
      let i = e.nodes[t];
      i === void 0 &&
        ((i = {
          uuid: t,
          type: n,
          meta: e,
          metadata: { version: 4.7, type: `Node`, generator: `Node.toJSON` },
        }),
        r !== !0 && (e.nodes[i.uuid] = i),
        this.serialize(i),
        delete i.meta);
      function a(e) {
        let t = [];
        for (let n in e) {
          let r = e[n];
          (delete r.metadata, t.push(r));
        }
        return t;
      }
      if (r) {
        let t = a(e.textures),
          n = a(e.images),
          r = a(e.nodes);
        (t.length > 0 && (i.textures = t), n.length > 0 && (i.images = n), r.length > 0 && (i.nodes = r));
      }
      return i;
    }
  };
al.captureStackTrace = !1;
var ol = class extends al {
    static get type() {
      return `ArrayElementNode`;
    }
    constructor(e, t) {
      (super(), (this.node = e), (this.indexNode = t), (this.isArrayElementNode = !0));
    }
    generateNodeType(e) {
      return this.node.getElementType(e);
    }
    getMemberType(e, t) {
      return this.node.getMemberType(e, t);
    }
    generate(e) {
      let t = this.indexNode.getNodeType(e);
      return `${this.node.build(e)}[ ${this.indexNode.build(e, !e.isVector(t) && e.isInteger(t) ? t : `uint`)} ]`;
    }
  },
  sl = class extends al {
    static get type() {
      return `ConvertNode`;
    }
    constructor(e, t) {
      (super(), (this.node = e), (this.convertTo = t));
    }
    generateNodeType(e) {
      let t = this.node.getNodeType(e),
        n = null;
      for (let r of this.convertTo.split(`|`))
        (n === null || e.getTypeLength(t) === e.getTypeLength(r)) && (n = r);
      return n;
    }
    serialize(e) {
      (super.serialize(e), (e.convertTo = this.convertTo));
    }
    deserialize(e) {
      (super.deserialize(e), (this.convertTo = e.convertTo));
    }
    generate(e, t) {
      let n = this.node,
        r = this.getNodeType(e),
        i = n.build(e, r);
      return e.format(i, r, t);
    }
  },
  cl = class extends al {
    static get type() {
      return `TempNode`;
    }
    constructor(e = null) {
      (super(e), (this.isTempNode = !0));
    }
    hasDependencies(e) {
      return e.getDataFromNode(this).usageCount > 1;
    }
    build(e, t) {
      if (e.getBuildStage() === `generate`) {
        let n = e.getVectorType(this.getNodeType(e, t)),
          r = e.getDataFromNode(this);
        if (r.propertyName !== void 0) return e.format(r.propertyName, n, t);
        if (n !== `void` && t !== `void` && this.hasDependencies(e)) {
          let i = super.build(e, n),
            a = e.getVarFromNode(this, null, n),
            o = e.getPropertyName(a);
          return (
            e.addLineFlowCode(`${o} = ${i}`, this),
            (r.snippet = i),
            (r.propertyName = o),
            e.format(r.propertyName, n, t)
          );
        }
      }
      return super.build(e, t);
    }
  },
  ll = class extends cl {
    static get type() {
      return `JoinNode`;
    }
    constructor(e = [], t = null) {
      (super(t), (this.nodes = e));
    }
    generateNodeType(e) {
      return this.nodeType === null
        ? e.getTypeFromLength(this.nodes.reduce((t, n) => t + e.getTypeLength(n.getNodeType(e)), 0))
        : e.getVectorType(this.nodeType);
    }
    generate(e, t) {
      let n = this.getNodeType(e),
        r = e.getTypeLength(n),
        i = this.nodes,
        a = e.getComponentType(n),
        o = [],
        s = 0;
      for (let t of i) {
        if (s >= r) {
          Dt(`TSL: Length of parameters exceeds maximum length of function '${n}()' type.`, this.stackTrace);
          break;
        }
        let i = t.getNodeType(e),
          c = e.getTypeLength(i),
          l;
        if (
          (s + c > r &&
            (Dt(`TSL: Length of '${n}()' data exceeds maximum length of output type.`, this.stackTrace),
            (c = r - s),
            (i = e.getTypeFromLength(c))),
          (s += c),
          (l = t.build(e, i)),
          e.getComponentType(i) !== a)
        ) {
          let t = e.getTypeFromLength(c, a);
          l = e.format(l, i, t);
        }
        o.push(l);
      }
      let c = `${e.getType(n)}( ${o.join(`, `)} )`;
      return e.format(c, n, t);
    }
  },
  ul = nl.join(``),
  dl = class extends al {
    static get type() {
      return `SplitNode`;
    }
    constructor(e, t = `x`) {
      (super(), (this.node = e), (this.components = t), (this.isSplitNode = !0));
    }
    getVectorLength() {
      let e = this.components.length;
      for (let t of this.components) e = Math.max(nl.indexOf(t) + 1, e);
      return e;
    }
    getComponentType(e) {
      return e.getComponentType(this.node.getNodeType(e));
    }
    generateNodeType(e) {
      return e.getTypeFromLength(this.components.length, this.getComponentType(e));
    }
    getScope() {
      return this.node.getScope();
    }
    generate(e, t) {
      let n = this.node,
        r = e.getTypeLength(n.getNodeType(e)),
        i = null;
      if (r > 1) {
        let a = null;
        this.getVectorLength() >= r &&
          (a = e.getTypeFromLength(this.getVectorLength(), this.getComponentType(e)));
        let o = n.build(e, a);
        i =
          this.components.length === r && this.components === ul.slice(0, this.components.length)
            ? e.format(o, a, t)
            : e.format(`${o}.${this.components}`, this.getNodeType(e), t);
      } else i = n.build(e, t);
      return i;
    }
    serialize(e) {
      (super.serialize(e), (e.components = this.components));
    }
    deserialize(e) {
      (super.deserialize(e), (this.components = e.components));
    }
  },
  fl = class extends cl {
    static get type() {
      return `SetNode`;
    }
    constructor(e, t, n) {
      (super(), (this.sourceNode = e), (this.components = t), (this.targetNode = n));
    }
    generateNodeType(e) {
      return this.sourceNode.getNodeType(e);
    }
    generate(e) {
      let { sourceNode: t, components: n, targetNode: r } = this,
        i = this.getNodeType(e),
        a = e.getComponentType(r.getNodeType(e)),
        o = e.getTypeFromLength(n.length, a),
        s = r.build(e, o),
        c = t.build(e, i),
        l = e.getTypeLength(i),
        u = [];
      for (let e = 0; e < l; e++) {
        let t = nl[e];
        t === n[0] ? (u.push(s), (e += n.length - 1)) : u.push(c + `.` + t);
      }
      return `${e.getType(i)}( ${u.join(`, `)} )`;
    }
  },
  pl = class extends cl {
    static get type() {
      return `FlipNode`;
    }
    constructor(e, t) {
      (super(), (this.sourceNode = e), (this.components = t));
    }
    generateNodeType(e) {
      return this.sourceNode.getNodeType(e);
    }
    generate(e) {
      let { components: t, sourceNode: n } = this,
        r = this.getNodeType(e),
        i = n.build(e),
        a = e.getVarFromNode(this),
        o = e.getPropertyName(a);
      e.addLineFlowCode(o + ` = ` + i, this);
      let s = e.getTypeLength(r),
        c = [],
        l = 0;
      for (let e = 0; e < s; e++) {
        let n = nl[e];
        n === t[l] ? (c.push(`1.0 - ` + (o + `.` + n)), l++) : c.push(o + `.` + n);
      }
      return `${e.getType(r)}( ${c.join(`, `)} )`;
    }
  },
  ml = class extends al {
    static get type() {
      return `InputNode`;
    }
    constructor(e, t = null) {
      (super(t), (this.isInputNode = !0), (this.value = e), (this.precision = null));
    }
    generateNodeType() {
      return this.nodeType === null ? Hc(this.value) : this.nodeType;
    }
    getInputType(e) {
      return this.getNodeType(e);
    }
    setPrecision(e) {
      return ((this.precision = e), this);
    }
    serialize(e) {
      (super.serialize(e),
        (e.value = this.value),
        this.value && this.value.toArray && (e.value = this.value.toArray()),
        (e.valueType = Hc(this.value)),
        (e.nodeType = this.nodeType),
        e.valueType === `ArrayBuffer` && (e.value = Kc(e.value)),
        (e.precision = this.precision));
    }
    deserialize(e) {
      (super.deserialize(e),
        (this.nodeType = e.nodeType),
        (this.value = Array.isArray(e.value) ? Wc(e.valueType, ...e.value) : e.value),
        (this.precision = e.precision || null),
        this.value && this.value.fromArray && (this.value = this.value.fromArray(e.value)));
    }
    generate() {
      Et(`Abstract function.`);
    }
  },
  hl = /float|u?int/,
  gl = class extends ml {
    static get type() {
      return `ConstNode`;
    }
    constructor(e, t = null) {
      (super(e, t), (this.isConstNode = !0));
    }
    generateConst(e) {
      return e.generateConst(this.getNodeType(e), this.value);
    }
    generate(e, t) {
      let n = this.getNodeType(e);
      return hl.test(n) && hl.test(t)
        ? e.generateConst(t, this.value)
        : e.format(this.generateConst(e), n, t);
    }
  },
  _l = class extends al {
    static get type() {
      return `MemberNode`;
    }
    constructor(e, t) {
      (super(), (this.structNode = e), (this.property = t), (this.isMemberNode = !0));
    }
    hasMember(e) {
      return this.structNode.isMemberNode && this.structNode.hasMember(e) === !1
        ? !1
        : this.structNode.getMemberType(e, this.property) !== `void`;
    }
    generateNodeType(e) {
      return this.hasMember(e) === !1 ? `float` : this.structNode.getMemberType(e, this.property);
    }
    getMemberType(e, t) {
      if (this.hasMember(e) === !1) return `float`;
      let n = this.getNodeType(e);
      return e.getStructTypeNode(n).getMemberType(e, t);
    }
    generate(e) {
      if (this.hasMember(e) === !1) {
        Et(`TSL: Member "${this.property}" does not exist in struct.`, this.stackTrace);
        let t = this.getNodeType(e);
        return e.generateConst(t);
      }
      return this.structNode.build(e) + `.` + this.property;
    }
  },
  vl = null,
  yl = new Map();
function bl(e, t) {
  if (yl.has(e)) {
    Et(`TSL: Redefinition of method chaining '${e}'.`);
    return;
  }
  if (typeof t != `function`) throw Error(`THREE.TSL: Node element ${e} is not a function`);
  (yl.set(e, t),
    e !== `assign` &&
      ((al.prototype[e] = function (...e) {
        return this.isStackNode ? this.addToStack(t(...e)) : t(this, ...e);
      }),
      (al.prototype[e + `Assign`] = function (...e) {
        return this.isStackNode ? this.assign(e[0], t(...e)) : this.assign(t(this, ...e));
      })));
}
var xl = (e) => e.replace(/r|s/g, `x`).replace(/g|t/g, `y`).replace(/b|p/g, `z`).replace(/a|q/g, `w`),
  Sl = (e) => xl(e).split(``).sort().join(``);
((al.prototype.assign = function (...e) {
  if (this.isStackNode !== !0)
    return (
      vl === null
        ? Dt(`TSL: No stack defined for assign operation. Make sure the assign is inside a Fn().`, new Ac())
        : vl.assign(this, ...e),
      this
    );
  {
    let t = yl.get(`assign`);
    return this.addToStack(t(...e));
  }
}),
  (al.prototype.toVarIntent = function () {
    return this;
  }),
  (al.prototype.get = function (e) {
    return new _l(this, e);
  }));
var Cl = {};
function wl(e, t, n) {
  Cl[e] =
    Cl[t] =
    Cl[n] =
      {
        get() {
          this._cache = this._cache || {};
          let t = this._cache[e];
          return (t === void 0 && ((t = new dl(this, e)), (this._cache[e] = t)), t);
        },
        set(t) {
          this[e].assign(Ql(t));
        },
      };
  let r = e.toUpperCase(),
    i = t.toUpperCase(),
    a = n.toUpperCase();
  ((al.prototype[`set` + r] =
    al.prototype[`set` + i] =
    al.prototype[`set` + a] =
      function (t) {
        let n = Sl(e);
        return new fl(this, n, Ql(t));
      }),
    (al.prototype[`flip` + r] =
      al.prototype[`flip` + i] =
      al.prototype[`flip` + a] =
        function () {
          let t = Sl(e);
          return new pl(this, t);
        }));
}
var Tl = [`x`, `y`, `z`, `w`],
  El = [`r`, `g`, `b`, `a`],
  Dl = [`s`, `t`, `p`, `q`];
for (let e = 0; e < 4; e++) {
  let t = Tl[e],
    n = El[e],
    r = Dl[e];
  wl(t, n, r);
  for (let i = 0; i < 4; i++) {
    ((t = Tl[e] + Tl[i]), (n = El[e] + El[i]), (r = Dl[e] + Dl[i]), wl(t, n, r));
    for (let a = 0; a < 4; a++) {
      ((t = Tl[e] + Tl[i] + Tl[a]), (n = El[e] + El[i] + El[a]), (r = Dl[e] + Dl[i] + Dl[a]), wl(t, n, r));
      for (let o = 0; o < 4; o++)
        ((t = Tl[e] + Tl[i] + Tl[a] + Tl[o]),
          (n = El[e] + El[i] + El[a] + El[o]),
          (r = Dl[e] + Dl[i] + Dl[a] + Dl[o]),
          wl(t, n, r));
    }
  }
}
for (let e = 0; e < 32; e++)
  Cl[e] = {
    get() {
      this._cache = this._cache || {};
      let t = this._cache[e];
      return (t === void 0 && ((t = new ol(this, new gl(e, `uint`))), (this._cache[e] = t)), t);
    },
    set(t) {
      this[e].assign(Ql(t));
    },
  };
Object.defineProperties(al.prototype, Cl);
var Ol = function (e, t = null) {
    let n = Hc(e);
    return n === `node`
      ? e
      : (t === null && (n === `float` || n === `boolean`)) || (n && n !== `shader` && n !== `string`)
        ? Ql(ql(e, t))
        : n === `shader`
          ? e.isFn
            ? e
            : P(e)
          : e;
  },
  kl = function (e, t = null) {
    for (let n in e) e[n] = Ql(e[n], t);
    return e;
  },
  Al = function (e, t = null) {
    let n = e.length;
    for (let r = 0; r < n; r++) e[r] = Ql(e[r], t);
    return e;
  },
  jl = function (e, t = null, n = null, r = null) {
    function i(e) {
      return (
        r === null ? (e = Ql(e)) : ((e = Ql(Object.assign(e, r))), r.intent === !0 && (e = e.toVarIntent())),
        e
      );
    }
    let a,
      o = t,
      s,
      c;
    function l(t) {
      let n;
      return (
        (n = o ? (/[a-z]/i.test(o) ? o + `()` : o) : e.type),
        s !== void 0 && t.length < s
          ? (Dt(`TSL: "${n}" parameter length is less than minimum required.`, new Ac()),
            t.concat(Array(s - t.length).fill(0)))
          : c !== void 0 && t.length > c
            ? (Dt(`TSL: "${n}" parameter length exceeds limit.`, new Ac()), t.slice(0, c))
            : t
      );
    }
    return (
      t === null
        ? (a = (...t) => i(new e(...tu(l(t)))))
        : n === null
          ? (a = (...n) => i(new e(t, ...tu(l(n)))))
          : ((n = Ql(n)), (a = (...r) => i(new e(t, ...tu(l(r)), n)))),
      (a.setParameterLength = (...e) => (
        e.length === 1 ? (s = c = e[0]) : e.length === 2 && ([s, c] = e),
        a
      )),
      (a.setName = (e) => ((o = e), a)),
      a
    );
  },
  Ml = function (e, ...t) {
    return new e(...tu(t));
  },
  Nl = class extends al {
    constructor(e, t) {
      (super(), (this.shaderNode = e), (this.rawInputs = t), (this.isShaderCallNodeInternal = !0));
    }
    generateNodeType(e) {
      return this.shaderNode.nodeType || this.getOutputNode(e).getNodeType(e);
    }
    getElementType(e) {
      return this.getOutputNode(e).getElementType(e);
    }
    getMemberType(e, t) {
      return this.getOutputNode(e).getMemberType(e, t);
    }
    call(e) {
      let { shaderNode: t, rawInputs: n } = this,
        r = e.getNodeProperties(t),
        i = e.getClosestSubBuild(t.subBuilds) || ``,
        a = i || `default`;
      if (r[a]) return r[a];
      let o = e.subBuildFn,
        s = e.fnCall;
      ((e.subBuildFn = i), (e.fnCall = this));
      let c = null;
      if (t.layout) {
        if (n) {
          let r = t.layout.inputs;
          if (Jc(n)) {
            let t = n;
            for (let n = 0; n < r.length; n++) {
              let r = t[n];
              r && r.isNode && r.build(e);
            }
          } else {
            let t = n[0];
            for (let n of r) {
              let r = t[n.name];
              r && r.isNode && r.build(e);
            }
          }
        }
        let r = e.buildFunctionNode(t);
        e.addInclude(r);
        let i = n ? Pl(n) : null;
        c = r.call(i);
      } else {
        let r = new Proxy(e, {
            get: (e, t, n) => {
              let r;
              return (
                (r =
                  Symbol.iterator === t
                    ? function* () {
                        yield void 0;
                      }
                    : Reflect.get(e, t, n)),
                r
              );
            },
          }),
          i = n ? Fl(n) : null,
          a = Array.isArray(n) ? n.length > 0 : n !== null,
          o = t.jsFunc;
        c = Ql(a || o.length > 1 ? o(i, r) : o(r));
      }
      return ((e.subBuildFn = o), (e.fnCall = s), t.once && (r[a] = c), c);
    }
    setupOutput(e) {
      return (e.addStack(), (e.stack.outputNode = this.call(e)), e.removeStack());
    }
    getOutputNode(e) {
      let t = e.getNodeProperties(this),
        n = e.getSubBuildOutput(this);
      return ((t[n] = t[n] || this.setupOutput(e)), (t[n].subBuild = e.getClosestSubBuild(this)), t[n]);
    }
    build(e, t = null) {
      let n = null,
        r = e.getBuildStage(),
        i = e.getNodeProperties(this),
        a = e.getSubBuildOutput(this),
        o = this.getOutputNode(e),
        s = e.fnCall;
      if (((e.fnCall = this), r === `setup`)) {
        let t = e.getSubBuildProperty(`initialized`, this);
        if (
          i[t] !== !0 &&
          ((i[t] = !0), (i[a] = this.getOutputNode(e)), i[a].build(e), this.shaderNode.subBuilds)
        )
          for (let t of e.chaining) {
            let n = e.getDataFromNode(t, `any`);
            n.subBuilds = n.subBuilds || new Set();
            for (let e of this.shaderNode.subBuilds) n.subBuilds.add(e);
          }
        n = i[a];
      } else r === `analyze` ? o.build(e, t) : r === `generate` && (n = o.build(e, t) || ``);
      return ((e.fnCall = s), n);
    }
  };
function Pl(e) {
  let t;
  return (eu(e), (t = Jc(e) ? [...e] : e[0]), t);
}
function Fl(e) {
  let t = 0;
  return (
    eu(e),
    new Proxy(e, {
      get: (n, r, i) => {
        let a;
        if (r === `length`) return ((a = e.length), a);
        if (Symbol.iterator === r)
          a = function* () {
            for (let t of e) yield Ql(t);
          };
        else {
          if (e.length > 0) {
            if (Object.getPrototypeOf(e[0]) === Object.prototype) {
              let n = e[0];
              a = n[r] === void 0 ? n[t++] : Reflect.get(n, r, i);
            } else e[0] instanceof al && (a = e[r] === void 0 ? e[t++] : Reflect.get(e, r, i));
          } else a = Reflect.get(n, r, i);
          a = Ql(a);
        }
        return a;
      },
    })
  );
}
var Il = class extends al {
    constructor(e, t) {
      (super(t), (this.jsFunc = e), (this.layout = null), (this.global = !0), (this.once = !1));
    }
    setLayout(e) {
      return ((this.layout = e), this);
    }
    getLayout() {
      return this.layout;
    }
    call(e = null) {
      return new Nl(this, e);
    }
    setup() {
      return this.call();
    }
  },
  Ll = [!1, !0],
  Rl = [0, 1, 2, 3],
  zl = [-1, -2],
  Bl = [
    0.5,
    1.5,
    1 / 3,
    1e-6,
    1e6,
    Math.PI,
    Math.PI * 2,
    1 / Math.PI,
    2 / Math.PI,
    1 / (Math.PI * 2),
    Math.PI / 2,
  ],
  Vl = new Map();
for (let e of Ll) Vl.set(e, new gl(e));
var Hl = new Map();
for (let e of Rl) Hl.set(e, new gl(e, `uint`));
var Ul = new Map([...Hl].map((e) => new gl(e.value, `int`)));
for (let e of zl) Ul.set(e, new gl(e, `int`));
var Wl = new Map([...Ul].map((e) => new gl(e.value)));
for (let e of Bl) Wl.set(e, new gl(e));
for (let e of Bl) Wl.set(-e, new gl(-e));
var Gl = { bool: Vl, uint: Hl, ints: Ul, float: Wl },
  Kl = new Map([...Vl, ...Wl]),
  ql = (e, t) => (Kl.has(e) ? Kl.get(e) : e.isNode === !0 ? e : new gl(e, t)),
  Jl = function (e, t = null) {
    return (...n) => {
      for (let t of n)
        if (t === void 0) return (Dt(`TSL: Invalid parameter for the type "${e}".`, new Ac()), new gl(0, e));
      if (
        ((n.length === 0 ||
          (![`bool`, `float`, `int`, `uint`].includes(e) &&
            n.every((e) => {
              let t = typeof e;
              return t !== `object` && t !== `function`;
            }))) &&
          (n = [Wc(e, ...n)]),
        n.length === 1 && t !== null && t.has(n[0]))
      )
        return $l(t.get(n[0]));
      if (n.length === 1) {
        let t = ql(n[0], e);
        return t.nodeType === e ? $l(t) : $l(new sl(t, e));
      }
      return $l(
        new ll(
          n.map((e) => ql(e)),
          e,
        ),
      );
    };
  };
function Yl(e) {
  return (
    e &&
      e.isNode &&
      e.traverse((t) => {
        t.isConstNode && (e = t.value);
      }),
    !!e
  );
}
var Xl = (e) => (e == null ? null : e.nodeType || e.convertTo || (typeof e == `string` ? e : null));
function Zl(e, t) {
  return new Il(e, t);
}
var Ql = (e, t = null) => Ol(e, t),
  $l = (e, t = null) => Ql(e, t).toVarIntent(),
  eu = (e, t = null) => new kl(e, t),
  tu = (e, t = null) => new Al(e, t),
  nu = (e, t = null, n = null, r = null) => new jl(e, t, n, r),
  ru = (e, ...t) => new Ml(e, ...t),
  iu = (e, t = null, n = null, r = {}) => new jl(e, t, n, { ...r, intent: !0 }),
  au = (e, t) =>
    new Proxy(e, {
      get(e, n, r) {
        return Reflect.get(t, n, r);
      },
      set(e, n, r) {
        return Reflect.set(t, n, r);
      },
    }),
  ou = 0,
  su = class extends al {
    constructor(e, t = null) {
      super();
      let n = null;
      (t !== null &&
        (typeof t == `object`
          ? (n = t.return)
          : (typeof t == `string` ? (n = t) : Dt(`TSL: Invalid layout type.`, new Ac()), (t = null))),
        (this.shaderNode = new Zl(e, n)),
        t !== null && this.setLayout(t),
        (this.isFn = !0));
    }
    setLayout(e) {
      let t = this.shaderNode.nodeType;
      if (typeof e.inputs != `object`) {
        let n = { name: `fn` + ou++, type: t, inputs: [] };
        for (let t in e) t !== `return` && n.inputs.push({ name: t, type: e[t] });
        e = n;
      }
      return (this.shaderNode.setLayout(e), this);
    }
    generateNodeType(e) {
      return this.shaderNode.getNodeType(e) || `float`;
    }
    call(...e) {
      let t = this.shaderNode.call(e);
      return (this.shaderNode.nodeType === `void` && t.toStack(), t.toVarIntent());
    }
    once(e = null) {
      return ((this.shaderNode.once = !0), (this.shaderNode.subBuilds = e), this);
    }
    generate(e) {
      let t = this.getNodeType(e);
      return (
        Dt(
          `TSL: "Fn()" was declared but not invoked. Try calling it like "Fn()( ...params )".`,
          this.stackTrace,
        ),
        e.generateConst(t)
      );
    }
  };
function P(e, t = null) {
  let n = new su(e, t);
  return new Proxy(() => {}, {
    apply(e, t, r) {
      return n.call(...r);
    },
    get(e, t, r) {
      return Reflect.get(n, t, r);
    },
    set(e, t, r, i) {
      return Reflect.set(n, t, r, i);
    },
  });
}
var cu = (e) => {
    vl = e;
  },
  lu = () => vl,
  uu = (...e) => vl.If(...e),
  du = (...e) => vl.Switch(...e);
function fu(e) {
  return (vl && vl.addToStack(e), e);
}
bl(`toStack`, fu);
var pu = new Jl(`color`),
  F = new Jl(`float`, Gl.float),
  I = new Jl(`int`, Gl.ints),
  L = new Jl(`uint`, Gl.uint),
  mu = new Jl(`bool`, Gl.bool),
  hu = new Jl(`vec2`),
  gu = new Jl(`ivec2`),
  _u = new Jl(`uvec2`),
  vu = new Jl(`bvec2`),
  R = new Jl(`vec3`),
  yu = new Jl(`ivec3`),
  bu = new Jl(`uvec3`),
  xu = new Jl(`bvec3`),
  Su = new Jl(`vec4`),
  Cu = new Jl(`ivec4`),
  wu = new Jl(`uvec4`),
  Tu = new Jl(`bvec4`),
  Eu = new Jl(`mat2`),
  Du = new Jl(`mat3`),
  Ou = new Jl(`mat4`);
(bl(`toColor`, pu),
  bl(`toFloat`, F),
  bl(`toInt`, I),
  bl(`toUint`, L),
  bl(`toBool`, mu),
  bl(`toVec2`, hu),
  bl(`toIVec2`, gu),
  bl(`toUVec2`, _u),
  bl(`toBVec2`, vu),
  bl(`toVec3`, R),
  bl(`toIVec3`, yu),
  bl(`toUVec3`, bu),
  bl(`toBVec3`, xu),
  bl(`toVec4`, Su),
  bl(`toIVec4`, Cu),
  bl(`toUVec4`, wu),
  bl(`toBVec4`, Tu),
  bl(`toMat2`, Eu),
  bl(`toMat3`, Du),
  bl(`toMat4`, Ou));
var ku = nu(ol).setParameterLength(2),
  Au = (e, t) => new sl(Ql(e), t),
  ju = (e, t) => new dl(Ql(e), t);
(bl(`element`, ku), bl(`convert`, Au));
var Mu = class extends al {
    static get type() {
      return `PropertyNode`;
    }
    constructor(e, t = null, n = !1, r = null) {
      (super(e),
        (this.name = t),
        (this.varying = n),
        (this.placeholderNode = Ql(r)),
        (this.isPropertyNode = !0),
        (this.global = !0));
    }
    getNodeType(e) {
      let t = super.getNodeType(e);
      return t === `output` ? e.getOutputType() : t;
    }
    customCacheKey() {
      return Mc(this.type + `:` + (this.name || ``) + `:` + (this.varying ? `1` : `0`));
    }
    getHash(e) {
      return this.name || super.getHash(e);
    }
    generate(e) {
      let t;
      if (this.varying === !0) ((t = e.getVaryingFromNode(this, this.name)), (t.needsInterpolation = !0));
      else if (
        ((t = e.getVarFromNode(this, this.name)),
        this.placeholderNode !== null && e.hasWriteUsage(this) === !1)
      ) {
        let n = this.placeholderNode.build(e, this.getNodeType(e));
        e.addLineFlowCode(`${e.getPropertyName(t)} = ${n}`, this);
      }
      return e.getPropertyName(t);
    }
  },
  Nu = (e, t, n = null) => new Mu(e, t, !1, n),
  Pu = (e, t, n = null) => new Mu(e, t, !0, n),
  Fu = ru(Mu, `vec4`, `DiffuseColor`),
  Iu = ru(Mu, `vec3`, `DiffuseContribution`),
  Lu = ru(Mu, `vec3`, `EmissiveColor`),
  Ru = ru(Mu, `float`, `Roughness`),
  zu = ru(Mu, `float`, `Metalness`),
  Bu = ru(Mu, `float`, `Clearcoat`),
  Vu = ru(Mu, `float`, `ClearcoatRoughness`),
  Hu = ru(Mu, `vec3`, `Sheen`),
  Uu = ru(Mu, `float`, `SheenRoughness`),
  Wu = ru(Mu, `float`, `Iridescence`),
  Gu = ru(Mu, `float`, `IridescenceIOR`),
  Ku = ru(Mu, `float`, `IridescenceThickness`),
  qu = ru(Mu, `float`, `AlphaT`),
  Ju = ru(Mu, `float`, `Anisotropy`),
  Yu = ru(Mu, `vec3`, `AnisotropyT`),
  Xu = ru(Mu, `vec3`, `AnisotropyB`),
  Zu = ru(Mu, `color`, `SpecularColor`),
  Qu = ru(Mu, `color`, `SpecularColorBlended`),
  $u = ru(Mu, `float`, `SpecularF90`),
  ed = ru(Mu, `float`, `Shininess`),
  td = ru(Mu, `output`, `Output`),
  nd = ru(Mu, `float`, `dashSize`),
  rd = ru(Mu, `float`, `gapSize`),
  id = ru(Mu, `float`, `pointWidth`),
  ad = ru(Mu, `float`, `IOR`),
  od = ru(Mu, `float`, `Transmission`),
  sd = ru(Mu, `float`, `Thickness`),
  cd = ru(Mu, `float`, `AttenuationDistance`),
  ld = ru(Mu, `color`, `AttenuationColor`),
  ud = ru(Mu, `float`, `Dispersion`),
  dd = ru(Mu, `float`, `Retroreflectivity`),
  fd = ru(Mu, `float`, `AmbientOcclusion`, !1, 1),
  pd = class extends al {
    static get type() {
      return `UniformGroupNode`;
    }
    constructor(e, t = !1, n = 1, r = null) {
      (super(`string`),
        (this.name = e),
        (this.shared = t),
        (this.order = n),
        (this.updateType = r),
        (this.isUniformGroup = !0));
    }
    update() {
      this.needsUpdate = !0;
    }
    serialize(e) {
      (super.serialize(e), (e.name = this.name), (e.version = this.version), (e.shared = this.shared));
    }
    deserialize(e) {
      (super.deserialize(e), (this.name = e.name), (this.version = e.version), (this.shared = e.shared));
    }
  },
  md = (e, t = 1, n = null) => new pd(e, !1, t, n),
  hd = (e, t = 0, n = null) => new pd(e, !0, t, n),
  gd = hd(`frame`, 0, Xc.FRAME),
  _d = hd(`render`, 0, Xc.RENDER),
  vd = md(`object`, 1, Xc.OBJECT),
  yd = class extends ml {
    static get type() {
      return `UniformNode`;
    }
    constructor(e, t = null) {
      (super(e, t), (this.isUniformNode = !0), (this.name = ``), (this.groupNode = vd));
    }
    setName(e) {
      return ((this.name = e), this);
    }
    label(e) {
      return (Et(`TSL: "label()" has been deprecated. Use "setName()" instead.`, new Ac()), this.setName(e));
    }
    setGroup(e) {
      return ((this.groupNode = e), this);
    }
    getGroup() {
      return this.groupNode;
    }
    getUniformHash(e) {
      return this.getHash(e);
    }
    getSharedNode(e) {
      let t = this.getUniformHash(e),
        n = e.getNodeFromHash(t);
      return (n === void 0 && (e.setHashNode(this, t), (n = this)), n);
    }
    onUpdate(e, t) {
      return (
        (e = e.bind(this)),
        super.onUpdate((t) => {
          let n = e(t, this);
          n !== void 0 && (this.value = n);
        }, t)
      );
    }
    getInputType(e) {
      let t = super.getInputType(e);
      return (t === `bool` && (t = `uint`), t);
    }
    generate(e, t) {
      let n = this.getNodeType(e),
        r = this.getSharedNode(e),
        i = r.getInputType(e),
        a = e.getUniformFromNode(r, i, e.shaderStage, this.name || e.context.nodeName),
        o = e.getPropertyName(a);
      e.context.nodeName !== void 0 && delete e.context.nodeName;
      let s = o;
      if (n === `bool`) {
        let t = e.getDataFromNode(this),
          r = t.propertyName;
        if (r === void 0) {
          let a = e.getVarFromNode(this, null, `bool`);
          ((r = e.getPropertyName(a)),
            (t.propertyName = r),
            (s = e.format(o, i, n)),
            e.addLineFlowCode(`${r} = ${s}`, this));
        }
        s = r;
      }
      return e.format(s, n, t);
    }
  },
  bd = (e, t) => {
    let n = Xl(t || e);
    if ((n === e && (e = Wc(n)), e && e.isNode === !0)) {
      let t = e.value;
      (e.traverse((e) => {
        e.isConstNode === !0 && (t = e.value);
      }),
        (e = t));
    }
    return new yd(e, n);
  },
  xd = class extends cl {
    static get type() {
      return `ArrayNode`;
    }
    constructor(e, t, n = null) {
      (super(e), (this.count = t), (this.values = n), (this.isArrayNode = !0));
    }
    getArrayCount() {
      return this.count;
    }
    generateNodeType(e) {
      return this.nodeType === null ? this.values[0].getNodeType(e) : this.nodeType;
    }
    getElementType(e) {
      return this.getNodeType(e);
    }
    getMemberType(e, t) {
      return this.nodeType === null ? this.values[0].getMemberType(e, t) : super.getMemberType(e, t);
    }
    generate(e) {
      let t = this.getNodeType(e);
      return e.generateArray(t, this.count, this.values);
    }
  },
  Sd = (...e) => {
    let t;
    if (e.length === 1) {
      let n = e[0].map((e) => Ql(e));
      t = new xd(null, n.length, n);
    } else {
      let n = e[0],
        r = e[1];
      t = new xd(n, r);
    }
    return t;
  };
bl(`toArray`, (e, t) => Sd(Array(t).fill(e)));
var Cd = nu(
  class extends cl {
    static get type() {
      return `AssignNode`;
    }
    constructor(e, t) {
      (super(), (this.targetNode = e), (this.sourceNode = t), (this.isAssignNode = !0));
    }
    hasDependencies() {
      return !1;
    }
    generateNodeType(e, t) {
      return t === `void` ? `void` : this.targetNode.getNodeType(e);
    }
    needsSplitAssign(e) {
      let { targetNode: t } = this;
      if (e.isAvailable(`swizzleAssign`) === !1 && t.isSplitNode && t.components.length > 1) {
        let n = e.getTypeLength(t.node.getNodeType(e));
        return nl.join(``).slice(0, n) !== t.components;
      }
      return !1;
    }
    setup(e) {
      let { targetNode: t, sourceNode: n } = this,
        r = t.getScope(),
        i = e.getDataFromNode(r);
      i.assign = !0;
      let a = e.getNodeProperties(this);
      ((a.sourceNode = n), (a.targetNode = t.context({ assign: !0 })));
    }
    generate(e, t) {
      let { targetNode: n, sourceNode: r } = e.getNodeProperties(this),
        i = this.needsSplitAssign(e),
        a = n.build(e),
        o = n.getNodeType(e),
        s = r.build(e, o),
        c = r.getNodeType(e),
        l = e.getDataFromNode(this),
        u;
      if (l.initialized === !0) t !== `void` && (u = a);
      else if (i) {
        let r = e.getVarFromNode(this, null, o),
          i = e.getPropertyName(r);
        e.addLineFlowCode(`${i} = ${s}`, this);
        let c = n.node,
          l = c.node.context({ assign: !0 }).build(e);
        for (let t = 0; t < c.components.length; t++) {
          let n = c.components[t];
          e.addLineFlowCode(`${l}.${n} = ${i}[ ${t} ]`, this);
        }
        t !== `void` && (u = a);
      } else
        ((u = `${a} = ${s}`),
          (t === `void` || c === `void`) && (e.addLineFlowCode(u, this), t !== `void` && (u = a)));
      return ((l.initialized = !0), e.format(u, o, t));
    }
  },
).setParameterLength(2);
bl(`assign`, Cd);
var wd = class extends cl {
    static get type() {
      return `FunctionCallNode`;
    }
    constructor(e = null, t = {}) {
      (super(), (this.functionNode = e), (this.parameters = t));
    }
    setParameters(e) {
      return ((this.parameters = e), this);
    }
    getParameters() {
      return this.parameters;
    }
    generateNodeType(e) {
      return this.functionNode.getNodeType(e);
    }
    getMemberType(e, t) {
      return this.functionNode.getMemberType(e, t);
    }
    generate(e) {
      let t = [],
        n = this.functionNode,
        r = n.getInputs(e),
        i = this.parameters,
        a = (t, n) => {
          let r = n.type,
            i = r === `pointer`,
            a;
          return ((a = i ? `&` + t.build(e) : t.build(e, r)), a);
        };
      if (Array.isArray(i)) {
        if (i.length > r.length)
          (Dt(`TSL: The number of provided parameters exceeds the expected number of inputs in 'Fn()'.`),
            (i.length = r.length));
        else if (i.length < r.length)
          for (
            Dt(
              `TSL: The number of provided parameters is less than the expected number of inputs in 'Fn()'.`,
            );
            i.length < r.length;
          )
            i.push(F(0));
        for (let e = 0; e < i.length; e++) t.push(a(i[e], r[e]));
      } else
        for (let e of r) {
          let n = i[e.name];
          n === void 0
            ? (Dt(`TSL: Input '${e.name}' not found in \'Fn()\'.`), t.push(a(F(0), e)))
            : t.push(a(n, e));
        }
      return `${n.build(e, `property`)}( ${t.join(`, `)} )`;
    }
  },
  Td = (e, ...t) => ((t = t.length > 1 || (t[0] && t[0].isNode === !0) ? tu(t) : eu(t[0])), new wd(Ql(e), t));
bl(`call`, Td);
var Ed = {
    "==": `equal`,
    "!=": `notEqual`,
    "<": `lessThan`,
    ">": `greaterThan`,
    "<=": `lessThanEqual`,
    ">=": `greaterThanEqual`,
    "%": `mod`,
  },
  Dd = class e extends cl {
    static get type() {
      return `OperatorNode`;
    }
    constructor(t, n, r, ...i) {
      if ((super(), i.length > 0)) {
        let a = new e(t, n, r);
        for (let n = 0; n < i.length - 1; n++) a = new e(t, a, i[n]);
        ((n = a), (r = i[i.length - 1]));
      }
      ((this.op = t), (this.aNode = n), (this.bNode = r), (this.isOperatorNode = !0));
    }
    getOperatorMethod(e, t) {
      return e.getMethod(Ed[this.op], t);
    }
    generateNodeType(e, t = null) {
      let n = this.op,
        r = this.aNode,
        i = this.bNode,
        a = r.getNodeType(e),
        o = i ? i.getNodeType(e) : null;
      if (a === `void` || o === `void`) return t || `void`;
      if (n === `%`) return a;
      if (n === `~` || n === `&` || n === `|` || n === `^` || n === `>>` || n === `<<`)
        return e.getIntegerType(a);
      if (n === `&&` || n === `||` || n === `^^`) return `bool`;
      if (n === `!`) {
        let t = e.getTypeLength(a);
        return t > 1 ? `bvec${t}` : `bool`;
      }
      if (n === `==` || n === `!=` || n === `<` || n === `>` || n === `<=` || n === `>=`) {
        let t = Math.max(e.getTypeLength(a), e.getTypeLength(o));
        return t > 1 ? `bvec${t}` : `bool`;
      }
      if (e.isMatrix(a)) {
        if (o === `float`) return a;
        if (e.isVector(o)) return e.getVectorFromMatrix(a);
        if (e.isMatrix(o)) return a;
      } else if (e.isMatrix(o)) {
        if (a === `float`) return o;
        if (e.isVector(a)) return e.getVectorFromMatrix(o);
      }
      return e.getTypeLength(o) > e.getTypeLength(a) ? o : a;
    }
    generate(e, t) {
      let n = this.op,
        { aNode: r, bNode: i } = this,
        a = this.getNodeType(e, t),
        o = null,
        s = null;
      a === `void`
        ? (o = s = a)
        : ((o = r.getNodeType(e)),
          (s = i ? i.getNodeType(e) : null),
          n === `<` || n === `>` || n === `<=` || n === `>=` || n === `==` || n === `!=`
            ? e.isVector(o)
              ? (s = o)
              : e.isVector(s)
                ? (o = s)
                : o !== s && (o = s = `float`)
            : n === `>>` || n === `<<`
              ? ((o = a), (s = e.changeComponentType(s, `uint`)))
              : n === `%`
                ? ((o = a), (s = e.isInteger(o) && e.isInteger(s) ? s : o))
                : e.isMatrix(o)
                  ? s === `float`
                    ? (s = `float`)
                    : e.isVector(s)
                      ? (s = e.getVectorFromMatrix(o))
                      : e.isMatrix(s) || (o = s = a)
                  : (o = e.isMatrix(s)
                      ? o === `float`
                        ? `float`
                        : e.isVector(o)
                          ? e.getVectorFromMatrix(s)
                          : (s = a)
                      : (s = a)));
      let c = r.build(e, o),
        l = i ? i.build(e, s) : null,
        u = e.getFunctionOperator(n);
      if (t !== `void`) {
        let r = e.renderer.coordinateSystem === mt;
        if (n === `==` || n === `!=` || n === `<` || n === `>` || n === `<=` || n === `>=`)
          return r && e.isVector(o)
            ? e.format(`${this.getOperatorMethod(e, t)}( ${c}, ${l} )`, a, t)
            : e.format(`( ${c} ${n} ${l} )`, a, t);
        if (n === `%`)
          return e.isInteger(s)
            ? e.format(`( ${c} % ${l} )`, a, t)
            : e.format(`${this.getOperatorMethod(e, a)}( ${c}, ${l} )`, a, t);
        if (n === `!`)
          return r && e.isVector(o) ? e.format(`not( ${c} )`, t) : e.format(`( ${n} ${c} )`, o, t);
        if (n === `~`) return e.format(`( ${n} ${c} )`, o, t);
        if (u) return e.format(`${u}( ${c}, ${l} )`, a, t);
        if (e.isMatrix(o) && s === `float`) return e.format(`( ${l} ${n} ${c} )`, a, t);
        if (o === `float` && e.isMatrix(s)) return e.format(`${c} ${n} ${l}`, a, t);
        {
          let i = `( ${c} ${n} ${l} )`;
          return (!r && a === `bool` && e.isVector(o) && e.isVector(s) && (i = `all${i}`), e.format(i, a, t));
        }
      }
      if (o !== `void`)
        return u
          ? e.format(`${u}( ${c}, ${l} )`, a, t)
          : e.isMatrix(o) && s === `float`
            ? e.format(`${l} ${n} ${c}`, a, t)
            : e.format(`${c} ${n} ${l}`, a, t);
    }
    serialize(e) {
      (super.serialize(e), (e.op = this.op));
    }
    deserialize(e) {
      (super.deserialize(e), (this.op = e.op));
    }
  },
  Od = iu(Dd, `+`)
    .setParameterLength(2, 1 / 0)
    .setName(`add`),
  kd = iu(Dd, `-`)
    .setParameterLength(2, 1 / 0)
    .setName(`sub`),
  Ad = iu(Dd, `*`)
    .setParameterLength(2, 1 / 0)
    .setName(`mul`),
  jd = iu(Dd, `/`)
    .setParameterLength(2, 1 / 0)
    .setName(`div`),
  Md = iu(Dd, `%`).setParameterLength(2).setName(`mod`),
  Nd = iu(Dd, `==`).setParameterLength(2).setName(`equal`),
  Pd = iu(Dd, `!=`).setParameterLength(2).setName(`notEqual`),
  Fd = iu(Dd, `<`).setParameterLength(2).setName(`lessThan`),
  Id = iu(Dd, `>`).setParameterLength(2).setName(`greaterThan`),
  Ld = iu(Dd, `<=`).setParameterLength(2).setName(`lessThanEqual`),
  Rd = iu(Dd, `>=`).setParameterLength(2).setName(`greaterThanEqual`),
  zd = iu(Dd, `&&`)
    .setParameterLength(2, 1 / 0)
    .setName(`and`),
  Bd = iu(Dd, `||`)
    .setParameterLength(2, 1 / 0)
    .setName(`or`),
  Vd = iu(Dd, `!`).setParameterLength(1).setName(`not`),
  Hd = iu(Dd, `^^`).setParameterLength(2).setName(`xor`),
  Ud = iu(Dd, `&`).setParameterLength(2).setName(`bitAnd`),
  Wd = iu(Dd, `~`).setParameterLength(1).setName(`bitNot`),
  Gd = iu(Dd, `|`).setParameterLength(2).setName(`bitOr`),
  Kd = iu(Dd, `^`).setParameterLength(2).setName(`bitXor`),
  qd = iu(Dd, `<<`).setParameterLength(2).setName(`shiftLeft`),
  Jd = iu(Dd, `>>`).setParameterLength(2).setName(`shiftRight`),
  Yd = P(([e]) => (e.addAssign(1), e)),
  Xd = P(([e]) => (e.subAssign(1), e)),
  Zd = P(([e]) => {
    let t = I(e).toConst();
    return (e.addAssign(1), t);
  }),
  Qd = P(([e]) => {
    let t = I(e).toConst();
    return (e.subAssign(1), t);
  });
(bl(`add`, Od),
  bl(`sub`, kd),
  bl(`mul`, Ad),
  bl(`div`, jd),
  bl(`mod`, Md),
  bl(`equal`, Nd),
  bl(`notEqual`, Pd),
  bl(`lessThan`, Fd),
  bl(`greaterThan`, Id),
  bl(`lessThanEqual`, Ld),
  bl(`greaterThanEqual`, Rd),
  bl(`and`, zd),
  bl(`or`, Bd),
  bl(`not`, Vd),
  bl(`xor`, Hd),
  bl(`bitAnd`, Ud),
  bl(`bitNot`, Wd),
  bl(`bitOr`, Gd),
  bl(`bitXor`, Kd),
  bl(`shiftLeft`, qd),
  bl(`shiftRight`, Jd),
  bl(`incrementBefore`, Yd),
  bl(`decrementBefore`, Xd),
  bl(`increment`, Zd),
  bl(`decrement`, Qd));
var z = class e extends cl {
  static get type() {
    return `MathNode`;
  }
  constructor(t, n, r = null, i = null) {
    if ((super(), (t === e.MAX || t === e.MIN) && arguments.length > 3)) {
      let a = new e(t, n, r);
      for (let n = 3; n < arguments.length - 1; n++) a = new e(t, a, arguments[n]);
      ((n = a), (r = arguments[arguments.length - 1]), (i = null));
    }
    ((this.method = t), (this.aNode = n), (this.bNode = r), (this.cNode = i), (this.isMathNode = !0));
  }
  getInputType(e) {
    let t = this.aNode.getNodeType(e),
      n = this.bNode ? this.bNode.getNodeType(e) : null,
      r = this.cNode ? this.cNode.getNodeType(e) : null,
      i = e.isMatrix(t) ? 0 : e.getTypeLength(t),
      a = e.isMatrix(n) ? 0 : e.getTypeLength(n),
      o = e.isMatrix(r) ? 0 : e.getTypeLength(r);
    return i > a && i > o ? t : a > o ? n : o > i ? r : t;
  }
  generateNodeType(t) {
    let n = this.method;
    return n === e.LENGTH || n === e.DISTANCE || n === e.DOT || n === e.DETERMINANT
      ? `float`
      : n === e.CROSS
        ? `vec3`
        : n === e.ALL || n === e.ANY
          ? `bool`
          : n === e.EQUALS
            ? t.changeComponentType(this.aNode.getNodeType(t), `bool`)
            : this.getInputType(t);
  }
  setup(t) {
    let { aNode: n, bNode: r, method: i } = this,
      a = null;
    if (i === e.ONE_MINUS) a = kd(1, n);
    else if (i === e.RECIPROCAL) a = jd(1, n);
    else if (i === e.DIFFERENCE) a = Mf(kd(n, r));
    else if (i === e.TRANSFORM_DIRECTION) {
      let e, i;
      (t.isMatrix(n.getNodeType(t)) ? ((e = n), (i = r)) : ((e = r), (i = n)),
        (a = vf(Ad(e, Su(R(i), 0)).xyz)));
    }
    return a === null ? super.setup(t) : a;
  }
  generate(t, n) {
    if (t.getNodeProperties(this).outputNode) return super.generate(t, n);
    let r = this.method,
      i = this.getNodeType(t),
      a = this.getInputType(t),
      o = this.aNode,
      s = this.bNode,
      c = this.cNode,
      l = t.renderer.coordinateSystem;
    if (r === e.NEGATE) return t.format(`( - ` + o.build(t, a) + ` )`, i, n);
    {
      let u = [];
      return (
        r === e.CROSS
          ? u.push(o.build(t, i), s.build(t, i))
          : l === 2e3 && r === e.STEP
            ? u.push(o.build(t, t.getTypeLength(o.getNodeType(t)) === 1 ? `float` : a), s.build(t, a))
            : l === 2e3 && (r === e.MIN || r === e.MAX)
              ? u.push(
                  o.build(t, a),
                  s.build(t, t.getTypeLength(s.getNodeType(t)) === 1 ? t.getComponentType(a) : a),
                )
              : r === e.REFRACT
                ? u.push(o.build(t, a), s.build(t, a), c.build(t, `float`))
                : r === e.MIX
                  ? u.push(
                      o.build(t, a),
                      s.build(t, a),
                      c.build(t, t.getTypeLength(c.getNodeType(t)) === 1 ? `float` : a),
                    )
                  : (l === 2001 && r === e.ATAN && s !== null && (r = `atan2`),
                    t.shaderStage !== `fragment` &&
                      (r === e.DFDX || r === e.DFDY) &&
                      (Dt(`TSL: '${r}' is not supported in the ${t.shaderStage} stage.`, this.stackTrace),
                      (r = `/*` + r + `*/`)),
                    u.push(o.build(t, a)),
                    s !== null && u.push(s.build(t, a)),
                    c !== null && u.push(c.build(t, a))),
        t.format(`${t.getMethod(r, i)}( ${u.join(`, `)} )`, i, n)
      );
    }
  }
  serialize(e) {
    (super.serialize(e), (e.method = this.method));
  }
  deserialize(e) {
    (super.deserialize(e), (this.method = e.method));
  }
};
((z.ALL = `all`),
  (z.ANY = `any`),
  (z.RADIANS = `radians`),
  (z.DEGREES = `degrees`),
  (z.EXP = `exp`),
  (z.EXP2 = `exp2`),
  (z.LOG = `log`),
  (z.LOG2 = `log2`),
  (z.SQRT = `sqrt`),
  (z.INVERSE_SQRT = `inversesqrt`),
  (z.FLOOR = `floor`),
  (z.CEIL = `ceil`),
  (z.NORMALIZE = `normalize`),
  (z.FRACT = `fract`),
  (z.SIN = `sin`),
  (z.SINH = `sinh`),
  (z.COS = `cos`),
  (z.COSH = `cosh`),
  (z.TAN = `tan`),
  (z.TANH = `tanh`),
  (z.ASIN = `asin`),
  (z.ASINH = `asinh`),
  (z.ACOS = `acos`),
  (z.ACOSH = `acosh`),
  (z.ATAN = `atan`),
  (z.ATANH = `atanh`),
  (z.ABS = `abs`),
  (z.SIGN = `sign`),
  (z.LENGTH = `length`),
  (z.NEGATE = `negate`),
  (z.ONE_MINUS = `oneMinus`),
  (z.DFDX = `dFdx`),
  (z.DFDY = `dFdy`),
  (z.ROUND = `round`),
  (z.RECIPROCAL = `reciprocal`),
  (z.TRUNC = `trunc`),
  (z.FWIDTH = `fwidth`),
  (z.TRANSPOSE = `transpose`),
  (z.DETERMINANT = `determinant`),
  (z.INVERSE = `inverse`),
  (z.EQUALS = `equals`),
  (z.MIN = `min`),
  (z.MAX = `max`),
  (z.STEP = `step`),
  (z.REFLECT = `reflect`),
  (z.DISTANCE = `distance`),
  (z.DIFFERENCE = `difference`),
  (z.DOT = `dot`),
  (z.CROSS = `cross`),
  (z.POW = `pow`),
  (z.TRANSFORM_DIRECTION = `transformDirection`),
  (z.MIX = `mix`),
  (z.CLAMP = `clamp`),
  (z.REFRACT = `refract`),
  (z.SMOOTHSTEP = `smoothstep`),
  (z.FACEFORWARD = `faceforward`));
var $d = F(1e-6),
  ef = F(1e6),
  tf = F(Math.PI),
  nf = F(Math.PI * 2),
  rf = F(Math.PI * 2),
  af = F(Math.PI * 0.5),
  of = iu(z, z.ALL).setParameterLength(1),
  sf = iu(z, z.ANY).setParameterLength(1),
  cf = iu(z, z.RADIANS).setParameterLength(1),
  lf = iu(z, z.DEGREES).setParameterLength(1),
  uf = iu(z, z.EXP).setParameterLength(1),
  df = iu(z, z.EXP2).setParameterLength(1),
  ff = iu(z, z.LOG).setParameterLength(1),
  pf = iu(z, z.LOG2).setParameterLength(1),
  mf = iu(z, z.SQRT).setParameterLength(1),
  hf = iu(z, z.INVERSE_SQRT).setParameterLength(1),
  gf = iu(z, z.FLOOR).setParameterLength(1),
  _f = iu(z, z.CEIL).setParameterLength(1),
  vf = iu(z, z.NORMALIZE).setParameterLength(1),
  yf = iu(z, z.FRACT).setParameterLength(1),
  bf = iu(z, z.SIN).setParameterLength(1),
  xf = iu(z, z.SINH).setParameterLength(1),
  Sf = iu(z, z.COS).setParameterLength(1),
  Cf = iu(z, z.COSH).setParameterLength(1),
  wf = iu(z, z.TAN).setParameterLength(1),
  Tf = iu(z, z.TANH).setParameterLength(1),
  Ef = iu(z, z.ASIN).setParameterLength(1),
  Df = iu(z, z.ASINH).setParameterLength(1),
  Of = iu(z, z.ACOS).setParameterLength(1),
  kf = iu(z, z.ACOSH).setParameterLength(1),
  Af = iu(z, z.ATAN).setParameterLength(1, 2),
  jf = iu(z, z.ATANH).setParameterLength(1),
  Mf = iu(z, z.ABS).setParameterLength(1),
  Nf = iu(z, z.SIGN).setParameterLength(1),
  Pf = iu(z, z.LENGTH).setParameterLength(1),
  Ff = iu(z, z.NEGATE).setParameterLength(1),
  If = iu(z, z.ONE_MINUS).setParameterLength(1),
  Lf = iu(z, z.DFDX).setParameterLength(1),
  Rf = iu(z, z.DFDY).setParameterLength(1),
  zf = iu(z, z.ROUND).setParameterLength(1),
  Bf = iu(z, z.RECIPROCAL).setParameterLength(1),
  Vf = iu(z, z.TRUNC).setParameterLength(1),
  Hf = iu(z, z.FWIDTH).setParameterLength(1),
  Uf = iu(z, z.TRANSPOSE).setParameterLength(1),
  Wf = iu(z, z.DETERMINANT).setParameterLength(1),
  Gf = iu(z, z.INVERSE).setParameterLength(1),
  Kf = iu(z, z.MIN).setParameterLength(2, 1 / 0),
  qf = iu(z, z.MAX).setParameterLength(2, 1 / 0),
  Jf = iu(z, z.STEP).setParameterLength(2),
  Yf = iu(z, z.REFLECT).setParameterLength(2),
  Xf = iu(z, z.DISTANCE).setParameterLength(2),
  Zf = iu(z, z.DIFFERENCE).setParameterLength(2),
  Qf = iu(z, z.DOT).setParameterLength(2),
  $f = iu(z, z.CROSS).setParameterLength(2),
  ep = iu(z, z.POW).setParameterLength(2),
  tp = (e) => Ad(e, e),
  np = (e) => Ad(e, e, e),
  rp = (e) => Ad(e, e, e, e),
  ip = iu(z, z.TRANSFORM_DIRECTION).setParameterLength(2),
  ap = (e, t) => vf(Ad(t, Su(R(e), 0)).xyz),
  op = (e, t) => vf(Su(R(e), 0).mul(t).xyz),
  sp = (e) => Ad(Nf(e), ep(Mf(e), 1 / 3)),
  cp = (e) => Qf(e, e),
  lp = iu(z, z.MIX).setParameterLength(3),
  up = (e, t = 0, n = 1) => new z(z.CLAMP, Ql(e), Ql(t), Ql(n)),
  dp = (e) => up(e),
  fp = iu(z, z.REFRACT).setParameterLength(3),
  pp = iu(z, z.SMOOTHSTEP).setParameterLength(3),
  mp = iu(z, z.FACEFORWARD).setParameterLength(3),
  hp = P(([e]) => yf(bf(Md(Qf(e.xy, hu(12.9898, 78.233)), tf)).mul(43758.5453))),
  gp = (e, t, n) => lp(t, n, e),
  _p = (e, t, n) => pp(t, n, e),
  vp = (e, t) => Jf(t, e),
  yp = mp,
  bp = hf;
(bl(`all`, of),
  bl(`any`, sf),
  bl(`radians`, cf),
  bl(`degrees`, lf),
  bl(`exp`, uf),
  bl(`exp2`, df),
  bl(`log`, ff),
  bl(`log2`, pf),
  bl(`sqrt`, mf),
  bl(`inverseSqrt`, hf),
  bl(`floor`, gf),
  bl(`ceil`, _f),
  bl(`normalize`, vf),
  bl(`fract`, yf),
  bl(`sin`, bf),
  bl(`sinh`, xf),
  bl(`cos`, Sf),
  bl(`cosh`, Cf),
  bl(`tan`, wf),
  bl(`tanh`, Tf),
  bl(`asin`, Ef),
  bl(`asinh`, Df),
  bl(`acos`, Of),
  bl(`acosh`, kf),
  bl(`atan`, Af),
  bl(`atanh`, jf),
  bl(`abs`, Mf),
  bl(`sign`, Nf),
  bl(`length`, Pf),
  bl(`lengthSq`, cp),
  bl(`negate`, Ff),
  bl(`oneMinus`, If),
  bl(`dFdx`, Lf),
  bl(`dFdy`, Rf),
  bl(`round`, zf),
  bl(`reciprocal`, Bf),
  bl(`trunc`, Vf),
  bl(`fwidth`, Hf),
  bl(`min`, Kf),
  bl(`max`, qf),
  bl(`step`, vp),
  bl(`reflect`, Yf),
  bl(`distance`, Xf),
  bl(`dot`, Qf),
  bl(`cross`, $f),
  bl(`pow`, ep),
  bl(`pow2`, tp),
  bl(`pow3`, np),
  bl(`pow4`, rp),
  bl(`transformDirection`, ip),
  bl(`transformNormalByViewMatrix`, ap),
  bl(`transformNormalByInverseViewMatrix`, op),
  bl(`mix`, gp),
  bl(`clamp`, up),
  bl(`refract`, fp),
  bl(`smoothstep`, _p),
  bl(`faceForward`, mp),
  bl(`difference`, Zf),
  bl(`saturate`, dp),
  bl(`cbrt`, sp),
  bl(`transpose`, Uf),
  bl(`determinant`, Wf),
  bl(`inverse`, Gf),
  bl(`rand`, hp));
var xp = nu(
  class extends al {
    static get type() {
      return `ConditionalNode`;
    }
    constructor(e, t, n = null) {
      (super(), (this.condNode = e), (this.ifNode = t), (this.elseNode = n));
    }
    generateNodeType(e) {
      let { ifNode: t, elseNode: n } = e.getNodeProperties(this);
      if (t === void 0) return (e.flowBuildStage(this, `setup`), this.getNodeType(e));
      let r = t.getNodeType(e);
      if (n !== null) {
        let t = n.getNodeType(e);
        if (e.getTypeLength(t) > e.getTypeLength(r)) return t;
      }
      return r;
    }
    setup(e) {
      let t = this.condNode,
        n = this.ifNode.isolate(),
        r = this.elseNode ? this.elseNode.isolate() : null,
        i = e.context.nodeBlock;
      ((e.getDataFromNode(n).parentNodeBlock = i), r !== null && (e.getDataFromNode(r).parentNodeBlock = i));
      let a = e.context.uniformFlow,
        o = e.getNodeProperties(this);
      ((o.condNode = t),
        (o.ifNode = a ? n : n.context({ nodeBlock: n })),
        (o.elseNode = r ? (a ? r : r.context({ nodeBlock: r })) : null));
    }
    generate(e, t) {
      let n = this.getNodeType(e),
        r = e.getDataFromNode(this);
      if (r.nodeProperty !== void 0) return r.nodeProperty;
      let { condNode: i, ifNode: a, elseNode: o } = e.getNodeProperties(this),
        s = e.currentFunctionNode,
        c = t !== `void`,
        l = c ? Nu(n).build(e) : ``;
      r.nodeProperty = l;
      let u = i.build(e, `bool`);
      if (e.context.uniformFlow && o !== null) {
        let r = a.build(e, n),
          i = o.build(e, n),
          s = e.getTernary(u, r, i);
        return e.format(s, n, t);
      }
      e.addFlowCode(`\n${e.tab}if ( ${u} ) {\n\n`).addFlowTab();
      let d = a.build(e, n);
      if (
        (d &&
          (c
            ? (d = l + ` = ` + d + `;`)
            : ((d = `return ` + d + `;`),
              s === null &&
                (Et(
                  `TSL: Return statement used in an inline 'Fn()'. Define a layout struct to allow return values.`,
                  this.stackTrace,
                ),
                (d = `// ` + d)))),
        e.removeFlowTab().addFlowCode(
          e.tab +
            `	` +
            d +
            `

` +
            e.tab +
            `}`,
        ),
        o !== null)
      ) {
        e.addFlowCode(
          ` else {

`,
        ).addFlowTab();
        let t = o.build(e, n);
        (t &&
          (c
            ? (t = l + ` = ` + t + `;`)
            : ((t = `return ` + t + `;`),
              s === null &&
                (Et(
                  `TSL: Return statement used in an inline 'Fn()'. Define a layout struct to allow return values.`,
                  this.stackTrace,
                ),
                (t = `// ` + t)))),
          e.removeFlowTab().addFlowCode(
            e.tab +
              `	` +
              t +
              `

` +
              e.tab +
              `}

`,
          ));
      } else
        e.addFlowCode(`

`);
      return e.format(l, n, t);
    }
  },
).setParameterLength(2, 3);
bl(`select`, xp);
var Sp = class extends al {
    static get type() {
      return `ContextNode`;
    }
    constructor(e = null, t = {}) {
      (super(), (this.isContextNode = !0), (this.node = e), (this.value = t));
    }
    getScope() {
      return this.node.getScope();
    }
    generateNodeType(e) {
      return this.node.getNodeType(e);
    }
    getFlowContextData() {
      let e = [];
      return (
        this.traverse((t) => {
          t.isContextNode === !0 && e.push(t.value);
        }),
        Object.assign({}, ...e)
      );
    }
    getMemberType(e, t) {
      return this.node.getMemberType(e, t);
    }
    analyze(e) {
      if (e.increaseUsage(this) === 1) {
        let t = e.addContext(this.value);
        (this.node.build(e, this), e.setContext(t));
      }
    }
    setup(e) {
      let t = e.addContext(this.value),
        n = this.node.build(e);
      return (e.setContext(t), n);
    }
    generate(e, t) {
      let n = e.addContext(this.value),
        r = this.node.build(e, t);
      return (e.setContext(n), r);
    }
  },
  Cp = (e = null, t = {}) => {
    let n = e;
    return ((n === null || n.isNode !== !0) && ((t = n || t), (n = null)), new Sp(n, t));
  },
  wp = (e) => Cp(e, { uniformFlow: !0 }),
  Tp = (e, t) => Cp(e, { nodeName: t });
function Ep(e, t, n = null) {
  return Cp(n, { getShadow: ({ light: n, shadowColorNode: r }) => (t === n ? r.mul(e) : r) });
}
function Dp(e, t = null) {
  return Cp(t, { getAO: (t, { material: n }) => (n.transparent === !0 ? t : t === null ? e : t.mul(e)) });
}
function Op(e, t, n = null) {
  let r = e.max(0.001);
  return Cp(n, {
    getAO: (e, { material: t }) => (t.transparent === !0 ? e : e === null ? r : e.mul(r)),
    getGI: (e, { material: n }) => {
      if (n.transparent === !0) return e;
      let i = t.div(r);
      return e === null ? i : e.add(i);
    },
  });
}
function kp(e, t) {
  return (Et(`TSL: "label()" has been deprecated. Use "setName()" instead.`), Tp(e, t));
}
(bl(`context`, Cp),
  bl(`label`, kp),
  bl(`uniformFlow`, wp),
  bl(`setName`, Tp),
  bl(`builtinShadowContext`, (e, t, n) => Ep(t, n, e)),
  bl(`builtinAOContext`, (e, t) => Dp(t, e)),
  bl(`builtinGIContext`, (e, t, n) => Op(t, n, e)));
var Ap = class extends al {
    static get type() {
      return `VarNode`;
    }
    constructor(e, t = null, n = !1) {
      (super(),
        (this.node = e),
        (this.name = t),
        (this.global = !0),
        (this.isVarNode = !0),
        (this.readOnly = n),
        (this.parents = !0),
        (this.intent = !1));
    }
    setIntent(e) {
      return ((this.intent = e), this);
    }
    isIntent(e) {
      return e.getDataFromNode(this).forceDeclaration !== !0 && this.intent;
    }
    getIntent() {
      return this.intent;
    }
    getMemberType(e, t) {
      return this.node.getMemberType(e, t);
    }
    getElementType(e) {
      return this.node.getElementType(e);
    }
    generateNodeType(e) {
      return this.node.getNodeType(e);
    }
    getArrayCount(e) {
      return this.node.getArrayCount(e);
    }
    isAssign(e) {
      return e.getDataFromNode(this).assign;
    }
    build(...e) {
      let t = e[0],
        n = this.getShared(t);
      if (this !== n) return n.build(...e);
      if (
        this._hasStack(t) === !1 &&
        t.buildStage === `setup` &&
        (t.context.nodeLoop || t.context.nodeBlock)
      ) {
        let e = !1;
        if (
          this.node.isShaderCallNodeInternal &&
          this.node.shaderNode.getLayout() === null &&
          t.fnCall &&
          t.fnCall.shaderNode &&
          t.getDataFromNode(this.node.shaderNode).hasLoop
        ) {
          let n = t.getDataFromNode(this);
          ((n.forceDeclaration = !0), (e = !0));
        }
        let n = t.getBaseStack();
        e ? n.addToStackBefore(this) : n.addToStack(this);
      }
      return this.isIntent(t) && this.isAssign(t) !== !0 ? this.node.build(...e) : super.build(...e);
    }
    generate(e) {
      let { node: t, name: n, readOnly: r } = this,
        { renderer: i } = e,
        a = i.backend.isWebGPUBackend === !0,
        o = !1,
        s = !1;
      r && ((o = e.isDeterministic(t)), (s = a ? r : o));
      let c = this.getNodeType(e);
      if (c == `void`)
        return (
          this.isIntent(e) !== !0 && Dt(`TSL: ".toVar()" can not be used with void type.`, this.stackTrace),
          t.build(e)
        );
      let l = e.getVectorType(c),
        u = t.build(e, l),
        d = e.getVarFromNode(this, n, l, void 0, s),
        f = e.getPropertyName(d),
        p = f;
      if (s) {
        if (a) p = o ? `const ${f}` : `let ${f}`;
        else {
          let n = t.getArrayCount(e);
          p = `const ${e.getVar(d.type, f, n)}`;
        }
      }
      return (e.addLineFlowCode(`${p} = ${u}`, this), f);
    }
    _hasStack(e) {
      return e.getDataFromNode(this).stack !== void 0;
    }
  },
  jp = nu(Ap),
  Mp = (e, t = null) => jp(e, t).toStack(),
  Np = (e, t = null) => jp(e, t, !0).toStack(),
  Pp = (e) => jp(e).setIntent(!0).toStack();
(bl(`toVar`, Mp), bl(`toConst`, Np), bl(`toVarIntent`, Pp));
var Fp = class extends al {
    static get type() {
      return `SubBuild`;
    }
    constructor(e, t, n = null) {
      (super(n), (this.node = e), (this.name = t), (this.isSubBuildNode = !0));
    }
    generateNodeType(e) {
      if (this.nodeType !== null) return this.nodeType;
      e.addSubBuild(this.name);
      let t = this.node.getNodeType(e);
      return (e.removeSubBuild(), t);
    }
    build(e, ...t) {
      e.addSubBuild(this.name);
      let n = this.node.build(e, ...t);
      return (e.removeSubBuild(), n);
    }
  },
  Ip = (e, t, n = null) => new Fp(Ql(e), t, n),
  Lp = nu(
    class extends al {
      static get type() {
        return `VaryingNode`;
      }
      constructor(e, t = null) {
        (super(),
          (this.node = Ip(e, `VERTEX`)),
          (this.name = t),
          (this.isVaryingNode = !0),
          (this.interpolationType = null),
          (this.interpolationSampling = null),
          (this.global = !0));
      }
      setInterpolation(e, t = null) {
        return ((this.interpolationType = e), (this.interpolationSampling = t), this);
      }
      getHash(e) {
        return this.name || super.getHash(e);
      }
      generateNodeType(e) {
        return this.node.getNodeType(e);
      }
      setupVarying(e) {
        let t = e.getNodeProperties(this),
          n = t.varying;
        if (n === void 0) {
          let r = this.name,
            i = this.getNodeType(e),
            a = this.interpolationType,
            o = this.interpolationSampling;
          ((t.varying = n = e.getVaryingFromNode(this, r, i, a, o)), (t.node = Ip(this.node, `VERTEX`)));
        }
        return (n.needsInterpolation || (n.needsInterpolation = e.shaderStage === `fragment`), n);
      }
      setup(e) {
        (this.setupVarying(e), e.flowNodeFromShaderStage(Yc.VERTEX, this.node));
      }
      analyze(e) {
        (this.setupVarying(e), e.flowNodeFromShaderStage(Yc.VERTEX, this.node));
      }
      generate(e) {
        let t = e.getSubBuildProperty(`property`, e.currentStack),
          n = e.getNodeProperties(this),
          r = this.setupVarying(e);
        if (n[t] === void 0) {
          let i = this.getNodeType(e),
            a = e.getPropertyName(r, Yc.VERTEX);
          if (e.shaderStage === Yc.VERTEX) {
            let t = n.node.build(e, i);
            e.addLineFlowCode(`${a} = ${t}`, this);
          } else e.flowNodeFromShaderStage(Yc.VERTEX, n.node, i, a);
          n[t] = a;
        }
        return e.getPropertyName(r);
      }
    },
  ).setParameterLength(1, 2),
  Rp = (e) => Lp(e);
(bl(`toVarying`, Lp), bl(`toVertexStage`, Rp));
var zp = P(([e]) =>
    lp(e.mul(0.9478672986).add(0.0521327014).pow(2.4), e.mul(0.0773993808), e.lessThanEqual(0.04045)),
  ).setLayout({ name: `sRGBTransferEOTF`, type: `vec3`, inputs: [{ name: `color`, type: `vec3` }] }),
  Bp = P(([e]) =>
    lp(e.pow(0.41666).mul(1.055).sub(0.055), e.mul(12.92), e.lessThanEqual(0.0031308)),
  ).setLayout({ name: `sRGBTransferOETF`, type: `vec3`, inputs: [{ name: `color`, type: `vec3` }] }),
  Vp = `WorkingColorSpace`,
  Hp = `OutputColorSpace`,
  Up = class extends cl {
    static get type() {
      return `ColorSpaceNode`;
    }
    constructor(e, t, n) {
      (super(`vec4`), (this.colorNode = e), (this.source = t), (this.target = n));
    }
    resolveColorSpace(e, t) {
      return t === Vp
        ? hn.workingColorSpace
        : t === Hp
          ? e.context.outputColorSpace || e.renderer.outputColorSpace
          : t;
    }
    setup(e) {
      let { colorNode: t } = this,
        n = this.resolveColorSpace(e, this.source),
        r = this.resolveColorSpace(e, this.target),
        i = t;
      return hn.enabled === !1 || n === r || !n || !r
        ? i
        : (hn.getTransfer(n) === `srgb` && (i = Su(zp(i.rgb), i.a)),
          hn.getPrimaries(n) !== hn.getPrimaries(r) &&
            (i = Su(Du(hn._getMatrix(new un(), n, r)).mul(i.rgb), i.a)),
          hn.getTransfer(r) === `srgb` && (i = Su(Bp(i.rgb), i.a)),
          i);
    }
  },
  Wp = (e, t) => new Up(Ql(e), Vp, t),
  Gp = (e, t) => new Up(Ql(e), t, Vp),
  Kp = (e, t, n) => new Up(Ql(e), t, n);
(bl(`workingToColorSpace`, Wp), bl(`colorSpaceToWorking`, Gp));
var qp = class extends ol {
    static get type() {
      return `ReferenceElementNode`;
    }
    constructor(e, t) {
      (super(e, t), (this.referenceNode = e), (this.isReferenceElementNode = !0));
    }
    generateNodeType() {
      return this.referenceNode.uniformType;
    }
    generate(e) {
      let t = super.generate(e),
        n = this.referenceNode.getNodeType(e),
        r = this.getNodeType(e);
      return e.format(t, n, r);
    }
  },
  Jp = class extends al {
    static get type() {
      return `ReferenceBaseNode`;
    }
    constructor(e, t, n = null, r = null) {
      (super(),
        (this.property = e),
        (this.uniformType = t),
        (this.object = n),
        (this.count = r),
        (this.properties = e.split(`.`)),
        (this.reference = n),
        (this.node = null),
        (this.group = null),
        (this.updateType = Xc.OBJECT));
    }
    setGroup(e) {
      return ((this.group = e), this);
    }
    element(e) {
      return new qp(this, Ql(e));
    }
    setNodeType(e) {
      let t = bd(null, e);
      (this.group !== null && t.setGroup(this.group), (this.node = t));
    }
    generateNodeType(e) {
      return (this.node === null && (this.updateReference(e), this.updateValue()), this.node.getNodeType(e));
    }
    getValueFromReference(e = this.reference) {
      let { properties: t } = this,
        n = e[t[0]];
      for (let e = 1; e < t.length; e++) n = n[t[e]];
      return n;
    }
    updateReference(e) {
      return ((this.reference = this.object === null ? e.object : this.object), this.reference);
    }
    setup() {
      return (this.updateValue(), this.node);
    }
    update() {
      this.updateValue();
    }
    updateValue() {
      this.node === null && this.setNodeType(this.uniformType);
      let e = this.getValueFromReference();
      Array.isArray(e) ? (this.node.array = e) : (this.node.value = e);
    }
  },
  Yp = (e, t, n) => new Jp(e, t, n),
  Xp = class extends Jp {
    static get type() {
      return `RendererReferenceNode`;
    }
    constructor(e, t, n = null) {
      (super(e, t, n), (this.renderer = n), this.setGroup(_d));
    }
    updateReference(e) {
      return ((this.reference = this.renderer === null ? e.renderer : this.renderer), this.reference);
    }
  },
  Zp = (e, t, n = null) => new Xp(e, t, n),
  Qp = class extends cl {
    static get type() {
      return `ToneMappingNode`;
    }
    constructor(e, t = em, n = null) {
      (super(`vec3`), (this._toneMapping = e), (this.exposureNode = t), (this.colorNode = n));
    }
    customCacheKey() {
      return Pc(this._toneMapping);
    }
    setToneMapping(e) {
      return ((this._toneMapping = e), this);
    }
    getToneMapping() {
      return this._toneMapping;
    }
    setup(e) {
      let t = this.colorNode || e.context.color,
        n = this._toneMapping;
      if (n === 0) return t;
      let r = null,
        i = e.renderer.library.getToneMappingFunction(n);
      return (
        i === null
          ? (Dt(`ToneMappingNode: Unsupported Tone Mapping configuration.`, n), (r = t))
          : (r = Su(i(t.rgb, this.exposureNode), t.a)),
        r
      );
    }
  },
  $p = (e, t, n) => new Qp(e, Ql(t), Ql(n)),
  em = Zp(`toneMappingExposure`, `float`);
bl(`toneMapping`, (e, t, n) => $p(t, n, e));
var tm = new WeakMap();
function nm(e, t) {
  let n = tm.get(e);
  return (n === void 0 && ((n = new mi(e, t)), tm.set(e, n)), n);
}
var rm = class extends ml {
  static get type() {
    return `BufferAttributeNode`;
  }
  constructor(e, t = null, n = 0, r = 0) {
    (super(e, t),
      (this.isBufferNode = !0),
      (this.bufferType = t),
      (this.bufferStride = n),
      (this.bufferOffset = r),
      (this.usage = ft),
      (this.instanced = !1),
      (this.attribute = null),
      (this.global = !0),
      e &&
        e.isBufferAttribute === !0 &&
        e.itemSize <= 4 &&
        ((this.attribute = e), (this.usage = e.usage), (this.instanced = e.isInstancedBufferAttribute)));
  }
  getHash(e) {
    let t;
    if (this.bufferStride === 0 && this.bufferOffset === 0) {
      let n = e.globalCache.getData(this.value);
      (n === void 0 && ((n = { node: this }), e.globalCache.setData(this.value, n)), (t = n.node.id));
    } else t = this.id;
    return String(t);
  }
  generateNodeType(e) {
    return (
      this.bufferType === null && (this.bufferType = e.getTypeFromAttribute(this.attribute)),
      this.bufferType
    );
  }
  setup(e) {
    if (this.attribute !== null) return;
    let t = this.getNodeType(e),
      n = e.getTypeLength(t),
      r = this.value,
      i = this.bufferStride || n,
      a = this.bufferOffset,
      o;
    o = r.isInterleavedBuffer === !0 ? r : r.isBufferAttribute === !0 ? nm(r.array, i) : nm(r, i);
    let s = new gi(o, n, a);
    (o.setUsage(this.usage),
      (this.attribute = s),
      (this.attribute.isInstancedBufferAttribute = this.instanced));
  }
  generate(e) {
    let t = this.getNodeType(e),
      n = e.context.nodeName;
    n !== void 0 && delete e.context.nodeName;
    let r = e.getBufferAttributeFromNode(this, t, n),
      i = e.getPropertyName(r),
      a = null;
    if (e.shaderStage === `vertex` || e.shaderStage === `compute`) ((this.name = i), (a = i));
    else {
      let r;
      (n && (r = n + `Varying`), (a = Lp(this, r).build(e, t)));
    }
    return a;
  }
  getInputType() {
    return `bufferAttribute`;
  }
  setUsage(e) {
    return (
      (this.usage = e),
      this.attribute && this.attribute.isBufferAttribute === !0 && (this.attribute.usage = e),
      this
    );
  }
  setInstanced(e) {
    return ((this.instanced = e), this);
  }
};
function im(e, t = null, n = 0, r = 0, i = ft, a = !1) {
  return t === `mat3` || (t === null && e.itemSize === 9)
    ? Du(
        new rm(e, `vec3`, 9, 0).setUsage(i).setInstanced(a),
        new rm(e, `vec3`, 9, 3).setUsage(i).setInstanced(a),
        new rm(e, `vec3`, 9, 6).setUsage(i).setInstanced(a),
      )
    : t === `mat4` || (t === null && e.itemSize === 16)
      ? Ou(
          new rm(e, `vec4`, 16, 0).setUsage(i).setInstanced(a),
          new rm(e, `vec4`, 16, 4).setUsage(i).setInstanced(a),
          new rm(e, `vec4`, 16, 8).setUsage(i).setInstanced(a),
          new rm(e, `vec4`, 16, 12).setUsage(i).setInstanced(a),
        )
      : new rm(e, t, n, r).setUsage(i);
}
var am = (e, t = null, n = 0, r = 0) => im(e, t, n, r),
  om = (e, t = null, n = 0, r = 0) => im(e, t, n, r, pt),
  sm = (e, t = null, n = 0, r = 0) => im(e, t, n, r, ft, !0),
  cm = (e, t = null, n = 0, r = 0) => im(e, t, n, r, pt, !0);
bl(`toAttribute`, (e) => am(e.value, e.bufferType));
var lm = class e extends al {
  static get type() {
    return `IndexNode`;
  }
  constructor(e) {
    (super(`uint`), (this.scope = e), (this.isIndexNode = !0));
  }
  generate(t) {
    let n = this.getNodeType(t),
      r = this.scope,
      i;
    if (r === e.VERTEX) i = t.getVertexIndex();
    else if (r === e.INSTANCE) i = t.getInstanceIndex();
    else if (r === e.DRAW) i = t.getDrawIndex();
    else if (r === e.INVOCATION_LOCAL) i = t.getInvocationLocalIndex();
    else if (r === e.INVOCATION_SUBGROUP) i = t.getInvocationSubgroupIndex();
    else if (r === e.SUBGROUP) i = t.getSubgroupIndex();
    else throw Error(`THREE.IndexNode: Unknown scope: ` + r);
    let a;
    return ((a = t.shaderStage === `vertex` || t.shaderStage === `compute` ? i : Lp(this).build(t, n)), a);
  }
};
((lm.VERTEX = `vertex`),
  (lm.INSTANCE = `instance`),
  (lm.SUBGROUP = `subgroup`),
  (lm.INVOCATION_LOCAL = `invocationLocal`),
  (lm.INVOCATION_SUBGROUP = `invocationSubgroup`),
  (lm.DRAW = `draw`));
var um = ru(lm, lm.VERTEX),
  dm = ru(lm, lm.INSTANCE),
  fm = ru(lm, lm.SUBGROUP),
  pm = ru(lm, lm.INVOCATION_SUBGROUP),
  mm = ru(lm, lm.INVOCATION_LOCAL),
  hm = ru(lm, lm.DRAW),
  gm = class extends al {
    static get type() {
      return `ComputeNode`;
    }
    constructor(e, t) {
      (super(`void`),
        (this.isComputeNode = !0),
        (this.computeNode = e),
        (this.workgroupSize = t),
        (this.count = null),
        (this.dispatchSize = null),
        (this.version = 1),
        (this.name = ``),
        (this.onInitFunction = null),
        (this.countNode = null),
        (this.updateBeforeType = Xc.FRAME));
    }
    setName(e) {
      return ((this.name = e), this);
    }
    label(e) {
      return (Et(`TSL: "label()" has been deprecated. Use "setName()" instead.`, new Ac()), this.setName(e));
    }
    onInit(e) {
      return ((this.onInitFunction = e), this);
    }
    getUpdateBeforeType(e) {
      return e.compute === this ? Xc.NONE : this.updateBeforeType;
    }
    updateBefore({ renderer: e }) {
      e.compute(this);
    }
    setup(e) {
      this.count !== null &&
        this.countNode === null &&
        (this.countNode = bd(this.count, `uint`).onObjectUpdate(() => this.count));
      let t = this.computeNode.build(e);
      if (t) {
        let n = e.getNodeProperties(this);
        ((n.outputComputeNode = t.outputNode), (t.outputNode = null));
      }
      return t;
    }
    generate(e, t) {
      let { shaderStage: n } = e;
      if (n === `compute`) {
        let t = this.computeNode.build(e, `void`);
        if ((t !== `` && e.addLineFlowCode(t, this), this.count !== null && e.allowEarlyReturns === !0)) {
          let t = this.countNode.build(e, `uint`),
            n = dm.build(e, `uint`);
          e.flow.code = `${e.tab}if ( ${n} >= ${t} ) { return; }\n\n${e.flow.code}`;
        }
      } else {
        let n = e.getNodeProperties(this).outputComputeNode;
        if (n) return n.build(e, t);
      }
    }
  },
  _m = (e, t = [64]) => {
    (t.length === 0 || t.length > 3) &&
      Dt(`TSL: compute() workgroupSize must have 1, 2, or 3 elements`, new Ac());
    for (let e = 0; e < t.length; e++) {
      let n = t[e];
      (typeof n != `number` || n <= 0 || !Number.isInteger(n)) &&
        Dt(`TSL: compute() workgroupSize element at index [ ${e} ] must be a positive integer`, new Ac());
    }
    for (; t.length < 3;) t.push(1);
    return new gm(Ql(e), t);
  },
  vm = (e, t, n) => {
    let r = _m(e, n);
    return (typeof t == `number` ? (r.count = t) : (r.dispatchSize = t), r);
  };
(bl(`compute`, vm), bl(`computeKernel`, _m));
var ym = class extends al {
    static get type() {
      return `IsolateNode`;
    }
    constructor(e, t = !0) {
      (super(), (this.node = e), (this.parent = t), (this.isIsolateNode = !0));
    }
    generateNodeType(e) {
      let t = e.getCache(),
        n = e.getCacheFromNode(this, this.parent);
      e.setCache(n);
      let r = this.node.getNodeType(e);
      return (e.setCache(t), r);
    }
    build(e, ...t) {
      let n = e.getCache(),
        r = e.getCacheFromNode(this, this.parent);
      e.setCache(r);
      let i = this.node.build(e, ...t);
      return (e.setCache(n), i);
    }
    setParent(e) {
      return ((this.parent = e), this);
    }
    getParent() {
      return this.parent;
    }
  },
  bm = (e) => new ym(Ql(e));
function xm(e, t = !0) {
  return (Et(`TSL: "cache()" has been deprecated. Use "isolate()" instead.`), bm(e).setParent(t));
}
(bl(`cache`, xm), bl(`isolate`, bm));
var Sm = nu(
  class extends al {
    static get type() {
      return `BypassNode`;
    }
    constructor(e, t) {
      (super(), (this.isBypassNode = !0), (this.outputNode = e), (this.callNode = t));
    }
    generateNodeType(e) {
      return this.outputNode.getNodeType(e);
    }
    generate(e) {
      let t = this.callNode.build(e, `void`);
      return (t !== `` && e.addLineFlowCode(t, this), this.outputNode.build(e));
    }
  },
).setParameterLength(2);
bl(`bypass`, Sm);
var Cm = P(([e, t, n, r = F(0), i = F(1), a = mu(!1)]) => {
  let o = e.sub(t).div(n.sub(t));
  return (Yl(a) && (o = o.clamp()), o.mul(i.sub(r)).add(r));
});
function wm(e, t, n, r = F(0), i = F(1)) {
  return Cm(e, t, n, r, i, !0);
}
(bl(`remap`, Cm), bl(`remapClamp`, wm));
var Tm = class extends al {
    static get type() {
      return `ExpressionNode`;
    }
    constructor(e = ``, t = `void`) {
      (super(t), (this.snippet = e));
    }
    generate(e, t) {
      let n = this.getNodeType(e),
        r = this.snippet;
      if (n === `void`) e.addLineFlowCode(r, this);
      else return e.format(r, n, t);
    }
  },
  Em = nu(Tm).setParameterLength(1, 2),
  Dm = (e) => (e ? xp(e, Em(`discard`)) : Em(`discard`)).toStack(),
  Om = () => Em(`return`).toStack();
bl(`discard`, Dm);
var km = P(([e]) => Su(e.rgb.mul(e.a), e.a), { color: `vec4`, return: `vec4` }),
  Am = P(([e]) => e.a.equal(0).select(Su(0), Su(e.rgb.div(e.a), e.a)), { color: `vec4`, return: `vec4` }),
  jm = class extends cl {
    static get type() {
      return `RenderOutputNode`;
    }
    constructor(e, t, n) {
      (super(`vec4`),
        (this.colorNode = e),
        (this._toneMapping = t),
        (this.outputColorSpace = n),
        (this.isRenderOutputNode = !0));
    }
    setToneMapping(e) {
      return ((this._toneMapping = e), this);
    }
    getToneMapping() {
      return this._toneMapping;
    }
    setup({ context: e }) {
      let t = this.colorNode || e.color;
      ((t = Su(t.rgb, t.a.clamp(0, 1))), (t = Am(t)));
      let n = (this._toneMapping === null ? e.toneMapping : this._toneMapping) || 0,
        r = (this.outputColorSpace === null ? e.outputColorSpace : this.outputColorSpace) || ``;
      return (
        n !== 0 && (t = t.toneMapping(n)),
        r !== `` && r !== hn.workingColorSpace && (t = t.workingToColorSpace(r)),
        (t = km(t)),
        t
      );
    }
  },
  Mm = (e, t = null, n = null) => new jm(Ql(e), t, n);
bl(`renderOutput`, Mm);
var Nm = class extends cl {
    static get type() {
      return `DebugNode`;
    }
    constructor(e, t = null) {
      (super(), (this.node = e), (this.callback = t));
    }
    generateNodeType(e) {
      return this.node.getNodeType(e);
    }
    setup(e) {
      return this.node.build(e);
    }
    analyze(e) {
      return this.node.build(e);
    }
    generate(e) {
      let t = this.callback,
        n = this.node.build(e);
      if (t !== null) t(e, n);
      else {
        let t = `--- TSL debug - ` + e.shaderStage + ` shader ---`,
          r = `-`.repeat(t.length),
          i = ``;
        ((i +=
          `// #` +
          t +
          `#
`),
          (i +=
            e.flow.code.replace(/^\t/gm, ``) +
            `
`),
          (i +=
            `/* ... */ ` +
            n +
            ` /* ... */
`),
          (i +=
            `// #` +
            r +
            `#
`),
          wt(i));
      }
      return n;
    }
  },
  Pm = (e, t = null) => new Nm(Ql(e), t).toStack();
bl(`debug`, Pm);
var Fm = class extends jt {
    constructor() {
      (super(),
        (this._renderer = null),
        (this.currentFrame = null),
        (this.isRunning = !1),
        (this.enabled = !0));
    }
    get nodeFrame() {
      return this._renderer._nodes.nodeFrame;
    }
    setRenderer(e) {
      return ((this._renderer = e), this);
    }
    getRenderer() {
      return this._renderer;
    }
    begin() {
      this.isRunning = !0;
    }
    finish() {
      this.isRunning = !1;
    }
    inspect() {}
    computeAsync() {}
    beginCompute() {}
    finishCompute() {}
    beginRender() {}
    finishRender() {}
    copyTextureToTexture() {}
    copyFramebufferToTexture() {}
    dispose() {
      (this.isRunning === !0 && this.finish(), this.dispatchEvent({ type: `dispose` }));
    }
  },
  Im = class extends al {
    static get type() {
      return `InspectorNode`;
    }
    constructor(e, t = ``, n = null) {
      (super(),
        (this.node = e),
        (this.name = t),
        (this.callback = n),
        (this.updateType = Xc.FRAME),
        (this.isInspectorNode = !0));
    }
    getName() {
      return this.name || this.node.name;
    }
    update(e) {
      e.renderer.inspector.inspect(this);
    }
    generateNodeType(e) {
      return this.node.getNodeType(e);
    }
    setup(e) {
      let t = this.node;
      return (
        e.context.inspector === !0 && this.callback !== null && (t = this.callback(t)),
        e.renderer.backend.isWebGPUBackend !== !0 &&
          e.renderer.inspector.constructor !== Fm &&
          Ot(`TSL: ".toInspector()" is only available with WebGPU.`),
        t
      );
    }
  };
function Lm(e, t = ``, n = null) {
  return ((e = Ql(e)), e.before(new Im(e, t, n)));
}
bl(`toInspector`, Lm);
function Rm(e) {
  Et(`TSL: AddNodeElement has been removed in favor of tree-shaking. Trying add`, e);
}
var zm = class extends al {
    static get type() {
      return `AttributeNode`;
    }
    constructor(e, t = null) {
      (super(t), (this.global = !0), (this._attributeName = e));
    }
    getHash(e) {
      return this.getAttributeName(e);
    }
    generateNodeType(e) {
      let t = this.nodeType;
      if (t === null) {
        let n = this.getAttributeName(e);
        if (e.hasGeometryAttribute(n)) {
          let r = e.geometry.getAttribute(n);
          t = e.getTypeFromAttribute(r);
        } else t = `float`;
      }
      return t;
    }
    setAttributeName(e) {
      return ((this._attributeName = e), this);
    }
    getAttributeName() {
      return this._attributeName;
    }
    generate(e) {
      let t = this.getAttributeName(e),
        n = this.getNodeType(e);
      if (e.hasGeometryAttribute(t) === !0) {
        let r = e.geometry.getAttribute(t),
          i = e.getTypeFromAttribute(r),
          a = e.getAttribute(t, i);
        return e.shaderStage === `vertex` ? e.format(a.name, i, n) : Lp(this).build(e, n);
      }
      return (Et(`AttributeNode: Vertex attribute "${t}" not found on geometry.`), e.generateConst(n));
    }
    serialize(e) {
      (super.serialize(e), (e.global = this.global), (e._attributeName = this._attributeName));
    }
    deserialize(e) {
      (super.deserialize(e), (this.global = e.global), (this._attributeName = e._attributeName));
    }
  },
  Bm = (e, t = null) => new zm(e, t),
  Vm = (e = 0) => Bm(`uv` + (e > 0 ? e : ``), `vec2`),
  Hm = nu(
    class extends al {
      static get type() {
        return `TextureSizeNode`;
      }
      constructor(e, t = null) {
        (super(`uvec2`), (this.isTextureSizeNode = !0), (this.textureNode = e), (this.levelNode = t));
      }
      generate(e) {
        let t = this.textureNode.build(e, `property`),
          n = this.levelNode === null ? `0` : this.levelNode.build(e, `int`),
          r = e.generateTextureSize(this.textureNode.value, t, n);
        return e.format(r, this.getNodeType(e));
      }
    },
  ).setParameterLength(1, 2),
  Um = nu(
    class extends yd {
      static get type() {
        return `MaxMipLevelNode`;
      }
      constructor(e) {
        (super(0), (this._textureNode = e), (this.updateType = Xc.FRAME));
      }
      get textureNode() {
        return this._textureNode;
      }
      get texture() {
        return this._textureNode.value;
      }
      update() {
        let e = this.texture,
          t = e.images,
          n = t && t.length > 0 ? (t[0] && t[0].image) || t[0] : e.image;
        if (n && n.width !== void 0) {
          let { width: e, height: t } = n;
          this.value = Math.log2(Math.max(e, t));
        }
      }
    },
  ).setParameterLength(1),
  Wm = class extends Error {
    constructor(e, t = null) {
      (super(e), (this.name = `NodeError`), (this.stackTrace = t));
    }
  },
  Gm = new Tn(),
  Km = class extends yd {
    static get type() {
      return `TextureNode`;
    }
    constructor(e = Gm, t = null, n = null, r = null) {
      (super(e),
        (this.isTextureNode = !0),
        (this.uvNode = t),
        (this.levelNode = n),
        (this.biasNode = r),
        (this.compareNode = null),
        (this.depthNode = null),
        (this.gradNode = null),
        (this.gatherNode = null),
        (this.offsetNode = null),
        (this.sampler = !0),
        (this.updateMatrix = !1),
        (this.updateType = Xc.NONE),
        (this.referenceNode = null),
        (this._value = e),
        (this._matrixUniform = null),
        (this._flipYUniform = null),
        (this._samplerComparison = !1),
        this.setUpdateMatrix(t === null));
    }
    set value(e) {
      this.referenceNode ? (this.referenceNode.value = e) : (this._value = e);
    }
    get value() {
      return this.referenceNode ? this.referenceNode.value : this._value;
    }
    getUniformHash() {
      return this.value.uuid;
    }
    generateNodeType() {
      return this.gatherNode === null ? Uc(this.value) : `vec4`;
    }
    getInputType() {
      return `texture`;
    }
    getDefaultUV() {
      return Vm(this.value.channel);
    }
    updateReference() {
      return this.value;
    }
    getTransformedUV(e) {
      return (
        this._matrixUniform === null && (this._matrixUniform = bd(this.value.matrix)),
        this._matrixUniform.mul(R(e, 1)).xy
      );
    }
    setUpdateMatrix(e) {
      return ((this.updateMatrix = e), this);
    }
    setupUV(e, t) {
      return (
        e.isFlipY() &&
          (this._flipYUniform === null && (this._flipYUniform = bd(!1)),
          (t = t.toVar()),
          (t = this.sampler
            ? this._flipYUniform.select(t.flipY(), t)
            : this._flipYUniform.select(t.setY(I(Hm(this, this.levelNode).y).sub(t.y).sub(1)), t))),
        t
      );
    }
    setup(e) {
      let t = e.getNodeProperties(this);
      t.referenceNode = this.referenceNode;
      let n = this.value;
      if (!n || n.isTexture !== !0)
        throw new Wm(
          "THREE.TSL: `texture( value )` function expects a valid instance of THREE.Texture().",
          this.stackTrace,
        );
      let r = P(() => {
          let t = this.uvNode;
          return (
            (t === null || e.context.forceUVContext === !0) &&
              e.context.getUV &&
              (t = e.context.getUV(this, e)),
            (t ||= this.getDefaultUV()),
            this.updateMatrix === !0 && (t = this.getTransformedUV(t)),
            (t = this.setupUV(e, t)),
            (this.updateType =
              this._matrixUniform !== null || this._flipYUniform !== null ? Xc.OBJECT : Xc.NONE),
            t
          );
        })(),
        i = this.levelNode;
      i === null && e.context.getTextureLevel && (i = e.context.getTextureLevel(this));
      let a = null,
        o = null;
      if (this.compareNode !== null) {
        if (e.renderer.hasCompatibility(_t.TEXTURE_COMPARE)) a = this.compareNode;
        else {
          let e = n.compareFunction;
          e === null || e === 513 || e === 515 || e === 516 || e === 518
            ? (o = this.compareNode)
            : ((a = this.compareNode),
              Ot(
                `TSL: Only "LessCompare", "LessEqualCompare", "GreaterCompare" and "GreaterEqualCompare" are supported for depth texture comparison fallback.`,
              ));
        }
      }
      ((t.uvNode = r),
        (t.levelNode = i),
        (t.biasNode = this.biasNode),
        (t.compareNode = a),
        (t.compareStepNode = o),
        (t.gradNode = this.gradNode),
        (t.gatherNode = this.gatherNode),
        (t.depthNode = this.depthNode),
        (t.offsetNode = this.offsetNode));
    }
    generateUV(e, t) {
      return t.build(e, this.sampler === !0 ? `vec2` : `ivec2`);
    }
    generateOffset(e, t) {
      return t.build(e, `ivec2`);
    }
    generateSnippet(e, t, n, r, i, a, o, s, c, l, u) {
      let d = this.value,
        f;
      return (
        (f = i
          ? e.generateTextureBias(d, t, n, i, a, l)
          : s
            ? e.generateTextureGrad(d, t, n, s, a, l)
            : c
              ? o
                ? e.generateTextureGatherCompare(d, t, n, o, a, l, u)
                : e.generateTextureGather(d, t, n, c, a, l, u)
              : o
                ? e.generateTextureCompare(d, t, n, o, a, l)
                : this.sampler === !1
                  ? e.generateTextureLoad(d, t, n, r, a, l)
                  : r
                    ? e.generateTextureLevel(d, t, n, r, a, l)
                    : e.generateTexture(d, t, n, a, l)),
        f
      );
    }
    generate(e, t) {
      let n = this.value,
        r = e.getNodeProperties(this),
        i = super.generate(e, `property`);
      if (/^sampler/.test(t)) {
        if (t === `samplerComparison`) {
          this._samplerComparison = !0;
          let t = this.getSharedNode(e);
          t._samplerComparison = !0;
        }
        return i + `_sampler`;
      }
      if (e.isReference(t)) return i;
      {
        let a = e.getDataFromNode(this),
          o = this.getNodeType(e),
          s = a.propertyName;
        if (s === void 0) {
          let {
              uvNode: t,
              levelNode: c,
              biasNode: l,
              compareNode: u,
              compareStepNode: d,
              depthNode: f,
              gradNode: p,
              gatherNode: m,
              offsetNode: h,
            } = r,
            g = this.generateUV(e, t),
            _ = c ? c.build(e, `float`) : null,
            v = l ? l.build(e, `float`) : null,
            y = f ? f.build(e, `int`) : null,
            b = u ? u.build(e, `float`) : null,
            x = d ? d.build(e, `float`) : null,
            S = p ? [p[0].build(e, `vec2`), p[1].build(e, `vec2`)] : null,
            C = m ? m.build(e, `int`) : null,
            w = h ? this.generateOffset(e, h) : null,
            T = this._flipYUniform ? this._flipYUniform.build(e, `bool`) : null,
            E = y;
          E === null && n.isArrayTexture && this.isTexture3DNode !== !0 && (E = `0`);
          let D = e.getVarFromNode(this);
          s = e.getPropertyName(D);
          let O = this.generateSnippet(e, i, g, _, v, E, b, S, C, w, T),
            k;
          if (
            ((k =
              n.isDepthTexture === !0 && C === null
                ? `float`
                : n.type === 1014
                  ? `uvec4`
                  : n.type === 1013
                    ? `ivec4`
                    : `vec4`),
            (O = e.format(O, k, o)),
            x !== null)
          ) {
            let t = n.compareFunction;
            O =
              t === 516 || t === 518
                ? Jf(Em(O, o), Em(x, `float`)).build(e, o)
                : Jf(Em(x, `float`), Em(O, o)).build(e, o);
          }
          (e.addLineFlowCode(`${s} = ${O}`, this), (a.snippet = O), (a.propertyName = s));
        }
        let c = s;
        return (
          e.needsToWorkingColorSpace(n) && (c = Gp(Em(c, o), n.colorSpace).setup(e).build(e, o)),
          e.format(c, o, t)
        );
      }
    }
    setSampler(e) {
      return ((this.sampler = e), this);
    }
    getSampler() {
      return this.sampler;
    }
    sample(e) {
      let t = this.clone();
      return ((t.uvNode = Ql(e)), (t.referenceNode = this.getBase()), Ql(t));
    }
    load(e) {
      return this.sample(e).setSampler(!1);
    }
    blur(e) {
      let t = this.clone();
      ((t.biasNode = Ql(e).mul(Um(t))), (t.referenceNode = this.getBase()));
      let n = t.value;
      return (
        t.generateMipmaps === !1 &&
          ((n && n.generateMipmaps === !1) || n.minFilter === 1003 || n.magFilter === 1003) &&
          (Et(
            `TSL: texture().blur() requires mipmaps and sampling. Use .generateMipmaps=true and .minFilter/.magFilter=THREE.LinearFilter in the Texture.`,
          ),
          (t.biasNode = null)),
        Ql(t)
      );
    }
    level(e) {
      let t = this.clone();
      return ((t.levelNode = Ql(e)), (t.referenceNode = this.getBase()), Ql(t));
    }
    size(e) {
      return Hm(this, e);
    }
    bias(e) {