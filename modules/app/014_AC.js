// bytes 478542-494638 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
var AC = class {
  constructor(e, t, n) {
    ((this.renderItems = []),
      (this.renderItemsIndex = 0),
      (this.opaque = []),
      (this.transparentDoublePass = []),
      (this.transparent = []),
      (this.bundles = []),
      (this.lighting = e),
      (this.lightsNode = e.getNode(t)),
      (this.lightsArray = []),
      (this.scene = t),
      (this.camera = n),
      (this.occlusionQueryCount = 0),
      (this.frameId = -1),
      (this._lastOcclusionObject = null));
  }
  begin() {
    return (
      (this.renderItemsIndex = 0),
      (this.opaque.length = 0),
      (this.transparentDoublePass.length = 0),
      (this.transparent.length = 0),
      (this.bundles.length = 0),
      (this.lightsArray.length = 0),
      (this.occlusionQueryCount = 0),
      this
    );
  }
  getNextRenderItem(e, t, n, r, i, a, o) {
    let s = this.renderItems[this.renderItemsIndex];
    return (
      s === void 0
        ? ((s = {
            id: e.id,
            object: e,
            geometry: t,
            material: n,
            groupOrder: r,
            renderOrder: e.renderOrder,
            z: i,
            group: a,
            clippingContext: o,
          }),
          (this.renderItems[this.renderItemsIndex] = s))
        : ((s.id = e.id),
          (s.object = e),
          (s.geometry = t),
          (s.material = n),
          (s.groupOrder = r),
          (s.renderOrder = e.renderOrder),
          (s.z = i),
          (s.group = a),
          (s.clippingContext = o)),
      this.renderItemsIndex++,
      s
    );
  }
  push(e, t, n, r, i, a, o) {
    this.camera.reversedDepth === !0 && (i = -i);
    let s = this.getNextRenderItem(e, t, n, r, i, a, o);
    (e.occlusionTest === !0 &&
      this._lastOcclusionObject !== e &&
      (this.occlusionQueryCount++, (this._lastOcclusionObject = e)),
      n.transparent === !0 ||
      n.transmission > 0 ||
      (n.transmissionNode && n.transmissionNode.isNode) ||
      (n.backdropNode && n.backdropNode.isNode)
        ? (kC(n) && this.transparentDoublePass.push(s), this.transparent.push(s))
        : this.opaque.push(s));
  }
  unshift(e, t, n, r, i, a, o) {
    let s = this.getNextRenderItem(e, t, n, r, i, a, o);
    n.transparent === !0 ||
    n.transmission > 0 ||
    (n.transmissionNode && n.transmissionNode.isNode) ||
    (n.backdropNode && n.backdropNode.isNode)
      ? (kC(n) && this.transparentDoublePass.unshift(s), this.transparent.unshift(s))
      : this.opaque.unshift(s);
  }
  pushBundle(e) {
    this.bundles.push(e);
  }
  pushLight(e) {
    this.lightsArray.push(e);
  }
  sort(e, t) {
    (this.opaque.length > 1 && this.opaque.sort(e || DC),
      this.transparentDoublePass.length > 1 && this.transparentDoublePass.sort(t || OC),
      this.transparent.length > 1 && this.transparent.sort(t || OC));
  }
  finish() {
    this.lightsNode.setLights(this.lighting.enabled ? this.lightsArray : EC);
    for (let e = this.renderItemsIndex, t = this.renderItems.length; e < t; e++) {
      let t = this.renderItems[e];
      if (t.id === null) break;
      jC(t);
    }
    this._lastOcclusionObject = null;
  }
  clear() {
    for (let e = 0, t = this.renderItems.length; e < t; e++) {
      let t = this.renderItems[e];
      if (t.id === null) break;
      jC(t);
    }
    ((this.opaque.length = 0),
      (this.transparentDoublePass.length = 0),
      (this.transparent.length = 0),
      (this.bundles.length = 0));
  }
};
function jC(e) {
  ((e.id = null),
    (e.object = null),
    (e.geometry = null),
    (e.material = null),
    (e.groupOrder = null),
    (e.renderOrder = null),
    (e.z = null),
    (e.group = null),
    (e.clippingContext = null));
}
var MC = [],
  NC = class {
    constructor() {
      ((this.lists = new rC()), (this._activeLists = new Set()), (this._frameId = -1));
    }
    get(e, t, n) {
      let r = this.lists;
      ((MC[0] = e), (MC[1] = t), (MC[2] = n));
      let i = r.get(MC);
      return (
        i === void 0 && ((i = new AC(n, e, t)), r.set(MC, i)),
        (MC[0] = null),
        (MC[1] = null),
        (MC[2] = null),
        (i.frameId = this._frameId),
        this._activeLists.add(i),
        i
      );
    }
    update(e) {
      if (e !== this._frameId) {
        this._frameId = e;
        for (let t of this._activeLists) e - t.frameId > 10 && (t.clear(), this._activeLists.delete(t));
      }
    }
    dispose() {
      ((this.lists = new rC()), this._activeLists.clear(), (this._frameId = -1));
    }
  },
  PC = 0,
  FC = class {
    constructor() {
      ((this.id = PC++),
        (this.mrt = null),
        (this.color = !0),
        (this.clearColor = !0),
        (this.clearColorValue = { r: 0, g: 0, b: 0, a: 1 }),
        (this.depth = !0),
        (this.clearDepth = !0),
        (this.clearDepthValue = 1),
        (this.stencil = !1),
        (this.clearStencil = !0),
        (this.clearStencilValue = 1),
        (this.viewport = !1),
        (this.viewportValue = new En()),
        (this.scissor = !1),
        (this.scissorValue = new En()),
        (this.renderTarget = null),
        (this.textures = null),
        (this.depthTexture = null),
        (this.activeCubeFace = 0),
        (this.activeMipmapLevel = 0),
        (this.sampleCount = 1),
        (this.width = 0),
        (this.height = 0),
        (this.occlusionQueryCount = 0),
        (this.clippingContext = null),
        (this.camera = null),
        (this.fullscreenPass = !1),
        (this.isRenderContext = !0));
    }
    getCacheKey() {
      return IC(this);
    }
  };
