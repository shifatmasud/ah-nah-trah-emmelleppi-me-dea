// bytes 306784-324411 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
var z = class e extends cl {
  static get type() {
    return `MathNode`;
  }
  constructor(t, n, r = null, i = null) {
    if ((super(), (t === e.MAX || t === e.MIN) && arguments.length > 3)) {
      let a = new e(t, n, r);
      for (let n = 3; n < arguments.length - 1; n++) a = new e(t, a, arguments[n]);
      ((n = a), (r = arguments[arguments.length - 1]), (i = null));
    }
    ((this.method = t), (this.aNode = n), (this.bNode = r), (this.cNode = i), (this.isMathNode = !0));
  }
  getInputType(e) {
    let t = this.aNode.getNodeType(e),
      n = this.bNode ? this.bNode.getNodeType(e) : null,
      r = this.cNode ? this.cNode.getNodeType(e) : null,
      i = e.isMatrix(t) ? 0 : e.getTypeLength(t),
      a = e.isMatrix(n) ? 0 : e.getTypeLength(n),
      o = e.isMatrix(r) ? 0 : e.getTypeLength(r);
    return i > a && i > o ? t : a > o ? n : o > i ? r : t;
  }
  generateNodeType(t) {
    let n = this.method;
    return n === e.LENGTH || n === e.DISTANCE || n === e.DOT || n === e.DETERMINANT
      ? `float`
      : n === e.CROSS
        ? `vec3`
        : n === e.ALL || n === e.ANY
          ? `bool`
          : n === e.EQUALS
            ? t.changeComponentType(this.aNode.getNodeType(t), `bool`)
            : this.getInputType(t);
  }
  setup(t) {
    let { aNode: n, bNode: r, method: i } = this,
      a = null;
    if (i === e.ONE_MINUS) a = kd(1, n);
    else if (i === e.RECIPROCAL) a = jd(1, n);
    else if (i === e.DIFFERENCE) a = Mf(kd(n, r));
    else if (i === e.TRANSFORM_DIRECTION) {
      let e, i;
      (t.isMatrix(n.getNodeType(t)) ? ((e = n), (i = r)) : ((e = r), (i = n)),
        (a = vf(Ad(e, Su(R(i), 0)).xyz)));
    }
    return a === null ? super.setup(t) : a;
  }
  generate(t, n) {
    if (t.getNodeProperties(this).outputNode) return super.generate(t, n);
    let r = this.method,
      i = this.getNodeType(t),
      a = this.getInputType(t),
      o = this.aNode,
      s = this.bNode,
      c = this.cNode,
      l = t.renderer.coordinateSystem;
    if (r === e.NEGATE) return t.format(`( - ` + o.build(t, a) + ` )`, i, n);
    {
      let u = [];
      return (
        r === e.CROSS
          ? u.push(o.build(t, i), s.build(t, i))
          : l === 2e3 && r === e.STEP
            ? u.push(o.build(t, t.getTypeLength(o.getNodeType(t)) === 1 ? `float` : a), s.build(t, a))
            : l === 2e3 && (r === e.MIN || r === e.MAX)
              ? u.push(
                  o.build(t, a),
                  s.build(t, t.getTypeLength(s.getNodeType(t)) === 1 ? t.getComponentType(a) : a),
                )
              : r === e.REFRACT
                ? u.push(o.build(t, a), s.build(t, a), c.build(t, `float`))
                : r === e.MIX
                  ? u.push(
                      o.build(t, a),
                      s.build(t, a),
                      c.build(t, t.getTypeLength(c.getNodeType(t)) === 1 ? `float` : a),
                    )
                  : (l === 2001 && r === e.ATAN && s !== null && (r = `atan2`),
                    t.shaderStage !== `fragment` &&
                      (r === e.DFDX || r === e.DFDY) &&
                      (Dt(`TSL: '${r}' is not supported in the ${t.shaderStage} stage.`, this.stackTrace),
                      (r = `/*` + r + `*/`)),
                    u.push(o.build(t, a)),
                    s !== null && u.push(s.build(t, a)),
                    c !== null && u.push(c.build(t, a))),
        t.format(`${t.getMethod(r, i)}( ${u.join(`, `)} )`, i, n)
      );
    }
  }
  serialize(e) {
    (super.serialize(e), (e.method = this.method));
  }
  deserialize(e) {
    (super.deserialize(e), (this.method = e.method));
  }
};
((z.ALL = `all`),
  (z.ANY = `any`),
  (z.RADIANS = `radians`),
  (z.DEGREES = `degrees`),
  (z.EXP = `exp`),
  (z.EXP2 = `exp2`),
  (z.LOG = `log`),
  (z.LOG2 = `log2`),
  (z.SQRT = `sqrt`),
  (z.INVERSE_SQRT = `inversesqrt`),
  (z.FLOOR = `floor`),
  (z.CEIL = `ceil`),
  (z.NORMALIZE = `normalize`),
  (z.FRACT = `fract`),
  (z.SIN = `sin`),
  (z.SINH = `sinh`),
  (z.COS = `cos`),
  (z.COSH = `cosh`),
  (z.TAN = `tan`),
  (z.TANH = `tanh`),
  (z.ASIN = `asin`),
  (z.ASINH = `asinh`),
  (z.ACOS = `acos`),
  (z.ACOSH = `acosh`),
  (z.ATAN = `atan`),
  (z.ATANH = `atanh`),
  (z.ABS = `abs`),
  (z.SIGN = `sign`),
  (z.LENGTH = `length`),
  (z.NEGATE = `negate`),
  (z.ONE_MINUS = `oneMinus`),
  (z.DFDX = `dFdx`),
  (z.DFDY = `dFdy`),
  (z.ROUND = `round`),
  (z.RECIPROCAL = `reciprocal`),
  (z.TRUNC = `trunc`),
  (z.FWIDTH = `fwidth`),
  (z.TRANSPOSE = `transpose`),
  (z.DETERMINANT = `determinant`),
  (z.INVERSE = `inverse`),
  (z.EQUALS = `equals`),
  (z.MIN = `min`),
  (z.MAX = `max`),
  (z.STEP = `step`),
  (z.REFLECT = `reflect`),
  (z.DISTANCE = `distance`),
  (z.DIFFERENCE = `difference`),
  (z.DOT = `dot`),
  (z.CROSS = `cross`),
  (z.POW = `pow`),
  (z.TRANSFORM_DIRECTION = `transformDirection`),
  (z.MIX = `mix`),
  (z.CLAMP = `clamp`),
  (z.REFRACT = `refract`),
  (z.SMOOTHSTEP = `smoothstep`),
  (z.FACEFORWARD = `faceforward`));
