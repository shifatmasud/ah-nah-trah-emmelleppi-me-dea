// bytes 538997-637490 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function gD(e) {
  let t,
    n = e.context.getViewZ;
  return (n !== void 0 && (t = n(this)), (t || hg.z).negate());
}
var _D = P(([e, t], n) => pp(e, t, gD(n))),
  vD = P(([e], t) => {
    let n = gD(t);
    return e.mul(e, n, n).negate().exp().oneMinus();
  }),
  yD = P(([e, t], n) => {
    let r = gD(n),
      i = t.sub(pg.y).max(0).toConst().mul(r).toConst();
    return e.mul(e, i, i).negate().exp().oneMinus();
  }),
  bD = P(([e, t]) => Su(t.toFloat().mix(td.rgb, e.toVec3()), td.a)),
  xD = null,
  SD = null,
  CD = nu(
    class extends al {
      static get type() {
        return `RangeNode`;
      }
      constructor(e = F(), t = F()) {
        (super(), (this.minNode = e), (this.maxNode = t));
      }
      getVectorLength(e) {
        let t = this.getConstNode(this.minNode),
          n = this.getConstNode(this.maxNode),
          r = e.getTypeLength(Hc(t.value)),
          i = e.getTypeLength(Hc(n.value));
        return r > i ? r : i;
      }
      generateNodeType(e) {
        return e.object.count > 1 ? e.getTypeFromLength(this.getVectorLength(e)) : `float`;
      }
      getConstNode(e) {
        let t = null;
        if (
          (e.traverse((e) => {
            e.isConstNode === !0 && (t = e);
          }),
          t === null)
        )
          throw new Wm(`THREE.TSL: No "ConstNode" found in node graph.`, this.stackTrace);
        return t;
      }
      setup(e) {
        let t = e.object,
          n = null;
        if (t.count > 1) {
          let r = this.getConstNode(this.minNode),
            i = this.getConstNode(this.maxNode),
            a = r.value,
            o = i.value,
            s = e.getTypeLength(Hc(a)),
            c = e.getTypeLength(Hc(o));
          ((xD ||= new En()),
            (SD ||= new En()),
            xD.setScalar(0),
            SD.setScalar(0),
            s === 1
              ? xD.setScalar(a)
              : a.isColor
                ? xD.set(a.r, a.g, a.b, 1)
                : xD.set(a.x, a.y, a.z || 0, a.w || 0),
            c === 1
              ? SD.setScalar(o)
              : o.isColor
                ? SD.set(o.r, o.g, o.b, 1)
                : SD.set(o.x, o.y, o.z || 0, o.w || 0));
          let l = 4 * t.count,
            u = new Float32Array(l);
          for (let e = 0; e < l; e++) {
            let t = e % 4,
              n = xD.getComponent(t),
              r = SD.getComponent(t);
            u[e] = an.lerp(n, r, Math.random());
          }
          let d = this.getNodeType(e);
          if (t.count * 4 * 4 <= e.getUniformBufferLimit()) n = th(u, `vec4`, t.count).element(dm).convert(d);
          else {
            let t = new aa(u, 4);
            (e.geometry.setAttribute(`__range` + this.id, t), (n = sm(t).convert(d)));
          }
        } else n = F(0);
        return n;
      }
    },
  ).setParameterLength(2),
  wD = class extends al {
    static get type() {
      return `ComputeBuiltinNode`;
    }
    constructor(e, t) {
      (super(t), (this._builtinName = e));
    }
    getHash(e) {
      return this.getBuiltinName(e);
    }
    generateNodeType() {
      return this.nodeType;
    }
    setBuiltinName(e) {
      return ((this._builtinName = e), this);
    }
    getBuiltinName() {
      return this._builtinName;
    }
    hasBuiltin(e) {
      return e.hasBuiltin(this._builtinName);
    }
    generate(e, t) {
      let n = this.getBuiltinName(e),
        r = this.getNodeType(e);
      return e.shaderStage === `compute`
        ? e.format(n, r, t)
        : (Et(`TSL: Compute built-in value "${n}" can not be accessed in the ${e.shaderStage} stage`),
          e.generateConst(r));
    }
    serialize(e) {
      (super.serialize(e), (e.global = this.global), (e._builtinName = this._builtinName));
    }
    deserialize(e) {
      (super.deserialize(e), (this.global = e.global), (this._builtinName = e._builtinName));
    }
  },
  TD = (e, t) => new wD(e, t),
  ED = TD(`numWorkgroups`, `uvec3`),
  DD = TD(`workgroupId`, `uvec3`),
  OD = TD(`globalId`, `uvec3`),
  kD = TD(`localId`, `uvec3`),
  AD = TD(`subgroupSize`, `uint`),
  jD = nu(
    class extends al {
      constructor(e) {
        (super(), (this.scope = e), (this.isBarrierNode = !0));
      }
      setup(e) {
        ((e.allowEarlyReturns = !1), (e.allowGlobalVariables = !1));
      }
      generate(e) {
        let { scope: t } = this,
          { renderer: n, shaderStage: r } = e,
          i = `${t}Barrier`;
        (r !== `compute` &&
          Dt(`TSL: "${i}" is not supported in the ${r} stage and can only be executed in compute.`),
          n.backend.isWebGLBackend === !0
            ? e.addFlowCode(`\t// ${i}() \n`)
            : e.addLineFlowCode(`${i}()`, this));
      }
    },
  ),
  MD = () => jD(`workgroup`).toStack(),
  ND = () => jD(`storage`).toStack(),
  PD = () => jD(`texture`).toStack(),
  FD = class extends ol {
    constructor(e, t) {
      (super(e, t), (this.isWorkgroupInfoElementNode = !0));
    }
    generate(e, t) {
      let n,
        r = e.isContextAssign();
      if (((n = super.generate(e)), r !== !0)) {
        let r = this.getNodeType(e);
        n = e.format(n, r, t);
      }
      return n;
    }
  },
  ID = class extends al {
    constructor(e, t, n = 0) {
      (super(t),
        (this.bufferType = t),
        (this.bufferCount = n),
        (this.isAtomic = !1),
        (this.isWorkgroupInfoNode = !0),
        (this.elementType = t),
        (this.scope = e),
        (this.name = ``));
    }
    setName(e) {
      return ((this.name = e), this);
    }
    label(e) {
      return (Et(`TSL: "label()" has been deprecated. Use "setName()" instead.`, new Ac()), this.setName(e));
    }
    setScope(e) {
      return ((this.scope = e), this);
    }
    setAtomic(e) {
      return ((this.isAtomic = e), this);
    }
    toAtomic() {
      return this.setAtomic(!0);
    }
    getElementType() {
      return this.elementType;
    }
    getInputType() {
      return `${this.scope}Array`;
    }
    element(e) {
      return new FD(this, e);
    }
    generate(e) {
      e.shaderStage !== `compute` &&
        Dt(`TSL: "workgroupArray()" can only be executed within the compute shader stage`);
      let t = this.name === `` ? `${this.scope}Array_${this.id}` : this.name;
      return e.getScopedArray(t, this.scope.toLowerCase(), this.bufferType, this.bufferCount, this.isAtomic);
    }
  },
  LD = (e, t) => new ID(`Workgroup`, e, t),
  RD = class extends al {
    static get type() {
      return `AtomicFunctionNode`;
    }
    constructor(e, t, n) {
      (super(`uint`), (this.method = e), (this.pointerNode = t), (this.valueNode = n), (this.parents = !0));
    }
    getInputType(e) {
      return this.pointerNode.getNodeType(e);
    }
    generateNodeType(e) {
      return this.getInputType(e);
    }
    generate(e) {
      let t = this.method;
      e.shaderStage === `vertex` && Dt(`TSL: "${this.method}" is not supported in the vertex stage.`);
      let n = e.getNodeProperties(this),
        r = n.parents,
        i = this.getNodeType(e),
        a = this.getInputType(e),
        o = this.pointerNode,
        s = this.valueNode,
        c = [];
      (c.push(`&${o.build(e, a)}`), s !== null && c.push(s.build(e, a)));
      let l = `${e.getMethod(t, i)}( ${c.join(`, `)} )`;
      if (r && r.length === 1 && r[0].isStackNode === !0) e.addLineFlowCode(l, this);
      else return (n.constNode === void 0 && (n.constNode = Em(l, i).toConst()), n.constNode.build(e));
    }
    static get ATOMIC_LOAD() {
      return `atomicLoad`;
    }
    static get ATOMIC_STORE() {
      return `atomicStore`;
    }
    static get ATOMIC_ADD() {
      return `atomicAdd`;
    }
    static get ATOMIC_SUB() {
      return `atomicSub`;
    }
    static get ATOMIC_MAX() {
      return `atomicMax`;
    }
    static get ATOMIC_MIN() {
      return `atomicMin`;
    }
    static get ATOMIC_AND() {
      return `atomicAnd`;
    }
    static get ATOMIC_OR() {
      return `atomicOr`;
    }
    static get ATOMIC_XOR() {
      return `atomicXor`;
    }
  },
  zD = nu(RD),
  BD = (e, t, n) => zD(e, t, n).toStack(),
  VD = (e) => BD(RD.ATOMIC_LOAD, e, null),
  HD = (e, t) => BD(RD.ATOMIC_STORE, e, t),
  UD = (e, t) => BD(RD.ATOMIC_ADD, e, t),
  WD = (e, t) => BD(RD.ATOMIC_SUB, e, t),
  GD = (e, t) => BD(RD.ATOMIC_MAX, e, t),
  KD = (e, t) => BD(RD.ATOMIC_MIN, e, t),
  qD = (e, t) => BD(RD.ATOMIC_AND, e, t),
  JD = (e, t) => BD(RD.ATOMIC_OR, e, t),
  YD = (e, t) => BD(RD.ATOMIC_XOR, e, t),
  XD = class e extends cl {
    static get type() {
      return `SubgroupFunctionNode`;
    }
    constructor(e, t = null, n = null) {
      (super(), (this.method = e), (this.aNode = t), (this.bNode = n));
    }
    getInputType(e) {
      let t = this.aNode ? this.aNode.getNodeType(e) : null,
        n = this.bNode ? this.bNode.getNodeType(e) : null;
      return (e.isMatrix(t) ? 0 : e.getTypeLength(t)) > (e.isMatrix(n) ? 0 : e.getTypeLength(n)) ? t : n;
    }
    generateNodeType(t) {
      let n = this.method;
      return n === e.SUBGROUP_ELECT ? `bool` : n === e.SUBGROUP_BALLOT ? `uvec4` : this.getInputType(t);
    }
    generate(t, n) {
      let r = this.method;
      t.shaderStage === `vertex` && Dt(`TSL: "${this.method}" is not supported in the vertex shader stage.`);
      let i = this.getNodeType(t),
        a = this.getInputType(t),
        o = this.aNode,
        s = this.bNode,
        c = [];
      if (r === e.SUBGROUP_BROADCAST || r === e.SUBGROUP_SHUFFLE || r === e.QUAD_BROADCAST) {
        let e = s.getNodeType(t);
        c.push(o.build(t, i), s.build(t, e === `float` ? `int` : i));
      } else
        r === e.SUBGROUP_SHUFFLE_XOR || r === e.SUBGROUP_SHUFFLE_DOWN || r === e.SUBGROUP_SHUFFLE_UP
          ? c.push(o.build(t, i), s.build(t, `uint`))
          : (o !== null && c.push(o.build(t, a)), s !== null && c.push(s.build(t, a)));
      let l = c.length === 0 ? `()` : `( ${c.join(`, `)} )`;
      return t.format(`${t.getMethod(r, i)}${l}`, i, n);
    }
    serialize(e) {
      (super.serialize(e), (e.method = this.method));
    }
    deserialize(e) {
      (super.deserialize(e), (this.method = e.method));
    }
    static get SUBGROUP_ELECT() {
      return `subgroupElect`;
    }
    static get SUBGROUP_BALLOT() {
      return `subgroupBallot`;
    }
    static get SUBGROUP_ADD() {
      return `subgroupAdd`;
    }
    static get SUBGROUP_INCLUSIVE_ADD() {
      return `subgroupInclusiveAdd`;
    }
    static get SUBGROUP_EXCLUSIVE_ADD() {
      return `subgroupExclusiveAdd`;
    }
    static get SUBGROUP_MUL() {
      return `subgroupMul`;
    }
    static get SUBGROUP_INCLUSIVE_MUL() {
      return `subgroupInclusiveMul`;
    }
    static get SUBGROUP_EXCLUSIVE_MUL() {
      return `subgroupExclusiveMul`;
    }
    static get SUBGROUP_AND() {
      return `subgroupAnd`;
    }
    static get SUBGROUP_OR() {
      return `subgroupOr`;
    }
    static get SUBGROUP_XOR() {
      return `subgroupXor`;
    }
    static get SUBGROUP_MIN() {
      return `subgroupMin`;
    }
    static get SUBGROUP_MAX() {
      return `subgroupMax`;
    }
    static get SUBGROUP_ALL() {
      return `subgroupAll`;
    }
    static get SUBGROUP_ANY() {
      return `subgroupAny`;
    }
    static get SUBGROUP_BROADCAST_FIRST() {
      return `subgroupBroadcastFirst`;
    }
    static get QUAD_SWAP_X() {
      return `quadSwapX`;
    }
    static get QUAD_SWAP_Y() {
      return `quadSwapY`;
    }
    static get QUAD_SWAP_DIAGONAL() {
      return `quadSwapDiagonal`;
    }
    static get SUBGROUP_BROADCAST() {
      return `subgroupBroadcast`;
    }
    static get SUBGROUP_SHUFFLE() {
      return `subgroupShuffle`;
    }
    static get SUBGROUP_SHUFFLE_XOR() {
      return `subgroupShuffleXor`;
    }
    static get SUBGROUP_SHUFFLE_UP() {
      return `subgroupShuffleUp`;
    }
    static get SUBGROUP_SHUFFLE_DOWN() {
      return `subgroupShuffleDown`;
    }
    static get QUAD_BROADCAST() {
      return `quadBroadcast`;
    }
  },
  ZD = iu(XD, XD.SUBGROUP_ELECT).setParameterLength(0),
  QD = iu(XD, XD.SUBGROUP_BALLOT).setParameterLength(1),
  $D = iu(XD, XD.SUBGROUP_ADD).setParameterLength(1),
  eO = iu(XD, XD.SUBGROUP_INCLUSIVE_ADD).setParameterLength(1),
  tO = iu(XD, XD.SUBGROUP_EXCLUSIVE_ADD).setParameterLength(1),
  nO = iu(XD, XD.SUBGROUP_MUL).setParameterLength(1),
  rO = iu(XD, XD.SUBGROUP_INCLUSIVE_MUL).setParameterLength(1),
  iO = iu(XD, XD.SUBGROUP_EXCLUSIVE_MUL).setParameterLength(1),
  aO = iu(XD, XD.SUBGROUP_AND).setParameterLength(1),
  oO = iu(XD, XD.SUBGROUP_OR).setParameterLength(1),
  sO = iu(XD, XD.SUBGROUP_XOR).setParameterLength(1),
  cO = iu(XD, XD.SUBGROUP_MIN).setParameterLength(1),
  lO = iu(XD, XD.SUBGROUP_MAX).setParameterLength(1),
  uO = iu(XD, XD.SUBGROUP_ALL).setParameterLength(1),
  dO = iu(XD, XD.SUBGROUP_ANY).setParameterLength(1),
  fO = iu(XD, XD.SUBGROUP_BROADCAST_FIRST).setParameterLength(1),
  pO = iu(XD, XD.QUAD_SWAP_X).setParameterLength(1),
  mO = iu(XD, XD.QUAD_SWAP_Y).setParameterLength(1),
  hO = iu(XD, XD.QUAD_SWAP_DIAGONAL).setParameterLength(1),
  gO = iu(XD, XD.SUBGROUP_BROADCAST).setParameterLength(2),
  _O = iu(XD, XD.SUBGROUP_SHUFFLE).setParameterLength(2),
  vO = iu(XD, XD.SUBGROUP_SHUFFLE_XOR).setParameterLength(2),
  yO = iu(XD, XD.SUBGROUP_SHUFFLE_UP).setParameterLength(2),
  bO = iu(XD, XD.SUBGROUP_SHUFFLE_DOWN).setParameterLength(2),
  xO = iu(XD, XD.QUAD_BROADCAST).setParameterLength(1),
  SO;
