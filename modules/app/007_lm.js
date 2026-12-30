// bytes 326775-373354 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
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
      let t = this.clone();
      return ((t.biasNode = Ql(e)), (t.referenceNode = this.getBase()), Ql(t));
    }
    getBase() {
      return this.referenceNode ? this.referenceNode.getBase() : this;
    }
    compare(e) {
      let t = this.clone();
      return ((t.compareNode = Ql(e)), (t.referenceNode = this.getBase()), Ql(t));
    }
    grad(e, t) {
      let n = this.clone();
      return ((n.gradNode = [Ql(e), Ql(t)]), (n.referenceNode = this.getBase()), Ql(n));
    }
    gather(e = 0) {
      let t = this.clone();
      return ((t.gatherNode = Ql(e)), (t.referenceNode = this.getBase()), Ql(t));
    }
    isSampleCompare() {
      return this.compareNode !== null || this._samplerComparison === !0;
    }
    depth(e) {
      let t = this.clone();
      return ((t.depthNode = Ql(e)), (t.referenceNode = this.getBase()), Ql(t));
    }
    offset(e) {
      let t = this.clone();
      return ((t.offsetNode = Ql(e)), (t.referenceNode = this.getBase()), Ql(t));
    }
    serialize(e) {
      (super.serialize(e),
        (e.value = this.value.toJSON(e.meta).uuid),
        (e.sampler = this.sampler),
        (e.updateMatrix = this.updateMatrix),
        (e.updateType = this.updateType));
    }
    deserialize(e) {
      (super.deserialize(e),
        (this.value = e.meta.textures[e.value]),
        (this.sampler = e.sampler),
        (this.updateMatrix = e.updateMatrix),
        (this.updateType = e.updateType));
    }
    update() {
      let e = this.value,
        t = this._matrixUniform;
      (t !== null && (t.value = e.matrix), e.matrixAutoUpdate === !0 && e.updateMatrix());
      let n = this._flipYUniform;
      n !== null &&
        (n.value =
          (e.image instanceof ImageBitmap && e.flipY === !0) ||
          e.isRenderTargetTexture === !0 ||
          e.isFramebufferTexture === !0 ||
          e.isDepthTexture === !0);
    }
    clone() {
      let e = new this.constructor(this.value, this.uvNode, this.levelNode, this.biasNode);
      return (
        (e.sampler = this.sampler),
        (e.depthNode = this.depthNode),
        (e.compareNode = this.compareNode),
        (e.gradNode = this.gradNode),
        (e.gatherNode = this.gatherNode),
        (e.offsetNode = this.offsetNode),
        e
      );
    }
  },
  qm = nu(Km).setParameterLength(1, 4).setName(`texture`),
  Jm = (e = Gm, t = null, n = null, r = null) => {
    let i;
    return (
      e && e.isTextureNode === !0
        ? ((i = Ql(e.clone())),
          (i.referenceNode = e.getBase()),
          t !== null && (i.uvNode = Ql(t)),
          n !== null && (i.levelNode = Ql(n)),
          r !== null && (i.biasNode = Ql(r)))
        : (i = qm(e, t, n, r)),
      i
    );
  },
  Ym = (e = Gm) => Jm(e),
  Xm = (...e) => Jm(...e).setSampler(!1),
  Zm = (e, t, n) => Jm(e, t).level(n),
  Qm = (e) => (e.isNode === !0 ? e : Jm(e)).convert(`sampler`),
  $m = (e) => (e.isNode === !0 ? e : Jm(e)).convert(`samplerComparison`),
  eh = class extends yd {
    static get type() {
      return `BufferNode`;
    }
    constructor(e, t, n = 0) {
      (super(e, t),
        (this.isBufferNode = !0),
        (this.bufferType = t),
        (this.bufferCount = n),
        (this.updateRanges = []));
    }
    addUpdateRange(e, t) {
      this.updateRanges.push({ start: e, count: t });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    getElementType(e) {
      return this.getNodeType(e);
    }
    getInputType() {
      return `buffer`;
    }
  },
  th = (e, t, n) => new eh(e, t, n),
  nh = class extends ol {
    static get type() {
      return `UniformArrayElementNode`;
    }
    constructor(e, t) {
      (super(e, t), (this.isArrayBufferElementNode = !0));
    }
    generate(e) {
      let t = super.generate(e),
        n = this.getNodeType(e),
        r = this.node.getPaddedType();
      return e.format(t, r, n);
    }
  },
  rh = class extends eh {
    static get type() {
      return `UniformArrayNode`;
    }
    constructor(e, t = null) {
      (super(null),
        (this.array = e),
        (this.elementType = t === null ? Hc(e[0]) : t),
        (this.paddedType = this.getPaddedType()),
        (this.updateType = Xc.RENDER),
        (this.isArrayBufferNode = !0));
    }
    generateNodeType() {
      return this.paddedType;
    }
    getElementType() {
      return this.elementType;
    }
    getPaddedType() {
      let e = this.elementType,
        t = `vec4`;
      return (
        e === `mat2`
          ? (t = `mat2`)
          : /mat/.test(e) === !0
            ? (t = `mat4`)
            : e.charAt(0) === `i`
              ? (t = `ivec4`)
              : e.charAt(0) === `u` && (t = `uvec4`),
        t
      );
    }
    update() {
      this.updateBuffer();
    }
    onUpdate(e, t) {
      return (
        (e = e.bind(this)),
        super.onUpdate((t, n) => {
          (e(t, n), this.updateBuffer());
        }, t)
      );
    }
    updateBuffer() {
      let { array: e, value: t } = this,
        n = this.elementType;
      if (n === `float` || n === `int` || n === `uint`)
        for (let n = 0; n < e.length; n++) {
          let r = n * 4;
          t[r] = e[n];
        }
      else if (n === `color`)
        for (let n = 0; n < e.length; n++) {
          let r = n * 4,
            i = e[n];
          ((t[r] = i.r), (t[r + 1] = i.g), (t[r + 2] = i.b || 0));
        }
      else if (n === `mat2`)
        for (let n = 0; n < e.length; n++) {
          let r = n * 4,
            i = e[n];
          ((t[r] = i.elements[0]),
            (t[r + 1] = i.elements[1]),
            (t[r + 2] = i.elements[2]),
            (t[r + 3] = i.elements[3]));
        }
      else if (n === `mat3`)
        for (let n = 0; n < e.length; n++) {
          let r = n * 16,
            i = e[n];
          ((t[r] = i.elements[0]),
            (t[r + 1] = i.elements[1]),
            (t[r + 2] = i.elements[2]),
            (t[r + 4] = i.elements[3]),
            (t[r + 5] = i.elements[4]),
            (t[r + 6] = i.elements[5]),
            (t[r + 8] = i.elements[6]),
            (t[r + 9] = i.elements[7]),
            (t[r + 10] = i.elements[8]),
            (t[r + 15] = 1));
        }
      else if (n === `mat4`)
        for (let n = 0; n < e.length; n++) {
          let r = n * 16,
            i = e[n];
          for (let e = 0; e < i.elements.length; e++) t[r + e] = i.elements[e];
        }
      else
        for (let n = 0; n < e.length; n++) {
          let r = n * 4,
            i = e[n];
          ((t[r] = i.x), (t[r + 1] = i.y), (t[r + 2] = i.z || 0), (t[r + 3] = i.w || 0));
        }
    }
    setup(e) {
      let t = this.array.length,
        n = this.elementType,
        r = Float32Array,
        i = this.paddedType,
        a = e.getTypeLength(i);
      return (
        n.charAt(0) === `i` && (r = Int32Array),
        n.charAt(0) === `u` && (r = Uint32Array),
        (this.value = new r(t * a)),
        (this.bufferCount = t),
        (this.bufferType = i),
        this.updateBuffer(),
        super.setup(e)
      );
    }
    element(e) {
      return new nh(this, Ql(e));
    }
  },
  ih = (e, t) => new rh(e, t),
  ah = nu(
    class extends al {
      constructor(e) {
        (super(`float`), (this.name = e), (this.isBuiltinNode = !0));
      }
      generate() {
        return this.name;
      }
    },
  ).setParameterLength(1),
  oh,
  sh,
  ch = class e extends al {
    static get type() {
      return `ScreenNode`;
    }
    constructor(e) {
      (super(), (this.scope = e), (this.isViewportNode = !0));
    }
    generateNodeType() {
      return this.scope === e.VIEWPORT ? `vec4` : `vec2`;
    }
    update({ renderer: t }) {
      let n = t.getRenderTarget();
      this.scope === e.VIEWPORT
        ? n === null
          ? (t.getViewport(sh), sh.multiplyScalar(t.getPixelRatio()))
          : sh.copy(n.viewport)
        : n === null
          ? t.getDrawingBufferSize(oh)
          : ((oh.width = n.width), (oh.height = n.height));
    }
    setup() {
      let t = this.scope,
        n = null;
      n =
        t === e.SIZE
          ? bd((oh ||= new on())).setGroup(_d)
          : t === e.VIEWPORT
            ? bd((sh ||= new En())).setGroup(_d)
            : hu(fh.div(dh));
      let r = Xc.NONE;
      return (
        (this.scope === e.SIZE || this.scope === e.VIEWPORT) && (r = Xc.RENDER),
        (this.updateType = r),
        n
      );
    }
    generate(t) {
      if (this.scope === e.COORDINATE) {
        let e = t.getFragCoord();
        if (t.isFlipY()) {
          let n = t.getNodeProperties(dh).outputNode.build(t);
          e = `${t.getType(`vec2`)}( ${e}.x, ${n}.y - ${e}.y )`;
        }
        return e;
      }
      return super.generate(t);
    }
  };
((ch.COORDINATE = `coordinate`), (ch.VIEWPORT = `viewport`), (ch.SIZE = `size`), (ch.UV = `uv`));
var lh = bd(1)
    .setGroup(_d)
    .onRenderUpdate(({ renderer: e }) => e.getPixelRatio()),
  uh = ru(ch, ch.UV),
  dh = ru(ch, ch.SIZE),
  fh = ru(ch, ch.COORDINATE),
  ph = ru(ch, ch.VIEWPORT),
  mh = ph.zw,
  hh = fh.sub(ph.xy),
  gh = hh.div(mh),
  _h = null,
  vh = null,
  yh = null,
  bh = null,
  xh = null,
  Sh = null,
  Ch = null,
  wh = null,
  Th = null,
  Eh = null,
  Dh = null,
  Oh = null,
  kh = null,
  Ah = null,
  jh = bd(0, `uint`).setName(`u_cameraIndex`).setGroup(hd(`cameraIndex`)).toVarying(`v_cameraIndex`),
  Mh = bd(`float`)
    .setName(`cameraNear`)
    .setGroup(_d)
    .onRenderUpdate(({ camera: e }) => e.near),
  Nh = bd(`float`)
    .setName(`cameraFar`)
    .setGroup(_d)
    .onRenderUpdate(({ camera: e }) => e.far),
  Ph = P(({ camera: e }) => {
    let t;
    if (e.isArrayCamera && e.cameras.length > 0) {
      let n = [];
      for (let t of e.cameras) n.push(t.projectionMatrix);
      (vh === null ? (vh = ih(n).setGroup(_d).setName(`cameraProjectionMatrices`)) : (vh.array = n),
        (t = vh.element(e.isMultiViewCamera ? ah(`gl_ViewID_OVR`) : jh)));
    } else
      (_h === null &&
        (_h = bd(e.projectionMatrix)
          .setName(`cameraProjectionMatrix`)
          .setGroup(_d)
          .onRenderUpdate(({ camera: e }) => e.projectionMatrix)),
        (t = _h));
    return t;
  }).once()(),
  Fh = P(({ camera: e }) => {
    let t;
    if (e.isArrayCamera && e.cameras.length > 0) {
      let n = [];
      for (let t of e.cameras) n.push(t.projectionMatrixInverse);
      (bh === null ? (bh = ih(n).setGroup(_d).setName(`cameraProjectionMatricesInverse`)) : (bh.array = n),
        (t = bh.element(e.isMultiViewCamera ? ah(`gl_ViewID_OVR`) : jh)));
    } else
      (yh === null &&
        (yh = bd(e.projectionMatrixInverse)
          .setName(`cameraProjectionMatrixInverse`)
          .setGroup(_d)
          .onRenderUpdate(({ camera: e }) => e.projectionMatrixInverse)),
        (t = yh));
    return t;
  }).once()(),
  Ih = P(({ camera: e }) => {
    let t;
    if (e.isArrayCamera && e.cameras.length > 0) {
      let n = [];
      for (let t of e.cameras) n.push(t.matrixWorldInverse);
      (Sh === null ? (Sh = ih(n).setGroup(_d).setName(`cameraViewMatrices`)) : (Sh.array = n),
        (t = Sh.element(e.isMultiViewCamera ? ah(`gl_ViewID_OVR`) : jh)));
    } else
      (xh === null &&
        (xh = bd(e.matrixWorldInverse)
          .setName(`cameraViewMatrix`)
          .setGroup(_d)
          .onRenderUpdate(({ camera: e }) => e.matrixWorldInverse)),
        (t = xh));
    return t;
  }).once()(),
  Lh = P(({ camera: e }) => {
    let t;
    if (e.isArrayCamera && e.cameras.length > 0) {
      let n = [];
      for (let t of e.cameras) n.push(t.matrixWorld);
      (wh === null ? (wh = ih(n).setGroup(_d).setName(`cameraWorldMatrices`)) : (wh.array = n),
        (t = wh.element(e.isMultiViewCamera ? ah(`gl_ViewID_OVR`) : jh)));
    } else
      (Ch === null &&
        (Ch = bd(e.matrixWorld)
          .setName(`cameraWorldMatrix`)
          .setGroup(_d)
          .onRenderUpdate(({ camera: e }) => e.matrixWorld)),
        (t = Ch));
    return t;
  }).once()(),
  Rh = P(({ camera: e }) => {
    let t;
    if (e.isArrayCamera && e.cameras.length > 0) {
      let n = [];
      for (let t of e.cameras) n.push(t.normalMatrix);
      (Eh === null ? (Eh = ih(n).setGroup(_d).setName(`cameraNormalMatrices`)) : (Eh.array = n),
        (t = Eh.element(e.isMultiViewCamera ? ah(`gl_ViewID_OVR`) : jh)));
    } else
      (Th === null &&
        (Th = bd(e.normalMatrix)
          .setName(`cameraNormalMatrix`)
          .setGroup(_d)
          .onRenderUpdate(({ camera: e }) => e.normalMatrix)),
        (t = Th));
    return t;
  }).once()(),
  zh = P(({ camera: e }) => {
    let t;
    if (e.isArrayCamera && e.cameras.length > 0) {
      let n = [];
      for (let t = 0, r = e.cameras.length; t < r; t++) n.push(new N());
      (Oh === null
        ? (Oh = ih(n)
            .setGroup(_d)
            .setName(`cameraPositions`)
            .onRenderUpdate(({ camera: e }, t) => {
              let n = e.cameras,
                r = t.array;
              for (let e = 0, t = n.length; e < t; e++) r[e].setFromMatrixPosition(n[e].matrixWorld);
            }))
        : (Oh.array = n),
        (t = Oh.element(e.isMultiViewCamera ? ah(`gl_ViewID_OVR`) : jh)));
    } else
      (Dh === null &&
        (Dh = bd(new N())
          .setName(`cameraPosition`)
          .setGroup(_d)
          .onRenderUpdate(({ camera: e }, t) => t.value.setFromMatrixPosition(e.matrixWorld))),
        (t = Dh));
    return t;
  }).once()(),
  Bh = P(({ camera: e }) => {
    let t;
    if (e.isArrayCamera && e.cameras.length > 0) {
      let n = [];
      for (let t of e.cameras) n.push(t.viewport);
      (Ah === null ? (Ah = ih(n, `vec4`).setGroup(_d).setName(`cameraViewports`)) : (Ah.array = n),
        (t = Ah.element(jh)));
    } else (kh === null && (kh = Su(0, 0, dh.x, dh.y).toConst(`cameraViewport`)), (t = kh));
    return t;
  }).once()(),
  Vh = new ai(),
  Hh = class e extends al {
    static get type() {
      return `Object3DNode`;
    }
    constructor(e, t = null) {
      (super(),
        (this.scope = e),
        (this.object3d = t),
        (this.updateType = Xc.OBJECT),
        (this.uniformNode = new yd(null)));
    }
    generateNodeType() {
      let t = this.scope;
      if (t === e.WORLD_MATRIX) return `mat4`;
      if (t === e.POSITION || t === e.VIEW_POSITION || t === e.DIRECTION || t === e.SCALE) return `vec3`;
      if (t === e.RADIUS) return `float`;
    }
    update(t) {
      let n = this.object3d,
        r = this.uniformNode,
        i = this.scope;
      if (i === e.WORLD_MATRIX) r.value = n.matrixWorld;
      else if (i === e.POSITION)
        ((r.value = r.value || new N()), r.value.setFromMatrixPosition(n.matrixWorld));
      else if (i === e.SCALE) ((r.value = r.value || new N()), r.value.setFromMatrixScale(n.matrixWorld));
      else if (i === e.DIRECTION) ((r.value = r.value || new N()), n.getWorldDirection(r.value));
      else if (i === e.VIEW_POSITION) {
        let e = t.camera;
        ((r.value = r.value || new N()),
          r.value.setFromMatrixPosition(n.matrixWorld),
          r.value.applyMatrix4(e.matrixWorldInverse));
      } else if (i === e.RADIUS) {
        let e = t.object.geometry;
        (e.boundingSphere === null && e.computeBoundingSphere(),
          Vh.copy(e.boundingSphere).applyMatrix4(n.matrixWorld),
          (r.value = Vh.radius));
      }
    }
    generate(t) {
      let n = this.scope;
      return (
        n === e.WORLD_MATRIX
          ? (this.uniformNode.nodeType = `mat4`)
          : n === e.POSITION || n === e.VIEW_POSITION || n === e.DIRECTION || n === e.SCALE
            ? (this.uniformNode.nodeType = `vec3`)
            : n === e.RADIUS && (this.uniformNode.nodeType = `float`),
        this.uniformNode.build(t)
      );
    }
    serialize(e) {
      (super.serialize(e), (e.scope = this.scope));
    }
    deserialize(e) {
      (super.deserialize(e), (this.scope = e.scope));
    }
  };
((Hh.WORLD_MATRIX = `worldMatrix`),
  (Hh.POSITION = `position`),
  (Hh.SCALE = `scale`),
  (Hh.VIEW_POSITION = `viewPosition`),
  (Hh.DIRECTION = `direction`),
  (Hh.RADIUS = `radius`));
var Uh = nu(Hh, Hh.DIRECTION).setParameterLength(1),
  Wh = nu(Hh, Hh.WORLD_MATRIX).setParameterLength(1),
  Gh = nu(Hh, Hh.POSITION).setParameterLength(1),
  Kh = nu(Hh, Hh.SCALE).setParameterLength(1),
  qh = nu(Hh, Hh.VIEW_POSITION).setParameterLength(1),
  Jh = nu(Hh, Hh.RADIUS).setParameterLength(1),
  Yh = new An(),
  Xh = class extends Hh {
    static get type() {
      return `ModelNode`;
    }
    constructor(e) {
      super(e);
    }
    update(e) {
      ((this.object3d = e.object), super.update(e));
    }
  },
  Zh = ru(Xh, Xh.DIRECTION),
  Qh = ru(Xh, Xh.WORLD_MATRIX),
  $h = ru(Xh, Xh.POSITION),
  eg = ru(Xh, Xh.SCALE),
  tg = ru(Xh, Xh.VIEW_POSITION),
  ng = ru(Xh, Xh.RADIUS),
  rg = bd(new un()).onObjectUpdate(({ object: e }, t) => t.value.getNormalMatrix(e.matrixWorld)),
  ig = bd(new An()).onObjectUpdate(({ object: e }, t) => t.value.copy(e.matrixWorld).invert()),
  ag = P((e) => e.context.modelViewMatrix || og)
    .once()()
    .toVar(`modelViewMatrix`),
  og = Ih.mul(Qh),
  sg = P((e) => {
    e.context.isHighPrecisionModelViewMatrix = !0;
    let t = e.camera,
      n;
    if (t.isArrayCamera && t.cameras.length > 0) {
      let e = [];
      for (let n = 0; n < t.cameras.length; n++) e.push(new An());
      n = ih(e)
        .onObjectUpdate(({ object: e, camera: t }, n) => {
          let r = t.cameras,
            i = n.array;
          for (let t = 0, n = r.length; t < n; t++)
            i[t].multiplyMatrices(r[t].matrixWorldInverse, e.matrixWorld);
        })
        .element(t.isMultiViewCamera ? ah(`gl_ViewID_OVR`) : jh);
    } else
      n = bd(`mat4`).onObjectUpdate(({ object: e, camera: t }) =>
        e.modelViewMatrix.multiplyMatrices(t.matrixWorldInverse, e.matrixWorld),
      );
    return n;
  })
    .once()()
    .toVar(`highpModelViewMatrix`),
  cg = P((e) => {
    let t = e.context.isHighPrecisionModelViewMatrix,
      n = e.camera,
      r;
    if (n.isArrayCamera && n.cameras.length > 0) {
      let e = [];
      for (let t = 0; t < n.cameras.length; t++) e.push(new un());
      r = ih(e)
        .onObjectUpdate(({ object: e, camera: t }, n) => {
          let r = t.cameras,
            i = n.array;
          for (let t = 0, n = r.length; t < n; t++)
            (Yh.multiplyMatrices(r[t].matrixWorldInverse, e.matrixWorld), i[t].getNormalMatrix(Yh));
        })
        .element(n.isMultiViewCamera ? ah(`gl_ViewID_OVR`) : jh);
    } else
      r = bd(`mat3`).onObjectUpdate(
        ({ object: e, camera: n }) => (
          t !== !0 && e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse, e.matrixWorld),
          e.normalMatrix.getNormalMatrix(e.modelViewMatrix)
        ),
      );
    return r;
  })
    .once()()
    .toVar(`highpModelNormalViewMatrix`),
  lg = P((e) =>
    e.shaderStage === `fragment`
      ? e.context.clipSpace.toVarying(`v_clipSpace`)
      : (Ot("TSL: `clipSpace` is only available in fragment stage."), Su()),
  ).once()(),
  ug = Bm(`position`, `vec3`),
  dg = ug.toVarying(`positionLocal`),
  fg = ug.toVarying(`positionPrevious`),
  pg = P((e) => Qh.mul(dg).xyz.toVarying(e.getSubBuildProperty(`v_positionWorld`)), `vec3`).once([
    `POSITION`,
  ])(),
  mg = P(
    () =>
      dg
        .transformDirection(Qh)
        .toVarying(`v_positionWorldDirection`)
        .normalize()
        .toVar(`positionWorldDirection`),
    `vec3`,
  ).once([`POSITION`])(),
  hg = P((e) => {
    if (e.shaderStage === `fragment` && e.material.vertexNode) {
      let e = Fh.mul(lg);
      return e.xyz.div(e.w).toVar(`positionView`);
    }
    return e.context.setupPositionView().toVarying(`v_positionView`);
  }, `vec3`).once([`POSITION`, `VERTEX`])(),
  gg = P((e) => {
    let t;
    return (
      (t = e.camera.isOrthographicCamera
        ? R(0, 0, 1)
        : hg.negate().toVarying(`v_positionViewDirection`).normalize()),
      t.toVar(`positionViewDirection`)
    );
  }, `vec3`).once([`POSITION`])(),
  _g = ru(
    class extends al {
      static get type() {
        return `FrontFacingNode`;
      }
      constructor() {
        (super(`bool`), (this.isFrontFacingNode = !0));
      }
      generate(e) {
        if (e.shaderStage !== `fragment`) return `true`;
        let { material: t } = e;
        return t.side === 1 ? `false` : e.getFrontFacing();
      }
    },
  ),
  vg = F(_g).mul(2).sub(1),
  yg = P(([e], { material: t }) => {
    let n = t.side;
    return (n === 1 ? (e = e.mul(-1)) : n === 2 && (e = e.mul(vg)), e);
  }),
  bg = (e) => (Ot(`TSL: "directionToFaceDirection()" has been renamed to "negateOnBackSide()".`), yg(e)),
  xg = Bm(`normal`, `vec3`),
  Sg = P(
    (e) =>
      e.geometry.hasAttribute(`normal`) === !1
        ? (Et(`TSL: Vertex attribute "normal" not found on geometry.`), R(0, 1, 0))
        : xg,
    `vec3`,
  )
    .once()()
    .toVar(`normalLocal`),
  Cg = hg.dFdx().cross(hg.dFdy()).normalize().toVar(`normalFlat`),
  wg = P((e) => {
    let t;
    return ((t = e.isFlatShading() ? Cg : Ag(Sg).toVarying(`v_normalViewGeometry`).normalize()), t);
  }, `vec3`)
    .once()()
    .toVar(`normalViewGeometry`),
  Tg = P((e) => {
    let t = wg.transformNormalByInverseViewMatrix(Ih);
    return (
      e.isFlatShading() !== !0 && (t = t.toVarying(`v_normalWorldGeometry`)),
      t.normalize().toVar(`normalWorldGeometry`)
    );
  }, `vec3`).once()(),
  Eg = P((e) => {
    let t;
    return (
      e.subBuildFn === `NORMAL` || e.subBuildFn === `VERTEX`
        ? ((t = wg), e.isFlatShading() !== !0 && (t = yg(t)))
        : (t = e.context.setupNormal().context({ getUV: null, getTextureLevel: null })),
      t
    );
  }, `vec3`)
    .once([`NORMAL`, `VERTEX`])()
    .toVar(`normalView`),
  Dg = Eg.transformNormalByInverseViewMatrix(Ih).toVar(`normalWorld`),
  Og = P(({ subBuildFn: e, context: t }) => {
    let n;
    return (
      (n =
        e === `NORMAL` || e === `VERTEX`
          ? Eg
          : t.setupClearcoatNormal().context({ getUV: null, getTextureLevel: null })),
      n
    );
  }, `vec3`)
    .once([`NORMAL`, `VERTEX`])()
    .toVar(`clearcoatNormalView`),
  kg = P(([e, t = Qh]) => Du(t).inverse().transpose().mul(e).normalize());
