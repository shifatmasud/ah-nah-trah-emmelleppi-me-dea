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
function QM(e) {
  return e + ((fC - (e % fC)) % fC);
}
var $M = class extends ZM {
    constructor(e, t = null) {
      (super(e),
        (this.isBuffer = !0),
        (this.bytesPerElement = Float32Array.BYTES_PER_ELEMENT),
        (this._buffer = t),
        (this._updateRanges = []));
    }
    get updateRanges() {
      return this._updateRanges;
    }
    addUpdateRange(e, t) {
      this.updateRanges.push({ start: e, count: t });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    get byteLength() {
      return QM(this._buffer.byteLength);
    }
    get buffer() {
      return this._buffer;
    }
    update() {
      return !0;
    }
    release() {
      this._buffer = null;
    }
  },
  eN = class extends $M {
    constructor(e, t = null) {
      (super(e, t), (this.isUniformBuffer = !0));
    }
  },
  tN = 0,
  nN = class extends eN {
    constructor(e, t) {
      let n = e && e.name ? e.name : tN++;
      (super(`UniformBuffer_` + n, e ? e.value : null),
        (this.nodeUniform = e),
        (this.groupNode = t),
        (this.isNodeUniformBuffer = !0));
    }
    set updateRanges(e) {
      this.nodeUniform.updateRanges = e;
    }
    get updateRanges() {
      return this.nodeUniform.updateRanges;
    }
    addUpdateRange(e, t) {
      this.nodeUniform.addUpdateRange(e, t);
    }
    clearUpdateRanges() {
      this.nodeUniform.clearUpdateRanges();
    }
    get byteLength() {
      return QM(this.buffer.byteLength);
    }
    get buffer() {
      return this.nodeUniform.value;
    }
  },
  rN = class extends eN {
    constructor(e) {
      (super(e),
        (this.isUniformsGroup = !0),
        (this._values = null),
        (this.uniforms = []),
        (this._updateRangeCache = new Map()),
        (this._addedIndices = new Set()));
    }
    addUniformUpdateRange(e) {
      let t = e.index;
      if (this._addedIndices.has(t)) return;
      let n = this._updateRangeCache.get(t);
      (n === void 0 && ((n = { start: 0, count: 0 }), this._updateRangeCache.set(t, n)),
        (n.start = e.offset),
        (n.count = e.itemSize),
        this._addedIndices.add(t),
        this.updateRanges.push(n));
    }
    clearUpdateRanges() {
      (this._addedIndices.clear(), super.clearUpdateRanges());
    }
    addUniform(e) {
      return (this.uniforms.push(e), this);
    }
    removeUniform(e) {
      let t = this.uniforms.indexOf(e);
      return (t !== -1 && this.uniforms.splice(t, 1), this);
    }
    get values() {
      return (this._values === null && (this._values = Array.from(this.buffer)), this._values);
    }
    get buffer() {
      let e = this._buffer;
      if (e === null) {
        let t = this.byteLength;
        ((e = new Float32Array(new ArrayBuffer(t))), (this._buffer = e));
      }
      return e;
    }
    get byteLength() {
      let e = this.bytesPerElement,
        t = 0;
      for (let n = 0, r = this.uniforms.length; n < r; n++) {
        let r = this.uniforms[n],
          i = r.boundary,
          a = r.itemSize * e,
          o = t % fC,
          s = o % i,
          c = o + s;
        ((t += s), c !== 0 && fC - c < a && (t += fC - c), (r.offset = t / e), (r.index = n), (t += a));
      }
      return Math.ceil(t / fC) * fC;
    }
    update() {
      let e = !1;
      for (let t of this.uniforms) this.updateByType(t) === !0 && (e = !0);
      return e;
    }
    release() {
      (super.release(), (this._values = null));
    }
    updateByType(e) {
      if (e.isNumberUniform) return this.updateNumber(e);
      if (e.isVector2Uniform) return this.updateVector2(e);
      if (e.isVector3Uniform) return this.updateVector3(e);
      if (e.isVector4Uniform) return this.updateVector4(e);
      if (e.isColorUniform) return this.updateColor(e);
      if (e.isMatrix3Uniform) return this.updateMatrix3(e);
      if (e.isMatrix4Uniform) return this.updateMatrix4(e);
      Dt(`WebGPUUniformsGroup: Unsupported uniform type.`, e);
    }
    updateNumber(e) {
      let t = !1,
        n = this.values,
        r = e.getValue(),
        i = e.offset,
        a = e.getType();
      if (n[i] !== r) {
        let o = this._getBufferForType(a);
        ((o[i] = n[i] = r), (t = !0), this.addUniformUpdateRange(e));
      }
      return t;
    }
    updateVector2(e) {
      let t = !1,
        n = this.values,
        r = e.getValue(),
        i = e.offset,
        a = e.getType();
      if (n[i + 0] !== r.x || n[i + 1] !== r.y) {
        let o = this._getBufferForType(a);
        ((o[i + 0] = n[i + 0] = r.x), (o[i + 1] = n[i + 1] = r.y), (t = !0), this.addUniformUpdateRange(e));
      }
      return t;
    }
    updateVector3(e) {
      let t = !1,
        n = this.values,
        r = e.getValue(),
        i = e.offset,
        a = e.getType();
      if (n[i + 0] !== r.x || n[i + 1] !== r.y || n[i + 2] !== r.z) {
        let o = this._getBufferForType(a);
        ((o[i + 0] = n[i + 0] = r.x),
          (o[i + 1] = n[i + 1] = r.y),
          (o[i + 2] = n[i + 2] = r.z),
          (t = !0),
          this.addUniformUpdateRange(e));
      }
      return t;
    }
    updateVector4(e) {
      let t = !1,
        n = this.values,
        r = e.getValue(),
        i = e.offset,
        a = e.getType();
      if (n[i + 0] !== r.x || n[i + 1] !== r.y || n[i + 2] !== r.z || n[i + 3] !== r.w) {
        let o = this._getBufferForType(a);
        ((o[i + 0] = n[i + 0] = r.x),
          (o[i + 1] = n[i + 1] = r.y),
          (o[i + 2] = n[i + 2] = r.z),
          (o[i + 3] = n[i + 3] = r.w),
          (t = !0),
          this.addUniformUpdateRange(e));
      }
      return t;
    }
    updateColor(e) {
      let t = !1,
        n = this.values,
        r = e.getValue(),
        i = e.offset;
      if (n[i + 0] !== r.r || n[i + 1] !== r.g || n[i + 2] !== r.b) {
        let a = this.buffer;
        ((a[i + 0] = n[i + 0] = r.r),
          (a[i + 1] = n[i + 1] = r.g),
          (a[i + 2] = n[i + 2] = r.b),
          (t = !0),
          this.addUniformUpdateRange(e));
      }
      return t;
    }
    updateMatrix3(e) {
      let t = !1,
        n = this.values,
        r = e.getValue().elements,
        i = e.offset;
      if (
        n[i + 0] !== r[0] ||
        n[i + 1] !== r[1] ||
        n[i + 2] !== r[2] ||
        n[i + 4] !== r[3] ||
        n[i + 5] !== r[4] ||
        n[i + 6] !== r[5] ||
        n[i + 8] !== r[6] ||
        n[i + 9] !== r[7] ||
        n[i + 10] !== r[8]
      ) {
        let a = this.buffer;
        ((a[i + 0] = n[i + 0] = r[0]),
          (a[i + 1] = n[i + 1] = r[1]),
          (a[i + 2] = n[i + 2] = r[2]),
          (a[i + 4] = n[i + 4] = r[3]),
          (a[i + 5] = n[i + 5] = r[4]),
          (a[i + 6] = n[i + 6] = r[5]),
          (a[i + 8] = n[i + 8] = r[6]),
          (a[i + 9] = n[i + 9] = r[7]),
          (a[i + 10] = n[i + 10] = r[8]),
          (t = !0),
          this.addUniformUpdateRange(e));
      }
      return t;
    }
    updateMatrix4(e) {
      let t = !1,
        n = this.values,
        r = e.getValue().elements,
        i = e.offset;
      return (
        aN(n, r, i) === !1 && (this.buffer.set(r, i), iN(n, r, i), (t = !0), this.addUniformUpdateRange(e)),
        t
      );
    }
    _getBufferForType(e) {
      return e === `int` || e === `ivec2` || e === `ivec3` || e === `ivec4`
        ? new Int32Array(this.buffer.buffer)
        : e === `uint` || e === `uvec2` || e === `uvec3` || e === `uvec4`
          ? new Uint32Array(this.buffer.buffer)
          : this.buffer;
    }
  };
function iN(e, t, n) {
  for (let r = 0, i = t.length; r < i; r++) e[n + r] = t[r];
}
function aN(e, t, n) {
  for (let r = 0, i = t.length; r < i; r++) if (e[n + r] !== t[r]) return !1;
  return !0;
}
var oN = 0,
  sN = class extends rN {
    constructor(e, t) {
      (super(e), (this.id = oN++), (this.groupNode = t), (this.isNodeUniformsGroup = !0));
    }
  },
  cN = class extends ZM {
    constructor(e, t) {
      (super(e),
        (this._texture = t),
        (this.version = -1),
        (this.generation = null),
        (this.samplerKey = ``),
        (this.isSampler = !0));
    }
    set texture(e) {
      this._texture !== e && ((this._texture = e), this.reset());
    }
    get texture() {
      return this._texture;
    }
    update() {
      let { texture: e, version: t } = this;
      return t !== e.version && ((this.version = e.version), !0);
    }
    reset() {
      ((this.generation = null), (this.version = -1));
    }
    release() {
      this._texture = null;
    }
  },
  lN = 0,
  uN = class extends cN {
    constructor(e, t) {
      (super(e, t), (this.id = lN++), (this.store = !1), (this.mipLevel = 0), (this.isSampledTexture = !0));
    }
  },
  dN = class extends uN {
    constructor(e, t, n, r = null) {
      (super(e, t ? t.value : null), (this.textureNode = t), (this.groupNode = n), (this.access = r));
    }
    update() {
      let { textureNode: e } = this;
      return this.texture === e.value ? super.update() : ((this.texture = e.value), !0);
    }
  },
  fN = class extends dN {
    constructor(e, t, n, r = null) {
      (super(e, t, n, r), (this.isSampledCubeTexture = !0));
    }
  },
  pN = class extends dN {
    constructor(e, t, n, r = null) {
      (super(e, t, n, r), (this.isSampledTexture3D = !0));
    }
  },
  mN = {
    textureGather: new sD(`
vec4 tsl_textureGather( const int comp, sampler2D map, vec2 coord, ivec2 offset, bool flipY ) {
	if ( flipY ) offset.y = - offset.y;
	vec2 size = vec2( textureSize( map, 0 ) );
	vec2 st = floor( coord * size + vec2( offset ) - 0.5 );
	vec4 ij = vec4( st + 0.5, st + 1.5 ) / size.xyxy;
	vec4 ret = vec4(
		textureLod( map, ij.xw, 0.0 )[ comp ],
		textureLod( map, ij.zw, 0.0 )[ comp ],
		textureLod( map, ij.zy, 0.0 )[ comp ],
		textureLod( map, ij.xy, 0.0 )[ comp ]
	);
	return flipY ? ret.wzyx : ret;
}
`),
    textureGatherArray: new sD(`
vec4 tsl_textureGather_array( const int comp, sampler2DArray map, vec3 coord, ivec2 offset, bool flipY ) {
	if ( flipY ) offset.y = - offset.y;
	vec2 size = vec2( textureSize( map, 0 ).xy );
	vec2 st = floor( coord.xy * size + vec2( offset ) - 0.5 );
	vec4 ij = vec4( st + 0.5, st + 1.5 ) / size.xyxy;
	vec4 ret = vec4(
		textureLod( map, vec3( ij.xw, coord.z ), 0.0 )[ comp ],
		textureLod( map, vec3( ij.zw, coord.z ), 0.0 )[ comp ],
		textureLod( map, vec3( ij.zy, coord.z ), 0.0 )[ comp ],
		textureLod( map, vec3( ij.xy, coord.z ), 0.0 )[ comp ]
	);
	return flipY ? ret.wzyx : ret;
}
`),
    textureGatherCompare: new sD(`
vec4 tsl_textureGatherCompare( sampler2DShadow map, vec2 coord, ivec2 offset, float ref, bool flipY ) {
	if ( flipY ) offset.y = - offset.y;
	vec2 size = vec2( textureSize( map, 0 ) );
	vec2 st = floor( coord * size + vec2( offset ) - 0.5 );
	vec4 ij = vec4( st + 0.5, st + 1.5 ) / size.xyxy;
	vec4 ret = vec4(
		textureLod( map, vec3( ij.xw, ref ), 0.0 ),
		textureLod( map, vec3( ij.zw, ref ), 0.0 ),
		textureLod( map, vec3( ij.zy, ref ), 0.0 ),
		textureLod( map, vec3( ij.xy, ref ), 0.0 )
	);
	return flipY ? ret.wzyx : ret;
}
`),
    textureGatherCompareArray: new sD(`
vec4 tsl_textureGatherCompare_array( sampler2DArrayShadow map, vec3 coord, ivec2 offset, float ref, bool flipY ) {
	if ( flipY ) offset.y = - offset.y;
	vec2 size = vec2( textureSize( map, 0 ).xy );
	vec2 st = floor( coord.xy * size + vec2( offset ) - 0.5 );
	vec4 ij = vec4( st + 0.5, st + 1.5 ) / size.xyxy;
	vec4 ret = vec4(
		texture( map, vec4( ij.xw, coord.z, ref ) ),
		texture( map, vec4( ij.zw, coord.z, ref ) ),
		texture( map, vec4( ij.zy, coord.z, ref ) ),
		texture( map, vec4( ij.xy, coord.z, ref ) )
	);
	return flipY ? ret.wzyx : ret;
}
`),
    floatpack_snorm_4x8: new sD(
      `uint tsl_packSnorm4x8( vec4 v ) { uvec4 u = uvec4( ivec4( round( clamp( v, -1.0, 1.0 ) * 127.0 ) ) & 0xff ); return u.x | u.y << 8 | u.z << 16 | u.w << 24; }`,
    ),
    floatpack_unorm_4x8: new sD(
      `uint tsl_packUnorm4x8( vec4 v ) { uvec4 u = uvec4( round( clamp( v, 0.0, 1.0 ) * 255.0 ) ); return u.x | u.y << 8 | u.z << 16 | u.w << 24; }`,
    ),
    floatunpack_snorm_4x8: new sD(
      `vec4 tsl_unpackSnorm4x8( uint x ) { return max( vec4( ivec4( x << 24, x << 16, x << 8, x ) >> 24 ) / 127.0, -1.0 ); }`,
    ),
    floatunpack_unorm_4x8: new sD(
      `vec4 tsl_unpackUnorm4x8( uint x ) { return vec4( uvec4( x, x >> 8, x >> 16, x >> 24 ) & 0xffu ) / 255.0; }`,
    ),
  },
  hN = {
    equals: `equal`,
    bitcast_float_int: `floatBitsToInt`,
    bitcast_int_float: `intBitsToFloat`,
    bitcast_uint_float: `uintBitsToFloat`,
    bitcast_float_uint: `floatBitsToUint`,
    floatpack_snorm_2x16: `packSnorm2x16`,
    floatpack_unorm_2x16: `packUnorm2x16`,
    floatpack_float16_2x16: `packHalf2x16`,
    floatpack_snorm_4x8: `tsl_packSnorm4x8`,
    floatpack_unorm_4x8: `tsl_packUnorm4x8`,
    floatunpack_snorm_2x16: `unpackSnorm2x16`,
    floatunpack_unorm_2x16: `unpackUnorm2x16`,
    floatunpack_float16_2x16: `unpackHalf2x16`,
    floatunpack_snorm_4x8: `tsl_unpackSnorm4x8`,
    floatunpack_unorm_4x8: `tsl_unpackUnorm4x8`,
  },
  gN = { low: `lowp`, medium: `mediump`, high: `highp` },
  _N = { swizzleAssign: !0, storageBuffer: !1 },
  vN = { perspective: `smooth`, linear: `noperspective` },
  yN = { centroid: `centroid` },
  bN = `
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler3D;
precision highp samplerCube;
precision highp sampler2DArray;

precision highp usampler2D;
precision highp usampler3D;
precision highp usamplerCube;
precision highp usampler2DArray;

precision highp isampler2D;
precision highp isampler3D;
precision highp isamplerCube;
precision highp isampler2DArray;

precision highp sampler2DShadow;
precision highp sampler2DArrayShadow;
precision highp samplerCubeShadow;
`,
  xN = new Set(
    `const.uniform.buffer.shared.attribute.varying.coherent.volatile.restrict.readonly.writeonly.atomic_uint.layout.centroid.flat.smooth.noperspective.patch.sample.invariant.precise.break.continue.do.for.while.switch.case.default.if.else.subroutine.in.out.inout.int.void.bool.true.false.float.double.discard.return.vec2.vec3.vec4.ivec2.ivec3.ivec4.bvec2.bvec3.bvec4.uint.uvec2.uvec3.uvec4.dvec2.dvec3.dvec4.mat2.mat3.mat4.mat2x2.mat2x3.mat2x4.mat3x2.mat3x3.mat3x4.mat4x2.mat4x3.mat4x4.dmat2.dmat3.dmat4.dmat2x2.dmat2x3.dmat2x4.dmat3x2.dmat3x3.dmat3x4.dmat4x2.dmat4x3.dmat4x4.lowp.mediump.highp.precision.sampler2D.sampler3D.samplerCube.sampler2DShadow.samplerCubeShadow.sampler2DArray.sampler2DArrayShadow.isampler2D.isampler3D.isamplerCube.isampler2DArray.usampler2D.usampler3D.usamplerCube.usampler2DArray.struct.common.partition.active.asm.class.union.enum.typedef.template.this.resource.goto.inline.noinline.public.static.extern.external.interface.long.short.half.fixed.unsigned.superp.input.output.hvec2.hvec3.hvec4.fvec2.fvec3.fvec4.sampler3DRect.filter.sizeof.cast.namespace.using.main`.split(
      `.`,
    ),
  ),
  SN = class extends Kj {
    constructor(e, t) {
      (super(e, t, new mM()),
        (this.uniformGroups = {}),
        (this.transforms = []),
        (this.extensions = {}),
        (this.builtins = { vertex: [], fragment: [], compute: [] }));
    }
    needsToWorkingColorSpace(e) {
      return e.isVideoTexture === !0 && e.colorSpace !== ``;
    }
    _include(e) {
      let t = mN[e];
      return (t.build(this), this.addInclude(t), t);
    }
    getMethod(e) {
      return (mN[e] !== void 0 && this._include(e), hN[e] || e);
    }
    getBitcastMethod(e, t) {
      let n = this.getComponentType(t),
        r = this.getComponentType(e);
      return n !== `float` && r !== `float` && this.getTypeLength(t) === this.getTypeLength(e)
        ? this.getType(e)
        : this.getMethod(`bitcast_${n}_${r}`);
    }
    getFloatPackingMethod(e, t = `2x16`) {
      return this.getMethod(`floatpack_${e}_${t}`);
    }
    getFloatUnpackingMethod(e, t = `2x16`) {
      return this.getMethod(`floatunpack_${e}_${t}`);
    }
    getTernary(e, t, n) {
      return `${e} ? ${t} : ${n}`;
    }
    getOutputStructName() {
      return ``;
    }
    buildFunctionCode(e) {
      let t = e.layout,
        n = this.flowShaderNode(e),
        r = [];
      for (let e of t.inputs) r.push(this.getType(e.type) + ` ` + e.name);
      return `${this.getType(t.type)} ${t.name}( ${r.join(`, `)} ) {

	${n.vars}

${n.code}
	return ${n.result};

}`;
    }
    setupPBO(e) {
      let t = e.value;
      if (t.pbo === void 0) {
        let e = t.array,
          n = t.count * t.itemSize,
          { itemSize: r } = t,
          i = t.array.constructor.name.toLowerCase().includes(`int`),
          a = i ? ne : te;
        r === 2 ? (a = i ? ie : re) : r === 3 ? (a = i ? ae : A) : r === 4 && (a = i ? oe : j);
        let o = {
            Float32Array: S,
            Uint8Array: g,
            Uint16Array: y,
            Uint32Array: x,
            Int8Array: _,
            Int16Array: v,
            Int32Array: b,
            Uint8ClampedArray: g,
          },
          s = 2 ** Math.ceil(Math.log2(Math.sqrt(n / r))),
          c = Math.ceil(n / r / s);
        s * c * r < n && c++;
        let l = s * c * r,
          u = new e.constructor(l);
        (u.set(e, 0), (t.array = u));
        let d = new ta(t.array, s, c, a, o[t.array.constructor.name] || 1015);
        ((d.needsUpdate = !0), (d.isPBOTexture = !0));
        let f = new Km(d, null, null);
        (f.setPrecision(`high`),
          (t.pboNode = f),
          (t.pbo = f.value),
          this.getUniformFromNode(t.pboNode, `texture`, this.shaderStage, this.context.nodeName));
      }
    }
    getPropertyName(e, t = this.shaderStage) {
      return e.isNodeUniform && e.node.isTextureNode !== !0 && e.node.isBufferNode !== !0
        ? e.name
        : super.getPropertyName(e, t);
    }
    isReservedKeyword(e) {
      return xN.has(e);
    }
    generatePBO(e) {
      let { node: t, indexNode: n } = e,
        r = t.value;
      if (this.renderer.backend.has(r)) {
        let e = this.renderer.backend.get(r);
        e.pbo = r.pbo;
      }
      let i = this.getUniformFromNode(r.pboNode, `texture`, this.shaderStage, this.context.nodeName),
        a = this.getPropertyName(i);
      this.increaseUsage(n);
      let o = n.build(this, `uint`),
        s = this.getDataFromNode(e),
        c = s.propertyName;
      if (c === void 0) {
        let n = this.getVarFromNode(e);
        c = this.getPropertyName(n);
        let i = this.getDataFromNode(t),
          l = i.propertySizeName;
        l === void 0 &&
          ((l = c + `Size`),
          this.getVarFromNode(t, l, `uint`),
          this.addLineFlowCode(`${l} = uint( textureSize( ${a}, 0 ).x )`, e),
          (i.propertySizeName = l));
        let { itemSize: u } = r,
          d = `.` + nl.join(``).slice(0, u),
          f = `ivec2(${o} % ${l}, ${o} / ${l})`,
          p = this.generateTextureLoad(null, a, f, `0`, null, null),
          m = `vec4`;
        (r.pbo.type === 1014 ? (m = `uvec4`) : r.pbo.type === 1013 && (m = `ivec4`),
          this.addLineFlowCode(`${c} = ${m}(${p})${d}`, e),
          (s.propertyName = c));
      }
      return c;
    }
    generateTextureLoad(e, t, n, r, i, a) {
      r === null && (r = `0`);
      let o;
      return (
        (o = i
          ? a
            ? `texelFetchOffset( ${t}, ivec3( ${n}, ${i} ), int( ${r} ), ${a} )`
            : `texelFetch( ${t}, ivec3( ${n}, ${i} ), int( ${r} ) )`
          : a
            ? `texelFetchOffset( ${t}, ${n}, int( ${r} ), ${a} )`
            : `texelFetch( ${t}, ${n}, int( ${r} ) )`),
        e !== null && e.isDepthTexture && (o += `.x`),
        o
      );
    }
    generateTexture(e, t, n, r, i) {
      return (
        r && (n = `vec3( ${n}, ${r} )`),
        e.isDepthTexture
          ? i
            ? `textureOffset( ${t}, ${n}, ${i} ).x`
            : `texture( ${t}, ${n} ).x`
          : i
            ? `textureOffset( ${t}, ${n}, ${i} )`
            : `texture( ${t}, ${n} )`
      );
    }
    generateTextureSize(e, t, n) {
      return `textureSize( ${t}, ${n} )`;
    }
    generateTextureLevel(e, t, n, r, i, a) {
      return (
        i && (n = `vec3( ${n}, ${i} )`),
        a ? `textureLodOffset( ${t}, ${n}, ${r}, ${a} )` : `textureLod( ${t}, ${n}, ${r} )`
      );
    }
    generateTextureBias(e, t, n, r, i, a) {
      return (
        i && (n = `vec3( ${n}, ${i} )`),
        a ? `textureOffset( ${t}, ${n}, ${a}, ${r} )` : `texture( ${t}, ${n}, ${r} )`
      );
    }
    generateTextureGrad(e, t, n, r, i, a) {
      return (
        i && (n = `vec3( ${n}, ${i} )`),
        a
          ? `textureGradOffset( ${t}, ${n}, ${r[0]}, ${r[1]}, ${a} )`
          : `textureGrad( ${t}, ${n}, ${r[0]}, ${r[1]} )`
      );
    }
    generateTextureCompare(e, t, n, r, i, a, o = this.shaderStage) {
      if (o === `fragment`)
        return e.isCubeTexture
          ? `texture( ${t}, vec4( ${n}, ${r} ) )`
          : i
            ? a
              ? `textureOffset( ${t}, vec4( ${n}, ${i}, ${r} ), ${a} )`
              : `texture( ${t}, vec4( ${n}, ${i}, ${r} ) )`
            : a
              ? `textureOffset( ${t}, vec3( ${n}, ${r} ), ${a} )`
              : `texture( ${t}, vec3( ${n}, ${r} ) )`;
      Dt(`WebGPURenderer: THREE.DepthTexture.compareFunction() does not support ${o} shader.`);
    }
    generateTextureGather(e, t, n, r, i, a, o) {
      return (
        e.isDepthTexture && (r = `0`),
        a === null && (a = `ivec2( 0 )`),
        o === null && (o = `false`),
        i
          ? (this._include(`textureGatherArray`),
            `tsl_textureGather_array( ${r}, ${t}, vec3( ${n}, ${i} ), ${a}, ${o} )`)
          : (this._include(`textureGather`), `tsl_textureGather( ${r}, ${t}, ${n}, ${a}, ${o} )`)
      );
    }
    generateTextureGatherCompare(e, t, n, r, i, a, o) {
      return (
        a === null && (a = `ivec2( 0 )`),
        o === null && (o = `false`),
        i
          ? (this._include(`textureGatherCompareArray`),
            `tsl_textureGatherCompare_array( ${t}, vec3( ${n}, ${i} ), ${a}, ${r}, ${o} )`)
          : (this._include(`textureGatherCompare`),
            `tsl_textureGatherCompare( ${t}, ${n}, ${a}, ${r}, ${o} )`)
      );
    }
    getUniforms(e) {
      let t = this.uniforms[e],
        n = [],
        r = {};
      for (let e of t) {
        let t = null,
          i = !1;
        if (e.type === `texture` || e.type === `texture3D`) {
          let n = e.node,
            r = n.value,
            i = this.getComponentTypeFromTexture(r),
            a = i === `float` ? `` : i.charAt(0);
          t =
            e.type === `texture3D` && r.isArrayTexture === !1
              ? `${a}sampler3D ${e.name};`
              : r.compareFunction && n.isSampleCompare()
                ? r.isArrayTexture === !0
                  ? `sampler2DArrayShadow ${e.name};`
                  : `sampler2DShadow ${e.name};`
                : r.isArrayTexture === !0 || r.isDataArrayTexture === !0 || r.isCompressedArrayTexture === !0
                  ? `${a}sampler2DArray ${e.name};`
                  : `${a}sampler2D ${e.name};`;
        } else if (e.type === `cubeTexture`) t = `samplerCube ${e.name};`;
        else if (e.type === `cubeDepthTexture`)
          t = e.node.value.compareFunction ? `samplerCubeShadow ${e.name};` : `samplerCube ${e.name};`;
        else if (e.type === `buffer`) {
          let n = e.node,
            r = this.getType(n.bufferType),
            i = n.bufferCount,
            a = i > 0 ? i : ``;
          t = `${n.name} {\n\t${r} ${e.name}[${a}];\n};\n`;
        } else {
          let t = e.groupNode.name;
          if (r[t] === void 0) {
            let e = this.uniformGroups[t];
            if (e !== void 0) {
              let n = [];
              for (let t of e.uniforms) {
                let e = t.getType(),
                  r = this.getVectorType(e),
                  i = t.nodeUniform.node.precision,
                  a = `${r} ${t.name};`;
                (i !== null && (a = gN[i] + ` ` + a), n.push(`	` + a));
              }
              r[t] = n;
            }
          }
          i = !0;
        }
        if (!i) {
          let r = e.node.precision;
          (r !== null && (t = gN[r] + ` ` + t), (t = `uniform ` + t), n.push(t));
        }
      }
      let i = ``;
      for (let e in r) {
        let t = r[e];
        i +=
          this._getGLSLUniformStruct(
            e,
            t.join(`
`),
          ) +
          `
`;
      }
      return (
        (i += n.join(`
`)),
        i
      );
    }
    getTypeFromAttribute(e) {
      let t = super.getTypeFromAttribute(e);
      if (/^[iu]/.test(t) && e.gpuType !== 1013) {
        let n = e;
        e.isInterleavedBufferAttribute && (n = e.data);
        let r = n.array;
        r instanceof Uint32Array || r instanceof Int32Array || (t = t.slice(1));
      }
      return t;
    }
    getAttributes(e) {
      let t = ``;
      if (e === `vertex` || e === `compute`) {
        let e = this.getAttributesArray(),
          n = 0;
        for (let r of e) t += `layout( location = ${n++} ) in ${r.type} ${r.name};\n`;
      }
      return t;
    }
    getStructMembers(e) {
      let t = [];
      for (let n of e.members) t.push(`\t${n.type} ${n.name};`);
      return t.join(`
`);
    }
    getStructs(e) {
      let t = [],
        n = this.structs[e],
        r = [];
      for (let e of n)
        if (e.output)
          for (let t of e.members) r.push(`layout( location = ${t.index} ) out ${t.type} ${t.name};`);
        else {
          let n =
            `struct ` +
            e.name +
            ` {
`;
          ((n += this.getStructMembers(e)),
            (n += `
};
`),
            t.push(n));
        }
      return (
        e === `fragment` &&
          r.length === 0 &&
          r.push(`layout( location = 0 ) out ${this.getOutputType()} fragColor;`),
        `
` +
          r.join(`
`) +
          `

` +
          t.join(`
`)
      );
    }
    getVaryings(e) {
      let t = ``,
        n = this.varyings;
      if (e === `vertex` || e === `compute`)
        for (let r of n) {
          e === `compute` && (r.needsInterpolation = !0);
          let n = this.getType(r.type);
          if (r.needsInterpolation) {
            if (r.interpolationType) {
              let e = vN[r.interpolationType] || r.interpolationType,
                i = yN[r.interpolationSampling] || ``;
              t += `${e} ${i} out ${n} ${r.name};\n`;
            } else {
              let e = n.includes(`int`) || n.includes(`uv`) || n.includes(`iv`) ? `flat ` : ``;
              t += `${e}out ${n} ${r.name};\n`;
            }
          } else t += `${n} ${r.name};\n`;
        }
      else if (e === `fragment`) {
        for (let e of n)
          if (e.needsInterpolation) {
            let n = this.getType(e.type);
            if (e.interpolationType) {
              let r = vN[e.interpolationType] || e.interpolationType,
                i = yN[e.interpolationSampling] || ``;
              t += `${r} ${i} in ${n} ${e.name};\n`;
            } else {
              let r = n.includes(`int`) || n.includes(`uv`) || n.includes(`iv`) ? `flat ` : ``;
              t += `${r}in ${n} ${e.name};\n`;
            }
          }
      }
      for (let n of this.builtins[e]) t += `${n};\n`;
      return t;
    }
    getVertexIndex() {
      return `uint( gl_VertexID )`;
    }
    getInstanceIndex() {
      return `uint( gl_InstanceID )`;
    }
    getInvocationLocalIndex() {
      return `uint( gl_InstanceID ) % ${this.compute.workgroupSize.reduce((e, t) => e * t, 1)}u`;
    }
    getSubgroupSize() {
      Dt(`GLSLNodeBuilder: WebGLBackend does not support the subgroupSize node`);
    }
    getInvocationSubgroupIndex() {
      Dt(`GLSLNodeBuilder: WebGLBackend does not support the invocationSubgroupIndex node`);
    }
    getSubgroupIndex() {
      Dt(`GLSLNodeBuilder: WebGLBackend does not support the subgroupIndex node`);
    }
    getDrawIndex() {
      return this.renderer.backend.extensions.has(`WEBGL_multi_draw`)
        ? `uint( gl_DrawID )`
        : `nodeUniformDrawId`;
    }
    getFrontFacing() {
      return `gl_FrontFacing`;
    }
    getFragCoord() {
      return `gl_FragCoord.xy`;
    }
    getFragDepth() {
      return `gl_FragDepth`;
    }
    enableExtension(e, t, n = this.shaderStage) {
      let r = this.extensions[n] || (this.extensions[n] = new Map());
      r.has(e) === !1 && r.set(e, { name: e, behavior: t });
    }
    getExtensions(e) {
      let t = [];
      if (e === `vertex`) {
        let t = this.renderer.backend.extensions;
        this.object.isBatchedMesh &&
          t.has(`WEBGL_multi_draw`) &&
          this.enableExtension(`GL_ANGLE_multi_draw`, `require`, e);
      }
      let n = this.extensions[e];
      if (n !== void 0) for (let { name: e, behavior: r } of n.values()) t.push(`#extension ${e} : ${r}`);
      return t.join(`
`);
    }
    getClipDistance() {
      return `gl_ClipDistance`;
    }
    isAvailable(e) {
      let t = _N[e];
      if (t === void 0) {
        let n;
        switch (((t = !1), e)) {
          case `float32Filterable`:
            n = `OES_texture_float_linear`;
            break;
          case `clipDistance`:
            n = `WEBGL_clip_cull_distance`;
        }
        if (n !== void 0) {
          let e = this.renderer.backend.extensions;
          e.has(n) && (e.get(n), (t = !0));
        }
        _N[e] = t;
      }
      return t;
    }
    isFlipY() {
      return !0;
    }
    enableHardwareClipping(e) {
      (this.enableExtension(`GL_ANGLE_clip_cull_distance`, `require`),
        this.builtins.vertex.push(`out float gl_ClipDistance[ ${e} ]`));
    }
    enableMultiview() {
      (this.enableExtension(`GL_OVR_multiview2`, `require`, `fragment`),
        this.enableExtension(`GL_OVR_multiview2`, `require`, `vertex`),
        this.builtins.vertex.push(`layout(num_views = 2) in`));
    }
    registerTransform(e, t) {
      this.transforms.push({ varyingName: e, attributeNode: t });
    }
    getTransforms() {
      let e = this.transforms,
        t = ``;
      for (let n = 0; n < e.length; n++) {
        let r = e[n],
          i = this.getPropertyName(r.attributeNode);
        i && (t += `${r.varyingName} = ${i};\n\t`);
      }
      return t;
    }
    _getGLSLUniformStruct(e, t) {
      return `
layout( std140 ) uniform ${e} {
${t}
};`;
    }
    _getGLSLVertexCode(e) {
      return `#version 300 es

${this.getSignature()}

// extensions
${e.extensions}

// precision
${bN}

// structs
${e.structs}

// uniforms
${e.uniforms}

// varyings
${e.varyings}

// attributes
${e.attributes}

// vars
${e.vars}

// codes
${e.codes}

void main() {

	// transforms
	${e.transforms}

	// flow
	${e.flow}

	gl_PointSize = 1.0;

}
`;
    }
    _getGLSLFragmentCode(e) {
      return `#version 300 es

${this.getSignature()}

// extensions
${e.extensions}

// precision
${bN}

// structs
${e.structs}

// uniforms
${e.uniforms}

// varyings
${e.varyings}

// vars
${e.vars}

// codes
${e.codes}

void main() {

	// flow
	${e.flow}

}
`;
    }
    buildCode() {
      let e = this.material === null ? { compute: {} } : { fragment: {}, vertex: {} };
      this.sortBindingGroups();
      for (let t in e) {
        let n = `// code

`;
        n += this.flowCode[t];
        let r = this.flowNodes[t],
          i = r[r.length - 1];
        for (let e of r) {
          let r = this.getFlowData(e),
            a = e.name;
          (a &&
            (n.length > 0 &&
              (n += `
`),
            (n += `\t// flow -> ${a}\n\t`)),
            (n += `${r.code}\n\t`),
            e === i &&
              t !== `compute` &&
              ((n += `// result
	`),
              t === `vertex`
                ? ((n += `gl_Position = `), (n += `${this.format(r.result, i.getNodeType(this), `vec4`)};`))
                : t === `fragment` &&
                  (e.outputNode.isOutputStructNode ||
                    ((n += `fragColor = `),
                    (n += `${this.format(r.result, i.getNodeType(this), this.getOutputType())};`)))));
        }
        let a = e[t];
        if (
          ((a.extensions = this.getExtensions(t)),
          (a.uniforms = this.getUniforms(t)),
          (a.attributes = this.getAttributes(t)),
          (a.varyings = this.getVaryings(t)),
          (a.vars = this.getVars(t, !0)),
          (a.structs = this.getStructs(t)),
          (a.codes = this.getCodes(t)),
          (a.transforms = this.getTransforms(t)),
          (a.flow = n),
          t === `vertex`)
        ) {
          let e = this.renderer.backend.extensions;
          this.object.isBatchedMesh &&
            e.has(`WEBGL_multi_draw`) === !1 &&
            (a.uniforms += `
uniform uint nodeUniformDrawId;
`);
        }
      }
      this.material === null
        ? (this.computeShader = this._getGLSLVertexCode(e.compute))
        : ((this.vertexShader = this._getGLSLVertexCode(e.vertex)),
          (this.fragmentShader = this._getGLSLFragmentCode(e.fragment)));
    }
    getUniformFromNode(e, t, n, r = null) {
      let i = super.getUniformFromNode(e, t, n, r),
        a = this.getDataFromNode(e, n, this.globalCache),
        o = a.uniformGPU;
      if (o === void 0) {
        let r = e.groupNode,
          s = r.name,
          c = this.getBindGroupArray(s, n);
        if (t === `texture`) ((o = new dN(i.name, i.node, r)), c.push(o));
        else if (t === `cubeTexture` || t === `cubeDepthTexture`)
          ((o = new fN(i.name, i.node, r)), c.push(o));
        else if (t === `texture3D`) ((o = new pN(i.name, i.node, r)), c.push(o));
        else if (t === `buffer`) {
          i.name = `buffer${e.id}`;
          let t = this.getSharedDataFromNode(e),
            n = t.buffer;
          (n === void 0 &&
            ((e.name = `NodeBuffer_${e.id}`), (n = new nN(e, r)), (n.name = e.name), (t.buffer = n)),
            c.push(n),
            (o = n));
        } else {
          let e = this.uniformGroups[s];
          (e === void 0
            ? ((e = new sN(s, r)), (this.uniformGroups[s] = e), c.push(e))
            : c.indexOf(e) === -1 && c.push(e),
            (o = this.getNodeUniform(i, t)));
          let n = o.name;
          e.uniforms.some((e) => e.name === n) || e.addUniform(o);
        }
        a.uniformGPU = o;
      }
      return i;
    }
  },
  CN = null,
  wN = null,
  TN = class {
    constructor(e = {}) {
      ((this.parameters = Object.assign({}, e)),
        (this.data = new WeakMap()),
        (this.renderer = null),
        (this.domElement = null),
        (this.timestampQueryPool = { [gt.RENDER]: null, [gt.COMPUTE]: null }),
        (this.trackTimestamp = e.trackTimestamp === !0));
    }
    async init(e) {
      this.renderer = e;
    }
    get coordinateSystem() {}
    beginRender() {}
    finishRender() {}
    setXRTarget() {}
    beginCompute() {}
    finishCompute() {}
    draw() {}
    compute() {}
    createProgram() {}
    destroyProgram() {}
    createBindings() {}
    updateBindings() {}
    updateBinding() {}
    createRenderPipeline() {}
    createComputePipeline() {}
    needsRenderUpdate() {}
    getRenderCacheKey() {}
    createNodeBuilder() {}
    updateSampler() {}
    destroySampler() {}
    createDefaultTexture() {}
    createTexture() {}
    updateTexture() {}
    generateMipmaps() {}
    destroyTexture() {}
    async copyTextureToBuffer() {}
    copyTextureToTexture() {}
    copyFramebufferToTexture() {}
    createAttribute() {}
    createIndexAttribute() {}
    createStorageAttribute() {}
    createUniformBuffer() {}
    destroyUniformBuffer() {}
    updateAttribute() {}
    destroyAttribute() {}
    getContext() {}
    updateSize() {}
    updateViewport() {}
    updateTimeStampUID(e) {
      let t = this.get(e),
        n = this.renderer.info.frame,
        r,
        i = e.id;
      (Array.isArray(e)
        ? ((i = e.map((e) => e.id).join(`,`)), (r = `c:` + this.renderer.info.compute.frameCalls))
        : (r =
            e.isComputeNode === !0
              ? `c:` + this.renderer.info.compute.frameCalls
              : `r:` + this.renderer.info.render.frameCalls),
        (t.timestampUID = r + `:` + i + `:f` + n));
    }
    getTimestampUID(e) {
      return this.get(e).timestampUID;
    }
    getTimestampFrames(e) {
      let t = this.timestampQueryPool[e];
      return t ? t.getTimestampFrames() : [];
    }
    _getQueryPool(e) {
      let t = e.startsWith(`c:`) ? gt.COMPUTE : gt.RENDER;
      return this.timestampQueryPool[t];
    }
    getTimestamp(e) {
      return this._getQueryPool(e).getTimestamp(e);
    }
    get hasTimestamp() {
      return !1;
    }
    hasTimestampQuery(e) {
      return this._getQueryPool(e).hasTimestampQuery(e);
    }
    isOccluded() {}
    async resolveTimestampsAsync(e = `render`) {
      if (!this.trackTimestamp) {
        Ot(`WebGPURenderer: Timestamp tracking is disabled.`);
        return;
      }
      let t = this.timestampQueryPool[e];
      if (!t) return;
      let n = await t.resolveQueriesAsync();
      return ((this.renderer.info[e].timestamp = n), n);
    }
    async getArrayBufferAsync() {}
    async hasFeatureAsync() {}
    hasFeature() {}
    getDrawingBufferSize() {
      return ((CN ||= new on()), this.renderer.getDrawingBufferSize(CN));
    }
    setScissorTest() {}
    resetState() {}
    getClearColor() {
      let e = this.renderer;
      return ((wN ||= new BC()), e.getClearColor(wN), wN.getRGB(wN), wN);
    }
    getDomElement() {
      let e = this.domElement;
      return (
        e === null &&
          ((e = this.parameters.canvas === void 0 ? St() : this.parameters.canvas),
          `setAttribute` in e && e.setAttribute(`data-engine`, `three.js r186 webgpu`),
          (this.domElement = e)),
        e
      );
    }
    hasCompatibility() {
      return !1;
    }
    initRenderTarget() {}
    set(e, t) {
      this.data.set(e, t);
    }
    get(e) {
      let t = this.data.get(e);
      return (t === void 0 && ((t = {}), this.data.set(e, t)), t);
    }
    has(e) {
      return this.data.has(e);
    }
    delete(e) {
      this.data.delete(e);
    }
    deleteBindGroupData() {}
    async dispose() {
      for (let e of Object.values(this.timestampQueryPool)) e !== null && (await e.dispose());
    }
  },
  EN = 0,
  DN = class {
    constructor(e, t) {
      ((this.buffers = [e.bufferGPU, t]),
        (this.type = e.type),
        (this.bufferType = e.bufferType),
        (this.pbo = e.pbo),
        (this.byteLength = e.byteLength),
        (this.bytesPerElement = e.BYTES_PER_ELEMENT),
        (this.version = e.version),
        (this.isInteger = e.isInteger),
        (this.activeBufferIndex = 0),
        (this.baseId = e.id));
    }
    get id() {
      return `${this.baseId}|${this.activeBufferIndex}`;
    }
    get bufferGPU() {
      return this.buffers[this.activeBufferIndex];
    }
    get transformBuffer() {
      return this.buffers[this.activeBufferIndex ^ 1];
    }
    switchBuffers() {
      this.activeBufferIndex ^= 1;
    }
  },
  ON = class {
    constructor(e) {
      this.backend = e;
    }
    createAttribute(e, t) {
      let n = this.backend,
        { gl: r } = n,
        i = e.array,
        a = e.usage || r.STATIC_DRAW,
        o = e.isInterleavedBufferAttribute ? e.data : e,
        s = n.get(o),
        c = s.bufferGPU;
      c === void 0 &&
        ((c = this._createBuffer(r, t, i, a)),
        (s.bufferGPU = c),
        (s.bufferType = t),
        (s.version = o.version));
      let l;
      if (i instanceof Float32Array) l = r.FLOAT;
      else if (typeof Float16Array < `u` && i instanceof Float16Array) l = r.HALF_FLOAT;
      else if (i instanceof Uint16Array) l = e.isFloat16BufferAttribute ? r.HALF_FLOAT : r.UNSIGNED_SHORT;
      else if (i instanceof Int16Array) l = r.SHORT;
      else if (i instanceof Uint32Array) l = r.UNSIGNED_INT;
      else if (i instanceof Int32Array) l = r.INT;
      else if (i instanceof Int8Array) l = r.BYTE;
      else if (i instanceof Uint8Array) l = r.UNSIGNED_BYTE;
      else if (i instanceof Uint8ClampedArray) l = r.UNSIGNED_BYTE;
      else throw Error(`THREE.WebGLBackend: Unsupported buffer data format: ` + i);
      let u = {
        bufferGPU: c,
        bufferType: t,
        type: l,
        byteLength: i.byteLength,
        bytesPerElement: i.BYTES_PER_ELEMENT,
        version: e.version,
        pbo: e.pbo,
        isInteger: l === r.INT || l === r.UNSIGNED_INT || e.gpuType === 1013,
        id: EN++,
      };
      if (e.isStorageBufferAttribute || e.isStorageInstancedBufferAttribute) {
        let e = this._createBuffer(r, t, i, a);
        u = new DN(u, e);
      }
      n.set(e, u);
    }
    updateAttribute(e) {
      let t = this.backend,
        { gl: n } = t,
        r = e.array,
        i = e.isInterleavedBufferAttribute ? e.data : e,
        a = t.get(i),
        o = a.bufferType,
        s = e.isInterleavedBufferAttribute ? e.data.updateRanges : e.updateRanges;
      if ((n.bindBuffer(o, a.bufferGPU), s.length === 0)) n.bufferSubData(o, 0, r);
      else {
        for (let e = 0, t = s.length; e < t; e++) {
          let t = s[e];
          n.bufferSubData(o, t.start * r.BYTES_PER_ELEMENT, r, t.start, t.count);
        }
        i.clearUpdateRanges();
      }
      (n.bindBuffer(o, null), (a.version = i.version));
    }
    destroyAttribute(e) {
      let t = this.backend,
        { gl: n } = t;
      e.isInterleavedBufferAttribute && t.delete(e.data);
      let r = t.get(e);
      (n.deleteBuffer(r.bufferGPU), t.delete(e));
    }
    async getArrayBufferAsync(e, t = null, n = 0, r = -1) {
      let i = this.backend,
        { gl: a } = i,
        o = e.isInterleavedBufferAttribute ? e.data : e,
        s = i.get(o),
        { bufferGPU: c } = s,
        l = r === -1 ? s.byteLength - n : r,
        u;
      if (t === null) u = new Uint8Array(new ArrayBuffer(l));
      else if (t.isReadbackBuffer) {
        if (t._mapped === !0)
          throw Error(`THREE.WebGPURenderer: ReadbackBuffer must be released before being used again.`);
        let e = () => {
          ((t.buffer = null),
            (t._mapped = !1),
            t.removeEventListener(`release`, e),
            t.removeEventListener(`dispose`, e));
        };
        (t.addEventListener(`release`, e),
          t.addEventListener(`dispose`, e),
          (u = new Uint8Array(new ArrayBuffer(l))),
          (t.buffer = u.buffer));
      } else u = new Uint8Array(t);
      return (
        a.bindBuffer(a.COPY_READ_BUFFER, c),
        a.getBufferSubData(a.COPY_READ_BUFFER, n, u),
        a.bindBuffer(a.COPY_READ_BUFFER, null),
        a.bindBuffer(a.COPY_WRITE_BUFFER, null),
        t && t.isReadbackBuffer ? t : u.buffer
      );
    }
    _createBuffer(e, t, n, r) {
      let i = e.createBuffer();
      return (e.bindBuffer(t, i), e.bufferData(t, n, r), e.bindBuffer(t, null), i);
    }
  },
  kN,
  AN,
  jN = class {
    constructor(e) {
      ((this.backend = e),
        (this.gl = this.backend.gl),
        (this.enabled = {}),
        (this.parameters = {}),
        (this.currentFlipSided = null),
        (this.currentCullFace = null),
        (this.currentProgram = null),
        (this.currentBlendingEnabled = !1),
        (this.currentBlending = null),
        (this.currentBlendEquation = null),
        (this.currentBlendEquationAlpha = null),
        (this.currentBlendSrc = null),
        (this.currentBlendDst = null),
        (this.currentBlendSrcAlpha = null),
        (this.currentBlendDstAlpha = null),
        (this.currentBlendColor = new dr(0, 0, 0)),
        (this.currentBlendAlpha = 0),
        (this.currentPremultipledAlpha = null),
        (this.currentPolygonOffsetFactor = null),
        (this.currentPolygonOffsetUnits = null),
        (this.currentColorMask = null),
        (this.currentDepthReversed = !1),
        (this.currentDepthFunc = null),
        (this.currentDepthMask = null),
        (this.currentStencilFunc = null),
        (this.currentStencilRef = null),
        (this.currentStencilFuncMask = null),
        (this.currentStencilFail = null),
        (this.currentStencilZFail = null),
        (this.currentStencilZPass = null),
        (this.currentStencilMask = null),
        (this.currentLineWidth = null),
        (this.currentClippingPlanes = 0),
        (this.currentVAO = null),
        (this.currentIndex = null),
        (this.currentBoundFramebuffers = {}),
        (this.currentDrawbuffers = new WeakMap()),
        (this.maxTextures = this.gl.getParameter(this.gl.MAX_TEXTURE_IMAGE_UNITS)),
        (this.currentTextureSlot = null),
        (this.currentBoundTextures = {}),
        (this.currentBoundBufferBases = {}),
        this._init());
    }
    _init() {
      let e = this.gl;
      ((kN = { 100: e.FUNC_ADD, 101: e.FUNC_SUBTRACT, 102: e.FUNC_REVERSE_SUBTRACT, 103: e.MIN, 104: e.MAX }),
        (AN = {
          200: e.ZERO,
          201: e.ONE,
          202: e.SRC_COLOR,
          204: e.SRC_ALPHA,
          210: e.SRC_ALPHA_SATURATE,
          208: e.DST_COLOR,
          206: e.DST_ALPHA,
          203: e.ONE_MINUS_SRC_COLOR,
          205: e.ONE_MINUS_SRC_ALPHA,
          209: e.ONE_MINUS_DST_COLOR,
          207: e.ONE_MINUS_DST_ALPHA,
          211: e.CONSTANT_COLOR,
          212: e.ONE_MINUS_CONSTANT_COLOR,
          213: e.CONSTANT_ALPHA,
          214: e.ONE_MINUS_CONSTANT_ALPHA,
        }));
      let t = e.getParameter(e.SCISSOR_BOX),
        n = e.getParameter(e.VIEWPORT);
      ((this.currentScissor = new En().fromArray(t)),
        (this.currentViewport = new En().fromArray(n)),
        (this._tempVec4 = new En()));
    }
    enable(e) {
      let { enabled: t } = this;
      t[e] !== !0 && (this.gl.enable(e), (t[e] = !0));
    }
    disable(e) {
      let { enabled: t } = this;
      t[e] !== !1 && (this.gl.disable(e), (t[e] = !1));
    }
    setFlipSided(e) {
      if (this.currentFlipSided !== e) {
        let { gl: t } = this;
        (e ? t.frontFace(t.CW) : t.frontFace(t.CCW), (this.currentFlipSided = e));
      }
    }
    setCullFace(e) {
      let { gl: t } = this;
      (e === 0
        ? this.disable(t.CULL_FACE)
        : (this.enable(t.CULL_FACE),
          e !== this.currentCullFace &&
            (e === 1 ? t.cullFace(t.BACK) : e === 2 ? t.cullFace(t.FRONT) : t.cullFace(t.FRONT_AND_BACK))),
        (this.currentCullFace = e));
    }
    setLineWidth(e) {
      let { currentLineWidth: t, gl: n } = this;
      e !== t && (n.lineWidth(e), (this.currentLineWidth = e));
    }
    setMRTBlending(e, t, n) {
      let r = this.gl,
        i = this.backend.drawBuffersIndexedExt;
      if (!i) {
        Ot(
          `WebGPURenderer: Multiple Render Targets (MRT) blending configuration is not fully supported in compatibility mode. The material blending will be used for all render targets.`,
        );
        return;
      }
      for (let a = 0; a < e.length; a++) {
        let o = e[a],
          s = null;
        if (t !== null) {
          let e = t.getBlendMode(o.name);
          e.blending === 6 ? (s = n) : e.blending !== 0 && (s = e);
        } else s = n;
        s === null
          ? i.blendFuncSeparateiOES(a, r.ONE, r.ZERO, r.ONE, r.ZERO)
          : this._setMRTBlendingIndex(a, s);
      }
    }
    _setMRTBlendingIndex(e, t) {
      let { gl: n } = this,
        r = this.backend.drawBuffersIndexedExt,
        i = t.blending,
        a = t.blendSrc,
        o = t.blendDst,
        s = t.blendEquation,
        c = t.premultipliedAlpha;
      if (i === 5) {
        let n = t.blendSrcAlpha === null ? a : t.blendSrcAlpha,
          i = t.blendDstAlpha === null ? o : t.blendDstAlpha,
          c = t.blendEquationAlpha === null ? s : t.blendEquationAlpha;
        (r.blendEquationSeparateiOES(e, kN[s], kN[c]),
          r.blendFuncSeparateiOES(e, AN[a], AN[o], AN[n], AN[i]));
      } else if ((r.blendEquationSeparateiOES(e, n.FUNC_ADD, n.FUNC_ADD), c))
        switch (i) {
          case 1:
            r.blendFuncSeparateiOES(e, n.ONE, n.ONE_MINUS_SRC_ALPHA, n.ONE, n.ONE_MINUS_SRC_ALPHA);
            break;
          case 2:
            r.blendFuncSeparateiOES(e, n.ONE, n.ONE, n.ONE, n.ONE);
            break;
          case 3:
            r.blendFuncSeparateiOES(e, n.ZERO, n.ONE_MINUS_SRC_COLOR, n.ZERO, n.ONE);
            break;
          case 4:
            r.blendFuncSeparateiOES(e, n.DST_COLOR, n.ONE_MINUS_SRC_ALPHA, n.ZERO, n.ONE);
            break;
          default:
            r.blendFuncSeparateiOES(e, n.ONE, n.ONE_MINUS_SRC_ALPHA, n.ONE, n.ONE_MINUS_SRC_ALPHA);
        }
      else
        switch (i) {
          case 1:
            r.blendFuncSeparateiOES(e, n.SRC_ALPHA, n.ONE_MINUS_SRC_ALPHA, n.ONE, n.ONE_MINUS_SRC_ALPHA);
            break;
          case 2:
            r.blendFuncSeparateiOES(e, n.SRC_ALPHA, n.ONE, n.ONE, n.ONE);
            break;
          case 3:
            r.blendFuncSeparateiOES(e, n.ZERO, n.ONE_MINUS_SRC_COLOR, n.ZERO, n.ONE);
            break;
          case 4:
            r.blendFuncSeparateiOES(e, n.DST_COLOR, n.ONE_MINUS_SRC_ALPHA, n.ZERO, n.ONE);
            break;
          default:
            r.blendFuncSeparateiOES(e, n.SRC_ALPHA, n.ONE_MINUS_SRC_ALPHA, n.ONE, n.ONE_MINUS_SRC_ALPHA);
        }
    }
    setBlending(e, t, n, r, i, a, o, s, c, l) {
      let { gl: u } = this;
      if (e === 0) {
        this.currentBlendingEnabled === !0 && (this.disable(u.BLEND), (this.currentBlendingEnabled = !1));
        return;
      }
      if (
        (this.currentBlendingEnabled === !1 && (this.enable(u.BLEND), (this.currentBlendingEnabled = !0)),
        e !== 5)
      ) {
        if (e !== this.currentBlending || l !== this.currentPremultipledAlpha) {
          if (
            ((this.currentBlendEquation !== 100 || this.currentBlendEquationAlpha !== 100) &&
              (u.blendEquation(u.FUNC_ADD),
              (this.currentBlendEquation = 100),
              (this.currentBlendEquationAlpha = 100)),
            l)
          )
            switch (e) {
              case 1:
                u.blendFuncSeparate(u.ONE, u.ONE_MINUS_SRC_ALPHA, u.ONE, u.ONE_MINUS_SRC_ALPHA);
                break;
              case 2:
                u.blendFunc(u.ONE, u.ONE);
                break;
              case 3:
                u.blendFuncSeparate(u.ZERO, u.ONE_MINUS_SRC_COLOR, u.ZERO, u.ONE);
                break;
              case 4:
                u.blendFuncSeparate(u.DST_COLOR, u.ONE_MINUS_SRC_ALPHA, u.ZERO, u.ONE);
                break;
              default:
                Dt(`WebGLState: Invalid blending: `, e);
            }
          else
            switch (e) {
              case 1:
                u.blendFuncSeparate(u.SRC_ALPHA, u.ONE_MINUS_SRC_ALPHA, u.ONE, u.ONE_MINUS_SRC_ALPHA);
                break;
              case 2:
                u.blendFuncSeparate(u.SRC_ALPHA, u.ONE, u.ONE, u.ONE);
                break;
              case 3:
                Dt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);
                break;
              case 4:
                Dt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);
                break;
              default:
                Dt(`WebGLState: Invalid blending: `, e);
            }
          ((this.currentBlendSrc = null),
            (this.currentBlendDst = null),
            (this.currentBlendSrcAlpha = null),
            (this.currentBlendDstAlpha = null),
            (this.currentBlending = e),
            (this.currentPremultipledAlpha = l));
        }
        return;
      }
      ((i ||= t),
        (a ||= n),
        (o ||= r),
        (t !== this.currentBlendEquation || i !== this.currentBlendEquationAlpha) &&
          (u.blendEquationSeparate(kN[t], kN[i]),
          (this.currentBlendEquation = t),
          (this.currentBlendEquationAlpha = i)),
        (n !== this.currentBlendSrc ||
          r !== this.currentBlendDst ||
          a !== this.currentBlendSrcAlpha ||
          o !== this.currentBlendDstAlpha) &&
          (u.blendFuncSeparate(AN[n], AN[r], AN[a], AN[o]),
          (this.currentBlendSrc = n),
          (this.currentBlendDst = r),
          (this.currentBlendSrcAlpha = a),
          (this.currentBlendDstAlpha = o)),
        (s.equals(this.currentBlendColor) === !1 || c !== this.currentBlendAlpha) &&
          (u.blendColor(s.r, s.g, s.b, c), this.currentBlendColor.copy(s), (this.currentBlendAlpha = c)),
        (this.currentBlending = e),
        (this.currentPremultipledAlpha = !1));
    }
    setColorMask(e) {
      this.currentColorMask !== e && (this.gl.colorMask(e, e, e, e), (this.currentColorMask = e));
    }
    setDepthTest(e) {
      let { gl: t } = this;
      e ? this.enable(t.DEPTH_TEST) : this.disable(t.DEPTH_TEST);
    }
    setReversedDepth(e) {
      if (this.currentDepthReversed !== e) {
        let t = this.backend.extensions.get(`EXT_clip_control`);
        (e
          ? t.clipControlEXT(t.LOWER_LEFT_EXT, t.ZERO_TO_ONE_EXT)
          : t.clipControlEXT(t.LOWER_LEFT_EXT, t.NEGATIVE_ONE_TO_ONE_EXT),
          (this.currentDepthReversed = e));
      }
    }
    setDepthMask(e) {
      this.currentDepthMask !== e && (this.gl.depthMask(e), (this.currentDepthMask = e));
    }
    setDepthFunc(e) {
      if ((this.currentDepthReversed && (e = At[e]), this.currentDepthFunc !== e)) {
        let { gl: t } = this;
        switch (e) {
          case 0:
            t.depthFunc(t.NEVER);
            break;
          case 1:
            t.depthFunc(t.ALWAYS);
            break;
          case 2:
            t.depthFunc(t.LESS);
            break;
          case 3:
            t.depthFunc(t.LEQUAL);
            break;
          case 4:
            t.depthFunc(t.EQUAL);
            break;
          case 5:
            t.depthFunc(t.GEQUAL);
            break;
          case 6:
            t.depthFunc(t.GREATER);
            break;
          case 7:
            t.depthFunc(t.NOTEQUAL);
            break;
          default:
            t.depthFunc(t.LEQUAL);
        }
        this.currentDepthFunc = e;
      }
    }
    scissor(e, t, n, r) {
      let i = this._tempVec4.set(e, t, n, r);
      if (this.currentScissor.equals(i) === !1) {
        let { gl: e } = this;
        (e.scissor(i.x, i.y, i.z, i.w), this.currentScissor.copy(i));
      }
    }
    viewport(e, t, n, r) {
      let i = this._tempVec4.set(e, t, n, r);
      if (this.currentViewport.equals(i) === !1) {
        let { gl: e } = this;
        (e.viewport(i.x, i.y, i.z, i.w), this.currentViewport.copy(i));
      }
    }
    setScissorTest(e) {
      let t = this.gl;
      e ? this.enable(t.SCISSOR_TEST) : this.disable(t.SCISSOR_TEST);
    }
    setStencilTest(e) {
      let { gl: t } = this;
      e ? this.enable(t.STENCIL_TEST) : this.disable(t.STENCIL_TEST);
    }
    setStencilMask(e) {
      this.currentStencilMask !== e && (this.gl.stencilMask(e), (this.currentStencilMask = e));
    }
    setStencilFunc(e, t, n) {
      (this.currentStencilFunc !== e || this.currentStencilRef !== t || this.currentStencilFuncMask !== n) &&
        (this.gl.stencilFunc(e, t, n),
        (this.currentStencilFunc = e),
        (this.currentStencilRef = t),
        (this.currentStencilFuncMask = n));
    }
    setStencilOp(e, t, n) {
      (this.currentStencilFail !== e || this.currentStencilZFail !== t || this.currentStencilZPass !== n) &&
        (this.gl.stencilOp(e, t, n),
        (this.currentStencilFail = e),
        (this.currentStencilZFail = t),
        (this.currentStencilZPass = n));
    }
    setMaterial(e, t, n) {
      let { gl: r } = this;
      e.side === 2 ? this.disable(r.CULL_FACE) : this.enable(r.CULL_FACE);
      let i = e.side === 1;
      (t && (i = !i),
        this.setFlipSided(i),
        e.blending === 1 && e.transparent === !1
          ? this.setBlending(0)
          : this.setBlending(
              e.blending,
              e.blendEquation,
              e.blendSrc,
              e.blendDst,
              e.blendEquationAlpha,
              e.blendSrcAlpha,
              e.blendDstAlpha,
              e.blendColor,
              e.blendAlpha,
              e.premultipliedAlpha,
            ),
        this.setDepthFunc(e.depthFunc),
        this.setDepthTest(e.depthTest),
        this.setDepthMask(e.depthWrite),
        this.setColorMask(e.colorWrite));
      let a = e.stencilWrite;
      if (
        (this.setStencilTest(a),
        a &&
          (this.setStencilMask(e.stencilWriteMask),
          this.setStencilFunc(e.stencilFunc, e.stencilRef, e.stencilFuncMask),
          this.setStencilOp(e.stencilFail, e.stencilZFail, e.stencilZPass)),
        this.setPolygonOffset(e.polygonOffset, e.polygonOffsetFactor, e.polygonOffsetUnits),
        e.alphaToCoverage === !0 && this.backend.renderer.currentSamples > 0
          ? this.enable(r.SAMPLE_ALPHA_TO_COVERAGE)
          : this.disable(r.SAMPLE_ALPHA_TO_COVERAGE),
        this.currentClippingPlanes !== n)
      ) {
        let e = 12288;
        for (let t = 0; t < 8; t++) t < n ? this.enable(e + t) : this.disable(e + t);
        this.currentClippingPlanes = n;
      }
    }
    setPolygonOffset(e, t, n) {
      let { gl: r } = this;
      e
        ? (this.enable(r.POLYGON_OFFSET_FILL),
          (this.currentPolygonOffsetFactor !== t || this.currentPolygonOffsetUnits !== n) &&
            (r.polygonOffset(t, n),
            (this.currentPolygonOffsetFactor = t),
            (this.currentPolygonOffsetUnits = n)))
        : this.disable(r.POLYGON_OFFSET_FILL);
    }
    useProgram(e) {
      return this.currentProgram !== e && (this.gl.useProgram(e), (this.currentProgram = e), !0);
    }
    setVertexState(e, t = null) {
      let n = this.gl;
      return this.currentVAO !== e || this.currentIndex !== t
        ? (n.bindVertexArray(e),
          t !== null && n.bindBuffer(n.ELEMENT_ARRAY_BUFFER, t),
          (this.currentVAO = e),
          (this.currentIndex = t),
          !0)
        : !1;
    }
    resetVertexState() {
      let e = this.gl;
      (e.bindVertexArray(null),
        e.bindBuffer(e.ELEMENT_ARRAY_BUFFER, null),
        (this.currentVAO = null),
        (this.currentIndex = null));
    }
    bindFramebuffer(e, t) {
      let { gl: n, currentBoundFramebuffers: r } = this;
      return (
        r[e] !== t &&
        (n.bindFramebuffer(e, t),
        (r[e] = t),
        e === n.DRAW_FRAMEBUFFER && (r[n.FRAMEBUFFER] = t),
        e === n.FRAMEBUFFER && (r[n.DRAW_FRAMEBUFFER] = t),
        !0)
      );
    }
    drawBuffers(e, t) {
      let { gl: n } = this,
        r = [],
        i = !1;
      if (e.textures !== null) {
        ((r = this.currentDrawbuffers.get(t)), r === void 0 && ((r = []), this.currentDrawbuffers.set(t, r)));
        let a = e.textures;
        if (r.length !== a.length || r[0] !== n.COLOR_ATTACHMENT0) {
          for (let e = 0, t = a.length; e < t; e++) r[e] = n.COLOR_ATTACHMENT0 + e;
          ((r.length = a.length), (i = !0));
        }
      } else r[0] !== n.BACK && ((r[0] = n.BACK), (i = !0));
      i && n.drawBuffers(r);
    }
    activeTexture(e) {
      let { gl: t, currentTextureSlot: n, maxTextures: r } = this;
      (e === void 0 && (e = t.TEXTURE0 + r - 1),
        n !== e && (t.activeTexture(e), (this.currentTextureSlot = e)));
    }
    bindTexture(e, t, n) {
      let { gl: r, currentTextureSlot: i, currentBoundTextures: a, maxTextures: o } = this;
      n === void 0 && (n = i === null ? r.TEXTURE0 + o - 1 : i);
      let s = a[n];
      (s === void 0 && ((s = { type: void 0, texture: void 0 }), (a[n] = s)),
        (s.type !== e || s.texture !== t) &&
          (i !== n && (r.activeTexture(n), (this.currentTextureSlot = n)),
          r.bindTexture(e, t),
          (s.type = e),
          (s.texture = t)));
    }
    bindBufferBase(e, t, n) {
      let { gl: r } = this,
        i = `${e}-${t}`;
      return (
        this.currentBoundBufferBases[i] !== n &&
        (r.bindBufferBase(e, t, n), (this.currentBoundBufferBases[i] = n), !0)
      );
    }
    unbindTexture() {
      let { gl: e, currentTextureSlot: t, currentBoundTextures: n } = this,
        r = n[t];
      r !== void 0 &&
        r.type !== void 0 &&
        (e.bindTexture(r.type, null), (r.type = void 0), (r.texture = void 0));
    }
    getParameter(e) {
      let { gl: t, parameters: n } = this;
      return n[e] === void 0 ? t.getParameter(e) : n[e];
    }
    pixelStorei(e, t) {
      let { gl: n, parameters: r } = this;
      r[e] !== t && (n.pixelStorei(e, t), (r[e] = t));
    }
    reset() {
      let { gl: e } = this;
      (e.disable(e.BLEND),
        e.disable(e.CULL_FACE),
        e.disable(e.DEPTH_TEST),
        e.disable(e.POLYGON_OFFSET_FILL),
        e.disable(e.SCISSOR_TEST),
        e.disable(e.STENCIL_TEST),
        e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),
        e.blendEquation(e.FUNC_ADD),
        e.blendFunc(e.ONE, e.ZERO),
        e.blendFuncSeparate(e.ONE, e.ZERO, e.ONE, e.ZERO),
        e.blendColor(0, 0, 0, 0),
        e.colorMask(!0, !0, !0, !0),
        e.clearColor(0, 0, 0, 0),
        e.depthMask(!0),
        e.depthFunc(e.LESS),
        e.clearDepth(1),
        e.stencilMask(4294967295),
        e.stencilFunc(e.ALWAYS, 0, 4294967295),
        e.stencilOp(e.KEEP, e.KEEP, e.KEEP),
        e.clearStencil(0),
        e.cullFace(e.BACK),
        e.frontFace(e.CCW),
        e.polygonOffset(0, 0),
        e.activeTexture(e.TEXTURE0),
        e.bindFramebuffer(e.FRAMEBUFFER, null),
        e.bindFramebuffer(e.DRAW_FRAMEBUFFER, null),
        e.bindFramebuffer(e.READ_FRAMEBUFFER, null),
        e.useProgram(null),
        e.lineWidth(1),
        e.scissor(0, 0, e.canvas.width, e.canvas.height),
        e.viewport(0, 0, e.canvas.width, e.canvas.height),
        e.pixelStorei(e.PACK_ALIGNMENT, 4),
        e.pixelStorei(e.UNPACK_ALIGNMENT, 4),
        e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, !1),
        e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1),
        e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, e.BROWSER_DEFAULT_WEBGL),
        e.pixelStorei(e.PACK_ROW_LENGTH, 0),
        e.pixelStorei(e.PACK_SKIP_PIXELS, 0),
        e.pixelStorei(e.PACK_SKIP_ROWS, 0),
        e.pixelStorei(e.UNPACK_ROW_LENGTH, 0),
        e.pixelStorei(e.UNPACK_IMAGE_HEIGHT, 0),
        e.pixelStorei(e.UNPACK_SKIP_PIXELS, 0),
        e.pixelStorei(e.UNPACK_SKIP_ROWS, 0),
        e.pixelStorei(e.UNPACK_SKIP_IMAGES, 0),
        this.resetVertexState(),
        (this.enabled = {}),
        (this.parameters = {}),
        (this.currentFlipSided = null),
        (this.currentCullFace = null),
        (this.currentProgram = null),
        (this.currentBlendingEnabled = !1),
        (this.currentBlending = null),
        (this.currentBlendEquation = null),
        (this.currentBlendEquationAlpha = null),
        (this.currentBlendSrc = null),
        (this.currentBlendDst = null),
        (this.currentBlendSrcAlpha = null),
        (this.currentBlendDstAlpha = null),
        this.currentBlendColor.set(0, 0, 0),
        (this.currentBlendAlpha = 0),
        (this.currentPremultipledAlpha = null),
        (this.currentPolygonOffsetFactor = null),
        (this.currentPolygonOffsetUnits = null),
        (this.currentColorMask = null),
        (this.currentDepthFunc = null),
        (this.currentDepthMask = null),
        (this.currentStencilFunc = null),
        (this.currentStencilRef = null),
        (this.currentStencilFuncMask = null),
        (this.currentStencilFail = null),
        (this.currentStencilZFail = null),
        (this.currentStencilZPass = null),
        (this.currentStencilMask = null),
        (this.currentLineWidth = null),
        (this.currentClippingPlanes = 0),
        (this.currentBoundFramebuffers = {}),
        (this.currentDrawbuffers = new WeakMap()),
        (this.currentTextureSlot = null),
        (this.currentBoundTextures = {}),
        (this.currentBoundBufferBases = {}),
        this.currentScissor.set(0, 0, e.canvas.width, e.canvas.height),
        this.currentViewport.set(0, 0, e.canvas.width, e.canvas.height),
        (this.currentDepthReversed = !1),
        this.backend.renderer.reversedDepthBuffer === !0 && this.setReversedDepth(!0));
    }
  },
  MN = class {
    constructor(e) {
      ((this.backend = e), (this.gl = this.backend.gl), (this.extensions = e.extensions));
    }
    convert(e, t = ``) {
      let { gl: n, extensions: r } = this,
        i,
        a = hn.getTransfer(t);
      if (e === 1009) return n.UNSIGNED_BYTE;
      if (e === 1017) return n.UNSIGNED_SHORT_4_4_4_4;
      if (e === 1018) return n.UNSIGNED_SHORT_5_5_5_1;
      if (e === 35902) return n.UNSIGNED_INT_5_9_9_9_REV;
      if (e === 35899) return n.UNSIGNED_INT_10F_11F_11F_REV;
      if (e === 1010) return n.BYTE;
      if (e === 1011) return n.SHORT;
      if (e === 1012) return n.UNSIGNED_SHORT;
      if (e === 1013) return n.INT;
      if (e === 1014) return n.UNSIGNED_INT;
      if (e === 1015) return n.FLOAT;
      if (e === 1016) return n.HALF_FLOAT;
      if (e === 1021) return n.ALPHA;
      if (e === 1022) return n.RGB;
      if (e === 1023) return n.RGBA;
      if (e === 1026) return n.DEPTH_COMPONENT;
      if (e === 1027) return n.DEPTH_STENCIL;
      if (e === 1028) return n.RED;
      if (e === 1029) return n.RED_INTEGER;
      if (e === 1030) return n.RG;
      if (e === 1031) return n.RG_INTEGER;
      if (e === 1033) return n.RGBA_INTEGER;
      if (e === 33776 || e === 33777 || e === 33778 || e === 33779) {
        if (a === `srgb`) {
          if (((i = r.get(`WEBGL_compressed_texture_s3tc_srgb`)), i !== null)) {
            if (e === 33776) return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;
            if (e === 33777) return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
            if (e === 33778) return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
            if (e === 33779) return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
          } else return null;
        } else if (((i = r.get(`WEBGL_compressed_texture_s3tc`)), i !== null)) {
          if (e === 33776) return i.COMPRESSED_RGB_S3TC_DXT1_EXT;
          if (e === 33777) return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;
          if (e === 33778) return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;
          if (e === 33779) return i.COMPRESSED_RGBA_S3TC_DXT5_EXT;
        } else return null;
      }
      if (e === 35840 || e === 35841 || e === 35842 || e === 35843) {
        if (((i = r.get(`WEBGL_compressed_texture_pvrtc`)), i !== null)) {
          if (e === 35840) return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
          if (e === 35841) return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
          if (e === 35842) return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
          if (e === 35843) return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
        } else return null;
      }
      if (
        e === 36196 ||
        e === 37492 ||
        e === 37496 ||
        e === 37488 ||
        e === 37489 ||
        e === 37490 ||
        e === 37491
      ) {
        if (((i = r.get(`WEBGL_compressed_texture_etc`)), i !== null)) {
          if (e === 36196 || e === 37492)
            return a === `srgb` ? i.COMPRESSED_SRGB8_ETC2 : i.COMPRESSED_RGB8_ETC2;
          if (e === 37496)
            return a === `srgb` ? i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : i.COMPRESSED_RGBA8_ETC2_EAC;
          if (e === 37488) return i.COMPRESSED_R11_EAC;
          if (e === 37489) return i.COMPRESSED_SIGNED_R11_EAC;
          if (e === 37490) return i.COMPRESSED_RG11_EAC;
          if (e === 37491) return i.COMPRESSED_SIGNED_RG11_EAC;
        } else return null;
      }
      if (
        e === 37808 ||
        e === 37809 ||
        e === 37810 ||
        e === 37811 ||
        e === 37812 ||
        e === 37813 ||
        e === 37814 ||
        e === 37815 ||
        e === 37816 ||
        e === 37817 ||
        e === 37818 ||
        e === 37819 ||
        e === 37820 ||
        e === 37821
      ) {
        if (((i = r.get(`WEBGL_compressed_texture_astc`)), i !== null)) {
          if (e === 37808)
            return a === `srgb` ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : i.COMPRESSED_RGBA_ASTC_4x4_KHR;
          if (e === 37809)
            return a === `srgb` ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : i.COMPRESSED_RGBA_ASTC_5x4_KHR;
          if (e === 37810)
            return a === `srgb` ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : i.COMPRESSED_RGBA_ASTC_5x5_KHR;
          if (e === 37811)
            return a === `srgb` ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : i.COMPRESSED_RGBA_ASTC_6x5_KHR;
          if (e === 37812)
            return a === `srgb` ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : i.COMPRESSED_RGBA_ASTC_6x6_KHR;
          if (e === 37813)
            return a === `srgb` ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : i.COMPRESSED_RGBA_ASTC_8x5_KHR;
          if (e === 37814)
            return a === `srgb` ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : i.COMPRESSED_RGBA_ASTC_8x6_KHR;
          if (e === 37815)
            return a === `srgb` ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : i.COMPRESSED_RGBA_ASTC_8x8_KHR;
          if (e === 37816)
            return a === `srgb` ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : i.COMPRESSED_RGBA_ASTC_10x5_KHR;
          if (e === 37817)
            return a === `srgb` ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : i.COMPRESSED_RGBA_ASTC_10x6_KHR;
          if (e === 37818)
            return a === `srgb` ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : i.COMPRESSED_RGBA_ASTC_10x8_KHR;
          if (e === 37819)
            return a === `srgb` ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : i.COMPRESSED_RGBA_ASTC_10x10_KHR;
          if (e === 37820)
            return a === `srgb` ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : i.COMPRESSED_RGBA_ASTC_12x10_KHR;
          if (e === 37821)
            return a === `srgb` ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : i.COMPRESSED_RGBA_ASTC_12x12_KHR;
        } else return null;
      }
      if (e === 36492 || e === 36494 || e === 36495) {
        if (((i = r.get(`EXT_texture_compression_bptc`)), i !== null)) {
          if (e === 36492)
            return a === `srgb` ? i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : i.COMPRESSED_RGBA_BPTC_UNORM_EXT;
          if (e === 36494) return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
          if (e === 36495) return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
        } else return null;
      }
      if (e === 36283 || e === 36284 || e === 36285 || e === 36286) {
        if (((i = r.get(`EXT_texture_compression_rgtc`)), i !== null)) {
          if (e === 36283) return i.COMPRESSED_RED_RGTC1_EXT;
          if (e === 36284) return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;
          if (e === 36285) return i.COMPRESSED_RED_GREEN_RGTC2_EXT;
          if (e === 36286) return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
        } else return null;
      }
      return e === 1020 ? n.UNSIGNED_INT_24_8 : n[e] === void 0 ? null : n[e];
    }
    _clientWaitAsync() {
      let { gl: e } = this,
        t = e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE, 0);
      return (
        e.flush(),
        new Promise((n, r) => {
          function i() {
            let a = e.clientWaitSync(t, e.SYNC_FLUSH_COMMANDS_BIT, 0);
            if (a === e.WAIT_FAILED) {
              (e.deleteSync(t), r());
              return;
            }
            if (a === e.TIMEOUT_EXPIRED) {
              requestAnimationFrame(i);
              return;
            }
            (e.deleteSync(t), n());
          }
          i();
        })
      );
    }
  },
  NN = !1,
  PN,
  FN,
  IN,
  LN = class {
    constructor(e) {
      ((this.backend = e),
        (this.gl = e.gl),
        (this.extensions = e.extensions),
        (this.defaultTextures = {}),
        (this._srcFramebuffer = null),
        (this._dstFramebuffer = null),
        NN === !1 && (this._init(), (NN = !0)));
    }
    _init() {
      let e = this.gl;
      ((PN = { [o]: e.REPEAT, [s]: e.CLAMP_TO_EDGE, [c]: e.MIRRORED_REPEAT }),
        (FN = {
          [l]: e.NEAREST,
          [u]: e.NEAREST_MIPMAP_NEAREST,
          [d]: e.NEAREST_MIPMAP_LINEAR,
          [f]: e.LINEAR,
          [p]: e.LINEAR_MIPMAP_NEAREST,
          [m]: e.LINEAR_MIPMAP_LINEAR,
        }),
        (IN = {
          512: e.NEVER,
          519: e.ALWAYS,
          513: e.LESS,
          515: e.LEQUAL,
          514: e.EQUAL,
          518: e.GEQUAL,
          516: e.GREATER,
          517: e.NOTEQUAL,
        }));
    }
    getGLTextureType(e) {
      let { gl: t } = this,
        n;
      return (
        (n =
          e.isCubeTexture === !0
            ? t.TEXTURE_CUBE_MAP
            : e.isArrayTexture === !0 || e.isDataArrayTexture === !0 || e.isCompressedArrayTexture === !0
              ? t.TEXTURE_2D_ARRAY
              : e.isData3DTexture === !0
                ? t.TEXTURE_3D
                : t.TEXTURE_2D),
        n
      );
    }
    getInternalFormat(e, t, n, r, i, a = !1) {
      let { gl: o, extensions: s } = this;
      if (e !== null) {
        if (o[e] !== void 0) return o[e];
        Et(`WebGLBackend: Attempt to use non-existing WebGL internal format '` + e + `'`);
      }
      let c = null;
      r &&
        ((c = s.get(`EXT_texture_norm16`)),
        c || Et(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));
      let l = t;
      if (
        (t === o.RED &&
          (n === o.FLOAT && (l = o.R32F),
          n === o.HALF_FLOAT && (l = o.R16F),
          n === o.UNSIGNED_BYTE && (l = o.R8),
          n === o.BYTE && (l = o.R8_SNORM),
          n === o.UNSIGNED_SHORT && c && (l = c.R16_EXT),
          n === o.SHORT && c && (l = c.R16_SNORM_EXT)),
        t === o.RED_INTEGER &&
          (n === o.UNSIGNED_BYTE && (l = o.R8UI),
          n === o.UNSIGNED_SHORT && (l = o.R16UI),
          n === o.UNSIGNED_INT && (l = o.R32UI),
          n === o.BYTE && (l = o.R8I),
          n === o.SHORT && (l = o.R16I),
          n === o.INT && (l = o.R32I)),
        t === o.RG &&
          (n === o.FLOAT && (l = o.RG32F),
          n === o.HALF_FLOAT && (l = o.RG16F),
          n === o.UNSIGNED_BYTE && (l = o.RG8),
          n === o.BYTE && (l = o.RG8_SNORM),
          n === o.UNSIGNED_SHORT && c && (l = c.RG16_EXT),
          n === o.SHORT && c && (l = c.RG16_SNORM_EXT)),
        t === o.RG_INTEGER &&
          (n === o.UNSIGNED_BYTE && (l = o.RG8UI),
          n === o.UNSIGNED_SHORT && (l = o.RG16UI),
          n === o.UNSIGNED_INT && (l = o.RG32UI),
          n === o.BYTE && (l = o.RG8I),
          n === o.SHORT && (l = o.RG16I),
          n === o.INT && (l = o.RG32I)),
        t === o.RGB)
      ) {
        let e = a ? rt : hn.getTransfer(i);
        (n === o.FLOAT && (l = o.RGB32F),
          n === o.HALF_FLOAT && (l = o.RGB16F),
          n === o.UNSIGNED_BYTE && (l = e === `srgb` ? o.SRGB8 : o.RGB8),
          n === o.BYTE && (l = o.RGB8_SNORM),
          n === o.UNSIGNED_SHORT && c && (l = c.RGB16_EXT),
          n === o.SHORT && c && (l = c.RGB16_SNORM_EXT),
          n === o.UNSIGNED_SHORT_5_6_5 && (l = o.RGB565),
          n === o.UNSIGNED_SHORT_5_5_5_1 && (l = o.RGB5_A1),
          n === o.UNSIGNED_SHORT_4_4_4_4 && (l = o.RGB4),
          n === o.UNSIGNED_INT_5_9_9_9_REV && (l = o.RGB9_E5),
          n === o.UNSIGNED_INT_10F_11F_11F_REV && (l = o.R11F_G11F_B10F));
      }
      if (
        (t === o.RGB_INTEGER &&
          (n === o.UNSIGNED_BYTE && (l = o.RGB8UI),
          n === o.UNSIGNED_SHORT && (l = o.RGB16UI),
          n === o.UNSIGNED_INT && (l = o.RGB32UI),
          n === o.BYTE && (l = o.RGB8I),
          n === o.SHORT && (l = o.RGB16I),
          n === o.INT && (l = o.RGB32I)),
        t === o.RGBA)
      ) {
        let e = a ? rt : hn.getTransfer(i);
        (n === o.FLOAT && (l = o.RGBA32F),
          n === o.HALF_FLOAT && (l = o.RGBA16F),
          n === o.UNSIGNED_BYTE && (l = e === `srgb` ? o.SRGB8_ALPHA8 : o.RGBA8),
          n === o.BYTE && (l = o.RGBA8_SNORM),
          n === o.UNSIGNED_SHORT && c && (l = c.RGBA16_EXT),
          n === o.SHORT && c && (l = c.RGBA16_SNORM_EXT),
          n === o.UNSIGNED_SHORT_4_4_4_4 && (l = o.RGBA4),
          n === o.UNSIGNED_SHORT_5_5_5_1 && (l = o.RGB5_A1));
      }
      return (
        t === o.RGBA_INTEGER &&
          (n === o.UNSIGNED_BYTE && (l = o.RGBA8UI),
          n === o.UNSIGNED_SHORT && (l = o.RGBA16UI),
          n === o.UNSIGNED_INT && (l = o.RGBA32UI),
          n === o.BYTE && (l = o.RGBA8I),
          n === o.SHORT && (l = o.RGBA16I),
          n === o.INT && (l = o.RGBA32I)),
        t === o.DEPTH_COMPONENT &&
          (n === o.UNSIGNED_SHORT && (l = o.DEPTH_COMPONENT16),
          n === o.UNSIGNED_INT && (l = o.DEPTH_COMPONENT24),
          n === o.FLOAT && (l = o.DEPTH_COMPONENT32F)),
        t === o.DEPTH_STENCIL && n === o.UNSIGNED_INT_24_8 && (l = o.DEPTH24_STENCIL8),
        (l === o.R16F ||
          l === o.R32F ||
          l === o.RG16F ||
          l === o.RG32F ||
          l === o.RGBA16F ||
          l === o.RGBA32F) &&
          s.get(`EXT_color_buffer_float`),
        l
      );
    }
    setTextureParameters(e, t) {
      let { gl: n, extensions: r, backend: i } = this,
        { state: a } = this.backend,
        o = hn.getPrimaries(hn.workingColorSpace),
        s = t.colorSpace === `` ? null : hn.getPrimaries(t.colorSpace),
        c = t.colorSpace === `` || o === s ? n.NONE : n.BROWSER_DEFAULT_WEBGL;
      (a.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, t.flipY),
        a.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL, t.premultiplyAlpha),
        a.pixelStorei(n.UNPACK_ALIGNMENT, t.unpackAlignment),
        a.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL, c),
        n.texParameteri(e, n.TEXTURE_WRAP_S, PN[t.wrapS]),
        n.texParameteri(e, n.TEXTURE_WRAP_T, PN[t.wrapT]),
        (e === n.TEXTURE_3D || e === n.TEXTURE_2D_ARRAY) &&
          (t.isArrayTexture || n.texParameteri(e, n.TEXTURE_WRAP_R, PN[t.wrapR])),
        n.texParameteri(e, n.TEXTURE_MAG_FILTER, FN[t.magFilter]));
      let l = t.mipmaps !== void 0 && t.mipmaps.length > 0,
        u = t.minFilter === 1006 && l ? m : t.minFilter;
      if (
        (n.texParameteri(e, n.TEXTURE_MIN_FILTER, FN[u]),
        t.compareFunction &&
          (n.texParameteri(e, n.TEXTURE_COMPARE_MODE, n.COMPARE_REF_TO_TEXTURE),
          n.texParameteri(e, n.TEXTURE_COMPARE_FUNC, IN[t.compareFunction])),
        r.has(`EXT_texture_filter_anisotropic`) === !0)
      ) {
        if (
          t.magFilter === 1003 ||
          (t.minFilter !== 1005 && t.minFilter !== 1008) ||
          (t.type === 1015 && r.has(`OES_texture_float_linear`) === !1)
        )
          return;
        if (t.anisotropy > 1) {
          let a = r.get(`EXT_texture_filter_anisotropic`);
          n.texParameterf(
            e,
            a.TEXTURE_MAX_ANISOTROPY_EXT,
            Math.min(t.anisotropy, i.capabilities.getMaxAnisotropy()),
          );
        }
      }
    }
    createDefaultTexture(e) {
      let { gl: t, backend: n, defaultTextures: r } = this,
        i = this.getGLTextureType(e),
        a = r[i];
      (a === void 0 &&
        ((a = t.createTexture()),
        n.state.bindTexture(i, a),
        t.texParameteri(i, t.TEXTURE_MIN_FILTER, t.NEAREST),
        t.texParameteri(i, t.TEXTURE_MAG_FILTER, t.NEAREST),
        (r[i] = a)),
        n.set(e, { textureGPU: a, glTextureType: i }));
    }
    createTexture(e, t) {
      let { gl: n, backend: r } = this,
        i,
        a,
        o,
        s,
        c;
      if (e.isExternalTexture === !0) ((i = e.sourceTexture), (a = this.getGLTextureType(e)));
      else {
        let { levels: l, width: u, height: d, depth: f } = t;
        ((o = r.utils.convert(e.format, e.colorSpace)),
          (s = r.utils.convert(e.type)),
          (c = this.getInternalFormat(e.internalFormat, o, s, e.normalized, e.colorSpace, e.isVideoTexture)),
          (i = n.createTexture()),
          (a = this.getGLTextureType(e)),
          r.state.bindTexture(a, i),
          this.setTextureParameters(a, e),
          e.isArrayTexture || e.isDataArrayTexture || e.isCompressedArrayTexture
            ? n.texStorage3D(n.TEXTURE_2D_ARRAY, l, c, u, d, f)
            : e.isData3DTexture
              ? n.texStorage3D(n.TEXTURE_3D, l, c, u, d, f)
              : e.isVideoTexture || n.texStorage2D(a, l, c, u, d));
      }
      r.set(e, { textureGPU: i, glTextureType: a, glFormat: o, glType: s, glInternalFormat: c });
    }
    copyBufferToTexture(e, t) {
      let { gl: n, backend: r } = this,
        { state: i } = r,
        { textureGPU: a, glTextureType: o, glFormat: s, glType: c } = r.get(t),
        { width: l, height: u } = t.source.data;
      (n.bindBuffer(n.PIXEL_UNPACK_BUFFER, e),
        r.state.bindTexture(o, a),
        i.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, !1),
        i.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1),
        n.texSubImage2D(o, 0, 0, 0, l, u, s, c, 0),
        n.bindBuffer(n.PIXEL_UNPACK_BUFFER, null),
        r.state.unbindTexture());
    }
    updateTexture(e, t) {
      let { gl: n } = this,
        { width: r, height: i } = t,
        {
          textureGPU: a,
          glTextureType: o,
          glFormat: s,
          glType: c,
          glInternalFormat: l,
        } = this.backend.get(e);
      if (!(e.isRenderTargetTexture || a === void 0)) {
        if ((this.backend.state.bindTexture(o, a), this.setTextureParameters(o, e), e.isCompressedTexture)) {
          let r = e.mipmaps,
            i = t.image;
          for (let t = 0; t < r.length; t++) {
            let a = r[t];
            if (e.isCompressedArrayTexture) {
              if (e.format !== n.RGBA) {
                if (s !== null) {
                  if (e.layerUpdates.size > 0) {
                    let r = bc(a.width, a.height, e.format, e.type);
                    for (let i of e.layerUpdates) {
                      let e = a.data.subarray(
                        (i * r) / a.data.BYTES_PER_ELEMENT,
                        ((i + 1) * r) / a.data.BYTES_PER_ELEMENT,
                      );
                      n.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY, t, 0, 0, i, a.width, a.height, 1, s, e);
                    }
                  } else
                    n.compressedTexSubImage3D(
                      n.TEXTURE_2D_ARRAY,
                      t,
                      0,
                      0,
                      0,
                      a.width,
                      a.height,
                      i.depth,
                      s,
                      a.data,
                    );
                } else
                  Et(
                    `WebGLBackend: Attempt to load unsupported compressed texture format in .uploadTexture()`,
                  );
              } else
                n.texSubImage3D(n.TEXTURE_2D_ARRAY, t, 0, 0, 0, a.width, a.height, i.depth, s, c, a.data);
            } else
              s === null
                ? Et(`WebGLBackend: Unsupported compressed texture format`)
                : n.compressedTexSubImage2D(n.TEXTURE_2D, t, 0, 0, a.width, a.height, s, a.data);
          }
          e.isCompressedArrayTexture && e.layerUpdates.size > 0 && e.clearLayerUpdates();
        } else if (e.isCubeTexture) {
          let a = t.images,
            o = e.mipmaps;
          for (let e = 0; e < 6; e++) {
            let t = RN(a[e]);
            n.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + e, 0, 0, 0, r, i, s, c, t);
            for (let t = 0; t < o.length; t++) {
              let r = o[t],
                i = RN(r.images[e]);
              n.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + e, t + 1, 0, 0, i.width, i.height, s, c, i);
            }
          }
        } else if (e.isDataArrayTexture || e.isArrayTexture) {
          let r = t.image;
          if (e.layerUpdates.size > 0) {
            let t = bc(r.width, r.height, e.format, e.type);
            for (let i of e.layerUpdates) {
              let e = r.data.subarray(
                (i * t) / r.data.BYTES_PER_ELEMENT,
                ((i + 1) * t) / r.data.BYTES_PER_ELEMENT,
              );
              n.texSubImage3D(n.TEXTURE_2D_ARRAY, 0, 0, 0, i, r.width, r.height, 1, s, c, e);
            }
            e.clearLayerUpdates();
          } else n.texSubImage3D(n.TEXTURE_2D_ARRAY, 0, 0, 0, 0, r.width, r.height, r.depth, s, c, r.data);
        } else if (e.isData3DTexture) {
          let e = t.image;
          n.texSubImage3D(n.TEXTURE_3D, 0, 0, 0, 0, e.width, e.height, e.depth, s, c, e.data);
        } else if (e.isVideoTexture) (e.update(), n.texImage2D(o, 0, l, s, c, t.image));
        else if (e.isHTMLTexture)
          typeof n.texElementImage2D == `function` &&
            (n.texElementImage2D.length === 3
              ? n.texElementImage2D(n.TEXTURE_2D, n.RGBA8, t.image)
              : n.texElementImage2D(n.TEXTURE_2D, 0, n.RGBA, n.RGBA, n.UNSIGNED_BYTE, t.image));
        else {
          let a = e.mipmaps;
          if (a.length > 0)
            for (let e = 0, t = a.length; e < t; e++) {
              let t = a[e],
                r = RN(t);
              n.texSubImage2D(o, e, 0, 0, t.width, t.height, s, c, r);
            }
          else {
            let e = RN(t.image);
            n.texSubImage2D(o, 0, 0, 0, r, i, s, c, e);
          }
        }
      }
    }
    generateMipmaps(e) {
      let { gl: t, backend: n } = this,
        { textureGPU: r, glTextureType: i } = n.get(e);
      (n.state.bindTexture(i, r), t.generateMipmap(i));
    }
    deallocateRenderBuffers(e) {
      let { gl: t, backend: n } = this;
      if (e) {
        let r = n.get(e);
        if (((r.renderBufferStorageSetup = void 0), r.framebuffers)) {
          for (let e in r.framebuffers) t.deleteFramebuffer(r.framebuffers[e]);
          delete r.framebuffers;
        }
        if (
          (r.depthRenderbuffer && (t.deleteRenderbuffer(r.depthRenderbuffer), delete r.depthRenderbuffer),
          r.stencilRenderbuffer &&
            (t.deleteRenderbuffer(r.stencilRenderbuffer), delete r.stencilRenderbuffer),
          r.msaaFrameBuffer && (t.deleteFramebuffer(r.msaaFrameBuffer), delete r.msaaFrameBuffer),
          r.msaaRenderbuffers)
        ) {
          for (let e = 0; e < r.msaaRenderbuffers.length; e++) t.deleteRenderbuffer(r.msaaRenderbuffers[e]);
          delete r.msaaRenderbuffers;
        }
      }
    }
    destroyTexture(e, t = !1) {
      let { gl: n, backend: r } = this,
        { textureGPU: i, renderTarget: a } = r.get(e);
      (this.deallocateRenderBuffers(a),
        t === !1 && e.isExternalTexture !== !0 && n.deleteTexture(i),
        r.delete(e));
    }
    copyTextureToTexture(e, t, n = null, r = null, i = 0, a = 0) {
      let { gl: o, backend: s } = this,
        { state: c } = this.backend,
        { textureGPU: l, glTextureType: u, glType: d, glFormat: f } = s.get(t);
      c.bindTexture(u, l);
      let p,
        m,
        h,
        g,
        _,
        v,
        y,
        b,
        x,
        S = e.isCompressedTexture ? e.mipmaps[a] : e.image;
      if (n !== null)
        ((p = n.max.x - n.min.x),
          (m = n.max.y - n.min.y),
          (h = n.isBox3 ? n.max.z - n.min.z : 1),
          (g = n.min.x),
          (_ = n.min.y),
          (v = n.isBox3 ? n.min.z : 0));
      else {
        let t = 2 ** -i;
        ((p = Math.floor(S.width * t)),
          (m = Math.floor(S.height * t)),
          (h =
            e.isDataArrayTexture || e.isArrayTexture
              ? S.depth
              : e.isData3DTexture
                ? Math.floor(S.depth * t)
                : 1),
          (g = 0),
          (_ = 0),
          (v = 0));
      }
      (r === null ? ((y = 0), (b = 0), (x = 0)) : ((y = r.x), (b = r.y), (x = r.z)),
        c.pixelStorei(o.UNPACK_FLIP_Y_WEBGL, t.flipY),
        c.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL, t.premultiplyAlpha),
        c.pixelStorei(o.UNPACK_ALIGNMENT, t.unpackAlignment));
      let C = c.getParameter(o.UNPACK_ROW_LENGTH),
        w = c.getParameter(o.UNPACK_IMAGE_HEIGHT),
        T = c.getParameter(o.UNPACK_SKIP_PIXELS),
        E = c.getParameter(o.UNPACK_SKIP_ROWS),
        D = c.getParameter(o.UNPACK_SKIP_IMAGES);
      (c.pixelStorei(o.UNPACK_ROW_LENGTH, S.width),
        c.pixelStorei(o.UNPACK_IMAGE_HEIGHT, S.height),
        c.pixelStorei(o.UNPACK_SKIP_PIXELS, g),
        c.pixelStorei(o.UNPACK_SKIP_ROWS, _),
        c.pixelStorei(o.UNPACK_SKIP_IMAGES, v));
      let O = e.isDataArrayTexture || e.isData3DTexture || t.isArrayTexture,
        k = t.isDataArrayTexture || t.isData3DTexture || t.isArrayTexture;
      if (e.isDepthTexture) {
        let n = s.get(e),
          r = s.get(t),
          u = s.get(n.renderTarget),
          d = s.get(r.renderTarget),
          f = u.framebuffers[n.cacheKey],
          S = d.framebuffers[r.cacheKey],
          C = c.currentBoundFramebuffers[o.READ_FRAMEBUFFER] ?? null,
          w = c.currentBoundFramebuffers[o.DRAW_FRAMEBUFFER] ?? null;
        (c.bindFramebuffer(o.READ_FRAMEBUFFER, f), c.bindFramebuffer(o.DRAW_FRAMEBUFFER, S));
        for (let e = 0; e < h; e++)
          (O &&
            (o.framebufferTextureLayer(o.READ_FRAMEBUFFER, o.COLOR_ATTACHMENT0, n.textureGPU, i, v + e),
            o.framebufferTextureLayer(o.DRAW_FRAMEBUFFER, o.COLOR_ATTACHMENT0, l, a, x + e)),
            o.blitFramebuffer(g, _, p, m, y, b, p, m, o.DEPTH_BUFFER_BIT, o.NEAREST));
        (c.bindFramebuffer(o.READ_FRAMEBUFFER, C), c.bindFramebuffer(o.DRAW_FRAMEBUFFER, w));
      } else if (i !== 0 || e.isRenderTargetTexture || s.has(e)) {
        let t = s.get(e);
        (this._srcFramebuffer === null && (this._srcFramebuffer = o.createFramebuffer()),
          this._dstFramebuffer === null && (this._dstFramebuffer = o.createFramebuffer()));
        let n = c.currentBoundFramebuffers[o.READ_FRAMEBUFFER] ?? null,
          r = c.currentBoundFramebuffers[o.DRAW_FRAMEBUFFER] ?? null;
        (c.bindFramebuffer(o.READ_FRAMEBUFFER, this._srcFramebuffer),
          c.bindFramebuffer(o.DRAW_FRAMEBUFFER, this._dstFramebuffer));
        for (let e = 0; e < h; e++)
          (O
            ? o.framebufferTextureLayer(o.READ_FRAMEBUFFER, o.COLOR_ATTACHMENT0, t.textureGPU, i, v + e)
            : o.framebufferTexture2D(o.READ_FRAMEBUFFER, o.COLOR_ATTACHMENT0, o.TEXTURE_2D, t.textureGPU, i),
            k
              ? o.framebufferTextureLayer(o.DRAW_FRAMEBUFFER, o.COLOR_ATTACHMENT0, l, a, x + e)
              : o.framebufferTexture2D(o.DRAW_FRAMEBUFFER, o.COLOR_ATTACHMENT0, o.TEXTURE_2D, l, a),
            i === 0
              ? k
                ? o.copyTexSubImage3D(u, a, y, b, x + e, g, _, p, m)
                : o.copyTexSubImage2D(u, a, y, b, g, _, p, m)
              : o.blitFramebuffer(g, _, p, m, y, b, p, m, o.COLOR_BUFFER_BIT, o.NEAREST));
        (c.bindFramebuffer(o.READ_FRAMEBUFFER, n), c.bindFramebuffer(o.DRAW_FRAMEBUFFER, r));
      } else
        k
          ? e.isDataTexture || e.isData3DTexture
            ? o.texSubImage3D(u, a, y, b, x, p, m, h, f, d, S.data)
            : t.isCompressedArrayTexture
              ? o.compressedTexSubImage3D(u, a, y, b, x, p, m, h, f, S.data)
              : o.texSubImage3D(u, a, y, b, x, p, m, h, f, d, S)
          : e.isDataTexture
            ? o.texSubImage2D(o.TEXTURE_2D, a, y, b, p, m, f, d, S.data)
            : e.isCompressedTexture
              ? o.compressedTexSubImage2D(o.TEXTURE_2D, a, y, b, S.width, S.height, f, S.data)
              : o.texSubImage2D(o.TEXTURE_2D, a, y, b, p, m, f, d, S);
      (c.pixelStorei(o.UNPACK_ROW_LENGTH, C),
        c.pixelStorei(o.UNPACK_IMAGE_HEIGHT, w),
        c.pixelStorei(o.UNPACK_SKIP_PIXELS, T),
        c.pixelStorei(o.UNPACK_SKIP_ROWS, E),
        c.pixelStorei(o.UNPACK_SKIP_IMAGES, D),
        a === 0 && t.generateMipmaps && o.generateMipmap(u),
        c.unbindTexture());
    }
    copyFramebufferToTexture(e, t, n) {
      let { gl: r } = this,
        { state: i } = this.backend,
        { textureGPU: a } = this.backend.get(e),
        { x: o, y: s, z: c, w: l } = n,
        u = e.isDepthTexture === !0 || (t.renderTarget && t.renderTarget.samples > 0),
        d = t.renderTarget ? t.renderTarget.height : this.backend.getDrawingBufferSize().y;
      if (u) {
        let n = o !== 0 || s !== 0,
          u,
          f;
        if (
          (e.isDepthTexture === !0
            ? ((u = r.DEPTH_BUFFER_BIT), (f = r.DEPTH_ATTACHMENT), t.stencil && (u |= r.STENCIL_BUFFER_BIT))
            : ((u = r.COLOR_BUFFER_BIT), (f = r.COLOR_ATTACHMENT0)),
          n)
        ) {
          let e = this.backend.get(t.renderTarget),
            n = e.framebuffers[t.getCacheKey()],
            f = e.msaaFrameBuffer;
          (i.bindFramebuffer(r.DRAW_FRAMEBUFFER, n), i.bindFramebuffer(r.READ_FRAMEBUFFER, f));
          let p = d - s - l;
          (r.blitFramebuffer(o, p, o + c, p + l, o, p, o + c, p + l, u, r.NEAREST),
            i.bindFramebuffer(r.READ_FRAMEBUFFER, n),
            i.bindTexture(r.TEXTURE_2D, a),
            r.copyTexSubImage2D(r.TEXTURE_2D, 0, 0, 0, o, p, c, l),
            i.unbindTexture());
        } else {
          let e = r.createFramebuffer();
          (i.bindFramebuffer(r.DRAW_FRAMEBUFFER, e),
            r.framebufferTexture2D(r.DRAW_FRAMEBUFFER, f, r.TEXTURE_2D, a, 0),
            r.blitFramebuffer(0, 0, c, l, 0, 0, c, l, u, r.NEAREST),
            r.deleteFramebuffer(e));
        }
      } else
        (i.bindTexture(r.TEXTURE_2D, a),
          r.copyTexSubImage2D(r.TEXTURE_2D, 0, 0, 0, o, d - l - s, c, l),
          i.unbindTexture());
      (e.generateMipmaps && this.generateMipmaps(e), this.backend._setFramebuffer(t));
    }
    setupRenderBufferStorage(e, t, n, r = !1) {
      let { gl: i } = this,
        a = t.renderTarget,
        { depthTexture: o, depthBuffer: s, stencilBuffer: c, width: l, height: u } = a;
      if ((i.bindRenderbuffer(i.RENDERBUFFER, e), s && !c)) {
        let t = i.DEPTH_COMPONENT24;
        (r === !0
          ? this.extensions
              .get(`WEBGL_multisampled_render_to_texture`)
              .renderbufferStorageMultisampleEXT(i.RENDERBUFFER, a.samples, t, l, u)
          : n > 0
            ? (o && o.isDepthTexture && o.type === i.FLOAT && (t = i.DEPTH_COMPONENT32F),
              i.renderbufferStorageMultisample(i.RENDERBUFFER, n, t, l, u))
            : i.renderbufferStorage(i.RENDERBUFFER, t, l, u),
          i.framebufferRenderbuffer(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.RENDERBUFFER, e));
      } else
        s &&
          c &&
          (n > 0
            ? i.renderbufferStorageMultisample(i.RENDERBUFFER, n, i.DEPTH24_STENCIL8, l, u)
            : i.renderbufferStorage(i.RENDERBUFFER, i.DEPTH_STENCIL, l, u),
          i.framebufferRenderbuffer(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.RENDERBUFFER, e));
      i.bindRenderbuffer(i.RENDERBUFFER, null);
    }
    async copyTextureToBuffer(e, t, n, r, i, a) {
      let { backend: o, gl: s } = this,
        { textureGPU: c, glFormat: l, glType: u } = this.backend.get(e),
        d = s.createFramebuffer();
      if (
        (o.state.bindFramebuffer(s.READ_FRAMEBUFFER, d),
        e.isData3DTexture || e.isDataArrayTexture || e.isArrayTexture)
      )
        s.framebufferTextureLayer(s.READ_FRAMEBUFFER, s.COLOR_ATTACHMENT0, c, 0, a);
      else {
        let t = e.isCubeTexture ? s.TEXTURE_CUBE_MAP_POSITIVE_X + a : s.TEXTURE_2D;
        s.framebufferTexture2D(s.READ_FRAMEBUFFER, s.COLOR_ATTACHMENT0, t, c, 0);
      }
      let f = this._getTypedArrayType(u),
        p = this._getBytesPerTexel(u, l),
        m = r * i * p,
        h = s.createBuffer();
      (s.bindBuffer(s.PIXEL_PACK_BUFFER, h),
        s.bufferData(s.PIXEL_PACK_BUFFER, m, s.STREAM_READ),
        s.readPixels(t, n, r, i, l, u, 0),
        s.bindBuffer(s.PIXEL_PACK_BUFFER, null),
        await o.utils._clientWaitAsync());
      let g = new f(m / f.BYTES_PER_ELEMENT);
      return (
        s.bindBuffer(s.PIXEL_PACK_BUFFER, h),
        s.getBufferSubData(s.PIXEL_PACK_BUFFER, 0, g),
        s.bindBuffer(s.PIXEL_PACK_BUFFER, null),
        o.state.bindFramebuffer(s.READ_FRAMEBUFFER, null),
        s.deleteBuffer(h),
        s.deleteFramebuffer(d),
        g
      );
    }
    _getTypedArrayType(e) {
      let { gl: t } = this;
      if (e === t.UNSIGNED_BYTE) return Uint8Array;
      if (
        e === t.UNSIGNED_SHORT_4_4_4_4 ||
        e === t.UNSIGNED_SHORT_5_5_5_1 ||
        e === t.UNSIGNED_SHORT_5_6_5 ||
        e === t.UNSIGNED_SHORT
      )
        return Uint16Array;
      if (e === t.UNSIGNED_INT) return Uint32Array;
      if (e === t.HALF_FLOAT) return Uint16Array;
      if (e === t.FLOAT) return Float32Array;
      throw Error(`THREE.WebGLTextureUtils: Unsupported WebGL type: ${e}`);
    }
    _getBytesPerTexel(e, t) {
      let { gl: n } = this,
        r = 0;
      if (
        (e === n.UNSIGNED_BYTE && (r = 1),
        (e === n.UNSIGNED_SHORT_4_4_4_4 ||
          e === n.UNSIGNED_SHORT_5_5_5_1 ||
          e === n.UNSIGNED_SHORT_5_6_5 ||
          e === n.UNSIGNED_SHORT ||
          e === n.HALF_FLOAT) &&
          (r = 2),
        (e === n.UNSIGNED_INT || e === n.FLOAT) && (r = 4),
        t === n.RGBA)
      )
        return r * 4;
      if (t === n.RGB) return r * 3;
      if (t === n.ALPHA) return r;
    }
    dispose() {
      let { gl: e } = this;
      (this._srcFramebuffer !== null && e.deleteFramebuffer(this._srcFramebuffer),
        this._dstFramebuffer !== null && e.deleteFramebuffer(this._dstFramebuffer));
    }
  };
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
function CP(e, t) {
  ((xP[0] = t), e.queue.submit(xP), (xP[0] = null));
}
var wP = class {
    constructor() {
      ((this.label = ``), (this.layout = null), (this.entries = []));
    }
    reset() {
      ((this.label = ``), (this.layout = null), (this.entries.length = 0));
    }
  },
  TP = class {
    constructor() {
      ((this.label = ``), (this.size = 0), (this.usage = 0), (this.mappedAtCreation = !1));
    }
    reset() {
      ((this.label = ``), (this.size = 0), (this.usage = 0), (this.mappedAtCreation = !1));
    }
  },
  EP = class {
    constructor() {
      this.label = ``;
    }
    reset() {
      this.label = ``;
    }
  },
  DP = class {
    constructor() {
      ((this.label = ``),
        (this.colorFormats = null),
        (this.depthStencilFormat = void 0),
        (this.sampleCount = 1),
        (this.depthReadOnly = !1),
        (this.stencilReadOnly = !1));
    }
    reset() {
      ((this.label = ``),
        (this.colorFormats = null),
        (this.depthStencilFormat = void 0),
        (this.sampleCount = 1),
        (this.depthReadOnly = !1),
        (this.stencilReadOnly = !1));
    }
  },
  OP = class {
    constructor() {
      ((this.view = null),
        (this.depthSlice = void 0),
        (this.resolveTarget = void 0),
        (this.clearValue = void 0),
        (this.loadOp = void 0),
        (this.storeOp = void 0));
    }
    reset() {
      ((this.view = null),
        (this.depthSlice = void 0),
        (this.resolveTarget = void 0),
        (this.clearValue = void 0),
        (this.loadOp = void 0),
        (this.storeOp = void 0));
    }
  },
  kP = class {
    constructor() {
      ((this.label = ``),
        (this.colorAttachments = []),
        (this.depthStencilAttachment = void 0),
        (this.occlusionQuerySet = void 0),
        (this.timestampWrites = void 0),
        (this.maxDrawCount = 5e7));
    }
    reset() {
      ((this.label = ``),
        (this.colorAttachments.length = 0),
        (this.depthStencilAttachment = void 0),
        (this.occlusionQuerySet = void 0),
        (this.timestampWrites = void 0),
        (this.maxDrawCount = 5e7));
    }
  },
  AP = class {
    constructor() {
      ((this.label = ``),
        (this.layout = null),
        (this.vertex = null),
        (this.primitive = {}),
        (this.depthStencil = void 0),
        (this.multisample = new jP()),
        (this.fragment = null));
    }
    reset() {
      ((this.label = ``),
        (this.layout = null),
        (this.vertex = null),
        (this.primitive = {}),
        (this.depthStencil = void 0),
        this.multisample.reset(),
        (this.fragment = null));
    }
  },
  jP = class {
    constructor() {
      ((this.count = 1), (this.mask = 4294967295), (this.alphaToCoverageEnabled = !1));
    }
    reset() {
      ((this.count = 1), (this.mask = 4294967295), (this.alphaToCoverageEnabled = !1));
    }
  },
  MP = class {
    constructor() {
      ((this.label = ``), (this.code = ``), (this.compilationHints = []));
    }
    reset() {
      ((this.label = ``), (this.code = ``), (this.compilationHints.length = 0));
    }
  },
  NP = class {
    constructor() {
      ((this.label = ``),
        (this.size = { width: 0, height: 1, depthOrArrayLayers: 1 }),
        (this.mipLevelCount = 1),
        (this.sampleCount = 1),
        (this.dimension = `2d`),
        (this.format = void 0),
        (this.usage = void 0),
        (this.viewFormats = []),
        (this.textureBindingViewDimension = void 0));
    }
    reset() {
      ((this.label = ``),
        (this.size.width = 0),
        (this.size.height = 1),
        (this.size.depthOrArrayLayers = 1),
        (this.mipLevelCount = 1),
        (this.sampleCount = 1),
        (this.dimension = `2d`),
        (this.format = void 0),
        (this.usage = void 0),
        (this.viewFormats.length = 0),
        (this.textureBindingViewDimension = void 0));
    }
  },
  PP = class {
    constructor() {
      ((this.label = ``),
        (this.format = void 0),
        (this.dimension = void 0),
        (this.usage = 0),
        (this.aspect = `all`),
        (this.baseMipLevel = 0),
        (this.mipLevelCount = void 0),
        (this.baseArrayLayer = 0),
        (this.arrayLayerCount = void 0),
        (this.swizzle = `rgba`));
    }
    reset() {
      ((this.label = ``),
        (this.format = void 0),
        (this.dimension = void 0),
        (this.usage = 0),
        (this.aspect = `all`),
        (this.baseMipLevel = 0),
        (this.mipLevelCount = void 0),
        (this.baseArrayLayer = 0),
        (this.arrayLayerCount = void 0),
        (this.swizzle = `rgba`));
    }
  },
  FP = new wP(),
  IP = new TP(),
  LP = new EP(),
  RP = new DP(),
  zP = new kP(),
  BP = new AP(),
  VP = new OP(),
  HP = new MP(),
  UP = new NP(),
  WP = new PP(),
  GP = class extends uC {
    constructor(e) {
      (super(),
        (this.device = e),
        (this.mipmapSampler = e.createSampler({ minFilter: nP.Linear })),
        (this.flipYSampler = e.createSampler({ minFilter: nP.Nearest })),
        (IP.size = 4),
        (IP.usage = GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST),
        (this.flipUniformBuffer = e.createBuffer(IP)),
        IP.reset(),
        e.queue.writeBuffer(this.flipUniformBuffer, 0, new Uint32Array([1])),
        (IP.size = 4),
        (IP.usage = GPUBufferUsage.UNIFORM),
        (this.noFlipUniformBuffer = e.createBuffer(IP)),
        IP.reset(),
        (this.transferPipelines = {}),
        (HP.label = `mipmap`),
        (HP.code = `
struct VarysStruct {
	@builtin( position ) Position: vec4f,
	@location( 0 ) vTex : vec2f,
	@location( 1 ) @interpolate(flat, either) vBaseArrayLayer: u32,
};

@group( 0 ) @binding ( 2 )
var<uniform> flipY: u32;

@vertex
fn mainVS(
		@builtin( vertex_index ) vertexIndex : u32,
		@builtin( instance_index ) instanceIndex : u32 ) -> VarysStruct {

	var Varys : VarysStruct;

	var pos = array(
		vec2f( -1, -1 ),
		vec2f( -1,  3 ),
		vec2f(  3, -1 ),
	);

	let p = pos[ vertexIndex ];
	let mult = select( vec2f( 0.5, -0.5 ), vec2f( 0.5, 0.5 ), flipY != 0 );
	Varys.vTex = p * mult + vec2f( 0.5 );
	Varys.Position = vec4f( p, 0, 1 );
	Varys.vBaseArrayLayer = instanceIndex;

	return Varys;

}

@group( 0 ) @binding( 0 )
var imgSampler : sampler;

@group( 0 ) @binding( 1 )
var img2d : texture_2d<f32>;

@fragment
fn main_2d( Varys: VarysStruct ) -> @location( 0 ) vec4<f32> {

	return textureSample( img2d, imgSampler, Varys.vTex );

}

@group( 0 ) @binding( 1 )
var img2dArray : texture_2d_array<f32>;

@fragment
fn main_2d_array( Varys: VarysStruct ) -> @location( 0 ) vec4<f32> {

	return textureSample( img2dArray, imgSampler, Varys.vTex, Varys.vBaseArrayLayer );

}

const faceMat = array(
  mat3x3f(  0,  0,  -2,  0, -2,   0,  1,  1,   1 ),   // pos-x
  mat3x3f(  0,  0,   2,  0, -2,   0, -1,  1,  -1 ),   // neg-x
  mat3x3f(  2,  0,   0,  0,  0,   2, -1,  1,  -1 ),   // pos-y
  mat3x3f(  2,  0,   0,  0,  0,  -2, -1, -1,   1 ),   // neg-y
  mat3x3f(  2,  0,   0,  0, -2,   0, -1,  1,   1 ),   // pos-z
  mat3x3f( -2,  0,   0,  0, -2,   0,  1,  1,  -1 ),   // neg-z
);

@group( 0 ) @binding( 1 )
var imgCube : texture_cube<f32>;

@fragment
fn main_cube( Varys: VarysStruct ) -> @location( 0 ) vec4<f32> {

	return textureSample( imgCube, imgSampler, faceMat[ Varys.vBaseArrayLayer ] * vec3f( fract( Varys.vTex ), 1 ) );

}
`),
        (this.mipmapShaderModule = e.createShaderModule(HP)),
        HP.reset());
    }
    getTransferPipeline(e, t) {
      t ||= `2d-array`;
      let n = `${e}-${t}`,
        r = this.transferPipelines[n];
      return (
        r === void 0 &&
          ((BP.label = `mipmap-${e}-${t}`),
          (BP.vertex = { module: this.mipmapShaderModule }),
          (BP.fragment = {
            module: this.mipmapShaderModule,
            entryPoint: `main_${t.replace(`-`, `_`)}`,
            targets: [{ format: e }],
          }),
          (BP.layout = `auto`),
          (r = this.device.createRenderPipeline(BP)),
          BP.reset(),
          (this.transferPipelines[n] = r)),
        r
      );
    }
    flipY(e, t, n = 0) {
      let r = t.format,
        { width: i, height: a } = t.size;
      ((UP.size.width = i),
        (UP.size.height = a),
        (UP.format = r),
        (UP.usage = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING));
      let o = this.device.createTexture(UP);
      UP.reset();
      let s = this.getTransferPipeline(r, e.textureBindingViewDimension),
        c = this.getTransferPipeline(r, o.textureBindingViewDimension),
        l = this.device.createCommandEncoder(LP),
        u = (e, t, n, r, i, a) => {
          let o = e.getBindGroupLayout(0);
          ((WP.dimension = t.textureBindingViewDimension || `2d-array`), (WP.mipLevelCount = 1));
          let s = t.createView(WP);
          (WP.reset(),
            (FP.layout = o),
            FP.entries.push(
              { binding: 0, resource: this.flipYSampler },
              { binding: 1, resource: s },
              { binding: 2, resource: { buffer: a ? this.flipUniformBuffer : this.noFlipUniformBuffer } },
            ));
          let c = this.device.createBindGroup(FP);
          (FP.reset(),
            (WP.dimension = `2d`),
            (WP.mipLevelCount = 1),
            (WP.baseArrayLayer = i),
            (WP.arrayLayerCount = 1));
          let u = r.createView(WP);
          (WP.reset(),
            (VP.view = u),
            (VP.loadOp = ZN.Clear),
            (VP.storeOp = XN.Store),
            zP.colorAttachments.push(VP));
          let d = l.beginRenderPass(zP);
          (zP.reset(), VP.reset(), d.setPipeline(e), d.setBindGroup(0, c), d.draw(3, 1, 0, n), d.end());
        };
      (u(s, e, n, o, 0, !1), u(c, o, 0, e, n, !0), CP(this.device, l.finish()), o.destroy());
    }
    generateMipmaps(e, t = null) {
      let n = this.get(e),
        r = n.layers || this._mipmapCreateBundles(e),
        i = t;
      (i === null && ((LP.label = `mipmapEncoder`), (i = this.device.createCommandEncoder(LP)), LP.reset()),
        this._mipmapRunBundles(i, r),
        t === null && CP(this.device, i.finish()),
        (n.layers = r));
    }
    _mipmapCreateBundles(e) {
      let t = e.textureBindingViewDimension || `2d-array`,
        n = this.getTransferPipeline(e.format, t),
        r = n.getBindGroupLayout(0),
        i = [];
      for (let a = 1; a < e.mipLevelCount; a++)
        for (let o = 0; o < e.depthOrArrayLayers; o++) {
          ((WP.dimension = t), (WP.baseMipLevel = a - 1), (WP.mipLevelCount = 1));
          let s = e.createView(WP);
          (WP.reset(),
            (FP.layout = r),
            FP.entries.push(
              { binding: 0, resource: this.mipmapSampler },
              { binding: 1, resource: s },
              { binding: 2, resource: { buffer: this.noFlipUniformBuffer } },
            ));
          let c = this.device.createBindGroup(FP);
          (FP.reset(),
            (WP.dimension = `2d`),
            (WP.baseMipLevel = a),
            (WP.mipLevelCount = 1),
            (WP.baseArrayLayer = o),
            (WP.arrayLayerCount = 1));
          let l = e.createView(WP);
          WP.reset();
          let u = new OP();
          ((u.view = l), (u.loadOp = ZN.Clear), (u.storeOp = XN.Store));
          let d = new kP();
          (d.colorAttachments.push(u), (RP.colorFormats = [e.format]));
          let f = this.device.createRenderBundleEncoder(RP);
          (RP.reset(),
            f.setPipeline(n),
            f.setBindGroup(0, c),
            f.draw(3, 1, 0, o),
            i.push({ renderBundles: [f.finish()], passDescriptor: d }));
        }
      return i;
    }
    _mipmapRunBundles(e, t) {
      let n = t.length;
      for (let r = 0; r < n; r++) {
        let n = t[r],
          i = e.beginRenderPass(n.passDescriptor);
        (i.executeBundles(n.renderBundles), i.end());
      }
    }
  },
  KP = class {
    constructor() {
      ((this.label = ``),
        (this.addressModeU = `clamp-to-edge`),
        (this.addressModeV = `clamp-to-edge`),
        (this.addressModeW = `clamp-to-edge`),
        (this.magFilter = `nearest`),
        (this.minFilter = `nearest`),
        (this.mipmapFilter = `nearest`),
        (this.lodMinClamp = 0),
        (this.lodMaxClamp = 32),
        (this.compare = void 0),
        (this.maxAnisotropy = 1));
    }
    reset() {
      ((this.label = ``),
        (this.addressModeU = `clamp-to-edge`),
        (this.addressModeV = `clamp-to-edge`),
        (this.addressModeW = `clamp-to-edge`),
        (this.magFilter = `nearest`),
        (this.minFilter = `nearest`),
        (this.mipmapFilter = `nearest`),
        (this.lodMinClamp = 0),
        (this.lodMaxClamp = 32),
        (this.compare = void 0),
        (this.maxAnisotropy = 1));
    }
  },
  qP = class {
    constructor() {
      ((this.texture = null),
        (this.mipLevel = 0),
        (this.origin = { x: 0, y: 0, z: 0 }),
        (this.aspect = `all`));
    }
    reset() {
      ((this.texture = null),
        (this.mipLevel = 0),
        (this.origin.x = 0),
        (this.origin.y = 0),
        (this.origin.z = 0),
        (this.aspect = `all`));
    }
  },
  JP = class {
    constructor() {
      ((this.buffer = null), (this.offset = 0), (this.bytesPerRow = void 0), (this.rowsPerImage = void 0));
    }
    reset() {
      ((this.buffer = null), (this.offset = 0), (this.bytesPerRow = void 0), (this.rowsPerImage = void 0));
    }
  },
  YP = class {
    constructor() {
      ((this.offset = 0), (this.bytesPerRow = void 0), (this.rowsPerImage = void 0));
    }
    reset() {
      ((this.offset = 0), (this.bytesPerRow = void 0), (this.rowsPerImage = void 0));
    }
  },
  XP = class {
    constructor() {
      ((this.source = null), (this.origin = { x: 0, y: 0 }), (this.flipY = !1));
    }
    reset() {
      ((this.source = null), (this.origin.x = 0), (this.origin.y = 0), (this.flipY = !1));
    }
  },
  ZP = class extends qP {
    constructor() {
      (super(), (this.colorSpace = `srgb`), (this.premultipliedAlpha = !1));
    }
    reset() {
      (super.reset(), (this.colorSpace = `srgb`), (this.premultipliedAlpha = !1));
    }
  },
  QP = class {
    constructor() {
      ((this.width = 0), (this.height = 1), (this.depthOrArrayLayers = 1));
    }
    reset() {
      ((this.width = 0), (this.height = 1), (this.depthOrArrayLayers = 1));
    }
  },
  $P = new TP(),
  eF = new EP(),
  tF = new KP(),
  nF = new qP(),
  rF = new JP(),
  iF = new YP(),
  aF = new XP(),
  oF = new ZP(),
  sF = new NP(),
  cF = new QP(),
  lF = {
    512: `never`,
    513: `less`,
    514: `equal`,
    515: `less-equal`,
    516: `greater`,
    518: `greater-equal`,
    519: `always`,
    517: `not-equal`,
  },
  uF = [0, 1, 3, 2, 4, 5];