var $d = F(1e-6),
  ef = F(1e6),
  tf = F(Math.PI),
  nf = F(Math.PI * 2),
  rf = F(Math.PI * 2),
  af = F(Math.PI * 0.5),
  of = iu(z, z.ALL).setParameterLength(1),
  sf = iu(z, z.ANY).setParameterLength(1),
  cf = iu(z, z.RADIANS).setParameterLength(1),
  lf = iu(z, z.DEGREES).setParameterLength(1),
  uf = iu(z, z.EXP).setParameterLength(1),
  df = iu(z, z.EXP2).setParameterLength(1),
  ff = iu(z, z.LOG).setParameterLength(1),
  pf = iu(z, z.LOG2).setParameterLength(1),
  mf = iu(z, z.SQRT).setParameterLength(1),
  hf = iu(z, z.INVERSE_SQRT).setParameterLength(1),
  gf = iu(z, z.FLOOR).setParameterLength(1),
  _f = iu(z, z.CEIL).setParameterLength(1),
  vf = iu(z, z.NORMALIZE).setParameterLength(1),
  yf = iu(z, z.FRACT).setParameterLength(1),
  bf = iu(z, z.SIN).setParameterLength(1),
  xf = iu(z, z.SINH).setParameterLength(1),
  Sf = iu(z, z.COS).setParameterLength(1),
  Cf = iu(z, z.COSH).setParameterLength(1),
  wf = iu(z, z.TAN).setParameterLength(1),
  Tf = iu(z, z.TANH).setParameterLength(1),
  Ef = iu(z, z.ASIN).setParameterLength(1),
  Df = iu(z, z.ASINH).setParameterLength(1),
  Of = iu(z, z.ACOS).setParameterLength(1),
  kf = iu(z, z.ACOSH).setParameterLength(1),
  Af = iu(z, z.ATAN).setParameterLength(1, 2),
  jf = iu(z, z.ATANH).setParameterLength(1),
  Mf = iu(z, z.ABS).setParameterLength(1),
  Nf = iu(z, z.SIGN).setParameterLength(1),
  Pf = iu(z, z.LENGTH).setParameterLength(1),
  Ff = iu(z, z.NEGATE).setParameterLength(1),
  If = iu(z, z.ONE_MINUS).setParameterLength(1),
  Lf = iu(z, z.DFDX).setParameterLength(1),
  Rf = iu(z, z.DFDY).setParameterLength(1),
  zf = iu(z, z.ROUND).setParameterLength(1),
  Bf = iu(z, z.RECIPROCAL).setParameterLength(1),
  Vf = iu(z, z.TRUNC).setParameterLength(1),
  Hf = iu(z, z.FWIDTH).setParameterLength(1),
  Uf = iu(z, z.TRANSPOSE).setParameterLength(1),
  Wf = iu(z, z.DETERMINANT).setParameterLength(1),
  Gf = iu(z, z.INVERSE).setParameterLength(1),
  Kf = iu(z, z.MIN).setParameterLength(2, 1 / 0),
  qf = iu(z, z.MAX).setParameterLength(2, 1 / 0),
  Jf = iu(z, z.STEP).setParameterLength(2),
  Yf = iu(z, z.REFLECT).setParameterLength(2),
  Xf = iu(z, z.DISTANCE).setParameterLength(2),
  Zf = iu(z, z.DIFFERENCE).setParameterLength(2),
  Qf = iu(z, z.DOT).setParameterLength(2),
  $f = iu(z, z.CROSS).setParameterLength(2),
  ep = iu(z, z.POW).setParameterLength(2),
  tp = (e) => Ad(e, e),
  np = (e) => Ad(e, e, e),
  rp = (e) => Ad(e, e, e, e),
  ip = iu(z, z.TRANSFORM_DIRECTION).setParameterLength(2),
  ap = (e, t) => vf(Ad(t, Su(R(e), 0)).xyz),
  op = (e, t) => vf(Su(R(e), 0).mul(t).xyz),
  sp = (e) => Ad(Nf(e), ep(Mf(e), 1 / 3)),
  cp = (e) => Qf(e, e),
  lp = iu(z, z.MIX).setParameterLength(3),
  up = (e, t = 0, n = 1) => new z(z.CLAMP, Ql(e), Ql(t), Ql(n)),
  dp = (e) => up(e),
  fp = iu(z, z.REFRACT).setParameterLength(3),
  pp = iu(z, z.SMOOTHSTEP).setParameterLength(3),
  mp = iu(z, z.FACEFORWARD).setParameterLength(3),
  hp = P(([e]) => yf(bf(Md(Qf(e.xy, hu(12.9898, 78.233)), tf)).mul(43758.5453))),
  gp = (e, t, n) => lp(t, n, e),
  _p = (e, t, n) => pp(t, n, e),
  vp = (e, t) => Jf(t, e),
  yp = mp,
  bp = hf;