bl(`transformNormal`, kg);
var Ag = P(([e], t) => {
    let n = t.context.modelNormalViewMatrix;
    return n ? e.transformNormalByViewMatrix(n) : rg.mul(e).transformNormalByViewMatrix(Ih);
  }),
  jg = P(() => (Et(`TSL: "transformedNormalView" is deprecated. Use "normalView" instead.`), Eg)).once([
    `NORMAL`,
    `VERTEX`,
  ])(),
  Mg = P(() => (Et(`TSL: "transformedNormalWorld" is deprecated. Use "normalWorld" instead.`), Dg)).once([
    `NORMAL`,
    `VERTEX`,
  ])(),
  Ng = P(
    () => (Et(`TSL: "transformedClearcoatNormalView" is deprecated. Use "clearcoatNormalView" instead.`), Og),
  ).once([`NORMAL`, `VERTEX`])(),
  Pg = new An(),
  Fg = bd(0)
    .onReference(({ material: e }) => e)
    .onObjectUpdate(({ material: e }) => e.refractionRatio),
  Ig = bd(1)
    .onReference(({ material: e }) => e)
    .onObjectUpdate(function ({ material: e, scene: t }) {
      return e.envMap ? e.envMapIntensity : t.environmentIntensity;
    }),
  Lg = bd(new An())
    .onReference(function (e) {
      return e.material;
    })
    .onObjectUpdate(function ({ material: e, scene: t }) {
      let n =
        (t.environment !== null || (t.environmentNode && t.environmentNode.isNode)) && e.envMap === null
          ? t.environmentRotation
          : e.envMapRotation;
      return (n ? Pg.makeRotationFromEuler(n).transpose() : Pg.identity(), Pg);
    }),
  Rg = gg.negate().reflect(Eg),
  zg = gg.negate().refract(Eg, Fg),
  Bg = Rg.transformDirection(Lh).toVar(`reflectVector`),
  Vg = zg.transformDirection(Lh).toVar(`refractVector`),
  Hg = new Ga(),
  Ug = nu(
    class extends Km {
      static get type() {
        return `CubeTextureNode`;
      }
      constructor(e, t = null, n = null, r = null) {
        (super(e, t, n, r), (this.isCubeTextureNode = !0));
      }
      getInputType() {
        return this.value.isDepthTexture === !0 ? `cubeDepthTexture` : `cubeTexture`;
      }
      getDefaultUV() {
        let e = this.value;
        return e.mapping === 301
          ? Bg
          : e.mapping === 302
            ? Vg
            : (Dt(`CubeTextureNode: Mapping "%s" not supported.`, e.mapping), R(0, 0, 0));
      }
      setUpdateMatrix() {}
      setupUV(e, t) {
        let n = this.value;
        return n.isDepthTexture === !0
          ? e.renderer.coordinateSystem === 2001
            ? R(t.x, t.y.negate(), t.z)
            : t
          : ((t = Lg.mul(t)),
            (e.renderer.coordinateSystem === 2001 || !n.isRenderTargetTexture) && (t = R(t.x.negate(), t.yz)),
            t);
      }
      generateUV(e, t) {
        return t.build(e, this.sampler === !0 ? `vec3` : `ivec3`);
      }
    },
  )
    .setParameterLength(1, 4)
    .setName(`cubeTexture`),
  Wg = (e = Hg, t = null, n = null, r = null) => {
    let i;
    return (
      e && e.isCubeTextureNode === !0
        ? ((i = Ql(e.clone())),
          (i.referenceNode = e),
          t !== null && (i.uvNode = Ql(t)),
          n !== null && (i.levelNode = Ql(n)),
          r !== null && (i.biasNode = Ql(r)))
        : (i = Ug(e, t, n, r)),
      i
    );
  },
  Gg = (e = Hg) => Ug(e),
  Kg = class extends al {
    static get type() {
      return `ReferenceNode`;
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
        (this.name = null),
        (this.updateType = Xc.OBJECT));
    }
    element(e) {
      return new qp(this, Ql(e));
    }
    setGroup(e) {
      return ((this.group = e), this);
    }
    setName(e) {
      return ((this.name = e), this);
    }
    label(e) {
      return (Et(`TSL: "label()" has been deprecated. Use "setName()" instead.`), this.setName(e));
    }
    setNodeType(e) {
      let t = null;
      (this.count === null
        ? Array.isArray(this.getValueFromReference())
          ? ((t = ih(null, e)), (t.updateType = Xc.OBJECT))
          : (t = e === `texture` ? Jm(null) : e === `cubeTexture` ? Wg(null) : bd(null, e))
        : (t = th(null, e, this.count)),
        this.group !== null && t.setGroup(this.group),
        this.name !== null && t.setName(this.name),
        (this.node = t));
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
  qg = (e, t, n) => new Kg(e, t, n),
  Jg = (e, t, n, r) => new Kg(e, t, r, n),
  Yg = class extends Kg {
    static get type() {
      return `MaterialReferenceNode`;
    }
    constructor(e, t, n = null) {
      (super(e, t, n), (this.material = n), (this.isMaterialReferenceNode = !0));
    }
    updateReference(e) {
      return ((this.reference = this.material === null ? e.material : this.material), this.reference);
    }
  },
  Xg = (e, t, n = null) => new Yg(e, t, n),
  Zg = Vm(),
  Qg = hg.dFdx(),
  $g = hg.dFdy(),
  e_ = Zg.dFdx(),
  t_ = Zg.dFdy(),
  n_ = Eg,
  r_ = $g.cross(n_),
  i_ = n_.cross(Qg),
  a_ = r_.mul(e_.x).add(i_.mul(t_.x)),
  o_ = r_.mul(e_.y).add(i_.mul(t_.y)),
  s_ = a_.dot(a_).max(o_.dot(o_)),
  c_ = s_.equal(0).select(0, s_.inverseSqrt()),
  l_ = a_.mul(c_).toVar(`tangentViewFrame`),
  u_ = o_.mul(c_).toVar(`bitangentViewFrame`),
  d_ = Bm(`tangent`, `vec4`),
  f_ = d_.xyz.toVar(`tangentLocal`),
  p_ = P((e) => {
    let t;
    return (
      (t =
        e.subBuildFn === `VERTEX` || e.geometry.hasAttribute(`tangent`)
          ? ag.mul(Su(f_, 0)).xyz.toVarying(`v_tangentView`).normalize()
          : l_),
      e.isFlatShading() !== !0 && (t = yg(t)),
      t
    );
  }, `vec3`)
    .once([`NORMAL`, `VERTEX`])()
    .toVar(`tangentView`),
  m_ = p_.transformDirection(Lh).toVarying(`v_tangentWorld`).normalize().toVar(`tangentWorld`),
  h_ = P(([e, t], n) => {
    let r = e.mul(d_.w).xyz;
    return (n.subBuildFn === `NORMAL` && n.isFlatShading() !== !0 && (r = r.toVarying(t)), r);
  }).once([`NORMAL`]),
  g_ = h_(xg.cross(d_), `v_bitangentGeometry`).normalize().toVar(`bitangentGeometry`),
  __ = h_(Sg.cross(f_), `v_bitangentLocal`).normalize().toVar(`bitangentLocal`),
  v_ = P((e) => {
    let t;
    return (
      (t =
        e.subBuildFn === `VERTEX` || e.geometry.hasAttribute(`tangent`)
          ? h_(Eg.cross(p_), `v_bitangentView`).normalize()
          : u_),
      e.isFlatShading() !== !0 && (t = yg(t)),
      t
    );
  }, `vec3`)
    .once([`NORMAL`, `VERTEX`])()
    .toVar(`bitangentView`),
  y_ = h_(Dg.cross(m_), `v_bitangentWorld`).normalize().toVar(`bitangentWorld`),
  b_ = Du(p_, v_, Eg).toVar(`TBNViewMatrix`),
  x_ = gg.mul(b_),
  S_ = (e, t) => e.sub(x_.mul(t)),
  C_ = P(() => {
    let e = Xu.cross(gg);
    return (
      (e = e.cross(Xu).normalize()),
      (e = lp(e, Eg, Ju.mul(Ru.oneMinus()).oneMinus().pow2().pow2()).normalize()),
      e
    );
  }).once()(),
  w_ = (e) => Ql(e).mul(0.5).add(0.5),
  T_ = (e) => Ql(e).mul(2).sub(1),
  E_ = (e) => R(e, mf(dp(F(1).sub(Qf(e, e))))),
  D_ = (e) => (Ot(`TSL: "directionToColor()" has been renamed to "packNormalToRGB()".`), w_(e)),
  O_ = (e) => (Ot(`TSL: "colorToDirection()" has been renamed to "unpackRGBToNormal()".`), T_(e)),
  k_ = nu(
    class extends cl {
      static get type() {
        return `NormalMapNode`;
      }
      constructor(e, t = null) {
        (super(`vec3`),
          (this.node = e),
          (this.scaleNode = t),
          (this.normalMapType = 0),
          (this.unpackNormalMode = ``));
      }
      setup(e) {
        let { normalMapType: t, scaleNode: n, unpackNormalMode: r } = this,
          i = this.node.mul(2).sub(1);
        if (
          (t === 0
            ? r === `rg`
              ? (i = E_(i.xy))
              : r === `ga`
                ? (i = E_(i.yw))
                : r !== `` && Dt(`THREE.NodeMaterial: Unexpected unpack normal mode: ${r}`)
            : r !== `` &&
              Dt(
                `THREE.NodeMaterial: Normal map type '${t}' is not compatible with unpack normal mode '${r}'`,
              ),
          n !== null)
        ) {
          let t = n;
          (e.isFlatShading() === !0 && (t = yg(t)), (i = R(i.xy.mul(t), i.z)));
        }
        let a = null;
        return (
          t === 1
            ? (a = Ag(i))
            : t === 0
              ? (a = b_.mul(i).normalize())
              : (Dt(`NodeMaterial: Unsupported normal map type: ${t}`), (a = Eg)),
          a
        );
      }
    },
  ).setParameterLength(1, 2),
  A_ = P(({ textureNode: e, bumpScale: t }) => {
    let n = (t) => e.isolate().context({ getUV: (e) => t(e.uvNode || Vm()), forceUVContext: !0 }),
      r = F(n((e) => e));
    return hu(F(n((e) => e.add(e.dFdx()))).sub(r), F(n((e) => e.add(e.dFdy()))).sub(r)).mul(t);
  }),
  j_ = P((e) => {
    let { surf_pos: t, surf_norm: n, dHdxy: r } = e,
      i = t.dFdx().normalize(),
      a = t.dFdy().normalize(),
      o = n,
      s = a.cross(o),
      c = o.cross(i),
      l = i.dot(s).mul(vg),
      u = l.sign().mul(r.x.mul(s).add(r.y.mul(c)));
    return l.abs().mul(n).sub(u).normalize();
  }),
  M_ = nu(
    class extends cl {
      static get type() {
        return `BumpMapNode`;
      }
      constructor(e, t = null) {
        (super(`vec3`), (this.textureNode = e), (this.scaleNode = t));
      }
      setup(e) {
        if (e.material.wireframe === !0) return Eg;
        let t = this.scaleNode === null ? 1 : this.scaleNode;
        return j_({
          surf_pos: hg,
          surf_norm: Eg,
          dHdxy: A_({ textureNode: this.textureNode, bumpScale: t }),
        });
      }
    },
  ).setParameterLength(1, 2),
  N_ = new Map(),
  P_ = class e extends al {
    static get type() {
      return `MaterialNode`;
    }
    constructor(e) {
      (super(), (this.scope = e));
    }
    getCache(e, t) {
      let n = N_.get(e);
      return (n === void 0 && ((n = Xg(e, t)), N_.set(e, n)), n);
    }
    getFloat(e) {
      return this.getCache(e, `float`);
    }
    getColor(e) {
      return this.getCache(e, `color`);
    }
    getTexture(e) {
      return this.getCache(e === `map` ? `map` : e + `Map`, `texture`);
    }
    setup(t) {
      let n = t.context.material,
        r = this.scope,
        i = null;
      if (r === e.COLOR) {
        let e = n.color === void 0 ? R() : this.getColor(r);
        i = n.map && n.map.isTexture === !0 ? e.mul(this.getTexture(`map`)) : e;
      } else if (r === e.OPACITY) {
        let e = this.getFloat(r);
        i = n.alphaMap && n.alphaMap.isTexture === !0 ? e.mul(this.getTexture(`alpha`)) : e;
      } else if (r === e.SPECULAR_STRENGTH)
        i = n.specularMap && n.specularMap.isTexture === !0 ? this.getTexture(`specular`).r : F(1);
      else if (r === e.SPECULAR_INTENSITY) {
        let e = this.getFloat(r);
        i =
          n.specularIntensityMap && n.specularIntensityMap.isTexture === !0 ? e.mul(this.getTexture(r).a) : e;
      } else if (r === e.SPECULAR_COLOR) {
        let e = this.getColor(r);
        i = n.specularColorMap && n.specularColorMap.isTexture === !0 ? e.mul(this.getTexture(r).rgb) : e;
      } else if (r === e.ROUGHNESS) {
        let e = this.getFloat(r);
        i = n.roughnessMap && n.roughnessMap.isTexture === !0 ? e.mul(this.getTexture(r).g) : e;
      } else if (r === e.METALNESS) {
        let e = this.getFloat(r);
        i = n.metalnessMap && n.metalnessMap.isTexture === !0 ? e.mul(this.getTexture(r).b) : e;
      } else if (r === e.EMISSIVE) {
        let e = this.getFloat(`emissiveIntensity`),
          t = this.getColor(r).mul(e);
        i = n.emissiveMap && n.emissiveMap.isTexture === !0 ? t.mul(this.getTexture(r)) : t;
      } else if (r === e.NORMAL)
        n.normalMap
          ? ((i = k_(this.getTexture(`normal`), this.getCache(`normalScale`, `vec2`))),
            (i.normalMapType = n.normalMapType),
            (n.normalMap.format == 1030 || n.normalMap.format == 36285 || n.normalMap.format == 37490) &&
              (i.unpackNormalMode = `rg`))
          : (i = n.bumpMap ? M_(this.getTexture(`bump`).r, this.getFloat(`bumpScale`)) : Eg);
      else if (r === e.CLEARCOAT) {
        let e = this.getFloat(r);
        i = n.clearcoatMap && n.clearcoatMap.isTexture === !0 ? e.mul(this.getTexture(r).r) : e;
      } else if (r === e.CLEARCOAT_ROUGHNESS) {
        let e = this.getFloat(r);
        i =
          n.clearcoatRoughnessMap && n.clearcoatRoughnessMap.isTexture === !0
            ? e.mul(this.getTexture(r).r)
            : e;
      } else if (r === e.CLEARCOAT_NORMAL)
        i = n.clearcoatNormalMap ? k_(this.getTexture(r), this.getCache(r + `Scale`, `vec2`)) : Eg;
      else if (r === e.SHEEN) {
        let e = this.getColor(`sheenColor`).mul(this.getFloat(`sheen`));
        i =
          n.sheenColorMap && n.sheenColorMap.isTexture === !0 ? e.mul(this.getTexture(`sheenColor`).rgb) : e;
      } else if (r === e.SHEEN_ROUGHNESS) {
        let e = this.getFloat(r);
        ((i = n.sheenRoughnessMap && n.sheenRoughnessMap.isTexture === !0 ? e.mul(this.getTexture(r).a) : e),
          (i = i.clamp(1e-4, 1)));
      } else if (r === e.ANISOTROPY) {
        if (n.anisotropyMap && n.anisotropyMap.isTexture === !0) {
          let e = this.getTexture(r);
          i = Eu(yv.x, yv.y, yv.y.negate(), yv.x).mul(e.rg.mul(2).sub(hu(1)).normalize().mul(e.b));
        } else i = yv;
      } else if (r === e.IRIDESCENCE_THICKNESS) {
        let e = qg(`1`, `float`, n.iridescenceThicknessRange);
        if (n.iridescenceThicknessMap) {
          let t = qg(`0`, `float`, n.iridescenceThicknessRange);
          i = e.sub(t).mul(this.getTexture(r).g).add(t);
        } else i = e;
      } else if (r === e.TRANSMISSION) {
        let e = this.getFloat(r);
        i = n.transmissionMap ? e.mul(this.getTexture(r).r) : e;
      } else if (r === e.THICKNESS) {
        let e = this.getFloat(r);
        i = n.thicknessMap ? e.mul(this.getTexture(r).g) : e;
      } else if (r === e.IOR) i = this.getFloat(r);
      else if (r === e.LIGHT_MAP)
        i = n.lightMap ? this.getTexture(r).rgb.mul(this.getFloat(`lightMapIntensity`)) : R(0);
      else if (r === e.AO)
        i = n.aoMap ? this.getTexture(r).r.sub(1).mul(this.getFloat(`aoMapIntensity`)).add(1) : F(1);
      else if (r === e.LINE_DASH_OFFSET) i = n.dashOffset ? this.getFloat(r) : F(0);
      else {
        let e = this.getNodeType(t);
        i = this.getCache(r, e);
      }
      return i;
    }
  };
((P_.ALPHA_TEST = `alphaTest`),
  (P_.COLOR = `color`),
  (P_.OPACITY = `opacity`),
  (P_.SHININESS = `shininess`),
  (P_.SPECULAR = `specular`),
  (P_.SPECULAR_STRENGTH = `specularStrength`),
  (P_.SPECULAR_INTENSITY = `specularIntensity`),
  (P_.SPECULAR_COLOR = `specularColor`),
  (P_.REFLECTIVITY = `reflectivity`),
  (P_.ROUGHNESS = `roughness`),
  (P_.METALNESS = `metalness`),
  (P_.NORMAL = `normal`),
  (P_.CLEARCOAT = `clearcoat`),
  (P_.CLEARCOAT_ROUGHNESS = `clearcoatRoughness`),
  (P_.CLEARCOAT_NORMAL = `clearcoatNormal`),
  (P_.EMISSIVE = `emissive`),
  (P_.ROTATION = `rotation`),
  (P_.SHEEN = `sheen`),
  (P_.SHEEN_ROUGHNESS = `sheenRoughness`),
  (P_.ANISOTROPY = `anisotropy`),
  (P_.IRIDESCENCE = `iridescence`),
  (P_.IRIDESCENCE_IOR = `iridescenceIOR`),
  (P_.IRIDESCENCE_THICKNESS = `iridescenceThickness`),
  (P_.IOR = `ior`),
  (P_.TRANSMISSION = `transmission`),
  (P_.THICKNESS = `thickness`),
  (P_.ATTENUATION_DISTANCE = `attenuationDistance`),
  (P_.ATTENUATION_COLOR = `attenuationColor`),
  (P_.LINE_SCALE = `scale`),
  (P_.LINE_DASH_SIZE = `dashSize`),
  (P_.LINE_GAP_SIZE = `gapSize`),
  (P_.LINE_WIDTH = `linewidth`),
  (P_.LINE_DASH_OFFSET = `dashOffset`),
  (P_.POINT_SIZE = `size`),
  (P_.DISPERSION = `dispersion`),
  (P_.RETROREFLECTIVITY = `retroreflectivity`),
  (P_.LIGHT_MAP = `light`),
  (P_.AO = `ao`));
var F_ = ru(P_, P_.ALPHA_TEST),
  I_ = ru(P_, P_.COLOR),
  L_ = ru(P_, P_.SHININESS),
  R_ = ru(P_, P_.EMISSIVE),
  z_ = ru(P_, P_.OPACITY),
  B_ = ru(P_, P_.SPECULAR),
  V_ = ru(P_, P_.SPECULAR_INTENSITY),
  H_ = ru(P_, P_.SPECULAR_COLOR),
  U_ = ru(P_, P_.SPECULAR_STRENGTH),
  W_ = ru(P_, P_.REFLECTIVITY),
  G_ = ru(P_, P_.ROUGHNESS),
  K_ = ru(P_, P_.METALNESS),
  q_ = ru(P_, P_.NORMAL),
  J_ = ru(P_, P_.CLEARCOAT),
  Y_ = ru(P_, P_.CLEARCOAT_ROUGHNESS),
  X_ = ru(P_, P_.CLEARCOAT_NORMAL),
  Z_ = ru(P_, P_.ROTATION),
  Q_ = ru(P_, P_.SHEEN),
  $_ = ru(P_, P_.SHEEN_ROUGHNESS),
  ev = ru(P_, P_.ANISOTROPY),
  tv = ru(P_, P_.IRIDESCENCE),
  nv = ru(P_, P_.IRIDESCENCE_IOR),
  rv = ru(P_, P_.IRIDESCENCE_THICKNESS),
  iv = ru(P_, P_.TRANSMISSION),
  av = ru(P_, P_.THICKNESS),
  ov = ru(P_, P_.IOR),
  sv = ru(P_, P_.ATTENUATION_DISTANCE),
  cv = ru(P_, P_.ATTENUATION_COLOR),
  lv = ru(P_, P_.LINE_SCALE),
  uv = ru(P_, P_.LINE_DASH_SIZE),
  dv = ru(P_, P_.LINE_GAP_SIZE),
  fv = ru(P_, P_.LINE_WIDTH),
  pv = ru(P_, P_.LINE_DASH_OFFSET),
  mv = ru(P_, P_.POINT_SIZE),
  hv = ru(P_, P_.DISPERSION),
  gv = ru(P_, P_.RETROREFLECTIVITY),
  _v = ru(P_, P_.LIGHT_MAP),
  vv = ru(P_, P_.AO),
  yv = bd(new on())
    .onReference(function (e) {
      return e.material;
    })
    .onRenderUpdate(function ({ material: e }) {
      this.value.set(
        e.anisotropy * Math.cos(e.anisotropyRotation),
        e.anisotropy * Math.sin(e.anisotropyRotation),
      );
    }),
  bv = P((e) => e.context.setupModelViewProjection(), `vec4`)
    .once()()
    .toVarying(`v_modelViewProjection`),
  xv = class e extends al {
    static get type() {
      return `EventNode`;
    }
    constructor(t, n) {
      (super(`void`),
        (this.eventType = t),
        (this.callback = n),
        t === e.OBJECT
          ? (this.updateType = Xc.OBJECT)
          : t === e.MATERIAL
            ? (this.updateType = Xc.RENDER)
            : t === e.FRAME
              ? (this.updateType = Xc.FRAME)
              : t === e.AFTER_OBJECT
                ? (this.updateAfterType = Xc.OBJECT)
                : t === e.BEFORE_OBJECT
                  ? (this.updateBeforeType = Xc.OBJECT)
                  : t === e.BEFORE_MATERIAL
                    ? (this.updateBeforeType = Xc.RENDER)
                    : t === e.BEFORE_FRAME && (this.updateBeforeType = Xc.FRAME));
    }
    setup(t) {
      let { eventType: n, callback: r } = this;
      if (n === e.BEFORE_RENDER_PIPELINE) {
        let e = t.context.onBeforePipelineCallbacks;
        e && e.push(r);
      } else if (n === e.AFTER_RENDER_PIPELINE) {
        let e = t.context.onAfterPipelineCallbacks;
        e && e.push(r);
      }
      return super.setup(t);
    }
    update(e) {
      this.callback(e);
    }
    updateBefore(e) {
      this.callback(e);
    }
    updateAfter(e) {
      this.callback(e);
    }
  };
((xv.OBJECT = `object`),
  (xv.MATERIAL = `material`),
  (xv.FRAME = `frame`),
  (xv.AFTER_OBJECT = `afterObject`),
  (xv.BEFORE_OBJECT = `beforeObject`),
  (xv.BEFORE_MATERIAL = `beforeMaterial`),
  (xv.BEFORE_FRAME = `beforeFrame`),
  (xv.BEFORE_RENDER_PIPELINE = `beforeRenderPipeline`),
  (xv.AFTER_RENDER_PIPELINE = `afterRenderPipeline`));
var Sv = (e, t) => new xv(e, t).toStack(),
  Cv = (e) => Sv(xv.OBJECT, e),
  wv = (e) => Sv(xv.MATERIAL, e),
  Tv = (e) => Sv(xv.FRAME, e),
  Ev = (e) => Sv(xv.AFTER_OBJECT, e),
  Dv = (e) => Sv(xv.BEFORE_OBJECT, e),
  Ov = (e) => Sv(xv.BEFORE_MATERIAL, e),
  kv = (e) => Sv(xv.BEFORE_FRAME, e),
  Av = (e) => Sv(xv.BEFORE_RENDER_PIPELINE, e),
  jv = (e) => Sv(xv.AFTER_RENDER_PIPELINE, e),
  Mv = nu(
    class extends ol {
      static get type() {
        return `StorageArrayElementNode`;
      }
      constructor(e, t) {
        (super(e, t), (this.isStorageArrayElementNode = !0));
      }
      set storageBufferNode(e) {
        this.node = e;
      }
      get storageBufferNode() {
        return this.node;
      }
      getMemberType(e, t) {
        let n = this.storageBufferNode.structTypeNode;
        return n ? n.getMemberType(e, t) : `void`;
      }
      setup(e) {
        return (
          e.isAvailable(`storageBuffer`) === !1 && this.node.isPBO === !0 && e.setupPBO(this.node),
          super.setup(e)
        );
      }
      generate(e, t) {
        let n,
          r = e.isContextAssign();
        if (
          ((n =
            e.isAvailable(`storageBuffer`) === !1
              ? this.node.isPBO === !0 &&
                r !== !0 &&
                (this.node.value.isInstancedBufferAttribute || e.shaderStage !== `compute`)
                ? e.generatePBO(this)
                : this.node.build(e)
              : super.generate(e)),
          r !== !0)
        ) {
          let r = this.getNodeType(e);
          n = e.format(n, r, t);
        }
        return n;
      }
    },
  ).setParameterLength(2),
  Nv = class extends eh {
    static get type() {
      return `StorageBufferNode`;
    }
    constructor(e, t = null, n = 0) {
      let r,
        i = null;
      (t && t.isStructTypeNode
        ? ((r = `struct`),
          (i = t),
          (e.isStorageBufferAttribute || e.isStorageInstancedBufferAttribute) && (n = e.count))
        : t === null && (e.isStorageBufferAttribute || e.isStorageInstancedBufferAttribute)
          ? ((r = Lc(e.itemSize)), (n = e.count))
          : (r = t),
        super(e, r, n),
        (this.isStorageBufferNode = !0),
        (this.structTypeNode = i),
        (this.access = Qc.READ_WRITE),
        (this.isAtomic = !1),
        (this.isPBO = !1),
        (this._attribute = null),
        (this._varying = null),
        (this.global = !0),
        e.isStorageBufferAttribute !== !0 &&
          e.isStorageInstancedBufferAttribute !== !0 &&
          (e.isInstancedBufferAttribute
            ? (e.isStorageInstancedBufferAttribute = !0)
            : (e.isStorageBufferAttribute = !0)));
    }
    getHash(e) {
      let t;
      if (this.bufferCount === 0) {
        let n = e.globalCache.getData(this.value);
        (n === void 0 && ((n = { node: this }), e.globalCache.setData(this.value, n)), (t = n.node.id));
      } else t = this.id;
      return String(t);
    }
    getInputType() {
      return this.value.isIndirectStorageBufferAttribute ? `indirectStorageBuffer` : `storageBuffer`;
    }
    element(e) {
      return Mv(this, e);
    }
    setPBO(e) {
      return ((this.isPBO = e), this);
    }
    getPBO() {
      return this.isPBO;
    }
    setAccess(e) {
      return ((this.access = e), this);
    }
    toReadOnly() {
      return this.setAccess(Qc.READ_ONLY);
    }
    setAtomic(e) {
      return ((this.isAtomic = e), this);
    }
    toAtomic() {
      return this.setAtomic(!0);
    }
    getAttributeData() {
      return (
        this._attribute === null &&
          ((this._attribute = am(this.value)), (this._varying = Lp(this._attribute))),
        { attribute: this._attribute, varying: this._varying }
      );
    }
    generateNodeType(e) {
      if (this.structTypeNode !== null) return this.structTypeNode.getNodeType(e);
      if (e.isAvailable(`storageBuffer`) || e.isAvailable(`indirectStorageBuffer`))
        return super.generateNodeType(e);
      let { attribute: t } = this.getAttributeData();
      return t.getNodeType(e);
    }
    getMemberType(e, t) {
      return this.structTypeNode === null ? `void` : this.structTypeNode.getMemberType(e, t);
    }
    generate(e) {
      if (
        (this.structTypeNode !== null && this.structTypeNode.build(e),
        e.isAvailable(`storageBuffer`) || e.isAvailable(`indirectStorageBuffer`))
      )
        return super.generate(e);
      let { attribute: t, varying: n } = this.getAttributeData(),
        r = n.build(e);
      return (e.registerTransform(r, t), r);
    }
  },
  Pv = (e, t = null, n = 0) => new Nv(e, t, n),
  Fv = new WeakMap(),
  Iv = new WeakMap(),
  Lv = new WeakMap();