function CO(e) {
  SO ||= new WeakMap();
  let t = SO.get(e);
  return (t === void 0 && SO.set(e, (t = {})), t);
}
function wO(e) {
  let t = CO(e);
  return (t.shadowMatrix ||= bd(`mat4`)
    .setGroup(_d)
    .onRenderUpdate(
      (t) => (
        (e.castShadow !== !0 || t.renderer.shadowMap.enabled === !1) &&
          (e.shadow.camera.coordinateSystem !== t.camera.coordinateSystem &&
            ((e.shadow.camera.coordinateSystem = t.camera.coordinateSystem),
            e.shadow.camera.updateProjectionMatrix()),
          e.shadow.updateMatrices(e)),
        e.shadow.matrix
      ),
    ));
}
function TO(e, t = pg) {
  let n = wO(e).mul(t);
  return n.xyz.div(n.w);
}
function EO(e) {
  let t = CO(e);
  return (t.position ||= bd(new N())
    .setGroup(_d)
    .onRenderUpdate((t, n) => n.value.setFromMatrixPosition(e.matrixWorld)));
}
function DO(e) {
  let t = CO(e);
  return (t.targetPosition ||= bd(new N())
    .setGroup(_d)
    .onRenderUpdate((t, n) => n.value.setFromMatrixPosition(e.target.matrixWorld)));
}
function OO(e) {
  let t = CO(e);
  return (t.viewPosition ||= bd(new N())
    .setGroup(_d)
    .onRenderUpdate(({ camera: t }, n) => {
      ((n.value = n.value || new N()),
        n.value.setFromMatrixPosition(e.matrixWorld),
        n.value.applyMatrix4(t.matrixWorldInverse));
    }));
}
var kO = (e) => Ih.transformDirection(EO(e).sub(DO(e))),
  AO = Nu(`vec3`, `totalDiffuse`),
  jO = Nu(`vec3`, `totalSpecular`),
  MO = Nu(`vec3`, `outgoingLight`),
  NO = (e) => e.sort((e, t) => e.id - t.id),
  PO = (e, t) => {
    for (let n of t) if (n.isAnalyticLightNode && n.light.id === e) return n;
    return null;
  },
  FO = new WeakMap(),
  IO = [],
  LO = class extends al {
    static get type() {
      return `LightsNode`;
    }
    constructor() {
      (super(`vec3`),
        (this.totalDiffuseNode = AO),
        (this.totalSpecularNode = jO),
        (this.outgoingLightNode = MO),
        (this._lights = []),
        (this.global = !0));
    }
    customCacheKey() {
      let e = this.getBuiltinLights();
      for (let t = 0; t < e.length; t++) {
        let n = e[t];
        if ((IO.push(n.id), IO.push(+!!n.castShadow), n.isSpotLight === !0)) {
          let e = n.map === null ? -1 : n.map.id,
            t = n.colorNode ? n.colorNode.getCacheKey() : -1;
          IO.push(e, t);
        }
      }
      let t = Nc(IO);
      return ((IO.length = 0), t);
    }
    getHash(e) {
      let t = e.getDataFromNode(this);
      if (t.lightNodesHash === void 0) {
        let n = this.setupLightsNode(e);
        t.lightNodes = n;
        let r = [];
        for (let e of n) r.push(e.getHash());
        t.lightNodesHash = `lights-` + r.join(`,`);
      }
      return t.lightNodesHash;
    }
    analyze(e) {
      let t = e.getNodeProperties(this);
      for (let n of t.nodes) n.build(e);
      t.outputNode.build(e);
    }
    setupLightsNode(e) {
      let t = e.getDataFromNode(this),
        n = [],
        r = t.lightNodes || null,
        i = e.context.materialLightings,
        a = this.getBuiltinLights(),
        o = NO([...i, ...a]),
        s = e.renderer.library;
      for (let e of o)
        if (e.isNode) n.push(e);
        else {
          let t = null;
          if ((r !== null && (t = PO(e.id, r)), t === null)) {
            let n = s.getLightNodeClass(e.constructor);
            if (n === null) {
              Et(`LightsNode.setupNodeLights: Light node not found for ${e.constructor.name}`);
              continue;
            }
            (FO.has(e) === !1 && FO.set(e, new n(e)), (t = FO.get(e)));
          }
          n.push(t);
        }
      return n;
    }
    setupDirectLight(e, t, n) {
      let { lightingModel: r, reflectedLight: i } = e.context;
      r.direct({ ...n, lightNode: t, reflectedLight: i }, e);
    }
    setupDirectRectAreaLight(e, t, n) {
      let { lightingModel: r, reflectedLight: i } = e.context;
      r.directRectArea({ ...n, lightNode: t, reflectedLight: i }, e);
    }
    setupLights(e, t) {
      for (let n of t) n.build(e);
    }
    getLightNodes(e) {
      let t = e.getDataFromNode(this);
      return (t.lightNodes === void 0 && (t.lightNodes = this.setupLightsNode(e)), t.lightNodes);
    }
    setup(e) {
      let t = e.lightsNode;
      e.lightsNode = this;
      let n = this.outgoingLightNode,
        r = e.context,
        i = r.lightingModel,
        a = e.getNodeProperties(this);
      if (i) {
        let { totalDiffuseNode: t, totalSpecularNode: o } = this;
        ((r.outgoingLight = n), (a.nodes = e.addStack().nodes), i.start(e));
        let { backdrop: s, backdropAlpha: c } = r,
          { directDiffuse: l, directSpecular: u, indirectDiffuse: d, indirectSpecular: f } = r.reflectedLight,
          p = l.add(d);
        (s !== null && (p = R(c === null ? s : c.mix(p, s))),
          t.assign(p),
          o.assign(u.add(f)),
          n.assign(t.add(o)),
          i.finish(e),
          (n = n.bypass(e.removeStack())));
      } else a.nodes = [];
      return ((e.lightsNode = t), n);
    }
    setLights(e) {
      return ((this._lights = e), this);
    }
    getLights() {
      return this._lights;
    }
    getBuiltinLights() {
      return this._lights;
    }
    get hasLights() {
      return this._lights.length > 0;
    }
  },
  RO = (e = []) => new LO().setLights(e),
  zO = new WeakMap(),
  BO = new rC(),
  VO = [],
  HO = (e) => {
    let t = zO.get(e);
    return (
      t === void 0 &&
        ((t = new Zy()),
        (t.colorNode = Su(0, 0, 0, 1)),
        (t.isShadowPassMaterial = !0),
        (t.name = `ShadowMaterial`),
        (t.blending = 0),
        (t.fog = !1),
        zO.set(e, t)),
      t
    );
  },
  UO = (e) => {
    let t = zO.get(e);
    t !== void 0 && (t.dispose(), zO.delete(e));
  },
  WO = (e, t, n, r) => {
    ((VO[0] = e), (VO[1] = t));
    let i = BO.get(VO);
    return (
      (i === void 0 || i.shadowType !== n || i.useVelocity !== r) &&
        ((i = (i, a, o, s, c, l, u, d, f) => {
          (i.castShadow === !0 || (i.receiveShadow && n === 3)) &&
            (r && (Gc(i).useVelocity = !0),
            i.onBeforeShadow(e, i, o, t.camera, s, a.overrideMaterial, l),
            e.renderObject(i, a, o, s, c, l, u, d, f),
            i.onAfterShadow(e, i, o, t.camera, s, a.overrideMaterial, l));
        }),
        (i.shadowType = n),
        (i.useVelocity = r),
        BO.set(VO, i)),
      (VO[0] = null),
      (VO[1] = null),
      i
    );
  },
  GO = class extends al {
    static get type() {
      return `ShadowBaseNode`;
    }
    constructor(e) {
      (super(), (this.light = e), (this.updateBeforeType = Xc.RENDER), (this.isShadowBaseNode = !0));
    }
    getShadowMaterial() {
      return HO(this.light);
    }
    disposeShadowMaterial() {
      UO(this.light);
    }
    getShadowRenderObjectFunction(e, t = this.light.shadow) {
      let n = e.shadowMap.type,
        r = e.getMRT();
      return WO(e, t, n, r ? r.has(`velocity`) : !1);
    }
    setupShadowPosition({ context: e, material: t }) {
      KO.assign(t.receivedShadowPositionNode || e.shadowPositionWorld || pg);
    }
  },
  KO = Nu(`vec3`, `shadowPositionWorld`),
  qO = P(({ depthTexture: e, shadowCoord: t, depthLayer: n }) => {
    let r = Jm(e, t.xy).setName(`t_basic`);
    return (e.isArrayTexture && (r = r.depth(n)), r.compare(t.z));
  }),
  JO = P(({ depthTexture: e, shadowCoord: t, shadow: n, depthLayer: r }) => {
    let i = (t, n) => {
        let i = Jm(e, t);
        return (e.isArrayTexture && (i = i.depth(r)), i.compare(n));
      },
      a = qg(`mapSize`, `vec2`, n).setGroup(_d),
      o = qg(`radius`, `float`, n).setGroup(_d),
      s = hu(1).div(a),
      c = o.mul(s.x),
      l = $T(fh.xy).mul(6.28318530718);
    return Od(
      i(t.xy.add(eE(0, 5, l).mul(c)), t.z),
      i(t.xy.add(eE(1, 5, l).mul(c)), t.z),
      i(t.xy.add(eE(2, 5, l).mul(c)), t.z),
      i(t.xy.add(eE(3, 5, l).mul(c)), t.z),
      i(t.xy.add(eE(4, 5, l).mul(c)), t.z),
    ).mul(1 / 5);
  }),
  YO = P(({ depthTexture: e, shadowCoord: t, depthLayer: n }, r) => {
    let i = Jm(e).sample(t.xy);
    (e.isArrayTexture && (i = i.depth(n)), (i = i.rg));
    let a = i.x,
      o = qf(1e-7, i.y.mul(i.y)),
      s = r.renderer.reversedDepthBuffer ? Jf(a, t.z) : Jf(t.z, a),
      c = F(1).toVar();
    return (
      uu(s.notEqual(1), () => {
        let e = t.z.sub(a),
          n = o.div(o.add(e.mul(e)));
        ((n = up(kd(n, 0.3).div(0.65))), c.assign(qf(s, n)));
      }),
      c
    );
  }),
  XO = P(({ samples: e, radius: t, size: n, shadowPass: r, depthLayer: i }) => {
    let a = F(0).toVar(`meanVertical`),
      o = F(0).toVar(`squareMeanVertical`),
      s = e.lessThanEqual(F(1)).select(F(0), F(2).div(e.sub(1))),
      c = e.lessThanEqual(F(1)).select(F(0), F(-1));
    return (
      sy({ start: I(0), end: I(e), type: `int`, condition: `<` }, ({ i: e }) => {
        let l = c.add(F(e).mul(s)),
          u = r.sample(Od(fh.xy, hu(0, l).mul(t)).div(n));
        (r.value.isArrayTexture && (u = u.depth(i)), (u = u.x), a.addAssign(u), o.addAssign(u.mul(u)));
      }),
      a.divAssign(e),
      o.divAssign(e),
      hu(a, mf(o.sub(a.mul(a)).max(0)))
    );
  }),
  ZO = P(({ samples: e, radius: t, size: n, shadowPass: r, depthLayer: i }) => {
    let a = F(0).toVar(`meanHorizontal`),
      o = F(0).toVar(`squareMeanHorizontal`),
      s = e.lessThanEqual(F(1)).select(F(0), F(2).div(e.sub(1))),
      c = e.lessThanEqual(F(1)).select(F(0), F(-1));
    return (
      sy({ start: I(0), end: I(e), type: `int`, condition: `<` }, ({ i: e }) => {
        let l = c.add(F(e).mul(s)),
          u = r.sample(Od(fh.xy, hu(l, 0).mul(t)).div(n));
        (r.value.isArrayTexture && (u = u.depth(i)),
          a.addAssign(u.x),
          o.addAssign(Od(u.y.mul(u.y), u.x.mul(u.x))));
      }),
      a.divAssign(e),
      o.divAssign(e),
      hu(a, mf(o.sub(a.mul(a)).max(0)))
    );
  }),
  QO = [qO, JO, null, YO],
  $O,
  ek = new IT(),
  tk = class extends GO {
    static get type() {
      return `ShadowNode`;
    }
    constructor(e, t = null) {
      (super(e),
        (this.shadow = t || e.shadow),
        (this.shadowMap = null),
        (this.vsmShadowMapVertical = null),
        (this.vsmShadowMapHorizontal = null),
        (this.vsmMaterialVertical = null),
        (this.vsmMaterialHorizontal = null),
        (this._node = null),
        (this._currentShadowType = null),
        (this._cameraFrameId = new WeakMap()),
        (this.isShadowNode = !0),
        (this.depthLayer = 0));
    }
    setupShadowFilter(e, { filterFn: t, depthTexture: n, shadowCoord: r, shadow: i, depthLayer: a }) {
      let o = r.x
          .greaterThanEqual(0)
          .and(r.x.lessThanEqual(1))
          .and(r.y.greaterThanEqual(0))
          .and(r.y.lessThanEqual(1))
          .and(r.z.lessThanEqual(1)),
        s = t({ depthTexture: n, shadowCoord: r, shadow: i, depthLayer: a });
      return o.select(s, F(1));
    }
    setupShadowCoord(e, t) {
      let { shadow: n } = this,
        { renderer: r } = e,
        i = n.biasNode || qg(`bias`, `float`, n).setGroup(_d),
        a = t,
        o;
      if (n.camera.isOrthographicCamera || r.logarithmicDepthBuffer !== !0) ((a = a.xyz.div(a.w)), (o = a.z));
      else {
        let e = a.w;
        a = a.xy.div(e);
        let t = qg(`near`, `float`, n.camera).setGroup(_d),
          r = qg(`far`, `float`, n.camera).setGroup(_d);
        o = Fy(e.negate(), t, r);
      }
      return ((a = R(a.x, a.y.oneMinus(), r.reversedDepthBuffer ? o.sub(i) : o.add(i))), a);
    }
    getShadowFilterFn(e) {
      return QO[e];
    }
    setupRenderTarget(e, t) {
      let n = new Ka(e.mapSize.width, e.mapSize.height);
      ((n.name = `ShadowDepthTexture`), (n.compareFunction = t.renderer.reversedDepthBuffer ? 518 : 515));
      let r = t.createRenderTarget(e.mapSize.width, e.mapSize.height);
      return (
        (r.texture.name = `ShadowMap`),
        (r.texture.type = e.mapType),
        (r.depthTexture = n),
        { shadowMap: r, depthTexture: n }
      );
    }
    setupShadow(e) {
      let { renderer: t, camera: n } = e,
        { light: r, shadow: i } = this,
        { depthTexture: a, shadowMap: o } = this.setupRenderTarget(i, e),
        s = t.shadowMap.type,
        c = t.hasCompatibility(_t.TEXTURE_COMPARE);
      if (
        (s === 1 && c ? ((a.minFilter = f), (a.magFilter = f)) : ((a.minFilter = l), (a.magFilter = l)),
        (i.camera.coordinateSystem = n.coordinateSystem),
        i.camera.updateProjectionMatrix(),
        s === 3 && i.isPointLightShadow !== !0)
      ) {
        ((a.compareFunction = null),
          o.depth > 1
            ? (o._vsmShadowMapVertical ||
                ((o._vsmShadowMapVertical = e.createRenderTarget(i.mapSize.width, i.mapSize.height, {
                  format: re,
                  type: C,
                  depth: o.depth,
                  depthBuffer: !1,
                })),
                (o._vsmShadowMapVertical.texture.name = `VSMVertical`)),
              (this.vsmShadowMapVertical = o._vsmShadowMapVertical),
              o._vsmShadowMapHorizontal ||
                ((o._vsmShadowMapHorizontal = e.createRenderTarget(i.mapSize.width, i.mapSize.height, {
                  format: re,
                  type: C,
                  depth: o.depth,
                  depthBuffer: !1,
                })),
                (o._vsmShadowMapHorizontal.texture.name = `VSMHorizontal`)),
              (this.vsmShadowMapHorizontal = o._vsmShadowMapHorizontal))
            : ((this.vsmShadowMapVertical = e.createRenderTarget(i.mapSize.width, i.mapSize.height, {
                format: re,
                type: C,
                depthBuffer: !1,
              })),
              (this.vsmShadowMapHorizontal = e.createRenderTarget(i.mapSize.width, i.mapSize.height, {
                format: re,
                type: C,
                depthBuffer: !1,
              }))));
        let t = Jm(a);
        a.isArrayTexture && (t = t.depth(this.depthLayer));
        let n = Jm(this.vsmShadowMapVertical.texture);
        a.isArrayTexture && (n = n.depth(this.depthLayer));
        let r = qg(`blurSamples`, `float`, i).setGroup(_d),
          s = qg(`radius`, `float`, i).setGroup(_d),
          c = qg(`mapSize`, `vec2`, i).setGroup(_d),
          l = Cp(e.getSharedContext()),
          u = (this.vsmMaterialVertical ||= new Zy());
        ((u.contextNode = l),
          (u.fragmentNode = XO({
            samples: r,
            radius: s,
            size: c,
            shadowPass: t,
            depthLayer: this.depthLayer,
          })),
          (u.name = `VSMVertical`),
          (u = this.vsmMaterialHorizontal ||= new Zy()),
          (u.contextNode = l),
          (u.fragmentNode = ZO({
            samples: r,
            radius: s,
            size: c,
            shadowPass: n,
            depthLayer: this.depthLayer,
          })),
          (u.name = `VSMHorizontal`));
      }
      let u = qg(`intensity`, `float`, i).setGroup(_d),
        d = qg(`normalBias`, `float`, i).setGroup(_d),
        p = wO(r),
        m = Dg.mul(d),
        h;
      h =
        !t.highPrecision || e.material.receivedShadowPositionNode || e.context.shadowPositionWorld
          ? p.mul(KO.add(m))
          : bd(`mat4`)
              .onObjectUpdate(({ object: e }, t) => t.value.multiplyMatrices(p.value, e.matrixWorld))
              .mul(dg)
              .add(p.mul(Su(m, 0)));
      let g = this.setupShadowCoord(e, h),
        _ = i.filterNode || this.getShadowFilterFn(t.shadowMap.type) || null;
      if (_ === null) throw Error(`THREE.WebGPURenderer: Shadow map type not supported yet.`);
      let v = s === 3 && i.isPointLightShadow !== !0 ? this.vsmShadowMapHorizontal.texture : a,
        y = this.setupShadowFilter(e, {
          filterFn: _,
          shadowTexture: o.texture,
          depthTexture: v,
          shadowCoord: g,
          shadow: i,
          depthLayer: this.depthLayer,
        }),
        b;
      t.shadowMap.transmitted === !0 &&
        (o.texture.isCubeTexture
          ? (b = Wg(o.texture, g.xyz))
          : ((b = Jm(o.texture, g)), a.isArrayTexture && (b = b.depth(this.depthLayer))));
      let x;
      ((x = b ? lp(1, y.rgb.mix(b, 1), u.mul(b.a)).toVar() : lp(1, y, u).toVar()),
        (this.shadowMap = o),
        (this.shadow.map = o));
      let S = `${this.light.type} Shadow [ ${this.light.name || `ID: ` + this.light.id} ]`;
      return (
        b &&
          x.toInspector(`${S} / Color`, () =>
            this.shadowMap.texture.isCubeTexture
              ? Wg(this.shadowMap.texture, db())
              : Jm(this.shadowMap.texture),
          ),
        x.toInspector(`${S} / Depth`, () => {
          let e = qg(`near`, `float`, this.shadow.camera),
            t = qg(`far`, `float`, this.shadow.camera),
            n;
          n = this.shadowMap.texture.isCubeTexture
            ? Wg(this.shadowMap.depthTexture, db()).r
            : Jm(this.shadowMap.depthTexture).r;
          let r;
          return (
            (r = this.shadow.camera.isPerspectiveCamera ? Py(n, e, t) : jy(n, e, t)),
            (r = ky(r, e, t)),
            r.oneMinus()
          );
        })
      );
    }
    setup(e) {
      if (e.renderer.shadowMap.enabled !== !1)
        return P(() => {
          let t = e.renderer.shadowMap.type;
          this._currentShadowType !== t && (this._reset(), (this._node = null));
          let n = this._node;
          return (
            this.setupShadowPosition(e),
            n === null && ((this._node = n = this.setupShadow(e)), (this._currentShadowType = t)),
            e.material.receivedShadowNode && (n = e.material.receivedShadowNode(n)),
            n
          );
        })();
    }
    renderShadow(e) {
      let { shadow: t, shadowMap: n, light: r } = this,
        { renderer: i, scene: a } = e;
      (t.updateMatrices(r), n.setSize(t.mapSize.width, t.mapSize.height, n.depth));
      let o = a.name;
      ((a.name = `Shadow Map [ ${r.name || `ID: ` + r.id} ]`), i.render(a, t.camera), (a.name = o));
    }
    updateShadow(e) {
      let { shadowMap: t, shadow: n } = this,
        { renderer: r, scene: i, camera: a } = e,
        o = r.shadowMap.type,
        s = t.depthTexture.version;
      this._depthVersionCached = s;
      let c = n.camera.layers.mask;
      n.camera.layers.mask & 4294967294 || (n.camera.layers.mask = a.layers.mask);
      let l = r.getRenderObjectFunction();
      (($O = UT(r, i, $O)),
        (i.overrideMaterial = this.getShadowMaterial()),
        r.setRenderObjectFunction(this.getShadowRenderObjectFunction(r, this.shadow || this.light.shadow)),
        r.setClearColor(0, 0),
        r.setRenderTarget(t),
        this.renderShadow(e),
        r.setRenderObjectFunction(l),
        o === 3 && n.isPointLightShadow !== !0 && this.vsmPass(r),
        (n.camera.layers.mask = c),
        WT(r, i, $O));
    }
    vsmPass(e) {
      let { shadow: t } = this,
        n = this.shadowMap.depth;
      (this.vsmShadowMapVertical.setSize(t.mapSize.width, t.mapSize.height, n),
        this.vsmShadowMapHorizontal.setSize(t.mapSize.width, t.mapSize.height, n),
        e.setRenderTarget(this.vsmShadowMapVertical),
        (ek.material = this.vsmMaterialVertical),
        ek.render(e),
        e.setRenderTarget(this.vsmShadowMapHorizontal),
        (ek.material = this.vsmMaterialHorizontal),
        ek.render(e));
    }
    dispose() {
      (this._reset(), super.dispose());
    }
    _reset() {
      ((this._currentShadowType = null),
        this.disposeShadowMaterial(),
        (this.shadowMap &&= (this.shadowMap.dispose(), null)),
        this.vsmShadowMapVertical !== null &&
          (this.vsmShadowMapVertical.dispose(),
          (this.vsmShadowMapVertical = null),
          this.vsmMaterialVertical.dispose(),
          (this.vsmMaterialVertical = null)),
        this.vsmShadowMapHorizontal !== null &&
          (this.vsmShadowMapHorizontal.dispose(),
          (this.vsmShadowMapHorizontal = null),
          this.vsmMaterialHorizontal.dispose(),
          (this.vsmMaterialHorizontal = null)));
    }
    updateBefore(e) {
      if (e.renderer._isPreCompiling === !0) return;
      let { shadow: t } = this,
        n = t.needsUpdate || t.autoUpdate;
      (n &&
        (this._cameraFrameId.get(e.camera) === e.frameId && (n = !1),
        this._cameraFrameId.set(e.camera, e.frameId)),
        n &&
          (this.updateShadow(e),
          this.shadowMap.depthTexture.version === this._depthVersionCached && (t.needsUpdate = !1)));
    }
  },
  nk = (e, t) => new tk(e, t),
  rk = new dr(),
  ik = new An(),
  ak = new N(),
  ok = new N(),
  sk = [new N(1, 0, 0), new N(-1, 0, 0), new N(0, -1, 0), new N(0, 1, 0), new N(0, 0, 1), new N(0, 0, -1)],
  ck = [new N(0, -1, 0), new N(0, -1, 0), new N(0, 0, -1), new N(0, 0, 1), new N(0, -1, 0), new N(0, -1, 0)],
  lk = [new N(1, 0, 0), new N(-1, 0, 0), new N(0, 1, 0), new N(0, -1, 0), new N(0, 0, 1), new N(0, 0, -1)],
  uk = [new N(0, -1, 0), new N(0, -1, 0), new N(0, 0, 1), new N(0, 0, -1), new N(0, -1, 0), new N(0, -1, 0)],
  dk = P(({ depthTexture: e, bd3D: t, dp: n }) => Wg(e, t).compare(n)),
  fk = P(({ depthTexture: e, bd3D: t, dp: n, shadow: r }) => {
    let i = qg(`radius`, `float`, r).setGroup(_d),
      a = qg(`mapSize`, `vec2`, r).setGroup(_d),
      o = i.div(a.x),
      s = Mf(t),
      c = vf($f(t, s.x.greaterThan(s.z).select(R(0, 1, 0), R(1, 0, 0)))),
      l = $f(t, c),
      u = $T(fh.xy).mul(6.28318530718),
      d = eE(0, 5, u),
      f = eE(1, 5, u),
      p = eE(2, 5, u),
      m = eE(3, 5, u),
      h = eE(4, 5, u);
    return Wg(e, t.add(c.mul(d.x).add(l.mul(d.y)).mul(o)))
      .compare(n)
      .add(Wg(e, t.add(c.mul(f.x).add(l.mul(f.y)).mul(o))).compare(n))
      .add(Wg(e, t.add(c.mul(p.x).add(l.mul(p.y)).mul(o))).compare(n))
      .add(Wg(e, t.add(c.mul(m.x).add(l.mul(m.y)).mul(o))).compare(n))
      .add(Wg(e, t.add(c.mul(h.x).add(l.mul(h.y)).mul(o))).compare(n))
      .mul(1 / 5);
  }),
  pk = P(({ filterFn: e, depthTexture: t, shadowCoord: n, shadow: r }, i) => {
    let a = n.xyz.toConst(),
      o = a.abs().toConst(),
      s = o.x.max(o.y).max(o.z),
      c = bd(`float`)
        .setGroup(_d)
        .onRenderUpdate(() => r.camera.near),
      l = bd(`float`)
        .setGroup(_d)
        .onRenderUpdate(() => r.camera.far),
      u = qg(`bias`, `float`, r).setGroup(_d),
      d = F(1).toVar();
    return (
      uu(s.sub(l).lessThanEqual(0).and(s.sub(c).greaterThanEqual(0)), () => {
        let n;
        i.renderer.reversedDepthBuffer
          ? ((n = Ny(s.negate(), c, l)), n.subAssign(u))
          : i.renderer.logarithmicDepthBuffer
            ? ((n = Fy(s.negate(), c, l)), n.addAssign(u))
            : ((n = My(s.negate(), c, l)), n.addAssign(u));
        let o = a.normalize();
        d.assign(e({ depthTexture: t, bd3D: o, dp: n, shadow: r }));
      }),
      d
    );
  }),
  mk = class extends tk {
    static get type() {
      return `PointShadowNode`;
    }
    constructor(e, t = null) {
      super(e, t);
    }
    getShadowFilterFn(e) {
      return e === 0 ? dk : fk;
    }
    setupShadowCoord(e, t) {
      return t;
    }
    setupShadowFilter(e, { filterFn: t, depthTexture: n, shadowCoord: r, shadow: i }) {
      return pk({ filterFn: t, depthTexture: n, shadowCoord: r, shadow: i });
    }
    setupRenderTarget(e, t) {
      let n = new qa(e.mapSize.width);
      ((n.name = `PointShadowDepthTexture`),
        (n.compareFunction = t.renderer.reversedDepthBuffer ? 518 : 515));
      let r = t.createCubeRenderTarget(e.mapSize.width);
      return ((r.texture.name = `PointShadowMap`), (r.depthTexture = n), { shadowMap: r, depthTexture: n });
    }
    renderShadow(e) {
      let { shadow: t, shadowMap: n, light: r } = this,
        { renderer: i, scene: a } = e,
        o = t.camera,
        s = t.matrix,
        c = i.coordinateSystem === ht,
        l = c ? sk : lk,
        u = c ? ck : uk;
      n.setSize(t.mapSize.width, t.mapSize.width);
      let d = i.autoClear,
        f = i.getClearColor(rk),
        p = i.getClearAlpha();
      ((i.autoClear = !1), i.setClearColor(t.clearColor, t.clearAlpha));
      for (let e = 0; e < 6; e++) {
        (i.setRenderTarget(n, e), i.clear());
        let c = r.distance || o.far;
        (c !== o.far && ((o.far = c), o.updateProjectionMatrix()),
          ak.setFromMatrixPosition(r.matrixWorld),
          o.position.copy(ak),
          ok.copy(o.position),
          ok.add(l[e]),
          o.up.copy(u[e]),
          o.lookAt(ok),
          o.updateMatrixWorld(),
          s.makeTranslation(-ak.x, -ak.y, -ak.z),
          ik.multiplyMatrices(o.projectionMatrix, o.matrixWorldInverse),
          t._frustum.setFromProjectionMatrix(ik, o.coordinateSystem, o.reversedDepth));
        let d = a.name;
        ((a.name = `Point Light Shadow [ ${r.name || `ID: ` + r.id} ] - Face ${e + 1}`),
          i.render(a, o),
          (a.name = d));
      }
      ((i.autoClear = d), i.setClearColor(f, p));
    }
  },
  hk = (e, t) => new mk(e, t),
  gk = class extends gy {
    static get type() {
      return `AnalyticLightNode`;
    }
    constructor(e = null) {
      (super(),
        (this.light = e),
        (this.color = new dr()),
        (this.colorNode = (e && e.colorNode) || bd(this.color).setGroup(_d)),
        (this.baseColorNode = null),
        (this.shadowNode = null),
        (this.shadowColorNode = null),
        (this.isAnalyticLightNode = !0),
        (this.updateType = Xc.FRAME),
        e &&
          e.shadow &&
          ((this._shadowDisposeListener = () => {
            this.disposeShadow();
          }),
          e.addEventListener(`dispose`, this._shadowDisposeListener)));
    }
    dispose() {
      (this._shadowDisposeListener && this.light.removeEventListener(`dispose`, this._shadowDisposeListener),
        super.dispose());
    }
    disposeShadow() {
      (this.shadowNode !== null && (this.shadowNode.dispose(), (this.shadowNode = null)),
        (this.shadowColorNode = null),
        this.baseColorNode !== null && ((this.colorNode = this.baseColorNode), (this.baseColorNode = null)));
    }
    getHash() {
      return this.light.uuid;
    }
    getLightVector(e) {
      return OO(this.light).sub(e.context.positionView || hg);
    }
    setupDirect() {}
    setupDirectRectArea() {}
    setupShadowNode() {
      return nk(this.light);
    }
    setupShadow(e) {
      let { renderer: t } = e;
      if (t.shadowMap.enabled === !1) return;
      let n = this.shadowColorNode;
      if (n === null) {
        let e = this.light.shadow.shadowNode,
          t;
        ((t = e === void 0 ? this.setupShadowNode() : Ql(e)),
          (this.shadowNode = t),
          (this.shadowColorNode = n = this.colorNode.mul(t)),
          (this.baseColorNode = this.colorNode));
      }
      (e.context.getShadow && (n = e.context.getShadow(this, e)), (this.colorNode = n));
    }
    setup(e) {
      ((this.colorNode = this.baseColorNode || this.colorNode),
        this.light.castShadow
          ? e.object.receiveShadow && this.setupShadow(e)
          : this.shadowNode !== null &&
            (this.shadowNode.dispose(), (this.shadowNode = null), (this.shadowColorNode = null)));
      let t = this.setupDirect(e),
        n = this.setupDirectRectArea(e);
      (t && e.lightsNode.setupDirectLight(e, this, t),
        n && e.lightsNode.setupDirectRectAreaLight(e, this, n));
    }
    update() {
      let { light: e } = this;
      this.color.copy(e.color).multiplyScalar(e.intensity);
    }
  },
  _k = P(({ lightDistance: e, cutoffDistance: t, decayExponent: n }) => {
    let r = e.pow(n).max(0.01).reciprocal();
    return t.greaterThan(0).select(r.mul(e.div(t).pow4().oneMinus().clamp().pow2()), r);
  }),
  vk = ({ color: e, lightVector: t, cutoffDistance: n, decayExponent: r }) => {
    let i = t.normalize(),
      a = _k({ lightDistance: t.length(), cutoffDistance: n, decayExponent: r });
    return { lightDirection: i, lightColor: e.mul(a) };
  },
  yk = class extends gk {
    static get type() {
      return `PointLightNode`;
    }
    constructor(e = null) {
      (super(e),
        (this.cutoffDistanceNode = bd(0).setGroup(_d)),
        (this.decayExponentNode = bd(2).setGroup(_d)));
    }
    update(e) {
      let { light: t } = this;
      (super.update(e),
        (this.cutoffDistanceNode.value = t.distance),
        (this.decayExponentNode.value = t.decay));
    }
    setupShadowNode() {
      return hk(this.light);
    }
    setupDirect(e) {
      return vk({
        color: this.colorNode,
        lightVector: this.getLightVector(e),
        cutoffDistance: this.cutoffDistanceNode,
        decayExponent: this.decayExponentNode,
      });
    }
  },
  bk = P(([e = Vm()]) => {
    let t = e.mul(2),
      n = t.x.floor(),
      r = t.y.floor();
    return n.add(r).mod(2).sign();
  }),
  xk = P(([e = Vm()], { renderer: t, material: n }) => {
    let r = cp(e.mul(2).sub(1)),
      i;
    if (n.alphaToCoverage && t.currentSamples > 0) {
      let e = F(r.fwidth()).toVar();
      i = pp(e.oneMinus(), e.add(1), r).oneMinus();
    } else i = xp(r.greaterThan(1), 0, 1);
    return i;
  }),
  Sk = (e, t = 0) => {
    ((e = hu(e)), (t = F(t)));
    let n = Ad(t, Math.PI / 180),
      r = bf(n),
      i = Sf(n),
      a = e.x,
      o = e.y;
    return hu(Od(Ad(i, a), Ad(r, o)), kd(Ad(i, o), Ad(r, a)));
  },
  Ck = (e, t = 0, n = R(0, 1, 0)) => {
    ((e = R(e)), (t = F(t)), (n = R(n)));
    let r = vf(n),
      i = Ad(t, Math.PI / 180),
      a = bf(i),
      o = Sf(i),
      s = kd(1, o);
    return e
      .mul(o)
      .add(e.cross(r).mul(a))
      .add(r.mul(r.dot(e).mul(s)));
  },
  wk = P(([e, t, n]) => {
    let r = F(n).toVar(),
      i = F(t).toVar();
    return xp(mu(e).toVar(), i, r).uniformFlow();
  }).setLayout({
    name: `mx_select`,
    type: `float`,
    inputs: [
      { name: `b`, type: `bool` },
      { name: `t`, type: `float` },
      { name: `f`, type: `float` },
    ],
  }),
  Tk = P(([e, t]) => {
    let n = mu(t).toVar(),
      r = F(e).toVar();
    return xp(n, r.negate(), r).uniformFlow();
  }).setLayout({
    name: `mx_negate_if`,
    type: `float`,
    inputs: [
      { name: `val`, type: `float` },
      { name: `b`, type: `bool` },
    ],
  }),
  Ek = P(([e]) => I(gf(F(e).toVar()))).setLayout({
    name: `mx_floor`,
    type: `int`,
    inputs: [{ name: `x`, type: `float` }],
  }),
  Dk = P(([e, t]) => {
    let n = F(e).toVar();
    return (t.assign(Ek(n)), n.sub(F(t)));
  }),
  Ok = (e, t, n, r, i, a) => {
    let o = F(kd(1, i)).toVar();
    return kd(1, a)
      .mul(e.mul(o).add(t.mul(i)))
      .add(a.mul(n.mul(o).add(r.mul(i))));
  },
  kk = (e, t, n, r, i, a, o, s, c, l, u) => {
    let d = F(kd(1, c)).toVar(),
      f = F(kd(1, l)).toVar();
    return F(kd(1, u))
      .toVar()
      .mul(f.mul(e.mul(d).add(t.mul(c))).add(l.mul(n.mul(d).add(r.mul(c)))))
      .add(u.mul(f.mul(i.mul(d).add(a.mul(c))).add(l.mul(o.mul(d).add(s.mul(c))))));
  },
  Ak = eT([
    P(([e, t, n, r, i, a]) => {
      let o = F(a).toVar(),
        s = F(i).toVar(),
        c = F(r).toVar(),
        l = F(n).toVar(),
        u = F(t).toVar();
      return Ok(F(e).toVar(), u, l, c, s, o);
    }).setLayout({
      name: `mx_bilerp_0`,
      type: `float`,
      inputs: [
        { name: `v0`, type: `float` },
        { name: `v1`, type: `float` },
        { name: `v2`, type: `float` },
        { name: `v3`, type: `float` },
        { name: `s`, type: `float` },
        { name: `t`, type: `float` },
      ],
    }),
    P(([e, t, n, r, i, a]) => {
      let o = F(a).toVar(),
        s = F(i).toVar(),
        c = R(r).toVar(),
        l = R(n).toVar(),
        u = R(t).toVar();
      return Ok(R(e).toVar(), u, l, c, s, o);
    }).setLayout({
      name: `mx_bilerp_1`,
      type: `vec3`,
      inputs: [
        { name: `v0`, type: `vec3` },
        { name: `v1`, type: `vec3` },
        { name: `v2`, type: `vec3` },
        { name: `v3`, type: `vec3` },
        { name: `s`, type: `float` },
        { name: `t`, type: `float` },
      ],
    }),
  ]),
  jk = eT([
    P(([e, t, n, r, i, a, o, s, c, l, u]) => {
      let d = F(u).toVar(),
        f = F(l).toVar(),
        p = F(c).toVar(),
        m = F(s).toVar(),
        h = F(o).toVar(),
        g = F(a).toVar(),
        _ = F(i).toVar(),
        v = F(r).toVar(),
        y = F(n).toVar(),
        b = F(t).toVar();
      return kk(F(e).toVar(), b, y, v, _, g, h, m, p, f, d);
    }).setLayout({
      name: `mx_trilerp_0`,
      type: `float`,
      inputs: [
        { name: `v0`, type: `float` },
        { name: `v1`, type: `float` },
        { name: `v2`, type: `float` },
        { name: `v3`, type: `float` },
        { name: `v4`, type: `float` },
        { name: `v5`, type: `float` },
        { name: `v6`, type: `float` },
        { name: `v7`, type: `float` },
        { name: `s`, type: `float` },
        { name: `t`, type: `float` },
        { name: `r`, type: `float` },
      ],
    }),
    P(([e, t, n, r, i, a, o, s, c, l, u]) => {
      let d = F(u).toVar(),
        f = F(l).toVar(),
        p = F(c).toVar(),
        m = R(s).toVar(),
        h = R(o).toVar(),
        g = R(a).toVar(),
        _ = R(i).toVar(),
        v = R(r).toVar(),
        y = R(n).toVar(),
        b = R(t).toVar();
      return kk(R(e).toVar(), b, y, v, _, g, h, m, p, f, d);
    }).setLayout({
      name: `mx_trilerp_1`,
      type: `vec3`,
      inputs: [
        { name: `v0`, type: `vec3` },
        { name: `v1`, type: `vec3` },
        { name: `v2`, type: `vec3` },
        { name: `v3`, type: `vec3` },
        { name: `v4`, type: `vec3` },
        { name: `v5`, type: `vec3` },
        { name: `v6`, type: `vec3` },
        { name: `v7`, type: `vec3` },
        { name: `s`, type: `float` },
        { name: `t`, type: `float` },
        { name: `r`, type: `float` },
      ],
    }),
  ]),
  Mk = eT([
    P(([e, t, n]) => {
      let r = F(n).toVar(),
        i = F(t).toVar(),
        a = L(L(e).toVar().bitAnd(L(7))).toVar(),
        o = F(wk(a.lessThan(L(4)), i, r)).toVar(),
        s = F(Ad(2, wk(a.lessThan(L(4)), r, i))).toVar();
      return Tk(o, mu(a.bitAnd(L(1)))).add(Tk(s, mu(a.bitAnd(L(2)))));
    }).setLayout({
      name: `mx_gradient_float_0`,
      type: `float`,
      inputs: [
        { name: `hash`, type: `uint` },
        { name: `x`, type: `float` },
        { name: `y`, type: `float` },
      ],
    }),
    P(([e, t, n, r]) => {
      let i = F(r).toVar(),
        a = F(n).toVar(),
        o = F(t).toVar(),
        s = L(L(e).toVar().bitAnd(L(15))).toVar(),
        c = F(wk(s.lessThan(L(8)), o, a)).toVar(),
        l = F(wk(s.lessThan(L(4)), a, wk(s.equal(L(12)).or(s.equal(L(14))), o, i))).toVar();
      return Tk(c, mu(s.bitAnd(L(1)))).add(Tk(l, mu(s.bitAnd(L(2)))));
    }).setLayout({
      name: `mx_gradient_float_1`,
      type: `float`,
      inputs: [
        { name: `hash`, type: `uint` },
        { name: `x`, type: `float` },
        { name: `y`, type: `float` },
        { name: `z`, type: `float` },
      ],
    }),
  ]),
  Nk = eT([
    P(([e, t, n]) => {
      let r = F(n).toVar(),
        i = F(t).toVar(),
        a = bu(e).toVar();
      return R(Mk(a.x, i, r), Mk(a.y, i, r), Mk(a.z, i, r));
    }).setLayout({
      name: `mx_gradient_vec3_0`,
      type: `vec3`,
      inputs: [
        { name: `hash`, type: `uvec3` },
        { name: `x`, type: `float` },
        { name: `y`, type: `float` },
      ],
    }),
    P(([e, t, n, r]) => {
      let i = F(r).toVar(),
        a = F(n).toVar(),
        o = F(t).toVar(),
        s = bu(e).toVar();
      return R(Mk(s.x, o, a, i), Mk(s.y, o, a, i), Mk(s.z, o, a, i));
    }).setLayout({
      name: `mx_gradient_vec3_1`,
      type: `vec3`,
      inputs: [
        { name: `hash`, type: `uvec3` },
        { name: `x`, type: `float` },
        { name: `y`, type: `float` },
        { name: `z`, type: `float` },
      ],
    }),
  ]),
  Pk = P(([e]) => Ad(0.6616, F(e).toVar())).setLayout({
    name: `mx_gradient_scale2d_0`,
    type: `float`,
    inputs: [{ name: `v`, type: `float` }],
  }),
  Fk = P(([e]) => Ad(0.982, F(e).toVar())).setLayout({
    name: `mx_gradient_scale3d_0`,
    type: `float`,
    inputs: [{ name: `v`, type: `float` }],
  }),
  Ik = eT([
    Pk,
    P(([e]) => Ad(0.6616, R(e).toVar())).setLayout({
      name: `mx_gradient_scale2d_1`,
      type: `vec3`,
      inputs: [{ name: `v`, type: `vec3` }],
    }),
  ]),
  Lk = eT([
    Fk,
    P(([e]) => Ad(0.982, R(e).toVar())).setLayout({
      name: `mx_gradient_scale3d_1`,
      type: `vec3`,
      inputs: [{ name: `v`, type: `vec3` }],
    }),
  ]),
  Rk = P(([e, t]) => {
    let n = I(t).toVar(),
      r = L(e).toVar();
    return r.shiftLeft(n).bitOr(r.shiftRight(I(32).sub(n)));
  }).setLayout({
    name: `mx_rotl32`,
    type: `uint`,
    inputs: [
      { name: `x`, type: `uint` },
      { name: `k`, type: `int` },
    ],
  }),
  zk = P(
    ([e, t, n]) => (
      (e = L(e).toVar()),
      (t = L(t).toVar()),
      (n = L(n).toVar()),
      e.subAssign(n),
      e.bitXorAssign(Rk(n, I(4))),
      n.addAssign(t),
      t.subAssign(e),
      t.bitXorAssign(Rk(e, I(6))),
      e.addAssign(n),
      n.subAssign(t),
      n.bitXorAssign(Rk(t, I(8))),
      t.addAssign(e),
      e.subAssign(n),
      e.bitXorAssign(Rk(n, I(16))),
      n.addAssign(t),
      t.subAssign(e),
      t.bitXorAssign(Rk(e, I(19))),
      e.addAssign(n),
      n.subAssign(t),
      n.bitXorAssign(Rk(t, I(4))),
      t.addAssign(e),
      bu(e, t, n)
    ),
  ).setLayout({
    name: `mx_bjmix`,
    type: `uvec3`,
    inputs: [
      { name: `a`, type: `uint` },
      { name: `b`, type: `uint` },
      { name: `c`, type: `uint` },
    ],
  }),
  Bk = P(([e, t, n]) => {
    let r = L(n).toVar(),
      i = L(t).toVar(),
      a = L(e).toVar();
    return (
      r.bitXorAssign(i),
      r.subAssign(Rk(i, I(14))),
      a.bitXorAssign(r),
      a.subAssign(Rk(r, I(11))),
      i.bitXorAssign(a),
      i.subAssign(Rk(a, I(25))),
      r.bitXorAssign(i),
      r.subAssign(Rk(i, I(16))),
      a.bitXorAssign(r),
      a.subAssign(Rk(r, I(4))),
      i.bitXorAssign(a),
      i.subAssign(Rk(a, I(14))),
      r.bitXorAssign(i),
      r.subAssign(Rk(i, I(24))),
      r
    );
  }).setLayout({
    name: `mx_bjfinal`,
    type: `uint`,
    inputs: [
      { name: `a`, type: `uint` },
      { name: `b`, type: `uint` },
      { name: `c`, type: `uint` },
    ],
  }),
  Vk = P(([e]) => F(L(e).toVar()).div(F(L(4294967295)))).setLayout({
    name: `mx_bits_to_01`,
    type: `float`,
    inputs: [{ name: `bits`, type: `uint` }],
  }),
  Hk = P(([e]) => {
    let t = F(e).toVar();
    return t
      .mul(t)
      .mul(t)
      .mul(t.mul(t.mul(6).sub(15)).add(10));
  }).setLayout({ name: `mx_fade`, type: `float`, inputs: [{ name: `t`, type: `float` }] }),
  Uk = eT([
    P(([e]) => {
      let t = I(e).toVar(),
        n = L(L(1)).toVar(),
        r = L(
          L(3735928559)
            .add(n.shiftLeft(L(2)))
            .add(L(13)),
        ).toVar();
      return Bk(r.add(L(t)), r, r);
    }).setLayout({ name: `mx_hash_int_0`, type: `uint`, inputs: [{ name: `x`, type: `int` }] }),
    P(([e, t]) => {
      let n = I(t).toVar(),
        r = I(e).toVar(),
        i = L(L(2)).toVar(),
        a = L().toVar(),
        o = L().toVar(),
        s = L().toVar();
      return (
        a.assign(
          o.assign(
            s.assign(
              L(3735928559)
                .add(i.shiftLeft(L(2)))
                .add(L(13)),
            ),
          ),
        ),
        a.addAssign(L(r)),
        o.addAssign(L(n)),
        Bk(a, o, s)
      );
    }).setLayout({
      name: `mx_hash_int_1`,
      type: `uint`,
      inputs: [
        { name: `x`, type: `int` },
        { name: `y`, type: `int` },
      ],
    }),
    P(([e, t, n]) => {
      let r = I(n).toVar(),
        i = I(t).toVar(),
        a = I(e).toVar(),
        o = L(L(3)).toVar(),
        s = L().toVar(),
        c = L().toVar(),
        l = L().toVar();
      return (
        s.assign(
          c.assign(
            l.assign(
              L(3735928559)
                .add(o.shiftLeft(L(2)))
                .add(L(13)),
            ),
          ),
        ),
        s.addAssign(L(a)),
        c.addAssign(L(i)),
        l.addAssign(L(r)),
        Bk(s, c, l)
      );
    }).setLayout({
      name: `mx_hash_int_2`,
      type: `uint`,
      inputs: [
        { name: `x`, type: `int` },
        { name: `y`, type: `int` },
        { name: `z`, type: `int` },
      ],
    }),
    P(([e, t, n, r]) => {
      let i = I(r).toVar(),
        a = I(n).toVar(),
        o = I(t).toVar(),
        s = I(e).toVar(),
        c = L(L(4)).toVar(),
        l = L().toVar(),
        u = L().toVar(),
        d = L().toVar();
      (l.assign(
        u.assign(
          d.assign(
            L(3735928559)
              .add(c.shiftLeft(L(2)))
              .add(L(13)),
          ),
        ),
      ),
        l.addAssign(L(s)),
        u.addAssign(L(o)),
        d.addAssign(L(a)));
      let f = bu(zk(l, u, d)).toVar();
      return (l.assign(f.x), u.assign(f.y), d.assign(f.z), l.addAssign(L(i)), Bk(l, u, d));
    }).setLayout({
      name: `mx_hash_int_3`,
      type: `uint`,
      inputs: [
        { name: `x`, type: `int` },
        { name: `y`, type: `int` },
        { name: `z`, type: `int` },
        { name: `xx`, type: `int` },
      ],
    }),
    P(([e, t, n, r, i]) => {
      let a = I(i).toVar(),
        o = I(r).toVar(),
        s = I(n).toVar(),
        c = I(t).toVar(),
        l = I(e).toVar(),
        u = L(L(5)).toVar(),
        d = L().toVar(),
        f = L().toVar(),
        p = L().toVar();
      (d.assign(
        f.assign(
          p.assign(
            L(3735928559)
              .add(u.shiftLeft(L(2)))
              .add(L(13)),
          ),
        ),
      ),
        d.addAssign(L(l)),
        f.addAssign(L(c)),
        p.addAssign(L(s)));
      let m = bu(zk(d, f, p)).toVar();
      return (d.assign(m.x), f.assign(m.y), p.assign(m.z), d.addAssign(L(o)), f.addAssign(L(a)), Bk(d, f, p));
    }).setLayout({
      name: `mx_hash_int_4`,
      type: `uint`,
      inputs: [
        { name: `x`, type: `int` },
        { name: `y`, type: `int` },
        { name: `z`, type: `int` },
        { name: `xx`, type: `int` },
        { name: `yy`, type: `int` },
      ],
    }),
  ]),
  Wk = eT([
    P(([e, t]) => {
      let n = I(t).toVar(),
        r = L(Uk(I(e).toVar(), n)).toVar(),
        i = bu().toVar();
      return (
        i.x.assign(r.bitAnd(I(255))),
        i.y.assign(r.shiftRight(I(8)).bitAnd(I(255))),
        i.z.assign(r.shiftRight(I(16)).bitAnd(I(255))),
        i
      );
    }).setLayout({
      name: `mx_hash_vec3_0`,
      type: `uvec3`,
      inputs: [
        { name: `x`, type: `int` },
        { name: `y`, type: `int` },
      ],
    }),
    P(([e, t, n]) => {
      let r = I(n).toVar(),
        i = I(t).toVar(),
        a = L(Uk(I(e).toVar(), i, r)).toVar(),
        o = bu().toVar();
      return (
        o.x.assign(a.bitAnd(I(255))),
        o.y.assign(a.shiftRight(I(8)).bitAnd(I(255))),
        o.z.assign(a.shiftRight(I(16)).bitAnd(I(255))),
        o
      );
    }).setLayout({
      name: `mx_hash_vec3_1`,
      type: `uvec3`,
      inputs: [
        { name: `x`, type: `int` },
        { name: `y`, type: `int` },
        { name: `z`, type: `int` },
      ],
    }),
  ]),
  Gk = eT([
    P(([e]) => {
      let t = hu(e).toVar(),
        n = I().toVar(),
        r = I().toVar(),
        i = F(Dk(t.x, n)).toVar(),
        a = F(Dk(t.y, r)).toVar(),
        o = F(Hk(i)).toVar(),
        s = F(Hk(a)).toVar();
      return Ik(
        F(
          Ak(
            Mk(Uk(n, r), i, a),
            Mk(Uk(n.add(I(1)), r), i.sub(1), a),
            Mk(Uk(n, r.add(I(1))), i, a.sub(1)),
            Mk(Uk(n.add(I(1)), r.add(I(1))), i.sub(1), a.sub(1)),
            o,
            s,
          ),
        ).toVar(),
      );
    }).setLayout({ name: `mx_perlin_noise_float_0`, type: `float`, inputs: [{ name: `p`, type: `vec2` }] }),
    P(([e]) => {
      let t = R(e).toVar(),
        n = I().toVar(),
        r = I().toVar(),
        i = I().toVar(),
        a = F(Dk(t.x, n)).toVar(),
        o = F(Dk(t.y, r)).toVar(),
        s = F(Dk(t.z, i)).toVar(),
        c = F(Hk(a)).toVar(),
        l = F(Hk(o)).toVar(),
        u = F(Hk(s)).toVar();
      return Lk(
        F(
          jk(
            Mk(Uk(n, r, i), a, o, s),
            Mk(Uk(n.add(I(1)), r, i), a.sub(1), o, s),
            Mk(Uk(n, r.add(I(1)), i), a, o.sub(1), s),
            Mk(Uk(n.add(I(1)), r.add(I(1)), i), a.sub(1), o.sub(1), s),
            Mk(Uk(n, r, i.add(I(1))), a, o, s.sub(1)),
            Mk(Uk(n.add(I(1)), r, i.add(I(1))), a.sub(1), o, s.sub(1)),
            Mk(Uk(n, r.add(I(1)), i.add(I(1))), a, o.sub(1), s.sub(1)),
            Mk(Uk(n.add(I(1)), r.add(I(1)), i.add(I(1))), a.sub(1), o.sub(1), s.sub(1)),
            c,
            l,
            u,
          ),
        ).toVar(),
      );
    }).setLayout({ name: `mx_perlin_noise_float_1`, type: `float`, inputs: [{ name: `p`, type: `vec3` }] }),
  ]),
  Kk = eT([
    P(([e]) => {
      let t = hu(e).toVar(),
        n = I().toVar(),
        r = I().toVar(),
        i = F(Dk(t.x, n)).toVar(),
        a = F(Dk(t.y, r)).toVar(),
        o = F(Hk(i)).toVar(),
        s = F(Hk(a)).toVar();
      return Ik(
        R(
          Ak(
            Nk(Wk(n, r), i, a),
            Nk(Wk(n.add(I(1)), r), i.sub(1), a),
            Nk(Wk(n, r.add(I(1))), i, a.sub(1)),
            Nk(Wk(n.add(I(1)), r.add(I(1))), i.sub(1), a.sub(1)),
            o,
            s,
          ),
        ).toVar(),
      );
    }).setLayout({ name: `mx_perlin_noise_vec3_0`, type: `vec3`, inputs: [{ name: `p`, type: `vec2` }] }),
    P(([e]) => {
      let t = R(e).toVar(),
        n = I().toVar(),
        r = I().toVar(),
        i = I().toVar(),
        a = F(Dk(t.x, n)).toVar(),
        o = F(Dk(t.y, r)).toVar(),
        s = F(Dk(t.z, i)).toVar(),
        c = F(Hk(a)).toVar(),
        l = F(Hk(o)).toVar(),
        u = F(Hk(s)).toVar();
      return Lk(
        R(
          jk(
            Nk(Wk(n, r, i), a, o, s),
            Nk(Wk(n.add(I(1)), r, i), a.sub(1), o, s),
            Nk(Wk(n, r.add(I(1)), i), a, o.sub(1), s),
            Nk(Wk(n.add(I(1)), r.add(I(1)), i), a.sub(1), o.sub(1), s),
            Nk(Wk(n, r, i.add(I(1))), a, o, s.sub(1)),
            Nk(Wk(n.add(I(1)), r, i.add(I(1))), a.sub(1), o, s.sub(1)),
            Nk(Wk(n, r.add(I(1)), i.add(I(1))), a, o.sub(1), s.sub(1)),
            Nk(Wk(n.add(I(1)), r.add(I(1)), i.add(I(1))), a.sub(1), o.sub(1), s.sub(1)),
            c,
            l,
            u,
          ),
        ).toVar(),
      );
    }).setLayout({ name: `mx_perlin_noise_vec3_1`, type: `vec3`, inputs: [{ name: `p`, type: `vec3` }] }),
  ]),
  qk = eT([
    P(([e]) => Vk(Uk(I(Ek(F(e).toVar())).toVar()))).setLayout({
      name: `mx_cell_noise_float_0`,
      type: `float`,
      inputs: [{ name: `p`, type: `float` }],
    }),
    P(([e]) => {
      let t = hu(e).toVar();
      return Vk(Uk(I(Ek(t.x)).toVar(), I(Ek(t.y)).toVar()));
    }).setLayout({ name: `mx_cell_noise_float_1`, type: `float`, inputs: [{ name: `p`, type: `vec2` }] }),
    P(([e]) => {
      let t = R(e).toVar();
      return Vk(Uk(I(Ek(t.x)).toVar(), I(Ek(t.y)).toVar(), I(Ek(t.z)).toVar()));
    }).setLayout({ name: `mx_cell_noise_float_2`, type: `float`, inputs: [{ name: `p`, type: `vec3` }] }),
    P(([e]) => {
      let t = Su(e).toVar();
      return Vk(Uk(I(Ek(t.x)).toVar(), I(Ek(t.y)).toVar(), I(Ek(t.z)).toVar(), I(Ek(t.w)).toVar()));
    }).setLayout({ name: `mx_cell_noise_float_3`, type: `float`, inputs: [{ name: `p`, type: `vec4` }] }),
  ]),
  Jk = eT([
    P(([e]) => {
      let t = I(Ek(F(e).toVar())).toVar();
      return R(Vk(Uk(t, I(0))), Vk(Uk(t, I(1))), Vk(Uk(t, I(2))));
    }).setLayout({ name: `mx_cell_noise_vec3_0`, type: `vec3`, inputs: [{ name: `p`, type: `float` }] }),
    P(([e]) => {
      let t = hu(e).toVar(),
        n = I(Ek(t.x)).toVar(),
        r = I(Ek(t.y)).toVar();
      return R(Vk(Uk(n, r, I(0))), Vk(Uk(n, r, I(1))), Vk(Uk(n, r, I(2))));
    }).setLayout({ name: `mx_cell_noise_vec3_1`, type: `vec3`, inputs: [{ name: `p`, type: `vec2` }] }),
    P(([e]) => {
      let t = R(e).toVar(),
        n = I(gf(t.x)).toVar(),
        r = I(gf(t.y)).toVar(),
        i = I(gf(t.z)).toVar(),
        a = L(3735928588).toVar(),
        o = L().toVar(),
        s = L().toVar(),
        c = L().toVar();
      (o.assign(s.assign(c.assign(a))), o.addAssign(L(n)), s.addAssign(L(r)), c.addAssign(L(i)));
      let l = bu(zk(o, s, c)).toVar(),
        u = Bk(l.x, l.y, l.z),
        d = Bk(Od(l.x, L(1)), l.y, l.z),
        f = Bk(Od(l.x, L(2)), l.y, l.z);
      return R(Vk(u), Vk(d), Vk(f));
    }).setLayout({ name: `mx_cell_noise_vec3_2`, type: `vec3`, inputs: [{ name: `p`, type: `vec3` }] }),
    P(([e]) => {
      let t = Su(e).toVar(),
        n = I(Ek(t.x)).toVar(),
        r = I(Ek(t.y)).toVar(),
        i = I(Ek(t.z)).toVar(),
        a = I(Ek(t.w)).toVar(),
        o = L(3735928592).toVar(),
        s = L().toVar(),
        c = L().toVar(),
        l = L().toVar();
      (s.assign(c.assign(l.assign(o))), s.addAssign(L(n)), c.addAssign(L(r)), l.addAssign(L(i)));
      let u = bu(zk(s, c, l)).toVar();
      return (
        s.assign(u.x),
        c.assign(u.y),
        l.assign(u.z),
        s.addAssign(L(a)),
        R(Vk(Bk(s, c, l)), Vk(Bk(s, Od(c, L(1)), l)), Vk(Bk(s, Od(c, L(2)), l)))
      );
    }).setLayout({ name: `mx_cell_noise_vec3_3`, type: `vec3`, inputs: [{ name: `p`, type: `vec4` }] }),
  ]),
  Yk = P(([e]) => {
    let t = R(e).toVar(),
      n = I(gf(t.x)).toVar(),
      r = I(gf(t.y)).toVar(),
      i = I(gf(t.z)).toVar(),
      a = L(3735928588).toVar(),
      o = L().toVar(),
      s = L().toVar(),
      c = L().toVar();
    (o.assign(s.assign(c.assign(a))), o.addAssign(L(n)), s.addAssign(L(r)), c.addAssign(L(i)));
    let l = bu(zk(o, s, c)).toVar(),
      u = Bk(l.x, l.y, l.z),
      d = Bk(Od(l.x, L(1)), l.y, l.z),
      f = Bk(Od(l.x, L(2)), l.y, l.z);
    return R(Vk(u), Vk(d), Vk(f));
  }),
  Xk = P(([e, t, n, r]) => {
    let i = F(r).toVar(),
      a = F(n).toVar(),
      o = I(t).toVar(),
      s = hu(e).toVar(),
      c = F(0).toVar(),
      l = F(1).toVar();
    return (
      sy(o, () => {
        (c.addAssign(l.mul(Gk(s))), l.mulAssign(i), s.mulAssign(a));
      }),
      c
    );
  }).setLayout({
    name: `mx_fractal_noise_float_2d`,
    type: `float`,
    inputs: [
      { name: `p`, type: `vec2` },
      { name: `octaves`, type: `int` },
      { name: `lacunarity`, type: `float` },
      { name: `diminish`, type: `float` },
    ],
  }),
  Zk = P(([e, t, n, r]) => {
    let i = F(r).toVar(),
      a = F(n).toVar(),
      o = I(t).toVar(),
      s = R(e).toVar(),
      c = F(0).toVar(),
      l = F(1).toVar();
    return (
      sy(o, () => {
        (c.addAssign(l.mul(Gk(s))), l.mulAssign(i), s.mulAssign(a));
      }),
      c
    );
  }).setLayout({
    name: `mx_fractal_noise_float`,
    type: `float`,
    inputs: [
      { name: `p`, type: `vec3` },
      { name: `octaves`, type: `int` },
      { name: `lacunarity`, type: `float` },
      { name: `diminish`, type: `float` },
    ],
  }),
  Qk = P(([e, t, n, r]) => {
    let i = F(r).toVar(),
      a = F(n).toVar(),
      o = I(t).toVar(),
      s = R(e).toVar(),
      c = R(0).toVar(),
      l = F(1).toVar();
    return (
      sy(o, () => {
        (c.addAssign(l.mul(Kk(s))), l.mulAssign(i), s.mulAssign(a));
      }),
      c
    );
  }).setLayout({
    name: `mx_fractal_noise_vec3`,
    type: `vec3`,
    inputs: [
      { name: `p`, type: `vec3` },
      { name: `octaves`, type: `int` },
      { name: `lacunarity`, type: `float` },
      { name: `diminish`, type: `float` },
    ],
  }),
  $k = P(([e, t, n, r]) => {
    let i = F(r).toVar(),
      a = F(n).toVar(),
      o = I(t).toVar(),
      s = R(e).toVar();
    return hu(Zk(s, o, a, i), Zk(s.add(R(I(19), I(193), I(17))), o, a, i));
  }).setLayout({
    name: `mx_fractal_noise_vec2`,
    type: `vec2`,
    inputs: [
      { name: `p`, type: `vec3` },
      { name: `octaves`, type: `int` },
      { name: `lacunarity`, type: `float` },
      { name: `diminish`, type: `float` },
    ],
  }),
  eA = P(([e, t, n, r]) => {
    let i = F(r).toVar(),
      a = F(n).toVar(),
      o = I(t).toVar(),
      s = R(e).toVar();
    return Su(R(Qk(s, o, a, i)).toVar(), F(Zk(s.add(R(I(19), I(193), I(17))), o, a, i)).toVar());
  }).setLayout({
    name: `mx_fractal_noise_vec4`,
    type: `vec4`,
    inputs: [
      { name: `p`, type: `vec3` },
      { name: `octaves`, type: `int` },
      { name: `lacunarity`, type: `float` },
      { name: `diminish`, type: `float` },
    ],
  }),
  tA = eT([
    P(([e, t, n, r, i, a, o]) => {
      let s = I(o).toVar(),
        c = F(a).toVar(),
        l = I(i).toVar(),
        u = I(r).toVar(),
        d = I(n).toVar(),
        f = I(t).toVar(),
        p = hu(e).toVar(),
        m = R(Jk(hu(f.add(u), d.add(l)))).toVar(),
        h = hu(m.x, m.y).toVar();
      (h.subAssign(0.5), h.mulAssign(c), h.addAssign(0.5));
      let g = hu(
        hu(hu(F(f), F(d)).add(h))
          .toVar()
          .sub(p),
      ).toVar();
      return (
        uu(s.equal(I(2)), () => Mf(g.x).add(Mf(g.y))),
        uu(s.equal(I(3)), () => qf(Mf(g.x), Mf(g.y))),
        Qf(g, g)
      );
    }).setLayout({
      name: `mx_worley_distance_0`,
      type: `float`,
      inputs: [
        { name: `p`, type: `vec2` },
        { name: `x`, type: `int` },
        { name: `y`, type: `int` },
        { name: `xoff`, type: `int` },
        { name: `yoff`, type: `int` },
        { name: `jitter`, type: `float` },
        { name: `metric`, type: `int` },
      ],
    }),
    P(([e, t, n, r, i, a, o, s, c]) => {
      let l = I(c).toVar(),
        u = F(s).toVar(),
        d = I(o).toVar(),
        f = I(a).toVar(),
        p = I(i).toVar(),
        m = I(r).toVar(),
        h = I(n).toVar(),
        g = I(t).toVar(),
        _ = R(e).toVar(),
        v = R(Yk(R(g.add(p), h.add(f), m.add(d)))).toVar();
      (v.subAssign(0.5), v.mulAssign(u), v.addAssign(0.5));
      let y = R(
        R(R(F(g), F(h), F(m)).add(v))
          .toVar()
          .sub(_),
      ).toVar();
      return (
        uu(l.equal(I(2)), () => Mf(y.x).add(Mf(y.y)).add(Mf(y.z))),
        uu(l.equal(I(3)), () => qf(Mf(y.x), Mf(y.y), Mf(y.z))),
        Qf(y, y)
      );
    }).setLayout({
      name: `mx_worley_distance_1`,
      type: `float`,
      inputs: [
        { name: `p`, type: `vec3` },
        { name: `x`, type: `int` },
        { name: `y`, type: `int` },
        { name: `z`, type: `int` },
        { name: `xoff`, type: `int` },
        { name: `yoff`, type: `int` },
        { name: `zoff`, type: `int` },
        { name: `jitter`, type: `float` },
        { name: `metric`, type: `int` },
      ],
    }),
  ]),
  nA = (e, t = 1, n = 0) => Gk(e).mul(t).add(n),
  rA = P(([e, t, n]) => {
    let r = R(e).toVar(),
      i = F(t).toVar(),
      a = I(n).toVar(),
      o = I().toVar(),
      s = I().toVar(),
      c = I().toVar(),
      l = R(Dk(r.x, o), Dk(r.y, s), Dk(r.z, c)).toVar(),
      u = F(1e6).toVar(),
      d = R(0, 0, 0).toVar();
    return (
      sy({ start: -1, end: I(1), name: `x`, condition: `<=` }, ({ x: e }) => {
        sy({ start: -1, end: I(1), name: `y`, condition: `<=` }, ({ y: t }) => {
          sy({ start: -1, end: I(1), name: `z`, condition: `<=` }, ({ z: n }) => {
            let r = F(tA(l, e, t, n, o, s, c, i, I(0))).toVar(),
              a = R(Yk(R(o.add(e), s.add(t), c.add(n)))).toVar();
            (a.subAssign(0.5), a.mulAssign(i), a.addAssign(0.5));
            let f = R(R(F(e), F(t), F(n)).add(a).sub(l)).toVar();
            uu(r.lessThan(u), () => {
              (u.assign(r), d.assign(f));
            });
          });
        });
      }),
      uu(a.equal(I(1)), () => {
        u.assign(qk(d.add(r)));
      }).Else(() => {
        u.assign(mf(u));
      }),
      u
    );
  }),
  iA = P(([e, t, n]) => {
    let r = hu(e).toVar(),
      i = F(t).toVar(),
      a = I(n).toVar(),
      o = gf(r).toVar(),
      s = hu(yf(r.x), yf(r.y)).toVar(),
      c = F(1e6).toVar(),
      l = hu(0, 0).toVar();
    return (
      sy({ start: -1, end: I(1), name: `x`, condition: `<=` }, ({ x: e }) => {
        sy({ start: -1, end: I(1), name: `y`, condition: `<=` }, ({ y: t }) => {
          let n = hu(F(e), F(t)).toVar(),
            r = hu(n.x.add(o.x), n.y.add(o.y)).toVar(),
            a = hu(qk(R(r.x, r.y, 0)), qk(R(r.x, r.y, 1))).toVar();
          (a.subAssign(0.5), a.mulAssign(i), a.addAssign(0.5));
          let u = hu(n.add(a).sub(s)).toVar(),
            d = Qf(u, u).toVar();
          uu(d.lessThan(c), () => {
            (c.assign(d), l.assign(u));
          });
        });
      }),
      uu(a.equal(I(1)), () => {
        c.assign(qk(l.add(r)));
      }).Else(() => {
        c.assign(mf(c));
      }),
      c
    );
  }),
  aA = P(([e, t, n]) => {
    let r = I(n).toVar(),
      i = F(t).toVar(),
      a = hu(e).toVar(),
      o = I().toVar(),
      s = I().toVar(),
      c = hu(Dk(a.x, o), Dk(a.y, s)).toVar(),
      l = hu(1e6, 1e6).toVar();
    return (
      sy({ start: -1, end: I(1), name: `x`, condition: `<=` }, ({ x: e }) => {
        sy({ start: -1, end: I(1), name: `y`, condition: `<=` }, ({ y: t }) => {
          let n = F(tA(c, e, t, o, s, i, r)).toVar();
          uu(n.lessThan(l.x), () => {
            (l.y.assign(l.x), l.x.assign(n));
          }).ElseIf(n.lessThan(l.y), () => {
            l.y.assign(n);
          });
        });
      }),
      uu(r.equal(I(0)), () => {
        l.assign(mf(l));
      }),
      l
    );
  }).setLayout({
    name: `mx_worley_noise_vec2_0`,
    type: `vec2`,
    inputs: [
      { name: `p`, type: `vec2` },
      { name: `jitter`, type: `float` },
      { name: `metric`, type: `int` },
    ],
  }),
  oA = P(([e, t, n]) => {
    let r = I(n).toVar(),
      i = F(t).toVar(),
      a = hu(e).toVar(),
      o = I().toVar(),
      s = I().toVar(),
      c = hu(Dk(a.x, o), Dk(a.y, s)).toVar(),
      l = R(1e6, 1e6, 1e6).toVar();
    return (
      sy({ start: -1, end: I(1), name: `x`, condition: `<=` }, ({ x: e }) => {
        sy({ start: -1, end: I(1), name: `y`, condition: `<=` }, ({ y: t }) => {
          let n = F(tA(c, e, t, o, s, i, r)).toVar();
          uu(n.lessThan(l.x), () => {
            (l.z.assign(l.y), l.y.assign(l.x), l.x.assign(n));
          })
            .ElseIf(n.lessThan(l.y), () => {
              (l.z.assign(l.y), l.y.assign(n));
            })
            .ElseIf(n.lessThan(l.z), () => {
              l.z.assign(n);
            });
        });
      }),
      uu(r.equal(I(0)), () => {
        l.assign(mf(l));
      }),
      l
    );
  }).setLayout({
    name: `mx_worley_noise_vec3_0`,
    type: `vec3`,
    inputs: [
      { name: `p`, type: `vec2` },
      { name: `jitter`, type: `float` },
      { name: `metric`, type: `int` },
    ],
  }),
  sA = eT([
    aA,
    P(([e, t, n]) => {
      let r = I(n).toVar(),
        i = F(t).toVar(),
        a = R(e).toVar(),
        o = I().toVar(),
        s = I().toVar(),
        c = I().toVar(),
        l = R(Dk(a.x, o), Dk(a.y, s), Dk(a.z, c)).toVar(),
        u = hu(1e6, 1e6).toVar();
      return (
        sy({ start: -1, end: I(1), name: `x`, condition: `<=` }, ({ x: e }) => {
          sy({ start: -1, end: I(1), name: `y`, condition: `<=` }, ({ y: t }) => {
            sy({ start: -1, end: I(1), name: `z`, condition: `<=` }, ({ z: n }) => {
              let a = F(tA(l, e, t, n, o, s, c, i, r)).toVar();
              uu(a.lessThan(u.x), () => {
                (u.y.assign(u.x), u.x.assign(a));
              }).ElseIf(a.lessThan(u.y), () => {
                u.y.assign(a);
              });
            });
          });
        }),
        uu(r.equal(I(0)), () => {
          u.assign(mf(u));
        }),
        u
      );
    }).setLayout({
      name: `mx_worley_noise_vec2_1`,
      type: `vec2`,
      inputs: [
        { name: `p`, type: `vec3` },
        { name: `jitter`, type: `float` },
        { name: `metric`, type: `int` },
      ],
    }),
  ]),
  cA = eT([
    oA,
    P(([e, t, n]) => {
      let r = I(n).toVar(),
        i = F(t).toVar(),
        a = R(e).toVar(),
        o = I().toVar(),
        s = I().toVar(),
        c = I().toVar(),
        l = R(Dk(a.x, o), Dk(a.y, s), Dk(a.z, c)).toVar(),
        u = R(1e6, 1e6, 1e6).toVar();
      return (
        sy({ start: -1, end: I(1), name: `x`, condition: `<=` }, ({ x: e }) => {
          sy({ start: -1, end: I(1), name: `y`, condition: `<=` }, ({ y: t }) => {
            sy({ start: -1, end: I(1), name: `z`, condition: `<=` }, ({ z: n }) => {
              let a = F(tA(l, e, t, n, o, s, c, i, r)).toVar();
              uu(a.lessThan(u.x), () => {
                (u.z.assign(u.y), u.y.assign(u.x), u.x.assign(a));
              })
                .ElseIf(a.lessThan(u.y), () => {
                  (u.z.assign(u.y), u.y.assign(a));
                })
                .ElseIf(a.lessThan(u.z), () => {
                  u.z.assign(a);
                });
            });
          });
        }),
        uu(r.equal(I(0)), () => {
          u.assign(mf(u));
        }),
        u
      );
    }).setLayout({
      name: `mx_worley_noise_vec3_1`,
      type: `vec3`,
      inputs: [
        { name: `p`, type: `vec3` },
        { name: `jitter`, type: `float` },
        { name: `metric`, type: `int` },
      ],
    }),
  ]),
  lA = eT([
    P(([e, t, n, r]) => {
      let i = I(r).toVar(),
        a = I(n).toVar(),
        o = F(t).toVar(),
        s = hu(e).toVar(),
        c = I().toVar(),
        l = I().toVar(),
        u = hu(Dk(s.x, c), Dk(s.y, l)).toVar(),
        d = F(1e6).toVar(),
        f = hu(0, 0).toVar();
      sy({ start: -1, end: I(1), name: `x`, condition: `<=` }, ({ x: e }) => {
        sy({ start: -1, end: I(1), name: `y`, condition: `<=` }, ({ y: t }) => {
          let n = F(tA(u, e, t, c, l, o, i)).toVar(),
            r = R(Jk(hu(c.add(e), l.add(t)))).toVar(),
            a = hu(r.x, r.y).toVar();
          (a.subAssign(0.5), a.mulAssign(o), a.addAssign(0.5));
          let s = hu(hu(F(e), F(t)).add(a).sub(u)).toVar();
          uu(n.lessThan(d), () => {
            (d.assign(n), f.assign(s));
          });
        });
      });
      let p = R(cA(s, o, i)).toVar();
      return (
        uu(a.equal(I(1)), () => {
          p.assign(Jk(f.add(s)));
        }),
        p
      );
    }).setLayout({
      name: `mx_worley_noise_vec3_style_0`,
      type: `vec3`,
      inputs: [
        { name: `p`, type: `vec2` },
        { name: `jitter`, type: `float` },
        { name: `style`, type: `int` },
        { name: `metric`, type: `int` },
      ],
    }),
    P(([e, t, n, r]) => {
      let i = I(r).toVar(),
        a = I(n).toVar(),
        o = F(t).toVar(),
        s = R(e).toVar(),
        c = I().toVar(),
        l = I().toVar(),
        u = I().toVar(),
        d = R(Dk(s.x, c), Dk(s.y, l), Dk(s.z, u)).toVar(),
        f = F(1e6).toVar(),
        p = R(0, 0, 0).toVar();
      sy({ start: -1, end: I(1), name: `x`, condition: `<=` }, ({ x: e }) => {
        sy({ start: -1, end: I(1), name: `y`, condition: `<=` }, ({ y: t }) => {
          sy({ start: -1, end: I(1), name: `z`, condition: `<=` }, ({ z: n }) => {
            let r = F(tA(d, e, t, n, c, l, u, o, i)).toVar(),
              a = R(Yk(R(c.add(e), l.add(t), u.add(n)))).toVar();
            (a.subAssign(0.5), a.mulAssign(o), a.addAssign(0.5));
            let s = R(R(F(e), F(t), F(n)).add(a).sub(d)).toVar();
            uu(r.lessThan(f), () => {
              (f.assign(r), p.assign(s));
            });
          });
        });
      });
      let m = R(cA(s, o, i)).toVar();
      return (
        uu(a.equal(I(1)), () => {
          m.assign(Yk(p.add(s)));
        }),
        m
      );
    }).setLayout({
      name: `mx_worley_noise_vec3_style_1`,
      type: `vec3`,
      inputs: [
        { name: `p`, type: `vec3` },
        { name: `jitter`, type: `float` },
        { name: `style`, type: `int` },
        { name: `metric`, type: `int` },
      ],
    }),
  ]),
  uA = P(([e, t, n, r, i, a, o, s, c, l, u, d]) => {
    let f = I(e).toVar(),
      p = hu(t).toVar(),
      m = hu(n).toVar(),
      h = hu(r).toVar(),
      g = F(i).toVar(),
      _ = F(a).toVar(),
      v = F(o).toVar(),
      y = F(s).toVar(),
      b = I(c).toVar(),
      x = F(l).toVar(),
      S = F(u).toVar(),
      C = I(d).toVar(),
      w = Od(Ad(p, m).toVar(), h).toVar(),
      T = Ad(kd(g, 1), 9e4).toVar(),
      E = Sk(w, T).toVar(),
      D = R(w.x, w.y, T).toVar(),
      O = F(0).toVar();
    (uu(f.equal(I(0)), () => {
      O.assign(nA(E, 0.5, 0.5));
    }),
      uu(f.equal(I(1)), () => {
        O.assign(qk(E));
      }),
      uu(f.equal(I(2)), () => {
        O.assign(iA(w, g, C));
      }),
      uu(f.equal(I(3)), () => {
        O.assign(Zk(D, b, x, S));
      }));
    let k = Od(_, Ad(O, kd(v, _))).toVar(),
      A = up(k, _, v).toVar(),
      j = k.toVar();
    return (
      uu(y.equal(F(1)), () => {
        j.assign(A);
      }),
      j
    );
  }),
  dA = P(([e, t, n, r, i, a, o, s, c, l, u, d]) => {
    let f = I(e).toVar(),
      p = R(t).toVar(),
      m = R(n).toVar(),
      h = R(r).toVar(),
      g = F(i).toVar(),
      _ = F(a).toVar(),
      v = F(o).toVar(),
      y = F(s).toVar(),
      b = I(c).toVar(),
      x = F(l).toVar(),
      S = F(u).toVar(),
      C = I(d).toVar(),
      w = Od(Ad(p, m).toVar(), h).toVar(),
      T = Ck(w, Ad(kd(g, 1), 9e4).toVar(), R(0.1, 1, 0)).toVar(),
      E = nA(T, 0.5, 0.5),
      D = qk(T),
      O = rA(w, g, C),
      k = Zk(T, b, x, S),
      A = E.toVar();
    (uu(f.equal(I(1)), () => {
      A.assign(D);
    }),
      uu(f.equal(I(2)), () => {
        A.assign(O);
      }),
      uu(f.equal(I(3)), () => {
        A.assign(k);
      }));
    let j = Od(_, Ad(A, kd(v, _))).toVar(),
      ee = up(j, _, v).toVar(),
      M = j.toVar();
    return (
      uu(y.equal(F(1)), () => {
        M.assign(ee);
      }),
      M
    );
  }),
  fA = P(([e]) => {
    let t = e.y,
      n = e.z,
      r = R().toVar();
    return (
      uu(t.lessThan(1e-4), () => {
        r.assign(R(n, n, n));
      }).Else(() => {
        let i = e.x;
        i = i.sub(gf(i)).mul(6).toVar();
        let a = I(Vf(i)),
          o = i.sub(F(a)),
          s = n.mul(t.oneMinus()),
          c = n.mul(t.mul(o).oneMinus()),
          l = n.mul(t.mul(o.oneMinus()).oneMinus());
        uu(a.equal(I(0)), () => {
          r.assign(R(n, l, s));
        })
          .ElseIf(a.equal(I(1)), () => {
            r.assign(R(c, n, s));
          })
          .ElseIf(a.equal(I(2)), () => {
            r.assign(R(s, n, l));
          })
          .ElseIf(a.equal(I(3)), () => {
            r.assign(R(s, c, n));
          })
          .ElseIf(a.equal(I(4)), () => {
            r.assign(R(l, s, n));
          })
          .Else(() => {
            r.assign(R(n, s, c));
          });
      }),
      r
    );
  }).setLayout({ name: `mx_hsvtorgb`, type: `vec3`, inputs: [{ name: `hsv`, type: `vec3` }] }),
  pA = P(([e]) => {
    let t = R(e).toVar(),
      n = F(t.x).toVar(),
      r = F(t.y).toVar(),
      i = F(t.z).toVar(),
      a = F(Kf(n, Kf(r, i))).toVar(),
      o = F(qf(n, qf(r, i))).toVar(),
      s = F(o.sub(a)).toVar(),
      c = F().toVar(),
      l = F().toVar(),
      u = F().toVar();
    return (
      u.assign(o),
      uu(o.greaterThan(0), () => {
        l.assign(s.div(o));
      }).Else(() => {
        l.assign(0);
      }),
      uu(l.lessThanEqual(0), () => {
        c.assign(0);
      }).Else(() => {
        (uu(n.greaterThanEqual(o), () => {
          c.assign(r.sub(i).div(s));
        })
          .ElseIf(r.greaterThanEqual(o), () => {
            c.assign(Od(2, i.sub(n).div(s)));
          })
          .Else(() => {
            c.assign(Od(4, n.sub(r).div(s)));
          }),
          c.mulAssign(1 / 6),
          uu(c.lessThan(0), () => {
            c.addAssign(1);
          }));
      }),
      R(c, l, u)
    );
  }).setLayout({ name: `mx_rgbtohsv`, type: `vec3`, inputs: [{ name: `c`, type: `vec3` }] }),
  mA = P(([e]) => {
    let t = R(e).toVar(),
      n = xu(Id(t, R(0.04045))).toVar();
    return lp(R(t.div(12.92)).toVar(), R(ep(qf(t.add(R(0.055)), R(0)).div(1.055), R(2.4))).toVar(), n);
  }).setLayout({
    name: `mx_srgb_texture_to_lin_rec709`,
    type: `vec3`,
    inputs: [{ name: `color`, type: `vec3` }],
  }),
  hA = (e, t) => {
    ((e = F(e)), (t = F(t)));
    let n = hu(t.dFdx(), t.dFdy()).length().mul(0.7071067811865476);
    return pp(e.sub(n), e.add(n), t);
  },
  gA = (e, t, n, r) => lp(e, t, n[r].clamp()),
  _A = (e, t, n = Vm()) => gA(e, t, n, `x`),
  vA = (e, t, n = Vm()) => gA(e, t, n, `y`),
  yA = (e, t, n, r, i = Vm()) => {
    let a = i.x.clamp(),
      o = i.y.clamp(),
      s = lp(e, t, a);
    return lp(lp(n, r, a), s, o);
  },
  bA = (e, t, n, r, i) => lp(e, t, hA(n, r[i])),
  xA = (e, t, n, r = Vm()) => bA(e, t, n, r, `x`),
  SA = (e, t, n, r = Vm()) => bA(e, t, n, r, `y`),
  CA = (e = 1, t = 0, n = Vm()) => n.mul(e).add(t),
  wA = (e, t = 1) => ((e = F(e)), e.abs().pow(t).mul(e.sign())),
  TA = (e, t = 1, n = 0.5) => F(e).sub(n).mul(t).add(n),
  EA = (e = Vm(), t = 1, n = 0) => Gk(e.convert(`vec2|vec3`)).mul(t).add(n),
  DA = (e = Vm(), t = 1, n = 0) => Kk(e.convert(`vec2|vec3`)).mul(t).add(n),
  OA = (e = Vm(), t = 1, n = 0) => (
    (e = e.convert(`vec2|vec3`)),
    Su(Kk(e), Gk(e.add(hu(19, 73))))
      .mul(t)
      .add(n)
  ),
  kA = (e, t = 0, n = 1) => {
    let r = qf(Mf(kd(n, t)), F(1e-6)),
      i = up(jd(kd(e, t), r), F(0), F(1));
    return lp(Ad(Ad(i, i), kd(F(3), Ad(F(2), i))), Jf(n, e), Jf(n, t));
  },
  AA = (e = Vm()) => Jk(e.convert(`vec2|vec3`)),
  jA = (e = Vm(), t = 1, n = 0) => iA(e, t, n),
  MA = (e = Vm(), t = 1, n = 0) => rA(e, t, n),
  NA = (e, t = Vm(), n = hu(1, 1), r = hu(0, 0), i = 1, a = 0, o = 1, s = !1, c = 1, l = 2, u = 0.5, d = 0) =>
    uA(e, t, n, r, i, a, o, s, c, l, u, d),
  PA = (
    e,
    t = Vm(),
    n = R(1, 1, 1),
    r = R(0, 0, 0),
    i = 1,
    a = 0,
    o = 1,
    s = !1,
    c = 1,
    l = 2,
    u = 0.5,
    d = 0,
  ) => dA(e, t, n, r, i, a, o, s, c, l, u, d),
  FA = (e = Vm(), t = 1, n = 0) => MA(e.convert(`vec2|vec3`), t, n),
  IA = (e = Vm(), t = 1) => sA(e.convert(`vec2|vec3`), t, I(1)),
  LA = (e = Vm(), t = 1, n = 1) => cA(e.convert(`vec2|vec3`), t, I(n)),
  RA = (e = Vm(), t = 1, n = 0, r = 0) => lA(e.convert(`vec2|vec3`), t, I(n), I(r)),
  zA = (e = Vm()) => qk(e.convert(`vec2|vec3`)),
  BA = (e = Vm(), t = 3, n = 2, r = 0.5, i = 1) => Xk(e, I(t), n, r).mul(i),
  VA = (e = Vm(), t = 3, n = 2, r = 0.5, i = 1) => Zk(e, I(t), n, r).mul(i),
  HA = (e = Vm(), t = 3, n = 2, r = 0.5, i = 1) => $k(e, I(t), n, r).mul(i),
  UA = (e = Vm(), t = 3, n = 2, r = 0.5, i = 1) => Qk(e, I(t), n, r).mul(i),
  WA = (e = Vm(), t = 3, n = 2, r = 0.5, i = 1) => eA(e, I(t), n, r).mul(i),
  GA = (e, t = F(0)) => Od(e, t),
  KA = (e, t = F(0)) => kd(e, t),
  qA = (e, t = F(1)) => Ad(e, t),
  JA = (e, t = F(1)) => jd(e, t),
  YA = (e, t = F(1)) => kd(e, Ad(t, gf(jd(e, t)))),
  XA = (e, t = F(1)) => ep(e, t),
  ZA = (e = F(0), t = F(1)) => Af(e, t),
  QA = () => tT,
  $A = () => rT,
  ej = (e, t = F(1)) => kd(t, e),
  tj = (e, t, n, r) => e.greaterThan(t).mix(r, n),
  nj = (e, t, n, r) => e.greaterThanEqual(t).mix(r, n),
  rj = (e, t, n, r) => e.equal(t).mix(r, n),
  ij = (e, t = null) => {
    if (typeof t == `string`) {
      let n = { x: 0, r: 0, y: 1, g: 1, z: 2, b: 2, w: 3, a: 3 },
        r = t.replace(/^out/, ``).toLowerCase();
      if (n[r] !== void 0) return e.element(n[r]);
    }
    if (typeof t == `number`) return e.element(t);
    if (typeof t == `string` && t.length === 1) {
      let n = { x: 0, r: 0, y: 1, g: 1, z: 2, b: 2, w: 3, a: 3 };
      if (n[t] !== void 0) return e.element(n[t]);
    }
    return e;
  },
  aj = (e, t = hu(0, 0), n = hu(1, 1), r = F(0), i = hu(0, 0), a = I(0)) => {
    let o = kd(e, t),
      s = Od(kd(Sk(jd(o, n), r), i), t),
      c = Od(jd(Sk(kd(o, i), r), n), t);
    return typeof a == `number` ? (Math.abs(a) > 2 ** -52 ? c : s) : lp(s, c, Jf(0.5, F(a)));
  },
  oj = (e, t = 1, n = Vm()) => {
    let r = F(1 / 16),
      i = F(e),
      a = hu(n),
      o = hu(i.dFdx(), i.dFdy()).mul(F(t)).mul(r),
      s = hu(a.x.dFdx(), a.x.dFdy()),
      c = hu(a.y.dFdx(), a.y.dFdy()),
      l = $f(R(s.x, c.x, o.x), R(s.y, c.y, o.y));
    return (
      (l = Qf(l, l)
        .lessThan(F(1e-12))
        .mix(l, R(0, 0, 1))),
      (l = l.z.lessThan(F(0)).mix(l, l.mul(-1))),
      vf(l).mul(0.5).add(0.5)
    );
  },
  sj = P(([e, t, n]) => {
    let r = vf(e).toVar(),
      i = t.mul(0.5).add(n).sub(pg).div(r).toVar(),
      a = t.mul(-0.5).add(n).sub(pg).div(r).toVar(),
      o = R().toVar();
    ((o.x = r.x.greaterThan(F(0)).select(i.x, a.x)),
      (o.y = r.y.greaterThan(F(0)).select(i.y, a.y)),
      (o.z = r.z.greaterThan(F(0)).select(i.z, a.z)));
    let s = Kf(o.x, o.y, o.z).toVar();
    return pg.add(r.mul(s)).toVar().sub(n);
  }),
  cj = P(([e, t]) => {
    let n = e.x,
      r = e.y,
      i = e.z,
      a = t.element(0).mul(0.886227);
    return (
      (a = a.add(t.element(1).mul(1.023328).mul(r))),
      (a = a.add(t.element(2).mul(1.023328).mul(i))),
      (a = a.add(t.element(3).mul(1.023328).mul(n))),
      (a = a.add(t.element(4).mul(0.858086).mul(n).mul(r))),
      (a = a.add(t.element(5).mul(0.858086).mul(r).mul(i))),
      (a = a.add(t.element(6).mul(i.mul(i).mul(0.743125).sub(0.247708)))),
      (a = a.add(t.element(7).mul(0.858086).mul(n).mul(i))),
      (a = a.add(
        t
          .element(8)
          .mul(0.429043)
          .mul(Ad(n, n).sub(Ad(r, r))),
      )),
      a
    );
  }),
  B = Object.freeze({
    __proto__: null,
    BRDF_GGX: Hb,
    BRDF_Lambert: Eb,
    BRDF_Sheen: Xb,
    BasicPointShadowFilter: dk,
    BasicShadowFilter: qO,
    Break: ly,
    Const: Np,
    Continue: cy,
    DFGLUT: Gb,
    D_GGX: zb,
    D_GGX_Anisotropic: Vb,
    Discard: Dm,
    EPSILON: $d,
    EnvironmentBRDF: Kb,
    F_Schlick: Tb,
    Fn: P,
    HALF_PI: af,
    INFINITY: ef,
    If: uu,
    LTC_Evaluate: ex,
    LTC_Evaluate_Volume: tx,
    LTC_Uv: Zb,
    Loop: sy,
    NodeAccess: Qc,
    NodeShaderStage: Yc,
    NodeType: Zc,
    NodeUpdateType: Xc,
    OnAfterObjectUpdate: Ev,
    OnAfterRenderPipeline: jv,
    OnBeforeFrameUpdate: kv,
    OnBeforeMaterialUpdate: Ov,
    OnBeforeObjectUpdate: Dv,
    OnBeforeRenderPipeline: Av,
    OnFrameUpdate: Tv,
    OnMaterialUpdate: wv,
    OnObjectUpdate: Cv,
    PCFShadowFilter: JO,
    PI: tf,
    PI2: nf,
    PointShadowFilter: fk,
    Return: Om,
    Schlick_to_F0: qb,
    ShaderNode: Zl,
    Stack: fu,
    Switch: du,
    TBNViewMatrix: b_,
    TWO_PI: rf,
    VSMShadowFilter: YO,
    V_GGX_SmithCorrelated: Lb,
    V_GGX_SmithCorrelated_Anisotropic: Rb,
    Var: Mp,
    VarIntent: Pp,
    abs: Mf,
    acesFilmicToneMapping: tD,
    acos: Of,
    acosh: kf,
    add: Od,
    addMethodChaining: bl,
    addNodeElement: Rm,
    agxToneMapping: aD,
    all: of,
    alphaT: qu,
    ambientOcclusion: fd,
    and: zd,
    anisotropy: Ju,
    anisotropyB: Xu,
    anisotropyT: Yu,
    any: sf,
    array: Sd,
    asin: Ef,
    asinh: Df,
    assign: Cd,
    atan: Af,
    atanh: jf,
    atomicAdd: UD,
    atomicAnd: qD,
    atomicFunc: BD,
    atomicLoad: VD,
    atomicMax: GD,
    atomicMin: KD,
    atomicOr: JD,
    atomicStore: HD,
    atomicSub: WD,
    atomicXor: YD,
    attenuationColor: ld,
    attenuationDistance: cd,
    attribute: Bm,
    attributeArray: aE,
    backgroundBlurriness: lE,
    backgroundIntensity: uE,
    backgroundRotation: dE,
    batch: Xv,
    batchColor: Jv,
    batchIndirectIndex: Yv,
    bentNormalView: C_,
    billboarding: dT,
    bitAnd: Ud,
    bitNot: Wd,
    bitOr: Gd,
    bitXor: Kd,
    bitangentGeometry: g_,
    bitangentLocal: __,
    bitangentView: v_,
    bitangentViewFrame: u_,
    bitangentWorld: y_,
    bitcast: aw,
    blendBurn: OE,
    blendColor: ME,
    blendDodge: kE,
    blendOverlay: jE,
    blendScreen: AE,
    bool: mu,
    buffer: th,
    bufferAttribute: am,
    builtin: ah,
    builtinAOContext: Dp,
    builtinGIContext: Op,
    builtinShadowContext: Ep,
    bumpMap: M_,
    bvec2: vu,
    bvec3: xu,
    bvec4: Tu,
    bypass: Sm,
    cache: xm,
    call: Td,
    cameraFar: Nh,
    cameraIndex: jh,
    cameraNear: Mh,
    cameraNormalMatrix: Rh,
    cameraPosition: zh,
    cameraProjectionMatrix: Ph,
    cameraProjectionMatrixInverse: Fh,
    cameraViewMatrix: Ih,
    cameraViewport: Bh,
    cameraWorldMatrix: Lh,
    cbrt: sp,
    cdl: RE,
    ceil: _f,
    checker: bk,
    cineonToneMapping: $E,
    clamp: up,
    clearcoat: Bu,
    clearcoatNormalView: Og,
    clearcoatRoughness: Vu,
    clipSpace: lg,
    clipping: Hy,
    clippingAlpha: Uy,
    code: cD,
    color: pu,
    colorSpaceToWorking: Gp,
    colorToDirection: O_,
    compute: vm,
    computeKernel: _m,
    computeSkinning: ay,
    context: Cp,
    convert: Au,
    convertColorSpace: Kp,
    convertToTexture: JT,
    cos: Sf,
    cosh: Cf,
    countLeadingZeros: pw,
    countOneBits: mw,
    countTrailingZeros: fw,
    cross: $f,
    cubeTexture: Wg,
    cubeTextureBase: Ug,
    dFdx: Lf,
    dFdy: Rf,
    dashSize: nd,
    debug: Pm,
    decrement: Qd,
    decrementBefore: Xd,
    defaultBuildStages: el,
    defaultShaderStages: $c,
    defined: Yl,
    degrees: lf,
    deltaTime: nT,
    densityFogFactor: vD,
    depth: Ry,
    depthPass: JE,
    determinant: Wf,
    difference: Zf,
    diffuseColor: Fu,
    diffuseContribution: Iu,
    directPointLight: vk,
    directionToColor: D_,
    directionToFaceDirection: bg,
    dispersion: ud,
    distance: Xf,
    div: jd,
    dot: Qf,
    dot4I8Packed: Lw,
    dot4U8Packed: Iw,
    drawIndex: hm,
    dynamicBufferAttribute: om,
    element: ku,
    emissive: Lu,
    equal: Nd,
    equirectDirection: db,
    equirectUV: ub,
    exp: uf,
    exp2: df,
    exponentialHeightFogFactor: yD,
    expression: Em,
    faceDirection: vg,
    faceForward: mp,
    faceforward: yp,
    float: F,
    floatBitsToInt: ow,
    floatBitsToUint: sw,
    floor: gf,
    fog: bD,
    fract: yf,
    frameGroup: gd,
    frameId: rT,
    frontFacing: _g,
    fwidth: Hf,
    gain: _w,
    gapSize: rd,
    getConstNodeType: Xl,
    getCurrentStack: lu,
    getDistanceAttenuation: _k,
    getGeometryRoughness: Fb,
    getNormalFromDepth: QT,
    getParallaxCorrectNormal: sj,
    getRoughness: Ib,
    getScreenPosition: XT,
    getScreenPositionFromClip: ZT,
    getShIrradianceAt: cj,
    getTextureIndex: nw,
    getViewPosition: YT,
    globalId: OD,
    glsl: dD,
    glslFn: mD,
    grayscale: NE,
    greaterThan: Id,
    greaterThanEqual: Rd,
    hardwareClipping: Wy,
    hash: hw,
    highpModelNormalViewMatrix: cg,
    highpModelViewMatrix: sg,
    hue: IE,
    increment: Zd,
    incrementBefore: Yd,
    inspect: Lm,
    instance: Vv,
    instanceColor: Bv,
    instanceIndex: dm,
    instancedArray: oE,
    instancedBufferAttribute: sm,
    instancedDynamicBufferAttribute: cm,
    instancedMesh: Hv,
    int: I,
    intBitsToFloat: cw,
    interleavedGradientNoise: $T,
    inverse: Gf,
    inverseSqrt: hf,
    inversesqrt: bp,
    invocationLocalIndex: mm,
    invocationSubgroupIndex: pm,
    ior: ad,
    iridescence: Wu,
    iridescenceIOR: Gu,
    iridescenceThickness: Ku,
    isolate: bm,
    ivec2: gu,
    ivec3: yu,
    ivec4: Cu,
    js: lD,
    label: kp,
    length: Pf,
    lengthSq: cp,
    lessThan: Fd,
    lessThanEqual: Ld,
    lightPosition: EO,
    lightProjectionUV: TO,
    lightShadowMatrix: wO,
    lightTargetDirection: kO,
    lightTargetPosition: DO,
    lightViewPosition: OO,
    lightingContext: vy,
    lights: RO,
    linearDepth: zy,
    linearToneMapping: ZE,
    localId: kD,
    log: ff,
    log2: pf,
    logarithmicDepthToViewZ: Iy,
    luminance: LE,
    mat2: Eu,
    mat3: Du,
    mat4: Ou,
    matcapUV: US,
    materialAO: vv,
    materialAlphaTest: F_,
    materialAnisotropy: ev,
    materialAnisotropyVector: yv,
    materialAttenuationColor: cv,
    materialAttenuationDistance: sv,
    materialClearcoat: J_,
    materialClearcoatNormal: X_,
    materialClearcoatRoughness: Y_,
    materialColor: I_,
    materialDispersion: hv,
    materialEmissive: R_,
    materialEnvIntensity: Ig,
    materialEnvRotation: Lg,
    materialIOR: ov,
    materialIridescence: tv,
    materialIridescenceIOR: nv,
    materialIridescenceThickness: rv,
    materialLightMap: _v,
    materialLineDashOffset: pv,
    materialLineDashSize: uv,
    materialLineGapSize: dv,
    materialLineScale: lv,
    materialLineWidth: fv,
    materialMetalness: K_,
    materialNormal: q_,
    materialOpacity: z_,
    materialPointSize: mv,
    materialReference: Xg,
    materialReflectivity: W_,
    materialRefractionRatio: Fg,
    materialRetroreflectivity: gv,
    materialRotation: Z_,
    materialRoughness: G_,
    materialSheen: Q_,
    materialSheenRoughness: $_,
    materialShininess: L_,
    materialSpecular: B_,
    materialSpecularColor: H_,
    materialSpecularIntensity: V_,
    materialSpecularStrength: U_,
    materialThickness: av,
    materialTransmission: iv,
    max: qf,
    maxMipLevel: Um,
    mediumpModelViewMatrix: og,
    metalness: zu,
    min: Kf,
    mix: lp,
    mixElement: gp,
    mod: Md,
    modelDirection: Zh,
    modelNormalMatrix: rg,
    modelPosition: $h,
    modelRadius: ng,
    modelScale: eg,
    modelViewMatrix: ag,
    modelViewPosition: tg,
    modelViewProjection: bv,
    modelWorldMatrix: Qh,
    modelWorldMatrixInverse: ig,
    morphReference: hy,
    mrt: rw,
    mul: Ad,
    mx_aastep: hA,
    mx_add: GA,
    mx_atan2: ZA,
    mx_cell_noise_float: zA,
    mx_cell_noise_vec3: AA,
    mx_contrast: TA,
    mx_divide: JA,
    mx_fractal_noise_float: VA,
    mx_fractal_noise_float_2d: BA,
    mx_fractal_noise_vec2: HA,
    mx_fractal_noise_vec3: UA,
    mx_fractal_noise_vec4: WA,
    mx_frame: $A,
    mx_heighttonormal: oj,
    mx_hsvtorgb: fA,
    mx_ifequal: rj,
    mx_ifgreater: tj,
    mx_ifgreatereq: nj,
    mx_invert: ej,
    mx_modulo: YA,
    mx_multiply: qA,
    mx_noise_float: EA,
    mx_noise_vec3: DA,
    mx_noise_vec4: OA,
    mx_place2d: aj,
    mx_power: XA,
    mx_ramp4: yA,
    mx_ramplr: _A,
    mx_ramptb: vA,
    mx_rgbtohsv: pA,
    mx_rotate2d: Sk,
    mx_rotate3d: Ck,
    mx_safepower: wA,
    mx_separate: ij,
    mx_smoothstep: kA,
    mx_splitlr: xA,
    mx_splittb: SA,
    mx_srgb_texture_to_lin_rec709: mA,
    mx_subtract: KA,
    mx_timer: QA,
    mx_transform_uv: CA,
    mx_unifiednoise2d: NA,
    mx_unifiednoise3d: PA,
    mx_worley_noise_float: FA,
    mx_worley_noise_float_2d: jA,
    mx_worley_noise_float_3d: MA,
    mx_worley_noise_vec2: IA,
    mx_worley_noise_vec3: LA,
    mx_worley_noise_vec3_style: RA,
    negate: Ff,
    negateOnBackSide: yg,
    neutralToneMapping: oD,
    nodeArray: tu,
    nodeImmutable: ru,
    nodeObject: Ql,
    nodeObjectIntent: $l,
    nodeObjects: eu,
    nodeProxy: nu,
    nodeProxyConstructor: au,
    nodeProxyIntent: iu,
    normalFlat: Cg,
    normalGeometry: xg,
    normalLocal: Sg,
    normalMap: k_,
    normalView: Eg,
    normalViewGeometry: wg,
    normalWorld: Dg,
    normalWorldGeometry: Tg,
    normalize: vf,
    not: Vd,
    notEqual: Pd,
    numWorkgroups: ED,
    objectDirection: Uh,
    objectGroup: vd,
    objectPosition: Gh,
    objectRadius: Jh,
    objectScale: Kh,
    objectViewPosition: qh,
    objectWorldMatrix: Wh,
    oneMinus: If,
    or: Bd,
    orthographicDepthToViewZ: jy,
    oscSawtooth: sT,
    oscSine: iT,
    oscSquare: aT,
    oscTriangle: oT,
    output: td,
    outputStruct: QC,
    overloadingFn: eT,
    overrideNode: HC,
    overrideNodes: UC,
    pack4xI8: Rw,
    pack4xI8Clamp: Bw,
    pack4xU8: zw,
    pack4xU8Clamp: Vw,
    packHalf2x16: Cw,
    packNormalToRGB: w_,
    packSnorm2x16: xw,
    packSnorm4x8: ww,
    packUnorm2x16: Sw,
    packUnorm4x8: Tw,
    parabola: gw,
    parallaxDirection: x_,
    parallaxUV: S_,
    parameter: GC,
    pass: KE,
    passTexture: qE,
    pcurve: vw,
    perspectiveDepthToViewZ: Py,
    pmremTexture: kS,
    pointShadow: hk,
    pointUV: sE,
    pointWidth: id,
    positionGeometry: ug,
    positionLocal: dg,
    positionPrevious: fg,
    positionView: hg,
    positionViewDirection: gg,
    positionWorld: pg,
    positionWorldDirection: mg,
    posterize: zE,
    pow: ep,
    pow2: tp,
    pow3: np,
    pow4: rp,
    premultiplyAlpha: km,
    property: Nu,
    quadBroadcast: xO,
    quadSwapDiagonal: hO,
    quadSwapX: pO,
    quadSwapY: mO,
    radians: cf,
    rand: hp,
    range: CD,
    rangeFogFactor: _D,
    reciprocal: Bf,
    reference: qg,
    referenceBuffer: Jg,
    reflect: Yf,
    reflectVector: Bg,
    reflectView: Rg,
    reflector: MT,
    refract: fp,
    refractVector: Vg,
    refractView: zg,
    reinhardToneMapping: QE,
    remap: Cm,
    remapClamp: wm,
    renderGroup: _d,
    renderOutput: Mm,
    rendererReference: Zp,
    replaceDefaultUV: cT,
    retroreflectivity: dd,
    rotate: KS,
    rotateUV: lT,
    roughness: Ru,
    round: zf,
    rtt: qT,
    sRGBTransferEOTF: zp,
    sRGBTransferOETF: Bp,
    sample: nE,
    sampler: Qm,
    samplerComparison: $m,
    saturate: dp,
    saturation: PE,
    screenCoordinate: fh,
    screenDPR: lh,
    screenSize: dh,
    screenUV: uh,
    select: xp,
    setCurrentStack: cu,
    setName: Tp,
    shaderStages: tl,
    shadow: nk,
    shadowPositionWorld: KO,
    shapeCircle: xk,
    sharedUniformGroup: hd,
    sheen: Hu,
    sheenRoughness: Uu,
    shiftLeft: qd,
    shiftRight: Jd,
    shininess: ed,
    sign: Nf,
    sin: bf,
    sinc: yw,
    sinh: xf,
    skinning: iy,
    smoothstep: pp,
    smoothstepElement: _p,
    specularColor: Zu,
    specularColorBlended: Qu,
    specularF90: $u,
    spherizeUV: uT,
    split: ju,
    spritesheetUV: pT,
    sqrt: mf,
    stack: KC,
    step: Jf,
    stepElement: vp,
    storage: Pv,
    storageBarrier: ND,
    storageElement: Mv,
    storageTexture: pE,
    storageTexture3D: hE,
    struct: XC,
    sub: kd,
    subBuild: Ip,
    subgroupAdd: $D,
    subgroupAll: uO,
    subgroupAnd: aO,
    subgroupAny: dO,
    subgroupBallot: QD,
    subgroupBroadcast: gO,
    subgroupBroadcastFirst: fO,
    subgroupElect: ZD,
    subgroupExclusiveAdd: tO,
    subgroupExclusiveMul: iO,
    subgroupInclusiveAdd: eO,
    subgroupInclusiveMul: rO,
    subgroupIndex: fm,
    subgroupMax: lO,
    subgroupMin: cO,
    subgroupMul: nO,
    subgroupOr: oO,
    subgroupShuffle: _O,
    subgroupShuffleDown: bO,
    subgroupShuffleUp: yO,
    subgroupShuffleXor: vO,
    subgroupSize: AD,
    subgroupXor: sO,
    tan: wf,
    tangentGeometry: d_,
    tangentLocal: f_,
    tangentView: p_,
    tangentViewFrame: l_,
    tangentWorld: m_,
    tanh: Tf,
    texture: Jm,
    texture3D: vE,
    texture3DLevel: bE,
    texture3DLoad: yE,
    textureBarrier: PD,
    textureBicubic: px,
    textureBicubicLevel: fx,
    textureLevel: Zm,
    textureLoad: Xm,
    textureSize: Hm,
    textureStore: mE,
    thickness: sd,
    time: tT,
    toneMapping: $p,
    toneMappingExposure: em,
    toonOutlinePass: XE,
    transformDirection: ip,
    transformNormal: kg,
    transformNormalByInverseViewMatrix: op,
    transformNormalByViewMatrix: ap,
    transformNormalToView: Ag,
    transformedClearcoatNormalView: Ng,
    transformedNormalView: jg,
    transformedNormalWorld: Mg,
    transmission: od,
    transpose: Uf,
    triNoise3D: Qw,
    triplanarTexture: hT,
    triplanarTextures: mT,
    trunc: Vf,
    uint: L,
    uintBitsToFloat: lw,
    uniform: bd,
    uniformArray: ih,
    uniformCubeTexture: Gg,
    uniformFlow: wp,
    uniformGroup: md,
    uniformTexture: Ym,
    unpack4xI8: Hw,
    unpack4xU8: Uw,
    unpackHalf2x16: qw,
    unpackNormal: E_,
    unpackRGBToNormal: T_,
    unpackSnorm2x16: Gw,
    unpackSnorm4x8: Jw,
    unpackUnorm2x16: Kw,
    unpackUnorm4x8: Yw,
    unpremultiplyAlpha: Am,
    userData: SE,
    uv: Vm,
    uvec2: _u,
    uvec3: bu,
    uvec4: wu,
    varying: Lp,
    varyingProperty: Pu,
    vec2: hu,
    vec3: R,
    vec4: Su,
    vectorComponents: nl,
    velocity: DE,
    vertexColor: Xy,
    vertexIndex: um,
    vertexStage: Rp,
    vibrance: FE,
    viewZToLogarithmicDepth: Fy,
    viewZToOrthographicDepth: ky,
    viewZToPerspectiveDepth: My,
    viewZToReversedOrthographicDepth: Ay,
    viewZToReversedPerspectiveDepth: Ny,
    viewport: ph,
    viewportCoordinate: hh,
    viewportDepthTexture: Dy,
    viewportLinearDepth: By,
    viewportMipTexture: Cy,
    viewportOpaqueMipTexture: Ty,
    viewportSafeUV: fT,
    viewportSharedTexture: VE,
    viewportSize: mh,
    viewportTexture: Sy,
    viewportUV: gh,
    vogelDiskSample: eE,
    wgsl: uD,
    wgslFn: hD,
    workgroupArray: LD,
    workgroupBarrier: MD,
    workgroupId: DD,
    workingToColorSpace: Wp,
    xor: Hd,
  }),
  lj = new BC(),
  uj = class extends uC {
    constructor(e, t) {
      (super(), (this.renderer = e), (this.nodes = t));
    }
    update(e, t, n) {
      let r = this.renderer,
        i = this.nodes.getBackgroundNode(e) || e.background,
        a = !1;
      if (i === null) (r._clearColor.getRGB(lj), (lj.a = r._clearColor.a));
      else if (i.isColor === !0) (i.getRGB(lj), (lj.a = 1), (a = !0));
      else if (i.isNode === !0) {
        let n = this.get(e),
          a = i;
        lj.copy(r._clearColor);
        let o = n.backgroundMesh;
        if (o === void 0) {
          let e = Su(a)
              .mul(uE)
              .context({ getUV: () => dE.mul(Tg), getTextureLevel: () => lE }),
            t = Ph.element(3).element(3).equal(1),
            r = jd(1, Ph.element(1).element(1)).mul(3),
            s = t.select(dg.mul(r), dg),
            c = ag.mul(Su(s, 0)),
            l = Ph.mul(Su(c.xyz, 1));
          l = l.setZ(l.w);
          let u = new Zy();
          ((u.name = `Background.material`),
            (u.side = 1),
            (u.depthTest = !1),
            (u.depthWrite = !1),
            (u.allowOverride = !1),
            (u.fog = !1),
            (u.lights = !1),
            (u.vertexNode = l),
            (u.colorNode = e),
            (n.backgroundMeshNode = e),
            (n.backgroundMesh = o = new Vi(new Oo(1, 32, 32), u)),
            (o.frustumCulled = !1),
            (o.name = `Background.mesh`));
          function d() {
            (i.removeEventListener(`dispose`, d), o.material.dispose(), o.geometry.dispose());
          }
          i.addEventListener(`dispose`, d);
        }
        let s = a.getCacheKey();
        (n.backgroundCacheKey !== s &&
          ((n.backgroundMeshNode.node = Su(a).mul(uE)),
          (n.backgroundMeshNode.needsUpdate = !0),
          (o.material.needsUpdate = !0),
          (n.backgroundCacheKey = s)),
          t.unshift(o, o.geometry, o.material, 0, 0, null, null));
      } else Dt(`Renderer: Unsupported background configuration.`, i);
      let o = r.xr.getEnvironmentBlendMode();
      if (
        (o === `additive` ? lj.set(0, 0, 0, 1) : o === `alpha-blend` && lj.set(0, 0, 0, 0),
        r.autoClear === !0 || a === !0)
      ) {
        let e = n.clearColorValue;
        ((e.r = lj.r),
          (e.g = lj.g),
          (e.b = lj.b),
          (e.a = lj.a),
          (r.backend.isWebGLBackend === !0 || r.alpha === !0) && ((e.r *= e.a), (e.g *= e.a), (e.b *= e.a)),
          (n.depthClearValue = r.getClearDepth()),
          (n.stencilClearValue = r.getClearStencil()),
          (n.clearColor = r.autoClearColor === !0),
          (n.clearDepth = r.autoClearDepth === !0),
          (n.clearStencil = r.autoClearStencil === !0));
      } else ((n.clearColor = !1), (n.clearDepth = !1), (n.clearStencil = !1));
    }
  },
  dj = 0,
  fj = class {
    constructor(e = ``, t = []) {
      ((this.name = e), (this.bindings = t), (this.id = dj++));
    }
  },
  pj = class {
    constructor(e, t, n, r, i, a, o, s, c, l, u = []) {
      ((this.vertexShader = e),
        (this.fragmentShader = t),
        (this.computeShader = n),
        (this.transforms = u),
        (this.nodeAttributes = r),
        (this.bindings = i),
        (this.updateNodes = a),
        (this.updateBeforeNodes = o),
        (this.updateAfterNodes = s),
        (this.observer = c),
        (this.hardwareClipping = l),
        (this.usedTimes = 0));
    }
    createBindings() {
      let e = [];
      for (let t of this.bindings)
        if (t.bindings[0].groupNode.shared !== !0) {
          let n = new fj(t.name, []);
          e.push(n);
          for (let e of t.bindings) n.bindings.push(e.clone());
        } else e.push(t);
      return e;
    }
  },
  mj = class {
    constructor(e, t, n = null) {
      ((this.isNodeAttribute = !0), (this.name = e), (this.type = t), (this.node = n));
    }
  },
  hj = class {
    constructor(e, t, n) {
      ((this.isNodeUniform = !0), (this.name = e), (this.type = t), (this.node = n));
    }
    get value() {
      return this.node.value;
    }
    set value(e) {
      this.node.value = e;
    }
    get id() {
      return this.node.id;
    }
    get groupNode() {
      return this.node.groupNode;
    }
  },
  gj = class {
    constructor(e, t, n = !1, r = null) {
      ((this.isNodeVar = !0), (this.name = e), (this.type = t), (this.readOnly = n), (this.count = r));
    }
  },
  _j = class extends gj {
    constructor(e, t, n = null, r = null) {
      (super(e, t),
        (this.needsInterpolation = !1),
        (this.isNodeVarying = !0),
        (this.interpolationType = n),
        (this.interpolationSampling = r));
    }
  },
  vj = class {
    constructor(e, t, n = ``) {
      ((this.name = e),
        (this.type = t),
        (this.code = n),
        Object.defineProperty(this, "isNodeCode", { value: !0 }));
    }
  },
  yj = 0,
  bj = class {
    constructor(e = null) {
      ((this.id = yj++), (this.nodesData = new WeakMap()), (this.parent = e));
    }
    getData(e) {
      let t = this.nodesData.get(e);
      return (t === void 0 && this.parent !== null && (t = this.parent.getData(e)), t);
    }
    setData(e, t) {
      this.nodesData.set(e, t);
    }
  },
  xj = class {
    constructor(e, t) {
      ((this.name = e), (this.members = t), (this.output = !1));
    }
  },
  Sj = class {
    constructor(e, t) {
      ((this.name = e),
        (this.value = t),
        (this.boundary = 0),
        (this.itemSize = 0),
        (this.offset = 0),
        (this.index = -1));
    }
    setValue(e) {
      this.value = e;
    }
    getValue() {
      return this.value;
    }
  },
  Cj = class extends Sj {
    constructor(e, t = 0) {
      (super(e, t), (this.isNumberUniform = !0), (this.boundary = 4), (this.itemSize = 1));
    }
  },
  wj = class extends Sj {
    constructor(e, t = new on()) {
      (super(e, t), (this.isVector2Uniform = !0), (this.boundary = 8), (this.itemSize = 2));
    }
  },
  Tj = class extends Sj {
    constructor(e, t = new N()) {
      (super(e, t), (this.isVector3Uniform = !0), (this.boundary = 16), (this.itemSize = 3));
    }
  },
  Ej = class extends Sj {
    constructor(e, t = new En()) {
      (super(e, t), (this.isVector4Uniform = !0), (this.boundary = 16), (this.itemSize = 4));
    }
  },
  Dj = class extends Sj {
    constructor(e, t = new dr()) {
      (super(e, t), (this.isColorUniform = !0), (this.boundary = 16), (this.itemSize = 3));
    }
  },
  Oj = class extends Sj {
    constructor(e, t = new vc()) {
      (super(e, t), (this.isMatrix2Uniform = !0), (this.boundary = 8), (this.itemSize = 4));
    }
  },
  kj = class extends Sj {
    constructor(e, t = new un()) {
      (super(e, t), (this.isMatrix3Uniform = !0), (this.boundary = 48), (this.itemSize = 12));
    }
  },
  Aj = class extends Sj {
    constructor(e, t = new An()) {
      (super(e, t), (this.isMatrix4Uniform = !0), (this.boundary = 64), (this.itemSize = 16));
    }
  },
  jj = class extends Cj {
    constructor(e) {
      (super(e.name, e.value), (this.nodeUniform = e));
    }
    getValue() {
      return this.nodeUniform.value;
    }
    getType() {
      return this.nodeUniform.type;
    }
  },
  Mj = class extends wj {
    constructor(e) {
      (super(e.name, e.value), (this.nodeUniform = e));
    }
    getValue() {
      return this.nodeUniform.value;
    }
    getType() {
      return this.nodeUniform.type;
    }
  },
  Nj = class extends Tj {
    constructor(e) {
      (super(e.name, e.value), (this.nodeUniform = e));
    }
    getValue() {
      return this.nodeUniform.value;
    }
    getType() {
      return this.nodeUniform.type;
    }
  },
  Pj = class extends Ej {
    constructor(e) {
      (super(e.name, e.value), (this.nodeUniform = e));
    }
    getValue() {
      return this.nodeUniform.value;
    }
    getType() {
      return this.nodeUniform.type;
    }
  },
  Fj = class extends Dj {
    constructor(e) {
      (super(e.name, e.value), (this.nodeUniform = e));
    }
    getValue() {
      return this.nodeUniform.value;
    }
    getType() {
      return this.nodeUniform.type;
    }
  },
  Ij = class extends Oj {
    constructor(e) {
      (super(e.name, e.value), (this.nodeUniform = e));
    }
    getValue() {
      return this.nodeUniform.value;
    }
    getType() {
      return this.nodeUniform.type;
    }
  },
  Lj = class extends kj {
    constructor(e) {
      (super(e.name, e.value), (this.nodeUniform = e));
    }
    getValue() {
      return this.nodeUniform.value;
    }
    getType() {
      return this.nodeUniform.type;
    }
  },
  Rj = class extends Aj {
    constructor(e) {
      (super(e.name, e.value), (this.nodeUniform = e));
    }
    getValue() {
      return this.nodeUniform.value;
    }
    getType() {
      return this.nodeUniform.type;
    }
  },
  zj = 0,
  Bj = new WeakMap(),
  Vj = new WeakMap(),
  Hj = new WeakMap(),
  Uj = new Map([
    [Int8Array, `int`],
    [Int16Array, `int`],
    [Int32Array, `int`],
    [Uint8Array, `uint`],
    [Uint16Array, `uint`],
    [Uint32Array, `uint`],
    [Float32Array, `float`],
  ]),
  Wj = (e) => (/e/g.test(e) ? String(e).replace(/\+/g, ``) : ((e = Number(e)), e + (e % 1 ? `` : `.0`))),
  Gj = (e) => {
    if (e.writeUsageCount > 0) return !0;
    if (e.subBuildsCache !== void 0) {
      for (let t in e.subBuildsCache) if (Gj(e.subBuildsCache[t])) return !0;
    }
    return !1;
  },
  Kj = class {
    constructor(e, t, n) {
      ((this.object = e),
        (this.material = (e && e.material) || null),
        (this.geometry = (e && e.geometry) || null),
        (this.compute = null),
        (this.renderer = t),
        (this.parser = n),
        (this.scene = null),
        (this.camera = null),
        (this.nodes = new Set()),
        (this.sequentialNodes = new Set()),
        (this.updateNodes = []),
        (this.updateBeforeNodes = []),
        (this.updateAfterNodes = []),
        (this.hashNodes = {}),
        (this.observer = null),
        (this.lightsNode = null),
        (this.environmentNode = null),
        (this.fogNode = null),
        (this.clippingContext = null),
        (this.hardwareClipping = !1),
        (this.vertexShader = null),
        (this.fragmentShader = null),
        (this.computeShader = null),
        (this.flowNodes = { vertex: [], fragment: [], compute: [] }),
        (this.flowCode = { vertex: ``, fragment: ``, compute: `` }),
        (this.uniforms = { vertex: [], fragment: [], compute: [], index: 0 }),
        (this.structs = { vertex: [], fragment: [], compute: [], index: 0 }),
        (this.types = { vertex: [], fragment: [], compute: [], index: 0 }),
        (this.bindings = { vertex: {}, fragment: {}, compute: {} }),
        (this.bindingsIndexes = {}),
        (this.bindGroups = null),
        (this.attributes = []),
        (this.bufferAttributes = []),
        (this.varyings = []),
        (this.codes = {}),
        (this.vars = {}),
        (this.declarations = {}),
        (this.flow = { code: `` }),
        (this.chaining = []),
        (this.stack = KC()),
        (this.stacks = []),
        (this.tab = `	`),
        (this.currentFunctionNode = null),
        (this.context = { material: this.material }),
        (this.cache = new bj()),
        (this.globalCache = this.cache),
        (this.flowsData = new WeakMap()),
        (this.shaderStage = null),
        (this.buildStage = null),
        (this.subBuildLayers = []),
        (this.activeStacks = []),
        (this.subBuildFn = null),
        (this.fnCall = null),
        Object.defineProperty(this, "id", { value: zj++ }));
    }
    isFlatShading() {
      return this.material.flatShading === !0 || this.geometry.hasAttribute(`normal`) === !1;
    }
    isOpaque() {
      let e = this.material;
      return e.transparent === !1 && e.blending === 1 && e.alphaToCoverage === !1;
    }
    createRenderTarget(e, t, n) {
      return new Dn(e, t, n);
    }
    createCubeRenderTarget(e, t) {
      return new fb(e, t);
    }
    includes(e) {
      return this.nodes.has(e);
    }
    getOutputType(e = 0) {
      let t = this.renderer.getRenderTarget();
      return t === null ? `vec4` : Uc(t.textures[e]);
    }
    getOutputStructName() {}
    _getBindGroup(e, t) {
      let n = t[0].groupNode,
        r = n.shared;
      if (r) for (let e = 1; e < t.length; e++) n !== t[e].groupNode && (r = !1);
      let i;
      if (r) {
        let n = ``;
        for (let e of t)
          if (e.isNodeUniformsGroup) {
            e.uniforms.sort((e, t) => e.nodeUniform.node.id - t.nodeUniform.node.id);
            for (let t of e.uniforms) n += t.nodeUniform.node.id;
          } else n += e.nodeUniform.id;
        let r = this.renderer._currentRenderContext || this.renderer,
          a = Bj.get(r);
        a === void 0 && ((a = new Map()), Bj.set(r, a));
        let o = Mc(n);
        ((i = a.get(o)), i === void 0 && ((i = new fj(e, t)), a.set(o, i)));
      } else i = new fj(e, t);
      return i;
    }
    getBindGroupArray(e, t) {
      let n = this.bindings[t],
        r = n[e];
      return (
        r === void 0 &&
          (this.bindingsIndexes[e] === void 0 &&
            (this.bindingsIndexes[e] = { binding: 0, group: Object.keys(this.bindingsIndexes).length }),
          (n[e] = r = [])),
        r
      );
    }
    getBindings() {
      let e = this.bindGroups;
      if (e === null) {
        let t = {},
          n = this.bindings;
        for (let e of tl)
          for (let r in n[e]) {
            let i = n[e][r],
              a = t[r] || (t[r] = []);
            for (let e of i) a.includes(e) === !1 && a.push(e);
          }
        e = [];
        for (let n in t) {
          let r = t[n],
            i = this._getBindGroup(n, r);
          e.push(i);
        }
        this.bindGroups = e;
      }
      return e;
    }
    sortBindingGroups() {
      let e = this.getBindings();
      e.sort((e, t) => e.bindings[0].groupNode.order - t.bindings[0].groupNode.order);
      for (let t = 0; t < e.length; t++) {
        let n = e[t];
        this.bindingsIndexes[n.name].group = t;
      }
    }
    setHashNode(e, t) {
      this.hashNodes[t] = e;
    }
    addNode(e) {
      this.nodes.has(e) === !1 && (this.nodes.add(e), this.setHashNode(e, e.getHash(this)));
    }
    addSequentialNode(e) {
      let t = e.updateBeforeType,
        n = e.updateAfterType;
      (t !== Xc.NONE || n !== Xc.NONE) && this.sequentialNodes.add(e);
    }
    buildUpdateNodes() {
      for (let e of this.nodes) e.updateType !== Xc.NONE && this.updateNodes.push(e);
      for (let e of this.sequentialNodes) {
        let t = e.updateBeforeType,
          n = e.updateAfterType;
        (t !== Xc.NONE && this.updateBeforeNodes.push(e), n !== Xc.NONE && this.updateAfterNodes.push(e));
      }
    }
    get currentNode() {
      return this.chaining[this.chaining.length - 1];
    }
    get renderPipeline() {
      return this.context.renderPipeline;
    }
    isFilteredTexture(e) {
      return (
        e.magFilter === 1006 ||
        e.magFilter === 1007 ||
        e.magFilter === 1005 ||
        e.magFilter === 1008 ||
        e.minFilter === 1006 ||
        e.minFilter === 1007 ||
        e.minFilter === 1005 ||
        e.minFilter === 1008
      );
    }
    getUniformBufferLimit() {
      return this.renderer.backend.capabilities.getUniformBufferLimit();
    }
    addChain(e) {
      this.chaining.push(e);
    }
    removeChain(e) {
      if (this.chaining.pop() !== e) throw Error(`THREE.NodeBuilder: Invalid node chaining!`);
    }
    getMethod(e) {
      return e;
    }
    getTernary() {
      return null;
    }
    getNodeFromHash(e) {
      return this.hashNodes[e];
    }
    addFlow(e, t) {
      return (this.flowNodes[e].push(t), t);
    }
    setContext(e) {
      this.context = e;
    }
    getContext() {
      return this.context;
    }
    addContext(e) {
      let t = this.getContext();
      return (this.setContext({ ...this.context, ...e }), t);
    }
    getSharedContext() {
      let e = { ...this.context };
      return (
        delete e.material,
        delete e.getUV,
        delete e.getOutput,
        delete e.getTextureLevel,
        delete e.getAO,
        delete e.getGI,
        delete e.getShadow,
        delete e.nodeLoop,
        delete e.nodeBlock,
        e
      );
    }
    setCache(e) {
      this.cache = e;
    }
    getCache() {
      return this.cache;
    }
    getCacheFromNode(e, t = !0) {
      let n = this.getDataFromNode(e);
      return (n.cache === void 0 && (n.cache = new bj(t ? this.getCache() : null)), n.cache);
    }
    isAvailable() {
      return !1;
    }
    getVertexIndex() {
      Et(`Abstract function.`);
    }
    getInstanceIndex() {
      Et(`Abstract function.`);
    }
    getDrawIndex() {
      Et(`Abstract function.`);
    }
    getFrontFacing() {
      Et(`Abstract function.`);
    }
    getFragCoord() {
      Et(`Abstract function.`);
    }
    isFlipY() {
      return !1;
    }
    isContextAssign() {
      return this.context.assign === !0;
    }
    increaseUsage(e) {
      let t = this.getDataFromNode(e);
      return (
        (t.usageCount = t.usageCount === void 0 ? 1 : t.usageCount + 1),
        this.isContextAssign()
          ? (t.writeUsageCount = t.writeUsageCount === void 0 ? 1 : t.writeUsageCount + 1)
          : (t.readUsageCount = t.readUsageCount === void 0 ? 1 : t.readUsageCount + 1),
        t.usageCount
      );
    }
    hasWriteUsage(e) {
      let t = e.getShared(this),
        n = (t.isGlobal(this) ? this.globalCache : this.cache).getData(t);
      if (n !== void 0) {
        for (let e in n) if (Gj(n[e])) return !0;
      }
      return !1;
    }
    generateTexture() {
      Et(`Abstract function.`);
    }
    generateTextureLod() {
      Et(`Abstract function.`);
    }
    generateTextureSize() {
      Et(`Abstract function.`);
    }
    generateArrayDeclaration(e, t) {
      return this.getType(e) + `[ ` + t + ` ]`;
    }
    generateArray(e, t, n = null) {
      let r = this.generateArrayDeclaration(e, t) + `( `;
      for (let i = 0; i < t; i++) {
        let a = n ? n[i] : null;
        ((r += a === null ? this.generateConst(e) : a.build(this, e)), i < t - 1 && (r += `, `));
      }
      return ((r += ` )`), r);
    }
    generateStruct(e, t, n = null) {
      let r = [];
      for (let e of t) {
        let { name: t, type: i } = e;
        n && n[t] && n[t].isNode ? r.push(n[t].build(this, i)) : r.push(this.generateConst(i));
      }
      return e + `( ` + r.join(`, `) + ` )`;
    }
    generateConst(e, t = null) {
      if (
        (t === null &&
          (e === `float` || e === `int` || e === `uint`
            ? (t = 0)
            : e === `bool`
              ? (t = !1)
              : e === `color`
                ? (t = new dr())
                : e === `vec2` || e === `uvec2` || e === `ivec2`
                  ? (t = new on())
                  : e === `vec3` || e === `uvec3` || e === `ivec3`
                    ? (t = new N())
                    : (e === `vec4` || e === `uvec4` || e === `ivec4`) && (t = new En())),
        e === `float`)
      )
        return Wj(t);
      if (e === `int`) return `${Math.round(t)}`;
      if (e === `uint`) return t >= 0 ? `${Math.round(t)}u` : `0u`;
      if (e === `bool`) return t ? `true` : `false`;
      if (e === `color`) return `${this.getType(`vec3`)}( ${Wj(t.r)}, ${Wj(t.g)}, ${Wj(t.b)} )`;
      let n = this.getTypeLength(e),
        r = this.getComponentType(e),
        i = (e) => this.generateConst(r, e);
      if (n === 2) return `${this.getType(e)}( ${i(t.x)}, ${i(t.y)} )`;
      if (n === 3) return `${this.getType(e)}( ${i(t.x)}, ${i(t.y)}, ${i(t.z)} )`;
      if (n === 4 && e !== `mat2`) return `${this.getType(e)}( ${i(t.x)}, ${i(t.y)}, ${i(t.z)}, ${i(t.w)} )`;
      if (n >= 4 && t && (t.isMatrix2 || t.isMatrix3 || t.isMatrix4))
        return `${this.getType(e)}( ${t.elements.map(i).join(`, `)} )`;
      if (n > 4) return `${this.getType(e)}()`;
      throw Error(`THREE.NodeBuilder: Type '${e}' not found in generate constant attempt.`);
    }
    getType(e) {
      return e === `color` ? `vec3` : e;
    }
    hasGeometryAttribute(e) {
      return this.geometry && this.geometry.getAttribute(e) !== void 0;
    }
    getAttribute(e, t) {
      let n = this.attributes;
      for (let t of n) if (t.name === e) return t;
      let r = new mj(e, t);
      return (this.registerDeclaration(r), n.push(r), r);
    }
    getPropertyName(e) {
      return e.name;
    }
    isReservedKeyword() {
      return !1;
    }
    isVector(e) {
      return /vec\d/.test(e);
    }
    isMatrix(e) {
      return /mat\d/.test(e);
    }
    isReference(e) {
      return (
        e === `void` ||
        e === `property` ||
        e === `sampler` ||
        e === `samplerComparison` ||
        e === `texture` ||
        e === `cubeTexture` ||
        e === `storageTexture` ||
        e === `depthTexture` ||
        e === `texture3D`
      );
    }
    needsToWorkingColorSpace() {
      return !1;
    }
    getComponentTypeFromTexture(e) {
      let t = e.type;
      return e.isDepthTexture === !0 ? `float` : t === 1013 ? `int` : t === 1014 ? `uint` : `float`;
    }
    getElementType(e) {
      return e === `mat2` ? `vec2` : e === `mat3` ? `vec3` : e === `mat4` ? `vec4` : this.getComponentType(e);
    }
    getComponentType(e) {
      if (((e = this.getVectorType(e)), e === `float` || e === `bool` || e === `int` || e === `uint`))
        return e;
      let t = /(b|i|u|)(vec|mat)([2-4])/.exec(e);
      return t === null
        ? null
        : t[1] === `b`
          ? `bool`
          : t[1] === `i`
            ? `int`
            : t[1] === `u`
              ? `uint`
              : `float`;
    }
    getVectorType(e) {
      return e === `color`
        ? `vec3`
        : e === `texture` || e === `cubeTexture` || e === `storageTexture` || e === `texture3D`
          ? `vec4`
          : e;
    }
    getTypeFromLength(e, t = `float`) {
      if (e === 1) return t;
      let n = Lc(e),
        r = t === `float` ? `` : t[0];
      return (/mat2/.test(t) === !0 && (n = n.replace(`vec`, `mat`)), r + n);
    }
    getTypeFromArray(e) {
      return Uj.get(e.constructor);
    }
    isInteger(e) {
      return /int|uint|(i|u)vec/.test(e);
    }
    getTypeFromAttribute(e) {
      let t = e;
      e.isInterleavedBufferAttribute && (t = e.data);
      let n = t.array,
        r = e.itemSize,
        i = e.normalized,
        a;
      return (!(e instanceof ei) && i !== !0 && (a = this.getTypeFromArray(n)), this.getTypeFromLength(r, a));
    }
    getTypeLength(e) {
      let t = this.getVectorType(e),
        n = /vec([2-4])/.exec(t);
      return n === null
        ? t === `float` || t === `bool` || t === `int` || t === `uint`
          ? 1
          : /mat2/.test(e) === !0
            ? 4
            : /mat3/.test(e) === !0
              ? 9
              : /mat4/.test(e) === !0
                ? 16
                : 0
        : Number(n[1]);
    }
    getVectorFromMatrix(e) {
      return e.replace(`mat`, `vec`);
    }
    changeComponentType(e, t) {
      return this.getTypeFromLength(this.getTypeLength(e), t);
    }
    getIntegerType(e) {
      let t = this.getComponentType(e);
      return t === `int` || t === `uint` ? e : this.changeComponentType(e, `int`);
    }
    setActiveStack(e) {
      this.activeStacks.push(e);
    }
    removeActiveStack(e) {
      if (this.activeStacks[this.activeStacks.length - 1] === e) this.activeStacks.pop();
      else throw Error(`THREE.NodeBuilder: Invalid active stack removal.`);
    }
    getActiveStack() {
      return this.activeStacks[this.activeStacks.length - 1];
    }
    getBaseStack() {
      return this.activeStacks[0];
    }
    addStack() {
      this.stack = KC(this.stack);
      let e = lu();
      return (this.stacks.push(e), cu(this.stack), this.stack);
    }
    removeStack() {
      let e = this.stack;
      for (let t of e.nodes) {
        let n = this.getDataFromNode(t);
        n.stack = e;
      }
      return ((this.stack = e.parent), cu(this.stacks.pop()), e);
    }
    getDataFromNode(e, t = this.shaderStage, n = null) {
      n = n === null ? (e.isGlobal(this) ? this.globalCache : this.cache) : n;
      let r = n.getData(e);
      (r === void 0 && ((r = {}), n.setData(e, r)), r[t] === void 0 && (r[t] = {}));
      let i = r[t];
      if (this.subBuildLayers.length === 0) return i;
      let a = r.any ? r.any.subBuilds : null,
        o = this.getClosestSubBuild(a);
      return (
        o &&
          (i.subBuildsCache === void 0 && (i.subBuildsCache = {}),
          (i = i.subBuildsCache[o] || (i.subBuildsCache[o] = {})),
          (i.subBuilds = a)),
        i
      );
    }
    getNodeProperties(e, t = `any`) {
      let n = this.getDataFromNode(e, t);
      return (n.properties ||= { outputNode: null });
    }
    getBufferAttributeFromNode(e, t, n = null) {
      let r = this.getDataFromNode(e, `vertex`),
        i = r.bufferAttribute;
      if (i === void 0) {
        let a = this.uniforms.index++;
        (n === null && (n = `nodeAttribute` + a),
          (i = new mj(n, t, e)),
          this.bufferAttributes.push(i),
          (r.bufferAttribute = i));
      }
      return i;
    }
    getStructTypeNode(e, t = this.shaderStage) {
      return this.types[t][e] || null;
    }
    getStructTypeFromNode(e, t, n = null, r = this.shaderStage) {
      let i = this.getDataFromNode(e, r, this.globalCache),
        a = i.structType;
      if (a === void 0) {
        let o = this.structs.index++;
        (n === null && (n = `StructType` + o),
          (a = new xj(n, t)),
          this.structs[r].push(a),
          (this.types[r][n] = e),
          (i.structType = a));
      }
      return a;
    }
    getOutputStructTypeFromNode(e, t) {
      let n = this.getStructTypeFromNode(e, t, `OutputType`, `fragment`);
      return ((n.output = !0), n);
    }
    getUniformFromNode(e, t, n = this.shaderStage, r = null) {
      let i = this.getDataFromNode(e, n, this.globalCache),
        a = i.uniform;
      if (a === void 0) {
        let o = this.uniforms.index++;
        ((a = new hj(r || `nodeUniform` + o, t, e)),
          this.uniforms[n].push(a),
          this.registerDeclaration(a),
          (i.uniform = a));
      }
      return a;
    }
    getVarFromNode(e, t = null, n = e.getNodeType(this), r = this.shaderStage, i = !1) {
      let a = this.getDataFromNode(e, r),
        o = this.getSubBuildProperty(`variable`, a.subBuilds),
        s = a[o];
      if (s === void 0) {
        let c = i ? `_const` : `_var`,
          l = this.vars[r] || (this.vars[r] = []),
          u = this.vars[c] || (this.vars[c] = 0);
        (t === null && ((t = (i ? `nodeConst` : `nodeVar`) + u), this.vars[c]++),
          o !== `variable` && (t = this.getSubBuildProperty(t, a.subBuilds)));
        let d = e.getArrayCount(this);
        ((s = new gj(t, n, i, d)), i || l.push(s), this.registerDeclaration(s), (a[o] = s));
      }
      return s;
    }
    isDeterministic(e) {
      if (e.isMathNode)
        return (
          this.isDeterministic(e.aNode) &&
          (!e.bNode || this.isDeterministic(e.bNode)) &&
          (!e.cNode || this.isDeterministic(e.cNode))
        );
      if (e.isOperatorNode)
        return this.isDeterministic(e.aNode) && (!e.bNode || this.isDeterministic(e.bNode));
      if (e.isArrayNode) {
        if (e.values !== null) {
          for (let t of e.values) if (!this.isDeterministic(t)) return !1;
        }
        return !0;
      }
      return !!e.isConstNode;
    }
    getVaryingFromNode(e, t = null, n = e.getNodeType(this), r = null, i = null) {
      let a = this.getDataFromNode(e, `any`),
        o = this.getSubBuildProperty(`varying`, a.subBuilds),
        s = a[o];
      if (s === void 0) {
        let e = this.varyings,
          c = e.length;
        (t === null && (t = `nodeVarying` + c),
          o !== `varying` && (t = this.getSubBuildProperty(t, a.subBuilds)),
          (s = new _j(t, n, r, i)),
          e.push(s),
          this.registerDeclaration(s),
          (a[o] = s));
      }
      return s;
    }
    registerDeclaration(e) {
      let t = this.shaderStage,
        n = this.declarations[t] || (this.declarations[t] = {}),
        r = this.renderer.debug.diagnostics.keywords,
        i = e.name,
        a = i,
        o = this.getPropertyName(e),
        s = 1;
      for (; (r && this.isReservedKeyword(a)) || n[o] !== void 0;)
        ((a = i + `_` + s++), (e.name = a), (o = this.getPropertyName(e)));
      (a !== i &&
        Et(
          `TSL: Declaration name '${i}' of '${e.type}' is a reserved keyword or already in use. Renamed to '${a}'.`,
        ),
        (n[o] = e));
    }
    getCodeFromNode(e, t, n = this.shaderStage) {
      let r = this.getDataFromNode(e),
        i = r.code;
      if (i === void 0) {
        let e = this.codes[n] || (this.codes[n] = []),
          a = e.length;
        ((i = new vj(`nodeCode` + a, t)), e.push(i), (r.code = i));
      }
      return i;
    }
    addFlowCodeHierarchy(e, t) {
      let { flowCodes: n, flowCodeBlock: r } = this.getDataFromNode(e),
        i = !0,
        a = t;
      for (; a;) {
        if (r.get(a) === !0) {
          i = !1;
          break;
        }
        a = this.getDataFromNode(a).parentNodeBlock;
      }
      if (i) for (let e of n) this.addLineFlowCode(e);
    }
    addLineFlowCodeBlock(e, t, n) {
      let r = this.getDataFromNode(e),
        i = (r.flowCodes ||= []),
        a = (r.flowCodeBlock ||= new WeakMap());
      (i.push(t), a.set(n, !0));
    }
    addLineFlowCode(e, t = null) {
      return e === ``
        ? this
        : (t !== null && this.context.nodeBlock && this.addLineFlowCodeBlock(t, e, this.context.nodeBlock),
          (e = this.tab + e),
          /;\s*$/.test(e) ||
            (e += `;
`),
          (this.flow.code += e),
          this);
    }
    addFlowCode(e) {
      return ((this.flow.code += e), this);
    }
    addFlowTab() {
      return ((this.tab += `	`), this);
    }
    removeFlowTab() {
      return ((this.tab = this.tab.slice(0, -1)), this);
    }
    getFlowData(e) {
      return this.flowsData.get(e);
    }
    flowNode(e) {
      let t = e.getNodeType(this),
        n = this.flowChildNode(e, t);
      return (this.flowsData.set(e, n), n);
    }
    addInclude(e) {
      this.currentFunctionNode !== null && this.currentFunctionNode.includes.push(e);
    }
    buildFunctionNode(e) {
      let t = this.renderer.backend,
        n = Vj.get(t);
      n === void 0 && ((n = new WeakMap()), Vj.set(t, n));
      let r = n.get(e);
      if (r === void 0) {
        r = new fD();
        let t = this.currentFunctionNode;
        ((this.currentFunctionNode = r),
          (r.code = this.buildFunctionCode(e)),
          (this.currentFunctionNode = t),
          n.set(e, r));
      }
      return r;
    }
    flowShaderNode(e) {
      let t = e.layout,
        n = {
          [Symbol.iterator]() {
            let e = 0,
              t = Object.values(this);
            return { next: () => ({ value: t[e], done: e++ >= t.length }) };
          },
        };
      for (let e of t.inputs) n[e.name] = new WC(e.type, e.name);
      e.layout = null;
      let r = e.call(n),
        i = this.flowStagesNode(r, t.type);
      return ((e.layout = t), i);
    }
    flowBuildStage(e, t, n = null) {
      let r = this.getBuildStage();
      this.setBuildStage(t);
      let i = e.build(this, n);
      return (this.setBuildStage(r), i);
    }
    flowStagesNode(e, t = null) {
      let n = this.flow,
        r = this.vars,
        i = this.declarations,
        a = this.cache,
        o = this.buildStage,
        s = this.stack,
        c = { code: `` };
      ((this.flow = c),
        (this.vars = {}),
        (this.declarations = {}),
        (this.cache = new bj()),
        (this.stack = KC()));
      for (let n of el) (this.setBuildStage(n), (c.result = e.build(this, t)));
      return (
        (c.vars = this.getVars(this.shaderStage)),
        (this.flow = n),
        (this.vars = r),
        (this.declarations = i),
        (this.cache = a),
        (this.stack = s),
        this.setBuildStage(o),
        c
      );
    }
    getFunctionOperator() {
      return null;
    }
    buildFunctionCode() {
      Et(`Abstract function.`);
    }
    flowChildNode(e, t = null) {
      let n = this.flow,
        r = { code: `` };
      return ((this.flow = r), (r.result = e.build(this, t)), (this.flow = n), r);
    }
    flowNodeFromShaderStage(e, t, n = null, r = null) {
      let i = this.tab,
        a = this.cache,
        o = this.shaderStage,
        s = this.context;
      this.setShaderStage(e);
      let c = { ...this.context };
      (delete c.nodeBlock, (this.cache = this.globalCache), (this.tab = `	`), (this.context = c));
      let l = null;
      if (this.buildStage === `generate`) {
        let i = this.flowChildNode(t, n);
        (r !== null && (i.code += `${this.tab + r} = ${i.result};\n`),
          (this.flowCode[e] = this.flowCode[e] + i.code),
          (l = i));
      } else l = t.build(this);
      return (this.setShaderStage(o), (this.cache = a), (this.tab = i), (this.context = s), l);
    }
    getAttributesArray() {
      return this.attributes.concat(this.bufferAttributes);
    }
    getAttributes() {
      Et(`Abstract function.`);
    }
    getVaryings() {
      Et(`Abstract function.`);
    }
    getVar(e, t, n = null) {
      return `${n === null ? this.getType(e) : this.generateArrayDeclaration(e, n)} ${t}`;
    }
    getVars(e, t = !1) {
      let n = [],
        r = this.vars[e];
      if (r !== void 0) for (let e of r) n.push(`${this.getVar(e.type, e.name, e.count)};`);
      return n.join(
        t
          ? `
`
          : `
	`,
      );
    }
    getUniforms() {
      Et(`Abstract function.`);
    }
    getCodes(e) {
      let t = this.codes[e],
        n = ``;
      if (t !== void 0)
        for (let e of t)
          n +=
            e.code +
            `
`;
      return n;
    }
    getHash() {
      return this.vertexShader + this.fragmentShader + this.computeShader;
    }
    setShaderStage(e) {
      this.shaderStage = e;
    }
    getShaderStage() {
      return this.shaderStage;
    }
    setBuildStage(e) {
      this.buildStage = e;
    }
    getBuildStage() {
      return this.buildStage;
    }
    buildCode() {
      Et(`Abstract function.`);
    }
    get subBuild() {
      return this.subBuildLayers[this.subBuildLayers.length - 1] || null;
    }
    addSubBuild(e) {
      this.subBuildLayers.push(e);
    }
    removeSubBuild() {
      return this.subBuildLayers.pop();
    }
    getClosestSubBuild(e) {
      let t;
      if (
        ((t =
          e && e.isNode
            ? e.isShaderCallNodeInternal
              ? e.shaderNode.subBuilds
              : e.isStackNode
                ? [e.subBuild]
                : this.getDataFromNode(e, `any`).subBuilds
            : e instanceof Set
              ? [...e]
              : e),
        !t)
      )
        return null;
      let n = this.subBuildLayers;
      for (let e = t.length - 1; e >= 0; e--) {
        let r = t[e];
        if (n.includes(r)) return r;
      }
      return null;
    }
    getSubBuildOutput(e) {
      return this.getSubBuildProperty(`outputNode`, e);
    }
    getSubBuildProperty(e = ``, t = null) {
      let n;
      n = t === null ? this.subBuildFn : this.getClosestSubBuild(t);
      let r;
      return ((r = n ? (e ? n + `_` + e : n) : e), r);
    }
    prebuild() {
      let { renderer: e, material: t } = this;
      if (
        (e.contextNode.isContextNode === !0
          ? (this.context = { ...this.context, ...e.contextNode.getFlowContextData() })
          : Dt('NodeBuilder: "renderer.contextNode" must be an instance of `context()`.'),
        t &&
          t.contextNode &&
          (t.contextNode.isContextNode === !0
            ? (this.context = { ...this.context, ...t.contextNode.getFlowContextData() })
            : Dt('NodeBuilder: "material.contextNode" must be an instance of `context()`.')),
        t !== null)
      ) {
        let n = e.library.fromMaterial(t);
        (n === null && (Dt(`NodeBuilder: Material "${t.type}" is not compatible.`), (n = new Zy())),
          n.build(this));
      } else this.addFlow(`compute`, this.compute);
    }
    build() {
      this.prebuild();
      for (let e of el) {
        (this.setBuildStage(e),
          this.context.position &&
            this.context.position.isNode &&
            this.flowNodeFromShaderStage(`vertex`, this.context.position));
        for (let t of tl) {
          this.setShaderStage(t);
          let n = this.flowNodes[t];
          for (let t of n) e === `generate` ? this.flowNode(t) : t.build(this);
        }
      }
      return (
        this.setBuildStage(null),
        this.setShaderStage(null),
        this.buildCode(),
        this.buildUpdateNodes(),
        this
      );
    }
    async buildAsync() {
      this.prebuild();
      for (let e of el) {
        (this.setBuildStage(e),
          this.context.position &&
            this.context.position.isNode &&
            this.flowNodeFromShaderStage(`vertex`, this.context.position));
        for (let t of tl) {
          this.setShaderStage(t);
          let n = this.flowNodes[t];
          for (let t of n) e === `generate` ? this.flowNode(t) : t.build(this);
          await kt();
        }
      }
      return (
        this.setBuildStage(null),
        this.setShaderStage(null),
        this.buildCode(),
        this.buildUpdateNodes(),
        this
      );
    }
    getSharedDataFromNode(e) {
      let t = Hj.get(e);
      return (t === void 0 && (t = {}), t);
    }
    getNodeUniform(e, t) {
      let n = this.getSharedDataFromNode(e),
        r = n.cache;
      if (r === void 0) {
        if (t === `float` || t === `int` || t === `uint`) r = new jj(e);
        else if (t === `vec2` || t === `ivec2` || t === `uvec2`) r = new Mj(e);
        else if (t === `vec3` || t === `ivec3` || t === `uvec3`) r = new Nj(e);
        else if (t === `vec4` || t === `ivec4` || t === `uvec4`) r = new Pj(e);
        else if (t === `color`) r = new Fj(e);
        else if (t === `mat2`) r = new Ij(e);
        else if (t === `mat3`) r = new Lj(e);
        else if (t === `mat4`) r = new Rj(e);
        else throw Error(`THREE.NodeBuilder: Uniform "${t}" not implemented.`);
        n.cache = r;
      }
      return r;
    }
    format(e, t, n) {
      if (
        ((t = this.getVectorType(t)),
        (n = this.getVectorType(n)),
        t === n || n === null || this.isReference(n))
      )
        return e;
      let r = this.getTypeLength(t),
        i = this.getTypeLength(n);
      return r === 16 && i === 9
        ? `${this.getType(n)}( ${e}[ 0 ].xyz, ${e}[ 1 ].xyz, ${e}[ 2 ].xyz )`
        : r === 9 && i === 4
          ? `${this.getType(n)}( ${e}[ 0 ].xy, ${e}[ 1 ].xy )`
          : r > 4 || i > 4 || i === 0
            ? e
            : r === i
              ? `${this.getType(n)}( ${e} )`
              : r > i
                ? ((e = n === `bool` ? `all( ${e} )` : `${e}.${`xyz`.slice(0, i)}`),
                  this.format(e, this.getTypeFromLength(i, this.getComponentType(t)), n))
                : i === 4 && r > 1
                  ? `${this.getType(n)}( ${this.format(e, t, `vec3`)}, 1.0 )`
                  : r === 2
                    ? `${this.getType(n)}( ${this.format(e, t, `vec2`)}, 0.0 )`
                    : (r === 1 &&
                        i > 1 &&
                        t !== this.getComponentType(n) &&
                        (e = `${this.getType(this.getComponentType(n))}( ${e} )`),
                      `${this.getType(n)}( ${e} )`);
    }
    getSignature() {
      return `// Three.js r186 - Node System
`;
    }
    needsPreviousData() {
      let e = this.renderer.getMRT();
      return (e && e.has(`velocity`)) || (this.object !== null && Gc(this.object).useVelocity === !0);
    }
  },
  qj = class {
    constructor() {
      ((this.time = 0),
        (this.deltaTime = 0),
        (this.frameId = 0),
        (this.renderId = 0),
        (this.updateMap = new WeakMap()),
        (this.updateBeforeMap = new WeakMap()),
        (this.updateAfterMap = new WeakMap()),
        (this.renderer = null),
        (this.material = null),
        (this.camera = null),
        (this.object = null),
        (this.scene = null),
        (this.compute = null));
    }
    _getMaps(e, t) {
      let n = e.get(t);
      return (n === void 0 && ((n = { renderId: 0, frameId: 0 }), e.set(t, n)), n);
    }
    updateBeforeNode(e) {
      let t = e.getUpdateBeforeType(this),
        n = e.updateReference(this);
      if (t === Xc.FRAME) {
        let t = this._getMaps(this.updateBeforeMap, n);
        if (t.frameId !== this.frameId) {
          let n = t.frameId;
          ((t.frameId = this.frameId), e.updateBefore(this) === !1 && (t.frameId = n));
        }
      } else if (t === Xc.RENDER) {
        let t = this._getMaps(this.updateBeforeMap, n);
        if (t.renderId !== this.renderId) {
          let n = t.renderId;
          ((t.renderId = this.renderId), e.updateBefore(this) === !1 && (t.renderId = n));
        }
      } else t === Xc.OBJECT && e.updateBefore(this);
    }
    updateAfterNode(e) {
      let t = e.getUpdateAfterType(this),
        n = e.updateReference(this);
      if (t === Xc.FRAME) {
        let t = this._getMaps(this.updateAfterMap, n);
        t.frameId !== this.frameId && e.updateAfter(this) !== !1 && (t.frameId = this.frameId);
      } else if (t === Xc.RENDER) {
        let t = this._getMaps(this.updateAfterMap, n);
        t.renderId !== this.renderId && e.updateAfter(this) !== !1 && (t.renderId = this.renderId);
      } else t === Xc.OBJECT && e.updateAfter(this);
    }
    updateNode(e) {
      let t = e.getUpdateType(this),
        n = e.updateReference(this);
      if (t === Xc.FRAME) {
        let t = this._getMaps(this.updateMap, n);
        t.frameId !== this.frameId && e.update(this) !== !1 && (t.frameId = this.frameId);
      } else if (t === Xc.RENDER) {
        let t = this._getMaps(this.updateMap, n);
        t.renderId !== this.renderId && e.update(this) !== !1 && (t.renderId = this.renderId);
      } else t === Xc.OBJECT && e.update(this);
    }
    update() {
      (this.frameId++,
        this.lastTime === void 0 && (this.lastTime = performance.now()),
        (this.deltaTime = (performance.now() - this.lastTime) / 1e3),
        (this.lastTime = performance.now()),
        (this.time += this.deltaTime));
    }
  },
  Jj = class {
    constructor(e, t, n = null, r = ``, i = !1) {
      ((this.type = e), (this.name = t), (this.count = n), (this.qualifier = r), (this.isConst = i));
    }
  };
