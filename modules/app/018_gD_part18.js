// bytes 637490-668850 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
Jj.isNodeFunctionInput = !0;
var Yj = class extends gk {
    static get type() {
      return `AmbientLightNode`;
    }
    constructor(e = null) {
      super(e);
    }
    setup({ context: e }) {
      e.irradiance.addAssign(this.colorNode);
    }
  },
  Xj = class extends gk {
    static get type() {
      return `DirectionalLightNode`;
    }
    constructor(e = null) {
      super(e);
    }
    setupDirect() {
      let e = this.colorNode;
      return { lightDirection: kO(this.light), lightColor: e };
    }
  },
  Zj = class extends gk {
    static get type() {
      return `HemisphereLightNode`;
    }
    constructor(e = null) {
      (super(e),
        (this.lightPositionNode = EO(e)),
        (this.lightDirectionNode = this.lightPositionNode.normalize()),
        (this.groundColorNode = bd(new dr()).setGroup(_d)));
    }
    update(e) {
      let { light: t } = this;
      (super.update(e),
        (this.lightPositionNode.object3d = t),
        this.groundColorNode.value.copy(t.groundColor).multiplyScalar(t.intensity));
    }
    setup(e) {
      let { colorNode: t, groundColorNode: n, lightDirectionNode: r } = this,
        i = lp(n, t, Dg.dot(r).mul(0.5).add(0.5));
      e.context.irradiance.addAssign(i);
    }
  },
  Qj = class extends gk {
    static get type() {
      return `SpotLightNode`;
    }
    constructor(e = null) {
      (super(e),
        (this.coneCosNode = bd(0).setGroup(_d)),
        (this.penumbraCosNode = bd(0).setGroup(_d)),
        (this.cutoffDistanceNode = bd(0).setGroup(_d)),
        (this.decayExponentNode = bd(0).setGroup(_d)),
        (this.colorNode = bd(this.color).setGroup(_d)));
    }
    update(e) {
      super.update(e);
      let { light: t } = this;
      ((this.coneCosNode.value = Math.cos(t.angle)),
        (this.penumbraCosNode.value = Math.cos(t.angle * (1 - t.penumbra))),
        (this.cutoffDistanceNode.value = t.distance),
        (this.decayExponentNode.value = t.decay));
    }
    getSpotAttenuation(e, t) {
      let { coneCosNode: n, penumbraCosNode: r } = this;
      return pp(n, r, t);
    }
    getLightCoord(e) {
      let t = e.getNodeProperties(this),
        n = t.projectionUV;
      return (n === void 0 && ((n = TO(this.light, e.context.positionWorld)), (t.projectionUV = n)), n);
    }
    setupDirect(e) {
      let { colorNode: t, cutoffDistanceNode: n, decayExponentNode: r, light: i } = this,
        a = this.getLightVector(e),
        o = a.normalize(),
        s = o.dot(kO(i)),
        c = this.getSpotAttenuation(e, s),
        l = _k({ lightDistance: a.length(), cutoffDistance: n, decayExponent: r }),
        u = t.mul(c).mul(l),
        d,
        f;
      return (
        i.colorNode
          ? ((f = this.getLightCoord(e)), (d = i.colorNode(f)))
          : i.map && ((f = this.getLightCoord(e)), (d = Jm(i.map, f.xy).onRenderUpdate(() => i.map))),
        d && (u = f.mul(2).sub(1).abs().lessThan(1).all().select(u.mul(d), u)),
        { lightColor: u, lightDirection: o }
      );
    }
  },
  $j = class extends Qj {
    static get type() {
      return `IESSpotLightNode`;
    }
    constructor(e = null) {
      (super(e), (this._iesTextureNode = null));
    }
    getSpotAttenuation(e, t) {
      let n = this.light.iesMap,
        r = null;
      if (n && n.isTexture === !0) {
        let e = t.acos().mul(1 / Math.PI);
        ((this._iesTextureNode = Jm(n, hu(e, 0), 0)), (r = this._iesTextureNode.r));
      } else r = super.getSpotAttenuation(e, t);
      return r;
    }
    update(e) {
      (super.update(e),
        this._iesTextureNode !== null &&
          this.light.iesMap &&
          (this._iesTextureNode.value = this.light.iesMap));
    }
  },
  eM = class extends gk {
    static get type() {
      return `LightProbeNode`;
    }
    constructor(e = null) {
      super(e);
      let t = [];
      for (let e = 0; e < 9; e++) t.push(new N());
      this.lightProbe = ih(t);
    }
    update(e) {
      let { light: t } = this;
      super.update(e);
      for (let e = 0; e < 9; e++)
        this.lightProbe.array[e].copy(t.sh.coefficients[e]).multiplyScalar(t.intensity);
    }
    setup(e) {
      let t = cj(Dg, this.lightProbe);
      e.context.irradiance.addAssign(t);
    }
  },
  tM = P(([e, t]) => {
    let n = e.abs().sub(t);
    return Pf(qf(n, 0)).add(Kf(qf(n.x, n.y), 0));
  }),
  nM = class extends Qj {
    static get type() {
      return `ProjectorLightNode`;
    }
    update(e) {
      super.update(e);
      let t = this.light;
      if (
        ((this.penumbraCosNode.value = Math.min(Math.cos(t.angle * (1 - t.penumbra)), 0.99999)),
        t.aspect === null)
      ) {
        let e = 1;
        (t.map !== null && (e = t.map.width / t.map.height), (t.shadow.aspect = e));
      } else t.shadow.aspect = t.aspect;
    }
    getSpotAttenuation(e) {
      let t = F(0),
        n = this.penumbraCosNode,
        r = wO(this.light).mul(e.context.positionWorld || pg);
      return (
        uu(r.w.greaterThan(0), () => {
          let e = tM(r.xyz.div(r.w).xy.sub(hu(0.5)), hu(0.5)),
            i = jd(-1, kd(1, Of(n)).sub(1));
          t.assign(dp(e.mul(-2).mul(i)));
        }),
        t
      );
    }
  },
  rM = new An(),
  iM = new An(),
  aM = null,
  oM = class extends gk {
    static get type() {
      return `RectAreaLightNode`;
    }
    constructor(e = null) {
      (super(e),
        (this.halfHeight = bd(new N()).setGroup(_d)),
        (this.halfWidth = bd(new N()).setGroup(_d)),
        (this.updateType = Xc.RENDER));
    }
    update(e) {
      super.update(e);
      let { light: t } = this,
        n = e.camera.matrixWorldInverse;
      (iM.identity(),
        rM.copy(t.matrixWorld),
        rM.premultiply(n),
        iM.extractRotation(rM),
        this.halfWidth.value.set(t.width * 0.5, 0, 0),
        this.halfHeight.value.set(0, t.height * 0.5, 0),
        this.halfWidth.value.applyMatrix4(iM),
        this.halfHeight.value.applyMatrix4(iM));
    }
    setupDirectRectArea(e) {
      let t, n;
      e.isAvailable(`float32Filterable`)
        ? ((t = Jm(aM.LTC_FLOAT_1)), (n = Jm(aM.LTC_FLOAT_2)))
        : ((t = Jm(aM.LTC_HALF_1)), (n = Jm(aM.LTC_HALF_2)));
      let { colorNode: r, light: i } = this;
      return {
        lightColor: r,
        lightPosition: OO(i),
        halfWidth: this.halfWidth,
        halfHeight: this.halfHeight,
        ltc_1: t,
        ltc_2: n,
      };
    }
    static setLTC(e) {
      aM = e;
    }
  },
  sM = class {
    parseFunction() {
      Et(`Abstract function.`);
    }
  },
  cM = class {
    constructor(e, t, n = ``, r = ``) {
      ((this.type = e), (this.inputs = t), (this.name = n), (this.precision = r));
    }
    getCode() {
      Et(`Abstract function.`);
    }
  };