(bl(`all`, of),
  bl(`any`, sf),
  bl(`radians`, cf),
  bl(`degrees`, lf),
  bl(`exp`, uf),
  bl(`exp2`, df),
  bl(`log`, ff),
  bl(`log2`, pf),
  bl(`sqrt`, mf),
  bl(`inverseSqrt`, hf),
  bl(`floor`, gf),
  bl(`ceil`, _f),
  bl(`normalize`, vf),
  bl(`fract`, yf),
  bl(`sin`, bf),
  bl(`sinh`, xf),
  bl(`cos`, Sf),
  bl(`cosh`, Cf),
  bl(`tan`, wf),
  bl(`tanh`, Tf),
  bl(`asin`, Ef),
  bl(`asinh`, Df),
  bl(`acos`, Of),
  bl(`acosh`, kf),
  bl(`atan`, Af),
  bl(`atanh`, jf),
  bl(`abs`, Mf),
  bl(`sign`, Nf),
  bl(`length`, Pf),
  bl(`lengthSq`, cp),
  bl(`negate`, Ff),
  bl(`oneMinus`, If),
  bl(`dFdx`, Lf),
  bl(`dFdy`, Rf),
  bl(`round`, zf),
  bl(`reciprocal`, Bf),
  bl(`trunc`, Vf),
  bl(`fwidth`, Hf),
  bl(`min`, Kf),
  bl(`max`, qf),
  bl(`step`, vp),
  bl(`reflect`, Yf),
  bl(`distance`, Xf),
  bl(`dot`, Qf),
  bl(`cross`, $f),
  bl(`pow`, ep),
  bl(`pow2`, tp),
  bl(`pow3`, np),
  bl(`pow4`, rp),
  bl(`transformDirection`, ip),
  bl(`transformNormalByViewMatrix`, ap),
  bl(`transformNormalByInverseViewMatrix`, op),
  bl(`mix`, gp),
  bl(`clamp`, up),
  bl(`refract`, fp),
  bl(`smoothstep`, _p),
  bl(`faceForward`, mp),
  bl(`difference`, Zf),
  bl(`saturate`, dp),
  bl(`cbrt`, sp),
  bl(`transpose`, Uf),
  bl(`determinant`, Wf),
  bl(`inverse`, Gf),
  bl(`rand`, hp));
