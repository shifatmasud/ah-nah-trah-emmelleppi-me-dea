      let t = this.clone();
      return ((t.biasNode = Ql(e)), (t.referenceNode = this.getBase()), Ql(t));
    }
    getBase() {
      return this.referenceNode ? this.referenceNode.getBase() : this;
    }
    compare(e) {
      let t = this.clone();
      return ((t.compareNode = Ql(e)), (t.referenceNode = this.getBase()), Ql(t));
    }
    grad(e, t) {
      let n = this.clone();
      return ((n.gradNode = [Ql(e), Ql(t)]), (n.referenceNode = this.getBase()), Ql(n));
    }
    gather(e = 0) {
      let t = this.clone();
      return ((t.gatherNode = Ql(e)), (t.referenceNode = this.getBase()), Ql(t));
    }
    isSampleCompare() {
      return this.compareNode !== null || this._samplerComparison === !0;
    }
    depth(e) {
      let t = this.clone();
      return ((t.depthNode = Ql(e)), (t.referenceNode = this.getBase()), Ql(t));
    }
    offset(e) {
      let t = this.clone();
      return ((t.offsetNode = Ql(e)), (t.referenceNode = this.getBase()), Ql(t));
    }
    serialize(e) {
      (super.serialize(e),
        (e.value = this.value.toJSON(e.meta).uuid),
        (e.sampler = this.sampler),
        (e.updateMatrix = this.updateMatrix),
        (e.updateType = this.updateType));
    }
    deserialize(e) {
      (super.deserialize(e),
        (this.value = e.meta.textures[e.value]),
        (this.sampler = e.sampler),
        (this.updateMatrix = e.updateMatrix),
        (this.updateType = e.updateType));
    }
    update() {
      let e = this.value,
        t = this._matrixUniform;
      (t !== null && (t.value = e.matrix), e.matrixAutoUpdate === !0 && e.updateMatrix());
      let n = this._flipYUniform;
      n !== null &&
        (n.value =
          (e.image instanceof ImageBitmap && e.flipY === !0) ||
          e.isRenderTargetTexture === !0 ||
          e.isFramebufferTexture === !0 ||
          e.isDepthTexture === !0);
    }
    clone() {
      let e = new this.constructor(this.value, this.uvNode, this.levelNode, this.biasNode);
      return (
        (e.sampler = this.sampler),
        (e.depthNode = this.depthNode),
        (e.compareNode = this.compareNode),
        (e.gradNode = this.gradNode),
        (e.gatherNode = this.gatherNode),
        (e.offsetNode = this.offsetNode),
        e
      );
    }
  },
  qm = nu(Km).setParameterLength(1, 4).setName(`texture`),
  Jm = (e = Gm, t = null, n = null, r = null) => {
    let i;
    return (
      e && e.isTextureNode === !0
        ? ((i = Ql(e.clone())),
          (i.referenceNode = e.getBase()),
          t !== null && (i.uvNode = Ql(t)),
          n !== null && (i.levelNode = Ql(n)),
          r !== null && (i.biasNode = Ql(r)))
        : (i = qm(e, t, n, r)),
      i
    );
  },
  Ym = (e = Gm) => Jm(e),
  Xm = (...e) => Jm(...e).setSampler(!1),
  Zm = (e, t, n) => Jm(e, t).level(n),
  Qm = (e) => (e.isNode === !0 ? e : Jm(e)).convert(`sampler`),
  $m = (e) => (e.isNode === !0 ? e : Jm(e)).convert(`samplerComparison`),
  eh = class extends yd {
    static get type() {
      return `BufferNode`;
    }
    constructor(e, t, n = 0) {
      (super(e, t),
        (this.isBufferNode = !0),
        (this.bufferType = t),
        (this.bufferCount = n),
        (this.updateRanges = []));
    }
    addUpdateRange(e, t) {
      this.updateRanges.push({ start: e, count: t });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    getElementType(e) {
      return this.getNodeType(e);
    }
    getInputType() {
      return `buffer`;
    }
  },
  th = (e, t, n) => new eh(e, t, n),
  nh = class extends ol {
    static get type() {
      return `UniformArrayElementNode`;
    }
    constructor(e, t) {
      (super(e, t), (this.isArrayBufferElementNode = !0));
    }
    generate(e) {
      let t = super.generate(e),
        n = this.getNodeType(e),
        r = this.node.getPaddedType();
      return e.format(t, r, n);
    }
  },
  rh = class extends eh {
    static get type() {
      return `UniformArrayNode`;
    }
    constructor(e, t = null) {
      (super(null),
        (this.array = e),
        (this.elementType = t === null ? Hc(e[0]) : t),
        (this.paddedType = this.getPaddedType()),
        (this.updateType = Xc.RENDER),
        (this.isArrayBufferNode = !0));
    }
    generateNodeType() {
      return this.paddedType;
    }
    getElementType() {
      return this.elementType;
    }
    getPaddedType() {
      let e = this.elementType,
        t = `vec4`;
      return (
        e === `mat2`
          ? (t = `mat2`)
          : /mat/.test(e) === !0
            ? (t = `mat4`)
            : e.charAt(0) === `i`
              ? (t = `ivec4`)
              : e.charAt(0) === `u` && (t = `uvec4`),
        t
      );
    }
    update() {
      this.updateBuffer();
    }
    onUpdate(e, t) {
      return (
        (e = e.bind(this)),
        super.onUpdate((t, n) => {
          (e(t, n), this.updateBuffer());
        }, t)
      );
    }
    updateBuffer() {
      let { array: e, value: t } = this,
        n = this.elementType;
      if (n === `float` || n === `int` || n === `uint`)
        for (let n = 0; n < e.length; n++) {
          let r = n * 4;
          t[r] = e[n];
        }
      else if (n === `color`)
        for (let n = 0; n < e.length; n++) {
          let r = n * 4,
            i = e[n];
          ((t[r] = i.r), (t[r + 1] = i.g), (t[r + 2] = i.b || 0));
        }
      else if (n === `mat2`)
        for (let n = 0; n < e.length; n++) {
          let r = n * 4,
            i = e[n];
          ((t[r] = i.elements[0]),
            (t[r + 1] = i.elements[1]),
            (t[r + 2] = i.elements[2]),
            (t[r + 3] = i.elements[3]));
        }
      else if (n === `mat3`)
        for (let n = 0; n < e.length; n++) {
          let r = n * 16,
            i = e[n];
          ((t[r] = i.elements[0]),
            (t[r + 1] = i.elements[1]),
            (t[r + 2] = i.elements[2]),
            (t[r + 4] = i.elements[3]),
            (t[r + 5] = i.elements[4]),
            (t[r + 6] = i.elements[5]),
            (t[r + 8] = i.elements[6]),
            (t[r + 9] = i.elements[7]),
            (t[r + 10] = i.elements[8]),
            (t[r + 15] = 1));
        }
      else if (n === `mat4`)
        for (let n = 0; n < e.length; n++) {
          let r = n * 16,
            i = e[n];
          for (let e = 0; e < i.elements.length; e++) t[r + e] = i.elements[e];
        }
      else
        for (let n = 0; n < e.length; n++) {
          let r = n * 4,
            i = e[n];
          ((t[r] = i.x), (t[r + 1] = i.y), (t[r + 2] = i.z || 0), (t[r + 3] = i.w || 0));
        }
    }
    setup(e) {
      let t = this.array.length,
        n = this.elementType,
        r = Float32Array,
        i = this.paddedType,
        a = e.getTypeLength(i);
      return (
        n.charAt(0) === `i` && (r = Int32Array),
        n.charAt(0) === `u` && (r = Uint32Array),
        (this.value = new r(t * a)),
        (this.bufferCount = t),
        (this.bufferType = i),
        this.updateBuffer(),
        super.setup(e)
      );
    }
    element(e) {
      return new nh(this, Ql(e));
    }
  },
  ih = (e, t) => new rh(e, t),
  ah = nu(
    class extends al {
      constructor(e) {
        (super(`float`), (this.name = e), (this.isBuiltinNode = !0));
      }
      generate() {
        return this.name;
      }
    },
  ).setParameterLength(1),
  oh,
  sh,
  ch = class e extends al {
    static get type() {
      return `ScreenNode`;
    }
    constructor(e) {
      (super(), (this.scope = e), (this.isViewportNode = !0));
    }
    generateNodeType() {
      return this.scope === e.VIEWPORT ? `vec4` : `vec2`;
    }
    update({ renderer: t }) {
      let n = t.getRenderTarget();
      this.scope === e.VIEWPORT
        ? n === null
          ? (t.getViewport(sh), sh.multiplyScalar(t.getPixelRatio()))
          : sh.copy(n.viewport)
        : n === null
          ? t.getDrawingBufferSize(oh)
          : ((oh.width = n.width), (oh.height = n.height));
    }
    setup() {
      let t = this.scope,
        n = null;
      n =
        t === e.SIZE
          ? bd((oh ||= new on())).setGroup(_d)
          : t === e.VIEWPORT
            ? bd((sh ||= new En())).setGroup(_d)
            : hu(fh.div(dh));
      let r = Xc.NONE;
      return (
        (this.scope === e.SIZE || this.scope === e.VIEWPORT) && (r = Xc.RENDER),
        (this.updateType = r),
        n
      );
    }
    generate(t) {
      if (this.scope === e.COORDINATE) {
        let e = t.getFragCoord();
        if (t.isFlipY()) {
          let n = t.getNodeProperties(dh).outputNode.build(t);
          e = `${t.getType(`vec2`)}( ${e}.x, ${n}.y - ${e}.y )`;
        }
        return e;
      }
      return super.generate(t);
    }
  };
((ch.COORDINATE = `coordinate`), (ch.VIEWPORT = `viewport`), (ch.SIZE = `size`), (ch.UV = `uv`));
var lh = bd(1)
    .setGroup(_d)
    .onRenderUpdate(({ renderer: e }) => e.getPixelRatio()),
  uh = ru(ch, ch.UV),
  dh = ru(ch, ch.SIZE),
  fh = ru(ch, ch.COORDINATE),
  ph = ru(ch, ch.VIEWPORT),
  mh = ph.zw,
  hh = fh.sub(ph.xy),
  gh = hh.div(mh),
  _h = null,
  vh = null,
  yh = null,
  bh = null,
  xh = null,
  Sh = null,
  Ch = null,
  wh = null,
  Th = null,
  Eh = null,
  Dh = null,
  Oh = null,
  kh = null,
  Ah = null,
  jh = bd(0, `uint`).setName(`u_cameraIndex`).setGroup(hd(`cameraIndex`)).toVarying(`v_cameraIndex`),
  Mh = bd(`float`)
    .setName(`cameraNear`)
    .setGroup(_d)
    .onRenderUpdate(({ camera: e }) => e.near),
  Nh = bd(`float`)
    .setName(`cameraFar`)
    .setGroup(_d)
    .onRenderUpdate(({ camera: e }) => e.far),
  Ph = P(({ camera: e }) => {
    let t;
    if (e.isArrayCamera && e.cameras.length > 0) {
      let n = [];
      for (let t of e.cameras) n.push(t.projectionMatrix);
      (vh === null ? (vh = ih(n).setGroup(_d).setName(`cameraProjectionMatrices`)) : (vh.array = n),
        (t = vh.element(e.isMultiViewCamera ? ah(`gl_ViewID_OVR`) : jh)));
    } else
      (_h === null &&
        (_h = bd(e.projectionMatrix)
          .setName(`cameraProjectionMatrix`)
          .setGroup(_d)
          .onRenderUpdate(({ camera: e }) => e.projectionMatrix)),
        (t = _h));
    return t;
  }).once()(),
  Fh = P(({ camera: e }) => {
    let t;
    if (e.isArrayCamera && e.cameras.length > 0) {
      let n = [];
      for (let t of e.cameras) n.push(t.projectionMatrixInverse);
      (bh === null ? (bh = ih(n).setGroup(_d).setName(`cameraProjectionMatricesInverse`)) : (bh.array = n),
        (t = bh.element(e.isMultiViewCamera ? ah(`gl_ViewID_OVR`) : jh)));
    } else
      (yh === null &&
        (yh = bd(e.projectionMatrixInverse)
          .setName(`cameraProjectionMatrixInverse`)
          .setGroup(_d)
          .onRenderUpdate(({ camera: e }) => e.projectionMatrixInverse)),
        (t = yh));
    return t;
  }).once()(),
  Ih = P(({ camera: e }) => {
    let t;
    if (e.isArrayCamera && e.cameras.length > 0) {
      let n = [];
      for (let t of e.cameras) n.push(t.matrixWorldInverse);
      (Sh === null ? (Sh = ih(n).setGroup(_d).setName(`cameraViewMatrices`)) : (Sh.array = n),
        (t = Sh.element(e.isMultiViewCamera ? ah(`gl_ViewID_OVR`) : jh)));
    } else
      (xh === null &&
        (xh = bd(e.matrixWorldInverse)
          .setName(`cameraViewMatrix`)
          .setGroup(_d)
          .onRenderUpdate(({ camera: e }) => e.matrixWorldInverse)),
        (t = xh));
    return t;
  }).once()(),
  Lh = P(({ camera: e }) => {
    let t;
    if (e.isArrayCamera && e.cameras.length > 0) {
      let n = [];
      for (let t of e.cameras) n.push(t.matrixWorld);
      (wh === null ? (wh = ih(n).setGroup(_d).setName(`cameraWorldMatrices`)) : (wh.array = n),
        (t = wh.element(e.isMultiViewCamera ? ah(`gl_ViewID_OVR`) : jh)));
    } else
      (Ch === null &&
        (Ch = bd(e.matrixWorld)
          .setName(`cameraWorldMatrix`)
          .setGroup(_d)
          .onRenderUpdate(({ camera: e }) => e.matrixWorld)),
        (t = Ch));
    return t;
  }).once()(),
  Rh = P(({ camera: e }) => {
    let t;
    if (e.isArrayCamera && e.cameras.length > 0) {
      let n = [];
      for (let t of e.cameras) n.push(t.normalMatrix);
      (Eh === null ? (Eh = ih(n).setGroup(_d).setName(`cameraNormalMatrices`)) : (Eh.array = n),
        (t = Eh.element(e.isMultiViewCamera ? ah(`gl_ViewID_OVR`) : jh)));
    } else
      (Th === null &&
        (Th = bd(e.normalMatrix)
          .setName(`cameraNormalMatrix`)
          .setGroup(_d)
          .onRenderUpdate(({ camera: e }) => e.normalMatrix)),
        (t = Th));
    return t;
  }).once()(),
  zh = P(({ camera: e }) => {
    let t;
    if (e.isArrayCamera && e.cameras.length > 0) {
      let n = [];
      for (let t = 0, r = e.cameras.length; t < r; t++) n.push(new N());
      (Oh === null
        ? (Oh = ih(n)
            .setGroup(_d)
            .setName(`cameraPositions`)
            .onRenderUpdate(({ camera: e }, t) => {
              let n = e.cameras,
                r = t.array;
              for (let e = 0, t = n.length; e < t; e++) r[e].setFromMatrixPosition(n[e].matrixWorld);
            }))
        : (Oh.array = n),
        (t = Oh.element(e.isMultiViewCamera ? ah(`gl_ViewID_OVR`) : jh)));
    } else
      (Dh === null &&
        (Dh = bd(new N())
          .setName(`cameraPosition`)
          .setGroup(_d)
          .onRenderUpdate(({ camera: e }, t) => t.value.setFromMatrixPosition(e.matrixWorld))),
        (t = Dh));
    return t;
  }).once()(),
  Bh = P(({ camera: e }) => {
    let t;
    if (e.isArrayCamera && e.cameras.length > 0) {
      let n = [];
      for (let t of e.cameras) n.push(t.viewport);
      (Ah === null ? (Ah = ih(n, `vec4`).setGroup(_d).setName(`cameraViewports`)) : (Ah.array = n),
        (t = Ah.element(jh)));
    } else (kh === null && (kh = Su(0, 0, dh.x, dh.y).toConst(`cameraViewport`)), (t = kh));
    return t;
  }).once()(),
  Vh = new ai(),
  Hh = class e extends al {
    static get type() {
      return `Object3DNode`;
    }
    constructor(e, t = null) {
      (super(),
        (this.scope = e),
        (this.object3d = t),
        (this.updateType = Xc.OBJECT),
        (this.uniformNode = new yd(null)));
    }
    generateNodeType() {
      let t = this.scope;
      if (t === e.WORLD_MATRIX) return `mat4`;
      if (t === e.POSITION || t === e.VIEW_POSITION || t === e.DIRECTION || t === e.SCALE) return `vec3`;
      if (t === e.RADIUS) return `float`;
    }
    update(t) {
      let n = this.object3d,
        r = this.uniformNode,
        i = this.scope;
      if (i === e.WORLD_MATRIX) r.value = n.matrixWorld;
      else if (i === e.POSITION)
        ((r.value = r.value || new N()), r.value.setFromMatrixPosition(n.matrixWorld));
      else if (i === e.SCALE) ((r.value = r.value || new N()), r.value.setFromMatrixScale(n.matrixWorld));
      else if (i === e.DIRECTION) ((r.value = r.value || new N()), n.getWorldDirection(r.value));
      else if (i === e.VIEW_POSITION) {
        let e = t.camera;
        ((r.value = r.value || new N()),
          r.value.setFromMatrixPosition(n.matrixWorld),
          r.value.applyMatrix4(e.matrixWorldInverse));
      } else if (i === e.RADIUS) {
        let e = t.object.geometry;
        (e.boundingSphere === null && e.computeBoundingSphere(),
          Vh.copy(e.boundingSphere).applyMatrix4(n.matrixWorld),
          (r.value = Vh.radius));
      }
    }
    generate(t) {
      let n = this.scope;
      return (
        n === e.WORLD_MATRIX
          ? (this.uniformNode.nodeType = `mat4`)
          : n === e.POSITION || n === e.VIEW_POSITION || n === e.DIRECTION || n === e.SCALE
            ? (this.uniformNode.nodeType = `vec3`)
            : n === e.RADIUS && (this.uniformNode.nodeType = `float`),
        this.uniformNode.build(t)
      );
    }
    serialize(e) {
      (super.serialize(e), (e.scope = this.scope));
    }
    deserialize(e) {
      (super.deserialize(e), (this.scope = e.scope));
    }
  };
((Hh.WORLD_MATRIX = `worldMatrix`),
  (Hh.POSITION = `position`),
  (Hh.SCALE = `scale`),
  (Hh.VIEW_POSITION = `viewPosition`),
  (Hh.DIRECTION = `direction`),
  (Hh.RADIUS = `radius`));
var Uh = nu(Hh, Hh.DIRECTION).setParameterLength(1),
  Wh = nu(Hh, Hh.WORLD_MATRIX).setParameterLength(1),
  Gh = nu(Hh, Hh.POSITION).setParameterLength(1),
  Kh = nu(Hh, Hh.SCALE).setParameterLength(1),
  qh = nu(Hh, Hh.VIEW_POSITION).setParameterLength(1),
  Jh = nu(Hh, Hh.RADIUS).setParameterLength(1),
  Yh = new An(),
  Xh = class extends Hh {
    static get type() {
      return `ModelNode`;
    }
    constructor(e) {
      super(e);
    }
    update(e) {
      ((this.object3d = e.object), super.update(e));
    }
  },
  Zh = ru(Xh, Xh.DIRECTION),
  Qh = ru(Xh, Xh.WORLD_MATRIX),
  $h = ru(Xh, Xh.POSITION),
  eg = ru(Xh, Xh.SCALE),
  tg = ru(Xh, Xh.VIEW_POSITION),
  ng = ru(Xh, Xh.RADIUS),
  rg = bd(new un()).onObjectUpdate(({ object: e }, t) => t.value.getNormalMatrix(e.matrixWorld)),
  ig = bd(new An()).onObjectUpdate(({ object: e }, t) => t.value.copy(e.matrixWorld).invert()),
  ag = P((e) => e.context.modelViewMatrix || og)
    .once()()
    .toVar(`modelViewMatrix`),
  og = Ih.mul(Qh),
  sg = P((e) => {
    e.context.isHighPrecisionModelViewMatrix = !0;
    let t = e.camera,
      n;
    if (t.isArrayCamera && t.cameras.length > 0) {
      let e = [];
      for (let n = 0; n < t.cameras.length; n++) e.push(new An());
      n = ih(e)
        .onObjectUpdate(({ object: e, camera: t }, n) => {
          let r = t.cameras,
            i = n.array;
          for (let t = 0, n = r.length; t < n; t++)
            i[t].multiplyMatrices(r[t].matrixWorldInverse, e.matrixWorld);
        })
        .element(t.isMultiViewCamera ? ah(`gl_ViewID_OVR`) : jh);
    } else
      n = bd(`mat4`).onObjectUpdate(({ object: e, camera: t }) =>
        e.modelViewMatrix.multiplyMatrices(t.matrixWorldInverse, e.matrixWorld),
      );
    return n;
  })
    .once()()
    .toVar(`highpModelViewMatrix`),
  cg = P((e) => {
    let t = e.context.isHighPrecisionModelViewMatrix,
      n = e.camera,
      r;
    if (n.isArrayCamera && n.cameras.length > 0) {
      let e = [];
      for (let t = 0; t < n.cameras.length; t++) e.push(new un());
      r = ih(e)
        .onObjectUpdate(({ object: e, camera: t }, n) => {
          let r = t.cameras,
            i = n.array;
          for (let t = 0, n = r.length; t < n; t++)
            (Yh.multiplyMatrices(r[t].matrixWorldInverse, e.matrixWorld), i[t].getNormalMatrix(Yh));
        })
        .element(n.isMultiViewCamera ? ah(`gl_ViewID_OVR`) : jh);
    } else
      r = bd(`mat3`).onObjectUpdate(
        ({ object: e, camera: n }) => (
          t !== !0 && e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse, e.matrixWorld),
          e.normalMatrix.getNormalMatrix(e.modelViewMatrix)
        ),
      );
    return r;
  })
    .once()()
    .toVar(`highpModelNormalViewMatrix`),
  lg = P((e) =>
    e.shaderStage === `fragment`
      ? e.context.clipSpace.toVarying(`v_clipSpace`)
      : (Ot("TSL: `clipSpace` is only available in fragment stage."), Su()),
  ).once()(),
  ug = Bm(`position`, `vec3`),
  dg = ug.toVarying(`positionLocal`),
  fg = ug.toVarying(`positionPrevious`),
  pg = P((e) => Qh.mul(dg).xyz.toVarying(e.getSubBuildProperty(`v_positionWorld`)), `vec3`).once([
    `POSITION`,
  ])(),
  mg = P(
    () =>
      dg
        .transformDirection(Qh)
        .toVarying(`v_positionWorldDirection`)
        .normalize()
        .toVar(`positionWorldDirection`),
    `vec3`,
  ).once([`POSITION`])(),
  hg = P((e) => {
    if (e.shaderStage === `fragment` && e.material.vertexNode) {
      let e = Fh.mul(lg);
      return e.xyz.div(e.w).toVar(`positionView`);
    }
    return e.context.setupPositionView().toVarying(`v_positionView`);
  }, `vec3`).once([`POSITION`, `VERTEX`])(),
  gg = P((e) => {
    let t;
    return (
      (t = e.camera.isOrthographicCamera
        ? R(0, 0, 1)
        : hg.negate().toVarying(`v_positionViewDirection`).normalize()),
      t.toVar(`positionViewDirection`)
    );
  }, `vec3`).once([`POSITION`])(),
  _g = ru(
    class extends al {
      static get type() {
        return `FrontFacingNode`;
      }
      constructor() {
        (super(`bool`), (this.isFrontFacingNode = !0));
      }
      generate(e) {
        if (e.shaderStage !== `fragment`) return `true`;
        let { material: t } = e;
        return t.side === 1 ? `false` : e.getFrontFacing();
      }
    },
  ),
  vg = F(_g).mul(2).sub(1),
  yg = P(([e], { material: t }) => {
    let n = t.side;
    return (n === 1 ? (e = e.mul(-1)) : n === 2 && (e = e.mul(vg)), e);
  }),
  bg = (e) => (Ot(`TSL: "directionToFaceDirection()" has been renamed to "negateOnBackSide()".`), yg(e)),
  xg = Bm(`normal`, `vec3`),
  Sg = P(
    (e) =>
      e.geometry.hasAttribute(`normal`) === !1
        ? (Et(`TSL: Vertex attribute "normal" not found on geometry.`), R(0, 1, 0))
        : xg,
    `vec3`,
  )
    .once()()
    .toVar(`normalLocal`),
  Cg = hg.dFdx().cross(hg.dFdy()).normalize().toVar(`normalFlat`),
  wg = P((e) => {
    let t;
    return ((t = e.isFlatShading() ? Cg : Ag(Sg).toVarying(`v_normalViewGeometry`).normalize()), t);
  }, `vec3`)
    .once()()
    .toVar(`normalViewGeometry`),
  Tg = P((e) => {
    let t = wg.transformNormalByInverseViewMatrix(Ih);
    return (
      e.isFlatShading() !== !0 && (t = t.toVarying(`v_normalWorldGeometry`)),
      t.normalize().toVar(`normalWorldGeometry`)
    );
  }, `vec3`).once()(),
  Eg = P((e) => {
    let t;
    return (
      e.subBuildFn === `NORMAL` || e.subBuildFn === `VERTEX`
        ? ((t = wg), e.isFlatShading() !== !0 && (t = yg(t)))
        : (t = e.context.setupNormal().context({ getUV: null, getTextureLevel: null })),
      t
    );
  }, `vec3`)
    .once([`NORMAL`, `VERTEX`])()
    .toVar(`normalView`),
  Dg = Eg.transformNormalByInverseViewMatrix(Ih).toVar(`normalWorld`),
  Og = P(({ subBuildFn: e, context: t }) => {
    let n;
    return (
      (n =
        e === `NORMAL` || e === `VERTEX`
          ? Eg
          : t.setupClearcoatNormal().context({ getUV: null, getTextureLevel: null })),
      n
    );
  }, `vec3`)
    .once([`NORMAL`, `VERTEX`])()
    .toVar(`clearcoatNormalView`),
  kg = P(([e, t = Qh]) => Du(t).inverse().transpose().mul(e).normalize());
