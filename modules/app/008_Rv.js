// bytes 373354-388656 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function Rv(e, t) {
  let n,
    r = Math.max(t.count, 1);
  if (t.isStorageInstancedBufferAttribute === !0) n = Pv(t, `mat4`, r).element(dm);
  else if (r * 16 * 4 <= e.getUniformBufferLimit()) n = th(t.array, `mat4`, r).element(dm);
  else {
    let e = Fv.get(t);
    e || ((e = new gc(t.array, 16, 1)), Fv.set(t, e));
    let r = t.usage === 35048 ? cm : sm;
    n = Ou(r(e, `vec4`, 16, 0), r(e, `vec4`, 16, 4), r(e, `vec4`, 16, 8), r(e, `vec4`, 16, 12));
  }
  return n;
}
function zv(e, t, n) {
  let r = Lv.get(e);
  if (r === void 0) {
    let i = t.clone();
    ((r = { previousInstanceMatrix: i, node: Rv(n, i) }), Lv.set(e, r));
  }
  return r.node;
}
var Bv = Pu(`vec3`, `vInstanceColor`),
  Vv = P(([e, t = null], n) => {
    let r = e.isStorageInstancedBufferAttribute === !0,
      i = t && t.isStorageInstancedBufferAttribute === !0,
      a = Rv(n, e),
      o = null;
    r || (Math.max(e.count, 1) * 16 * 4 > n.getUniformBufferLimit() && (o = Fv.get(e)));
    let s = null,
      c = null;
    if (t) {
      if (i) s = Pv(t, `vec3`, Math.max(t.count, 1)).element(dm);
      else {
        let e = Iv.get(t);
        (e || ((e = new aa(t.array, 3)), Iv.set(t, e)),
          (c = e),
          (s = R((t.usage === 35048 ? cm : sm)(e, `vec3`, 3, 0))));
      }
    }
    (o !== null || c !== null) &&
      kv(() => {
        (o !== null &&
          o.version !== e.version &&
          (o.clearUpdateRanges(),
          o.updateRanges.push(...e.updateRanges),
          e.clearUpdateRanges(),
          (o.version = e.version)),
          t &&
            c !== null &&
            c.version !== t.version &&
            (c.clearUpdateRanges(),
            c.updateRanges.push(...t.updateRanges),
            t.clearUpdateRanges(),
            (c.version = t.version)));
      });
    let l = a.mul(dg).xyz;
    if ((dg.assign(l), n.needsPreviousData())) {
      let t = n.object;
      Ev(({ object: t }) => {
        let { previousInstanceMatrix: n } = Lv.get(t);
        (n.array.set(e.array), (n.version = e.version));
        let r = Fv.get(n);
        r !== void 0 && (r.version = e.version);
      });
      let r = zv(t, e, n);
      fg.assign(r.mul(fg).xyz);
    }
    if (n.hasGeometryAttribute(`normal`)) {
      let e = kg(Sg, a);
      Sg.assign(e);
    }
    s !== null && Bv.assign(s);
  }, `void`),
  Hv = P(([e]) => {
    let { instanceMatrix: t, instanceColor: n } = e;
    Vv(t, n);
  }, `void`),
  Uv = new WeakMap(),
  Wv = P(([e, t]) => {
    let n = I(Hm(Xm(e), 0).x).toConst(),
      r = I(t);
    return Xm(e, gu(r.mod(n).toConst(), r.div(n).toConst()));
  }),
  Gv = P(([e, t]) => {
    let n = I(Hm(Xm(e), 0).x).toConst();
    return Xm(e, gu(I(t).mod(n).toConst(), I(t).div(n).toConst())).x;
  });
