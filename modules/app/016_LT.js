// bytes 513042-538997 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function LT(e, t = {}) {
  return (
    (t.toneMapping = e.toneMapping),
    (t.toneMappingExposure = e.toneMappingExposure),
    (t.outputColorSpace = e.outputColorSpace),
    (t.renderTarget = e.getRenderTarget()),
    (t.activeCubeFace = e.getActiveCubeFace()),
    (t.activeMipmapLevel = e.getActiveMipmapLevel()),
    (t.renderObjectFunction = e.getRenderObjectFunction()),
    (t.pixelRatio = e.getPixelRatio()),
    (t.mrt = e.getMRT()),
    (t.clearColor = e.getClearColor(t.clearColor || new dr())),
    (t.clearAlpha = e.getClearAlpha()),
    (t.autoClear = e.autoClear),
    (t.scissorTest = e.getScissorTest()),
    t
  );
}
function RT(e, t) {
  return (
    (t = LT(e, t)),
    e.setMRT(null),
    e.setRenderObjectFunction(null),
    e.setClearColor(0, 1),
    (e.autoClear = !0),
    t
  );
}
function zT(e, t) {
  ((e.toneMapping = t.toneMapping),
    (e.toneMappingExposure = t.toneMappingExposure),
    (e.outputColorSpace = t.outputColorSpace),
    e.setRenderTarget(t.renderTarget, t.activeCubeFace, t.activeMipmapLevel),
    e.setRenderObjectFunction(t.renderObjectFunction),
    e.setPixelRatio(t.pixelRatio),
    e.setMRT(t.mrt),
    e.setClearColor(t.clearColor, t.clearAlpha),
    (e.autoClear = t.autoClear),
    e.setScissorTest(t.scissorTest));
}
function BT(e, t = {}) {
  return (
    (t.background = e.background),
    (t.backgroundNode = e.backgroundNode),
    (t.overrideMaterial = e.overrideMaterial),
    t
  );
}
function VT(e, t) {
  return ((t = BT(e, t)), (e.background = null), (e.backgroundNode = null), (e.overrideMaterial = null), t);
}
function HT(e, t) {
  ((e.background = t.background),
    (e.backgroundNode = t.backgroundNode),
    (e.overrideMaterial = t.overrideMaterial));
}
function UT(e, t, n) {
  return ((n = RT(e, n)), (n = VT(t, n)), n);
}
function WT(e, t, n) {
  (zT(e, n), HT(t, n));
}
var GT = new on(),
  KT = class extends Km {
    static get type() {
      return `RTTNode`;
    }
    constructor(e, t = null, n = null, r = {}) {
      let { autoUpdate: i = !0, resolutionScale: a = 1 } = r,
        o = new Dn(t ?? 1, n ?? 1, { type: C, ...r });
      (super(o.texture, Vm()),
        (this.isRTTNode = !0),
        (this.node = e),
        (this.width = t),
        (this.height = n),
        (this.renderTarget = o),
        (this.textureNeedsUpdate = !0),
        (this.autoUpdate = i),
        (this._resolutionScale = a),
        (this._quadMesh = new IT(new Zy())),
        (this._rendererState = {}),
        (this.updateBeforeType = Xc.FRAME));
    }
    get autoResize() {
      return this.width === null;
    }
    setup(e) {
      return (
        (this._quadMesh.material.contextNode = Cp(e.getSharedContext())),
        (this._quadMesh.material.fragmentNode = this.node),
        (this._quadMesh.material.name = `RTT`),
        (this._quadMesh.material.needsUpdate = !0),
        super.setup(e)
      );
    }
    setSize(e, t) {
      let n = Math.floor(e * this._resolutionScale),
        r = Math.floor(t * this._resolutionScale);
      (this.renderTarget.setSize(n, r), (this.textureNeedsUpdate = !0));
    }
    setResolutionScale(e) {
      return (
        (this._resolutionScale = e),
        this.autoResize === !1 && this.setSize(this.width, this.height),
        this
      );
    }
    getResolutionScale() {
      return this._resolutionScale;
    }
    set value(e) {
      this.renderTarget &&
        e !== this.renderTarget.texture &&
        Dt(`TSL: "rtt()" does not allow overwriting the value.`);
    }
    get value() {
      return this.renderTarget ? this.renderTarget.texture : null;
    }
    updateBefore(e) {
      let { renderer: t } = e;
      if (this.textureNeedsUpdate === !1 && this.autoUpdate === !1) return;
      if (((this.textureNeedsUpdate = !1), this.autoResize === !0)) {
        let e = t.getDrawingBufferSize(GT),
          n = Math.floor(e.width * this._resolutionScale),
          r = Math.floor(e.height * this._resolutionScale);
        (n !== this.renderTarget.width || r !== this.renderTarget.height) &&
          (this.renderTarget.setSize(n, r), (this.textureNeedsUpdate = !0));
      }
      let n = `RTT`,
        r = this.name || this.node.name;
      (r && (n = r + ` [ ` + n + ` ]`),
        (this._quadMesh.name = n),
        RT(t, this._rendererState),
        t.setRenderTarget(this.renderTarget),
        this._quadMesh.render(t),
        zT(t, this._rendererState));
    }
    clone() {
      let e = new Km(this.value, this.uvNode, this.levelNode);
      return ((e.sampler = this.sampler), (e.referenceNode = this), e);
    }
    dispose() {
      (this.renderTarget.dispose(), this._quadMesh.material.dispose(), super.dispose());
    }
  },
  qT = (e, ...t) => new KT(Ql(e), ...t),
  JT = (e, ...t) => (e.isSampleNode || e.isTextureNode ? e : e.isPassNode ? e.getTextureNode() : qT(e, ...t)),
  YT = P(([e, t, n], r) => {
    let i;
    r.renderer.coordinateSystem === 2001
      ? ((e = hu(e.x, e.y.oneMinus()).mul(2).sub(1)), (i = Su(R(e, t), 1)))
      : (i = Su(R(e.x, e.y.oneMinus(), t).mul(2).sub(1), 1));
    let a = Su(n.mul(i));
    return a.xyz.div(a.w);
  }),
  XT = P(([e, t]) => {
    let n = t.mul(Su(e, 1)),
      r = n.xy.div(n.w).mul(0.5).add(0.5).toVar();
    return hu(r.x, r.y.oneMinus());
  }),
  ZT = P(([e]) => {
    let t = e.xy.div(e.w).mul(0.5).add(0.5).toVar();
    return hu(t.x, t.y.oneMinus());
  }).setLayout({
    name: `getScreenPositionFromClip`,
    type: `vec2`,
    inputs: [{ name: `clipPosition`, type: `vec4` }],
  }),
  QT = P(([e, t, n]) => {
    let r = Hm(Xm(t)),
      i = gu(e.mul(r)).toVar(),
      a = Xm(t, i).toVar(),
      o = Xm(t, i.sub(gu(2, 0))).toVar(),
      s = Xm(t, i.sub(gu(1, 0))).toVar(),
      c = Xm(t, i.add(gu(1, 0))).toVar(),
      l = Xm(t, i.add(gu(2, 0))).toVar(),
      u = Xm(t, i.add(gu(0, 2))).toVar(),
      d = Xm(t, i.add(gu(0, 1))).toVar(),
      f = Xm(t, i.sub(gu(0, 1))).toVar(),
      p = Xm(t, i.sub(gu(0, 2))).toVar(),
      m = Mf(kd(F(2).mul(s).sub(o), a)).toVar(),
      h = Mf(kd(F(2).mul(c).sub(l), a)).toVar(),
      g = Mf(kd(F(2).mul(d).sub(u), a)).toVar(),
      _ = Mf(kd(F(2).mul(f).sub(p), a)).toVar(),
      v = YT(e, a, n).toVar();
    return vf(
      $f(
        m
          .lessThan(h)
          .select(
            v.sub(YT(e.sub(hu(F(1).div(r.x), 0)), s, n)),
            v.negate().add(YT(e.add(hu(F(1).div(r.x), 0)), c, n)),
          ),
        g
          .lessThan(_)
          .select(
            v.sub(YT(e.add(hu(0, F(1).div(r.y))), d, n)),
            v.negate().add(YT(e.sub(hu(0, F(1).div(r.y))), f, n)),
          ),
      ),
    );
  }),
  $T = P(([e]) => yf(F(52.9829189).mul(yf(Qf(e, hu(0.06711056, 0.00583715)))))).setLayout({
    name: `interleavedGradientNoise`,
    type: `float`,
    inputs: [{ name: `position`, type: `vec2` }],
  }),
  eE = P(([e, t, n]) => {
    let r = F(2.399963229728653),
      i = mf(F(e).add(0.5).div(F(t))),
      a = F(e).mul(r).add(n);
    return hu(Sf(a), bf(a)).mul(i);
  }).setLayout({
    name: `vogelDiskSample`,
    type: `vec2`,
    inputs: [
      { name: `sampleIndex`, type: `int` },
      { name: `samplesCount`, type: `int` },
      { name: `phi`, type: `float` },
    ],
  }),
  tE = class extends al {
    static get type() {
      return `SampleNode`;
    }
    constructor(e, t = null) {
      (super(), (this.callback = e), (this.uvNode = t), (this.isSampleNode = !0));
    }
    setup() {
      return this.sample(Vm());
    }
    sample(e) {
      return this.callback(e);
    }
  },
  nE = (e, t = null) => new tE(e, Ql(t)),
  rE = class extends aa {
    constructor(e, t, n = Float32Array) {
      let r = ArrayBuffer.isView(e) ? e : new n(e * t);
      (super(r, t), (this.isStorageInstancedBufferAttribute = !0));
    }
  },
  iE = class extends Zr {
    constructor(e, t, n = Float32Array) {
      let r = ArrayBuffer.isView(e) ? e : new n(e * t);
      (super(r, t), (this.isStorageBufferAttribute = !0));
    }
  },
  aE = (e, t = `float`) => {
    let n, r;
    return (
      t.isStructTypeNode === !0 ? ((n = t.getLength()), (r = Rc(`float`))) : ((n = zc(t)), (r = Rc(t))),
      Pv(new iE(e, n, r), t, e)
    );
  },
  oE = (e, t = `float`) => {
    let n, r;
    t.isStructTypeNode === !0 ? ((n = t.getLength()), (r = Rc(`float`))) : ((n = zc(t)), (r = Rc(t)));
    let i = new rE(e, n, r);
    return Pv(i, t, i.count);
  },
  sE = ru(
    class extends al {
      static get type() {
        return `PointUVNode`;
      }
      constructor() {
        (super(`vec2`), (this.isPointUVNode = !0));
      }
      generate() {
        return `vec2( gl_PointCoord.x, 1.0 - gl_PointCoord.y )`;
      }
    },
  ),
  cE = new An(),
  lE = bd(0)
    .setGroup(_d)
    .onRenderUpdate(({ scene: e }) => e.backgroundBlurriness),
  uE = bd(1)
    .setGroup(_d)
    .onRenderUpdate(({ scene: e }) => e.backgroundIntensity),
  dE = bd(new An())
    .setGroup(_d)
    .onRenderUpdate(({ scene: e }) => {
      let t = e.background;
      return (
        (t !== null && t.isTexture && t.mapping !== 300) || (e.backgroundNode && e.backgroundNode.isNode)
          ? cE.makeRotationFromEuler(e.backgroundRotation).transpose()
          : cE.identity(),
        cE
      );
    }),
  fE = class extends Km {
    static get type() {
      return `StorageTextureNode`;
    }
    constructor(e, t, n = null) {
      (super(e, t),
        (this.storeNode = n),
        (this.mipLevel = 0),
        (this.isStorageTextureNode = !0),
        (this.access = Qc.WRITE_ONLY));
    }
    getInputType() {
      return `storageTexture`;
    }
    getTransformedUV(e) {
      return e;
    }
    setup(e) {
      super.setup(e);
      let t = e.getNodeProperties(this);
      return ((t.storeNode = this.storeNode), t);
    }
    setAccess(e) {
      return ((this.access = e), this);
    }
    setMipLevel(e) {
      return ((this.mipLevel = e), this);
    }
    generate(e, t) {
      return this.storeNode === null ? super.generate(e, t) : (this.generateStore(e), ``);
    }
    generateSnippet(e, t, n, r, i, a, o, s, c) {
      let l = this.value;
      return e.generateStorageTextureLoad(l, t, n, r, a, c);
    }
    toReadWrite() {
      return this.setAccess(Qc.READ_WRITE);
    }
    toReadOnly() {
      return this.setAccess(Qc.READ_ONLY);
    }
    toWriteOnly() {
      return this.setAccess(Qc.WRITE_ONLY);
    }
    store(e, t) {
      let n = this.clone();
      return (
        (n.referenceNode = this.getBase()),
        (n.uvNode = e),
        (n.storeNode = t),
        t !== null && n.toStack(),
        n
      );
    }
    generateStore(e) {
      let { uvNode: t, storeNode: n, depthNode: r } = e.getNodeProperties(this),
        i = super.generate(e, `property`),
        a = t.build(e, this.value.is3DTexture === !0 ? `uvec3` : `uvec2`),
        o = e.getTypeFromLength(4, e.getComponentTypeFromTexture(this.value)),
        s = n.build(e, o),
        c = r ? r.build(e, `int`) : null,
        l = e.generateTextureStore(this.value, i, a, c, s);
      e.addLineFlowCode(l, this);
    }
    clone() {
      let e = super.clone();
      return ((e.storeNode = this.storeNode), (e.mipLevel = this.mipLevel), (e.access = this.access), e);
    }
  },
  pE = nu(fE).setParameterLength(1, 3),
  mE = (e, t, n) => {
    let r;
    return (
      e.isStorageTextureNode === !0 ? (r = e.store(t, n)) : ((r = pE(e, t, n)), n !== null && r.toStack()),
      r
    );
  },
  hE = nu(
    class extends fE {
      static get type() {
        return `StorageTexture3DNode`;
      }
      constructor(e, t, n = null) {
        (super(e, t, n), (this.isStorageTexture3DNode = !0));
      }
      getDefaultUV() {
        return R(0.5, 0.5, 0.5);
      }
      setUpdateMatrix() {}
      generateUV(e, t) {
        return t.build(e, this.sampler === !0 ? `vec3` : `ivec3`);
      }
      generateOffset(e, t) {
        return t.build(e, `ivec3`);
      }
    },
  ).setParameterLength(1, 3),
  gE = P(({ texture: e, uv: t }) => {
    let n = 1e-4,
      r = R().toVar();
    return (
      uu(t.x.lessThan(n), () => {
        r.assign(R(1, 0, 0));
      })
        .ElseIf(t.y.lessThan(n), () => {
          r.assign(R(0, 1, 0));
        })
        .ElseIf(t.z.lessThan(n), () => {
          r.assign(R(0, 0, 1));
        })
        .ElseIf(t.x.greaterThan(0.9999), () => {
          r.assign(R(-1, 0, 0));
        })
        .ElseIf(t.y.greaterThan(0.9999), () => {
          r.assign(R(0, -1, 0));
        })
        .ElseIf(t.z.greaterThan(0.9999), () => {
          r.assign(R(0, 0, -1));
        })
        .Else(() => {
          let n = 0.01,
            i = e.sample(t.add(R(-0.01, 0, 0))).r.sub(e.sample(t.add(R(n, 0, 0))).r),
            a = e.sample(t.add(R(0, -0.01, 0))).r.sub(e.sample(t.add(R(0, n, 0))).r),
            o = e.sample(t.add(R(0, 0, -0.01))).r.sub(e.sample(t.add(R(0, 0, n))).r);
          r.assign(R(i, a, o));
        }),
      r.normalize()
    );
  }),
  _E = class extends Km {
    static get type() {
      return `Texture3DNode`;
    }
    constructor(e, t = null, n = null) {
      (super(e, t, n), (this.isTexture3DNode = !0));
    }
    getInputType() {
      return `texture3D`;
    }
    getDefaultUV() {
      return R(0.5, 0.5, 0.5);
    }
    setUpdateMatrix() {}
    generateUV(e, t) {
      return t.build(e, this.sampler === !0 ? `vec3` : `ivec3`);
    }
    generateOffset(e, t) {
      return t.build(e, `ivec3`);
    }
    normal(e) {
      return gE({ texture: this, uv: e });
    }
  },
  vE = nu(_E).setParameterLength(1, 3),
  yE = (...e) => vE(...e).setSampler(!1),
  bE = (e, t, n) => vE(e, t).level(n),
  xE = class extends Kg {
    static get type() {
      return `UserDataNode`;
    }
    constructor(e, t, n = null) {
      (super(e, t, n), (this.userData = n));
    }
    updateReference(e) {
      return ((this.reference = this.userData === null ? e.object.userData : this.userData), this.reference);
    }
  },
  SE = (e, t, n) => new xE(e, t, n),
  CE = new WeakMap(),
  wE = class extends cl {
    static get type() {
      return `VelocityNode`;
    }
    constructor() {
      (super(`vec2`),
        (this.projectionMatrix = null),
        (this.updateType = Xc.OBJECT),
        (this.updateAfterType = Xc.OBJECT),
        (this.previousModelWorldMatrix = bd(new An())),
        (this.previousProjectionMatrix = bd(new An()).setGroup(_d)),
        (this.previousCameraViewMatrix = bd(new An()).setGroup(_d)));
    }
    setProjectionMatrix(e) {
      this.projectionMatrix = e;
    }
    update({ frameId: e, camera: t, object: n }) {
      let r = EE(n);
      this.previousModelWorldMatrix.value.copy(r);
      let i = TE(t);
      i.frameId !== e &&
        ((i.frameId = e),
        i.previousProjectionMatrix === void 0
          ? ((i.previousProjectionMatrix = new An()),
            (i.previousCameraViewMatrix = new An()),
            (i.currentProjectionMatrix = new An()),
            (i.currentCameraViewMatrix = new An()),
            i.previousProjectionMatrix.copy(this.projectionMatrix || t.projectionMatrix),
            i.previousCameraViewMatrix.copy(t.matrixWorldInverse))
          : (i.previousProjectionMatrix.copy(i.currentProjectionMatrix),
            i.previousCameraViewMatrix.copy(i.currentCameraViewMatrix)),
        i.currentProjectionMatrix.copy(this.projectionMatrix || t.projectionMatrix),
        i.currentCameraViewMatrix.copy(t.matrixWorldInverse),
        this.previousProjectionMatrix.value.copy(i.previousProjectionMatrix),
        this.previousCameraViewMatrix.value.copy(i.previousCameraViewMatrix));
    }
    updateAfter({ object: e }) {
      EE(e).copy(e.matrixWorld);
    }
    setup() {
      let e = this.projectionMatrix === null ? Ph : bd(this.projectionMatrix),
        t = this.previousCameraViewMatrix.mul(this.previousModelWorldMatrix),
        n = e.mul(ag).mul(dg),
        r = this.previousProjectionMatrix.mul(t).mul(fg);
      return kd(n.xy.div(n.w), r.xy.div(r.w));
    }
  };
