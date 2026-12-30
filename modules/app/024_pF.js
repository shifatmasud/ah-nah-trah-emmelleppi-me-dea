// bytes 844528-953761 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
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
          let e = n.itemSize * s.BYTES_PER_ELEMENT;
          c = (Math.floor((e + 3) / 4) * 4) / s.BYTES_PER_ELEMENT;
        }
        if (c !== void 0) {
          let e = n.itemSize,
            t = new s.constructor(n.count * c);
          for (let r = 0; r < n.count; r++) t.set(s.subarray(r * e, r * e + e), r * c);
          ((n.isStorageBufferAttribute || n.isStorageInstancedBufferAttribute) &&
            ((n.itemSize = c), (n.array = t)),
            (s = t),
            (i._itemSize = e),
            (i._paddedItemSize = c));
        }
        let l = s.byteLength,
          u = l + ((4 - (l % 4)) % 4);
        ((MF.label = n.name),
          (MF.size = u),
          (MF.usage = t),
          (MF.mappedAtCreation = !0),
          (a = o.createBuffer(MF)),
          MF.reset(),
          new s.constructor(a.getMappedRange()).set(s),
          a.unmap(),
          (i.buffer = a));
      }
    }
    updateAttribute(e) {
      let t = this._getBufferAttribute(e),
        n = this.backend,
        r = n.device,
        i = n.get(t),
        a = n.get(t).buffer,
        o = t.array,
        s = i._itemSize,
        c = i._paddedItemSize;
      if (c !== void 0) {
        o = new o.constructor(t.count * c);
        for (let e = 0; e < t.count; e++) o.set(t.array.subarray(e * s, e * s + s), e * c);
        (t.isStorageBufferAttribute || t.isStorageInstancedBufferAttribute) && (t.array = o);
      }
      let l = t.updateRanges;
      if (l.length === 0) r.queue.writeBuffer(a, 0, o, 0);
      else {
        let e = bt(o),
          n = e ? 1 : o.BYTES_PER_ELEMENT;
        for (let t = 0, i = l.length; t < i; t++) {
          let i = l[t],
            u,
            d;
          if (c !== void 0) {
            let e = Math.floor(i.start / s),
              t = Math.ceil((i.start + i.count) / s) - e;
            ((u = e * c * n), (d = t * c * n));
          } else ((u = i.start * n), (d = i.count * n));
          let f = u * (e ? o.BYTES_PER_ELEMENT : 1);
          r.queue.writeBuffer(a, f, o, u, d);
        }
        t.clearUpdateRanges();
      }
    }
    createShaderVertexBuffers(e) {
      let t = e.getAttributes(),
        n = new Map();
      for (let e = 0; e < t.length; e++) {
        let r = t[e],
          i = r.array.BYTES_PER_ELEMENT,
          a = this._getBufferAttribute(r),
          o = n.get(a);
        if (o === void 0) {
          let e, t;
          (r.isInterleavedBufferAttribute === !0
            ? ((e = r.data.stride * i), (t = r.data.isInstancedInterleavedBuffer ? mP.Instance : mP.Vertex))
            : ((e = r.itemSize * i),
              (t = r.isInstancedBufferAttribute ? mP.Instance : mP.Vertex),
              r.itemSize > 1 && e % 4 != 0 && (e = Math.floor((e + 3) / 4) * 4)),
            (o = { arrayStride: e, attributes: [], stepMode: t }),
            n.set(a, o));
        }
        let s = this._getVertexFormat(r),
          c = r.isInterleavedBufferAttribute === !0 ? r.offset * i : 0;
        o.attributes.push({ shaderLocation: e, offset: c, format: s });
      }
      return Array.from(n.values());
    }
    destroyAttribute(e) {
      let t = this.backend;
      (t.get(this._getBufferAttribute(e)).buffer.destroy(), t.delete(e));
    }
    async getArrayBufferAsync(e, t = null, n = 0, r = -1) {
      let i = this.backend,
        a = i.device,
        o = i.get(this._getBufferAttribute(e)).buffer,
        s = r === -1 ? o.size - n : r,
        c;
      if (t !== null && t.isReadbackBuffer) {
        let e = i.get(t);
        if (t._mapped === !0)
          throw Error(`THREE.WebGPUAttributeUtils: ReadbackBuffer must be released before being used again.`);
        if (((t._mapped = !0), e.readBufferGPU === void 0)) {
          ((MF.label = `${t.name}_readback`),
            (MF.size = t.maxByteLength),
            (MF.usage = GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ),
            (c = a.createBuffer(MF)),
            MF.reset());
          let n = () => {
              ((t.buffer = null), (t._mapped = !1), c.unmap());
            },
            r = () => {
              ((t.buffer = null),
                (t._mapped = !1),
                c.destroy(),
                i.delete(t),
                t.removeEventListener(`release`, n),
                t.removeEventListener(`dispose`, r));
            };
          (t.addEventListener(`release`, n), t.addEventListener(`dispose`, r), (e.readBufferGPU = c));
        } else c = e.readBufferGPU;
      } else
        ((MF.label = `${e.name}_readback`),
          (MF.size = s),
          (MF.usage = GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ),
          (c = a.createBuffer(MF)),
          MF.reset());
      NF.label = `readback_encoder_${e.name}`;
      let l = a.createCommandEncoder(NF);
      if (
        (NF.reset(),
        l.copyBufferToBuffer(o, n, c, 0, s),
        CP(a, l.finish()),
        await c.mapAsync(GPUMapMode.READ, 0, s),
        t === null)
      ) {
        let e = c.getMappedRange(0, s).slice();
        return (c.destroy(), e);
      }
      if (t.isReadbackBuffer) return ((t.buffer = c.getMappedRange(0, s)), t);
      {
        let e = c.getMappedRange(0, s);
        return (new Uint8Array(t).set(new Uint8Array(e)), c.destroy(), t);
      }
    }
    _getVertexFormat(e) {
      let { itemSize: t, normalized: n } = e,
        r = e.array.constructor,
        i = e.constructor,
        a;
      if (t === 1) a = IF.get(r);
      else {
        let e = (FF.get(i) || PF.get(r))[+!!n];
        if (e) {
          let n = r.BYTES_PER_ELEMENT * t,
            i = (Math.floor((n + 3) / 4) * 4) / r.BYTES_PER_ELEMENT;
          if (i % 1) throw Error(`THREE.WebGPUAttributeUtils: Bad vertex format item size.`);
          a = `${e}x${i}`;
        }
      }
      return (a || Dt(`WebGPUAttributeUtils: Vertex format not supported yet.`), a);
    }
    _getBufferAttribute(e) {
      return (e.isInterleavedBufferAttribute && (e = e.data), e);
    }
  },
  RF = new wP(),
  zF = new TP(),
  BF = new PP(),
  VF = class {
    constructor(e) {
      ((this.layoutGPU = e), (this.usedTimes = 0));
    }
  },
  HF = class {
    constructor(e) {
      ((this.backend = e), (this._bindGroupLayoutCache = new Map()));
    }
    createBindingsLayout(e) {
      let t = this.backend,
        n = t.device,
        r = t.get(e);
      if (r.layout) return r.layout.layoutGPU;
      let i = this._createLayoutEntries(e),
        a = Mc(JSON.stringify(i)),
        o = this._bindGroupLayoutCache.get(a);
      return (
        o === void 0 &&
          ((o = new VF(n.createBindGroupLayout({ entries: i }))), this._bindGroupLayoutCache.set(a, o)),
        o.usedTimes++,
        (r.layout = o),
        (r.layoutKey = a),
        o.layoutGPU
      );
    }
    createBindings(e, t, n, r = 0) {
      let { backend: i } = this,
        a = i.get(e),
        o = this.createBindingsLayout(e),
        s;
      (n !== `` &&
        (a.groups === void 0 && ((a.groups = {}), (a.versions = {})),
        a.versions[n] === r && (s = a.groups[n])),
        s === void 0 &&
          ((s = this.createBindGroup(e, o)), n !== `` && ((a.groups[n] = s), (a.versions[n] = r))),
        (a.group = s));
    }
    updateBinding(e) {
      let t = this.backend,
        n = t.device,
        r = e.buffer,
        i = t.get(e).buffer,
        a = e.updateRanges;
      if (a.length === 0) n.queue.writeBuffer(i, 0, r, 0);
      else {
        let e = bt(r),
          t = e ? 1 : r.BYTES_PER_ELEMENT,
          o = a[0].start;
        for (let s = 0, c = a.length; s < c; s++) {
          let c = a[s],
            l = a[s + 1],
            u = c.start + c.count;
          if (l !== void 0 && l.start === u) continue;
          let d = o * t,
            f = (u - o) * t,
            p = d * (e ? r.BYTES_PER_ELEMENT : 1);
          (n.queue.writeBuffer(i, p, r, d, f), l !== void 0 && (o = l.start));
        }
      }
    }
    createBindGroupIndex(e, t) {
      let n = this.backend.device,
        r = GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
        i = e[0];
      ((zF.label = `bindingCameraIndex_` + i), (zF.size = 16), (zF.usage = r));
      let a = n.createBuffer(zF);
      (zF.reset(),
        n.queue.writeBuffer(a, 0, e, 0),
        (RF.label = `bindGroupCameraIndex_` + i),
        (RF.layout = t),
        RF.entries.push({ binding: 0, resource: { buffer: a } }));
      let o = n.createBindGroup(RF);
      return (RF.reset(), o);
    }
    createBindGroup(e, t) {
      let n = this.backend,
        r = n.device,
        i = 0;
      ((RF.label = `bindGroup_` + e.name), (RF.layout = t));
      for (let t of e.bindings) {
        if (t.isUniformBuffer) {
          let e = n.get(t);
          RF.entries.push({ binding: i, resource: { buffer: e.buffer } });
        } else if (t.isStorageBuffer) {
          let e = n.get(t.attribute).buffer;
          RF.entries.push({ binding: i, resource: { buffer: e } });
        } else if (t.isSampledTexture) {
          let e = n.get(t.texture),
            a;
          if (e.externalTexture !== void 0) a = r.importExternalTexture({ source: e.externalTexture });
          else {
            let n = t.store ? 1 : e.texture.mipLevelCount,
              r = t.store ? t.mipLevel : 0,
              i = `view-${e.texture.width}-${e.texture.height}`;
            if (
              (e.texture.depthOrArrayLayers > 1 && (i += `-${e.texture.depthOrArrayLayers}`),
              (i += `-${n}-${r}`),
              (a = e[i]),
              a === void 0)
            ) {
              let o = pP.All,
                s;
              ((s = t.isSampledCubeTexture
                ? fP.Cube
                : t.texture.isArrayTexture ||
                    t.texture.isDataArrayTexture ||
                    t.texture.isCompressedArrayTexture
                  ? fP.TwoDArray
                  : t.isSampledTexture3D
                    ? fP.ThreeD
                    : fP.TwoD),
                (BF.aspect = o),
                (BF.dimension = s),
                (BF.mipLevelCount = n),
                (BF.baseMipLevel = r),
                (a = e[i] = e.texture.createView(BF)),
                BF.reset());
            }
          }
          RF.entries.push({ binding: i, resource: a });
        } else if (t.isSampler) {
          let e = n.get(t);
          RF.entries.push({ binding: i, resource: e.sampler });
        }
        i++;
      }
      let a = r.createBindGroup(RF);
      return (RF.reset(), a);
    }
    _createLayoutEntries(e) {
      let t = [],
        n = 0;
      for (let r of e.bindings) {
        let e = this.backend,
          i = { binding: n, visibility: r.visibility };
        if (r.isUniformBuffer || r.isStorageBuffer) {
          let e = {};
          (r.isStorageBuffer &&
            (e.type =
              r.visibility & JN.COMPUTE
                ? r.access === Qc.READ_WRITE || r.access === Qc.WRITE_ONLY
                  ? sP.Storage
                  : sP.ReadOnlyStorage
                : r.nodeUniform && r.nodeUniform.isAtomic && r.visibility & JN.FRAGMENT
                  ? sP.Storage
                  : sP.ReadOnlyStorage),
            (i.buffer = e));
        } else if (r.isSampledTexture && r.store) {
          let e = {};
          e.format = this.backend.get(r.texture).texture.format;
          let t = r.access;
          ((e.access = t === Qc.READ_WRITE ? cP.ReadWrite : t === Qc.WRITE_ONLY ? cP.WriteOnly : cP.ReadOnly),
            r.texture.isArrayTexture
              ? (e.viewDimension = fP.TwoDArray)
              : r.texture.is3DTexture && (e.viewDimension = fP.ThreeD),
            (i.storageTexture = e));
        } else if (r.isSampledTexture) {
          let t = {},
            { primarySamples: n } = e.utils.getTextureSampleData(r.texture);
          if (
            (n > 1 &&
              ((t.multisampled = !0), r.texture.isDepthTexture || (t.sampleType = uP.UnfilterableFloat)),
            r.texture.isDepthTexture)
          )
            t.sampleType =
              e.compatibilityMode && r.texture.compareFunction === null ? uP.UnfilterableFloat : uP.Depth;
          else {
            let e = r.texture.type;
            e === 1013
              ? (t.sampleType = uP.SInt)
              : e === 1014
                ? (t.sampleType = uP.UInt)
                : r.texture.normalized === !0 && (e === 1011 || e === 1012)
                  ? (t.sampleType = uP.UnfilterableFloat)
                  : e === 1015 &&
                    (t.sampleType = this.backend.hasFeature(`float32-filterable`)
                      ? uP.Float
                      : uP.UnfilterableFloat);
          }
          (r.isSampledCubeTexture
            ? (t.viewDimension = fP.Cube)
            : r.texture.isArrayTexture || r.texture.isDataArrayTexture || r.texture.isCompressedArrayTexture
              ? (t.viewDimension = fP.TwoDArray)
              : r.isSampledTexture3D && (t.viewDimension = fP.ThreeD),
            (i.texture = t));
        } else if (r.isSampler) {
          let t = {};
          (r.texture.isDepthTexture &&
            (t.type =
              r.texture.compareFunction !== null &&
              r.textureNode.isSampleCompare() &&
              e.hasCompatibility(_t.TEXTURE_COMPARE)
                ? lP.Comparison
                : lP.NonFiltering),
            (i.sampler = t));
        } else Dt(`WebGPUBindingUtils: Unsupported binding "${r}".`);
        (t.push(i), n++);
      }
      return t;
    }
    deleteBindGroupData(e) {
      let { backend: t } = this,
        n = t.get(e);
      n.layout &&
        (n.layout.usedTimes--,
        n.layout.usedTimes === 0 && this._bindGroupLayoutCache.delete(n.layoutKey),
        (n.layout = void 0),
        (n.layoutKey = void 0));
    }
    dispose() {
      this._bindGroupLayoutCache.clear();
    }
  },
  UF = class {
    constructor(e) {
      this.backend = e;
    }
    getMaxAnisotropy() {
      return 16;
    }
    getUniformBufferLimit() {
      return this.backend.device.limits.maxUniformBufferBindingSize;
    }
  },
  WF = class {
    constructor() {
      ((this.label = ``), (this.layout = null), (this.compute = null));
    }
    reset() {
      ((this.label = ``), (this.layout = null), (this.compute = null));
    }
  },
  GF = class {
    constructor() {
      ((this.label = ``), (this.bindGroupLayouts = null));
    }
    reset() {
      ((this.label = ``), (this.bindGroupLayouts = null));
    }
  },
  KF = new WF(),
  qF = new GF(),
  JF = new DP(),
  YF = new AP(),
  XF = class {
    constructor(e) {
      this.backend = e;
    }
    _getSampleCount(e) {
      return this.backend.utils.getSampleCountRenderContext(e);
    }
    createRenderPipeline(e, t) {
      let { object: n, material: r, geometry: i, pipeline: a } = e,
        { vertexProgram: o, fragmentProgram: s } = a,
        c = this.backend,
        l = c.device,
        u = c.utils,
        d = c.get(a),
        f = [];
      for (let t of e.getBindings()) {
        let { layoutGPU: e } = c.get(t).layout;
        f.push(e);
      }
      let p = c.attributeUtils.createShaderVertexBuffers(e),
        m;
      r.blending !== 0 && (r.blending !== 1 || r.transparent !== !1) && (m = this._getBlending(r));
      let h = {};
      r.stencilWrite === !0 &&
        (h = {
          compare: this._getStencilCompare(r),
          failOp: this._getStencilOperation(r.stencilFail),
          depthFailOp: this._getStencilOperation(r.stencilZFail),
          passOp: this._getStencilOperation(r.stencilZPass),
        });
      let g = this._getColorWriteMask(r),
        _ = [];
      if (e.context.textures !== null) {
        let t = e.context.textures,
          n = e.context.mrt;
        for (let e = 0; e < t.length; e++) {
          let r = t[e],
            i = u.getTextureFormatGPU(r),
            a;
          if (n !== null) {
            if (this.backend.compatibilityMode !== !0) {
              let e = n.getBlendMode(r.name);
              e.blending === 6 ? (a = m) : e.blending !== 0 && (a = this._getBlending(e));
            } else
              (Ot(
                `WebGPURenderer: Multiple Render Targets (MRT) blending configuration is not fully supported in compatibility mode. The material blending will be used for all render targets.`,
              ),
                (a = m));
          } else a = m;
          _.push({ format: i, blend: a, writeMask: g });
        }
      } else {
        let t = u.getCurrentColorFormat(e.context);
        _.push({ format: t, blend: m, writeMask: g });
      }
      let v = c.get(o).module,
        y = c.get(s).module,
        b = this._getPrimitiveState(n, i, r),
        x = this._getDepthCompare(r),
        S = u.getCurrentDepthStencilFormat(e.context),
        C = this._getSampleCount(e.context);
      qF.bindGroupLayouts = f;
      let w = l.createPipelineLayout(qF);
      (qF.reset(),
        (YF.label = `renderPipeline_${r.name || r.type}_${r.id}`),
        (YF.vertex = Object.assign({}, v, { buffers: p })),
        (YF.fragment = Object.assign({}, y, { targets: _ })),
        (YF.primitive = b),
        (YF.multisample.count = C),
        (YF.multisample.alphaToCoverageEnabled = r.alphaToCoverage && C > 1),
        (YF.layout = w));
      let T = {},
        E = e.context.depth,
        D = e.context.stencil;
      ((E === !0 || D === !0) &&
        (E === !0 && ((T.format = S), (T.depthWriteEnabled = r.depthWrite), (T.depthCompare = x)),
        D === !0 &&
          ((T.stencilFront = h),
          (T.stencilBack = h),
          (T.stencilReadMask = r.stencilFuncMask),
          (T.stencilWriteMask = r.stencilWriteMask)),
        r.polygonOffset === !0 &&
          b.topology === qN.TriangleList &&
          ((T.depthBias = r.polygonOffsetUnits),
          (T.depthBiasSlopeScale = r.polygonOffsetFactor),
          (T.depthBiasClamp = 0)),
        (YF.depthStencil = T)),
        l.pushErrorScope(`validation`));
      let O = [
          { program: o, module: v.module },
          { program: s, module: y.module },
        ],
        k = YF.label;
      if (t === null)
        ((d.pipeline = l.createRenderPipeline(YF)),
          YF.reset(),
          l.popErrorScope().then((e) => {
            e !== null &&
              ((d.error = !0),
              Dt(`WebGPURenderer: Render pipeline creation failed (${k}): ${e.message}`),
              this._reportShaderDiagnostics(O, k));
          }));
      else {
        let e = new Promise(async (e) => {
          try {
            let e = null,
              t = null;
            try {
              t = l.createRenderPipelineAsync(YF);
            } catch (t) {
              e = t;
            }
            if ((YF.reset(), t !== null))
              try {
                d.pipeline = await t;
              } catch (t) {
                e = t;
              }
            let n = await l.popErrorScope();
            if (n !== null || e !== null) {
              d.error = !0;
              let t = (n && n.message) || (e && e.message) || `unknown`;
              (Dt(`WebGPURenderer: Async render pipeline creation failed (${k}): ${t}`),
                await this._reportShaderDiagnostics(O, k));
            }
          } finally {
            e();
          }
        });
        t.push(e);
      }
    }
    createBundleEncoder(e, t = `renderBundleEncoder`) {
      let { utils: n, device: r } = this.backend,
        i = n.getCurrentDepthStencilFormat(e),
        a = n.getCurrentColorFormats(e),
        o = this._getSampleCount(e);
      ((JF.label = t), (JF.colorFormats = a), (JF.depthStencilFormat = i), (JF.sampleCount = o));
      let s = r.createRenderBundleEncoder(JF);
      return (JF.reset(), s);
    }
    createComputePipeline(e, t, n = null) {
      let r = this.backend,
        i = r.device,
        a = r.get(e.computeProgram).module,
        o = r.get(e),
        s = [];
      for (let e of t) {
        let { layoutGPU: t } = r.get(e).layout;
        s.push(t);
      }
      let c = e.computeProgram,
        l = `computePipeline_${c.stage}${c.name ? `_${c.name}` : ``}`;
      (i.pushErrorScope(`validation`), (qF.bindGroupLayouts = s));
      let u = i.createPipelineLayout(qF);
      if ((qF.reset(), (KF.label = l), (KF.compute = a), (KF.layout = u), n === null))
        ((o.pipeline = i.createComputePipeline(KF)),
          KF.reset(),
          i.popErrorScope().then((e) => {
            e !== null &&
              ((o.error = !0),
              Dt(`WebGPURenderer: Compute pipeline creation failed (${l}): ${e.message}`),
              this._reportShaderDiagnostics([{ program: c, module: a.module }], l));
          }));
      else {
        let e = new Promise(async (e) => {
          try {
            let e = null,
              t = null;
            try {
              t = i.createComputePipelineAsync(KF);
            } catch (t) {
              e = t;
            }
            if ((KF.reset(), t !== null))
              try {
                o.pipeline = await t;
              } catch (t) {
                e = t;
              }
            let n = await i.popErrorScope();
            if (n !== null || e !== null) {
              o.error = !0;
              let t = (n && n.message) || (e && e.message) || `unknown`;
              (Dt(`WebGPURenderer: Async compute pipeline creation failed (${l}): ${t}`),
                await this._reportShaderDiagnostics([{ program: c, module: a.module }], l));
            }
          } finally {
            e();
          }
        });
        n.push(e);
      }
    }
    async _reportShaderDiagnostics(e, t) {
      for (let { program: n, module: r } of e) {
        let e = await r.getCompilationInfo();
        if (e.messages.length === 0) continue;
        let i = n.code.split(`
`);
        for (let r of e.messages) {
          let e = r.lineNum > 0 ? ` at line ${r.lineNum}${r.linePos > 0 ? `:${r.linePos}` : ``}` : ``,
            a = `WebGPURenderer [${t} / ${n.stage} ${r.type}]${e}: ${r.message}`,
            o = ``;
          (r.lineNum > 0 &&
            r.lineNum <= i.length &&
            ((o = `\n  ${i[r.lineNum - 1]}`), r.linePos > 0 && (o += `\n  ${` `.repeat(r.linePos - 1)}^`)),
            (r.type === `error` ? Dt : Et)(a + o));
        }
      }
    }
    _getBlending(e) {
      let t,
        n,
        r = e.blending,
        i = e.blendSrc,
        a = e.blendDst,
        o = e.blendEquation;
      if (r === 5) {
        let r = e.blendSrcAlpha === null ? i : e.blendSrcAlpha,
          s = e.blendDstAlpha === null ? a : e.blendDstAlpha,
          c = e.blendEquationAlpha === null ? o : e.blendEquationAlpha;
        ((t = {
          srcFactor: this._getBlendFactor(i),
          dstFactor: this._getBlendFactor(a),
          operation: this._getBlendOperation(o),
        }),
          (n = {
            srcFactor: this._getBlendFactor(r),
            dstFactor: this._getBlendFactor(s),
            operation: this._getBlendOperation(c),
          }));
      } else {
        let i = e.premultipliedAlpha,
          a = (e, r, i, a) => {
            ((t = { srcFactor: e, dstFactor: r, operation: iP.Add }),
              (n = { srcFactor: i, dstFactor: a, operation: iP.Add }));
          };
        if (i)
          switch (r) {
            case 1:
              a(rP.One, rP.OneMinusSrcAlpha, rP.One, rP.OneMinusSrcAlpha);
              break;
            case 2:
              a(rP.One, rP.One, rP.One, rP.One);
              break;
            case 3:
              a(rP.Zero, rP.OneMinusSrc, rP.Zero, rP.One);
              break;
            case 4:
              a(rP.Dst, rP.OneMinusSrcAlpha, rP.Zero, rP.One);
          }
        else
          switch (r) {
            case 1:
              a(rP.SrcAlpha, rP.OneMinusSrcAlpha, rP.One, rP.OneMinusSrcAlpha);
              break;
            case 2:
              a(rP.SrcAlpha, rP.One, rP.One, rP.One);
              break;
            case 3:
              Dt(
                `WebGPURenderer: "SubtractiveBlending" requires "${e.isMaterial ? `material` : `blendMode`}.premultipliedAlpha = true".`,
              );
              break;
            case 4:
              Dt(
                `WebGPURenderer: "MultiplyBlending" requires "${e.isMaterial ? `material` : `blendMode`}.premultipliedAlpha = true".`,
              );
          }
      }
      if (t !== void 0 && n !== void 0) return { color: t, alpha: n };
      Dt(`WebGPURenderer: Invalid blending: `, r);
    }
    _getBlendFactor(e) {
      let t;
      switch (e) {
        case 200:
          t = rP.Zero;
          break;
        case 201:
          t = rP.One;
          break;
        case 202:
          t = rP.Src;
          break;
        case 203:
          t = rP.OneMinusSrc;
          break;
        case 204:
          t = rP.SrcAlpha;
          break;
        case 205:
          t = rP.OneMinusSrcAlpha;
          break;
        case 208:
          t = rP.Dst;
          break;
        case 209:
          t = rP.OneMinusDst;
          break;
        case 206:
          t = rP.DstAlpha;
          break;
        case 207:
          t = rP.OneMinusDstAlpha;
          break;
        case 210:
          t = rP.SrcAlphaSaturated;
          break;
        case 211:
        case 213:
          t = rP.Constant;
          break;
        case 212:
        case 214:
          t = rP.OneMinusConstant;
          break;
        default:
          Dt(`WebGPURenderer: Blend factor not supported.`, e);
      }
      return t;
    }
    _getStencilCompare(e) {
      let t,
        n = e.stencilFunc;
      switch (n) {
        case 512:
          t = YN.Never;
          break;
        case 519:
          t = YN.Always;
          break;
        case 513:
          t = YN.Less;
          break;
        case 515:
          t = YN.LessEqual;
          break;
        case 514:
          t = YN.Equal;
          break;
        case 518:
          t = YN.GreaterEqual;
          break;
        case 516:
          t = YN.Greater;
          break;
        case 517:
          t = YN.NotEqual;
          break;
        default:
          Dt(`WebGPURenderer: Invalid stencil function.`, n);
      }
      return t;
    }
    _getStencilOperation(e) {
      let t;
      switch (e) {
        case at:
          t = oP.Keep;
          break;
        case 0:
          t = oP.Zero;
          break;
        case ot:
          t = oP.Replace;
          break;
        case dt:
          t = oP.Invert;
          break;
        case st:
          t = oP.IncrementClamp;
          break;
        case ct:
          t = oP.DecrementClamp;
          break;
        case lt:
          t = oP.IncrementWrap;
          break;
        case ut:
          t = oP.DecrementWrap;
          break;
        default:
          Dt(`WebGPURenderer: Invalid stencil operation.`, t);
      }
      return t;
    }
    _getBlendOperation(e) {
      let t;
      switch (e) {
        case 100:
          t = iP.Add;
          break;
        case 101:
          t = iP.Subtract;
          break;
        case 102:
          t = iP.ReverseSubtract;
          break;
        case 103:
          t = iP.Min;
          break;
        case 104:
          t = iP.Max;
          break;
        default:
          Dt(`WebGPUPipelineUtils: Blend equation not supported.`, e);
      }
      return t;
    }
    _getPrimitiveState(e, t, n) {
      let r = {};
      ((r.topology = this.backend.utils.getPrimitiveTopology(e, n)),
        t.index !== null &&
          e.isLine === !0 &&
          e.isLineSegments !== !0 &&
          (r.stripIndexFormat = t.index.array instanceof Uint16Array ? eP.Uint16 : eP.Uint32));
      let i = n.side === 1;
      return (
        e.isMesh && e.matrixWorld.determinantAffine() < 0 && (i = !i),
        (r.frontFace = i === !0 ? QN.CW : QN.CCW),
        (r.cullMode = n.side === 2 ? $N.None : $N.Back),
        r
      );
    }
    _getColorWriteMask(e) {
      return e.colorWrite === !0 ? aP.All : aP.None;
    }
    _getDepthCompare(e) {
      let t;
      if (e.depthTest === !1) t = YN.Always;
      else {
        let n = this.backend.parameters.reversedDepthBuffer ? At[e.depthFunc] : e.depthFunc;
        switch (n) {
          case 0:
            t = YN.Never;
            break;
          case 1:
            t = YN.Always;
            break;
          case 2:
            t = YN.Less;
            break;
          case 3:
            t = YN.LessEqual;
            break;
          case 4:
            t = YN.Equal;
            break;
          case 5:
            t = YN.GreaterEqual;
            break;
          case 6:
            t = YN.Greater;
            break;
          case 7:
            t = YN.NotEqual;
            break;
          default:
            Dt(`WebGPUPipelineUtils: Invalid depth function.`, n);
        }
      }
      return t;
    }
  },
  ZF = class {
    constructor() {
      ((this.label = ``), (this.type = void 0), (this.count = 0));
    }
    reset() {
      ((this.label = ``), (this.type = void 0), (this.count = 0));
    }
  },
  QF = new TP(),
  $F = new EP(),
  eI = new ZF(),
  tI = class extends UN {
    constructor(e, t, n = 2048) {
      (super(n),
        (this.device = e),
        (this.type = t),
        (eI.label = `queryset_global_timestamp_${t}`),
        (eI.type = `timestamp`),
        (eI.count = this.maxQueries),
        (this.querySet = this.device.createQuerySet(eI)),
        eI.reset());
      let r = this.maxQueries * 8;
      ((QF.label = `buffer_timestamp_resolve_${t}`),
        (QF.size = r),
        (QF.usage = GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC),
        (this.resolveBuffer = this.device.createBuffer(QF)),
        QF.reset(),
        (QF.label = `buffer_timestamp_result_${t}`),
        (QF.size = r),
        (QF.usage = GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ),
        (this.resultBuffer = this.device.createBuffer(QF)),
        QF.reset());
    }
    allocateQueriesForContext(e) {
      if (!this.trackTimestamp || this.isDisposed) return null;
      this.currentQueryIndex + 2 > this.maxQueries &&
        (this.resolveQueriesAsync(), (this.currentQueryIndex = 0), this.queryOffsets.clear());
      let t = this.currentQueryIndex;
      return ((this.currentQueryIndex += 2), this.queryOffsets.set(e, t), t);
    }
    async resolveQueriesAsync() {
      if (!this.trackTimestamp || this.currentQueryIndex === 0 || this.isDisposed) return this.lastValue;
      if (this.pendingResolve) return this.pendingResolve;
      this.pendingResolve = this._resolveQueries();
      try {
        return await this.pendingResolve;
      } finally {
        this.pendingResolve = null;
      }
    }
    async _resolveQueries() {
      if (this.isDisposed) return this.lastValue;
      try {
        if (this.resultBuffer.mapState !== `unmapped`) return this.lastValue;
        let e = new Map(this.queryOffsets),
          t = this.currentQueryIndex,
          n = t * 8;
        ((this.currentQueryIndex = 0), this.queryOffsets.clear());
        let r = this.device.createCommandEncoder($F);
        (r.resolveQuerySet(this.querySet, 0, t, this.resolveBuffer, 0),
          r.copyBufferToBuffer(this.resolveBuffer, 0, this.resultBuffer, 0, n));
        let i = r.finish();
        if ((CP(this.device, i), this.resultBuffer.mapState !== `unmapped`)) return this.lastValue;
        if ((await this.resultBuffer.mapAsync(GPUMapMode.READ, 0, n), this.isDisposed))
          return (this.resultBuffer.mapState === `mapped` && this.resultBuffer.unmap(), this.lastValue);
        let a = new BigUint64Array(this.resultBuffer.getMappedRange(0, n)),
          o = {},
          s = [];
        this.timestamps.clear();
        for (let [t, n] of e) {
          let e = t.match(/^(.*):f(\d+)$/),
            r = parseInt(e[2]);
          (s.includes(r) === !1 && s.push(r), o[r] === void 0 && (o[r] = 0));
          let i = a[n],
            c = a[n + 1],
            l = Number(c - i) / 1e6;
          (this.timestamps.set(t, l), (o[r] += l));
        }
        let c = o[s[s.length - 1]];
        return (this.resultBuffer.unmap(), (this.lastValue = c), (this.frames = s), c);
      } catch (e) {
        return (
          Dt(`Error resolving queries:`, e),
          this.resultBuffer.mapState === `mapped` && this.resultBuffer.unmap(),
          this.lastValue
        );
      }
    }
    async dispose() {
      if (!this.isDisposed) {
        if (((this.isDisposed = !0), this.pendingResolve))
          try {
            await this.pendingResolve;
          } catch (e) {
            Dt(`Error waiting for pending resolve:`, e);
          }
        if (this.resultBuffer && this.resultBuffer.mapState === `mapped`)
          try {
            this.resultBuffer.unmap();
          } catch (e) {
            Dt(`Error unmapping buffer:`, e);
          }
        ((this.querySet &&= (this.querySet.destroy(), null)),
          (this.resolveBuffer &&= (this.resolveBuffer.destroy(), null)),
          (this.resultBuffer &&= (this.resultBuffer.destroy(), null)),
          this.queryOffsets.clear(),
          this.timestamps.clear(),
          (this.frames = []),
          (this.pendingResolve = null));
      }
    }
  },
  nI = class {
    constructor() {
      ((this.label = ``), (this.timestampWrites = void 0));
    }
    reset() {
      ((this.label = ``), (this.timestampWrites = void 0));
    }
  },
  rI = class {
    constructor() {
      ((this.view = null),
        (this.depthLoadOp = void 0),
        (this.depthStoreOp = void 0),
        (this.depthClearValue = void 0),
        (this.depthReadOnly = !1),
        (this.stencilLoadOp = void 0),
        (this.stencilStoreOp = void 0),
        (this.stencilClearValue = 0),
        (this.stencilReadOnly = !1));
    }
    reset() {
      ((this.view = null),
        (this.depthLoadOp = void 0),
        (this.depthStoreOp = void 0),
        (this.depthClearValue = void 0),
        (this.depthReadOnly = !1),
        (this.stencilLoadOp = void 0),
        (this.stencilStoreOp = void 0),
        (this.stencilClearValue = 0),
        (this.stencilReadOnly = !1));
    }
  },
  iI = class {
    constructor() {
      ((this.querySet = null),
        (this.beginningOfPassWriteIndex = void 0),
        (this.endOfPassWriteIndex = void 0));
    }
    reset() {
      ((this.querySet = null),
        (this.beginningOfPassWriteIndex = void 0),
        (this.endOfPassWriteIndex = void 0));
    }
  },
  aI = { r: 0, g: 0, b: 0, a: 1 },
  oI = { r: 0, g: 0, b: 0, a: 0 },
  sI = new TP(),
  cI = new EP(),
  lI = new nI(),
  uI = new ZF(),
  dI = new MP(),
  fI = new iI(),
  pI = new qP(),
  mI = new qP(),
  hI = new NP(),
  gI = new PP(),
  _I = new QP(),
  vI = class extends TN {
    constructor(e = {}) {
      (super(e),
        (this.isWebGPUBackend = !0),
        (this.parameters.alpha = e.alpha === void 0 || e.alpha),
        (this.parameters.requiredLimits = e.requiredLimits === void 0 ? {} : e.requiredLimits),
        (this.compatibilityMode = null),
        (this.device = null),
        (this.defaultRenderPassdescriptor = null),
        (this.utils = new SP(this)),
        (this.attributeUtils = new LF(this)),
        (this.bindingUtils = new HF(this)),
        (this.capabilities = new UF(this)),
        (this.pipelineUtils = new XF(this)),
        (this.textureUtils = new fF(this)),
        (this.occludedResolveCache = new Map()));
      let t = typeof navigator > `u` || /Android/.test(navigator.userAgent) === !1;
      this._compatibility = { [_t.TEXTURE_COMPARE]: t };
    }
    async init(e) {
      await super.init(e);
      let t = this.parameters,
        n;
      if (t.device === void 0) {
        let r = {
            powerPreference: t.powerPreference,
            featureLevel: `compatibility`,
            xrCompatible: e.xr.enabled,
          },
          i = typeof navigator < `u` ? await navigator.gpu.requestAdapter(r) : null;
        if (i === null) throw Error(`THREE.WebGPUBackend: Unable to create WebGPU adapter.`);
        let a = Object.values(hP),
          o = [];
        for (let e of a) i.features.has(e) && o.push(e);
        let s = { requiredFeatures: o, requiredLimits: t.requiredLimits };
        n = await i.requestDevice(s);
      } else n = t.device;
      ((this.compatibilityMode = !n.features.has(`core-features-and-limits`)),
        this.compatibilityMode && (e._samples = 0),
        n.lost.then((t) => {
          if (t.reason === `destroyed`) return;
          let n = {
            api: `WebGPU`,
            message: t.message || `Unknown reason`,
            reason: t.reason || null,
            originalEvent: t,
          };
          e.onDeviceLost(n);
        }),
        (n.onuncapturederror = (t) => {
          let n = t.error,
            r = n && n.constructor ? n.constructor.name : `GPUError`,
            i = (n && n.message) || `Unknown uncaptured GPU error`;
          e.onError({ api: `WebGPU`, type: r, message: i, originalEvent: t });
        }),
        (this.device = n),
        (this.trackTimestamp = this.trackTimestamp && this.hasFeature(hP.TimestampQuery)),
        this.updateSize());
    }
    setXRRenderTargetTextures(e, t, n = null) {
      let r = this.get(e.texture);
      ((r.texture = t),
        (r.format = t.format),
        (r.externalTexture = !0),
        (r.xrViewDescriptors = n),
        (r.initialized = !0));
    }
    get context() {
      let e = this.renderer.getCanvasTarget(),
        t = this.get(e),
        n = t.context;
      if (n === void 0) {
        let r = this.parameters;
        ((n =
          e.isDefaultCanvasTarget === !0 && r.context !== void 0
            ? r.context
            : e.domElement.getContext(`webgpu`)),
          `setAttribute` in e.domElement && e.domElement.setAttribute(`data-engine`, `three.js r186 webgpu`));
        let i = r.alpha ? `premultiplied` : `opaque`,
          a = r.outputType === 1016 ? `extended` : `standard`;
        (n.configure({
          device: this.device,
          format: this.utils.getPreferredCanvasFormat(),
          usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC,
          alphaMode: i,
          toneMapping: { mode: a },
        }),
          (t.context = n));
      }
      return n;
    }
    get coordinateSystem() {
      return ht;
    }
    get hasTimestamp() {
      return !0;
    }
    async getArrayBufferAsync(e, t = null, n = 0, r = -1) {
      return await this.attributeUtils.getArrayBufferAsync(e, t, n, r);
    }
    getContext() {
      return this.context;
    }
    _getDefaultRenderPassDescriptor() {
      let e = this.renderer,
        t = e.getCanvasTarget(),
        n = this.get(t),
        r = e.currentSamples,
        i = n.descriptor;
      if (i === void 0 || n.samples !== r) {
        if (((i = new kP()), i.colorAttachments.push(new OP()), e.depth === !0 || e.stencil === !0)) {
          let t = new rI();
          ((t.view = this.textureUtils.getDepthBuffer(e.depth, e.stencil).createView()),
            (i.depthStencilAttachment = t));
        }
        let t = i.colorAttachments[0];
        (r > 0 ? (t.view = this.textureUtils.getColorBuffer().createView()) : (t.resolveTarget = void 0),
          (n.descriptor = i),
          (n.samples = r));
      }
      let a = i.colorAttachments[0];
      return (
        r > 0
          ? (a.resolveTarget = this.context.getCurrentTexture().createView())
          : (a.view = this.context.getCurrentTexture().createView()),
        i
      );
    }
    _isRenderCameraDepthArray(e) {
      let t = e.camera;
      return e.depthTexture && e.depthTexture.isArrayTexture === !0 && t !== null && t.isArrayCamera === !0;
    }
    _hasExternalTexture(e) {
      let t = e.textures;
      if (t === null) return !1;
      for (let e = 0; e < t.length; e++) if (this.get(t[e]).externalTexture === !0) return !0;
      return !1;
    }
    _getExternalMSAATextures(e, t, n) {
      let r = this.utils.getSampleCount(e.sampleCount);
      if (r === 1) {
        if (t.msaaTextures !== void 0) {
          for (let e of t.msaaTextures) e.destroy();
          t.msaaTextures = void 0;
        }
        return null;
      }
      let i = e.renderTarget,
        a = i.width,
        o = i.height,
        s = t.format;
      if (
        t.msaaTextures === void 0 ||
        t.msaaTextures.length !== n ||
        t.msaaWidth !== a ||
        t.msaaHeight !== o ||
        t.msaaSamples !== r ||
        t.msaaFormat !== s
      ) {
        if (t.msaaTextures !== void 0) for (let e of t.msaaTextures) e.destroy();
        ((hI.size.width = a),
          (hI.size.height = o),
          (hI.sampleCount = r),
          (hI.format = s),
          (hI.usage = GPUTextureUsage.RENDER_ATTACHMENT),
          (t.msaaTextures = []));
        for (let e = 0; e < n; e++)
          ((hI.label = i.texture.name + `-msaa-` + e), t.msaaTextures.push(this.device.createTexture(hI)));
        (hI.reset(), (t.msaaWidth = a), (t.msaaHeight = o), (t.msaaSamples = r), (t.msaaFormat = s));
      }
      return t.msaaTextures;
    }
    _createExternalTextureViews(e, t) {
      let n = [],
        r = e.camera,
        i = t.xrViewDescriptors,
        a = Math.max(i?.length || 0, e.activeCubeFace + 1, 1),
        o = this._getExternalMSAATextures(e, t, a);
      if (i && r !== null && r.isArrayCamera === !0)
        for (let r = 0; r < i.length; r++) {
          let a = t.texture.createView(i[r]);
          n.push({
            view: o === null ? a : o[r].createView(),
            resolveTarget: o !== null && e.renderTarget.resolveColorBuffer === !0 ? a : void 0,
            depthSlice: void 0,
          });
        }
      else {
        let r = e.activeCubeFace,
          i = t.texture.createView({ dimension: fP.TwoD, baseArrayLayer: r, arrayLayerCount: 1 });
        n.push({
          view: o === null ? i : o[r].createView(),
          resolveTarget: o !== null && e.renderTarget.resolveColorBuffer === !0 ? i : void 0,
          depthSlice: void 0,
        });
      }
      return n;
    }
    _getRenderPassDescriptor(e, t = {}) {
      let n = e.renderTarget,
        r = this.get(n),
        i = this._hasExternalTexture(e),
        a = r.descriptors;
      (a === void 0 || r.width !== n.width || r.height !== n.height || r.samples !== n.samples || i) &&
        ((a = {}), (r.descriptors = a));
      let o = e.getCacheKey(),
        s = a[o];
      if (s === void 0 || i) {
        let t = e.textures,
          i = [],
          c,
          l = this._isRenderCameraDepthArray(e);
        for (let r = 0; r < t.length; r++) {
          let a = this.get(t[r]);
          if (a.externalTexture === !0) {
            i.push(...this._createExternalTextureViews(e, a));
            continue;
          }
          if (
            ((gI.label = `colorAttachment_${r}`),
            (gI.baseMipLevel = e.activeMipmapLevel),
            (gI.mipLevelCount = 1),
            (gI.baseArrayLayer = e.activeCubeFace),
            (gI.arrayLayerCount = 1),
            (gI.dimension = fP.TwoD),
            n.isRenderTarget3D)
          )
            ((c = e.activeCubeFace), (gI.baseArrayLayer = 0), (gI.dimension = fP.ThreeD));
          else if (n.isRenderTarget && t[r].image.depth > 1) {
            if (l === !0) {
              let t = e.camera.cameras;
              for (let e = 0; e < t.length; e++) {
                ((gI.baseArrayLayer = e), (gI.arrayLayerCount = 1), (gI.dimension = fP.TwoD));
                let t = a.texture.createView(gI),
                  r = a.msaaTextures?.[e];
                i.push({
                  view: r === void 0 ? t : r.createView(),
                  resolveTarget: r !== void 0 && n.resolveColorBuffer === !0 ? t : void 0,
                  depthSlice: void 0,
                });
              }
            } else gI.dimension = fP.TwoDArray;
          }
          if (l !== !0) {
            let t = a.texture.createView(gI),
              r,
              o;
            (a.msaaTexture === void 0
              ? a.msaaTextures === void 0
                ? ((r = t), (o = void 0))
                : ((r = a.msaaTextures[e.activeCubeFace].createView()),
                  (o = n.resolveColorBuffer === !0 ? t : void 0))
              : ((r = a.msaaTexture.createView()), (o = n.resolveColorBuffer === !0 ? t : void 0)),
              i.push({ view: r, resolveTarget: o, depthSlice: c }));
          }
          gI.reset();
        }
        let u = [];
        for (let e = 0; e < i.length; e++) {
          let t = i[e],
            n = new OP();
          ((n.view = t.view), (n.depthSlice = t.depthSlice), (n.resolveTarget = t.resolveTarget), u.push(n));
        }
        if (((s = { textureViews: i, colorAttachments: u, descriptor: new kP() }), e.depth)) {
          let t = this.get(e.depthTexture);
          (e.depthTexture.isArrayTexture || e.depthTexture.isCubeTexture) &&
            ((gI.dimension = fP.TwoD), (gI.arrayLayerCount = 1), (gI.baseArrayLayer = e.activeCubeFace));
          let n = new rI(),
            r = t.msaaTextures?.[e.activeCubeFace];
          ((n.view = r === void 0 ? t.texture.createView(gI) : r.createView()),
            (s.depthStencilAttachment = n),
            gI.reset());
        }
        ((a[o] = s),
          (r.width = n.width),
          (r.height = n.height),
          (r.samples = n.samples),
          (r.activeMipmapLevel = e.activeMipmapLevel),
          (r.activeCubeFace = e.activeCubeFace));
      }
      let c = s.descriptor;
      c.reset();
      for (let e = 0; e < s.colorAttachments.length; e++) {
        let n = s.colorAttachments[e],
          r = { r: 0, g: 0, b: 0, a: 1 };
        (e === 0 && t.clearValue && (r = t.clearValue),
          (n.loadOp = t.loadOp || ZN.Load),
          (n.storeOp = t.storeOp || XN.Store),
          (n.clearValue = r),
          c.colorAttachments.push(n));
      }
      return (s.depthStencilAttachment && (c.depthStencilAttachment = s.depthStencilAttachment), c);
    }
    beginRender(e) {
      let t = this.get(e),
        n = this.device,
        r = e.occlusionQueryCount,
        i;
      r > 0
        ? (t.currentOcclusionQuerySet && t.currentOcclusionQuerySet.destroy(),
          t.currentOcclusionQueryBuffer && t.currentOcclusionQueryBuffer.destroy(),
          (t.currentOcclusionQuerySet = t.occlusionQuerySet),
          (t.currentOcclusionQueryBuffer = t.occlusionQueryBuffer),
          (t.currentOcclusionQueryObjects = t.occlusionQueryObjects),
          (uI.label = `occlusionQuerySet_${e.id}`),
          (uI.type = `occlusion`),
          (uI.count = r),
          (i = n.createQuerySet(uI)),
          uI.reset(),
          (t.occlusionQuerySet = i),
          (t.occlusionQueryIndex = 0),
          (t.occlusionQueryObjects = Array(r)),
          (t.lastOcclusionObject = null))
        : t.lastOcclusionObject !== void 0 &&
          ((t.lastOcclusionObject = void 0), t.occlusionQuerySet.destroy(), (t.occlusionQuerySet = void 0));
      let a;
      ((a =
        e.textures === null
          ? this._getDefaultRenderPassDescriptor()
          : this._getRenderPassDescriptor(e, { loadOp: ZN.Load })),
        this.initTimestampQuery(gt.RENDER, this.getTimestampUID(e), a),
        (a.occlusionQuerySet = i));
      let o = a.depthStencilAttachment,
        s = e.renderTarget,
        c = e.sampleCount > 1 && s?.storeMultisampledColorBuffer === !1,
        l = e.sampleCount > 1 && s?.storeMultisampledDepthBuffer === !1,
        u = e.sampleCount > 1 && s?.storeMultisampledStencilBuffer === !1,
        d = e.fullscreenPass === !0 && this._hasExternalTexture(e);
      if (e.textures !== null) {
        let t = a.colorAttachments;
        for (let n = 0; n < t.length; n++) {
          let r = t[n];
          if (e.clearColor || c || d) {
            let t = e.mrt ? e.mrt.getClearColor(e.textures[n].name) : null;
            (t === null
              ? n === 0
                ? (r.clearValue = e.clearColorValue)
                : ((aI.r = 0), (aI.g = 0), (aI.b = 0), (aI.a = 1), (r.clearValue = aI))
              : (r.clearValue = t),
              (r.loadOp = ZN.Clear));
          } else r.loadOp = ZN.Load;
          r.storeOp = c ? XN.Discard : XN.Store;
        }
      } else {
        let t = a.colorAttachments[0];
        (e.clearColor ? ((t.clearValue = e.clearColorValue), (t.loadOp = ZN.Clear)) : (t.loadOp = ZN.Load),
          (t.storeOp = XN.Store));
      }
      (e.depth &&
        (e.clearDepth || l
          ? ((o.depthClearValue = e.clearDepthValue), (o.depthLoadOp = ZN.Clear))
          : (o.depthLoadOp = ZN.Load),
        (o.depthStoreOp = l ? XN.Discard : XN.Store)),
        e.stencil &&
          (e.clearStencil || u
            ? ((o.stencilClearValue = e.clearStencilValue), (o.stencilLoadOp = ZN.Clear))
            : (o.stencilLoadOp = ZN.Load),
          (o.stencilStoreOp = u ? XN.Discard : XN.Store)),
        (cI.label = `renderContext_` + e.id));
      let f = n.createCommandEncoder(cI);
      if ((cI.reset(), this._isRenderCameraDepthArray(e) === !0)) {
        let n = e.camera.cameras;
        (!t.layerDescriptors || t.layerDescriptors.length !== n.length
          ? this._createArrayCameraLayerDescriptors(e, t, a, n)
          : this._updateArrayCameraLayerDescriptors(e, t, a, n),
          this._createArrayCameraBundleEncoders(e, t),
          (t.arrayCameraRenderStages = []),
          (t.currentPass = null));
      } else
        ((t.bundleEncoders = void 0),
          (t.bundleSets = void 0),
          (t.arrayCameraRenderStages = void 0),
          (t.currentPass = f.beginRenderPass(a)),
          e.viewport && this.updateViewport(e),
          e.scissor && this.updateScissor(e));
      ((t.descriptor = a), (t.encoder = f), (t.renderBundles = []), this._resetRenderContextData(t));
    }
    _resetRenderContextData(e) {
      ((e.currentSets = { attributes: {}, bindingGroups: [], pipeline: null, index: null }),
        e.currentBlendColor === void 0 && (e.currentBlendColor = new dr()),
        e.currentBlendColor.setRGB(0, 0, 0),
        (e.currentBlendAlpha = 0),
        (e.currentStencilRef = 0));
    }
    _createArrayCameraBundleEncoders(e, t) {
      let n = e.camera.cameras;
      ((t.bundleEncoders = []), (t.bundleSets = []));
      for (let r = 0; r < n.length; r++) {
        let n = this.pipelineUtils.createBundleEncoder(e, `renderBundleArrayCamera_` + r);
        (t.bundleEncoders.push(n),
          t.bundleSets.push({ attributes: {}, bindingGroups: [], pipeline: null, index: null }));
      }
    }
    _finishArrayCameraBundleEncoders(e) {
      let t = [];
      for (let n of e.bundleEncoders) t.push(n.finish());
      return t;
    }
    _createArrayCameraLayerDescriptors(e, t, n, r) {
      let i = n.depthStencilAttachment;
      t.layerDescriptors = [];
      let a = this.get(e.depthTexture);
      a.viewCache ||= [];
      for (let o = 0; o < r.length; o++) {
        let r = n.colorAttachments[0],
          s = n.colorAttachments[o],
          c = new OP();
        ((c.view = s.view),
          (c.depthSlice = s.depthSlice),
          (c.resolveTarget = s.resolveTarget),
          (c.loadOp = r.loadOp),
          (c.storeOp = r.storeOp),
          (c.clearValue = r.clearValue));
        let l = new kP();
        if (
          ((l.label = n.label),
          (l.occlusionQuerySet = n.occlusionQuerySet),
          (l.timestampWrites = n.timestampWrites),
          l.colorAttachments.push(c),
          n.depthStencilAttachment)
        ) {
          let t = o;
          if (!a.viewCache[t]) {
            let e = a.msaaTextures?.[t];
            (e === void 0
              ? ((gI.dimension = fP.TwoD),
                (gI.baseArrayLayer = o),
                (gI.arrayLayerCount = 1),
                (a.viewCache[t] = a.texture.createView(gI)))
              : (a.viewCache[t] = e.createView()),
              gI.reset());
          }
          let n = new rI();
          ((n.view = a.viewCache[t]),
            (n.depthLoadOp = i.depthLoadOp || ZN.Clear),
            (n.depthStoreOp = i.depthStoreOp || XN.Store),
            (n.depthClearValue = i.depthClearValue || 1),
            e.stencil &&
              ((n.stencilLoadOp = i.stencilLoadOp),
              (n.stencilStoreOp = i.stencilStoreOp),
              (n.stencilClearValue = i.stencilClearValue)),
            (l.depthStencilAttachment = n));
        } else {
          let e = new rI();
          ((e.view = i.view),
            (e.depthLoadOp = i.depthLoadOp),
            (e.depthStoreOp = i.depthStoreOp),
            (e.depthClearValue = i.depthClearValue),
            (e.depthReadOnly = i.depthReadOnly),
            (e.stencilLoadOp = i.stencilLoadOp),
            (e.stencilStoreOp = i.stencilStoreOp),
            (e.stencilClearValue = i.stencilClearValue),
            (e.stencilReadOnly = i.stencilReadOnly),
            (l.depthStencilAttachment = e));
        }
        t.layerDescriptors.push(l);
      }
    }
    _updateArrayCameraLayerDescriptors(e, t, n, r) {
      let i = e.renderTarget,
        a = e.sampleCount > 1 && i?.storeMultisampledDepthBuffer === !1,
        o = e.sampleCount > 1 && i?.storeMultisampledStencilBuffer === !1;
      for (let i = 0; i < r.length; i++) {
        let r = t.layerDescriptors[i],
          s = n.colorAttachments[0],
          c = n.colorAttachments[i],
          l = r.colorAttachments[0];
        if (
          ((l.view = c.view),
          (l.resolveTarget = c.resolveTarget),
          (l.depthSlice = c.depthSlice),
          (l.loadOp = s.loadOp),
          (l.storeOp = s.storeOp),
          (l.clearValue = s.clearValue),
          r.depthStencilAttachment)
        ) {
          let t = r.depthStencilAttachment;
          (e.depth &&
            (e.clearDepth || a
              ? ((t.depthClearValue = e.clearDepthValue), (t.depthLoadOp = ZN.Clear))
              : (t.depthLoadOp = ZN.Load)),
            e.stencil &&
              (e.clearStencil || o
                ? ((t.stencilClearValue = e.clearStencilValue), (t.stencilLoadOp = ZN.Clear))
                : (t.stencilLoadOp = ZN.Load)));
        }
      }
    }
    finishRender(e) {
      let t = this.get(e),
        n = e.occlusionQueryCount;
      t.renderBundles.length > 0 && t.currentPass.executeBundles(t.renderBundles);
      let r = t.lastOcclusionObject;
      r && r.occlusionTest === !0 && t.currentPass.endOcclusionQuery();
      let i = t.encoder;
      if (this._isRenderCameraDepthArray(e) === !0) {
        let n = this._finishArrayCameraBundleEncoders(t),
          r = t.arrayCameraRenderStages;
        r.push({ bundles: n });
        for (let n = 0; n < t.layerDescriptors.length; n++) {
          let a = t.layerDescriptors[n],
            o = a.colorAttachments.map((e) => e.loadOp),
            s = a.colorAttachments.map((e) => e.storeOp),
            c = a.depthStencilAttachment?.depthLoadOp,
            l = a.depthStencilAttachment?.depthStoreOp,
            u = a.depthStencilAttachment?.stencilLoadOp,
            d = a.depthStencilAttachment?.stencilStoreOp;
          for (let t = 0; t < r.length; t++) {
            let f = r[t],
              p = f.bundles[n],
              m = t === r.length - 1;
            for (let e = 0; e < a.colorAttachments.length; e++) {
              let n = a.colorAttachments[e];
              ((n.loadOp = t === 0 ? o[e] : ZN.Load), (n.storeOp = m ? s[e] : XN.Store));
            }
            (e.depth &&
              ((a.depthStencilAttachment.depthLoadOp = t === 0 ? c : ZN.Load),
              (a.depthStencilAttachment.depthStoreOp = m ? l : XN.Store)),
              e.stencil &&
                ((a.depthStencilAttachment.stencilLoadOp = t === 0 ? u : ZN.Load),
                (a.depthStencilAttachment.stencilStoreOp = m ? d : XN.Store)));
            let h = i.beginRenderPass(a);
            if (e.viewport) {
              let { x: t, y: n, width: r, height: i, minDepth: a, maxDepth: o } = e.viewportValue;
              h.setViewport(t, n, r, i, a, o);
            }
            if (e.scissor) {
              let { x: t, y: n, width: r, height: i } = e.scissorValue;
              h.setScissorRect(t, n, r, i);
            }
            if ((h.executeBundles([p]), h.end(), f.framebufferCopy !== void 0)) {
              let {
                texture: e,
                sourceGPU: t,
                destinationGPU: r,
                rectangle: a,
                generateMipmaps: o,
              } = f.framebufferCopy;
              this._copyFramebufferToTexture(i, e, t, r, a, n, o);
            }
          }
          for (let e = 0; e < a.colorAttachments.length; e++)
            ((a.colorAttachments[e].loadOp = o[e]), (a.colorAttachments[e].storeOp = s[e]));
          (e.depth &&
            ((a.depthStencilAttachment.depthLoadOp = c), (a.depthStencilAttachment.depthStoreOp = l)),
            e.stencil &&
              ((a.depthStencilAttachment.stencilLoadOp = u), (a.depthStencilAttachment.stencilStoreOp = d)));
        }
      } else t.currentPass && t.currentPass.end();
      if (n > 0) {
        let r = n * 8,
          i = this.occludedResolveCache.get(r);
        (i === void 0 &&
          ((sI.size = r),
          (sI.usage = GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC),
          (i = this.device.createBuffer(sI)),
          sI.reset(),
          this.occludedResolveCache.set(r, i)),
          (sI.size = r),
          (sI.usage = GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ));
        let a = this.device.createBuffer(sI);
        (sI.reset(),
          t.encoder.resolveQuerySet(t.occlusionQuerySet, 0, n, i, 0),
          t.encoder.copyBufferToBuffer(i, 0, a, 0, r),
          (t.occlusionQueryBuffer = a),
          this.resolveOccludedAsync(e));
      }
      if ((CP(this.device, t.encoder.finish()), e.textures !== null)) {
        let t = e.textures;
        for (let e = 0; e < t.length; e++) {
          let n = t[e];
          n.generateMipmaps === !0 && this.textureUtils.generateMipmaps(n);
        }
      }
    }
    isOccluded(e, t) {
      let n = this.get(e);
      return n.occluded && n.occluded.has(t);
    }
    async resolveOccludedAsync(e) {
      let t = this.get(e),
        { currentOcclusionQueryBuffer: n, currentOcclusionQueryObjects: r } = t;
      if (n && r) {
        let e = new WeakSet();
        ((t.currentOcclusionQueryObjects = null),
          (t.currentOcclusionQueryBuffer = null),
          await n.mapAsync(GPUMapMode.READ));
        let i = n.getMappedRange(),
          a = new BigUint64Array(i);
        for (let t = 0; t < r.length; t++) {
          let n = r[t];
          n !== void 0 && a[t] === BigInt(0) && e.add(n);
        }
        (n.destroy(), (t.occluded = e));
      }
    }
    updateViewport(e) {
      let { currentPass: t } = this.get(e),
        { x: n, y: r, width: i, height: a, minDepth: o, maxDepth: s } = e.viewportValue;
      t.setViewport(n, r, i, a, o, s);
    }
    updateScissor(e) {
      let { currentPass: t } = this.get(e),
        { x: n, y: r, width: i, height: a } = e.scissorValue;
      t.setScissorRect(n, r, i, a);
    }
    getClearColor() {
      let e = super.getClearColor();
      return (this.renderer.alpha === !0 && ((e.r *= e.a), (e.g *= e.a), (e.b *= e.a)), e);
    }
    clear(e, t, n, r = null) {
      let i = this.device,
        a = this.renderer,
        o = [],
        s,
        c,
        l;
      if (e) {
        let e = this.getClearColor();
        ((aI.r = e.r), (aI.g = e.g), (aI.b = e.b), (aI.a = e.a));
      }
      if (r === null) {
        ((c = a.depth), (l = a.stencil));
        let t = this._getDefaultRenderPassDescriptor();
        if (e) {
          o = t.colorAttachments;
          let e = o[0];
          ((e.clearValue = aI), (e.loadOp = ZN.Clear), (e.storeOp = XN.Store));
        }
        (c || l) && (s = t.depthStencilAttachment);
      } else {
        ((c = r.depth), (l = r.stencil));
        let i = { loadOp: e ? ZN.Clear : ZN.Load, clearValue: e ? aI : void 0 };
        (c &&
          ((i.depthLoadOp = t ? ZN.Clear : ZN.Load),
          (i.depthClearValue = t ? a.getClearDepth() : void 0),
          (i.depthStoreOp = XN.Store)),
          l &&
            ((i.stencilLoadOp = n ? ZN.Clear : ZN.Load),
            (i.stencilClearValue = n ? a.getClearStencil() : void 0),
            (i.stencilStoreOp = XN.Store)));
        let u = this._getRenderPassDescriptor(r, i);
        ((o = u.colorAttachments), (s = u.depthStencilAttachment));
      }
      (c &&
        s &&
        (t
          ? ((s.depthLoadOp = ZN.Clear), (s.depthClearValue = a.getClearDepth()), (s.depthStoreOp = XN.Store))
          : ((s.depthLoadOp = ZN.Load), (s.depthStoreOp = XN.Store))),
        l &&
          s &&
          (n
            ? ((s.stencilLoadOp = ZN.Clear),
              (s.stencilClearValue = a.getClearStencil()),
              (s.stencilStoreOp = XN.Store))
            : ((s.stencilLoadOp = ZN.Load), (s.stencilStoreOp = XN.Store))),
        (cI.label = `clear`));
      let u = i.createCommandEncoder(cI);
      (cI.reset(),
        u.beginRenderPass({ colorAttachments: o, depthStencilAttachment: s }).end(),
        CP(i, u.finish()));
    }
    beginCompute(e) {
      let t = this.get(e),
        n = `computeGroup_` + e.id;
      ((lI.label = n),
        (cI.label = n),
        this.initTimestampQuery(gt.COMPUTE, this.getTimestampUID(e), lI),
        (t.cmdEncoderGPU = this.device.createCommandEncoder(cI)),
        (t.passEncoderGPU = t.cmdEncoderGPU.beginComputePass(lI)),
        (t.currentPipeline = null),
        cI.reset(),
        lI.reset());
    }
    compute(e, t, n, r, i = null) {
      let a = this.get(t),
        o = this.get(e),
        { passEncoderGPU: s } = o,
        c = this.get(r).pipeline;
      o.currentPipeline !== c && (s.setPipeline(c), (o.currentPipeline = c));
      for (let e = 0, t = n.length; e < t; e++) {
        let t = n[e],
          r = this.get(t);
        s.setBindGroup(e, r.group);
      }
      if ((i === null && (i = t.dispatchSize || t.count), i && i.isIndirectStorageBufferAttribute)) {
        let e = this.get(i).buffer;
        s.dispatchWorkgroupsIndirect(e, 0);
        return;
      }
      if (typeof i == `number`) {
        let e = i;
        if (a.dispatchSize === void 0 || a.count !== e) {
          ((a.dispatchSize = [0, 1, 1]), (a.count = e));
          let n = t.workgroupSize,
            r = n[0];
          for (let e = 1; e < n.length; e++) r *= n[e];
          let o = Math.ceil(e / r),
            s = this.device.limits.maxComputeWorkgroupsPerDimension;
          ((i = [o, 1, 1]),
            o > s && ((i[0] = Math.min(o, s)), (i[1] = Math.ceil(o / s))),
            (a.dispatchSize = i));
        }
        i = a.dispatchSize;
      }
      s.dispatchWorkgroups(i[0], i[1] || 1, i[2] || 1);
    }
    finishCompute(e) {
      let t = this.get(e);
      (t.passEncoderGPU.end(), CP(this.device, t.cmdEncoderGPU.finish()));
    }
    _draw(e, t, n, r, i, a, o, s, c, l = -1) {
      let { object: u, material: d, context: f } = e,
        p = e.getIndex(),
        m = p !== null;
      c.pipeline !== r && (s.setPipeline(r), (c.pipeline = r));
      let h = c.bindingGroups;
      for (let e = 0, t = i.length; e < t; e++) {
        if (e === l) continue;
        let t = i[e],
          n = this.get(t).group;
        h[e] !== n && (s.setBindGroup(e, n), (h[e] = n));
      }
      if (m === !0 && c.index !== p) {
        let e = this.get(p).buffer,
          t = p.array instanceof Uint16Array ? eP.Uint16 : eP.Uint32;
        (s.setIndexBuffer(e, t), (c.index = p));
      }
      for (let e = 0, t = a.length; e < t; e++) {
        let t = a[e];
        if (c.attributes[e] !== t) {
          let n = this.get(t).buffer;
          (s.setVertexBuffer(e, n), (c.attributes[e] = t));
        }
      }
      if (
        (f.stencil === !0 &&
          d.stencilWrite === !0 &&
          n.currentStencilRef !== d.stencilRef &&
          (s.setStencilReference(d.stencilRef), (n.currentStencilRef = d.stencilRef)),
        d.blending === 5 && s.setBlendConstant !== void 0)
      ) {
        let e = d.blendColor,
          t = d.blendAlpha;
        (e.equals(n.currentBlendColor) === !1 || t !== n.currentBlendAlpha) &&
          ((oI.r = e.r),
          (oI.g = e.g),
          (oI.b = e.b),
          (oI.a = t),
          s.setBlendConstant(oI),
          n.currentBlendColor.copy(e),
          (n.currentBlendAlpha = t));
      }
      if (u.isBatchedMesh === !0) {
        let e = u._multiDrawStarts,
          n = u._multiDrawCounts,
          r = u._multiDrawCount,
          i = u._multiDrawBytesPerElement;
        for (let a = 0; a < r; a++)
          (m === !0 ? s.drawIndexed(n[a], 1, e[a] / i, 0, a) : s.draw(n[a], 1, e[a], a),
            t.update(u, n[a], 1));
      } else if (m === !0) {
        let { vertexCount: n, instanceCount: r, firstVertex: i } = o,
          a = e.getIndirect();
        if (a !== null) {
          let t = this.get(a).buffer,
            n = e.getIndirectOffset(),
            r = Array.isArray(n) ? n : [n];
          for (let e = 0; e < r.length; e++) s.drawIndexedIndirect(t, r[e]);
        } else s.drawIndexed(n, r, i, 0, 0);
        t.update(u, n, r);
      } else {
        let { vertexCount: n, instanceCount: r, firstVertex: i } = o,
          a = e.getIndirect();
        if (a !== null) {
          let t = this.get(a).buffer,
            n = e.getIndirectOffset(),
            r = Array.isArray(n) ? n : [n];
          for (let e = 0; e < r.length; e++) s.drawIndirect(t, r[e]);
        } else s.draw(n, r, i, 0);
        t.update(u, n, r);
      }
    }
    draw(e, t) {
      let { object: n, context: r, pipeline: i } = e,
        a = this.get(r),
        o = this.get(i),
        s = o.pipeline;
      if (o.error === !0) return;
      let c = e.getDrawParameters();
      if (c === null) return;
      let l = e.getBindings(),
        u = e.getVertexBuffers();
      if (e.camera.isArrayCamera && e.camera.cameras.length > 0) {
        let i = this.get(e.camera),
          o = e.camera.cameras,
          d = e.getBindingGroup(`cameraIndex`);
        if (i.indexesGPU === void 0 || i.indexesGPU.length !== o.length) {
          let e = this.get(d),
            t = [],
            n = new Uint32Array([0, 0, 0, 0]);
          for (let r = 0, i = o.length; r < i; r++) {
            n[0] = r;
            let { layoutGPU: i } = e.layout,
              a = this.bindingUtils.createBindGroupIndex(n, i);
            t.push(a);
          }
          i.indexesGPU = t;
        }
        let f = r.renderTarget,
          p = f === null || f.isPostProcessingRenderTarget === !0 ? this.renderer.getPixelRatio() : 1,
          m = d ? l.indexOf(d) : -1;
        for (let d = 0, f = o.length; d < f; d++) {
          let f = o[d];
          if (n.layers.test(f.layers)) {
            let n = f.viewport,
              o = a.currentPass,
              h = a.currentSets,
              g = a.bundleEncoders !== void 0;
            if (g) {
              let e = a.bundleEncoders[d],
                t = a.bundleSets[d];
              ((o = e), (h = t));
            }
            if (
              (n &&
                !g &&
                o.setViewport(
                  Math.floor(n.x * p),
                  Math.floor(n.y * p),
                  Math.floor(n.width * p),
                  Math.floor(n.height * p),
                  r.viewportValue.minDepth,
                  r.viewportValue.maxDepth,
                ),
              m !== -1 && i.indexesGPU)
            ) {
              let e = i.indexesGPU[d];
              h.bindingGroups[m] !== e && (o.setBindGroup(m, e), (h.bindingGroups[m] = e));
            }
            this._draw(e, t, a, s, l, u, c, o, h, m);
          }
        }
      } else if (a.currentPass) {
        if (a.currentPass instanceof GPURenderBundleEncoder)
          n.occlusionTest === !0 &&
            Ot(`WebGPUBackend: Occlusion queries can not be recorded into render bundles.`);
        else if (a.occlusionQuerySet !== void 0) {
          let e = a.lastOcclusionObject;
          e !== n &&
            (e !== null &&
              e.occlusionTest === !0 &&
              (a.currentPass.endOcclusionQuery(), a.occlusionQueryIndex++),
            n.occlusionTest === !0 &&
              (a.currentPass.beginOcclusionQuery(a.occlusionQueryIndex),
              (a.occlusionQueryObjects[a.occlusionQueryIndex] = n)),
            (a.lastOcclusionObject = n));
        }
        this._draw(e, t, a, s, l, u, c, a.currentPass, a.currentSets);
      }
    }
    needsRenderUpdate(e) {
      let t = this.get(e),
        { object: n, material: r } = e,
        i = this.utils,
        a = i.getSampleCountRenderContext(e.context),
        o = i.getCurrentColorSpace(e.context),
        s = i.getCurrentColorFormat(e.context),
        c = i.getCurrentDepthStencilFormat(e.context),
        l = i.getPrimitiveTopology(n, r),
        u = n.isMesh && n.matrixWorld.determinantAffine() < 0,
        d = !1;
      return (
        (t.material !== r ||
          t.materialVersion !== r.version ||
          t.transparent !== r.transparent ||
          t.blending !== r.blending ||
          t.premultipliedAlpha !== r.premultipliedAlpha ||
          t.blendSrc !== r.blendSrc ||
          t.blendDst !== r.blendDst ||
          t.blendEquation !== r.blendEquation ||
          t.blendSrcAlpha !== r.blendSrcAlpha ||
          t.blendDstAlpha !== r.blendDstAlpha ||
          t.blendEquationAlpha !== r.blendEquationAlpha ||
          t.colorWrite !== r.colorWrite ||
          t.depthWrite !== r.depthWrite ||
          t.depthTest !== r.depthTest ||
          t.depthFunc !== r.depthFunc ||
          t.stencilWrite !== r.stencilWrite ||
          t.stencilFunc !== r.stencilFunc ||
          t.stencilFail !== r.stencilFail ||
          t.stencilZFail !== r.stencilZFail ||
          t.stencilZPass !== r.stencilZPass ||
          t.stencilFuncMask !== r.stencilFuncMask ||
          t.stencilWriteMask !== r.stencilWriteMask ||
          t.polygonOffset !== r.polygonOffset ||
          t.polygonOffsetFactor !== r.polygonOffsetFactor ||
          t.polygonOffsetUnits !== r.polygonOffsetUnits ||
          t.side !== r.side ||
          t.alphaToCoverage !== r.alphaToCoverage ||
          t.sampleCount !== a ||
          t.colorSpace !== o ||
          t.colorFormat !== s ||
          t.depthStencilFormat !== c ||
          t.primitiveTopology !== l ||
          t.frontFaceCW !== u ||
          t.clippingContextCacheKey !== e.clippingContextCacheKey) &&
          ((t.material = r),
          (t.materialVersion = r.version),
          (t.transparent = r.transparent),
          (t.blending = r.blending),
          (t.premultipliedAlpha = r.premultipliedAlpha),
          (t.blendSrc = r.blendSrc),
          (t.blendDst = r.blendDst),
          (t.blendEquation = r.blendEquation),
          (t.blendSrcAlpha = r.blendSrcAlpha),
          (t.blendDstAlpha = r.blendDstAlpha),
          (t.blendEquationAlpha = r.blendEquationAlpha),
          (t.colorWrite = r.colorWrite),
          (t.depthWrite = r.depthWrite),
          (t.depthTest = r.depthTest),
          (t.depthFunc = r.depthFunc),
          (t.stencilWrite = r.stencilWrite),
          (t.stencilFunc = r.stencilFunc),
          (t.stencilFail = r.stencilFail),
          (t.stencilZFail = r.stencilZFail),
          (t.stencilZPass = r.stencilZPass),
          (t.stencilFuncMask = r.stencilFuncMask),
          (t.stencilWriteMask = r.stencilWriteMask),
          (t.polygonOffset = r.polygonOffset),
          (t.polygonOffsetFactor = r.polygonOffsetFactor),
          (t.polygonOffsetUnits = r.polygonOffsetUnits),
          (t.side = r.side),
          (t.alphaToCoverage = r.alphaToCoverage),
          (t.sampleCount = a),
          (t.colorSpace = o),
          (t.colorFormat = s),
          (t.depthStencilFormat = c),
          (t.primitiveTopology = l),
          (t.frontFaceCW = u),
          (t.clippingContextCacheKey = e.clippingContextCacheKey),
          (d = !0)),
        d
      );
    }
    getRenderCacheKey(e) {
      let { object: t, material: n } = e,
        r = this.utils,
        i = e.context,
        a = t.isMesh && t.matrixWorld.determinantAffine() < 0;
      return [
        n.transparent,
        n.blending,
        n.premultipliedAlpha,
        n.blendSrc,
        n.blendDst,
        n.blendEquation,
        n.blendSrcAlpha,
        n.blendDstAlpha,
        n.blendEquationAlpha,
        n.colorWrite,
        n.depthWrite,
        n.depthTest,
        n.depthFunc,
        n.stencilWrite,
        n.stencilFunc,
        n.stencilFail,
        n.stencilZFail,
        n.stencilZPass,
        n.stencilFuncMask,
        n.stencilWriteMask,
        n.polygonOffset,
        n.polygonOffsetFactor,
        n.polygonOffsetUnits,
        n.side,
        n.alphaToCoverage,
        a,
        r.getSampleCountRenderContext(i),
        r.getCurrentColorSpace(i),
        r.getCurrentColorFormat(i),
        r.getCurrentDepthStencilFormat(i),
        r.getPrimitiveTopology(t, n),
        e.getGeometryCacheKey(),
        e.clippingContextCacheKey,
      ].join();
    }
    updateSampler(e) {
      return this.textureUtils.updateSampler(e);
    }
    destroySampler(e) {
      this.textureUtils.destroySampler(e);
    }
    createDefaultTexture(e) {
      return this.textureUtils.createDefaultTexture(e);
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
    initTimestampQuery(e, t, n) {
      if (!this.trackTimestamp) return;
      this.timestampQueryPool[e] || (this.timestampQueryPool[e] = new tI(this.device, e, 2048));
      let r = this.timestampQueryPool[e],
        i = r.allocateQueriesForContext(t);
      ((fI.querySet = r.querySet),
        (fI.beginningOfPassWriteIndex = i),
        (fI.endOfPassWriteIndex = i + 1),
        (n.timestampWrites = fI));
    }
    createNodeBuilder(e, t) {
      return new jF(e, t);
    }
    createProgram(e) {
      let t = this.get(e);
      ((dI.label = e.stage + (e.name === `` ? `` : `_${e.name}`)),
        (dI.code = e.code),
        (t.module = { module: this.device.createShaderModule(dI), entryPoint: `main` }),
        dI.reset());
    }
    destroyProgram(e) {
      this.delete(e);
    }
    createRenderPipeline(e, t) {
      this.pipelineUtils.createRenderPipeline(e, t);
    }
    createComputePipeline(e, t, n = null) {
      this.pipelineUtils.createComputePipeline(e, t, n);
    }
    beginBundle(e) {
      let t = this.get(e);
      ((t._currentPass = t.currentPass),
        (t._currentSets = t.currentSets),
        (t.currentSets = { attributes: {}, bindingGroups: [], pipeline: null, index: null }),
        (t.currentPass = this.pipelineUtils.createBundleEncoder(e)));
    }
    finishBundle(e, t) {
      let n = this.get(e),
        r = n.currentPass.finish();
      ((this.get(t).bundleGPU = r),
        (n.currentSets = n._currentSets),
        (n.currentPass = n._currentPass),
        (n._currentPass = null),
        (n._currentSets = null));
    }
    addBundle(e, t) {
      this.get(e).renderBundles.push(this.get(t).bundleGPU);
    }
    createUniformBuffer(e) {
      let t = this.get(e);
      if (t.buffer === void 0) {
        let n = e.byteLength,
          r = GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
          i = [];
        (e.visibility & JN.VERTEX && i.push(`vertex`),
          e.visibility & JN.FRAGMENT && i.push(`fragment`),
          e.visibility & JN.COMPUTE && i.push(`compute`));
        let a = `(${i.join(`,`)})`;
        ((sI.label = `bindingBuffer${e.id}_${e.name}_${a}`), (sI.size = n), (sI.usage = r));
        let o = this.device.createBuffer(sI);
        (sI.reset(), (t.buffer = o));
      }
    }
    destroyUniformBuffer(e) {
      (this.get(e).buffer.destroy(), this.delete(e));
    }
    createBindings(e, t, n, r) {
      this.bindingUtils.createBindings(e, t, n, r);
    }
    updateBindings(e, t, n, r) {
      this.bindingUtils.createBindings(e, t, n, r);
    }
    updateBinding(e) {
      this.bindingUtils.updateBinding(e);
    }
    deleteBindGroupData(e) {
      this.bindingUtils.deleteBindGroupData(e);
    }
    createIndexAttribute(e) {
      let t = GPUBufferUsage.INDEX | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST;
      ((e.isStorageBufferAttribute || e.isStorageInstancedBufferAttribute) && (t |= GPUBufferUsage.STORAGE),
        this.attributeUtils.createAttribute(e, t));
    }
    createAttribute(e) {
      this.attributeUtils.createAttribute(
        e,
        GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST,
      );
    }
    createStorageAttribute(e) {
      this.attributeUtils.createAttribute(
        e,
        GPUBufferUsage.STORAGE | GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST,
      );
    }
    createIndirectStorageAttribute(e) {
      this.attributeUtils.createAttribute(
        e,
        GPUBufferUsage.STORAGE | GPUBufferUsage.INDIRECT | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST,
      );
    }
    updateAttribute(e) {
      this.attributeUtils.updateAttribute(e);
    }
    destroyAttribute(e) {
      this.attributeUtils.destroyAttribute(e);
    }
    updateSize() {
      this.delete(this.renderer.getCanvasTarget());
    }
    hasFeature(e) {
      return (gP[e] !== void 0 && (e = gP[e]), this.device.features.has(e));
    }
    copyTextureToTexture(e, t, n = null, r = null, i = 0, a = 0) {
      let o = 0,
        s = 0,
        c = 0,
        l = 0,
        u = 0,
        d = 0,
        f = e.image.width,
        p = e.image.height,
        m = 1;
      (n !== null &&
        (n.isBox3 === !0
          ? ((l = n.min.x),
            (u = n.min.y),
            (d = n.min.z),
            (f = n.max.x - n.min.x),
            (p = n.max.y - n.min.y),
            (m = n.max.z - n.min.z))
          : ((l = n.min.x), (u = n.min.y), (f = n.max.x - n.min.x), (p = n.max.y - n.min.y), (m = 1))),
        r !== null && ((o = r.x), (s = r.y), (c = r.z || 0)),
        (cI.label = `copyTextureToTexture_` + e.id + `_` + t.id));
      let h = this.device.createCommandEncoder(cI);
      cI.reset();
      let g = this.get(e).texture,
        _ = this.get(t).texture;
      ((pI.texture = g),
        (pI.mipLevel = i),
        (pI.origin.x = l),
        (pI.origin.y = u),
        (pI.origin.z = d),
        (mI.texture = _),
        (mI.mipLevel = a),
        (mI.origin.x = o),
        (mI.origin.y = s),
        (mI.origin.z = c),
        (_I.width = f),
        (_I.height = p),
        (_I.depthOrArrayLayers = m),
        h.copyTextureToTexture(pI, mI, _I),
        pI.reset(),
        mI.reset(),
        _I.reset(),
        CP(this.device, h.finish()),
        a === 0 && t.generateMipmaps && this.textureUtils.generateMipmaps(t));
    }
    copyFramebufferToTexture(e, t, n) {
      let r = this.get(t),
        i = null;
      i = t.renderTarget
        ? e.isDepthTexture
          ? this.get(t.depthTexture).texture
          : this.get(t.textures[0]).texture
        : e.isDepthTexture
          ? this.textureUtils.getDepthBuffer(t.depth, t.stencil)
          : this.context.getCurrentTexture();
      let a = this.get(e).texture;
      if (i.format !== a.format) {
        Dt(
          `WebGPUBackend: copyFramebufferToTexture: Source and destination formats do not match.`,
          i.format,
          a.format,
        );
        return;
      }
      if (this._isRenderCameraDepthArray(t) === !0) {
        let o = this._finishArrayCameraBundleEncoders(r);
        (r.arrayCameraRenderStages.push({
          bundles: o,
          framebufferCopy: {
            texture: e,
            sourceGPU: i,
            destinationGPU: a,
            rectangle: { x: n.x, y: n.y, z: n.z, w: n.w },
            generateMipmaps: e.generateMipmaps,
          },
        }),
          this._createArrayCameraBundleEncoders(t, r));
        return;
      }
      let o;
      if (
        (r.currentPass
          ? (r.currentPass.end(), (o = r.encoder))
          : ((cI.label = `copyFramebufferToTexture_` + e.id),
            (o = this.device.createCommandEncoder(cI)),
            cI.reset()),
        this._copyFramebufferToTexture(o, e, i, a, n),
        r.currentPass)
      ) {
        let { descriptor: e } = r;
        for (let t = 0; t < e.colorAttachments.length; t++) e.colorAttachments[t].loadOp = ZN.Load;
        (t.depth && (e.depthStencilAttachment.depthLoadOp = ZN.Load),
          t.stencil && (e.depthStencilAttachment.stencilLoadOp = ZN.Load),
          (r.currentPass = o.beginRenderPass(e)),
          this._resetRenderContextData(r),
          t.viewport && this.updateViewport(t),
          t.scissor && this.updateScissor(t));
      } else CP(this.device, o.finish());
    }
    _copyFramebufferToTexture(e, t, n, r, i, a = 0, o = t.generateMipmaps) {
      ((pI.texture = n),
        (pI.origin.x = i.x),
        (pI.origin.y = i.y),
        (pI.origin.z = a),
        (mI.texture = r),
        (_I.width = i.z),
        (_I.height = i.w),
        e.copyTextureToTexture(pI, mI, _I),
        pI.reset(),
        mI.reset(),
        _I.reset(),
        o && this.textureUtils.generateMipmaps(t, e));
    }
    hasCompatibility(e) {
      return this._compatibility[e] === void 0 ? super.hasCompatibility(e) : this._compatibility[e];
    }
    async dispose() {
      if (
        (await super.dispose(),
        this.bindingUtils.dispose(),
        this.textureUtils.dispose(),
        this.occludedResolveCache)
      ) {
        for (let e of this.occludedResolveCache.values()) e.destroy();
        this.occludedResolveCache.clear();
      }
      this.parameters.device === void 0 && this.device !== null && this.device.destroy();
    }
  },
  yI = class extends Ls {
    constructor(e, t, n, r, i, a) {
      (super(e, t, n, r, i, a), (this.iesMap = null));
    }
    copy(e, t) {
      return (super.copy(e, t), (this.iesMap = e.iesMap), this);
    }
  },
  bI = class extends Ls {
    constructor(e, t, n, r, i, a) {
      (super(e, t, n, r, i, a), (this.aspect = null));
    }
    copy(e, t) {
      return (super.copy(e, t), (this.aspect = e.aspect), this);
    }
  },
  xI = class extends TM {
    constructor() {
      (super(),
        this.addMaterial(Pb, `MeshPhongMaterial`),
        this.addMaterial(IS, `MeshStandardMaterial`),
        this.addMaterial(RS, `MeshPhysicalMaterial`),
        this.addMaterial(HS, `MeshToonMaterial`),
        this.addMaterial(wb, `MeshBasicMaterial`),
        this.addMaterial(Mb, `MeshLambertMaterial`),
        this.addMaterial(lb, `MeshNormalMaterial`),
        this.addMaterial(GS, `MeshMatcapMaterial`),
        this.addMaterial($y, `LineBasicMaterial`),
        this.addMaterial(tb, `LineDashedMaterial`),
        this.addMaterial(ZS, `PointsMaterial`),
        this.addMaterial(JS, `SpriteMaterial`),
        this.addMaterial(tC, `ShadowMaterial`),
        this.addLight(yk, zs),
        this.addLight(Xj, Hs),
        this.addLight(oM, Ws),
        this.addLight(Qj, Ls),
        this.addLight(Yj, Us),
        this.addLight(Zj, Cs),
        this.addLight(eM, Ks),
        this.addLight($j, yI),
        this.addLight(nM, bI),
        this.addToneMapping(ZE, 1),
        this.addToneMapping(QE, 2),
        this.addToneMapping($E, 3),
        this.addToneMapping(tD, 4),
        this.addToneMapping(aD, 6),
        this.addToneMapping(oD, 7));
    }
  },
  SI = class extends XM {
    constructor(e = {}) {
      let t;
      e.forceWebGL
        ? (t = KN)
        : ((t = vI),
          (e.getFallback = () => (
            Et(`WebGPURenderer: WebGPU is not available, running under WebGL2 backend.`),
            new KN(e)
          )));
      let n = new t(e);
      (super(n, e),
        (this.library = new xI()),
        (this.isWebGPURenderer = !0),
        typeof __THREE_DEVTOOLS__ < `u` &&
          __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`, { detail: this })));
    }
  },
  CI = class {
    constructor(e, t = Su(0, 0, 1, 1)) {
      ((this.isRenderPipeline = !0),
        (this.renderer = e),
        (this.outputNode = t),
        (this.outputColorTransform = !0),
        (this.needsUpdate = !0));
      let n = new Zy();
      ((n.name = `RenderPipeline`),
        (this._quadMesh = new IT(n)),
        (this._quadMesh.name = `Render Pipeline`),
        (this._contextData = null),
        (this._toneMapping = e.toneMapping),
        (this._outputColorSpace = e.outputColorSpace));
    }
    render() {
      let e = this.renderer;
      this._update();
      for (let e of this._contextData.onBeforePipelineCallbacks) e();
      let t = e.toneMapping,
        n = e.outputColorSpace;
      ((e.toneMapping = 0), (e.outputColorSpace = hn.workingColorSpace));
      let r = e.xr.enabled;
      ((e.xr.enabled = !1),
        this._quadMesh.render(e),
        (e.xr.enabled = r),
        (e.toneMapping = t),
        (e.outputColorSpace = n));
      for (let e of this._contextData.onAfterPipelineCallbacks) e();
    }
    dispose() {
      this._quadMesh.material.dispose();
    }
    _updateContext() {
      let e = this._toneMapping,
        t = this._outputColorSpace,
        n = {
          renderPipeline: this,
          renderPipelineState: { viewOffsetOwner: null },
          onBeforePipelineCallbacks: [],
          onAfterPipelineCallbacks: [],
        },
        r = this.outputNode;
      (this.outputColorTransform === !0 ? (r = Mm(r, e, t)) : ((n.toneMapping = e), (n.outputColorSpace = t)),
        (this._contextData = n),
        (this._quadMesh.material.contextNode = Cp(n)),
        (this._quadMesh.material.fragmentNode = r),
        (this._quadMesh.material.needsUpdate = !0));
    }
    _update() {
      (this._toneMapping !== this.renderer.toneMapping &&
        ((this._toneMapping = this.renderer.toneMapping), (this.needsUpdate = !0)),
        this._outputColorSpace !== this.renderer.outputColorSpace &&
          ((this._outputColorSpace = this.renderer.outputColorSpace), (this.needsUpdate = !0)),
        this.needsUpdate === !0 && (this._updateContext(), (this.needsUpdate = !1)));
    }
    async renderAsync() {
      (Ot(
        `RenderPipeline: "renderAsync()" has been deprecated. Use "render()" and "await renderer.init();" when creating the renderer.`,
      ),
        await this.renderer.init(),
        this.render());
    }
  },
  wI = class extends Tn {
    constructor(e = 1, t = 1) {
      (super(),
        (this.image = { width: e, height: t }),
        (this.magFilter = f),
        (this.minFilter = f),
        (this.isStorageTexture = !0),
        (this.mipmapsAutoUpdate = !0));
    }
    setSize(e, t) {
      (this.image.width !== e || this.image.height !== t) &&
        ((this.image.width = e), (this.image.height = t), this.dispose());
    }
  },
  TI = class extends iE {
    constructor(e, t) {
      (super(e, t, Uint32Array), (this.isIndirectStorageBufferAttribute = !0));
    }
  },
  EI = { type: `change` },
  DI = { type: `start` },
  OI = { type: `end` },
  kI = new Oi(),
  AI = new bi(),
  jI = Math.cos(70 * an.DEG2RAD),
  MI = new N(),
  NI = 2 * Math.PI,
  PI = {
    NONE: -1,
    ROTATE: 0,
    DOLLY: 1,
    PAN: 2,
    TOUCH_ROTATE: 3,
    TOUCH_PAN: 4,
    TOUCH_DOLLY_PAN: 5,
    TOUCH_DOLLY_ROTATE: 6,
  },
  FI = 1e-6,
  II = class extends yc {
    constructor(e, t = null) {
      (super(e, t),
        (this.state = PI.NONE),
        (this.target = new N()),
        (this.cursor = new N()),
        (this.minDistance = 0),
        (this.maxDistance = 1 / 0),
        (this.minZoom = 0),
        (this.maxZoom = 1 / 0),
        (this.minTargetRadius = 0),
        (this.maxTargetRadius = 1 / 0),
        (this.minPolarAngle = 0),
        (this.maxPolarAngle = Math.PI),
        (this.minAzimuthAngle = -1 / 0),
        (this.maxAzimuthAngle = 1 / 0),
        (this.enableDamping = !1),
        (this.dampingFactor = 0.05),
        (this.enableZoom = !0),
        (this.zoomSpeed = 1),
        (this.enableRotate = !0),
        (this.rotateSpeed = 1),
        (this.keyRotateSpeed = 1),
        (this.enablePan = !0),
        (this.panSpeed = 1),
        (this.screenSpacePanning = !0),
        (this.keyPanSpeed = 7),
        (this.zoomToCursor = !1),
        (this.autoRotate = !1),
        (this.autoRotateSpeed = 2),
        (this.keys = { LEFT: `ArrowLeft`, UP: `ArrowUp`, RIGHT: `ArrowRight`, BOTTOM: `ArrowDown` }),
        (this.mouseButtons = { LEFT: r.ROTATE, MIDDLE: r.DOLLY, RIGHT: r.PAN }),
        (this.touches = { ONE: i.ROTATE, TWO: i.DOLLY_PAN }),
        (this.target0 = this.target.clone()),
        (this.position0 = this.object.position.clone()),
        (this.zoom0 = this.object.zoom),
        (this._cursorStyle = `auto`),
        (this._domElementKeyEvents = null),
        (this._lastPosition = new N()),
        (this._lastQuaternion = new sn()),
        (this._lastTargetPosition = new N()),
        (this._quat = new sn().setFromUnitVectors(e.up, new N(0, 1, 0))),
        (this._quatInverse = this._quat.clone().invert()),
        (this._spherical = new _c()),
        (this._sphericalDelta = new _c()),
        (this._scale = 1),
        (this._panOffset = new N()),
        (this._rotateStart = new on()),
        (this._rotateEnd = new on()),
        (this._rotateDelta = new on()),
        (this._panStart = new on()),
        (this._panEnd = new on()),
        (this._panDelta = new on()),
        (this._dollyStart = new on()),
        (this._dollyEnd = new on()),
        (this._dollyDelta = new on()),
        (this._dollyDirection = new N()),
        (this._mouse = new on()),
        (this._performCursorZoom = !1),
        (this._pointers = []),
        (this._pointerPositions = {}),
        (this._controlActive = !1),
        (this._onPointerMove = RI.bind(this)),
        (this._onPointerDown = LI.bind(this)),
        (this._onPointerUp = zI.bind(this)),
        (this._onContextMenu = KI.bind(this)),
        (this._onMouseWheel = HI.bind(this)),
        (this._onKeyDown = UI.bind(this)),
        (this._onTouchStart = WI.bind(this)),
        (this._onTouchMove = GI.bind(this)),
        (this._onMouseDown = BI.bind(this)),
        (this._onMouseMove = VI.bind(this)),
        (this._interceptControlDown = qI.bind(this)),
        (this._interceptControlUp = JI.bind(this)),
        this.domElement !== null && this.connect(this.domElement),
        this.update());
    }
    set cursorStyle(e) {
      ((this._cursorStyle = e),
        e === `grab` ? (this.domElement.style.cursor = `grab`) : (this.domElement.style.cursor = `auto`));
    }
    get cursorStyle() {
      return this._cursorStyle;
    }
    connect(e) {
      (super.connect(e),
        this.domElement.addEventListener(`pointerdown`, this._onPointerDown),
        this.domElement.addEventListener(`pointercancel`, this._onPointerUp),
        this.domElement.addEventListener(`contextmenu`, this._onContextMenu),
        this.domElement.addEventListener(`wheel`, this._onMouseWheel, { passive: !1 }),
        this.domElement
          .getRootNode()
          .addEventListener(`keydown`, this._interceptControlDown, { passive: !0, capture: !0 }),
        (this.domElement.style.touchAction = `none`));
    }
    disconnect() {
      ((this.state = PI.NONE),
        this.domElement.removeEventListener(`pointerdown`, this._onPointerDown),
        this.domElement.ownerDocument.removeEventListener(`pointermove`, this._onPointerMove),
        this.domElement.ownerDocument.removeEventListener(`pointerup`, this._onPointerUp),
        this.domElement.removeEventListener(`pointercancel`, this._onPointerUp),
        this.domElement.removeEventListener(`wheel`, this._onMouseWheel),
        this.domElement.removeEventListener(`contextmenu`, this._onContextMenu),
        this.stopListenToKeyEvents());
      let e = this.domElement.getRootNode();
      (e.removeEventListener(`keydown`, this._interceptControlDown, { capture: !0 }),
        e.removeEventListener(`keyup`, this._interceptControlUp, { capture: !0 }),
        (this._controlActive = !1),
        (this._pointers.length = 0),
        (this._pointerPositions = {}),
        (this.domElement.style.touchAction = ``),
        (this.domElement.style.cursor = `auto`));
    }
    dispose() {
      this.disconnect();
    }
    getPolarAngle() {
      return this._spherical.phi;
    }
    getAzimuthalAngle() {
      return this._spherical.theta;
    }
    getDistance() {
      return this.object.position.distanceTo(this.target);
    }
    listenToKeyEvents(e) {
      (e.addEventListener(`keydown`, this._onKeyDown), (this._domElementKeyEvents = e));
    }
    stopListenToKeyEvents() {
      this._domElementKeyEvents !== null &&
        (this._domElementKeyEvents.removeEventListener(`keydown`, this._onKeyDown),
        (this._domElementKeyEvents = null));
    }
    saveState() {
      (this.target0.copy(this.target),
        this.position0.copy(this.object.position),
        (this.zoom0 = this.object.zoom));
    }
    reset() {
      (this.target.copy(this.target0),
        this.object.position.copy(this.position0),
        (this.object.zoom = this.zoom0),
        this.object.updateProjectionMatrix(),
        this.dispatchEvent(EI),
        this.update(),
        (this.state = PI.NONE));
    }
    pan(e, t) {
      (this._pan(e, t), this.update());
    }
    dollyIn(e) {
      (this._dollyIn(e), this.update());
    }
    dollyOut(e) {
      (this._dollyOut(e), this.update());
    }
    rotateLeft(e) {
      (this._rotateLeft(e), this.update());
    }
    rotateUp(e) {
      (this._rotateUp(e), this.update());
    }
    update(e = null) {
      let t = this.object.position;
      (MI.copy(t).sub(this.target),
        MI.applyQuaternion(this._quat),
        this._spherical.setFromVector3(MI),
        this.autoRotate && this.state === PI.NONE && this._rotateLeft(this._getAutoRotationAngle(e)),
        this.enableDamping
          ? ((this._spherical.theta += this._sphericalDelta.theta * this.dampingFactor),
            (this._spherical.phi += this._sphericalDelta.phi * this.dampingFactor))
          : ((this._spherical.theta += this._sphericalDelta.theta),
            (this._spherical.phi += this._sphericalDelta.phi)));
      let n = this.minAzimuthAngle,
        r = this.maxAzimuthAngle;
      (isFinite(n) &&
        isFinite(r) &&
        (n < -Math.PI ? (n += NI) : n > Math.PI && (n -= NI),
        r < -Math.PI ? (r += NI) : r > Math.PI && (r -= NI),
        n <= r
          ? (this._spherical.theta = Math.max(n, Math.min(r, this._spherical.theta)))
          : (this._spherical.theta =
              this._spherical.theta > (n + r) / 2
                ? Math.max(n, this._spherical.theta)
                : Math.min(r, this._spherical.theta))),
        (this._spherical.phi = Math.max(
          this.minPolarAngle,
          Math.min(this.maxPolarAngle, this._spherical.phi),
        )),
        this._spherical.makeSafe(),
        this.enableDamping === !0
          ? this.target.addScaledVector(this._panOffset, this.dampingFactor)
          : this.target.add(this._panOffset),
        this.target.sub(this.cursor),
        this.target.clampLength(this.minTargetRadius, this.maxTargetRadius),
        this.target.add(this.cursor));
      let i = !1;
      if ((this.zoomToCursor && this._performCursorZoom) || this.object.isOrthographicCamera)
        this._spherical.radius = this._clampDistance(this._spherical.radius);
      else {
        let e = this._spherical.radius;
        ((this._spherical.radius = this._clampDistance(this._spherical.radius * this._scale)),
          (i = e != this._spherical.radius));
      }
      if (
        (MI.setFromSpherical(this._spherical),
        MI.applyQuaternion(this._quatInverse),
        t.copy(this.target).add(MI),
        this.object.lookAt(this.target),
        this.enableDamping === !0
          ? ((this._sphericalDelta.theta *= 1 - this.dampingFactor),
            (this._sphericalDelta.phi *= 1 - this.dampingFactor),
            this._panOffset.multiplyScalar(1 - this.dampingFactor))
          : (this._sphericalDelta.set(0, 0, 0), this._panOffset.set(0, 0, 0)),
        this.zoomToCursor && this._performCursorZoom)
      ) {
        let e = null;
        if (this.object.isPerspectiveCamera) {
          let t = MI.length();
          e = this._clampDistance(t * this._scale);
          let n = t - e;
          (this.object.position.addScaledVector(this._dollyDirection, n),
            this.object.updateMatrixWorld(),
            (i = !!n));
        } else if (this.object.isOrthographicCamera) {
          let t = new N(this._mouse.x, this._mouse.y, 0);
          t.unproject(this.object);
          let n = this.object.zoom;
          ((this.object.zoom = Math.max(
            this.minZoom,
            Math.min(this.maxZoom, this.object.zoom / this._scale),
          )),
            this.object.updateProjectionMatrix(),
            (i = n !== this.object.zoom));
          let r = new N(this._mouse.x, this._mouse.y, 0);
          (r.unproject(this.object),
            this.object.position.sub(r).add(t),
            this.object.updateMatrixWorld(),
            (e = MI.length()));
        } else
          (console.warn(
            `WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`,
          ),
            (this.zoomToCursor = !1));
        e !== null &&
          (this.screenSpacePanning
            ? this.target
                .set(0, 0, -1)
                .transformDirection(this.object.matrix)
                .multiplyScalar(e)
                .add(this.object.position)
            : (kI.origin.copy(this.object.position),
              kI.direction.set(0, 0, -1).transformDirection(this.object.matrix),
              Math.abs(this.object.up.dot(kI.direction)) < jI
                ? this.object.lookAt(this.target)
                : (AI.setFromNormalAndCoplanarPoint(this.object.up, this.target),
                  kI.intersectPlane(AI, this.target))));
      } else if (this.object.isOrthographicCamera) {
        let e = this.object.zoom;
        ((this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale))),
          e !== this.object.zoom && (this.object.updateProjectionMatrix(), (i = !0)));
      }
      return (
        (this._scale = 1),
        (this._performCursorZoom = !1),
        i ||
        this._lastPosition.distanceToSquared(this.object.position) > FI ||
        8 * (1 - this._lastQuaternion.dot(this.object.quaternion)) > FI ||
        this._lastTargetPosition.distanceToSquared(this.target) > FI
          ? (this.dispatchEvent(EI),
            this._lastPosition.copy(this.object.position),
            this._lastQuaternion.copy(this.object.quaternion),
            this._lastTargetPosition.copy(this.target),
            !0)
          : !1
      );
    }
    _getAutoRotationAngle(e) {
      return e === null ? (NI / 60 / 60) * this.autoRotateSpeed : (NI / 60) * this.autoRotateSpeed * e;
    }
    _getZoomScale(e) {
      let t = Math.abs(e * 0.01);
      return 0.95 ** (this.zoomSpeed * t);
    }
    _rotateLeft(e) {
      this._sphericalDelta.theta -= e;
    }
    _rotateUp(e) {
      this._sphericalDelta.phi -= e;
    }
    _panLeft(e, t) {
      (MI.setFromMatrixColumn(t, 0), MI.multiplyScalar(-e), this._panOffset.add(MI));
    }
    _panUp(e, t) {
      (this.screenSpacePanning === !0
        ? MI.setFromMatrixColumn(t, 1)
        : (MI.setFromMatrixColumn(t, 0), MI.crossVectors(this.object.up, MI)),
        MI.multiplyScalar(e),
        this._panOffset.add(MI));
    }
    _pan(e, t) {
      let n = this.domElement;
      if (this.object.isPerspectiveCamera) {
        let r = this.object.position;
        MI.copy(r).sub(this.target);
        let i = MI.length();
        ((i *= Math.tan(((this.object.fov / 2) * Math.PI) / 180)),
          this._panLeft((2 * e * i) / n.clientHeight, this.object.matrix),
          this._panUp((2 * t * i) / n.clientHeight, this.object.matrix));
      } else
        this.object.isOrthographicCamera
          ? (this._panLeft(
              (e * (this.object.right - this.object.left)) / this.object.zoom / n.clientWidth,
              this.object.matrix,
            ),
            this._panUp(
              (t * (this.object.top - this.object.bottom)) / this.object.zoom / n.clientHeight,
              this.object.matrix,
            ))
          : (console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),
            (this.enablePan = !1));
    }
    _dollyOut(e) {
      this.object.isPerspectiveCamera || this.object.isOrthographicCamera
        ? (this._scale /= e)
        : (console.warn(
            `WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`,
          ),
          (this.enableZoom = !1));
    }
    _dollyIn(e) {
      this.object.isPerspectiveCamera || this.object.isOrthographicCamera
        ? (this._scale *= e)
        : (console.warn(
            `WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`,
          ),
          (this.enableZoom = !1));
    }
    _updateZoomParameters(e, t) {
      if (!this.zoomToCursor) return;
      this._performCursorZoom = !0;
      let n = this.domElement.getBoundingClientRect(),
        r = e - n.left,
        i = t - n.top,
        a = n.width,
        o = n.height;
      ((this._mouse.x = (r / a) * 2 - 1),
        (this._mouse.y = -(i / o) * 2 + 1),
        this._dollyDirection
          .set(this._mouse.x, this._mouse.y, 1)
          .unproject(this.object)
          .sub(this.object.position)
          .normalize());
    }
    _clampDistance(e) {
      return Math.max(this.minDistance, Math.min(this.maxDistance, e));
    }
    _handleMouseDownRotate(e) {
      this._rotateStart.set(e.clientX, e.clientY);
    }
    _handleMouseDownDolly(e) {
      (this._updateZoomParameters(e.clientX, e.clientX), this._dollyStart.set(e.clientX, e.clientY));
    }
    _handleMouseDownPan(e) {
      this._panStart.set(e.clientX, e.clientY);
    }
    _handleMouseMoveRotate(e) {
      (this._rotateEnd.set(e.clientX, e.clientY),
        this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed));
      let t = this.domElement;
      (this._rotateLeft((NI * this._rotateDelta.x) / t.clientHeight),
        this._rotateUp((NI * this._rotateDelta.y) / t.clientHeight),
        this._rotateStart.copy(this._rotateEnd),
        this.update());
    }
    _handleMouseMoveDolly(e) {
      (this._dollyEnd.set(e.clientX, e.clientY),
        this._dollyDelta.subVectors(this._dollyEnd, this._dollyStart),
        this._dollyDelta.y > 0
          ? this._dollyOut(this._getZoomScale(this._dollyDelta.y))
          : this._dollyDelta.y < 0 && this._dollyIn(this._getZoomScale(this._dollyDelta.y)),
        this._dollyStart.copy(this._dollyEnd),
        this.update());
    }
    _handleMouseMovePan(e) {
      (this._panEnd.set(e.clientX, e.clientY),
        this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed),
        this._pan(this._panDelta.x, this._panDelta.y),
        this._panStart.copy(this._panEnd),
        this.update());
    }
    _handleMouseWheel(e) {
      (this._updateZoomParameters(e.clientX, e.clientY),
        e.deltaY < 0
          ? this._dollyIn(this._getZoomScale(e.deltaY))
          : e.deltaY > 0 && this._dollyOut(this._getZoomScale(e.deltaY)),
        this.update());
    }
    _handleKeyDown(e) {
      let t = !1;
      switch (e.code) {
        case this.keys.UP:
          (e.ctrlKey || e.metaKey || e.shiftKey
            ? this.enableRotate && this._rotateUp((NI * this.keyRotateSpeed) / this.domElement.clientHeight)
            : this.enablePan && this._pan(0, this.keyPanSpeed),
            (t = !0));
          break;
        case this.keys.BOTTOM:
          (e.ctrlKey || e.metaKey || e.shiftKey
            ? this.enableRotate && this._rotateUp((-NI * this.keyRotateSpeed) / this.domElement.clientHeight)
            : this.enablePan && this._pan(0, -this.keyPanSpeed),
            (t = !0));
          break;
        case this.keys.LEFT:
          (e.ctrlKey || e.metaKey || e.shiftKey
            ? this.enableRotate && this._rotateLeft((NI * this.keyRotateSpeed) / this.domElement.clientHeight)
            : this.enablePan && this._pan(this.keyPanSpeed, 0),
            (t = !0));
          break;
        case this.keys.RIGHT:
          (e.ctrlKey || e.metaKey || e.shiftKey
            ? this.enableRotate &&
              this._rotateLeft((-NI * this.keyRotateSpeed) / this.domElement.clientHeight)
            : this.enablePan && this._pan(-this.keyPanSpeed, 0),
            (t = !0));
      }
      t && (e.preventDefault(), this.update());
    }
    _handleTouchStartRotate(e) {
      if (this._pointers.length === 1) this._rotateStart.set(e.pageX, e.pageY);
      else {
        let t = this._getSecondPointerPosition(e),
          n = 0.5 * (e.pageX + t.x),
          r = 0.5 * (e.pageY + t.y);
        this._rotateStart.set(n, r);
      }
    }
    _handleTouchStartPan(e) {
      if (this._pointers.length === 1) this._panStart.set(e.pageX, e.pageY);
      else {
        let t = this._getSecondPointerPosition(e),
          n = 0.5 * (e.pageX + t.x),
          r = 0.5 * (e.pageY + t.y);
        this._panStart.set(n, r);
      }
    }
    _handleTouchStartDolly(e) {
      let t = this._getSecondPointerPosition(e),
        n = e.pageX - t.x,
        r = e.pageY - t.y,
        i = Math.sqrt(n * n + r * r);
      this._dollyStart.set(0, i);
    }
    _handleTouchStartDollyPan(e) {
      (this.enableZoom && this._handleTouchStartDolly(e), this.enablePan && this._handleTouchStartPan(e));
    }
    _handleTouchStartDollyRotate(e) {
      (this.enableZoom && this._handleTouchStartDolly(e),
        this.enableRotate && this._handleTouchStartRotate(e));
    }
    _handleTouchMoveRotate(e) {
      if (this._pointers.length == 1) this._rotateEnd.set(e.pageX, e.pageY);
      else {
        let t = this._getSecondPointerPosition(e),
          n = 0.5 * (e.pageX + t.x),
          r = 0.5 * (e.pageY + t.y);
        this._rotateEnd.set(n, r);
      }
      this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
      let t = this.domElement;
      (this._rotateLeft((NI * this._rotateDelta.x) / t.clientHeight),
        this._rotateUp((NI * this._rotateDelta.y) / t.clientHeight),
        this._rotateStart.copy(this._rotateEnd));
    }
    _handleTouchMovePan(e) {
      if (this._pointers.length === 1) this._panEnd.set(e.pageX, e.pageY);
      else {
        let t = this._getSecondPointerPosition(e),
          n = 0.5 * (e.pageX + t.x),
          r = 0.5 * (e.pageY + t.y);
        this._panEnd.set(n, r);
      }
      (this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed),
        this._pan(this._panDelta.x, this._panDelta.y),
        this._panStart.copy(this._panEnd));
    }
    _handleTouchMoveDolly(e) {
      let t = this._getSecondPointerPosition(e),
        n = e.pageX - t.x,
        r = e.pageY - t.y,
        i = Math.sqrt(n * n + r * r);
      (this._dollyEnd.set(0, i),
        this._dollyDelta.set(0, (this._dollyEnd.y / this._dollyStart.y) ** +this.zoomSpeed),
        this._dollyOut(this._dollyDelta.y),
        this._dollyStart.copy(this._dollyEnd));
      let a = (e.pageX + t.x) * 0.5,
        o = (e.pageY + t.y) * 0.5;
      this._updateZoomParameters(a, o);
    }
    _handleTouchMoveDollyPan(e) {
      (this.enableZoom && this._handleTouchMoveDolly(e), this.enablePan && this._handleTouchMovePan(e));
    }
    _handleTouchMoveDollyRotate(e) {
      (this.enableZoom && this._handleTouchMoveDolly(e), this.enableRotate && this._handleTouchMoveRotate(e));
    }
    _addPointer(e) {
      this._pointers.push(e.pointerId);
    }
    _removePointer(e) {
      delete this._pointerPositions[e.pointerId];
      for (let t = 0; t < this._pointers.length; t++)
        if (this._pointers[t] == e.pointerId) {
          this._pointers.splice(t, 1);
          return;
        }
    }
    _isTrackingPointer(e) {
      for (let t = 0; t < this._pointers.length; t++) if (this._pointers[t] == e.pointerId) return !0;
      return !1;
    }
    _trackPointer(e) {
      let t = this._pointerPositions[e.pointerId];
      (t === void 0 && ((t = new on()), (this._pointerPositions[e.pointerId] = t)), t.set(e.pageX, e.pageY));
    }
    _getSecondPointerPosition(e) {
      let t = e.pointerId === this._pointers[0] ? this._pointers[1] : this._pointers[0];
      return this._pointerPositions[t];
    }
    _customWheelEvent(e) {
      let t = e.deltaMode,
        n = { clientX: e.clientX, clientY: e.clientY, deltaY: e.deltaY };
      switch (t) {
        case 1:
          n.deltaY *= 16;
          break;
        case 2:
          n.deltaY *= 100;
      }
      return (e.ctrlKey && !this._controlActive && (n.deltaY *= 10), n);
    }
  };