function Kv(e, t) {
  let n = I(Hm(Xm(e), 0).x).toConst(),
    r = F(t).mul(4).toInt().toConst(),
    i = r.mod(n).toConst(),
    a = r.div(n).toConst();
  return Ou(Xm(e, gu(i, a)), Xm(e, gu(i.add(1), a)), Xm(e, gu(i.add(2), a)), Xm(e, gu(i.add(3), a)));
}
function qv(e, t) {
  let n = Uv.get(e);
  if (n === void 0) {
    let { image: r, format: i, type: a } = e._matricesTexture,
      o = new ta(r.data.slice(), r.width, r.height, i, a);
    ((n = { previousMatricesTexture: o, node: Kv(o, t) }), Uv.set(e, n));
  }
  return n.node;
}
var Jv = Pu(`vec4`, `vBatchColor`),
  Yv = Pu(`uint`, `vBatchIndirectId`),
  Xv = P(([e], t) => {
    let n = t.getDrawIndex() === null ? dm : hm,
      r = Gv(e._indirectTexture, I(n));
    Yv.assign(r);
    let i = Kv(e._matricesTexture, r),
      a = e._colorsTexture;
    if (a !== null) {
      let e = Wv(a, r);
      Jv.assign(e);
    }
    let o = Du(i);
    if ((dg.assign(i.mul(dg)), t.needsPreviousData())) {
      Ev(({ object: e }) => {
        let t = Uv.get(e);
        (t.previousMatricesTexture.image.data.set(e._matricesTexture.image.data),
          (t.previousMatricesTexture.needsUpdate = !0));
      });
      let t = qv(e, r);
      fg.assign(t.mul(fg).xyz);
    }
    let s = Sg.div(R(o[0].dot(o[0]), o[1].dot(o[1]), o[2].dot(o[2]))),
      c = o.mul(s).xyz;
    (Sg.assign(c), t.hasGeometryAttribute(`tangent`) && f_.mulAssign(o));
  }, `void`),
  Zv = new WeakMap(),
  Qv = new WeakMap();
