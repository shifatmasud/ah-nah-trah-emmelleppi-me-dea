// bytes 285867-306784 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function bl(e, t) {
  if (yl.has(e)) {
    Et(`TSL: Redefinition of method chaining '${e}'.`);
    return;
  }
  if (typeof t != `function`) throw Error(`THREE.TSL: Node element ${e} is not a function`);
  (yl.set(e, t),
    e !== `assign` &&
      ((al.prototype[e] = function (...e) {
        return this.isStackNode ? this.addToStack(t(...e)) : t(this, ...e);
      }),
      (al.prototype[e + `Assign`] = function (...e) {
        return this.isStackNode ? this.assign(e[0], t(...e)) : this.assign(t(this, ...e));
      })));
}
var xl = (e) => e.replace(/r|s/g, `x`).replace(/g|t/g, `y`).replace(/b|p/g, `z`).replace(/a|q/g, `w`),
  Sl = (e) => xl(e).split(``).sort().join(``);
((al.prototype.assign = function (...e) {
  if (this.isStackNode !== !0)
    return (
      vl === null
        ? Dt(`TSL: No stack defined for assign operation. Make sure the assign is inside a Fn().`, new Ac())
        : vl.assign(this, ...e),
      this
    );
  {
    let t = yl.get(`assign`);
    return this.addToStack(t(...e));
  }
}),
  (al.prototype.toVarIntent = function () {
    return this;
  }),
  (al.prototype.get = function (e) {
    return new _l(this, e);
  }));
var Cl = {};
function wl(e, t, n) {
  Cl[e] =
    Cl[t] =
    Cl[n] =
      {
        get() {
          this._cache = this._cache || {};
          let t = this._cache[e];
          return (t === void 0 && ((t = new dl(this, e)), (this._cache[e] = t)), t);
        },
        set(t) {
          this[e].assign(Ql(t));
        },
      };
  let r = e.toUpperCase(),
    i = t.toUpperCase(),
    a = n.toUpperCase();
  ((al.prototype[`set` + r] =
    al.prototype[`set` + i] =
    al.prototype[`set` + a] =
      function (t) {
        let n = Sl(e);
        return new fl(this, n, Ql(t));
      }),
    (al.prototype[`flip` + r] =
      al.prototype[`flip` + i] =
      al.prototype[`flip` + a] =
        function () {
          let t = Sl(e);
          return new pl(this, t);
        }));
}
var Tl = [`x`, `y`, `z`, `w`],
  El = [`r`, `g`, `b`, `a`],
  Dl = [`s`, `t`, `p`, `q`];
for (let e = 0; e < 4; e++) {
  let t = Tl[e],
    n = El[e],
    r = Dl[e];
  wl(t, n, r);
  for (let i = 0; i < 4; i++) {
    ((t = Tl[e] + Tl[i]), (n = El[e] + El[i]), (r = Dl[e] + Dl[i]), wl(t, n, r));
    for (let a = 0; a < 4; a++) {
      ((t = Tl[e] + Tl[i] + Tl[a]), (n = El[e] + El[i] + El[a]), (r = Dl[e] + Dl[i] + Dl[a]), wl(t, n, r));
      for (let o = 0; o < 4; o++)
        ((t = Tl[e] + Tl[i] + Tl[a] + Tl[o]),
          (n = El[e] + El[i] + El[a] + El[o]),
          (r = Dl[e] + Dl[i] + Dl[a] + Dl[o]),
          wl(t, n, r));
    }
  }
}
for (let e = 0; e < 32; e++)
  Cl[e] = {
    get() {
      this._cache = this._cache || {};
      let t = this._cache[e];
      return (t === void 0 && ((t = new ol(this, new gl(e, `uint`))), (this._cache[e] = t)), t);
    },
    set(t) {
      this[e].assign(Ql(t));
    },
  };
