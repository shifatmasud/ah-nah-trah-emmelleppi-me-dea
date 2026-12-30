// bytes 388656-405875 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
var Vy = class e extends al {
  static get type() {
    return `ClippingNode`;
  }
  constructor(t = e.DEFAULT) {
    (super(), (this.scope = t));
  }
  setup(t) {
    super.setup(t);
    let { intersectionPlanes: n, unionPlanes: r } = t.clippingContext;
    return (
      (this.hardwareClipping = t.hardwareClipping),
      this.scope === e.ALPHA_TO_COVERAGE
        ? this.setupAlphaToCoverage(n, r)
        : this.scope === e.HARDWARE
          ? this.setupHardwareClipping(r, t)
          : this.setupDefault(n, r)
    );
  }
  setupAlphaToCoverage(e, t) {
    return P(() => {
      let n = F().toVar(`distanceToPlane`),
        r = F().toVar(`distanceToGradient`),
        i = F(1).toVar(`clipOpacity`),
        a = t.length;
      if (this.hardwareClipping === !1 && a > 0) {
        let e = ih(t).setGroup(_d);
        sy(a, ({ i: t }) => {
          let a = e.element(t);
          (n.assign(hg.dot(a.xyz).negate().add(a.w)),
            r.assign(n.fwidth().div(2)),
            i.mulAssign(pp(r.negate(), r, n)));
        });
      }
      let o = e.length;
      if (o > 0) {
        let t = ih(e).setGroup(_d),
          a = F(1).toVar(`intersectionClipOpacity`);
        (sy(o, ({ i: e }) => {
          let i = t.element(e);
          (n.assign(hg.dot(i.xyz).negate().add(i.w)),
            r.assign(n.fwidth().div(2)),
            a.mulAssign(pp(r.negate(), r, n).oneMinus()));
        }),
          i.mulAssign(a.oneMinus()));
      }
      (Fu.a.mulAssign(i), Fu.a.equal(0).discard());
    })();
  }
  setupDefault(e, t) {
    return P(() => {
      let n = t.length;
      if (this.hardwareClipping === !1 && n > 0) {
        let e = ih(t).setGroup(_d);
        sy(n, ({ i: t }) => {
          let n = e.element(t);
          hg.dot(n.xyz).greaterThan(n.w).discard();
        });
      }
      let r = e.length;
      if (r > 0) {
        let t = ih(e).setGroup(_d),
          n = mu(!0).toVar(`clipped`);
        (sy(r, ({ i: e }) => {
          let r = t.element(e);
          n.assign(hg.dot(r.xyz).greaterThan(r.w).and(n));
        }),
          n.discard());
      }
    })();
  }
  setupHardwareClipping(e, t) {
    let n = e.length;
    return (
      t.enableHardwareClipping(n),
      P(() => {
        let r = ih(e).setGroup(_d),
          i = ah(t.getClipDistance());
        sy(n, ({ i: e }) => {
          let t = r.element(e),
            n = hg.dot(t.xyz).sub(t.w).negate();
          i.element(e).assign(n);
        });
      })()
    );
  }
};
((Vy.ALPHA_TO_COVERAGE = `alphaToCoverage`), (Vy.DEFAULT = `default`), (Vy.HARDWARE = `hardware`));
var Hy = () => new Vy(),
  Uy = () => new Vy(Vy.ALPHA_TO_COVERAGE),
  Wy = () => new Vy(Vy.HARDWARE),
  Gy = 0.05,
  Ky = P(([e]) => yf(Ad(1e4, bf(Ad(17, e.x).add(Ad(0.1, e.y)))).mul(Od(0.1, Mf(bf(Ad(13, e.y).add(e.x))))))),
  qy = P(([e]) => Ky(hu(Ky(e.xy), e.z))),
  Jy = P(([e]) => {
    let t = qf(Pf(Lf(e.xyz)), Pf(Rf(e.xyz))),
      n = F(1).div(F(Gy).mul(t)).toVar(`pixScale`),
      r = hu(df(gf(pf(n))), df(_f(pf(n)))),
      i = hu(qy(gf(r.x.mul(e.xyz))), qy(gf(r.y.mul(e.xyz)))),
      a = yf(pf(n)),
      o = Od(Ad(a.oneMinus(), i.x), Ad(a, i.y)),
      s = Kf(a, a.oneMinus()),
      c = R(
        o.mul(o).div(Ad(2, s).mul(kd(1, s))),
        o.sub(Ad(0.5, s)).div(kd(1, s)),
        kd(
          1,
          kd(1, o)
            .mul(kd(1, o))
            .div(Ad(2, s).mul(kd(1, s))),
        ),
      );
    return up(o.lessThan(s.oneMinus()).select(o.lessThan(s).select(c.x, c.y), c.z), 1e-6, 1);
  }).setLayout({
    name: `getAlphaHashThreshold`,
    type: `float`,
    inputs: [{ name: `position`, type: `vec3` }],
  }),
  Yy = class extends zm {
    static get type() {
      return `VertexColorNode`;
    }
    constructor(e) {
      (super(null, `vec4`), (this.isVertexColorNode = !0), (this.index = e));
    }
    getAttributeName() {
      let e = this.index;
      return `color` + (e > 0 ? e : ``);
    }
    generate(e) {
      let t = this.getAttributeName(e),
        n = e.hasGeometryAttribute(t),
        r;
      return ((r = n === !0 ? super.generate(e) : e.generateConst(this.nodeType, new En(1, 1, 1, 1))), r);
    }
    serialize(e) {
      (super.serialize(e), (e.index = this.index));
    }
    deserialize(e) {
      (super.deserialize(e), (this.index = e.index));
    }
  },
  Xy = (e = 0) => new Yy(e),
  Zy = class extends Si {
    static get type() {
      return `NodeMaterial`;
    }
    get type() {
      return this.constructor.type;
    }
    set type(e) {}
    constructor() {
      (super(),
        (this.isNodeMaterial = !0),
        (this.fog = !0),
        (this.lights = !1),
        (this.lightsNode = null),
        (this.envNode = null),
        (this.aoNode = null),
        (this.colorNode = null),
        (this.normalNode = null),
        (this.opacityNode = null),
        (this.backdropNode = null),
        (this.backdropAlphaNode = null),
        (this.alphaTestNode = null),
        (this.maskNode = null),
        (this.maskShadowNode = null),
        (this.positionNode = null),
        (this.geometryNode = null),
        (this.depthNode = null),
        (this.receivedShadowPositionNode = null),
        (this.castShadowPositionNode = null),
        (this.receivedShadowNode = null),
        (this.castShadowNode = null),
        (this.outputNode = null),
        (this.mrtNode = null),
        (this.fragmentNode = null),
        (this.vertexNode = null),
        (this.contextNode = null));
    }
    _getNodeChildren() {
      let e = [];
      for (let t of Object.getOwnPropertyNames(this)) {
        if (t.startsWith(`_`) === !0) continue;
        let n = this[t];
        n && n.isNode === !0 && e.push({ property: t, childNode: n });
      }
      return e;
    }
    customProgramCacheKey() {
      let e = [];
      for (let { property: t, childNode: n } of this._getNodeChildren())
        e.push(Mc(t.slice(0, -4)), n.getCacheKey());
      return this.type + Nc(e);
    }
    build(e) {
      this.setup(e);
    }
    setupObserver(e) {
      return new Dc(e);
    }
    setup(e) {
      ((e.context.setupNormal = () => Ip(this.setupNormal(e), `NORMAL`, `vec3`)),
        (e.context.setupPositionView = () => this.setupPositionView(e)),
        (e.context.setupModelViewProjection = () => this.setupModelViewProjection(e)));
      let t = e.renderer,
        n = t.getRenderTarget();
      e.addStack();
      let r = this.setupVertex(e),
        i = Ip(this.vertexNode || r, `VERTEX`);
      ((e.context.clipSpace = i),
        (e.stack.outputNode = i),
        this.setupHardwareClipping(e),
        this.geometryNode !== null && (e.stack.outputNode = e.stack.outputNode.bypass(this.geometryNode)),
        e.addFlow(`vertex`, e.removeStack()),
        e.addStack());
      let a,
        o = this.setupClipping(e);
      if (
        ((this.depthWrite === !0 || this.depthTest === !0) &&
          (n === null ? t.depth === !0 && this.setupDepth(e) : n.depthBuffer === !0 && this.setupDepth(e)),
        this.fragmentNode === null)
      ) {
        (this.setupDiffuseColor(e), this.setupAmbientOcclusion(e), this.setupVariants(e));
        let r = this.setupLighting(e);
        o !== null && e.stack.addToStack(o);
        let i = Su(r, Fu.a).max(0);
        ((a = this.setupOutput(e, i)), td.assign(a));
        let s = this.outputNode !== null;
        if (
          (s && (a = this.outputNode), e.context.getOutput && (a = e.context.getOutput(a, e)), n !== null)
        ) {
          let e = t.getMRT(),
            n = this.mrtNode;
          e === null ? n !== null && (a = n) : (s && td.assign(a), (a = e), n !== null && (a = e.merge(n)));
        }
      } else {
        let t = this.fragmentNode;
        (t.isOutputStructNode !== !0 && (t = t.convert(e.getOutputType())), (a = this.setupOutput(e, t)));
      }
      ((e.stack.outputNode = a),
        e.addFlow(`fragment`, e.removeStack()),
        (e.observer = this.setupObserver(e)));
    }
    setupClipping(e) {
      if (e.clippingContext === null) return null;
      let { unionPlanes: t, intersectionPlanes: n } = e.clippingContext,
        r = null;
      if (t.length > 0 || n.length > 0) {
        let t = e.renderer.currentSamples;
        this.alphaToCoverage && t > 1 ? (r = Uy()) : e.stack.addToStack(Hy());
      }
      return r;
    }
    setupHardwareClipping(e) {
      if (((e.hardwareClipping = !1), e.clippingContext === null)) return;
      let t = e.clippingContext.unionPlanes.length;
      t > 0 &&
        t <= 8 &&
        e.isAvailable(`clipDistance`) &&
        (e.stack.addToStack(Wy()), (e.hardwareClipping = !0));
    }
    setupDepth(e) {
      let { renderer: t, camera: n } = e,
        r = this.depthNode;
      if (r === null) {
        let e = t.getMRT();
        e && e.has(`depth`)
          ? (r = e.get(`depth`))
          : t.logarithmicDepthBuffer === !0 &&
            (r = n.isPerspectiveCamera ? Fy(hg.z, Mh, Nh) : ky(hg.z, Mh, Nh));
      }
      r !== null && Ry.assign(r).toStack();
    }
    setupPositionView() {
      return ag.mul(dg).xyz;
    }
    setupModelViewProjection() {
      return Ph.mul(hg);
    }
    setupVertex(e) {
      return (e.addStack(), this.setupPosition(e), (e.context.position = e.removeStack()), bv);
    }
    setupPosition(e) {
      let { object: t, geometry: n } = e;
      if (
        ((n.morphAttributes.position || n.morphAttributes.normal || n.morphAttributes.color) && hy(t),
        t.isSkinnedMesh === !0 && iy(t),
        this.displacementMap)
      ) {
        let e = Xg(`displacementMap`, `texture`),
          t = Xg(`displacementScale`, `float`),
          n = Xg(`displacementBias`, `float`);
        dg.addAssign(Sg.normalize().mul(e.x.mul(t).add(n)));
      }
      return (
        t.isBatchedMesh && Xv(t),
        t.isInstancedMesh && t.instanceMatrix && t.instanceMatrix.isInstancedBufferAttribute === !0 && Hv(t),
        this.positionNode !== null && dg.assign(Ip(this.positionNode, `POSITION`, `vec3`)),
        dg
      );
    }
    setupDiffuseColor(e) {
      let { object: t, geometry: n } = e;
      this.maskNode !== null && mu(this.maskNode).not().discard();
      let r = this.colorNode ? Su(this.colorNode) : I_;
      (this.vertexColors === !0 && n.hasAttribute(`color`) && (r = r.mul(Xy())),
        t.instanceColor && (r = Bv.mul(r)),
        t.isBatchedMesh && t._colorsTexture && (r = Jv.mul(r)),
        Fu.assign(r));
      let i = this.opacityNode ? F(this.opacityNode) : z_;
      Fu.a.assign(Fu.a.mul(i));
      let a = null;
      ((this.alphaTestNode !== null || this.alphaTest > 0) &&
        ((a = this.alphaTestNode === null ? F_ : F(this.alphaTestNode)),
        this.alphaToCoverage === !0
          ? ((Fu.a = pp(a, a.add(Hf(Fu.a)), Fu.a)), Fu.a.lessThanEqual(0).discard())
          : Fu.a.lessThanEqual(a).discard()),
        this.alphaHash === !0 && Fu.a.lessThan(Jy(dg)).discard(),
        e.isOpaque() && Fu.a.assign(1));
    }
    setupVariants() {}
    setupOutgoingLight() {
      return this.lights === !0 ? R(0) : Fu.rgb;
    }
    setupNormal() {
      return this.normalNode ? R(this.normalNode) : q_;
    }
    setupEnvironment() {
      let e = null;
      return (
        this.envNode
          ? (e = this.envNode)
          : this.envMap &&
            (e = this.envMap.isCubeTexture ? Xg(`envMap`, `cubeTexture`) : Xg(`envMap`, `texture`)),
        e
      );
    }
    setupLightMap(e) {
      let t = null;
      return (e.material.lightMap && (t = new yy(_v)), t);
    }
    setupMaterialLightings(e) {
      let t = [],
        n = this.setupEnvironment(e);
      n && n.isLightingNode && t.push(n);
      let r = this.setupLightMap(e);
      if (
        (r && r.isLightingNode && t.push(r),
        e.context.ambientOcclusion && t.push(new _y(e.context.ambientOcclusion)),
        e.context.getGI)
      ) {
        let n = e.context.getGI(null, e);
        n !== null && t.push(new yy(n));
      }
      return t;
    }
    setupAmbientOcclusion(e) {
      let t = this.aoNode;
      (t === null && e.material.aoMap && (t = vv),
        e.context.getAO && (t = e.context.getAO(t, e)),
        t !== null && (fd.assign(t), (e.context.ambientOcclusion = fd)));
    }
    setupLightingModel() {}
    setupLighting(e) {
      let { material: t } = e,
        { backdropNode: n, backdropAlphaNode: r, emissiveNode: i } = this,
        a = this.lights === !0 && e.renderer.lighting.enabled,
        o = a || this.lightsNode !== null,
        s = a ? this.setupMaterialLightings(e) : [],
        c = o ? this.lightsNode || e.lightsNode : null,
        l = this.setupOutgoingLight(e);
      return (
        c && (s.length > 0 || c.getScope().hasLights)
          ? (l = vy(c, this.setupLightingModel(e) || null, s, n, r))
          : n !== null && (l = R(r === null ? n : lp(l, n, r))),
        ((i && i.isNode === !0) || (t.emissive && t.emissive.isColor === !0)) &&
          (Lu.assign(R(i || R_)), (l = l.add(Lu))),
        l
      );
    }
    setupFog(e, t) {
      let n = e.fogNode;
      return (n && (td.assign(t), (t = Su(n.toVar()))), t);
    }
    setupPremultipliedAlpha(e, t) {
      return km(t);
    }
    setupOutput(e, t) {
      return (
        this.fog === !0 && (t = this.setupFog(e, t)),
        this.premultipliedAlpha === !0 && (t = this.setupPremultipliedAlpha(e, t)),
        t
      );
    }
    setDefaultValues(e) {
      for (let t in e) {
        let n = e[t];
        this[t] === void 0 && ((this[t] = n), n && n.clone && (this[t] = n.clone()));
      }
      let t = Object.getOwnPropertyDescriptors(e.constructor.prototype);
      for (let e in t)
        Object.getOwnPropertyDescriptor(this.constructor.prototype, e) === void 0 &&
          t[e].get !== void 0 &&
          Object.defineProperty(this.constructor.prototype, e, t[e]);
    }
    toJSON(e) {
      let t = e === void 0 || typeof e == `string`;
      t && (e = { textures: {}, images: {}, nodes: {} });
      let n = Si.prototype.toJSON.call(this, e);
      n.inputNodes = {};
      for (let { property: t, childNode: r } of this._getNodeChildren()) n.inputNodes[t] = r.toJSON(e).uuid;
      function r(e) {
        let t = [];
        for (let n in e) {
          let r = e[n];
          (delete r.metadata, t.push(r));
        }
        return t;
      }
      if (t) {
        let t = r(e.textures),
          i = r(e.images),
          a = r(e.nodes);
        (t.length > 0 && (n.textures = t), i.length > 0 && (n.images = i), a.length > 0 && (n.nodes = a));
      }
      return n;
    }
    copy(e) {
      let t = Object.getOwnPropertyDescriptors(this.constructor.prototype);
      for (let n in t)
        if (t[n].set !== void 0 && e[n] !== void 0) {
          let t = e[n];
          this[n] && this[n].copy !== void 0 ? this[n].copy(t) : (this[n] = t);
        }
      for (let t in this)
        if (
          !/^(?:is[A-Z]|_)|^(?:id|uuid|version|type|userData|clippingPlanes)$/.test(t) &&
          this[t] !== void 0 &&
          e[t] !== void 0
        ) {
          let n = e[t];
          this[t] && this[t].copy !== void 0 ? this[t].copy(n) : (this[t] = n);
        }
      return (
        (this.clippingPlanes = e.clippingPlanes ? e.clippingPlanes.map((e) => e.clone()) : null),
        (this.userData = JSON.parse(JSON.stringify(e.userData))),
        this
      );
    }
  },
  Qy = new ba(),
  $y = class extends Zy {
    static get type() {
      return `LineBasicNodeMaterial`;
    }
    constructor(e) {
      (super(), (this.isLineBasicNodeMaterial = !0), this.setDefaultValues(Qy), this.setValues(e));
    }
  },
  eb = new Ro(),
  tb = class extends Zy {
    static get type() {
      return `LineDashedNodeMaterial`;
    }
    constructor(e) {
      (super(),
        (this.isLineDashedNodeMaterial = !0),
        this.setDefaultValues(eb),
        (this.dashOffset = 0),
        (this.offsetNode = null),
        (this.dashScaleNode = null),
        (this.dashSizeNode = null),
        (this.gapSizeNode = null),
        this.setValues(e));
    }
    setupVariants() {
      let e = this.offsetNode ? F(this.offsetNode) : pv,
        t = this.dashScaleNode ? F(this.dashScaleNode) : lv,
        n = this.dashSizeNode ? F(this.dashSizeNode) : uv,
        r = this.gapSizeNode ? F(this.gapSizeNode) : dv;
      (nd.assign(n), rd.assign(r));
      let i = Lp(Bm(`lineDistance`).mul(t));
      (e ? i.add(e) : i).mod(nd.add(rd)).greaterThan(nd).discard();
    }
  },
  nb = Pu(`vec3`, `worldStart`),
  rb = Pu(`vec3`, `worldEnd`),
  ib = Pu(`float`, `lineDistance`),
  ab = Pu(`vec4`, `worldPos`),
  ob = P(
    ({ start: e, end: t }) => {
      let n = Ph.element(2).element(2),
        r = Ph.element(3).element(2);
      return n
        .greaterThan(0)
        .select(r.negate().div(n.add(1)), r.mul(-0.5).div(n))
        .sub(e.z)
        .div(t.z.sub(e.z));
    },
    { start: `vec4`, end: `vec4`, return: `float` },
  ),
  sb = P(
    ({ p1: e, p2: t, p3: n, p4: r }) => {
      let i = e.sub(n),
        a = r.sub(n),
        o = t.sub(e),
        s = i.dot(a),
        c = a.dot(o),
        l = i.dot(o),
        u = a.dot(a),
        d = o.dot(o).mul(u).sub(c.mul(c)),
        f = s.mul(c).sub(l.mul(u)).div(d).clamp();
      return hu(f, s.add(c.mul(f)).div(u).clamp());
    },
    { p1: `vec3`, p2: `vec3`, p3: `vec3`, p4: `vec3`, return: `vec2` },
  );
