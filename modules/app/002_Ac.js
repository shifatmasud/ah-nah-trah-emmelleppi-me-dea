// bytes 269145-285867 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
var Ac = class {
  constructor(e = null) {
    ((this.isStackTrace = !0), (this.stack = kc(e || Error().stack)));
  }
  getLocation() {
    if (this.stack.length === 0) return `[Unknown location]`;
    let e = this.stack[0],
      t = e.fn;
    return `${t ? `"${t}()" at ` : ``}"${e.file}:${e.line}"`;
  }
  getError(e) {
    return this.stack.length === 0
      ? e
      : `${e}\n${this.stack.map((e) => {
          let t = `${e.file}:${e.line}:${e.column}`;
          return e.fn ? `    at ${e.fn} (${t})` : `    at ${t}`;
        }).join(`
`)}`;
  }
};
function jc(e, t = 0) {
  let n = 3735928559 ^ t,
    r = 1103547991 ^ t;
  if (Array.isArray(e))
    for (let t = 0, i; t < e.length; t++)
      ((i = e[t]), (n = Math.imul(n ^ i, 2654435761)), (r = Math.imul(r ^ i, 1597334677)));
  else
    for (let t = 0, i; t < e.length; t++)
      ((i = e.charCodeAt(t)), (n = Math.imul(n ^ i, 2654435761)), (r = Math.imul(r ^ i, 1597334677)));
  return (
    (n = Math.imul(n ^ (n >>> 16), 2246822507)),
    (n ^= Math.imul(r ^ (r >>> 13), 3266489909)),
    (r = Math.imul(r ^ (r >>> 16), 2246822507)),
    (r ^= Math.imul(n ^ (n >>> 13), 3266489909)),
    4294967296 * (2097151 & r) + (n >>> 0)
  );
}
var Mc = (e) => jc(e),
  Nc = (e) => jc(e),
  Pc = (...e) => jc(e),
  Fc = new Map([
    [1, `float`],
    [2, `vec2`],
    [3, `vec3`],
    [4, `vec4`],
    [9, `mat3`],
    [16, `mat4`],
  ]),
  Ic = new WeakMap();
