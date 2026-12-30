// bytes 442871-464252 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
var ES = class extends cl {
  static get type() {
    return `PMREMNode`;
  }
  constructor(e, t = null, n = null) {
    (super(`vec3`),
      (this._value = e),
      (this._pmrem = null),
      (this.uvNode = t),
      (this.levelNode = n),
      (this._generator = null));
    let r = new Tn();
    ((r.isRenderTargetTexture = !0),
      (this._texture = Jm(r)),
      (this._width = bd(0)),
      (this._height = bd(0)),
      (this._maxMip = bd(0)),
      (this.updateBeforeType = Xc.RENDER));
  }
  set value(e) {
    ((this._value = e), (this._pmrem = null));
  }
  get value() {
    return this._value;
  }
  updateFromTexture(e) {
    let t = CS(e.image.height);
    ((this._texture.value = e),
      (this._width.value = t.texelWidth),
      (this._height.value = t.texelHeight),
      (this._maxMip.value = t.maxMip));
  }
  updateBefore(e) {
    let t = this._pmrem,
      n = t ? t.pmremVersion : -1,
      r = this._value;
    n !== r.pmremVersion &&
      ((t = r.isPMREMTexture === !0 || r.mapping === 306 ? r : wS(r, e.renderer, this._generator)),
      t !== null && ((this._pmrem = t), this.updateFromTexture(t)));
  }
  setup(e) {
    (this._generator === null && (this._generator = new mS(e.renderer)), this.updateBefore(e));
    let t = this.uvNode;
    (t === null && e.context.getUV && (t = e.context.getUV(this, e)),
      (t =
        this._pmrem === null || this._pmrem.isRenderTargetTexture
          ? Lg.mul(R(t.x, t.y.negate(), t.z))
          : Lg.mul(t)));
    let n = this.levelNode;
    return (
      n === null && e.context.getTextureLevel && (n = e.context.getTextureLevel(this)),
      Kx(this._texture, t, n, this._width, this._height, this._maxMip)
    );
  }
  dispose() {
    (super.dispose(), this._generator !== null && this._generator.dispose());
  }
};
function DS(e) {
  if (e == null) return !1;
  let t = 0;
  for (let n = 0; n < 6; n++) e[n] !== void 0 && t++;
  return t === 6;
}
function OS(e) {
  return e != null && e.height > 0;
}
var kS = nu(ES).setParameterLength(1, 3),
  AS = new WeakMap(),
  jS = class extends gy {
    static get type() {
      return `EnvironmentNode`;
    }
    constructor(e = null) {
      (super(), (this.envNode = e));
    }
    setup(e) {
      let { material: t } = e,
        n = this.envNode;
      if (n.isTextureNode || n.isMaterialReferenceNode) {
        let r = n.isTextureNode ? n.value : t[n.property],
          i = this._getPMREMNodeCache(e.renderer),
          a = i.get(r);
        (a === void 0 && ((a = kS(r)), i.set(r, a)), (n = a));
      }
      let r = t.useAnisotropy === !0 || t.anisotropy > 0 ? C_ : Eg,
        i = bm(n.context(MS(Ru, r)).mul(Ig));
      if (t.useRetroreflection === !0 || t.retroreflectivity > 0) {
        let e = bm(n.context(NS(Ru, r)).mul(Ig));
        i = dd.clamp().mix(i, e);
      }
      let a = bm(n.context(PS(Dg)).mul(Math.PI).mul(Ig));
      (e.context.radiance.addAssign(i), e.context.iblIrradiance.addAssign(a));
      let o = e.context.lightingModel.clearcoatRadiance;
      if (o) {
        let e = bm(n.context(MS(Vu, Og)).mul(Ig));
        o.addAssign(e);
      }
    }
    _getPMREMNodeCache(e) {
      let t = AS.get(e);
      return (t === void 0 && ((t = new WeakMap()), AS.set(e, t)), t);
    }
  },
  MS = (e, t) => {
    let n = null;
    return {
      getUV: () => (
        n === null &&
          ((n = gg.negate().reflect(t)), (n = rp(e).mix(n, t).normalize()), (n = n.transformDirection(Lh))),
        n
      ),
      getTextureLevel: () => e,
    };
  },
  NS = (e, t) => {
    let n = null;
    return {
      getUV: () => (n === null && ((n = rp(e).mix(gg, t).normalize()), (n = n.transformDirection(Lh))), n),
      getTextureLevel: () => e,
    };
  },
  PS = (e) => ({ getUV: () => e, getTextureLevel: () => F(1) }),
  FS = new jo(),
  IS = class extends Zy {
    static get type() {
      return `MeshStandardNodeMaterial`;
    }
    constructor(e) {
      (super(),
        (this.isMeshStandardNodeMaterial = !0),
        (this.lights = !0),
        (this.emissiveNode = null),
        (this.metalnessNode = null),
        (this.roughnessNode = null),
        this.setDefaultValues(FS),
        this.setValues(e));
    }
    setupEnvironment(e) {
      let t = super.setupEnvironment(e);
      return (t === null && e.environmentNode && (t = e.environmentNode), t ? new jS(t) : null);
    }
    setupLightingModel() {
      return new kx();
    }
    setupSpecular() {
      let e = lp(R(0.04), Fu.rgb, zu);
      (Zu.assign(R(0.04)), Qu.assign(e), $u.assign(1));
    }
    setupVariants() {
      let e = this.metalnessNode ? F(this.metalnessNode) : K_;
      zu.assign(e);
      let t = this.roughnessNode ? F(this.roughnessNode) : G_;
      ((t = Ib({ roughness: t })), Ru.assign(t), this.setupSpecular(), Iu.assign(Fu.rgb.mul(e.oneMinus())));
    }
  },
  LS = new Mo(),
  RS = class extends IS {
    static get type() {
      return `MeshPhysicalNodeMaterial`;
    }
    constructor(e) {
      (super(),
        (this.isMeshPhysicalNodeMaterial = !0),
        (this.clearcoatNode = null),
        (this.clearcoatRoughnessNode = null),
        (this.clearcoatNormalNode = null),
        (this.sheenNode = null),
        (this.sheenRoughnessNode = null),
        (this.iridescenceNode = null),
        (this.iridescenceIORNode = null),
        (this.iridescenceThicknessNode = null),
        (this.specularIntensityNode = null),
        (this.specularColorNode = null),
        (this.iorNode = null),
        (this.transmissionNode = null),
        (this.thicknessNode = null),
        (this.attenuationDistanceNode = null),
        (this.attenuationColorNode = null),
        (this.dispersionNode = null),
        (this.retroreflectivityNode = null),
        (this.anisotropyNode = null),
        this.setDefaultValues(LS),
        this.setValues(e));
    }
    get useClearcoat() {
      return this.clearcoat > 0 || this.clearcoatNode !== null;
    }
    get useIridescence() {
      return this.iridescence > 0 || this.iridescenceNode !== null;
    }
    get useSheen() {
      return this.sheen > 0 || this.sheenNode !== null;
    }
    get useAnisotropy() {
      return this.anisotropy > 0 || this.anisotropyNode !== null;
    }
    get useTransmission() {
      return this.transmission > 0 || this.transmissionNode !== null;
    }
    get useDispersion() {
      return this.dispersion > 0 || this.dispersionNode !== null;
    }
    get useRetroreflection() {
      return this.retroreflectivity > 0 || this.retroreflectivityNode !== null;
    }
    setupSpecular() {
      let e = this.iorNode ? F(this.iorNode) : ov,
        t = this.specularColorNode ? R(this.specularColorNode) : H_,
        n = this.specularIntensityNode ? F(this.specularIntensityNode) : V_;
      (ad.assign(e),
        Zu.assign(Kf(tp(ad.sub(1).div(ad.add(1))).mul(t), R(1)).mul(n)),
        Qu.assign(lp(Zu, Fu.rgb, zu)),
        $u.assign(lp(n, 1, zu)));
    }
    setupLightingModel() {
      return new kx(
        this.useClearcoat,
        this.useSheen,
        this.useIridescence,
        this.useAnisotropy,
        this.useTransmission,
        this.useDispersion,
        this.useRetroreflection,
      );
    }
    setupVariants(e) {
      if ((super.setupVariants(e), this.useClearcoat)) {
        let e = this.clearcoatNode ? F(this.clearcoatNode) : J_,
          t = this.clearcoatRoughnessNode ? F(this.clearcoatRoughnessNode) : Y_;
        (Bu.assign(e), Vu.assign(Ib({ roughness: t })));
      }
      if (this.useSheen) {
        let e = this.sheenNode ? R(this.sheenNode) : Q_,
          t = this.sheenRoughnessNode ? F(this.sheenRoughnessNode) : $_;
        (Hu.assign(e), Uu.assign(t));
      }
      if (this.useRetroreflection) {
        let e = this.retroreflectivityNode ? F(this.retroreflectivityNode) : gv;
        dd.assign(e);
      }
      if (this.useIridescence) {
        let e = this.iridescenceNode ? F(this.iridescenceNode) : tv,
          t = this.iridescenceIORNode ? F(this.iridescenceIORNode) : nv,
          n = this.iridescenceThicknessNode ? F(this.iridescenceThicknessNode) : rv;
        (Wu.assign(e), Gu.assign(t), Ku.assign(n));
      }
      if (this.useAnisotropy) {
        let e = (this.anisotropyNode ? hu(this.anisotropyNode) : ev).toVar();
        (Ju.assign(e.length()),
          uu(Ju.equal(0), () => {
            e.assign(hu(1, 0));
          }).Else(() => {
            (e.divAssign(hu(Ju)), Ju.assign(Ju.saturate()));
          }),
          qu.assign(Ju.pow2().mix(Ru.pow2(), 1)),
          Yu.assign(b_[0].mul(e.x).add(b_[1].mul(e.y))),
          Xu.assign(b_[1].mul(e.x).sub(b_[0].mul(e.y))));
      }
      if (this.useTransmission) {
        let e = this.transmissionNode ? F(this.transmissionNode) : iv,
          t = this.thicknessNode ? F(this.thicknessNode) : av,
          n = this.attenuationDistanceNode ? F(this.attenuationDistanceNode) : sv,
          r = this.attenuationColorNode ? R(this.attenuationColorNode) : cv;
        if ((od.assign(e), sd.assign(t), cd.assign(n), ld.assign(r), this.useDispersion)) {
          let e = this.dispersionNode ? F(this.dispersionNode) : hv;
          ud.assign(e);
        }
      }
    }
    setupClearcoatNormal() {
      return this.clearcoatNormalNode ? R(this.clearcoatNormalNode) : X_;
    }
    setup(e) {
      ((e.context.setupClearcoatNormal = () => Ip(this.setupClearcoatNormal(e), `NORMAL`, `vec3`)),
        super.setup(e));
    }
  },
  zS = P(({ normal: e, lightDirection: t, builder: n }) => {
    let r = hu(e.dot(t).mul(0.5).add(0.5), 0);
    if (n.material.gradientMap) return R(Xg(`gradientMap`, `texture`).context({ getUV: () => r }).r);
    {
      let e = r.fwidth().mul(0.5);
      return lp(R(0.7), R(1), pp(F(0.7).sub(e.x), F(0.7).add(e.x), r.x));
    }
  }),
  BS = class extends xb {
    direct({ lightDirection: e, lightColor: t, reflectedLight: n }, r) {
      let i = zS({ normal: Eg, lightDirection: e, builder: r }).mul(t);
      n.directDiffuse.addAssign(i.mul(Eb({ diffuseColor: Fu.rgb })));
    }
    indirect(e) {
      let { ambientOcclusion: t, irradiance: n, reflectedLight: r } = e.context;
      (r.indirectDiffuse.addAssign(n.mul(Eb({ diffuseColor: Fu }))), r.indirectDiffuse.mulAssign(t));
    }
  },
  VS = new Po(),
  HS = class extends Zy {
    static get type() {
      return `MeshToonNodeMaterial`;
    }
    constructor(e) {
      (super(),
        (this.isMeshToonNodeMaterial = !0),
        (this.lights = !0),
        this.setDefaultValues(VS),
        this.setValues(e));
    }
    setupLightingModel() {
      return new BS();
    }
  },
  US = P(() => {
    let e = R(gg.z, 0, gg.x.negate()).normalize(),
      t = gg.cross(e);
    return hu(e.dot(Eg), t.dot(Eg)).mul(0.495).add(0.5);
  })
    .once([`NORMAL`, `VERTEX`])()
    .toVar(`matcapUV`),
  WS = new Lo(),
  GS = class extends Zy {
    static get type() {
      return `MeshMatcapNodeMaterial`;
    }
    constructor(e) {
      (super(), (this.isMeshMatcapNodeMaterial = !0), this.setDefaultValues(WS), this.setValues(e));
    }
    setupVariants(e) {
      let t = US,
        n;
      ((n = e.material.matcap ? Xg(`matcap`, `texture`).context({ getUV: () => t }) : R(lp(0.2, 0.8, t.y))),
        Fu.rgb.mulAssign(n.rgb));
    }
  },
  KS = nu(
    class extends cl {
      static get type() {
        return `RotateNode`;
      }
      constructor(e, t, n = `XYZ`) {
        (super(), (this.positionNode = e), (this.rotationNode = t), (this._order = n));
      }
      customCacheKey() {
        return Mc(this._order);
      }
      setOrder(e) {
        return ((this._order = e), this);
      }
      getOrder() {
        return this._order;
      }
      generateNodeType(e) {
        return this.positionNode.getNodeType(e);
      }
      setup(e) {
        let { rotationNode: t, positionNode: n } = this;
        if (this.getNodeType(e) === `vec2`) {
          let e = t.cos(),
            r = t.sin();
          return Eu(e, r, r.negate(), e).mul(n);
        }
        {
          let e = t,
            r = this._order,
            i = {
              X: Ou(
                Su(1, 0, 0, 0),
                Su(0, Sf(e.x), bf(e.x), 0),
                Su(0, bf(e.x).negate(), Sf(e.x), 0),
                Su(0, 0, 0, 1),
              ),
              Y: Ou(
                Su(Sf(e.y), 0, bf(e.y).negate(), 0),
                Su(0, 1, 0, 0),
                Su(bf(e.y), 0, Sf(e.y), 0),
                Su(0, 0, 0, 1),
              ),
              Z: Ou(
                Su(Sf(e.z), bf(e.z), 0, 0),
                Su(bf(e.z).negate(), Sf(e.z), 0, 0),
                Su(0, 0, 1, 0),
                Su(0, 0, 0, 1),
              ),
            };
          return i[r.charAt(0)].mul(i[r.charAt(1)]).mul(i[r.charAt(2)]).mul(Su(n, 1)).xyz;
        }
      }
      serialize(e) {
        (super.serialize(e), (e.order = this._order));
      }
      deserialize(e) {
        (super.deserialize(e), (this._order = e.order));
      }
    },
  ).setParameterLength(2, 3),
  qS = new Ci(),
  JS = class extends Zy {
    static get type() {
      return `SpriteNodeMaterial`;
    }
    constructor(e) {
      (super(),
        (this.isSpriteNodeMaterial = !0),
        (this._useSizeAttenuation = !0),
        (this.positionNode = null),
        (this.rotationNode = null),
        (this.scaleNode = null),
        (this.transparent = !0),
        this.setDefaultValues(qS),
        this.setValues(e));
    }
    setupPositionView(e) {
      let { object: t, camera: n } = e,
        { positionNode: r, rotationNode: i, scaleNode: a, sizeAttenuation: o } = this,
        s = ag.mul(R(r || 0)),
        c = hu(Qh[0].xyz.length(), Qh[1].xyz.length());
      (a !== null && (c = c.mul(hu(a))), n.isPerspectiveCamera && o === !1 && (c = c.mul(s.z.negate())));
      let l = ug.xy;
      if (t.center && t.center.isVector2 === !0) {
        let e = Yp(`center`, `vec2`, t);
        l = l.sub(e.sub(0.5));
      }
      l = l.mul(c);
      let u = F(i || Z_),
        d = KS(l, u);
      return Su(s.xy.add(d), s.zw);
    }
    get sizeAttenuation() {
      return this._useSizeAttenuation;
    }
    set sizeAttenuation(e) {
      this._useSizeAttenuation !== e && ((this._useSizeAttenuation = e), (this.needsUpdate = !0));
    }
  },
  YS = new Pa(),
  XS = new on(),
  ZS = class extends JS {
    static get type() {
      return `PointsNodeMaterial`;
    }
    constructor(e) {
      (super(),
        (this.sizeNode = null),
        (this.isPointsNodeMaterial = !0),
        this.setDefaultValues(YS),
        this.setValues(e));
    }
    setupPositionView() {
      let { positionNode: e } = this;
      return ag.mul(R(e || dg)).xyz;
    }
    setupVertexSprite(e) {
      let { material: t, camera: n } = e,
        { rotationNode: r, scaleNode: i, sizeNode: a, sizeAttenuation: o } = this,
        s = super.setupVertex(e);
      if (t.isNodeMaterial !== !0) return s;
      let c = a === null ? mv : hu(a);
      ((c = c.mul(lh)),
        n.isPerspectiveCamera && o === !0 && (c = c.mul(QS.div(hg.z.negate()))),
        i && i.isNode && (c = c.mul(hu(i))));
      let l = ug.xy;
      if (r && r.isNode) {
        let e = F(r);
        l = KS(l, e);
      }
      return ((l = l.mul(c)), (l = l.div(mh.div(2))), (l = l.mul(s.w)), (s = s.add(Su(l, 0, 0))), s);
    }
    setupVertex(e) {
      return e.object.isPoints ? super.setupVertex(e) : this.setupVertexSprite(e);
    }
    get alphaToCoverage() {
      return this._useAlphaToCoverage;
    }
    set alphaToCoverage(e) {
      this._useAlphaToCoverage !== e && ((this._useAlphaToCoverage = e), (this.needsUpdate = !0));
    }
  },
  QS = bd(1)
    .setGroup(_d)
    .onRenderUpdate(function ({ renderer: e }) {
      let t = e.getSize(XS);
      this.value = 0.5 * t.y;
    }),
  $S = class extends xb {
    constructor() {
      (super(), (this.shadowNode = F(1).toVar(`shadowMask`)));
    }
    direct({ lightNode: e }) {
      e.shadowNode !== null && this.shadowNode.mulAssign(e.shadowNode);
    }
    finish({ context: e }) {
      (Fu.a.mulAssign(this.shadowNode.oneMinus()), e.outgoingLight.rgb.assign(Fu.rgb));
    }
  },
  eC = new Ao(),
  tC = class extends Zy {
    static get type() {
      return `ShadowNodeMaterial`;
    }
    constructor(e) {
      (super(),
        (this.isShadowNodeMaterial = !0),
        (this.lights = !0),
        (this.transparent = !0),
        this.setDefaultValues(eC),
        this.setValues(e));
    }
    setupLightingModel() {
      return new $S();
    }
  };