function $v(e) {
  return {
    element: (t) => {
      let n = I(Hm(e).x).toConst(),
        r = I(t).mul(4).toConst(),
        i = r.div(n).toConst(),
        a = r.sub(i.mul(n)).toConst();
      return Ou(e.load(gu(a, i)), e.load(gu(a.add(1), i)), e.load(gu(a.add(2), i)), e.load(gu(a.add(3), i)));
    },
  };
}
function ey(e, t) {
  let n;
  if (t.bones.length * 16 * 4 <= e.getUniformBufferLimit())
    n = Jg(`skeleton.boneMatrices`, `mat4`, t.bones.length);
  else {
    t.boneTexture === null && t.computeBoneTexture();
    let e = Jm(t.boneTexture);
    (Cv(({ object: t }) => {
      let n = t.skeleton;
      (n.boneTexture === null && n.computeBoneTexture(), (e.value = n.boneTexture));
    }),
      (n = $v(e)));
  }
  return n;
}
function ty(e, t, n, r, i, a) {
  let o = e.element(i.x),
    s = e.element(i.y),
    c = e.element(i.z),
    l = e.element(i.w),
    u = n.mul(t),
    d = Od(o.mul(a.x).mul(u), s.mul(a.y).mul(u), c.mul(a.z).mul(u), l.mul(a.w).mul(u));
  return r.mul(d).xyz;
}
function ny(e, t, n, r, i, a, o) {
  let s = e.element(a.x),
    c = e.element(a.y),
    l = e.element(a.z),
    u = e.element(a.w),
    d = Od(o.x.mul(s), o.y.mul(c), o.z.mul(l), o.w.mul(u));
  d = i.mul(d).mul(r);
  let f = Du(d);
  return { skinNormal: f.mul(t), skinTangent: f.mul(n) };
}
function ry(e, t, n, r, i, a) {
  let o = t.skeleton,
    s = Qv.get(o);
  if (s === void 0) {
    if ((o.update(), o.bones.length * 16 * 4 <= e.getUniformBufferLimit())) {
      let e = new Float32Array(o.boneMatrices);
      s = { previousBoneMatrices: e, previousBoneTexture: null, node: th(e, `mat4`, o.bones.length) };
    } else {
      o.boneTexture === null && o.computeBoneTexture();
      let { width: e, height: t } = o.boneTexture.image,
        n = new Float32Array(o.boneMatrices),
        r = new ta(n, e, t, j, S);
      ((r.needsUpdate = !0), (s = { previousBoneMatrices: n, previousBoneTexture: r, node: $v(Jm(r)) }));
    }
    Qv.set(o, s);
  }
  return ty(s.node, fg, n, r, i, a);
}
var iy = P(([e], t) => {
    let n = Bm(`skinIndex`, `uvec4`),
      r = Bm(`skinWeight`, `vec4`),
      i = qg(`bindMatrix`, `mat4`),
      a = qg(`bindMatrixInverse`, `mat4`),
      o = ey(t, e.skeleton);
    if (
      (Cv(({ object: e, frameId: t }) => {
        let n = e.skeleton;
        if (Zv.get(n) !== t) {
          Zv.set(n, t);
          let e = Qv.get(n);
          (e !== void 0 &&
            (e.previousBoneMatrices.set(n.boneMatrices),
            e.previousBoneTexture !== null && (e.previousBoneTexture.needsUpdate = !0)),
            n.update());
        }
      }),
      t.needsPreviousData())
    ) {
      let o = ry(t, e, i, a, n, r);
      fg.assign(o);
    }
    let s = ty(o, dg, i, a, n, r);
    if ((dg.assign(s), t.hasGeometryAttribute(`normal`))) {
      let { skinNormal: e, skinTangent: s } = ny(o, Sg, f_, i, a, n, r);
      (Sg.assign(e), t.hasGeometryAttribute(`tangent`) && f_.assign(s));
    }
  }, `void`),
  ay = P(([e, t = null], n) => {
    let r = Pv(new aa(e.geometry.getAttribute(`position`).array, 3), `vec3`)
        .setPBO(!0)
        .toReadOnly()
        .element(dm)
        .toVar(),
      i = Pv(new aa(new Uint32Array(e.geometry.getAttribute(`skinIndex`).array), 4), `uvec4`)
        .setPBO(!0)
        .toReadOnly()
        .element(dm)
        .toVar(),
      a = Pv(new aa(e.geometry.getAttribute(`skinWeight`).array, 4), `vec4`)
        .setPBO(!0)
        .toReadOnly()
        .element(dm)
        .toVar(),
      o = bd(e.bindMatrix, `mat4`),
      s = bd(e.bindMatrixInverse, `mat4`),
      c = th(e.skeleton.boneMatrices, `mat4`, e.skeleton.bones.length),
      l = e.skeleton;
    if (
      (Cv(({ frameId: e }) => {
        if (Zv.get(l) !== e) {
          Zv.set(l, e);
          let t = Qv.get(l);
          (t !== void 0 &&
            (t.previousBoneMatrices.set(l.boneMatrices),
            t.previousBoneTexture !== null && (t.previousBoneTexture.needsUpdate = !0)),
            l.update());
        }
      }),
      n.needsPreviousData())
    ) {
      let t = ry(n, e, o, s, i, a);
      fg.assign(t);
    }
    let u = ty(c, r, o, s, i, a);
    if ((t !== null && t.assign(u), n.hasGeometryAttribute(`normal`))) {
      let { skinNormal: e, skinTangent: t } = ny(c, Sg, f_, o, s, i, a);
      (Sg.assign(e), n.hasGeometryAttribute(`tangent`) && f_.assign(t));
    }
    return u;
  }),
  oy = class extends al {
    static get type() {
      return `LoopNode`;
    }
    constructor(e = []) {
      (super(`void`), (this.params = e));
    }
    getVarName(e) {
      return String.fromCharCode(105 + e);
    }
    getProperties(e) {
      let t = e.getNodeProperties(this);
      if (t.stackNode !== void 0) return t;
      let n = {},
        r = this._getInternalParams();
      for (let e = 0, t = r.length - 1; e < t; e++) {
        let t = r[e],
          i = (t.isNode !== !0 && t.name) || this.getVarName(e);
        n[i] = Em(i, (t.isNode !== !0 && t.type) || `int`);
      }
      let i = e.addStack(),
        a = r[r.length - 1](n);
      ((t.returnsNode = a.context({ nodeLoop: a })), (t.stackNode = i));
      let o = r[0];
      if (o.isNode !== !0 && typeof o.update == `function`) {
        let e = P(o.update)(n);
        t.updateNode = e.context({ nodeLoop: e });
      }
      return (e.removeStack(), t);
    }
    _getInternalParams() {
      let e = this.params;
      return typeof e[0] == `function` ? [mu(!0), e[0]] : e;
    }
    setup(e) {
      if ((this.getProperties(e), e.fnCall)) {
        let t = e.getDataFromNode(e.fnCall.shaderNode);
        t.hasLoop = !0;
      }
    }
    generate(e) {
      let t = this.getProperties(e),
        n = this._getInternalParams(),
        r = t.stackNode;
      for (let r = 0, i = n.length - 1; r < i; r++) {
        let i = n[r],
          a = !1,
          o = null,
          s = null,
          c = null,
          l = null,
          u = null,
          d = null;
        i.isNode
          ? i.getNodeType(e) === `bool`
            ? ((a = !0), (l = `bool`), (s = i.build(e, l)))
            : ((l = `int`), (c = this.getVarName(r)), (o = `0`), (s = i.build(e, l)), (u = `<`))
          : ((l = i.type || `int`),
            (c = i.name || this.getVarName(r)),
            (o = i.start),
            (s = i.end),
            (u = i.condition),
            (d = i.update),
            typeof o == `number` ? (o = e.generateConst(l, o)) : o && o.isNode && (o = o.build(e, l)),
            typeof s == `number` ? (s = e.generateConst(l, s)) : s && s.isNode && (s = s.build(e, l)),
            o !== void 0 && s === void 0
              ? ((o += ` - 1`), (s = `0`), (u = `>=`))
              : s !== void 0 && o === void 0 && ((o = `0`), (u = `<`)),
            u === void 0 && (u = Number(o) > Number(s) ? `>=` : `<`));
        let f;
        if (a) f = `while ( ${s} )`;
        else {
          let n = { start: o, end: s },
            r = n.start,
            i = n.end,
            a,
            p = () => (u.includes(`<`) ? `+=` : `-=`);
          if (d != null)
            switch (typeof d) {
              case `function`:
                a = e.flowStagesNode(t.updateNode, `void`).code.replace(/\t|;/g, ``);
                break;
              case `number`:
                a = c + ` ` + p() + ` ` + e.generateConst(l, d);
                break;
              case `string`:
                a = c + ` ` + d;
                break;
              default:
                d.isNode
                  ? (a = c + ` ` + p() + ` ` + d.build(e))
                  : (Dt(
                      `TSL: 'Loop( { update: ... } )' is not a function, string or number.`,
                      this.stackTrace,
                    ),
                    (a = `break /* invalid update */`));
            }
          else
            ((d = l === `int` || l === `uint` ? (u.includes(`<`) ? `++` : `--`) : p() + ` 1.`),
              (a = c + ` ` + d));
          f = `for ( ${e.getVar(l, c) + ` = ` + r}; ${c + ` ` + u + ` ` + i}; ${a} )`;
        }
        e.addFlowCode(
          (r === 0
            ? `
`
            : ``) +
            e.tab +
            f +
            ` {

`,
        ).addFlowTab();
      }
      let i = r.build(e, `void`);
      (t.returnsNode.build(e, `void`),
        e.removeFlowTab().addFlowCode(
          `
` +
            e.tab +
            i,
        ));
      for (let t = 0, r = n.length - 1; t < r; t++)
        e.addFlowCode(
          (t === 0 ? `` : e.tab) +
            `}

`,
        ).removeFlowTab();
      e.addFlowTab();
    }
  },
  sy = (...e) => new oy(tu(e, `int`)).toStack(),
  cy = () => Em(`continue`).toStack(),
  ly = () => Em(`break`).toStack(),
  uy = new WeakMap(),
  dy = new En(),
  fy = new WeakMap(),
  py = P(({ bufferMap: e, influence: t, stride: n, width: r, depth: i, offset: a }) => {
    let o = I(um).mul(n).add(a),
      s = o.div(r);
    return Xm(e, gu(o.sub(s.mul(r)), s))
      .depth(i)
      .xyz.mul(t);
  });