Object.defineProperties(al.prototype, Cl);
var Ol = function (e, t = null) {
    let n = Hc(e);
    return n === `node`
      ? e
      : (t === null && (n === `float` || n === `boolean`)) || (n && n !== `shader` && n !== `string`)
        ? Ql(ql(e, t))
        : n === `shader`
          ? e.isFn
            ? e
            : P(e)
          : e;
  },
  kl = function (e, t = null) {
    for (let n in e) e[n] = Ql(e[n], t);
    return e;
  },
  Al = function (e, t = null) {
    let n = e.length;
    for (let r = 0; r < n; r++) e[r] = Ql(e[r], t);
    return e;
  },
  jl = function (e, t = null, n = null, r = null) {
    function i(e) {
      return (
        r === null ? (e = Ql(e)) : ((e = Ql(Object.assign(e, r))), r.intent === !0 && (e = e.toVarIntent())),
        e
      );
    }
    let a,
      o = t,
      s,
      c;
    function l(t) {
      let n;
      return (
        (n = o ? (/[a-z]/i.test(o) ? o + `()` : o) : e.type),
        s !== void 0 && t.length < s
          ? (Dt(`TSL: "${n}" parameter length is less than minimum required.`, new Ac()),
            t.concat(Array(s - t.length).fill(0)))
          : c !== void 0 && t.length > c
            ? (Dt(`TSL: "${n}" parameter length exceeds limit.`, new Ac()), t.slice(0, c))
            : t
      );
    }
    return (
      t === null
        ? (a = (...t) => i(new e(...tu(l(t)))))
        : n === null
          ? (a = (...n) => i(new e(t, ...tu(l(n)))))
          : ((n = Ql(n)), (a = (...r) => i(new e(t, ...tu(l(r)), n)))),
      (a.setParameterLength = (...e) => (
        e.length === 1 ? (s = c = e[0]) : e.length === 2 && ([s, c] = e),
        a
      )),
      (a.setName = (e) => ((o = e), a)),
      a
    );
  },
  Ml = function (e, ...t) {
    return new e(...tu(t));
  },
  Nl = class extends al {
    constructor(e, t) {
      (super(), (this.shaderNode = e), (this.rawInputs = t), (this.isShaderCallNodeInternal = !0));
    }
    generateNodeType(e) {
      return this.shaderNode.nodeType || this.getOutputNode(e).getNodeType(e);
    }
    getElementType(e) {
      return this.getOutputNode(e).getElementType(e);
    }
    getMemberType(e, t) {
      return this.getOutputNode(e).getMemberType(e, t);
    }
    call(e) {
      let { shaderNode: t, rawInputs: n } = this,
        r = e.getNodeProperties(t),
        i = e.getClosestSubBuild(t.subBuilds) || ``,
        a = i || `default`;
      if (r[a]) return r[a];
      let o = e.subBuildFn,
        s = e.fnCall;
      ((e.subBuildFn = i), (e.fnCall = this));
      let c = null;
      if (t.layout) {
        if (n) {
          let r = t.layout.inputs;
          if (Jc(n)) {
            let t = n;
            for (let n = 0; n < r.length; n++) {
              let r = t[n];
              r && r.isNode && r.build(e);
            }
          } else {
            let t = n[0];
            for (let n of r) {
              let r = t[n.name];
              r && r.isNode && r.build(e);
            }
          }
        }
        let r = e.buildFunctionNode(t);
        e.addInclude(r);
        let i = n ? Pl(n) : null;
        c = r.call(i);
      } else {
        let r = new Proxy(e, {
            get: (e, t, n) => {
              let r;
              return (
                (r =
                  Symbol.iterator === t
                    ? function* () {
                        yield void 0;
                      }
                    : Reflect.get(e, t, n)),
                r
              );
            },
          }),
          i = n ? Fl(n) : null,
          a = Array.isArray(n) ? n.length > 0 : n !== null,
          o = t.jsFunc;
        c = Ql(a || o.length > 1 ? o(i, r) : o(r));
      }
      return ((e.subBuildFn = o), (e.fnCall = s), t.once && (r[a] = c), c);
    }
    setupOutput(e) {
      return (e.addStack(), (e.stack.outputNode = this.call(e)), e.removeStack());
    }
    getOutputNode(e) {
      let t = e.getNodeProperties(this),
        n = e.getSubBuildOutput(this);
      return ((t[n] = t[n] || this.setupOutput(e)), (t[n].subBuild = e.getClosestSubBuild(this)), t[n]);
    }
    build(e, t = null) {
      let n = null,
        r = e.getBuildStage(),
        i = e.getNodeProperties(this),
        a = e.getSubBuildOutput(this),
        o = this.getOutputNode(e),
        s = e.fnCall;
      if (((e.fnCall = this), r === `setup`)) {
        let t = e.getSubBuildProperty(`initialized`, this);
        if (
          i[t] !== !0 &&
          ((i[t] = !0), (i[a] = this.getOutputNode(e)), i[a].build(e), this.shaderNode.subBuilds)
        )
          for (let t of e.chaining) {
            let n = e.getDataFromNode(t, `any`);
            n.subBuilds = n.subBuilds || new Set();
            for (let e of this.shaderNode.subBuilds) n.subBuilds.add(e);
          }
        n = i[a];
      } else r === `analyze` ? o.build(e, t) : r === `generate` && (n = o.build(e, t) || ``);
      return ((e.fnCall = s), n);
    }
  };