function dF(e, t, n, r, i, a, o, s, c, l) {
  ((nF.texture = t),
    (nF.mipLevel = n),
    (nF.origin.z = r),
    (iF.offset = r * a),
    (iF.bytesPerRow = o),
    (iF.rowsPerImage = s),
    (cF.width = c),
    (cF.height = l),
    e.queue.writeTexture(nF, i.data, iF, cF),
    nF.reset(),
    iF.reset(),
    cF.reset());
}
var fF = class {
  constructor(e) {
    ((this.backend = e),
      (this._passUtils = null),
      (this.defaultTexture = {}),
      (this.defaultCubeTexture = {}),
      (this.defaultVideoFrame = null),
      (this._samplerCache = new Map()));
  }
  updateSampler(e) {
    let t = this.backend,
      n = e.texture,
      r = e.textureNode,
      i =
        n.isDepthTexture === !0 &&
        n.compareFunction !== null &&
        r.isSampleCompare() &&
        t.hasCompatibility(_t.TEXTURE_COMPARE),
      a =
        n.minFilter +
        `-` +
        n.magFilter +
        `-` +
        n.wrapS +
        `-` +
        n.wrapT +
        `-` +
        (n.wrapR || `0`) +
        `-` +
        n.anisotropy +
        `-` +
        +(n.isDepthTexture === !0) +
        `-` +
        (i ? n.compareFunction : 0),
      o = this._samplerCache.get(a);
    if (o === void 0) {
      ((tF.addressModeU = this._convertAddressMode(n.wrapS)),
        (tF.addressModeV = this._convertAddressMode(n.wrapT)),
        (tF.addressModeW = this._convertAddressMode(n.wrapR)),
        (tF.magFilter = this._convertFilterMode(n.magFilter)),
        (tF.minFilter = this._convertFilterMode(n.minFilter)),
        (tF.mipmapFilter = this._convertMipmapFilterMode(n.minFilter)),
        n.isDepthTexture &&
          i === !1 &&
          ((tF.magFilter = nP.Nearest), (tF.minFilter = nP.Nearest), (tF.mipmapFilter = nP.Nearest)),
        tF.magFilter === nP.Linear &&
          tF.minFilter === nP.Linear &&
          tF.mipmapFilter === nP.Linear &&
          (tF.maxAnisotropy = n.anisotropy),
        i && (tF.compare = lF[n.compareFunction]));
      let e = t.device.createSampler(tF);
      (tF.reset(), (o = { sampler: e, usedTimes: 0 }), this._samplerCache.set(a, o));
    }
    let s = t.get(e);
    return (
      s.sampler !== o.sampler &&
        (this._releaseSampler(s), (s.samplerKey = a), (s.sampler = o.sampler), o.usedTimes++),
      a
    );
  }
  destroySampler(e) {
    this._releaseSampler(this.backend.get(e));
  }
  _releaseSampler(e) {
    if (e.sampler !== void 0) {
      let t = this._samplerCache.get(e.samplerKey);
      (t.usedTimes--,
        t.usedTimes === 0 && this._samplerCache.delete(e.samplerKey),
        (e.sampler = void 0),
        (e.samplerKey = void 0));
    }
  }
  createDefaultTexture(e) {
    let t,
      n = pF(e, this.backend.device);
    ((t = e.isCubeTexture ? this._getDefaultCubeTextureGPU(n) : this._getDefaultTextureGPU(n)),
      (this.backend.get(e).texture = t));
  }
  createTexture(e, t = {}) {
    let n = this.backend,
      r = n.get(e);
    if (r.initialized) {
      if (r.externalTexture === !0) return;
      throw Error(`THREE.WebGPUTextureUtils: Texture already initialized.`);
    }
    if (e.isExternalTexture) {
      ((r.texture = e.sourceTexture), (r.initialized = !0));
      return;
    }
    (t.needsMipmaps === void 0 && (t.needsMipmaps = !1),
      t.levels === void 0 && (t.levels = 1),
      t.depth === void 0 && (t.depth = 1));
    let { width: i, height: a, depth: o, levels: s } = t;
    e.isFramebufferTexture &&
      (t.format = t.renderTarget
        ? this.backend.utils.getCurrentColorFormat(t.renderTarget)
        : this.backend.utils.getPreferredCanvasFormat());
    let c = this._getDimension(e),
      l = e.internalFormat || t.format || pF(e, n.device);
    r.format = l;
    let { samples: u, primarySamples: d, isMSAA: f } = n.utils.getTextureSampleData(e),
      p = e.renderTarget,
      m = u > 1 && p !== null && o > 1 && c === dP.TwoD,
      h = GPUTextureUsage.TRANSIENT_ATTACHMENT !== void 0 && m === !1,
      g =
        e.isDepthTexture === !0 &&
        h &&
        p?.storeMultisampledDepthBuffer === !1 &&
        (p.stencilBuffer === !1 || p.storeMultisampledStencilBuffer === !1),
      _ = e.isDepthTexture !== !0 && h && p?.storeMultisampledColorBuffer === !1,
      v = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.COPY_SRC;
    (e.isStorageTexture === !0 && (v |= GPUTextureUsage.STORAGE_BINDING),
      e.isCompressedTexture !== !0 &&
        e.isCompressedArrayTexture !== !0 &&
        l !== V.RGB9E5UFloat &&
        (v |= GPUTextureUsage.RENDER_ATTACHMENT),
      d > 1 && g && (v = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TRANSIENT_ATTACHMENT));
    let y = new NP();
    if (
      ((y.label = e.name),
      (y.size.width = i),
      (y.size.height = a),
      (y.size.depthOrArrayLayers = o),
      (y.mipLevelCount = s),
      (y.sampleCount = d),
      (y.dimension = c),
      (y.format = l),
      (y.usage = v),
      l === void 0)
    ) {
      (Et(`WebGPURenderer: Texture format not supported.`), this.createDefaultTexture(e));
      return;
    }
    e.isCubeTexture && (y.textureBindingViewDimension = fP.Cube);
    try {
      r.texture = n.device.createTexture(y);
    } catch {
      (Et(`WebGPURenderer: Failed to create texture with descriptor:`, y), this.createDefaultTexture(e));
      return;
    }
    if (f || m) {
      let e = Object.assign({}, y);
      if (
        ((e.label += `-msaa`),
        (e.sampleCount = u),
        (e.mipLevelCount = 1),
        (g || _) && (e.usage = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TRANSIENT_ATTACHMENT),
        m)
      ) {
        ((e.size = Object.assign({}, e.size, { depthOrArrayLayers: 1 })), (r.msaaTextures = []));
        for (let t = 0; t < o; t++)
          ((e.label = y.label + `-msaa-` + t), r.msaaTextures.push(n.device.createTexture(e)));
      } else r.msaaTexture = n.device.createTexture(e);
    }
    ((r.initialized = !0), (r.textureDescriptorGPU = y));
  }
  destroyTexture(e, t = !1) {
    let n = this.backend,
      r = n.get(e);
    if (
      (r.texture !== void 0 &&
        t === !1 &&
        e.isExternalTexture !== !0 &&
        r.externalTexture !== !0 &&
        r.texture.destroy(),
      r.msaaTexture !== void 0 && r.msaaTexture.destroy(),
      r.msaaTextures !== void 0)
    )
      for (let e of r.msaaTextures) e.destroy();
    n.delete(e);
  }
  generateMipmaps(e, t = null) {
    let n = this.backend.get(e);
    this._generateMipmaps(n.texture, t);
  }
  getColorBuffer() {
    let e = this.backend,
      t = e.renderer.getCanvasTarget(),
      { width: n, height: r } = e.getDrawingBufferSize(),
      i = e.renderer.currentSamples,
      a = t.colorTexture,
      o = e.get(a);
    if (a.width === n && a.height === r && a.samples === i) return o.texture;
    let s = o.texture;
    return (
      s && s.destroy(),
      (sF.label = `colorBuffer`),
      (sF.size.width = n),
      (sF.size.height = r),
      (sF.sampleCount = e.utils.getSampleCount(e.renderer.currentSamples)),
      (sF.format = e.utils.getPreferredCanvasFormat()),
      (sF.usage = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC),
      (s = e.device.createTexture(sF)),
      sF.reset(),
      (a.source.width = n),
      (a.source.height = r),
      (a.samples = i),
      (o.texture = s),
      s
    );
  }
  getDepthBuffer(e = !0, t = !1) {
    let n = this.backend,
      r = n.renderer.getCanvasTarget(),
      { width: i, height: a } = n.getDrawingBufferSize(),
      o = n.renderer.currentSamples,
      s = r.depthTexture;
    if (s.width === i && s.height === a && s.samples === o && s.depth === e && s.stencil === t)
      return n.get(s).texture;
    let c = n.get(s).texture,
      l,
      u;
    if (
      (t
        ? ((l = M), (u = n.renderer.reversedDepthBuffer === !0 ? S : E))
        : e && ((l = ee), (u = n.renderer.reversedDepthBuffer === !0 ? S : x)),
      c !== void 0)
    ) {
      if (s.image.width === i && s.image.height === a && s.format === l && s.type === u && s.samples === o)
        return c;
      this.destroyTexture(s);
    }
    return (
      (s.name = `depthBuffer`),
      (s.format = l),
      (s.type = u),
      (s.image.width = i),
      (s.image.height = a),
      (s.samples = o),
      this.createTexture(s, { width: i, height: a }),
      n.get(s).texture
    );
  }
  updateTexture(e, t) {
    let n = this.backend.get(e),
      r = e.mipmaps,
      { textureDescriptorGPU: i } = n;
    if (!(e.isRenderTargetTexture || i === void 0)) {
      if (e.isDataTexture) {
        if (r.length > 0)
          for (let t = 0, a = r.length; t < a; t++) {
            let a = r[t];
            this._copyBufferToTexture(a, n.texture, i, 0, e.flipY, 0, t);
          }
        else this._copyBufferToTexture(t.image, n.texture, i, 0, e.flipY);
      } else if (e.isArrayTexture || e.isDataArrayTexture || e.isData3DTexture) {
        if (e.layerUpdates && e.layerUpdates.size > 0) {
          for (let r of e.layerUpdates) this._copyBufferToTexture(t.image, n.texture, i, r, e.flipY, r);
          e.clearLayerUpdates();
        } else
          for (let r = 0; r < t.image.depth; r++)
            this._copyBufferToTexture(t.image, n.texture, i, r, e.flipY, r);
      } else if (e.isCompressedTexture || e.isCompressedArrayTexture)
        e.isCompressedArrayTexture && e.layerUpdates.size > 0
          ? (this._copyCompressedBufferToTexture(e.mipmaps, n.texture, i, e.layerUpdates),
            e.clearLayerUpdates())
          : this._copyCompressedBufferToTexture(e.mipmaps, n.texture, i);
      else if (e.isCubeTexture) this._copyCubeMapToTexture(e, n.texture, i);
      else if (e.isHTMLTexture) {
        let t = this.backend.device,
          r = this.backend.renderer.domElement,
          a = e.image;
        if (typeof t.queue.copyElementImageToTexture != `function`) return;
        if (!n.hasPaintCallback) {
          ((n.hasPaintCallback = !0), r.requestPaint());
          return;
        }
        let o = i.size.width,
          s = i.size.height;
        (t.queue.copyElementImageToTexture.length === 2
          ? t.queue.copyElementImageToTexture(
              { source: a },
              { destination: { texture: n.texture }, width: o, height: s },
            )
          : t.queue.copyElementImageToTexture(a, o, s, { texture: n.texture }),
          e.flipY && this._flipY(n.texture, i));
      } else if (r.length > 0)
        for (let t = 0, a = r.length; t < a; t++) {
          let a = r[t];
          this._copyImageToTexture(a, n.texture, i, 0, e.flipY, e.premultiplyAlpha, t);
        }
      else this._copyImageToTexture(t.image, n.texture, i, 0, e.flipY, e.premultiplyAlpha);
      n.version = e.version;
    }
  }
  async copyTextureToBuffer(e, t, n, r, i, a) {
    let o = this.backend.device,
      s = this.backend.get(e),
      c = s.texture,
      l = s.textureDescriptorGPU.format,
      u = this._getBytesPerTexel(l),
      d = r * u;
    ((d = Math.ceil(d / 256) * 256),
      ($P.size = (i - 1) * d + r * u),
      ($P.usage = GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ));
    let f = o.createBuffer($P);
    $P.reset();
    let p = o.createCommandEncoder(eF);
    ((nF.texture = c),
      (nF.origin.x = t),
      (nF.origin.y = n),
      (nF.origin.z = a),
      (rF.buffer = f),
      (rF.bytesPerRow = d),
      (cF.width = r),
      (cF.height = i),
      p.copyTextureToBuffer(nF, rF, cF),
      nF.reset(),
      rF.reset(),
      cF.reset());
    let m = this._getTypedArrayType(l);
    (CP(o, p.finish()), await f.mapAsync(GPUMapMode.READ));
    let h = f.getMappedRange().slice();
    return (f.destroy(), new m(h));
  }
  dispose() {
    this._samplerCache.clear();
  }
  _getDefaultTextureGPU(e) {
    let t = this.defaultTexture[e];
    if (t === void 0) {
      let n = new Tn();
      ((n.minFilter = l),
        (n.magFilter = l),
        this.createTexture(n, { width: 1, height: 1, format: e }),
        (this.defaultTexture[e] = t = n));
    }
    return this.backend.get(t).texture;
  }
  _getDefaultCubeTextureGPU(e) {
    let t = this.defaultCubeTexture[e];
    if (t === void 0) {
      let n = new Ga();
      ((n.minFilter = l),
        (n.magFilter = l),
        this.createTexture(n, { width: 1, height: 1, depth: 6 }),
        (this.defaultCubeTexture[e] = t = n));
    }
    return this.backend.get(t).texture;
  }
  _copyCubeMapToTexture(e, t, n) {
    let r = e.images,
      i = e.mipmaps;
    for (let a = 0; a < 6; a++) {
      let o = r[a],
        s = e.flipY === !0 ? uF[a] : a;
      o.isDataTexture
        ? this._copyBufferToTexture(o.image, t, n, s, e.flipY)
        : this._copyImageToTexture(o, t, n, s, e.flipY, e.premultiplyAlpha);
      for (let r = 0; r < i.length; r++) {
        let o = i[r].images[a];
        o.isDataTexture
          ? this._copyBufferToTexture(o.image, t, n, s, e.flipY, 0, r + 1)
          : this._copyImageToTexture(o, t, n, s, e.flipY, e.premultiplyAlpha, r + 1);
      }
    }
  }
  _copyImageToTexture(e, t, n, r, i, a, o = 0) {
    let s = this.backend.device,
      c = o > 0 ? e.width : n.size.width,
      l = o > 0 ? e.height : n.size.height;
    ((aF.source = e),
      (aF.flipY = i),
      (oF.texture = t),
      (oF.mipLevel = o),
      (oF.origin.z = r),
      (oF.premultipliedAlpha = a),
      (cF.width = c),
      (cF.height = l));
    try {
      s.queue.copyExternalImageToTexture(aF, oF, cF);
    } catch {
    } finally {
      (aF.reset(), oF.reset(), cF.reset());
    }
  }
  _getPassUtils() {
    let e = this._passUtils;
    return (e === null && (this._passUtils = e = new GP(this.backend.device)), e);
  }
  _generateMipmaps(e, t = null) {
    this._getPassUtils().generateMipmaps(e, t);
  }
  _flipY(e, t, n = 0) {
    this._getPassUtils().flipY(e, t, n);
  }
  _copyBufferToTexture(e, t, n, r, i, a = 0, o = 0) {
    let s = this.backend.device,
      c = e.data,
      l = this._getBytesPerTexel(n.format),
      u = e.width * l;
    ((nF.texture = t),
      (nF.mipLevel = o),
      (nF.origin.z = r),
      (iF.offset = e.width * e.height * l * a),
      (iF.bytesPerRow = u),
      (cF.width = e.width),
      (cF.height = e.height),
      s.queue.writeTexture(nF, c, iF, cF),
      nF.reset(),
      iF.reset(),
      cF.reset(),
      i === !0 && this._flipY(t, n, r));
  }
  _copyCompressedBufferToTexture(e, t, n, r = null) {
    let i = this.backend.device,
      a = this._getBlockData(n.format),
      o = n.size.depthOrArrayLayers > 1,
      s = r && r.size > 0 ? r : null;
    for (let r = 0; r < e.length; r++) {
      let c = e[r],
        l = c.width,
        u = c.height,
        d = o ? n.size.depthOrArrayLayers : 1,
        f = Math.ceil(l / a.width) * a.byteLength,
        p = Math.ceil(u / a.height),
        m = f * p,
        h = Math.ceil(l / a.width) * a.width,
        g = p * a.height;
      if (s !== null) for (let e of s) dF(i, t, r, e, c, m, f, p, h, g);
      else for (let e = 0; e < d; e++) dF(i, t, r, e, c, m, f, p, h, g);
    }
  }
  _getBlockData(e) {
    if (e === V.BC1RGBAUnorm || e === V.BC1RGBAUnormSRGB) return { byteLength: 8, width: 4, height: 4 };
    if (e === V.BC2RGBAUnorm || e === V.BC2RGBAUnormSRGB || e === V.BC3RGBAUnorm || e === V.BC3RGBAUnormSRGB)
      return { byteLength: 16, width: 4, height: 4 };
    if (e === V.BC4RUnorm || e === V.BC4RSnorm) return { byteLength: 8, width: 4, height: 4 };
    if (
      e === V.BC5RGUnorm ||
      e === V.BC5RGSnorm ||
      e === V.BC6HRGBUFloat ||
      e === V.BC6HRGBFloat ||
      e === V.BC7RGBAUnorm ||
      e === V.BC7RGBAUnormSRGB
    )
      return { byteLength: 16, width: 4, height: 4 };
    if (
      e === V.ETC2RGB8Unorm ||
      e === V.ETC2RGB8UnormSRGB ||
      e === V.ETC2RGB8A1Unorm ||
      e === V.ETC2RGB8A1UnormSRGB
    )
      return { byteLength: 8, width: 4, height: 4 };
    if (e === V.ETC2RGBA8Unorm || e === V.ETC2RGBA8UnormSRGB) return { byteLength: 16, width: 4, height: 4 };
    if (e === V.EACR11Unorm || e === V.EACR11Snorm) return { byteLength: 8, width: 4, height: 4 };
    if (e === V.EACRG11Unorm || e === V.EACRG11Snorm || e === V.ASTC4x4Unorm || e === V.ASTC4x4UnormSRGB)
      return { byteLength: 16, width: 4, height: 4 };
    if (e === V.ASTC5x4Unorm || e === V.ASTC5x4UnormSRGB) return { byteLength: 16, width: 5, height: 4 };
    if (e === V.ASTC5x5Unorm || e === V.ASTC5x5UnormSRGB) return { byteLength: 16, width: 5, height: 5 };
    if (e === V.ASTC6x5Unorm || e === V.ASTC6x5UnormSRGB) return { byteLength: 16, width: 6, height: 5 };
    if (e === V.ASTC6x6Unorm || e === V.ASTC6x6UnormSRGB) return { byteLength: 16, width: 6, height: 6 };
    if (e === V.ASTC8x5Unorm || e === V.ASTC8x5UnormSRGB) return { byteLength: 16, width: 8, height: 5 };
    if (e === V.ASTC8x6Unorm || e === V.ASTC8x6UnormSRGB) return { byteLength: 16, width: 8, height: 6 };
    if (e === V.ASTC8x8Unorm || e === V.ASTC8x8UnormSRGB) return { byteLength: 16, width: 8, height: 8 };
    if (e === V.ASTC10x5Unorm || e === V.ASTC10x5UnormSRGB) return { byteLength: 16, width: 10, height: 5 };
    if (e === V.ASTC10x6Unorm || e === V.ASTC10x6UnormSRGB) return { byteLength: 16, width: 10, height: 6 };
    if (e === V.ASTC10x8Unorm || e === V.ASTC10x8UnormSRGB) return { byteLength: 16, width: 10, height: 8 };
    if (e === V.ASTC10x10Unorm || e === V.ASTC10x10UnormSRGB)
      return { byteLength: 16, width: 10, height: 10 };
    if (e === V.ASTC12x10Unorm || e === V.ASTC12x10UnormSRGB)
      return { byteLength: 16, width: 12, height: 10 };
    if (e === V.ASTC12x12Unorm || e === V.ASTC12x12UnormSRGB)
      return { byteLength: 16, width: 12, height: 12 };
  }
  _convertAddressMode(e) {
    let t = tP.ClampToEdge;
    return (e === 1e3 ? (t = tP.Repeat) : e === 1002 && (t = tP.MirrorRepeat), t);
  }
  _convertFilterMode(e) {
    let t = nP.Linear;
    return ((e === 1003 || e === 1004 || e === 1005) && (t = nP.Nearest), t);
  }
  _convertMipmapFilterMode(e) {
    return e === 1005 || e === 1008 ? nP.Linear : nP.Nearest;
  }
  _getBytesPerTexel(e) {
    if (e === V.R8Unorm || e === V.R8Snorm || e === V.R8Uint || e === V.R8Sint) return 1;
    if (
      e === V.R16Uint ||
      e === V.R16Sint ||
      e === V.R16Float ||
      e === V.RG8Unorm ||
      e === V.RG8Snorm ||
      e === V.RG8Uint ||
      e === V.RG8Sint ||
      e === V.R16Unorm ||
      e === V.R16Snorm
    )
      return 2;
    if (
      e === V.R32Uint ||
      e === V.R32Sint ||
      e === V.R32Float ||
      e === V.RG16Uint ||
      e === V.RG16Sint ||
      e === V.RG16Float ||
      e === V.RGBA8Unorm ||
      e === V.RGBA8UnormSRGB ||
      e === V.RGBA8Snorm ||
      e === V.RGBA8Uint ||
      e === V.RGBA8Sint ||
      e === V.BGRA8Unorm ||
      e === V.BGRA8UnormSRGB ||
      e === V.RG16Unorm ||
      e === V.RG16Snorm ||
      e === V.RGB9E5UFloat ||
      e === V.RGB10A2Unorm ||
      e === V.RG11B10UFloat ||
      e === V.Depth32Float ||
      e === V.Depth24Plus ||
      e === V.Depth24PlusStencil8 ||
      e === V.Depth32FloatStencil8
    )
      return 4;
    if (
      e === V.RG32Uint ||
      e === V.RG32Sint ||
      e === V.RG32Float ||
      e === V.RGBA16Uint ||
      e === V.RGBA16Sint ||
      e === V.RGBA16Float ||
      e === V.RGBA16Unorm ||
      e === V.RGBA16Snorm
    )
      return 8;
    if (e === V.RGBA32Uint || e === V.RGBA32Sint || e === V.RGBA32Float) return 16;
  }
  _getTypedArrayType(e) {
    if (e === V.R8Uint) return Uint8Array;
    if (e === V.R8Sint) return Int8Array;
    if (e === V.R8Unorm) return Uint8Array;
    if (e === V.R8Snorm) return Int8Array;
    if (e === V.RG8Uint) return Uint8Array;
    if (e === V.RG8Sint) return Int8Array;
    if (e === V.RG8Unorm) return Uint8Array;
    if (e === V.RG8Snorm) return Int8Array;
    if (e === V.RGBA8Uint) return Uint8Array;
    if (e === V.RGBA8Sint) return Int8Array;
    if (e === V.RGBA8Unorm || e === V.RGBA8UnormSRGB) return Uint8Array;
    if (e === V.RGBA8Snorm) return Int8Array;
    if (e === V.R16Uint) return Uint16Array;
    if (e === V.R16Sint) return Int16Array;
    if (e === V.RG16Uint) return Uint16Array;
    if (e === V.RG16Sint) return Int16Array;
    if (e === V.RGBA16Uint) return Uint16Array;
    if (e === V.RGBA16Sint) return Int16Array;
    if (e === V.R16Float || e === V.RG16Float || e === V.RGBA16Float || e === V.R16Unorm) return Uint16Array;
    if (e === V.R16Snorm) return Int16Array;
    if (e === V.RG16Unorm) return Uint16Array;
    if (e === V.RG16Snorm) return Int16Array;
    if (e === V.RGBA16Unorm) return Uint16Array;
    if (e === V.RGBA16Snorm) return Int16Array;
    if (e === V.R32Uint) return Uint32Array;
    if (e === V.R32Sint) return Int32Array;
    if (e === V.R32Float) return Float32Array;
    if (e === V.RG32Uint) return Uint32Array;
    if (e === V.RG32Sint) return Int32Array;
    if (e === V.RG32Float) return Float32Array;
    if (e === V.RGBA32Uint) return Uint32Array;
    if (e === V.RGBA32Sint) return Int32Array;
    if (e === V.RGBA32Float) return Float32Array;
    if (e === V.BGRA8Unorm || e === V.BGRA8UnormSRGB) return Uint8Array;
    if (e === V.RGB10A2Unorm || e === V.RGB9E5UFloat || e === V.RG11B10UFloat) return Uint32Array;
    if (e === V.Depth32Float) return Float32Array;
    if (e === V.Depth24Plus || e === V.Depth24PlusStencil8) return Uint32Array;
    if (e === V.Depth32FloatStencil8) return Float32Array;
  }
  _getDimension(e) {
    let t;
    return ((t = e.is3DTexture || e.isData3DTexture ? dP.ThreeD : dP.TwoD), t);
  }
};
function pF(e, t) {
  let n = e.format,
    r = e.type,
    i = e.normalized,
    a = e.colorSpace,
    o = hn.getTransfer(a),
    s,
    c = !1;
  if (
    (i &&
      ((c = t.features.has(hP.TextureFormatsTier1)),
      c === !1 &&
        Et(`WebGPURenderer: Unable to use normalized textures without texture-formats-tier1 feature.`)),
    e.isCompressedTexture === !0 || e.isCompressedArrayTexture === !0)
  )
    switch (n) {
      case se:
      case ce:
        s = o === `srgb` ? V.BC1RGBAUnormSRGB : V.BC1RGBAUnorm;
        break;
      case le:
        s = o === `srgb` ? V.BC2RGBAUnormSRGB : V.BC2RGBAUnorm;
        break;
      case ue:
        s = o === `srgb` ? V.BC3RGBAUnormSRGB : V.BC3RGBAUnorm;
        break;
      case ze:
        s = V.BC4RUnorm;
        break;
      case Be:
        s = V.BC4RSnorm;
        break;
      case Ve:
        s = V.BC5RGUnorm;
        break;
      case He:
        s = V.BC5RGSnorm;
        break;
      case Ie:
        s = o === `srgb` ? V.BC7RGBAUnormSRGB : V.BC7RGBAUnorm;
        break;
      case Le:
        s = V.BC6HRGBFloat;
        break;
      case Re:
        s = V.BC6HRGBUFloat;
        break;
      case ge:
      case he:
        s = o === `srgb` ? V.ETC2RGB8UnormSRGB : V.ETC2RGB8Unorm;
        break;
      case _e:
        s = o === `srgb` ? V.ETC2RGBA8UnormSRGB : V.ETC2RGBA8Unorm;
        break;
      case ve:
        s = V.EACR11Unorm;
        break;
      case ye:
        s = V.EACR11Snorm;
        break;
      case be:
        s = V.EACRG11Unorm;
        break;
      case xe:
        s = V.EACRG11Snorm;
        break;
      case Se:
        s = o === `srgb` ? V.ASTC4x4UnormSRGB : V.ASTC4x4Unorm;
        break;
      case Ce:
        s = o === `srgb` ? V.ASTC5x4UnormSRGB : V.ASTC5x4Unorm;
        break;
      case we:
        s = o === `srgb` ? V.ASTC5x5UnormSRGB : V.ASTC5x5Unorm;
        break;
      case Te:
        s = o === `srgb` ? V.ASTC6x5UnormSRGB : V.ASTC6x5Unorm;
        break;
      case Ee:
        s = o === `srgb` ? V.ASTC6x6UnormSRGB : V.ASTC6x6Unorm;
        break;
      case De:
        s = o === `srgb` ? V.ASTC8x5UnormSRGB : V.ASTC8x5Unorm;
        break;
      case Oe:
        s = o === `srgb` ? V.ASTC8x6UnormSRGB : V.ASTC8x6Unorm;
        break;
      case ke:
        s = o === `srgb` ? V.ASTC8x8UnormSRGB : V.ASTC8x8Unorm;
        break;
      case Ae:
        s = o === `srgb` ? V.ASTC10x5UnormSRGB : V.ASTC10x5Unorm;
        break;
      case je:
        s = o === `srgb` ? V.ASTC10x6UnormSRGB : V.ASTC10x6Unorm;
        break;
      case Me:
        s = o === `srgb` ? V.ASTC10x8UnormSRGB : V.ASTC10x8Unorm;
        break;
      case Ne:
        s = o === `srgb` ? V.ASTC10x10UnormSRGB : V.ASTC10x10Unorm;
        break;
      case Pe:
        s = o === `srgb` ? V.ASTC12x10UnormSRGB : V.ASTC12x10Unorm;
        break;
      case Fe:
        s = o === `srgb` ? V.ASTC12x12UnormSRGB : V.ASTC12x12Unorm;
        break;
      case j:
        s = o === `srgb` ? V.RGBA8UnormSRGB : V.RGBA8Unorm;
        break;
      default:
        Dt(`WebGPURenderer: Unsupported texture format.`, n);
    }
  else
    switch (n) {
      case j:
        switch (r) {
          case _:
            s = V.RGBA8Snorm;
            break;
          case v:
            s = c ? V.RGBA16Snorm : V.RGBA16Sint;
            break;
          case y:
            s = c ? V.RGBA16Unorm : V.RGBA16Uint;
            break;
          case x:
            s = V.RGBA32Uint;
            break;
          case b:
            s = V.RGBA32Sint;
            break;
          case g:
            s = o === `srgb` ? V.RGBA8UnormSRGB : V.RGBA8Unorm;
            break;
          case C:
            s = V.RGBA16Float;
            break;
          case S:
            s = V.RGBA32Float;
            break;
          default:
            Dt(`WebGPURenderer: Unsupported texture type with RGBAFormat.`, r);
        }
        break;
      case A:
        switch (r) {
          case D:
            s = V.RGB9E5UFloat;
            break;
          case O:
            s = V.RG11B10UFloat;
            break;
          default:
            Dt(`WebGPURenderer: Unsupported texture type with RGBFormat.`, r);
        }
        break;
      case te:
        switch (r) {
          case _:
            s = V.R8Snorm;
            break;
          case v:
            s = c ? V.R16Snorm : V.R16Sint;
            break;
          case y:
            s = c ? V.R16Unorm : V.R16Uint;
            break;
          case x:
            s = V.R32Uint;
            break;
          case b:
            s = V.R32Sint;
            break;
          case g:
            s = V.R8Unorm;
            break;
          case C:
            s = V.R16Float;
            break;
          case S:
            s = V.R32Float;
            break;
          default:
            Dt(`WebGPURenderer: Unsupported texture type with RedFormat.`, r);
        }
        break;
      case re:
        switch (r) {
          case _:
            s = V.RG8Snorm;
            break;
          case v:
            s = c ? V.RG16Snorm : V.RG16Sint;
            break;
          case y:
            s = c ? V.RG16Unorm : V.RG16Uint;
            break;
          case x:
            s = V.RG32Uint;
            break;
          case b:
            s = V.RG32Sint;
            break;
          case g:
            s = V.RG8Unorm;
            break;
          case C:
            s = V.RG16Float;
            break;
          case S:
            s = V.RG32Float;
            break;
          default:
            Dt(`WebGPURenderer: Unsupported texture type with RGFormat.`, r);
        }
        break;
      case ee:
        switch (r) {
          case y:
            s = V.Depth16Unorm;
            break;
          case x:
            s = V.Depth24Plus;
            break;
          case S:
            s = V.Depth32Float;
            break;
          default:
            Dt(`WebGPURenderer: Unsupported texture type with DepthFormat.`, r);
        }
        break;
      case M:
        switch (r) {
          case E:
            s = V.Depth24PlusStencil8;
            break;
          case S:
            (t &&
              t.features.has(hP.Depth32FloatStencil8) === !1 &&
              Dt(
                `WebGPURenderer: Depth textures with DepthStencilFormat + FloatType can only be used with the "depth32float-stencil8" GPU feature.`,
              ),
              (s = V.Depth32FloatStencil8));
            break;
          default:
            Dt(`WebGPURenderer: Unsupported texture type with DepthStencilFormat.`, r);
        }
        break;
      case ne:
        switch (r) {
          case b:
            s = V.R32Sint;
            break;
          case x:
            s = V.R32Uint;
            break;
          default:
            Dt(`WebGPURenderer: Unsupported texture type with RedIntegerFormat.`, r);
        }
        break;
      case ie:
        switch (r) {
          case b:
            s = V.RG32Sint;
            break;
          case x:
            s = V.RG32Uint;
            break;
          default:
            Dt(`WebGPURenderer: Unsupported texture type with RGIntegerFormat.`, r);
        }
        break;
      case oe:
        switch (r) {
          case b:
            s = V.RGBA32Sint;
            break;
          case x:
            s = V.RGBA32Uint;
            break;
          default:
            Dt(`WebGPURenderer: Unsupported texture type with RGBAIntegerFormat.`, r);
        }
        break;
      default:
        Dt(`WebGPURenderer: Unsupported texture format.`, n);
    }
  return s;
}
var mF = /^[fn]*\s*([a-z_0-9]+)?\s*\(([\s\S]*?)\)\s*[\-\>]*\s*([a-z_0-9]+(?:<[\s\S]+?>)?)/i,
  hF = /([a-z_0-9]+)\s*:\s*([a-z_0-9]+(?:<[\s\S]+?>)?)/gi,
  gF = {
    f32: `float`,
    i32: `int`,
    u32: `uint`,
    bool: `bool`,
    "vec2<f32>": `vec2`,
    "vec2<i32>": `ivec2`,
    "vec2<u32>": `uvec2`,
    "vec2<bool>": `bvec2`,
    vec2f: `vec2`,
    vec2i: `ivec2`,
    vec2u: `uvec2`,
    vec2b: `bvec2`,
    "vec3<f32>": `vec3`,
    "vec3<i32>": `ivec3`,
    "vec3<u32>": `uvec3`,
    "vec3<bool>": `bvec3`,
    vec3f: `vec3`,
    vec3i: `ivec3`,
    vec3u: `uvec3`,
    vec3b: `bvec3`,
    "vec4<f32>": `vec4`,
    "vec4<i32>": `ivec4`,
    "vec4<u32>": `uvec4`,
    "vec4<bool>": `bvec4`,
    vec4f: `vec4`,
    vec4i: `ivec4`,
    vec4u: `uvec4`,
    vec4b: `bvec4`,
    "mat2x2<f32>": `mat2`,
    mat2x2f: `mat2`,
    "mat3x3<f32>": `mat3`,
    mat3x3f: `mat3`,
    "mat4x4<f32>": `mat4`,
    mat4x4f: `mat4`,
    sampler: `sampler`,
    sampler_comparison: `samplerComparison`,
    texture_1d: `texture`,
    texture_2d: `texture`,
    texture_2d_array: `texture`,
    texture_multisampled_2d: `cubeTexture`,
    texture_depth_2d: `depthTexture`,
    texture_depth_2d_array: `depthTexture`,
    texture_depth_multisampled_2d: `depthTexture`,
    texture_depth_cube: `depthTexture`,
    texture_depth_cube_array: `depthTexture`,
    texture_3d: `texture3D`,
    texture_cube: `cubeTexture`,
    texture_cube_array: `cubeTexture`,
    texture_storage_1d: `storageTexture`,
    texture_storage_2d: `storageTexture`,
    texture_storage_2d_array: `storageTexture`,
    texture_storage_3d: `storageTexture`,
  },
  _F = (e) => {
    e = e.replace(/^(?:\s*\/\/[^\r\n]*|\s*\/\*[\s\S]*?\*\/|\s*)+/, ``);
    let t = e.match(mF);
    if (t !== null && t.length === 4) {
      let n = t[2],
        r = [],
        i = null;
      for (; (i = hF.exec(n)) !== null;) r.push({ name: i[1], type: i[2] });
      let a = [];
      for (let e = 0; e < r.length; e++) {
        let { name: t, type: n } = r[e],
          i = n;
        (i.startsWith(`ptr`)
          ? (i = `pointer`)
          : (i.startsWith(`texture`) && (i = n.split(`<`)[0]), (i = gF[i])),
          a.push(new Jj(i, t)));
      }
      let o = e.substring(t[0].length),
        s = t[3] || `void`,
        c = t[1] === void 0 ? `` : t[1];
      return { type: gF[s] || s, inputs: a, name: c, inputsCode: n, blockCode: o, outputType: s };
    }
    throw Error(`THREE.WGSLNodeFunction: Function is not a WGSL code.`);
  },
  vF = class extends cM {
    constructor(e) {
      let { type: t, inputs: n, name: r, inputsCode: i, blockCode: a, outputType: o } = _F(e);
      (super(t, n, r), (this.inputsCode = i), (this.blockCode = a), (this.outputType = o));
    }
    getCode(e = this.name) {
      let t = this.outputType === `void` ? `` : `-> ` + this.outputType;
      return `fn ${e} ( ${this.inputsCode.trim()} ) ${t}` + this.blockCode;
    }
  },
  yF = class extends sM {
    parseFunction(e) {
      return new vF(e);
    }
  },
  bF = { [Qc.READ_ONLY]: `read`, [Qc.WRITE_ONLY]: `write`, [Qc.READ_WRITE]: `read_write` },
  xF = { [o]: `repeat`, [s]: `clamp`, [c]: `mirror` },
  SF = { vertex: JN.VERTEX, fragment: JN.FRAGMENT, compute: JN.COMPUTE },
  CF = { instance: !0, swizzleAssign: !1, storageBuffer: !0 },
  wF = { "^^": `tsl_xor` },
  TF = {
    float: `f32`,
    int: `i32`,
    uint: `u32`,
    bool: `bool`,
    color: `vec3<f32>`,
    vec2: `vec2<f32>`,
    ivec2: `vec2<i32>`,
    uvec2: `vec2<u32>`,
    bvec2: `vec2<bool>`,
    vec3: `vec3<f32>`,
    ivec3: `vec3<i32>`,
    uvec3: `vec3<u32>`,
    bvec3: `vec3<bool>`,
    vec4: `vec4<f32>`,
    ivec4: `vec4<i32>`,
    uvec4: `vec4<u32>`,
    bvec4: `vec4<bool>`,
    mat2: `mat2x2<f32>`,
    mat3: `mat3x3<f32>`,
    mat4: `mat4x4<f32>`,
  },
  EF = {},
  DF = {
    tsl_xor: new sD(`fn tsl_xor( a : bool, b : bool ) -> bool { return ( a || b ) && !( a && b ); }`),
    mod_float: new sD(`fn tsl_mod_float( x : f32, y : f32 ) -> f32 { return x - y * floor( x / y ); }`),
    mod_vec2: new sD(`fn tsl_mod_vec2( x : vec2f, y : vec2f ) -> vec2f { return x - y * floor( x / y ); }`),
    mod_vec3: new sD(`fn tsl_mod_vec3( x : vec3f, y : vec3f ) -> vec3f { return x - y * floor( x / y ); }`),
    mod_vec4: new sD(`fn tsl_mod_vec4( x : vec4f, y : vec4f ) -> vec4f { return x - y * floor( x / y ); }`),
    equals_bool: new sD(`fn tsl_equals_bool( a : bool, b : bool ) -> bool { return a == b; }`),
    equals_bvec2: new sD(
      `fn tsl_equals_bvec2( a : vec2f, b : vec2f ) -> vec2<bool> { return vec2<bool>( a.x == b.x, a.y == b.y ); }`,
    ),
    equals_bvec3: new sD(
      `fn tsl_equals_bvec3( a : vec3f, b : vec3f ) -> vec3<bool> { return vec3<bool>( a.x == b.x, a.y == b.y, a.z == b.z ); }`,
    ),
    equals_bvec4: new sD(
      `fn tsl_equals_bvec4( a : vec4f, b : vec4f ) -> vec4<bool> { return vec4<bool>( a.x == b.x, a.y == b.y, a.z == b.z, a.w == b.w ); }`,
    ),
    repeatWrapping_float: new sD(
      `fn tsl_repeatWrapping_float( coord: f32 ) -> f32 { return fract( coord ); }`,
    ),
    mirrorWrapping_float: new sD(
      `fn tsl_mirrorWrapping_float( coord: f32 ) -> f32 { let mirrored = fract( coord * 0.5 ) * 2.0; return 1.0 - abs( 1.0 - mirrored ); }`,
    ),
    clampWrapping_float: new sD(
      `fn tsl_clampWrapping_float( coord: f32 ) -> f32 { return clamp( coord, 0.0, 1.0 ); }`,
    ),
    inverse_mat2: new sD(`
fn tsl_inverse_mat2( m : mat2x2<f32> ) -> mat2x2<f32> {

	let det = m[ 0 ][ 0 ] * m[ 1 ][ 1 ] - m[ 0 ][ 1 ] * m[ 1 ][ 0 ];

	return mat2x2<f32>(
		m[ 1 ][ 1 ], - m[ 0 ][ 1 ],
		- m[ 1 ][ 0 ], m[ 0 ][ 0 ]
	) * ( 1.0 / det );

}
`),
    inverse_mat3: new sD(`
fn tsl_inverse_mat3( m : mat3x3<f32> ) -> mat3x3<f32> {

	let a00 = m[ 0 ][ 0 ]; let a01 = m[ 0 ][ 1 ]; let a02 = m[ 0 ][ 2 ];
	let a10 = m[ 1 ][ 0 ]; let a11 = m[ 1 ][ 1 ]; let a12 = m[ 1 ][ 2 ];
	let a20 = m[ 2 ][ 0 ]; let a21 = m[ 2 ][ 1 ]; let a22 = m[ 2 ][ 2 ];

	let b01 = a22 * a11 - a12 * a21;
	let b11 = - a22 * a10 + a12 * a20;
	let b21 = a21 * a10 - a11 * a20;

	let det = a00 * b01 + a01 * b11 + a02 * b21;

	return mat3x3<f32>(
		b01, ( - a22 * a01 + a02 * a21 ), ( a12 * a01 - a02 * a11 ),
		b11, ( a22 * a00 - a02 * a20 ), ( - a12 * a00 + a02 * a10 ),
		b21, ( - a21 * a00 + a01 * a20 ), ( a11 * a00 - a01 * a10 )
	) * ( 1.0 / det );

}
`),
    inverse_mat4: new sD(`
fn tsl_inverse_mat4( m : mat4x4<f32> ) -> mat4x4<f32> {

	let a00 = m[ 0 ][ 0 ]; let a01 = m[ 0 ][ 1 ]; let a02 = m[ 0 ][ 2 ]; let a03 = m[ 0 ][ 3 ];
	let a10 = m[ 1 ][ 0 ]; let a11 = m[ 1 ][ 1 ]; let a12 = m[ 1 ][ 2 ]; let a13 = m[ 1 ][ 3 ];
	let a20 = m[ 2 ][ 0 ]; let a21 = m[ 2 ][ 1 ]; let a22 = m[ 2 ][ 2 ]; let a23 = m[ 2 ][ 3 ];
	let a30 = m[ 3 ][ 0 ]; let a31 = m[ 3 ][ 1 ]; let a32 = m[ 3 ][ 2 ]; let a33 = m[ 3 ][ 3 ];

	let b00 = a00 * a11 - a01 * a10;
	let b01 = a00 * a12 - a02 * a10;
	let b02 = a00 * a13 - a03 * a10;
	let b03 = a01 * a12 - a02 * a11;
	let b04 = a01 * a13 - a03 * a11;
	let b05 = a02 * a13 - a03 * a12;
	let b06 = a20 * a31 - a21 * a30;
	let b07 = a20 * a32 - a22 * a30;
	let b08 = a20 * a33 - a23 * a30;
	let b09 = a21 * a32 - a22 * a31;
	let b10 = a21 * a33 - a23 * a31;
	let b11 = a22 * a33 - a23 * a32;

	let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;

	return mat4x4<f32>(
		a11 * b11 - a12 * b10 + a13 * b09,
		a02 * b10 - a01 * b11 - a03 * b09,
		a31 * b05 - a32 * b04 + a33 * b03,
		a22 * b04 - a21 * b05 - a23 * b03,
		a12 * b08 - a10 * b11 - a13 * b07,
		a00 * b11 - a02 * b08 + a03 * b07,
		a32 * b02 - a30 * b05 - a33 * b01,
		a20 * b05 - a22 * b02 + a23 * b01,
		a10 * b10 - a11 * b08 + a13 * b06,
		a01 * b08 - a00 * b10 - a03 * b06,
		a30 * b04 - a31 * b02 + a33 * b00,
		a21 * b02 - a20 * b04 - a23 * b00,
		a11 * b07 - a10 * b09 - a12 * b06,
		a00 * b09 - a01 * b07 + a02 * b06,
		a31 * b01 - a30 * b03 - a32 * b00,
		a20 * b03 - a21 * b01 + a22 * b00
	) * ( 1.0 / det );

}
`),
    biquadraticTexture: new sD(`
fn tsl_biquadraticTexture( map : texture_2d<f32>, coord : vec2f, iRes : vec2u, level : u32 ) -> vec4f {

	let res = vec2f( iRes );

	let uvScaled = coord * res;
	let uvWrapping = ( ( uvScaled % res ) + res ) % res;

	// https://www.shadertoy.com/view/WtyXRy

	let uv = uvWrapping - 0.5;
	let iuv = floor( uv );
	let f = fract( uv );

	let rg1 = textureLoad( map, vec2u( iuv + vec2( 0.5, 0.5 ) ) % iRes, level );
	let rg2 = textureLoad( map, vec2u( iuv + vec2( 1.5, 0.5 ) ) % iRes, level );
	let rg3 = textureLoad( map, vec2u( iuv + vec2( 0.5, 1.5 ) ) % iRes, level );
	let rg4 = textureLoad( map, vec2u( iuv + vec2( 1.5, 1.5 ) ) % iRes, level );

	return mix( mix( rg1, rg2, f.x ), mix( rg3, rg4, f.x ), f.y );

}
`),
    biquadraticTextureArray: new sD(`
fn tsl_biquadraticTexture_array( map : texture_2d_array<f32>, coord : vec2f, iRes : vec2u, layer : u32, level : u32 ) -> vec4f {

	let res = vec2f( iRes );

	let uvScaled = coord * res;
	let uvWrapping = ( ( uvScaled % res ) + res ) % res;

	// https://www.shadertoy.com/view/WtyXRy

	let uv = uvWrapping - 0.5;
	let iuv = floor( uv );
	let f = fract( uv );

	let rg1 = textureLoad( map, vec2u( iuv + vec2( 0.5, 0.5 ) ) % iRes, layer, level );
	let rg2 = textureLoad( map, vec2u( iuv + vec2( 1.5, 0.5 ) ) % iRes, layer, level );
	let rg3 = textureLoad( map, vec2u( iuv + vec2( 0.5, 1.5 ) ) % iRes, layer, level );
	let rg4 = textureLoad( map, vec2u( iuv + vec2( 1.5, 1.5 ) ) % iRes, layer, level );

	return mix( mix( rg1, rg2, f.x ), mix( rg3, rg4, f.x ), f.y );

}
`),
  },
  OF = {
    dFdx: `dpdx`,
    dFdy: `- dpdy`,
    mod_float: `tsl_mod_float`,
    mod_vec2: `tsl_mod_vec2`,
    mod_vec3: `tsl_mod_vec3`,
    mod_vec4: `tsl_mod_vec4`,
    equals_bool: `tsl_equals_bool`,
    equals_bvec2: `tsl_equals_bvec2`,
    equals_bvec3: `tsl_equals_bvec3`,
    equals_bvec4: `tsl_equals_bvec4`,
    inverse_mat2: `tsl_inverse_mat2`,
    inverse_mat3: `tsl_inverse_mat3`,
    inverse_mat4: `tsl_inverse_mat4`,
    inversesqrt: `inverseSqrt`,
    faceforward: `faceForward`,
    bitcast: `bitcast<f32>`,
    floatpack_snorm_2x16: `pack2x16snorm`,
    floatpack_unorm_2x16: `pack2x16unorm`,
    floatpack_float16_2x16: `pack2x16float`,
    floatpack_snorm_4x8: `pack4x8snorm`,
    floatpack_unorm_4x8: `pack4x8unorm`,
    floatunpack_snorm_2x16: `unpack2x16snorm`,
    floatunpack_unorm_2x16: `unpack2x16unorm`,
    floatunpack_float16_2x16: `unpack2x16float`,
    floatunpack_snorm_4x8: `unpack4x8snorm`,
    floatunpack_unorm_4x8: `unpack4x8unorm`,
  },
  kF = new Set(
    `alias.break.case.const.const_assert.continue.continuing.default.diagnostic.discard.else.enable.false.fn.for.if.let.loop.override.requires.return.struct.switch.true.var.while.NULL.Self.abstract.active.alignas.alignof.as.asm.asm_fragment.async.attribute.auto.await.become.binding_array.cast.catch.class.co_await.co_return.co_yield.coherent.column_major.common.compile.compile_fragment.concept.const_cast.consteval.constexpr.constinit.crate.debugger.decltype.delete.demote.demote_to_helper.do.dynamic_cast.enum.explicit.export.extends.extern.external.fallthrough.filter.final.finally.friend.from.fxgroup.get.goto.groupshared.highp.impl.implements.import.inline.instanceof.interface.layout.lowp.macro.macro_rules.match.mediump.meta.mod.module.move.mut.mutable.namespace.new.nil.noexcept.noinline.nointerpolation.non_coherent.noncoherent.noperspective.null.nullptr.of.operator.package.packoffset.partition.pass.patch.pixelfragment.precise.precision.premerge.priv.protected.pub.public.readonly.ref.regardless.register.reinterpret_cast.require.resource.restrict.self.set.shared.sizeof.smooth.snorm.static.static_assert.static_cast.std.subroutine.super.target.template.this.thread_local.throw.trait.try.type.typedef.typeid.typename.typeof.union.unless.unorm.unsafe.unsized.use.using.varying.virtual.volatile.wgsl.where.with.writeonly.yield.main`.split(
      `.`,
    ),
  ),
  AF = ``;