function TE(e) {
  let t = CE.get(e);
  return (t === void 0 && ((t = {}), CE.set(e, t)), t);
}
function EE(e, t = 0) {
  let n = TE(e),
    r = n[t];
  return (r === void 0 && ((n[t] = r = new An()), n[t].copy(e.matrixWorld)), r);
}
var DE = ru(wE),
  OE = P(([e, t]) => Kf(1, e.oneMinus().div(t)).oneMinus()).setLayout({
    name: `blendBurn`,
    type: `vec3`,
    inputs: [
      { name: `base`, type: `vec3` },
      { name: `blend`, type: `vec3` },
    ],
  }),
  kE = P(([e, t]) => Kf(e.div(t.oneMinus()), 1)).setLayout({
    name: `blendDodge`,
    type: `vec3`,
    inputs: [
      { name: `base`, type: `vec3` },
      { name: `blend`, type: `vec3` },
    ],
  }),
  AE = P(([e, t]) => e.oneMinus().mul(t.oneMinus()).oneMinus()).setLayout({
    name: `blendScreen`,
    type: `vec3`,
    inputs: [
      { name: `base`, type: `vec3` },
      { name: `blend`, type: `vec3` },
    ],
  }),
  jE = P(([e, t]) =>
    lp(e.mul(2).mul(t), e.oneMinus().mul(2).mul(t.oneMinus()).oneMinus(), Jf(0.5, e)),
  ).setLayout({
    name: `blendOverlay`,
    type: `vec3`,
    inputs: [
      { name: `base`, type: `vec3` },
      { name: `blend`, type: `vec3` },
    ],
  }),
  ME = P(([e, t]) => {
    let n = t.a.add(e.a.mul(t.a.oneMinus()));
    return Su(t.rgb.mul(t.a).add(e.rgb.mul(e.a).mul(t.a.oneMinus())).div(n), n);
  }).setLayout({
    name: `blendColor`,
    type: `vec4`,
    inputs: [
      { name: `base`, type: `vec4` },
      { name: `blend`, type: `vec4` },
    ],
  }),
  NE = P(([e]) => LE(e.rgb)),
  PE = P(([e, t = F(1)]) => t.mix(LE(e.rgb), e.rgb).max(0)),
  FE = P(([e, t = F(0)]) => {
    let n = Od(e.r, e.g, e.b).div(3),
      r = e.r.max(e.g.max(e.b)),
      i = r.sub(n).mul(t).mul(-3);
    return lp(e.rgb, r, i).max(0);
  }),
  IE = P(([e, t = F(1)]) => {
    let n = R(0.57735, 0.57735, 0.57735),
      r = t.cos();
    return R(
      e.rgb.mul(r).add(
        n
          .cross(e.rgb)
          .mul(t.sin())
          .add(n.mul(Qf(n, e.rgb).mul(r.oneMinus()))),
      ),
    ).max(0);
  }),
  LE = (e, t = R(hn.getLuminanceCoefficients(new N()))) => Qf(e, t),
  RE = P(([e, t = R(1), n = R(0), r = R(1), i = F(1), a = R(hn.getLuminanceCoefficients(new N(), nt))]) => {
    let o = e.rgb.dot(R(a)),
      s = qf(e.rgb.mul(t).add(n), 0),
      c = s.pow(r);
    return (
      uu(s.r.greaterThan(0), () => {
        s.r.assign(c.r);
      }),
      uu(s.g.greaterThan(0), () => {
        s.g.assign(c.g);
      }),
      uu(s.b.greaterThan(0), () => {
        s.b.assign(c.b);
      }),
      s.assign(o.add(s.sub(o).mul(i)).max(0)),
      Su(s.rgb, e.a)
    );
  }),
  zE = P(([e, t]) => e.mul(t).floor().div(t)),
  BE = null,
  VE = nu(
    class extends xy {
      static get type() {
        return `ViewportSharedTextureNode`;
      }
      constructor(e = uh, t = null) {
        (BE === null && (BE = new Va()), super(e, t, BE));
      }
      getTextureForReference() {
        return BE;
      }
      updateReference() {
        return this;
      }
    },
  ).setParameterLength(0, 2),
  HE = new on(),
  UE = class extends Km {
    static get type() {
      return `PassTextureNode`;
    }
    constructor(e, t) {
      (super(t), (this.passNode = e), (this.isPassTextureNode = !0), this.setUpdateMatrix(!1));
    }
    setup(e) {
      let t = e.getNodeProperties(this);
      return ((t.passNode = this.passNode), super.setup(e));
    }
    clone() {
      return new this.constructor(this.passNode, this.value);
    }
  },
  WE = class extends UE {
    static get type() {
      return `PassMultipleTextureNode`;
    }
    constructor(e, t, n = !1) {
      (super(e, null),
        (this.textureName = t),
        (this.previousTexture = n),
        (this.isPassMultipleTextureNode = !0));
    }
    updateTexture() {
      this.value = this.previousTexture
        ? this.passNode.getPreviousTexture(this.textureName)
        : this.passNode.getTexture(this.textureName);
    }
    setup(e) {
      return (this.updateTexture(), super.setup(e));
    }
    clone() {
      let e = new this.constructor(this.passNode, this.textureName, this.previousTexture);
      return (
        (e.uvNode = this.uvNode),
        (e.levelNode = this.levelNode),
        (e.biasNode = this.biasNode),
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
  GE = class e extends cl {
    static get type() {
      return `PassNode`;
    }
    constructor(t, n, r, i = {}) {
      (super(`vec4`),
        (this.scope = t),
        (this.scene = n),
        (this.camera = r),
        (this.options = i),
        (this._width = 1),
        (this._height = 1));
      let a = new Dn(this._width, this._height, { type: C, ...i });
      a.texture.name = `output`;
      let o = null;
      ((this.scope === e.DEPTH || i.depthBuffer !== !1) &&
        ((o = i.depthTexture || new Ka()),
        (o.isRenderTargetTexture = !0),
        (o.name = `depth`),
        (a.depthTexture = o)),
        (this.renderTarget = a),
        (this.overrideMaterial = null),
        (this.transparent = !0),
        (this.opaque = !0),
        (this.lighting = null),
        (this.autoClear = i.autoClear === void 0 || i.autoClear),
        (this.autoClearColor = i.autoClearColor === void 0 || i.autoClearColor),
        (this.autoClearDepth = i.autoClearDepth === void 0 || i.autoClearDepth),
        (this.autoClearStencil = i.autoClearStencil === void 0 || i.autoClearStencil),
        (this.contextNode = null),
        (this._contextNodeCache = null),
        (this._textures = { output: a.texture }),
        o !== null && (this._textures.depth = o),
        (this._textureNodes = {}),
        (this._linearDepthNodes = {}),
        (this._viewZNodes = {}),
        (this._previousTextures = {}),
        (this._previousTextureNodes = {}),
        (this._cameraNear = bd(0)),
        (this._cameraFar = bd(0)),
        (this._mrt = null),
        (this._layers = null),
        (this._resolutionScale = 1),
        (this._viewport = null),
        (this._scissor = null),
        (this.isPassNode = !0),
        (this.updateBeforeType = Xc.FRAME),
        (this.global = !0));
    }
    setResolutionScale(e) {
      return ((this._resolutionScale = e), this);
    }
    getResolutionScale() {
      return this._resolutionScale;
    }
    setResolution(e) {
      return (
        Et(`PassNode: .setResolution() is deprecated. Use .setResolutionScale() instead.`),
        this.setResolutionScale(e)
      );
    }
    getResolution() {
      return (
        Et(`PassNode: .getResolution() is deprecated. Use .getResolutionScale() instead.`),
        this.getResolutionScale()
      );
    }
    setLayers(e) {
      return ((this._layers = e), this);
    }
    getLayers() {
      return this._layers;
    }
    setMRT(e) {
      return ((this._mrt = e), this);
    }
    getMRT() {
      return this._mrt;
    }
    getTexture(e) {
      let t = this._textures[e];
      if (t === void 0) {
        if (e === `depth`) throw Error(`THREE.PassNode: Depth texture is not available for this pass.`);
        ((t = this.renderTarget.texture.clone()),
          (t.name = e),
          (this._textures[e] = t),
          this.renderTarget.textures.push(t));
      }
      return t;
    }
    getPreviousTexture(e) {
      let t = this._previousTextures[e];
      return (t === void 0 && ((t = this.getTexture(e).clone()), (this._previousTextures[e] = t)), t);
    }
    toggleTexture(e) {
      let t = this._previousTextures[e];
      if (t !== void 0) {
        let n = this._textures[e],
          r = this.renderTarget.textures.indexOf(n);
        ((this.renderTarget.textures[r] = t),
          (this._textures[e] = t),
          (this._previousTextures[e] = n),
          this._textureNodes[e].updateTexture(),
          this._previousTextureNodes[e].updateTexture());
      }
    }
    getTextureNode(e = `output`) {
      let t = this._textureNodes[e];
      return (t === void 0 && ((t = new WE(this, e)), t.updateTexture(), (this._textureNodes[e] = t)), t);
    }
    getPreviousTextureNode(e = `output`) {
      let t = this._previousTextureNodes[e];
      return (
        t === void 0 &&
          (this._textureNodes[e] === void 0 && this.getTextureNode(e),
          (t = new WE(this, e, !0)),
          t.updateTexture(),
          (this._previousTextureNodes[e] = t)),
        t
      );
    }
    getViewZNode(e = `depth`) {
      let t = this._viewZNodes[e];
      if (t === void 0) {
        let n = this._cameraNear,
          r = this._cameraFar;
        this._viewZNodes[e] = t = Py(this.getTextureNode(e), n, r);
      }
      return t;
    }
    getLinearDepthNode(e = `depth`) {
      let t = this._linearDepthNodes[e];
      if (t === void 0) {
        let n = this._cameraNear,
          r = this._cameraFar,
          i = this.getViewZNode(e);
        this._linearDepthNodes[e] = t = ky(i, n, r);
      }
      return t;
    }
    async compileAsync(e) {
      let t = e.getRenderTarget(),
        n = e.getMRT();
      (e.setRenderTarget(this.renderTarget),
        e.setMRT(this._mrt),
        await e.compileAsync(this.scene, this.camera),
        e.setRenderTarget(t),
        e.setMRT(n));
    }
    setup({ renderer: t }) {
      return (
        (this.renderTarget.samples = this.options.samples === void 0 ? t.samples : this.options.samples),
        (this.renderTarget.texture.type = t.getOutputBufferType()),
        t.reversedDepthBuffer === !0 &&
          this.renderTarget.depthTexture !== null &&
          (this.renderTarget.depthTexture.type = S),
        this.scope === e.COLOR ? this.getTextureNode() : this.getLinearDepthNode()
      );
    }
    updateBefore(e) {
      let { renderer: t } = e,
        { scene: n } = this,
        r,
        i = t.getOutputRenderTarget();
      (i && i.isXRRenderTarget === !0
        ? ((r = t.xr.getCamera()), t.xr.updateCamera(r), HE.set(i.width, i.height))
        : ((r = this.camera), t.getDrawingBufferSize(HE)),
        this.setSize(HE.width, HE.height));
      let a = t.getRenderTarget(),
        o = t.getMRT(),
        s = t.autoClear,
        c = t.autoClearColor,
        l = t.autoClearDepth,
        u = t.autoClearStencil,
        d = t.transparent,
        f = t.opaque,
        p = t.lighting,
        m = r.layers.mask,
        h = t.contextNode,
        g = n.overrideMaterial;
      ((this._cameraNear.value = r.near),
        (this._cameraFar.value = r.far),
        this._layers !== null && (r.layers.mask = this._layers.mask));
      for (let e in this._previousTextures) this.toggleTexture(e);
      (this.overrideMaterial !== null && (n.overrideMaterial = this.overrideMaterial),
        t.setRenderTarget(this.renderTarget),
        t.setMRT(this._mrt),
        (t.autoClear = this.autoClear),
        (t.autoClearColor = this.autoClearColor),
        (t.autoClearDepth = this.autoClearDepth),
        (t.autoClearStencil = this.autoClearStencil),
        (t.transparent = this.transparent),
        (t.opaque = this.opaque),
        this.lighting !== null && (t.lighting = this.lighting),
        this.contextNode !== null &&
          ((this._contextNodeCache === null || this._contextNodeCache.version !== this.version) &&
            (this._contextNodeCache = {
              version: this.version,
              context: Cp({
                ...t.contextNode.getFlowContextData(),
                ...this.contextNode.getFlowContextData(),
              }),
            }),
          (t.contextNode = this._contextNodeCache.context)));
      let _ = n.name;
      ((n.name = this.name ? this.name : n.name),
        t.render(n, r),
        (n.name = _),
        (n.overrideMaterial = g),
        t.setRenderTarget(a),
        t.setMRT(o),
        (t.autoClear = s),
        (t.autoClearColor = c),
        (t.autoClearDepth = l),
        (t.autoClearStencil = u),
        (t.transparent = d),
        (t.opaque = f),
        (t.contextNode = h),
        (t.lighting = p),
        (r.layers.mask = m));
    }
    setSize(e, t) {
      ((this._width = e), (this._height = t));
      let n = Math.floor(this._width * this._resolutionScale),
        r = Math.floor(this._height * this._resolutionScale);
      (this.renderTarget.setSize(n, r),
        this._scissor === null
          ? (this.renderTarget.scissorTest = !1)
          : (this.renderTarget.scissor.copy(this._scissor).multiplyScalar(this._resolutionScale).floor(),
            (this.renderTarget.scissorTest = !0)),
        this._viewport !== null &&
          this.renderTarget.viewport.copy(this._viewport).multiplyScalar(this._resolutionScale).floor());
    }
    setScissor(e, t, n, r) {
      e === null
        ? (this._scissor = null)
        : (this._scissor === null && (this._scissor = new En()),
          e.isVector4 ? this._scissor.copy(e) : this._scissor.set(e, t, n, r));
    }
    setViewport(e, t, n, r) {
      e === null
        ? (this._viewport = null)
        : (this._viewport === null && (this._viewport = new En()),
          e.isVector4 ? this._viewport.copy(e) : this._viewport.set(e, t, n, r));
    }
    dispose() {
      (super.dispose(), this.renderTarget.dispose());
    }
    static get COLOR() {
      return `color`;
    }
    static get DEPTH() {
      return `depth`;
    }
  },
  KE = (e, t, n) => new GE(GE.COLOR, e, t, n),
  qE = (e, t) => new UE(e, t),
  JE = (e, t, n) => new GE(GE.DEPTH, e, t, n),
  YE = class extends GE {
    static get type() {
      return `ToonOutlinePassNode`;
    }
    constructor(e, t, n, r, i) {
      (super(GE.COLOR, e, t),
        (this.colorNode = n),
        (this.thicknessNode = r),
        (this.alphaNode = i),
        (this._materialCache = new WeakMap()),
        (this.name = `Outline Pass`));
    }
    updateBefore(e) {
      let { renderer: t } = e,
        n = t.getRenderObjectFunction();
      (t.setRenderObjectFunction((e, n, r, i, a, o, s, c) => {
        if ((a.isMeshToonMaterial || a.isMeshToonNodeMaterial) && a.wireframe === !1) {
          let l = this._getOutlineMaterial(a);
          t.renderObject(e, n, r, i, l, o, s, c);
        }
        t.renderObject(e, n, r, i, a, o, s, c);
      }),
        super.updateBefore(e),
        t.setRenderObjectFunction(n));
    }
    _createMaterial() {
      let e = new Zy();
      ((e.isMeshToonOutlineMaterial = !0), (e.name = `Toon_Outline`), (e.side = 1));
      let t = Sg.negate(),
        n = Ph.mul(ag),
        r = F(1),
        i = n.mul(Su(dg, 1)),
        a = n.mul(Su(dg.add(t), 1)),
        o = vf(i.sub(a));
      return (
        (e.vertexNode = i.add(o.mul(this.thicknessNode).mul(i.w).mul(r))),
        (e.colorNode = Su(this.colorNode, this.alphaNode)),
        e
      );
    }
    _getOutlineMaterial(e) {
      let t = this._materialCache.get(e);
      return (t === void 0 && ((t = this._createMaterial()), this._materialCache.set(e, t)), t);
    }
  },
  XE = (e, t, n = new dr(0, 0, 0), r = 0.003, i = 1) => new YE(e, t, Ql(n), Ql(r), Ql(i)),
  ZE = P(([e, t]) => e.mul(t).clamp()).setLayout({
    name: `linearToneMapping`,
    type: `vec3`,
    inputs: [
      { name: `color`, type: `vec3` },
      { name: `exposure`, type: `float` },
    ],
  }),
  QE = P(([e, t]) => ((e = e.mul(t)), e.div(e.add(1)).clamp())).setLayout({
    name: `reinhardToneMapping`,
    type: `vec3`,
    inputs: [
      { name: `color`, type: `vec3` },
      { name: `exposure`, type: `float` },
    ],
  }),
  $E = P(([e, t]) => {
    ((e = e.mul(t)), (e = e.sub(0.004).max(0)));
    let n = e.mul(e.mul(6.2).add(0.5)),
      r = e.mul(e.mul(6.2).add(1.7)).add(0.06);
    return n.div(r).pow(2.2);
  }).setLayout({
    name: `cineonToneMapping`,
    type: `vec3`,
    inputs: [
      { name: `color`, type: `vec3` },
      { name: `exposure`, type: `float` },
    ],
  }),
  eD = P(([e]) => {
    let t = e.mul(e.add(0.0245786)).sub(90537e-9),
      n = e.mul(e.add(0.432951).mul(0.983729)).add(0.238081);
    return t.div(n);
  }),
  tD = P(([e, t]) => {
    let n = Du(0.59719, 0.35458, 0.04823, 0.076, 0.90834, 0.01566, 0.0284, 0.13383, 0.83777),
      r = Du(1.60475, -0.53108, -0.07367, -0.10208, 1.10813, -0.00605, -0.00327, -0.07276, 1.07602);
    return ((e = e.mul(t).div(0.6)), (e = n.mul(e)), (e = eD(e)), (e = r.mul(e)), e.clamp());
  }).setLayout({
    name: `acesFilmicToneMapping`,
    type: `vec3`,
    inputs: [
      { name: `color`, type: `vec3` },
      { name: `exposure`, type: `float` },
    ],
  }),
  nD = Du(R(1.6605, -0.1246, -0.0182), R(-0.5876, 1.1329, -0.1006), R(-0.0728, -0.0083, 1.1187)),
  rD = Du(R(0.6274, 0.0691, 0.0164), R(0.3293, 0.9195, 0.088), R(0.0433, 0.0113, 0.8956)),
  iD = P(([e]) => {
    let t = R(e).toVar(),
      n = R(t.mul(t)).toVar(),
      r = R(n.mul(n)).toVar();
    return F(15.5)
      .mul(r.mul(n))
      .sub(Ad(40.14, r.mul(t)))
      .add(
        Ad(31.96, r)
          .sub(Ad(6.868, n.mul(t)))
          .add(Ad(0.4298, n).add(Ad(0.1191, t).sub(0.00232))),
      );
  }),
  aD = P(([e, t]) => {
    let n = R(e).toVar(),
      r = Du(
        R(0.856627153315983, 0.137318972929847, 0.11189821299995),
        R(0.0951212405381588, 0.761241990602591, 0.0767994186031903),
        R(0.0482516061458583, 0.101439036467562, 0.811302368396859),
      ),
      i = Du(
        R(1.1271005818144368, -0.1413297634984383, -0.14132976349843826),
        R(-0.11060664309660323, 1.157823702216272, -0.11060664309660294),
        R(-0.016493938717834573, -0.016493938717834257, 1.2519364065950405),
      ),
      a = F(-12.47393),
      o = F(4.026069);
    return (
      n.mulAssign(t),
      n.assign(rD.mul(n)),
      n.assign(r.mul(n)),
      n.assign(qf(n, 1e-10)),
      n.assign(pf(n)),
      n.assign(n.sub(a).div(o.sub(a))),
      n.assign(up(n, 0, 1)),
      n.assign(iD(n)),
      n.assign(i.mul(n)),
      n.assign(ep(qf(R(0), n), R(2.2))),
      n.assign(nD.mul(n)),
      n.assign(up(n, 0, 1)),
      n
    );
  }).setLayout({
    name: `agxToneMapping`,
    type: `vec3`,
    inputs: [
      { name: `color`, type: `vec3` },
      { name: `exposure`, type: `float` },
    ],
  }),
  oD = P(([e, t]) => {
    let n = F(0.76),
      r = F(0.15);
    e = e.mul(t);
    let i = Kf(e.r, Kf(e.g, e.b)),
      a = xp(i.lessThan(0.08), i.sub(Ad(6.25, i.mul(i))), 0.04);
    e.subAssign(a);
    let o = qf(e.r, qf(e.g, e.b));
    uu(o.lessThan(n), () => e);
    let s = kd(1, n),
      c = kd(1, s.mul(s).div(o.add(s.sub(n))));
    e.mulAssign(c.div(o));
    let l = kd(1, jd(1, r.mul(o.sub(c)).add(1)));
    return lp(e, R(c), l);
  }).setLayout({
    name: `neutralToneMapping`,
    type: `vec3`,
    inputs: [
      { name: `color`, type: `vec3` },
      { name: `exposure`, type: `float` },
    ],
  }),
  sD = class extends al {
    static get type() {
      return `CodeNode`;
    }
    constructor(e = ``, t = [], n = ``) {
      (super(`code`),
        (this.isCodeNode = !0),
        (this.global = !0),
        (this.code = e),
        (this.includes = t),
        (this.language = n));
    }
    setIncludes(e) {
      return ((this.includes = e), this);
    }
    getIncludes() {
      return this.includes;
    }
    generate(e) {
      let t = this.getIncludes(e);
      for (let n of t) n.build(e, `void`);
      let n = e.getCodeFromNode(this, this.getNodeType(e));
      return ((n.code = this.code), n.code);
    }
    serialize(e) {
      (super.serialize(e), (e.code = this.code), (e.language = this.language));
    }
    deserialize(e) {
      (super.deserialize(e), (this.code = e.code), (this.language = e.language));
    }
  },
  cD = nu(sD).setParameterLength(1, 3),
  lD = (e, t) => cD(e, t, `js`),
  uD = (e, t) => cD(e, t, `wgsl`),
  dD = (e, t) => cD(e, t, `glsl`),
  fD = class extends sD {
    static get type() {
      return `FunctionNode`;
    }
    constructor(e = ``, t = [], n = ``) {
      super(e, t, n);
    }
    generateNodeType(e) {
      return this.getNodeFunction(e).type;
    }
    getMemberType(e, t) {
      let n = this.getNodeType(e);
      return e.getStructTypeNode(n).getMemberType(e, t);
    }
    getInputs(e) {
      return this.getNodeFunction(e).inputs;
    }
    getNodeFunction(e) {
      let t = e.getDataFromNode(this),
        n = t.nodeFunction;
      return (n === void 0 && ((n = e.parser.parseFunction(this.code)), (t.nodeFunction = n)), n);
    }
    generate(e, t) {
      super.generate(e);
      let n = this.getNodeFunction(e),
        r = n.name,
        i = n.type,
        a = e.getCodeFromNode(this, i);
      if (r !== ``) {
        let t = e.getDataFromNode(this);
        t.declarationRegistered !== !0 &&
          ((a.name = r), e.registerDeclaration(a), (t.declarationRegistered = !0));
      }
      let o = e.getPropertyName(a);
      return (
        (a.code =
          this.getNodeFunction(e).getCode(o) +
          `
`),
        t === `property` ? o : e.format(`${o}()`, i, t)
      );
    }
  },
  pD = (e, t = [], n = ``) => {
    let r = new fD(e, t, n);
    return au((...e) => r.call(...e), r);
  },
  mD = (e, t) => pD(e, t, `glsl`),
  hD = (e, t) => pD(e, t, `wgsl`);