cM.isNodeFunction = !0;
var lM = /^\s*(highp|mediump|lowp)?\s*([a-z_0-9]+)\s*([a-z_0-9]+)?\s*\(([\s\S]*?)\)/i,
  uM = /[a-z_0-9]+/gi,
  dM = `#pragma main`,
  fM = (e) => {
    e = e.trim();
    let t = e.indexOf(dM),
      n = (t === -1 ? e : e.slice(t + 12)).replace(/^(?:\s*\/\/[^\r\n]*|\s*\/\*[\s\S]*?\*\/|\s*)+/, ``),
      r = n.match(lM);
    if (r !== null && r.length === 5) {
      let i = r[4],
        a = [],
        o = null;
      for (; (o = uM.exec(i)) !== null;) a.push(o);
      let s = [],
        c = 0;
      for (; c < a.length;) {
        let e = a[c][0] === `const`;
        e === !0 && c++;
        let t = a[c][0];
        t === `in` || t === `out` || t === `inout` ? c++ : (t = ``);
        let n = a[c++][0],
          r = Number.parseInt(a[c][0]);
        Number.isNaN(r) === !1 ? c++ : (r = null);
        let i = a[c++][0];
        s.push(new Jj(n, i, r, t, e));
      }
      let l = n.substring(r[0].length),
        u = r[3] === void 0 ? `` : r[3];
      return {
        type: r[2],
        inputs: s,
        name: u,
        precision: r[1] === void 0 ? `` : r[1],
        inputsCode: i,
        blockCode: l,
        headerCode: t === -1 ? `` : e.slice(0, t),
      };
    }
    throw Error(`THREE.FunctionNode: Function is not a GLSL code.`);
  },
  pM = class extends cM {
    constructor(e) {
      let { type: t, inputs: n, name: r, precision: i, inputsCode: a, blockCode: o, headerCode: s } = fM(e);
      (super(t, n, r, i), (this.inputsCode = a), (this.blockCode = o), (this.headerCode = s));
    }
    getCode(e = this.name) {
      let t,
        n = this.blockCode;
      if (n !== ``) {
        let { type: r, inputsCode: i, headerCode: a, precision: o } = this,
          s = `${r} ${e} ( ${i.trim()} )`;
        (o !== `` && (s = `${o} ${s}`), (t = a + s + n));
      } else t = ``;
      return t;
    }
  },
  mM = class extends sM {
    parseFunction(e) {
      return new pM(e);
    }
  },
  hM = [],
  gM = [],
  _M = bd(0, `int`).setGroup(_d),
  vM = class extends uC {
    constructor(e, t) {
      (super(),
        (this.renderer = e),
        (this.backend = t),
        (this.nodeFrame = new qj()),
        (this.nodeBuilderCache = new Map()),
        (this.callHashCache = new rC()),
        (this.groupsData = new rC()),
        (this._buildQueue = []),
        (this._buildInProgress = !1),
        (this.cacheLib = {}));
    }
    updateGroup(e) {
      let t = e.groupNode;
      if (t.updateType === Xc.OBJECT) return !0;
      ((hM[0] = t), (hM[1] = e));
      let n = this.groupsData.get(hM);
      return (
        n === void 0 && this.groupsData.set(hM, (n = {})),
        (hM[0] = null),
        (hM[1] = null),
        n.version !== t.version && ((n.version = t.version), !0)
      );
    }
    getForRenderCacheKey(e) {
      return e.initialCacheKey;
    }
    _createNodeBuilder(e, t) {
      let n = this.backend.createNodeBuilder(e.object, this.renderer),
        r = this.renderer.debug.onNodeBuilderCreated;
      return (
        r !== null && r(n, e),
        (n.scene = e.scene),
        (n.material = t),
        (n.camera = e.camera),
        (n.context.material = t),
        (n.lightsNode = e.lightsNode),
        (n.environmentNode = this.getEnvironmentNode(e.scene)),
        (n.fogNode = this.getFogNode(e.scene)),
        (n.clippingContext = e.clippingContext),
        this.renderer.getOutputRenderTarget() &&
          this.renderer.getOutputRenderTarget().multiview &&
          n.enableMultiview(),
        n
      );
    }
    getForRender(e, t = !1) {
      let n = this.get(e),
        r = n.nodeBuilderState;
      if (r === void 0) {
        let { nodeBuilderCache: i } = this,
          a = this.getForRenderCacheKey(e);
        if (((r = i.get(a)), r === void 0)) {
          let o = async () => {
            let n = this._createNodeBuilder(e, e.material);
            try {
              t ? await n.buildAsync() : n.build();
            } catch (r) {
              ((n = this._createNodeBuilder(e, new Zy())),
                t ? await n.buildAsync() : n.build(),
                Dt(`TSL: ` + r));
            }
            return n;
          };
          if (t)
            return o().then(
              (e) => (
                (r = this._createNodeBuilderState(e)),
                i.set(a, r),
                r.usedTimes++,
                (n.nodeBuilderState = r),
                r
              ),
            );
          {
            let t = this._createNodeBuilder(e, e.material);
            try {
              t.build();
            } catch (n) {
              ((t = this._createNodeBuilder(e, new Zy())), t.build());
              let r = n.stackTrace;
              (!r && n.stack && (r = new Ac(n.stack)), Dt(`TSL: ` + n, r));
            }
            ((r = this._createNodeBuilderState(t)), i.set(a, r));
          }
        }
        (r.usedTimes++, (n.nodeBuilderState = r));
      }
      return r;
    }
    getForRenderAsync(e) {
      let t = this.getForRender(e, !0);
      return t.then ? t : Promise.resolve(t);
    }
    getForRenderDeferred(e) {
      let t = this.get(e);
      if (t.nodeBuilderState !== void 0) return t.nodeBuilderState;
      let n = this.getForRenderCacheKey(e),
        r = this.nodeBuilderCache.get(n);
      return r === void 0
        ? (t.pendingBuild !== !0 &&
            ((t.pendingBuild = !0),
            this._buildQueue.push(() =>
              this.getForRenderAsync(e).then(() => {
                t.pendingBuild = !1;
              }),
            ),
            this._processBuildQueue()),
          null)
        : (r.usedTimes++, (t.nodeBuilderState = r), r);
    }
    _processBuildQueue() {
      this._buildInProgress ||
        this._buildQueue.length === 0 ||
        ((this._buildInProgress = !0),
        this._buildQueue
          .shift()()
          .then(() => {
            ((this._buildInProgress = !1), this._processBuildQueue());
          }));
    }
    delete(e) {
      if (e.isRenderObject) {
        let t = this.get(e).nodeBuilderState;
        t !== void 0 &&
          (t.usedTimes--, t.usedTimes === 0 && this.nodeBuilderCache.delete(this.getForRenderCacheKey(e)));
      }
      return super.delete(e);
    }
    getForCompute(e, t = !1) {
      let n = this.get(e),
        r = n.nodeBuilderState;
      if (r === void 0 || n.version !== e.version) {
        let i = this.backend.createNodeBuilder(null, this.renderer);
        i.compute = e;
        let a = this.renderer.debug.onNodeBuilderCreated;
        if ((a !== null && a(i, e), t))
          return i
            .buildAsync()
            .then(
              () => (
                (r = this._createNodeBuilderState(i)),
                (n.nodeBuilderState = r),
                (n.version = e.version),
                r
              ),
            );
        (i.build(), (r = this._createNodeBuilderState(i)), (n.nodeBuilderState = r), (n.version = e.version));
      }
      return r;
    }
    getForComputeAsync(e) {
      let t = this.getForCompute(e, !0);
      return t.then ? t : Promise.resolve(t);
    }
    _createNodeBuilderState(e) {
      return new pj(
        e.vertexShader,
        e.fragmentShader,
        e.computeShader,
        e.getAttributesArray(),
        e.getBindings(),
        e.updateNodes,
        e.updateBeforeNodes,
        e.updateAfterNodes,
        e.observer,
        e.hardwareClipping,
        e.transforms,
      );
    }
    getEnvironmentNode(e) {
      if (this.renderer.lighting.enabled === !1) return null;
      this.updateEnvironment(e);
      let t = null;
      if (e.environmentNode && e.environmentNode.isNode) t = e.environmentNode;
      else {
        let n = this.get(e);
        n.environmentNode && (t = n.environmentNode);
      }
      return t;
    }
    getBackgroundNode(e) {
      this.updateBackground(e);
      let t = null;
      if (e.backgroundNode && e.backgroundNode.isNode) t = e.backgroundNode;
      else {
        let n = this.get(e);
        n.backgroundNode && (t = n.backgroundNode);
      }
      return t;
    }
    getFogNode(e) {
      return (this.updateFog(e), e.fogNode || this.get(e).fogNode || null);
    }
    getCacheKey(e, t) {
      ((hM[0] = e), (hM[1] = t));
      let n = this.renderer.info.calls,
        r = this.callHashCache.get(hM) || {};
      if (r.callId !== n) {
        if (
          (gM.push(
            this.renderer.getOutputRenderTarget() && this.renderer.getOutputRenderTarget().multiview ? 1 : 0,
          ),
          gM.push(+!!this.renderer.lighting.enabled),
          this.renderer.lighting.enabled)
        ) {
          (gM.push(t.getCacheKey(!0)),
            gM.push(+!!this.renderer.shadowMap.enabled),
            gM.push(this.renderer.shadowMap.type));
          let n = this.getEnvironmentNode(e);
          n && gM.push(n.getCacheKey());
        }
        let i = this.getFogNode(e);
        (i && gM.push(i.getCacheKey()),
          (r.callId = n),
          (r.cacheKey = Nc(gM)),
          this.callHashCache.set(hM, r),
          (gM.length = 0));
      }
      return ((hM[0] = null), (hM[1] = null), r.cacheKey);
    }
    get isToneMappingState() {
      return !this.renderer.getRenderTarget();
    }
    updateBackground(e) {
      let t = this.get(e),
        n = e.background;
      if (n) {
        let r =
          (e.backgroundBlurriness === 0 && t.backgroundBlurriness > 0) ||
          (e.backgroundBlurriness > 0 && t.backgroundBlurriness === 0);
        (t.background !== n || r) &&
          ((t.backgroundNode = this.getCacheNode(
            `background`,
            n,
            () => {
              if (n.isCubeTexture === !0 || n.mapping === 303 || n.mapping === 304 || n.mapping === 306) {
                if (e.backgroundBlurriness > 0 || n.mapping === 306) return kS(n);
                {
                  let e;
                  return ((e = n.isCubeTexture === !0 ? Wg(n) : Jm(n)), vb(e));
                }
              }
              if (n.isTexture === !0) return Jm(n, uh.flipY()).setUpdateMatrix(!0);
              n.isColor !== !0 && Dt(`WebGPUNodes: Unsupported background configuration.`, n);
            },
            r,
          )),
          (t.background = n),
          (t.backgroundBlurriness = e.backgroundBlurriness));
      } else t.backgroundNode && (delete t.backgroundNode, delete t.background);
    }
    getCacheNode(e, t, n, r = !1) {
      let i = this.cacheLib[e] || (this.cacheLib[e] = new WeakMap()),
        a = i.get(t);
      if (a === void 0 || r) {
        if (a === void 0 && t.isTexture === !0) {
          let e = () => {
            t.removeEventListener(`dispose`, e);
            let n = i.get(t);
            n !== void 0 && (i.delete(t), n.dispose());
          };
          t.addEventListener(`dispose`, e);
        }
        ((a = n()), i.set(t, a));
      }
      return a;
    }
    updateFog(e) {
      let t = this.get(e),
        n = e.fog;
      n
        ? t.fog !== n &&
          ((t.fogNode = this.getCacheNode(`fog`, n, () => {
            if (n.isFogExp2)
              return bD(qg(`color`, `color`, n).setGroup(_d), vD(qg(`density`, `float`, n).setGroup(_d)));
            if (n.isFog)
              return bD(
                qg(`color`, `color`, n).setGroup(_d),
                _D(qg(`near`, `float`, n).setGroup(_d), qg(`far`, `float`, n).setGroup(_d)),
              );
            Dt(`Renderer: Unsupported fog configuration.`, n);
          })),
          (t.fog = n))
        : (delete t.fogNode, delete t.fog);
    }
    updateEnvironment(e) {
      let t = this.get(e),
        n = e.environment;
      n
        ? t.environment !== n &&
          ((t.environmentNode = this.getCacheNode(`environment`, n, () => {
            if (n.isCubeTexture === !0) return Wg(n);
            if (n.isTexture === !0) return Jm(n);
            Dt(`Nodes: Unsupported environment configuration.`, n);
          })),
          (t.environment = n))
        : t.environmentNode && (delete t.environmentNode, delete t.environment);
    }
    getNodeFrame(e = this.renderer, t = null, n = null, r = null, i = null, a = null) {
      let o = this.nodeFrame;
      return (
        (o.renderer = e),
        (o.scene = t),
        (o.object = n),
        (o.camera = r),
        (o.material = i),
        (o.compute = a),
        o
      );
    }
    getNodeFrameForRender(e) {
      return this.getNodeFrame(e.renderer, e.scene, e.object, e.camera, e.material);
    }
    getNodeFrameForCompute(e) {
      return this.getNodeFrame(this.renderer, null, null, null, null, e);
    }
    getOutputCacheKey() {
      let e = this.renderer;
      return e.toneMapping + `,` + e.currentColorSpace + `,` + e.xr.isPresenting;
    }
    getOutputNode(e) {
      let t = this.renderer,
        n;
      return (
        (n = e.isArrayTexture
          ? this.backend.isWebGLBackend
            ? Jm(e, uh).depth(ah(`gl_ViewID_OVR`)).renderOutput(t.toneMapping, t.currentColorSpace)
            : Jm(e, uh).depth(_M).renderOutput(t.toneMapping, t.currentColorSpace)
          : Jm(e, uh).renderOutput(t.toneMapping, t.currentColorSpace)),
        n
      );
    }
    setOutputLayerIndex(e) {
      _M.value = e;
    }
    updateBefore(e) {
      let t = e.getNodeBuilderState();
      for (let n of t.updateBeforeNodes) this.getNodeFrameForRender(e).updateBeforeNode(n);
    }
    updateAfter(e) {
      let t = e.getNodeBuilderState();
      for (let n of t.updateAfterNodes) this.getNodeFrameForRender(e).updateAfterNode(n);
    }
    updateBeforeForCompute(e) {
      let t = this.getForCompute(e);
      for (let n of t.updateBeforeNodes) this.getNodeFrameForCompute(e).updateBeforeNode(n);
    }
    updateAfterForCompute(e) {
      let t = this.getForCompute(e);
      for (let n of t.updateAfterNodes) this.getNodeFrameForCompute(e).updateAfterNode(n);
    }
    updateForCompute(e) {
      let t = this.getNodeFrame(),
        n = this.getForCompute(e);
      for (let e of n.updateNodes) t.updateNode(e);
    }
    updateForRender(e) {
      let t = this.getNodeFrameForRender(e),
        n = e.getNodeBuilderState();
      for (let e of n.updateNodes) t.updateNode(e);
    }
    needsRefresh(e) {
      let t = this.getNodeFrameForRender(e);
      return e.getMonitor().needsRefresh(e, t);
    }
    dispose() {
      (super.dispose(),
        (this.nodeFrame = new qj()),
        (this.nodeBuilderCache = new Map()),
        (this.cacheLib = {}));
    }
  },
  yM = new bi(),
  bM = 0,
  xM = class e {
    constructor(e = null) {
      ((this.id = bM++),
        (this.version = 0),
        (this.clipIntersection = null),
        (this.cacheKey = ``),
        (this.shadowPass = !1),
        (this.viewMatrix = new An()),
        (this.viewNormalMatrix = new un()),
        (this.clippingGroupContexts = new WeakMap()),
        (this.intersectionPlanes = []),
        (this.unionPlanes = []),
        (this.parentVersion = null),
        e !== null &&
          ((this.viewMatrix = e.viewMatrix),
          (this.viewNormalMatrix = e.viewNormalMatrix),
          (this.clippingGroupContexts = e.clippingGroupContexts),
          (this.shadowPass = e.shadowPass)));
    }
    projectPlanes(e, t, n) {
      let r = e.length;
      for (let i = 0; i < r; i++) {
        yM.copy(e[i]).applyMatrix4(this.viewMatrix, this.viewNormalMatrix);
        let r = t[n + i],
          a = yM.normal;
        ((r.x = -a.x), (r.y = -a.y), (r.z = -a.z), (r.w = yM.constant));
      }
    }
    updateGlobal(e, t) {
      ((this.shadowPass = e.overrideMaterial !== null && e.overrideMaterial.isShadowPassMaterial),
        this.viewMatrix.copy(t.matrixWorldInverse),
        this.viewNormalMatrix.getNormalMatrix(this.viewMatrix));
    }
    update(e, t) {
      let n = !1;
      (e.version !== this.parentVersion &&
        ((this.intersectionPlanes = Array.from(e.intersectionPlanes)),
        (this.unionPlanes = Array.from(e.unionPlanes)),
        (this.parentVersion = e.version)),
        this.clipIntersection !== t.clipIntersection &&
          ((this.clipIntersection = t.clipIntersection),
          this.clipIntersection
            ? (this.unionPlanes.length = e.unionPlanes.length)
            : (this.intersectionPlanes.length = e.intersectionPlanes.length)));
      let r = t.clippingPlanes,
        i = r.length,
        a,
        o;
      if (
        (this.clipIntersection
          ? ((a = this.intersectionPlanes), (o = e.intersectionPlanes.length))
          : ((a = this.unionPlanes), (o = e.unionPlanes.length)),
        a.length !== o + i)
      ) {
        a.length = o + i;
        for (let e = 0; e < i; e++) a[o + e] = new En();
        n = !0;
      }
      (this.projectPlanes(r, a, o),
        n &&
          (this.version++,
          (this.cacheKey = `${this.id}:${this.intersectionPlanes.length}:${this.unionPlanes.length}`)));
    }
    getGroupContext(t) {
      if (this.shadowPass && !t.clipShadows) return this;
      let n = this.clippingGroupContexts.get(t);
      return (
        n === void 0 && ((n = new e(this)), this.clippingGroupContexts.set(t, n)),
        n.update(this, t),
        n
      );
    }
    get unionClippingCount() {
      return this.unionPlanes.length;
    }
  },
  SM = class {
    constructor(e, t, n) {
      ((this.bundleGroup = e), (this.camera = t), (this.renderContext = n));
    }
  },
  CM = [],
  wM = class {
    constructor() {
      this.bundles = new rC();
    }
    get(e, t, n) {
      let r = this.bundles;
      ((CM[0] = e), (CM[1] = t), (CM[2] = n));
      let i = r.get(CM);
      return (
        i === void 0 && ((i = new SM(e, t, n)), r.set(CM, i)),
        (CM[0] = null),
        (CM[1] = null),
        (CM[2] = null),
        i
      );
    }
    dispose() {
      this.bundles = new rC();
    }
  },
  TM = class {
    constructor() {
      ((this.lightNodes = new WeakMap()),
        (this.materialNodes = new Map()),
        (this.toneMappingNodes = new Map()));
    }
    fromMaterial(e) {
      if (e.isNodeMaterial) return e;
      let t = null,
        n = this.getMaterialNodeClass(e.type);
      if (n !== null) {
        t = new n();
        for (let n in e) t[n] = e[n];
      }
      return t;
    }
    addToneMapping(e, t) {
      this.addType(e, t, this.toneMappingNodes);
    }
    getToneMappingFunction(e) {
      return this.toneMappingNodes.get(e) || null;
    }
    getMaterialNodeClass(e) {
      return this.materialNodes.get(e) || null;
    }
    addMaterial(e, t) {
      this.addType(e, t, this.materialNodes);
    }
    getLightNodeClass(e) {
      return this.lightNodes.get(e) || null;
    }
    addLight(e, t) {
      this.addClass(e, t, this.lightNodes);
    }
    addType(e, t, n) {
      if (n.has(t)) {
        Et(`Redefinition of node ${t}`);
        return;
      }
      if (typeof e != `function`) throw Error(`THREE.NodeLibrary: Node class ${e.name} is not a class.`);
      if (typeof t == `function` || typeof t == `object`)
        throw Error(`THREE.NodeLibrary: Base class ${t} is not a class.`);
      n.set(t, e);
    }
    addClass(e, t, n) {
      if (n.has(t)) {
        Et(`Redefinition of node ${t.name}`);
        return;
      }
      if (typeof e != `function`) throw Error(`THREE.NodeLibrary: Node class ${e.name} is not a class.`);
      if (typeof t != `function`) throw Error(`THREE.NodeLibrary: Base class ${t.name} is not a class.`);
      n.set(t, e);
    }
  },
  EM = new LO(),
  DM = class {
    constructor() {
      ((this.enabled = !0), (this._cache = []), (this._lightsNodeMap = new WeakMap()));
    }
    createNode(e = []) {
      return new LO().setLights(e);
    }
    getNode(e) {
      if (e.isScene !== !0 && e.isGroup !== !0) return EM;
      let t = this._lightsNodeMap.get(e);
      return (t === void 0 && ((t = this.createNode()), this._lightsNodeMap.set(e, t)), t);
    }
    beginRender(e) {
      this._cache.push(this.getNode(e).getLights());
    }
    finishRender(e) {
      this.getNode(e).setLights(this._cache.pop());
    }
  },
  OM = class extends Dn {
    constructor(e = 1, t = 1, n = {}) {
      (super(e, t, n),
        (this.isXRRenderTarget = !0),
        (this._hasExternalTextures = !1),
        (this._autoAllocateDepthBuffer = !0),
        (this._isOpaqueFramebuffer = !1));
    }
    copy(e) {
      return (
        super.copy(e),
        (this._hasExternalTextures = e._hasExternalTextures),
        (this._autoAllocateDepthBuffer = e._autoAllocateDepthBuffer),
        (this._isOpaqueFramebuffer = e._isOpaqueFramebuffer),
        this
      );
    }
  },
  kM = new N(),
  AM = new N(),
  jM = new WeakMap(),
  MM = class extends jt {
    constructor(e, t = !1) {
      (super(),
        (this.enabled = !1),
        (this.isPresenting = !1),
        (this.cameraAutoUpdate = !0),
        (this._renderer = e),
        (this._cameraL = new Fs()),
        (this._cameraL.viewport = new En()),
        (this._cameraL.matrixWorldAutoUpdate = !1),
        (this._cameraR = new Fs()),
        (this._cameraR.viewport = new En()),
        (this._cameraR.matrixWorldAutoUpdate = !1),
        (this._cameras = [this._cameraL, this._cameraR]),
        (this._cameraXR = new $s()),
        (this._currentDepthNear = null),
        (this._currentDepthFar = null),
        (this._controllers = []),
        (this._controllerInputSources = []),
        (this._xrRenderTarget = null),
        (this._layers = []),
        (this._sessionUsesLayers = !1),
        (this._supportsGlBinding = typeof XRWebGLBinding < `u`),
        (this._supportsWebGPUBinding = globalThis.XRGPUBinding !== void 0),
        (this._createXRLayer = zM.bind(this)),
        (this._gl = null),
        (this._currentAnimationContext = null),
        (this._currentAnimationLoop = null),
        (this._currentPixelRatio = null),
        (this._currentSize = new on()),
        (this._currentCameraSettings = null),
        (this._onSessionEvent = IM.bind(this)),
        (this._onSessionEnd = LM.bind(this)),
        (this._onInputSourcesChange = RM.bind(this)),
        (this._onAnimationFrame = BM.bind(this)),
        (this._referenceSpace = null),
        (this._referenceSpaceType = `local-floor`),
        (this._customReferenceSpace = null),
        (this._framebufferScaleFactor = 1),
        (this._foveation = 1),
        (this._session = null),
        (this._glBaseLayer = null),
        (this._glBinding = null),
        (this._webgpuBinding = null),
        (this._glProjLayer = null),
        (this._xrFrame = null),
        (this._supportsLayers =
          this._supportsGlBinding && `createProjectionLayer` in XRWebGLBinding.prototype),
        (this._useMultiviewIfPossible = t),
        (this._useMultiview = !1));
    }
    getController(e) {
      return this._getController(e).getTargetRaySpace();
    }
    getControllerGrip(e) {
      return this._getController(e).getGripSpace();
    }
    getHand(e) {
      return this._getController(e).getHandSpace();
    }
    getFoveation() {
      return this._foveation;
    }
    setFoveation(e) {
      ((this._foveation = e),
        this._glProjLayer !== null && (this._glProjLayer.fixedFoveation = e),
        this._glBaseLayer !== null &&
          this._glBaseLayer.fixedFoveation !== void 0 &&
          (this._glBaseLayer.fixedFoveation = e));
    }
    getFramebufferScaleFactor() {
      return this._framebufferScaleFactor;
    }
    setFramebufferScaleFactor(e) {
      ((this._framebufferScaleFactor = e),
        this.isPresenting === !0 && Et(`XRManager: Cannot change framebuffer scale while presenting.`));
    }
    getReferenceSpaceType() {
      return this._referenceSpaceType;
    }
    setReferenceSpaceType(e) {
      ((this._referenceSpaceType = e),
        this.isPresenting === !0 && Et(`XRManager: Cannot change reference space type while presenting.`));
    }
    getReferenceSpace() {
      return this._customReferenceSpace || this._referenceSpace;
    }
    setReferenceSpace(e) {
      this._customReferenceSpace = e;
    }
    getCamera() {
      return this._cameraXR;
    }
    getEnvironmentBlendMode() {
      if (this._session !== null) return this._session.environmentBlendMode;
    }
    getBaseLayer() {
      return this._glProjLayer === null ? this._glBaseLayer : this._glProjLayer;
    }
    getBinding() {
      return (
        this._glBinding === null &&
          this._supportsGlBinding &&
          (this._glBinding = new XRWebGLBinding(this._session, this._gl)),
        this._glBinding
      );
    }
    foveateBoundTexture(e) {
      if (
        e === null ||
        e.isPostProcessingRenderTarget !== !0 ||
        this.isPresenting !== !0 ||
        this._glProjLayer === null
      )
        return;
      let t = this._renderer.backend;
      if (t === void 0 || t.isWebGLBackend !== !0 || t.state === null) return;
      let n = this._renderer.getOutputRenderTarget();
      if (n === null || n.isXRRenderTarget !== !0) return;
      let r = this.getBinding();
      if (r === null || typeof r.foveateBoundTexture != `function`) return;
      this._renderer._textures.updateRenderTarget(e);
      let { textureGPU: i, glTextureType: a } = t.get(e.texture);
      if (i !== void 0 && a !== void 0 && e._xrFoveationTextureGPU !== i) {
        ((e._xrFoveationTextureGPU = i), t.state.bindTexture(a, i));
        try {
          r.foveateBoundTexture(a, this.getFoveation());
        } catch (e) {
          Ot(`XRManager: Unable to foveate bound XR post-processing texture. ${e.name}: ${e.message}`);
        } finally {
          t.state.unbindTexture();
        }
      }
    }
    getWebGPUBinding() {
      return (
        this._webgpuBinding === null &&
          this._supportsWebGPUBinding &&
          (this._webgpuBinding = new globalThis.XRGPUBinding(this._session, this._renderer.backend.device)),
        this._webgpuBinding
      );
    }
    _isWebGPUSession() {
      return (
        this._renderer.backend.isWebGPUBackend === !0 &&
        this._session !== null &&
        this._session.enabledFeatures.includes(`webgpu`)
      );
    }
    _validateWebGPUSession() {
      if (
        this._renderer.backend.isWebGPUBackend === !0 &&
        this._session.enabledFeatures.includes(`webgpu`) === !1
      )
        throw Error(
          `THREE.XRManager: WebGPU XR sessions require the "webgpu" session feature. Use VRButtonGPU/XRButton with "webgpu" enabled or use a WebGL backend.`,
        );
    }
    async _initWebGPUSession(e) {
      let t = this.getWebGPUBinding(),
        n = t.createProjectionLayer({ colorFormat: t.getPreferredColorFormat() });
      ((this._glProjLayer = n),
        e.updateRenderState({ layers: [n] }),
        (this._referenceSpace = await e.requestReferenceSpace(this.getReferenceSpaceType())),
        (this._xrRenderTarget = new Dn(n.textureWidth, n.textureHeight, {
          depth: 2,
          minFilter: f,
          magFilter: f,
          depthBuffer: !0,
          multiview: !1,
          useArrayDepthTexture: !0,
          storeMultisampledColorBuffer: !1,
          storeMultisampledDepthBuffer: !1,
          storeMultisampledStencilBuffer: !1,
          samples: this._renderer.samples,
        })),
        (this._xrRenderTarget.texture.isArrayTexture = !0),
        this._useMultiviewIfPossible === !0 &&
          Ot(
            `THREE.XRManager: WebGPU XR does not support multiview yet. Disabling multiview for this XR session.`,
          ),
        (this._useMultiview = !1));
    }
    _disposeWebGPUSession() {
      let e = this._renderer,
        t = e.backend,
        n = this._xrRenderTarget;
      if (n !== null && t.isWebGPUBackend === !0) {
        (e._renderContexts && e._renderContexts.dispose && e._renderContexts.dispose(), n.dispose());
        for (let e of n.textures) t.has(e) && t.destroyTexture(e);
        t.delete(n);
      }
    }
    _getWebGPUViewData(e) {
      let t = this.getWebGPUBinding(),
        n = { colorTexture: null, viewDescriptors: [], viewports: [] };
      for (let r = 0; r < e.length; r++) {
        let i = t.getViewSubImage(this._glProjLayer, e[r]);
        (n.colorTexture === null && (n.colorTexture = i.colorTexture),
          n.viewports.push(i.viewport),
          i.getViewDescriptor && n.viewDescriptors.push(i.getViewDescriptor()));
      }
      return n;
    }
    getFrame() {
      return this._xrFrame;
    }
    useMultiview() {
      return this._useMultiview;
    }
    createQuadLayer(e, t, n, r, i, a, o, s = {}) {
      let c = new Do(e, t),
        l = new OM(i, a, {
          format: j,
          type: g,
          depthTexture: new Ka(
            i,
            a,
            s.stencil ? E : x,
            void 0,
            void 0,
            void 0,
            void 0,
            void 0,
            void 0,
            s.stencil ? M : ee,
          ),
          stencilBuffer: s.stencil,
          samples: s.samples ?? this._renderer.samples,
          resolveDepthBuffer: !1,
          resolveStencilBuffer: !1,
          storeMultisampledColorBuffer: !1,
          storeMultisampledDepthBuffer: !1,
          storeMultisampledStencilBuffer: !1,
        }),
        u = new ki({ color: 16777215, side: 0 });
      ((u.map = l.texture), (u.map.offset.y = 1), (u.map.repeat.y = -1));
      let d = new Vi(c, u);
      (d.position.copy(n), d.quaternion.copy(r));
      let f = {
        type: `quad`,
        width: e,
        height: t,
        translation: n,
        quaternion: r,
        pixelwidth: i,
        pixelheight: a,
        samples: l.samples,
        plane: d,
        material: u,
        rendercall: o,
        renderTarget: l,
      };
      if ((this._layers.push(f), this._session !== null)) {
        ((f.plane.material = new ki({ color: 16777215, side: 0 })),
          (f.plane.material.blending = 5),
          (f.plane.material.blendEquation = 100),
          (f.plane.material.blendSrc = 200),
          (f.plane.material.blendDst = 200),
          (f.xrlayer = this._createXRLayer(f)));
        let e = this._session.renderState.layers;
        (e.unshift(f.xrlayer), this._session.updateRenderState({ layers: e }));
      } else l.isXRRenderTarget = !1;
      return d;
    }
    createCylinderLayer(e, t, n, r, i, a, o, s, c = {}) {
      let l = new Ya(e, e, (e * t) / n, 64, 64, !0, Math.PI - t / 2, t),
        u = new OM(a, o, {
          format: j,
          type: g,
          depthTexture: new Ka(
            a,
            o,
            c.stencil ? E : x,
            void 0,
            void 0,
            void 0,
            void 0,
            void 0,
            void 0,
            c.stencil ? M : ee,
          ),
          stencilBuffer: c.stencil,
          samples: c.samples ?? this._renderer.samples,
          resolveDepthBuffer: !1,
          resolveStencilBuffer: !1,
          storeMultisampledColorBuffer: !1,
          storeMultisampledDepthBuffer: !1,
          storeMultisampledStencilBuffer: !1,
        }),
        d = new ki({ color: 16777215, side: 1 });
      ((d.map = u.texture), (d.map.offset.y = 1), (d.map.repeat.y = -1));
      let f = new Vi(l, d);
      (f.position.copy(r), f.quaternion.copy(i));
      let p = {
        type: `cylinder`,
        radius: e,
        centralAngle: t,
        aspectratio: n,
        translation: r,
        quaternion: i,
        pixelwidth: a,
        pixelheight: o,
        samples: u.samples,
        plane: f,
        material: d,
        rendercall: s,
        renderTarget: u,
      };
      if ((this._layers.push(p), this._session !== null)) {
        ((p.plane.material = new ki({ color: 16777215, side: 1 })),
          (p.plane.material.blending = 5),
          (p.plane.material.blendEquation = 100),
          (p.plane.material.blendSrc = 200),
          (p.plane.material.blendDst = 200),
          (p.xrlayer = this._createXRLayer(p)));
        let e = this._session.renderState.layers;
        (e.unshift(p.xrlayer), this._session.updateRenderState({ layers: e }));
      } else u.isXRRenderTarget = !1;
      return f;
    }
    renderLayers() {
      let e = new N(),
        t = new sn(),
        n = this._renderer,
        r = this.isPresenting;
      this.isPresenting = !1;
      let i = new on();
      n.getSize(i);
      let a = n.getRenderTarget();
      for (let r of this._layers) {
        ((r.renderTarget.isXRRenderTarget = this._session !== null),
          (r.renderTarget._hasExternalTextures = r.renderTarget.isXRRenderTarget));
        let i = n.contextNode,
          a;
        if (r.renderTarget.isXRRenderTarget && this._sessionUsesLayers) {
          r.xrlayer.transform = new XRRigidTransform(
            r.plane.getWorldPosition(e),
            r.plane.getWorldQuaternion(t),
          );
          let o = this._glBinding.getSubImage(r.xrlayer, this._xrFrame);
          (n.backend.setXRRenderTargetTextures(r.renderTarget, o.colorTexture, void 0),
            n._setXRLayerSize(r.renderTarget.width, r.renderTarget.height),
            (a = jM.get(i)),
            a === void 0 &&
              ((a = Cp({
                getOutput: (e) => Mm(e, n.toneMapping, n.outputColorSpace),
                ...i.getFlowContextData(),
              })),
              jM.set(i, a)));
        } else a = i;
        ((n.contextNode = a), n.setRenderTarget(r.renderTarget), r.rendercall(), (n.contextNode = i));
      }
      (n.setRenderTarget(a), n._setXRLayerSize(i.x, i.y), (this.isPresenting = r));
    }
    getSession() {
      return this._session;
    }
    async setSession(e) {
      let t = this._renderer;
      (t.initialized === !1 && (await t.init()), (this._gl = t.getContext()));
      let n = this._gl;
      if (((this._session = e), e !== null)) {
        if (
          (e.addEventListener(`select`, this._onSessionEvent),
          e.addEventListener(`selectstart`, this._onSessionEvent),
          e.addEventListener(`selectend`, this._onSessionEvent),
          e.addEventListener(`squeeze`, this._onSessionEvent),
          e.addEventListener(`squeezestart`, this._onSessionEvent),
          e.addEventListener(`squeezeend`, this._onSessionEvent),
          e.addEventListener(`end`, this._onSessionEnd),
          e.addEventListener(`inputsourceschange`, this._onInputSourcesChange),
          this._validateWebGPUSession(),
          (this._currentPixelRatio = t.getPixelRatio()),
          t.getSize(this._currentSize),
          (this._currentAnimationContext = t._animation.getContext()),
          (this._currentAnimationLoop = t._animation.getAnimationLoop()),
          t._animation.stop(),
          this._isWebGPUSession())
        )
          await this._initWebGPUSession(e);
        else if (this._supportsLayers === !0) {
          let r = null,
            i = null,
            a = null,
            o = n.getContextAttributes();
          (await t.backend.makeXRCompatible(),
            this.setFoveation(this.getFoveation()),
            t.depth &&
              ((a = t.stencil ? n.DEPTH24_STENCIL8 : n.DEPTH_COMPONENT24),
              (r = t.stencil ? M : ee),
              (i = t.stencil ? E : x)));
          let s = {
            colorFormat: n.RGBA8,
            depthFormat: a,
            scaleFactor: this._framebufferScaleFactor,
            clearOnAccess: !1,
          };
          (this._useMultiviewIfPossible &&
            t.hasFeature(`OVR_multiview2`) &&
            ((s.textureType = `texture-array`), (this._useMultiview = !0)),
            (this._glBinding = this.getBinding()));
          let c = this._glBinding.createProjectionLayer(s),
            l = [c];
          ((this._glProjLayer = c), t.setPixelRatio(1), t._setXRLayerSize(c.textureWidth, c.textureHeight));
          let u = this._useMultiview ? 2 : 1,
            d = new Ka(
              c.textureWidth,
              c.textureHeight,
              i,
              void 0,
              void 0,
              void 0,
              void 0,
              void 0,
              void 0,
              r,
              u,
            );
          if (
            ((this._xrRenderTarget = new OM(c.textureWidth, c.textureHeight, {
              format: j,
              type: g,
              colorSpace: t.outputColorSpace,
              depthTexture: d,
              stencilBuffer: t.stencil,
              samples: o.antialias ? 4 : 0,
              resolveDepthBuffer: c.ignoreDepthValues === !1,
              resolveStencilBuffer: c.ignoreDepthValues === !1,
              storeMultisampledColorBuffer: !1,
              storeMultisampledDepthBuffer: c.ignoreDepthValues === !1,
              storeMultisampledStencilBuffer: c.ignoreDepthValues === !1,
              depth: this._useMultiview ? 2 : 1,
              multiview: this._useMultiview,
            })),
            (this._xrRenderTarget._hasExternalTextures = !0),
            (this._xrRenderTarget.depth = this._useMultiview ? 2 : 1),
            (this._sessionUsesLayers = e.enabledFeatures.includes(`layers`)),
            (this._referenceSpace = await e.requestReferenceSpace(this.getReferenceSpaceType())),
            this._sessionUsesLayers)
          )
            for (let e of this._layers)
              ((e.plane.material = new ki({ color: 16777215, side: +(e.type === `cylinder`) })),
                (e.plane.material.blending = 5),
                (e.plane.material.blendEquation = 100),
                (e.plane.material.blendSrc = 200),
                (e.plane.material.blendDst = 200),
                (e.xrlayer = this._createXRLayer(e)),
                l.unshift(e.xrlayer));
          e.updateRenderState({ layers: l });
        } else {
          (await t.backend.makeXRCompatible(), this.setFoveation(this.getFoveation()));
          let r = {
              antialias: t.currentSamples > 0,
              alpha: !0,
              depth: t.depth,
              stencil: t.stencil,
              framebufferScaleFactor: this.getFramebufferScaleFactor(),
            },
            i = new XRWebGLLayer(e, n, r);
          ((this._glBaseLayer = i),
            e.updateRenderState({ baseLayer: i }),
            t.setPixelRatio(1),
            t._setXRLayerSize(i.framebufferWidth, i.framebufferHeight),
            (this._xrRenderTarget = new OM(i.framebufferWidth, i.framebufferHeight, {
              format: j,
              type: g,
              colorSpace: t.outputColorSpace,
              stencilBuffer: t.stencil,
            })),
            (this._xrRenderTarget._isOpaqueFramebuffer = !0),
            (this._referenceSpace = await e.requestReferenceSpace(this.getReferenceSpaceType())));
        }
        (t._animation.setAnimationLoop(this._onAnimationFrame),
          t._animation.setContext(e),
          t._animation.start(),
          (this.isPresenting = !0),
          this.dispatchEvent({ type: `sessionstart` }));
      }
    }
    updateCamera(e) {
      let t = this._session;
      if (t === null) return;
      let n = e.near,
        r = e.far,
        i = this._cameraXR,
        a = this._cameraL,
        o = this._cameraR;
      ((i.near = o.near = a.near = n),
        (i.far = o.far = a.far = r),
        (i.isMultiViewCamera = this._useMultiview),
        (this._currentDepthNear !== i.near || this._currentDepthFar !== i.far) &&
          (t.updateRenderState({ depthNear: i.near, depthFar: i.far }),
          (this._currentDepthNear = i.near),
          (this._currentDepthFar = i.far)),
        (i.layers.mask = e.layers.mask | 6),
        (a.layers.mask = i.layers.mask & -5),
        (o.layers.mask = i.layers.mask & -3));
      let s = e.parent,
        c = i.cameras;
      PM(i, s);
      for (let e = 0; e < c.length; e++) PM(c[e], s);
      (c.length === 2 ? NM(i, a, o) : i.projectionMatrix.copy(a.projectionMatrix),
        this._currentCameraSettings === null &&
          e.isPerspectiveCamera &&
          (this._currentCameraSettings = { camera: e, fov: e.fov, zoom: e.zoom }),
        FM(e, i, s));
    }
    _getController(e) {
      let t = this._controllers[e];
      return (t === void 0 && ((t = new or()), (this._controllers[e] = t)), t);
    }
  };
