// bytes 829401-844528 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
var fF = class {
  constructor(e) {
    ((this.backend = e),
      (this._passUtils = null),
      (this.defaultTexture = {}),
      (this.defaultCubeTexture = {}),
      (this.defaultVideoFrame = null),
      (this._samplerCache = new Map()));
  }
  updateSampler(e) {
    let t = this.backend,
      n = e.texture,
      r = e.textureNode,
      i =
        n.isDepthTexture === !0 &&
        n.compareFunction !== null &&
        r.isSampleCompare() &&
        t.hasCompatibility(_t.TEXTURE_COMPARE),
      a =
        n.minFilter +
        `-` +
        n.magFilter +
        `-` +
        n.wrapS +
        `-` +
        n.wrapT +
        `-` +
        (n.wrapR || `0`) +
        `-` +
        n.anisotropy +
        `-` +
        +(n.isDepthTexture === !0) +
        `-` +
        (i ? n.compareFunction : 0),
      o = this._samplerCache.get(a);
    if (o === void 0) {
      ((tF.addressModeU = this._convertAddressMode(n.wrapS)),
        (tF.addressModeV = this._convertAddressMode(n.wrapT)),
        (tF.addressModeW = this._convertAddressMode(n.wrapR)),
        (tF.magFilter = this._convertFilterMode(n.magFilter)),
        (tF.minFilter = this._convertFilterMode(n.minFilter)),
        (tF.mipmapFilter = this._convertMipmapFilterMode(n.minFilter)),
        n.isDepthTexture &&
          i === !1 &&
          ((tF.magFilter = nP.Nearest), (tF.minFilter = nP.Nearest), (tF.mipmapFilter = nP.Nearest)),
        tF.magFilter === nP.Linear &&
          tF.minFilter === nP.Linear &&
          tF.mipmapFilter === nP.Linear &&
          (tF.maxAnisotropy = n.anisotropy),
        i && (tF.compare = lF[n.compareFunction]));
      let e = t.device.createSampler(tF);
      (tF.reset(), (o = { sampler: e, usedTimes: 0 }), this._samplerCache.set(a, o));
    }
    let s = t.get(e);
    return (
      s.sampler !== o.sampler &&
        (this._releaseSampler(s), (s.samplerKey = a), (s.sampler = o.sampler), o.usedTimes++),
      a
    );
  }
  destroySampler(e) {
    this._releaseSampler(this.backend.get(e));
  }
  _releaseSampler(e) {
    if (e.sampler !== void 0) {
      let t = this._samplerCache.get(e.samplerKey);
      (t.usedTimes--,
        t.usedTimes === 0 && this._samplerCache.delete(e.samplerKey),
        (e.sampler = void 0),
        (e.samplerKey = void 0));
    }
  }
  createDefaultTexture(e) {
    let t,
      n = pF(e, this.backend.device);
    ((t = e.isCubeTexture ? this._getDefaultCubeTextureGPU(n) : this._getDefaultTextureGPU(n)),
      (this.backend.get(e).texture = t));
  }
  createTexture(e, t = {}) {
    let n = this.backend,
      r = n.get(e);
    if (r.initialized) {
      if (r.externalTexture === !0) return;
      throw Error(`THREE.WebGPUTextureUtils: Texture already initialized.`);
    }
    if (e.isExternalTexture) {
      ((r.texture = e.sourceTexture), (r.initialized = !0));
      return;
    }
    (t.needsMipmaps === void 0 && (t.needsMipmaps = !1),
      t.levels === void 0 && (t.levels = 1),
      t.depth === void 0 && (t.depth = 1));
    let { width: i, height: a, depth: o, levels: s } = t;
    e.isFramebufferTexture &&
      (t.format = t.renderTarget
        ? this.backend.utils.getCurrentColorFormat(t.renderTarget)
        : this.backend.utils.getPreferredCanvasFormat());
    let c = this._getDimension(e),
      l = e.internalFormat || t.format || pF(e, n.device);
    r.format = l;
    let { samples: u, primarySamples: d, isMSAA: f } = n.utils.getTextureSampleData(e),
      p = e.renderTarget,
      m = u > 1 && p !== null && o > 1 && c === dP.TwoD,
      h = GPUTextureUsage.TRANSIENT_ATTACHMENT !== void 0 && m === !1,
      g =
        e.isDepthTexture === !0 &&
        h &&
        p?.storeMultisampledDepthBuffer === !1 &&
        (p.stencilBuffer === !1 || p.storeMultisampledStencilBuffer === !1),
      _ = e.isDepthTexture !== !0 && h && p?.storeMultisampledColorBuffer === !1,
      v = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.COPY_SRC;
    (e.isStorageTexture === !0 && (v |= GPUTextureUsage.STORAGE_BINDING),
      e.isCompressedTexture !== !0 &&
        e.isCompressedArrayTexture !== !0 &&
        l !== V.RGB9E5UFloat &&
        (v |= GPUTextureUsage.RENDER_ATTACHMENT),
      d > 1 && g && (v = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TRANSIENT_ATTACHMENT));
    let y = new NP();
    if (
      ((y.label = e.name),
      (y.size.width = i),
      (y.size.height = a),
      (y.size.depthOrArrayLayers = o),
      (y.mipLevelCount = s),
      (y.sampleCount = d),
      (y.dimension = c),
      (y.format = l),
      (y.usage = v),
      l === void 0)
    ) {
      (Et(`WebGPURenderer: Texture format not supported.`), this.createDefaultTexture(e));
      return;
    }
    e.isCubeTexture && (y.textureBindingViewDimension = fP.Cube);
    try {
      r.texture = n.device.createTexture(y);
    } catch {
      (Et(`WebGPURenderer: Failed to create texture with descriptor:`, y), this.createDefaultTexture(e));
      return;
    }
    if (f || m) {
      let e = Object.assign({}, y);
      if (
        ((e.label += `-msaa`),
        (e.sampleCount = u),
        (e.mipLevelCount = 1),
        (g || _) && (e.usage = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TRANSIENT_ATTACHMENT),
        m)
      ) {
        ((e.size = Object.assign({}, e.size, { depthOrArrayLayers: 1 })), (r.msaaTextures = []));
        for (let t = 0; t < o; t++)
          ((e.label = y.label + `-msaa-` + t), r.msaaTextures.push(n.device.createTexture(e)));
      } else r.msaaTexture = n.device.createTexture(e);
    }
    ((r.initialized = !0), (r.textureDescriptorGPU = y));
  }
  destroyTexture(e, t = !1) {
    let n = this.backend,
      r = n.get(e);
    if (
      (r.texture !== void 0 &&
        t === !1 &&
        e.isExternalTexture !== !0 &&
        r.externalTexture !== !0 &&
        r.texture.destroy(),
      r.msaaTexture !== void 0 && r.msaaTexture.destroy(),
      r.msaaTextures !== void 0)
    )
      for (let e of r.msaaTextures) e.destroy();
    n.delete(e);
  }
  generateMipmaps(e, t = null) {
    let n = this.backend.get(e);
    this._generateMipmaps(n.texture, t);
  }
  getColorBuffer() {
    let e = this.backend,
      t = e.renderer.getCanvasTarget(),
      { width: n, height: r } = e.getDrawingBufferSize(),
      i = e.renderer.currentSamples,
      a = t.colorTexture,
      o = e.get(a);
    if (a.width === n && a.height === r && a.samples === i) return o.texture;
    let s = o.texture;
    return (
      s && s.destroy(),
      (sF.label = `colorBuffer`),
      (sF.size.width = n),
      (sF.size.height = r),
      (sF.sampleCount = e.utils.getSampleCount(e.renderer.currentSamples)),
      (sF.format = e.utils.getPreferredCanvasFormat()),
      (sF.usage = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC),
      (s = e.device.createTexture(sF)),
      sF.reset(),
      (a.source.width = n),
      (a.source.height = r),
      (a.samples = i),
      (o.texture = s),
      s
    );
  }
  getDepthBuffer(e = !0, t = !1) {
    let n = this.backend,
      r = n.renderer.getCanvasTarget(),
      { width: i, height: a } = n.getDrawingBufferSize(),
      o = n.renderer.currentSamples,
      s = r.depthTexture;
    if (s.width === i && s.height === a && s.samples === o && s.depth === e && s.stencil === t)
      return n.get(s).texture;
    let c = n.get(s).texture,
      l,
      u;
    if (
      (t
        ? ((l = M), (u = n.renderer.reversedDepthBuffer === !0 ? S : E))
        : e && ((l = ee), (u = n.renderer.reversedDepthBuffer === !0 ? S : x)),
      c !== void 0)
    ) {
      if (s.image.width === i && s.image.height === a && s.format === l && s.type === u && s.samples === o)
        return c;
      this.destroyTexture(s);
    }
    return (
      (s.name = `depthBuffer`),
      (s.format = l),
      (s.type = u),
      (s.image.width = i),
      (s.image.height = a),
      (s.samples = o),
      this.createTexture(s, { width: i, height: a }),
      n.get(s).texture
    );
  }
  updateTexture(e, t) {
    let n = this.backend.get(e),
      r = e.mipmaps,
      { textureDescriptorGPU: i } = n;
    if (!(e.isRenderTargetTexture || i === void 0)) {
      if (e.isDataTexture) {
        if (r.length > 0)
          for (let t = 0, a = r.length; t < a; t++) {
            let a = r[t];
            this._copyBufferToTexture(a, n.texture, i, 0, e.flipY, 0, t);
          }
        else this._copyBufferToTexture(t.image, n.texture, i, 0, e.flipY);
      } else if (e.isArrayTexture || e.isDataArrayTexture || e.isData3DTexture) {
        if (e.layerUpdates && e.layerUpdates.size > 0) {
          for (let r of e.layerUpdates) this._copyBufferToTexture(t.image, n.texture, i, r, e.flipY, r);
          e.clearLayerUpdates();
        } else
          for (let r = 0; r < t.image.depth; r++)
            this._copyBufferToTexture(t.image, n.texture, i, r, e.flipY, r);
      } else if (e.isCompressedTexture || e.isCompressedArrayTexture)
        e.isCompressedArrayTexture && e.layerUpdates.size > 0
          ? (this._copyCompressedBufferToTexture(e.mipmaps, n.texture, i, e.layerUpdates),
            e.clearLayerUpdates())
          : this._copyCompressedBufferToTexture(e.mipmaps, n.texture, i);
      else if (e.isCubeTexture) this._copyCubeMapToTexture(e, n.texture, i);
      else if (e.isHTMLTexture) {
        let t = this.backend.device,
          r = this.backend.renderer.domElement,
          a = e.image;
        if (typeof t.queue.copyElementImageToTexture != `function`) return;
        if (!n.hasPaintCallback) {
          ((n.hasPaintCallback = !0), r.requestPaint());
          return;
        }
        let o = i.size.width,
          s = i.size.height;
        (t.queue.copyElementImageToTexture.length === 2
          ? t.queue.copyElementImageToTexture(
              { source: a },
              { destination: { texture: n.texture }, width: o, height: s },
            )
          : t.queue.copyElementImageToTexture(a, o, s, { texture: n.texture }),
          e.flipY && this._flipY(n.texture, i));
      } else if (r.length > 0)
        for (let t = 0, a = r.length; t < a; t++) {
          let a = r[t];
          this._copyImageToTexture(a, n.texture, i, 0, e.flipY, e.premultiplyAlpha, t);
        }
      else this._copyImageToTexture(t.image, n.texture, i, 0, e.flipY, e.premultiplyAlpha);
      n.version = e.version;
    }
  }
  async copyTextureToBuffer(e, t, n, r, i, a) {
    let o = this.backend.device,
      s = this.backend.get(e),
      c = s.texture,
      l = s.textureDescriptorGPU.format,
      u = this._getBytesPerTexel(l),
      d = r * u;
    ((d = Math.ceil(d / 256) * 256),
      ($P.size = (i - 1) * d + r * u),
      ($P.usage = GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ));
    let f = o.createBuffer($P);
    $P.reset();
    let p = o.createCommandEncoder(eF);
    ((nF.texture = c),
      (nF.origin.x = t),
      (nF.origin.y = n),
      (nF.origin.z = a),
      (rF.buffer = f),
      (rF.bytesPerRow = d),
      (cF.width = r),
      (cF.height = i),
      p.copyTextureToBuffer(nF, rF, cF),
      nF.reset(),
      rF.reset(),
      cF.reset());
    let m = this._getTypedArrayType(l);
    (CP(o, p.finish()), await f.mapAsync(GPUMapMode.READ));
    let h = f.getMappedRange().slice();
    return (f.destroy(), new m(h));
  }
  dispose() {
    this._samplerCache.clear();
  }
  _getDefaultTextureGPU(e) {
    let t = this.defaultTexture[e];
    if (t === void 0) {
      let n = new Tn();
      ((n.minFilter = l),
        (n.magFilter = l),
        this.createTexture(n, { width: 1, height: 1, format: e }),
        (this.defaultTexture[e] = t = n));
    }
    return this.backend.get(t).texture;
  }
  _getDefaultCubeTextureGPU(e) {
    let t = this.defaultCubeTexture[e];
    if (t === void 0) {
      let n = new Ga();
      ((n.minFilter = l),
        (n.magFilter = l),
        this.createTexture(n, { width: 1, height: 1, depth: 6 }),
        (this.defaultCubeTexture[e] = t = n));
    }
    return this.backend.get(t).texture;
  }
  _copyCubeMapToTexture(e, t, n) {
    let r = e.images,
      i = e.mipmaps;
    for (let a = 0; a < 6; a++) {
      let o = r[a],
        s = e.flipY === !0 ? uF[a] : a;
      o.isDataTexture
        ? this._copyBufferToTexture(o.image, t, n, s, e.flipY)
        : this._copyImageToTexture(o, t, n, s, e.flipY, e.premultiplyAlpha);
      for (let r = 0; r < i.length; r++) {
        let o = i[r].images[a];
        o.isDataTexture
          ? this._copyBufferToTexture(o.image, t, n, s, e.flipY, 0, r + 1)
          : this._copyImageToTexture(o, t, n, s, e.flipY, e.premultiplyAlpha, r + 1);
      }
    }
  }
  _copyImageToTexture(e, t, n, r, i, a, o = 0) {
    let s = this.backend.device,
      c = o > 0 ? e.width : n.size.width,
      l = o > 0 ? e.height : n.size.height;
    ((aF.source = e),
      (aF.flipY = i),
      (oF.texture = t),
      (oF.mipLevel = o),
      (oF.origin.z = r),
      (oF.premultipliedAlpha = a),
      (cF.width = c),
      (cF.height = l));
    try {
      s.queue.copyExternalImageToTexture(aF, oF, cF);
    } catch {
    } finally {
      (aF.reset(), oF.reset(), cF.reset());
    }
  }
  _getPassUtils() {
    let e = this._passUtils;
    return (e === null && (this._passUtils = e = new GP(this.backend.device)), e);
  }
  _generateMipmaps(e, t = null) {
    this._getPassUtils().generateMipmaps(e, t);
  }
  _flipY(e, t, n = 0) {
    this._getPassUtils().flipY(e, t, n);
  }
  _copyBufferToTexture(e, t, n, r, i, a = 0, o = 0) {
    let s = this.backend.device,
      c = e.data,
      l = this._getBytesPerTexel(n.format),
      u = e.width * l;
    ((nF.texture = t),
      (nF.mipLevel = o),
      (nF.origin.z = r),
      (iF.offset = e.width * e.height * l * a),
      (iF.bytesPerRow = u),
      (cF.width = e.width),
      (cF.height = e.height),
      s.queue.writeTexture(nF, c, iF, cF),
      nF.reset(),
      iF.reset(),
      cF.reset(),
      i === !0 && this._flipY(t, n, r));
  }
  _copyCompressedBufferToTexture(e, t, n, r = null) {
    let i = this.backend.device,
      a = this._getBlockData(n.format),
      o = n.size.depthOrArrayLayers > 1,
      s = r && r.size > 0 ? r : null;
    for (let r = 0; r < e.length; r++) {
      let c = e[r],
        l = c.width,
        u = c.height,
        d = o ? n.size.depthOrArrayLayers : 1,
        f = Math.ceil(l / a.width) * a.byteLength,
        p = Math.ceil(u / a.height),
        m = f * p,
        h = Math.ceil(l / a.width) * a.width,
        g = p * a.height;
      if (s !== null) for (let e of s) dF(i, t, r, e, c, m, f, p, h, g);
      else for (let e = 0; e < d; e++) dF(i, t, r, e, c, m, f, p, h, g);
    }
  }
  _getBlockData(e) {
    if (e === V.BC1RGBAUnorm || e === V.BC1RGBAUnormSRGB) return { byteLength: 8, width: 4, height: 4 };
    if (e === V.BC2RGBAUnorm || e === V.BC2RGBAUnormSRGB || e === V.BC3RGBAUnorm || e === V.BC3RGBAUnormSRGB)
      return { byteLength: 16, width: 4, height: 4 };
    if (e === V.BC4RUnorm || e === V.BC4RSnorm) return { byteLength: 8, width: 4, height: 4 };
    if (
      e === V.BC5RGUnorm ||
      e === V.BC5RGSnorm ||
      e === V.BC6HRGBUFloat ||
      e === V.BC6HRGBFloat ||
      e === V.BC7RGBAUnorm ||
      e === V.BC7RGBAUnormSRGB
    )
      return { byteLength: 16, width: 4, height: 4 };
    if (
      e === V.ETC2RGB8Unorm ||
      e === V.ETC2RGB8UnormSRGB ||
      e === V.ETC2RGB8A1Unorm ||
      e === V.ETC2RGB8A1UnormSRGB
    )
      return { byteLength: 8, width: 4, height: 4 };
    if (e === V.ETC2RGBA8Unorm || e === V.ETC2RGBA8UnormSRGB) return { byteLength: 16, width: 4, height: 4 };
    if (e === V.EACR11Unorm || e === V.EACR11Snorm) return { byteLength: 8, width: 4, height: 4 };
    if (e === V.EACRG11Unorm || e === V.EACRG11Snorm || e === V.ASTC4x4Unorm || e === V.ASTC4x4UnormSRGB)
      return { byteLength: 16, width: 4, height: 4 };
    if (e === V.ASTC5x4Unorm || e === V.ASTC5x4UnormSRGB) return { byteLength: 16, width: 5, height: 4 };
    if (e === V.ASTC5x5Unorm || e === V.ASTC5x5UnormSRGB) return { byteLength: 16, width: 5, height: 5 };
    if (e === V.ASTC6x5Unorm || e === V.ASTC6x5UnormSRGB) return { byteLength: 16, width: 6, height: 5 };
    if (e === V.ASTC6x6Unorm || e === V.ASTC6x6UnormSRGB) return { byteLength: 16, width: 6, height: 6 };
    if (e === V.ASTC8x5Unorm || e === V.ASTC8x5UnormSRGB) return { byteLength: 16, width: 8, height: 5 };
    if (e === V.ASTC8x6Unorm || e === V.ASTC8x6UnormSRGB) return { byteLength: 16, width: 8, height: 6 };
    if (e === V.ASTC8x8Unorm || e === V.ASTC8x8UnormSRGB) return { byteLength: 16, width: 8, height: 8 };
    if (e === V.ASTC10x5Unorm || e === V.ASTC10x5UnormSRGB) return { byteLength: 16, width: 10, height: 5 };
    if (e === V.ASTC10x6Unorm || e === V.ASTC10x6UnormSRGB) return { byteLength: 16, width: 10, height: 6 };
    if (e === V.ASTC10x8Unorm || e === V.ASTC10x8UnormSRGB) return { byteLength: 16, width: 10, height: 8 };
    if (e === V.ASTC10x10Unorm || e === V.ASTC10x10UnormSRGB)
      return { byteLength: 16, width: 10, height: 10 };
    if (e === V.ASTC12x10Unorm || e === V.ASTC12x10UnormSRGB)
      return { byteLength: 16, width: 12, height: 10 };
    if (e === V.ASTC12x12Unorm || e === V.ASTC12x12UnormSRGB)
      return { byteLength: 16, width: 12, height: 12 };
  }
  _convertAddressMode(e) {
    let t = tP.ClampToEdge;
    return (e === 1e3 ? (t = tP.Repeat) : e === 1002 && (t = tP.MirrorRepeat), t);
  }
  _convertFilterMode(e) {
    let t = nP.Linear;
    return ((e === 1003 || e === 1004 || e === 1005) && (t = nP.Nearest), t);
  }
  _convertMipmapFilterMode(e) {
    return e === 1005 || e === 1008 ? nP.Linear : nP.Nearest;
  }
  _getBytesPerTexel(e) {
    if (e === V.R8Unorm || e === V.R8Snorm || e === V.R8Uint || e === V.R8Sint) return 1;
    if (
      e === V.R16Uint ||
      e === V.R16Sint ||
      e === V.R16Float ||
      e === V.RG8Unorm ||
      e === V.RG8Snorm ||
      e === V.RG8Uint ||
      e === V.RG8Sint ||
      e === V.R16Unorm ||
      e === V.R16Snorm
    )
      return 2;
    if (
      e === V.R32Uint ||
      e === V.R32Sint ||
      e === V.R32Float ||
      e === V.RG16Uint ||
      e === V.RG16Sint ||
      e === V.RG16Float ||
      e === V.RGBA8Unorm ||
      e === V.RGBA8UnormSRGB ||
      e === V.RGBA8Snorm ||
      e === V.RGBA8Uint ||
      e === V.RGBA8Sint ||
      e === V.BGRA8Unorm ||
      e === V.BGRA8UnormSRGB ||
      e === V.RG16Unorm ||
      e === V.RG16Snorm ||
      e === V.RGB9E5UFloat ||
      e === V.RGB10A2Unorm ||
      e === V.RG11B10UFloat ||
      e === V.Depth32Float ||
      e === V.Depth24Plus ||
      e === V.Depth24PlusStencil8 ||
      e === V.Depth32FloatStencil8
    )
      return 4;
    if (
      e === V.RG32Uint ||
      e === V.RG32Sint ||
      e === V.RG32Float ||
      e === V.RGBA16Uint ||
      e === V.RGBA16Sint ||
      e === V.RGBA16Float ||
      e === V.RGBA16Unorm ||
      e === V.RGBA16Snorm
    )
      return 8;
    if (e === V.RGBA32Uint || e === V.RGBA32Sint || e === V.RGBA32Float) return 16;
  }
  _getTypedArrayType(e) {
    if (e === V.R8Uint) return Uint8Array;
    if (e === V.R8Sint) return Int8Array;
    if (e === V.R8Unorm) return Uint8Array;
    if (e === V.R8Snorm) return Int8Array;
    if (e === V.RG8Uint) return Uint8Array;
    if (e === V.RG8Sint) return Int8Array;
    if (e === V.RG8Unorm) return Uint8Array;
    if (e === V.RG8Snorm) return Int8Array;
    if (e === V.RGBA8Uint) return Uint8Array;
    if (e === V.RGBA8Sint) return Int8Array;
    if (e === V.RGBA8Unorm || e === V.RGBA8UnormSRGB) return Uint8Array;
    if (e === V.RGBA8Snorm) return Int8Array;
    if (e === V.R16Uint) return Uint16Array;
    if (e === V.R16Sint) return Int16Array;
    if (e === V.RG16Uint) return Uint16Array;
    if (e === V.RG16Sint) return Int16Array;
    if (e === V.RGBA16Uint) return Uint16Array;
    if (e === V.RGBA16Sint) return Int16Array;
    if (e === V.R16Float || e === V.RG16Float || e === V.RGBA16Float || e === V.R16Unorm) return Uint16Array;
    if (e === V.R16Snorm) return Int16Array;
    if (e === V.RG16Unorm) return Uint16Array;
    if (e === V.RG16Snorm) return Int16Array;
    if (e === V.RGBA16Unorm) return Uint16Array;
    if (e === V.RGBA16Snorm) return Int16Array;
    if (e === V.R32Uint) return Uint32Array;
    if (e === V.R32Sint) return Int32Array;
    if (e === V.R32Float) return Float32Array;
    if (e === V.RG32Uint) return Uint32Array;
    if (e === V.RG32Sint) return Int32Array;
    if (e === V.RG32Float) return Float32Array;
    if (e === V.RGBA32Uint) return Uint32Array;
    if (e === V.RGBA32Sint) return Int32Array;
    if (e === V.RGBA32Float) return Float32Array;
    if (e === V.BGRA8Unorm || e === V.BGRA8UnormSRGB) return Uint8Array;
    if (e === V.RGB10A2Unorm || e === V.RGB9E5UFloat || e === V.RG11B10UFloat) return Uint32Array;
    if (e === V.Depth32Float) return Float32Array;
    if (e === V.Depth24Plus || e === V.Depth24PlusStencil8) return Uint32Array;
    if (e === V.Depth32FloatStencil8) return Float32Array;
  }
  _getDimension(e) {
    let t;
    return ((t = e.is3DTexture || e.isData3DTexture ? dP.ThreeD : dP.TwoD), t);
  }
};