var xp = nu(
  class extends al {
    static get type() {
      return `ConditionalNode`;
    }
    constructor(e, t, n = null) {
      (super(), (this.condNode = e), (this.ifNode = t), (this.elseNode = n));
    }
    generateNodeType(e) {
      let { ifNode: t, elseNode: n } = e.getNodeProperties(this);
      if (t === void 0) return (e.flowBuildStage(this, `setup`), this.getNodeType(e));
      let r = t.getNodeType(e);
      if (n !== null) {
        let t = n.getNodeType(e);
        if (e.getTypeLength(t) > e.getTypeLength(r)) return t;
      }
      return r;
    }
    setup(e) {
      let t = this.condNode,
        n = this.ifNode.isolate(),
        r = this.elseNode ? this.elseNode.isolate() : null,
        i = e.context.nodeBlock;
      ((e.getDataFromNode(n).parentNodeBlock = i), r !== null && (e.getDataFromNode(r).parentNodeBlock = i));
      let a = e.context.uniformFlow,
        o = e.getNodeProperties(this);
      ((o.condNode = t),
        (o.ifNode = a ? n : n.context({ nodeBlock: n })),
        (o.elseNode = r ? (a ? r : r.context({ nodeBlock: r })) : null));
    }
    generate(e, t) {
      let n = this.getNodeType(e),
        r = e.getDataFromNode(this);
      if (r.nodeProperty !== void 0) return r.nodeProperty;
      let { condNode: i, ifNode: a, elseNode: o } = e.getNodeProperties(this),
        s = e.currentFunctionNode,
        c = t !== `void`,
        l = c ? Nu(n).build(e) : ``;
      r.nodeProperty = l;
      let u = i.build(e, `bool`);
      if (e.context.uniformFlow && o !== null) {
        let r = a.build(e, n),
          i = o.build(e, n),
          s = e.getTernary(u, r, i);
        return e.format(s, n, t);
      }
      e.addFlowCode(`\n${e.tab}if ( ${u} ) {\n\n`).addFlowTab();
      let d = a.build(e, n);
      if (
        (d &&
          (c
            ? (d = l + ` = ` + d + `;`)
            : ((d = `return ` + d + `;`),
              s === null &&
                (Et(
                  `TSL: Return statement used in an inline 'Fn()'. Define a layout struct to allow return values.`,
                  this.stackTrace,
                ),
                (d = `// ` + d)))),
        e.removeFlowTab().addFlowCode(
          e.tab +
            `	` +
            d +
            `

` +
            e.tab +
            `}`,
        ),
        o !== null)
      ) {
        e.addFlowCode(
          ` else {

`,
        ).addFlowTab();
        let t = o.build(e, n);
        (t &&
          (c
            ? (t = l + ` = ` + t + `;`)
            : ((t = `return ` + t + `;`),
              s === null &&
                (Et(
                  `TSL: Return statement used in an inline 'Fn()'. Define a layout struct to allow return values.`,
                  this.stackTrace,
                ),
                (t = `// ` + t)))),
          e.removeFlowTab().addFlowCode(
            e.tab +
              `	` +
              t +
              `

` +
              e.tab +
              `}

`,
          ));
      } else
        e.addFlowCode(`

`);
      return e.format(l, n, t);
    }
  },
).setParameterLength(2, 3);
bl(`select`, xp);
var Sp = class extends al {
    static get type() {
      return `ContextNode`;
    }
    constructor(e = null, t = {}) {
      (super(), (this.isContextNode = !0), (this.node = e), (this.value = t));
    }
    getScope() {
      return this.node.getScope();
    }
    generateNodeType(e) {
      return this.node.getNodeType(e);
    }
    getFlowContextData() {
      let e = [];
      return (
        this.traverse((t) => {
          t.isContextNode === !0 && e.push(t.value);
        }),
        Object.assign({}, ...e)
      );
    }
    getMemberType(e, t) {
      return this.node.getMemberType(e, t);
    }
    analyze(e) {
      if (e.increaseUsage(this) === 1) {
        let t = e.addContext(this.value);
        (this.node.build(e, this), e.setContext(t));
      }
    }
    setup(e) {
      let t = e.addContext(this.value),
        n = this.node.build(e);
      return (e.setContext(t), n);
    }
    generate(e, t) {
      let n = e.addContext(this.value),
        r = this.node.build(e, t);
      return (e.setContext(n), r);
    }
  },
  Cp = (e = null, t = {}) => {
    let n = e;
    return ((n === null || n.isNode !== !0) && ((t = n || t), (n = null)), new Sp(n, t));
  },
  wp = (e) => Cp(e, { uniformFlow: !0 }),
  Tp = (e, t) => Cp(e, { nodeName: t });