function Lc(e) {
  return Fc.get(e);
}
function Rc(e) {
  if (/[iu]?vec\d/.test(e))
    return e.startsWith(`ivec`) ? Int32Array : e.startsWith(`uvec`) ? Uint32Array : Float32Array;
  if (/mat\d/.test(e) || /float/.test(e)) return Float32Array;
  if (/uint/.test(e)) return Uint32Array;
  if (/int/.test(e)) return Int32Array;
  throw Error(`THREE.NodeUtils: Unsupported type: ${e}`);
}
function zc(e) {
  if (/float|int|uint|bool/.test(e)) return 1;
  if (/vec2/.test(e)) return 2;
  if (/vec3/.test(e)) return 3;
  if (/vec4/.test(e) || /mat2/.test(e)) return 4;
  if (/mat3/.test(e)) return 9;
  if (/mat4/.test(e)) return 16;
  Dt(`TSL: Unsupported type: ${e}`, new Ac());
}
function Bc(e) {
  if (/float|int|uint|bool/.test(e)) return 1;
  if (/vec2/.test(e)) return 2;
  if (/vec3/.test(e)) return 3;
  if (/vec4/.test(e) || /mat2/.test(e)) return 4;
  if (/mat3/.test(e)) return 12;
  if (/mat4/.test(e)) return 16;
  Dt(`TSL: Unsupported type: ${e}`, new Ac());
}
function Vc(e) {
  if (/float|int|uint|bool/.test(e)) return 1;
  if (/vec2/.test(e)) return 2;
  if (/vec3/.test(e) || /vec4/.test(e)) return 4;
  if (/mat2/.test(e)) return 2;
  if (/mat3/.test(e) || /mat4/.test(e)) return 4;
  Dt(`TSL: Unsupported type: ${e}`, new Ac());
}
function Hc(e) {
  if (e == null) return null;
  let t = typeof e;
  return e.isNode === !0
    ? `node`
    : t === `number`
      ? `float`
      : t === `boolean`
        ? `bool`
        : t === `string`
          ? `string`
          : t === `function`
            ? `shader`
            : e.isVector2 === !0
              ? `vec2`
              : e.isVector3 === !0
                ? `vec3`
                : e.isVector4 === !0
                  ? `vec4`
                  : e.isMatrix2 === !0
                    ? `mat2`
                    : e.isMatrix3 === !0
                      ? `mat3`
                      : e.isMatrix4 === !0
                        ? `mat4`
                        : e.isColor === !0
                          ? `color`
                          : e instanceof ArrayBuffer
                            ? `ArrayBuffer`
                            : null;
}
function Uc(e) {
  if (e.isDepthTexture === !0) return `float`;
  let t = e.format,
    n;
  n =
    t === 1028 || t === 1029 || t === 1026 || t === 1027 || t === 1021
      ? 1
      : t === 1030 || t === 1031
        ? 2
        : t === 1022 || t === 1032
          ? 3
          : 4;
  let r;
  if (((r = e.type === 1014 ? `uint` : e.type === 1013 ? `int` : `float`), n === 1)) return r;
  let i = Lc(n);
  return (r !== `float` && (i = r[0] + i), i);
}
function Wc(e, ...t) {
  let n = e ? e.slice(-4) : void 0;
  return (
    t.length === 1 &&
      (n === `vec2`
        ? (t = [t[0], t[0]])
        : n === `vec3`
          ? (t = [t[0], t[0], t[0]])
          : n === `vec4` && (t = [t[0], t[0], t[0], t[0]])),
    e === `color`
      ? new dr(...t)
      : n === `vec2`
        ? new on(...t)
        : n === `vec3`
          ? new N(...t)
          : n === `vec4`
            ? new En(...t)
            : n === `mat2`
              ? new vc(...t)
              : n === `mat3`
                ? new un(...t)
                : n === `mat4`
                  ? new An(...t)
                  : e === `bool`
                    ? t[0] || !1
                    : e === `float` || e === `int` || e === `uint`
                      ? t[0] || 0
                      : e === `string`
                        ? t[0] || ``
                        : e === `ArrayBuffer`
                          ? qc(t[0])
                          : null
  );
}
function Gc(e) {
  let t = Ic.get(e);
  return (t === void 0 && ((t = {}), Ic.set(e, t)), t);
}
function Kc(e) {
  let t = ``,
    n = new Uint8Array(e);
  for (let e = 0; e < n.length; e++) t += String.fromCharCode(n[e]);
  return btoa(t);
}
function qc(e) {
  return Uint8Array.from(atob(e), (e) => e.charCodeAt(0)).buffer;
}
function Jc(e) {
  return (
    e[0] !== void 0 && e[0] !== null && (e[0].isNode || Object.getPrototypeOf(e[0]) !== Object.prototype)
  );
}
var Yc = { VERTEX: `vertex`, FRAGMENT: `fragment` },
  Xc = { NONE: `none`, FRAME: `frame`, RENDER: `render`, OBJECT: `object` },
  Zc = {
    BOOLEAN: `bool`,
    INTEGER: `int`,
    FLOAT: `float`,
    VECTOR2: `vec2`,
    VECTOR3: `vec3`,
    VECTOR4: `vec4`,
    MATRIX2: `mat2`,
    MATRIX3: `mat3`,
    MATRIX4: `mat4`,
  },
  Qc = { READ_ONLY: `readOnly`, WRITE_ONLY: `writeOnly`, READ_WRITE: `readWrite` },
  $c = [`fragment`, `vertex`],
  el = [`setup`, `analyze`, `generate`],
  tl = [...$c, `compute`],
  nl = [`x`, `y`, `z`, `w`],
  rl = { analyze: `setup`, generate: `analyze` },
  il = 0,
  al = class e extends jt {
    static get type() {
      return `Node`;
    }
    constructor(t = null) {
      (super(),
        (this.nodeType = t),
        (this.updateType = Xc.NONE),
        (this.updateBeforeType = Xc.NONE),
        (this.updateAfterType = Xc.NONE),
        (this.version = 0),
        (this.name = ``),
        (this.global = !1),
        (this.parents = !1),
        (this.isNode = !0),
        (this._beforeNodes = null),
        (this._cacheKey = null),
        (this._uuid = null),
        (this._cacheKeyVersion = 0),
        (this.id = il++),
        (this.stackTrace = null),
        e.captureStackTrace === !0 && (this.stackTrace = new Ac()));
    }
    set needsUpdate(e) {
      e === !0 && this.version++;
    }
    get uuid() {
      return (this._uuid === null && (this._uuid = an.generateUUID()), this._uuid);
    }
    get type() {
      return this.constructor.type;
    }
    onUpdate(e, t) {
      return ((this.updateType = t), (this.update = e.bind(this)), this);
    }
    onFrameUpdate(e) {
      return this.onUpdate(e, Xc.FRAME);
    }
    onRenderUpdate(e) {
      return this.onUpdate(e, Xc.RENDER);
    }
    onObjectUpdate(e) {
      return this.onUpdate(e, Xc.OBJECT);
    }
    onReference(e) {
      return ((this.updateReference = e.bind(this)), this);
    }
    updateReference() {
      return this;
    }
    isGlobal() {
      return this.global;
    }
    *getChildren() {
      for (let { childNode: e } of this._getChildren()) yield e;
    }
    dispose() {
      this.dispatchEvent({ type: `dispose` });
    }
    traverse(e) {
      e(this);
      for (let t of this.getChildren()) t.traverse(e);
    }
    _getChildren(e = new Set()) {
      let t = [];
      e.add(this);
      for (let n of Object.getOwnPropertyNames(this)) {
        let r = this[n];
        if (!(n.startsWith(`_`) === !0 || e.has(r))) {
          if (Array.isArray(r) === !0)
            for (let e = 0; e < r.length; e++) {
              let i = r[e];
              i && i.isNode === !0 && t.push({ property: n, index: e, childNode: i });
            }
          else if (r && r.isNode === !0) t.push({ property: n, childNode: r });
          else if (r && Object.getPrototypeOf(r) === Object.prototype)
            for (let e in r) {
              if (e.startsWith(`_`) === !0) continue;
              let i = r[e];
              i && i.isNode === !0 && t.push({ property: n, index: e, childNode: i });
            }
        }
      }
      return t;
    }
    getCacheKey(e = !1, t = null) {
      if (((e ||= this.version !== this._cacheKeyVersion), e === !0 || this._cacheKey === null)) {
        t === null && (t = new Set());
        let n = [];
        for (let { property: r, childNode: i } of this._getChildren(t))
          n.push(Mc(r.slice(0, -4)), i.getCacheKey(e, t));
        ((this._cacheKey = Pc(Nc(n), this.customCacheKey())), (this._cacheKeyVersion = this.version));
      }
      return this._cacheKey;
    }
    customCacheKey() {
      return this.id;
    }
    getScope() {
      return this;
    }
    getHash() {
      return String(this.id);
    }
    getUpdateType() {
      return this.updateType;
    }
    getUpdateBeforeType() {
      return this.updateBeforeType;
    }
    getUpdateAfterType() {
      return this.updateAfterType;
    }
    getElementType(e) {
      let t = this.getNodeType(e);
      return e.getElementType(t);
    }
    getMemberType() {
      return `void`;
    }
    getNodeType(e, t = null) {
      let n = e.getDataFromNode(this),
        r;
      return (
        t === null
          ? ((r = n.type), r === void 0 && ((r = this.generateNodeType(e)), (n.type = r)))
          : ((n.typeFromOutput = n.typeFromOutput || {}),
            (r = n.typeFromOutput[t]),
            r === void 0 && ((r = this.generateNodeType(e, t)), (n.typeFromOutput[t] = r))),
        r
      );
    }
    generateNodeType(e, t = null) {
      let n = e.getNodeProperties(this);
      return n.outputNode ? n.outputNode.getNodeType(e, t) : this.nodeType;
    }
    getShared(e) {
      let t = this.getHash(e),
        n = e.getNodeFromHash(t),
        r = null;
      if (n && n !== this) r = n;
      else if (e.context.overrideNodes) {
        let t = e.context.overrideNodes.get(this);
        if (t) {
          let n = e.getDataFromNode(this);
          n.isOverwritten === !0
            ? (r = n.sharedNode)
            : ((n.isOverwritten = !0), (r = t(e).overrideNode(this, null)), (n.sharedNode = r));
        }
      }
      return r || this;
    }
    getArrayCount() {
      return null;
    }
    setup(e) {
      let t = e.getNodeProperties(this),
        n = 0;
      for (let e of this.getChildren()) t[`node` + n++] = e;
      return t.outputNode || null;
    }
    analyze(e, t = null) {
      let n = e.increaseUsage(this);
      if (this.parents === !0) {
        let n = e.getDataFromNode(this, `any`);
        ((n.stages = n.stages || {}),
          (n.stages[e.shaderStage] = n.stages[e.shaderStage] || []),
          n.stages[e.shaderStage].push(t));
      }
      if (n === 1) {
        let t = e.getNodeProperties(this);
        for (let n of Object.values(t)) n && n.isNode === !0 && n.build(e, this);
      }
    }
    generate(e, t) {
      let { outputNode: n } = e.getNodeProperties(this);
      if (n && n.isNode === !0) return n.build(e, t);
    }
    updateBefore() {
      Et(`Abstract function.`);
    }
    updateAfter() {
      Et(`Abstract function.`);
    }
    update() {
      Et(`Abstract function.`);
    }
    before(e) {
      return (this._beforeNodes === null && (this._beforeNodes = []), this._beforeNodes.push(e), this);
    }
    build(e, t = null) {
      let n = this.getShared(e);
      if (this !== n) return n.build(e, t);
      if (this._beforeNodes !== null) {
        let n = this._beforeNodes;
        this._beforeNodes = null;
        for (let r of n) r.build(e, t);
        this._beforeNodes = n;
      }
      let r = e.getDataFromNode(this);
      ((r.buildStages = r.buildStages || {}), (r.buildStages[e.buildStage] = !0));
      let i = rl[e.buildStage];
      if (i && r.buildStages[i] !== !0) {
        let t = e.getBuildStage();
        (e.setBuildStage(i), this.build(e), e.setBuildStage(t));
      }
      e.addChain(this);
      let a = null,
        o = e.getBuildStage();
      if (o === `setup`) {
        (e.addNode(this), this.updateReference(e));
        let t = e.getNodeProperties(this);
        if (t.initialized !== !0) {
          ((t.initialized = !0), (t.outputNode = this.setup(e) || t.outputNode || null));
          for (let n of Object.values(t))
            if (n && n.isNode === !0) {
              if (n.parents === !0) {
                let t = e.getNodeProperties(n);
                ((t.parents = t.parents || []), t.parents.push(this));
              }
              n.build(e);
            }
          e.addSequentialNode(this);
        }
        a = t.outputNode;
      } else if (o === `analyze`) this.analyze(e, t);
      else if (o === `generate`) {
        if (this.generate.length < 2) {
          let n = this.getNodeType(e),
            r = e.getDataFromNode(this);
          ((a = r.snippet),
            a === void 0
              ? r.generated === void 0
                ? ((r.generated = !0), (a = this.generate(e) || ``), (r.snippet = a))
                : (Et(`Node: Recursion detected.`, this), (a = `/* Recursion detected. */`))
              : r.flowCodes !== void 0 &&
                e.context.nodeBlock !== void 0 &&
                e.addFlowCodeHierarchy(this, e.context.nodeBlock),
            (a = e.format(a, n, t)));
        } else a = this.generate(e, t) || ``;
        a === `` &&
          t !== null &&
          t !== `void` &&
          t !== `OutputType` &&
          (Dt(`TSL: Invalid generated code, expected a "${t}".`), (a = e.generateConst(t)));
      }
      return (e.removeChain(this), a);
    }
    getSerializeChildren() {
      return this._getChildren();
    }
    serialize(e) {
      let t = this.getSerializeChildren(),
        n = {};
      for (let { property: r, index: i, childNode: a } of t)
        i === void 0
          ? (n[r] = a.toJSON(e.meta).uuid)
          : (n[r] === void 0 && (n[r] = Number.isInteger(i) ? [] : {}), (n[r][i] = a.toJSON(e.meta).uuid));
      Object.keys(n).length > 0 && (e.inputNodes = n);
    }
    deserialize(e) {
      if (e.inputNodes !== void 0) {
        let t = e.meta.nodes;
        for (let n in e.inputNodes)
          if (Array.isArray(e.inputNodes[n])) {
            let r = [];
            for (let i of e.inputNodes[n]) r.push(t[i]);
            this[n] = r;
          } else if (typeof e.inputNodes[n] == `object`) {
            let r = {};
            for (let i in e.inputNodes[n]) r[i] = t[e.inputNodes[n][i]];
            this[n] = r;
          } else {
            let r = e.inputNodes[n];
            this[n] = t[r];
          }
      }
    }
    toJSON(e) {
      let { uuid: t, type: n } = this,
        r = e === void 0 || typeof e == `string`;
      r && (e = { textures: {}, images: {}, nodes: {} });
      let i = e.nodes[t];
      i === void 0 &&
        ((i = {
          uuid: t,
          type: n,
          meta: e,
          metadata: { version: 4.7, type: `Node`, generator: `Node.toJSON` },
        }),
        r !== !0 && (e.nodes[i.uuid] = i),
        this.serialize(i),
        delete i.meta);
      function a(e) {
        let t = [];
        for (let n in e) {
          let r = e[n];
          (delete r.metadata, t.push(r));
        }
        return t;
      }
      if (r) {
        let t = a(e.textures),
          n = a(e.images),
          r = a(e.nodes);
        (t.length > 0 && (i.textures = t), n.length > 0 && (i.images = n), r.length > 0 && (i.nodes = r));
      }
      return i;
    }
  };