function my(e) {
  let t = e.morphAttributes.position !== void 0,
    n = e.morphAttributes.normal !== void 0,
    r = e.morphAttributes.color !== void 0,
    i = e.morphAttributes.position || e.morphAttributes.normal || e.morphAttributes.color,
    a = i === void 0 ? 0 : i.length,
    o = uy.get(e);
  if (o === void 0 || o.count !== a) {
    o !== void 0 && o.texture.dispose();
    let i = e.morphAttributes.position || [],
      s = e.morphAttributes.normal || [],
      c = e.morphAttributes.color || [],
      l = 0;
    (t === !0 && (l = 1), n === !0 && (l = 2), r === !0 && (l = 3));
    let u = e.attributes.position.count * l,
      d = 1,
      f = 4096;
    u > f && ((d = Math.ceil(u / f)), (u = f));
    let p = new Float32Array(u * d * 4 * a),
      m = new On(p, u, d, a);
    ((m.type = S), (m.needsUpdate = !0));
    let h = l * 4;
    for (let e = 0; e < a; e++) {
      let a = i[e],
        o = s[e],
        l = c[e],
        f = u * d * 4 * e;
      for (let e = 0; e < a.count; e++) {
        let i = e * h;
        (t === !0 &&
          (dy.fromBufferAttribute(a, e),
          (p[f + i + 0] = dy.x),
          (p[f + i + 1] = dy.y),
          (p[f + i + 2] = dy.z),
          (p[f + i + 3] = 0)),
          n === !0 &&
            (dy.fromBufferAttribute(o, e),
            (p[f + i + 4] = dy.x),
            (p[f + i + 5] = dy.y),
            (p[f + i + 6] = dy.z),
            (p[f + i + 7] = 0)),
          r === !0 &&
            (dy.fromBufferAttribute(l, e),
            (p[f + i + 8] = dy.x),
            (p[f + i + 9] = dy.y),
            (p[f + i + 10] = dy.z),
            (p[f + i + 11] = l.itemSize === 4 ? dy.w : 1)));
      }
    }
    ((o = { count: a, texture: m, stride: l, size: new on(u, d) }), uy.set(e, o));
    function g() {
      (m.dispose(), uy.delete(e), e.removeEventListener(`dispose`, g));
    }
    e.addEventListener(`dispose`, g);
  }
  return o;
}
var hy = P(([e]) => {
    let { geometry: t } = e,
      n = t.morphAttributes.position !== void 0,
      r = t.hasAttribute(`normal`) && t.morphAttributes.normal !== void 0,
      i = t.morphAttributes.position || t.morphAttributes.normal || t.morphAttributes.color,
      a = i === void 0 ? 0 : i.length;
    if (a === 0) return;
    let o = fy.get(e);
    (o === void 0 || o.count !== a) &&
      ((o = {
        base: bd(1),
        influences: e.morphTargetInfluences ? ih(e.morphTargetInfluences, `float`) : null,
        count: a,
      }),
      fy.set(e, o));
    let { base: s, influences: c } = o,
      { texture: l, stride: u, size: d } = my(t);
    (n === !0 && dg.mulAssign(s), r === !0 && Sg.mulAssign(s));
    let f = I(d.width);
    (sy(a, ({ i: t }) => {
      let i = F(0).toVar();
      (e.count > 1 && e.morphTexture !== null && e.morphTexture !== void 0
        ? i.assign(Xm(e.morphTexture, gu(I(t).add(1), I(dm))).r)
        : i.assign(c.element(t).toVar()),
        uu(i.notEqual(0), () => {
          (n === !0 &&
            dg.addAssign(py({ bufferMap: l, influence: i, stride: u, width: f, depth: t, offset: I(0) })),
            r === !0 &&
              Sg.addAssign(py({ bufferMap: l, influence: i, stride: u, width: f, depth: t, offset: I(1) })));
        }));
    }),
      Cv(({ object: e }) => {
        let { base: t, influences: n } = o;
        ((t.value = e.geometry.morphTargetsRelative
          ? 1
          : 1 - e.morphTargetInfluences.reduce((e, t) => e + t, 0)),
          n && ((n.array = e.morphTargetInfluences), n.update()));
      }));
  }, `void`),
  gy = class extends al {
    static get type() {
      return `LightingNode`;
    }
    constructor() {
      (super(`vec3`), (this.isLightingNode = !0));
    }
  },
  _y = class extends gy {
    static get type() {
      return `AONode`;
    }
    constructor(e = null) {
      (super(), (this.aoNode = e));
    }
    setup(e) {
      e.context.ambientOcclusion.mulAssign(this.aoNode);
    }
  },
  vy = nu(
    class extends Sp {
      static get type() {
        return `LightingContextNode`;
      }
      constructor(e, t = null, n = [], r = null, i = null) {
        (super(e),
          (this.lightingModel = t),
          (this.materialLightings = n),
          (this.backdropNode = r),
          (this.backdropAlphaNode = i),
          (this._value = null));
      }
      getContext() {
        let { materialLightings: e, backdropNode: t, backdropAlphaNode: n } = this,
          r = {
            directDiffuse: R().toVar(`directDiffuse`),
            directSpecular: R().toVar(`directSpecular`),
            indirectDiffuse: R().toVar(`indirectDiffuse`),
            indirectSpecular: R().toVar(`indirectSpecular`),
          };
        return {
          radiance: R().toVar(`radiance`),
          irradiance: R().toVar(`irradiance`),
          iblIrradiance: R().toVar(`iblIrradiance`),
          ambientOcclusion: F(1).toVar(`ambientOcclusion`),
          reflectedLight: r,
          materialLightings: e,
          backdrop: t,
          backdropAlpha: n,
        };
      }
      setup(e) {
        return (
          (this.value = this._value ||= this.getContext()),
          (this.value.lightingModel = this.lightingModel || e.context.lightingModel),
          super.setup(e)
        );
      }
    },
  ),
  yy = class extends gy {
    static get type() {
      return `IrradianceNode`;
    }
    constructor(e) {
      (super(), (this.node = e));
    }
    setup(e) {
      e.context.irradiance.addAssign(this.node);
    }
  },
  by = new on(),
  xy = class extends Km {
    static get type() {
      return `ViewportTextureNode`;
    }
    constructor(e = uh, t = null, n = null) {
      let r = null;
      (n === null ? ((r = new Va()), (r.minFilter = m), (n = r)) : (r = n),
        super(n, e, t),
        (this.generateMipmaps = !1),
        (this.defaultFramebuffer = r),
        (this.isOutputTextureNode = !0),
        (this.updateBeforeType = Xc.RENDER),
        (this._cacheTextures = new WeakMap()));
    }
    getTextureForReference(e = null) {
      let t, n;
      if (
        (this.referenceNode
          ? ((t = this.referenceNode.defaultFramebuffer), (n = this.referenceNode._cacheTextures))
          : ((t = this.defaultFramebuffer), (n = this._cacheTextures)),
        e === null)
      )
        return t;
      if (n.has(e) === !1) {
        let r = t.clone();
        n.set(e, r);
      }
      return n.get(e);
    }
    updateReference(e) {
      let t = e.renderer,
        n = t.getRenderTarget(),
        r = t.getCanvasTarget(),
        i = n || r;
      return ((this.value = this.getTextureForReference(i)), this.value);
    }
    updateBefore(e) {
      let t = e.renderer,
        n = t.getRenderTarget(),
        r = t.getCanvasTarget(),
        i = n || r;
      i === null
        ? t.getDrawingBufferSize(by)
        : i.getDrawingBufferSize
          ? i.getDrawingBufferSize(by)
          : by.set(i.width, i.height);
      let a = this.getTextureForReference(i);
      (a.image.width !== by.width || a.image.height !== by.height) &&
        ((a.image.width = by.width), (a.image.height = by.height), (a.needsUpdate = !0));
      let o = a.generateMipmaps;
      ((a.generateMipmaps = this.generateMipmaps), t.copyFramebufferToTexture(a), (a.generateMipmaps = o));
    }
    clone() {
      let e = new this.constructor(this.uvNode, this.levelNode, this.value);
      return ((e.generateMipmaps = this.generateMipmaps), e);
    }
  },
  Sy = nu(xy).setParameterLength(0, 3),
  Cy = nu(xy, null, null, { generateMipmaps: !0 }).setParameterLength(0, 3),
  wy = Cy(),
  Ty = (e = uh, t = null) => wy.sample(e, t),
  Ey = null,
  Dy = nu(
    class extends xy {
      static get type() {
        return `ViewportDepthTextureNode`;
      }
      constructor(e = uh, t = null, n = null) {
        (n === null && (Ey === null && (Ey = new Ka()), (n = Ey)), super(e, t, n));
      }
    },
  ).setParameterLength(0, 3),
  Oy = class e extends al {
    static get type() {
      return `ViewportDepthNode`;
    }
    constructor(e, t = null) {
      (super(`float`), (this.scope = e), (this.valueNode = t), (this.isViewportDepthNode = !0));
    }
    generate(t) {
      let { scope: n } = this;
      return n === e.DEPTH_BASE ? t.getFragDepth() : super.generate(t);
    }
    setup({ camera: t }) {
      let { scope: n } = this,
        r = this.valueNode,
        i = null;
      return (
        n === e.DEPTH_BASE
          ? r !== null && (i = Ly().assign(r))
          : n === e.DEPTH
            ? (i = t.isPerspectiveCamera ? My(hg.z, Mh, Nh) : ky(hg.z, Mh, Nh))
            : n === e.LINEAR_DEPTH &&
              (i = r === null ? ky(hg.z, Mh, Nh) : t.isPerspectiveCamera ? ky(Py(r, Mh, Nh), Mh, Nh) : r),
        i
      );
    }
  };