(P(({ material: e }) => {
  let t = e._useDash,
    n = e._useWorldUnits,
    r = Bm(`instanceStart`),
    i = Bm(`instanceEnd`),
    a = Su(ag.mul(Su(r, 1))).toVar(`start`),
    o = Su(ag.mul(Su(i, 1))).toVar(`end`),
    s,
    c;
  (t &&
    ((s = F(Bm(`instanceDistanceStart`)).toVar(`distanceStart`)),
    (c = F(Bm(`instanceDistanceEnd`)).toVar(`distanceEnd`))),
    n && (nb.assign(a.xyz), rb.assign(o.xyz)));
  let l = ph.z.div(ph.w);
  if (
    (uu(Ph.element(2).element(3).equal(-1), () => {
      uu(a.z.lessThan(0).and(o.z.greaterThan(0)), () => {
        let e = ob({ start: a, end: o });
        (o.assign(Su(lp(a.xyz, o.xyz, e), o.w)), t && c.assign(lp(s, c, e)));
      }).ElseIf(o.z.lessThan(0).and(a.z.greaterThanEqual(0)), () => {
        let e = ob({ start: o, end: a });
        (a.assign(Su(lp(o.xyz, a.xyz, e), a.w)), t && s.assign(lp(c, s, e)));
      });
    }),
    t)
  ) {
    let t = e.dashScaleNode ? F(e.dashScaleNode) : lv,
      n = e.offsetNode ? F(e.offsetNode) : pv,
      r = ug.y.lessThan(0.5).select(t.mul(s), t.mul(c));
    ((r = r.add(n)), ib.assign(r));
  }
  let u = Ph.mul(a),
    d = Ph.mul(o),
    f = u.xyz.div(u.w),
    p = d.xyz.div(d.w),
    m = p.xy.sub(f.xy).toVar();
  (m.x.assign(m.x.mul(l)), m.assign(m.normalize()));
  let h = Su().toVar();
  if (n) {
    let e = o.xyz.sub(a.xyz).normalize(),
      n = lp(a.xyz, o.xyz, 0.5).normalize(),
      r = e.cross(n).normalize(),
      i = e.cross(r);
    ab.assign(ug.y.lessThan(0.5).select(a, o));
    let s = fv.mul(0.5);
    (ab.addAssign(Su(ug.x.lessThan(0).select(r.mul(s), r.mul(s).negate()), 0)),
      t ||
        (ab.addAssign(Su(ug.y.lessThan(0.5).select(e.mul(s).negate(), e.mul(s)), 0)),
        ab.addAssign(Su(i.mul(s), 0)),
        uu(ug.y.greaterThan(1).or(ug.y.lessThan(0)), () => {
          ab.subAssign(Su(i.mul(2).mul(s), 0));
        })),
      h.assign(Ph.mul(ab)));
    let c = R().toVar();
    (c.assign(ug.y.lessThan(0.5).select(f, p)), h.z.assign(c.z.mul(h.w)));
  } else {
    let e = hu(m.y, m.x.negate()).toVar(`offset`);
    (m.x.assign(m.x.div(l)),
      e.x.assign(e.x.div(l)),
      e.assign(ug.x.lessThan(0).select(e.negate(), e)),
      uu(ug.y.lessThan(0), () => {
        e.assign(e.sub(m));
      }).ElseIf(ug.y.greaterThan(1), () => {
        e.assign(e.add(m));
      }),
      e.assign(e.mul(fv)),
      e.assign(e.div(ph.w.div(lh))),
      h.assign(ug.y.lessThan(0.5).select(u, d)),
      e.assign(e.mul(h.w)),
      h.assign(h.add(Su(e, 0, 0))));
  }
  return h;
})(),
  P(({ material: e, renderer: t }) => {
    let n = e._useAlphaToCoverage,
      r = e._useDash,
      i = e._useWorldUnits,
      a = Vm();
    if (r) {
      let t = e.dashSizeNode ? F(e.dashSizeNode) : uv,
        n = e.gapSizeNode ? F(e.gapSizeNode) : dv;
      (nd.assign(t),
        rd.assign(n),
        a.y.lessThan(-1).or(a.y.greaterThan(1)).discard(),
        ib.mod(nd.add(rd)).greaterThan(nd).discard());
    }
    let o = F(1).toVar(`alpha`);
    if (i) {
      let e = ab.xyz.normalize().mul(1e5),
        i = rb.sub(nb),
        a = sb({ p1: nb, p2: rb, p3: R(0, 0, 0), p4: e }),
        s = nb.add(i.mul(a.x)),
        c = e.mul(a.y),
        l = s.sub(c).length().div(fv);
      if (!r) {
        if (n && t.currentSamples > 0) {
          let e = l.fwidth();
          o.assign(pp(e.negate().add(0.5), e.add(0.5), l).oneMinus());
        } else l.greaterThan(0.5).discard();
      }
    } else if (n && t.currentSamples > 0) {
      let e = a.x,
        t = a.y.greaterThan(0).select(a.y.sub(1), a.y.add(1)),
        n = e.mul(e).add(t.mul(t)),
        r = F(n.fwidth()).toVar(`dlen`);
      uu(a.y.abs().greaterThan(1), () => {
        o.assign(pp(r.oneMinus(), r.add(1), n).oneMinus());
      });
    } else
      uu(a.y.abs().greaterThan(1), () => {
        let e = a.x,
          t = a.y.greaterThan(0).select(a.y.sub(1), a.y.add(1));
        e.mul(e).add(t.mul(t)).greaterThan(1).discard();
      });
    return o;
  })());