function Ep(e, t, n = null) {
  return Cp(n, { getShadow: ({ light: n, shadowColorNode: r }) => (t === n ? r.mul(e) : r) });
}
function Dp(e, t = null) {
  return Cp(t, { getAO: (t, { material: n }) => (n.transparent === !0 ? t : t === null ? e : t.mul(e)) });
}
function Op(e, t, n = null) {
  let r = e.max(0.001);
  return Cp(n, {
    getAO: (e, { material: t }) => (t.transparent === !0 ? e : e === null ? r : e.mul(r)),
    getGI: (e, { material: n }) => {
      if (n.transparent === !0) return e;
      let i = t.div(r);
      return e === null ? i : e.add(i);
    },
  });
}
function kp(e, t) {
  return (Et(`TSL: "label()" has been deprecated. Use "setName()" instead.`), Tp(e, t));
}
(bl(`context`, Cp),
  bl(`label`, kp),
  bl(`uniformFlow`, wp),
  bl(`setName`, Tp),
  bl(`builtinShadowContext`, (e, t, n) => Ep(t, n, e)),
  bl(`builtinAOContext`, (e, t) => Dp(t, e)),
  bl(`builtinGIContext`, (e, t, n) => Op(t, n, e)));
var Ap = class extends al {
    static get type() {
      return `VarNode`;
    }
    constructor(e, t = null, n = !1) {
      (super(),
        (this.node = e),
        (this.name = t),
        (this.global = !0),
        (this.isVarNode = !0),
        (this.readOnly = n),
        (this.parents = !0),
        (this.intent = !1));
    }
    setIntent(e) {
      return ((this.intent = e), this);
    }
    isIntent(e) {
      return e.getDataFromNode(this).forceDeclaration !== !0 && this.intent;
    }
    getIntent() {
      return this.intent;
    }
    getMemberType(e, t) {
      return this.node.getMemberType(e, t);
    }
    getElementType(e) {
      return this.node.getElementType(e);
    }
    generateNodeType(e) {
      return this.node.getNodeType(e);
    }
    getArrayCount(e) {
      return this.node.getArrayCount(e);
    }
    isAssign(e) {
      return e.getDataFromNode(this).assign;
    }
    build(...e) {
      let t = e[0],
        n = this.getShared(t);
      if (this !== n) return n.build(...e);
      if (
        this._hasStack(t) === !1 &&
        t.buildStage === `setup` &&
        (t.context.nodeLoop || t.context.nodeBlock)
      ) {
        let e = !1;
        if (
          this.node.isShaderCallNodeInternal &&
          this.node.shaderNode.getLayout() === null &&
          t.fnCall &&
          t.fnCall.shaderNode &&
          t.getDataFromNode(this.node.shaderNode).hasLoop
        ) {
          let n = t.getDataFromNode(this);
          ((n.forceDeclaration = !0), (e = !0));
        }
        let n = t.getBaseStack();
        e ? n.addToStackBefore(this) : n.addToStack(this);
      }
      return this.isIntent(t) && this.isAssign(t) !== !0 ? this.node.build(...e) : super.build(...e);
    }
    generate(e) {
      let { node: t, name: n, readOnly: r } = this,
        { renderer: i } = e,
        a = i.backend.isWebGPUBackend === !0,
        o = !1,
        s = !1;
      r && ((o = e.isDeterministic(t)), (s = a ? r : o));
      let c = this.getNodeType(e);
      if (c == `void`)
        return (
          this.isIntent(e) !== !0 && Dt(`TSL: ".toVar()" can not be used with void type.`, this.stackTrace),
          t.build(e)
        );
      let l = e.getVectorType(c),
        u = t.build(e, l),
        d = e.getVarFromNode(this, n, l, void 0, s),
        f = e.getPropertyName(d),
        p = f;
      if (s) {
        if (a) p = o ? `const ${f}` : `let ${f}`;
        else {
          let n = t.getArrayCount(e);
          p = `const ${e.getVar(d.type, f, n)}`;
        }
      }
      return (e.addLineFlowCode(`${p} = ${u}`, this), f);
    }
    _hasStack(e) {
      return e.getDataFromNode(this).stack !== void 0;
    }
  },
  jp = nu(Ap),
  Mp = (e, t = null) => jp(e, t).toStack(),
  Np = (e, t = null) => jp(e, t, !0).toStack(),
  Pp = (e) => jp(e).setIntent(!0).toStack();