((Oy.DEPTH_BASE = `depthBase`), (Oy.DEPTH = `depth`), (Oy.LINEAR_DEPTH = `linearDepth`));
var ky = (e, t, n) => e.add(t).div(t.sub(n)),
  Ay = (e, t, n) => e.add(n).div(n.sub(t)),
  jy = P(([e, t, n], r) =>
    r.renderer.reversedDepthBuffer === !0 ? n.sub(t).mul(e).sub(n) : t.sub(n).mul(e).sub(t),
  ),
  My = (e, t, n) => t.add(e).mul(n).div(n.sub(t).mul(e)),
  Ny = (e, t, n) => t.mul(e.add(n)).div(e.mul(t.sub(n))),
  Py = P(([e, t, n], r) =>
    r.renderer.reversedDepthBuffer === !0
      ? t.mul(n).div(t.sub(n).mul(e).sub(t))
      : t.mul(n).div(n.sub(t).mul(e).sub(n)),
  ),
  Fy = (e, t, n) => {
    t = t.max(1e-6).toVar();
    let r = pf(e.negate().div(t)),
      i = pf(n.div(t));
    return r.div(i);
  },
  Iy = (e, t, n) => {
    let r = e.mul(ff(n.div(t)));
    return F(Math.E).pow(r).mul(t).negate();
  },
  Ly = nu(Oy, Oy.DEPTH_BASE),
  Ry = ru(Oy, Oy.DEPTH),
  zy = nu(Oy, Oy.LINEAR_DEPTH).setParameterLength(0, 1),
  By = zy(Dy());
Ry.assign = (e) => Ly(e);