var cb = new Fo(),
  lb = class extends Zy {
    static get type() {
      return `MeshNormalNodeMaterial`;
    }
    constructor(e) {
      (super(), (this.isMeshNormalNodeMaterial = !0), this.setDefaultValues(cb), this.setValues(e));
    }
    setupDiffuseColor() {
      let e = this.opacityNode ? F(this.opacityNode) : z_;
      Fu.assign(Gp(Su(w_(Eg), e), tt));
    }
  },
  ub = P(([e = mg]) =>
    hu(
      e.z
        .atan(e.x)
        .mul(1 / (Math.PI * 2))
        .add(0.5),
      e.y
        .clamp(-1, 1)
        .asin()
        .mul(1 / Math.PI)
        .add(0.5),
    ),
  ),
  db = P(([e = Vm()]) => {
    let t = e.x.sub(0.5).mul(Math.PI * 2),
      n = e.y.sub(0.5).mul(Math.PI),
      r = n.cos();
    return R(r.mul(t.cos()), n.sin(), r.mul(t.sin()));
  }),
  fb = class extends Dn {
    constructor(e = 1, t = {}) {
      (super(e, e, t), (this.isCubeRenderTarget = !0));
      let n = { width: e, height: e, depth: 1 },
        r = [n, n, n, n, n, n];
      ((this.texture = new Ga(r)), this._setTextureOptions(t), (this.texture.isRenderTargetTexture = !0));
    }
    fromEquirectangularTexture(e, t) {
      let n = t.minFilter,
        r = t.generateMipmaps;
      ((t.generateMipmaps = !0),
        (this.texture.type = t.type),
        (this.texture.colorSpace = t.colorSpace),
        (this.texture.generateMipmaps = t.generateMipmaps),
        (this.texture.minFilter = t.minFilter),
        (this.texture.magFilter = t.magFilter));
      let i = new Ja(5, 5, 5),
        a = ub(mg),
        o = new Zy();
      ((o.colorNode = Jm(t, a, 0)), (o.side = 1), (o.blending = 0));
      let s = new Vi(i, o),
        c = new pr();
      (c.add(s), t.minFilter === 1008 && (t.minFilter = f));
      let l = new Qs(1, 10, this),
        u = e.getMRT();
      return (
        e.setMRT(null),
        l.update(e, c),
        e.setMRT(u),
        (t.minFilter = n),
        (t.generateMipmaps = r),
        s.geometry.dispose(),
        s.material.dispose(),
        this
      );
    }
    clear(e, t = !0, n = !0, r = !0) {
      let i = e.getRenderTarget();
      for (let i = 0; i < 6; i++) (e.setRenderTarget(this, i), e.clear(t, n, r));
      e.setRenderTarget(i);
    }
  },
  pb = new WeakMap(),
  mb = class extends cl {
    static get type() {
      return `CubeMapNode`;
    }
    constructor(e) {
      (super(`vec3`), (this.envNode = e), (this._cubeTexture = null), (this._cubeTextureNode = Wg(null)));
      let t = new Ga();
      ((t.isRenderTargetTexture = !0), (this._defaultTexture = t), (this.updateBeforeType = Xc.RENDER));
    }
    updateBefore(e) {
      let { renderer: t, material: n } = e,
        r = this.envNode;
      if (r.isTextureNode || r.isMaterialReferenceNode) {
        let e = r.isTextureNode ? r.value : n[r.property];
        if (e && e.isTexture) {
          let n = e.mapping;
          if (n === 303 || n === 304) {
            if (pb.has(e)) {
              let t = pb.get(e);
              (_b(t, e.mapping), (this._cubeTexture = t));
            } else {
              let n = e.image;
              if (hb(n)) {
                let r = new fb(n.height);
                (r.fromEquirectangularTexture(t, e),
                  _b(r.texture, e.mapping),
                  (this._cubeTexture = r.texture),
                  pb.set(e, r.texture),
                  e.addEventListener(`dispose`, gb));
              } else this._cubeTexture = this._defaultTexture;
            }
            this._cubeTextureNode.value = this._cubeTexture;
          } else this._cubeTextureNode = this.envNode;
        }
      }
    }
    setup(e) {
      return (this.updateBefore(e), this._cubeTextureNode);
    }
  };