function IC(e) {
  let { textures: t, activeCubeFace: n, activeMipmapLevel: r } = e,
    i = [n, r];
  for (let e of t) i.push(e.id);
  return Nc(i);
}
var LC = class {
    constructor(e) {
      ((this.renderer = e), (this._renderContexts = {}));
    }
    get(e = null, t = null, n = 0) {
      let r;
      if (e === null) r = `default`;
      else {
        let t = e.texture.format,
          n = e.texture.type;
        r = `${e.textures.length}:${t}:${n}:${e.samples}:${e.depthBuffer}:${e.stencilBuffer}`;
      }
      let i = t === null ? `default` : t.id,
        a = r + `-` + i + `-` + n,
        o = this._renderContexts[a];
      return (
        o === void 0 && ((o = new FC()), (o.mrt = t), (this._renderContexts[a] = o)),
        e !== null && (o.sampleCount = e.samples === 0 ? 1 : e.samples),
        (o.clearDepthValue = this.renderer.getClearDepth()),
        (o.clearStencilValue = this.renderer.getClearStencil()),
        o
      );
    }
    dispose() {
      this._renderContexts = {};
    }
  },
  RC = new N(),
  zC = class extends uC {
    constructor(e, t, n) {
      (super(), (this.renderer = e), (this.backend = t), (this.info = n), (this._htmlTextures = new Set()));
    }
    updateRenderTarget(e, t = 0) {
      let n = this.get(e),
        r = e.samples === 0 ? 1 : e.samples,
        i = (n.depthTextureMips ||= {}),
        a = e.textures,
        o = this.getSize(a[0]),
        s = o.width >> t,
        c = o.height >> t,
        l = e.depthTexture || i[t],
        u = e.depthBuffer === !0 || e.stencilBuffer === !0,
        d = !1,
        f = l !== void 0 && l.image !== void 0 && l.image.depth > 1,
        p = o.depth > 1 && (e.useArrayDepthTexture || e.multiview || f);
      (l === void 0 &&
        u &&
        ((l = new Ka()),
        (l.format = e.stencilBuffer ? M : ee),
        (l.type = e.stencilBuffer ? E : x),
        (l.image.width = s),
        (l.image.height = c),
        (l.image.depth = o.depth),
        (l.renderTarget = e),
        (i[t] = l)),
        l && (l.isArrayTexture = p),
        (n.width !== o.width || o.height !== n.height) &&
          ((d = !0),
          l &&
            l.renderTarget === e &&
            ((l.needsUpdate = !0),
            (l.image.width = s),
            (l.image.height = c),
            (l.image.depth = p ? o.depth : 1))),
        (n.width = o.width),
        (n.height = o.height),
        (n.textures = a),
        (n.depthTexture = l || null),
        (n.depth = e.depthBuffer),
        (n.stencil = e.stencilBuffer),
        (n.renderTarget = e),
        n.sampleCount !== r &&
          ((d = !0), l && l.renderTarget === e && (l.needsUpdate = !0), (n.sampleCount = r)));
      let m = { sampleCount: r };
      if (e.isXRRenderTarget !== !0) {
        for (let e = 0; e < a.length; e++) {
          let t = a[e];
          (d && (t.needsUpdate = !0), this.updateTexture(t, m));
        }
        l && this.updateTexture(l, m);
      }
      n.initialized !== !0 &&
        ((n.initialized = !0),
        this.info.memory.renderTargets++,
        (n.onDispose = () => {
          this._destroyRenderTarget(e);
        }),
        e.addEventListener(`dispose`, n.onDispose));
    }
    updateTexture(e, t = {}) {
      let n = this.get(e);
      if (n.initialized === !0 && n.version === e.version) return;
      let r = e.isRenderTargetTexture || e.isDepthTexture || e.isFramebufferTexture,
        i = this.backend;
      if ((r && n.initialized === !0 && i.destroyTexture(e), e.isFramebufferTexture)) {
        let t = this.renderer.getRenderTarget();
        e.type = t ? t.texture.type : g;
      }
      if (e.isHTMLTexture && e.image) {
        let t = this.renderer.domElement;
        if (`requestPaint` in t) {
          if (
            (t.hasAttribute(`layoutsubtree`) || t.setAttribute(`layoutsubtree`, `true`),
            e.image.parentNode !== t && t.appendChild(e.image),
            this._htmlTextures.size === 0)
          ) {
            let e = this._htmlTextures;
            t.onpaint = (t) => {
              let n = t && t.changedElements;
              for (let t of e) (!n || n.includes(t.image)) && (t.needsUpdate = !0);
            };
          }
          this._htmlTextures.add(e);
        }
      }
      let { width: a, height: o, depth: s } = this.getSize(e);
      if (
        ((t.width = a),
        (t.height = o),
        (t.depth = s),
        (t.needsMipmaps = this.needsMipmaps(e)),
        (t.levels = t.needsMipmaps ? this.getMipLevels(e, a, o) : 1),
        e.isCubeTexture && e.mipmaps.length > 0 && t.levels++,
        r || e.isStorageTexture === !0 || e.isExternalTexture === !0)
      )
        (i.createTexture(e, t), (n.generation = e.version));
      else if (e.version > 0) {
        let r = e.image;
        if (r === void 0) Et(`Renderer: Texture marked for update but image is undefined.`);
        else if (r.complete === !1) Et(`Renderer: Texture marked for update but image is incomplete.`);
        else {
          if (e.images) {
            let n = [];
            for (let t of e.images) n.push(t);
            t.images = n;
          } else t.image = r;
          ((n.isDefaultTexture === void 0 || n.isDefaultTexture === !0) &&
            (i.createTexture(e, t), (n.isDefaultTexture = !1), (n.generation = e.version)),
            e.source.dataReady === !0 && i.updateTexture(e, t));
          let a = e.isStorageTexture === !0 && e.mipmapsAutoUpdate === !1;
          (t.needsMipmaps && e.mipmaps.length === 0 && !a && i.generateMipmaps(e),
            e.onUpdate && e.onUpdate(e));
        }
      } else (i.createDefaultTexture(e), (n.isDefaultTexture = !0), (n.generation = e.version));
      (n.initialized !== !0 &&
        ((n.initialized = !0),
        (n.generation = e.version),
        (n.bindGroups = new Set()),
        this.info.createTexture(e),
        e.isVideoTexture &&
          hn.enabled === !0 &&
          hn.getTransfer(e.colorSpace) !== `srgb` &&
          Et(
            `WebGPURenderer: Video textures must use a color space with a sRGB transfer function, e.g. SRGBColorSpace.`,
          ),
        (n.onDispose = () => {
          this._destroyTexture(e);
        }),
        e.addEventListener(`dispose`, n.onDispose)),
        (n.version = e.version));
    }
    updateSampler(e) {
      return this.backend.updateSampler(e);
    }
    getSize(e, t = RC) {
      let n = e.images ? e.images[0] : e.image;
      return (
        n
          ? (n.image !== void 0 && (n = n.image),
            e.isHTMLTexture
              ? ((t.width = n.offsetWidth || 1), (t.height = n.offsetHeight || 1), (t.depth = 1))
              : typeof HTMLVideoElement < `u` && n instanceof HTMLVideoElement
                ? ((t.width = n.videoWidth || 1), (t.height = n.videoHeight || 1), (t.depth = 1))
                : typeof VideoFrame < `u` && n instanceof VideoFrame
                  ? ((t.width = n.displayWidth || 1), (t.height = n.displayHeight || 1), (t.depth = 1))
                  : ((t.width = n.width || 1),
                    (t.height = n.height || 1),
                    (t.depth = e.isCubeTexture ? 6 : n.depth || 1)))
          : (t.width = t.height = t.depth = 1),
        t
      );
    }
    getMipLevels(e, t, n) {
      let r;
      return (
        (r =
          e.mipmaps.length > 0
            ? e.mipmaps.length
            : e.isCompressedTexture === !0
              ? 1
              : Math.floor(Math.log2(Math.max(t, n))) + 1),
        r
      );
    }
    needsMipmaps(e) {
      return e.generateMipmaps === !0 || e.mipmaps.length > 0;
    }
    _destroyRenderTarget(e) {
      if (this.has(e) === !0) {
        let t = this.get(e),
          n = t.textures,
          r = t.depthTexture;
        e.removeEventListener(`dispose`, t.onDispose);
        for (let e = 0; e < n.length; e++) this._destroyTexture(n[e]);
        (r && r.renderTarget === e && this._destroyTexture(r),
          this.delete(e),
          this.backend.delete(e),
          this.info.memory.renderTargets--);
      }
    }
    _destroyTexture(e) {
      if (this.has(e) === !0) {
        let t = this.get(e);
        e.removeEventListener(`dispose`, t.onDispose);
        let n = t.isDefaultTexture;
        if ((this.backend.destroyTexture(e, n), t.bindGroups))
          for (let n of t.bindGroups) {
            let t = this.backend.get(n);
            ((t.groups = void 0), (t.versions = void 0));
            for (let t of n.bindings)
              t.isSampler &&
                t.texture === e &&
                (t.isSampledTexture !== !0 && this.backend.destroySampler(t), t.reset(), t.release());
          }
        (this._htmlTextures.delete(e), this.delete(e), this.info.destroyTexture(e));
      }
    }
  },
  BC = class extends dr {
    constructor(e, t, n, r = 1) {
      (super(e, t, n), (this.a = r));
    }
    set(e, t, n, r = 1) {
      return ((this.a = r), super.set(e, t, n));
    }
    copy(e) {
      return (e.a !== void 0 && (this.a = e.a), super.copy(e));
    }
    clone() {
      return new this.constructor(this.r, this.g, this.b, this.a);
    }
    *[Symbol.iterator]() {
      (yield this.r, yield this.g, yield this.b, yield this.a);
    }
  },
  VC = class extends Sp {
    static get type() {
      return `OverrideContextNode`;
    }
    constructor(e, t = null) {
      (super(t, { overrideNodes: e }), (this.isOverrideContextNode = !0));
    }
    getFlowContextData() {
      let e = [];
      this.traverse((t) => {
        t.isOverrideContextNode === !0 && e.push(t.value.overrideNodes);
      });
      let t = new Map(e.flatMap((e) => Array.from(e.entries()))),
        n = super.getFlowContextData();
      return ((n.overrideNodes = t), n);
    }
  };