(bl(`toVar`, Mp), bl(`toConst`, Np), bl(`toVarIntent`, Pp));
var Fp = class extends al {
    static get type() {
      return `SubBuild`;
    }
    constructor(e, t, n = null) {
      (super(n), (this.node = e), (this.name = t), (this.isSubBuildNode = !0));
    }
    generateNodeType(e) {
      if (this.nodeType !== null) return this.nodeType;
      e.addSubBuild(this.name);
      let t = this.node.getNodeType(e);
      return (e.removeSubBuild(), t);
    }
    build(e, ...t) {
      e.addSubBuild(this.name);
      let n = this.node.build(e, ...t);
      return (e.removeSubBuild(), n);
    }
  },
  Ip = (e, t, n = null) => new Fp(Ql(e), t, n),
  Lp = nu(
    class extends al {
      static get type() {
        return `VaryingNode`;
      }
      constructor(e, t = null) {
        (super(),
          (this.node = Ip(e, `VERTEX`)),
          (this.name = t),
          (this.isVaryingNode = !0),
          (this.interpolationType = null),
          (this.interpolationSampling = null),
          (this.global = !0));
      }
      setInterpolation(e, t = null) {
        return ((this.interpolationType = e), (this.interpolationSampling = t), this);
      }
      getHash(e) {
        return this.name || super.getHash(e);
      }
      generateNodeType(e) {
        return this.node.getNodeType(e);
      }
      setupVarying(e) {
        let t = e.getNodeProperties(this),
          n = t.varying;
        if (n === void 0) {
          let r = this.name,
            i = this.getNodeType(e),
            a = this.interpolationType,
            o = this.interpolationSampling;
          ((t.varying = n = e.getVaryingFromNode(this, r, i, a, o)), (t.node = Ip(this.node, `VERTEX`)));
        }
        return (n.needsInterpolation || (n.needsInterpolation = e.shaderStage === `fragment`), n);
      }
      setup(e) {
        (this.setupVarying(e), e.flowNodeFromShaderStage(Yc.VERTEX, this.node));
      }
      analyze(e) {
        (this.setupVarying(e), e.flowNodeFromShaderStage(Yc.VERTEX, this.node));
      }
      generate(e) {
        let t = e.getSubBuildProperty(`property`, e.currentStack),
          n = e.getNodeProperties(this),
          r = this.setupVarying(e);
        if (n[t] === void 0) {
          let i = this.getNodeType(e),
            a = e.getPropertyName(r, Yc.VERTEX);
          if (e.shaderStage === Yc.VERTEX) {
            let t = n.node.build(e, i);
            e.addLineFlowCode(`${a} = ${t}`, this);
          } else e.flowNodeFromShaderStage(Yc.VERTEX, n.node, i, a);
          n[t] = a;
        }
        return e.getPropertyName(r);
      }
    },
  ).setParameterLength(1, 2),
  Rp = (e) => Lp(e);
