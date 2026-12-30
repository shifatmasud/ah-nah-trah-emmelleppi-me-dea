// bytes 494638-513042 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function nw(e, t) {
  for (let n = 0; n < e.length; n++) if (e[n].name === t) return n;
  return -1;
}
var rw = nu(
    class extends ZC {
      static get type() {
        return `MRTNode`;
      }
      constructor(e) {
        (super(),
          (this.outputNodes = e),
          (this.blendModes = { output: tw }),
          (this.clearColors = {}),
          (this.isMRTNode = !0));
      }
      setBlendMode(e, t) {
        return ((this.blendModes[e] = t), this);
      }
      getBlendMode(e) {
        return this.blendModes[e] || ew;
      }
      setClearColor(e, t, n = 1) {
        let r = this.clearColors[e] || (this.clearColors[e] = new BC());
        return (r.set(t), (r.a = n), this);
      }
      getClearColor(e) {
        return this.clearColors[e] || null;
      }
      has(e) {
        return this.outputNodes[e] !== void 0;
      }
      get(e) {
        return this.outputNodes[e];
      }
      merge(e) {
        let t = { ...this.outputNodes, ...e.outputNodes },
          n = { ...this.blendModes, ...e.blendModes },
          r = { ...this.clearColors, ...e.clearColors },
          i = rw(t);
        return ((i.blendModes = n), (i.clearColors = r), i);
      }
      setup(e) {
        let t = this.outputNodes,
          n = e.renderer.getRenderTarget(),
          r = [],
          i = n.textures;
        for (let n in t) {
          let a = nw(i, n);
          if (a === -1) continue;
          let o = e.getOutputType(a);
          r[a] = t[n].convert(o);
        }
        return ((this.members = r), super.setup(e));
      }
    },
  ),
  iw = class extends cl {
    static get type() {
      return `BitcastNode`;
    }
    constructor(e, t, n = null) {
      (super(),
        (this.valueNode = e),
        (this.conversionType = t),
        (this.inputType = n),
        (this.isBitcastNode = !0));
    }
    generateNodeType(e) {
      if (this.inputType !== null) {
        let t = this.valueNode.getNodeType(e),
          n = e.getTypeLength(t);
        return e.getTypeFromLength(n, this.conversionType);
      }
      return this.conversionType;
    }
    generate(e) {
      let t = this.getNodeType(e),
        n = ``;
      if (this.inputType !== null) {
        let t = this.valueNode.getNodeType(e);
        n = e.getTypeLength(t) === 1 ? this.inputType : e.changeComponentType(t, this.inputType);
      } else n = this.valueNode.getNodeType(e);
      return `${e.getBitcastMethod(t, n)}( ${this.valueNode.build(e, n)} )`;
    }
  },
  aw = iu(iw).setParameterLength(2),
  ow = (e) => new iw(e, `int`, `float`),
  sw = (e) => new iw(e, `uint`, `float`),
  cw = (e) => new iw(e, `float`, `int`),
  lw = (e) => new iw(e, `float`, `uint`),
  uw = {},
  dw = class e extends z {
    static get type() {
      return `BitcountNode`;
    }
    constructor(e, t) {
      (super(e, t), (this.isBitcountNode = !0));
    }
    _resolveElementType(e, t, n) {
      n === `int` ? t.assign(aw(e, `uint`)) : t.assign(e);
    }
    _returnDataNode(e) {
      switch (e) {
        case `uint`:
          return L;
        case `int`:
          return I;
        case `uvec2`:
          return _u;
        case `uvec3`:
          return bu;
        case `uvec4`:
          return wu;
        case `ivec2`:
          return gu;
        case `ivec3`:
          return yu;
        case `ivec4`:
          return Cu;
      }
    }
    _createTrailingZerosBaseLayout(e, t) {
      let n = this._returnDataNode(t);
      return P(([e]) => {
        uu(e.equal(L(0)), () => L(32));
        let r = L(0);
        this._resolveElementType(e, r, t);
        let i = sw(F(r.bitAnd(Ff(r))))
          .shiftRight(23)
          .sub(127);
        return n(i);
      }).setLayout({ name: e, type: t, inputs: [{ name: `value`, type: t }] });
    }
    _createLeadingZerosBaseLayout(e, t) {
      let n = this._returnDataNode(t);
      return P(([e]) => {
        uu(e.equal(L(0)), () => L(32));
        let r = L(0),
          i = L(0);
        return (
          this._resolveElementType(e, r, t),
          uu(r.shiftRight(16).equal(0), () => {
            (i.addAssign(16), r.shiftLeftAssign(16));
          }),
          uu(r.shiftRight(24).equal(0), () => {
            (i.addAssign(8), r.shiftLeftAssign(8));
          }),
          uu(r.shiftRight(28).equal(0), () => {
            (i.addAssign(4), r.shiftLeftAssign(4));
          }),
          uu(r.shiftRight(30).equal(0), () => {
            (i.addAssign(2), r.shiftLeftAssign(2));
          }),
          uu(r.shiftRight(31).equal(0), () => {
            i.addAssign(1);
          }),
          n(i)
        );
      }).setLayout({ name: e, type: t, inputs: [{ name: `value`, type: t }] });
    }
    _createOneBitsBaseLayout(e, t) {
      let n = this._returnDataNode(t);
      return P(([e]) => {
        let r = L(0);
        (this._resolveElementType(e, r, t),
          r.assign(r.sub(r.shiftRight(L(1)).bitAnd(L(1431655765)))),
          r.assign(r.bitAnd(L(858993459)).add(r.shiftRight(L(2)).bitAnd(L(858993459)))));
        let i = r
          .add(r.shiftRight(L(4)))
          .bitAnd(L(252645135))
          .mul(L(16843009))
          .shiftRight(L(24));
        return n(i);
      }).setLayout({ name: e, type: t, inputs: [{ name: `value`, type: t }] });
    }
    _createMainLayout(e, t, n, r) {
      let i = this._returnDataNode(t);
      return P(([e]) => {
        if (n === 1) return i(r(e));
        {
          let t = i(0),
            a = [`x`, `y`, `z`, `w`];
          for (let i = 0; i < n; i++) {
            let n = a[i];
            t[n].assign(r(e[n]));
          }
          return t;
        }
      }).setLayout({ name: e, type: t, inputs: [{ name: `value`, type: t }] });
    }
    setup(t) {
      let { method: n, aNode: r } = this,
        { renderer: i } = t;
      if (i.backend.isWebGPUBackend) return super.setup(t);
      let a = this.getInputType(t),
        o = t.getElementType(a),
        s = t.getTypeLength(a),
        c = `${n}_base_${o}`,
        l = `${n}_${a}`,
        u = uw[c];
      if (u === void 0) {
        switch (n) {
          case e.COUNT_LEADING_ZEROS:
            u = this._createLeadingZerosBaseLayout(c, o);
            break;
          case e.COUNT_TRAILING_ZEROS:
            u = this._createTrailingZerosBaseLayout(c, o);
            break;
          case e.COUNT_ONE_BITS:
            u = this._createOneBitsBaseLayout(c, o);
        }
        uw[c] = u;
      }
      let d = uw[l];
      return (d === void 0 && ((d = this._createMainLayout(l, a, s, u)), (uw[l] = d)), P(() => d(r))());
    }
    static get COUNT_TRAILING_ZEROS() {
      return `countTrailingZeros`;
    }
    static get COUNT_LEADING_ZEROS() {
      return `countLeadingZeros`;
    }
    static get COUNT_ONE_BITS() {
      return `countOneBits`;
    }
  },
  fw = iu(dw, dw.COUNT_TRAILING_ZEROS).setParameterLength(1),
  pw = iu(dw, dw.COUNT_LEADING_ZEROS).setParameterLength(1),
  mw = iu(dw, dw.COUNT_ONE_BITS).setParameterLength(1),
  hw = P(([e]) => {
    let t = e.toUint().mul(747796405).add(2891336453),
      n = t.shiftRight(t.shiftRight(28).add(4)).bitXor(t).mul(277803737);
    return n
      .shiftRight(22)
      .bitXor(n)
      .toFloat()
      .mul(1 / 2 ** 32);
  }),
  gw = (e, t) => ep(Ad(4, e.mul(kd(1, e))), t),
  _w = (e, t) => xp(e.lessThan(0.5), ep(Ad(2, e), t).mul(0.5), kd(1, ep(Ad(2, kd(1, e)), t).mul(0.5))),
  vw = (e, t, n) => ep(jd(ep(e, t), Od(ep(e, t), ep(kd(1, e), n))), jd(1, t)),
  yw = (e, t) => {
    let n = Mf(tf.mul(t.mul(e).sub(1)))
      .max(1e-6)
      .toConst();
    return bf(n).div(n);
  },
  bw = class extends cl {
    static get type() {
      return `PackFloatNode`;
    }
    constructor(e, t) {
      (super(),
        (this.vectorNode = t),
        (this.encoding = e),
        (this.layout = `2x16`),
        (this.isPackFloatNode = !0));
    }
    generateNodeType() {
      return `uint`;
    }
    generate(e) {
      let t = this.vectorNode.getNodeType(e);
      return `${e.getFloatPackingMethod(this.encoding, this.layout)}(${this.vectorNode.build(e, t)})`;
    }
  },
  xw = iu(bw, `snorm`).setParameterLength(1),
  Sw = iu(bw, `unorm`).setParameterLength(1),
  Cw = iu(bw, `float16`).setParameterLength(1),
  ww = iu(bw, `snorm`, null, { layout: `4x8` }).setParameterLength(1),
  Tw = iu(bw, `unorm`, null, { layout: `4x8` }).setParameterLength(1),
  Ew = class e extends cl {
    static get type() {
      return `Packed4x8IntegerNode`;
    }
    constructor(e, t, n = null) {
      (super(), (this.method = e), (this.aNode = t), (this.bNode = n), (this.isPacked4x8IntegerNode = !0));
    }
    getInputType() {
      let t = this.method;
      return t === e.PACK4X_I8 || t === e.PACK4X_I8_CLAMP
        ? `ivec4`
        : t === e.PACK4X_U8 || t === e.PACK4X_U8_CLAMP
          ? `uvec4`
          : `uint`;
    }
    generateNodeType() {
      let t = this.method;
      return t === e.DOT4_I8_PACKED
        ? `int`
        : t === e.UNPACK4X_I8
          ? `ivec4`
          : t === e.UNPACK4X_U8
            ? `uvec4`
            : `uint`;
    }
    _getEmulatedFn() {
      switch (this.method) {
        case e.DOT4_U8_PACKED:
          return Pw;
        case e.DOT4_I8_PACKED:
          return Fw;
        case e.PACK4X_I8:
          return Ow;
        case e.PACK4X_U8:
          return Dw;
        case e.PACK4X_I8_CLAMP:
          return Aw;
        case e.PACK4X_U8_CLAMP:
          return kw;
        case e.UNPACK4X_I8:
          return Nw;
        case e.UNPACK4X_U8:
          return jw;
      }
    }
    setup(e) {
      if (
        e.renderer.backend.isWebGPUBackend === !0 &&
        typeof navigator < `u` &&
        navigator.gpu !== void 0 &&
        navigator.gpu.wgslLanguageFeatures !== void 0 &&
        navigator.gpu.wgslLanguageFeatures.has(`packed_4x8_integer_dot_product`)
      )
        return super.setup(e);
      let { aNode: t, bNode: n } = this,
        r = this._getEmulatedFn();
      return n === null ? r(t) : r(t, n);
    }
    generate(e, t) {
      if (e.getNodeProperties(this).outputNode) return super.generate(e, t);
      let n = this.getNodeType(e),
        r = this.getInputType(),
        i = [this.aNode.build(e, r)];
      return (
        this.bNode !== null && i.push(this.bNode.build(e, r)),
        e.format(`${this.method}( ${i.join(`, `)} )`, n, t)
      );
    }
    serialize(e) {
      (super.serialize(e), (e.method = this.method));
    }
    deserialize(e) {
      (super.deserialize(e), (this.method = e.method));
    }
    static get DOT4_U8_PACKED() {
      return `dot4U8Packed`;
    }
    static get DOT4_I8_PACKED() {
      return `dot4I8Packed`;
    }
    static get PACK4X_I8() {
      return `pack4xI8`;
    }
    static get PACK4X_U8() {
      return `pack4xU8`;
    }
    static get PACK4X_I8_CLAMP() {
      return `pack4xI8Clamp`;
    }
    static get PACK4X_U8_CLAMP() {
      return `pack4xU8Clamp`;
    }
    static get UNPACK4X_I8() {
      return `unpack4xI8`;
    }
    static get UNPACK4X_U8() {
      return `unpack4xU8`;
    }
  },
  Dw = P(([e]) => {
    let t = e.x.bitAnd(L(255)),
      n = e.y.bitAnd(L(255)),
      r = e.z.bitAnd(L(255)),
      i = e.w.bitAnd(L(255));
    return t
      .bitOr(n.shiftLeft(L(8)))
      .bitOr(r.shiftLeft(L(16)))
      .bitOr(i.shiftLeft(L(24)));
  }).setLayout({ name: `tsl_packed4x8_pack4xU8`, type: `uint`, inputs: [{ name: `v`, type: `uvec4` }] }),
  Ow = P(([e]) => Dw(wu(e))).setLayout({
    name: `tsl_packed4x8_pack4xI8`,
    type: `uint`,
    inputs: [{ name: `v`, type: `ivec4` }],
  }),
  kw = P(([e]) => Dw(up(e, wu(0), wu(255)))).setLayout({
    name: `tsl_packed4x8_pack4xU8Clamp`,
    type: `uint`,
    inputs: [{ name: `v`, type: `uvec4` }],
  }),
  Aw = P(([e]) => Ow(up(e, Cu(-128), Cu(127)))).setLayout({
    name: `tsl_packed4x8_pack4xI8Clamp`,
    type: `uint`,
    inputs: [{ name: `v`, type: `ivec4` }],
  }),
  jw = P(([e]) =>
    wu(
      e.bitAnd(L(255)),
      e.shiftRight(L(8)).bitAnd(L(255)),
      e.shiftRight(L(16)).bitAnd(L(255)),
      e.shiftRight(L(24)).bitAnd(L(255)),
    ),
  ).setLayout({ name: `tsl_packed4x8_unpack4xU8`, type: `uvec4`, inputs: [{ name: `v`, type: `uint` }] });