function Pl(e) {
  let t;
  return (eu(e), (t = Jc(e) ? [...e] : e[0]), t);
}
function Fl(e) {
  let t = 0;
  return (
    eu(e),
    new Proxy(e, {
      get: (n, r, i) => {
        let a;
        if (r === `length`) return ((a = e.length), a);
        if (Symbol.iterator === r)
          a = function* () {
            for (let t of e) yield Ql(t);
          };
        else {
          if (e.length > 0) {
            if (Object.getPrototypeOf(e[0]) === Object.prototype) {
              let n = e[0];
              a = n[r] === void 0 ? n[t++] : Reflect.get(n, r, i);
            } else e[0] instanceof al && (a = e[r] === void 0 ? e[t++] : Reflect.get(e, r, i));
          } else a = Reflect.get(n, r, i);
          a = Ql(a);
        }
        return a;
      },
    })
  );
}
var Il = class extends al {
    constructor(e, t) {
      (super(t), (this.jsFunc = e), (this.layout = null), (this.global = !0), (this.once = !1));
    }
    setLayout(e) {
      return ((this.layout = e), this);
    }
    getLayout() {
      return this.layout;
    }
    call(e = null) {
      return new Nl(this, e);
    }
    setup() {
      return this.call();
    }
  },
  Ll = [!1, !0],
  Rl = [0, 1, 2, 3],
  zl = [-1, -2],
  Bl = [
    0.5,
    1.5,
    1 / 3,
    1e-6,
    1e6,
    Math.PI,
    Math.PI * 2,
    1 / Math.PI,
    2 / Math.PI,
    1 / (Math.PI * 2),
    Math.PI / 2,
  ],
  Vl = new Map();
for (let e of Ll) Vl.set(e, new gl(e));
var Hl = new Map();
for (let e of Rl) Hl.set(e, new gl(e, `uint`));
var Ul = new Map([...Hl].map((e) => new gl(e.value, `int`)));
for (let e of zl) Ul.set(e, new gl(e, `int`));
var Wl = new Map([...Ul].map((e) => new gl(e.value)));
for (let e of Bl) Wl.set(e, new gl(e));
for (let e of Bl) Wl.set(-e, new gl(-e));
var Gl = { bool: Vl, uint: Hl, ints: Ul, float: Wl },
  Kl = new Map([...Vl, ...Wl]),
  ql = (e, t) => (Kl.has(e) ? Kl.get(e) : e.isNode === !0 ? e : new gl(e, t)),
  Jl = function (e, t = null) {
    return (...n) => {
      for (let t of n)
        if (t === void 0) return (Dt(`TSL: Invalid parameter for the type "${e}".`, new Ac()), new gl(0, e));
      if (
        ((n.length === 0 ||
          (![`bool`, `float`, `int`, `uint`].includes(e) &&
            n.every((e) => {
              let t = typeof e;
              return t !== `object` && t !== `function`;
            }))) &&
          (n = [Wc(e, ...n)]),
        n.length === 1 && t !== null && t.has(n[0]))
      )
        return $l(t.get(n[0]));
      if (n.length === 1) {
        let t = ql(n[0], e);
        return t.nodeType === e ? $l(t) : $l(new sl(t, e));
      }
      return $l(
        new ll(
          n.map((e) => ql(e)),
          e,
        ),
      );
    };
  };
function Yl(e) {
  return (
    e &&
      e.isNode &&
      e.traverse((t) => {
        t.isConstNode && (e = t.value);
      }),
    !!e
  );
}
var Xl = (e) => (e == null ? null : e.nodeType || e.convertTo || (typeof e == `string` ? e : null));
function Zl(e, t) {
  return new Il(e, t);
}
var Ql = (e, t = null) => Ol(e, t),
  $l = (e, t = null) => Ql(e, t).toVarIntent(),
  eu = (e, t = null) => new kl(e, t),
  tu = (e, t = null) => new Al(e, t),
  nu = (e, t = null, n = null, r = null) => new jl(e, t, n, r),
  ru = (e, ...t) => new Ml(e, ...t),
  iu = (e, t = null, n = null, r = {}) => new jl(e, t, n, { ...r, intent: !0 }),
  au = (e, t) =>
    new Proxy(e, {
      get(e, n, r) {
        return Reflect.get(t, n, r);
      },
      set(e, n, r) {
        return Reflect.set(t, n, r);
      },
    }),
  ou = 0,
  su = class extends al {
    constructor(e, t = null) {
      super();
      let n = null;
      (t !== null &&
        (typeof t == `object`
          ? (n = t.return)
          : (typeof t == `string` ? (n = t) : Dt(`TSL: Invalid layout type.`, new Ac()), (t = null))),
        (this.shaderNode = new Zl(e, n)),
        t !== null && this.setLayout(t),
        (this.isFn = !0));
    }
    setLayout(e) {
      let t = this.shaderNode.nodeType;
      if (typeof e.inputs != `object`) {
        let n = { name: `fn` + ou++, type: t, inputs: [] };
        for (let t in e) t !== `return` && n.inputs.push({ name: t, type: e[t] });
        e = n;
      }
      return (this.shaderNode.setLayout(e), this);
    }
    generateNodeType(e) {
      return this.shaderNode.getNodeType(e) || `float`;
    }
    call(...e) {
      let t = this.shaderNode.call(e);
      return (this.shaderNode.nodeType === `void` && t.toStack(), t.toVarIntent());
    }
    once(e = null) {
      return ((this.shaderNode.once = !0), (this.shaderNode.subBuilds = e), this);
    }
    generate(e) {
      let t = this.getNodeType(e);
      return (
        Dt(
          `TSL: "Fn()" was declared but not invoked. Try calling it like "Fn()( ...params )".`,
          this.stackTrace,
        ),
        e.generateConst(t)
      );
    }
  };
