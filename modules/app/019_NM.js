// bytes 668850-710522 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function NM(e, t, n) {
  (kM.setFromMatrixPosition(t.matrixWorld), AM.setFromMatrixPosition(n.matrixWorld));
  let r = kM.distanceTo(AM),
    i = t.projectionMatrix.elements,
    a = n.projectionMatrix.elements,
    o = i[14] / (i[10] - 1),
    s = i[14] / (i[10] + 1),
    c = (i[9] + 1) / i[5],
    l = (i[9] - 1) / i[5],
    u = (i[8] - 1) / i[0],
    d = (a[8] + 1) / a[0],
    f = o * u,
    p = o * d,
    m = r / (-u + d),
    h = m * -u;
  if (
    (t.matrixWorld.decompose(e.position, e.quaternion, e.scale),
    e.translateX(h),
    e.translateZ(m),
    e.matrixWorld.compose(e.position, e.quaternion, e.scale),
    e.matrixWorldInverse.copy(e.matrixWorld).invert(),
    i[10] === -1)
  )
    (e.projectionMatrix.copy(t.projectionMatrix), e.projectionMatrixInverse.copy(t.projectionMatrixInverse));
  else {
    let t = o + m,
      n = s + m,
      i = f - h,
      a = p + (r - h),
      u = ((c * s) / n) * t,
      d = ((l * s) / n) * t;
    (e.projectionMatrix.makePerspective(i, a, u, d, t, n),
      e.projectionMatrixInverse.copy(e.projectionMatrix).invert());
  }
}
function PM(e, t) {
  (t === null ? e.matrixWorld.copy(e.matrix) : e.matrixWorld.multiplyMatrices(t.matrixWorld, e.matrix),
    e.matrixWorldInverse.copy(e.matrixWorld).invert());
}
function FM(e, t, n) {
  (n === null
    ? e.matrix.copy(t.matrixWorld)
    : (e.matrix.copy(n.matrixWorld), e.matrix.invert(), e.matrix.multiply(t.matrixWorld)),
    e.matrix.decompose(e.position, e.quaternion, e.scale),
    e.updateMatrixWorld(!0),
    e.projectionMatrix.copy(t.projectionMatrix),
    e.projectionMatrixInverse.copy(t.projectionMatrixInverse),
    e.isPerspectiveCamera &&
      ((e.fov = Ft * 2 * Math.atan(1 / e.projectionMatrix.elements[5])), (e.zoom = 1)));
}
function IM(e) {
  let t = this._controllerInputSources.indexOf(e.inputSource);
  if (t === -1) return;
  let n = this._controllers[t];
  if (n !== void 0) {
    let t = this.getReferenceSpace();
    (n.update(e.inputSource, e.frame, t), n.dispatchEvent({ type: e.type, data: e.inputSource }));
  }
}
function LM() {
  let e = this._session,
    t = this._renderer;
  (e.removeEventListener(`select`, this._onSessionEvent),
    e.removeEventListener(`selectstart`, this._onSessionEvent),
    e.removeEventListener(`selectend`, this._onSessionEvent),
    e.removeEventListener(`squeeze`, this._onSessionEvent),
    e.removeEventListener(`squeezestart`, this._onSessionEvent),
    e.removeEventListener(`squeezeend`, this._onSessionEvent),
    e.removeEventListener(`end`, this._onSessionEnd),
    e.removeEventListener(`inputsourceschange`, this._onInputSourcesChange));
  for (let e = 0; e < this._controllers.length; e++) {
    let t = this._controllerInputSources[e];
    t !== null && ((this._controllerInputSources[e] = null), this._controllers[e].disconnect(t));
  }
  if (
    ((this._currentDepthNear = null),
    (this._currentDepthFar = null),
    t._resetXRState(),
    this._disposeWebGPUSession(),
    (this._session = null),
    (this._xrRenderTarget = null),
    (this._glBinding = null),
    (this._webgpuBinding = null),
    (this._glBaseLayer = null),
    (this._glProjLayer = null),
    this._sessionUsesLayers === !0)
  )
    for (let e of this._layers)
      ((e.renderTarget = new OM(e.pixelwidth, e.pixelheight, {
        format: j,
        type: g,
        depthTexture: new Ka(
          e.pixelwidth,
          e.pixelheight,
          e.stencilBuffer ? E : x,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          e.stencilBuffer ? M : ee,
        ),
        stencilBuffer: e.stencilBuffer,
        samples: e.samples,
        resolveDepthBuffer: !1,
        resolveStencilBuffer: !1,
        storeMultisampledColorBuffer: !1,
        storeMultisampledDepthBuffer: !1,
        storeMultisampledStencilBuffer: !1,
      })),
        (e.renderTarget.isXRRenderTarget = !1),
        (e.plane.material = e.material),
        (e.material.map = e.renderTarget.texture),
        (e.material.map.offset.y = 1),
        (e.material.map.repeat.y = -1),
        delete e.xrlayer);
  if (
    ((this.isPresenting = !1),
    (this._useMultiview = !1),
    t._animation.stop(),
    t._animation.setAnimationLoop(this._currentAnimationLoop),
    t._animation.setContext(this._currentAnimationContext),
    t._animation.start(),
    t.setPixelRatio(this._currentPixelRatio),
    t.setSize(this._currentSize.width, this._currentSize.height, !1),
    this._currentCameraSettings !== null)
  ) {
    let e = this._currentCameraSettings.camera;
    ((e.fov = this._currentCameraSettings.fov),
      (e.zoom = this._currentCameraSettings.zoom),
      e.updateProjectionMatrix(),
      (this._currentCameraSettings = null));
  }
  this.dispatchEvent({ type: `sessionend` });
}
function RM(e) {
  let t = this._controllers,
    n = this._controllerInputSources;
  for (let r = 0; r < e.removed.length; r++) {
    let i = e.removed[r],
      a = n.indexOf(i);
    a >= 0 && ((n[a] = null), t[a].disconnect(i));
  }
  for (let r = 0; r < e.added.length; r++) {
    let i = e.added[r],
      a = n.indexOf(i);
    if (a === -1) {
      for (let e = 0; e < t.length; e++)
        if (e >= n.length) {
          (n.push(i), (a = e));
          break;
        } else if (n[e] === null) {
          ((n[e] = i), (a = e));
          break;
        }
      if (a === -1) break;
    }
    let o = t[a];
    o && o.connect(i);
  }
}
function zM(e) {
  return e.type === `quad`
    ? this._glBinding.createQuadLayer({
        transform: new XRRigidTransform(e.translation, e.quaternion),
        width: e.width / 2,
        height: e.height / 2,
        space: this._referenceSpace,
        viewPixelWidth: e.pixelwidth,
        viewPixelHeight: e.pixelheight,
        clearOnAccess: !1,
      })
    : this._glBinding.createCylinderLayer({
        transform: new XRRigidTransform(e.translation, e.quaternion),
        radius: e.radius,
        centralAngle: e.centralAngle,
        aspectRatio: e.aspectRatio,
        space: this._referenceSpace,
        viewPixelWidth: e.pixelwidth,
        viewPixelHeight: e.pixelheight,
        clearOnAccess: !1,
      });
}
function BM(e, t) {
  if (t === void 0) return;
  let n = this._cameraXR,
    r = this._renderer,
    i = r.backend,
    a = this._glBaseLayer,
    o = this.getReferenceSpace(),
    s = t.getViewerPose(o);
  if (((this._xrFrame = t), s !== null)) {
    let e = s.views,
      t = this._isWebGPUSession() ? this._getWebGPUViewData(e) : null;
    this._glBaseLayer !== null && t === null && i.setXRTarget(a.framebuffer);
    let o = !1;
    e.length !== n.cameras.length && ((n.cameras.length = 0), (o = !0));
    for (let r = 0; r < e.length; r++) {
      let s = e[r],
        c;
      if (t !== null) c = t.viewports[r];
      else if (this._supportsLayers === !0) {
        let e = this._glBinding.getViewSubImage(this._glProjLayer, s);
        ((c = e.viewport),
          r === 0 &&
            i.setXRRenderTargetTextures(
              this._xrRenderTarget,
              e.colorTexture,
              this._glProjLayer.ignoreDepthValues && !this._useMultiview ? void 0 : e.depthStencilTexture,
            ));
      } else c = a.getViewport(s);
      let l = this._cameras[r];
      (l === void 0 &&
        ((l = new Fs()),
        l.layers.enable(r),
        (l.viewport = new En()),
        (l.matrixWorldAutoUpdate = !1),
        (this._cameras[r] = l)),
        l.matrix.fromArray(s.transform.matrix),
        l.matrix.decompose(l.position, l.quaternion, l.scale),
        l.projectionMatrix.fromArray(s.projectionMatrix),
        l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),
        l.viewport.set(c.x, c.y, c.width, c.height),
        r === 0 && (n.matrix.copy(l.matrix), n.matrix.decompose(n.position, n.quaternion, n.scale)),
        o === !0 && n.cameras.push(l));
    }
    (t !== null &&
      t.colorTexture !== null &&
      i.setXRRenderTargetTextures(this._xrRenderTarget, t.colorTexture, t.viewDescriptors),
      r.setOutputRenderTarget(this._xrRenderTarget));
    let c = r._getFrameBufferTarget();
    (t !== null &&
      ((this._xrRenderTarget.samples = c === null ? r.samples : 0),
      (this._xrRenderTarget.depthBuffer = c === null)),
      r.xr.foveateBoundTexture(c));
  }
  for (let e = 0; e < this._controllers.length; e++) {
    let n = this._controllerInputSources[e],
      r = this._controllers[e];
    n !== null && r !== void 0 && r.update(n, t, o);
  }
  (this._currentAnimationLoop && this._currentAnimationLoop(e, t),
    t.detectedPlanes && this.dispatchEvent({ type: `planesdetected`, data: t }),
    (this._xrFrame = null));
}
var VM = class extends jt {
    constructor(e) {
      (super(),
        (this.domElement = e),
        (this._pixelRatio = 1),
        (this._width = this.domElement.width),
        (this._height = this.domElement.height),
        (this._viewport = new En(0, 0, this._width, this._height)),
        (this._scissor = new En(0, 0, this._width, this._height)),
        (this._scissorTest = !1),
        (this.colorTexture = new Va()),
        (this.depthTexture = new Ka()));
    }
    getPixelRatio() {
      return this._pixelRatio;
    }
    getDrawingBufferSize(e) {
      return e.set(this._width * this._pixelRatio, this._height * this._pixelRatio).floor();
    }
    getSize(e) {
      return e.set(this._width, this._height);
    }
    setPixelRatio(e = 1) {
      this._pixelRatio !== e && ((this._pixelRatio = e), this.setSize(this._width, this._height, !1));
    }
    setDrawingBufferSize(e, t, n) {
      (this.xr && this.xr.isPresenting) ||
        ((this._width = e),
        (this._height = t),
        (this._pixelRatio = n),
        (this.domElement.width = Math.floor(e * n)),
        (this.domElement.height = Math.floor(t * n)),
        this.setViewport(0, 0, e, t),
        this._dispatchResize());
    }
    setSize(e, t, n = !0) {
      (this.xr && this.xr.isPresenting) ||
        ((this._width = e),
        (this._height = t),
        (this.domElement.width = Math.floor(e * this._pixelRatio)),
        (this.domElement.height = Math.floor(t * this._pixelRatio)),
        n === !0 && ((this.domElement.style.width = e + `px`), (this.domElement.style.height = t + `px`)),
        this.setViewport(0, 0, e, t),
        this._dispatchResize());
    }
    getScissor(e) {
      let t = this._scissor;
      return ((e.x = t.x), (e.y = t.y), (e.width = t.width), (e.height = t.height), e);
    }
    setScissor(e, t, n, r) {
      let i = this._scissor;
      e.isVector4 ? i.copy(e) : i.set(e, t, n, r);
    }
    getScissorTest() {
      return this._scissorTest;
    }
    setScissorTest(e) {
      this._scissorTest = e;
    }
    getViewport(e) {
      return e.copy(this._viewport);
    }
    setViewport(e, t, n, r, i = 0, a = 1) {
      let o = this._viewport;
      (e.isVector4 ? o.copy(e) : o.set(e, t, n, r), (o.minDepth = i), (o.maxDepth = a));
    }
    _dispatchResize() {
      this.dispatchEvent({ type: `resize` });
    }
    dispose() {
      this.dispatchEvent({ type: `dispose` });
    }
  },
  HM = new pr(),
  UM = new on(),
  WM = new En(),
  GM = new _a(),
  KM = new ya(),
  qM = new An(),
  JM = new En(),
  YM = { 0: 1, 1: 0, 2: 2 },
  XM = class {
    constructor(e, t = {}) {
      this.isRenderer = !0;
      let {
        logarithmicDepthBuffer: n = !1,
        reversedDepthBuffer: r = !1,
        alpha: i = !0,
        depth: a = !0,
        stencil: o = !1,
        antialias: s = !1,
        samples: c = 0,
        getFallback: l = null,
        outputBufferType: u = C,
        multiview: d = !1,
      } = t;
      ((this.backend = e),
        (this.autoClear = !0),
        (this.autoClearColor = !0),
        (this.autoClearDepth = !0),
        (this.autoClearStencil = !0),
        (this.alpha = i),
        (this.logarithmicDepthBuffer = n),
        (this.reversedDepthBuffer = r),
        (this.outputColorSpace = tt),
        (this.toneMapping = 0),
        (this.toneMappingExposure = 1),
        (this.sortObjects = !0),
        (this.depth = a),
        (this.stencil = o),
        (this.info = new vC()),
        (this.contextNode = Cp()),
        (this.library = new TM()),
        (this.lighting = new DM()),
        (this._samples = c || (s === !0 ? 4 : 0)),
        (this._onCanvasTargetResize = this._onCanvasTargetResize.bind(this)),
        (this._canvasTarget = new VM(e.getDomElement())),
        this._canvasTarget.addEventListener(`resize`, this._onCanvasTargetResize),
        (this._canvasTarget.isDefaultCanvasTarget = !0),
        (this._inspector = new Fm()),
        this._inspector.setRenderer(this),
        (this._getFallback = l),
        (this._attributes = null),
        (this._geometries = null),
        (this._nodes = null),
        (this._animation = null),
        (this._bindings = null),
        (this._objects = null),
        (this._pipelines = null),
        (this._bundles = null),
        (this._renderLists = null),
        (this._renderContexts = null),
        (this._textures = null),
        (this._background = null),
        (this._quadCache = new Map()),
        (this._currentRenderContext = null),
        (this._opaqueSort = null),
        (this._transparentSort = null),
        (this._frameBufferTargets = new Map()));
      let f = this.alpha === !0 ? 0 : 1;
      ((this._clearColor = new BC(0, 0, 0, f)),
        (this._clearDepth = 1),
        (this._clearStencil = 0),
        (this._renderTarget = null),
        (this._activeCubeFace = 0),
        (this._activeMipmapLevel = 0),
        (this._outputRenderTarget = null),
        (this._mrt = null),
        (this._renderObjectFunction = null),
        (this._currentRenderObjectFunction = null),
        (this._currentRenderBundle = null),
        (this._handleObjectFunction = this._renderObjectDirect),
        (this._isDeviceLost = !1),
        (this.onDeviceLost = this._onDeviceLost),
        (this.onError = this._onError),
        (this._outputBufferType = u),
        (this._cacheShadowNodes = new WeakMap()),
        (this._initialized = !1),
        (this._callDepth = -1),
        (this._initPromise = null),
        (this._compilationPromises = null),
        (this._isPreCompiling = !1),
        (this._currentSourceMaterial = null),
        (this.transparent = !0),
        (this.opaque = !0),
        (this.shadowMap = { enabled: !1, transmitted: !1, type: 1 }),
        (this.xr = new MM(this, d)),
        (this.debug = {
          checkShaderErrors: !0,
          diagnostics: { keywords: !1 },
          onNodeBuilderCreated: null,
          onShaderError: null,
          getShaderAsync: async (e, t, n) => {
            await this.compileAsync(n, t, e);
            let r =
                this.needsFrameBufferTarget && this._renderTarget === null
                  ? this._getFrameBufferTarget()
                  : this._renderTarget || this._outputRenderTarget,
              i = this._renderLists.get(e, t, this.lighting),
              a = this._renderContexts.get(r, this._mrt),
              o = e.overrideMaterial || n.material,
              { fragmentShader: s, vertexShader: c } = this._objects
                .get(n, o, e, t, i.lightsNode, a, a.clippingContext)
                .getNodeBuilderState();
            return { fragmentShader: s, vertexShader: c };
          },
        }));
    }
    async init() {
      return (
        this._initPromise === null &&
          (this._initPromise = new Promise(async (e, t) => {
            let n = this.backend;
            try {
              await n.init(this);
            } catch (e) {
              if (this._getFallback !== null)
                try {
                  ((this.backend = n = this._getFallback(e)), await n.init(this));
                } catch (e) {
                  t(e);
                  return;
                }
              else {
                t(e);
                return;
              }
            }
            ((this._nodes = new vM(this, n)),
              (this._animation = new nC(this, this._nodes, this.info)),
              (this._attributes = new pC(n, this.info)),
              (this._background = new uj(this, this._nodes)),
              (this._geometries = new _C(this._attributes, this.info)),
              (this._textures = new zC(this, n, this.info)),
              (this._pipelines = new wC(n, this._nodes, this.info)),
              (this._bindings = new TC(
                n,
                this._nodes,
                this._textures,
                this._attributes,
                this._pipelines,
                this.info,
              )),
              (this._objects = new lC(
                this,
                this._nodes,
                this._geometries,
                this._pipelines,
                this._bindings,
                this.info,
              )),
              (this._renderLists = new NC()),
              (this._bundles = new wM()),
              (this._renderContexts = new LC(this)),
              this._animation.start(),
              (this._initialized = !0),
              e(this));
          })),
        this._initPromise
      );
    }
    get domElement() {
      return this._canvasTarget.domElement;
    }
    get coordinateSystem() {
      return this.backend.coordinateSystem;
    }
    async compileAsync(e, t, n = null, r = null) {
      if (this._isDeviceLost === !0) return;
      (this._initialized === !1 && (await this.init()),
        this.shadowMap.type === 2 &&
          (Et(`WebGPURenderer: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),
          (this.shadowMap.type = 1)));
      let i = this._nodes.nodeFrame,
        a = i.renderId,
        o = this._currentRenderContext,
        s = this._currentRenderObjectFunction,
        c = this._handleObjectFunction,
        l = this._compilationPromises;
      n === null && (n = e);
      let u = e.isScene === !0 ? e : n.isScene === !0 ? n : HM,
        d = this.needsFrameBufferTarget && this._renderTarget === null,
        f = this._renderTarget || this._outputRenderTarget,
        p = this.xr.isPresenting === !0 && this.isOutputTarget,
        m = d ? this._getFrameBufferTarget() : f,
        h = this._renderContexts.get(m, this._mrt),
        g = this._activeMipmapLevel,
        _ = [];
      ((this._currentRenderContext = h),
        (this._currentRenderObjectFunction = this.renderObject),
        (this._handleObjectFunction = this._createObjectPipeline),
        (this._compilationPromises = _),
        i.renderId++,
        i.update(),
        (h.depth = this.depth),
        (h.stencil = this.stencil),
        (h.clippingContext ||= new xM()),
        h.clippingContext.updateGlobal(u, t),
        e.matrixWorldAutoUpdate === !0 && e.updateMatrixWorld(),
        (t = this._updateCamera(t, p)),
        u.onBeforeRender(this, e, t, m),
        qM.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse),
        t.isArrayCamera
          ? KM.setFromArrayCamera(t)
          : GM.setFromProjectionMatrix(qM, t.coordinateSystem, t.reversedDepth));
      let v = this._renderLists.get(u, t, this.lighting);
      if (
        (v.begin(),
        this._projectObject(e, t, 0, v, h.clippingContext),
        n !== e &&
          n.traverseVisible(function (e) {
            e.isLight && e.layers.test(t.layers) && v.pushLight(e);
          }),
        v.finish(),
        m !== null)
      ) {
        this._textures.updateRenderTarget(m, g);
        let e = this._textures.get(m);
        ((h.textures = e.textures), (h.depthTexture = e.depthTexture));
      } else ((h.textures = null), (h.depthTexture = null));
      n === e ? this._background.update(u, v, h) : this._background.update(n, v, h);
      let y = v.opaque,
        b = v.transparent,
        x = v.transparentDoublePass,
        S = v.lightsNode;
      (this.opaque === !0 && y.length > 0 && this._renderObjects(y, t, u, S),
        this.transparent === !0 && b.length > 0 && this._renderTransparents(b, x, t, u, S),
        (i.renderId = a),
        (this._currentRenderContext = o),
        (this._currentRenderObjectFunction = s),
        (this._handleObjectFunction = c),
        (this._compilationPromises = l));
      let C = _.length,
        w = 0;
      for (let e of _) {
        let t = this._objects.get(
          e.object,
          e.material,
          e.scene,
          e.camera,
          e.lightsNode,
          e.renderContext,
          e.clippingContext,
          e.passId,
        );
        ((t.drawRange = e.object.geometry.drawRange),
          (t.group = e.group),
          await this._nodes.getForRenderAsync(t),
          (this._isPreCompiling = !0),
          this._nodes.updateBefore(t),
          this._geometries.updateForRender(t),
          this._nodes.updateForRender(t),
          this._bindings.updateForRender(t),
          (this._isPreCompiling = !1));
        let n = [];
        (this._pipelines.getForRender(t, n),
          n.length > 0 && (await Promise.all(n)),
          (this._isPreCompiling = !0),
          this._nodes.updateAfter(t),
          (this._isPreCompiling = !1),
          w++,
          r !== null && r(new ProgressEvent(`progress`, { lengthComputable: !0, loaded: w, total: C })),
          await kt());
      }
    }
    async compileComputeAsync(e, t = null) {
      if (this._isDeviceLost === !0) return;
      this._initialized === !1 && (await this.init());
      let n = Array.isArray(e) ? e : [e];
      if (n.length === 0 || n.some((e) => e == null || e.isComputeNode !== !0))
        throw Error(`THREE.Renderer: .compileComputeAsync() expects a ComputeNode.`);
      let r = n.length,
        i = 0,
        a = this._pipelines,
        o = this._bindings,
        s = this._nodes;
      for (let e of n) {
        if (a.has(e) === !1) {
          let t = () => {
            (e.removeEventListener(`dispose`, t), a.delete(e), o.deleteForCompute(e), s.delete(e));
          };
          e.addEventListener(`dispose`, t);
          let n = e.onInitFunction;
          n !== null && n.call(e, { renderer: this });
        }
        (await s.getForComputeAsync(e),
          s.updateBeforeForCompute(e),
          s.updateForCompute(e),
          o.updateForCompute(e));
        let n = o.getForCompute(e),
          c = [];
        (a.getForCompute(e, n, c),
          await Promise.all(c),
          s.updateAfterForCompute(e),
          i++,
          t !== null && t(new ProgressEvent(`progress`, { lengthComputable: !0, loaded: i, total: r })),
          i < r && (await kt()));
      }
    }
    async renderAsync(e, t) {
      (Ot(
        `Renderer: "renderAsync()" has been deprecated. Use "render()" and "await renderer.init();" when creating the renderer.`,
      ),
        await this.init(),
        this.render(e, t));
    }
    async waitForGPU() {
      Dt(
        `Renderer: waitForGPU() has been removed. Read https://github.com/mrdoob/three.js/issues/32012 for more information.`,
      );
    }
    set inspector(e) {
      (this._inspector !== null && this._inspector.setRenderer(null),
        (this._inspector = e),
        this._inspector.setRenderer(this));
    }
    get inspector() {
      return this._inspector;
    }
    set highPrecision(e) {
      let t = this.contextNode.value;
      e === !0
        ? ((t.modelViewMatrix = sg), (t.modelNormalViewMatrix = cg))
        : this.highPrecision && (delete t.modelViewMatrix, delete t.modelNormalViewMatrix);
    }
    get highPrecision() {
      let e = this.contextNode.value;
      return e.modelViewMatrix === sg && e.modelNormalViewMatrix === cg;
    }
    setMRT(e) {
      return ((this._mrt = e), this);
    }
    getMRT() {
      return this._mrt;
    }
    getOutputBufferType() {
      return this._outputBufferType;
    }
    getColorBufferType() {
      return (
        Ot(`Renderer: ".getColorBufferType()" has been renamed to ".getOutputBufferType()".`),
        this.getOutputBufferType()
      );
    }
    _onDeviceLost(e) {
      let t = `THREE.WebGPURenderer: ${e.api} Device Lost:\n\nMessage: ${e.message}`;
      (e.reason && (t += `\nReason: ${e.reason}`), Dt(t), (this._isDeviceLost = !0));
    }
    _onError(e) {
      let t = `WebGPURenderer: Uncaptured ${e.api} ${e.type}`;
      (e.message && (t += `: ${e.message}`), Dt(t));
    }
    _bundleNeedsUpdate(e, t) {
      return t.bundleGPU === void 0 || e.version !== t.version;
    }
    _renderBundle(e, t, n) {
      let { bundleGroup: r, camera: i, renderList: a } = e,
        o = this._currentRenderContext,
        s = this._bundles.get(r, i, o),
        c = this.backend.get(s);
      if (this._bundleNeedsUpdate(r, c)) {
        (this.backend.beginBundle(o), (this._currentRenderBundle = s));
        let { transparentDoublePass: e, transparent: l, opaque: u } = a;
        (this.opaque === !0 && u.length > 0 && this._renderObjects(u, i, t, n),
          this.transparent === !0 && l.length > 0 && this._renderTransparents(l, e, i, t, n),
          (this._currentRenderBundle = null),
          this.backend.finishBundle(o, s),
          (c.version = r.version));
      } else {
        let { renderObjects: e } = c;
        for (let t = 0, n = e.length; t < n; t++) {
          let n = e[t],
            r = this._nodes.needsRefresh(n);
          r === vt.FULL
            ? (this._nodes.updateBefore(n),
              this._geometries.updateForRender(n),
              this._nodes.updateForRender(n),
              this._bindings.updateForRender(n),
              this._nodes.updateAfter(n))
            : r === vt.SHARED &&
              (this._nodes.updateBefore(n),
              this._nodes.updateForRender(n),
              this._bindings.updateSharedForRender(n),
              this._nodes.updateAfter(n));
        }
      }
      this.backend.addBundle(o, s);
    }
    render(e, t) {
      if (this._initialized === !1)
        throw Error(
          `THREE.Renderer: .render() called before the backend is initialized. Use "await renderer.init();" before rendering.`,
        );
      this._renderScene(e, t);
    }
    get initialized() {
      return this._initialized;
    }
    _renderOutputLayers(e, t) {
      if (
        (this.backend.isWebGLBackend === !0 && t.multiview === !0) ||
        t.texture.isArrayTexture !== !0 ||
        t.texture.image.depth <= 1
      ) {
        this._renderScene(e, e.camera, !1);
        return;
      }
      let n = this._activeCubeFace;
      try {
        for (let n = 0; n < t.texture.image.depth; n++)
          (this._nodes.setOutputLayerIndex(n),
            (this._activeCubeFace = n),
            this._renderScene(e, e.camera, !1));
      } finally {
        (this._nodes.setOutputLayerIndex(0), (this._activeCubeFace = n));
      }
    }
    _getFrameBufferTarget() {
      if (this.needsFrameBufferTarget === !1) return null;
      let { width: e, height: t } = this.getDrawingBufferSize(UM),
        { depth: n, stencil: r } = this,
        i = this._outputRenderTarget || this._canvasTarget,
        a = this._frameBufferTargets.get(i);
      if (a === void 0) {
        ((a = new Dn(e, t, {
          depthBuffer: n,
          stencilBuffer: r,
          type: this._outputBufferType,
          format: j,
          colorSpace: hn.workingColorSpace,
          generateMipmaps: !1,
          minFilter: f,
          magFilter: f,
          samples: this.samples,
        })),
          (a.isPostProcessingRenderTarget = !0));
        let o = () => {
          (i.removeEventListener(`dispose`, o), a.dispose(), this._frameBufferTargets.delete(i));
        };
        (i.addEventListener(`dispose`, o), this._frameBufferTargets.set(i, a));
      }
      let o = this.getOutputRenderTarget();
      ((a.depthBuffer = n),
        (a.stencilBuffer = r),
        o === null ? a.setSize(e, t, 1) : a.setSize(o.width, o.height, o.depth));
      let s = this._outputRenderTarget ? this._outputRenderTarget.viewport : i._viewport,
        c = this._outputRenderTarget ? this._outputRenderTarget.scissor : i._scissor,
        l = this._outputRenderTarget ? 1 : i._pixelRatio,
        u = this._outputRenderTarget ? this._outputRenderTarget.scissorTest : i._scissorTest;
      return (
        a.viewport.copy(s),
        a.scissor.copy(c),
        a.viewport.multiplyScalar(l),
        a.scissor.multiplyScalar(l),
        (a.scissorTest = u),
        (a.multiview = o !== null && o.multiview),
        (a.useArrayDepthTexture = o !== null && o.useArrayDepthTexture),
        (a.resolveDepthBuffer = o === null || o.resolveDepthBuffer),
        (a.resolveStencilBuffer = o === null || o.resolveStencilBuffer),
        (a.storeMultisampledColorBuffer = o === null || o.storeMultisampledColorBuffer),
        (a.storeMultisampledDepthBuffer = o === null || o.storeMultisampledDepthBuffer),
        (a.storeMultisampledStencilBuffer = o === null || o.storeMultisampledStencilBuffer),
        (a._autoAllocateDepthBuffer = o !== null && o._autoAllocateDepthBuffer),
        a
      );
    }
    _renderScene(e, t, n = !0) {
      if (this._isDeviceLost === !0) return;
      this.shadowMap.type === 2 &&
        (Et(`WebGPURenderer: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),
        (this.shadowMap.type = 1));
      let r = n ? this._getFrameBufferTarget() : null,
        i = this._nodes.nodeFrame,
        a = i.renderId,
        o = this._currentRenderContext,
        s = this._currentRenderObjectFunction,
        c = this._handleObjectFunction;
      (this.lighting.beginRender(e), this._callDepth++);
      let l = e.isScene === !0 ? e : HM,
        u = this._renderTarget || this._outputRenderTarget,
        d = this.xr.isPresenting === !0 && this.isOutputTarget,
        f = this._activeCubeFace,
        p = this._activeMipmapLevel,
        m;
      if ((r === null ? (m = u) : ((m = r), this.setRenderTarget(m)), m !== null && m.depthBuffer === !0)) {
        let e = this._textures.get(m);
        e.depthInitialized !== !0 &&
          ((this.autoClear === !1 || (this.autoClear === !0 && this.autoClearDepth === !1)) &&
            this.clearDepth(),
          (e.depthInitialized = !0));
      }
      let h = this._renderContexts.get(m, this._mrt, this._callDepth);
      ((this._currentRenderContext = h),
        (this._currentRenderObjectFunction = this._renderObjectFunction || this.renderObject),
        (this._handleObjectFunction = this._renderObjectDirect),
        this.info.calls++,
        this.info.render.calls++,
        this.info.render.frameCalls++,
        (i.renderId = this.info.calls),
        this.backend.updateTimeStampUID(h),
        this.inspector.beginRender(this.backend.getTimestampUID(h), e, t, m),
        e.matrixWorldAutoUpdate === !0 && e.updateMatrixWorld(),
        (t = this._updateCamera(t, d)));
      let g = this._canvasTarget,
        _ = g._viewport,
        v = g._scissor,
        y = g._pixelRatio;
      (m !== null && ((_ = m.viewport), (v = m.scissor), (y = 1)),
        this.getDrawingBufferSize(UM),
        WM.set(0, 0, UM.width, UM.height));
      let b = _.minDepth === void 0 ? 0 : _.minDepth,
        x = _.maxDepth === void 0 ? 1 : _.maxDepth;
      (h.viewportValue.copy(_).multiplyScalar(y).floor(),
        (h.viewportValue.width >>= p),
        (h.viewportValue.height >>= p),
        (h.viewportValue.minDepth = b),
        (h.viewportValue.maxDepth = x),
        (h.viewport = h.viewportValue.equals(WM) === !1),
        h.scissorValue.copy(v).multiplyScalar(y).floor(),
        (h.scissor = g._scissorTest && h.scissorValue.equals(WM) === !1),
        (h.scissorValue.width >>= p),
        (h.scissorValue.height >>= p),
        (h.clippingContext ||= new xM()),
        h.clippingContext.updateGlobal(l, t),
        l.onBeforeRender(this, e, t, m),
        qM.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse),
        t.isArrayCamera
          ? KM.setFromArrayCamera(t)
          : GM.setFromProjectionMatrix(qM, t.coordinateSystem, t.reversedDepth),
        this._renderLists.update(i.frameId));
      let S = this._renderLists.get(e, t, this.lighting);
      if (
        (S.begin(),
        this._projectObject(e, t, 0, S, h.clippingContext),
        S.finish(),
        this.sortObjects === !0 && S.sort(this._opaqueSort, this._transparentSort),
        m !== null)
      ) {
        this._textures.updateRenderTarget(m, p);
        let e = this._textures.get(m);
        ((h.textures = e.textures),
          (h.depthTexture = e.depthTexture),
          (h.width = e.width),
          (h.height = e.height),
          (h.renderTarget = m),
          (h.depth = m.depthBuffer),
          (h.stencil = m.stencilBuffer));
      } else
        ((h.textures = null),
          (h.depthTexture = null),
          (h.width = UM.width),
          (h.height = UM.height),
          (h.depth = this.depth),
          (h.stencil = this.stencil));
      ((h.width >>= p),
        (h.height >>= p),
        (h.activeCubeFace = f),
        (h.activeMipmapLevel = p),
        (h.occlusionQueryCount = S.occlusionQueryCount),
        (h.fullscreenPass = e.isQuadMesh === !0),
        h.scissorValue.max(JM.set(0, 0, 0, 0)),
        h.scissorValue.x + h.scissorValue.width > h.width &&
          (h.scissorValue.width = Math.max(h.width - h.scissorValue.x, 0)),
        h.scissorValue.y + h.scissorValue.height > h.height &&
          (h.scissorValue.height = Math.max(h.height - h.scissorValue.y, 0)),
        this._background.update(l, S, h),
        (h.camera = t),
        this.backend.beginRender(h));
      let { bundles: C, lightsNode: w, transparentDoublePass: T, transparent: E, opaque: D } = S;
      return (
        C.length > 0 && this._renderBundles(C, l, w),
        this.opaque === !0 && D.length > 0 && this._renderObjects(D, t, l, w),
        this.transparent === !0 && E.length > 0 && this._renderTransparents(E, T, t, l, w),
        this.backend.finishRender(h),
        (i.renderId = a),
        (this._currentRenderContext = o),
        (this._currentRenderObjectFunction = s),
        (this._handleObjectFunction = c),
        this.lighting.finishRender(e),
        this._callDepth--,
        r !== null && (this.setRenderTarget(u, f, p), this._renderOutput(m)),
        l.onAfterRender(this, e, t, m),
        this.inspector.finishRender(this.backend.getTimestampUID(h)),
        h
      );
    }
    _setXRLayerSize(e, t) {
      ((this._canvasTarget._width = e), (this._canvasTarget._height = t), this.setViewport(0, 0, e, t));
    }
    _renderOutput(e) {
      let t = this._nodes.getOutputCacheKey(),
        n = this._quadCache.get(e.texture),
        r;
      if (n === void 0) {
        ((r = new IT(new Zy())),
          (r.name = `Output Color Transform`),
          (r.material.name = `outputColorTransform`),
          (r.material.fragmentNode = this._nodes.getOutputNode(e.texture)),
          (n = { quad: r, cacheKey: t }),
          this._quadCache.set(e.texture, n));
        let i = () => {
          (r.material.dispose(),
            this._quadCache.delete(e.texture),
            e.texture.removeEventListener(`dispose`, i));
        };
        e.texture.addEventListener(`dispose`, i);
      } else
        ((r = n.quad),
          n.cacheKey !== t &&
            ((r.material.fragmentNode = this._nodes.getOutputNode(e.texture)),
            (r.material.needsUpdate = !0),
            (n.cacheKey = t)));
      let i = this.autoClear,
        a = this.xr.enabled;
      ((this.autoClear = !1),
        (this.xr.enabled = !1),
        this._renderOutputLayers(r, e),
        (this.autoClear = i),
        (this.xr.enabled = a));
    }
    getMaxAnisotropy() {
      return this.backend.capabilities.getMaxAnisotropy();
    }
    getActiveCubeFace() {
      return this._activeCubeFace;
    }
    getActiveMipmapLevel() {
      return this._activeMipmapLevel;
    }
    async setAnimationLoop(e) {
      (this._initialized === !1 && (await this.init()), this._animation.setAnimationLoop(e));
    }
    getAnimationLoop() {
      return this._animation.getAnimationLoop();
    }
    async getArrayBufferAsync(e, t = null, n = 0, r = -1) {
      if (t !== null && t.isReadbackBuffer && this.info.memoryMap.has(t) === !1) {
        this.info.createReadbackBuffer(t);
        let e = () => {
          (t.removeEventListener(`dispose`, e), this.info.destroyReadbackBuffer(t));
        };
        t.addEventListener(`dispose`, e);
      }
      if (n % 4 != 0 || (r > 0 && r % 4 != 0))
        throw Error(`THREE.Renderer: "getArrayBufferAsync()" offset and count must be a multiple of 4.`);
      return await this.backend.getArrayBufferAsync(e, t, n, r);
    }
    getContext() {
      return this.backend.getContext();
    }
    getPixelRatio() {
      return this._canvasTarget.getPixelRatio();
    }
    getDrawingBufferSize(e) {
      return this._canvasTarget.getDrawingBufferSize(e);
    }
    getSize(e) {
      return this._canvasTarget.getSize(e);
    }
    setPixelRatio(e = 1) {
      this._canvasTarget.setPixelRatio(e);
    }
    setDrawingBufferSize(e, t, n) {
      (this.xr && this.xr.isPresenting) || this._canvasTarget.setDrawingBufferSize(e, t, n);
    }
    setSize(e, t, n = !0) {
      (this.xr && this.xr.isPresenting) || this._canvasTarget.setSize(e, t, n);
    }
    setOpaqueSort(e) {
      this._opaqueSort = e;
    }
    setTransparentSort(e) {
      this._transparentSort = e;
    }
    getScissor(e) {
      return this._canvasTarget.getScissor(e);
    }
    setScissor(e, t, n, r) {
      this._canvasTarget.setScissor(e, t, n, r);
    }
    getScissorTest() {
      return this._canvasTarget.getScissorTest();
    }
    setScissorTest(e) {
      (this._canvasTarget.setScissorTest(e), this.backend.setScissorTest(e));
    }
    resetState() {
      if (this._initialized === !1)
        throw Error(
          `THREE.Renderer: .resetState() called before the backend is initialized. Use "await renderer.init();" before using this method.`,
        );
      this.backend.resetState();
    }
    getViewport(e) {
      return this._canvasTarget.getViewport(e);
    }
    setViewport(e, t, n, r, i = 0, a = 1) {
      this._canvasTarget.setViewport(e, t, n, r, i, a);
    }
    getClearColor(e) {
      return e.copy(this._clearColor);
    }
    setClearColor(e, t = 1) {
      (this._clearColor.set(e), (this._clearColor.a = t));
    }
    getClearAlpha() {
      return this._clearColor.a;
    }
    setClearAlpha(e) {
      this._clearColor.a = e;
    }
    getClearDepth() {
      return this.reversedDepthBuffer === !0 ? 1 - this._clearDepth : this._clearDepth;
    }
    setClearDepth(e) {
      this._clearDepth = e;
    }
    getClearStencil() {
      return this._clearStencil;
    }
    setClearStencil(e) {
      this._clearStencil = e;
    }
    isOccluded(e) {
      let t = this._currentRenderContext;
      return t && this.backend.isOccluded(t, e);
    }
    clear(e = !0, t = !0, n = !0) {
      if (this._initialized === !1)
        throw Error(
          `THREE.Renderer: .clear() called before the backend is initialized. Use "await renderer.init();" before using this method.`,
        );
      let r = this._renderTarget || this._getFrameBufferTarget(),
        i = null;
      if (r !== null) {
        this._textures.updateRenderTarget(r);
        let e = this._textures.get(r);
        ((i = this._renderContexts.get(r, null, -1)),
          (i.textures = e.textures),
          (i.depthTexture = e.depthTexture),
          (i.width = e.width),
          (i.height = e.height),
          (i.renderTarget = r),
          (i.depth = r.depthBuffer),
          (i.stencil = r.stencilBuffer));
        let t = this.backend.getClearColor();
        ((i.clearColorValue.r = t.r),
          (i.clearColorValue.g = t.g),
          (i.clearColorValue.b = t.b),
          (i.clearColorValue.a = t.a),
          (i.clearDepthValue = this.getClearDepth()),
          (i.clearStencilValue = this.getClearStencil()),
          (i.activeCubeFace = this.getActiveCubeFace()),
          (i.activeMipmapLevel = this.getActiveMipmapLevel()),
          r.depthBuffer === !0 && (e.depthInitialized = !0));
      }
      (this.backend.clear(e, t, n, i), r !== null && this._renderTarget === null && this._renderOutput(r));
    }
    clearColor() {
      this.clear(!0, !1, !1);
    }
    clearDepth() {
      this.clear(!1, !0, !1);
    }
    clearStencil() {
      this.clear(!1, !1, !0);
    }
    async clearAsync(e = !0, t = !0, n = !0) {
      (Ot(
        `Renderer: "clearAsync()" has been deprecated. Use "clear()" and "await renderer.init();" when creating the renderer.`,
      ),
        await this.init(),
        this.clear(e, t, n));
    }
    async clearColorAsync() {
      (Ot(
        `Renderer: "clearColorAsync()" has been deprecated. Use "clearColor()" and "await renderer.init();" when creating the renderer.`,
      ),
        this.clear(!0, !1, !1));
    }
    async clearDepthAsync() {
      (Ot(
        `Renderer: "clearDepthAsync()" has been deprecated. Use "clearDepth()" and "await renderer.init();" when creating the renderer.`,
      ),
        this.clear(!1, !0, !1));
    }
    async clearStencilAsync() {
      (Ot(
        `Renderer: "clearStencilAsync()" has been deprecated. Use "clearStencil()" and "await renderer.init();" when creating the renderer.`,
      ),
        this.clear(!1, !1, !0));
    }
    get needsFrameBufferTarget() {
      let e = this.currentToneMapping !== 0,
        t = this.currentColorSpace !== hn.workingColorSpace;
      return e || t;
    }
    get samples() {
      return this._samples;
    }
    get currentSamples() {
      let e = this._samples;
      return (
        this._renderTarget === null
          ? (this.needsFrameBufferTarget || this._currentRenderContext?.fullscreenPass === !0) && (e = 0)
          : (e = this._renderTarget.samples),
        e
      );
    }
    get currentToneMapping() {
      return this.isOutputTarget ? this.toneMapping : 0;
    }
    get currentColorSpace() {
      return this.isOutputTarget ? this.outputColorSpace : hn.workingColorSpace;
    }
    get isOutputTarget() {
      return this._renderTarget === this._outputRenderTarget || this._renderTarget === null;
    }
    async dispose() {
      if (this._initialized === !0) {
        (this.info.dispose(),
          this._inspector.dispose(),
          this._animation.dispose(),
          this._objects.dispose(),
          this._geometries.dispose(),
          this._pipelines.dispose(),
          this._nodes.dispose(),
          this._bindings.dispose(),
          this._renderLists.dispose(),
          this._renderContexts.dispose(),
          this._textures.dispose());
        for (let e of this._frameBufferTargets.keys()) e.dispose();
        await this.backend.dispose();
      }
      (this.setRenderTarget(null), this.setAnimationLoop(null));
    }
    setRenderTarget(e, t = 0, n = 0) {
      ((this._renderTarget = e), (this._activeCubeFace = t), (this._activeMipmapLevel = n));
    }
    getRenderTarget() {
      return this._renderTarget;
    }
    setOutputRenderTarget(e) {
      this._outputRenderTarget = e;
    }
    getOutputRenderTarget() {
      return this._outputRenderTarget;
    }
    setCanvasTarget(e) {
      (this._canvasTarget.removeEventListener(`resize`, this._onCanvasTargetResize),
        (this._canvasTarget = e),
        this._canvasTarget.addEventListener(`resize`, this._onCanvasTargetResize));
    }
    getCanvasTarget() {
      return this._canvasTarget;
    }
    _resetXRState() {
      (this.backend.setXRTarget(null), this.setOutputRenderTarget(null), this.setRenderTarget(null));
      for (let e of this._frameBufferTargets.keys()) e.dispose();
    }
    setRenderObjectFunction(e) {
      this._renderObjectFunction = e;
    }
    getRenderObjectFunction() {
      return this._renderObjectFunction;
    }
    compute(e, t = null) {
      if (this._isDeviceLost === !0) return;
      if (this._initialized === !1)
        return (
          Et(
            `Renderer: ".compute()" called before the backend is initialized. Try using ".computeAsync()" instead.`,
          ),
          this.computeAsync(e, t)
        );
      let n = this._nodes.nodeFrame,
        r = n.renderId;
      (this.info.calls++,
        this.info.compute.calls++,
        this.info.compute.frameCalls++,
        (n.renderId = this.info.calls),
        this.backend.updateTimeStampUID(e),
        this.inspector.beginCompute(this.backend.getTimestampUID(e), e));
      let i = this.backend,
        a = this._pipelines,
        o = this._bindings,
        s = this._nodes,
        c = Array.isArray(e) ? e : [e];
      if (c[0] === void 0 || c[0].isComputeNode !== !0)
        throw Error(`THREE.Renderer: .compute() expects a ComputeNode.`);
      i.beginCompute(e);
      for (let n of c) {
        if (a.has(n) === !1) {
          let e = () => {
            (n.removeEventListener(`dispose`, e), a.delete(n), o.deleteForCompute(n), s.delete(n));
          };
          n.addEventListener(`dispose`, e);
          let t = n.onInitFunction;
          t !== null && t.call(n, { renderer: this });
        }
        (s.updateBeforeForCompute(n), s.updateForCompute(n), o.updateForCompute(n));
        let r = o.getForCompute(n),
          c = a.getForCompute(n, r);
        (i.compute(e, n, r, c, t), s.updateAfterForCompute(n));
      }
      (i.finishCompute(e), (n.renderId = r), this.inspector.finishCompute(this.backend.getTimestampUID(e)));
    }
    async computeAsync(e, t = null) {
      (this._initialized === !1 && (await this.init()), this.compute(e, t));
    }
    async hasFeatureAsync(e) {
      return (
        Ot(
          `Renderer: "hasFeatureAsync()" has been deprecated. Use "hasFeature()" and "await renderer.init();" when creating the renderer.`,
        ),
        await this.init(),
        this.hasFeature(e)
      );
    }
    async resolveTimestampsAsync(e = `render`) {
      return (this._initialized === !1 && (await this.init()), this.backend.resolveTimestampsAsync(e));
    }
    hasFeature(e) {
      if (this._initialized === !1)
        throw Error(
          `THREE.Renderer: .hasFeature() called before the backend is initialized. Use "await renderer.init();" before using this method.`,
        );
      return this.backend.hasFeature(e);
    }
    hasInitialized() {
      return this._initialized;
    }
    async initTextureAsync(e) {
      (Ot(
        `Renderer: "initTextureAsync()" has been deprecated. Use "initTexture()" and "await renderer.init();" when creating the renderer.`,
      ),
        await this.init(),
        this.initTexture(e));
    }
    initTexture(e) {
      if (this._initialized === !1)
        throw Error(
          `THREE.Renderer: .initTexture() called before the backend is initialized. Use "await renderer.init();" before using this method.`,
        );
      this._textures.updateTexture(e);
    }
    initRenderTarget(e) {
      if (this._initialized === !1)
        throw Error(
          `THREE.Renderer: .initRenderTarget() called before the backend is initialized. Use "await renderer.init();" before using this method.`,
        );
      this._textures.updateRenderTarget(e);
      let t = this._textures.get(e),
        n = this._renderContexts.get(e);
      ((n.textures = t.textures),
        (n.depthTexture = t.depthTexture),
        (n.width = t.width),
        (n.height = t.height),
        (n.renderTarget = e),
        (n.depth = e.depthBuffer),
        (n.stencil = e.stencilBuffer),
        this.backend.initRenderTarget(n));
    }
    copyFramebufferToTexture(e, t = null) {
      if (t !== null) {
        if (t.isVector2) t = JM.set(t.x, t.y, e.image.width, e.image.height).floor();
        else if (t.isVector4) t = JM.copy(t).floor();
        else {
          Dt(`Renderer.copyFramebufferToTexture: Invalid rectangle.`);
          return;
        }
      } else t = JM.set(0, 0, e.image.width, e.image.height);
      let n = this._currentRenderContext,
        r;
      (n === null
        ? ((r = this._renderTarget || this._getFrameBufferTarget()),
          r !== null && (this._textures.updateRenderTarget(r), (n = this._textures.get(r))))
        : (r = n.renderTarget),
        this._textures.updateTexture(e, { renderTarget: r }),
        this.backend.copyFramebufferToTexture(e, n, t),
        this._inspector.copyFramebufferToTexture(e));
    }
    copyTextureToTexture(e, t, n = null, r = null, i = 0, a = 0) {
      (this._textures.updateTexture(e),
        this._textures.updateTexture(t),
        this.backend.copyTextureToTexture(e, t, n, r, i, a),
        this._inspector.copyTextureToTexture(e, t));
    }
    async readRenderTargetPixelsAsync(e, t, n, r, i, a = 0, o = 0) {
      return this.backend.copyTextureToBuffer(e.textures[a], t, n, r, i, o);
    }
    _projectObject(e, t, n, r, i) {
      if (e.visible === !1) return;
      if (e.layers.test(t.layers)) {
        if (e.isGroup) ((n = e.renderOrder), e.isClippingGroup && e.enabled && (i = i.getGroupContext(e)));
        else if (e.isLOD) e.autoUpdate === !0 && e.update(t);
        else if (e.isLight) r.pushLight(e);
        else if (e.isSprite) {
          let a = t.isArrayCamera ? KM : GM;
          if (!e.frustumCulled || e.intersectsFrustum(a)) {
            this.sortObjects === !0 && JM.setFromMatrixPosition(e.matrixWorld).applyMatrix4(qM);
            let { geometry: t, material: a } = e;
            a.visible && r.push(e, t, a, n, JM.z, null, i);
          }
        } else if (e.isLineLoop)
          Dt(
            `Renderer: Objects of type THREE.LineLoop are not supported. Please use THREE.Line or THREE.LineSegments.`,
          );
        else if (e.isMesh || e.isLine || e.isPoints) {
          let a = t.isArrayCamera ? KM : GM;
          if (!e.frustumCulled || e.intersectsFrustum(a)) {
            let { geometry: t, material: a } = e;
            if (
              (this.sortObjects === !0 &&
                (t.boundingSphere === null && t.computeBoundingSphere(),
                JM.copy(t.boundingSphere.center).applyMatrix4(e.matrixWorld).applyMatrix4(qM)),
              Array.isArray(a))
            ) {
              let o = t.groups;
              for (let s = 0, c = o.length; s < c; s++) {
                let c = o[s],
                  l = a[c.materialIndex];
                l && l.visible && r.push(e, t, l, n, JM.z, c, i);
              }
            } else a.visible && r.push(e, t, a, n, JM.z, null, i);
          }
        }
      }
      if (e.isBundleGroup === !0 && this.backend.beginBundle !== void 0) {
        let a = r;
        r = this._renderLists.get(e, t, this.lighting);
        let o = this._bundles.get(e, t, this._currentRenderContext),
          s = this.backend.get(o);
        if (this._bundleNeedsUpdate(e, s)) {
          (r.begin(), s.renderObjects === void 0 ? (s.renderObjects = []) : (s.renderObjects.length = 0));
          let a = e.children;
          for (let e = 0, o = a.length; e < o; e++) this._projectObject(a[e], t, n, r, i);
          r.finish();
        }
        a.pushBundle({ bundleGroup: e, camera: t, renderList: r });
        return;
      }
      let a = e.children;
      for (let e = 0, o = a.length; e < o; e++) this._projectObject(a[e], t, n, r, i);
    }
    _renderBundles(e, t, n) {
      for (let r of e) this._renderBundle(r, t, n);
    }
    _renderTransparents(e, t, n, r, i) {
      if (t.length > 0) {
        for (let { material: e } of t) e.side = 1;
        this._renderObjects(t, n, r, i, `backSide`);
        for (let { material: e } of t) e.side = 0;
        this._renderObjects(e, n, r, i);
        for (let { material: e } of t) e.side = 2;
      } else this._renderObjects(e, n, r, i);
    }
    _renderObjects(e, t, n, r, i = null) {
      for (let a = 0, o = e.length; a < o; a++) {
        let { object: o, geometry: s, material: c, group: l, clippingContext: u } = e[a];
        this._currentRenderObjectFunction(o, n, t, s, c, l, r, u, i);
      }
    }
    _getShadowNodes(e) {
      let t = e.version,
        n = this._cacheShadowNodes.get(e);
      if (n === void 0 || n.version !== t) {
        let r = e.map && e.map.isTexture,
          i = e.colorNode && e.colorNode.isNode,
          a = e.castShadowNode && e.castShadowNode.isNode,
          o = (e.maskShadowNode && e.maskShadowNode.isNode) || (e.maskNode && e.maskNode.isNode),
          s = null,
          c = null,
          l = null;
        if (r || i || a || o) {
          let t, n;
          if (
            (a
              ? ((t = e.castShadowNode.rgb),
                (n = e.castShadowNode.a),
                this.shadowMap.transmitted !== !0 &&
                  Ot(
                    "Renderer: `shadowMap.transmitted` needs to be set to `true` when using `material.castShadowNode`.",
                  ))
              : ((t = R(0)), (n = F(1))),
            r && (n = n.mul(qg(`map`, `texture`, e).a)),
            i && (n = n.mul(e.colorNode.a)),
            (c = Su(t, n)),
            o)
          ) {
            let t = e.maskShadowNode || e.maskNode;
            c = P(([e]) => (t.not().discard(), e))(c);
          }
        }
        (e.depthNode && e.depthNode.isNode && (l = e.depthNode),
          e.castShadowPositionNode && e.castShadowPositionNode.isNode
            ? (s = e.castShadowPositionNode)
            : e.positionNode && e.positionNode.isNode && (s = e.positionNode),
          (n = { version: t, colorNode: c, depthNode: l, positionNode: s }),
          this._cacheShadowNodes.set(e, n));
      }
      return n;
    }
    _updateCamera(e, t) {
      let n = this.xr;
      if (n.isPresenting === !1 || t === !1) {
        let t = !1;
        if (this.reversedDepthBuffer === !0 && e.reversedDepth !== !0) {
          if (((e._reversedDepth = !0), e.isArrayCamera)) for (let t of e.cameras) t._reversedDepth = !0;
          t = !0;
        }
        let n = this.coordinateSystem;
        if (e.coordinateSystem !== n) {
          if (((e.coordinateSystem = n), e.isArrayCamera)) for (let t of e.cameras) t.coordinateSystem = n;
          t = !0;
        }
        if (t === !0 && (e.updateProjectionMatrix(), e.isArrayCamera))
          for (let t of e.cameras) t.updateProjectionMatrix();
      }
      return (
        e.parent === null && e.matrixWorldAutoUpdate === !0 && e.updateMatrixWorld(),
        t === !0 &&
          n.enabled === !0 &&
          n.isPresenting === !0 &&
          (n.cameraAutoUpdate === !0 && n.updateCamera(e), (e = n.getCamera())),
        e
      );
    }
    renderObject(e, t, n, r, i, a, o, s = null, c = null) {
      let l = !1,
        u,
        d,
        f,
        p,
        m,
        h,
        g,
        _ = this._currentSourceMaterial;
      if ((e.onBeforeRender(this, t, n, r, i, a), i.allowOverride === !0 && t.overrideMaterial !== null)) {
        this._currentSourceMaterial = i;
        let e = t.overrideMaterial;
        if (
          ((l = !0),
          (u = e.isNodeMaterial ? e.colorNode : null),
          (d = e.isNodeMaterial ? e.depthNode : null),
          (f = e.isNodeMaterial ? e.positionNode : null),
          (p = t.overrideMaterial.side),
          (m = e.displacementMap),
          (h = e.displacementScale),
          (g = e.displacementBias),
          i.positionNode && i.positionNode.isNode && (e.positionNode = i.positionNode),
          (e.alphaTest = i.alphaTest),
          (e.alphaMap = i.alphaMap),
          (e.displacementMap = i.displacementMap),
          (e.displacementScale = i.displacementScale),
          (e.displacementBias = i.displacementBias),
          (e.transparent =
            i.transparent ||
            i.transmission > 0 ||
            (i.transmissionNode && i.transmissionNode.isNode) ||
            (i.backdropNode && i.backdropNode.isNode)),
          e.isShadowPassMaterial)
        ) {
          let { colorNode: t, depthNode: n, positionNode: r } = this._getShadowNodes(i);
          ((e.side =
            this.shadowMap.type === 3
              ? i.shadowSide === null
                ? i.side
                : i.shadowSide
              : i.shadowSide === null
                ? YM[i.side]
                : i.shadowSide),
            t !== null && (e.colorNode = t),
            n !== null && (e.depthNode = n),
            r !== null && (e.positionNode = r));
        }
        i = e;
      }
      (i.transparent === !0 && i.side === 2 && i.forceSinglePass === !1
        ? ((i.side = 1),
          this._handleObjectFunction(e, i, t, n, o, a, s, `backSide`),
          (i.side = 0),
          this._handleObjectFunction(e, i, t, n, o, a, s, c),
          (i.side = 2))
        : this._handleObjectFunction(e, i, t, n, o, a, s, c),
        l &&
          ((t.overrideMaterial.colorNode = u),
          (t.overrideMaterial.depthNode = d),
          (t.overrideMaterial.positionNode = f),
          (t.overrideMaterial.side = p),
          (t.overrideMaterial.displacementMap = m),
          (t.overrideMaterial.displacementScale = h),
          (t.overrideMaterial.displacementBias = g)),
        (this._currentSourceMaterial = _),
        e.onAfterRender(this, t, n, r, i, a));
    }
    hasCompatibility(e) {
      if (this._initialized === !1)
        throw Error(
          `THREE.Renderer: .hasCompatibility() called before the backend is initialized. Use "await renderer.init();" before using this method.`,
        );
      return this.backend.hasCompatibility(e);
    }
    _renderObjectDirect(e, t, n, r, i, a, o, s) {
      let c = this._objects.get(e, t, n, r, i, this._currentRenderContext, o, s);
      ((c.drawRange = e.geometry.drawRange),
        (c.group = a),
        this._currentRenderBundle !== null &&
          (this.backend.get(this._currentRenderBundle).renderObjects.push(c),
          (c.bundle = this._currentRenderBundle.bundleGroup)));
      let l = this._nodes.needsRefresh(c);
      (l === vt.FULL
        ? (this._nodes.updateBefore(c),
          this._geometries.updateForRender(c),
          this._nodes.updateForRender(c),
          this._bindings.updateForRender(c))
        : l === vt.SHARED &&
          (this._nodes.updateBefore(c),
          this._nodes.updateForRender(c),
          this._bindings.updateSharedForRender(c)),
        this._pipelines.updateForRender(c),
        this._pipelines.isReady(c) &&
          (this.backend.draw(c, this.info), l !== vt.NONE && this._nodes.updateAfter(c)));
    }
    _createObjectPipeline(e, t, n, r, i, a, o, s) {
      if (this._compilationPromises !== null) {
        this._compilationPromises.push({
          object: e,
          material: t,
          scene: n,
          camera: r,
          lightsNode: i,
          group: a,
          clippingContext: o,
          passId: s,
          renderContext: this._currentRenderContext,
        });
        return;
      }
      let c = this._objects.get(e, t, n, r, i, this._currentRenderContext, o, s);
      ((c.drawRange = e.geometry.drawRange),
        (c.group = a),
        this._nodes.updateBefore(c),
        this._geometries.updateForRender(c),
        this._nodes.updateForRender(c),
        this._bindings.updateForRender(c),
        this._pipelines.getForRender(c, this._compilationPromises),
        this._nodes.updateAfter(c));
    }
    _onCanvasTargetResize() {
      this._initialized && this.backend.updateSize();
    }
    get compile() {
      return this.compileAsync;
    }
  },
  ZM = class {
    constructor(e = ``) {
      ((this.name = e), (this.visibility = 0));
    }
    setVisibility(e) {
      this.visibility |= e;
    }
    getVisibility() {
      return this.visibility;
    }
    clone() {
      return Object.assign(new this.constructor(), this);
    }
  };