(Nu(`vec3`), Nu(`vec3`), Nu(`vec3`));
var nC = class {
    constructor(e, t, n) {
      ((this.renderer = e),
        (this.nodes = t),
        (this.info = n),
        (this._context = typeof self < `u` ? self : null),
        (this._animationLoop = null),
        (this._requestId = null));
    }
    start() {
      let e = (t, n) => {
        ((this._requestId = this._context.requestAnimationFrame(e)),
          this.renderer._inspector.isRunning && this.renderer._inspector.finish(),
          this.info.autoReset === !0 && this.info.reset(),
          this.nodes.nodeFrame.update(),
          (this.info.frame = this.nodes.nodeFrame.frameId),
          this.renderer._inspector.begin(),
          this._animationLoop !== null && this._animationLoop(t, n));
      };
      e();
    }
    stop() {
      (this.renderer._inspector.isRunning && this.renderer._inspector.finish(),
        this._context !== null && this._context.cancelAnimationFrame(this._requestId),
        (this._requestId = null));
    }
    getAnimationLoop() {
      return this._animationLoop;
    }
    setAnimationLoop(e) {
      this._animationLoop = e;
    }
    getContext() {
      return this._context;
    }
    setContext(e) {
      this._context = e;
    }
    dispose() {
      this.stop();
    }
  },
  rC = class {
    constructor() {
      this.weakMaps = {};
    }
    _getWeakMap(e) {
      let t = e.length,
        n = this.weakMaps[t];
      return (n === void 0 && ((n = new WeakMap()), (this.weakMaps[t] = n)), n);
    }
    get(e) {
      let t = this._getWeakMap(e);
      for (let n = 0; n < e.length - 1; n++) if (((t = t.get(e[n])), t === void 0)) return;
      return t.get(e[e.length - 1]);
    }
    set(e, t) {
      let n = this._getWeakMap(e);
      for (let t = 0; t < e.length - 1; t++) {
        let r = e[t];
        (n.has(r) === !1 && n.set(r, new WeakMap()), (n = n.get(r)));
      }
      return (n.set(e[e.length - 1], t), this);
    }
    delete(e) {
      let t = this._getWeakMap(e);
      for (let n = 0; n < e.length - 1; n++) if (((t = t.get(e[n])), t === void 0)) return !1;
      return t.delete(e[e.length - 1]);
    }
  },
  iC = 0,
  aC = new WeakMap();