function P(e, t = null) {
  let n = new su(e, t);
  return new Proxy(() => {}, {
    apply(e, t, r) {
      return n.call(...r);
    },
    get(e, t, r) {
      return Reflect.get(n, t, r);
    },
    set(e, t, r, i) {
      return Reflect.set(n, t, r, i);
    },
  });
}
var cu = (e) => {
    vl = e;
  },
  lu = () => vl,
  uu = (...e) => vl.If(...e),
  du = (...e) => vl.Switch(...e);
function fu(e) {
  return (vl && vl.addToStack(e), e);
}
bl(`toStack`, fu);
var pu = new Jl(`color`),
  F = new Jl(`float`, Gl.float),
  I = new Jl(`int`, Gl.ints),
  L = new Jl(`uint`, Gl.uint),
  mu = new Jl(`bool`, Gl.bool),
  hu = new Jl(`vec2`),
  gu = new Jl(`ivec2`),
  _u = new Jl(`uvec2`),
  vu = new Jl(`bvec2`),
  R = new Jl(`vec3`),
  yu = new Jl(`ivec3`),
  bu = new Jl(`uvec3`),
  xu = new Jl(`bvec3`),
  Su = new Jl(`vec4`),
  Cu = new Jl(`ivec4`),
  wu = new Jl(`uvec4`),
  Tu = new Jl(`bvec4`),
  Eu = new Jl(`mat2`),
  Du = new Jl(`mat3`),
  Ou = new Jl(`mat4`);
(bl(`toColor`, pu),
  bl(`toFloat`, F),
  bl(`toInt`, I),
  bl(`toUint`, L),
  bl(`toBool`, mu),
  bl(`toVec2`, hu),
  bl(`toIVec2`, gu),
  bl(`toUVec2`, _u),
  bl(`toBVec2`, vu),
  bl(`toVec3`, R),
  bl(`toIVec3`, yu),
  bl(`toUVec3`, bu),
  bl(`toBVec3`, xu),
  bl(`toVec4`, Su),
  bl(`toIVec4`, Cu),
  bl(`toUVec4`, wu),
  bl(`toBVec4`, Tu),
  bl(`toMat2`, Eu),
  bl(`toMat3`, Du),
  bl(`toMat4`, Ou));
var ku = nu(ol).setParameterLength(2),
  Au = (e, t) => new sl(Ql(e), t),
  ju = (e, t) => new dl(Ql(e), t);