bl(`transformNormal`, kg);
var Ag = P(([e], t) => {
    let n = t.context.modelNormalViewMatrix;
    return n ? e.transformNormalByViewMatrix(n) : rg.mul(e).transformNormalByViewMatrix(Ih);
  }),
  jg = P(() => (Et(`TSL: "transformedNormalView" is deprecated. Use "normalView" instead.`), Eg)).once([
    `NORMAL`,
    `VERTEX`,
  ])(),
  Mg = P(() => (Et(`TSL: "transformedNormalWorld" is deprecated. Use "normalWorld" instead.`), Dg)).once([
    `NORMAL`,
    `VERTEX`,
  ])(),
  Ng = P(
    () => (Et(`TSL: "transformedClearcoatNormalView" is deprecated. Use "clearcoatNormalView" instead.`), Og),
  ).once([`NORMAL`, `VERTEX`])(),
  Pg = new An(),
  Fg = bd(0)
    .onReference(({ material: e }) => e)
    .onObjectUpdate(({ material: e }) => e.refractionRatio),
  Ig = bd(1)
    .onReference(({ material: e }) => e)
    .onObjectUpdate(function ({ material: e, scene: t }) {
      return e.envMap ? e.envMapIntensity : t.environmentIntensity;
    }),
  Lg = bd(new An())
    .onReference(function (e) {
      return e.material;
    })
    .onObjectUpdate(function ({ material: e, scene: t }) {
      let n =
        (t.environment !== null || (t.environmentNode && t.environmentNode.isNode)) && e.envMap === null
          ? t.environmentRotation
          : e.envMapRotation;
      return (n ? Pg.makeRotationFromEuler(n).transpose() : Pg.identity(), Pg);
    }),
  Rg = gg.negate().reflect(Eg),
  zg = gg.negate().refract(Eg, Fg),
  Bg = Rg.transformDirection(Lh).toVar(`reflectVector`),
  Vg = zg.transformDirection(Lh).toVar(`refractVector`),
  Hg = new Ga(),
  Ug = nu(
    class extends Km {
      static get type() {
        return `CubeTextureNode`;
      }
      constructor(e, t = null, n = null, r = null) {
        (super(e, t, n, r), (this.isCubeTextureNode = !0));
      }
      getInputType() {
        return this.value.isDepthTexture === !0 ? `cubeDepthTexture` : `cubeTexture`;
      }
      getDefaultUV() {
        let e = this.value;
        return e.mapping === 301
          ? Bg
          : e.mapping === 302
            ? Vg
            : (Dt(`CubeTextureNode: Mapping "%s" not supported.`, e.mapping), R(0, 0, 0));
      }
      setUpdateMatrix() {}
      setupUV(e, t) {
        let n = this.value;
        return n.isDepthTexture === !0
          ? e.renderer.coordinateSystem === 2001
            ? R(t.x, t.y.negate(), t.z)
            : t
          : ((t = Lg.mul(t)),
            (e.renderer.coordinateSystem === 2001 || !n.isRenderTargetTexture) && (t = R(t.x.negate(), t.yz)),
            t);
      }
      generateUV(e, t) {
        return t.build(e, this.sampler === !0 ? `vec3` : `ivec3`);
      }
    },
  )
    .setParameterLength(1, 4)
    .setName(`cubeTexture`),
  Wg = (e = Hg, t = null, n = null, r = null) => {
    let i;
    return (
      e && e.isCubeTextureNode === !0
        ? ((i = Ql(e.clone())),
          (i.referenceNode = e),
          t !== null && (i.uvNode = Ql(t)),
          n !== null && (i.levelNode = Ql(n)),
          r !== null && (i.biasNode = Ql(r)))
        : (i = Ug(e, t, n, r)),
      i
    );
  },
  Gg = (e = Hg) => Ug(e),
  Kg = class extends al {
    static get type() {
      return `ReferenceNode`;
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
        (this.name = null),
        (this.updateType = Xc.OBJECT));
    }
    element(e) {
      return new qp(this, Ql(e));
    }
    setGroup(e) {
      return ((this.group = e), this);
    }
    setName(e) {
      return ((this.name = e), this);
    }
    label(e) {
      return (Et(`TSL: "label()" has been deprecated. Use "setName()" instead.`), this.setName(e));
    }
    setNodeType(e) {
      let t = null;
      (this.count === null
        ? Array.isArray(this.getValueFromReference())
          ? ((t = ih(null, e)), (t.updateType = Xc.OBJECT))
          : (t = e === `texture` ? Jm(null) : e === `cubeTexture` ? Wg(null) : bd(null, e))
        : (t = th(null, e, this.count)),
        this.group !== null && t.setGroup(this.group),
        this.name !== null && t.setName(this.name),
        (this.node = t));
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
  qg = (e, t, n) => new Kg(e, t, n),
  Jg = (e, t, n, r) => new Kg(e, t, r, n),
  Yg = class extends Kg {
    static get type() {
      return `MaterialReferenceNode`;
    }
    constructor(e, t, n = null) {
      (super(e, t, n), (this.material = n), (this.isMaterialReferenceNode = !0));
    }
    updateReference(e) {
      return ((this.reference = this.material === null ? e.material : this.material), this.reference);
    }
  },
  Xg = (e, t, n = null) => new Yg(e, t, n),
  Zg = Vm(),
  Qg = hg.dFdx(),
  $g = hg.dFdy(),
  e_ = Zg.dFdx(),
  t_ = Zg.dFdy(),
  n_ = Eg,
  r_ = $g.cross(n_),
  i_ = n_.cross(Qg),
  a_ = r_.mul(e_.x).add(i_.mul(t_.x)),
  o_ = r_.mul(e_.y).add(i_.mul(t_.y)),
  s_ = a_.dot(a_).max(o_.dot(o_)),
  c_ = s_.equal(0).select(0, s_.inverseSqrt()),
  l_ = a_.mul(c_).toVar(`tangentViewFrame`),
  u_ = o_.mul(c_).toVar(`bitangentViewFrame`),
  d_ = Bm(`tangent`, `vec4`),
  f_ = d_.xyz.toVar(`tangentLocal`),
  p_ = P((e) => {
    let t;
    return (
      (t =
        e.subBuildFn === `VERTEX` || e.geometry.hasAttribute(`tangent`)
          ? ag.mul(Su(f_, 0)).xyz.toVarying(`v_tangentView`).normalize()
          : l_),
      e.isFlatShading() !== !0 && (t = yg(t)),
      t
    );
  }, `vec3`)
    .once([`NORMAL`, `VERTEX`])()
    .toVar(`tangentView`),
  m_ = p_.transformDirection(Lh).toVarying(`v_tangentWorld`).normalize().toVar(`tangentWorld`),
  h_ = P(([e, t], n) => {
    let r = e.mul(d_.w).xyz;
    return (n.subBuildFn === `NORMAL` && n.isFlatShading() !== !0 && (r = r.toVarying(t)), r);
  }).once([`NORMAL`]),
  g_ = h_(xg.cross(d_), `v_bitangentGeometry`).normalize().toVar(`bitangentGeometry`),
  __ = h_(Sg.cross(f_), `v_bitangentLocal`).normalize().toVar(`bitangentLocal`),
  v_ = P((e) => {
    let t;
    return (
      (t =
        e.subBuildFn === `VERTEX` || e.geometry.hasAttribute(`tangent`)
          ? h_(Eg.cross(p_), `v_bitangentView`).normalize()
          : u_),
      e.isFlatShading() !== !0 && (t = yg(t)),
      t
    );
  }, `vec3`)
    .once([`NORMAL`, `VERTEX`])()
    .toVar(`bitangentView`),
  y_ = h_(Dg.cross(m_), `v_bitangentWorld`).normalize().toVar(`bitangentWorld`),
  b_ = Du(p_, v_, Eg).toVar(`TBNViewMatrix`),
  x_ = gg.mul(b_),
  S_ = (e, t) => e.sub(x_.mul(t)),
  C_ = P(() => {
    let e = Xu.cross(gg);
    return (
      (e = e.cross(Xu).normalize()),
      (e = lp(e, Eg, Ju.mul(Ru.oneMinus()).oneMinus().pow2().pow2()).normalize()),
      e
    );
  }).once()(),
  w_ = (e) => Ql(e).mul(0.5).add(0.5),
  T_ = (e) => Ql(e).mul(2).sub(1),
  E_ = (e) => R(e, mf(dp(F(1).sub(Qf(e, e))))),
  D_ = (e) => (Ot(`TSL: "directionToColor()" has been renamed to "packNormalToRGB()".`), w_(e)),
  O_ = (e) => (Ot(`TSL: "colorToDirection()" has been renamed to "unpackRGBToNormal()".`), T_(e)),
  k_ = nu(
    class extends cl {
      static get type() {
        return `NormalMapNode`;
      }
      constructor(e, t = null) {
        (super(`vec3`),
          (this.node = e),
          (this.scaleNode = t),
          (this.normalMapType = 0),
          (this.unpackNormalMode = ``));
      }
      setup(e) {
        let { normalMapType: t, scaleNode: n, unpackNormalMode: r } = this,
          i = this.node.mul(2).sub(1);
        if (
          (t === 0
            ? r === `rg`
              ? (i = E_(i.xy))
              : r === `ga`
                ? (i = E_(i.yw))
                : r !== `` && Dt(`THREE.NodeMaterial: Unexpected unpack normal mode: ${r}`)
            : r !== `` &&
              Dt(
                `THREE.NodeMaterial: Normal map type '${t}' is not compatible with unpack normal mode '${r}'`,
              ),
          n !== null)
        ) {
          let t = n;
          (e.isFlatShading() === !0 && (t = yg(t)), (i = R(i.xy.mul(t), i.z)));
        }
        let a = null;
        return (
          t === 1
            ? (a = Ag(i))
            : t === 0
              ? (a = b_.mul(i).normalize())
              : (Dt(`NodeMaterial: Unsupported normal map type: ${t}`), (a = Eg)),
          a
        );
      }
    },
  ).setParameterLength(1, 2),
  A_ = P(({ textureNode: e, bumpScale: t }) => {
    let n = (t) => e.isolate().context({ getUV: (e) => t(e.uvNode || Vm()), forceUVContext: !0 }),
      r = F(n((e) => e));
    return hu(F(n((e) => e.add(e.dFdx()))).sub(r), F(n((e) => e.add(e.dFdy()))).sub(r)).mul(t);
  }),
  j_ = P((e) => {
    let { surf_pos: t, surf_norm: n, dHdxy: r } = e,
      i = t.dFdx().normalize(),
      a = t.dFdy().normalize(),
      o = n,
      s = a.cross(o),
      c = o.cross(i),
      l = i.dot(s).mul(vg),
      u = l.sign().mul(r.x.mul(s).add(r.y.mul(c)));
    return l.abs().mul(n).sub(u).normalize();
  }),
  M_ = nu(
    class extends cl {
      static get type() {
        return `BumpMapNode`;
      }
      constructor(e, t = null) {
        (super(`vec3`), (this.textureNode = e), (this.scaleNode = t));
      }
      setup(e) {
        if (e.material.wireframe === !0) return Eg;
        let t = this.scaleNode === null ? 1 : this.scaleNode;
        return j_({
          surf_pos: hg,
          surf_norm: Eg,
          dHdxy: A_({ textureNode: this.textureNode, bumpScale: t }),
        });
      }
    },
  ).setParameterLength(1, 2),
  N_ = new Map(),
  P_ = class e extends al {
    static get type() {
      return `MaterialNode`;
    }
    constructor(e) {
      (super(), (this.scope = e));
    }
    getCache(e, t) {
      let n = N_.get(e);
      return (n === void 0 && ((n = Xg(e, t)), N_.set(e, n)), n);
    }
    getFloat(e) {
      return this.getCache(e, `float`);
    }
    getColor(e) {
      return this.getCache(e, `color`);
    }
    getTexture(e) {
      return this.getCache(e === `map` ? `map` : e + `Map`, `texture`);
    }
    setup(t) {
      let n = t.context.material,
        r = this.scope,
        i = null;
      if (r === e.COLOR) {
        let e = n.color === void 0 ? R() : this.getColor(r);
        i = n.map && n.map.isTexture === !0 ? e.mul(this.getTexture(`map`)) : e;
      } else if (r === e.OPACITY) {
        let e = this.getFloat(r);
        i = n.alphaMap && n.alphaMap.isTexture === !0 ? e.mul(this.getTexture(`alpha`)) : e;
      } else if (r === e.SPECULAR_STRENGTH)
        i = n.specularMap && n.specularMap.isTexture === !0 ? this.getTexture(`specular`).r : F(1);
      else if (r === e.SPECULAR_INTENSITY) {
        let e = this.getFloat(r);
        i =
          n.specularIntensityMap && n.specularIntensityMap.isTexture === !0 ? e.mul(this.getTexture(r).a) : e;
      } else if (r === e.SPECULAR_COLOR) {
        let e = this.getColor(r);
        i = n.specularColorMap && n.specularColorMap.isTexture === !0 ? e.mul(this.getTexture(r).rgb) : e;
      } else if (r === e.ROUGHNESS) {
        let e = this.getFloat(r);
        i = n.roughnessMap && n.roughnessMap.isTexture === !0 ? e.mul(this.getTexture(r).g) : e;
      } else if (r === e.METALNESS) {
        let e = this.getFloat(r);
        i = n.metalnessMap && n.metalnessMap.isTexture === !0 ? e.mul(this.getTexture(r).b) : e;
      } else if (r === e.EMISSIVE) {
        let e = this.getFloat(`emissiveIntensity`),
          t = this.getColor(r).mul(e);
        i = n.emissiveMap && n.emissiveMap.isTexture === !0 ? t.mul(this.getTexture(r)) : t;
      } else if (r === e.NORMAL)
        n.normalMap
          ? ((i = k_(this.getTexture(`normal`), this.getCache(`normalScale`, `vec2`))),
            (i.normalMapType = n.normalMapType),
            (n.normalMap.format == 1030 || n.normalMap.format == 36285 || n.normalMap.format == 37490) &&
              (i.unpackNormalMode = `rg`))
          : (i = n.bumpMap ? M_(this.getTexture(`bump`).r, this.getFloat(`bumpScale`)) : Eg);
      else if (r === e.CLEARCOAT) {
        let e = this.getFloat(r);
        i = n.clearcoatMap && n.clearcoatMap.isTexture === !0 ? e.mul(this.getTexture(r).r) : e;
      } else if (r === e.CLEARCOAT_ROUGHNESS) {
        let e = this.getFloat(r);
        i =
          n.clearcoatRoughnessMap && n.clearcoatRoughnessMap.isTexture === !0
            ? e.mul(this.getTexture(r).r)
            : e;
      } else if (r === e.CLEARCOAT_NORMAL)
        i = n.clearcoatNormalMap ? k_(this.getTexture(r), this.getCache(r + `Scale`, `vec2`)) : Eg;
      else if (r === e.SHEEN) {
        let e = this.getColor(`sheenColor`).mul(this.getFloat(`sheen`));
        i =
          n.sheenColorMap && n.sheenColorMap.isTexture === !0 ? e.mul(this.getTexture(`sheenColor`).rgb) : e;
      } else if (r === e.SHEEN_ROUGHNESS) {
        let e = this.getFloat(r);
        ((i = n.sheenRoughnessMap && n.sheenRoughnessMap.isTexture === !0 ? e.mul(this.getTexture(r).a) : e),
          (i = i.clamp(1e-4, 1)));
      } else if (r === e.ANISOTROPY) {
        if (n.anisotropyMap && n.anisotropyMap.isTexture === !0) {
          let e = this.getTexture(r);
          i = Eu(yv.x, yv.y, yv.y.negate(), yv.x).mul(e.rg.mul(2).sub(hu(1)).normalize().mul(e.b));
        } else i = yv;
      } else if (r === e.IRIDESCENCE_THICKNESS) {
        let e = qg(`1`, `float`, n.iridescenceThicknessRange);
        if (n.iridescenceThicknessMap) {
          let t = qg(`0`, `float`, n.iridescenceThicknessRange);
          i = e.sub(t).mul(this.getTexture(r).g).add(t);
        } else i = e;
      } else if (r === e.TRANSMISSION) {
        let e = this.getFloat(r);
        i = n.transmissionMap ? e.mul(this.getTexture(r).r) : e;
      } else if (r === e.THICKNESS) {
        let e = this.getFloat(r);
        i = n.thicknessMap ? e.mul(this.getTexture(r).g) : e;
      } else if (r === e.IOR) i = this.getFloat(r);
      else if (r === e.LIGHT_MAP)
        i = n.lightMap ? this.getTexture(r).rgb.mul(this.getFloat(`lightMapIntensity`)) : R(0);
      else if (r === e.AO)
        i = n.aoMap ? this.getTexture(r).r.sub(1).mul(this.getFloat(`aoMapIntensity`)).add(1) : F(1);
      else if (r === e.LINE_DASH_OFFSET) i = n.dashOffset ? this.getFloat(r) : F(0);
      else {
        let e = this.getNodeType(t);
        i = this.getCache(r, e);
      }
      return i;
    }
  };
((P_.ALPHA_TEST = `alphaTest`),
  (P_.COLOR = `color`),
  (P_.OPACITY = `opacity`),
  (P_.SHININESS = `shininess`),
  (P_.SPECULAR = `specular`),
  (P_.SPECULAR_STRENGTH = `specularStrength`),
  (P_.SPECULAR_INTENSITY = `specularIntensity`),
  (P_.SPECULAR_COLOR = `specularColor`),
  (P_.REFLECTIVITY = `reflectivity`),
  (P_.ROUGHNESS = `roughness`),
  (P_.METALNESS = `metalness`),
  (P_.NORMAL = `normal`),
  (P_.CLEARCOAT = `clearcoat`),
  (P_.CLEARCOAT_ROUGHNESS = `clearcoatRoughness`),
  (P_.CLEARCOAT_NORMAL = `clearcoatNormal`),
  (P_.EMISSIVE = `emissive`),
  (P_.ROTATION = `rotation`),
  (P_.SHEEN = `sheen`),
  (P_.SHEEN_ROUGHNESS = `sheenRoughness`),
  (P_.ANISOTROPY = `anisotropy`),
  (P_.IRIDESCENCE = `iridescence`),
  (P_.IRIDESCENCE_IOR = `iridescenceIOR`),
  (P_.IRIDESCENCE_THICKNESS = `iridescenceThickness`),
  (P_.IOR = `ior`),
  (P_.TRANSMISSION = `transmission`),
  (P_.THICKNESS = `thickness`),
  (P_.ATTENUATION_DISTANCE = `attenuationDistance`),
  (P_.ATTENUATION_COLOR = `attenuationColor`),
  (P_.LINE_SCALE = `scale`),
  (P_.LINE_DASH_SIZE = `dashSize`),
  (P_.LINE_GAP_SIZE = `gapSize`),
  (P_.LINE_WIDTH = `linewidth`),
  (P_.LINE_DASH_OFFSET = `dashOffset`),
  (P_.POINT_SIZE = `size`),
  (P_.DISPERSION = `dispersion`),
  (P_.RETROREFLECTIVITY = `retroreflectivity`),
  (P_.LIGHT_MAP = `light`),
  (P_.AO = `ao`));
var F_ = ru(P_, P_.ALPHA_TEST),
  I_ = ru(P_, P_.COLOR),
  L_ = ru(P_, P_.SHININESS),
  R_ = ru(P_, P_.EMISSIVE),
  z_ = ru(P_, P_.OPACITY),
  B_ = ru(P_, P_.SPECULAR),
  V_ = ru(P_, P_.SPECULAR_INTENSITY),
  H_ = ru(P_, P_.SPECULAR_COLOR),
  U_ = ru(P_, P_.SPECULAR_STRENGTH),
  W_ = ru(P_, P_.REFLECTIVITY),
  G_ = ru(P_, P_.ROUGHNESS),
  K_ = ru(P_, P_.METALNESS),
  q_ = ru(P_, P_.NORMAL),
  J_ = ru(P_, P_.CLEARCOAT),
  Y_ = ru(P_, P_.CLEARCOAT_ROUGHNESS),
  X_ = ru(P_, P_.CLEARCOAT_NORMAL),
  Z_ = ru(P_, P_.ROTATION),
  Q_ = ru(P_, P_.SHEEN),
  $_ = ru(P_, P_.SHEEN_ROUGHNESS),
  ev = ru(P_, P_.ANISOTROPY),
  tv = ru(P_, P_.IRIDESCENCE),
  nv = ru(P_, P_.IRIDESCENCE_IOR),
  rv = ru(P_, P_.IRIDESCENCE_THICKNESS),
  iv = ru(P_, P_.TRANSMISSION),
  av = ru(P_, P_.THICKNESS),
  ov = ru(P_, P_.IOR),
  sv = ru(P_, P_.ATTENUATION_DISTANCE),
  cv = ru(P_, P_.ATTENUATION_COLOR),
  lv = ru(P_, P_.LINE_SCALE),
  uv = ru(P_, P_.LINE_DASH_SIZE),
  dv = ru(P_, P_.LINE_GAP_SIZE),
  fv = ru(P_, P_.LINE_WIDTH),
  pv = ru(P_, P_.LINE_DASH_OFFSET),
  mv = ru(P_, P_.POINT_SIZE),
  hv = ru(P_, P_.DISPERSION),
  gv = ru(P_, P_.RETROREFLECTIVITY),
  _v = ru(P_, P_.LIGHT_MAP),
  vv = ru(P_, P_.AO),
  yv = bd(new on())
    .onReference(function (e) {
      return e.material;
    })
    .onRenderUpdate(function ({ material: e }) {
      this.value.set(
        e.anisotropy * Math.cos(e.anisotropyRotation),
        e.anisotropy * Math.sin(e.anisotropyRotation),
      );
    }),
  bv = P((e) => e.context.setupModelViewProjection(), `vec4`)
    .once()()
    .toVarying(`v_modelViewProjection`),
  xv = class e extends al {
    static get type() {
      return `EventNode`;
    }
    constructor(t, n) {
      (super(`void`),
        (this.eventType = t),
        (this.callback = n),
        t === e.OBJECT
          ? (this.updateType = Xc.OBJECT)
          : t === e.MATERIAL
            ? (this.updateType = Xc.RENDER)
            : t === e.FRAME
              ? (this.updateType = Xc.FRAME)
              : t === e.AFTER_OBJECT
                ? (this.updateAfterType = Xc.OBJECT)
                : t === e.BEFORE_OBJECT
                  ? (this.updateBeforeType = Xc.OBJECT)
                  : t === e.BEFORE_MATERIAL
                    ? (this.updateBeforeType = Xc.RENDER)
                    : t === e.BEFORE_FRAME && (this.updateBeforeType = Xc.FRAME));
    }
    setup(t) {
      let { eventType: n, callback: r } = this;
      if (n === e.BEFORE_RENDER_PIPELINE) {
        let e = t.context.onBeforePipelineCallbacks;
        e && e.push(r);
      } else if (n === e.AFTER_RENDER_PIPELINE) {
        let e = t.context.onAfterPipelineCallbacks;
        e && e.push(r);
      }
      return super.setup(t);
    }
    update(e) {
      this.callback(e);
    }
    updateBefore(e) {
      this.callback(e);
    }
    updateAfter(e) {
      this.callback(e);
    }
  };
((xv.OBJECT = `object`),
  (xv.MATERIAL = `material`),
  (xv.FRAME = `frame`),
  (xv.AFTER_OBJECT = `afterObject`),
  (xv.BEFORE_OBJECT = `beforeObject`),
  (xv.BEFORE_MATERIAL = `beforeMaterial`),
  (xv.BEFORE_FRAME = `beforeFrame`),
  (xv.BEFORE_RENDER_PIPELINE = `beforeRenderPipeline`),
  (xv.AFTER_RENDER_PIPELINE = `afterRenderPipeline`));
var Sv = (e, t) => new xv(e, t).toStack(),
  Cv = (e) => Sv(xv.OBJECT, e),
  wv = (e) => Sv(xv.MATERIAL, e),
  Tv = (e) => Sv(xv.FRAME, e),
  Ev = (e) => Sv(xv.AFTER_OBJECT, e),
  Dv = (e) => Sv(xv.BEFORE_OBJECT, e),
  Ov = (e) => Sv(xv.BEFORE_MATERIAL, e),
  kv = (e) => Sv(xv.BEFORE_FRAME, e),
  Av = (e) => Sv(xv.BEFORE_RENDER_PIPELINE, e),
  jv = (e) => Sv(xv.AFTER_RENDER_PIPELINE, e),
  Mv = nu(
    class extends ol {
      static get type() {
        return `StorageArrayElementNode`;
      }
      constructor(e, t) {
        (super(e, t), (this.isStorageArrayElementNode = !0));
      }
      set storageBufferNode(e) {
        this.node = e;
      }
      get storageBufferNode() {
        return this.node;
      }
      getMemberType(e, t) {
        let n = this.storageBufferNode.structTypeNode;
        return n ? n.getMemberType(e, t) : `void`;
      }
      setup(e) {
        return (
          e.isAvailable(`storageBuffer`) === !1 && this.node.isPBO === !0 && e.setupPBO(this.node),
          super.setup(e)
        );
      }
      generate(e, t) {
        let n,
          r = e.isContextAssign();
        if (
          ((n =
            e.isAvailable(`storageBuffer`) === !1
              ? this.node.isPBO === !0 &&
                r !== !0 &&
                (this.node.value.isInstancedBufferAttribute || e.shaderStage !== `compute`)
                ? e.generatePBO(this)
                : this.node.build(e)
              : super.generate(e)),
          r !== !0)
        ) {
          let r = this.getNodeType(e);
          n = e.format(n, r, t);
        }
        return n;
      }
    },
  ).setParameterLength(2),
  Nv = class extends eh {
    static get type() {
      return `StorageBufferNode`;
    }
    constructor(e, t = null, n = 0) {
      let r,
        i = null;
      (t && t.isStructTypeNode
        ? ((r = `struct`),
          (i = t),
          (e.isStorageBufferAttribute || e.isStorageInstancedBufferAttribute) && (n = e.count))
        : t === null && (e.isStorageBufferAttribute || e.isStorageInstancedBufferAttribute)
          ? ((r = Lc(e.itemSize)), (n = e.count))
          : (r = t),
        super(e, r, n),
        (this.isStorageBufferNode = !0),
        (this.structTypeNode = i),
        (this.access = Qc.READ_WRITE),
        (this.isAtomic = !1),
        (this.isPBO = !1),
        (this._attribute = null),
        (this._varying = null),
        (this.global = !0),
        e.isStorageBufferAttribute !== !0 &&
          e.isStorageInstancedBufferAttribute !== !0 &&
          (e.isInstancedBufferAttribute
            ? (e.isStorageInstancedBufferAttribute = !0)
            : (e.isStorageBufferAttribute = !0)));
    }
    getHash(e) {
      let t;
      if (this.bufferCount === 0) {
        let n = e.globalCache.getData(this.value);
        (n === void 0 && ((n = { node: this }), e.globalCache.setData(this.value, n)), (t = n.node.id));
      } else t = this.id;
      return String(t);
    }
    getInputType() {
      return this.value.isIndirectStorageBufferAttribute ? `indirectStorageBuffer` : `storageBuffer`;
    }
    element(e) {
      return Mv(this, e);
    }
    setPBO(e) {
      return ((this.isPBO = e), this);
    }
    getPBO() {
      return this.isPBO;
    }
    setAccess(e) {
      return ((this.access = e), this);
    }
    toReadOnly() {
      return this.setAccess(Qc.READ_ONLY);
    }
    setAtomic(e) {
      return ((this.isAtomic = e), this);
    }
    toAtomic() {
      return this.setAtomic(!0);
    }
    getAttributeData() {
      return (
        this._attribute === null &&
          ((this._attribute = am(this.value)), (this._varying = Lp(this._attribute))),
        { attribute: this._attribute, varying: this._varying }
      );
    }
    generateNodeType(e) {
      if (this.structTypeNode !== null) return this.structTypeNode.getNodeType(e);
      if (e.isAvailable(`storageBuffer`) || e.isAvailable(`indirectStorageBuffer`))
        return super.generateNodeType(e);
      let { attribute: t } = this.getAttributeData();
      return t.getNodeType(e);
    }
    getMemberType(e, t) {
      return this.structTypeNode === null ? `void` : this.structTypeNode.getMemberType(e, t);
    }
    generate(e) {
      if (
        (this.structTypeNode !== null && this.structTypeNode.build(e),
        e.isAvailable(`storageBuffer`) || e.isAvailable(`indirectStorageBuffer`))
      )
        return super.generate(e);
      let { attribute: t, varying: n } = this.getAttributeData(),
        r = n.build(e);
      return (e.registerTransform(r, t), r);
    }
  },
  Pv = (e, t = null, n = 0) => new Nv(e, t, n),
  Fv = new WeakMap(),
  Iv = new WeakMap(),
  Lv = new WeakMap();
function Rv(e, t) {
  let n,
    r = Math.max(t.count, 1);
  if (t.isStorageInstancedBufferAttribute === !0) n = Pv(t, `mat4`, r).element(dm);
  else if (r * 16 * 4 <= e.getUniformBufferLimit()) n = th(t.array, `mat4`, r).element(dm);
  else {
    let e = Fv.get(t);
    e || ((e = new gc(t.array, 16, 1)), Fv.set(t, e));
    let r = t.usage === 35048 ? cm : sm;
    n = Ou(r(e, `vec4`, 16, 0), r(e, `vec4`, 16, 4), r(e, `vec4`, 16, 8), r(e, `vec4`, 16, 12));
  }
  return n;
}
function zv(e, t, n) {
  let r = Lv.get(e);
  if (r === void 0) {
    let i = t.clone();
    ((r = { previousInstanceMatrix: i, node: Rv(n, i) }), Lv.set(e, r));
  }
  return r.node;
}
var Bv = Pu(`vec3`, `vInstanceColor`),
  Vv = P(([e, t = null], n) => {
    let r = e.isStorageInstancedBufferAttribute === !0,
      i = t && t.isStorageInstancedBufferAttribute === !0,
      a = Rv(n, e),
      o = null;
    r || (Math.max(e.count, 1) * 16 * 4 > n.getUniformBufferLimit() && (o = Fv.get(e)));
    let s = null,
      c = null;
    if (t) {
      if (i) s = Pv(t, `vec3`, Math.max(t.count, 1)).element(dm);
      else {
        let e = Iv.get(t);
        (e || ((e = new aa(t.array, 3)), Iv.set(t, e)),
          (c = e),
          (s = R((t.usage === 35048 ? cm : sm)(e, `vec3`, 3, 0))));
      }
    }
    (o !== null || c !== null) &&
      kv(() => {
        (o !== null &&
          o.version !== e.version &&
          (o.clearUpdateRanges(),
          o.updateRanges.push(...e.updateRanges),
          e.clearUpdateRanges(),
          (o.version = e.version)),
          t &&
            c !== null &&
            c.version !== t.version &&
            (c.clearUpdateRanges(),
            c.updateRanges.push(...t.updateRanges),
            t.clearUpdateRanges(),
            (c.version = t.version)));
      });
    let l = a.mul(dg).xyz;
    if ((dg.assign(l), n.needsPreviousData())) {
      let t = n.object;
      Ev(({ object: t }) => {
        let { previousInstanceMatrix: n } = Lv.get(t);
        (n.array.set(e.array), (n.version = e.version));
        let r = Fv.get(n);
        r !== void 0 && (r.version = e.version);
      });
      let r = zv(t, e, n);
      fg.assign(r.mul(fg).xyz);
    }
    if (n.hasGeometryAttribute(`normal`)) {
      let e = kg(Sg, a);
      Sg.assign(e);
    }
    s !== null && Bv.assign(s);
  }, `void`),
  Hv = P(([e]) => {
    let { instanceMatrix: t, instanceColor: n } = e;
    Vv(t, n);
  }, `void`),
  Uv = new WeakMap(),
  Wv = P(([e, t]) => {
    let n = I(Hm(Xm(e), 0).x).toConst(),
      r = I(t);
    return Xm(e, gu(r.mod(n).toConst(), r.div(n).toConst()));
  }),
  Gv = P(([e, t]) => {
    let n = I(Hm(Xm(e), 0).x).toConst();
    return Xm(e, gu(I(t).mod(n).toConst(), I(t).div(n).toConst())).x;
  });
function Kv(e, t) {
  let n = I(Hm(Xm(e), 0).x).toConst(),
    r = F(t).mul(4).toInt().toConst(),
    i = r.mod(n).toConst(),
    a = r.div(n).toConst();
  return Ou(Xm(e, gu(i, a)), Xm(e, gu(i.add(1), a)), Xm(e, gu(i.add(2), a)), Xm(e, gu(i.add(3), a)));
}
function qv(e, t) {
  let n = Uv.get(e);
  if (n === void 0) {
    let { image: r, format: i, type: a } = e._matricesTexture,
      o = new ta(r.data.slice(), r.width, r.height, i, a);
    ((n = { previousMatricesTexture: o, node: Kv(o, t) }), Uv.set(e, n));
  }
  return n.node;
}
var Jv = Pu(`vec4`, `vBatchColor`),
  Yv = Pu(`uint`, `vBatchIndirectId`),
  Xv = P(([e], t) => {
    let n = t.getDrawIndex() === null ? dm : hm,
      r = Gv(e._indirectTexture, I(n));
    Yv.assign(r);
    let i = Kv(e._matricesTexture, r),
      a = e._colorsTexture;
    if (a !== null) {
      let e = Wv(a, r);
      Jv.assign(e);
    }
    let o = Du(i);
    if ((dg.assign(i.mul(dg)), t.needsPreviousData())) {
      Ev(({ object: e }) => {
        let t = Uv.get(e);
        (t.previousMatricesTexture.image.data.set(e._matricesTexture.image.data),
          (t.previousMatricesTexture.needsUpdate = !0));
      });
      let t = qv(e, r);
      fg.assign(t.mul(fg).xyz);
    }
    let s = Sg.div(R(o[0].dot(o[0]), o[1].dot(o[1]), o[2].dot(o[2]))),
      c = o.mul(s).xyz;
    (Sg.assign(c), t.hasGeometryAttribute(`tangent`) && f_.mulAssign(o));
  }, `void`),
  Zv = new WeakMap(),
  Qv = new WeakMap();
function $v(e) {
  return {
    element: (t) => {
      let n = I(Hm(e).x).toConst(),
        r = I(t).mul(4).toConst(),
        i = r.div(n).toConst(),
        a = r.sub(i.mul(n)).toConst();
      return Ou(e.load(gu(a, i)), e.load(gu(a.add(1), i)), e.load(gu(a.add(2), i)), e.load(gu(a.add(3), i)));
    },
  };
}
function ey(e, t) {
  let n;
  if (t.bones.length * 16 * 4 <= e.getUniformBufferLimit())
    n = Jg(`skeleton.boneMatrices`, `mat4`, t.bones.length);
  else {
    t.boneTexture === null && t.computeBoneTexture();
    let e = Jm(t.boneTexture);
    (Cv(({ object: t }) => {
      let n = t.skeleton;
      (n.boneTexture === null && n.computeBoneTexture(), (e.value = n.boneTexture));
    }),
      (n = $v(e)));
  }
  return n;
}
function ty(e, t, n, r, i, a) {
  let o = e.element(i.x),
    s = e.element(i.y),
    c = e.element(i.z),
    l = e.element(i.w),
    u = n.mul(t),
    d = Od(o.mul(a.x).mul(u), s.mul(a.y).mul(u), c.mul(a.z).mul(u), l.mul(a.w).mul(u));
  return r.mul(d).xyz;
}
function ny(e, t, n, r, i, a, o) {
  let s = e.element(a.x),
    c = e.element(a.y),
    l = e.element(a.z),
    u = e.element(a.w),
    d = Od(o.x.mul(s), o.y.mul(c), o.z.mul(l), o.w.mul(u));
  d = i.mul(d).mul(r);
  let f = Du(d);
  return { skinNormal: f.mul(t), skinTangent: f.mul(n) };
}
function ry(e, t, n, r, i, a) {
  let o = t.skeleton,
    s = Qv.get(o);
  if (s === void 0) {
    if ((o.update(), o.bones.length * 16 * 4 <= e.getUniformBufferLimit())) {
      let e = new Float32Array(o.boneMatrices);
      s = { previousBoneMatrices: e, previousBoneTexture: null, node: th(e, `mat4`, o.bones.length) };
    } else {
      o.boneTexture === null && o.computeBoneTexture();
      let { width: e, height: t } = o.boneTexture.image,
        n = new Float32Array(o.boneMatrices),
        r = new ta(n, e, t, j, S);
      ((r.needsUpdate = !0), (s = { previousBoneMatrices: n, previousBoneTexture: r, node: $v(Jm(r)) }));
    }
    Qv.set(o, s);
  }
  return ty(s.node, fg, n, r, i, a);
}
var iy = P(([e], t) => {
    let n = Bm(`skinIndex`, `uvec4`),
      r = Bm(`skinWeight`, `vec4`),
      i = qg(`bindMatrix`, `mat4`),
      a = qg(`bindMatrixInverse`, `mat4`),
      o = ey(t, e.skeleton);
    if (
      (Cv(({ object: e, frameId: t }) => {
        let n = e.skeleton;
        if (Zv.get(n) !== t) {
          Zv.set(n, t);
          let e = Qv.get(n);
          (e !== void 0 &&
            (e.previousBoneMatrices.set(n.boneMatrices),
            e.previousBoneTexture !== null && (e.previousBoneTexture.needsUpdate = !0)),
            n.update());
        }
      }),
      t.needsPreviousData())
    ) {
      let o = ry(t, e, i, a, n, r);
      fg.assign(o);
    }
    let s = ty(o, dg, i, a, n, r);
    if ((dg.assign(s), t.hasGeometryAttribute(`normal`))) {
      let { skinNormal: e, skinTangent: s } = ny(o, Sg, f_, i, a, n, r);
      (Sg.assign(e), t.hasGeometryAttribute(`tangent`) && f_.assign(s));
    }
  }, `void`),
  ay = P(([e, t = null], n) => {
    let r = Pv(new aa(e.geometry.getAttribute(`position`).array, 3), `vec3`)
        .setPBO(!0)
        .toReadOnly()
        .element(dm)
        .toVar(),
      i = Pv(new aa(new Uint32Array(e.geometry.getAttribute(`skinIndex`).array), 4), `uvec4`)
        .setPBO(!0)
        .toReadOnly()
        .element(dm)
        .toVar(),
      a = Pv(new aa(e.geometry.getAttribute(`skinWeight`).array, 4), `vec4`)
        .setPBO(!0)
        .toReadOnly()
        .element(dm)
        .toVar(),
      o = bd(e.bindMatrix, `mat4`),
      s = bd(e.bindMatrixInverse, `mat4`),
      c = th(e.skeleton.boneMatrices, `mat4`, e.skeleton.bones.length),
      l = e.skeleton;
    if (
      (Cv(({ frameId: e }) => {
        if (Zv.get(l) !== e) {
          Zv.set(l, e);
          let t = Qv.get(l);
          (t !== void 0 &&
            (t.previousBoneMatrices.set(l.boneMatrices),
            t.previousBoneTexture !== null && (t.previousBoneTexture.needsUpdate = !0)),
            l.update());
        }
      }),
      n.needsPreviousData())
    ) {
      let t = ry(n, e, o, s, i, a);
      fg.assign(t);
    }
    let u = ty(c, r, o, s, i, a);
    if ((t !== null && t.assign(u), n.hasGeometryAttribute(`normal`))) {
      let { skinNormal: e, skinTangent: t } = ny(c, Sg, f_, o, s, i, a);
      (Sg.assign(e), n.hasGeometryAttribute(`tangent`) && f_.assign(t));
    }
    return u;
  }),
  oy = class extends al {
    static get type() {
      return `LoopNode`;
    }
    constructor(e = []) {
      (super(`void`), (this.params = e));
    }
    getVarName(e) {
      return String.fromCharCode(105 + e);
    }
    getProperties(e) {
      let t = e.getNodeProperties(this);
      if (t.stackNode !== void 0) return t;
      let n = {},
        r = this._getInternalParams();
      for (let e = 0, t = r.length - 1; e < t; e++) {
        let t = r[e],
          i = (t.isNode !== !0 && t.name) || this.getVarName(e);
        n[i] = Em(i, (t.isNode !== !0 && t.type) || `int`);
      }
      let i = e.addStack(),
        a = r[r.length - 1](n);
      ((t.returnsNode = a.context({ nodeLoop: a })), (t.stackNode = i));
      let o = r[0];
      if (o.isNode !== !0 && typeof o.update == `function`) {
        let e = P(o.update)(n);
        t.updateNode = e.context({ nodeLoop: e });
      }
      return (e.removeStack(), t);
    }
    _getInternalParams() {
      let e = this.params;
      return typeof e[0] == `function` ? [mu(!0), e[0]] : e;
    }
    setup(e) {
      if ((this.getProperties(e), e.fnCall)) {
        let t = e.getDataFromNode(e.fnCall.shaderNode);
        t.hasLoop = !0;
      }
    }
    generate(e) {
      let t = this.getProperties(e),
        n = this._getInternalParams(),
        r = t.stackNode;
      for (let r = 0, i = n.length - 1; r < i; r++) {
        let i = n[r],
          a = !1,
          o = null,
          s = null,
          c = null,
          l = null,
          u = null,
          d = null;
        i.isNode
          ? i.getNodeType(e) === `bool`
            ? ((a = !0), (l = `bool`), (s = i.build(e, l)))
            : ((l = `int`), (c = this.getVarName(r)), (o = `0`), (s = i.build(e, l)), (u = `<`))
          : ((l = i.type || `int`),
            (c = i.name || this.getVarName(r)),
            (o = i.start),
            (s = i.end),
            (u = i.condition),
            (d = i.update),
            typeof o == `number` ? (o = e.generateConst(l, o)) : o && o.isNode && (o = o.build(e, l)),
            typeof s == `number` ? (s = e.generateConst(l, s)) : s && s.isNode && (s = s.build(e, l)),
            o !== void 0 && s === void 0
              ? ((o += ` - 1`), (s = `0`), (u = `>=`))
              : s !== void 0 && o === void 0 && ((o = `0`), (u = `<`)),
            u === void 0 && (u = Number(o) > Number(s) ? `>=` : `<`));
        let f;
        if (a) f = `while ( ${s} )`;
        else {
          let n = { start: o, end: s },
            r = n.start,
            i = n.end,
            a,
            p = () => (u.includes(`<`) ? `+=` : `-=`);
          if (d != null)
            switch (typeof d) {
              case `function`:
                a = e.flowStagesNode(t.updateNode, `void`).code.replace(/\t|;/g, ``);
                break;
              case `number`:
                a = c + ` ` + p() + ` ` + e.generateConst(l, d);
                break;
              case `string`:
                a = c + ` ` + d;
                break;
              default:
                d.isNode
                  ? (a = c + ` ` + p() + ` ` + d.build(e))
                  : (Dt(
                      `TSL: 'Loop( { update: ... } )' is not a function, string or number.`,
                      this.stackTrace,
                    ),
                    (a = `break /* invalid update */`));
            }
          else
            ((d = l === `int` || l === `uint` ? (u.includes(`<`) ? `++` : `--`) : p() + ` 1.`),
              (a = c + ` ` + d));
          f = `for ( ${e.getVar(l, c) + ` = ` + r}; ${c + ` ` + u + ` ` + i}; ${a} )`;
        }
        e.addFlowCode(
          (r === 0
            ? `
`
            : ``) +
            e.tab +
            f +
            ` {

`,
        ).addFlowTab();
      }
      let i = r.build(e, `void`);
      (t.returnsNode.build(e, `void`),
        e.removeFlowTab().addFlowCode(
          `
` +
            e.tab +
            i,
        ));
      for (let t = 0, r = n.length - 1; t < r; t++)
        e.addFlowCode(
          (t === 0 ? `` : e.tab) +
            `}

`,
        ).removeFlowTab();
      e.addFlowTab();
    }
  },
  sy = (...e) => new oy(tu(e, `int`)).toStack(),
  cy = () => Em(`continue`).toStack(),
  ly = () => Em(`break`).toStack(),
  uy = new WeakMap(),
  dy = new En(),
  fy = new WeakMap(),
  py = P(({ bufferMap: e, influence: t, stride: n, width: r, depth: i, offset: a }) => {
    let o = I(um).mul(n).add(a),
      s = o.div(r);
    return Xm(e, gu(o.sub(s.mul(r)), s))
      .depth(i)
      .xyz.mul(t);
  });
function my(e) {
  let t = e.morphAttributes.position !== void 0,
    n = e.morphAttributes.normal !== void 0,
    r = e.morphAttributes.color !== void 0,
    i = e.morphAttributes.position || e.morphAttributes.normal || e.morphAttributes.color,
    a = i === void 0 ? 0 : i.length,
    o = uy.get(e);
  if (o === void 0 || o.count !== a) {
    o !== void 0 && o.texture.dispose();
    let i = e.morphAttributes.position || [],
      s = e.morphAttributes.normal || [],
      c = e.morphAttributes.color || [],
      l = 0;
    (t === !0 && (l = 1), n === !0 && (l = 2), r === !0 && (l = 3));
    let u = e.attributes.position.count * l,
      d = 1,
      f = 4096;
    u > f && ((d = Math.ceil(u / f)), (u = f));
    let p = new Float32Array(u * d * 4 * a),
      m = new On(p, u, d, a);
    ((m.type = S), (m.needsUpdate = !0));
    let h = l * 4;
    for (let e = 0; e < a; e++) {
      let a = i[e],
        o = s[e],
        l = c[e],
        f = u * d * 4 * e;
      for (let e = 0; e < a.count; e++) {
        let i = e * h;
        (t === !0 &&
          (dy.fromBufferAttribute(a, e),
          (p[f + i + 0] = dy.x),
          (p[f + i + 1] = dy.y),
          (p[f + i + 2] = dy.z),
          (p[f + i + 3] = 0)),
          n === !0 &&
            (dy.fromBufferAttribute(o, e),
            (p[f + i + 4] = dy.x),
            (p[f + i + 5] = dy.y),
            (p[f + i + 6] = dy.z),
            (p[f + i + 7] = 0)),
          r === !0 &&
            (dy.fromBufferAttribute(l, e),
            (p[f + i + 8] = dy.x),
            (p[f + i + 9] = dy.y),
            (p[f + i + 10] = dy.z),
            (p[f + i + 11] = l.itemSize === 4 ? dy.w : 1)));
      }
    }
    ((o = { count: a, texture: m, stride: l, size: new on(u, d) }), uy.set(e, o));
    function g() {
      (m.dispose(), uy.delete(e), e.removeEventListener(`dispose`, g));
    }
    e.addEventListener(`dispose`, g);
  }
  return o;
}
var hy = P(([e]) => {
    let { geometry: t } = e,
      n = t.morphAttributes.position !== void 0,
      r = t.hasAttribute(`normal`) && t.morphAttributes.normal !== void 0,
      i = t.morphAttributes.position || t.morphAttributes.normal || t.morphAttributes.color,
      a = i === void 0 ? 0 : i.length;
    if (a === 0) return;
    let o = fy.get(e);
    (o === void 0 || o.count !== a) &&
      ((o = {
        base: bd(1),
        influences: e.morphTargetInfluences ? ih(e.morphTargetInfluences, `float`) : null,
        count: a,
      }),
      fy.set(e, o));
    let { base: s, influences: c } = o,
      { texture: l, stride: u, size: d } = my(t);
    (n === !0 && dg.mulAssign(s), r === !0 && Sg.mulAssign(s));
    let f = I(d.width);
    (sy(a, ({ i: t }) => {
      let i = F(0).toVar();
      (e.count > 1 && e.morphTexture !== null && e.morphTexture !== void 0
        ? i.assign(Xm(e.morphTexture, gu(I(t).add(1), I(dm))).r)
        : i.assign(c.element(t).toVar()),
        uu(i.notEqual(0), () => {
          (n === !0 &&
            dg.addAssign(py({ bufferMap: l, influence: i, stride: u, width: f, depth: t, offset: I(0) })),
            r === !0 &&
              Sg.addAssign(py({ bufferMap: l, influence: i, stride: u, width: f, depth: t, offset: I(1) })));
        }));
    }),
      Cv(({ object: e }) => {
        let { base: t, influences: n } = o;
        ((t.value = e.geometry.morphTargetsRelative
          ? 1
          : 1 - e.morphTargetInfluences.reduce((e, t) => e + t, 0)),
          n && ((n.array = e.morphTargetInfluences), n.update()));
      }));
  }, `void`),
  gy = class extends al {
    static get type() {
      return `LightingNode`;
    }
    constructor() {
      (super(`vec3`), (this.isLightingNode = !0));
    }
  },
  _y = class extends gy {
    static get type() {
      return `AONode`;
    }
    constructor(e = null) {
      (super(), (this.aoNode = e));
    }
    setup(e) {
      e.context.ambientOcclusion.mulAssign(this.aoNode);
    }
  },
  vy = nu(
    class extends Sp {
      static get type() {
        return `LightingContextNode`;
      }
      constructor(e, t = null, n = [], r = null, i = null) {
        (super(e),
          (this.lightingModel = t),
          (this.materialLightings = n),
          (this.backdropNode = r),
          (this.backdropAlphaNode = i),
          (this._value = null));
      }
      getContext() {
        let { materialLightings: e, backdropNode: t, backdropAlphaNode: n } = this,
          r = {
            directDiffuse: R().toVar(`directDiffuse`),
            directSpecular: R().toVar(`directSpecular`),
            indirectDiffuse: R().toVar(`indirectDiffuse`),
            indirectSpecular: R().toVar(`indirectSpecular`),
          };
        return {
          radiance: R().toVar(`radiance`),
          irradiance: R().toVar(`irradiance`),
          iblIrradiance: R().toVar(`iblIrradiance`),
          ambientOcclusion: F(1).toVar(`ambientOcclusion`),
          reflectedLight: r,
          materialLightings: e,
          backdrop: t,
          backdropAlpha: n,
        };
      }
      setup(e) {
        return (
          (this.value = this._value ||= this.getContext()),
          (this.value.lightingModel = this.lightingModel || e.context.lightingModel),
          super.setup(e)
        );
      }
    },
  ),
  yy = class extends gy {
    static get type() {
      return `IrradianceNode`;
    }
    constructor(e) {
      (super(), (this.node = e));
    }
    setup(e) {
      e.context.irradiance.addAssign(this.node);
    }
  },
  by = new on(),
  xy = class extends Km {
    static get type() {
      return `ViewportTextureNode`;
    }
    constructor(e = uh, t = null, n = null) {
      let r = null;
      (n === null ? ((r = new Va()), (r.minFilter = m), (n = r)) : (r = n),
        super(n, e, t),
        (this.generateMipmaps = !1),
        (this.defaultFramebuffer = r),
        (this.isOutputTextureNode = !0),
        (this.updateBeforeType = Xc.RENDER),
        (this._cacheTextures = new WeakMap()));
    }
    getTextureForReference(e = null) {
      let t, n;
      if (
        (this.referenceNode
          ? ((t = this.referenceNode.defaultFramebuffer), (n = this.referenceNode._cacheTextures))
          : ((t = this.defaultFramebuffer), (n = this._cacheTextures)),
        e === null)
      )
        return t;
      if (n.has(e) === !1) {
        let r = t.clone();
        n.set(e, r);
      }
      return n.get(e);
    }
    updateReference(e) {
      let t = e.renderer,
        n = t.getRenderTarget(),
        r = t.getCanvasTarget(),
        i = n || r;
      return ((this.value = this.getTextureForReference(i)), this.value);
    }
    updateBefore(e) {
      let t = e.renderer,
        n = t.getRenderTarget(),
        r = t.getCanvasTarget(),
        i = n || r;
      i === null
        ? t.getDrawingBufferSize(by)
        : i.getDrawingBufferSize
          ? i.getDrawingBufferSize(by)
          : by.set(i.width, i.height);
      let a = this.getTextureForReference(i);
      (a.image.width !== by.width || a.image.height !== by.height) &&
        ((a.image.width = by.width), (a.image.height = by.height), (a.needsUpdate = !0));
      let o = a.generateMipmaps;
      ((a.generateMipmaps = this.generateMipmaps), t.copyFramebufferToTexture(a), (a.generateMipmaps = o));
    }
    clone() {
      let e = new this.constructor(this.uvNode, this.levelNode, this.value);
      return ((e.generateMipmaps = this.generateMipmaps), e);
    }
  },
  Sy = nu(xy).setParameterLength(0, 3),
  Cy = nu(xy, null, null, { generateMipmaps: !0 }).setParameterLength(0, 3),
  wy = Cy(),
  Ty = (e = uh, t = null) => wy.sample(e, t),
  Ey = null,
  Dy = nu(
    class extends xy {
      static get type() {
        return `ViewportDepthTextureNode`;
      }
      constructor(e = uh, t = null, n = null) {
        (n === null && (Ey === null && (Ey = new Ka()), (n = Ey)), super(e, t, n));
      }
    },
  ).setParameterLength(0, 3),
  Oy = class e extends al {
    static get type() {
      return `ViewportDepthNode`;
    }
    constructor(e, t = null) {
      (super(`float`), (this.scope = e), (this.valueNode = t), (this.isViewportDepthNode = !0));
    }
    generate(t) {
      let { scope: n } = this;
      return n === e.DEPTH_BASE ? t.getFragDepth() : super.generate(t);
    }
    setup({ camera: t }) {
      let { scope: n } = this,
        r = this.valueNode,
        i = null;
      return (
        n === e.DEPTH_BASE
          ? r !== null && (i = Ly().assign(r))
          : n === e.DEPTH
            ? (i = t.isPerspectiveCamera ? My(hg.z, Mh, Nh) : ky(hg.z, Mh, Nh))
            : n === e.LINEAR_DEPTH &&
              (i = r === null ? ky(hg.z, Mh, Nh) : t.isPerspectiveCamera ? ky(Py(r, Mh, Nh), Mh, Nh) : r),
        i
      );
    }
  };
((Oy.DEPTH_BASE = `depthBase`), (Oy.DEPTH = `depth`), (Oy.LINEAR_DEPTH = `linearDepth`));
var ky = (e, t, n) => e.add(t).div(t.sub(n)),
  Ay = (e, t, n) => e.add(n).div(n.sub(t)),
  jy = P(([e, t, n], r) =>
    r.renderer.reversedDepthBuffer === !0 ? n.sub(t).mul(e).sub(n) : t.sub(n).mul(e).sub(t),
  ),
  My = (e, t, n) => t.add(e).mul(n).div(n.sub(t).mul(e)),
  Ny = (e, t, n) => t.mul(e.add(n)).div(e.mul(t.sub(n))),
  Py = P(([e, t, n], r) =>
    r.renderer.reversedDepthBuffer === !0
      ? t.mul(n).div(t.sub(n).mul(e).sub(t))
      : t.mul(n).div(n.sub(t).mul(e).sub(n)),
  ),
  Fy = (e, t, n) => {
    t = t.max(1e-6).toVar();
    let r = pf(e.negate().div(t)),
      i = pf(n.div(t));
    return r.div(i);
  },
  Iy = (e, t, n) => {
    let r = e.mul(ff(n.div(t)));
    return F(Math.E).pow(r).mul(t).negate();
  },
  Ly = nu(Oy, Oy.DEPTH_BASE),
  Ry = ru(Oy, Oy.DEPTH),
  zy = nu(Oy, Oy.LINEAR_DEPTH).setParameterLength(0, 1),
  By = zy(Dy());
Ry.assign = (e) => Ly(e);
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
function hb(e) {
  return e != null && e.height > 0;
}
function gb(e) {
  let t = e.target;
  t.removeEventListener(`dispose`, gb);
  let n = pb.get(t);
  n !== void 0 && (pb.delete(t), n.dispose());
}
function _b(e, t) {
  t === 303 ? (e.mapping = 301) : t === 304 && (e.mapping = 302);
}
var vb = nu(mb).setParameterLength(1),
  yb = class extends gy {
    static get type() {
      return `BasicEnvironmentNode`;
    }
    constructor(e = null) {
      (super(), (this.envNode = e));
    }
    setup(e) {
      e.context.environment = vb(this.envNode);
    }
  },
  bb = class extends gy {
    static get type() {
      return `BasicLightMapNode`;
    }
    constructor(e = null) {
      (super(), (this.lightMapNode = e));
    }
    setup(e) {
      let t = F(1 / Math.PI);
      e.context.irradianceLightMap = this.lightMapNode.mul(t);
    }
  },
  xb = class {
    start(e) {
      (e.lightsNode.setupLights(e, e.lightsNode.getLightNodes(e)), this.indirect(e));
    }
    finish() {}
    direct() {}
    directRectArea() {}
    indirect() {}
    ambientOcclusion() {}
  },
  Sb = class extends xb {
    constructor() {
      super();
    }
    indirect({ context: e }) {
      let t = e.ambientOcclusion,
        n = e.reflectedLight,
        r = e.irradianceLightMap;
      (n.indirectDiffuse.assign(Su(0)),
        r ? n.indirectDiffuse.addAssign(r) : n.indirectDiffuse.addAssign(Su(1, 1, 1, 0)),
        n.indirectDiffuse.mulAssign(t),
        n.indirectDiffuse.mulAssign(Fu.rgb));
    }
    finish(e) {
      let { material: t, context: n } = e,
        r = n.outgoingLight,
        i = e.context.environment;
      if (i)
        switch (t.combine) {
          case 0:
            r.rgb.assign(lp(r.rgb, r.rgb.mul(i.rgb), U_.mul(W_)));
            break;
          case 1:
            r.rgb.assign(lp(r.rgb, i.rgb, U_.mul(W_)));
            break;
          case 2:
            r.rgb.addAssign(i.rgb.mul(U_.mul(W_)));
            break;
          default:
            Et(`BasicLightingModel: Unsupported .combine value:`, t.combine);
        }
    }
  },
  Cb = new ki(),
  wb = class extends Zy {
    static get type() {
      return `MeshBasicNodeMaterial`;
    }
    constructor(e) {
      (super(),
        (this.isMeshBasicNodeMaterial = !0),
        (this.lights = !0),
        this.setDefaultValues(Cb),
        this.setValues(e));
    }
    setupNormal() {
      return yg(wg);
    }
    setupEnvironment(e) {
      let t = super.setupEnvironment(e);
      return t ? new yb(t) : null;
    }
    setupLightMap(e) {
      let t = null;
      return (e.material.lightMap && (t = new bb(_v)), t);
    }
    setupOutgoingLight() {
      return Fu.rgb;
    }
    setupLightingModel() {
      return new Sb();
    }
  },
  Tb = P(({ f0: e, f90: t, dotVH: n }) => {
    let r = n.mul(-5.55473).sub(6.98316).mul(n).exp2();
    return e.mul(r.oneMinus()).add(t.mul(r));
  }),
  Eb = P((e) => e.diffuseColor.mul(1 / Math.PI)),
  Db = () => F(0.25),
  Ob = P(({ dotNH: e }) =>
    ed
      .mul(F(0.5))
      .add(1)
      .mul(F(1 / Math.PI))
      .mul(e.pow(ed)),
  ),
  kb = P(({ lightDirection: e }) => {
    let t = e.add(gg).normalize(),
      n = Eg.dot(t).clamp(),
      r = Tb({ f0: Zu, f90: 1, dotVH: gg.dot(t).clamp() }),
      i = Db(),
      a = Ob({ dotNH: n });
    return r.mul(i).mul(a);
  }),
  Ab = class extends Sb {
    constructor(e = !0) {
      (super(), (this.specular = e));
    }
    direct({ lightDirection: e, lightColor: t, reflectedLight: n }) {
      let r = Eg.dot(e).clamp().mul(t);
      (n.directDiffuse.addAssign(r.mul(Eb({ diffuseColor: Fu.rgb }))),
        this.specular === !0 && n.directSpecular.addAssign(r.mul(kb({ lightDirection: e })).mul(U_)));
    }
    indirect(e) {
      let { ambientOcclusion: t, irradiance: n, reflectedLight: r } = e.context;
      (r.indirectDiffuse.addAssign(n.mul(Eb({ diffuseColor: Fu }))), r.indirectDiffuse.mulAssign(t));
    }
  },
  jb = new Io(),
  Mb = class extends Zy {
    static get type() {
      return `MeshLambertNodeMaterial`;
    }
    constructor(e) {
      (super(),
        (this.isMeshLambertNodeMaterial = !0),
        (this.lights = !0),
        this.setDefaultValues(jb),
        this.setValues(e));
    }
    setupEnvironment(e) {
      let t = super.setupEnvironment(e);
      return t ? new yb(t) : null;
    }
    setupLightingModel() {
      return new Ab(!1);
    }
  },
  Nb = new No(),
  Pb = class extends Zy {
    static get type() {
      return `MeshPhongNodeMaterial`;
    }
    constructor(e) {
      (super(),
        (this.isMeshPhongNodeMaterial = !0),
        (this.lights = !0),
        (this.shininessNode = null),
        (this.specularNode = null),
        this.setDefaultValues(Nb),
        this.setValues(e));
    }
    setupEnvironment(e) {
      let t = super.setupEnvironment(e);
      return t ? new yb(t) : null;
    }
    setupLightingModel() {
      return new Ab();
    }
    setupVariants() {
      let e = (this.shininessNode ? F(this.shininessNode) : L_).max(1e-4);
      ed.assign(e);
      let t = this.specularNode || B_;
      Zu.assign(t);
    }
  },
  Fb = P((e) => {
    if (e.geometry.hasAttribute(`normal`) === !1) return F(0);
    let t = wg.dFdx().abs().max(wg.dFdy().abs());
    return t.x.max(t.y).max(t.z);
  }),
  Ib = P((e) => {
    let { roughness: t } = e,
      n = Fb(),
      r = t.max(0.0525);
    return ((r = r.add(n)), (r = r.min(1)), r);
  }),
  Lb = P(({ alpha: e, dotNL: t, dotNV: n }) => {
    let r = e.pow2(),
      i = t.mul(r.add(r.oneMinus().mul(n.pow2())).sqrt()),
      a = n.mul(r.add(r.oneMinus().mul(t.pow2())).sqrt());
    return jd(0.5, i.add(a).max($d));
  }).setLayout({
    name: `V_GGX_SmithCorrelated`,
    type: `float`,
    inputs: [
      { name: `alpha`, type: `float` },
      { name: `dotNL`, type: `float` },
      { name: `dotNV`, type: `float` },
    ],
  }),
  Rb = P(({ alphaT: e, alphaB: t, dotTV: n, dotBV: r, dotTL: i, dotBL: a, dotNV: o, dotNL: s }) => {
    let c = s.mul(R(e.mul(n), t.mul(r), o).length()),
      l = o.mul(R(e.mul(i), t.mul(a), s).length());
    return jd(0.5, c.add(l).max($d));
  }).setLayout({
    name: `V_GGX_SmithCorrelated_Anisotropic`,
    type: `float`,
    inputs: [
      { name: `alphaT`, type: `float`, qualifier: `in` },
      { name: `alphaB`, type: `float`, qualifier: `in` },
      { name: `dotTV`, type: `float`, qualifier: `in` },
      { name: `dotBV`, type: `float`, qualifier: `in` },
      { name: `dotTL`, type: `float`, qualifier: `in` },
      { name: `dotBL`, type: `float`, qualifier: `in` },
      { name: `dotNV`, type: `float`, qualifier: `in` },
      { name: `dotNL`, type: `float`, qualifier: `in` },
    ],
  }),
  zb = P(({ alpha: e, dotNH: t }) => {
    let n = e.pow2(),
      r = t.pow2().mul(n.oneMinus()).oneMinus();
    return n.div(r.pow2()).mul(1 / Math.PI);
  }).setLayout({
    name: `D_GGX`,
    type: `float`,
    inputs: [
      { name: `alpha`, type: `float` },
      { name: `dotNH`, type: `float` },
    ],
  }),
  Bb = F(1 / Math.PI),
  Vb = P(({ alphaT: e, alphaB: t, dotNH: n, dotTH: r, dotBH: i }) => {
    let a = e.mul(t),
      o = R(t.mul(r), e.mul(i), a.mul(n)),
      s = o.dot(o),
      c = a.div(s);
    return Bb.mul(a.mul(c.pow2()));
  }).setLayout({
    name: `D_GGX_Anisotropic`,
    type: `float`,
    inputs: [
      { name: `alphaT`, type: `float`, qualifier: `in` },
      { name: `alphaB`, type: `float`, qualifier: `in` },
      { name: `dotNH`, type: `float`, qualifier: `in` },
      { name: `dotTH`, type: `float`, qualifier: `in` },
      { name: `dotBH`, type: `float`, qualifier: `in` },
    ],
  }),
  Hb = P(
    ({
      lightDirection: e,
      f0: t,
      f90: n,
      roughness: r,
      f: i,
      normalView: a = Eg,
      viewDirection: o = gg,
      USE_IRIDESCENCE: s,
      USE_ANISOTROPY: c,
    }) => {
      let l = r.pow2(),
        u = e.add(o).normalize(),
        d = a.dot(e).clamp(),
        f = a.dot(o).clamp(),
        p = a.dot(u).clamp(),
        m = Tb({ f0: t, f90: n, dotVH: o.dot(u).clamp() }),
        h,
        g;
      if ((Yl(s) && (m = Wu.mix(m, i)), Yl(c))) {
        let t = Yu.dot(e),
          n = Yu.dot(o),
          r = Yu.dot(u),
          i = Xu.dot(e),
          a = Xu.dot(o),
          s = Xu.dot(u);
        ((h = Rb({ alphaT: qu, alphaB: l, dotTV: n, dotBV: a, dotTL: t, dotBL: i, dotNV: f, dotNL: d })),
          (g = Vb({ alphaT: qu, alphaB: l, dotNH: p, dotTH: r, dotBH: s })));
      } else ((h = Lb({ alpha: l, dotNL: d, dotNV: f })), (g = zb({ alpha: l, dotNH: p })));
      return m.mul(h).mul(g);
    },
  ),
  Ub = new Uint16Array([
    12469, 15057, 12620, 14925, 13266, 14620, 13807, 14376, 14323, 13990, 14545, 13625, 14713, 13328, 14840,
    12882, 14931, 12528, 14996, 12233, 15039, 11829, 15066, 11525, 15080, 11295, 15085, 10976, 15082, 10705,
    15073, 10495, 13880, 14564, 13898, 14542, 13977, 14430, 14158, 14124, 14393, 13732, 14556, 13410, 14702,
    12996, 14814, 12596, 14891, 12291, 14937, 11834, 14957, 11489, 14958, 11194, 14943, 10803, 14921, 10506,
    14893, 10278, 14858, 9960, 14484, 14039, 14487, 14025, 14499, 13941, 14524, 13740, 14574, 13468, 14654,
    13106, 14743, 12678, 14818, 12344, 14867, 11893, 14889, 11509, 14893, 11180, 14881, 10751, 14852, 10428,
    14812, 10128, 14765, 9754, 14712, 9466, 14764, 13480, 14764, 13475, 14766, 13440, 14766, 13347, 14769,
    13070, 14786, 12713, 14816, 12387, 14844, 11957, 14860, 11549, 14868, 11215, 14855, 10751, 14825, 10403,
    14782, 10044, 14729, 9651, 14666, 9352, 14599, 9029, 14967, 12835, 14966, 12831, 14963, 12804, 14954,
    12723, 14936, 12564, 14917, 12347, 14900, 11958, 14886, 11569, 14878, 11247, 14859, 10765, 14828, 10401,
    14784, 10011, 14727, 9600, 14660, 9289, 14586, 8893, 14508, 8533, 15111, 12234, 15110, 12234, 15104,
    12216, 15092, 12156, 15067, 12010, 15028, 11776, 14981, 11500, 14942, 11205, 14902, 10752, 14861, 10393,
    14812, 9991, 14752, 9570, 14682, 9252, 14603, 8808, 14519, 8445, 14431, 8145, 15209, 11449, 15208, 11451,
    15202, 11451, 15190, 11438, 15163, 11384, 15117, 11274, 15055, 10979, 14994, 10648, 14932, 10343, 14871,
    9936, 14803, 9532, 14729, 9218, 14645, 8742, 14556, 8381, 14461, 8020, 14365, 7603, 15273, 10603, 15272,
    10607, 15267, 10619, 15256, 10631, 15231, 10614, 15182, 10535, 15118, 10389, 15042, 10167, 14963, 9787,
    14883, 9447, 14800, 9115, 14710, 8665, 14615, 8318, 14514, 7911, 14411, 7507, 14279, 7198, 15314, 9675,
    15313, 9683, 15309, 9712, 15298, 9759, 15277, 9797, 15229, 9773, 15166, 9668, 15084, 9487, 14995, 9274,
    14898, 8910, 14800, 8539, 14697, 8234, 14590, 7790, 14479, 7409, 14367, 7067, 14178, 6621, 15337, 8619,
    15337, 8631, 15333, 8677, 15325, 8769, 15305, 8871, 15264, 8940, 15202, 8909, 15119, 8775, 15022, 8565,
    14916, 8328, 14804, 8009, 14688, 7614, 14569, 7287, 14448, 6888, 14321, 6483, 14088, 6171, 15350, 7402,
    15350, 7419, 15347, 7480, 15340, 7613, 15322, 7804, 15287, 7973, 15229, 8057, 15148, 8012, 15046, 7846,
    14933, 7611, 14810, 7357, 14682, 7069, 14552, 6656, 14421, 6316, 14251, 5948, 14007, 5528, 15356, 5942,
    15356, 5977, 15353, 6119, 15348, 6294, 15332, 6551, 15302, 6824, 15249, 7044, 15171, 7122, 15070, 7050,
    14949, 6861, 14818, 6611, 14679, 6349, 14538, 6067, 14398, 5651, 14189, 5311, 13935, 4958, 15359, 4123,
    15359, 4153, 15356, 4296, 15353, 4646, 15338, 5160, 15311, 5508, 15263, 5829, 15188, 6042, 15088, 6094,
    14966, 6001, 14826, 5796, 14678, 5543, 14527, 5287, 14377, 4985, 14133, 4586, 13869, 4257, 15360, 1563,
    15360, 1642, 15358, 2076, 15354, 2636, 15341, 3350, 15317, 4019, 15273, 4429, 15203, 4732, 15105, 4911,
    14981, 4932, 14836, 4818, 14679, 4621, 14517, 4386, 14359, 4156, 14083, 3795, 13808, 3437, 15360, 122,
    15360, 137, 15358, 285, 15355, 636, 15344, 1274, 15322, 2177, 15281, 2765, 15215, 3223, 15120, 3451,
    14995, 3569, 14846, 3567, 14681, 3466, 14511, 3305, 14344, 3121, 14037, 2800, 13753, 2467, 15360, 0,
    15360, 1, 15359, 21, 15355, 89, 15346, 253, 15325, 479, 15287, 796, 15225, 1148, 15133, 1492, 15008, 1749,
    14856, 1882, 14685, 1886, 14506, 1783, 14324, 1608, 13996, 1398, 13702, 1183,
  ]),
  Wb = null,
  Gb = P(({ roughness: e, dotNV: t }) => {
    Wb === null &&
      ((Wb = new ta(Ub, 16, 16, re, C)),
      (Wb.name = `DFG_LUT`),
      (Wb.minFilter = f),
      (Wb.magFilter = f),
      (Wb.wrapS = s),
      (Wb.wrapT = s),
      (Wb.generateMipmaps = !1),
      (Wb.needsUpdate = !0));
    let n = hu(e, t);
    return Jm(Wb, n).rg;
  }),
  Kb = P((e) => {
    let { dotNV: t, specularColor: n, specularF90: r, roughness: i } = e,
      a = Gb({ dotNV: t, roughness: i });
    return n.mul(a.x).add(r.mul(a.y));
  }),
  qb = P(({ f: e, f90: t, dotVH: n }) => {
    let r = n.oneMinus().saturate(),
      i = r.mul(r),
      a = r.mul(i, i).clamp(0, 0.9999);
    return e.sub(R(t).mul(a)).div(a.oneMinus());
  }).setLayout({
    name: `Schlick_to_F0`,
    type: `vec3`,
    inputs: [
      { name: `f`, type: `vec3` },
      { name: `f90`, type: `float` },
      { name: `dotVH`, type: `float` },
    ],
  }),
  Jb = P(({ roughness: e, dotNH: t }) => {
    let n = e.pow2(),
      r = F(1).div(n),
      i = t.pow2().oneMinus().max(0.0078125);
    return F(2)
      .add(r)
      .mul(i.pow(r.mul(0.5)))
      .div(2 * Math.PI);
  }).setLayout({
    name: `D_Charlie`,
    type: `float`,
    inputs: [
      { name: `roughness`, type: `float` },
      { name: `dotNH`, type: `float` },
    ],
  }),
  Yb = P(({ dotNV: e, dotNL: t }) =>
    F(1)
      .div(F(4).mul(t.add(e).sub(t.mul(e))))
      .clamp(),
  ).setLayout({
    name: `V_Neubelt`,
    type: `float`,
    inputs: [
      { name: `dotNV`, type: `float` },
      { name: `dotNL`, type: `float` },
    ],
  }),
  Xb = P(({ lightDirection: e }) => {
    let t = e.add(gg).normalize(),
      n = Eg.dot(e).clamp(),
      r = Eg.dot(gg).clamp(),
      i = Jb({ roughness: Uu, dotNH: Eg.dot(t).clamp() }),
      a = Yb({ dotNV: r, dotNL: n });
    return Hu.mul(i).mul(a);
  }),
  Zb = P(({ N: e, V: t, roughness: n }) => {
    let r = hu(n, e.dot(t).saturate().oneMinus().sqrt());
    return (r.assign(r.mul(0.984375).add(0.0078125)), r);
  }).setLayout({
    name: `LTC_Uv`,
    type: `vec2`,
    inputs: [
      { name: `N`, type: `vec3` },
      { name: `V`, type: `vec3` },
      { name: `roughness`, type: `float` },
    ],
  }),
  Qb = P(({ f: e }) => {
    let t = e.length();
    return qf(t.mul(t).add(e.z).div(t.add(1)), 0);
  }).setLayout({ name: `LTC_ClippedSphereFormFactor`, type: `float`, inputs: [{ name: `f`, type: `vec3` }] }),
  $b = P(({ v1: e, v2: t }) => {
    let n = e.dot(t),
      r = n.abs().toVar(),
      i = r.mul(0.0145206).add(0.4965155).mul(r).add(0.8543985).toVar(),
      a = r.add(4.1616724).mul(r).add(3.417594).toVar(),
      o = i.div(a),
      s = n.greaterThan(0).select(o, qf(n.mul(n).oneMinus(), 1e-7).inverseSqrt().mul(0.5).sub(o));
    return e.cross(t).mul(s);
  }).setLayout({
    name: `LTC_EdgeVectorFormFactor`,
    type: `vec3`,
    inputs: [
      { name: `v1`, type: `vec3` },
      { name: `v2`, type: `vec3` },
    ],
  }),
  ex = P(({ N: e, V: t, P: n, mInv: r, p0: i, p1: a, p2: o, p3: s }) => {
    let c = a.sub(i).toVar(),
      l = s.sub(i).toVar(),
      u = c.cross(l),
      d = R().toVar();
    return (
      uu(u.dot(n.sub(i)).greaterThanEqual(0), () => {
        let c = t.sub(e.mul(t.dot(e))).normalize(),
          l = e.cross(c).negate(),
          u = r.mul(Du(c, l, e).transpose()).toVar(),
          f = u.mul(i.sub(n)).normalize().toVar(),
          p = u.mul(a.sub(n)).normalize().toVar(),
          m = u.mul(o.sub(n)).normalize().toVar(),
          h = u.mul(s.sub(n)).normalize().toVar(),
          g = R(0).toVar();
        (g.addAssign($b({ v1: f, v2: p })),
          g.addAssign($b({ v1: p, v2: m })),
          g.addAssign($b({ v1: m, v2: h })),
          g.addAssign($b({ v1: h, v2: f })),
          d.assign(R(Qb({ f: g }))));
      }),
      d
    );
  }).setLayout({
    name: `LTC_Evaluate`,
    type: `vec3`,
    inputs: [
      { name: `N`, type: `vec3` },
      { name: `V`, type: `vec3` },
      { name: `P`, type: `vec3` },
      { name: `mInv`, type: `mat3` },
      { name: `p0`, type: `vec3` },
      { name: `p1`, type: `vec3` },
      { name: `p2`, type: `vec3` },
      { name: `p3`, type: `vec3` },
    ],
  }),
  tx = P(({ P: e, p0: t, p1: n, p2: r, p3: i }) => {
    let a = n.sub(t).toVar(),
      o = i.sub(t).toVar(),
      s = a.cross(o),
      c = R().toVar();
    return (
      uu(s.dot(e.sub(t)).greaterThanEqual(0), () => {
        let a = t.sub(e).normalize().toVar(),
          o = n.sub(e).normalize().toVar(),
          s = r.sub(e).normalize().toVar(),
          l = i.sub(e).normalize().toVar(),
          u = R(0).toVar();
        (u.addAssign($b({ v1: a, v2: o })),
          u.addAssign($b({ v1: o, v2: s })),
          u.addAssign($b({ v1: s, v2: l })),
          u.addAssign($b({ v1: l, v2: a })),
          c.assign(R(Qb({ f: u.abs() }))));
      }),
      c
    );
  }).setLayout({
    name: `LTC_Evaluate_Volume`,
    type: `vec3`,
    inputs: [
      { name: `P`, type: `vec3` },
      { name: `p0`, type: `vec3` },
      { name: `p1`, type: `vec3` },
      { name: `p2`, type: `vec3` },
      { name: `p3`, type: `vec3` },
    ],
  }),
  nx = 1 / 6,
  rx = (e) => Ad(nx, Ad(e, Ad(e, e.negate().add(3)).sub(3)).add(1)),
  ix = (e) => Ad(nx, Ad(e, Ad(e, Ad(3, e).sub(6))).add(4)),
  ax = (e) => Ad(nx, Ad(e, Ad(e, Ad(-3, e).add(3)).add(3)).add(1)),
  ox = (e) => Ad(nx, ep(e, 3)),
  sx = (e) => rx(e).add(ix(e)),
  cx = (e) => ax(e).add(ox(e)),
  lx = (e) => Od(-1, ix(e).div(rx(e).add(ix(e)))),
  ux = (e) => Od(1, ox(e).div(ax(e).add(ox(e)))),
  dx = (e, t, n) => {
    let r = e.uvNode,
      i = Ad(r, t.zw).add(0.5),
      a = gf(i),
      o = yf(i),
      s = sx(o.x),
      c = cx(o.x),
      l = lx(o.x),
      u = ux(o.x),
      d = lx(o.y),
      f = ux(o.y),
      p = hu(a.x.add(l), a.y.add(d)).sub(0.5).mul(t.xy),
      m = hu(a.x.add(u), a.y.add(d)).sub(0.5).mul(t.xy),
      h = hu(a.x.add(l), a.y.add(f)).sub(0.5).mul(t.xy),
      g = hu(a.x.add(u), a.y.add(f)).sub(0.5).mul(t.xy),
      _ = sx(o.y).mul(Od(s.mul(e.sample(p).level(n)), c.mul(e.sample(m).level(n)))),
      v = cx(o.y).mul(Od(s.mul(e.sample(h).level(n)), c.mul(e.sample(g).level(n))));
    return _.add(v);
  },
  fx = P(([e, t]) => {
    let n = hu(e.size(I(t))),
      r = hu(e.size(I(t.add(1)))),
      i = jd(1, n),
      a = jd(1, r),
      o = dx(e, Su(i, n), gf(t)),
      s = dx(e, Su(a, r), _f(t));
    return yf(t).mix(o, s);
  }),
  px = P(([e, t]) => fx(e, t.mul(Um(e)))),
  mx = P(([e, t, n, r, i]) => {
    let a = R(fp(t.negate(), vf(e), jd(1, r))),
      o = R(Pf(i[0].xyz), Pf(i[1].xyz), Pf(i[2].xyz));
    return vf(a).mul(n.mul(o));
  }).setLayout({
    name: `getVolumeTransmissionRay`,
    type: `vec3`,
    inputs: [
      { name: `n`, type: `vec3` },
      { name: `v`, type: `vec3` },
      { name: `thickness`, type: `float` },
      { name: `ior`, type: `float` },
      { name: `modelMatrix`, type: `mat4` },
    ],
  }),
  hx = P(([e, t]) => e.mul(up(t.mul(2).sub(2), 0, 1))).setLayout({
    name: `applyIorToRoughness`,
    type: `float`,
    inputs: [
      { name: `roughness`, type: `float` },
      { name: `ior`, type: `float` },
    ],
  }),
  gx = Cy(),
  _x = Ty(),
  vx = P(([e, t, n], { material: r }) =>
    fx((r.side === 1 ? gx : _x).sample(e.mul(Bh.zw).add(Bh.xy).div(dh)), pf(Bh.z).mul(hx(t, n))),
  ),
  yx = P(([e, t, n]) => (uu(n.notEqual(0), () => uf(ff(t).negate().div(n).negate().mul(e))), R(1))).setLayout(
    {
      name: `volumeAttenuation`,
      type: `vec3`,
      inputs: [
        { name: `transmissionDistance`, type: `float` },
        { name: `attenuationColor`, type: `vec3` },
        { name: `attenuationDistance`, type: `float` },
      ],
    },
  ),
  bx = P(([e, t, n, r, i, a, o, s, c, l, u, d, f, p, m]) => {
    let h, g;
    if (m) {
      ((h = Su().toVar()), (g = R().toVar()));
      let i = u.sub(1).mul(m.mul(0.025)),
        a = R(u.sub(i), u, u.add(i));
      (sy({ start: 0, end: 3 }, ({ i }) => {
        let u = a.element(i),
          m = mx(e, t, d, u, s),
          _ = o.add(m),
          v = l.mul(c.mul(Su(_, 1))),
          y = hu(v.xy.div(v.w)).toVar();
        (y.addAssign(1), y.divAssign(2), y.assign(hu(y.x, y.y.oneMinus())));
        let b = vx(y, n, u);
        (h.element(i).assign(b.element(i)),
          h.a.addAssign(b.a),
          g.element(i).assign(r.element(i).mul(yx(Pf(m), f, p).element(i))));
      }),
        h.a.divAssign(3));
    } else {
      let i = mx(e, t, d, u, s),
        a = o.add(i),
        m = l.mul(c.mul(Su(a, 1))),
        _ = hu(m.xy.div(m.w)).toVar();
      (_.addAssign(1),
        _.divAssign(2),
        _.assign(hu(_.x, _.y.oneMinus())),
        (h = vx(_, n, u)),
        (g = r.mul(yx(Pf(i), f, p))));
    }
    let _ = g.rgb.mul(h.rgb),
      v = R(Kb({ dotNV: e.dot(t).clamp(), specularColor: i, specularF90: a, roughness: n })),
      y = g.r.add(g.g, g.b).div(3);
    return Su(v.oneMinus().mul(_), h.a.oneMinus().mul(y).oneMinus());
  }),
  xx = Du(
    3.2404542,
    -1.5371385,
    -0.4985314,
    -0.969266,
    1.8760108,
    0.041556,
    0.0556434,
    -0.2040259,
    1.0572252,
  ),
  Sx = (e) => {
    let t = e.sqrt();
    return R(1).add(t).div(R(1).sub(t));
  },
  Cx = (e, t) => e.sub(t).div(e.add(t)).pow2(),
  wx = (e, t) => {
    let n = e.mul(2 * Math.PI * 1e-9),
      r = R(54856e-17, 44201e-17, 52481e-17),
      i = R(1681e3, 1795300, 2208400),
      a = R(43278e5, 93046e5, 66121e5),
      o = F(9747e-17 * Math.sqrt(2 * Math.PI * 45282e5))
        .mul(n.mul(2239900).add(t.x).cos())
        .mul(n.pow2().mul(-45282e5).exp()),
      s = r
        .mul(a.mul(2 * Math.PI).sqrt())
        .mul(i.mul(n).add(t).cos())
        .mul(n.pow2().negate().mul(a).exp());
    return ((s = R(s.x.add(o), s.y, s.z).div(1.0685e-7)), xx.mul(s));
  },
  Tx = P(({ outsideIOR: e, eta2: t, cosTheta1: n, thinFilmThickness: r, baseF0: i }) => {
    let a = lp(e, t, pp(0, 0.03, r)),
      o = e.div(a).pow2().mul(n.pow2().oneMinus()).oneMinus();
    uu(o.lessThan(0), () => R(1));
    let s = o.sqrt(),
      c = Tb({ f0: Cx(a, e), f90: 1, dotVH: n }),
      l = c.oneMinus(),
      u = a.lessThan(e).select(Math.PI, 0),
      d = F(Math.PI).sub(u),
      f = Sx(i.clamp(0, 0.9999)),
      p = Tb({ f0: Cx(f, a.toVec3()), f90: 1, dotVH: s }),
      m = R(
        f.x.lessThan(a).select(Math.PI, 0),
        f.y.lessThan(a).select(Math.PI, 0),
        f.z.lessThan(a).select(Math.PI, 0),
      ),
      h = a.mul(r, s, 2),
      g = R(d).add(m),
      _ = c.mul(p).clamp(1e-5, 0.9999),
      v = _.sqrt(),
      y = l.pow2().mul(p).div(R(1).sub(_)),
      b = c.add(y).toVar(),
      x = y.sub(l).toVar();
    return (
      sy({ start: 1, end: 2, condition: `<=`, name: `m` }, ({ m: e }) => {
        x.mulAssign(v);
        let t = wx(F(e).mul(h), F(e).mul(g)).mul(2);
        b.addAssign(x.mul(t));
      }),
      b.max(R(0))
    );
  }).setLayout({
    name: `evalIridescence`,
    type: `vec3`,
    inputs: [
      { name: `outsideIOR`, type: `float` },
      { name: `eta2`, type: `float` },
      { name: `cosTheta1`, type: `float` },
      { name: `thinFilmThickness`, type: `float` },
      { name: `baseF0`, type: `vec3` },
    ],
  }),
  Ex = P(({ normal: e, viewDir: t, roughness: n }) => {
    let r = e.dot(t).saturate(),
      i = n.mul(n),
      a = n.add(0.1).reciprocal(),
      o = F(-1.9362).add(n.mul(1.0678)).add(i.mul(0.4573)).sub(a.mul(0.8469)),
      s = F(-0.6014).add(n.mul(0.5538)).sub(i.mul(0.467)).sub(a.mul(0.1255));
    return o.mul(r).add(s).exp().saturate();
  }),
  Dx = R(0.04),
  Ox = F(1),
  kx = class extends xb {
    constructor(e = !1, t = !1, n = !1, r = !1, i = !1, a = !1, o = !1) {
      (super(),
        (this.clearcoat = e),
        (this.sheen = t),
        (this.iridescence = n),
        (this.anisotropy = r),
        (this.transmission = i),
        (this.dispersion = a),
        (this.retroreflection = o),
        (this.clearcoatRadiance = null),
        (this.clearcoatSpecularDirect = null),
        (this.clearcoatSpecularIndirect = null),
        (this.sheenSpecularDirect = null),
        (this.sheenSpecularIndirect = null),
        (this.iridescenceFresnel = null),
        (this.iridescenceF0Dielectric = null),
        (this.iridescenceF0Metallic = null),
        (this.dfg = null),
        (this.multiScatteringCompensation = null));
    }
    start(e) {
      if (
        (this.clearcoat === !0 &&
          ((this.clearcoatRadiance = R().toVar(`clearcoatRadiance`)),
          (this.clearcoatSpecularDirect = R().toVar(`clearcoatSpecularDirect`)),
          (this.clearcoatSpecularIndirect = R().toVar(`clearcoatSpecularIndirect`))),
        this.sheen === !0 &&
          ((this.sheenSpecularDirect = R().toVar(`sheenSpecularDirect`)),
          (this.sheenSpecularIndirect = R().toVar(`sheenSpecularIndirect`))),
        this.iridescence === !0)
      ) {
        let e = Eg.dot(gg).clamp(),
          t = Tx({ outsideIOR: F(1), eta2: Gu, cosTheta1: e, thinFilmThickness: Ku, baseF0: Zu }),
          n = Tx({ outsideIOR: F(1), eta2: Gu, cosTheta1: e, thinFilmThickness: Ku, baseF0: Fu.rgb });
        ((this.iridescenceFresnel = lp(t, n, zu)),
          (this.iridescenceF0Dielectric = qb({ f: t, f90: 1, dotVH: e })),
          (this.iridescenceF0Metallic = qb({ f: n, f90: 1, dotVH: e })));
      }
      if (this.transmission === !0) {
        let t = pg,
          n = zh.sub(pg).normalize(),
          r = Dg,
          i = e.context;
        ((i.backdrop = bx(r, n, Ru, Iu, Qu, $u, t, Qh, Ih, Ph, ad, sd, ld, cd, this.dispersion ? ud : null)),
          (i.backdropAlpha = od),
          Fu.a.mulAssign(lp(1, i.backdrop.a, od)));
      }
      let t = Eg.dot(gg).clamp();
      this.dfg = Gb({ roughness: Ru, dotNV: t }).toConst(`dfg`);
      let n = this.dfg.x.add(this.dfg.y);
      ((this.multiScatteringCompensation = Qu.mul(n.reciprocal().sub(1))
        .add(1)
        .toConst(`multiScatteringCompensation`)),
        super.start(e));
    }
    computeMultiscattering(e, t, n, r, i = null) {
      let a = this.dfg,
        o = i ? Wu.mix(r, i) : r,
        s = o.mul(a.x).add(n.mul(a.y)),
        c = a.x.add(a.y).oneMinus(),
        l = o.add(o.oneMinus().mul(0.047619)),
        u = s.mul(l).div(c.mul(l).oneMinus());
      (e.addAssign(s), t.addAssign(u.mul(c)));
    }
    direct({ lightDirection: e, lightColor: t, reflectedLight: n }) {
      let r = Eg.dot(e).clamp().mul(t).toVar();
      if (this.sheen === !0) {
        this.sheenSpecularDirect.addAssign(r.mul(Xb({ lightDirection: e })));
        let t = Ex({ normal: Eg, viewDir: gg, roughness: Uu }),
          n = Ex({ normal: Eg, viewDir: e, roughness: Uu }),
          i = Hu.r.max(Hu.g).max(Hu.b).mul(t.max(n)).oneMinus();
        r.mulAssign(i);
      }
      if (this.clearcoat === !0) {
        let n = Og.dot(e).clamp().mul(t);
        this.clearcoatSpecularDirect.addAssign(
          n.mul(Hb({ lightDirection: e, f0: Dx, f90: Ox, roughness: Vu, normalView: Og })),
        );
      }
      let i = e.add(gg).normalize(),
        a = Tb({ f0: Zu, f90: $u, dotVH: gg.dot(i).clamp() }),
        o = Hb({
          lightDirection: e,
          f0: Qu,
          f90: 1,
          roughness: Ru,
          f: this.iridescenceFresnel,
          USE_IRIDESCENCE: this.iridescence,
          USE_ANISOTROPY: this.anisotropy,
        });
      if (this.retroreflection === !0) {
        let t = gg.negate().reflect(Eg),
          n = e.add(t).normalize(),
          r = Tb({ f0: Zu, f90: $u, dotVH: t.dot(n).clamp() }),
          i = Hb({
            lightDirection: e,
            viewDirection: t,
            f0: Qu,
            f90: 1,
            roughness: Ru,
            f: this.iridescenceFresnel,
            USE_IRIDESCENCE: this.iridescence,
            USE_ANISOTROPY: this.anisotropy,
          });
        ((a = lp(a, r, dd.clamp())), (o = lp(o, i, dd.clamp())));
      }
      (n.directDiffuse.addAssign(r.mul(Eb({ diffuseColor: Iu })).mul(a.oneMinus())),
        n.directSpecular.addAssign(r.mul(o).mul(this.multiScatteringCompensation)));
    }
    directRectArea({
      lightColor: e,
      lightPosition: t,
      halfWidth: n,
      halfHeight: r,
      reflectedLight: i,
      ltc_1: a,
      ltc_2: o,
    }) {
      let s = t.add(n).sub(r),
        c = t.sub(n).sub(r),
        l = t.sub(n).add(r),
        u = t.add(n).add(r),
        d = Eg,
        f = gg,
        p = hg.toVar(),
        m = Zb({ N: d, V: f, roughness: Ru }),
        h = a.sample(m).toVar(),
        g = o.sample(m).toVar(),
        _ = Du(R(h.x, 0, h.y), R(0, 1, 0), R(h.z, 0, h.w)).toVar(),
        v = Qu.mul(g.x).add($u.sub(Qu).mul(g.y)).toVar();
      if (
        (i.directSpecular.addAssign(
          e.mul(v).mul(ex({ N: d, V: f, P: p, mInv: _, p0: s, p1: c, p2: l, p3: u })),
        ),
        i.directDiffuse.addAssign(
          e
            .mul(Iu)
            .mul(ex({ N: d, V: f, P: p, mInv: Du(1, 0, 0, 0, 1, 0, 0, 0, 1), p0: s, p1: c, p2: l, p3: u })),
        ),
        this.clearcoat === !0)
      ) {
        let t = Og,
          n = Zb({ N: t, V: f, roughness: Vu }),
          r = a.sample(n),
          i = o.sample(n),
          d = Du(R(r.x, 0, r.y), R(0, 1, 0), R(r.z, 0, r.w)),
          m = Dx.mul(i.x).add(Ox.sub(Dx).mul(i.y));
        this.clearcoatSpecularDirect.addAssign(
          e.mul(m).mul(ex({ N: t, V: f, P: p, mInv: d, p0: s, p1: c, p2: l, p3: u })),
        );
      }
    }
    indirect(e) {
      (this.indirectDiffuse(e), this.indirectSpecular(e), this.ambientOcclusion(e));
    }
    indirectDiffuse(e) {
      let { irradiance: t, reflectedLight: n } = e.context,
        r = R().toVar(),
        i = R().toVar();
      this.computeMultiscattering(r, i, $u, Zu, this.iridescenceF0Dielectric);
      let a = t
        .mul(Eb({ diffuseColor: Iu }))
        .mul(r.add(i).oneMinus())
        .toVar();
      if (this.sheen === !0) {
        let e = Ex({ normal: Eg, viewDir: gg, roughness: Uu });
        this.sheenSpecularIndirect.addAssign(t.mul(Hu, e, 1 / Math.PI));
        let n = Hu.r.max(Hu.g).max(Hu.b).mul(e).oneMinus();
        a.mulAssign(n);
      }
      n.indirectDiffuse.addAssign(a);
    }
    indirectSpecular(e) {
      let { radiance: t, iblIrradiance: n, reflectedLight: r } = e.context;
      if (
        (this.sheen === !0 &&
          this.sheenSpecularIndirect.addAssign(
            n.mul(Hu, Ex({ normal: Eg, viewDir: gg, roughness: Uu }), 1 / Math.PI),
          ),
        this.clearcoat === !0)
      ) {
        let e = Kb({ dotNV: Og.dot(gg).clamp(), specularColor: Dx, specularF90: Ox, roughness: Vu });
        this.clearcoatSpecularIndirect.addAssign(this.clearcoatRadiance.mul(e));
      }
      let i = R().toVar(`singleScatteringDielectric`),
        a = R().toVar(`multiScatteringDielectric`),
        o = R().toVar(`singleScatteringMetallic`),
        s = R().toVar(`multiScatteringMetallic`);
      (this.computeMultiscattering(i, a, $u, Zu, this.iridescenceF0Dielectric),
        this.computeMultiscattering(o, s, $u, Fu.rgb, this.iridescenceF0Metallic));
      let c = lp(i, o, zu),
        l = lp(a, s, zu),
        u = i.add(a),
        d = Iu.mul(u.oneMinus()),
        f = n.mul(1 / Math.PI),
        p = t.mul(c).add(l.mul(f)).toVar(),
        m = d.mul(f).toVar();
      if (this.sheen === !0) {
        let e = Ex({ normal: Eg, viewDir: gg, roughness: Uu }),
          t = Hu.r.max(Hu.g).max(Hu.b).mul(e).oneMinus();
        (p.mulAssign(t), m.mulAssign(t));
      }
      (r.indirectSpecular.addAssign(p), r.indirectDiffuse.addAssign(m));
    }
    ambientOcclusion(e) {
      let { ambientOcclusion: t, reflectedLight: n } = e.context,
        r = Eg.dot(gg).clamp().add(t),
        i = Ru.mul(-16).oneMinus().negate().exp2(),
        a = t.sub(r.pow(i).oneMinus()).clamp();
      (this.clearcoat === !0 && this.clearcoatSpecularIndirect.mulAssign(t),
        this.sheen === !0 && this.sheenSpecularIndirect.mulAssign(t),
        n.indirectDiffuse.mulAssign(t),
        n.indirectSpecular.mulAssign(a));
    }
    finish({ context: e }) {
      let { outgoingLight: t } = e;
      if (this.clearcoat === !0) {
        let e = Tb({ dotVH: Og.dot(gg).clamp(), f0: Dx, f90: Ox }),
          n = t
            .mul(Bu.mul(e).oneMinus())
            .add(this.clearcoatSpecularDirect.add(this.clearcoatSpecularIndirect).mul(Bu));
        t.assign(n);
      }
      if (this.sheen === !0) {
        let e = t.add(this.sheenSpecularDirect, this.sheenSpecularIndirect);
        t.assign(e);
      }
    }
  },
  Ax = 2.399963229728653,
  jx = F(1),
  Mx = F(-2),
  Nx = F(0.8),
  Px = F(-1),
  Fx = F(0.4),
  Ix = F(2),
  Lx = F(0.305),
  Rx = F(3),
  zx = F(0.21),
  Bx = F(4),
  Vx = F(4),
  Hx = F(16),
  Ux = P(([e]) => {
    let t = R(Mf(e)).toVar(),
      n = F(-1).toVar();
    return (
      uu(t.x.greaterThan(t.z), () => {
        uu(t.x.greaterThan(t.y), () => {
          n.assign(xp(e.x.greaterThan(0), 0, 3));
        }).Else(() => {
          n.assign(xp(e.y.greaterThan(0), 1, 4));
        });
      }).Else(() => {
        uu(t.z.greaterThan(t.y), () => {
          n.assign(xp(e.z.greaterThan(0), 2, 5));
        }).Else(() => {
          n.assign(xp(e.y.greaterThan(0), 1, 4));
        });
      }),
      n
    );
  }).setLayout({ name: `getFace`, type: `float`, inputs: [{ name: `direction`, type: `vec3` }] }),
  Wx = P(([e, t]) => {
    let n = hu().toVar();
    return (
      uu(t.equal(0), () => {
        n.assign(hu(e.z, e.y).div(Mf(e.x)));
      })
        .ElseIf(t.equal(1), () => {
          n.assign(hu(e.x.negate(), e.z.negate()).div(Mf(e.y)));
        })
        .ElseIf(t.equal(2), () => {
          n.assign(hu(e.x.negate(), e.y).div(Mf(e.z)));
        })
        .ElseIf(t.equal(3), () => {
          n.assign(hu(e.z.negate(), e.y).div(Mf(e.x)));
        })
        .ElseIf(t.equal(4), () => {
          n.assign(hu(e.x.negate(), e.z).div(Mf(e.y)));
        })
        .Else(() => {
          n.assign(hu(e.x, e.y).div(Mf(e.z)));
        }),
      Ad(0.5, n.add(1))
    );
  }).setLayout({
    name: `getUV`,
    type: `vec2`,
    inputs: [
      { name: `direction`, type: `vec3` },
      { name: `face`, type: `float` },
    ],
  }),
  Gx = P(([e]) => {
    let t = F(0).toVar();
    return (
      uu(e.greaterThanEqual(Nx), () => {
        t.assign(jx.sub(e).mul(Px.sub(Mx)).div(jx.sub(Nx)).add(Mx));
      })
        .ElseIf(e.greaterThanEqual(Fx), () => {
          t.assign(Nx.sub(e).mul(Ix.sub(Px)).div(Nx.sub(Fx)).add(Px));
        })
        .ElseIf(e.greaterThanEqual(Lx), () => {
          t.assign(Fx.sub(e).mul(Rx.sub(Ix)).div(Fx.sub(Lx)).add(Ix));
        })
        .ElseIf(e.greaterThanEqual(zx), () => {
          t.assign(Lx.sub(e).mul(Bx.sub(Rx)).div(Lx.sub(zx)).add(Rx));
        })
        .Else(() => {
          t.assign(F(-2).mul(pf(Ad(1.16, e))));
        }),
      t
    );
  }).setLayout({ name: `roughnessToMip`, type: `float`, inputs: [{ name: `roughness`, type: `float` }] }),
  Kx = P(([e, t, n, r, i, a]) => {
    let o = F(n),
      s = R(t),
      c = up(Gx(o), Mx, a),
      l = yf(c),
      u = gf(c),
      d = R(qx(e, s, u, r, i, a)).toVar();
    return (
      uu(l.notEqual(0), () => {
        let t = R(qx(e, s, u.add(1), r, i, a)).toVar();
        d.assign(lp(d, t, l));
      }),
      d
    );
  }),
  qx = P(([e, t, n, r, i, a]) => {
    let o = F(n).toVar(),
      s = R(t),
      c = F(Ux(s)).toVar(),
      l = F(qf(Vx.sub(o), 0)).toVar();
    o.assign(qf(o, Vx));
    let u = F(df(o)).toVar(),
      d = hu(Wx(s, c).mul(u.sub(2)).add(1)).toVar();
    return (
      uu(c.greaterThan(2), () => {
        (d.y.addAssign(u), c.subAssign(3));
      }),
      d.x.addAssign(c.mul(u)),
      d.x.addAssign(l.mul(Ad(3, Hx))),
      d.y.addAssign(Ad(4, df(a).sub(u))),
      d.x.mulAssign(r),
      d.y.mulAssign(i),
      e.sample(d).grad(hu(), hu())
    );
  }),
  Jx = P(
    ({
      SAMPLES: e,
      sigma: t,
      outputDirection: n,
      mipInt: r,
      envMap: i,
      CUBEUV_TEXEL_WIDTH: a,
      CUBEUV_TEXEL_HEIGHT: o,
      CUBEUV_MAX_MIP: s,
    }) => {
      let c = R(0).toVar();
      return (
        uu(t.equal(0), () => {
          c.assign(qx(i, n, r, a, o, s));
        }).Else(() => {
          let l = vf($f(xp(Mf(n.z).lessThan(0.999), R(0, 0, 1), R(1, 0, 0)), n)).toVar(),
            u = $f(n, l).toVar(),
            d = Kf(t.mul(3), Math.PI),
            f = uf(d.mul(d).mul(-0.5).div(t.mul(t)))
              .oneMinus()
              .toVar(),
            p = F(0).toVar();
          (sy({ start: I(0), end: e }, ({ i: d }) => {
            let m = F(d).add(0.5).div(F(e)),
              h = t.mul(mf(ff(m.mul(f).oneMinus()).mul(-2))).toVar(),
              g = F(d).mul(Ax).toVar(),
              _ = l.mul(Sf(g)).add(u.mul(bf(g))),
              v = n.mul(Sf(h)).add(_.mul(bf(h))),
              y = bf(h).div(h).toVar();
            (c.addAssign(qx(i, v, r, a, o, s).mul(y)), p.addAssign(y));
          }),
            c.divAssign(p));
        }),
        Su(c, 1)
      );
    },
  ),
  Yx = P(([e]) => {
    let t = L(e).toVar();
    return (
      t.assign(t.shiftLeft(L(16)).bitOr(t.shiftRight(L(16)))),
      t.assign(
        t
          .bitAnd(L(1431655765))
          .shiftLeft(L(1))
          .bitOr(t.bitAnd(L(2863311530)).shiftRight(L(1))),
      ),
      t.assign(
        t
          .bitAnd(L(858993459))
          .shiftLeft(L(2))
          .bitOr(t.bitAnd(L(3435973836)).shiftRight(L(2))),
      ),
      t.assign(
        t
          .bitAnd(L(252645135))
          .shiftLeft(L(4))
          .bitOr(t.bitAnd(L(4042322160)).shiftRight(L(4))),
      ),
      t.assign(
        t
          .bitAnd(L(16711935))
          .shiftLeft(L(8))
          .bitOr(t.bitAnd(L(4278255360)).shiftRight(L(8))),
      ),
      F(t).mul(23283064365386963e-26)
    );
  }),
  Xx = P(([e, t]) => hu(F(e).div(F(t)), Yx(e))),
  Zx = P(([e, t, n]) => {
    let r = n.mul(n).toConst(),
      i = R(1, 0, 0).toConst(),
      a = $f(t, i).toConst(),
      o = mf(e.x).toConst(),
      s = Ad(2, 3.14159265359).mul(e.y).toConst(),
      c = o.mul(Sf(s)).toConst(),
      l = o.mul(bf(s)).toVar(),
      u = Ad(0.5, t.z.add(1)).toConst();
    l.assign(
      u
        .oneMinus()
        .mul(mf(c.mul(c).oneMinus()))
        .add(u.mul(l)),
    );
    let d = i
      .mul(c)
      .add(a.mul(l))
      .add(t.mul(mf(qf(0, c.mul(c).add(l.mul(l)).oneMinus()))));
    return vf(R(r.mul(d.x), r.mul(d.y), qf(0, d.z)));
  }),
  Qx = P(
    ({
      roughness: e,
      mipInt: t,
      envMap: n,
      N_immutable: r,
      GGX_SAMPLES: i,
      CUBEUV_TEXEL_WIDTH: a,
      CUBEUV_TEXEL_HEIGHT: o,
      CUBEUV_MAX_MIP: s,
    }) => {
      let c = R(r).toVar(),
        l = R(0).toVar(),
        u = F(0).toVar();
      return (
        uu(e.lessThan(0.001), () => {
          l.assign(qx(n, c, t, a, o, s));
        }).Else(() => {
          let r = vf($f(xp(Mf(c.z).lessThan(0.999), R(0, 0, 1), R(1, 0, 0)), c)).toVar(),
            d = $f(c, r).toVar();
          (sy({ start: L(0), end: i }, ({ i: f }) => {
            let p = Zx(Xx(f, i), R(0, 0, 1), e),
              m = vf(r.mul(p.x).add(d.mul(p.y)).add(c.mul(p.z))),
              h = vf(m.mul(Qf(c, m).mul(2)).sub(c)),
              g = qf(Qf(c, h), 0);
            uu(g.greaterThan(0), () => {
              let e = qx(n, h, t, a, o, s);
              (l.addAssign(e.mul(g)), u.addAssign(g));
            });
          }),
            uu(u.greaterThan(0), () => {
              l.assign(l.div(u));
            }));
        }),
        Su(l, 1)
      );
    },
  ),
  $x = 4,
  eS = 6,
  tS = 20,
  nS = 256,
  rS = new Bs(-1, 1, 1, -1, 0, 1),
  iS = new Fs(90, 1),
  aS = new dr(),
  oS = null,
  sS = 0,
  cS = 0,
  lS = new N(),
  uS = new N(),
  dS = new WeakMap(),
  fS = [3, 1, 5, 0, 4, 2],
  pS = Bm(`outputDirection`).normalize(),
  mS = class {
    constructor(e) {
      ((this._renderer = e),
        (this._pingPongRenderTarget = null),
        (this._lodMax = 0),
        (this._cubeSize = 0),
        (this._sizeLods = []),
        (this._lodMeshes = []),
        (this._blurMaterial = null),
        (this._ggxMaterial = null),
        (this._cubemapMaterial = null),
        (this._equirectMaterial = null),
        (this._backgroundBox = null));
    }
    get _hasInitialized() {
      return this._renderer.hasInitialized();
    }
    fromScene(e, t = 0, n = 0.1, r = 100, i = {}) {
      let { size: a = 256, position: o = lS, renderTarget: s = null } = i;
      if ((this._setSize(a), this._hasInitialized === !1))
        throw Error(
          `THREE.PMREMGenerator: .fromScene() called before the backend is initialized. Use "await renderer.init();" before using this method.`,
        );
      ((oS = this._renderer.getRenderTarget()),
        (sS = this._renderer.getActiveCubeFace()),
        (cS = this._renderer.getActiveMipmapLevel()));
      let c = s || this._allocateTarget(!0);
      return (
        this._init(c),
        this._sceneToCubeUV(e, n, r, c, o),
        t > 0 && this._blur(c, 0, 0, t),
        this._applyPMREM(c),
        this._cleanup(c),
        c
      );
    }
    async fromSceneAsync(e, t = 0, n = 0.1, r = 100, i = {}) {
      return (
        Ot(`PMREMGenerator: ".fromSceneAsync()" is deprecated. Use "await renderer.init()" instead.`),
        await this._renderer.init(),
        this.fromScene(e, t, n, r, i)
      );
    }
    fromEquirectangular(e, t = null) {
      if (this._hasInitialized === !1)
        throw Error(
          `THREE.PMREMGenerator: .fromEquirectangular() called before the backend is initialized. Use "await renderer.init();" before using this method.`,
        );
      return this._fromTexture(e, t);
    }
    async fromEquirectangularAsync(e, t = null) {
      return (
        Ot(
          `PMREMGenerator: ".fromEquirectangularAsync()" is deprecated. Use "await renderer.init()" instead.`,
        ),
        await this._renderer.init(),
        this._fromTexture(e, t)
      );
    }
    fromCubemap(e, t = null) {
      if (this._hasInitialized === !1)
        throw Error(
          `THREE.PMREMGenerator: .fromCubemap() called before the backend is initialized. Use "await renderer.init();" before using this method.`,
        );
      return this._fromTexture(e, t);
    }
    async fromCubemapAsync(e, t = null) {
      return (
        Ot(`PMREMGenerator: ".fromCubemapAsync()" is deprecated. Use "await renderer.init()" instead.`),
        await this._renderer.init(),
        this._fromTexture(e, t)
      );
    }
    async compileCubemapShader() {
      this._cubemapMaterial === null &&
        ((this._cubemapMaterial = bS()), await this._compileMaterial(this._cubemapMaterial));
    }
    async compileEquirectangularShader() {
      this._equirectMaterial === null &&
        ((this._equirectMaterial = xS()), await this._compileMaterial(this._equirectMaterial));
    }
    dispose() {
      (this._dispose(),
        this._cubemapMaterial !== null && this._cubemapMaterial.dispose(),
        this._equirectMaterial !== null && this._equirectMaterial.dispose(),
        this._backgroundBox !== null &&
          (this._backgroundBox.geometry.dispose(), this._backgroundBox.material.dispose()));
    }
    _setSizeFromTexture(e) {
      e.mapping === 301 || e.mapping === 302
        ? this._setSize(e.image.length === 0 ? 16 : e.image[0].width || e.image[0].image.width)
        : this._setSize(e.image.width / 4);
    }
    _setSize(e) {
      ((this._lodMax = Math.floor(Math.log2(e))), (this._cubeSize = 2 ** this._lodMax));
    }
    _dispose() {
      (this._blurMaterial !== null && this._blurMaterial.dispose(),
        this._ggxMaterial !== null && this._ggxMaterial.dispose(),
        this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose());
      for (let e = 0; e < this._lodMeshes.length; e++) this._lodMeshes[e].geometry.dispose();
    }
    _cleanup(e) {
      (this._renderer.setRenderTarget(oS, sS, cS),
        (e.scissorTest = !1),
        this._setViewport(e, 0, 0, e.width, e.height));
    }
    _fromTexture(e, t) {
      (this._setSizeFromTexture(e),
        (oS = this._renderer.getRenderTarget()),
        (sS = this._renderer.getActiveCubeFace()),
        (cS = this._renderer.getActiveMipmapLevel()));
      let n = t || this._allocateTarget(!1);
      return (this._init(n), this._textureToCubeUV(e, n), this._applyPMREM(n), this._cleanup(n), n);
    }
    _allocateTarget(e) {
      return gS(3 * Math.max(this._cubeSize, 112), 4 * this._cubeSize, e);
    }
    _init(e) {
      if (
        this._pingPongRenderTarget === null ||
        this._pingPongRenderTarget.width !== e.width ||
        this._pingPongRenderTarget.height !== e.height
      ) {
        (this._pingPongRenderTarget !== null && this._dispose(),
          (this._pingPongRenderTarget = gS(e.width, e.height)));
        let { _lodMax: t } = this;
        (({ lodMeshes: this._lodMeshes, sizeLods: this._sizeLods } = hS(t)),
          (this._blurMaterial = vS(t, e.width, e.height)),
          (this._ggxMaterial = yS(t, e.width, e.height)));
      }
    }
    async _compileMaterial(e) {
      let t = new Vi(new pi(), e);
      await this._renderer.compile(t, rS);
    }
    _sceneToCubeUV(e, t, n, r, i) {
      let a = iS;
      ((a.near = t), (a.far = n));
      let o = [1, 1, 1, 1, -1, 1],
        s = [1, -1, 1, -1, 1, -1],
        c = this._renderer,
        l = c.autoClear;
      (c.getClearColor(aS),
        (c.autoClear = !1),
        this._backgroundBox === null &&
          (this._backgroundBox = new Vi(
            new Ja(),
            new ki({ name: `PMREM.Background`, side: 1, depthWrite: !1, depthTest: !1 }),
          )));
      let u = this._backgroundBox,
        d = u.material,
        f = !1,
        p = e.background;
      (p ? p.isColor && (d.color.copy(p), (e.background = null), (f = !0)) : (d.color.copy(aS), (f = !0)),
        c.setRenderTarget(r),
        c.clear(),
        f && c.render(u, a));
      for (let t = 0; t < 6; t++) {
        let n = t % 3;
        n === 0
          ? (a.up.set(0, o[t], 0), a.position.set(i.x, i.y, i.z), a.lookAt(i.x + s[t], i.y, i.z))
          : n === 1
            ? (a.up.set(0, 0, o[t]), a.position.set(i.x, i.y, i.z), a.lookAt(i.x, i.y + s[t], i.z))
            : (a.up.set(0, o[t], 0), a.position.set(i.x, i.y, i.z), a.lookAt(i.x, i.y, i.z + s[t]));
        let l = this._cubeSize;
        (this._setViewport(r, n * l, t > 2 ? l : 0, l, l), c.render(e, a));
      }
      ((c.autoClear = l), (e.background = p));
    }
    _textureToCubeUV(e, t) {
      let n = this._renderer,
        r = e.mapping === 301 || e.mapping === 302;
      r
        ? this._cubemapMaterial === null && (this._cubemapMaterial = bS(e))
        : this._equirectMaterial === null && (this._equirectMaterial = xS(e));
      let i = r ? this._cubemapMaterial : this._equirectMaterial;
      i.fragmentNode.value = e;
      let a = this._lodMeshes[0];
      a.material = i;
      let o = this._cubeSize;
      (this._setViewport(t, 0, 0, 3 * o, 2 * o), n.setRenderTarget(t), n.render(a, rS));
    }
    _applyPMREM(e) {
      let t = this._renderer,
        n = t.autoClear;
      t.autoClear = !1;
      let r = this._lodMeshes.length;
      for (let t = 1; t < r; t++) this._applyGGXFilter(e, t - 1, t);
      t.autoClear = n;
    }
    _applyGGXFilter(e, t, n) {
      let r = this._renderer,
        i = this._pingPongRenderTarget,
        a = this._ggxMaterial,
        o = this._lodMeshes[n];
      o.material = a;
      let s = dS.get(a),
        c = n / (this._lodMeshes.length - 1),
        l = t / (this._lodMeshes.length - 1),
        u = Math.sqrt(c * c - l * l) * (c * 1.25),
        { _lodMax: d } = this,
        f = this._sizeLods[n],
        p = 3 * f * (n > d - $x ? n - d + $x : 0),
        m = 4 * (this._cubeSize - f);
      ((e.texture.frame = (e.texture.frame || 0) + 1),
        (s.envMap.value = e.texture),
        (s.roughness.value = u),
        (s.mipInt.value = d - t),
        this._setViewport(i, p, m, 3 * f, 2 * f),
        r.setRenderTarget(i),
        r.render(o, rS),
        (i.texture.frame = (i.texture.frame || 0) + 1),
        (s.envMap.value = i.texture),
        (s.roughness.value = 0),
        (s.mipInt.value = d - n),
        this._setViewport(e, p, m, 3 * f, 2 * f),
        r.setRenderTarget(e),
        r.render(o, rS));
    }
    _blur(e, t, n, r) {
      let i = this._pingPongRenderTarget,
        a = Math.min(r, Math.PI) / Math.SQRT2;
      (this._blurPass(e, i, t, n, a), this._blurPass(i, e, n, n, a));
    }
    _blurPass(e, t, n, r, i) {
      let a = this._renderer,
        o = this._blurMaterial,
        s = this._lodMeshes[r];
      s.material = o;
      let c = dS.get(o);
      ((e.texture.frame = (e.texture.frame || 0) + 1),
        (c.envMap.value = e.texture),
        (c.sigma.value = i),
        (c.mipInt.value = this._lodMax - n));
      let l = this._sizeLods[r],
        u = 3 * l * (r > this._lodMax - $x ? r - this._lodMax + $x : 0),
        d = 4 * (this._cubeSize - l);
      (this._setViewport(t, u, d, 3 * l, 2 * l), a.setRenderTarget(t), a.render(s, rS));
    }
    _setViewport(e, t, n, r, i) {
      this._renderer.isWebGLRenderer
        ? (e.viewport.set(t, e.height - i - n, r, i), e.scissor.set(t, e.height - i - n, r, i))
        : (e.viewport.set(t, n, r, i), e.scissor.set(t, n, r, i));
    }
  };
function hS(e) {
  let t = [],
    n = [],
    r = e,
    i = e - $x + 1 + eS;
  for (let e = 0; e < i; e++) {
    let e = 2 ** r;
    t.push(e);
    let i = 1 / (e - 2),
      a = -i,
      o = 1 + i,
      s = [a, a, o, a, o, o, a, a, o, o, a, o],
      c = new Float32Array(108),
      l = new Float32Array(108);
    for (let e = 0; e < 6; e++) {
      let t = ((e % 3) * 2) / 3 - 1,
        n = e > 2 ? 0 : -1,
        r = [t, n, 0, t + 2 / 3, n, 0, t + 2 / 3, n + 1, 0, t, n, 0, t + 2 / 3, n + 1, 0, t, n + 1, 0],
        i = fS[e];
      c.set(r, 18 * i);
      for (let e = 0; e < 6; e++) {
        let t = s[e * 2] * 2 - 1,
          n = s[e * 2 + 1] * 2 - 1;
        (i === 0
          ? uS.set(1, n, t)
          : i === 1
            ? uS.set(-t, 1, -n)
            : i === 2
              ? uS.set(-t, n, 1)
              : i === 3
                ? uS.set(-1, n, -t)
                : i === 4
                  ? uS.set(-t, -1, n)
                  : uS.set(t, n, -1),
          uS.toArray(l, (i * 6 + e) * 3));
      }
    }
    let u = new pi();
    (u.setAttribute(`position`, new Zr(c, 3)),
      u.setAttribute(`outputDirection`, new Zr(l, 3)),
      n.push(new Vi(u, null)),
      r > $x && r--);
  }
  return { lodMeshes: n, sizeLods: t };
}
function gS(e, t, n) {
  let r = new Dn(e, t, {
    magFilter: f,
    minFilter: f,
    generateMipmaps: !1,
    type: C,
    format: j,
    colorSpace: nt,
    depthBuffer: n,
  });
  return (
    (r.texture.mapping = 306),
    (r.texture.name = `PMREM.cubeUv`),
    (r.texture.isPMREMTexture = !0),
    (r.scissorTest = !0),
    r
  );
}
function _S(e) {
  let t = new Zy();
  return ((t.depthTest = !1), (t.depthWrite = !1), (t.blending = 0), (t.name = `PMREM_${e}`), t);
}
function vS(e, t, n) {
  let r = {
      envMap: Jm(),
      sigma: bd(0),
      mipInt: bd(0),
      CUBEUV_TEXEL_WIDTH: F(1 / t),
      CUBEUV_TEXEL_HEIGHT: F(1 / n),
      CUBEUV_MAX_MIP: F(e),
    },
    i = _S(`blur`);
  return ((i.fragmentNode = Jx({ ...r, outputDirection: pS, SAMPLES: I(tS) })), dS.set(i, r), i);
}
function yS(e, t, n) {
  let r = {
      envMap: Jm(),
      roughness: bd(0),
      mipInt: bd(0),
      CUBEUV_TEXEL_WIDTH: F(1 / t),
      CUBEUV_TEXEL_HEIGHT: F(1 / n),
      CUBEUV_MAX_MIP: F(e),
    },
    i = _S(`ggx`);
  return ((i.fragmentNode = Qx({ ...r, N_immutable: pS, GGX_SAMPLES: L(nS) })), dS.set(i, r), i);
}
function bS(e) {
  let t = _S(`cubemap`);
  return ((t.fragmentNode = Wg(e, pS)), t);
}
function xS(e) {
  let t = _S(`equirect`);
  return ((t.fragmentNode = Jm(e, ub(pS), 0)), t);
}
var SS = new WeakMap();
function CS(e) {
  let t = Math.log2(e) - 2,
    n = 1 / e;
  return { texelWidth: 1 / (3 * Math.max(2 ** t, 112)), texelHeight: n, maxMip: t };
}
function wS(e, t, n) {
  let r = TS(t),
    i = r.get(e);
  if ((i === void 0 ? -1 : i.pmremVersion) !== e.pmremVersion) {
    let t = e.image;
    if (e.isCubeTexture) {
      if (DS(t)) i = n.fromCubemap(e, i);
      else return null;
    } else if (OS(t)) i = n.fromEquirectangular(e, i);
    else return null;
    if (((i.pmremVersion = e.pmremVersion), r.has(e) === !1)) {
      let t = () => {
        e.removeEventListener(`dispose`, t);
        let n = r.get(e);
        n !== void 0 && (n.dispose(), r.delete(e));
      };
      e.addEventListener(`dispose`, t);
    }
    r.set(e, i);
  }
  return i.texture;
}
function TS(e) {
  let t = SS.get(e);
  return (t === void 0 && ((t = new WeakMap()), SS.set(e, t)), t);
}
var ES = class extends cl {
  static get type() {
    return `PMREMNode`;
  }
  constructor(e, t = null, n = null) {
    (super(`vec3`),
      (this._value = e),
      (this._pmrem = null),
      (this.uvNode = t),
      (this.levelNode = n),
      (this._generator = null));
    let r = new Tn();
    ((r.isRenderTargetTexture = !0),
      (this._texture = Jm(r)),
      (this._width = bd(0)),
      (this._height = bd(0)),
      (this._maxMip = bd(0)),
      (this.updateBeforeType = Xc.RENDER));
  }
  set value(e) {
    ((this._value = e), (this._pmrem = null));
  }
  get value() {
    return this._value;
  }
  updateFromTexture(e) {
    let t = CS(e.image.height);
    ((this._texture.value = e),
      (this._width.value = t.texelWidth),
      (this._height.value = t.texelHeight),
      (this._maxMip.value = t.maxMip));
  }
  updateBefore(e) {
    let t = this._pmrem,
      n = t ? t.pmremVersion : -1,
      r = this._value;
    n !== r.pmremVersion &&
      ((t = r.isPMREMTexture === !0 || r.mapping === 306 ? r : wS(r, e.renderer, this._generator)),
      t !== null && ((this._pmrem = t), this.updateFromTexture(t)));
  }
  setup(e) {
    (this._generator === null && (this._generator = new mS(e.renderer)), this.updateBefore(e));
    let t = this.uvNode;
    (t === null && e.context.getUV && (t = e.context.getUV(this, e)),
      (t =
        this._pmrem === null || this._pmrem.isRenderTargetTexture
          ? Lg.mul(R(t.x, t.y.negate(), t.z))
          : Lg.mul(t)));
    let n = this.levelNode;
    return (
      n === null && e.context.getTextureLevel && (n = e.context.getTextureLevel(this)),
      Kx(this._texture, t, n, this._width, this._height, this._maxMip)
    );
  }
  dispose() {
    (super.dispose(), this._generator !== null && this._generator.dispose());
  }
};
function DS(e) {
  if (e == null) return !1;
  let t = 0;
  for (let n = 0; n < 6; n++) e[n] !== void 0 && t++;
  return t === 6;
}
function OS(e) {
  return e != null && e.height > 0;
}
var kS = nu(ES).setParameterLength(1, 3),
  AS = new WeakMap(),
  jS = class extends gy {
    static get type() {
      return `EnvironmentNode`;
    }
    constructor(e = null) {
      (super(), (this.envNode = e));
    }
    setup(e) {
      let { material: t } = e,
        n = this.envNode;
      if (n.isTextureNode || n.isMaterialReferenceNode) {
        let r = n.isTextureNode ? n.value : t[n.property],
          i = this._getPMREMNodeCache(e.renderer),
          a = i.get(r);
        (a === void 0 && ((a = kS(r)), i.set(r, a)), (n = a));
      }
      let r = t.useAnisotropy === !0 || t.anisotropy > 0 ? C_ : Eg,
        i = bm(n.context(MS(Ru, r)).mul(Ig));
      if (t.useRetroreflection === !0 || t.retroreflectivity > 0) {
        let e = bm(n.context(NS(Ru, r)).mul(Ig));
        i = dd.clamp().mix(i, e);
      }
      let a = bm(n.context(PS(Dg)).mul(Math.PI).mul(Ig));
      (e.context.radiance.addAssign(i), e.context.iblIrradiance.addAssign(a));
      let o = e.context.lightingModel.clearcoatRadiance;
      if (o) {
        let e = bm(n.context(MS(Vu, Og)).mul(Ig));
        o.addAssign(e);
      }
    }
    _getPMREMNodeCache(e) {
      let t = AS.get(e);
      return (t === void 0 && ((t = new WeakMap()), AS.set(e, t)), t);
    }
  },
  MS = (e, t) => {
    let n = null;
    return {
      getUV: () => (
        n === null &&
          ((n = gg.negate().reflect(t)), (n = rp(e).mix(n, t).normalize()), (n = n.transformDirection(Lh))),
        n
      ),
      getTextureLevel: () => e,
    };
  },
  NS = (e, t) => {
    let n = null;
    return {
      getUV: () => (n === null && ((n = rp(e).mix(gg, t).normalize()), (n = n.transformDirection(Lh))), n),
      getTextureLevel: () => e,
    };
  },
  PS = (e) => ({ getUV: () => e, getTextureLevel: () => F(1) }),
  FS = new jo(),
  IS = class extends Zy {
    static get type() {
      return `MeshStandardNodeMaterial`;
    }
    constructor(e) {
      (super(),
        (this.isMeshStandardNodeMaterial = !0),
        (this.lights = !0),
        (this.emissiveNode = null),
        (this.metalnessNode = null),
        (this.roughnessNode = null),
        this.setDefaultValues(FS),
        this.setValues(e));
    }
    setupEnvironment(e) {
      let t = super.setupEnvironment(e);
      return (t === null && e.environmentNode && (t = e.environmentNode), t ? new jS(t) : null);
    }
    setupLightingModel() {
      return new kx();
    }
    setupSpecular() {
      let e = lp(R(0.04), Fu.rgb, zu);
      (Zu.assign(R(0.04)), Qu.assign(e), $u.assign(1));
    }
    setupVariants() {
      let e = this.metalnessNode ? F(this.metalnessNode) : K_;
      zu.assign(e);
      let t = this.roughnessNode ? F(this.roughnessNode) : G_;
      ((t = Ib({ roughness: t })), Ru.assign(t), this.setupSpecular(), Iu.assign(Fu.rgb.mul(e.oneMinus())));
    }
  },
  LS = new Mo(),
  RS = class extends IS {
    static get type() {
      return `MeshPhysicalNodeMaterial`;
    }
    constructor(e) {
      (super(),
        (this.isMeshPhysicalNodeMaterial = !0),
        (this.clearcoatNode = null),
        (this.clearcoatRoughnessNode = null),
        (this.clearcoatNormalNode = null),
        (this.sheenNode = null),
        (this.sheenRoughnessNode = null),
        (this.iridescenceNode = null),
        (this.iridescenceIORNode = null),
        (this.iridescenceThicknessNode = null),
        (this.specularIntensityNode = null),
        (this.specularColorNode = null),
        (this.iorNode = null),
        (this.transmissionNode = null),
        (this.thicknessNode = null),
        (this.attenuationDistanceNode = null),
        (this.attenuationColorNode = null),
        (this.dispersionNode = null),
        (this.retroreflectivityNode = null),
        (this.anisotropyNode = null),
        this.setDefaultValues(LS),
        this.setValues(e));
    }
    get useClearcoat() {
      return this.clearcoat > 0 || this.clearcoatNode !== null;
    }
    get useIridescence() {
      return this.iridescence > 0 || this.iridescenceNode !== null;
    }
    get useSheen() {
      return this.sheen > 0 || this.sheenNode !== null;
    }
    get useAnisotropy() {
      return this.anisotropy > 0 || this.anisotropyNode !== null;
    }
    get useTransmission() {
      return this.transmission > 0 || this.transmissionNode !== null;
    }
    get useDispersion() {
      return this.dispersion > 0 || this.dispersionNode !== null;
    }
    get useRetroreflection() {
      return this.retroreflectivity > 0 || this.retroreflectivityNode !== null;
    }
    setupSpecular() {
      let e = this.iorNode ? F(this.iorNode) : ov,
        t = this.specularColorNode ? R(this.specularColorNode) : H_,
        n = this.specularIntensityNode ? F(this.specularIntensityNode) : V_;
      (ad.assign(e),
        Zu.assign(Kf(tp(ad.sub(1).div(ad.add(1))).mul(t), R(1)).mul(n)),
        Qu.assign(lp(Zu, Fu.rgb, zu)),
        $u.assign(lp(n, 1, zu)));
    }
    setupLightingModel() {
      return new kx(
        this.useClearcoat,
        this.useSheen,
        this.useIridescence,
        this.useAnisotropy,
        this.useTransmission,
        this.useDispersion,
        this.useRetroreflection,
      );
    }
    setupVariants(e) {
      if ((super.setupVariants(e), this.useClearcoat)) {
        let e = this.clearcoatNode ? F(this.clearcoatNode) : J_,
          t = this.clearcoatRoughnessNode ? F(this.clearcoatRoughnessNode) : Y_;
        (Bu.assign(e), Vu.assign(Ib({ roughness: t })));
      }
      if (this.useSheen) {
        let e = this.sheenNode ? R(this.sheenNode) : Q_,
          t = this.sheenRoughnessNode ? F(this.sheenRoughnessNode) : $_;
        (Hu.assign(e), Uu.assign(t));
      }
      if (this.useRetroreflection) {
        let e = this.retroreflectivityNode ? F(this.retroreflectivityNode) : gv;
        dd.assign(e);
      }
      if (this.useIridescence) {
        let e = this.iridescenceNode ? F(this.iridescenceNode) : tv,
          t = this.iridescenceIORNode ? F(this.iridescenceIORNode) : nv,
          n = this.iridescenceThicknessNode ? F(this.iridescenceThicknessNode) : rv;
        (Wu.assign(e), Gu.assign(t), Ku.assign(n));
      }
      if (this.useAnisotropy) {
        let e = (this.anisotropyNode ? hu(this.anisotropyNode) : ev).toVar();
        (Ju.assign(e.length()),
          uu(Ju.equal(0), () => {
            e.assign(hu(1, 0));
          }).Else(() => {
            (e.divAssign(hu(Ju)), Ju.assign(Ju.saturate()));
          }),
          qu.assign(Ju.pow2().mix(Ru.pow2(), 1)),
          Yu.assign(b_[0].mul(e.x).add(b_[1].mul(e.y))),
          Xu.assign(b_[1].mul(e.x).sub(b_[0].mul(e.y))));
      }
      if (this.useTransmission) {
        let e = this.transmissionNode ? F(this.transmissionNode) : iv,
          t = this.thicknessNode ? F(this.thicknessNode) : av,
          n = this.attenuationDistanceNode ? F(this.attenuationDistanceNode) : sv,
          r = this.attenuationColorNode ? R(this.attenuationColorNode) : cv;
        if ((od.assign(e), sd.assign(t), cd.assign(n), ld.assign(r), this.useDispersion)) {
          let e = this.dispersionNode ? F(this.dispersionNode) : hv;
          ud.assign(e);
        }
      }
    }
    setupClearcoatNormal() {
      return this.clearcoatNormalNode ? R(this.clearcoatNormalNode) : X_;
    }
    setup(e) {
      ((e.context.setupClearcoatNormal = () => Ip(this.setupClearcoatNormal(e), `NORMAL`, `vec3`)),
        super.setup(e));
    }
  },
  zS = P(({ normal: e, lightDirection: t, builder: n }) => {
    let r = hu(e.dot(t).mul(0.5).add(0.5), 0);
    if (n.material.gradientMap) return R(Xg(`gradientMap`, `texture`).context({ getUV: () => r }).r);
    {
      let e = r.fwidth().mul(0.5);
      return lp(R(0.7), R(1), pp(F(0.7).sub(e.x), F(0.7).add(e.x), r.x));
    }
  }),
  BS = class extends xb {
    direct({ lightDirection: e, lightColor: t, reflectedLight: n }, r) {
      let i = zS({ normal: Eg, lightDirection: e, builder: r }).mul(t);
      n.directDiffuse.addAssign(i.mul(Eb({ diffuseColor: Fu.rgb })));
    }
    indirect(e) {
      let { ambientOcclusion: t, irradiance: n, reflectedLight: r } = e.context;
      (r.indirectDiffuse.addAssign(n.mul(Eb({ diffuseColor: Fu }))), r.indirectDiffuse.mulAssign(t));
    }
  },
  VS = new Po(),
  HS = class extends Zy {
    static get type() {
      return `MeshToonNodeMaterial`;
    }
    constructor(e) {
      (super(),
        (this.isMeshToonNodeMaterial = !0),
        (this.lights = !0),
        this.setDefaultValues(VS),
        this.setValues(e));
    }
    setupLightingModel() {
      return new BS();
    }
  },
  US = P(() => {
    let e = R(gg.z, 0, gg.x.negate()).normalize(),
      t = gg.cross(e);
    return hu(e.dot(Eg), t.dot(Eg)).mul(0.495).add(0.5);
  })
    .once([`NORMAL`, `VERTEX`])()
    .toVar(`matcapUV`),
  WS = new Lo(),
  GS = class extends Zy {
    static get type() {
      return `MeshMatcapNodeMaterial`;
    }
    constructor(e) {
      (super(), (this.isMeshMatcapNodeMaterial = !0), this.setDefaultValues(WS), this.setValues(e));
    }
    setupVariants(e) {
      let t = US,
        n;
      ((n = e.material.matcap ? Xg(`matcap`, `texture`).context({ getUV: () => t }) : R(lp(0.2, 0.8, t.y))),
        Fu.rgb.mulAssign(n.rgb));
    }
  },
  KS = nu(
    class extends cl {
      static get type() {
        return `RotateNode`;
      }
      constructor(e, t, n = `XYZ`) {
        (super(), (this.positionNode = e), (this.rotationNode = t), (this._order = n));
      }
      customCacheKey() {
        return Mc(this._order);
      }
      setOrder(e) {
        return ((this._order = e), this);
      }
      getOrder() {
        return this._order;
      }
      generateNodeType(e) {
        return this.positionNode.getNodeType(e);
      }
      setup(e) {
        let { rotationNode: t, positionNode: n } = this;
        if (this.getNodeType(e) === `vec2`) {
          let e = t.cos(),
            r = t.sin();
          return Eu(e, r, r.negate(), e).mul(n);
        }
        {
          let e = t,
            r = this._order,
            i = {
              X: Ou(
                Su(1, 0, 0, 0),
                Su(0, Sf(e.x), bf(e.x), 0),
                Su(0, bf(e.x).negate(), Sf(e.x), 0),
                Su(0, 0, 0, 1),
              ),
              Y: Ou(
                Su(Sf(e.y), 0, bf(e.y).negate(), 0),
                Su(0, 1, 0, 0),
                Su(bf(e.y), 0, Sf(e.y), 0),
                Su(0, 0, 0, 1),
              ),
              Z: Ou(
                Su(Sf(e.z), bf(e.z), 0, 0),
                Su(bf(e.z).negate(), Sf(e.z), 0, 0),
                Su(0, 0, 1, 0),
                Su(0, 0, 0, 1),
              ),
            };
          return i[r.charAt(0)].mul(i[r.charAt(1)]).mul(i[r.charAt(2)]).mul(Su(n, 1)).xyz;
        }
      }
      serialize(e) {
        (super.serialize(e), (e.order = this._order));
      }
      deserialize(e) {
        (super.deserialize(e), (this._order = e.order));
      }
    },
  ).setParameterLength(2, 3),
  qS = new Ci(),
  JS = class extends Zy {
    static get type() {
      return `SpriteNodeMaterial`;
    }
    constructor(e) {
      (super(),
        (this.isSpriteNodeMaterial = !0),
        (this._useSizeAttenuation = !0),
        (this.positionNode = null),
        (this.rotationNode = null),
        (this.scaleNode = null),
        (this.transparent = !0),
        this.setDefaultValues(qS),
        this.setValues(e));
    }
    setupPositionView(e) {
      let { object: t, camera: n } = e,
        { positionNode: r, rotationNode: i, scaleNode: a, sizeAttenuation: o } = this,
        s = ag.mul(R(r || 0)),
        c = hu(Qh[0].xyz.length(), Qh[1].xyz.length());
      (a !== null && (c = c.mul(hu(a))), n.isPerspectiveCamera && o === !1 && (c = c.mul(s.z.negate())));
      let l = ug.xy;
      if (t.center && t.center.isVector2 === !0) {
        let e = Yp(`center`, `vec2`, t);
        l = l.sub(e.sub(0.5));
      }
      l = l.mul(c);
      let u = F(i || Z_),
        d = KS(l, u);
      return Su(s.xy.add(d), s.zw);
    }
    get sizeAttenuation() {
      return this._useSizeAttenuation;
    }
    set sizeAttenuation(e) {
      this._useSizeAttenuation !== e && ((this._useSizeAttenuation = e), (this.needsUpdate = !0));
    }
  },
  YS = new Pa(),
  XS = new on(),
  ZS = class extends JS {
    static get type() {
      return `PointsNodeMaterial`;
    }
    constructor(e) {
      (super(),
        (this.sizeNode = null),
        (this.isPointsNodeMaterial = !0),
        this.setDefaultValues(YS),
        this.setValues(e));
    }
    setupPositionView() {
      let { positionNode: e } = this;
      return ag.mul(R(e || dg)).xyz;
    }
    setupVertexSprite(e) {
      let { material: t, camera: n } = e,
        { rotationNode: r, scaleNode: i, sizeNode: a, sizeAttenuation: o } = this,
        s = super.setupVertex(e);
      if (t.isNodeMaterial !== !0) return s;
      let c = a === null ? mv : hu(a);
      ((c = c.mul(lh)),
        n.isPerspectiveCamera && o === !0 && (c = c.mul(QS.div(hg.z.negate()))),
        i && i.isNode && (c = c.mul(hu(i))));
      let l = ug.xy;
      if (r && r.isNode) {
        let e = F(r);
        l = KS(l, e);
      }
      return ((l = l.mul(c)), (l = l.div(mh.div(2))), (l = l.mul(s.w)), (s = s.add(Su(l, 0, 0))), s);
    }
    setupVertex(e) {
      return e.object.isPoints ? super.setupVertex(e) : this.setupVertexSprite(e);
    }
    get alphaToCoverage() {
      return this._useAlphaToCoverage;
    }
    set alphaToCoverage(e) {
      this._useAlphaToCoverage !== e && ((this._useAlphaToCoverage = e), (this.needsUpdate = !0));
    }
  },
  QS = bd(1)
    .setGroup(_d)
    .onRenderUpdate(function ({ renderer: e }) {
      let t = e.getSize(XS);
      this.value = 0.5 * t.y;
    }),
  $S = class extends xb {
    constructor() {
      (super(), (this.shadowNode = F(1).toVar(`shadowMask`)));
    }
    direct({ lightNode: e }) {
      e.shadowNode !== null && this.shadowNode.mulAssign(e.shadowNode);
    }
    finish({ context: e }) {
      (Fu.a.mulAssign(this.shadowNode.oneMinus()), e.outgoingLight.rgb.assign(Fu.rgb));
    }
  },
  eC = new Ao(),
  tC = class extends Zy {
    static get type() {
      return `ShadowNodeMaterial`;
    }
    constructor(e) {
      (super(),
        (this.isShadowNodeMaterial = !0),
        (this.lights = !0),
        (this.transparent = !0),
        this.setDefaultValues(eC),
        this.setValues(e));
    }
    setupLightingModel() {
      return new $S();
    }
  };
(Nu(`vec3`), Nu(`vec3`), Nu(`vec3`));
var nC = class {
    constructor(e, t, n) {
      ((this.renderer = e),
        (this.nodes = t),
        (this.info = n),
        (this._context = typeof self < `u` ? self : null),
        (this._animationLoop = null),
        (this._requestId = null));
    }
    start() {
      let e = (t, n) => {
        ((this._requestId = this._context.requestAnimationFrame(e)),
          this.renderer._inspector.isRunning && this.renderer._inspector.finish(),
          this.info.autoReset === !0 && this.info.reset(),
          this.nodes.nodeFrame.update(),
          (this.info.frame = this.nodes.nodeFrame.frameId),
          this.renderer._inspector.begin(),
          this._animationLoop !== null && this._animationLoop(t, n));
      };
      e();
    }
    stop() {
      (this.renderer._inspector.isRunning && this.renderer._inspector.finish(),
        this._context !== null && this._context.cancelAnimationFrame(this._requestId),
        (this._requestId = null));
    }
    getAnimationLoop() {
      return this._animationLoop;
    }
    setAnimationLoop(e) {
      this._animationLoop = e;
    }
    getContext() {
      return this._context;
    }
    setContext(e) {
      this._context = e;
    }
    dispose() {
      this.stop();
    }
  },
  rC = class {
    constructor() {
      this.weakMaps = {};
    }
    _getWeakMap(e) {
      let t = e.length,
        n = this.weakMaps[t];
      return (n === void 0 && ((n = new WeakMap()), (this.weakMaps[t] = n)), n);
    }
    get(e) {
      let t = this._getWeakMap(e);
      for (let n = 0; n < e.length - 1; n++) if (((t = t.get(e[n])), t === void 0)) return;
      return t.get(e[e.length - 1]);
    }
    set(e, t) {
      let n = this._getWeakMap(e);
      for (let t = 0; t < e.length - 1; t++) {
        let r = e[t];
        (n.has(r) === !1 && n.set(r, new WeakMap()), (n = n.get(r)));
      }
      return (n.set(e[e.length - 1], t), this);
    }
    delete(e) {
      let t = this._getWeakMap(e);
      for (let n = 0; n < e.length - 1; n++) if (((t = t.get(e[n])), t === void 0)) return !1;
      return t.delete(e[e.length - 1]);
    }
  },
  iC = 0,
  aC = new WeakMap();
function oC(e) {
  let t = Object.keys(e),
    n = aC.get(e.constructor);
  if (n === void 0) {
    n = [];
    let t = Object.getPrototypeOf(e);
    for (; t;) {
      let e = Object.getOwnPropertyDescriptors(t);
      for (let t in e) {
        let r = e[t];
        r && typeof r.get == `function` && n.push(t);
      }
      t = Object.getPrototypeOf(t);
    }
    aC.set(e.constructor, n);
  }
  for (let e = 0; e < n.length; e++) t.push(n[e]);
  return t;
}
var sC = class {
    constructor(e, t, n, r, i, a, o, s, c, l) {
      ((this.id = iC++),
        (this._nodes = e),
        (this._geometries = t),
        (this.renderer = n),
        (this.object = r),
        (this.material = i),
        (this.scene = a),
        (this.camera = o),
        (this.lightsNode = s),
        (this.context = c),
        (this.geometry = r.geometry),
        (this.version = i.version),
        (this.drawRange = null),
        (this.attributes = null),
        (this.attributesId = null),
        (this.pipeline = null),
        (this.group = null),
        (this.vertexBuffers = null),
        (this.drawParams = null),
        (this.bundle = null),
        (this.clippingContext = l),
        (this.clippingContextCacheKey = l === null ? `` : l.cacheKey),
        (this.initialNodesCacheKey = this.getDynamicCacheKey()),
        (this.initialCacheKey = this.getCacheKey()),
        (this._nodeBuilderState = null),
        (this._bindings = null),
        (this._monitor = null),
        (this._sourceMaterial = n._currentSourceMaterial),
        (this.onDispose = null),
        (this.isRenderObject = !0),
        (this.onMaterialDispose = () => {
          this.dispose();
        }),
        (this.onGeometryDispose = () => {
          ((this.attributes = null), (this.attributesId = null));
        }),
        (this.onObjectDispose = () => {
          this.dispose();
        }),
        this.object.addEventListener(`dispose`, this.onObjectDispose),
        this.material.addEventListener(`dispose`, this.onMaterialDispose),
        this.geometry.addEventListener(`dispose`, this.onGeometryDispose),
        this._sourceMaterial !== null &&
          this._sourceMaterial.addEventListener(`dispose`, this.onMaterialDispose));
    }
    updateClipping(e) {
      this.clippingContext = e;
    }
    get clippingNeedsUpdate() {
      return this.clippingContext === null || this.clippingContext.cacheKey === this.clippingContextCacheKey
        ? !1
        : ((this.clippingContextCacheKey = this.clippingContext.cacheKey), !0);
    }
    get hardwareClippingPlanes() {
      return this.getNodeBuilderState().hardwareClipping === !0 ? this.clippingContext.unionClippingCount : 0;
    }
    getNodeBuilderState() {
      return (this._nodeBuilderState ||= this._nodes.getForRender(this));
    }
    getMonitor() {
      return (this._monitor ||= this.getNodeBuilderState().observer);
    }
    getBindings() {
      return (this._bindings ||= this.getNodeBuilderState().createBindings());
    }
    getBindingGroup(e) {
      for (let t of this.getBindings()) if (t.name === e) return t;
    }
    getIndex() {
      return this._geometries.getIndex(this);
    }
    getIndirect() {
      return this._geometries.getIndirect(this);
    }
    getIndirectOffset() {
      return this._geometries.getIndirectOffset(this);
    }
    getChainArray() {
      return [this.object, this.material, this.context, this.lightsNode];
    }
    setGeometry(e) {
      ((this.geometry = e), (this.attributes = null), (this.attributesId = null));
    }
    getAttributes() {
      if (this.attributes !== null) return this.attributes;
      let e = this.getNodeBuilderState().nodeAttributes,
        t = this.geometry,
        n = [],
        r = new Set(),
        i = {};
      for (let a of e) {
        let e;
        if (
          (a.node && a.node.attribute
            ? (e = a.node.attribute)
            : ((e = t.getAttribute(a.name)),
              e !== void 0 &&
                (e.isInterleavedBufferAttribute ? (i[a.name] = e.data.uuid) : (i[a.name] = e.id))),
          e === void 0)
        )
          continue;
        n.push(e);
        let o = e.isInterleavedBufferAttribute ? e.data : e;
        r.add(o);
      }
      return (
        (this.attributes = n),
        (this.attributesId = i),
        (this.vertexBuffers = Array.from(r.values())),
        n
      );
    }
    getVertexBuffers() {
      return (this.vertexBuffers === null && this.getAttributes(), this.vertexBuffers);
    }
    getDrawParameters() {
      let { object: e, material: t, geometry: n, group: r, drawRange: i } = this,
        a = (this.drawParams ||= { vertexCount: 0, firstVertex: 0, instanceCount: 0, firstInstance: 0 }),
        o = this.getIndex(),
        s = o !== null,
        c = 1;
      if (
        (n.isInstancedBufferGeometry === !0
          ? (c = n.instanceCount)
          : e.count !== void 0 && (c = Math.max(0, e.count)),
        c === 0)
      )
        return null;
      if (((a.instanceCount = c), e.isBatchedMesh === !0)) return a;
      let l = 1;
      t.wireframe === !0 && !e.isPoints && !e.isLineSegments && !e.isLine && !e.isLineLoop && (l = 2);
      let u = i.start * l,
        d = (i.start + i.count) * l;
      r !== null && ((u = Math.max(u, r.start * l)), (d = Math.min(d, (r.start + r.count) * l)));
      let f = n.attributes.position,
        p = 1 / 0;
      (s ? (p = o.count) : f != null && (p = f.count), (u = Math.max(u, 0)), (d = Math.min(d, p)));
      let m = d - u;
      return m < 0 || m === 1 / 0 ? null : ((a.vertexCount = m), (a.firstVertex = u), a);
    }
    getGeometryCacheKey() {
      let { geometry: e } = this,
        t = ``;
      for (let n of Object.keys(e.attributes).sort()) {
        let r = e.attributes[n];
        ((t += n + `,`),
          r.data && (t += r.data.stride + `,`),
          r.offset && (t += r.offset + `,`),
          r.itemSize && (t += r.itemSize + `,`),
          r.normalized && (t += `n,`));
      }
      for (let n of Object.keys(e.morphAttributes).sort()) {
        let r = e.morphAttributes[n];
        t += `morph-` + n + `,`;
        for (let e = 0, n = r.length; e < n; e++) {
          let n = r[e];
          t += n.id + `,`;
        }
      }
      return (e.index && (t += `index,`), t);
    }
    getMaterialCacheKey() {
      let { object: e, material: t, renderer: n } = this,
        r = t.customProgramCacheKey();
      for (let e of oC(t)) {
        if (/^(is[A-Z]|_)|^(visible|version|uuid|name|opacity|userData)$/.test(e)) continue;
        let i = t[e],
          a;
        if (i !== null) {
          let t = typeof i;
          t === `number`
            ? (a = e === `side` ? String(i) : i === 0 ? `0` : `1`)
            : t === `object`
              ? ((a = `{`),
                i.isTexture &&
                  ((a += i.mapping),
                  n.backend.isWebGPUBackend === !0 &&
                    ((a += i.magFilter), (a += i.minFilter), (a += i.wrapS), (a += i.wrapT), (a += i.wrapR))),
                (a += `}`))
              : (a = String(i));
        } else a = String(i);
        r += a + `,`;
      }
      return (
        (r += this.clippingContextCacheKey + `,`),
        e.geometry && (r += this.getGeometryCacheKey()),
        e.skeleton && (r += e.skeleton.bones.length + `,`),
        e.isBatchedMesh &&
          ((r += e._matricesTexture.uuid + `,`),
          e._colorsTexture !== null && (r += e._colorsTexture.uuid + `,`)),
        (e.isInstancedMesh || e.count > 1) && (r += e.uuid + `,`),
        (r += this.context.id + `,`),
        (r += e.receiveShadow + `,`),
        Mc(r)
      );
    }
    get needsGeometryUpdate() {
      if (this.geometry.id !== this.object.geometry.id) return !0;
      if (this.attributes !== null) {
        let e = this.attributesId;
        for (let t in e) {
          let n = this.geometry.getAttribute(t);
          if (n === void 0) return !0;
          let r = n.isInterleavedBufferAttribute ? n.data.uuid : n.id;
          if (e[t] !== r) return !0;
        }
      }
      return !1;
    }
    get needsUpdate() {
      return this.initialNodesCacheKey !== this.getDynamicCacheKey() || this.clippingNeedsUpdate;
    }
    getDynamicCacheKey() {
      let e = 0;
      return (
        this.material.isShadowPassMaterial !== !0 &&
          (e = this._nodes.getCacheKey(this.scene, this.lightsNode)),
        this.camera.isArrayCamera && (e = Pc(e, this.camera.cameras.length)),
        this.object.receiveShadow && (e = Pc(e, 1)),
        (e = Pc(e, this.renderer.contextNode.id, this.renderer.contextNode.version)),
        e
      );
    }
    getCacheKey() {
      return this.getMaterialCacheKey() + this.getDynamicCacheKey();
    }
    dispose() {
      (this.object.removeEventListener(`dispose`, this.onObjectDispose),
        this.material.removeEventListener(`dispose`, this.onMaterialDispose),
        this.geometry.removeEventListener(`dispose`, this.onGeometryDispose),
        this._sourceMaterial !== null &&
          this._sourceMaterial.removeEventListener(`dispose`, this.onMaterialDispose),
        this.onDispose());
    }
  },
  cC = [],
  lC = class {
    constructor(e, t, n, r, i, a) {
      ((this.renderer = e),
        (this.nodes = t),
        (this.geometries = n),
        (this.pipelines = r),
        (this.bindings = i),
        (this.info = a),
        (this._chainMaps = {}),
        (this._renderObjects = new Set()));
    }
    get(e, t, n, r, i, a, o, s) {
      let c = this.getChainMap(s);
      ((cC[0] = e), (cC[1] = t), (cC[2] = a), (cC[3] = i));
      let l = c.get(cC);
      return (
        l === void 0
          ? ((l = this.createRenderObject(
              this.nodes,
              this.geometries,
              this.renderer,
              e,
              t,
              n,
              r,
              i,
              a,
              o,
              s,
            )),
            c.set(cC, l))
          : ((l.camera = r),
            l.updateClipping(o),
            l.needsGeometryUpdate && l.setGeometry(e.geometry),
            (l.version !== t.version || l.needsUpdate) &&
              (l.initialCacheKey === l.getCacheKey()
                ? (l.version = t.version)
                : (l.dispose(), (l = this.get(e, t, n, r, i, a, o, s))))),
        (cC[0] = null),
        (cC[1] = null),
        (cC[2] = null),
        (cC[3] = null),
        l
      );
    }
    getChainMap(e = `default`) {
      return this._chainMaps[e] || (this._chainMaps[e] = new rC());
    }
    dispose() {
      for (let e of this._renderObjects) e.dispose();
      (this._renderObjects.clear(), (this._chainMaps = {}));
    }
    createRenderObject(e, t, n, r, i, a, o, s, c, l, u) {
      let d = this.getChainMap(u),
        f = new sC(e, t, n, r, i, a, o, s, c, l);
      return (
        (f.onDispose = () => {
          (this.pipelines.delete(f),
            this.bindings.deleteForRender(f),
            this.nodes.delete(f),
            d.delete(f.getChainArray()),
            this._renderObjects.delete(f));
        }),
        this._renderObjects.add(f),
        f
      );
    }
  },
  uC = class {
    constructor() {
      this.data = new WeakMap();
    }
    get(e) {
      let t = this.data.get(e);
      return (t === void 0 && ((t = {}), this.data.set(e, t)), t);
    }
    delete(e) {
      let t = null;
      return (this.data.has(e) && ((t = this.data.get(e)), this.data.delete(e)), t);
    }
    has(e) {
      return this.data.has(e);
    }
    dispose() {
      this.data = new WeakMap();
    }
  },
  dC = { VERTEX: 1, INDEX: 2, STORAGE: 3, INDIRECT: 4 },
  fC = 16,
  pC = class extends uC {
    constructor(e, t) {
      (super(), (this.backend = e), (this.info = t));
    }
    delete(e) {
      let t = super.delete(e);
      return (t !== null && (this.backend.destroyAttribute(e), this.info.destroyAttribute(e)), t);
    }
    update(e, t) {
      let n = this.get(e);
      if (n.version === void 0)
        (t === dC.VERTEX
          ? (this.backend.createAttribute(e), this.info.createAttribute(e))
          : t === dC.INDEX
            ? (this.backend.createIndexAttribute(e), this.info.createIndexAttribute(e))
            : t === dC.STORAGE
              ? (this.backend.createStorageAttribute(e), this.info.createStorageAttribute(e))
              : t === dC.INDIRECT &&
                (this.backend.createIndirectStorageAttribute(e), this.info.createIndirectStorageAttribute(e)),
          (n.version = this._getBufferAttribute(e).version));
      else {
        let t = this._getBufferAttribute(e);
        (n.version < t.version || t.usage === 35048) &&
          (this.backend.updateAttribute(e), (n.version = t.version));
      }
    }
    _getBufferAttribute(e) {
      return (e.isInterleavedBufferAttribute && (e = e.data), e);
    }
  };
function mC(e) {
  return e.index === null ? e.attributes.position.version : e.index.version;
}
function hC(e) {
  return e.index === null ? e.attributes.position.id : e.index.id;
}
function gC(e) {
  let t = [],
    n = e.index,
    r = e.attributes.position;
  if (n !== null) {
    let e = n.array;
    for (let n = 0, r = e.length; n < r; n += 3) {
      let r = e[n + 0],
        i = e[n + 1],
        a = e[n + 2];
      t.push(r, i, i, a, a, r);
    }
  } else {
    let e = r.array;
    for (let n = 0, r = e.length / 3 - 1; n < r; n += 3) {
      let e = n + 0,
        r = n + 1,
        i = n + 2;
      t.push(e, r, r, i, i, e);
    }
  }
  let i = new (r.count >= 65535 ? $r : Qr)(t, 1);
  return ((i.version = mC(e)), (i.__id = hC(e)), i);
}
var _C = class extends uC {
    constructor(e, t) {
      (super(),
        (this.attributes = e),
        (this.info = t),
        (this.wireframes = new WeakMap()),
        (this.attributeCall = new WeakMap()),
        (this._geometryDisposeListeners = new Map()));
    }
    has(e) {
      let t = e.geometry;
      return super.has(t) && this.get(t).initialized === !0;
    }
    updateForRender(e) {
      (this.has(e) === !1 && this.initGeometry(e), this.updateAttributes(e));
    }
    initGeometry(e) {
      let t = e.geometry,
        n = this.get(t);
      ((n.initialized = !0), this.info.memory.geometries++);
      let r = () => {
        this.info.memory.geometries--;
        let n = t.index;
        n !== null && this.attributes.delete(n);
        for (let e of Object.values(t.attributes)) this.attributes.delete(e);
        let i = this.wireframes.get(t);
        i !== void 0 && this.attributes.delete(i);
        let a = new Set(Object.values(e.geometry.attributes));
        for (let t of e.getAttributes()) a.has(t) === !1 && this.attributes.delete(t);
        (t.removeEventListener(`dispose`, r), this._geometryDisposeListeners.delete(t), this.delete(t));
      };
      (t.addEventListener(`dispose`, r), this._geometryDisposeListeners.set(t, r));
    }
    updateAttributes(e) {
      let t = e.getAttributes();
      for (let e of t)
        e.isStorageBufferAttribute || e.isStorageInstancedBufferAttribute
          ? this.updateAttribute(e, dC.STORAGE)
          : this.updateAttribute(e, dC.VERTEX);
      let n = this.getIndex(e);
      n !== null && this.updateAttribute(n, dC.INDEX);
      let r = e.geometry.indirect;
      r !== null && this.updateAttribute(r, dC.INDIRECT);
    }
    updateAttribute(e, t) {
      let n = this.info.render.calls;
      e.isInterleavedBufferAttribute
        ? this.attributeCall.get(e) === void 0
          ? (this.attributes.update(e, t), this.attributeCall.set(e, n))
          : this.attributeCall.get(e.data) !== n &&
            (this.attributes.update(e, t), this.attributeCall.set(e.data, n), this.attributeCall.set(e, n))
        : this.attributeCall.get(e) !== n && (this.attributes.update(e, t), this.attributeCall.set(e, n));
    }
    getIndirect(e) {
      return e.geometry.indirect;
    }
    getIndirectOffset(e) {
      return e.geometry.indirectOffset;
    }
    getIndex(e) {
      let { geometry: t, material: n } = e,
        r = t.index;
      if (n.wireframe === !0) {
        let e = this.wireframes,
          n = e.get(t);
        (n === void 0
          ? ((n = gC(t)), e.set(t, n))
          : (n.version !== mC(t) || n.__id !== hC(t)) &&
            (this.attributes.delete(n), (n = gC(t)), e.set(t, n)),
          (r = n));
      }
      return r;
    }
    dispose() {
      for (let [e, t] of this._geometryDisposeListeners.entries()) e.removeEventListener(`dispose`, t);
      this._geometryDisposeListeners.clear();
    }
  },
  vC = class {
    constructor() {
      ((this.autoReset = !0),
        (this.frame = 0),
        (this.calls = 0),
        (this.render = {
          calls: 0,
          frameCalls: 0,
          drawCalls: 0,
          triangles: 0,
          points: 0,
          lines: 0,
          timestamp: 0,
        }),
        (this.compute = { calls: 0, frameCalls: 0, timestamp: 0 }),
        (this.memory = {
          attributes: 0,
          attributesSize: 0,
          geometries: 0,
          indexAttributes: 0,
          indexAttributesSize: 0,
          indirectStorageAttributes: 0,
          indirectStorageAttributesSize: 0,
          programs: 0,
          programsSize: 0,
          readbackBuffers: 0,
          readbackBuffersSize: 0,
          renderTargets: 0,
          storageAttributes: 0,
          storageAttributesSize: 0,
          textures: 0,
          texturesSize: 0,
          uniformBuffers: 0,
          uniformBuffersSize: 0,
          total: 0,
        }),
        (this.memoryMap = new WeakMap()));
    }
    update(e, t, n) {
      (this.render.drawCalls++,
        e.isMesh || e.isSprite
          ? (this.render.triangles += (t / 3) * n)
          : e.isPoints
            ? (this.render.points += n * t)
            : e.isLineSegments
              ? (this.render.lines += (t / 2) * n)
              : e.isLine
                ? (this.render.lines += n * (t - 1))
                : Dt(`WebGPUInfo: Unknown object type.`));
    }
    reset() {
      ((this.render.drawCalls = 0),
        (this.render.frameCalls = 0),
        (this.compute.frameCalls = 0),
        (this.render.triangles = 0),
        (this.render.points = 0),
        (this.render.lines = 0));
    }
    dispose() {
      (this.reset(),
        (this.calls = 0),
        (this.render.calls = 0),
        (this.compute.calls = 0),
        (this.render.timestamp = 0),
        (this.compute.timestamp = 0));
      for (let e in this.memory) this.memory[e] = 0;
      this.memoryMap = new WeakMap();
    }
    createTexture(e) {
      let t = this._getTextureMemorySize(e);
      (this.memoryMap.set(e, t),
        this.memory.textures++,
        (this.memory.total += t),
        (this.memory.texturesSize += t));
    }
    destroyTexture(e) {
      let t = this.memoryMap.get(e) || 0;
      (this.memoryMap.delete(e),
        this.memory.textures--,
        (this.memory.total -= t),
        (this.memory.texturesSize -= t));
    }
    _createAttribute(e, t) {
      let n = this._getAttributeMemorySize(e);
      (this.memoryMap.set(e, { size: n, type: t }),
        this.memory[t]++,
        (this.memory.total += n),
        (this.memory[t + `Size`] += n));
    }
    createAttribute(e) {
      this._createAttribute(e, `attributes`);
    }
    createIndexAttribute(e) {
      this._createAttribute(e, `indexAttributes`);
    }
    createStorageAttribute(e) {
      this._createAttribute(e, `storageAttributes`);
    }
    createIndirectStorageAttribute(e) {
      this._createAttribute(e, `indirectStorageAttributes`);
    }
    destroyAttribute(e) {
      let t = this.memoryMap.get(e);
      t &&
        (this.memoryMap.delete(e),
        this.memory[t.type]--,
        (this.memory.total -= t.size),
        (this.memory[t.type + `Size`] -= t.size));
    }
    createReadbackBuffer(e) {
      let t = e.maxByteLength;
      (this.memoryMap.set(e, { size: t, type: `readbackBuffers` }),
        this.memory.readbackBuffers++,
        (this.memory.total += t),
        (this.memory.readbackBuffersSize += t));
    }
    destroyReadbackBuffer(e) {
      let { size: t } = this.memoryMap.get(e);
      (this.memoryMap.delete(e),
        this.memory.readbackBuffers--,
        (this.memory.total -= t),
        (this.memory.readbackBuffersSize -= t));
    }
    createUniformBuffer(e) {
      let t = e.byteLength;
      (this.memoryMap.set(e, { size: t, type: `uniformBuffers` }),
        this.memory.uniformBuffers++,
        (this.memory.total += t),
        (this.memory.uniformBuffersSize += t));
    }
    destroyUniformBuffer(e) {
      let t = this.memoryMap.get(e);
      t &&
        (this.memoryMap.delete(e),
        this.memory.uniformBuffers--,
        (this.memory.total -= t.size),
        (this.memory.uniformBuffersSize -= t.size));
    }
    createProgram(e) {
      let t = e.code.length;
      (this.memoryMap.set(e, t),
        this.memory.programs++,
        (this.memory.total += t),
        (this.memory.programsSize += t));
    }
    destroyProgram(e) {
      let t = this.memoryMap.get(e) || 0;
      (this.memoryMap.delete(e),
        this.memory.programs--,
        (this.memory.total -= t),
        (this.memory.programsSize -= t));
    }
    _getTextureMemorySize(e) {
      if (e.isCompressedTexture) return 1;
      let t = 1;
      e.type === 1010 || e.type === 1009
        ? (t = 1)
        : e.type === 1011 || e.type === 1012 || e.type === 1016
          ? (t = 2)
          : (e.type === 1013 || e.type === 1014 || e.type === 1015) && (t = 4);
      let n = 4;
      e.format === 1021 || e.format === 1028 || e.format === 1029 || e.format === 1026 || e.format === 1027
        ? (n = 1)
        : e.format === 1030 || e.format === 1031
          ? (n = 2)
          : (e.format === 1022 || e.format === 1032) && (n = 3);
      let r = t * n;
      e.type === 1017 || e.type === 1018
        ? (r = 2)
        : (e.type === 1020 || e.type === 35902 || e.type === 35899) && (r = 4);
      let i = e.width || 1,
        a = e.height || 1,
        o = e.isCubeTexture ? 6 : e.depth || 1,
        s = i * a * o * r,
        c = e.mipmaps;
      if (c && c.length > 0) {
        let e = 0;
        for (let t = 0; t < c.length; t++) {
          let n = c[t];
          if (n.data) e += n.data.byteLength;
          else {
            let s = n.width || Math.max(1, i >> t),
              c = n.height || Math.max(1, a >> t);
            e += s * c * o * r;
          }
        }
        s += e;
      } else e.generateMipmaps && (s *= 1.333);
      return Math.round(s);
    }
    _getAttributeMemorySize(e) {
      return (
        e.isInterleavedBufferAttribute && (e = e.data),
        e.array ? e.array.byteLength : e.count && e.itemSize ? e.count * e.itemSize * 4 : 0
      );
    }
  },
  yC = class {
    constructor(e) {
      ((this.cacheKey = e), (this.usedTimes = 0));
    }
  },
  bC = class extends yC {
    constructor(e, t, n) {
      (super(e), (this.vertexProgram = t), (this.fragmentProgram = n));
    }
  },
  xC = class extends yC {
    constructor(e, t) {
      (super(e), (this.computeProgram = t), (this.isComputePipeline = !0));
    }
  },
  SC = 0,
  CC = class {
    constructor(e, t, n, r = null, i = null) {
      ((this.id = SC++),
        (this.code = e),
        (this.stage = t),
        (this.name = n),
        (this.transforms = r),
        (this.attributes = i),
        (this.usedTimes = 0));
    }
  },
  wC = class extends uC {
    constructor(e, t, n) {
      (super(),
        (this.backend = e),
        (this.nodes = t),
        (this.info = n),
        (this.bindings = null),
        (this.caches = new Map()),
        (this.programs = { vertex: new Map(), fragment: new Map(), compute: new Map() }));
    }
    getForCompute(e, t, n = null) {
      let { backend: r } = this,
        i = this.get(e);
      if (this._needsComputeUpdate(e)) {
        let a = i.pipeline;
        a && (a.usedTimes--, a.computeProgram.usedTimes--);
        let o = this.nodes.getForCompute(e),
          s = this.programs.compute.get(o.computeShader);
        s === void 0 &&
          (a && a.computeProgram.usedTimes === 0 && this._releaseProgram(a.computeProgram),
          (s = new CC(o.computeShader, `compute`, e.name, o.transforms, o.nodeAttributes)),
          this.programs.compute.set(o.computeShader, s),
          r.createProgram(s),
          this.info.createProgram(s));
        let c = this._getComputeCacheKey(e, s),
          l = this.caches.get(c);
        (l === void 0 &&
          (a && a.usedTimes === 0 && this._releasePipeline(a), (l = this._getComputePipeline(e, s, c, t, n))),
          l.usedTimes++,
          s.usedTimes++,
          (i.version = e.version),
          (i.pipeline = l));
      }
      return i.pipeline;
    }
    getForRender(e, t = null) {
      let { backend: n } = this,
        r = this.get(e);
      if (this._needsRenderUpdate(e)) {
        let i = r.pipeline;
        i && (i.usedTimes--, i.vertexProgram.usedTimes--, i.fragmentProgram.usedTimes--);
        let a = e.getNodeBuilderState(),
          o = e.material ? e.material.name : ``,
          s = this.programs.vertex.get(a.vertexShader);
        s === void 0 &&
          (i && i.vertexProgram.usedTimes === 0 && this._releaseProgram(i.vertexProgram),
          (s = new CC(a.vertexShader, `vertex`, o)),
          this.programs.vertex.set(a.vertexShader, s),
          n.createProgram(s),
          this.info.createProgram(s));
        let c = this.programs.fragment.get(a.fragmentShader);
        c === void 0 &&
          (i && i.fragmentProgram.usedTimes === 0 && this._releaseProgram(i.fragmentProgram),
          (c = new CC(a.fragmentShader, `fragment`, o)),
          this.programs.fragment.set(a.fragmentShader, c),
          n.createProgram(c),
          this.info.createProgram(c));
        let l = this._getRenderCacheKey(e, s, c),
          u = this.caches.get(l);
        (u === void 0
          ? (i && i.usedTimes === 0 && this._releasePipeline(i), (u = this._getRenderPipeline(e, s, c, l, t)))
          : (e.pipeline = u),
          u.usedTimes++,
          s.usedTimes++,
          c.usedTimes++,
          (r.pipeline = u));
      }
      return r.pipeline;
    }
    isReady(e) {
      let t = this.get(e).pipeline;
      if (t === void 0) return !1;
      let n = this.backend.get(t);
      return n.pipeline !== void 0 && n.pipeline !== null;
    }
    delete(e) {
      let t = this.get(e).pipeline;
      return (
        t &&
          (t.usedTimes--,
          t.usedTimes === 0 && this._releasePipeline(t),
          t.isComputePipeline
            ? (t.computeProgram.usedTimes--,
              t.computeProgram.usedTimes === 0 && this._releaseProgram(t.computeProgram))
            : (t.fragmentProgram.usedTimes--,
              t.vertexProgram.usedTimes--,
              t.vertexProgram.usedTimes === 0 && this._releaseProgram(t.vertexProgram),
              t.fragmentProgram.usedTimes === 0 && this._releaseProgram(t.fragmentProgram))),
        super.delete(e)
      );
    }
    dispose() {
      (super.dispose(),
        (this.caches = new Map()),
        (this.programs = { vertex: new Map(), fragment: new Map(), compute: new Map() }));
    }
    updateForRender(e) {
      this.getForRender(e);
    }
    _getComputePipeline(e, t, n, r, i) {
      n ||= this._getComputeCacheKey(e, t);
      let a = this.caches.get(n);
      return (
        a === void 0 &&
          ((a = new xC(n, t)), this.caches.set(n, a), this.backend.createComputePipeline(a, r, i)),
        a
      );
    }
    _getRenderPipeline(e, t, n, r, i) {
      r ||= this._getRenderCacheKey(e, t, n);
      let a = this.caches.get(r);
      return (
        a === void 0 &&
          ((a = new bC(r, t, n)),
          this.caches.set(r, a),
          (e.pipeline = a),
          this.backend.createRenderPipeline(e, i)),
        a
      );
    }
    _getComputeCacheKey(e, t) {
      return e.id + `,` + t.id;
    }
    _getRenderCacheKey(e, t, n) {
      return t.id + `,` + n.id + `,` + this.backend.getRenderCacheKey(e);
    }
    _releasePipeline(e) {
      this.caches.delete(e.cacheKey);
    }
    _releaseProgram(e) {
      let t = e.code,
        n = e.stage;
      (this.programs[n].delete(t), this.info.destroyProgram(e));
    }
    _needsComputeUpdate(e) {
      let t = this.get(e);
      return t.pipeline === void 0 || t.version !== e.version;
    }
    _needsRenderUpdate(e) {
      return this.get(e).pipeline === void 0 || this.backend.needsRenderUpdate(e);
    }
  },
  TC = class extends uC {
    constructor(e, t, n, r, i, a) {
      (super(),
        (this.backend = e),
        (this.textures = n),
        (this.pipelines = i),
        (this.attributes = r),
        (this.nodes = t),
        (this.info = a),
        (this.pipelines.bindings = this));
    }
    getForRender(e) {
      let t = e.getBindings(),
        n = this.get(e);
      return (n.initialized !== !0 && (this._createBindings(t), (n.initialized = !0)), t);
    }
    getForCompute(e) {
      let t = this.nodes.getForCompute(e).bindings,
        n = this.get(e);
      return (
        (n.initialized !== !0 || n.bindings !== t) &&
          (n.bindings !== void 0 && this._destroyBindings(n.bindings),
          this._createBindings(t),
          (n.initialized = !0),
          (n.bindings = t)),
        t
      );
    }
    updateForCompute(e) {
      this._updateBindings(this.getForCompute(e));
    }
    updateForRender(e) {
      this._updateBindings(this.getForRender(e));
    }
    updateSharedForRender(e) {
      let t = this.getForRender(e);
      for (let e of t)
        for (let t of e.bindings)
          if ((t.isNodeUniformsGroup === !0 || t.isNodeUniformBuffer === !0) && t.groupNode.shared === !0) {
            if (this.nodes.updateGroup(t) === !1) continue;
            (t.update() && this.backend.updateBinding(t), t.updateRanges.length > 0 && t.clearUpdateRanges());
          }
    }
    deleteForCompute(e) {
      let t = this.get(e).bindings || this.nodes.getForCompute(e).bindings;
      (this._destroyBindings(t), this.delete(e));
    }
    deleteForRender(e) {
      let t = e.getBindings();
      (this._destroyBindings(t), this.delete(e));
    }
    _createBindings(e) {
      for (let t of e) {
        let n = this.get(t);
        if (n.bindGroup === void 0) {
          for (let e of t.bindings)
            if (e.isUniformBuffer) (this.backend.createUniformBuffer(e), this.info.createUniformBuffer(e));
            else if (e.isSampledTexture) this.textures.updateTexture(e.texture);
            else if (e.isSampler) this.textures.updateSampler(e);
            else if (e.isStorageBuffer) {
              let t = e.attribute,
                n = t.isIndirectStorageBufferAttribute ? dC.INDIRECT : dC.STORAGE;
              this.attributes.update(t, n);
            }
          (this.backend.createBindings(t, e, ``), (n.bindGroup = t), (n.usedTimes = 1));
        } else n.usedTimes++;
      }
    }
    _destroyBindings(e) {
      for (let t of e) {
        let e = this.get(t);
        if ((e.usedTimes--, e.usedTimes === 0)) {
          for (let e of t.bindings)
            if (e.isUniformBuffer)
              (this.backend.destroyUniformBuffer(e), this.info.destroyUniformBuffer(e), e.release());
            else if (e.isSampler) {
              if (e.isSampledTexture !== !0) this.backend.destroySampler(e);
              else if (e.texture !== null) {
                let n = this.textures.get(e.texture);
                n.bindGroups !== void 0 && n.bindGroups.delete(t);
              }
              e.release();
            }
          (this.backend.deleteBindGroupData(t), this.delete(t));
        }
      }
    }
    _updateBindings(e) {
      for (let t of e) this._update(t, e);
    }
    _update(e, t) {
      let { backend: n } = this,
        r = !1,
        i = !0,
        a = ``,
        o = 0;
      for (let t of e.bindings)
        if (this.nodes.updateGroup(t) !== !1) {
          if (t.isStorageBuffer) {
            let e = t.attribute,
              i = e.isIndirectStorageBufferAttribute ? dC.INDIRECT : dC.STORAGE,
              o = n.get(t);
            (this.attributes.update(e, i),
              o.attribute !== e && ((o.attribute = e), (r = !0)),
              (a += e.id + `,`));
          }
          if (t.isUniformBuffer) t.update() && n.updateBinding(t);
          else if (t.isSampledTexture) {
            let s = t.update(),
              c = t.texture,
              l = this.textures.get(c);
            if (
              (s &&
                (this.textures.updateTexture(c),
                t.generation !== l.generation && ((t.generation = l.generation), (r = !0)),
                l.bindGroups.add(e)),
              n.get(c).externalTexture !== void 0 || l.isDefaultTexture
                ? (i = !1)
                : ((a += c.id + `,`), (o += c.version)),
              c.isStorageTexture === !0 && c.mipmapsAutoUpdate === !0)
            ) {
              let e = this.get(c);
              t.store === !0
                ? (e.needsMipmap = !0)
                : this.textures.needsMipmaps(c) &&
                  e.needsMipmap === !0 &&
                  (this.backend.generateMipmaps(c), (e.needsMipmap = !1));
            }
          } else if (t.isSampler && t.update()) {
            let e = this.textures.updateSampler(t);
            t.samplerKey !== e && ((t.samplerKey = e), (r = !0));
          }
          t.isBuffer && t.updateRanges.length > 0 && t.clearUpdateRanges();
        }
      r === !0 && this.backend.updateBindings(e, t, i ? a : ``, o);
    }
  },
  EC = Object.freeze([]);
function DC(e, t) {
  return e.groupOrder === t.groupOrder
    ? e.renderOrder === t.renderOrder
      ? e.z === t.z
        ? e.id - t.id
        : e.z - t.z
      : e.renderOrder - t.renderOrder
    : e.groupOrder - t.groupOrder;
}
function OC(e, t) {
  return e.groupOrder === t.groupOrder
    ? e.renderOrder === t.renderOrder
      ? e.z === t.z
        ? e.id - t.id
        : t.z - e.z
      : e.renderOrder - t.renderOrder
    : e.groupOrder - t.groupOrder;
}
function kC(e) {
  return (
    (e.transmission > 0 || (e.transmissionNode && e.transmissionNode.isNode)) &&
    e.side === 2 &&
    e.forceSinglePass === !1
  );
}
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
function LT(e, t = {}) {
  return (
    (t.toneMapping = e.toneMapping),
    (t.toneMappingExposure = e.toneMappingExposure),
    (t.outputColorSpace = e.outputColorSpace),
    (t.renderTarget = e.getRenderTarget()),
    (t.activeCubeFace = e.getActiveCubeFace()),
    (t.activeMipmapLevel = e.getActiveMipmapLevel()),
    (t.renderObjectFunction = e.getRenderObjectFunction()),
    (t.pixelRatio = e.getPixelRatio()),
    (t.mrt = e.getMRT()),
    (t.clearColor = e.getClearColor(t.clearColor || new dr())),
    (t.clearAlpha = e.getClearAlpha()),
    (t.autoClear = e.autoClear),
    (t.scissorTest = e.getScissorTest()),
    t
  );
}
function RT(e, t) {
  return (
    (t = LT(e, t)),
    e.setMRT(null),
    e.setRenderObjectFunction(null),
    e.setClearColor(0, 1),
    (e.autoClear = !0),
    t
  );
}
function zT(e, t) {
  ((e.toneMapping = t.toneMapping),
    (e.toneMappingExposure = t.toneMappingExposure),
    (e.outputColorSpace = t.outputColorSpace),
    e.setRenderTarget(t.renderTarget, t.activeCubeFace, t.activeMipmapLevel),
    e.setRenderObjectFunction(t.renderObjectFunction),
    e.setPixelRatio(t.pixelRatio),
    e.setMRT(t.mrt),
    e.setClearColor(t.clearColor, t.clearAlpha),
    (e.autoClear = t.autoClear),
    e.setScissorTest(t.scissorTest));
}
function BT(e, t = {}) {
  return (
    (t.background = e.background),
    (t.backgroundNode = e.backgroundNode),
    (t.overrideMaterial = e.overrideMaterial),
    t
  );
}
function VT(e, t) {
  return ((t = BT(e, t)), (e.background = null), (e.backgroundNode = null), (e.overrideMaterial = null), t);
}
function HT(e, t) {
  ((e.background = t.background),
    (e.backgroundNode = t.backgroundNode),
    (e.overrideMaterial = t.overrideMaterial));
}
function UT(e, t, n) {
  return ((n = RT(e, n)), (n = VT(t, n)), n);
}
function WT(e, t, n) {
  (zT(e, n), HT(t, n));
}
var GT = new on(),
  KT = class extends Km {
    static get type() {
      return `RTTNode`;
    }
    constructor(e, t = null, n = null, r = {}) {
      let { autoUpdate: i = !0, resolutionScale: a = 1 } = r,
        o = new Dn(t ?? 1, n ?? 1, { type: C, ...r });
      (super(o.texture, Vm()),
        (this.isRTTNode = !0),
        (this.node = e),
        (this.width = t),
        (this.height = n),
        (this.renderTarget = o),
        (this.textureNeedsUpdate = !0),
        (this.autoUpdate = i),
        (this._resolutionScale = a),
        (this._quadMesh = new IT(new Zy())),
        (this._rendererState = {}),
        (this.updateBeforeType = Xc.FRAME));
    }
    get autoResize() {
      return this.width === null;
    }
    setup(e) {
      return (
        (this._quadMesh.material.contextNode = Cp(e.getSharedContext())),
        (this._quadMesh.material.fragmentNode = this.node),
        (this._quadMesh.material.name = `RTT`),
        (this._quadMesh.material.needsUpdate = !0),
        super.setup(e)
      );
    }
    setSize(e, t) {
      let n = Math.floor(e * this._resolutionScale),
        r = Math.floor(t * this._resolutionScale);
      (this.renderTarget.setSize(n, r), (this.textureNeedsUpdate = !0));
    }
    setResolutionScale(e) {
      return (
        (this._resolutionScale = e),
        this.autoResize === !1 && this.setSize(this.width, this.height),
        this
      );
    }
    getResolutionScale() {
      return this._resolutionScale;
    }
    set value(e) {
      this.renderTarget &&
        e !== this.renderTarget.texture &&
        Dt(`TSL: "rtt()" does not allow overwriting the value.`);
    }
    get value() {
      return this.renderTarget ? this.renderTarget.texture : null;
    }
    updateBefore(e) {
      let { renderer: t } = e;
      if (this.textureNeedsUpdate === !1 && this.autoUpdate === !1) return;
      if (((this.textureNeedsUpdate = !1), this.autoResize === !0)) {
        let e = t.getDrawingBufferSize(GT),
          n = Math.floor(e.width * this._resolutionScale),
          r = Math.floor(e.height * this._resolutionScale);
        (n !== this.renderTarget.width || r !== this.renderTarget.height) &&
          (this.renderTarget.setSize(n, r), (this.textureNeedsUpdate = !0));
      }
      let n = `RTT`,
        r = this.name || this.node.name;
      (r && (n = r + ` [ ` + n + ` ]`),
        (this._quadMesh.name = n),
        RT(t, this._rendererState),
        t.setRenderTarget(this.renderTarget),
        this._quadMesh.render(t),
        zT(t, this._rendererState));
    }
    clone() {
      let e = new Km(this.value, this.uvNode, this.levelNode);
      return ((e.sampler = this.sampler), (e.referenceNode = this), e);
    }
    dispose() {
      (this.renderTarget.dispose(), this._quadMesh.material.dispose(), super.dispose());
    }
  },
  qT = (e, ...t) => new KT(Ql(e), ...t),
  JT = (e, ...t) => (e.isSampleNode || e.isTextureNode ? e : e.isPassNode ? e.getTextureNode() : qT(e, ...t)),
  YT = P(([e, t, n], r) => {
    let i;
    r.renderer.coordinateSystem === 2001
      ? ((e = hu(e.x, e.y.oneMinus()).mul(2).sub(1)), (i = Su(R(e, t), 1)))
      : (i = Su(R(e.x, e.y.oneMinus(), t).mul(2).sub(1), 1));
    let a = Su(n.mul(i));
    return a.xyz.div(a.w);
  }),
  XT = P(([e, t]) => {
    let n = t.mul(Su(e, 1)),
      r = n.xy.div(n.w).mul(0.5).add(0.5).toVar();
    return hu(r.x, r.y.oneMinus());
  }),
  ZT = P(([e]) => {
    let t = e.xy.div(e.w).mul(0.5).add(0.5).toVar();
    return hu(t.x, t.y.oneMinus());
  }).setLayout({
    name: `getScreenPositionFromClip`,
    type: `vec2`,
    inputs: [{ name: `clipPosition`, type: `vec4` }],
  }),
  QT = P(([e, t, n]) => {
    let r = Hm(Xm(t)),
      i = gu(e.mul(r)).toVar(),
      a = Xm(t, i).toVar(),
      o = Xm(t, i.sub(gu(2, 0))).toVar(),
      s = Xm(t, i.sub(gu(1, 0))).toVar(),
      c = Xm(t, i.add(gu(1, 0))).toVar(),
      l = Xm(t, i.add(gu(2, 0))).toVar(),
      u = Xm(t, i.add(gu(0, 2))).toVar(),
      d = Xm(t, i.add(gu(0, 1))).toVar(),
      f = Xm(t, i.sub(gu(0, 1))).toVar(),
      p = Xm(t, i.sub(gu(0, 2))).toVar(),
      m = Mf(kd(F(2).mul(s).sub(o), a)).toVar(),
      h = Mf(kd(F(2).mul(c).sub(l), a)).toVar(),
      g = Mf(kd(F(2).mul(d).sub(u), a)).toVar(),
      _ = Mf(kd(F(2).mul(f).sub(p), a)).toVar(),
      v = YT(e, a, n).toVar();
    return vf(
      $f(
        m
          .lessThan(h)
          .select(
            v.sub(YT(e.sub(hu(F(1).div(r.x), 0)), s, n)),
            v.negate().add(YT(e.add(hu(F(1).div(r.x), 0)), c, n)),
          ),
        g
          .lessThan(_)
          .select(
            v.sub(YT(e.add(hu(0, F(1).div(r.y))), d, n)),
            v.negate().add(YT(e.sub(hu(0, F(1).div(r.y))), f, n)),
          ),
      ),
    );
  }),
  $T = P(([e]) => yf(F(52.9829189).mul(yf(Qf(e, hu(0.06711056, 0.00583715)))))).setLayout({
    name: `interleavedGradientNoise`,
    type: `float`,
    inputs: [{ name: `position`, type: `vec2` }],
  }),
  eE = P(([e, t, n]) => {
    let r = F(2.399963229728653),
      i = mf(F(e).add(0.5).div(F(t))),
      a = F(e).mul(r).add(n);
    return hu(Sf(a), bf(a)).mul(i);
  }).setLayout({
    name: `vogelDiskSample`,
    type: `vec2`,
    inputs: [
      { name: `sampleIndex`, type: `int` },
      { name: `samplesCount`, type: `int` },
      { name: `phi`, type: `float` },
    ],
  }),
  tE = class extends al {
    static get type() {
      return `SampleNode`;
    }
    constructor(e, t = null) {
      (super(), (this.callback = e), (this.uvNode = t), (this.isSampleNode = !0));
    }
    setup() {
      return this.sample(Vm());
    }
    sample(e) {
      return this.callback(e);
    }
  },
  nE = (e, t = null) => new tE(e, Ql(t)),
  rE = class extends aa {
    constructor(e, t, n = Float32Array) {
      let r = ArrayBuffer.isView(e) ? e : new n(e * t);
      (super(r, t), (this.isStorageInstancedBufferAttribute = !0));
    }
  },
  iE = class extends Zr {
    constructor(e, t, n = Float32Array) {
      let r = ArrayBuffer.isView(e) ? e : new n(e * t);
      (super(r, t), (this.isStorageBufferAttribute = !0));
    }
  },
  aE = (e, t = `float`) => {
    let n, r;
    return (
      t.isStructTypeNode === !0 ? ((n = t.getLength()), (r = Rc(`float`))) : ((n = zc(t)), (r = Rc(t))),
      Pv(new iE(e, n, r), t, e)
    );
  },
  oE = (e, t = `float`) => {
    let n, r;
    t.isStructTypeNode === !0 ? ((n = t.getLength()), (r = Rc(`float`))) : ((n = zc(t)), (r = Rc(t)));
    let i = new rE(e, n, r);
    return Pv(i, t, i.count);
  },
  sE = ru(
    class extends al {
      static get type() {
        return `PointUVNode`;
      }
      constructor() {
        (super(`vec2`), (this.isPointUVNode = !0));
      }
      generate() {
        return `vec2( gl_PointCoord.x, 1.0 - gl_PointCoord.y )`;
      }
    },
  ),
  cE = new An(),
  lE = bd(0)
    .setGroup(_d)
    .onRenderUpdate(({ scene: e }) => e.backgroundBlurriness),
  uE = bd(1)
    .setGroup(_d)
    .onRenderUpdate(({ scene: e }) => e.backgroundIntensity),
  dE = bd(new An())
    .setGroup(_d)
    .onRenderUpdate(({ scene: e }) => {
      let t = e.background;
      return (
        (t !== null && t.isTexture && t.mapping !== 300) || (e.backgroundNode && e.backgroundNode.isNode)
          ? cE.makeRotationFromEuler(e.backgroundRotation).transpose()
          : cE.identity(),
        cE
      );
    }),
  fE = class extends Km {
    static get type() {
      return `StorageTextureNode`;
    }
    constructor(e, t, n = null) {
      (super(e, t),
        (this.storeNode = n),
        (this.mipLevel = 0),
        (this.isStorageTextureNode = !0),
        (this.access = Qc.WRITE_ONLY));
    }
    getInputType() {
      return `storageTexture`;
    }
    getTransformedUV(e) {
      return e;
    }
    setup(e) {
      super.setup(e);
      let t = e.getNodeProperties(this);
      return ((t.storeNode = this.storeNode), t);
    }
    setAccess(e) {
      return ((this.access = e), this);
    }
    setMipLevel(e) {
      return ((this.mipLevel = e), this);
    }
    generate(e, t) {
      return this.storeNode === null ? super.generate(e, t) : (this.generateStore(e), ``);
    }
    generateSnippet(e, t, n, r, i, a, o, s, c) {
      let l = this.value;
      return e.generateStorageTextureLoad(l, t, n, r, a, c);
    }
    toReadWrite() {
      return this.setAccess(Qc.READ_WRITE);
    }
    toReadOnly() {
      return this.setAccess(Qc.READ_ONLY);
    }
    toWriteOnly() {
      return this.setAccess(Qc.WRITE_ONLY);
    }
    store(e, t) {
      let n = this.clone();
      return (
        (n.referenceNode = this.getBase()),
        (n.uvNode = e),
        (n.storeNode = t),
        t !== null && n.toStack(),
        n
      );
    }
    generateStore(e) {
      let { uvNode: t, storeNode: n, depthNode: r } = e.getNodeProperties(this),
        i = super.generate(e, `property`),
        a = t.build(e, this.value.is3DTexture === !0 ? `uvec3` : `uvec2`),