function HC(e, t = null, n = null) {
  if (t && t.isNode) {
    let e = t;
    t = () => e;
  }
  return new VC(new Map([[e, t]]), n);
}
bl(`overrideNode`, (e, t, n) => HC(t, n, e));
function UC(e, t = null) {
  let n = new Map();
  for (let [t, r] of e) {
    let e = r === null ? null : typeof r == `function` ? r : () => r;
    n.set(t, e);
  }
  return new VC(n, t);
}
bl(`overrideNodes`, (e, t) => UC(t, e));
var WC = class extends Mu {
    static get type() {
      return `ParameterNode`;
    }
    constructor(e, t = null) {
      (super(e, t), (this.isParameterNode = !0));
    }
    getMemberType(e, t) {
      let n = this.getNodeType(e),
        r = e.getStructTypeNode(n),
        i;
      return (
        r === null
          ? (Dt(`TSL: Member "${t}" not found in struct "${n}".`, new Ac()), (i = `float`))
          : (i = r.getMemberType(e, t)),
        i
      );
    }
    getHash() {
      return String(this.id);
    }
    generate() {
      return this.name;
    }
  },
  GC = (e, t) => new WC(e, t),
  KC = nu(
    class extends al {
      static get type() {
        return `StackNode`;
      }
      constructor(e = null) {
        (super(),
          (this.nodes = []),
          (this.outputNode = null),
          (this.parent = e),
          (this._currentCond = null),
          (this._expressionNode = null),
          (this._currentNode = null),
          (this._nodeDataLibrary = new Map()),
          (this.isStackNode = !0));
      }
      getElementType(e) {
        return this.outputNode ? this.outputNode.getElementType(e) : `void`;
      }
      generateNodeType(e) {
        return this.outputNode ? this.outputNode.getNodeType(e) : `void`;
      }
      getMemberType(e, t) {
        return this.outputNode ? this.outputNode.getMemberType(e, t) : `void`;
      }
      addToStack(e, t = -1) {
        if (e.isNode !== !0) return (Dt(`TSL: Invalid node added to stack.`, new Ac()), this);
        if (t === -1) {
          if (this._currentNode) {
            let e = this._nodeDataLibrary.get(this._currentNode);
            (e === void 0 && ((e = { delta: 0 }), this._nodeDataLibrary.set(this._currentNode, e)),
              e.delta++,
              (t = this.nodes.indexOf(this._currentNode) + e.delta));
          } else t = this.nodes.length;
        }
        return (this.nodes.splice(t, 0, e), this);
      }
      addToStackBefore(e) {
        let t = this._currentNode ? this.nodes.indexOf(this._currentNode) : 0;
        return this.addToStack(e, t);
      }
      If(e, t) {
        let n = new Zl(t);
        return ((this._currentCond = xp(e, n)), this.addToStack(this._currentCond));
      }
      ElseIf(e, t) {
        let n = xp(e, new Zl(t));
        return ((this._currentCond.elseNode = n), (this._currentCond = n), this);
      }
      Else(e) {
        return ((this._currentCond.elseNode = new Zl(e)), this);
      }
      Switch(e) {
        return ((this._expressionNode = Ql(e)), this);
      }
      Case(...e) {
        let t = [];
        if (e.length >= 2)
          for (let n = 0; n < e.length - 1; n++) t.push(this._expressionNode.equal(Ql(e[n])));
        else Dt(`TSL: Invalid parameter length. Case() requires at least two parameters.`, new Ac());
        let n = e[e.length - 1],
          r = new Zl(n),
          i = t[0];
        for (let e = 1; e < t.length; e++) i = i.or(t[e]);
        let a = xp(i, r);
        return this._currentCond === null
          ? ((this._currentCond = a), this.addToStack(this._currentCond))
          : ((this._currentCond.elseNode = a), (this._currentCond = a), this);
      }
      Default(e) {
        return (this.Else(e), this);
      }
      setup(e) {
        let t = e.getNodeProperties(this),
          n = 0;
        for (let r of this.getChildren())
          (r.isVarNode && r.isIntent(e) && r.isAssign(e) !== !0) || (t[`node` + n++] = r);
        return t.outputNode || null;
      }
      build(e, ...t) {
        let n = lu(),
          r = e.buildStage;
        (cu(this), e.setActiveStack(this));
        for (let t = 0; t < this.nodes.length; t++) {
          let n = this.nodes[t],
            i = this._currentNode;
          if (((this._currentNode = n), !(n.isVarNode && n.isIntent(e) && n.isAssign(e) !== !0))) {
            if (r === `setup`) n.build(e);
            else if (r === `analyze`) n.build(e, this);
            else if (r === `generate`) {
              let t = e.getDataFromNode(n, `any`).stages,
                r = t && t[e.shaderStage];
              if (n.isVarNode && r && r.length === 1 && r[0] && r[0].isStackNode) continue;
              n.build(e, `void`);
            }
            this._currentNode = i;
          }
        }
        let i;
        if (this.outputNode) {
          let n = this.outputNode.build(e, ...t);
          (e.buildStage !== `generate` || this.outputNode.getNodeType(e) !== `void`) && (i = n);
        } else i = super.build(e, ...t);
        return (cu(n), e.removeActiveStack(this), i);
      }
    },
  ).setParameterLength(0, 1);