(bl(`element`, ku), bl(`convert`, Au));
var Mu = class extends al {
    static get type() {
      return `PropertyNode`;
    }
    constructor(e, t = null, n = !1, r = null) {
      (super(e),
        (this.name = t),
        (this.varying = n),
        (this.placeholderNode = Ql(r)),
        (this.isPropertyNode = !0),
        (this.global = !0));
    }
    getNodeType(e) {
      let t = super.getNodeType(e);
      return t === `output` ? e.getOutputType() : t;
    }
    customCacheKey() {
      return Mc(this.type + `:` + (this.name || ``) + `:` + (this.varying ? `1` : `0`));
    }
    getHash(e) {
      return this.name || super.getHash(e);
    }
    generate(e) {
      let t;
      if (this.varying === !0) ((t = e.getVaryingFromNode(this, this.name)), (t.needsInterpolation = !0));
      else if (
        ((t = e.getVarFromNode(this, this.name)),
        this.placeholderNode !== null && e.hasWriteUsage(this) === !1)
      ) {
        let n = this.placeholderNode.build(e, this.getNodeType(e));
        e.addLineFlowCode(`${e.getPropertyName(t)} = ${n}`, this);
      }
      return e.getPropertyName(t);
    }
  },
  Nu = (e, t, n = null) => new Mu(e, t, !1, n),
  Pu = (e, t, n = null) => new Mu(e, t, !0, n),
  Fu = ru(Mu, `vec4`, `DiffuseColor`),
  Iu = ru(Mu, `vec3`, `DiffuseContribution`),
  Lu = ru(Mu, `vec3`, `EmissiveColor`),
  Ru = ru(Mu, `float`, `Roughness`),
  zu = ru(Mu, `float`, `Metalness`),
  Bu = ru(Mu, `float`, `Clearcoat`),
  Vu = ru(Mu, `float`, `ClearcoatRoughness`),
  Hu = ru(Mu, `vec3`, `Sheen`),
  Uu = ru(Mu, `float`, `SheenRoughness`),
  Wu = ru(Mu, `float`, `Iridescence`),
  Gu = ru(Mu, `float`, `IridescenceIOR`),
  Ku = ru(Mu, `float`, `IridescenceThickness`),
  qu = ru(Mu, `float`, `AlphaT`),
  Ju = ru(Mu, `float`, `Anisotropy`),
  Yu = ru(Mu, `vec3`, `AnisotropyT`),
  Xu = ru(Mu, `vec3`, `AnisotropyB`),
  Zu = ru(Mu, `color`, `SpecularColor`),
  Qu = ru(Mu, `color`, `SpecularColorBlended`),
  $u = ru(Mu, `float`, `SpecularF90`),
  ed = ru(Mu, `float`, `Shininess`),
  td = ru(Mu, `output`, `Output`),
  nd = ru(Mu, `float`, `dashSize`),
  rd = ru(Mu, `float`, `gapSize`),
  id = ru(Mu, `float`, `pointWidth`),
  ad = ru(Mu, `float`, `IOR`),
  od = ru(Mu, `float`, `Transmission`),
  sd = ru(Mu, `float`, `Thickness`),
  cd = ru(Mu, `float`, `AttenuationDistance`),
  ld = ru(Mu, `color`, `AttenuationColor`),
  ud = ru(Mu, `float`, `Dispersion`),
  dd = ru(Mu, `float`, `Retroreflectivity`),
  fd = ru(Mu, `float`, `AmbientOcclusion`, !1, 1),
  pd = class extends al {
    static get type() {
      return `UniformGroupNode`;
    }
    constructor(e, t = !1, n = 1, r = null) {
      (super(`string`),
        (this.name = e),
        (this.shared = t),
        (this.order = n),
        (this.updateType = r),
        (this.isUniformGroup = !0));
    }
    update() {
      this.needsUpdate = !0;
    }
    serialize(e) {
      (super.serialize(e), (e.name = this.name), (e.version = this.version), (e.shared = this.shared));
    }
    deserialize(e) {
      (super.deserialize(e), (this.name = e.name), (this.version = e.version), (this.shared = e.shared));
    }
  },
  md = (e, t = 1, n = null) => new pd(e, !1, t, n),
  hd = (e, t = 0, n = null) => new pd(e, !0, t, n),
  gd = hd(`frame`, 0, Xc.FRAME),
  _d = hd(`render`, 0, Xc.RENDER),
  vd = md(`object`, 1, Xc.OBJECT),
  yd = class extends ml {
    static get type() {
      return `UniformNode`;
    }
    constructor(e, t = null) {
      (super(e, t), (this.isUniformNode = !0), (this.name = ``), (this.groupNode = vd));
    }
    setName(e) {
      return ((this.name = e), this);
    }
    label(e) {
      return (Et(`TSL: "label()" has been deprecated. Use "setName()" instead.`, new Ac()), this.setName(e));
    }
    setGroup(e) {
      return ((this.groupNode = e), this);
    }
    getGroup() {
      return this.groupNode;
    }
    getUniformHash(e) {
      return this.getHash(e);
    }
    getSharedNode(e) {
      let t = this.getUniformHash(e),
        n = e.getNodeFromHash(t);
      return (n === void 0 && (e.setHashNode(this, t), (n = this)), n);
    }
    onUpdate(e, t) {
      return (
        (e = e.bind(this)),
        super.onUpdate((t) => {
          let n = e(t, this);
          n !== void 0 && (this.value = n);
        }, t)
      );
    }
    getInputType(e) {
      let t = super.getInputType(e);
      return (t === `bool` && (t = `uint`), t);
    }
    generate(e, t) {
      let n = this.getNodeType(e),
        r = this.getSharedNode(e),
        i = r.getInputType(e),
        a = e.getUniformFromNode(r, i, e.shaderStage, this.name || e.context.nodeName),
        o = e.getPropertyName(a);
      e.context.nodeName !== void 0 && delete e.context.nodeName;
      let s = o;
      if (n === `bool`) {
        let t = e.getDataFromNode(this),
          r = t.propertyName;
        if (r === void 0) {
          let a = e.getVarFromNode(this, null, `bool`);
          ((r = e.getPropertyName(a)),
            (t.propertyName = r),
            (s = e.format(o, i, n)),
            e.addLineFlowCode(`${r} = ${s}`, this));
        }
        s = r;
      }
      return e.format(s, n, t);
    }
  },
  bd = (e, t) => {
    let n = Xl(t || e);
    if ((n === e && (e = Wc(n)), e && e.isNode === !0)) {
      let t = e.value;
      (e.traverse((e) => {
        e.isConstNode === !0 && (t = e.value);
      }),
        (e = t));
    }
    return new yd(e, n);
  },
  xd = class extends cl {
    static get type() {
      return `ArrayNode`;
    }
    constructor(e, t, n = null) {
      (super(e), (this.count = t), (this.values = n), (this.isArrayNode = !0));
    }
    getArrayCount() {
      return this.count;
    }
    generateNodeType(e) {
      return this.nodeType === null ? this.values[0].getNodeType(e) : this.nodeType;
    }
    getElementType(e) {
      return this.getNodeType(e);
    }
    getMemberType(e, t) {
      return this.nodeType === null ? this.values[0].getMemberType(e, t) : super.getMemberType(e, t);
    }
    generate(e) {
      let t = this.getNodeType(e);
      return e.generateArray(t, this.count, this.values);
    }
  },
  Sd = (...e) => {
    let t;
    if (e.length === 1) {
      let n = e[0].map((e) => Ql(e));
      t = new xd(null, n.length, n);
    } else {
      let n = e[0],
        r = e[1];
      t = new xd(n, r);
    }
    return t;
  };
