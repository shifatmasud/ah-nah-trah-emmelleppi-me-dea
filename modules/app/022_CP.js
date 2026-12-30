// bytes 819110-829401 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function CP(e, t) {
  ((xP[0] = t), e.queue.submit(xP), (xP[0] = null));
}
var wP = class {
    constructor() {
      ((this.label = ``), (this.layout = null), (this.entries = []));
    }
    reset() {
      ((this.label = ``), (this.layout = null), (this.entries.length = 0));
    }
  },
  TP = class {
    constructor() {
      ((this.label = ``), (this.size = 0), (this.usage = 0), (this.mappedAtCreation = !1));
    }
    reset() {
      ((this.label = ``), (this.size = 0), (this.usage = 0), (this.mappedAtCreation = !1));
    }
  },
  EP = class {
    constructor() {
      this.label = ``;
    }
    reset() {
      this.label = ``;
    }
  },
  DP = class {
    constructor() {
      ((this.label = ``),
        (this.colorFormats = null),
        (this.depthStencilFormat = void 0),
        (this.sampleCount = 1),
        (this.depthReadOnly = !1),
        (this.stencilReadOnly = !1));
    }
    reset() {
      ((this.label = ``),
        (this.colorFormats = null),
        (this.depthStencilFormat = void 0),
        (this.sampleCount = 1),
        (this.depthReadOnly = !1),
        (this.stencilReadOnly = !1));
    }
  },
  OP = class {
    constructor() {
      ((this.view = null),
        (this.depthSlice = void 0),
        (this.resolveTarget = void 0),
        (this.clearValue = void 0),
        (this.loadOp = void 0),
        (this.storeOp = void 0));
    }
    reset() {
      ((this.view = null),
        (this.depthSlice = void 0),
        (this.resolveTarget = void 0),
        (this.clearValue = void 0),
        (this.loadOp = void 0),
        (this.storeOp = void 0));
    }
  },
  kP = class {
    constructor() {
      ((this.label = ``),
        (this.colorAttachments = []),
        (this.depthStencilAttachment = void 0),
        (this.occlusionQuerySet = void 0),
        (this.timestampWrites = void 0),
        (this.maxDrawCount = 5e7));
    }
    reset() {
      ((this.label = ``),
        (this.colorAttachments.length = 0),
        (this.depthStencilAttachment = void 0),
        (this.occlusionQuerySet = void 0),
        (this.timestampWrites = void 0),
        (this.maxDrawCount = 5e7));
    }
  },
  AP = class {
    constructor() {
      ((this.label = ``),
        (this.layout = null),
        (this.vertex = null),
        (this.primitive = {}),
        (this.depthStencil = void 0),
        (this.multisample = new jP()),
        (this.fragment = null));
    }
    reset() {
      ((this.label = ``),
        (this.layout = null),
        (this.vertex = null),
        (this.primitive = {}),
        (this.depthStencil = void 0),
        this.multisample.reset(),
        (this.fragment = null));
    }
  },
  jP = class {
    constructor() {
      ((this.count = 1), (this.mask = 4294967295), (this.alphaToCoverageEnabled = !1));
    }
    reset() {
      ((this.count = 1), (this.mask = 4294967295), (this.alphaToCoverageEnabled = !1));
    }
  },
  MP = class {
    constructor() {
      ((this.label = ``), (this.code = ``), (this.compilationHints = []));
    }
    reset() {
      ((this.label = ``), (this.code = ``), (this.compilationHints.length = 0));
    }
  },
  NP = class {
    constructor() {
      ((this.label = ``),
        (this.size = { width: 0, height: 1, depthOrArrayLayers: 1 }),
        (this.mipLevelCount = 1),
        (this.sampleCount = 1),
        (this.dimension = `2d`),
        (this.format = void 0),
        (this.usage = void 0),
        (this.viewFormats = []),
        (this.textureBindingViewDimension = void 0));
    }
    reset() {
      ((this.label = ``),
        (this.size.width = 0),
        (this.size.height = 1),
        (this.size.depthOrArrayLayers = 1),
        (this.mipLevelCount = 1),
        (this.sampleCount = 1),
        (this.dimension = `2d`),
        (this.format = void 0),
        (this.usage = void 0),
        (this.viewFormats.length = 0),
        (this.textureBindingViewDimension = void 0));
    }
  },
  PP = class {
    constructor() {
      ((this.label = ``),
        (this.format = void 0),
        (this.dimension = void 0),
        (this.usage = 0),
        (this.aspect = `all`),
        (this.baseMipLevel = 0),
        (this.mipLevelCount = void 0),
        (this.baseArrayLayer = 0),
        (this.arrayLayerCount = void 0),
        (this.swizzle = `rgba`));
    }
    reset() {
      ((this.label = ``),
        (this.format = void 0),
        (this.dimension = void 0),
        (this.usage = 0),
        (this.aspect = `all`),
        (this.baseMipLevel = 0),
        (this.mipLevelCount = void 0),
        (this.baseArrayLayer = 0),
        (this.arrayLayerCount = void 0),
        (this.swizzle = `rgba`));
    }
  },
  FP = new wP(),
  IP = new TP(),
  LP = new EP(),
  RP = new DP(),
  zP = new kP(),
  BP = new AP(),
  VP = new OP(),
  HP = new MP(),
  UP = new NP(),
  WP = new PP(),
  GP = class extends uC {
    constructor(e) {
      (super(),
        (this.device = e),
        (this.mipmapSampler = e.createSampler({ minFilter: nP.Linear })),
        (this.flipYSampler = e.createSampler({ minFilter: nP.Nearest })),
        (IP.size = 4),
        (IP.usage = GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST),
        (this.flipUniformBuffer = e.createBuffer(IP)),
        IP.reset(),
        e.queue.writeBuffer(this.flipUniformBuffer, 0, new Uint32Array([1])),
        (IP.size = 4),
        (IP.usage = GPUBufferUsage.UNIFORM),
        (this.noFlipUniformBuffer = e.createBuffer(IP)),
        IP.reset(),
        (this.transferPipelines = {}),
        (HP.label = `mipmap`),
        (HP.code = `
struct VarysStruct {
	@builtin( position ) Position: vec4f,
	@location( 0 ) vTex : vec2f,
	@location( 1 ) @interpolate(flat, either) vBaseArrayLayer: u32,
};

@group( 0 ) @binding ( 2 )
var<uniform> flipY: u32;

@vertex
fn mainVS(
		@builtin( vertex_index ) vertexIndex : u32,
		@builtin( instance_index ) instanceIndex : u32 ) -> VarysStruct {

	var Varys : VarysStruct;

	var pos = array(
		vec2f( -1, -1 ),
		vec2f( -1,  3 ),
		vec2f(  3, -1 ),
	);

	let p = pos[ vertexIndex ];
	let mult = select( vec2f( 0.5, -0.5 ), vec2f( 0.5, 0.5 ), flipY != 0 );
	Varys.vTex = p * mult + vec2f( 0.5 );
	Varys.Position = vec4f( p, 0, 1 );
	Varys.vBaseArrayLayer = instanceIndex;

	return Varys;

}

@group( 0 ) @binding( 0 )
var imgSampler : sampler;

@group( 0 ) @binding( 1 )
var img2d : texture_2d<f32>;

@fragment
fn main_2d( Varys: VarysStruct ) -> @location( 0 ) vec4<f32> {

	return textureSample( img2d, imgSampler, Varys.vTex );

}

@group( 0 ) @binding( 1 )
var img2dArray : texture_2d_array<f32>;

@fragment
fn main_2d_array( Varys: VarysStruct ) -> @location( 0 ) vec4<f32> {

	return textureSample( img2dArray, imgSampler, Varys.vTex, Varys.vBaseArrayLayer );

}

const faceMat = array(
  mat3x3f(  0,  0,  -2,  0, -2,   0,  1,  1,   1 ),   // pos-x
  mat3x3f(  0,  0,   2,  0, -2,   0, -1,  1,  -1 ),   // neg-x
  mat3x3f(  2,  0,   0,  0,  0,   2, -1,  1,  -1 ),   // pos-y
  mat3x3f(  2,  0,   0,  0,  0,  -2, -1, -1,   1 ),   // neg-y
  mat3x3f(  2,  0,   0,  0, -2,   0, -1,  1,   1 ),   // pos-z
  mat3x3f( -2,  0,   0,  0, -2,   0,  1,  1,  -1 ),   // neg-z
);

@group( 0 ) @binding( 1 )
var imgCube : texture_cube<f32>;

@fragment
fn main_cube( Varys: VarysStruct ) -> @location( 0 ) vec4<f32> {

	return textureSample( imgCube, imgSampler, faceMat[ Varys.vBaseArrayLayer ] * vec3f( fract( Varys.vTex ), 1 ) );

}
`),
        (this.mipmapShaderModule = e.createShaderModule(HP)),
        HP.reset());
    }
    getTransferPipeline(e, t) {
      t ||= `2d-array`;
      let n = `${e}-${t}`,
        r = this.transferPipelines[n];
      return (
        r === void 0 &&
          ((BP.label = `mipmap-${e}-${t}`),
          (BP.vertex = { module: this.mipmapShaderModule }),
          (BP.fragment = {
            module: this.mipmapShaderModule,
            entryPoint: `main_${t.replace(`-`, `_`)}`,
            targets: [{ format: e }],
          }),
          (BP.layout = `auto`),
          (r = this.device.createRenderPipeline(BP)),
          BP.reset(),
          (this.transferPipelines[n] = r)),
        r
      );
    }
    flipY(e, t, n = 0) {
      let r = t.format,
        { width: i, height: a } = t.size;
      ((UP.size.width = i),
        (UP.size.height = a),
        (UP.format = r),
        (UP.usage = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING));
      let o = this.device.createTexture(UP);
      UP.reset();
      let s = this.getTransferPipeline(r, e.textureBindingViewDimension),
        c = this.getTransferPipeline(r, o.textureBindingViewDimension),
        l = this.device.createCommandEncoder(LP),
        u = (e, t, n, r, i, a) => {
          let o = e.getBindGroupLayout(0);
          ((WP.dimension = t.textureBindingViewDimension || `2d-array`), (WP.mipLevelCount = 1));
          let s = t.createView(WP);
          (WP.reset(),
            (FP.layout = o),
            FP.entries.push(
              { binding: 0, resource: this.flipYSampler },
              { binding: 1, resource: s },
              { binding: 2, resource: { buffer: a ? this.flipUniformBuffer : this.noFlipUniformBuffer } },
            ));
          let c = this.device.createBindGroup(FP);
          (FP.reset(),
            (WP.dimension = `2d`),
            (WP.mipLevelCount = 1),
            (WP.baseArrayLayer = i),
            (WP.arrayLayerCount = 1));
          let u = r.createView(WP);
          (WP.reset(),
            (VP.view = u),
            (VP.loadOp = ZN.Clear),
            (VP.storeOp = XN.Store),
            zP.colorAttachments.push(VP));
          let d = l.beginRenderPass(zP);
          (zP.reset(), VP.reset(), d.setPipeline(e), d.setBindGroup(0, c), d.draw(3, 1, 0, n), d.end());
        };
      (u(s, e, n, o, 0, !1), u(c, o, 0, e, n, !0), CP(this.device, l.finish()), o.destroy());
    }
    generateMipmaps(e, t = null) {
      let n = this.get(e),
        r = n.layers || this._mipmapCreateBundles(e),
        i = t;
      (i === null && ((LP.label = `mipmapEncoder`), (i = this.device.createCommandEncoder(LP)), LP.reset()),
        this._mipmapRunBundles(i, r),
        t === null && CP(this.device, i.finish()),
        (n.layers = r));
    }
    _mipmapCreateBundles(e) {
      let t = e.textureBindingViewDimension || `2d-array`,
        n = this.getTransferPipeline(e.format, t),
        r = n.getBindGroupLayout(0),
        i = [];
      for (let a = 1; a < e.mipLevelCount; a++)
        for (let o = 0; o < e.depthOrArrayLayers; o++) {
          ((WP.dimension = t), (WP.baseMipLevel = a - 1), (WP.mipLevelCount = 1));
          let s = e.createView(WP);
          (WP.reset(),
            (FP.layout = r),
            FP.entries.push(
              { binding: 0, resource: this.mipmapSampler },
              { binding: 1, resource: s },
              { binding: 2, resource: { buffer: this.noFlipUniformBuffer } },
            ));
          let c = this.device.createBindGroup(FP);
          (FP.reset(),
            (WP.dimension = `2d`),
            (WP.baseMipLevel = a),
            (WP.mipLevelCount = 1),
            (WP.baseArrayLayer = o),
            (WP.arrayLayerCount = 1));
          let l = e.createView(WP);
          WP.reset();
          let u = new OP();
          ((u.view = l), (u.loadOp = ZN.Clear), (u.storeOp = XN.Store));
          let d = new kP();
          (d.colorAttachments.push(u), (RP.colorFormats = [e.format]));
          let f = this.device.createRenderBundleEncoder(RP);
          (RP.reset(),
            f.setPipeline(n),
            f.setBindGroup(0, c),
            f.draw(3, 1, 0, o),
            i.push({ renderBundles: [f.finish()], passDescriptor: d }));
        }
      return i;
    }
    _mipmapRunBundles(e, t) {
      let n = t.length;
      for (let r = 0; r < n; r++) {
        let n = t[r],
          i = e.beginRenderPass(n.passDescriptor);
        (i.executeBundles(n.renderBundles), i.end());
      }
    }
  },
  KP = class {
    constructor() {
      ((this.label = ``),
        (this.addressModeU = `clamp-to-edge`),
        (this.addressModeV = `clamp-to-edge`),
        (this.addressModeW = `clamp-to-edge`),
        (this.magFilter = `nearest`),
        (this.minFilter = `nearest`),
        (this.mipmapFilter = `nearest`),
        (this.lodMinClamp = 0),
        (this.lodMaxClamp = 32),
        (this.compare = void 0),
        (this.maxAnisotropy = 1));
    }
    reset() {
      ((this.label = ``),
        (this.addressModeU = `clamp-to-edge`),
        (this.addressModeV = `clamp-to-edge`),
        (this.addressModeW = `clamp-to-edge`),
        (this.magFilter = `nearest`),
        (this.minFilter = `nearest`),
        (this.mipmapFilter = `nearest`),
        (this.lodMinClamp = 0),
        (this.lodMaxClamp = 32),
        (this.compare = void 0),
        (this.maxAnisotropy = 1));
    }
  },
  qP = class {
    constructor() {
      ((this.texture = null),
        (this.mipLevel = 0),
        (this.origin = { x: 0, y: 0, z: 0 }),
        (this.aspect = `all`));
    }
    reset() {
      ((this.texture = null),
        (this.mipLevel = 0),
        (this.origin.x = 0),
        (this.origin.y = 0),
        (this.origin.z = 0),
        (this.aspect = `all`));
    }
  },
  JP = class {
    constructor() {
      ((this.buffer = null), (this.offset = 0), (this.bytesPerRow = void 0), (this.rowsPerImage = void 0));
    }
    reset() {
      ((this.buffer = null), (this.offset = 0), (this.bytesPerRow = void 0), (this.rowsPerImage = void 0));
    }
  },
  YP = class {
    constructor() {
      ((this.offset = 0), (this.bytesPerRow = void 0), (this.rowsPerImage = void 0));
    }
    reset() {
      ((this.offset = 0), (this.bytesPerRow = void 0), (this.rowsPerImage = void 0));
    }
  },
  XP = class {
    constructor() {
      ((this.source = null), (this.origin = { x: 0, y: 0 }), (this.flipY = !1));
    }
    reset() {
      ((this.source = null), (this.origin.x = 0), (this.origin.y = 0), (this.flipY = !1));
    }
  },
  ZP = class extends qP {
    constructor() {
      (super(), (this.colorSpace = `srgb`), (this.premultipliedAlpha = !1));
    }
    reset() {
      (super.reset(), (this.colorSpace = `srgb`), (this.premultipliedAlpha = !1));
    }
  },
  QP = class {
    constructor() {
      ((this.width = 0), (this.height = 1), (this.depthOrArrayLayers = 1));
    }
    reset() {
      ((this.width = 0), (this.height = 1), (this.depthOrArrayLayers = 1));
    }
  },
  $P = new TP(),
  eF = new EP(),
  tF = new KP(),
  nF = new qP(),
  rF = new JP(),
  iF = new YP(),
  aF = new XP(),
  oF = new ZP(),
  sF = new NP(),
  cF = new QP(),
  lF = {
    512: `never`,
    513: `less`,
    514: `equal`,
    515: `less-equal`,
    516: `greater`,
    518: `greater-equal`,
    519: `always`,
    517: `not-equal`,
  },
  uF = [0, 1, 3, 2, 4, 5];
function dF(e, t, n, r, i, a, o, s, c, l) {
  ((nF.texture = t),
    (nF.mipLevel = n),
    (nF.origin.z = r),
    (iF.offset = r * a),
    (iF.bytesPerRow = o),
    (iF.rowsPerImage = s),
    (cF.width = c),
    (cF.height = l),
    e.queue.writeTexture(nF, i.data, iF, cF),
    nF.reset(),
    iF.reset(),
    cF.reset());
}