function Mw(e, t) {
  return I(e.shiftLeft(L(24 - t))).shiftRight(I(24));
}
var Nw = P(([e]) => Cu(Mw(e, 0), Mw(e, 8), Mw(e, 16), Mw(e, 24))).setLayout({
    name: `tsl_packed4x8_unpack4xI8`,
    type: `ivec4`,
    inputs: [{ name: `v`, type: `uint` }],
  }),
  Pw = P(([e, t]) => {
    let n = jw(e),
      r = jw(t);
    return n.x.mul(r.x).add(n.y.mul(r.y)).add(n.z.mul(r.z)).add(n.w.mul(r.w));
  }).setLayout({
    name: `tsl_packed4x8_dot4U8Packed`,
    type: `uint`,
    inputs: [
      { name: `a`, type: `uint` },
      { name: `b`, type: `uint` },
    ],
  }),
  Fw = P(([e, t]) => {
    let n = Nw(e),
      r = Nw(t);
    return n.x.mul(r.x).add(n.y.mul(r.y)).add(n.z.mul(r.z)).add(n.w.mul(r.w));
  }).setLayout({
    name: `tsl_packed4x8_dot4I8Packed`,
    type: `int`,
    inputs: [
      { name: `a`, type: `uint` },
      { name: `b`, type: `uint` },
    ],
  }),
  Iw = iu(Ew, Ew.DOT4_U8_PACKED).setParameterLength(2),
  Lw = iu(Ew, Ew.DOT4_I8_PACKED).setParameterLength(2),
  Rw = iu(Ew, Ew.PACK4X_I8).setParameterLength(1),
  zw = iu(Ew, Ew.PACK4X_U8).setParameterLength(1),
  Bw = iu(Ew, Ew.PACK4X_I8_CLAMP).setParameterLength(1),
  Vw = iu(Ew, Ew.PACK4X_U8_CLAMP).setParameterLength(1),
  Hw = iu(Ew, Ew.UNPACK4X_I8).setParameterLength(1),
  Uw = iu(Ew, Ew.UNPACK4X_U8).setParameterLength(1),
  Ww = class extends cl {
    static get type() {
      return `UnpackFloatNode`;
    }
    constructor(e, t) {
      (super(),
        (this.uintNode = t),
        (this.encoding = e),
        (this.layout = `2x16`),
        (this.isUnpackFloatNode = !0));
    }
    generateNodeType() {
      return this.layout === `4x8` ? `vec4` : `vec2`;
    }
    generate(e) {
      let t = this.uintNode.getNodeType(e);
      return `${e.getFloatUnpackingMethod(this.encoding, this.layout)}(${this.uintNode.build(e, t)})`;
    }
  },
  Gw = iu(Ww, `snorm`).setParameterLength(1),
  Kw = iu(Ww, `unorm`).setParameterLength(1),
  qw = iu(Ww, `float16`).setParameterLength(1),
  Jw = iu(Ww, `snorm`, null, { layout: `4x8` }).setParameterLength(1),
  Yw = iu(Ww, `unorm`, null, { layout: `4x8` }).setParameterLength(1),
  Xw = P(([e]) => e.fract().sub(0.5).abs()).setLayout({
    name: `tri`,
    type: `float`,
    inputs: [{ name: `x`, type: `float` }],
  }),
  Zw = P(([e]) =>
    R(Xw(e.z.add(Xw(e.y.mul(1)))), Xw(e.z.add(Xw(e.x.mul(1)))), Xw(e.y.add(Xw(e.x.mul(1))))),
  ).setLayout({ name: `tri3`, type: `vec3`, inputs: [{ name: `p`, type: `vec3` }] }),
  Qw = P(([e, t, n]) => {
    let r = R(e).toVar(),
      i = F(1.4).toVar(),
      a = F(0).toVar(),
      o = R(r).toVar();
    return (
      sy({ start: F(0), end: F(3), type: `float`, condition: `<=` }, () => {
        let e = R(Zw(o.mul(2))).toVar();
        (r.addAssign(e.add(n.mul(F(0.1).mul(t)))), o.mulAssign(1.8), i.mulAssign(1.5), r.mulAssign(1.2));
        let s = F(Xw(r.z.add(Xw(r.x.add(Xw(r.y)))))).toVar();
        (a.addAssign(s.div(i)), o.addAssign(0.14));
      }),
      a
    );
  }).setLayout({
    name: `triNoise3D`,
    type: `float`,
    inputs: [
      { name: `position`, type: `vec3` },
      { name: `speed`, type: `float` },
      { name: `time`, type: `float` },
    ],
  }),
  $w = nu(
    class extends al {
      static get type() {
        return `FunctionOverloadingNode`;
      }
      constructor(e = [], ...t) {
        (super(),
          (this.functionNodes = e),
          (this.parametersNodes = t),
          (this._candidateFn = null),
          (this.global = !0));
      }
      generateNodeType(e) {
        return this.getCandidateFn(e).shaderNode.layout.type;
      }
      getCandidateFn(e) {
        let t = this.parametersNodes,
          n = this._candidateFn;
        if (n === null) {
          let r = null,
            i = -1;
          for (let n of this.functionNodes) {
            let a = n.shaderNode.layout;
            if (a === null) throw Error(`THREE.FunctionOverloadingNode: FunctionNode must be a layout.`);
            let o = a.inputs;
            if (t.length === o.length) {
              let a = 0;
              for (let n = 0; n < t.length; n++) {
                let r = t[n],
                  i = o[n];
                r.getNodeType(e) === i.type && a++;
              }
              a > i && ((r = n), (i = a));
            }
          }
          this._candidateFn = n = r;
        }
        return n;
      }
      setup(e) {
        return this.getCandidateFn(e)(...this.parametersNodes);
      }
    },
  ),
  eT =
    (e) =>
    (...t) =>
      $w(e, ...t),
  tT = bd(0)
    .setGroup(_d)
    .onRenderUpdate((e) => e.time),
  nT = bd(0)
    .setGroup(_d)
    .onRenderUpdate((e) => e.deltaTime),
  rT = bd(0, `uint`)
    .setGroup(_d)
    .onRenderUpdate((e) => e.frameId),
  iT = (e = tT) =>
    e
      .add(0.75)
      .mul(Math.PI * 2)
      .sin()
      .mul(0.5)
      .add(0.5),
  aT = (e = tT) => e.fract().round(),
  oT = (e = tT) => e.add(0.5).fract().mul(2).sub(1).abs(),
  sT = (e = tT) => e.fract();