bl(`toArray`, (e, t) => Sd(Array(t).fill(e)));
var Cd = nu(
  class extends cl {
    static get type() {
      return `AssignNode`;
    }
    constructor(e, t) {
      (super(), (this.targetNode = e), (this.sourceNode = t), (this.isAssignNode = !0));
    }
    hasDependencies() {
      return !1;
    }
    generateNodeType(e, t) {
      return t === `void` ? `void` : this.targetNode.getNodeType(e);
    }
    needsSplitAssign(e) {
      let { targetNode: t } = this;
      if (e.isAvailable(`swizzleAssign`) === !1 && t.isSplitNode && t.components.length > 1) {
        let n = e.getTypeLength(t.node.getNodeType(e));
        return nl.join(``).slice(0, n) !== t.components;
      }
      return !1;
    }
    setup(e) {
      let { targetNode: t, sourceNode: n } = this,
        r = t.getScope(),
        i = e.getDataFromNode(r);
      i.assign = !0;
      let a = e.getNodeProperties(this);
      ((a.sourceNode = n), (a.targetNode = t.context({ assign: !0 })));
    }
    generate(e, t) {
      let { targetNode: n, sourceNode: r } = e.getNodeProperties(this),
        i = this.needsSplitAssign(e),
        a = n.build(e),
        o = n.getNodeType(e),
        s = r.build(e, o),
        c = r.getNodeType(e),
        l = e.getDataFromNode(this),
        u;
      if (l.initialized === !0) t !== `void` && (u = a);
      else if (i) {
        let r = e.getVarFromNode(this, null, o),
          i = e.getPropertyName(r);
        e.addLineFlowCode(`${i} = ${s}`, this);
        let c = n.node,
          l = c.node.context({ assign: !0 }).build(e);
        for (let t = 0; t < c.components.length; t++) {
          let n = c.components[t];
          e.addLineFlowCode(`${l}.${n} = ${i}[ ${t} ]`, this);
        }
        t !== `void` && (u = a);
      } else
        ((u = `${a} = ${s}`),
          (t === `void` || c === `void`) && (e.addLineFlowCode(u, this), t !== `void` && (u = a)));
      return ((l.initialized = !0), e.format(u, o, t));
    }
  },
).setParameterLength(2);
bl(`assign`, Cd);
var wd = class extends cl {
    static get type() {
      return `FunctionCallNode`;
    }
    constructor(e = null, t = {}) {
      (super(), (this.functionNode = e), (this.parameters = t));
    }
    setParameters(e) {
      return ((this.parameters = e), this);
    }
    getParameters() {
      return this.parameters;
    }
    generateNodeType(e) {
      return this.functionNode.getNodeType(e);
    }
    getMemberType(e, t) {
      return this.functionNode.getMemberType(e, t);
    }
    generate(e) {
      let t = [],
        n = this.functionNode,
        r = n.getInputs(e),
        i = this.parameters,
        a = (t, n) => {
          let r = n.type,
            i = r === `pointer`,
            a;
          return ((a = i ? `&` + t.build(e) : t.build(e, r)), a);
        };
      if (Array.isArray(i)) {
        if (i.length > r.length)
          (Dt(`TSL: The number of provided parameters exceeds the expected number of inputs in 'Fn()'.`),
            (i.length = r.length));
        else if (i.length < r.length)
          for (
            Dt(
              `TSL: The number of provided parameters is less than the expected number of inputs in 'Fn()'.`,
            );
            i.length < r.length;
          )
            i.push(F(0));
        for (let e = 0; e < i.length; e++) t.push(a(i[e], r[e]));
      } else
        for (let e of r) {
          let n = i[e.name];
          n === void 0
            ? (Dt(`TSL: Input '${e.name}' not found in \'Fn()\'.`), t.push(a(F(0), e)))
            : t.push(a(n, e));
        }
      return `${n.build(e, `property`)}( ${t.join(`, `)} )`;
    }
  },
  Td = (e, ...t) => ((t = t.length > 1 || (t[0] && t[0].isNode === !0) ? tu(t) : eu(t[0])), new wd(Ql(e), t));