(bl(`toVarying`, Lp), bl(`toVertexStage`, Rp));
var zp = P(([e]) =>
    lp(e.mul(0.9478672986).add(0.0521327014).pow(2.4), e.mul(0.0773993808), e.lessThanEqual(0.04045)),
  ).setLayout({ name: `sRGBTransferEOTF`, type: `vec3`, inputs: [{ name: `color`, type: `vec3` }] }),
  Bp = P(([e]) =>
    lp(e.pow(0.41666).mul(1.055).sub(0.055), e.mul(12.92), e.lessThanEqual(0.0031308)),
  ).setLayout({ name: `sRGBTransferOETF`, type: `vec3`, inputs: [{ name: `color`, type: `vec3` }] }),
  Vp = `WorkingColorSpace`,
  Hp = `OutputColorSpace`,
  Up = class extends cl {
    static get type() {
      return `ColorSpaceNode`;
    }
    constructor(e, t, n) {
      (super(`vec4`), (this.colorNode = e), (this.source = t), (this.target = n));
    }
    resolveColorSpace(e, t) {
      return t === Vp
        ? hn.workingColorSpace
        : t === Hp
          ? e.context.outputColorSpace || e.renderer.outputColorSpace
          : t;
    }
    setup(e) {
      let { colorNode: t } = this,
        n = this.resolveColorSpace(e, this.source),
        r = this.resolveColorSpace(e, this.target),
        i = t;
      return hn.enabled === !1 || n === r || !n || !r
        ? i
        : (hn.getTransfer(n) === `srgb` && (i = Su(zp(i.rgb), i.a)),
          hn.getPrimaries(n) !== hn.getPrimaries(r) &&
            (i = Su(Du(hn._getMatrix(new un(), n, r)).mul(i.rgb), i.a)),
          hn.getTransfer(r) === `srgb` && (i = Su(Bp(i.rgb), i.a)),
          i);
    }
  },
  Wp = (e, t) => new Up(Ql(e), Vp, t),
  Gp = (e, t) => new Up(Ql(e), t, Vp),
  Kp = (e, t, n) => new Up(Ql(e), t, n);