(typeof navigator < `u` && /Firefox|Deno/g.test(navigator.userAgent)) !== !0 &&
  (AF += `diagnostic( off, derivative_uniformity );
`);
var jF = class extends Kj {
    constructor(e, t) {
      (super(e, t, new yF()),
        (this.uniformGroups = {}),
        (this.uniformGroupsBindings = {}),
        (this.builtins = {}),
        (this.directives = {}),
        (this.scopedArrays = new Map()),
        (this.allowEarlyReturns = !0),
        (this.allowGlobalVariables = !0));
    }
    _generateTextureSample(e, t, n, r, i, a = this.shaderStage) {
      return a === `fragment`
        ? r
          ? i
            ? `textureSample( ${t}, ${t}_sampler, ${n}, ${r}, ${i} )`
            : `textureSample( ${t}, ${t}_sampler, ${n}, ${r} )`
          : i
            ? `textureSample( ${t}, ${t}_sampler, ${n}, ${i} )`
            : `textureSample( ${t}, ${t}_sampler, ${n} )`
        : this.generateTextureSampleLevel(e, t, n, `0`, r);
    }
    generateTextureSampleLevel(e, t, n, r, i, a) {
      return this.isUnfilterable(e) === !1
        ? i
          ? a
            ? `textureSampleLevel( ${t}, ${t}_sampler, ${n}, ${i}, ${r}, ${a} )`
            : `textureSampleLevel( ${t}, ${t}_sampler, ${n}, ${i}, ${r} )`
          : a
            ? `textureSampleLevel( ${t}, ${t}_sampler, ${n}, ${r}, ${a} )`
            : `textureSampleLevel( ${t}, ${t}_sampler, ${n}, ${r} )`
        : this.isFilteredTexture(e)
          ? this.generateFilteredTexture(e, t, n, a, r, i)
          : this.generateTextureLod(e, t, n, i, a, r);
    }
    generateWrapFunction(e) {
      let t = `tsl_coord_${xF[e.wrapS]}S_${xF[e.wrapT]}T_${e.is3DTexture || e.isData3DTexture ? `3d` : `2d`}`,
        n = EF[t];
      if (n === void 0) {
        let r = [],
          i = e.is3DTexture || e.isData3DTexture ? `vec3f` : `vec2f`,
          a = `fn ${t}( coord : ${i} ) -> ${i} {\n\n\treturn ${i}(\n`,
          o = (e, t) => {
            e === 1e3
              ? (r.push(DF.repeatWrapping_float), (a += `\t\ttsl_repeatWrapping_float( coord.${t} )`))
              : e === 1001
                ? (r.push(DF.clampWrapping_float), (a += `\t\ttsl_clampWrapping_float( coord.${t} )`))
                : e === 1002
                  ? (r.push(DF.mirrorWrapping_float), (a += `\t\ttsl_mirrorWrapping_float( coord.${t} )`))
                  : ((a += `\t\tcoord.${t}`),
                    Et(`WebGPURenderer: Unsupported texture wrap type "${e}" for vertex shader.`));
          };
        (o(e.wrapS, `x`),
          (a += `,
`),
          o(e.wrapT, `y`),
          (e.is3DTexture || e.isData3DTexture) &&
            ((a += `,
`),
            o(e.wrapR, `z`)),
          (a += `
	);

}
`),
          (EF[t] = n = new sD(a, r)));
      }
      return (n.build(this), t);
    }
    generateArrayDeclaration(e, t) {
      return `array< ${this.getType(e)}, ${t} >`;
    }
    generateTextureDimension(e, t, n) {
      let r = this.getDataFromNode(e, this.shaderStage, this.cache);
      r.dimensionsSnippet === void 0 && (r.dimensionsSnippet = {});
      let i = r.dimensionsSnippet[n];
      if (r.dimensionsSnippet[n] === void 0) {
        let a,
          o,
          { primarySamples: s } = this.renderer.backend.utils.getTextureSampleData(e),
          c = s > 1;
        ((o = e.is3DTexture || e.isData3DTexture ? `vec3<u32>` : `vec2<u32>`),
          (a = c || e.isStorageTexture ? t : `${t}${n ? `, u32( ${n} )` : ``}`),
          (i = new Ap(new Tm(`textureDimensions( ${a} )`, o))),
          (r.dimensionsSnippet[n] = i),
          (e.isArrayTexture || e.isDataArrayTexture || e.is3DTexture || e.isData3DTexture) &&
            (r.arrayLayerCount = new Ap(new Tm(`textureNumLayers(${t})`, `u32`))),
          e.isTextureCube && (r.cubeFaceCount = new Ap(new Tm(`6u`, `u32`))));
      }
      return i.build(this);
    }
    generateTextureSize(e, t, n) {
      let { primarySamples: r } = this.renderer.backend.utils.getTextureSampleData(e);
      return `textureDimensions( ${r > 1 || e.isStorageTexture ? t : `${t}, ${n}`} )`;
    }
    generateFilteredTexture(e, t, n, r, i = `0u`, a) {
      let o = this.generateWrapFunction(e),
        s = this.generateTextureDimension(e, t, i);
      return (
        r && (n = `${n} + vec2<f32>(${r}) / ${s}`),
        a
          ? (this._include(`biquadraticTextureArray`),
            `tsl_biquadraticTexture_array( ${t}, ${o}( ${n} ), ${s}, u32( ${a} ), u32( ${i} ) )`)
          : (this._include(`biquadraticTexture`),
            `tsl_biquadraticTexture( ${t}, ${o}( ${n} ), ${s}, u32( ${i} ) )`)
      );
    }
    generateTextureLod(e, t, n, r, i, a = `0u`) {
      if (e.isCubeTexture === !0) {
        i && (n = `${n} + vec3<f32>(${i})`);
        let r = e.isDepthTexture ? `u32` : `f32`;
        return `textureSampleLevel( ${t}, ${t}_sampler, ${n}, ${r}( ${a} ) )`;
      }
      let o = this.generateWrapFunction(e),
        s = this.generateTextureDimension(e, t, a),
        c = e.is3DTexture || e.isData3DTexture ? `vec3` : `vec2`,
        l = c === `vec3` ? `vec3<u32>( 1, 1, 1 )` : `vec2<u32>( 1, 1 )`;
      i && (n = `${n} + ${c}<f32>(${i}) / ${c}<f32>( ${s} )`);
      let u = `${c}<f32>( 0 )`,
        d = `${c}<f32>( ${s} - ${l} )`;
      return (
        (n = `${c}<u32>( clamp( floor( ${o}( ${n} ) * ${c}<f32>( ${s} ) ), ${u}, ${d} ) )`),
        this.generateTextureLoad(e, t, n, a, r, null)
      );
    }
    generateStorageTextureLoad(e, t, n, r, i, a) {
      a && (n = `${n} + ${a}`);
      let o;
      return ((o = i ? `textureLoad( ${t}, ${n}, ${i} )` : `textureLoad( ${t}, ${n} )`), o);
    }
    generateTextureLoad(e, t, n, r, i, a) {
      (r === null && (r = `0u`), a && (n = `${n} + ${a}`));
      let o;
      return (
        i
          ? (o = `textureLoad( ${t}, ${n}, ${i}, u32( ${r} ) )`)
          : ((o = `textureLoad( ${t}, ${n}, u32( ${r} ) )`),
            this.renderer.backend.compatibilityMode && e.isDepthTexture && (o += `.x`)),
        o
      );
    }
    generateTextureStore(e, t, n, r, i) {
      let a;
      return ((a = r ? `textureStore( ${t}, ${n}, ${r}, ${i} )` : `textureStore( ${t}, ${n}, ${i} )`), a);
    }
    isSampleCompare(e) {
      return (
        e.isDepthTexture === !0 &&
        e.compareFunction !== null &&
        this.renderer.hasCompatibility(_t.TEXTURE_COMPARE)
      );
    }
    isUnfilterable(e) {
      return (
        this.getComponentTypeFromTexture(e) !== `float` ||
        (!this.isAvailable(`float32Filterable`) && e.type === 1015) ||
        (this.isSampleCompare(e) === !1 && e.minFilter === 1003 && e.magFilter === 1003) ||
        this.renderer.backend.utils.getTextureSampleData(e).primarySamples > 1 ||
        (e.normalized === !0 && (e.type === 1011 || e.type === 1012))
      );
    }
    generateTexture(e, t, n, r, i, a = this.shaderStage) {
      let o = null;
      return (
        (o = this.isUnfilterable(e)
          ? this.generateTextureLod(e, t, n, r, i, `0`, a)
          : this._generateTextureSample(e, t, n, r, i, a)),
        o
      );
    }
    generateTextureGrad(e, t, n, r, i, a, o = this.shaderStage) {
      if (o === `fragment`)
        return i
          ? a
            ? `textureSampleGrad( ${t}, ${t}_sampler, ${n}, ${i}, ${r[0]}, ${r[1]}, ${a} )`
            : `textureSampleGrad( ${t}, ${t}_sampler, ${n}, ${i}, ${r[0]}, ${r[1]} )`
          : a
            ? `textureSampleGrad( ${t}, ${t}_sampler, ${n}, ${r[0]}, ${r[1]}, ${a} )`
            : `textureSampleGrad( ${t}, ${t}_sampler, ${n}, ${r[0]}, ${r[1]} )`;
      Dt(`WebGPURenderer: THREE.TextureNode.gradient() does not support ${o} shader.`);
    }
    generateTextureCompare(e, t, n, r, i, a, o = this.shaderStage) {
      if (o === `fragment`)
        return e.isDepthTexture === !0 && e.isArrayTexture === !0
          ? a
            ? `textureSampleCompare( ${t}, ${t}_sampler, ${n}, ${i}, ${r}, ${a} )`
            : `textureSampleCompare( ${t}, ${t}_sampler, ${n}, ${i}, ${r} )`
          : a
            ? `textureSampleCompare( ${t}, ${t}_sampler, ${n}, ${r}, ${a} )`
            : `textureSampleCompare( ${t}, ${t}_sampler, ${n}, ${r} )`;
      Dt(`WebGPURenderer: THREE.DepthTexture.compareFunction() does not support ${o} shader.`);
    }
    generateTextureGather(e, t, n, r, i, a) {
      let o = e.isDepthTexture === !0 ? `` : `${r}, `;
      return i
        ? a
          ? `textureGather( ${o}${t}, ${t}_sampler, ${n}, ${i}, ${a} )`
          : `textureGather( ${o}${t}, ${t}_sampler, ${n}, ${i} )`
        : a
          ? `textureGather( ${o}${t}, ${t}_sampler, ${n}, ${a} )`
          : `textureGather( ${o}${t}, ${t}_sampler, ${n})`;
    }
    generateTextureGatherCompare(e, t, n, r, i, a) {
      return i
        ? a
          ? `textureGatherCompare( ${t}, ${t}_sampler, ${n}, ${i}, ${r}, ${a} )`
          : `textureGatherCompare( ${t}, ${t}_sampler, ${n}, ${i}, ${r})`
        : a
          ? `textureGatherCompare( ${t}, ${t}_sampler, ${n}, ${r}, ${a} )`
          : `textureGatherCompare( ${t}, ${t}_sampler, ${n}, ${r})`;
    }
    generateTextureLevel(e, t, n, r, i, a) {
      return this.isUnfilterable(e) === !1
        ? i
          ? a
            ? `textureSampleLevel( ${t}, ${t}_sampler, ${n}, ${i}, ${r}, ${a} )`
            : `textureSampleLevel( ${t}, ${t}_sampler, ${n}, ${i}, ${r} )`
          : a
            ? `textureSampleLevel( ${t}, ${t}_sampler, ${n}, ${r}, ${a} )`
            : `textureSampleLevel( ${t}, ${t}_sampler, ${n}, ${r} )`
        : this.isFilteredTexture(e)
          ? this.generateFilteredTexture(e, t, n, a, r, i)
          : this.generateTextureLod(e, t, n, i, a, r);
    }
    generateTextureBias(e, t, n, r, i, a, o = this.shaderStage) {
      if (o === `fragment`)
        return i
          ? a
            ? `textureSampleBias( ${t}, ${t}_sampler, ${n}, ${i}, ${r}, ${a} )`
            : `textureSampleBias( ${t}, ${t}_sampler, ${n}, ${i}, ${r} )`
          : a
            ? `textureSampleBias( ${t}, ${t}_sampler, ${n}, ${r}, ${a} )`
            : `textureSampleBias( ${t}, ${t}_sampler, ${n}, ${r} )`;
      Dt(`WebGPURenderer: THREE.TextureNode.biasNode does not support ${o} shader.`);
    }
    getPropertyName(e, t = this.shaderStage) {
      if (e.isNodeVarying === !0 && e.needsInterpolation === !0) {
        if (t === `vertex`) return `varyings.${e.name}`;
      } else if (e.isNodeUniform === !0) {
        let t = e.name,
          n = e.type;
        return n === `texture` ||
          n === `cubeTexture` ||
          n === `cubeDepthTexture` ||
          n === `storageTexture` ||
          n === `texture3D`
          ? t
          : n === `buffer` || n === `storageBuffer` || n === `indirectStorageBuffer`
            ? this.isCustomStruct(e)
              ? t
              : t + `.value`
            : e.groupNode.name + `.` + t;
      }
      return super.getPropertyName(e);
    }
    isReservedKeyword(e) {
      return kF.has(e);
    }
    getOutputStructName() {
      return `output`;
    }
    getFunctionOperator(e) {
      let t = wF[e];
      return t === void 0 ? null : (this._include(t), t);
    }
    getNodeAccess(e, t) {
      return t === `compute`
        ? e.access
        : e.isAtomic === !0
          ? t === `vertex`
            ? (Et(
                `WebGPURenderer: Atomic operations are not supported in the vertex stage. They are only available in the fragment and compute stages.`,
              ),
              Qc.READ_ONLY)
            : Qc.READ_WRITE
          : Qc.READ_ONLY;
    }
    getStorageAccess(e, t) {
      return bF[this.getNodeAccess(e, t)];
    }
    getUniformFromNode(e, t, n, r = null) {
      let i = super.getUniformFromNode(e, t, n, r),
        a = this.getDataFromNode(e, n, this.globalCache);
      if (a.uniformGPU === void 0) {
        let o,
          s = e.groupNode,
          c = s.name,
          l = this.getBindGroupArray(c, n);
        if (
          t === `texture` ||
          t === `cubeTexture` ||
          t === `cubeDepthTexture` ||
          t === `storageTexture` ||
          t === `texture3D`
        ) {
          let r = null,
            a = this.getNodeAccess(e, n);
          if (
            (t === `texture` || t === `storageTexture`
              ? (r = e.value.is3DTexture === !0 ? new pN(i.name, i.node, s, a) : new dN(i.name, i.node, s, a))
              : t === `cubeTexture` || t === `cubeDepthTexture`
                ? (r = new fN(i.name, i.node, s, a))
                : t === `texture3D` && (r = new pN(i.name, i.node, s, a)),
            (r.store = e.isStorageTextureNode === !0),
            (r.mipLevel = r.store ? e.mipLevel : 0),
            r.setVisibility(SF[n]),
            e.value.isCubeTexture === !0 ||
              (this.isUnfilterable(e.value) === !1 && r.store === !1) ||
              e.gatherNode !== null)
          ) {
            let e = new _P(`${i.name}_sampler`, i.node, s);
            (e.setVisibility(SF[n]), l.push(e, r), (o = [e, r]));
          } else (l.push(r), (o = [r]));
        } else if (t === `buffer` || t === `storageBuffer` || t === `indirectStorageBuffer`) {
          let a = this.getSharedDataFromNode(e),
            c = a.buffer;
          (c === void 0 && ((c = new (t === `buffer` ? nN : bP)(e, s)), (a.buffer = c)),
            c.setVisibility(c.getVisibility() | SF[n]),
            l.push(c),
            (o = c),
            (i.name = r || `NodeBuffer_` + i.id));
        } else {
          let e = this.uniformGroups[c];
          (e === void 0 &&
            ((e = new sN(c, s)),
            e.setVisibility(JN.VERTEX | JN.FRAGMENT | JN.COMPUTE),
            (this.uniformGroups[c] = e)),
            l.indexOf(e) === -1 && l.push(e),
            (o = this.getNodeUniform(i, t)));
          let n = o.name;
          e.uniforms.some((e) => e.name === n) || e.addUniform(o);
        }
        a.uniformGPU = o;
      }
      return i;
    }
    getBuiltin(e, t, n, r = this.shaderStage) {
      let i = this.builtins[r] || (this.builtins[r] = new Map());
      return (i.has(e) === !1 && i.set(e, { name: e, property: t, type: n }), t);
    }
    hasBuiltin(e, t = this.shaderStage) {
      return this.builtins[t] !== void 0 && this.builtins[t].has(e);
    }
    getVertexIndex() {
      return this.shaderStage === `vertex`
        ? this.getBuiltin(`vertex_index`, `vertexIndex`, `u32`, `attribute`)
        : `vertexIndex`;
    }
    buildFunctionCode(e) {
      let t = e.layout,
        n = this.flowShaderNode(e),
        r = [];
      for (let e of t.inputs) r.push(e.name + ` : ` + this.getType(e.type));
      let i = `fn ${t.name}( ${r.join(`, `)} ) -> ${this.getType(t.type)} {
${n.vars}
${n.code}
`;
      return (
        n.result && (i += `\treturn ${n.result};\n`),
        (i += `
}
`),
        i
      );
    }
    getInstanceIndex() {
      return this.shaderStage === `vertex`
        ? this.getBuiltin(`instance_index`, `instanceIndex`, `u32`, `attribute`)
        : `instanceIndex`;
    }
    getInvocationLocalIndex() {
      return this.getBuiltin(`local_invocation_index`, `invocationLocalIndex`, `u32`, `attribute`);
    }
    getSubgroupSize() {
      return (this.enableSubGroups(), this.getBuiltin(`subgroup_size`, `subgroupSize`, `u32`, `attribute`));
    }
    getInvocationSubgroupIndex() {
      return (
        this.enableSubGroups(),
        this.getBuiltin(`subgroup_invocation_id`, `invocationSubgroupIndex`, `u32`, `attribute`)
      );
    }
    getSubgroupIndex() {
      return (this.enableSubGroups(), this.getBuiltin(`subgroup_id`, `subgroupIndex`, `u32`, `attribute`));
    }
    getDrawIndex() {
      return null;
    }
    getFrontFacing() {
      return this.getBuiltin(`front_facing`, `isFront`, `bool`);
    }
    getFragCoord() {
      return this.getBuiltin(`position`, `fragCoord`, `vec4<f32>`) + `.xy`;
    }
    getFragDepth() {
      return `output.` + this.getBuiltin(`frag_depth`, `depth`, `f32`, `output`);
    }
    getClipDistance() {
      return `varyings.hw_clip_distances`;
    }
    isFlipY() {
      return !1;
    }
    enableDirective(e, t = this.shaderStage) {
      (this.directives[t] || (this.directives[t] = new Set())).add(e);
    }
    getDirectives(e) {
      let t = [],
        n = this.directives[e];
      if (n !== void 0) for (let e of n) t.push(`enable ${e};`);
      return t.join(`
`);
    }
    enableSubGroups() {
      this.enableDirective(`subgroups`);
    }
    enableSubgroupsF16() {
      this.enableDirective(`subgroups-f16`);
    }
    enableClipDistances() {
      this.enableDirective(`clip_distances`);
    }
    enableShaderF16() {
      this.enableDirective(`f16`);
    }
    enableDualSourceBlending() {
      this.enableDirective(`dual_source_blending`);
    }
    enableHardwareClipping(e) {
      (this.enableClipDistances(),
        this.getBuiltin(`clip_distances`, `hw_clip_distances`, `array<f32, ${e} >`, `vertex`));
    }
    getBuiltins(e) {
      let t = [],
        n = this.builtins[e];
      if (n !== void 0)
        for (let { name: e, property: r, type: i } of n.values()) t.push(`@builtin( ${e} ) ${r} : ${i}`);
      return t.join(`,
	`);
    }
    getScopedArray(e, t, n, r, i) {
      return (
        this.scopedArrays.has(e) === !1 &&
          this.scopedArrays.set(e, { name: e, scope: t, bufferType: n, bufferCount: r, isAtomic: i }),
        e
      );
    }
    getScopedArrays(e) {
      if (e !== `compute`) return;
      let t = [];
      for (let {
        name: e,
        scope: n,
        bufferType: r,
        bufferCount: i,
        isAtomic: a,
      } of this.scopedArrays.values()) {
        let o = this.getType(r);
        (a === !0 && (o = `atomic<${o}>`), t.push(`var<${n}> ${e}: array< ${o}, ${i} >;`));
      }
      return t.join(`
`);
    }
    getAttributes(e) {
      let t = [];
      if (
        (e === `compute` &&
          (this.getBuiltin(`global_invocation_id`, `globalId`, `vec3<u32>`, `attribute`),
          this.getBuiltin(`workgroup_id`, `workgroupId`, `vec3<u32>`, `attribute`),
          this.getBuiltin(`local_invocation_id`, `localId`, `vec3<u32>`, `attribute`),
          this.getBuiltin(`num_workgroups`, `numWorkgroups`, `vec3<u32>`, `attribute`),
          this.renderer.hasFeature(`subgroups`) &&
            (this.enableDirective(`subgroups`, e),
            this.getBuiltin(`subgroup_size`, `subgroupSize`, `u32`, `attribute`))),
        e === `vertex` || e === `compute`)
      ) {
        let e = this.getBuiltins(`attribute`);
        e && t.push(e);
        let n = this.getAttributesArray();
        for (let e = 0, r = n.length; e < r; e++) {
          let r = n[e],
            i = r.name,
            a = this.getType(r.type);
          t.push(`@location( ${e} ) ${i} : ${a}`);
        }
      }
      return t.join(`,
	`);
    }
    getStructMembers(e) {
      let t = [];
      for (let n of e.members) {
        let r = e.output ? `@location( ` + n.index + ` ) ` : ``,
          i = this.getType(n.type);
        (n.atomic && (i = `atomic< ` + i + ` >`), t.push(`\t${r + n.name} : ${i}`));
      }
      return (
        e.output && t.push(`\t${this.getBuiltins(`output`)}`),
        t.join(`,
`)
      );
    }
    getStructs(e) {
      let t = ``,
        n = this.structs[e];
      if (n.length > 0) {
        let e = [];
        for (let t of n) {
          let n = `struct ${t.name} {\n`;
          ((n += this.getStructMembers(t)),
            (n += `
};`),
            e.push(n));
        }
        t =
          `
` +
          e.join(`

`) +
          `
`;
      }
      return t;
    }
    getVar(e, t, n = null, r = ``) {
      let i = `var${r} ${t} : `;
      return ((i += n === null ? this.getType(e) : this.generateArrayDeclaration(e, n)), i);
    }
    getVars(e, t = !1) {
      let n = ``;
      t && (n = `<private>`);
      let r = [],
        i = this.vars[e];
      if (i !== void 0) for (let e of i) r.push(`${this.getVar(e.type, e.name, e.count, n)};`);
      return t
        ? r.join(`
`)
        : `\n\t${r.join(`
	`)}\n`;
    }
    getVaryings(e) {
      let t = [];
      if (
        (e === `vertex` && this.getBuiltin(`position`, `builtinClipSpace`, `vec4<f32>`, `vertex`),
        e === `vertex` || e === `fragment`)
      ) {
        let n = this.varyings,
          r = this.vars[e],
          i = 0;
        for (let a = 0; a < n.length; a++) {
          let o = n[a];
          if (o.needsInterpolation) {
            let e = `@location( ${i++} )`;
            if (o.interpolationType) {
              let t = o.interpolationSampling === null ? ` )` : `, ${o.interpolationSampling} )`;
              e += ` @interpolate( ${o.interpolationType}${t}`;
            } else /^(int|uint|ivec|uvec)/.test(o.type) && (e += ` @interpolate(flat, either)`);
            t.push(`${e} ${o.name} : ${this.getType(o.type)}`);
          } else e === `vertex` && r.includes(o) === !1 && r.push(o);
        }
      }
      let n = this.getBuiltins(e);
      n && t.push(n);
      let r = t.join(`,
	`);
      return e === `vertex` ? this._getWGSLStruct(`VaryingsStruct`, `	` + r) : r;
    }
    isCustomStruct(e) {
      let t = e.value,
        n = e.node,
        r = (t.isBufferAttribute || t.isInstancedBufferAttribute) && n.structTypeNode !== null,
        i =
          n.value &&
          n.value.array &&
          typeof n.value.itemSize == `number` &&
          n.value.array.length > n.value.itemSize;
      return r && !i;
    }
    getUniforms(e) {
      let t = this.renderer.backend,
        n = this.uniforms[e],
        r = [],
        i = [],
        a = [],
        o = {};
      for (let a of n) {
        let n = a.groupNode.name,
          s = this.bindingsIndexes[n];
        if (
          a.type === `texture` ||
          a.type === `cubeTexture` ||
          a.type === `cubeDepthTexture` ||
          a.type === `storageTexture` ||
          a.type === `texture3D`
        ) {
          let n = a.node,
            i = n.value;
          (i.isCubeTexture === !0 ||
            (this.isUnfilterable(i) === !1 && n.isStorageTextureNode !== !0) ||
            n.gatherNode !== null) &&
            (this.isSampleCompare(i) && n.isSampleCompare()
              ? r.push(
                  `@binding( ${s.binding++} ) @group( ${s.group} ) var ${a.name}_sampler : sampler_comparison;`,
                )
              : r.push(`@binding( ${s.binding++} ) @group( ${s.group} ) var ${a.name}_sampler : sampler;`));
          let o,
            c = ``,
            { primarySamples: l } = t.utils.getTextureSampleData(i);
          if ((l > 1 && (c = `_multisampled`), i.isCubeTexture === !0 && i.isDepthTexture === !0))
            o = `texture_depth_cube`;
          else if (i.isCubeTexture === !0) o = `texture_cube<f32>`;
          else if (i.isDepthTexture === !0)
            o =
              t.compatibilityMode && i.compareFunction === null
                ? `texture${c}_2d<f32>`
                : `texture_depth${c}_2d${i.isArrayTexture === !0 ? `_array` : ``}`;
          else if (a.node.isStorageTextureNode === !0) {
            let n = pF(i, t.device),
              r = this.getStorageAccess(a.node, e),
              s = a.node.value.is3DTexture,
              c = a.node.value.isArrayTexture;
            o = `texture_storage_${s ? `3d` : `2d${c ? `_array` : ``}`}<${n}, ${r}>`;
          } else if (
            i.isArrayTexture === !0 ||
            i.isDataArrayTexture === !0 ||
            i.isCompressedArrayTexture === !0
          )
            o = `texture_2d_array<${this.getComponentTypeFromTexture(i).charAt(0)}32>`;
          else if (i.is3DTexture === !0 || i.isData3DTexture === !0)
            o = `texture_3d<${this.getComponentTypeFromTexture(i).charAt(0)}32>`;
          else {
            let e = this.getComponentTypeFromTexture(i).charAt(0);
            o = `texture${c}_2d<${e}32>`;
          }
          r.push(`@binding( ${s.binding++} ) @group( ${s.group} ) var ${a.name} : ${o};`);
        } else if (a.type === `buffer` || a.type === `storageBuffer` || a.type === `indirectStorageBuffer`) {
          let t = a.node,
            n = this.getType(t.getNodeType(this)),
            r = t.bufferCount,
            o = r > 0 && a.type === `buffer` ? `, ` + r : ``,
            c = t.isStorageBufferNode ? `storage, ${this.getStorageAccess(t, e)}` : `uniform`;
          if (this.isCustomStruct(a))
            i.push(`@binding( ${s.binding++} ) @group( ${s.group} ) var<${c}> ${a.name} : ${n};`);
          else {
            let e = `\tvalue : array< ${t.isAtomic ? `atomic<${n}>` : `${n}`}${o} >`;
            i.push(this._getWGSLStructBinding(a.name, e, c, s.binding++, s.group));
          }
        } else {
          let e = a.groupNode.name;
          if (o[e] === void 0) {
            let t = this.uniformGroups[e];
            if (t !== void 0) {
              let n = [];
              for (let e of t.uniforms) {
                let t = e.getType(),
                  r = this.getType(this.getVectorType(t));
                n.push(`\t${e.name} : ${r}`);
              }
              let r = this.uniformGroupsBindings[e];
              (r === void 0 &&
                ((r = { index: s.binding++, id: s.group }), (this.uniformGroupsBindings[e] = r)),
                (o[e] = { index: r.index, id: r.id, snippets: n }));
            }
          }
        }
      }
      for (let e in o) {
        let t = o[e];
        a.push(
          this._getWGSLStructBinding(
            e,
            t.snippets.join(`,
`),
            `uniform`,
            t.index,
            t.id,
          ),
        );
      }
      return [...r, ...i, ...a].join(`
`);
    }
    buildCode() {
      let e = this.material === null ? { compute: {} } : { fragment: {}, vertex: {} };
      this.sortBindingGroups();
      for (let t in e) {
        this.shaderStage = t;
        let n = this.allowGlobalVariables,
          r = e[t];
        ((r.uniforms = this.getUniforms(t)),
          (r.attributes = this.getAttributes(t)),
          (r.varyings = this.getVaryings(t)),
          (r.structs = this.getStructs(t)),
          (r.vars = this.getVars(t, n)),
          (r.codes = this.getCodes(t)),
          (r.directives = this.getDirectives(t)),
          (r.scopedArrays = this.getScopedArrays(t)));
        let i = `// code

`;
        i += this.flowCode[t];
        let a = this.flowNodes[t],
          o = a[a.length - 1],
          s = o.outputNode,
          c = s !== void 0 && s.isOutputStructNode === !0;
        for (let e of a) {
          let n = this.getFlowData(e),
            a = e.name;
          if (
            (a &&
              (i.length > 0 &&
                (i += `
`),
              (i += `\t// flow -> ${a}\n`)),
            (i += `${n.code}\n\t`),
            e === o && t !== `compute`)
          ) {
            if (
              ((i += `// result

	`),
              t === `vertex`)
            )
              i += `varyings.builtinClipSpace = ${n.result};`;
            else if (t === `fragment`) {
              if (c)
                ((r.returnType = s.getNodeType(this)),
                  (r.structs += `var<private> output : ` + r.returnType + `;`),
                  (i += `return ${n.result};`));
              else {
                let e = `\t@location( 0 ) color: ${this.getType(this.getOutputType())}`,
                  t = this.getBuiltins(`output`);
                (t &&
                  (e +=
                    `,
	` + t),
                  (r.returnType = `OutputStruct`),
                  (r.structs += this._getWGSLStruct(`OutputStruct`, e)),
                  (r.structs += `
var<private> output : OutputStruct;`),
                  (i += `output.color = ${this.format(n.result, o.getNodeType(this), this.getOutputType())};\n\n\treturn output;`));
              }
            }
          }
        }
        r.flow = i;
      }
      if (((this.shaderStage = null), this.material !== null))
        ((this.vertexShader = this._getWGSLVertexCode(e.vertex)),
          (this.fragmentShader = this._getWGSLFragmentCode(e.fragment)));
      else {
        let t = this.compute.workgroupSize;
        this.computeShader = this._getWGSLComputeCode(e.compute, t);
      }
    }
    getMethod(e, t = null) {
      let n;
      return (
        t !== null && (n = this._getWGSLMethod(e + `_` + t)),
        n === void 0 && (n = this._getWGSLMethod(e)),
        n || e
      );
    }
    getBitcastMethod(e) {
      return `bitcast<${this.getType(e)}>`;
    }
    getFloatPackingMethod(e, t = `2x16`) {
      return this.getMethod(`floatpack_${e}_${t}`);
    }
    getFloatUnpackingMethod(e, t = `2x16`) {
      return this.getMethod(`floatunpack_${e}_${t}`);
    }
    getTernary(e, t, n) {
      return `select( ${n}, ${t}, ${e} )`;
    }
    getType(e) {
      return TF[e] || e;
    }
    isAvailable(e) {
      let t = CF[e];
      return (
        t === void 0 &&
          (e === `float32Filterable`
            ? (t = this.renderer.hasFeature(`float32-filterable`))
            : e === `clipDistance` && (t = this.renderer.hasFeature(`clip-distances`)),
          (CF[e] = t)),
        t
      );
    }
    _getWGSLMethod(e) {
      return (DF[e] !== void 0 && this._include(e), OF[e]);
    }
    _include(e) {
      let t = DF[e];
      return (t.build(this), this.addInclude(t), t);
    }
    _getWGSLVertexCode(e) {
      return `${this.getSignature()}
// directives
${e.directives}

// structs
${e.structs}

// uniforms
${e.uniforms}

// varyings
${e.varyings}
var<private> varyings : VaryingsStruct;

// vars
${e.vars}

// codes
${e.codes}

@vertex
fn main( ${e.attributes} ) -> VaryingsStruct {

	// flow
	${e.flow}

	return varyings;

}
`;
    }
    _getWGSLFragmentCode(e) {
      return `${this.getSignature()}
// global
${AF}

// structs
${e.structs}

// uniforms
${e.uniforms}

// vars
${e.vars}

// codes
${e.codes}

@fragment
fn main( ${e.varyings} ) -> ${e.returnType} {

	// flow
	${e.flow}

}
`;
    }
    _getWGSLComputeCode(e, t) {
      let [n, r, i] = t;
      return `${this.getSignature()}
// directives
${e.directives}

// system
var<private> instanceIndex : u32;

// locals
${e.scopedArrays}

// structs
${e.structs}

// uniforms
${e.uniforms}

// vars
${this.allowGlobalVariables ? e.vars : ``}

// codes
${e.codes}

@compute @workgroup_size( ${n}, ${r}, ${i} )
fn main( ${e.attributes} ) {

	// local vars
	${this.allowGlobalVariables ? `` : e.vars}

	// system
	instanceIndex = globalId.x
		+ globalId.y * ( ${n} * numWorkgroups.x )
		+ globalId.z * ( ${n} * numWorkgroups.x ) * ( ${r} * numWorkgroups.y );

	// flow
	${e.flow}

}
`;
    }
    _getWGSLStruct(e, t) {
      return `
struct ${e} {
${t}
};`;
    }
    _getWGSLStructBinding(e, t, n, r = 0, i = 0) {
      let a = e + `Struct`;
      return `${this._getWGSLStruct(a, t)}
@binding( ${r} ) @group( ${i} )
var<${n}> ${e} : ${a};`;
    }
  },
  MF = new TP(),
  NF = new EP(),
  PF = new Map([
    [Int8Array, [`sint8`, `snorm8`]],
    [Uint8Array, [`uint8`, `unorm8`]],
    [Int16Array, [`sint16`, `snorm16`]],
    [Uint16Array, [`uint16`, `unorm16`]],
    [Int32Array, [`sint32`]],
    [Uint32Array, [`uint32`]],
    [Float32Array, [`float32`]],
  ]);