function cT(e, t = null) {
  return Cp(t, { getUV: typeof e == `function` ? e : () => e });
}
var lT = P(([e, t, n = hu(0.5)]) => KS(e.sub(n), t).add(n)),
  uT = P(([e, t, n = hu(0.5)]) => {
    let r = e.sub(n),
      i = r.dot(r),
      a = i.mul(i).mul(t);
    return e.add(r.mul(a));
  }),
  dT = P(({ position: e = null, horizontal: t = !0, vertical: n = !1, horizontalRotation: r = !1 }) => {
    let i;
    i = e === null ? pg.sub(Qh.mul(Su(ug, 0)).xyz) : Ql(e);
    let a = Qh.toVar();
    ((a[3][0] = i.x), (a[3][1] = i.y), (a[3][2] = i.z));
    let o = Ih.mul(a),
      s = Qh[0].length(),
      c = Qh[1].length(),
      l = Qh[2].length(),
      u,
      d,
      f;
    if (Yl(r)) {
      let e = a[3].xyz,
        t = zh.sub(e),
        n = R(t.x, 0, t.z).normalize(),
        r = R(n.z, 0, n.x.negate());
      ((u = Ih.mul(Su(r, 0)).xyz.mul(s)), (d = Ih[1].xyz.mul(c)), (f = Ih.mul(Su(n, 0)).xyz.mul(l)));
    } else (Yl(t) && (u = R(s, 0, 0)), Yl(n) && (d = R(0, c, 0)), (f = R(0, 0, 1)));
    return (
      u && ((o[0][0] = u.x), (o[0][1] = u.y), (o[0][2] = u.z)),
      d && ((o[1][0] = d.x), (o[1][1] = d.y), (o[1][2] = d.z)),
      f && ((o[2][0] = f.x), (o[2][1] = f.y), (o[2][2] = f.z)),
      Ph.mul(o).mul(ug)
    );
  }),
  fT = P(([e = null]) => {
    let t = zy();
    return zy(Dy(e)).sub(t).lessThan(0).select(uh, e);
  }),
  pT = P(([e, t = Vm(), n = F(0)]) => {
    let r = e.x,
      i = e.y,
      a = n.mod(r.mul(i)).floor(),
      o = a.mod(r),
      s = i.sub(a.add(1).div(r).ceil()),
      c = e.reciprocal(),
      l = hu(o, s);
    return t.add(l).mul(c);
  }),
  mT = P(([e, t = null, n = null, r = F(1), i = dg, a = Sg]) => {
    let o = a.abs().normalize();
    o = o.div(o.dot(R(1)));
    let s = i.yz.mul(r),
      c = i.zx.mul(r),
      l = i.xy.mul(r),
      u = e.value,
      d = t === null ? u : t.value,
      f = n === null ? u : n.value;
    return Od(Jm(u, s).mul(o.x), Jm(d, c).mul(o.y), Jm(f, l).mul(o.z));
  }),
  hT = (...e) => mT(...e),
  gT = new bi(),
  _T = new N(),
  vT = new N(),
  yT = new N(),
  bT = new An(),
  xT = new N(0, 0, -1),
  ST = new En(),
  CT = new N(),
  wT = new N(),
  TT = new En(),
  ET = new on(),
  DT = new Dn(),
  OT = uh.flipX();
