// bytes 710522-777437 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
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