typeof Float16Array < `u` && PF.set(Float16Array, [`float16`]);
var FF = new Map([[ei, [`float16`]]]),
  IF = new Map([
    [Int32Array, `sint32`],
    [Uint32Array, `uint32`],
    [Float32Array, `float32`],
  ]),
  LF = class {
    constructor(e) {
      this.backend = e;
    }
    createAttribute(e, t) {
      let n = this._getBufferAttribute(e),
        r = this.backend,
        i = r.get(n),
        a = i.buffer;
      if (a === void 0) {
        let o = r.device,
          s = n.array;
        if (e.normalized === !1 && e.isInterleavedBufferAttribute !== !0) {
          if (s.constructor === Int16Array || s.constructor === Int8Array) s = new Int32Array(s);
          else if (
            (s.constructor === Uint16Array || s.constructor === Uint8Array) &&
            ((s = new Uint32Array(s)), t & GPUBufferUsage.INDEX)
          )
            for (let e = 0; e < s.length; e++) s[e] === 65535 && (s[e] = 4294967295);
        }
        n.array = s;
        let c;
        if ((n.isStorageBufferAttribute || n.isStorageInstancedBufferAttribute) && n.itemSize === 3) c = 4;
        else if (n.itemSize > 1 && (n.itemSize * s.BYTES_PER_ELEMENT) % 4 != 0) {