DT.depthTexture = new Ka(1, 1);
var kT = !1,
  AT = class e extends Km {
    static get type() {
      return `ReflectorNode`;
    }
    constructor(e = {}) {
      (super(e.defaultTexture || DT.texture, OT),
        (this._reflectorBaseNode = e.reflector || new jT(this, e)),
        (this._depthNode = null),
        this.setUpdateMatrix(!1));
    }
    get reflector() {
      return this._reflectorBaseNode;
    }
    get target() {
      return this._reflectorBaseNode.target;
    }
    getDepthNode() {
      if (this._depthNode === null) {
        if (this._reflectorBaseNode.depth !== !0)
          throw Error(
            `THREE.ReflectorNode: Depth node can only be requested when the reflector is created with { depth: true }. `,
          );
        this._depthNode = new e({ defaultTexture: DT.depthTexture, reflector: this._reflectorBaseNode });
      }
      return this._depthNode;
    }
    setup(e) {
      return (e.object.isQuadMesh || this._reflectorBaseNode.build(e), super.setup(e));
    }
    clone() {
      let e = new this.constructor(this.reflectorNode);
      return (
        (e.uvNode = this.uvNode),
        (e.levelNode = this.levelNode),
        (e.biasNode = this.biasNode),
        (e.sampler = this.sampler),
        (e.depthNode = this.depthNode),
        (e.compareNode = this.compareNode),
        (e.gradNode = this.gradNode),
        (e.gatherNode = this.gatherNode),
        (e.offsetNode = this.offsetNode),
        (e._reflectorBaseNode = this._reflectorBaseNode),
        e
      );
    }
    dispose() {
      (super.dispose(), this._reflectorBaseNode.dispose());
    }
  },
  jT = class extends al {
    static get type() {
      return `ReflectorBaseNode`;
    }
    constructor(e, t = {}) {
      super();
      let {
        target: n = new rr(),
        resolutionScale: r = 1,
        generateMipmaps: i = !1,
        bounces: a = !0,
        depth: o = !1,
        samples: s = 0,
      } = t;
      ((this.textureNode = e),
        (this.target = n),
        (this.resolutionScale = r),
        t.resolution !== void 0 &&
          (Ot(`ReflectorNode: The "resolution" parameter has been renamed to "resolutionScale".`),
          (this.resolutionScale = t.resolution)),
        (this.generateMipmaps = i),
        (this.bounces = a),
        (this.depth = o),
        (this.samples = s),
        (this.updateBeforeType = a ? Xc.RENDER : Xc.FRAME),
        (this.virtualCameras = new WeakMap()),
        (this.renderTargets = new Map()),
        (this.forceUpdate = !1),
        (this.hasOutput = !1));
    }
    _updateResolution(e, t) {
      let n = this.resolutionScale;
      (t.getDrawingBufferSize(ET), e.setSize(Math.round(ET.width * n), Math.round(ET.height * n)));
    }
    setup(e) {
      return (this._updateResolution(DT, e.renderer), super.setup(e));
    }
    dispose() {
      super.dispose();
      for (let e of this.renderTargets.values()) e.dispose();
    }
    getVirtualCamera(e) {
      let t = this.virtualCameras.get(e);
      return (t === void 0 && ((t = e.clone()), this.virtualCameras.set(e, t)), t);
    }
    getRenderTarget(e) {
      let t = this.renderTargets.get(e);
      return (
        t === void 0 &&
          ((t = new Dn(1, 1, { type: C, samples: this.samples })),
          this.generateMipmaps === !0 && ((t.texture.minFilter = h), (t.texture.generateMipmaps = !0)),
          this.depth === !0 && (t.depthTexture = new Ka()),
          this.renderTargets.set(e, t)),
        t
      );
    }
    updateBefore(e) {
      if (this.bounces === !1 && kT) return !1;
      kT = !0;
      let { scene: t, camera: n, renderer: r, material: i } = e,
        { target: a } = this,
        o = this.getVirtualCamera(n),
        s = this.getRenderTarget(o);
      (r.getDrawingBufferSize(ET),
        this._updateResolution(s, r),
        vT.setFromMatrixPosition(a.matrixWorld),
        yT.setFromMatrixPosition(n.matrixWorld),
        bT.extractRotation(a.matrixWorld),
        _T.set(0, 0, 1),
        _T.applyMatrix4(bT),
        CT.subVectors(vT, yT));
      let c = CT.dot(_T) > 0,
        l = !1;
      if (c === !0 && this.forceUpdate === !1) {
        if (this.hasOutput === !1) {
          kT = !1;
          return;
        }
        l = !0;
      }
      (CT.reflect(_T).negate(),
        CT.add(vT),
        bT.extractRotation(n.matrixWorld),
        xT.set(0, 0, -1),
        xT.applyMatrix4(bT),
        xT.add(yT),
        wT.subVectors(vT, xT),
        wT.reflect(_T).negate(),
        wT.add(vT),
        (o.coordinateSystem = n.coordinateSystem),
        o.position.copy(CT),
        o.up.set(0, 1, 0),
        o.up.applyMatrix4(bT),
        o.up.reflect(_T),
        o.lookAt(wT),
        (o.near = n.near),
        (o.far = n.far),
        o.updateMatrixWorld(),
        o.projectionMatrix.copy(n.projectionMatrix),
        gT.setFromNormalAndCoplanarPoint(_T, vT),
        gT.applyMatrix4(o.matrixWorldInverse),
        ST.set(gT.normal.x, gT.normal.y, gT.normal.z, gT.constant));
      let u = o.projectionMatrix;
      ((TT.x = (Math.sign(ST.x) + u.elements[8]) / u.elements[0]),
        (TT.y = (Math.sign(ST.y) + u.elements[9]) / u.elements[5]),
        (TT.z = -1),
        (TT.w = (1 + u.elements[10]) / u.elements[14]),
        ST.multiplyScalar(1 / ST.dot(TT)),
        (u.elements[2] = ST.x),
        (u.elements[6] = ST.y),
        (u.elements[10] = r.coordinateSystem === 2001 ? ST.z - 0 : ST.z + 1 - 0),
        (u.elements[14] = ST.w),
        (this.textureNode.value = s.texture),
        this.depth === !0 && (this.textureNode.getDepthNode().value = s.depthTexture),
        (i.visible = !1));
      let d = r.getRenderTarget(),
        f = r.getMRT(),
        p = r.autoClear;
      (r.setMRT(null), r.setRenderTarget(s), (r.autoClear = !0));
      let m = t.name;
      ((t.name = (t.name || `Scene`) + ` [ Reflector ]`),
        l ? (r.clear(), (this.hasOutput = !1)) : (r.render(t, o), (this.hasOutput = !0)),
        (t.name = m),
        r.setMRT(f),
        r.setRenderTarget(d),
        (r.autoClear = p),
        (i.visible = !0),
        (kT = !1),
        (this.forceUpdate = !1));
    }
    get resolution() {
      return (
        Ot(`ReflectorNode: The "resolution" property has been renamed to "resolutionScale".`),
        this.resolutionScale
      );
    }
    set resolution(e) {
      (Ot(`ReflectorNode: The "resolution" property has been renamed to "resolutionScale".`),
        (this.resolutionScale = e));
    }
  },
  MT = (e) => new AT(e),
  NT = new Bs(-1, 1, 1, -1, 0, 1),
  PT = new (class extends pi {
    constructor(e = !1) {
      super();
      let t = e === !1 ? [0, -1, 0, 1, 2, 1] : [0, 2, 0, 0, 2, 0];
      (this.setAttribute(`position`, new ti([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)),
        this.setAttribute(`uv`, new ti(t, 2)));
    }
  })(),
  FT = Su(Sd([-1, -1, 3]).element(um), Sd([3, -1, -1]).element(um), 0, 1),
  IT = class extends Vi {
    constructor(e) {
      (super(PT, e), (this.camera = NT), (this.isQuadMesh = !0));
    }
    async renderAsync(e) {
      (Ot(
        `QuadMesh: "renderAsync()" has been deprecated. Use "render()" and "await renderer.init();" when creating the renderer.`,
      ),
        await e.init(),
        e.render(this, NT));
    }
    render(e) {
      let t = this.material.vertexNode;
      ((this.material.vertexNode = FT), e.render(this, NT), (this.material.vertexNode = t));
    }
  };