function qC(e) {
  return Object.entries(e).map(([e, t]) =>
    typeof t == `string`
      ? { name: e, type: t, atomic: !1 }
      : { name: e, type: t.type, atomic: t.atomic || !1 },
  );
}
var JC = class extends al {
    static get type() {
      return `StructTypeNode`;
    }
    constructor(e, t = null) {
      (super(`struct`), (this.membersLayout = qC(e)), (this.name = t), (this.isStructTypeNode = !0));
    }
    getLength() {
      let e = 1,
        t = 0;
      for (let n of this.membersLayout) {
        let r = n.type,
          i = Bc(r),
          a = Vc(r);
        e = Math.max(e, a);
        let o = (t % e) % a;
        (o !== 0 && (t += a - o), (t += i));
      }
      return Math.ceil(t / e) * e;
    }
    getMemberType(e, t) {
      let n = this.membersLayout.find((e) => e.name === t);
      return n ? n.type : `void`;
    }
    generateNodeType(e) {
      return e.getStructTypeFromNode(this, this.membersLayout, this.name).name;
    }
    setup(e) {
      (e.getStructTypeFromNode(this, this.membersLayout, this.name), e.addInclude(this));
    }
    generate(e) {
      return this.getNodeType(e);
    }
  },
  YC = class extends al {
    static get type() {
      return `StructNode`;
    }
    constructor(e, t) {
      (super(`vec3`), (this.structTypeNode = e), (this.values = t), (this.isStructNode = !0));
    }
    generateNodeType(e) {
      return this.structTypeNode.getNodeType(e);
    }
    getMemberType(e, t) {
      return this.structTypeNode.getMemberType(e, t);
    }
    _getChildren() {
      let e = super._getChildren(),
        t = e.find((e) => e.childNode === this.structTypeNode);
      return (e.splice(e.indexOf(t), 1), e.push(t), e);
    }
    generate(e) {
      let t = e.getVarFromNode(this),
        n = t.type,
        r = e.getPropertyName(t);
      return (
        e.addLineFlowCode(
          `${r} = ${e.generateStruct(n, this.structTypeNode.membersLayout, this.values)}`,
          this,
        ),
        t.name
      );
    }
  },
  XC = (e, t = null) => {
    let n = new JC(e, t);
    return au((...t) => {
      let r = null;
      if (t.length > 0) {
        if (Jc(t)) {
          r = {};
          let n = Object.keys(e);
          for (let e = 0; e < t.length; e++) r[n[e]] = Ql(t[e]);
        } else r = t[0];
      }
      return new YC(n, r);
    }, n);
  },
  ZC = class extends al {
    static get type() {
      return `OutputStructNode`;
    }
    constructor(...e) {
      (super(), (this.members = e), (this.isOutputStructNode = !0));
    }
    generateNodeType() {
      return `OutputType`;
    }
    generate(e) {
      let t = e.getDataFromNode(this);
      if (t.membersLayout === void 0) {
        let n = this.members,
          r = [];
        for (let t = 0; t < n.length; t++) {
          let i = `m` + t,
            a = n[t].getNodeType(e);
          r.push({ name: i, type: a, index: t });
        }
        ((t.membersLayout = r), (t.structType = e.getOutputStructTypeFromNode(this, t.membersLayout)));
      }
      let n = e.getOutputStructName(),
        r = this.members,
        i = n === `` ? `` : n + `.`;
      for (let n = 0; n < r.length; n++) {
        let a = r[n].build(e, t.membersLayout[n].type);
        e.addLineFlowCode(`${i}m${n} = ${a}`, this);
      }
      return n;
    }
  },
  QC = nu(ZC),
  $C = class {
    constructor(e = 1) {
      ((this.blending = e),
        (this.blendSrc = 204),
        (this.blendDst = 205),
        (this.blendEquation = 100),
        (this.blendSrcAlpha = null),
        (this.blendDstAlpha = null),
        (this.blendEquationAlpha = null),
        (this.premultiplyAlpha = !1));
    }
    copy(e) {
      return (
        (this.blending = e.blending),
        (this.blendSrc = e.blendSrc),
        (this.blendDst = e.blendDst),
        (this.blendEquation = e.blendEquation),
        (this.blendSrcAlpha = e.blendSrcAlpha),
        (this.blendDstAlpha = e.blendDstAlpha),
        (this.blendEquationAlpha = e.blendEquationAlpha),
        (this.premultiplyAlpha = e.premultiplyAlpha),
        this
      );
    }
    clone() {
      return new this.constructor().copy(this);
    }
  },
  ew = new $C(0),
  tw = new $C(6);