al.captureStackTrace = !1;
var ol = class extends al {
    static get type() {
      return `ArrayElementNode`;
    }
    constructor(e, t) {
      (super(), (this.node = e), (this.indexNode = t), (this.isArrayElementNode = !0));
    }
    generateNodeType(e) {
      return this.node.getElementType(e);
    }
    getMemberType(e, t) {
      return this.node.getMemberType(e, t);
    }
    generate(e) {
      let t = this.indexNode.getNodeType(e);
      return `${this.node.build(e)}[ ${this.indexNode.build(e, !e.isVector(t) && e.isInteger(t) ? t : `uint`)} ]`;
    }
  },
  sl = class extends al {
    static get type() {
      return `ConvertNode`;
    }
    constructor(e, t) {
      (super(), (this.node = e), (this.convertTo = t));
    }
    generateNodeType(e) {
      let t = this.node.getNodeType(e),
        n = null;
      for (let r of this.convertTo.split(`|`))
        (n === null || e.getTypeLength(t) === e.getTypeLength(r)) && (n = r);
      return n;
    }
    serialize(e) {
      (super.serialize(e), (e.convertTo = this.convertTo));
    }
    deserialize(e) {
      (super.deserialize(e), (this.convertTo = e.convertTo));
    }
    generate(e, t) {
      let n = this.node,
        r = this.getNodeType(e),
        i = n.build(e, r);
      return e.format(i, r, t);
    }
  },
  cl = class extends al {
    static get type() {
      return `TempNode`;
    }
    constructor(e = null) {
      (super(e), (this.isTempNode = !0));
    }
    hasDependencies(e) {
      return e.getDataFromNode(this).usageCount > 1;
    }
    build(e, t) {
      if (e.getBuildStage() === `generate`) {
        let n = e.getVectorType(this.getNodeType(e, t)),
          r = e.getDataFromNode(this);
        if (r.propertyName !== void 0) return e.format(r.propertyName, n, t);
        if (n !== `void` && t !== `void` && this.hasDependencies(e)) {
          let i = super.build(e, n),
            a = e.getVarFromNode(this, null, n),
            o = e.getPropertyName(a);
          return (
            e.addLineFlowCode(`${o} = ${i}`, this),
            (r.snippet = i),
            (r.propertyName = o),
            e.format(r.propertyName, n, t)
          );
        }
      }
      return super.build(e, t);
    }
  },
  ll = class extends cl {
    static get type() {
      return `JoinNode`;
    }
    constructor(e = [], t = null) {
      (super(t), (this.nodes = e));
    }
    generateNodeType(e) {
      return this.nodeType === null
        ? e.getTypeFromLength(this.nodes.reduce((t, n) => t + e.getTypeLength(n.getNodeType(e)), 0))
        : e.getVectorType(this.nodeType);
    }
    generate(e, t) {
      let n = this.getNodeType(e),
        r = e.getTypeLength(n),
        i = this.nodes,
        a = e.getComponentType(n),
        o = [],
        s = 0;
      for (let t of i) {
        if (s >= r) {
          Dt(`TSL: Length of parameters exceeds maximum length of function '${n}()' type.`, this.stackTrace);
          break;
        }
        let i = t.getNodeType(e),
          c = e.getTypeLength(i),
          l;
        if (
          (s + c > r &&
            (Dt(`TSL: Length of '${n}()' data exceeds maximum length of output type.`, this.stackTrace),
            (c = r - s),
            (i = e.getTypeFromLength(c))),
          (s += c),
          (l = t.build(e, i)),
          e.getComponentType(i) !== a)
        ) {
          let t = e.getTypeFromLength(c, a);
          l = e.format(l, i, t);
        }
        o.push(l);
      }
      let c = `${e.getType(n)}( ${o.join(`, `)} )`;
      return e.format(c, n, t);
    }
  },
  ul = nl.join(``),
  dl = class extends al {
    static get type() {
      return `SplitNode`;
    }
    constructor(e, t = `x`) {
      (super(), (this.node = e), (this.components = t), (this.isSplitNode = !0));
    }
    getVectorLength() {
      let e = this.components.length;
      for (let t of this.components) e = Math.max(nl.indexOf(t) + 1, e);
      return e;
    }
    getComponentType(e) {
      return e.getComponentType(this.node.getNodeType(e));
    }
    generateNodeType(e) {
      return e.getTypeFromLength(this.components.length, this.getComponentType(e));
    }
    getScope() {
      return this.node.getScope();
    }
    generate(e, t) {
      let n = this.node,
        r = e.getTypeLength(n.getNodeType(e)),
        i = null;
      if (r > 1) {
        let a = null;
        this.getVectorLength() >= r &&
          (a = e.getTypeFromLength(this.getVectorLength(), this.getComponentType(e)));
        let o = n.build(e, a);
        i =
          this.components.length === r && this.components === ul.slice(0, this.components.length)
            ? e.format(o, a, t)
            : e.format(`${o}.${this.components}`, this.getNodeType(e), t);
      } else i = n.build(e, t);
      return i;
    }
    serialize(e) {
      (super.serialize(e), (e.components = this.components));
    }
    deserialize(e) {
      (super.deserialize(e), (this.components = e.components));
    }
  },
  fl = class extends cl {
    static get type() {
      return `SetNode`;
    }
    constructor(e, t, n) {
      (super(), (this.sourceNode = e), (this.components = t), (this.targetNode = n));
    }
    generateNodeType(e) {
      return this.sourceNode.getNodeType(e);
    }
    generate(e) {
      let { sourceNode: t, components: n, targetNode: r } = this,
        i = this.getNodeType(e),
        a = e.getComponentType(r.getNodeType(e)),
        o = e.getTypeFromLength(n.length, a),
        s = r.build(e, o),
        c = t.build(e, i),
        l = e.getTypeLength(i),
        u = [];
      for (let e = 0; e < l; e++) {
        let t = nl[e];
        t === n[0] ? (u.push(s), (e += n.length - 1)) : u.push(c + `.` + t);
      }
      return `${e.getType(i)}( ${u.join(`, `)} )`;
    }
  },
  pl = class extends cl {
    static get type() {
      return `FlipNode`;
    }
    constructor(e, t) {
      (super(), (this.sourceNode = e), (this.components = t));
    }
    generateNodeType(e) {
      return this.sourceNode.getNodeType(e);
    }
    generate(e) {
      let { components: t, sourceNode: n } = this,
        r = this.getNodeType(e),
        i = n.build(e),
        a = e.getVarFromNode(this),
        o = e.getPropertyName(a);
      e.addLineFlowCode(o + ` = ` + i, this);
      let s = e.getTypeLength(r),
        c = [],
        l = 0;
      for (let e = 0; e < s; e++) {
        let n = nl[e];
        n === t[l] ? (c.push(`1.0 - ` + (o + `.` + n)), l++) : c.push(o + `.` + n);
      }
      return `${e.getType(r)}( ${c.join(`, `)} )`;
    }
  },
  ml = class extends al {
    static get type() {
      return `InputNode`;
    }
    constructor(e, t = null) {
      (super(t), (this.isInputNode = !0), (this.value = e), (this.precision = null));
    }
    generateNodeType() {
      return this.nodeType === null ? Hc(this.value) : this.nodeType;
    }
    getInputType(e) {
      return this.getNodeType(e);
    }
    setPrecision(e) {
      return ((this.precision = e), this);
    }
    serialize(e) {
      (super.serialize(e),
        (e.value = this.value),
        this.value && this.value.toArray && (e.value = this.value.toArray()),
        (e.valueType = Hc(this.value)),
        (e.nodeType = this.nodeType),
        e.valueType === `ArrayBuffer` && (e.value = Kc(e.value)),
        (e.precision = this.precision));
    }
    deserialize(e) {
      (super.deserialize(e),
        (this.nodeType = e.nodeType),
        (this.value = Array.isArray(e.value) ? Wc(e.valueType, ...e.value) : e.value),
        (this.precision = e.precision || null),
        this.value && this.value.fromArray && (this.value = this.value.fromArray(e.value)));
    }
    generate() {
      Et(`Abstract function.`);
    }
  },
  hl = /float|u?int/,
  gl = class extends ml {
    static get type() {
      return `ConstNode`;
    }
    constructor(e, t = null) {
      (super(e, t), (this.isConstNode = !0));
    }
    generateConst(e) {
      return e.generateConst(this.getNodeType(e), this.value);
    }
    generate(e, t) {
      let n = this.getNodeType(e);
      return hl.test(n) && hl.test(t)
        ? e.generateConst(t, this.value)
        : e.format(this.generateConst(e), n, t);
    }
  },
  _l = class extends al {
    static get type() {
      return `MemberNode`;
    }
    constructor(e, t) {
      (super(), (this.structNode = e), (this.property = t), (this.isMemberNode = !0));
    }
    hasMember(e) {
      return this.structNode.isMemberNode && this.structNode.hasMember(e) === !1
        ? !1
        : this.structNode.getMemberType(e, this.property) !== `void`;
    }
    generateNodeType(e) {
      return this.hasMember(e) === !1 ? `float` : this.structNode.getMemberType(e, this.property);
    }
    getMemberType(e, t) {
      if (this.hasMember(e) === !1) return `float`;
      let n = this.getNodeType(e);
      return e.getStructTypeNode(n).getMemberType(e, t);
    }
    generate(e) {
      if (this.hasMember(e) === !1) {
        Et(`TSL: Member "${this.property}" does not exist in struct.`, this.stackTrace);
        let t = this.getNodeType(e);
        return e.generateConst(t);
      }
      return this.structNode.build(e) + `.` + this.property;
    }
  },
  vl = null,
  yl = new Map();
