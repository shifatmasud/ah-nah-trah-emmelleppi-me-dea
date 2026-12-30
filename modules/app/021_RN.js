// bytes 777437-819110 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function RN(e) {
  return e.isDataTexture
    ? e.image.data
    : (typeof HTMLImageElement < `u` && e instanceof HTMLImageElement) ||
        (typeof HTMLCanvasElement < `u` && e instanceof HTMLCanvasElement) ||
        (typeof ImageBitmap < `u` && e instanceof ImageBitmap) ||
        (typeof OffscreenCanvas < `u` && e instanceof OffscreenCanvas)
      ? e
      : e.data;
}
var zN = class {
    constructor(e) {
      ((this.backend = e),
        (this.gl = this.backend.gl),
        (this.availableExtensions = this.gl.getSupportedExtensions()),
        (this.extensions = {}));
    }
    get(e) {
      let t = this.extensions[e];
      return (t === void 0 && ((t = this.gl.getExtension(e)), (this.extensions[e] = t)), t);
    }
    has(e) {
      return this.availableExtensions.includes(e);
    }
  },
  BN = class {
    constructor(e) {
      ((this.backend = e), (this.maxAnisotropy = null), (this.maxUniformBlockSize = null));
    }
    getMaxAnisotropy() {
      if (this.maxAnisotropy !== null) return this.maxAnisotropy;
      let e = this.backend.gl,
        t = this.backend.extensions;
      if (t.has(`EXT_texture_filter_anisotropic`) === !0) {
        let n = t.get(`EXT_texture_filter_anisotropic`);
        this.maxAnisotropy = e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
      } else this.maxAnisotropy = 0;
      return this.maxAnisotropy;
    }
    getUniformBufferLimit() {
      if (this.maxUniformBlockSize !== null) return this.maxUniformBlockSize;
      let e = this.backend.gl;
      return (
        (this.maxUniformBlockSize = e.getParameter(e.MAX_UNIFORM_BLOCK_SIZE)),
        this.maxUniformBlockSize
      );
    }
  },
  VN = {
    WEBGL_multi_draw: `WEBGL_multi_draw`,
    WEBGL_compressed_texture_astc: `texture-compression-astc`,
    WEBGL_compressed_texture_etc: `texture-compression-etc2`,
    WEBGL_compressed_texture_etc1: `texture-compression-etc1`,
    WEBGL_compressed_texture_pvrtc: `texture-compression-pvrtc`,
    WEBGL_compressed_texture_s3tc: `texture-compression-s3tc`,
    EXT_texture_compression_bptc: `texture-compression-bc`,
    EXT_disjoint_timer_query_webgl2: `timestamp-query`,
    OVR_multiview2: `OVR_multiview2`,
  },
  HN = class {
    constructor(e) {
      ((this.gl = e.gl),
        (this.extensions = e.extensions),
        (this.info = e.renderer.info),
        (this.mode = null),
        (this.index = 0),
        (this.type = null),
        (this.object = null));
    }
    render(e, t) {
      let { gl: n, mode: r, object: i, type: a, info: o, index: s } = this;
      (s === 0 ? n.drawArrays(r, e, t) : n.drawElements(r, t, a, e), o.update(i, t, 1));
    }
    renderInstances(e, t, n) {
      let { gl: r, mode: i, type: a, index: o, object: s, info: c } = this;
      n !== 0 &&
        (o === 0 ? r.drawArraysInstanced(i, e, t, n) : r.drawElementsInstanced(i, t, a, e, n),
        c.update(s, t, n));
    }
    renderMultiDraw(e, t, n) {
      let { extensions: r, mode: i, object: a, info: o } = this;
      if (n === 0) return;
      let s = r.get(`WEBGL_multi_draw`);
      if (s === null) for (let r = 0; r < n; r++) this.render(e[r], t[r]);
      else {
        this.index === 0
          ? s.multiDrawArraysWEBGL(i, e, 0, t, 0, n)
          : s.multiDrawElementsWEBGL(i, t, 0, this.type, e, 0, n);
        let r = 0;
        for (let e = 0; e < n; e++) r += t[e];
        o.update(a, r, 1);
      }
    }
  },
  UN = class {
    constructor(e = 256) {
      ((this.trackTimestamp = !0),
        (this.maxQueries = e),
        (this.currentQueryIndex = 0),
        (this.queryOffsets = new Map()),
        (this.isDisposed = !1),
        (this.lastValue = 0),
        (this.frames = []),
        (this.pendingResolve = !1),
        (this.timestamps = new Map()));
    }
    getTimestampFrames() {
      return this.frames;
    }
    getTimestamp(e) {
      let t = this.timestamps.get(e);
      return (t === void 0 && (Et(`TimestampQueryPool: No timestamp available for uid ${e}.`), (t = 0)), t);
    }
    hasTimestampQuery(e) {
      return this.timestamps.has(e);
    }
    allocateQueriesForContext() {}
    async resolveQueriesAsync() {}
    dispose() {}
  },
  WN = class extends UN {
    constructor(e, t, n = 2048) {
      if (
        (super(n),
        (this.gl = e),
        (this.type = t),
        (this.ext =
          e.getExtension(`EXT_disjoint_timer_query_webgl2`) || e.getExtension(`EXT_disjoint_timer_query`)),
        !this.ext)
      ) {
        (Et(`EXT_disjoint_timer_query not supported; timestamps will be disabled.`),
          (this.trackTimestamp = !1));
        return;
      }
      this.queries = [];
      for (let t = 0; t < this.maxQueries; t++) this.queries.push(e.createQuery());
      ((this.activeQuery = null), (this.queryStates = new Map()));
    }
    allocateQueriesForContext(e) {
      if (!this.trackTimestamp) return null;
      this.currentQueryIndex + 2 > this.maxQueries &&
        (this.resolveQueriesAsync(),
        (this.currentQueryIndex = 0),
        this.queryOffsets.clear(),
        this.queryStates.clear(),
        (this.activeQuery = null));
      let t = this.currentQueryIndex;
      return (
        (this.currentQueryIndex += 2),
        this.queryStates.set(t, `inactive`),
        this.queryOffsets.set(e, t),
        t
      );
    }
    beginQuery(e) {
      if (!this.trackTimestamp || this.isDisposed) return;
      let t = this.queryOffsets.get(e);
      if (t == null || this.activeQuery !== null) return;
      let n = this.queries[t];
      if (n)
        try {
          this.queryStates.get(t) === `inactive` &&
            (this.gl.beginQuery(this.ext.TIME_ELAPSED_EXT, n),
            (this.activeQuery = t),
            this.queryStates.set(t, `started`));
        } catch (e) {
          (Dt(`Error in beginQuery:`, e), (this.activeQuery = null), this.queryStates.set(t, `inactive`));
        }
    }
    endQuery(e) {
      if (!this.trackTimestamp || this.isDisposed) return;
      let t = this.queryOffsets.get(e);
      if (t != null && this.activeQuery === t)
        try {
          (this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),
            this.queryStates.set(t, `ended`),
            (this.activeQuery = null));
        } catch (e) {
          (Dt(`Error in endQuery:`, e), this.queryStates.set(t, `inactive`), (this.activeQuery = null));
        }
    }
    async resolveQueriesAsync() {
      if (!this.trackTimestamp || this.pendingResolve) return this.lastValue;
      this.pendingResolve = !0;
      try {
        let e = new Map();
        for (let [t, n] of this.queryOffsets)
          if (this.queryStates.get(n) === `ended`) {
            let r = this.queries[n];
            e.set(t, this.resolveQuery(r));
          }
        if (e.size === 0) return this.lastValue;
        let t = {},
          n = [];
        this.timestamps.clear();
        for (let [r, i] of e) {
          let e = r.match(/^(.*):f(\d+)$/),
            a = parseInt(e[2]);
          (n.includes(a) === !1 && n.push(a), t[a] === void 0 && (t[a] = 0));
          let o = await i;
          (this.timestamps.set(r, o), (t[a] += o));
        }
        let r = t[n[n.length - 1]];
        return (
          (this.lastValue = r),
          (this.frames = n),
          (this.currentQueryIndex = 0),
          this.queryOffsets.clear(),
          this.queryStates.clear(),
          (this.activeQuery = null),
          r
        );
      } catch (e) {
        return (Dt(`Error resolving queries:`, e), this.lastValue);
      } finally {
        this.pendingResolve = !1;
      }
    }
    async resolveQuery(e) {
      return new Promise((t) => {
        if (this.isDisposed) {
          t(this.lastValue);
          return;
        }
        let n,
          r = !1,
          i = () => {
            n &&= (clearTimeout(n), null);
          },
          a = (e) => {
            r || ((r = !0), i(), t(e));
          },
          o = () => {
            if (this.isDisposed) {
              a(this.lastValue);
              return;
            }
            try {
              if (this.gl.getParameter(this.ext.GPU_DISJOINT_EXT)) {
                a(this.lastValue);
                return;
              }
              if (!this.gl.getQueryParameter(e, this.gl.QUERY_RESULT_AVAILABLE)) {
                n = setTimeout(o, 1);
                return;
              }
              let r = this.gl.getQueryParameter(e, this.gl.QUERY_RESULT);
              t(Number(r) / 1e6);
            } catch (e) {
              (Dt(`Error checking query:`, e), t(this.lastValue));
            }
          };
        o();
      });
    }
    dispose() {
      if (!this.isDisposed && ((this.isDisposed = !0), this.trackTimestamp)) {
        for (let e of this.queries) this.gl.deleteQuery(e);
        ((this.queries = []),
          this.queryStates.clear(),
          this.queryOffsets.clear(),
          this.timestamps.clear(),
          (this.frames = []),
          (this.lastValue = 0),
          (this.activeQuery = null));
      }
    }
  },
  GN = [],
  KN = class extends TN {
    constructor(e = {}) {
      (super(e),
        (this.isWebGLBackend = !0),
        (this.attributeUtils = null),
        (this.extensions = null),
        (this.capabilities = null),
        (this.textureUtils = null),
        (this.bufferRenderer = null),
        (this.gl = null),
        (this.state = null),
        (this.utils = null),
        (this.vaoCache = {}),
        (this.transformFeedbackCache = {}),
        (this.discard = !1),
        (this.disjoint = null),
        (this.parallel = null),
        (this._currentContext = null),
        (this._knownBindings = new WeakSet()),
        (this._supportsInvalidateFramebuffer =
          typeof navigator > `u` ? !1 : /OculusBrowser/g.test(navigator.userAgent)),
        (this._xrFramebuffer = null));
    }
    init(e) {
      super.init(e);
      let t = this.parameters,
        n = { antialias: e.currentSamples > 0, alpha: !0, depth: e.depth, stencil: e.stencil },
        r = t.context === void 0 ? e.domElement.getContext(`webgl2`, n) : t.context;
      function i(t) {
        t.preventDefault();
        let n = {
          api: `WebGL`,
          message: t.statusMessage || `Unknown reason`,
          reason: null,
          originalEvent: t,
        };
        e.onDeviceLost(n);
      }
      ((this._onContextLost = i),
        e.domElement.addEventListener(`webglcontextlost`, i, !1),
        (this.gl = r),
        (this.extensions = new zN(this)),
        (this.capabilities = new BN(this)),
        (this.attributeUtils = new ON(this)),
        (this.textureUtils = new LN(this)),
        (this.bufferRenderer = new HN(this)),
        (this.state = new jN(this)),
        (this.utils = new MN(this)),
        this.extensions.get(`EXT_color_buffer_float`),
        this.extensions.get(`WEBGL_clip_cull_distance`),
        this.extensions.get(`OES_texture_float_linear`),
        this.extensions.get(`EXT_color_buffer_half_float`),
        this.extensions.get(`WEBGL_multisampled_render_to_texture`),
        this.extensions.get(`WEBGL_render_shared_exponent`),
        this.extensions.get(`WEBGL_multi_draw`),
        this.extensions.get(`OVR_multiview2`),
        this.extensions.get(`EXT_clip_control`),
        (this.disjoint = this.extensions.get(`EXT_disjoint_timer_query_webgl2`)),
        (this.parallel = this.extensions.get(`KHR_parallel_shader_compile`)),
        (this.drawBuffersIndexedExt = this.extensions.get(`OES_draw_buffers_indexed`)),
        t.reversedDepthBuffer &&
          (this.extensions.has(`EXT_clip_control`)
            ? (e.reversedDepthBuffer = !0)
            : (Et(
                `WebGPURenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`,
              ),
              (e.reversedDepthBuffer = !1))),
        e.reversedDepthBuffer && this.state.setReversedDepth(!0));
    }
    get coordinateSystem() {
      return mt;
    }
    get hasTimestamp() {
      return this.disjoint !== null;
    }
    async getArrayBufferAsync(e, t = null, n = 0, r = -1) {
      return await this.attributeUtils.getArrayBufferAsync(e, t, n, r);
    }
    async makeXRCompatible() {
      this.gl.getContextAttributes().xrCompatible !== !0 && (await this.gl.makeXRCompatible());
    }
    setXRTarget(e) {
      this._xrFramebuffer = e;
    }
    setXRRenderTargetTextures(e, t, n = null) {
      let r = this.gl;
      if ((this.set(e.texture, { textureGPU: t, glInternalFormat: r.RGBA8 }), n !== null)) {
        let t = e.stencilBuffer ? r.DEPTH24_STENCIL8 : r.DEPTH_COMPONENT24;
        (this.set(e.depthTexture, { textureGPU: n, glInternalFormat: t }),
          this.extensions.has(`WEBGL_multisampled_render_to_texture`) === !0 &&
            e._autoAllocateDepthBuffer === !0 &&
            e.multiview === !1 &&
            Et(
              `WebGLBackend: Render-to-texture extension was disabled because an external texture was provided`,
            ),
          (e._autoAllocateDepthBuffer = !1));
      }
    }
    initTimestampQuery(e, t) {
      if (!this.disjoint || !this.trackTimestamp) return;
      this.timestampQueryPool[e] || (this.timestampQueryPool[e] = new WN(this.gl, e, 2048));
      let n = this.timestampQueryPool[e];
      n.allocateQueriesForContext(t) !== null && n.beginQuery(t);
    }
    prepareTimestampBuffer(e, t) {
      this.disjoint && this.trackTimestamp && this.timestampQueryPool[e].endQuery(t);
    }
    getContext() {
      return this.gl;
    }
    beginRender(e) {
      let { state: t } = this,
        n = this.get(e);
      if (e.viewport) this.updateViewport(e);
      else {
        let { width: e, height: n } = this.getDrawingBufferSize();
        t.viewport(0, 0, e, n);
      }
      if (e.scissor) this.updateScissor(e);
      else {
        let { width: e, height: n } = this.getDrawingBufferSize();
        t.scissor(0, 0, e, n);
      }
      (this.initTimestampQuery(gt.RENDER, this.getTimestampUID(e)),
        (n.previousContext = this._currentContext),
        (this._currentContext = e),
        this._setFramebuffer(e),
        this.clear(e.clearColor, e.clearDepth, e.clearStencil, e, !1));
      let r = e.occlusionQueryCount;
      r > 0
        ? ((n.currentOcclusionQueries = n.occlusionQueries),
          (n.currentOcclusionQueryObjects = n.occlusionQueryObjects),
          (n.lastOcclusionObject = null),
          (n.occlusionQueries = Array(r)),
          (n.occlusionQueryObjects = Array(r)),
          (n.occlusionQueryIndex = 0))
        : n.lastOcclusionObject !== void 0 && (n.lastOcclusionObject = void 0);
    }
    finishRender(e) {
      let { gl: t, state: n } = this,
        r = this.get(e),
        i = r.previousContext;
      if ((n.resetVertexState(), e.occlusionQueryCount > 0)) {
        let n = r.lastOcclusionObject;
        (n && n.occlusionTest === !0 && t.endQuery(t.ANY_SAMPLES_PASSED), this.resolveOccludedAsync(e));
      }
      let a = e.textures;
      if (a !== null)
        for (let e = 0; e < a.length; e++) {
          let t = a[e];
          t.generateMipmaps && this.generateMipmaps(t);
        }
      if (((this._currentContext = i), this._resolveRenderTarget(e), i !== null)) {
        if ((this._setFramebuffer(i), i.viewport)) this.updateViewport(i);
        else {
          let { width: e, height: t } = this.getDrawingBufferSize();
          n.viewport(0, 0, e, t);
        }
        if (i.scissor) this.updateScissor(i);
        else {
          let { width: e, height: t } = this.getDrawingBufferSize();
          n.scissor(0, 0, e, t);
        }
      }
      this.prepareTimestampBuffer(gt.RENDER, this.getTimestampUID(e));
    }
    resolveOccludedAsync(e) {
      let t = this.get(e),
        { currentOcclusionQueries: n, currentOcclusionQueryObjects: r } = t;
      if (n && r) {
        let e = new WeakSet(),
          { gl: i } = this;
        ((t.currentOcclusionQueryObjects = null), (t.currentOcclusionQueries = null));
        let a = () => {
          let o = !0;
          for (let t = 0; t < n.length; t++) {
            let a = n[t];
            a &&
              (i.getQueryParameter(a, i.QUERY_RESULT_AVAILABLE)
                ? (i.getQueryParameter(a, i.QUERY_RESULT) === 0 && e.add(r[t]),
                  (n[t] = null),
                  i.deleteQuery(a))
                : (o = !1));
          }
          o === !1 ? requestAnimationFrame(a) : (t.occluded = e);
        };
        a();
      }
    }
    isOccluded(e, t) {
      let n = this.get(e);
      return n.occluded && n.occluded.has(t);
    }
    updateViewport(e) {
      let { state: t } = this,
        { x: n, y: r, width: i, height: a } = e.viewportValue;
      t.viewport(n, e.height - a - r, i, a);
    }
    updateScissor(e) {
      let { state: t } = this,
        { x: n, y: r, width: i, height: a } = e.scissorValue;
      t.scissor(n, e.height - a - r, i, a);
    }
    setScissorTest(e) {
      this.state.setScissorTest(e);
    }
    resetState() {
      this.state.reset();
    }
    getClearColor() {
      let e = super.getClearColor();
      return ((e.r *= e.a), (e.g *= e.a), (e.b *= e.a), e);
    }
    clear(e, t, n, r = null, i = !0, a = !0) {
      let { gl: o, renderer: s } = this;
      r === null && (r = { textures: null, clearColorValue: this.getClearColor() });
      let c = 0;
      if (
        (e && (c |= o.COLOR_BUFFER_BIT),
        t && (c |= o.DEPTH_BUFFER_BIT),
        n && (c |= o.STENCIL_BUFFER_BIT),
        c !== 0)
      ) {
        let l;
        l = r.clearColorValue ? r.clearColorValue : this.getClearColor();
        let u = s.getClearDepth(),
          d = s.getClearStencil();
        if (
          (t && this.state.setDepthMask(!0), n && this.state.setStencilMask(4294967295), r.textures === null)
        )
          (e && o.clearColor(l.r, l.g, l.b, l.a), t && o.clearDepth(u), n && o.clearStencil(d), o.clear(c));
        else {
          if ((i && this._setFramebuffer(r), e))
            for (let e = 0; e < r.textures.length; e++) {
              let t = r.mrt ? r.mrt.getClearColor(r.textures[e].name) : null;
              t === null
                ? e === 0
                  ? o.clearBufferfv(o.COLOR, e, [l.r, l.g, l.b, l.a])
                  : o.clearBufferfv(o.COLOR, e, [0, 0, 0, 1])
                : o.clearBufferfv(o.COLOR, e, [t.r, t.g, t.b, t.a]);
            }
          (t && n
            ? o.clearBufferfi(o.DEPTH_STENCIL, 0, u, d)
            : t
              ? o.clearBufferfv(o.DEPTH, 0, [u])
              : n && o.clearBufferiv(o.STENCIL, 0, [d]),
            i && a && this._resolveRenderTarget(r),
            i &&
              this._currentContext !== null &&
              this._currentContext !== r &&
              this._setFramebuffer(this._currentContext));
        }
      }
    }
    beginCompute(e) {
      let { state: t, gl: n } = this;
      (t.bindFramebuffer(n.FRAMEBUFFER, null), this.initTimestampQuery(gt.COMPUTE, this.getTimestampUID(e)));
    }
    compute(e, t, n, r, i = null) {
      let { state: a, gl: o } = this;
      this.discard === !1 && (a.enable(o.RASTERIZER_DISCARD), (this.discard = !0));
      let { programGPU: s, transformBuffers: c, attributes: l } = this.get(r),
        u = this._getVaoKey(l),
        d = this.vaoCache[u];
      (d === void 0 ? (this.vaoCache[u] = this._createVao(l)) : a.setVertexState(d),
        a.useProgram(s),
        this._bindUniforms(n));
      let f = this._getTransformFeedback(c);
      (o.bindTransformFeedback(o.TRANSFORM_FEEDBACK, f),
        o.beginTransformFeedback(o.POINTS),
        (i = i === null ? t.count : i),
        Array.isArray(i)
          ? (Ot(`WebGLBackend.compute(): The count parameter must be a single number, not an array.`),
            (i = i[0]))
          : i &&
            typeof i == `object` &&
            i.isIndirectStorageBufferAttribute &&
            (Ot(
              `WebGLBackend.compute(): The count parameter must be a single number, not IndirectStorageBufferAttribute`,
            ),
            (i = t.count)),
        l[0].isStorageInstancedBufferAttribute
          ? o.drawArraysInstanced(o.POINTS, 0, 1, i)
          : o.drawArrays(o.POINTS, 0, i),
        o.endTransformFeedback(),
        o.bindTransformFeedback(o.TRANSFORM_FEEDBACK, null));
      for (let e = 0; e < c.length; e++) {
        let t = c[e];
        (t.pbo && this.has(t.pbo) && this.textureUtils.copyBufferToTexture(t.transformBuffer, t.pbo),
          t.switchBuffers());
      }
    }
    finishCompute(e) {
      let { state: t, gl: n } = this;
      ((this.discard = !1),
        t.disable(n.RASTERIZER_DISCARD),
        this.prepareTimestampBuffer(gt.COMPUTE, this.getTimestampUID(e)),
        this._currentContext && this._setFramebuffer(this._currentContext));
    }
    _isRenderCameraDepthArray(e) {
      return e.depthTexture && e.depthTexture.isArrayTexture && e.camera.isArrayCamera;
    }
    _draw(e, t, n, r, i, a) {
      if (e.isBatchedMesh) {
        if (this.hasFeature(`WEBGL_multi_draw`) === !1) {
          let { gl: n } = this,
            r = n.getUniformLocation(a, `nodeUniformDrawId`),
            i = e._multiDrawStarts,
            o = e._multiDrawCounts,
            s = e._multiDrawCount;
          for (let e = 0; e < s; e++) (n.uniform1ui(r, e), t.render(i[e], o[e]));
        } else t.renderMultiDraw(e._multiDrawStarts, e._multiDrawCounts, e._multiDrawCount);
      } else i > 1 ? t.renderInstances(n, r, i) : t.render(n, r);
    }
    draw(e) {
      let { object: t, pipeline: n, material: r, context: i, hardwareClippingPlanes: a } = e,
        { programGPU: o } = this.get(n),
        { gl: s, state: c } = this,
        l = this.get(i),
        u = e.getDrawParameters();
      if (u === null) return;
      this._bindUniforms(e.getBindings());
      let d = t.isMesh && t.matrixWorld.determinantAffine() < 0;
      (c.setMaterial(r, d, a),
        i.mrt !== null && i.textures !== null && c.setMRTBlending(i.textures, i.mrt, r),
        c.useProgram(o));
      let f = e.getAttributes(),
        p = this.get(f),
        m = p.vaoGPU;
      if (m === void 0) {
        let e = this._getVaoKey(f);
        ((m = this.vaoCache[e]),
          m === void 0 && ((m = this._createVao(f)), (this.vaoCache[e] = m), (p.vaoGPU = m)));
      }
      let h = e.getIndex(),
        g = h === null ? null : this.get(h).bufferGPU;
      c.setVertexState(m, g);
      let _ = l.lastOcclusionObject;
      if (_ !== t && _ !== void 0) {
        if (
          (_ !== null &&
            _.occlusionTest === !0 &&
            (s.endQuery(s.ANY_SAMPLES_PASSED), l.occlusionQueryIndex++),
          t.occlusionTest === !0)
        ) {
          let e = s.createQuery();
          (s.beginQuery(s.ANY_SAMPLES_PASSED, e),
            (l.occlusionQueries[l.occlusionQueryIndex] = e),
            (l.occlusionQueryObjects[l.occlusionQueryIndex] = t));
        }
        l.lastOcclusionObject = t;
      }
      let v = this.bufferRenderer;
      t.isPoints
        ? (v.mode = s.POINTS)
        : t.isLineSegments
          ? (v.mode = s.LINES)
          : t.isLine
            ? (v.mode = s.LINE_STRIP)
            : t.isLineLoop
              ? (v.mode = s.LINE_LOOP)
              : r.wireframe === !0
                ? (c.setLineWidth(r.wireframeLinewidth * this.renderer.getPixelRatio()), (v.mode = s.LINES))
                : (v.mode = s.TRIANGLES);
      let { vertexCount: y, instanceCount: b } = u,
        { firstVertex: x } = u;
      if (((v.object = t), h !== null)) {
        x *= h.array.BYTES_PER_ELEMENT;
        let e = this.get(h);
        ((v.index = h.count), (v.type = e.type));
      } else v.index = 0;
      if (e.camera.isArrayCamera === !0 && e.camera.cameras.length > 0 && e.camera.isMultiViewCamera === !1) {
        let n = this.get(e.camera),
          r = e.camera.cameras,
          i = e.getBindingGroup(`cameraIndex`).bindings[0];
        if (n.indexesGPU === void 0 || n.indexesGPU.length !== r.length) {
          let e = new Uint32Array([0, 0, 0, 0]),
            t = [];
          for (let n = 0, i = r.length; n < i; n++) {
            let r = s.createBuffer();
            ((e[0] = n),
              s.bindBuffer(s.UNIFORM_BUFFER, r),
              s.bufferData(s.UNIFORM_BUFFER, e, s.STATIC_DRAW),
              t.push(r));
          }
          n.indexesGPU = t;
        }
        let a = 0;
        bindingsSearch: for (let t of e.getBindings())
          for (let e of t.bindings) {
            if (e === i) break bindingsSearch;
            (e.isUniformsGroup || e.isUniformBuffer) && a++;
          }
        let l = this._currentContext.renderTarget,
          u = l === null || l.isPostProcessingRenderTarget === !0 ? this.renderer.getPixelRatio() : 1,
          d = this._isRenderCameraDepthArray(this._currentContext),
          f = this._currentContext.activeCubeFace;
        if (d) {
          let e = this.get(l.depthTexture);
          if (e.clearedRenderId !== this.renderer._nodes.nodeFrame.renderId) {
            e.clearedRenderId = this.renderer._nodes.nodeFrame.renderId;
            let { stencilBuffer: t } = l;
            for (let e = 0, n = r.length; e < n; e++)
              ((this.renderer._activeCubeFace = e),
                (this._currentContext.activeCubeFace = e),
                this._setFramebuffer(this._currentContext),
                this.clear(!1, !0, t, this._currentContext, !1, !1));
            ((this.renderer._activeCubeFace = f), (this._currentContext.activeCubeFace = f));
          }
        }
        for (let i = 0, l = r.length; i < l; i++) {
          let l = r[i];
          if (t.layers.test(l.layers)) {
            d &&
              ((this.renderer._activeCubeFace = i),
              (this._currentContext.activeCubeFace = i),
              this._setFramebuffer(this._currentContext));
            let r = l.viewport;
            if (r !== void 0) {
              let t = r.x * u,
                n = r.y * u,
                i = r.width * u,
                a = r.height * u;
              c.viewport(Math.floor(t), Math.floor(e.context.height - a - n), Math.floor(i), Math.floor(a));
            }
            (c.bindBufferBase(s.UNIFORM_BUFFER, a, n.indexesGPU[i]), this._draw(t, v, x, y, b, o));
          }
          ((this._currentContext.activeCubeFace = f), (this.renderer._activeCubeFace = f));
        }
      } else this._draw(t, v, x, y, b, o);
    }
    needsRenderUpdate() {
      return !1;
    }
    getRenderCacheKey() {
      return ``;
    }
    createDefaultTexture(e) {
      this.textureUtils.createDefaultTexture(e);
    }
    createTexture(e, t) {
      this.textureUtils.createTexture(e, t);
    }
    updateTexture(e, t) {
      this.textureUtils.updateTexture(e, t);
    }
    generateMipmaps(e) {
      this.textureUtils.generateMipmaps(e);
    }
    destroyTexture(e, t = !1) {
      this.textureUtils.destroyTexture(e, t);
    }
    async copyTextureToBuffer(e, t, n, r, i, a) {
      return this.textureUtils.copyTextureToBuffer(e, t, n, r, i, a);
    }
    updateSampler() {
      return ``;
    }
    createNodeBuilder(e, t) {
      return new SN(e, t);
    }
    createProgram(e) {
      let t = this.gl,
        { stage: n, code: r } = e,
        i = n === `fragment` ? t.createShader(t.FRAGMENT_SHADER) : t.createShader(t.VERTEX_SHADER);
      (t.shaderSource(i, r), t.compileShader(i), this.set(e, { shaderGPU: i }));
    }
    destroyProgram(e) {
      this.delete(e);
    }
    createRenderPipeline(e, t) {
      let n = this.gl,
        r = e.pipeline,
        { fragmentProgram: i, vertexProgram: a } = r,
        o = n.createProgram(),
        s = this.get(i).shaderGPU,
        c = this.get(a).shaderGPU;
      if (
        (n.attachShader(o, s),
        n.attachShader(o, c),
        n.linkProgram(o),
        this.set(r, { programGPU: o, fragmentShader: s, vertexShader: c }),
        t !== null && this.parallel)
      ) {
        let i = new Promise((t) => {
          let i = this.parallel,
            a = () => {
              n.getProgramParameter(o, i.COMPLETION_STATUS_KHR)
                ? (this._completeCompile(e, r), t())
                : requestAnimationFrame(a);
            };
          a();
        });
        t.push(i);
        return;
      }
      this._completeCompile(e, r);
    }
    _handleSource(e, t) {
      let n = e.split(`
`),
        r = [],
        i = Math.max(t - 6, 0),
        a = Math.min(t + 6, n.length);
      for (let e = i; e < a; e++) {
        let i = e + 1;
        r.push(`${i === t ? `>` : ` `} ${i}: ${n[e]}`);
      }
      return r.join(`
`);
    }
    _getShaderErrors(e, t, n) {
      let r = e.getShaderParameter(t, e.COMPILE_STATUS),
        i = (e.getShaderInfoLog(t) || ``).trim();
      if (r && i === ``) return ``;
      let a = /ERROR: 0:(\d+)/.exec(i);
      if (a) {
        let r = parseInt(a[1]);
        return (
          n.toUpperCase() +
          `

` +
          i +
          `

` +
          this._handleSource(e.getShaderSource(t), r)
        );
      }
      return i;
    }
    _logProgramError(e, t, n) {
      if (this.renderer.debug.checkShaderErrors) {
        let r = this.gl,
          i = (r.getProgramInfoLog(e) || ``).trim();
        if (r.getProgramParameter(e, r.LINK_STATUS) === !1) {
          if (typeof this.renderer.debug.onShaderError == `function`)
            this.renderer.debug.onShaderError(r, e, n, t);
          else {
            let a = this._getShaderErrors(r, n, `vertex`),
              o = this._getShaderErrors(r, t, `fragment`);
            Dt(
              `WebGLProgram: Shader Error ` +
                r.getError() +
                ` - VALIDATE_STATUS ` +
                r.getProgramParameter(e, r.VALIDATE_STATUS) +
                `

Program Info Log: ` +
                i +
                `
` +
                a +
                `
` +
                o,
            );
          }
        } else i !== `` && Et(`WebGLProgram: Program Info Log:`, i);
      }
    }
    _completeCompile(e, t) {
      let { state: n, gl: r } = this,
        { programGPU: i, fragmentShader: a, vertexShader: o } = this.get(t);
      (r.getProgramParameter(i, r.LINK_STATUS) === !1 && this._logProgramError(i, a, o), n.useProgram(i));
      let s = e.getBindings();
      (this._setupBindings(s, i), this.set(t, { programGPU: i, pipeline: i }));
    }
    createComputePipeline(e, t, n = null) {
      let { gl: r } = this,
        i = {
          stage: `fragment`,
          code: `#version 300 es
precision highp float;
void main() {}`,
        };
      this.createProgram(i);
      let { computeProgram: a } = e,
        o = r.createProgram(),
        s = this.get(i).shaderGPU,
        c = this.get(a).shaderGPU,
        l = a.transforms,
        u = [],
        d = [];
      for (let e = 0; e < l.length; e++) {
        let t = l[e];
        (u.push(t.varyingName), d.push(t.attributeNode));
      }
      (r.attachShader(o, s),
        r.attachShader(o, c),
        r.transformFeedbackVaryings(o, u, r.SEPARATE_ATTRIBS),
        r.linkProgram(o));
      let f = a.attributes,
        p = [],
        m = [];
      for (let e = 0; e < f.length; e++) {
        let t = f[e].node.attribute;
        (p.push(t), this.has(t) || this.attributeUtils.createAttribute(t, r.ARRAY_BUFFER));
      }
      for (let e = 0; e < d.length; e++) {
        let t = d[e].attribute;
        this.has(t) || this.attributeUtils.createAttribute(t, r.ARRAY_BUFFER);
        let n = this.get(t);
        m.push(n);
      }
      if (
        (this.set(e, {
          programGPU: o,
          fragmentShader: s,
          vertexShader: c,
          transformBuffers: m,
          attributes: p,
        }),
        n !== null && this.parallel)
      ) {
        let i = this.parallel,
          a = new Promise((n) => {
            let a = () => {
              r.getProgramParameter(o, i.COMPLETION_STATUS_KHR)
                ? (this._completeComputeCompile(e, t), n())
                : requestAnimationFrame(a);
            };
            a();
          });
        n.push(a);
        return;
      }
      this._completeComputeCompile(e, t);
    }
    _completeComputeCompile(e, t) {
      let { state: n, gl: r } = this,
        { programGPU: i, fragmentShader: a, vertexShader: o } = this.get(e);
      (r.getProgramParameter(i, r.LINK_STATUS) === !1 && this._logProgramError(i, a, o),
        n.useProgram(i),
        this._setupBindings(t, i));
    }
    createBindings(e, t) {
      if (this._knownBindings.has(t) === !1) {
        this._knownBindings.add(t);
        let e = 0,
          n = 0;
        for (let r of t) {
          this.set(r, { textures: n, uniformBuffers: e });
          for (let t of r.bindings) (t.isUniformBuffer && e++, t.isSampledTexture && n++);
        }
      }
      this.updateBindings(e, t);
    }
    updateBindings(e) {
      let { gl: t } = this;
      for (let n of e.bindings) {
        let e = this.get(n);
        if (n.isUniformsGroup || n.isUniformBuffer) {
          let r = n.buffer,
            i = e.bufferGPU;
          t.bindBuffer(t.UNIFORM_BUFFER, i);
          let a = n.updateRanges;
          if ((t.bindBuffer(t.UNIFORM_BUFFER, i), a.length === 0))
            t.bufferData(t.UNIFORM_BUFFER, r, t.DYNAMIC_DRAW);
          else {
            let e = bt(r),
              n = e ? 1 : r.BYTES_PER_ELEMENT;
            for (let i = 0, o = a.length; i < o; i++) {
              let o = a[i],
                s = o.start * n,
                c = o.count * n,
                l = s * (e ? r.BYTES_PER_ELEMENT : 1);
              t.bufferSubData(t.UNIFORM_BUFFER, l, r, s, c);
            }
          }
          this.set(n, e);
        } else if (n.isSampledTexture) {
          let { textureGPU: t, glTextureType: r } = this.get(n.texture);
          ((e.textureGPU = t), (e.glTextureType = r), this.set(n, e));
        }
      }
    }
    updateBinding(e) {
      let t = this.gl;
      if (e.isUniformsGroup || e.isUniformBuffer) {
        let n = this.get(e).bufferGPU,
          r = e.buffer,
          i = e.updateRanges;
        if ((t.bindBuffer(t.UNIFORM_BUFFER, n), i.length === 0))
          t.bufferData(t.UNIFORM_BUFFER, r, t.DYNAMIC_DRAW);
        else {
          let e = bt(r),
            n = e ? 1 : r.BYTES_PER_ELEMENT,
            a = i[0].start;
          for (let o = 0, s = i.length; o < s; o++) {
            let s = i[o],
              c = i[o + 1],
              l = s.start + s.count;
            if (c !== void 0 && c.start === l) continue;
            let u = a * n,
              d = (l - a) * n,
              f = u * (e ? r.BYTES_PER_ELEMENT : 1);
            (t.bufferSubData(t.UNIFORM_BUFFER, f, r, u, d), c !== void 0 && (a = c.start));
          }
        }
      }
    }
    createUniformBuffer(e) {
      let t = this.get(e);
      if (t.bufferGPU === void 0) {
        let n = this.gl,
          r = e.buffer;
        ((t.bufferGPU = n.createBuffer()),
          n.bindBuffer(n.UNIFORM_BUFFER, t.bufferGPU),
          n.bufferData(n.UNIFORM_BUFFER, r.byteLength, n.DYNAMIC_DRAW));
      }
    }
    destroyUniformBuffer(e) {
      let t = this.get(e);
      (this.gl.deleteBuffer(t.bufferGPU), this.delete(e));
    }
    createIndexAttribute(e) {
      let t = this.gl;
      this.attributeUtils.createAttribute(e, t.ELEMENT_ARRAY_BUFFER);
    }
    createAttribute(e) {
      if (this.has(e)) return;
      let t = this.gl;
      this.attributeUtils.createAttribute(e, t.ARRAY_BUFFER);
    }
    createStorageAttribute(e) {
      if (this.has(e)) return;
      let t = this.gl;
      this.attributeUtils.createAttribute(e, t.ARRAY_BUFFER);
    }
    updateAttribute(e) {
      this.attributeUtils.updateAttribute(e);
    }
    destroyAttribute(e) {
      this.attributeUtils.destroyAttribute(e);
    }
    hasFeature(e) {
      let t = Object.keys(VN).filter((t) => VN[t] === e),
        n = this.extensions;
      for (let e = 0; e < t.length; e++) if (n.has(t[e])) return !0;
      return !1;
    }
    copyTextureToTexture(e, t, n = null, r = null, i = 0, a = 0) {
      this.textureUtils.copyTextureToTexture(e, t, n, r, i, a);
    }
    copyFramebufferToTexture(e, t, n) {
      this.textureUtils.copyFramebufferToTexture(e, t, n);
    }
    hasCompatibility(e) {
      return e === _t.TEXTURE_COMPARE || super.hasCompatibility(e);
    }
    initRenderTarget(e) {
      let { gl: t, state: n } = this;
      (this._setFramebuffer(e), n.bindFramebuffer(t.FRAMEBUFFER, null));
    }
    _setFramebuffer(e) {
      let { gl: t, state: n } = this,
        r = null;
      if (e.textures !== null) {
        let i = e.renderTarget,
          a = this.get(i),
          { depthBuffer: o, stencilBuffer: s } = i,
          c = i.isCubeRenderTarget === !0,
          l = i.isRenderTarget3D === !0,
          u = i.depth > 1,
          d = i.isXRRenderTarget === !0,
          f = d === !0 && i._hasExternalTextures === !0,
          p = a.msaaFrameBuffer,
          m = a.depthRenderbuffer,
          h = this.extensions.get(`WEBGL_multisampled_render_to_texture`),
          g = this.extensions.get(`OVR_multiview2`),
          _ = this._useMultisampledExtension(i),
          v = i.samples;
        e.depthTexture !== null &&
          e.depthTexture.renderTarget !== i &&
          _ === !1 &&
          v > 0 &&
          (Ot(
            `WebGLBackend: Shared depth texture is not supported with MSAA when "WEBGL_multisampled_render_to_texture" is unsupported. Falling back to single-sample rendering.`,
          ),
          (v = 0));
        let y = IC(e),
          b;
        if (
          (c
            ? ((a.cubeFramebuffers ||= {}), (b = a.cubeFramebuffers[y]))
            : d && f === !1
              ? (b = this._xrFramebuffer)
              : ((a.framebuffers ||= {}), (b = a.framebuffers[y])),
          b === void 0)
        ) {
          ((b = t.createFramebuffer()), n.bindFramebuffer(t.FRAMEBUFFER, b));
          let r = e.textures,
            o = [];
          if (c) {
            a.cubeFramebuffers[y] = b;
            let { textureGPU: e } = this.get(r[0]),
              n = this.renderer._activeCubeFace,
              i = this.renderer._activeMipmapLevel;
            t.framebufferTexture2D(
              t.FRAMEBUFFER,
              t.COLOR_ATTACHMENT0,
              t.TEXTURE_CUBE_MAP_POSITIVE_X + n,
              e,
              i,
            );
          } else {
            a.framebuffers[y] = b;
            for (let n = 0; n < r.length; n++) {
              let a = r[n],
                o = this.get(a);
              ((o.renderTarget = e.renderTarget), (o.cacheKey = y));
              let s = t.COLOR_ATTACHMENT0 + n;
              if (i.multiview)
                g.framebufferTextureMultisampleMultiviewOVR(t.FRAMEBUFFER, s, o.textureGPU, 0, v, 0, 2);
              else if (l || u) {
                let e = this.renderer._activeCubeFace,
                  n = this.renderer._activeMipmapLevel;
                t.framebufferTextureLayer(t.FRAMEBUFFER, s, o.textureGPU, n, e);
              } else if (_)
                h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER, s, t.TEXTURE_2D, o.textureGPU, 0, v);
              else {
                let e = this.renderer._activeMipmapLevel;
                t.framebufferTexture2D(t.FRAMEBUFFER, s, t.TEXTURE_2D, o.textureGPU, e);
              }
            }
          }
          let d = s ? t.DEPTH_STENCIL_ATTACHMENT : t.DEPTH_ATTACHMENT;
          if (i._autoAllocateDepthBuffer === !0) {
            let n = t.createRenderbuffer();
            (this.textureUtils.setupRenderBufferStorage(n, e, 0, _),
              (a.xrDepthRenderbuffer = n),
              o.push(s ? t.DEPTH_STENCIL_ATTACHMENT : t.DEPTH_ATTACHMENT),
              t.bindRenderbuffer(t.RENDERBUFFER, n),
              t.framebufferRenderbuffer(t.FRAMEBUFFER, d, t.RENDERBUFFER, n));
          } else if (e.depthTexture !== null) {
            o.push(s ? t.DEPTH_STENCIL_ATTACHMENT : t.DEPTH_ATTACHMENT);
            let n = this.get(e.depthTexture);
            if (((n.renderTarget = e.renderTarget), (n.cacheKey = y), i.multiview))
              g.framebufferTextureMultisampleMultiviewOVR(t.FRAMEBUFFER, d, n.textureGPU, 0, v, 0, 2);
            else if (f && _)
              h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER, d, t.TEXTURE_2D, n.textureGPU, 0, v);
            else if (e.depthTexture.isArrayTexture) {
              let e = this.renderer._activeCubeFace;
              t.framebufferTextureLayer(t.FRAMEBUFFER, d, n.textureGPU, 0, e);
            } else if (e.depthTexture.isCubeTexture) {
              let e = this.renderer._activeCubeFace;
              t.framebufferTexture2D(t.FRAMEBUFFER, d, t.TEXTURE_CUBE_MAP_POSITIVE_X + e, n.textureGPU, 0);
            } else t.framebufferTexture2D(t.FRAMEBUFFER, d, t.TEXTURE_2D, n.textureGPU, 0);
          }
          a.depthInvalidationArray = o;
        } else {
          if (this._isRenderCameraDepthArray(e)) {
            n.bindFramebuffer(t.FRAMEBUFFER, b);
            let r = this.renderer._activeCubeFace,
              i = this.get(e.depthTexture),
              a = s ? t.DEPTH_STENCIL_ATTACHMENT : t.DEPTH_ATTACHMENT;
            t.framebufferTextureLayer(t.FRAMEBUFFER, a, i.textureGPU, 0, r);
          }
          if ((d || _ || i.multiview) && i._isOpaqueFramebuffer !== !0) {
            n.bindFramebuffer(t.FRAMEBUFFER, b);
            let r = this.get(e.textures[0]);
            i.multiview
              ? g.framebufferTextureMultisampleMultiviewOVR(
                  t.FRAMEBUFFER,
                  t.COLOR_ATTACHMENT0,
                  r.textureGPU,
                  0,
                  v,
                  0,
                  2,
                )
              : _
                ? h.framebufferTexture2DMultisampleEXT(
                    t.FRAMEBUFFER,
                    t.COLOR_ATTACHMENT0,
                    t.TEXTURE_2D,
                    r.textureGPU,
                    0,
                    v,
                  )
                : t.framebufferTexture2D(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, r.textureGPU, 0);
            let o = s ? t.DEPTH_STENCIL_ATTACHMENT : t.DEPTH_ATTACHMENT;
            if (i._autoAllocateDepthBuffer === !0) {
              let e = a.xrDepthRenderbuffer;
              (t.bindRenderbuffer(t.RENDERBUFFER, e),
                t.framebufferRenderbuffer(t.FRAMEBUFFER, o, t.RENDERBUFFER, e));
            } else {
              let n = this.get(e.depthTexture);
              i.multiview
                ? g.framebufferTextureMultisampleMultiviewOVR(t.FRAMEBUFFER, o, n.textureGPU, 0, v, 0, 2)
                : _
                  ? h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER, o, t.TEXTURE_2D, n.textureGPU, 0, v)
                  : t.framebufferTexture2D(t.FRAMEBUFFER, o, t.TEXTURE_2D, n.textureGPU, 0);
            }
          }
        }
        if (v > 0 && _ === !1 && !i.multiview) {
          if (p === void 0) {
            ((p = t.createFramebuffer()), n.bindFramebuffer(t.FRAMEBUFFER, p));
            let r = [],
              i = e.textures;
            for (let n = 0; n < i.length; n++) {
              ((r[n] = t.createRenderbuffer()), t.bindRenderbuffer(t.RENDERBUFFER, r[n]));
              let i = e.textures[n],
                a = this.get(i);
              (t.renderbufferStorageMultisample(t.RENDERBUFFER, v, a.glInternalFormat, e.width, e.height),
                t.framebufferRenderbuffer(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0 + n, t.RENDERBUFFER, r[n]));
            }
            (t.bindRenderbuffer(t.RENDERBUFFER, null),
              (a.msaaFrameBuffer = p),
              (a.msaaRenderbuffers = r),
              o &&
                m === void 0 &&
                ((m = t.createRenderbuffer()),
                this.textureUtils.setupRenderBufferStorage(m, e, v),
                (a.depthRenderbuffer = m)));
          }
          r = a.msaaFrameBuffer;
        } else r = b;
        n.drawBuffers(e, b);
      }
      n.bindFramebuffer(t.FRAMEBUFFER, r);
    }
    _getVaoKey(e) {
      let t = ``;
      for (let n = 0; n < e.length; n++) {
        let r = this.get(e[n]);
        t += `:` + r.id;
      }
      return t;
    }
    _createVao(e) {
      let { gl: t } = this,
        n = t.createVertexArray();
      t.bindVertexArray(n);
      for (let n = 0; n < e.length; n++) {
        let r = e[n],
          i = this.get(r);
        (t.bindBuffer(t.ARRAY_BUFFER, i.bufferGPU), t.enableVertexAttribArray(n));
        let a, o;
        (r.isInterleavedBufferAttribute === !0
          ? ((a = r.data.stride * i.bytesPerElement), (o = r.offset * i.bytesPerElement))
          : ((a = 0), (o = 0)),
          i.isInteger
            ? t.vertexAttribIPointer(n, r.itemSize, i.type, a, o)
            : t.vertexAttribPointer(n, r.itemSize, i.type, r.normalized, a, o),
          r.isInstancedBufferAttribute && !r.isInterleavedBufferAttribute
            ? t.vertexAttribDivisor(n, r.meshPerAttribute)
            : r.isInterleavedBufferAttribute &&
              r.data.isInstancedInterleavedBuffer &&
              t.vertexAttribDivisor(n, r.data.meshPerAttribute));
      }
      return (t.bindBuffer(t.ARRAY_BUFFER, null), n);
    }
    _getTransformFeedback(e) {
      let t = ``;
      for (let n = 0; n < e.length; n++) t += `:` + e[n].id;
      let n = this.transformFeedbackCache[t];
      if (n !== void 0) return n;
      let { gl: r } = this;
      ((n = r.createTransformFeedback()), r.bindTransformFeedback(r.TRANSFORM_FEEDBACK, n));
      for (let t = 0; t < e.length; t++) {
        let n = e[t];
        r.bindBufferBase(r.TRANSFORM_FEEDBACK_BUFFER, t, n.transformBuffer);
      }
      return (r.bindTransformFeedback(r.TRANSFORM_FEEDBACK, null), (this.transformFeedbackCache[t] = n), n);
    }
    _setupBindings(e, t) {
      let n = this.gl,
        r = 0,
        i = 0;
      for (let a of e)
        for (let e of a.bindings)
          if (e.isUniformsGroup || e.isUniformBuffer) {
            let i = r++,
              a = n.getUniformBlockIndex(t, e.name);
            n.uniformBlockBinding(t, a, i);
          } else if (e.isSampledTexture) {
            let r = i++,
              a = n.getUniformLocation(t, e.name);
            n.uniform1i(a, r);
          }
    }
    _bindUniforms(e) {
      let { gl: t, state: n } = this,
        r = 0,
        i = 0;
      for (let a of e)
        for (let e of a.bindings) {
          let a = this.get(e);
          if (e.isUniformsGroup || e.isUniformBuffer) {
            let e = r++;
            n.bindBufferBase(t.UNIFORM_BUFFER, e, a.bufferGPU);
          } else if (e.isSampledTexture) {
            let e = i++;
            n.bindTexture(a.glTextureType, a.textureGPU, t.TEXTURE0 + e);
          }
        }
    }
    _resolveRenderTarget(e) {
      let { gl: t, state: n } = this,
        r = e.renderTarget;
      if (e.textures !== null && r) {
        let i = this.get(r);
        if (r.samples > 0 && i.msaaFrameBuffer !== void 0 && this._useMultisampledExtension(r) === !1) {
          let a = i.framebuffers[e.getCacheKey()],
            o = r.resolveColorBuffer === !1 ? 0 : t.COLOR_BUFFER_BIT;
          r.resolveDepthBuffer &&
            (r.depthBuffer && (o |= t.DEPTH_BUFFER_BIT),
            r.stencilBuffer && r.resolveStencilBuffer && (o |= t.STENCIL_BUFFER_BIT));
          let s = i.msaaFrameBuffer,
            c = i.msaaRenderbuffers,
            l = e.textures,
            u = l.length > 1;
          if ((n.bindFramebuffer(t.READ_FRAMEBUFFER, s), n.bindFramebuffer(t.DRAW_FRAMEBUFFER, a), u))
            for (let e = 0; e < l.length; e++)
              (t.framebufferRenderbuffer(t.READ_FRAMEBUFFER, t.COLOR_ATTACHMENT0 + e, t.RENDERBUFFER, null),
                t.framebufferTexture2D(t.DRAW_FRAMEBUFFER, t.COLOR_ATTACHMENT0 + e, t.TEXTURE_2D, null, 0));
          for (let n = 0; n < l.length; n++) {
            if (u) {
              let { textureGPU: e } = this.get(l[n]);
              (t.framebufferRenderbuffer(t.READ_FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.RENDERBUFFER, c[n]),
                t.framebufferTexture2D(t.DRAW_FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, e, 0));
            }
            if (e.scissor) {
              let { x: n, y: r, width: i, height: a } = e.scissorValue,
                s = e.height - a - r;
              t.blitFramebuffer(n, s, n + i, s + a, n, s, n + i, s + a, o, t.NEAREST);
            } else t.blitFramebuffer(0, 0, e.width, e.height, 0, 0, e.width, e.height, o, t.NEAREST);
          }
          if (u)
            for (let e = 0; e < l.length; e++) {
              let { textureGPU: n } = this.get(l[e]);
              (t.framebufferRenderbuffer(t.READ_FRAMEBUFFER, t.COLOR_ATTACHMENT0 + e, t.RENDERBUFFER, c[e]),
                t.framebufferTexture2D(t.DRAW_FRAMEBUFFER, t.COLOR_ATTACHMENT0 + e, t.TEXTURE_2D, n, 0));
            }
          if (this._supportsInvalidateFramebuffer === !0) {
            if (r.storeMultisampledColorBuffer === !1)
              for (let e = 0; e < l.length; e++) GN.push(t.COLOR_ATTACHMENT0 + e);
            (r.depthBuffer &&
              r.storeMultisampledDepthBuffer === !1 &&
              GN.push(r.stencilBuffer ? t.DEPTH_STENCIL_ATTACHMENT : t.DEPTH_ATTACHMENT),
              GN.length > 0 && (t.invalidateFramebuffer(t.READ_FRAMEBUFFER, GN), (GN.length = 0)));
          }
        } else if (
          this._supportsInvalidateFramebuffer === !0 &&
          i.framebuffers &&
          (r._autoAllocateDepthBuffer === !0 || (r.samples > 0 && r.storeMultisampledDepthBuffer === !1))
        ) {
          let r = i.framebuffers[e.getCacheKey()];
          (n.bindFramebuffer(t.DRAW_FRAMEBUFFER, r),
            t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER, i.depthInvalidationArray));
        }
      }
    }
    _useMultisampledExtension(e) {
      return (
        e.multiview === !0 ||
        (e.samples > 0 &&
          this.extensions.has(`WEBGL_multisampled_render_to_texture`) === !0 &&
          e._autoAllocateDepthBuffer !== !1)
      );
    }
    async dispose() {
      (await super.dispose(), this.textureUtils !== null && this.textureUtils.dispose());
      let e = this.extensions.get(`WEBGL_lose_context`);
      (e && e.loseContext(),
        this.renderer.domElement.removeEventListener(`webglcontextlost`, this._onContextLost));
    }
  },
  qN = {
    PointList: `point-list`,
    LineList: `line-list`,
    LineStrip: `line-strip`,
    TriangleList: `triangle-list`,
  },
  JN =
    typeof self < `u` && self.GPUShaderStage ? self.GPUShaderStage : { VERTEX: 1, FRAGMENT: 2, COMPUTE: 4 },
  YN = {
    Never: `never`,
    Less: `less`,
    Equal: `equal`,
    LessEqual: `less-equal`,
    Greater: `greater`,
    NotEqual: `not-equal`,
    GreaterEqual: `greater-equal`,
    Always: `always`,
  },
  XN = { Store: `store`, Discard: `discard` },
  ZN = { Load: `load`, Clear: `clear` },
  QN = { CCW: `ccw`, CW: `cw` },
  $N = { None: `none`, Back: `back` },
  eP = { Uint16: `uint16`, Uint32: `uint32` },
  V = {
    R8Unorm: `r8unorm`,
    R8Snorm: `r8snorm`,
    R8Uint: `r8uint`,
    R8Sint: `r8sint`,
    R16Uint: `r16uint`,
    R16Sint: `r16sint`,
    R16Float: `r16float`,
    RG8Unorm: `rg8unorm`,
    RG8Snorm: `rg8snorm`,
    RG8Uint: `rg8uint`,
    RG8Sint: `rg8sint`,
    R16Unorm: `r16unorm`,
    R16Snorm: `r16snorm`,
    R32Uint: `r32uint`,
    R32Sint: `r32sint`,
    R32Float: `r32float`,
    RG16Uint: `rg16uint`,
    RG16Sint: `rg16sint`,
    RG16Float: `rg16float`,
    RGBA8Unorm: `rgba8unorm`,
    RGBA8UnormSRGB: `rgba8unorm-srgb`,
    RGBA8Snorm: `rgba8snorm`,
    RGBA8Uint: `rgba8uint`,
    RGBA8Sint: `rgba8sint`,
    BGRA8Unorm: `bgra8unorm`,
    BGRA8UnormSRGB: `bgra8unorm-srgb`,
    RG16Unorm: `rg16unorm`,
    RG16Snorm: `rg16snorm`,
    RGB9E5UFloat: `rgb9e5ufloat`,
    RGB10A2Unorm: `rgb10a2unorm`,
    RG11B10UFloat: `rg11b10ufloat`,
    RG32Uint: `rg32uint`,
    RG32Sint: `rg32sint`,
    RG32Float: `rg32float`,
    RGBA16Uint: `rgba16uint`,
    RGBA16Sint: `rgba16sint`,
    RGBA16Float: `rgba16float`,
    RGBA16Unorm: `rgba16unorm`,
    RGBA16Snorm: `rgba16snorm`,
    RGBA32Uint: `rgba32uint`,
    RGBA32Sint: `rgba32sint`,
    RGBA32Float: `rgba32float`,
    Depth16Unorm: `depth16unorm`,
    Depth24Plus: `depth24plus`,
    Depth24PlusStencil8: `depth24plus-stencil8`,
    Depth32Float: `depth32float`,
    Depth32FloatStencil8: `depth32float-stencil8`,
    BC1RGBAUnorm: `bc1-rgba-unorm`,
    BC1RGBAUnormSRGB: `bc1-rgba-unorm-srgb`,
    BC2RGBAUnorm: `bc2-rgba-unorm`,
    BC2RGBAUnormSRGB: `bc2-rgba-unorm-srgb`,
    BC3RGBAUnorm: `bc3-rgba-unorm`,
    BC3RGBAUnormSRGB: `bc3-rgba-unorm-srgb`,
    BC4RUnorm: `bc4-r-unorm`,
    BC4RSnorm: `bc4-r-snorm`,
    BC5RGUnorm: `bc5-rg-unorm`,
    BC5RGSnorm: `bc5-rg-snorm`,
    BC6HRGBUFloat: `bc6h-rgb-ufloat`,
    BC6HRGBFloat: `bc6h-rgb-float`,
    BC7RGBAUnorm: `bc7-rgba-unorm`,
    BC7RGBAUnormSRGB: `bc7-rgba-unorm-srgb`,
    ETC2RGB8Unorm: `etc2-rgb8unorm`,
    ETC2RGB8UnormSRGB: `etc2-rgb8unorm-srgb`,
    ETC2RGB8A1Unorm: `etc2-rgb8a1unorm`,
    ETC2RGB8A1UnormSRGB: `etc2-rgb8a1unorm-srgb`,
    ETC2RGBA8Unorm: `etc2-rgba8unorm`,
    ETC2RGBA8UnormSRGB: `etc2-rgba8unorm-srgb`,
    EACR11Unorm: `eac-r11unorm`,
    EACR11Snorm: `eac-r11snorm`,
    EACRG11Unorm: `eac-rg11unorm`,
    EACRG11Snorm: `eac-rg11snorm`,
    ASTC4x4Unorm: `astc-4x4-unorm`,
    ASTC4x4UnormSRGB: `astc-4x4-unorm-srgb`,
    ASTC5x4Unorm: `astc-5x4-unorm`,
    ASTC5x4UnormSRGB: `astc-5x4-unorm-srgb`,
    ASTC5x5Unorm: `astc-5x5-unorm`,
    ASTC5x5UnormSRGB: `astc-5x5-unorm-srgb`,
    ASTC6x5Unorm: `astc-6x5-unorm`,
    ASTC6x5UnormSRGB: `astc-6x5-unorm-srgb`,
    ASTC6x6Unorm: `astc-6x6-unorm`,
    ASTC6x6UnormSRGB: `astc-6x6-unorm-srgb`,
    ASTC8x5Unorm: `astc-8x5-unorm`,
    ASTC8x5UnormSRGB: `astc-8x5-unorm-srgb`,
    ASTC8x6Unorm: `astc-8x6-unorm`,
    ASTC8x6UnormSRGB: `astc-8x6-unorm-srgb`,
    ASTC8x8Unorm: `astc-8x8-unorm`,
    ASTC8x8UnormSRGB: `astc-8x8-unorm-srgb`,
    ASTC10x5Unorm: `astc-10x5-unorm`,
    ASTC10x5UnormSRGB: `astc-10x5-unorm-srgb`,
    ASTC10x6Unorm: `astc-10x6-unorm`,
    ASTC10x6UnormSRGB: `astc-10x6-unorm-srgb`,
    ASTC10x8Unorm: `astc-10x8-unorm`,
    ASTC10x8UnormSRGB: `astc-10x8-unorm-srgb`,
    ASTC10x10Unorm: `astc-10x10-unorm`,
    ASTC10x10UnormSRGB: `astc-10x10-unorm-srgb`,
    ASTC12x10Unorm: `astc-12x10-unorm`,
    ASTC12x10UnormSRGB: `astc-12x10-unorm-srgb`,
    ASTC12x12Unorm: `astc-12x12-unorm`,
    ASTC12x12UnormSRGB: `astc-12x12-unorm-srgb`,
  },
  tP = { ClampToEdge: `clamp-to-edge`, Repeat: `repeat`, MirrorRepeat: `mirror-repeat` },
  nP = { Linear: `linear`, Nearest: `nearest` },
  rP = {
    Zero: `zero`,
    One: `one`,
    Src: `src`,
    OneMinusSrc: `one-minus-src`,
    SrcAlpha: `src-alpha`,
    OneMinusSrcAlpha: `one-minus-src-alpha`,
    Dst: `dst`,
    OneMinusDst: `one-minus-dst`,
    DstAlpha: `dst-alpha`,
    OneMinusDstAlpha: `one-minus-dst-alpha`,
    SrcAlphaSaturated: `src-alpha-saturated`,
    Constant: `constant`,
    OneMinusConstant: `one-minus-constant`,
  },
  iP = { Add: `add`, Subtract: `subtract`, ReverseSubtract: `reverse-subtract`, Min: `min`, Max: `max` },
  aP = { None: 0, All: 15 },
  oP = {
    Keep: `keep`,
    Zero: `zero`,
    Replace: `replace`,
    Invert: `invert`,
    IncrementClamp: `increment-clamp`,
    DecrementClamp: `decrement-clamp`,
    IncrementWrap: `increment-wrap`,
    DecrementWrap: `decrement-wrap`,
  },
  sP = { Storage: `storage`, ReadOnlyStorage: `read-only-storage` },
  cP = { WriteOnly: `write-only`, ReadOnly: `read-only`, ReadWrite: `read-write` },
  lP = { NonFiltering: `non-filtering`, Comparison: `comparison` },
  uP = {
    Float: `float`,
    UnfilterableFloat: `unfilterable-float`,
    Depth: `depth`,
    SInt: `sint`,
    UInt: `uint`,
  },
  dP = { TwoD: `2d`, ThreeD: `3d` },
  fP = { TwoD: `2d`, TwoDArray: `2d-array`, Cube: `cube`, ThreeD: `3d` },
  pP = { All: `all` },
  mP = { Vertex: `vertex`, Instance: `instance` },
  hP = {
    CoreFeaturesAndLimits: `core-features-and-limits`,
    DepthClipControl: `depth-clip-control`,
    Depth32FloatStencil8: `depth32float-stencil8`,
    TextureCompressionBC: `texture-compression-bc`,
    TextureCompressionBCSliced3D: `texture-compression-bc-sliced-3d`,
    TextureCompressionETC2: `texture-compression-etc2`,
    TextureCompressionASTC: `texture-compression-astc`,
    TextureCompressionASTCSliced3D: `texture-compression-astc-sliced-3d`,
    TimestampQuery: `timestamp-query`,
    IndirectFirstInstance: `indirect-first-instance`,
    ShaderF16: `shader-f16`,
    RG11B10UFloat: `rg11b10ufloat-renderable`,
    BGRA8UNormStorage: `bgra8unorm-storage`,
    Float32Filterable: `float32-filterable`,
    Float32Blendable: `float32-blendable`,
    ClipDistances: `clip-distances`,
    DualSourceBlending: `dual-source-blending`,
    Subgroups: `subgroups`,
    TextureFormatsTier1: `texture-formats-tier1`,
    TextureFormatsTier2: `texture-formats-tier2`,
  },
  gP = {
    "texture-compression-s3tc": `texture-compression-bc`,
    "texture-compression-etc1": `texture-compression-etc2`,
  },
  _P = class extends cN {
    constructor(e, t, n) {
      (super(e, t ? t.value : null), (this.textureNode = t), (this.groupNode = n));
    }
    update() {
      let { textureNode: e } = this;
      return this.texture === e.value ? super.update() : ((this.texture = e.value), !0);
    }
  },
  vP = class extends $M {
    constructor(e, t) {
      (super(e, t ? t.array : null), (this._attribute = t), (this.isStorageBuffer = !0));
    }
    get attribute() {
      return this._attribute;
    }
  },
  yP = 0,
  bP = class extends vP {
    constructor(e, t) {
      let n = e && e.name ? e.name : yP++;
      (super(`StorageBuffer_` + n, e ? e.value : null),
        (this.nodeUniform = e),
        (this.access = e ? e.access : Qc.READ_WRITE),
        (this.groupNode = t));
    }
    get attribute() {
      return this.nodeUniform.value;
    }
    get buffer() {
      return this.nodeUniform.value.array;
    }
  },
  xP = [null],
  SP = class {
    constructor(e) {
      ((this.backend = e), (this._preferredCanvasFormat = null));
    }
    getCurrentDepthStencilFormat(e) {
      let t;
      return (
        e.depth &&
          (t =
            e.depthTexture === null
              ? e.stencil
                ? this.backend.renderer.reversedDepthBuffer === !0
                  ? V.Depth32FloatStencil8
                  : V.Depth24PlusStencil8
                : this.backend.renderer.reversedDepthBuffer === !0
                  ? V.Depth32Float
                  : V.Depth24Plus
              : this.getTextureFormatGPU(e.depthTexture)),
        t
      );
    }
    getTextureFormatGPU(e) {
      return this.backend.get(e).format;
    }
    getTextureSampleData(e) {
      let t;
      if (e.isFramebufferTexture) t = 1;
      else if (e.isDepthTexture && !e.renderTarget) {
        let n = this.backend.get(e);
        t = n.texture === void 0 ? this.backend.renderer.currentSamples : n.texture.sampleCount;
      } else e.renderTarget && (t = e.renderTarget.samples);
      t = this.getSampleCount(t || 1);
      let n = t > 1 && e.renderTarget !== null && e.isDepthTexture !== !0 && e.isFramebufferTexture !== !0,
        r = t > 1 && e.renderTarget !== null && e.isDepthTexture === !0 && e.isArrayTexture === !0;
      return { samples: t, primarySamples: n || r ? 1 : t, isMSAA: n };
    }
    getCurrentColorFormat(e) {
      let t;
      return (
        (t = e.textures === null ? this.getPreferredCanvasFormat() : this.getTextureFormatGPU(e.textures[0])),
        t
      );
    }
    getCurrentColorFormats(e) {
      return e.textures === null
        ? [this.getPreferredCanvasFormat()]
        : e.textures.map((e) => this.getTextureFormatGPU(e));
    }
    getCurrentColorSpace(e) {
      return e.textures === null ? this.backend.renderer.outputColorSpace : e.textures[0].colorSpace;
    }
    getPrimitiveTopology(e, t) {
      if (e.isPoints) return qN.PointList;
      if (e.isLineSegments || (e.isMesh && t.wireframe === !0)) return qN.LineList;
      if (e.isLine) return qN.LineStrip;
      if (e.isMesh) return qN.TriangleList;
    }
    getSampleCount(e) {
      return e >= 4 ? 4 : 1;
    }
    getSampleCountRenderContext(e) {
      return e.textures === null
        ? this.getSampleCount(this.backend.renderer.currentSamples)
        : this.getSampleCount(e.sampleCount);
    }
    getPreferredCanvasFormat() {
      let e = this.backend.parameters.outputType;
      if (e === void 0)
        return (
          this._preferredCanvasFormat === null &&
            (this._preferredCanvasFormat = navigator.gpu.getPreferredCanvasFormat()),
          this._preferredCanvasFormat
        );
      if (e === 1009) return V.BGRA8Unorm;
      if (e === 1016) return V.RGBA16Float;
      throw Error(`THREE.WebGPUUtils: Unsupported output buffer type.`);
    }
  };