function oC(e) {
  let t = Object.keys(e),
    n = aC.get(e.constructor);
  if (n === void 0) {
    n = [];
    let t = Object.getPrototypeOf(e);
    for (; t;) {
      let e = Object.getOwnPropertyDescriptors(t);
      for (let t in e) {
        let r = e[t];
        r && typeof r.get == `function` && n.push(t);
      }
      t = Object.getPrototypeOf(t);
    }
    aC.set(e.constructor, n);
  }
  for (let e = 0; e < n.length; e++) t.push(n[e]);
  return t;
}
var sC = class {
    constructor(e, t, n, r, i, a, o, s, c, l) {
      ((this.id = iC++),
        (this._nodes = e),
        (this._geometries = t),
        (this.renderer = n),
        (this.object = r),
        (this.material = i),
        (this.scene = a),
        (this.camera = o),
        (this.lightsNode = s),
        (this.context = c),
        (this.geometry = r.geometry),
        (this.version = i.version),
        (this.drawRange = null),
        (this.attributes = null),
        (this.attributesId = null),
        (this.pipeline = null),
        (this.group = null),
        (this.vertexBuffers = null),
        (this.drawParams = null),
        (this.bundle = null),
        (this.clippingContext = l),
        (this.clippingContextCacheKey = l === null ? `` : l.cacheKey),
        (this.initialNodesCacheKey = this.getDynamicCacheKey()),
        (this.initialCacheKey = this.getCacheKey()),
        (this._nodeBuilderState = null),
        (this._bindings = null),
        (this._monitor = null),
        (this._sourceMaterial = n._currentSourceMaterial),
        (this.onDispose = null),
        (this.isRenderObject = !0),
        (this.onMaterialDispose = () => {
          this.dispose();
        }),
        (this.onGeometryDispose = () => {
          ((this.attributes = null), (this.attributesId = null));
        }),
        (this.onObjectDispose = () => {
          this.dispose();
        }),
        this.object.addEventListener(`dispose`, this.onObjectDispose),
        this.material.addEventListener(`dispose`, this.onMaterialDispose),
        this.geometry.addEventListener(`dispose`, this.onGeometryDispose),
        this._sourceMaterial !== null &&
          this._sourceMaterial.addEventListener(`dispose`, this.onMaterialDispose));
    }
    updateClipping(e) {
      this.clippingContext = e;
    }
    get clippingNeedsUpdate() {
      return this.clippingContext === null || this.clippingContext.cacheKey === this.clippingContextCacheKey
        ? !1
        : ((this.clippingContextCacheKey = this.clippingContext.cacheKey), !0);
    }
    get hardwareClippingPlanes() {
      return this.getNodeBuilderState().hardwareClipping === !0 ? this.clippingContext.unionClippingCount : 0;
    }
    getNodeBuilderState() {
      return (this._nodeBuilderState ||= this._nodes.getForRender(this));
    }
    getMonitor() {
      return (this._monitor ||= this.getNodeBuilderState().observer);
    }
    getBindings() {
      return (this._bindings ||= this.getNodeBuilderState().createBindings());
    }
    getBindingGroup(e) {
      for (let t of this.getBindings()) if (t.name === e) return t;
    }
    getIndex() {
      return this._geometries.getIndex(this);
    }
    getIndirect() {
      return this._geometries.getIndirect(this);
    }
    getIndirectOffset() {
      return this._geometries.getIndirectOffset(this);
    }
    getChainArray() {
      return [this.object, this.material, this.context, this.lightsNode];
    }
    setGeometry(e) {
      ((this.geometry = e), (this.attributes = null), (this.attributesId = null));
    }
    getAttributes() {
      if (this.attributes !== null) return this.attributes;
      let e = this.getNodeBuilderState().nodeAttributes,
        t = this.geometry,
        n = [],
        r = new Set(),
        i = {};
      for (let a of e) {
        let e;
        if (
          (a.node && a.node.attribute
            ? (e = a.node.attribute)
            : ((e = t.getAttribute(a.name)),
              e !== void 0 &&
                (e.isInterleavedBufferAttribute ? (i[a.name] = e.data.uuid) : (i[a.name] = e.id))),
          e === void 0)
        )
          continue;
        n.push(e);
        let o = e.isInterleavedBufferAttribute ? e.data : e;
        r.add(o);
      }
      return (
        (this.attributes = n),
        (this.attributesId = i),
        (this.vertexBuffers = Array.from(r.values())),
        n
      );
    }
    getVertexBuffers() {
      return (this.vertexBuffers === null && this.getAttributes(), this.vertexBuffers);
    }
    getDrawParameters() {
      let { object: e, material: t, geometry: n, group: r, drawRange: i } = this,
        a = (this.drawParams ||= { vertexCount: 0, firstVertex: 0, instanceCount: 0, firstInstance: 0 }),
        o = this.getIndex(),
        s = o !== null,
        c = 1;
      if (
        (n.isInstancedBufferGeometry === !0
          ? (c = n.instanceCount)
          : e.count !== void 0 && (c = Math.max(0, e.count)),
        c === 0)
      )
        return null;
      if (((a.instanceCount = c), e.isBatchedMesh === !0)) return a;
      let l = 1;
      t.wireframe === !0 && !e.isPoints && !e.isLineSegments && !e.isLine && !e.isLineLoop && (l = 2);
      let u = i.start * l,
        d = (i.start + i.count) * l;
      r !== null && ((u = Math.max(u, r.start * l)), (d = Math.min(d, (r.start + r.count) * l)));
      let f = n.attributes.position,
        p = 1 / 0;
      (s ? (p = o.count) : f != null && (p = f.count), (u = Math.max(u, 0)), (d = Math.min(d, p)));
      let m = d - u;
      return m < 0 || m === 1 / 0 ? null : ((a.vertexCount = m), (a.firstVertex = u), a);
    }
    getGeometryCacheKey() {
      let { geometry: e } = this,
        t = ``;
      for (let n of Object.keys(e.attributes).sort()) {
        let r = e.attributes[n];
        ((t += n + `,`),
          r.data && (t += r.data.stride + `,`),
          r.offset && (t += r.offset + `,`),
          r.itemSize && (t += r.itemSize + `,`),
          r.normalized && (t += `n,`));
      }
      for (let n of Object.keys(e.morphAttributes).sort()) {
        let r = e.morphAttributes[n];
        t += `morph-` + n + `,`;
        for (let e = 0, n = r.length; e < n; e++) {
          let n = r[e];
          t += n.id + `,`;
        }
      }
      return (e.index && (t += `index,`), t);
    }
    getMaterialCacheKey() {
      let { object: e, material: t, renderer: n } = this,
        r = t.customProgramCacheKey();
      for (let e of oC(t)) {
        if (/^(is[A-Z]|_)|^(visible|version|uuid|name|opacity|userData)$/.test(e)) continue;
        let i = t[e],
          a;
        if (i !== null) {
          let t = typeof i;
          t === `number`
            ? (a = e === `side` ? String(i) : i === 0 ? `0` : `1`)
            : t === `object`
              ? ((a = `{`),
                i.isTexture &&
                  ((a += i.mapping),
                  n.backend.isWebGPUBackend === !0 &&
                    ((a += i.magFilter), (a += i.minFilter), (a += i.wrapS), (a += i.wrapT), (a += i.wrapR))),
                (a += `}`))
              : (a = String(i));
        } else a = String(i);
        r += a + `,`;
      }
      return (
        (r += this.clippingContextCacheKey + `,`),
        e.geometry && (r += this.getGeometryCacheKey()),
        e.skeleton && (r += e.skeleton.bones.length + `,`),
        e.isBatchedMesh &&
          ((r += e._matricesTexture.uuid + `,`),
          e._colorsTexture !== null && (r += e._colorsTexture.uuid + `,`)),
        (e.isInstancedMesh || e.count > 1) && (r += e.uuid + `,`),
        (r += this.context.id + `,`),
        (r += e.receiveShadow + `,`),
        Mc(r)
      );
    }
    get needsGeometryUpdate() {
      if (this.geometry.id !== this.object.geometry.id) return !0;
      if (this.attributes !== null) {
        let e = this.attributesId;
        for (let t in e) {
          let n = this.geometry.getAttribute(t);
          if (n === void 0) return !0;
          let r = n.isInterleavedBufferAttribute ? n.data.uuid : n.id;
          if (e[t] !== r) return !0;
        }
      }
      return !1;
    }
    get needsUpdate() {
      return this.initialNodesCacheKey !== this.getDynamicCacheKey() || this.clippingNeedsUpdate;
    }
    getDynamicCacheKey() {
      let e = 0;
      return (
        this.material.isShadowPassMaterial !== !0 &&
          (e = this._nodes.getCacheKey(this.scene, this.lightsNode)),
        this.camera.isArrayCamera && (e = Pc(e, this.camera.cameras.length)),
        this.object.receiveShadow && (e = Pc(e, 1)),
        (e = Pc(e, this.renderer.contextNode.id, this.renderer.contextNode.version)),
        e
      );
    }
    getCacheKey() {
      return this.getMaterialCacheKey() + this.getDynamicCacheKey();
    }
    dispose() {
      (this.object.removeEventListener(`dispose`, this.onObjectDispose),
        this.material.removeEventListener(`dispose`, this.onMaterialDispose),
        this.geometry.removeEventListener(`dispose`, this.onGeometryDispose),
        this._sourceMaterial !== null &&
          this._sourceMaterial.removeEventListener(`dispose`, this.onMaterialDispose),
        this.onDispose());
    }
  },
  cC = [],
  lC = class {
    constructor(e, t, n, r, i, a) {
      ((this.renderer = e),
        (this.nodes = t),
        (this.geometries = n),
        (this.pipelines = r),
        (this.bindings = i),
        (this.info = a),
        (this._chainMaps = {}),
        (this._renderObjects = new Set()));
    }
    get(e, t, n, r, i, a, o, s) {
      let c = this.getChainMap(s);
      ((cC[0] = e), (cC[1] = t), (cC[2] = a), (cC[3] = i));
      let l = c.get(cC);
      return (
        l === void 0
          ? ((l = this.createRenderObject(
              this.nodes,
              this.geometries,
              this.renderer,
              e,
              t,
              n,
              r,
              i,
              a,
              o,
              s,
            )),
            c.set(cC, l))
          : ((l.camera = r),
            l.updateClipping(o),
            l.needsGeometryUpdate && l.setGeometry(e.geometry),
            (l.version !== t.version || l.needsUpdate) &&
              (l.initialCacheKey === l.getCacheKey()
                ? (l.version = t.version)
                : (l.dispose(), (l = this.get(e, t, n, r, i, a, o, s))))),
        (cC[0] = null),
        (cC[1] = null),
        (cC[2] = null),
        (cC[3] = null),
        l
      );
    }
    getChainMap(e = `default`) {
      return this._chainMaps[e] || (this._chainMaps[e] = new rC());
    }
    dispose() {
      for (let e of this._renderObjects) e.dispose();
      (this._renderObjects.clear(), (this._chainMaps = {}));
    }
    createRenderObject(e, t, n, r, i, a, o, s, c, l, u) {
      let d = this.getChainMap(u),
        f = new sC(e, t, n, r, i, a, o, s, c, l);
      return (
        (f.onDispose = () => {
          (this.pipelines.delete(f),
            this.bindings.deleteForRender(f),
            this.nodes.delete(f),
            d.delete(f.getChainArray()),
            this._renderObjects.delete(f));
        }),
        this._renderObjects.add(f),
        f
      );
    }
  },
  uC = class {
    constructor() {
      this.data = new WeakMap();
    }
    get(e) {
      let t = this.data.get(e);
      return (t === void 0 && ((t = {}), this.data.set(e, t)), t);
    }
    delete(e) {
      let t = null;
      return (this.data.has(e) && ((t = this.data.get(e)), this.data.delete(e)), t);
    }
    has(e) {
      return this.data.has(e);
    }
    dispose() {
      this.data = new WeakMap();
    }
  },
  dC = { VERTEX: 1, INDEX: 2, STORAGE: 3, INDIRECT: 4 },
  fC = 16,
  pC = class extends uC {
    constructor(e, t) {
      (super(), (this.backend = e), (this.info = t));
    }
    delete(e) {
      let t = super.delete(e);
      return (t !== null && (this.backend.destroyAttribute(e), this.info.destroyAttribute(e)), t);
    }
    update(e, t) {
      let n = this.get(e);
      if (n.version === void 0)
        (t === dC.VERTEX
          ? (this.backend.createAttribute(e), this.info.createAttribute(e))
          : t === dC.INDEX
            ? (this.backend.createIndexAttribute(e), this.info.createIndexAttribute(e))
            : t === dC.STORAGE
              ? (this.backend.createStorageAttribute(e), this.info.createStorageAttribute(e))
              : t === dC.INDIRECT &&
                (this.backend.createIndirectStorageAttribute(e), this.info.createIndirectStorageAttribute(e)),
          (n.version = this._getBufferAttribute(e).version));
      else {
        let t = this._getBufferAttribute(e);
        (n.version < t.version || t.usage === 35048) &&
          (this.backend.updateAttribute(e), (n.version = t.version));
      }
    }
    _getBufferAttribute(e) {
      return (e.isInterleavedBufferAttribute && (e = e.data), e);
    }
  };