bl(`call`, Td);
var Ed = {
    "==": `equal`,
    "!=": `notEqual`,
    "<": `lessThan`,
    ">": `greaterThan`,
    "<=": `lessThanEqual`,
    ">=": `greaterThanEqual`,
    "%": `mod`,
  },
  Dd = class e extends cl {
    static get type() {
      return `OperatorNode`;
    }
    constructor(t, n, r, ...i) {
      if ((super(), i.length > 0)) {
        let a = new e(t, n, r);
        for (let n = 0; n < i.length - 1; n++) a = new e(t, a, i[n]);
        ((n = a), (r = i[i.length - 1]));
      }
      ((this.op = t), (this.aNode = n), (this.bNode = r), (this.isOperatorNode = !0));
    }
    getOperatorMethod(e, t) {
      return e.getMethod(Ed[this.op], t);
    }
    generateNodeType(e, t = null) {
      let n = this.op,
        r = this.aNode,
        i = this.bNode,
        a = r.getNodeType(e),
        o = i ? i.getNodeType(e) : null;
      if (a === `void` || o === `void`) return t || `void`;
      if (n === `%`) return a;
      if (n === `~` || n === `&` || n === `|` || n === `^` || n === `>>` || n === `<<`)
        return e.getIntegerType(a);
      if (n === `&&` || n === `||` || n === `^^`) return `bool`;
      if (n === `!`) {
        let t = e.getTypeLength(a);
        return t > 1 ? `bvec${t}` : `bool`;
      }
      if (n === `==` || n === `!=` || n === `<` || n === `>` || n === `<=` || n === `>=`) {
        let t = Math.max(e.getTypeLength(a), e.getTypeLength(o));
        return t > 1 ? `bvec${t}` : `bool`;
      }
      if (e.isMatrix(a)) {
        if (o === `float`) return a;
        if (e.isVector(o)) return e.getVectorFromMatrix(a);
        if (e.isMatrix(o)) return a;
      } else if (e.isMatrix(o)) {
        if (a === `float`) return o;
        if (e.isVector(a)) return e.getVectorFromMatrix(o);
      }
      return e.getTypeLength(o) > e.getTypeLength(a) ? o : a;
    }
    generate(e, t) {
      let n = this.op,
        { aNode: r, bNode: i } = this,
        a = this.getNodeType(e, t),
        o = null,
        s = null;
      a === `void`
        ? (o = s = a)
        : ((o = r.getNodeType(e)),
          (s = i ? i.getNodeType(e) : null),
          n === `<` || n === `>` || n === `<=` || n === `>=` || n === `==` || n === `!=`
            ? e.isVector(o)
              ? (s = o)
              : e.isVector(s)
                ? (o = s)
                : o !== s && (o = s = `float`)
            : n === `>>` || n === `<<`
              ? ((o = a), (s = e.changeComponentType(s, `uint`)))
              : n === `%`
                ? ((o = a), (s = e.isInteger(o) && e.isInteger(s) ? s : o))
                : e.isMatrix(o)
                  ? s === `float`
                    ? (s = `float`)
                    : e.isVector(s)
                      ? (s = e.getVectorFromMatrix(o))
                      : e.isMatrix(s) || (o = s = a)
                  : (o = e.isMatrix(s)
                      ? o === `float`
                        ? `float`
                        : e.isVector(o)
                          ? e.getVectorFromMatrix(s)
                          : (s = a)
                      : (s = a)));
      let c = r.build(e, o),
        l = i ? i.build(e, s) : null,
        u = e.getFunctionOperator(n);
      if (t !== `void`) {
        let r = e.renderer.coordinateSystem === mt;
        if (n === `==` || n === `!=` || n === `<` || n === `>` || n === `<=` || n === `>=`)
          return r && e.isVector(o)
            ? e.format(`${this.getOperatorMethod(e, t)}( ${c}, ${l} )`, a, t)
            : e.format(`( ${c} ${n} ${l} )`, a, t);
        if (n === `%`)
          return e.isInteger(s)
            ? e.format(`( ${c} % ${l} )`, a, t)
            : e.format(`${this.getOperatorMethod(e, a)}( ${c}, ${l} )`, a, t);
        if (n === `!`)
          return r && e.isVector(o) ? e.format(`not( ${c} )`, t) : e.format(`( ${n} ${c} )`, o, t);
        if (n === `~`) return e.format(`( ${n} ${c} )`, o, t);
        if (u) return e.format(`${u}( ${c}, ${l} )`, a, t);
        if (e.isMatrix(o) && s === `float`) return e.format(`( ${l} ${n} ${c} )`, a, t);
        if (o === `float` && e.isMatrix(s)) return e.format(`${c} ${n} ${l}`, a, t);
        {
          let i = `( ${c} ${n} ${l} )`;
          return (!r && a === `bool` && e.isVector(o) && e.isVector(s) && (i = `all${i}`), e.format(i, a, t));
        }
      }
      if (o !== `void`)
        return u
          ? e.format(`${u}( ${c}, ${l} )`, a, t)
          : e.isMatrix(o) && s === `float`
            ? e.format(`${l} ${n} ${c}`, a, t)
            : e.format(`${c} ${n} ${l}`, a, t);
    }
    serialize(e) {
      (super.serialize(e), (e.op = this.op));
    }
    deserialize(e) {
      (super.deserialize(e), (this.op = e.op));
    }
  },
  Od = iu(Dd, `+`)
    .setParameterLength(2, 1 / 0)
    .setName(`add`),
  kd = iu(Dd, `-`)
    .setParameterLength(2, 1 / 0)
    .setName(`sub`),
  Ad = iu(Dd, `*`)
    .setParameterLength(2, 1 / 0)
    .setName(`mul`),
  jd = iu(Dd, `/`)
    .setParameterLength(2, 1 / 0)
    .setName(`div`),
  Md = iu(Dd, `%`).setParameterLength(2).setName(`mod`),
  Nd = iu(Dd, `==`).setParameterLength(2).setName(`equal`),
  Pd = iu(Dd, `!=`).setParameterLength(2).setName(`notEqual`),
  Fd = iu(Dd, `<`).setParameterLength(2).setName(`lessThan`),
  Id = iu(Dd, `>`).setParameterLength(2).setName(`greaterThan`),
  Ld = iu(Dd, `<=`).setParameterLength(2).setName(`lessThanEqual`),
  Rd = iu(Dd, `>=`).setParameterLength(2).setName(`greaterThanEqual`),
  zd = iu(Dd, `&&`)
    .setParameterLength(2, 1 / 0)
    .setName(`and`),
  Bd = iu(Dd, `||`)
    .setParameterLength(2, 1 / 0)
    .setName(`or`),
  Vd = iu(Dd, `!`).setParameterLength(1).setName(`not`),
  Hd = iu(Dd, `^^`).setParameterLength(2).setName(`xor`),
  Ud = iu(Dd, `&`).setParameterLength(2).setName(`bitAnd`),
  Wd = iu(Dd, `~`).setParameterLength(1).setName(`bitNot`),
  Gd = iu(Dd, `|`).setParameterLength(2).setName(`bitOr`),
  Kd = iu(Dd, `^`).setParameterLength(2).setName(`bitXor`),
  qd = iu(Dd, `<<`).setParameterLength(2).setName(`shiftLeft`),
  Jd = iu(Dd, `>>`).setParameterLength(2).setName(`shiftRight`),
  Yd = P(([e]) => (e.addAssign(1), e)),
  Xd = P(([e]) => (e.subAssign(1), e)),
  Zd = P(([e]) => {
    let t = I(e).toConst();
    return (e.addAssign(1), t);
  }),
  Qd = P(([e]) => {
    let t = I(e).toConst();
    return (e.subAssign(1), t);
  });
(bl(`add`, Od),
  bl(`sub`, kd),
  bl(`mul`, Ad),
  bl(`div`, jd),
  bl(`mod`, Md),
  bl(`equal`, Nd),
  bl(`notEqual`, Pd),
  bl(`lessThan`, Fd),
  bl(`greaterThan`, Id),
  bl(`lessThanEqual`, Ld),
  bl(`greaterThanEqual`, Rd),
  bl(`and`, zd),
  bl(`or`, Bd),
  bl(`not`, Vd),
  bl(`xor`, Hd),
  bl(`bitAnd`, Ud),
  bl(`bitNot`, Wd),
  bl(`bitOr`, Gd),
  bl(`bitXor`, Kd),
  bl(`shiftLeft`, qd),
  bl(`shiftRight`, Jd),
  bl(`incrementBefore`, Yd),
  bl(`decrementBefore`, Xd),
  bl(`increment`, Zd),
  bl(`decrement`, Qd));