(bl(`workingToColorSpace`, Wp), bl(`colorSpaceToWorking`, Gp));
var qp = class extends ol {
    static get type() {
      return `ReferenceElementNode`;
    }
    constructor(e, t) {
      (super(e, t), (this.referenceNode = e), (this.isReferenceElementNode = !0));
    }
    generateNodeType() {
      return this.referenceNode.uniformType;
    }
    generate(e) {
      let t = super.generate(e),
        n = this.referenceNode.getNodeType(e),
        r = this.getNodeType(e);
      return e.format(t, n, r);
    }
  },
  Jp = class extends al {
    static get type() {
      return `ReferenceBaseNode`;
    }
    constructor(e, t, n = null, r = null) {
      (super(),
        (this.property = e),
        (this.uniformType = t),
        (this.object = n),
        (this.count = r),
        (this.properties = e.split(`.`)),
        (this.reference = n),
        (this.node = null),
        (this.group = null),
        (this.updateType = Xc.OBJECT));
    }
    setGroup(e) {
      return ((this.group = e), this);
    }
    element(e) {
      return new qp(this, Ql(e));
    }
    setNodeType(e) {
      let t = bd(null, e);
      (this.group !== null && t.setGroup(this.group), (this.node = t));
    }
    generateNodeType(e) {
      return (this.node === null && (this.updateReference(e), this.updateValue()), this.node.getNodeType(e));
    }
    getValueFromReference(e = this.reference) {
      let { properties: t } = this,
        n = e[t[0]];
      for (let e = 1; e < t.length; e++) n = n[t[e]];
      return n;
    }
    updateReference(e) {
      return ((this.reference = this.object === null ? e.object : this.object), this.reference);
    }
    setup() {
      return (this.updateValue(), this.node);
    }
    update() {
      this.updateValue();
    }
    updateValue() {
      this.node === null && this.setNodeType(this.uniformType);
      let e = this.getValueFromReference();
      Array.isArray(e) ? (this.node.array = e) : (this.node.value = e);
    }
  },
  Yp = (e, t, n) => new Jp(e, t, n),
  Xp = class extends Jp {
    static get type() {
      return `RendererReferenceNode`;
    }
    constructor(e, t, n = null) {
      (super(e, t, n), (this.renderer = n), this.setGroup(_d));
    }
    updateReference(e) {
      return ((this.reference = this.renderer === null ? e.renderer : this.renderer), this.reference);
    }
  },
  Zp = (e, t, n = null) => new Xp(e, t, n),
  Qp = class extends cl {
    static get type() {
      return `ToneMappingNode`;
    }
    constructor(e, t = em, n = null) {
      (super(`vec3`), (this._toneMapping = e), (this.exposureNode = t), (this.colorNode = n));
    }
    customCacheKey() {
      return Pc(this._toneMapping);
    }
    setToneMapping(e) {
      return ((this._toneMapping = e), this);
    }
    getToneMapping() {
      return this._toneMapping;
    }
    setup(e) {
      let t = this.colorNode || e.context.color,
        n = this._toneMapping;
      if (n === 0) return t;
      let r = null,
        i = e.renderer.library.getToneMappingFunction(n);
      return (
        i === null
          ? (Dt(`ToneMappingNode: Unsupported Tone Mapping configuration.`, n), (r = t))
          : (r = Su(i(t.rgb, this.exposureNode), t.a)),
        r
      );
    }
  },
  $p = (e, t, n) => new Qp(e, Ql(t), Ql(n)),
  em = Zp(`toneMappingExposure`, `float`);
bl(`toneMapping`, (e, t, n) => $p(t, n, e));
var tm = new WeakMap();
