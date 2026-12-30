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
function LI(e) {
  this.enabled !== !1 &&
    (this._pointers.length === 0 &&
      (this.domElement.setPointerCapture(e.pointerId),
      this.domElement.ownerDocument.addEventListener(`pointermove`, this._onPointerMove),
      this.domElement.ownerDocument.addEventListener(`pointerup`, this._onPointerUp)),
    !this._isTrackingPointer(e) &&
      (this._addPointer(e),
      e.pointerType === `touch` ? this._onTouchStart(e) : this._onMouseDown(e),
      this._cursorStyle === `grab` && (this.domElement.style.cursor = `grabbing`)));
}
function RI(e) {
  this.enabled !== !1 && (e.pointerType === `touch` ? this._onTouchMove(e) : this._onMouseMove(e));
}
function zI(e) {
  switch ((this._removePointer(e), this._pointers.length)) {
    case 0:
      (this.domElement.releasePointerCapture(e.pointerId),
        this.domElement.ownerDocument.removeEventListener(`pointermove`, this._onPointerMove),
        this.domElement.ownerDocument.removeEventListener(`pointerup`, this._onPointerUp),
        this.dispatchEvent(OI),
        (this.state = PI.NONE),
        this._cursorStyle === `grab` && (this.domElement.style.cursor = `grab`));
      break;
    case 1:
      let t = this._pointers[0],
        n = this._pointerPositions[t];
      this._onTouchStart({ pointerId: t, pageX: n.x, pageY: n.y });
  }
}
function BI(e) {
  let t;
  switch (e.button) {
    case 0:
      t = this.mouseButtons.LEFT;
      break;
    case 1:
      t = this.mouseButtons.MIDDLE;
      break;
    case 2:
      t = this.mouseButtons.RIGHT;
      break;
    default:
      t = -1;
  }
  switch (t) {
    case r.DOLLY:
      if (this.enableZoom === !1) return;
      (this._handleMouseDownDolly(e), (this.state = PI.DOLLY));
      break;
    case r.ROTATE:
      if (e.ctrlKey || e.metaKey || e.shiftKey) {
        if (this.enablePan === !1) return;
        (this._handleMouseDownPan(e), (this.state = PI.PAN));
      } else {
        if (this.enableRotate === !1) return;
        (this._handleMouseDownRotate(e), (this.state = PI.ROTATE));
      }
      break;
    case r.PAN:
      if (e.ctrlKey || e.metaKey || e.shiftKey) {
        if (this.enableRotate === !1) return;
        (this._handleMouseDownRotate(e), (this.state = PI.ROTATE));
      } else {
        if (this.enablePan === !1) return;
        (this._handleMouseDownPan(e), (this.state = PI.PAN));
      }
      break;
    default:
      this.state = PI.NONE;
  }
  this.state !== PI.NONE && this.dispatchEvent(DI);
}
function VI(e) {
  switch (this.state) {
    case PI.ROTATE:
      if (this.enableRotate === !1) return;
      this._handleMouseMoveRotate(e);
      break;
    case PI.DOLLY:
      if (this.enableZoom === !1) return;
      this._handleMouseMoveDolly(e);
      break;
    case PI.PAN:
      if (this.enablePan === !1) return;
      this._handleMouseMovePan(e);
  }
}
function HI(e) {
  this.enabled !== !1 &&
    this.enableZoom !== !1 &&
    this.state === PI.NONE &&
    (e.preventDefault(),
    this.dispatchEvent(DI),
    this._handleMouseWheel(this._customWheelEvent(e)),
    this.dispatchEvent(OI));
}
function UI(e) {
  this.enabled !== !1 && this._handleKeyDown(e);
}
function WI(e) {
  switch ((this._trackPointer(e), this._pointers.length)) {
    case 1:
      switch (this.touches.ONE) {
        case i.ROTATE:
          if (this.enableRotate === !1) return;
          (this._handleTouchStartRotate(e), (this.state = PI.TOUCH_ROTATE));
          break;
        case i.PAN:
          if (this.enablePan === !1) return;
          (this._handleTouchStartPan(e), (this.state = PI.TOUCH_PAN));
          break;
        default:
          this.state = PI.NONE;
      }
      break;
    case 2:
      switch (this.touches.TWO) {
        case i.DOLLY_PAN:
          if (this.enableZoom === !1 && this.enablePan === !1) return;
          (this._handleTouchStartDollyPan(e), (this.state = PI.TOUCH_DOLLY_PAN));
          break;
        case i.DOLLY_ROTATE:
          if (this.enableZoom === !1 && this.enableRotate === !1) return;
          (this._handleTouchStartDollyRotate(e), (this.state = PI.TOUCH_DOLLY_ROTATE));
          break;
        default:
          this.state = PI.NONE;
      }
      break;
    default:
      this.state = PI.NONE;
  }
  this.state !== PI.NONE && this.dispatchEvent(DI);
}
function GI(e) {
  switch ((this._trackPointer(e), this.state)) {
    case PI.TOUCH_ROTATE:
      if (this.enableRotate === !1) return;
      (this._handleTouchMoveRotate(e), this.update());
      break;
    case PI.TOUCH_PAN:
      if (this.enablePan === !1) return;
      (this._handleTouchMovePan(e), this.update());
      break;
    case PI.TOUCH_DOLLY_PAN:
      if (this.enableZoom === !1 && this.enablePan === !1) return;
      (this._handleTouchMoveDollyPan(e), this.update());
      break;
    case PI.TOUCH_DOLLY_ROTATE:
      if (this.enableZoom === !1 && this.enableRotate === !1) return;
      (this._handleTouchMoveDollyRotate(e), this.update());
      break;
    default:
      this.state = PI.NONE;
  }
}
function KI(e) {
  this.enabled !== !1 && e.preventDefault();
}
function qI(e) {
  e.key === `Control` &&
    ((this._controlActive = !0),
    this.domElement
      .getRootNode()
      .addEventListener(`keyup`, this._interceptControlUp, { passive: !0, capture: !0 }));
}
function JI(e) {
  e.key === `Control` &&
    ((this._controlActive = !1),
    this.domElement
      .getRootNode()
      .removeEventListener(`keyup`, this._interceptControlUp, { passive: !0, capture: !0 }));
}
(B.BRDF_GGX, B.BRDF_Lambert, B.BRDF_Sheen, B.BasicPointShadowFilter, B.BasicShadowFilter);
var YI = B.Break;
(B.Const, B.Continue, B.DFGLUT, B.D_GGX, B.D_GGX_Anisotropic);
var XI = B.Discard;
(B.EPSILON, B.EnvironmentBRDF, B.F_Schlick);
var ZI = B.Fn;
(B.HALF_PI, B.INFINITY);
var H = B.If;
(B.LTC_Evaluate, B.LTC_Evaluate_Volume, B.LTC_Uv);
var QI = B.Loop;
(B.NodeAccess,
  B.NodeShaderStage,
  B.NodeType,
  B.NodeUpdateType,
  B.OnAfterObjectUpdate,
  B.OnAfterRenderPipeline,
  B.OnBeforeFrameUpdate,
  B.OnBeforeMaterialUpdate,
  B.OnBeforeObjectUpdate,
  B.OnBeforeRenderPipeline,
  B.OnFrameUpdate,
  B.OnMaterialUpdate,
  B.OnObjectUpdate,
  B.PCFShadowFilter,
  B.PI,
  B.PI2,
  B.PointShadowFilter);
var $I = B.Return;
(B.Schlick_to_F0,
  B.ShaderNode,
  B.Stack,
  B.Switch,
  B.TBNViewMatrix,
  B.TWO_PI,
  B.VSMShadowFilter,
  B.V_GGX_SmithCorrelated,
  B.V_GGX_SmithCorrelated_Anisotropic,
  B.Var,
  B.VarIntent);
var eL = B.abs;
(B.acesFilmicToneMapping, B.acos, B.acosh, B.add, B.addMethodChaining, B.addNodeElement, B.agxToneMapping);
var tL = B.all;
(B.alphaT, B.ambientOcclusion, B.and, B.anisotropy, B.anisotropyB, B.anisotropyT, B.any, B.array);
var nL = B.asin;
(B.asinh, B.assign);
var rL = B.atan;
B.atanh;
var iL = B.atomicAdd;
(B.atomicAnd, B.atomicFunc);
var aL = B.atomicLoad;
B.atomicMax;
var oL = B.atomicMin;
B.atomicOr;
var sL = B.atomicStore;
(B.atomicSub, B.atomicXor, B.attenuationColor, B.attenuationDistance);
var cL = B.attribute;
(B.attributeArray,
  B.backgroundBlurriness,
  B.backgroundIntensity,
  B.backgroundRotation,
  B.batch,
  B.batchColor,
  B.batchIndirectIndex,
  B.bentNormalView,
  B.billboarding,
  B.bitAnd,
  B.bitNot,
  B.bitOr,
  B.bitXor,
  B.bitangentGeometry,
  B.bitangentLocal,
  B.bitangentView,
  B.bitangentViewFrame,
  B.bitangentWorld,
  B.bitcast,
  B.blendBurn,
  B.blendColor,
  B.blendDodge,
  B.blendOverlay,
  B.blendScreen,
  B.bool);
var lL = B.buffer;
(B.bufferAttribute,
  B.builtin,
  B.builtinAOContext,
  B.builtinGIContext,
  B.builtinShadowContext,
  B.bumpMap,
  B.bvec2,
  B.bvec3,
  B.bvec4,
  B.bypass,
  B.cache,
  B.call);
var uL = B.cameraFar;
B.cameraIndex;
var dL = B.cameraNear;
B.cameraNormalMatrix;
var fL = B.cameraPosition,
  pL = B.cameraProjectionMatrix,
  mL = B.cameraProjectionMatrixInverse,
  hL = B.cameraViewMatrix;
B.cameraViewport;
var gL = B.cameraWorldMatrix;
(B.cbrt, B.cdl, B.ceil, B.checker, B.cineonToneMapping);
var _L = B.clamp;
(B.clearcoat,
  B.clearcoatNormalView,
  B.clearcoatRoughness,
  B.clipSpace,
  B.clipping,
  B.clippingAlpha,
  B.code,
  B.color,
  B.colorSpaceToWorking,
  B.colorToDirection,
  B.compute,
  B.computeKernel,
  B.computeSkinning,
  B.context,
  B.convert,
  B.convertColorSpace,
  B.convertToTexture);
var vL = B.cos;
(B.cosh, B.countLeadingZeros, B.countOneBits, B.countTrailingZeros);
var yL = B.cross;
(B.cubeTexture, B.cubeTextureBase);
var bL = B.dFdx,
  xL = B.dFdy;
(B.dashSize,
  B.debug,
  B.decrement,
  B.decrementBefore,
  B.defaultBuildStages,
  B.defaultShaderStages,
  B.defined,
  B.degrees,
  B.deltaTime,
  B.densityFogFactor,
  B.depth,
  B.depthPass,
  B.determinant,
  B.difference,
  B.diffuseColor,
  B.diffuseContribution,
  B.directPointLight,
  B.directionToColor,
  B.directionToFaceDirection,
  B.dispersion);
var SL = B.distance;
B.div;
var CL = B.dot;
(B.dot4I8Packed,
  B.dot4U8Packed,
  B.drawIndex,
  B.dynamicBufferAttribute,
  B.element,
  B.emissive,
  B.equal,
  B.equirectDirection,
  B.equirectUV);
var wL = B.exp,
  TL = B.exp2;
(B.exponentialHeightFogFactor, B.expression, B.faceDirection, B.faceForward, B.faceforward);
var U = B.float;
(B.floatBitsToInt, B.floatBitsToUint);
var EL = B.floor;
B.fog;
var DL = B.fract;
(B.frameGroup, B.frameId);
var OL = B.frontFacing,
  kL = B.fwidth;
(B.gain,
  B.gapSize,
  B.getConstNodeType,
  B.getCurrentStack,
  B.getDistanceAttenuation,
  B.getGeometryRoughness,
  B.getNormalFromDepth,
  B.getParallaxCorrectNormal,
  B.getRoughness,
  B.getScreenPosition,
  B.getScreenPositionFromClip,
  B.getShIrradianceAt,
  B.getTextureIndex);
var AL = B.getViewPosition,
  jL = B.globalId;
(B.glsl, B.glslFn, B.grayscale, B.greaterThan, B.greaterThanEqual, B.hardwareClipping);
var ML = B.hash;
(B.highpModelNormalViewMatrix,
  B.highpModelViewMatrix,
  B.hue,
  B.increment,
  B.incrementBefore,
  B.inspect,
  B.instance,
  B.instanceColor);
var NL = B.instanceIndex,
  PL = B.instancedArray,
  FL = B.instancedBufferAttribute;
(B.instancedDynamicBufferAttribute, B.instancedMesh);
var IL = B.int;
(B.intBitsToFloat, B.interleavedGradientNoise, B.inverse);
var LL = B.inverseSqrt;
(B.inversesqrt,
  B.invocationLocalIndex,
  B.invocationSubgroupIndex,
  B.ior,
  B.iridescence,
  B.iridescenceIOR,
  B.iridescenceThickness,
  B.isolate);
var RL = B.ivec2;
(B.ivec3, B.ivec4, B.js, B.label);
var zL = B.length;
(B.lengthSq,
  B.lessThan,
  B.lessThanEqual,
  B.lightPosition,
  B.lightProjectionUV,
  B.lightShadowMatrix,
  B.lightTargetDirection,
  B.lightTargetPosition,
  B.lightViewPosition,
  B.lightingContext,
  B.lights,
  B.linearDepth,
  B.linearToneMapping);
var BL = B.localId;
B.log;
var VL = B.log2;
(B.logarithmicDepthToViewZ,
  B.luminance,
  B.mat2,
  B.mat3,
  B.mat4,
  B.matcapUV,
  B.materialAO,
  B.materialAlphaTest,
  B.materialAnisotropy,
  B.materialAnisotropyVector,
  B.materialAttenuationColor,
  B.materialAttenuationDistance,
  B.materialClearcoat,
  B.materialClearcoatNormal,
  B.materialClearcoatRoughness,
  B.materialColor,
  B.materialDispersion,
  B.materialEmissive,
  B.materialEnvIntensity,
  B.materialEnvRotation,
  B.materialIOR,
  B.materialIridescence,
  B.materialIridescenceIOR,
  B.materialIridescenceThickness,
  B.materialLightMap,
  B.materialLineDashOffset,
  B.materialLineDashSize,
  B.materialLineGapSize,
  B.materialLineScale,
  B.materialLineWidth,
  B.materialMetalness,
  B.materialNormal,
  B.materialOpacity,
  B.materialPointSize,
  B.materialReference,
  B.materialReflectivity,
  B.materialRefractionRatio,
  B.materialRetroreflectivity,
  B.materialRotation,
  B.materialRoughness,
  B.materialSheen,
  B.materialSheenRoughness,
  B.materialShininess,
  B.materialSpecular,
  B.materialSpecularColor,
  B.materialSpecularIntensity,
  B.materialSpecularStrength,
  B.materialThickness,
  B.materialTransmission);
var W = B.max;
(B.maxMipLevel, B.mediumpModelViewMatrix, B.metalness);
var HL = B.min,
  G = B.mix;
B.mixElement;
var UL = B.mod;
(B.modelDirection,
  B.modelNormalMatrix,
  B.modelPosition,
  B.modelRadius,
  B.modelScale,
  B.modelViewMatrix,
  B.modelViewPosition,
  B.modelViewProjection);
var WL = B.modelWorldMatrix;
(B.modelWorldMatrixInverse,
  B.morphReference,
  B.mrt,
  B.mul,
  B.mx_aastep,
  B.mx_add,
  B.mx_atan2,
  B.mx_cell_noise_float,
  B.mx_cell_noise_vec3,
  B.mx_contrast,
  B.mx_divide,
  B.mx_fractal_noise_float);
var GL = B.mx_fractal_noise_float_2d;
(B.mx_fractal_noise_vec2,
  B.mx_fractal_noise_vec3,
  B.mx_fractal_noise_vec4,
  B.mx_frame,
  B.mx_heighttonormal,
  B.mx_hsvtorgb,
  B.mx_ifequal,
  B.mx_ifgreater,
  B.mx_ifgreatereq,
  B.mx_invert,
  B.mx_modulo,
  B.mx_multiply,
  B.mx_noise_float,
  B.mx_noise_vec3,
  B.mx_noise_vec4,
  B.mx_place2d,
  B.mx_power,
  B.mx_ramp4,
  B.mx_ramplr,
  B.mx_ramptb,
  B.mx_rgbtohsv,
  B.mx_rotate2d,
  B.mx_rotate3d,
  B.mx_safepower,
  B.mx_separate,
  B.mx_smoothstep,
  B.mx_splitlr,
  B.mx_splittb,
  B.mx_srgb_texture_to_lin_rec709,
  B.mx_subtract,
  B.mx_timer,
  B.mx_transform_uv,
  B.mx_unifiednoise2d,
  B.mx_unifiednoise3d,
  B.mx_worley_noise_float,
  B.mx_worley_noise_float_2d,
  B.mx_worley_noise_float_3d,
  B.mx_worley_noise_vec2,
  B.mx_worley_noise_vec3,
  B.mx_worley_noise_vec3_style,
  B.negate,
  B.negateOnBackSide,
  B.neutralToneMapping,
  B.nodeArray,
  B.nodeImmutable);
var KL = B.nodeObject;
(B.nodeObjectIntent, B.nodeObjects, B.nodeProxy, B.nodeProxyConstructor, B.nodeProxyIntent, B.normalFlat);
var qL = B.normalGeometry,
  JL = B.normalLocal;
(B.normalMap, B.normalView, B.normalViewGeometry);
var YL = B.normalWorld;
B.normalWorldGeometry;
var XL = B.normalize;
(B.not,
  B.notEqual,
  B.numWorkgroups,
  B.objectDirection,
  B.objectGroup,
  B.objectPosition,
  B.objectRadius,
  B.objectScale,
  B.objectViewPosition,
  B.objectWorldMatrix,
  B.oneMinus,
  B.or,
  B.orthographicDepthToViewZ,
  B.oscSawtooth,
  B.oscSine,
  B.oscSquare,
  B.oscTriangle,
  B.output,
  B.outputStruct,
  B.overloadingFn,
  B.overrideNode,
  B.overrideNodes,
  B.pack4xI8,
  B.pack4xI8Clamp,
  B.pack4xU8,
  B.pack4xU8Clamp,
  B.packHalf2x16,
  B.packNormalToRGB,
  B.packSnorm2x16,
  B.packSnorm4x8,
  B.packUnorm2x16,
  B.packUnorm4x8,
  B.parabola,
  B.parallaxDirection,
  B.parallaxUV,
  B.parameter,
  B.pass,
  B.passTexture,
  B.pcurve);
var ZL = B.perspectiveDepthToViewZ;
(B.pmremTexture, B.pointShadow, B.pointUV, B.pointWidth);
var QL = B.positionGeometry,
  $L = B.positionLocal;
B.positionPrevious;
var eR = B.positionView;
B.positionViewDirection;
var tR = B.positionWorld;
(B.positionWorldDirection, B.posterize);
var nR = B.pow;
(B.pow2,
  B.pow3,
  B.pow4,
  B.premultiplyAlpha,
  B.property,
  B.quadBroadcast,
  B.quadSwapDiagonal,
  B.quadSwapX,
  B.quadSwapY,
  B.radians,
  B.rand,
  B.range,
  B.rangeFogFactor,
  B.reciprocal,
  B.reference,
  B.referenceBuffer);
var rR = B.reflect;
(B.reflectVector, B.reflectView, B.reflector);
var iR = B.refract;
(B.refractVector, B.refractView, B.reinhardToneMapping, B.remap, B.remapClamp, B.renderGroup);
var aR = B.renderOutput;
(B.rendererReference, B.replaceDefaultUV, B.retroreflectivity, B.rotate, B.rotateUV, B.roughness);
var oR = B.round;
(B.rtt, B.sRGBTransferEOTF, B.sRGBTransferOETF, B.sample, B.sampler, B.samplerComparison);
var sR = B.saturate;
B.saturation;
var cR = B.screenCoordinate;
B.screenDPR;
var lR = B.screenSize,
  uR = B.screenUV,
  K = B.select;
(B.setCurrentStack,
  B.setName,
  B.shaderStages,
  B.shadow,
  B.shadowPositionWorld,
  B.shapeCircle,
  B.sharedUniformGroup,
  B.sheen,
  B.sheenRoughness,
  B.shiftLeft,
  B.shiftRight,
  B.shininess);
var dR = B.sign,
  fR = B.sin;
(B.sinc, B.sinh, B.skinning);
var q = B.smoothstep;
(B.smoothstepElement,
  B.specularColor,
  B.specularColorBlended,
  B.specularF90,
  B.spherizeUV,
  B.split,
  B.spritesheetUV);
var pR = B.sqrt;
B.stack;
var mR = B.step;
B.stepElement;
var hR = B.storage;
(B.storageBarrier, B.storageElement);
var gR = B.storageTexture;
(B.storageTexture3D,
  B.struct,
  B.sub,
  B.subBuild,
  B.subgroupAdd,
  B.subgroupAll,
  B.subgroupAnd,
  B.subgroupAny,
  B.subgroupBallot,
  B.subgroupBroadcast,
  B.subgroupBroadcastFirst,
  B.subgroupElect,
  B.subgroupExclusiveAdd,
  B.subgroupExclusiveMul,
  B.subgroupInclusiveAdd,
  B.subgroupInclusiveMul,
  B.subgroupIndex,
  B.subgroupMax,
  B.subgroupMin,
  B.subgroupMul,
  B.subgroupOr,
  B.subgroupShuffle,
  B.subgroupShuffleDown,
  B.subgroupShuffleUp,
  B.subgroupShuffleXor,
  B.subgroupSize,
  B.subgroupXor,
  B.tan,
  B.tangentGeometry,
  B.tangentLocal,
  B.tangentView,
  B.tangentViewFrame);
var _R = B.tangentWorld,
  vR = B.tanh,
  yR = B.texture,
  bR = B.texture3D;
(B.texture3DLevel,
  B.texture3DLoad,
  B.textureBarrier,
  B.textureBicubic,
  B.textureBicubicLevel,
  B.textureLevel,
  B.textureLoad,
  B.textureSize);
var xR = B.textureStore;
(B.thickness,
  B.time,
  B.toneMapping,
  B.toneMappingExposure,
  B.toonOutlinePass,
  B.transformDirection,
  B.transformNormal,
  B.transformNormalByInverseViewMatrix,
  B.transformNormalByViewMatrix,
  B.transformNormalToView,
  B.transformedClearcoatNormalView,
  B.transformedNormalView,
  B.transformedNormalWorld,
  B.transmission,
  B.transpose,
  B.triNoise3D,
  B.triplanarTexture,
  B.triplanarTextures,
  B.trunc);
var J = B.uint;
B.uintBitsToFloat;
var Y = B.uniform,
  SR = B.uniformArray;
(B.uniformCubeTexture,
  B.uniformFlow,
  B.uniformGroup,
  B.uniformTexture,
  B.unpack4xI8,
  B.unpack4xU8,
  B.unpackHalf2x16,
  B.unpackNormal,
  B.unpackRGBToNormal,
  B.unpackSnorm2x16,
  B.unpackSnorm4x8,
  B.unpackUnorm2x16);
var CR = B.unpackUnorm4x8;
(B.unpremultiplyAlpha, B.userData);
var wR = B.uv,
  TR = B.uvec2;
B.uvec3;
var ER = B.uvec4,
  DR = B.varying;
B.varyingProperty;
var X = B.vec2,
  Z = B.vec3,
  Q = B.vec4;
(B.vectorComponents, B.velocity, B.vertexColor);
var OR = B.vertexIndex,
  kR = B.vertexStage;
(B.vibrance,
  B.viewZToLogarithmicDepth,
  B.viewZToOrthographicDepth,
  B.viewZToPerspectiveDepth,
  B.viewZToReversedOrthographicDepth,
  B.viewZToReversedPerspectiveDepth,
  B.viewport,
  B.viewportCoordinate,
  B.viewportDepthTexture,
  B.viewportLinearDepth,
  B.viewportMipTexture,
  B.viewportOpaqueMipTexture,
  B.viewportSafeUV,
  B.viewportSharedTexture,
  B.viewportSize,
  B.viewportTexture,
  B.viewportUV,
  B.vogelDiskSample,
  B.wgsl,
  B.wgslFn);
var AR = B.workgroupArray,
  jR = B.workgroupBarrier,
  MR = B.workgroupId;
(B.workingToColorSpace, B.xor);
var NR = {
    L: 64,
    seaLevel: 0,
    baseBottom: -11,
    terrainSegments: 512,
    terraSmoothPasses: 2,
    terraMaskBlur: { grass: 0.3, rock: 0.08 },
    boulderMaxArea: 60,
  },
  PR = { N: 256, dMax: 12 },
  FR = { N: 256, sponge: 14 },
  IR = { N: 512 },
  LR = { N: 512, flowN: 256, localN: 256, localCell: 0.025 },
  RR = { M: 128, frames: 64, loop: 8, patch: 9 },
  zR = { pixelRatio: 1.5, maxMP: { mobile: 1, desktop: 3 } },
  $ = {
    period: 10,
    direction: -12,
    oceanCf: 0.019,
    oceanBreakThresh: 0.155,
    waveHeight: 0.39,
    timeScale: 1.11,
    simWorld: 12.8,
    simHz: 140,
    maxSubsteps: 4,
    simDrag: 0.25,
    simNu: 0.025,
    vorticity: 4.6,
    wakeSwirl: 0.85,
    wallFriction: 0.38,
    rippleDepth: 0.55,
    injectGain: 0.6,
    gEff: 9.81,
    foamPattern: `porous_surf`,
    localFoam: !0,
    foamTau: 5.9,
    foamBreak: 3.6,
    foamImpact: 1,
    foamRock: 0.94,
    foamStir: 0.12,
    flowPeriod: 8.5,
    sprayWave: 0.12,
    sprayCharacter: 0.05,
    mistOpacity: 0.05,
    sprayRock: 0.9,
    splashCrown: 1,
    foamScale: 5.4,
    foamMesoScale: 1.3,
    foamMacroWeight: 0.37,
    foamBubbles: 0.76,
    stochastic: !0,
    dryTau: 10.5,
    sandFoamTau: 2.4,
    sedAmount: 1,
    sedSettle: 10,
    sedDensity: 0.75,
    sedColor: `#7d6f54`,
    whiteAmount: 1,
    whiteTau: 0.65,
    whiteDensity: 3.6,
    whiteDepth: 0.15,
    whiteColor: `#c8ebe6`,
    foamColor: `#ffffff`,
    foamOpacity: 0.9,
    foamOldOpacity: 0.43,
    foamRoll: 1.08,
    foamNormal: 0.7,
    foamSpecular: 1.6,
    foamSparkle: 1.73,
    contactFoam: 1.88,
    meniscus: 1.55,
    charRipples: 0.82,
    wakeK: 1,
    pruaK: 0.5,
    dropSize: 0.2,
    dropColor: `#ffffff`,
    sprayVelocity: 0.34,
    terrainFarStart: 22,
    terrainFarEnd: 40,
    terrainMeshError: 0.01,
    terrainMeshMaskError: 0.05,
    terrainMeshShapeError: 0.2,
    terrainMeshNormalError: 0.1,
    polyhavenRes: `1k`,
    sandPoly: ``,
    grassPoly: ``,
    rockPoly: ``,
    hdriPoly: ``,
    hdriRes: `1k`,
    tileBreak: !0,
    sandSet: `aerial_beach_01`,
    sandRes: `1k`,
    grassSet: `aerial_grass_rock`,
    grassRes: `1k`,
    rockSet: `seaside_rock`,
    rockRes: `1k`,
    normalRes: `1k`,
    lumaAlbedo: !0,
    terraRes: `1k`,
    sandTile: 8,
    grassTile: 8.55,
    rockTile: 3.7,
    sandNormal: 0.6,
    grassNormal: 1.8,
    rockNormal: 2.05,
    wetSandSet: `damp_beach_sand_02`,
    wetSand: 1,
    wetSandTile: 4,
    wetSandNormal: 0.65,
    wetSandMatch: 1,
    boulderSet: `rock_01`,
    boulderRock: 1,
    boulderTile: 2.7,
    boulderNormal: 2.15,
    boulderMatch: 0.42,
    macroVariation: 2.24,
    wetSmooth: 0.82,
    swashFlatStart: -2,
    swashFlatFull: -0.45,
    swashRoughStart: 0.05,
    swashRoughFull: 0.1,
    glint: 1.5,
    glintDensity: 0.35,
    puddles: 1.48,
    pebbles: 0.39,
    pebbleTile: 0.96,
    pebbleBandLow: 0.01,
    pebbleBandHigh: 1.35,
    sandMicro: 0.95,
    sedThin: 0.07,
    sedOutcrop: 0,
    rockTopClear: 0.41,
    rockLedgeSand: 0.93,
    rockTideBand: 0.15,
    rockTideDark: 0.21,
    curvWet: 1.9,
    curvCrest: 0.98,
    blendSoft: 0.1,
    grassFringe: 1.09,
    grassSparse: 1,
    trail: !0,
    trailTau: 24,
    trailWetTau: 0.25,
    printThin: 0.3,
    grass: !0,
    grassDensity: 0.6,
    grassNear: 9,
    grassKeep: 0.35,
    grassFadeBand: 0.2,
    grassCanopy: 1.1,
    grassFlow: 0.91,
    wrack: !0,
    sectionDarkFloor: 0.09,
    sectionDarkRate: 0.33,
    sectionSandMin: 0.1,
    sectionStrata: 1,
    plinthColor: `#411f17`,
    grassHeight: 1.54,
    grassWind: 1.96,
    grassWaveCoherence: 0,
    grassGustSheen: 0.69,
    grassGroundGust: 1,
    grassMinPixels: 0.85,
    grassFarFade: 18,
    grassTuftFrom: 14,
    grassTuftSpread: 0.6,
    grassThinContrast: 1,
    grassFarEnd: 0,
    grassEdgeShort: 0.55,
    grassTuftGap: 0.57,
    grassTuftSize: 0.86,
    grassTuftBoost: 1,
    grassSoilSand: 0.34,
    grassTuftColor: 0.36,
    grassTuftWind: 0.55,
    grassSpikes: 0.025,
    grassTrail: 1,
    grassDuckGap: 0.2,
    grassDuckPush: 1.6,
    grassArch: 0.35,
    grassPalette: 0.78,
    grassPaletteChroma: 1.3,
    fishCount: 297,
    fishSize: 0.8,
    fishSpeed: 1,
    fishFear: 1,
    fishRipples: 1,
    fishShadow: 0.7,
    aa: `TAA`,
    taaHistory: 0.9,
    taaClip: 1.25,
    taaSharpen: 0.25,
    taaSparkle: 1.6,
    taaWater: 0.25,
    taaWaterMotion: !0,
    taaFish: 0.7,
    taaDrops: 1,
    hdrDither: !0,
    dofAperture: 0.065,
    dofMaxBlur: 25,
    dofAntiFlicker: 1,
    dofAutoFocus: !0,
    dofFocus: 16.5,
    dofFocusOffset: 0,
    dofFocusRange: 1.45,
    dofNearRamp: !0,
    dofNearFrom: 1.5,
    dofNearFull: 3,
    apertureBlades: 6,
    apertureRotation: 11,
    apertureRoundness: 0.06,
    bloomStrength: 0.4,
    bloomScatter: 0.51,
    bloomThreshold: 1.45,
    lut: `MagicHour`,
    lutStrength: 0.4,
    bloomGlints: 1.35,
    bloomGlintThreshold: 3.45,
    bloomGlintSize: 1.7,
    bloomGlintStar: 0.79,
    bloomKnee: 0.42,
    bloomClamp: 256,
    bloomTint: `#ffffff`,
    bloomSaturation: 1,
    bloomGlintHalo: 0.95,
    bloomGlintSoftness: 1,
    bloomGlintClamp: 1024,
    bloomGlintTint: `#ffffff`,
    bloomGlintSaturation: 1.19,
    bloomGlintArms: 4,
    bloomGlintAngle: 23,
    bloomGlintLength: 0.95,
    bloomMethod: `fft`,
    bloomFFTSize: 256,
    bloomFFTReach: 0.5,
    bloomStar: 0.8,
    bloomStarLength: 0.73,
    bloomStarWidth: 1.2,
    bloomStarChroma: 0.56,
    flareStrength: 0.08,
    flareThreshold: 3.5,
    flareGhosts: 5,
    flareGhostSize: 0.16,
    flareChroma: 0.39,
    flareHalo: 1.51,
    flareHaloRadius: 0.47,
    bloomFFTAntiFlicker: 0.08,
    temperature: 0.46,
    tint: 0.05,
    saturation: 1,
    contrast: 1.02,
    vignette: 1.03,
    grain: 0.012,
    outputDither: !0,
    autoExposure: !0,
    aeKey: 0.3,
    aeStrength: 0.5,
    aeMin: -2,
    aeMax: 2,
    aeSpeed: 1.5,
    contactShadows: 1,
    contactLength: 0.4,
    contactThickness: 0.1,
    aoStrength: 1,
    aoRadius: 0.6,
    heatHaze: 0,
    fogDensity: 0,
    fogHeight: 30,
    fogSunGlow: 0.22,
    fogLowSun: 0.3,
    toneMapping: `AgX`,
    godRays: 0.54,
    godRaysContrast: 4.1,
    godRaysSmooth: 0.5,
    godRaysSoft: 0.8,
    windSpeed: 2.5,
    windDirection: 65,
    windGustiness: 0.68,
    windDrift: 0.03,
    windRipples: 0.9,
    insects: !0,
    midgeCount: 640,
    flyCount: 48,
    insectSize: 1,
    swarmSize: 1,
    insectSpeed: 1,
    insectMinPixels: 1.5,
    insectBacklight: 1.5,
    insectFear: 1,
    duckSwarm: !0,
    taaInsects: 0.6,
    absorption: [0.27, 0.14, 0.33],
    scatter: `#2d584f`,
    refraction: 0.035,
    sideBlur: 0.93,
    sideClarity: 0.48,
    depthBlur: 0.068,
    depthBlurStart: 1,
    ssr: !0,
    ssrDistance: 16,
    ssrSteps: 20,
    reflectionStrength: 1.1,
    ssrMinFresnel: 0.02,
    crestGlow: 0.4,
    boreBoil: 0.8,
    causticStrength: 1.15,
    causticDepthFade: 20,
    causticDispersion: 1.54,
    causticDepthBlur: 1.3,
    detailStrength: 1.2,
    fresnelF0: 0.02,
    roughness: 0.045,
    glitter: 1.35,
    sunElevation: 6.15234375,
    sunAzimuth: 98,
    cloudStrength: 0.21,
    cloudCoverage: 0.24,
    cloudSoftness: 0.12,
    cloudScale: 22,
    sunIntensity: 2.45,
    ambient: 1.08,
    exposure: 0.97,
    shadowSoftness: 0.55,
    skyBackground: !0,
    bgTop: `#ac9289`,
    bgBottom: `#553b3a`,
    bgVignette: 0.72,
    duckScale: 1,
    speed: 0.78,
    swimSpeed: 1.13,
    swimStride: 0.4,
    duckFloat: 0.37,
    duckTilt: 1,
    runBoost: 384,
    duckAccel: 0,
    duckWingShare: 10,
    duckWingMax: 3,
    duckWingSlope: 14,
    swimSprint: 1.6,
    duckDrift: 0.5,
    duckFlyHeight: 1.55,
    duckFlyDistance: 4,
    duckFlyGravity: 0.35,
    duckWingBalance: 0.45,
    duckWingTilt: 0.18,
    duckGlideHeight: 0.6,
    duckMaxSlope: 35,
    duckStepUp: 1.5,
    duckFootIK: !0,
    duckStartle: 2,
    duckLook: 1,
    duckLookRange: 3.5,
    goggles: `auto`,
    gogglesLevel: -0.15,
    gogglesFrame: `#281932`,
    gogglesLens: `#aa4779`,
    gogglesRough: 0.44,
    gogglesStrap: 0.66,
    gogglesSky: 0.73,
    gogglesRim: 0.4,
    gogglesMirror: 0.16,
    gogglesLensBlur: 2,
    gogglesGlint: 1.61,
    gogglesLensRough: 0.2,
    swimCap: !0,
    capColor: `#ffb300`,
    capRough: 0.24,
    audio: !0,
    audioVolume: 0.8,
    quackJoke: 0.25,
    duckSounds: 1,
    sea: !0,
    seaVolume: 0.3,
    seaSound: `sea_small_waves_2`,
    music: !0,
    musicVolume: 0.35,
    sound: !0,
    volume: 1,
    crabCount: 14,
    crabFear: 2.2,
    crabSpeed: 1,
    gulls: 4,
    gullHeight: 11,
    clouds: !0,
    cloudsCount: 5,
    cloudsHeight: 24,
    cloudsSize: 5,
    cloudsSpeed: 0.5,
    cloudsFade: 6,
    cloudsLook: `auto`,
    cloudsDensity: 0.36,
    duckShake: !0,
    sandBlow: 1.04,
    duckPrintDepth: 0.004,
    duckBrightness: 1.19,
    duckSaturation: 1,
    duckNormal: 3,
    duckNormalFlipY: !1,
    duckSpecular: 1.62,
    duckWrap: 0.25,
    duckSheen: 0.73,
    duckHeadIridescence: 1.32,
    duckWingIridescence: 1,
    duckAmbient: 0.7,
    duckShadowBlend: 0.085,
    followCharacter: !0,
    cameraMinDistance: 3,
    quality: `high`,
    view: `final`,
  },
  BR = {
    final: 0,
    height: 1,
    foam: 2,
    sim: 3,
    depth: 5,
    breaking: 7,
    normals: 8,
    reflections: 9,
    refraction: 10,
    velocity: 11,
    vorticity: 12,
    currents: 13,
    flowUV: 14,
    caustics: 15,
    sideBlur: 16,
    bloom: 17,
    contact: 18,
    grassLevels: 19,
    grassTufts: 29,
    roughness: 20,
    sediment: 21,
    swash: 22,
    whitewater: 23,
    wake: 25,
    boreBoil: 26,
    foamAge: 27,
    refractionShift: 28,
  };
function VR(e) {
  let t = e.N,
    n = e.heights,
    r = new Float32Array(t * t);
  for (let i = 0; i < NR.terraSmoothPasses; i++)
    for (let i = 0; i < 2; i++) {
      for (let e = 0; e < t; e++)
        for (let a = 0; a < t; a++) {
          let o = e * t + a;
          i === 0
            ? (r[o] = (n[e * t + Math.max(a - 1, 0)] + 2 * n[o] + n[e * t + Math.min(a + 1, t - 1)]) * 0.25)
            : (r[o] = (n[Math.max(e - 1, 0) * t + a] + 2 * n[o] + n[Math.min(e + 1, t - 1) * t + a]) * 0.25);
        }
      [n, r] = [r, n === e.heights ? new Float32Array(t * t) : n];
    }
  e.heights = n;
  for (let [n, r] of [
    [1, NR.terraMaskBlur.grass],
    [2, NR.terraMaskBlur.rock],
  ])
    HR(e.layers, t, n, r / (NR.L / (t - 1)));
}
function HR(e, t, n, r) {
  let i = Math.max(1, Math.round((Math.sqrt(4 * r * r + 1) - 1) / 2)),
    a = new Float32Array(t * t),
    o = new Float32Array(t * t);
  for (let r = 0; r < t * t; r++) a[r] = e[r * 4 + n];
  let s = 1 / (2 * i + 1),
    c = (e, n, r, a) => {
      let o = 0;
      for (let n = -i; n <= i; n++) o += e[r + Math.min(Math.max(n, 0), t - 1) * a];
      for (let c = 0; c < t; c++) {
        n[r + c * a] = o * s;
        let l = c + i + 1,
          u = c - i;
        o += e[r + (l < t ? l : t - 1) * a] - e[r + (u > 0 ? u : 0) * a];
      }
    };
  for (let e = 0; e < 3; e++) {
    for (let e = 0; e < t; e++) c(a, o, e * t, 1);
    for (let e = 0; e < t; e++) c(o, a, e, t);
  }
  for (let r = 0; r < t * t; r++) e[r * 4 + n] = Math.round(a[r]);
}
function UR(e, t, n, r, i = 1, a = 0) {
  let o = NR.L,
    s = Math.min(Math.max((n / o + 0.5) * (t - 1), 0), t - 1.0001),
    c = Math.min(Math.max((r / o + 0.5) * (t - 1), 0), t - 1.0001),
    l = Math.floor(s),
    u = Math.floor(c),
    d = s - l,
    f = c - u,
    p = e[(u * t + l) * i + a],
    m = e[(u * t + l + 1) * i + a],
    h = e[((u + 1) * t + l) * i + a],
    g = e[((u + 1) * t + l + 1) * i + a];
  return (p + (m - p) * d) * (1 - f) + (h + (g - h) * d) * f;
}
function WR(e, t, n) {
  let r = Math.imul(e, 374761393) + Math.imul(t, 668265263) + Math.imul(n, 2246822519);
  return ((r = Math.imul(r ^ (r >>> 13), 1274126177)), (r ^= r >>> 16), (r >>> 0) / 4294967295);
}
function GR(e, t, n) {
  let r = Math.floor(e),
    i = Math.floor(t),
    a = e - r,
    o = t - i,
    s = a * a * a * (a * (a * 6 - 15) + 10),
    c = o * o * o * (o * (o * 6 - 15) + 10),
    l = WR(r, i, n),
    u = WR(r + 1, i, n),
    d = WR(r, i + 1, n),
    f = WR(r + 1, i + 1, n);
  return l + (u - l) * s + (d + (f - d) * s - (l + (u - l) * s)) * c;
}
function KR(e, t, n, r = 1) {
  let i = 0,
    a = 0.5,
    o = 1;
  for (let s = 0; s < n; s++) ((i += (GR(e * o, t * o, r + s * 17) * 2 - 1) * a), (o *= 2.03), (a *= 0.5));
  return i;
}
var qR = null;
function JR(e) {
  ((qR = e), VR(e));
}
function YR(e, t) {
  return UR(qR.heights, qR.N, e, t);
}
function XR(e, t) {
  return UR(qR.layers, qR.N, e, t, 4, 2) / 255;
}
function ZR(e, t) {
  return { grass: UR(qR.layers, qR.N, e, t, 4, 1) / 255, ao: UR(qR.layers, qR.N, e, t, 4, 3) / 255 };
}
function QR(e, t) {
  return UR(qR.sediment, qR.N, e, t);
}
function $R(e, t) {
  return { flow: UR(qR.layers1, qR.N, e, t, 4, 0) / 255, curvature: UR(qR.layers1, qR.N, e, t, 4, 3) / 255 };
}
var ez = (e) => {
    let t = Math.min(Math.max(e, 0), 1);
    return t * t * (3 - 2 * t);
  },
  tz = (e, t) => 1 - ez(Math.min(e, 1) / Math.max(t, 0.001));
function nz(e, t, n) {
  let r = new Int32Array(t * t).fill(-1),
    i = [],
    a = [];
  for (let o = 0; o < t * t; o++) {
    if (e[o] < 0.5 || r[o] >= 0) continue;
    let s = i.length,
      c = 0;
    for (r[o] = s, a.push(o); a.length;) {
      let n = a.pop(),
        i = n % t,
        o = (n - i) / t;
      c++;
      for (let n = -1; n <= 1; n++)
        for (let c = -1; c <= 1; c++) {
          let l = i + c,
            u = o + n;
          if (l < 0 || u < 0 || l >= t || u >= t) continue;
          let d = u * t + l;
          e[d] >= 0.5 && r[d] < 0 && ((r[d] = s), a.push(d));
        }
    }
    i.push(c * n * n < NR.boulderMaxArea);
  }
  let o = new Float32Array(t * t);
  for (let e = 0; e < t * t; e++) o[e] = r[e] >= 0 && i[r[e]] ? 1 : 0;
  let s = (e) => {
    let n = new Float32Array(t * t);
    for (let r = 0; r < t; r++)
      for (let i = 0; i < t; i++) {
        let a = 0,
          s = 0;
        for (let n = -1; n <= 1; n++)
          for (let c = -1; c <= 1; c++) {
            let l = i + c,
              u = r + n;
            l < 0 || u < 0 || l >= t || u >= t || ((a = e(a, o[u * t + l])), s++);
          }
        n[r * t + i] = e === Math.max ? a : a / s;
      }
    o = n;
  };
  (s(Math.max), s(Math.max), s((e, t) => e + t), s((e, t) => e + t));
  let c = new Uint8Array(t * t);
  for (let e = 0; e < t * t; e++) c[e] = Math.round(o[e] * 255);
  return c;
}
function rz() {
  let e = NR.terrainSegments,
    t = NR.L,
    n = e + 1,
    r = new Float32Array(n * n),
    i = new Float32Array(n * n * 3),
    a = new Float32Array(n * n),
    o = new Uint8Array(n * n * 4),
    s = new Uint8Array(n * n * 4),
    c = new N(),
    l = 0,
    u = 0,
    d = 0,
    f = qR.N,
    p = (e, n) => {
      let r = Math.min(Math.max((e / t + 0.5) * (f - 1), 0), f - 1.0001),
        i = Math.min(Math.max((n / t + 0.5) * (f - 1), 0), f - 1.0001),
        a = Math.floor(r),
        o = Math.floor(i);
      ((l = o * f + a), (u = r - a), (d = i - o));
    },
    m = (e, t, n) => {
      let r = e[l * t + n],
        i = e[(l + 1) * t + n],
        a = e[(l + f) * t + n],
        o = e[(l + f + 1) * t + n];
      return (r + (i - r) * u) * (1 - d) + (a + (o - a) * u) * d;
    },
    h = n + 2,
    g = t / e,
    _ = new Float32Array(h * h);
  for (let e = 0; e < h; e++)
    for (let n = 0; n < h; n++) _[e * h + n] = YR(-t / 2 + (n - 1) * g, -t / 2 + (e - 1) * g);
  for (let e = 0; e < n; e++)
    for (let l = 0; l < n; l++) {
      let u = -t / 2 + l * g,
        d = -t / 2 + e * g,
        f = (e * n + l) * 3,
        v = (e + 1) * h + (l + 1);
      ((r[e * n + l] = _[v]),
        c.set(_[v - 1] - _[v + 1], 2 * g, _[v - h] - _[v + h]).normalize(),
        (i[f] = c.x),
        (i[f + 1] = c.y),
        (i[f + 2] = c.z));
      let y = 0,
        b = 0,
        x = 0,
        S = 0,
        C = 0,
        w = 0;
      for (let e = -1; e <= 1; e++)
        for (let t = -1; t <= 1; t++)
          (p(u + (t * g) / 3, d + (e * g) / 3),
            (y += m(qR.layers, 4, 2)),
            (b += m(qR.layers, 4, 1)),
            (x += m(qR.layers, 4, 3)),
            (S += Math.min(m(qR.sediment, 1, 0), 1)),
            p(u + (t * g) / 2, d + (e * g) / 2),
            (C += m(qR.layers1, 4, 0)),
            (w += m(qR.layers1, 4, 3)));
      ((a[e * n + l] = y / 9 / 255),
        (o[(e * n + l) * 4] = Math.round(b / 9)),
        (o[(e * n + l) * 4 + 1] = Math.round(x / 9)),
        (o[(e * n + l) * 4 + 3] = Math.round((S / 9 / 1) * 255)),
        (s[(e * n + l) * 4] = Math.round(C / 9)),
        (s[(e * n + l) * 4 + 1] = Math.round(w / 9)));
    }
  for (let e = 0; e < n * n; e++) o[e * 4 + 2] = Math.round(Math.min(Math.max(a[e], 0), 1) * 255);
  let v = nz(a, n, t / e);
  for (let e = 0; e < n * n; e++) s[e * 4 + 2] = v[e];
  let y = new pi();
  return (
    (y.userData = { heights: r, normals: i, rock: a, mask: o, shape: s, V: n, step: g }),
    iz(y),
    y.computeBoundingSphere(),
    y
  );
}
function iz(e) {
  let { V: t, heights: n, normals: r, mask: i, shape: a } = e.userData,
    o = t - 1;
  if (o & (o - 1)) throw Error(`RTIN: griglia ${t}² non è (2^k + 1)²`);
  let s = o * o * 2 - 2,
    c = s - o * o,
    l = new Uint16Array(s * 4);
  for (let e = 0; e < s; e++) {
    let t = e + 2,
      n = 0,
      r = 0,
      i = 0,
      a = 0,
      s = 0,
      c = 0;
    for (t & 1 ? (i = a = s = o) : (n = r = c = o); (t >>= 1) > 1;) {
      let e = (n + i) >> 1,
        o = (r + a) >> 1;
      (t & 1 ? ((i = n), (a = r), (n = s), (r = c)) : ((n = i), (r = a), (i = s), (a = c)), (s = e), (c = o));
    }
    let u = e * 4;
    ((l[u] = n), (l[u + 1] = r), (l[u + 2] = i), (l[u + 3] = a));
  }
  let u = new Float32Array(t * t);
  for (let e = 0; e <= o; e++) u[e] = u[o * t + e] = u[e * t] = u[e * t + o] = 1 / 0;
  let d = 1 / Math.max($.terrainMeshError, 1e-4),
    f = 1 / Math.max($.terrainMeshMaskError, 0.001) / 255,
    p = 1 / Math.max($.terrainMeshNormalError, 0.001),
    m = 1 / Math.max($.terrainMeshShapeError, 0.001) / 255;
  for (let e = s - 1; e >= 0; e--) {
    let o = e * 4,
      s = l[o],
      h = l[o + 1],
      g = l[o + 2],
      _ = l[o + 3],
      v = (s + g) >> 1,
      y = (h + _) >> 1,
      b = h * t + s,
      x = _ * t + g,
      S = y * t + v,
      C = Math.abs((n[b] + n[x]) * 0.5 - n[S]) * d;
    C = Math.max(C, Math.abs((i[b * 4] + i[x * 4]) * 0.5 - i[S * 4]) * f * 2.5);
    for (let e = 1; e < 4; e++)
      C = Math.max(C, Math.abs((i[b * 4 + e] + i[x * 4 + e]) * 0.5 - i[S * 4 + e]) * f);
    for (let e = 0; e < 2; e++)
      C = Math.max(C, Math.abs((a[b * 4 + e] + a[x * 4 + e]) * 0.5 - a[S * 4 + e]) * m);
    for (let e = 0; e < 3; e++)
      C = Math.max(C, Math.abs((r[b * 3 + e] + r[x * 3 + e]) * 0.5 - r[S * 3 + e]) * p);
    if ((C > u[S] && (u[S] = C), e < c)) {
      let e = v + y - h,
        n = y + s - v,
        r = ((h + n) >> 1) * t + ((s + e) >> 1),
        i = ((_ + n) >> 1) * t + ((g + e) >> 1);
      u[S] = Math.max(u[S], u[r], u[i]);
    }
  }
  let h = new Uint32Array(o * o * 6),
    g = 0,
    _ = (e, n, r) => {
      let i = e % t,
        a = (e / t) | 0,
        o = n % t,
        s = (n / t) | 0,
        c = r % t,
        l = (r / t) | 0,
        u = (o - i) * (l - a) - (s - a) * (c - i);
      ((h[g++] = e), u < 0 ? ((h[g++] = n), (h[g++] = r)) : ((h[g++] = r), (h[g++] = n)));
    },
    v = (e, n, r, i, a, o) => {
      let s = (e + r) >> 1,
        c = (n + i) >> 1;
      Math.abs(e - a) + Math.abs(n - o) > 1 && u[c * t + s] > 1
        ? (v(a, o, e, n, s, c), v(r, i, a, o, s, c))
        : _(n * t + e, i * t + r, o * t + a);
    };
  (v(0, 0, o, o, o, 0), v(o, o, 0, 0, 0, o));
  let y = new Int32Array(t * t).fill(-1),
    b = 0;
  for (let e = 0; e < g; e++) {
    let t = h[e];
    (y[t] < 0 && (y[t] = b++), (h[e] = y[t]));
  }
  let x = NR.L,
    S = x / o,
    C = new Float32Array(b * 3),
    w = new Int8Array(b * 3),
    T = new Uint8Array(b * 4),
    E = new Uint8Array(b * 4);
  for (let e = 0; e < t * t; e++) {
    let o = y[e];
    if (!(o < 0)) {
      ((C[o * 3] = -x / 2 + (e % t) * S), (C[o * 3 + 1] = n[e]), (C[o * 3 + 2] = -x / 2 + ((e / t) | 0) * S));
      for (let t = 0; t < 3; t++) w[o * 3 + t] = Math.round(Math.max(-1, Math.min(1, r[e * 3 + t])) * 127);
      for (let t = 0; t < 4; t++) ((T[o * 4 + t] = i[e * 4 + t]), (E[o * 4 + t] = a[e * 4 + t]));
    }
  }
  return (
    e.index && e.dispose(),
    e.setIndex(new Zr(h.slice(0, g), 1)),
    e.setAttribute(`position`, new Zr(C, 3)),
    e.setAttribute(`normal`, new Zr(w, 3, !0)),
    e.setAttribute(`aMask`, new Zr(T, 4, !0)),
    e.setAttribute(`aShape`, new Zr(E, 4, !0)),
    e.setDrawRange(0, g),
    (e.userData.mesh = { triangles: g / 3, vertices: b, gridTriangles: o * o * 2 }),
    e.userData.mesh
  );
}
function az(e = 256) {
  let t = NR.L / 2,
    n = [
      { a: [-t, -t], b: [t, -t], n: [0, -1] },
      { a: [t, -t], b: [t, t], n: [1, 0] },
      { a: [t, t], b: [-t, t], n: [0, 1] },
      { a: [-t, t], b: [-t, -t], n: [-1, 0] },
    ],
    r = [],
    i = [],
    a = [],
    o = [],
    s = [],
    c = [],
    l = 0;
  for (let t of n) {
    for (let n = 0; n <= e; n++) {
      let c = n / e,
        l = t.a[0] + (t.b[0] - t.a[0]) * c,
        u = t.a[1] + (t.b[1] - t.a[1]) * c,
        d = YR(l, u);
      (r.push(l, NR.baseBottom, u, l, d, u),
        i.push(t.n[0], 0, t.n[1], t.n[0], 0, t.n[1]),
        a.push(d, d),
        o.push(0, 1));
      let f = XR(l, u),
        p = ZR(l, u).grass,
        m = QR(l, u);
      s.push(m, f, p, m, f, p);
    }
    let n = t.a[0],
      u = t.a[1],
      d = t.b[0] - n,
      f = -(t.b[1] - u),
      p = d,
      m = f * t.n[0] + p * t.n[1] < 0;
    for (let t = 0; t < e; t++) {
      let e = l + t * 2,
        n = e + 1,
        r = e + 2,
        i = e + 3;
      m ? c.push(e, i, r, e, n, i) : c.push(e, r, i, e, i, n);
    }
    l += (e + 1) * 2;
  }
  let u = new pi();
  return (
    u.setAttribute(`position`, new ti(r, 3)),
    u.setAttribute(`normal`, new ti(i, 3)),
    u.setAttribute(`aTerrainH`, new ti(a, 1)),
    u.setAttribute(`aTop`, new ti(o, 1)),
    u.setAttribute(`aColumn`, new ti(s, 3)),
    u.setIndex(c),
    u.computeBoundingSphere(),
    u
  );
}
function oz() {
  let e = NR.L,
    t = new Float32Array(65536),
    n = new Float32Array(65536),
    r = new Uint8Array(262144);
  for (let i = 0; i < 256; i++)
    for (let a = 0; a < 256; a++) {
      let o = -e / 2 + ((a + 0.5) * e) / 256,
        s = -e / 2 + ((i + 0.5) * e) / 256,
        c = i * 256 + a;
      ((t[c] = Math.min(Math.max(0.5 + 0.7 * KR(o / 1.6, s / 1.6, 3, 71), 0), 1)),
        (n[c] = Math.min(
          Math.max(0.5 + 0.5 * (0.65 * KR(o / 7.6, s / 7.6, 2, 83) + 0.35 * KR(o / 2.9, s / 2.9, 2, 89)), 0),
          1,
        )),
        (r[c * 4] = Math.round(t[c] * 255)),
        (r[c * 4 + 1] = Math.round(n[c] * 255)),
        (r[c * 4 + 3] = 255));
    }
  let i = new ta(r, 256, 256, j, g);
  ((i.magFilter = i.minFilter = f), (i.generateMipmaps = !1), (i.needsUpdate = !0));
  let a = (t, n, r) => {
    let i = Math.min(Math.max((n / e + 0.5) * 256 - 0.5, 0), 254.999),
      a = Math.min(Math.max((r / e + 0.5) * 256 - 0.5, 0), 254.999),
      o = Math.floor(i),
      s = Math.floor(a),
      c = i - o,
      l = a - s,
      u = t[s * 256 + o],
      d = t[s * 256 + o + 1],
      f = t[(s + 1) * 256 + o],
      p = t[(s + 1) * 256 + o + 1];
    return (u + (d - u) * c) * (1 - l) + (f + (p - f) * c) * l;
  };
  return { texture: i, grassEdge: (e, n) => a(t, e, n), macro: (e, t) => a(n, e, t) };
}
var sz = Math.sqrt(3),
  cz = (e, t) => {
    let n = RL(e).add(4e4),
      r = J(n.x)
        .add(J(n.y).mul(J(65537)))
        .mul(J(3))
        .add(J(t));
    return Z(ML(r), ML(r.add(J(1))), ML(r.add(J(2))));
  };
function lz(e) {
  let t = e.mul(2 * sz),
    n = X(t.x.sub(t.y.mul(0.57735027)), t.y.mul(1.15470054)),
    r = EL(n).toVar(),
    i = DL(n).toVar(),
    a = U(1).sub(i.x).sub(i.y),
    o = K(a.lessThan(0), U(1), U(0)).toVar(),
    s = o.mul(2).sub(1);
  return {
    Wv: [a.negate().mul(s), o.sub(i.y.mul(s)), o.sub(i.x.mul(s))],
    Vv: [r.add(X(o, o)), r.add(X(o, o.oneMinus())), r.add(X(o.oneMinus(), o))],
  };
}
function uz(e, t, n, r, i = !1) {
  let a = X(t.x.add(t.y.mul(0.5)), t.y.mul(0.8660254)).div(2 * sz),
    o = (e) => (i ? e.toVar() : e),
    s = o(cz(t, 17).mul(r)),
    c = s.x.sub(0.5).mul(n),
    l = o(vL(c)),
    u = o(fR(c)),
    d = (e) => X(l.mul(e.x).sub(u.mul(e.y)), u.mul(e.x).add(l.mul(e.y)));
  return {
    uvI: K(r.lessThan(0.5), e, d(e.sub(a)).add(a).add(s.yz.mul(7.3))),
    rot: d,
    rotT: (e) => X(l.mul(e.x).add(u.mul(e.y)), u.negate().mul(e.x).add(l.mul(e.y))),
  };
}
var dz = 9.81;
function fz(e, t, n, r) {
  for (let r = 1, i = 0; r < n; r++) {
    let a = n >> 1;
    for (; i & a; a >>= 1) i ^= a;
    if (((i ^= a), r < i)) {
      let n = e[r];
      ((e[r] = e[i]), (e[i] = n), (n = t[r]), (t[r] = t[i]), (t[i] = n));
    }
  }
  for (let i = 2; i <= n; i <<= 1) {
    let a = ((2 * Math.PI) / i) * (r ? 1 : -1),
      o = Math.cos(a),
      s = Math.sin(a);
    for (let r = 0; r < n; r += i) {
      let n = 1,
        a = 0;
      for (let c = 0; c < i / 2; c++) {
        let l = e[r + c],
          u = t[r + c],
          d = e[r + c + i / 2] * n - t[r + c + i / 2] * a,
          f = e[r + c + i / 2] * a + t[r + c + i / 2] * n;
        ((e[r + c] = l + d), (t[r + c] = u + f), (e[r + c + i / 2] = l - d), (t[r + c + i / 2] = u - f));
        let p = n * o - a * s;
        ((a = n * s + a * o), (n = p));
      }
    }
  }
}
function pz(e, t, n) {
  let r = new Float32Array(n),
    i = new Float32Array(n);
  for (let a = 0; a < n; a++) {
    for (let o = 0; o < n; o++) ((r[o] = e[a * n + o]), (i[o] = t[a * n + o]));
    fz(r, i, n, !0);
    for (let o = 0; o < n; o++) ((e[a * n + o] = r[o]), (t[a * n + o] = i[o]));
  }
  for (let a = 0; a < n; a++) {
    for (let o = 0; o < n; o++) ((r[o] = e[o * n + a]), (i[o] = t[o * n + a]));
    fz(r, i, n, !0);
    for (let o = 0; o < n; o++) ((e[o * n + a] = r[o]), (t[o * n + a] = i[o]));
  }
}
function mz(e) {
  return () => {
    ((e |= 0), (e = (e + 1831565813) | 0));
    let t = Math.imul(e ^ (e >>> 15), 1 | e);
    return ((t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t), ((t ^ (t >>> 14)) >>> 0) / 4294967296);
  };
}
function hz(e = 20, t = 5.5) {
  let n = performance.now(),
    { M: r, frames: i, loop: a, patch: o } = RR,
    s = mz(1337),
    c = () => {
      let e = Math.max(s(), 1e-7),
        t = s();
      return Math.sqrt(-2 * Math.log(e)) * Math.cos(2 * Math.PI * t);
    },
    l = (e * Math.PI) / 180,
    u = Math.sin(l),
    d = Math.cos(l),
    f = (t * t) / dz,
    p = (2 * Math.PI) / a,
    m = new Float32Array(r * r),
    h = new Float32Array(r * r),
    g = new Float32Array(r * r),
    _ = new Float32Array(r * r),
    v = new Float32Array(r * r);
  for (let e = 0; e < r; e++)
    for (let t = 0; t < r; t++) {
      let n = e * r + t,
        i = t < r / 2 ? t : t - r,
        a = e < r / 2 ? e : e - r,
        s = (2 * Math.PI * i) / o,
        l = (2 * Math.PI * a) / o,
        y = Math.hypot(s, l);
      if (((g[n] = s), (_[n] = l), y < 1e-6)) continue;
      let b = (s * u + l * d) / y,
        x = (Math.exp(-1 / (y * f * y * f)) / (y * y * y * y)) * Math.abs(b) ** 2;
      ((x *= Math.exp(-y * y * 0.02 * 0.02)), b < 0 && (x *= 0.25));
      let S = Math.sqrt(x / 2);
      ((m[n] = c() * S), (h[n] = c() * S), (v[n] = Math.max(1, Math.round(Math.sqrt(dz * y) / p)) * p));
    }
  let y = new Float32Array(r * r),
    b = new Float32Array(r * r),
    x = new Float32Array(r * r * i * 2),
    S = 0;
  for (let e = 0; e < i; e++) {
    let t = (e / i) * a;
    for (let e = 0; e < r; e++)
      for (let n = 0; n < r; n++) {
        let i = e * r + n,
          a = ((r - e) % r) * r + ((r - n) % r),
          o = Math.cos(v[i] * t),
          s = Math.sin(v[i] * t),
          c = m[i] * o - h[i] * s + m[a] * o - h[a] * s,
          l = m[i] * s + h[i] * o - (m[a] * s + h[a] * o),
          u = g[i],
          d = _[i];
        ((y[i] = -u * l - d * c), (b[i] = u * c - d * l));
      }
    pz(y, b, r);
    for (let t = 0; t < r * r; t++) {
      let n = (e * r * r + t) * 2;
      ((x[n] = y[t]), (x[n + 1] = b[t]), (S = Math.max(S, Math.abs(y[t]), Math.abs(b[t]))));
    }
  }
  let C = [];
  for (let e = 0; e < x.length; e += 97) C.push(Math.abs(x[e]));
  C.sort((e, t) => e - t);
  let w = C[Math.floor(C.length * 0.995)] || S,
    T = new Int8Array(r * r * i * 2);
  for (let e = 0; e < x.length; e++) T[e] = Math.round(Math.max(-1, Math.min(1, x[e] / w)) * 127);
  let E = 0;
  for (let e = 0; e < x.length; e++) E += (x[e] / w) ** 2;
  return ((E = Math.sqrt(E / x.length)), { data: T, rms: E, ms: performance.now() - n });
}
function gz(e, t, n) {
  let r = Math.imul(e, 374761393) + Math.imul(t, 668265263) + Math.imul(n, 2246822519);
  return ((r = Math.imul(r ^ (r >>> 13), 1274126177)), (r ^= r >>> 16), (r >>> 0) / 4294967295);
}
function _z(e, t, n, r) {
  let i = e * n,
    a = t * n,
    o = Math.floor(i),
    s = Math.floor(a),
    c = i - o,
    l = a - s,
    u = c * c * (3 - 2 * c),
    d = l * l * (3 - 2 * l),
    f = (e) => ((e % n) + n) % n,
    p = gz(f(o), f(s), r),
    m = gz(f(o + 1), f(s), r),
    h = gz(f(o), f(s + 1), r),
    g = gz(f(o + 1), f(s + 1), r);
  return p + (m - p) * u + (h - p) * d + (p - m - h + g) * u * d;
}
function vz(e, t, n, r, i) {
  let a = 0,
    o = 0.5,
    s = 0;
  for (let c = 0; c < r; c++) ((a += _z(e, t, n << c, i + c) * o), (s += o), (o *= 0.5));
  return a / s;
}
var yz = (e, t, n) => {
  let r = Math.min(Math.max((n - e) / (t - e), 0), 1);
  return r * r * (3 - 2 * r);
};
function bz() {
  let e = new Uint8Array(65536);
  for (let t = 0; t < 256; t++)
    for (let n = 0; n < 256; n++)
      e[t * 256 + n] = Math.round(vz((n + 0.5) / 256, (t + 0.5) / 256, 8, 4, 3) * 255);
  let t = new ta(e, 256, 256, te, g);
  return (
    (t.wrapS = t.wrapT = o),
    (t.magFilter = f),
    (t.minFilter = m),
    (t.generateMipmaps = !0),
    (t.colorSpace = ``),
    (t.needsUpdate = !0),
    t
  );
}
function xz(e, t, n) {
  let r = (e - 0.5) * 2 * Math.PI,
    i = (t - 0.5) * Math.PI;
  return ((n[0] = Math.cos(i) * Math.cos(r)), (n[1] = Math.sin(i)), (n[2] = Math.cos(i) * Math.sin(r)), n);
}
var Sz = [0.16, 0.36, 0.78],
  Cz = [0.72, 0.82, 0.92],
  wz = [0.22, 0.2, 0.17],
  Tz = [1, 0.93, 0.82];
function Ez(e, t, n) {
  let r = e[1],
    i = Math.max(0, e[0] * t[0] + e[1] * t[1] + e[2] * t[2]),
    a = yz(-0.08, 0.02, r),
    o = (0.55 * i ** 10 + 0.18 * i ** 3) * a,
    s = 30 * Math.exp(-(1 - i) * 2500) * a;
  if (r >= 0) {
    let e = (1 - r) ** 3;
    for (let t = 0; t < 3; t++) n[t] = Sz[t] + (Cz[t] - Sz[t]) * e + Tz[t] * (o + s);
  } else {
    let e = yz(0, 0.25, -r);
    for (let t = 0; t < 3; t++) n[t] = Cz[t] * 0.7 + (wz[t] - Cz[t] * 0.7) * e + Tz[t] * (o + s);
  }
  return n;
}
var Dz = 1024,
  Oz = 512,
  kz = [0.282095, 0.488603, 0.488603, 0.488603, 1.092548, 1.092548, 0.315392, 1.092548, 0.546274],
  Az = [1, 2 / 3, 2 / 3, 2 / 3, 1 / 4, 1 / 4, 1 / 4, 1 / 4, 1 / 4];
function jz(e, t, n, r) {
  r && r.env.image.width !== t && (r = null);
  let i = [0, 0, 0],
    a = [1, 0, 0, 0, 0, 0, 0, 0, 0],
    c = t / 64,
    l = n / 32,
    u = r ? r.sh.fill(0) : new Float32Array(27);
  for (let n = 0; n < 32; n++) {
    let r = ((n + 0.5) / 32 - 0.5) * Math.PI,
      o = ((2 * Math.PI) / 64) * Math.cos(r) * (Math.PI / 32);
    for (let r = 0; r < 64; r++) {
      let s = 0,
        d = 0,
        f = 0;
      for (let i = 0; i < l; i++)
        for (let a = 0; a < c; a++) {
          let o = ((n * l + i) * t + (r * c + a)) * 4;
          ((s += e[o]), (d += e[o + 1]), (f += e[o + 2]));
        }
      let p = o / (c * l);
      xz((r + 0.5) / 64, (n + 0.5) / 32, i);
      let m = i[0],
        h = i[1],
        g = i[2];
      ((a[1] = h),
        (a[2] = g),
        (a[3] = m),
        (a[4] = m * h),
        (a[5] = h * g),
        (a[6] = 3 * g * g - 1),
        (a[7] = m * g),
        (a[8] = m * m - h * h));
      for (let e = 0; e < 9; e++) {
        let t = a[e] * kz[e] * p;
        ((u[e * 3] += s * t), (u[e * 3 + 1] += d * t), (u[e * 3 + 2] += f * t));
      }
    }
  }
  for (let e = 0; e < 9; e++) for (let t = 0; t < 3; t++) u[e * 3 + t] *= kz[e] * Az[e];
  let d = (e, t = new Uint16Array(e.length)) => {
    for (let n = 0; n < e.length; n++) t[n] = qr.toHalfFloat(e[n]);
    return t;
  };
  if (r) return (d(e, r.env.image.data), (r.env.needsUpdate = !0), r);
  let p = new ta(d(e), t, n, j, C);
  return (
    (p.wrapS = o),
    (p.wrapT = s),
    (p.magFilter = f),
    (p.minFilter = m),
    (p.generateMipmaps = !0),
    (p.colorSpace = ``),
    (p.needsUpdate = !0),
    { env: p, sh: u }
  );
}
function Mz(e, t = null) {
  let n = Dz,
    r = Oz,
    i = new Float32Array(n * r * 4),
    a = [0, 0, 0],
    o = [0, 0, 0],
    s = [e.x, e.y, e.z];
  for (let e = 0; e < r; e++)
    for (let t = 0; t < n; t++) {
      (xz((t + 0.5) / n, (e + 0.5) / r, a), Ez(a, s, o));
      let c = (e * n + t) * 4;
      ((i[c] = o[0]), (i[c + 1] = o[1]), (i[c + 2] = o[2]), (i[c + 3] = 1));
    }
  return jz(i, n, r, t);
}
var Nz = (e, t, n) => 0.2126 * e + 0.7152 * t + 0.0722 * n;
function Pz(e, t, n, r = [0, 0, 0]) {
  let { data: i, w: a, h: o } = e,
    s = (((t % 1) + 1) % 1) * a - 0.5,
    c = Math.min(Math.max(n - 0.5, 0), o - 1),
    l = Math.floor(s),
    u = Math.floor(c),
    d = s - l,
    f = c - u,
    p = Math.min(u + 1, o - 1),
    m = ((l % a) + a) % a,
    h = (m + 1) % a;
  for (let e = 0; e < 3; e++) {
    let t = i[(u * a + m) * 4 + e],
      n = i[(u * a + h) * 4 + e],
      o = i[(p * a + m) * 4 + e],
      s = i[(p * a + h) * 4 + e];
    r[e] = (t + (n - t) * d) * (1 - f) + (o + (s - o) * d) * f;
  }
  return r;
}
function Fz(e, t, n, r = null) {
  let i = e.w,
    a = e.w / 2,
    o = (Math.PI / 2 - (n * Math.PI) / 180) / (2 * Math.PI) + 0.5,
    s = t.uSun - o,
    c = new Float32Array(i * a * 4),
    l = [0, 0, 0],
    u = 0,
    d = 0;
  for (let n = 0; n < a; n++) {
    let r = (n + 0.5) / a,
      o = (1 - r) * e.h,
      f = (r - 0.5) * Math.PI;
    for (let r = 0; r < i; r++) {
      Pz(e, (r + 0.5) / i + s, o, l);
      let a = Nz(l[0], l[1], l[2]),
        p = a > t.clampMax ? t.clampMax / a : 1,
        m = (n * i + r) * 4;
      if (((c[m] = l[0] * p), (c[m + 1] = l[1] * p), (c[m + 2] = l[2] * p), (c[m + 3] = 1), f > 0)) {
        let e = Math.cos(f);
        ((u += a * p * e), (d += e));
      }
    }
  }
  let f = 0.8 / Math.max(u / d, 1e-6);
  for (let e = 0; e < c.length; e += 4) ((c[e] *= f), (c[e + 1] *= f), (c[e + 2] *= f));
  return jz(c, i, a, r);
}
var Iz = class extends bs {
    constructor(e) {
      (super(e), (this.type = C));
    }
    parse(e) {
      let t = function (e, t) {
          switch (e) {
            case 1:
              throw Error(`THREE.HDRLoader: Read Error: ` + (t || ``));
            case 2:
              throw Error(`THREE.HDRLoader: Write Error: ` + (t || ``));
            case 3:
              throw Error(`THREE.HDRLoader: Bad File Format: ` + (t || ``));
            default:
            case 4:
              throw Error(`THREE.HDRLoader: Memory Error: ` + (t || ``));
          }
        },
        n = function (e, t, n) {
          t ||= 1024;
          let r = e.pos,
            i = -1,
            a = 0,
            o = ``,
            s = String.fromCharCode.apply(null, new Uint16Array(e.subarray(r, r + 128)));
          for (
            ;
            0 >
              (i = s.indexOf(`
`)) &&
            a < t &&
            r < e.byteLength;
          )
            ((o += s),
              (a += s.length),
              (r += 128),
              (s = String.fromCharCode.apply(null, new Uint16Array(e.subarray(r, r + 128)))));
          return -1 < i && (!1 !== n && (e.pos += a + i + 1), o + s.slice(0, i));
        },
        r = function (e) {
          let r = /^#\?(\S+)/,
            i = /^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,
            a = /^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,
            o = /^\s*FORMAT=(\S+)\s*$/,
            s = /^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,
            c = {
              valid: 0,
              string: ``,
              comments: ``,
              programtype: `RGBE`,
              format: ``,
              gamma: 1,
              exposure: 1,
              width: 0,
              height: 0,
            },
            l,
            u;
          for (
            (e.pos >= e.byteLength || !(l = n(e))) && t(1, `no header found`),
              (u = l.match(r)) || t(3, `bad initial token`),
              c.valid |= 1,
              c.programtype = u[1],
              c.string +=
                l +
                `
`;
            (l = n(e)), !1 !== l;
          ) {
            if (
              ((c.string +=
                l +
                `
`),
              l.charAt(0) === `#`)
            ) {
              c.comments +=
                l +
                `
`;
              continue;
            }
            if (
              ((u = l.match(i)) && (c.gamma = parseFloat(u[1])),
              (u = l.match(a)) && (c.exposure = parseFloat(u[1])),
              (u = l.match(o)) && ((c.valid |= 2), (c.format = u[1])),
              (u = l.match(s)) &&
                ((c.valid |= 4), (c.height = parseInt(u[1], 10)), (c.width = parseInt(u[2], 10))),
              c.valid & 2 && c.valid & 4)
            )
              break;
          }
          return (
            c.valid & 2 || t(3, `missing format specifier`),
            c.valid & 4 || t(3, `missing image size specifier`),
            c
          );
        },
        i = function (e, n, r) {
          let i = n;
          if (i < 8 || i > 32767 || e[0] !== 2 || e[1] !== 2 || e[2] & 128) return new Uint8Array(e);
          i !== ((e[2] << 8) | e[3]) && t(3, `wrong scanline width`);
          let a = new Uint8Array(4 * n * r);
          a.length || t(4, `unable to allocate buffer space`);
          let o = 0,
            s = 0,
            c = 4 * i,
            l = new Uint8Array(4),
            u = new Uint8Array(c),
            d = r;
          for (; d > 0 && s < e.byteLength;) {
            (s + 4 > e.byteLength && t(1),
              (l[0] = e[s++]),
              (l[1] = e[s++]),
              (l[2] = e[s++]),
              (l[3] = e[s++]),
              (l[0] != 2 || l[1] != 2 || ((l[2] << 8) | l[3]) != i) && t(3, `bad rgbe scanline format`));
            let n = 0,
              r;
            for (; n < c && s < e.byteLength;) {
              r = e[s++];
              let i = r > 128;
              if ((i && (r -= 128), (r === 0 || n + r > c) && t(3, `bad scanline data`), i)) {
                let t = e[s++];
                for (let e = 0; e < r; e++) u[n++] = t;
              } else (u.set(e.subarray(s, s + r), n), (n += r), (s += r));
            }
            let f = i;
            for (let e = 0; e < f; e++) {
              let t = 0;
              ((a[o] = u[e + t]),
                (t += i),
                (a[o + 1] = u[e + t]),
                (t += i),
                (a[o + 2] = u[e + t]),
                (t += i),
                (a[o + 3] = u[e + t]),
                (o += 4));
            }
            d--;
          }
          return a;
        },
        a = function (e, t, n, r) {
          let i = 2 ** (e[t + 3] - 128) / 255;
          ((n[r + 0] = e[t + 0] * i), (n[r + 1] = e[t + 1] * i), (n[r + 2] = e[t + 2] * i), (n[r + 3] = 1));
        },
        o = function (e, t, n, r) {
          let i = 2 ** (e[t + 3] - 128) / 255;
          ((n[r + 0] = qr.toHalfFloat(Math.min(e[t + 0] * i, 65504))),
            (n[r + 1] = qr.toHalfFloat(Math.min(e[t + 1] * i, 65504))),
            (n[r + 2] = qr.toHalfFloat(Math.min(e[t + 2] * i, 65504))),
            (n[r + 3] = qr.toHalfFloat(1)));
        },
        s = new Uint8Array(e);
      s.pos = 0;
      let c = r(s),
        l = c.width,
        u = c.height,
        d = i(s.subarray(s.pos), l, u),
        p,
        m,
        h;
      switch (this.type) {
        case S:
          h = d.length / 4;
          let e = new Float32Array(h * 4);
          for (let t = 0; t < h; t++) a(d, t * 4, e, t * 4);
          ((p = e), (m = S));
          break;
        case C:
          h = d.length / 4;
          let t = new Uint16Array(h * 4);
          for (let e = 0; e < h; e++) o(d, e * 4, t, e * 4);
          ((p = t), (m = C));
          break;
        default:
          throw Error(`THREE.HDRLoader: Unsupported type: ` + this.type);
      }
      return {
        width: l,
        height: u,
        data: p,
        header: c.string,
        gamma: c.gamma,
        exposure: c.exposure,
        type: m,
        colorSpace: nt,
        minFilter: f,
        magFilter: f,
        generateMipmaps: !1,
        flipY: !0,
      };
    }
    setDataType(e) {
      return ((this.type = e), this);
    }
  },
  Lz = class {
    constructor(e = 4) {
      ((this.pool = e),
        (this.queue = []),
        (this.workers = []),
        (this.workersResolve = []),
        (this.workerStatus = 0),
        (this.workerCreator = null));
    }
    _initWorker(e) {
      if (!this.workers[e]) {
        let t = this.workerCreator();
        (t.addEventListener(`message`, this._onMessage.bind(this, e)), (this.workers[e] = t));
      }
    }
    _getIdleWorker() {
      for (let e = 0; e < this.pool; e++) if (!(this.workerStatus & (1 << e))) return e;
      return -1;
    }
    _onMessage(e, t) {
      let n = this.workersResolve[e];
      if ((n && n(t), this.queue.length)) {
        let { resolve: t, msg: n, transfer: r } = this.queue.shift();
        ((this.workersResolve[e] = t), this.workers[e].postMessage(n, r));
      } else this.workerStatus ^= 1 << e;
    }
    setWorkerCreator(e) {
      this.workerCreator = e;
    }
    setWorkerLimit(e) {
      this.pool = e;
    }
    postMessage(e, t) {
      return new Promise((n) => {
        let r = this._getIdleWorker();
        r === -1
          ? this.queue.push({ resolve: n, msg: e, transfer: t })
          : (this._initWorker(r),
            (this.workerStatus |= 1 << r),
            (this.workersResolve[r] = n),
            this.workers[r].postMessage(e, t));
      });
    }
    dispose() {
      (this.workers.forEach((e) => e.terminate()),
        (this.workersResolve.length = 0),
        (this.workers.length = 0),
        (this.queue.length = 0),
        (this.workerStatus = 0));
    }
  },
  Rz = 1000054e3,
  zz = 1000054001,
  Bz = 1000054004,
  Vz = 1000054005,
  Hz = 1000066e3,
  Uz = 1000066004,
  Wz = class {
    constructor(e, t, n, r) {
      ((this._dataView = void 0),
        (this._littleEndian = void 0),
        (this._offset = void 0),
        (this._dataView = new DataView(e.buffer, e.byteOffset + t, n)),
        (this._littleEndian = r),
        (this._offset = 0));
    }
    _nextUint8() {
      let e = this._dataView.getUint8(this._offset);
      return ((this._offset += 1), e);
    }
    _nextUint16() {
      let e = this._dataView.getUint16(this._offset, this._littleEndian);
      return ((this._offset += 2), e);
    }
    _nextUint32() {
      let e = this._dataView.getUint32(this._offset, this._littleEndian);
      return ((this._offset += 4), e);
    }
    _nextUint64() {
      let e =
        this._dataView.getUint32(this._offset, this._littleEndian) +
        2 ** 32 * this._dataView.getUint32(this._offset + 4, this._littleEndian);
      return ((this._offset += 8), e);
    }
    _nextInt32() {
      let e = this._dataView.getInt32(this._offset, this._littleEndian);
      return ((this._offset += 4), e);
    }
    _nextUint8Array(e) {
      let t = new Uint8Array(this._dataView.buffer, this._dataView.byteOffset + this._offset, e);
      return ((this._offset += e), t);
    }
    _skip(e) {
      return ((this._offset += e), this);
    }
    _scan(e, t = 0) {
      let n = this._offset,
        r = 0;
      for (; this._dataView.getUint8(this._offset) !== t && r < e;) (r++, this._offset++);
      return (
        r < e && this._offset++,
        new Uint8Array(this._dataView.buffer, this._dataView.byteOffset + n, r)
      );
    }
  };
new Uint8Array([0]);
var Gz = [171, 75, 84, 88, 32, 50, 48, 187, 13, 10, 26, 10];
function Kz(e) {
  return new TextDecoder().decode(e);
}
function qz(e) {
  let t = new Uint8Array(e.buffer, e.byteOffset, Gz.length);
  if (
    t[0] !== Gz[0] ||
    t[1] !== Gz[1] ||
    t[2] !== Gz[2] ||
    t[3] !== Gz[3] ||
    t[4] !== Gz[4] ||
    t[5] !== Gz[5] ||
    t[6] !== Gz[6] ||
    t[7] !== Gz[7] ||
    t[8] !== Gz[8] ||
    t[9] !== Gz[9] ||
    t[10] !== Gz[10] ||
    t[11] !== Gz[11]
  )
    throw Error(`Missing KTX 2.0 identifier.`);
  let n = {
      vkFormat: 0,
      typeSize: 1,
      pixelWidth: 0,
      pixelHeight: 0,
      pixelDepth: 0,
      layerCount: 0,
      faceCount: 1,
      levelCount: 0,
      supercompressionScheme: 0,
      levels: [],
      dataFormatDescriptor: [
        {
          vendorId: 0,
          descriptorType: 0,
          versionNumber: 2,
          colorModel: 0,
          colorPrimaries: 1,
          transferFunction: 2,
          flags: 0,
          texelBlockDimension: [0, 0, 0, 0],
          bytesPlane: [0, 0, 0, 0, 0, 0, 0, 0],
          samples: [],
        },
      ],
      keyValue: {},
      globalData: null,
    },
    r = 17 * Uint32Array.BYTES_PER_ELEMENT,
    i = new Wz(e, Gz.length, r, !0);
  ((n.vkFormat = i._nextUint32()),
    (n.typeSize = i._nextUint32()),
    (n.pixelWidth = i._nextUint32()),
    (n.pixelHeight = i._nextUint32()),
    (n.pixelDepth = i._nextUint32()),
    (n.layerCount = i._nextUint32()),
    (n.faceCount = i._nextUint32()),
    (n.levelCount = i._nextUint32()),
    (n.supercompressionScheme = i._nextUint32()));
  let a = i._nextUint32(),
    o = i._nextUint32(),
    s = i._nextUint32(),
    c = i._nextUint32(),
    l = i._nextUint64(),
    u = i._nextUint64(),
    d = 3 * Math.max(n.levelCount, 1) * 8,
    f = new Wz(e, Gz.length + r, d, !0);
  for (let t = 0, r = Math.max(n.levelCount, 1); t < r; t++)
    n.levels.push({
      levelData: new Uint8Array(e.buffer, e.byteOffset + f._nextUint64(), f._nextUint64()),
      uncompressedByteLength: f._nextUint64(),
    });
  let p = new Wz(e, a, o, !0);
  p._skip(4);
  let m = p._nextUint16(),
    h = p._nextUint16(),
    g = p._nextUint16(),
    _ = p._nextUint16(),
    v = {
      vendorId: m,
      descriptorType: h,
      versionNumber: g,
      colorModel: p._nextUint8(),
      colorPrimaries: p._nextUint8(),
      transferFunction: p._nextUint8(),
      flags: p._nextUint8(),
      texelBlockDimension: [p._nextUint8(), p._nextUint8(), p._nextUint8(), p._nextUint8()],
      bytesPlane: [
        p._nextUint8(),
        p._nextUint8(),
        p._nextUint8(),
        p._nextUint8(),
        p._nextUint8(),
        p._nextUint8(),
        p._nextUint8(),
        p._nextUint8(),
      ],
      samples: [],
    },
    y = (_ / 4 - 6) / 4;
  for (let e = 0; e < y; e++) {
    let t = {
      bitOffset: p._nextUint16(),
      bitLength: p._nextUint8(),
      channelType: p._nextUint8(),
      samplePosition: [p._nextUint8(), p._nextUint8(), p._nextUint8(), p._nextUint8()],
      sampleLower: -1 / 0,
      sampleUpper: 1 / 0,
    };
    (64 & t.channelType
      ? ((t.sampleLower = p._nextInt32()), (t.sampleUpper = p._nextInt32()))
      : ((t.sampleLower = p._nextUint32()), (t.sampleUpper = p._nextUint32())),
      (v.samples[e] = t));
  }
  ((n.dataFormatDescriptor.length = 0), n.dataFormatDescriptor.push(v));
  let b = new Wz(e, s, c, !0);
  for (; b._offset < c;) {
    let e = b._nextUint32(),
      t = b._scan(e),
      r = Kz(t);
    if (((n.keyValue[r] = b._nextUint8Array(e - t.byteLength - 1)), r.match(/^ktx/i))) {
      let e = Kz(n.keyValue[r]);
      n.keyValue[r] = e.substring(0, e.lastIndexOf(`\0`));
    }
    b._skip(e % 4 ? 4 - (e % 4) : 0);
  }
  if (u <= 0) return n;
  let x = new Wz(e, l, u, !0),
    S = x._nextUint16(),
    C = x._nextUint16(),
    w = x._nextUint32(),
    T = x._nextUint32(),
    E = x._nextUint32(),
    D = x._nextUint32(),
    O = [];
  for (let e = 0, t = Math.max(n.levelCount, 1); e < t; e++)
    O.push({
      imageFlags: x._nextUint32(),
      rgbSliceByteOffset: x._nextUint32(),
      rgbSliceByteLength: x._nextUint32(),
      alphaSliceByteOffset: x._nextUint32(),
      alphaSliceByteLength: x._nextUint32(),
    });
  let k = l + x._offset,
    A = k + w,
    j = A + T,
    ee = j + E;
  return (
    (n.globalData = {
      endpointCount: S,
      selectorCount: C,
      imageDescs: O,
      endpointsData: new Uint8Array(e.buffer, e.byteOffset + k, w),
      selectorsData: new Uint8Array(e.buffer, e.byteOffset + A, T),
      tablesData: new Uint8Array(e.buffer, e.byteOffset + j, E),
      extendedData: new Uint8Array(e.buffer, e.byteOffset + ee, D),
    }),
    n
  );
}
var Jz,
  Yz,
  Xz,
  Zz = {
    env: {
      emscripten_notify_memory_growth: function (e) {
        Xz = new Uint8Array(Yz.exports.memory.buffer);
      },
    },
  },
  Qz = class {
    init() {
      return (
        Jz ||
        ((Jz =
          typeof fetch < `u`
            ? fetch(`data:application/wasm;base64,` + $z)
                .then((e) => e.arrayBuffer())
                .then((e) => WebAssembly.instantiate(e, Zz))
                .then(this._init)
            : WebAssembly.instantiate(Buffer.from($z, `base64`), Zz).then(this._init)),
        Jz)
      );
    }
    _init(e) {
      ((Yz = e.instance), Zz.env.emscripten_notify_memory_growth(0));
    }
    decode(e, t = 0) {
      if (!Yz) throw Error(`ZSTDDecoder: Await .init() before decoding.`);
      let n = e.byteLength,
        r = Yz.exports.malloc(n);
      (Xz.set(e, r), (t ||= Number(Yz.exports.ZSTD_findDecompressedSize(r, n))));
      let i = Yz.exports.malloc(t),
        a = Yz.exports.ZSTD_decompress(i, t, r, n),
        o = Xz.slice(i, i + a);
      return (Yz.exports.free(r), Yz.exports.free(i), o);
    }
  },
  $z = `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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEEdCAAbiECCyAAQQh2IgEgAkEYbCIAQYwIaigCAGwgAEGICGooAgBqIgJBA3YgAmogAEGACGooAgAgAEGECGooAgAgAWxqSQs3ACAAIAMgBCAFQYAQEDMiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQMgVBuH8LC78DAQN/IwBBIGsiBSQAIAVBCGogAiADEAYiAhADRQRAIAAgAWoiB0F9aiEGIAUgBBAOIARBBGohAiAFLQACIQMDQEEAIAAgBkkgBUEIahAEGwRAIAAgAiAFQQhqIAMQAkECdGoiBC8BADsAACAFQQhqIAQtAAIQASAAIAQtAANqIgQgAiAFQQhqIAMQAkECdGoiAC8BADsAACAFQQhqIAAtAAIQASAEIAAtAANqIQAMAQUgB0F+aiEEA0AgBUEIahAEIAAgBEtyRQRAIAAgAiAFQQhqIAMQAkECdGoiBi8BADsAACAFQQhqIAYtAAIQASAAIAYtAANqIQAMAQsLA0AgACAES0UEQCAAIAIgBUEIaiADEAJBAnRqIgYvAQA7AAAgBUEIaiAGLQACEAEgACAGLQADaiEADAELCwJAIAAgB08NACAAIAIgBUEIaiADEAIiA0ECdGoiAC0AADoAACAALQADQQFGBEAgBUEIaiAALQACEAEMAQsgBSgCDEEfSw0AIAVBCGogAiADQQJ0ai0AAhABIAUoAgxBIUkNACAFQSA2AgwLIAFBbCAFQQhqEAobIQILCwsgBUEgaiQAIAILkgIBBH8jAEFAaiIJJAAgCSADQTQQCyEDAkAgBEECSA0AIAMgBEECdGooAgAhCSADQTxqIAgQIyADQQE6AD8gAyACOgA+QQAhBCADKAI8IQoDQCAEIAlGDQEgACAEQQJ0aiAKNgEAIARBAWohBAwAAAsAC0EAIQkDQCAGIAlGRQRAIAMgBSAJQQF0aiIKLQABIgtBAnRqIgwoAgAhBCADQTxqIAotAABBCHQgCGpB//8DcRAjIANBAjoAPyADIAcgC2siCiACajoAPiAEQQEgASAKa3RqIQogAygCPCELA0AgACAEQQJ0aiALNgEAIARBAWoiBCAKSQ0ACyAMIAo2AgAgCUEBaiEJDAELCyADQUBrJAALowIBCX8jAEHQAGsiCSQAIAlBEGogBUE0EAsaIAcgBmshDyAHIAFrIRADQAJAIAMgCkcEQEEBIAEgByACIApBAXRqIgYtAAEiDGsiCGsiC3QhDSAGLQAAIQ4gCUEQaiAMQQJ0aiIMKAIAIQYgCyAPTwRAIAAgBkECdGogCyAIIAUgCEE0bGogCCAQaiIIQQEgCEEBShsiCCACIAQgCEECdGooAgAiCEEBdGogAyAIayAHIA4QYyAGIA1qIQgMAgsgCUEMaiAOECMgCUEBOgAPIAkgCDoADiAGIA1qIQggCSgCDCELA0AgBiAITw0CIAAgBkECdGogCzYBACAGQQFqIQYMAAALAAsgCUHQAGokAA8LIAwgCDYCACAKQQFqIQoMAAALAAs0ACAAIAMgBCAFEDYiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQNAVBuH8LCyMAIAA/AEEQdGtB//8DakEQdkAAQX9GBEBBAA8LQQAQAEEBCzsBAX8gAgRAA0AgACABIAJBgCAgAkGAIEkbIgMQCyEAIAFBgCBqIQEgAEGAIGohACACIANrIgINAAsLCwYAIAAQAwsLqBUJAEGICAsNAQAAAAEAAAACAAAAAgBBoAgLswYBAAAAAQAAAAIAAAACAAAAJgAAAIIAAAAhBQAASgAAAGcIAAAmAAAAwAEAAIAAAABJBQAASgAAAL4IAAApAAAALAIAAIAAAABJBQAASgAAAL4IAAAvAAAAygIAAIAAAACKBQAASgAAAIQJAAA1AAAAcwMAAIAAAACdBQAASgAAAKAJAAA9AAAAgQMAAIAAAADrBQAASwAAAD4KAABEAAAAngMAAIAAAABNBgAASwAAAKoKAABLAAAAswMAAIAAAADBBgAATQAAAB8NAABNAAAAUwQAAIAAAAAjCAAAUQAAAKYPAABUAAAAmQQAAIAAAABLCQAAVwAAALESAABYAAAA2gQAAIAAAABvCQAAXQAAACMUAABUAAAARQUAAIAAAABUCgAAagAAAIwUAABqAAAArwUAAIAAAAB2CQAAfAAAAE4QAAB8AAAA0gIAAIAAAABjBwAAkQAAAJAHAACSAAAAAAAAAAEAAAABAAAABQAAAA0AAAAdAAAAPQAAAH0AAAD9AAAA/QEAAP0DAAD9BwAA/Q8AAP0fAAD9PwAA/X8AAP3/AAD9/wEA/f8DAP3/BwD9/w8A/f8fAP3/PwD9/38A/f//AP3//wH9//8D/f//B/3//w/9//8f/f//P/3//38AAAAAAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABEAAAASAAAAEwAAABQAAAAVAAAAFgAAABcAAAAYAAAAGQAAABoAAAAbAAAAHAAAAB0AAAAeAAAAHwAAAAMAAAAEAAAABQAAAAYAAAAHAAAACAAAAAkAAAAKAAAACwAAAAwAAAANAAAADgAAAA8AAAAQAAAAEQAAABIAAAATAAAAFAAAABUAAAAWAAAAFwAAABgAAAAZAAAAGgAAABsAAAAcAAAAHQAAAB4AAAAfAAAAIAAAACEAAAAiAAAAIwAAACUAAAAnAAAAKQAAACsAAAAvAAAAMwAAADsAAABDAAAAUwAAAGMAAACDAAAAAwEAAAMCAAADBAAAAwgAAAMQAAADIAAAA0AAAAOAAAADAAEAQeAPC1EBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAEAAAABQAAAAcAAAAIAAAACQAAAAoAAAALAAAADAAAAA0AAAAOAAAADwAAABAAQcQQC4sBAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABIAAAAUAAAAFgAAABgAAAAcAAAAIAAAACgAAAAwAAAAQAAAAIAAAAAAAQAAAAIAAAAEAAAACAAAABAAAAAgAAAAQAAAAIAAAAAAAQBBkBIL5gQBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAAAEAAAAEAAAACAAAAAAAAAABAAEBBgAAAAAAAAQAAAAAEAAABAAAAAAgAAAFAQAAAAAAAAUDAAAAAAAABQQAAAAAAAAFBgAAAAAAAAUHAAAAAAAABQkAAAAAAAAFCgAAAAAAAAUMAAAAAAAABg4AAAAAAAEFEAAAAAAAAQUUAAAAAAABBRYAAAAAAAIFHAAAAAAAAwUgAAAAAAAEBTAAAAAgAAYFQAAAAAAABwWAAAAAAAAIBgABAAAAAAoGAAQAAAAADAYAEAAAIAAABAAAAAAAAAAEAQAAAAAAAAUCAAAAIAAABQQAAAAAAAAFBQAAACAAAAUHAAAAAAAABQgAAAAgAAAFCgAAAAAAAAULAAAAAAAABg0AAAAgAAEFEAAAAAAAAQUSAAAAIAABBRYAAAAAAAIFGAAAACAAAwUgAAAAAAADBSgAAAAAAAYEQAAAABAABgRAAAAAIAAHBYAAAAAAAAkGAAIAAAAACwYACAAAMAAABAAAAAAQAAAEAQAAACAAAAUCAAAAIAAABQMAAAAgAAAFBQAAACAAAAUGAAAAIAAABQgAAAAgAAAFCQAAACAAAAULAAAAIAAABQwAAAAAAAAGDwAAACAAAQUSAAAAIAABBRQAAAAgAAIFGAAAACAAAgUcAAAAIAADBSgAAAAgAAQFMAAAAAAAEAYAAAEAAAAPBgCAAAAAAA4GAEAAAAAADQYAIABBgBcLhwIBAAEBBQAAAAAAAAUAAAAAAAAGBD0AAAAAAAkF/QEAAAAADwX9fwAAAAAVBf3/HwAAAAMFBQAAAAAABwR9AAAAAAAMBf0PAAAAABIF/f8DAAAAFwX9/38AAAAFBR0AAAAAAAgE/QAAAAAADgX9PwAAAAAUBf3/DwAAAAIFAQAAABAABwR9AAAAAAALBf0HAAAAABEF/f8BAAAAFgX9/z8AAAAEBQ0AAAAQAAgE/QAAAAAADQX9HwAAAAATBf3/BwAAAAEFAQAAABAABgQ9AAAAAAAKBf0DAAAAABAF/f8AAAAAHAX9//8PAAAbBf3//wcAABoF/f//AwAAGQX9//8BAAAYBf3//wBBkBkLhgQBAAEBBgAAAAAAAAYDAAAAAAAABAQAAAAgAAAFBQAAAAAAAAUGAAAAAAAABQgAAAAAAAAFCQAAAAAAAAULAAAAAAAABg0AAAAAAAAGEAAAAAAAAAYTAAAAAAAABhYAAAAAAAAGGQAAAAAAAAYcAAAAAAAABh8AAAAAAAAGIgAAAAAAAQYlAAAAAAABBikAAAAAAAIGLwAAAAAAAwY7AAAAAAAEBlMAAAAAAAcGgwAAAAAACQYDAgAAEAAABAQAAAAAAAAEBQAAACAAAAUGAAAAAAAABQcAAAAgAAAFCQAAAAAAAAUKAAAAAAAABgwAAAAAAAAGDwAAAAAAAAYSAAAAAAAABhUAAAAAAAAGGAAAAAAAAAYbAAAAAAAABh4AAAAAAAAGIQAAAAAAAQYjAAAAAAABBicAAAAAAAIGKwAAAAAAAwYzAAAAAAAEBkMAAAAAAAUGYwAAAAAACAYDAQAAIAAABAQAAAAwAAAEBAAAABAAAAQFAAAAIAAABQcAAAAgAAAFCAAAACAAAAUKAAAAIAAABQsAAAAAAAAGDgAAAAAAAAYRAAAAAAAABhQAAAAAAAAGFwAAAAAAAAYaAAAAAAAABh0AAAAAAAAGIAAAAAAAEAYDAAEAAAAPBgOAAAAAAA4GA0AAAAAADQYDIAAAAAAMBgMQAAAAAAsGAwgAAAAACgYDBABBpB0L2QEBAAAAAwAAAAcAAAAPAAAAHwAAAD8AAAB/AAAA/wAAAP8BAAD/AwAA/wcAAP8PAAD/HwAA/z8AAP9/AAD//wAA//8BAP//AwD//wcA//8PAP//HwD//z8A//9/AP///wD///8B////A////wf///8P////H////z////9/AAAAAAEAAAACAAAABAAAAAAAAAACAAAABAAAAAgAAAAAAAAAAQAAAAIAAAABAAAABAAAAAQAAAAEAAAABAAAAAgAAAAIAAAACAAAAAcAAAAIAAAACQAAAAoAAAALAEGgIAsDwBBQ`,
  eB = `display-p3`,
  tB = `display-p3-linear`;
({ ...hn.spaces[tt] });
var nB = new URL(`/assets/basis_transcoder-VXdx5NbI.wasm`, `` + import.meta.url).toString(),
  rB = new URL(`/assets/basis_transcoder-o4Hde_L7.js`, `` + import.meta.url).toString(),
  iB = new WeakMap(),
  aB = 0,
  oB,
  sB = class e extends ms {
    constructor(e) {
      (super(e),
        (this.transcoderPath = ``),
        (this.transcoderBinary = null),
        (this.transcoderPending = null),
        (this.workerPool = new Lz()),
        (this.workerSourceURL = ``),
        (this.workerConfig = null),
        typeof MSC_TRANSCODER < `u` &&
          console.warn(
            `THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.`,
          ));
    }
    setTranscoderPath(e) {
      return ((this.transcoderPath = e), this);
    }
    setWorkerLimit(e) {
      return (this.workerPool.setWorkerLimit(e), this);
    }
    async detectSupportAsync(e) {
      return (
        console.warn(
          `KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.`,
        ),
        await e.init(),
        this.detectSupport(e)
      );
    }
    detectSupport(e) {
      return (
        e.isWebGPURenderer === !0
          ? (this.workerConfig = {
              astcSupported: e.hasFeature(`texture-compression-astc`),
              astcHDRSupported: !1,
              etc1Supported: e.hasFeature(`texture-compression-etc1`),
              etc2Supported: e.hasFeature(`texture-compression-etc2`),
              dxtSupported: e.hasFeature(`texture-compression-s3tc`),
              bptcSupported: e.hasFeature(`texture-compression-bc`),
              pvrtcSupported: e.hasFeature(`texture-compression-pvrtc`),
            })
          : ((this.workerConfig = {
              astcSupported: e.extensions.has(`WEBGL_compressed_texture_astc`),
              astcHDRSupported:
                e.extensions.has(`WEBGL_compressed_texture_astc`) &&
                e.extensions.get(`WEBGL_compressed_texture_astc`).getSupportedProfiles().includes(`hdr`),
              etc1Supported: e.extensions.has(`WEBGL_compressed_texture_etc1`),
              etc2Supported: e.extensions.has(`WEBGL_compressed_texture_etc`),
              dxtSupported: e.extensions.has(`WEBGL_compressed_texture_s3tc`),
              bptcSupported: e.extensions.has(`EXT_texture_compression_bptc`),
              pvrtcSupported:
                e.extensions.has(`WEBGL_compressed_texture_pvrtc`) ||
                e.extensions.has(`WEBKIT_WEBGL_compressed_texture_pvrtc`),
            }),
            typeof navigator < `u` &&
              navigator.platform !== void 0 &&
              navigator.userAgent !== void 0 &&
              navigator.platform.indexOf(`Linux`) >= 0 &&
              navigator.userAgent.indexOf(`Android`) < 0 &&
              this.workerConfig.astcSupported &&
              this.workerConfig.etc2Supported &&
              this.workerConfig.bptcSupported &&
              this.workerConfig.dxtSupported &&
              ((this.workerConfig.astcSupported = !1),
              (this.workerConfig.etc1Supported = !1),
              (this.workerConfig.etc2Supported = !1))),
        this
      );
    }
    init() {
      if (!this.transcoderPending) {
        let t = new _s(this.manager);
        t.setWithCredentials(this.withCredentials);
        let n = new _s(this.manager);
        (n.setWithCredentials(this.withCredentials), n.setResponseType(`arraybuffer`));
        let r, i;
        (this.transcoderPath === ``
          ? ((r = t.loadAsync(rB)), (i = n.loadAsync(nB)))
          : (t.setPath(this.transcoderPath),
            (r = t.loadAsync(`basis_transcoder.js`)),
            n.setPath(this.transcoderPath),
            (i = n.loadAsync(`basis_transcoder.wasm`))),
          (this.transcoderPending = Promise.all([r, i]).then(([t, n]) => {
            let r = e.BasisWorker.toString(),
              i = [
                `/* constants */`,
                `let _EngineFormat = ` + JSON.stringify(e.EngineFormat),
                `let _EngineType = ` + JSON.stringify(e.EngineType),
                `let _TranscoderFormat = ` + JSON.stringify(e.TranscoderFormat),
                `let _BasisFormat = ` + JSON.stringify(e.BasisFormat),
                `/* basis_transcoder.js */`,
                t,
                `/* worker */`,
                r.substring(r.indexOf(`{`) + 1, r.lastIndexOf(`}`)),
              ].join(`
`);
            ((this.workerSourceURL = URL.createObjectURL(new Blob([i]))),
              (this.transcoderBinary = n),
              this.workerPool.setWorkerCreator(() => {
                let e = new Worker(this.workerSourceURL),
                  t = this.transcoderBinary.slice(0);
                return (
                  e.postMessage({ type: `init`, config: this.workerConfig, transcoderBinary: t }, [t]),
                  e
                );
              }));
          })),
          aB > 0 &&
            console.warn(
              `THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances.`,
            ),
          aB++);
      }
      return this.transcoderPending;
    }
    load(e, t, n, r) {
      if (this.workerConfig === null)
        throw Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");
      let i = new _s(this.manager);
      (i.setPath(this.path),
        i.setCrossOrigin(this.crossOrigin),
        i.setWithCredentials(this.withCredentials),
        i.setRequestHeader(this.requestHeader),
        i.setResponseType(`arraybuffer`),
        i.load(
          e,
          (e) => {
            this.parse(e, t, r);
          },
          n,
          r,
        ));
    }
    parse(e, t, n) {
      if (this.workerConfig === null)
        throw Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");
      if (iB.has(e)) return iB.get(e).promise.then(t).catch(n);
      this._createTexture(e)
        .then((e) => (t ? t(e) : null))
        .catch(n);
    }
    _createTextureFrom(e, t) {
      let {
        type: n,
        error: r,
        data: { faces: i, width: a, height: o, format: s, type: c, dfdFlags: l },
      } = e;
      if (n === `error`) return Promise.reject(r);
      let u;
      if (t.faceCount === 6) u = new Wa(i, s, c);
      else {
        let e = i[0].mipmaps;
        u = t.layerCount > 1 ? new Ua(e, a, o, t.layerCount, s, c) : new Ha(e, a, o, s, c);
      }
      return (
        (u.minFilter = i[0].mipmaps.length === 1 ? f : m),
        (u.magFilter = f),
        (u.generateMipmaps = !1),
        (u.needsUpdate = !0),
        (u.colorSpace = pB(t)),
        (u.premultiplyAlpha = !!(l & 1)),
        u
      );
    }
    async _createTexture(e, t = {}) {
      let n = qz(new Uint8Array(e)),
        r = n.vkFormat === 1000066e3 && n.dataFormatDescriptor[0].colorModel === 167;
      if (!(n.vkFormat === 0 || (r && !this.workerConfig.astcHDRSupported))) return fB(n);
      let i = t,
        a = this.init()
          .then(() => this.workerPool.postMessage({ type: `transcode`, buffer: e, taskConfig: i }, [e]))
          .then((e) => this._createTextureFrom(e.data, n));
      return (iB.set(e, { promise: a }), a);
    }
    dispose() {
      (this.workerPool.dispose(), this.workerSourceURL && URL.revokeObjectURL(this.workerSourceURL), aB--);
    }
  };
((sB.BasisFormat = { ETC1S: 0, UASTC: 1, UASTC_HDR: 2 }),
  (sB.TranscoderFormat = {
    ETC1: 0,
    ETC2: 1,
    BC1: 2,
    BC3: 3,
    BC4: 4,
    BC5: 5,
    BC7_M6_OPAQUE_ONLY: 6,
    BC7_M5: 7,
    PVRTC1_4_RGB: 8,
    PVRTC1_4_RGBA: 9,
    ASTC_4x4: 10,
    ATC_RGB: 11,
    ATC_RGBA_INTERPOLATED_ALPHA: 12,
    RGBA32: 13,
    RGB565: 14,
    BGR565: 15,
    RGBA4444: 16,
    BC6H: 22,
    RGB_HALF: 24,
    RGBA_HALF: 25,
  }),
  (sB.EngineFormat = {
    RGBAFormat: j,
    RGBA_ASTC_4x4_Format: Se,
    RGB_BPTC_UNSIGNED_Format: Re,
    RGBA_BPTC_Format: Ie,
    RGBA_ETC2_EAC_Format: _e,
    RGBA_PVRTC_4BPPV1_Format: pe,
    RGBA_S3TC_DXT5_Format: ue,
    RGB_ETC1_Format: he,
    RGB_ETC2_Format: ge,
    RGB_PVRTC_4BPPV1_Format: de,
    RGBA_S3TC_DXT1_Format: ce,
  }),
  (sB.EngineType = { UnsignedByteType: g, HalfFloatType: C, FloatType: S }),
  (sB.BasisWorker = function () {
    let e,
      t,
      n,
      r = _EngineFormat,
      i = _EngineType,
      a = _TranscoderFormat,
      o = _BasisFormat;
    self.addEventListener(`message`, function (n) {
      let r = n.data;
      switch (r.type) {
        case `init`:
          ((e = r.config), s(r.transcoderBinary));
          break;
        case `transcode`:
          t.then(() => {
            try {
              let {
                faces: e,
                buffers: t,
                width: n,
                height: i,
                hasAlpha: a,
                format: o,
                type: s,
                dfdFlags: l,
              } = c(r.buffer);
              self.postMessage(
                {
                  type: `transcode`,
                  id: r.id,
                  data: { faces: e, width: n, height: i, hasAlpha: a, format: o, type: s, dfdFlags: l },
                },
                t,
              );
            } catch (e) {
              (console.error(e), self.postMessage({ type: `error`, id: r.id, error: e.message }));
            }
          });
      }
    });
    function s(e) {
      t = new Promise((t) => {
        ((n = { wasmBinary: e, onRuntimeInitialized: t }), BASIS(n));
      }).then(() => {
        (n.initializeBasis(),
          n.KTX2File === void 0 &&
            console.warn(`THREE.KTX2Loader: Please update Basis Universal transcoder.`));
      });
    }
    function c(e) {
      let t = new n.KTX2File(new Uint8Array(e));
      function r() {
        (t.close(), t.delete());
      }
      if (!t.isValid()) throw (r(), Error(`THREE.KTX2Loader:	Invalid or unsupported .ktx2 file`));
      let a;
      if (t.isUASTC()) a = o.UASTC;
      else if (t.isETC1S()) a = o.ETC1S;
      else if (t.isHDR()) a = o.UASTC_HDR;
      else throw Error(`THREE.KTX2Loader: Unknown Basis encoding`);
      let s = t.getWidth(),
        c = t.getHeight(),
        l = t.getLayers() || 1,
        u = t.getLevels(),
        f = t.getFaces(),
        m = t.getHasAlpha(),
        h = t.getDFDFlags(),
        { transcoderFormat: g, engineFormat: _, engineType: v } = d(a, s, c, m);
      if (!s || !c || !u) throw (r(), Error(`THREE.KTX2Loader:	Invalid texture`));
      if (!t.startTranscoding()) throw (r(), Error(`THREE.KTX2Loader: .startTranscoding failed`));
      let y = [],
        b = [];
      for (let e = 0; e < f; e++) {
        let n = [];
        for (let a = 0; a < u; a++) {
          let o = [],
            s,
            c;
          for (let n = 0; n < l; n++) {
            let l = t.getImageLevelInfo(a, n, e);
            (e === 0 &&
              a === 0 &&
              n === 0 &&
              (l.origWidth % 4 != 0 || l.origHeight % 4 != 0) &&
              console.warn(
                `THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions.`,
              ),
              u > 1 ? ((s = l.origWidth), (c = l.origHeight)) : ((s = l.width), (c = l.height)));
            let d = new Uint8Array(t.getImageTranscodedSizeInBytes(a, n, 0, g)),
              f = t.transcodeImage(d, a, n, e, g, 0, -1, -1);
            if (
              (v === i.HalfFloatType &&
                (d = new Uint16Array(d.buffer, d.byteOffset, d.byteLength / Uint16Array.BYTES_PER_ELEMENT)),
              !f)
            )
              throw (r(), Error(`THREE.KTX2Loader: .transcodeImage failed.`));
            o.push(d);
          }
          let d = p(o);
          (n.push({ data: d, width: s, height: c }), b.push(d.buffer));
        }
        y.push({ mipmaps: n, width: s, height: c, format: _, type: v });
      }
      return (
        r(),
        { faces: y, buffers: b, width: s, height: c, hasAlpha: m, dfdFlags: h, format: _, type: v }
      );
    }
    let l = [
        {
          if: `astcSupported`,
          basisFormat: [o.UASTC],
          transcoderFormat: [a.ASTC_4x4, a.ASTC_4x4],
          engineFormat: [r.RGBA_ASTC_4x4_Format, r.RGBA_ASTC_4x4_Format],
          engineType: [i.UnsignedByteType],
          priorityETC1S: 1 / 0,
          priorityUASTC: 1,
          needsPowerOfTwo: !1,
        },
        {
          if: `bptcSupported`,
          basisFormat: [o.ETC1S, o.UASTC],
          transcoderFormat: [a.BC7_M5, a.BC7_M5],
          engineFormat: [r.RGBA_BPTC_Format, r.RGBA_BPTC_Format],
          engineType: [i.UnsignedByteType],
          priorityETC1S: 3,
          priorityUASTC: 2,
          needsPowerOfTwo: !1,
        },
        {
          if: `dxtSupported`,
          basisFormat: [o.ETC1S, o.UASTC],
          transcoderFormat: [a.BC1, a.BC3],
          engineFormat: [r.RGBA_S3TC_DXT1_Format, r.RGBA_S3TC_DXT5_Format],
          engineType: [i.UnsignedByteType],
          priorityETC1S: 4,
          priorityUASTC: 5,
          needsPowerOfTwo: !1,
        },
        {
          if: `etc2Supported`,
          basisFormat: [o.ETC1S, o.UASTC],
          transcoderFormat: [a.ETC1, a.ETC2],
          engineFormat: [r.RGB_ETC2_Format, r.RGBA_ETC2_EAC_Format],
          engineType: [i.UnsignedByteType],
          priorityETC1S: 1,
          priorityUASTC: 3,
          needsPowerOfTwo: !1,
        },
        {
          if: `etc1Supported`,
          basisFormat: [o.ETC1S, o.UASTC],
          transcoderFormat: [a.ETC1],
          engineFormat: [r.RGB_ETC1_Format],
          engineType: [i.UnsignedByteType],
          priorityETC1S: 2,
          priorityUASTC: 4,
          needsPowerOfTwo: !1,
        },
        {
          if: `pvrtcSupported`,
          basisFormat: [o.ETC1S, o.UASTC],
          transcoderFormat: [a.PVRTC1_4_RGB, a.PVRTC1_4_RGBA],
          engineFormat: [r.RGB_PVRTC_4BPPV1_Format, r.RGBA_PVRTC_4BPPV1_Format],
          engineType: [i.UnsignedByteType],
          priorityETC1S: 5,
          priorityUASTC: 6,
          needsPowerOfTwo: !0,
        },
        {
          if: `bptcSupported`,
          basisFormat: [o.UASTC_HDR],
          transcoderFormat: [a.BC6H],
          engineFormat: [r.RGB_BPTC_UNSIGNED_Format],
          engineType: [i.HalfFloatType],
          priorityHDR: 1,
          needsPowerOfTwo: !1,
        },
        {
          basisFormat: [o.ETC1S, o.UASTC],
          transcoderFormat: [a.RGBA32, a.RGBA32],
          engineFormat: [r.RGBAFormat, r.RGBAFormat],
          engineType: [i.UnsignedByteType, i.UnsignedByteType],
          priorityETC1S: 100,
          priorityUASTC: 100,
          needsPowerOfTwo: !1,
        },
        {
          basisFormat: [o.UASTC_HDR],
          transcoderFormat: [a.RGBA_HALF],
          engineFormat: [r.RGBAFormat],
          engineType: [i.HalfFloatType],
          priorityHDR: 100,
          needsPowerOfTwo: !1,
        },
      ],
      u = {
        [o.ETC1S]: l
          .filter((e) => e.basisFormat.includes(o.ETC1S))
          .sort((e, t) => e.priorityETC1S - t.priorityETC1S),
        [o.UASTC]: l
          .filter((e) => e.basisFormat.includes(o.UASTC))
          .sort((e, t) => e.priorityUASTC - t.priorityUASTC),
        [o.UASTC_HDR]: l
          .filter((e) => e.basisFormat.includes(o.UASTC_HDR))
          .sort((e, t) => e.priorityHDR - t.priorityHDR),
      };
    function d(t, n, r, i) {
      let a = u[t];
      for (let o = 0; o < a.length; o++) {
        let s = a[o];
        if (
          (!s.if || e[s.if]) &&
          s.basisFormat.includes(t) &&
          !(i && s.transcoderFormat.length < 2) &&
          (!s.needsPowerOfTwo || (f(n) && f(r)))
        )
          return {
            transcoderFormat: s.transcoderFormat[+!!i],
            engineFormat: s.engineFormat[+!!i],
            engineType: s.engineType[0],
          };
      }
      throw Error(`THREE.KTX2Loader: Failed to identify transcoding target.`);
    }
    function f(e) {
      return e <= 2 || (!(e & (e - 1)) && e !== 0);
    }
    function p(e) {
      if (e.length === 1) return e[0];
      let t = 0;
      for (let n = 0; n < e.length; n++) {
        let r = e[n];
        t += r.byteLength;
      }
      let n = new Uint8Array(t),
        r = 0;
      for (let t = 0; t < e.length; t++) {
        let i = e[t];
        (n.set(i, r), (r += i.byteLength));
      }
      return n;
    }
  }));
var cB = new Set([j, A, re, te]),
  lB = new Set([91]),
  uB = {
    109: j,
    103: re,
    100: te,
    97: j,
    83: re,
    76: te,
    91: j,
    43: j,
    37: j,
    22: re,
    16: re,
    15: te,
    9: te,
    123: A,
    122: A,
    152: _e,
    148: ge,
    153: ve,
    154: ye,
    155: be,
    156: xe,
    [Hz]: Se,
    158: Se,
    157: Se,
    [Uz]: Ee,
    166: Ee,
    165: Ee,
    134: ce,
    133: ce,
    132: se,
    131: se,
    138: ue,
    137: ue,
    140: Be,
    139: ze,
    142: He,
    141: Ve,
    146: Ie,
    145: Ie,
    [Vz]: pe,
    [zz]: pe,
    [Bz]: me,
    [Rz]: me,
  },
  dB = {
    109: S,
    103: S,
    100: S,
    97: C,
    83: C,
    76: C,
    91: y,
    43: g,
    37: g,
    22: g,
    16: g,
    15: g,
    9: g,
    123: D,
    122: O,
    152: g,
    148: g,
    153: g,
    154: g,
    155: g,
    156: g,
    [Hz]: C,
    158: g,
    157: g,
    [Uz]: C,
    166: g,
    165: g,
    134: g,
    133: g,
    132: g,
    131: g,
    138: g,
    137: g,
    140: g,
    139: g,
    142: g,
    141: g,
    146: g,
    145: g,
    [Vz]: g,
    [zz]: g,
    [Bz]: g,
    [Rz]: g,
  };
async function fB(e) {
  let { vkFormat: t } = e;
  if (uB[t] === void 0) throw Error(`THREE.KTX2Loader: Unsupported vkFormat: ` + t);
  dB[t] === void 0 && console.warn(`THREE.KTX2Loader: Missing ".type" for vkFormat: ` + t);
  let n;
  e.supercompressionScheme === 2 &&
    ((oB ||= new Promise(async (e) => {
      let t = new Qz();
      (await t.init(), e(t));
    })),
    (n = await oB));
  let r = [];
  for (let i = 0; i < e.levels.length; i++) {
    let a = Math.max(1, e.pixelWidth >> i),
      o = Math.max(1, e.pixelHeight >> i),
      s = e.pixelDepth ? Math.max(1, e.pixelDepth >> i) : 0,
      c = e.levels[i],
      l;
    if (e.supercompressionScheme === 0) l = c.levelData;
    else if (e.supercompressionScheme === 2) l = n.decode(c.levelData, c.uncompressedByteLength);
    else throw Error(`THREE.KTX2Loader: Unsupported supercompressionScheme.`);
    let u;
    ((u =
      dB[t] === 1015
        ? new Float32Array(l.buffer, l.byteOffset, l.byteLength / Float32Array.BYTES_PER_ELEMENT)
        : dB[t] === 1016 || dB[t] === 1012
          ? new Uint16Array(l.buffer, l.byteOffset, l.byteLength / Uint16Array.BYTES_PER_ELEMENT)
          : dB[t] === 35902 || dB[t] === 35899
            ? new Uint32Array(l.buffer, l.byteOffset, l.byteLength / Uint32Array.BYTES_PER_ELEMENT)
            : l),
      r.push({ data: u, width: a, height: o, depth: s }));
  }
  let i = e.levelCount === 0 || r.length > 1,
    a;
  if (cB.has(uB[t]))
    ((a =
      e.pixelDepth === 0
        ? new ta(r[0].data, e.pixelWidth, e.pixelHeight)
        : new kn(r[0].data, e.pixelWidth, e.pixelHeight, e.pixelDepth)),
      (a.minFilter = i ? u : l),
      (a.magFilter = l),
      (a.generateMipmaps = e.levelCount === 0),
      (a.normalized = lB.has(t)));
  else {
    if (e.pixelDepth > 0) throw Error(`THREE.KTX2Loader: Unsupported pixelDepth.`);
    ((a = new Ha(r, e.pixelWidth, e.pixelHeight)), (a.minFilter = i ? m : f), (a.magFilter = f));
  }
  return (
    (a.mipmaps = r),
    (a.type = dB[t]),
    (a.format = uB[t]),
    (a.colorSpace = pB(e)),
    (a.needsUpdate = !0),
    Promise.resolve(a)
  );
}
function pB(e) {
  let t = e.dataFormatDescriptor[0];
  return t.colorPrimaries === 1
    ? t.transferFunction === 2
      ? tt
      : nt
    : t.colorPrimaries === 10
      ? t.transferFunction === 2
        ? eB
        : tB
      : (t.colorPrimaries === 0 ||
          console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),
        ``);
}
function mB(e, t) {
  if (t === 0)
    return (
      console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),
      e
    );
  if (t === 2 || t === 1) {
    let n = e.getIndex();
    if (n === null) {
      let t = [],
        r = e.getAttribute(`position`);
      if (r !== void 0) {
        for (let e = 0; e < r.count; e++) t.push(e);
        (e.setIndex(t), (n = e.getIndex()));
      } else
        return (
          console.error(
            `THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`,
          ),
          e
        );
    }
    let r = n.count - 2,
      i = [];
    if (t === 2) for (let e = 1; e <= r; e++) (i.push(n.getX(0)), i.push(n.getX(e)), i.push(n.getX(e + 1)));
    else
      for (let e = 0; e < r; e++)
        e % 2 == 0
          ? (i.push(n.getX(e)), i.push(n.getX(e + 1)), i.push(n.getX(e + 2)))
          : (i.push(n.getX(e + 2)), i.push(n.getX(e + 1)), i.push(n.getX(e)));
    return (
      i.length / 3 !== r &&
        console.error(
          `THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`,
        ),
      e.setIndex(i),
      e.clearGroups(),
      e
    );
  }
  return (console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`, t), e);
}
function hB(e) {
  let t = new Map(),
    n = new Map(),
    r = e.clone();
  return (
    gB(e, r, function (e, r) {
      (t.set(r, e), n.set(e, r));
    }),
    r.traverse(function (e) {
      if (!e.isSkinnedMesh) return;
      let r = e,
        i = t.get(e),
        a = i.skeleton.bones;
      ((r.skeleton = i.skeleton.clone()),
        r.bindMatrix.copy(i.bindMatrix),
        (r.skeleton.bones = a.map(function (e) {
          return n.get(e);
        })),
        r.bind(r.skeleton, r.bindMatrix));
    }),
    r
  );
}
function gB(e, t, n) {
  n(e, t);
  for (let r = 0; r < e.children.length; r++) gB(e.children[r], t.children[r], n);
}
var _B = class extends ms {
  constructor(e) {
    (super(e),
      (this.dracoLoader = null),
      (this.ktx2Loader = null),
      (this.meshoptDecoder = null),
      (this.pluginCallbacks = []),
      this.register(function (e) {
        return new wB(e);
      }),
      this.register(function (e) {
        return new TB(e);
      }),
      this.register(function (e) {
        return new PB(e);
      }),
      this.register(function (e) {
        return new FB(e);
      }),
      this.register(function (e) {
        return new IB(e);
      }),
      this.register(function (e) {
        return new DB(e);
      }),
      this.register(function (e) {
        return new OB(e);
      }),
      this.register(function (e) {
        return new kB(e);
      }),
      this.register(function (e) {
        return new AB(e);
      }),
      this.register(function (e) {
        return new CB(e);
      }),
      this.register(function (e) {
        return new jB(e);
      }),
      this.register(function (e) {
        return new EB(e);
      }),
      this.register(function (e) {
        return new NB(e);
      }),
      this.register(function (e) {
        return new MB(e);
      }),
      this.register(function (e) {
        return new xB(e);
      }),
      this.register(function (e) {
        return new LB(e, bB.EXT_MESHOPT_COMPRESSION);
      }),
      this.register(function (e) {
        return new LB(e, bB.KHR_MESHOPT_COMPRESSION);
      }),
      this.register(function (e) {
        return new RB(e);
      }));
  }
  load(e, t, n, r) {
    let i = this,
      a;
    if (this.resourcePath !== ``) a = this.resourcePath;
    else if (this.path !== ``) {
      let t = qs.extractUrlBase(e);
      a = qs.resolveURL(t, this.path);
    } else a = qs.extractUrlBase(e);
    this.manager.itemStart(e);
    let o = function (t) {
        (r ? r(t) : console.error(t), i.manager.itemError(e), i.manager.itemEnd(e));
      },
      s = new _s(this.manager);
    (s.setPath(this.path),
      s.setResponseType(`arraybuffer`),
      s.setRequestHeader(this.requestHeader),
      s.setWithCredentials(this.withCredentials),
      s.load(
        e,
        function (n) {
          try {
            i.parse(
              n,
              a,
              function (n) {
                (t(n), i.manager.itemEnd(e));
              },
              o,
            );
          } catch (e) {
            o(e);
          }
        },
        n,
        o,
      ));
  }
  setDRACOLoader(e) {
    return ((this.dracoLoader = e), this);
  }
  setKTX2Loader(e) {
    return ((this.ktx2Loader = e), this);
  }
  setMeshoptDecoder(e) {
    return ((this.meshoptDecoder = e), this);
  }
  register(e) {
    return (this.pluginCallbacks.indexOf(e) === -1 && this.pluginCallbacks.push(e), this);
  }
  unregister(e) {
    return (
      this.pluginCallbacks.indexOf(e) !== -1 &&
        this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e), 1),
      this
    );
  }
  parse(e, t, n, r) {
    let i,
      a = {},
      o = {},
      s = new TextDecoder();
    if (typeof e == `string`) i = JSON.parse(e);
    else if (e instanceof ArrayBuffer) {
      if (s.decode(new Uint8Array(e, 0, 4)) === zB) {
        try {
          a[bB.KHR_BINARY_GLTF] = new HB(e);
        } catch (e) {
          r && r(e);
          return;
        }
        i = JSON.parse(a[bB.KHR_BINARY_GLTF].content);
      } else i = JSON.parse(s.decode(e));
    } else i = e;
    if (i.asset === void 0 || i.asset.version[0] < 2) {
      r && r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));
      return;
    }
    let c = new mV(i, {
      path: t || this.resourcePath || ``,
      crossOrigin: this.crossOrigin,
      requestHeader: this.requestHeader,
      manager: this.manager,
      ktx2Loader: this.ktx2Loader,
      meshoptDecoder: this.meshoptDecoder,
    });
    c.fileLoader.setRequestHeader(this.requestHeader);
    for (let e = 0; e < this.pluginCallbacks.length; e++) {
      let t = this.pluginCallbacks[e](c);
      (t.name || console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),
        (o[t.name] = t),
        (a[t.name] = !0));
    }
    if (i.extensionsUsed)
      for (let e = 0; e < i.extensionsUsed.length; ++e) {
        let t = i.extensionsUsed[e],
          n = i.extensionsRequired || [];
        switch (t) {
          case bB.KHR_MATERIALS_UNLIT:
            a[t] = new SB();
            break;
          case bB.KHR_DRACO_MESH_COMPRESSION:
            a[t] = new UB(i, this.dracoLoader);
            break;
          case bB.KHR_TEXTURE_TRANSFORM:
            a[t] = new WB();
            break;
          case bB.KHR_MESH_QUANTIZATION:
            a[t] = new GB();
            break;
          default:
            n.indexOf(t) >= 0 &&
              o[t] === void 0 &&
              console.warn(`THREE.GLTFLoader: Unknown extension "` + t + `".`);
        }
      }
    (c.setExtensions(a), c.setPlugins(o), c.parse(n, r));
  }
  parseAsync(e, t) {
    let n = this;
    return new Promise(function (r, i) {
      n.parse(e, t, r, i);
    });
  }
};
function vB() {
  let e = {};
  return {
    get: function (t) {
      return e[t];
    },
    add: function (t, n) {
      e[t] = n;
    },
    remove: function (t) {
      delete e[t];
    },
    removeAll: function () {
      e = {};
    },
  };
}
function yB(e, t, n) {
  let r = e.json.materials[t];
  return r.extensions && r.extensions[n] ? r.extensions[n] : null;
}
var bB = {
    KHR_BINARY_GLTF: `KHR_binary_glTF`,
    KHR_DRACO_MESH_COMPRESSION: `KHR_draco_mesh_compression`,
    KHR_LIGHTS_PUNCTUAL: `KHR_lights_punctual`,
    KHR_MATERIALS_CLEARCOAT: `KHR_materials_clearcoat`,
    KHR_MATERIALS_DISPERSION: `KHR_materials_dispersion`,
    KHR_MATERIALS_IOR: `KHR_materials_ior`,
    KHR_MATERIALS_SHEEN: `KHR_materials_sheen`,
    KHR_MATERIALS_SPECULAR: `KHR_materials_specular`,
    KHR_MATERIALS_TRANSMISSION: `KHR_materials_transmission`,
    KHR_MATERIALS_IRIDESCENCE: `KHR_materials_iridescence`,
    KHR_MATERIALS_ANISOTROPY: `KHR_materials_anisotropy`,
    KHR_MATERIALS_UNLIT: `KHR_materials_unlit`,
    KHR_MATERIALS_VOLUME: `KHR_materials_volume`,
    KHR_TEXTURE_BASISU: `KHR_texture_basisu`,
    KHR_TEXTURE_TRANSFORM: `KHR_texture_transform`,
    KHR_MESH_QUANTIZATION: `KHR_mesh_quantization`,
    KHR_MATERIALS_EMISSIVE_STRENGTH: `KHR_materials_emissive_strength`,
    EXT_MATERIALS_BUMP: `EXT_materials_bump`,
    EXT_TEXTURE_WEBP: `EXT_texture_webp`,
    EXT_TEXTURE_AVIF: `EXT_texture_avif`,
    EXT_MESHOPT_COMPRESSION: `EXT_meshopt_compression`,
    KHR_MESHOPT_COMPRESSION: `KHR_meshopt_compression`,
    EXT_MESH_GPU_INSTANCING: `EXT_mesh_gpu_instancing`,
  },
  xB = class {
    constructor(e) {
      ((this.parser = e), (this.name = bB.KHR_LIGHTS_PUNCTUAL), (this.cache = { refs: {}, uses: {} }));
    }
    _markDefs() {
      let e = this.parser,
        t = this.parser.json.nodes || [];
      for (let n = 0, r = t.length; n < r; n++) {
        let r = t[n];
        r.extensions &&
          r.extensions[this.name] &&
          r.extensions[this.name].light !== void 0 &&
          e._addNodeRef(this.cache, r.extensions[this.name].light);
      }
    }
    _loadLight(e) {
      let t = this.parser,
        n = `light:` + e,
        r = t.cache.get(n);
      if (r) return r;
      let i = t.json,
        a = (((i.extensions && i.extensions[this.name]) || {}).lights || [])[e],
        o,
        s = new dr(16777215);
      a.color !== void 0 && s.setRGB(a.color[0], a.color[1], a.color[2], nt);
      let c = a.range === void 0 ? 0 : a.range;
      switch (a.type) {
        case `directional`:
          ((o = new Hs(s)), o.target.position.set(0, 0, -1), o.add(o.target));
          break;
        case `point`:
          ((o = new zs(s)), (o.distance = c));
          break;
        case `spot`:
          ((o = new Ls(s)),
            (o.distance = c),
            (a.spot = a.spot || {}),
            (a.spot.innerConeAngle = a.spot.innerConeAngle === void 0 ? 0 : a.spot.innerConeAngle),
            (a.spot.outerConeAngle = a.spot.outerConeAngle === void 0 ? Math.PI / 4 : a.spot.outerConeAngle),
            (o.angle = a.spot.outerConeAngle),
            (o.penumbra = 1 - a.spot.innerConeAngle / a.spot.outerConeAngle),
            o.target.position.set(0, 0, -1),
            o.add(o.target));
          break;
        default:
          throw Error(`THREE.GLTFLoader: Unexpected light type: ` + a.type);
      }
      return (
        o.position.set(0, 0, 0),
        oV(o, a),
        a.intensity !== void 0 && (o.intensity = a.intensity),
        (o.name = t.createUniqueName(a.name || `light_` + e)),
        (r = Promise.resolve(o)),
        t.cache.add(n, r),
        r
      );
    }
    getDependency(e, t) {
      if (e === `light`) return this._loadLight(t);
    }
    createNodeAttachment(e) {
      let t = this,
        n = this.parser,
        r = n.json.nodes[e],
        i = ((r.extensions && r.extensions[this.name]) || {}).light;
      return i === void 0
        ? null
        : this._loadLight(i).then(function (e) {
            return n._getNodeRef(t.cache, i, e);
          });
    }
  },
  SB = class {
    constructor() {
      this.name = bB.KHR_MATERIALS_UNLIT;
    }
    getMaterialType() {
      return ki;
    }
    extendParams(e, t, n) {
      let r = [];
      ((e.color = new dr(1, 1, 1)), (e.opacity = 1));
      let i = t.pbrMetallicRoughness;
      if (i) {
        if (Array.isArray(i.baseColorFactor)) {
          let t = i.baseColorFactor;
          (e.color.setRGB(t[0], t[1], t[2], nt), (e.opacity = t[3]));
        }
        i.baseColorTexture !== void 0 && r.push(n.assignTexture(e, `map`, i.baseColorTexture, tt));
      }
      return Promise.all(r);
    }
  },
  CB = class {
    constructor(e) {
      ((this.parser = e), (this.name = bB.KHR_MATERIALS_EMISSIVE_STRENGTH));
    }
    extendMaterialParams(e, t) {
      let n = yB(this.parser, e, this.name);
      return (
        n === null || (n.emissiveStrength !== void 0 && (t.emissiveIntensity = n.emissiveStrength)),
        Promise.resolve()
      );
    }
  },
  wB = class {
    constructor(e) {
      ((this.parser = e), (this.name = bB.KHR_MATERIALS_CLEARCOAT));
    }
    getMaterialType(e) {
      return yB(this.parser, e, this.name) === null ? null : Mo;
    }
    extendMaterialParams(e, t) {
      let n = yB(this.parser, e, this.name);
      if (n === null) return Promise.resolve();
      let r = [];
      if (
        (n.clearcoatFactor !== void 0 && (t.clearcoat = n.clearcoatFactor),
        n.clearcoatTexture !== void 0 &&
          r.push(this.parser.assignTexture(t, `clearcoatMap`, n.clearcoatTexture)),
        n.clearcoatRoughnessFactor !== void 0 && (t.clearcoatRoughness = n.clearcoatRoughnessFactor),
        n.clearcoatRoughnessTexture !== void 0 &&
          r.push(this.parser.assignTexture(t, `clearcoatRoughnessMap`, n.clearcoatRoughnessTexture)),
        n.clearcoatNormalTexture !== void 0 &&
          (r.push(this.parser.assignTexture(t, `clearcoatNormalMap`, n.clearcoatNormalTexture)),
          n.clearcoatNormalTexture.scale !== void 0))
      ) {
        let e = n.clearcoatNormalTexture.scale;
        t.clearcoatNormalScale = new on(e, e);
      }
      return Promise.all(r);
    }
  },
  TB = class {
    constructor(e) {
      ((this.parser = e), (this.name = bB.KHR_MATERIALS_DISPERSION));
    }
    getMaterialType(e) {
      return yB(this.parser, e, this.name) === null ? null : Mo;
    }
    extendMaterialParams(e, t) {
      let n = yB(this.parser, e, this.name);
      return (n === null || (t.dispersion = n.dispersion === void 0 ? 0 : n.dispersion), Promise.resolve());
    }
  },
  EB = class {
    constructor(e) {
      ((this.parser = e), (this.name = bB.KHR_MATERIALS_IRIDESCENCE));
    }
    getMaterialType(e) {
      return yB(this.parser, e, this.name) === null ? null : Mo;
    }
    extendMaterialParams(e, t) {
      let n = yB(this.parser, e, this.name);
      if (n === null) return Promise.resolve();
      let r = [];
      return (
        n.iridescenceFactor !== void 0 && (t.iridescence = n.iridescenceFactor),
        n.iridescenceTexture !== void 0 &&
          r.push(this.parser.assignTexture(t, `iridescenceMap`, n.iridescenceTexture)),
        n.iridescenceIor !== void 0 && (t.iridescenceIOR = n.iridescenceIor),
        t.iridescenceThicknessRange === void 0 && (t.iridescenceThicknessRange = [100, 400]),
        n.iridescenceThicknessMinimum !== void 0 &&
          (t.iridescenceThicknessRange[0] = n.iridescenceThicknessMinimum),
        n.iridescenceThicknessMaximum !== void 0 &&
          (t.iridescenceThicknessRange[1] = n.iridescenceThicknessMaximum),
        n.iridescenceThicknessTexture !== void 0 &&
          r.push(this.parser.assignTexture(t, `iridescenceThicknessMap`, n.iridescenceThicknessTexture)),
        Promise.all(r)
      );
    }
  },
  DB = class {
    constructor(e) {
      ((this.parser = e), (this.name = bB.KHR_MATERIALS_SHEEN));
    }
    getMaterialType(e) {
      return yB(this.parser, e, this.name) === null ? null : Mo;
    }
    extendMaterialParams(e, t) {
      let n = yB(this.parser, e, this.name);
      if (n === null) return Promise.resolve();
      let r = [];
      if (
        ((t.sheenColor = new dr(0, 0, 0)),
        (t.sheenRoughness = 0),
        (t.sheen = 1),
        n.sheenColorFactor !== void 0)
      ) {
        let e = n.sheenColorFactor;
        t.sheenColor.setRGB(e[0], e[1], e[2], nt);
      }
      return (
        n.sheenRoughnessFactor !== void 0 && (t.sheenRoughness = n.sheenRoughnessFactor),
        n.sheenColorTexture !== void 0 &&
          r.push(this.parser.assignTexture(t, `sheenColorMap`, n.sheenColorTexture, tt)),
        n.sheenRoughnessTexture !== void 0 &&
          r.push(this.parser.assignTexture(t, `sheenRoughnessMap`, n.sheenRoughnessTexture)),
        Promise.all(r)
      );
    }
  },
  OB = class {
    constructor(e) {
      ((this.parser = e), (this.name = bB.KHR_MATERIALS_TRANSMISSION));
    }
    getMaterialType(e) {
      return yB(this.parser, e, this.name) === null ? null : Mo;
    }
    extendMaterialParams(e, t) {
      let n = yB(this.parser, e, this.name);
      if (n === null) return Promise.resolve();
      let r = [];
      return (
        n.transmissionFactor !== void 0 && (t.transmission = n.transmissionFactor),
        n.transmissionTexture !== void 0 &&
          r.push(this.parser.assignTexture(t, `transmissionMap`, n.transmissionTexture)),
        Promise.all(r)
      );
    }
  },
  kB = class {
    constructor(e) {
      ((this.parser = e), (this.name = bB.KHR_MATERIALS_VOLUME));
    }
    getMaterialType(e) {
      return yB(this.parser, e, this.name) === null ? null : Mo;
    }
    extendMaterialParams(e, t) {
      let n = yB(this.parser, e, this.name);
      if (n === null) return Promise.resolve();
      let r = [];
      ((t.thickness = n.thicknessFactor === void 0 ? 0 : n.thicknessFactor),
        n.thicknessTexture !== void 0 &&
          r.push(this.parser.assignTexture(t, `thicknessMap`, n.thicknessTexture)),
        (t.attenuationDistance = n.attenuationDistance || 1 / 0));
      let i = n.attenuationColor || [1, 1, 1];
      return ((t.attenuationColor = new dr().setRGB(i[0], i[1], i[2], nt)), Promise.all(r));
    }
  },
  AB = class {
    constructor(e) {
      ((this.parser = e), (this.name = bB.KHR_MATERIALS_IOR));
    }
    getMaterialType(e) {
      return yB(this.parser, e, this.name) === null ? null : Mo;
    }
    extendMaterialParams(e, t) {
      let n = yB(this.parser, e, this.name);
      return n === null
        ? Promise.resolve()
        : ((t.ior = n.ior === void 0 ? 1.5 : n.ior), t.ior === 0 && (t.ior = 1e3), Promise.resolve());
    }
  },
  jB = class {
    constructor(e) {
      ((this.parser = e), (this.name = bB.KHR_MATERIALS_SPECULAR));
    }
    getMaterialType(e) {
      return yB(this.parser, e, this.name) === null ? null : Mo;
    }
    extendMaterialParams(e, t) {
      let n = yB(this.parser, e, this.name);
      if (n === null) return Promise.resolve();
      let r = [];
      ((t.specularIntensity = n.specularFactor === void 0 ? 1 : n.specularFactor),
        n.specularTexture !== void 0 &&
          r.push(this.parser.assignTexture(t, `specularIntensityMap`, n.specularTexture)));
      let i = n.specularColorFactor || [1, 1, 1];
      return (
        (t.specularColor = new dr().setRGB(i[0], i[1], i[2], nt)),
        n.specularColorTexture !== void 0 &&
          r.push(this.parser.assignTexture(t, `specularColorMap`, n.specularColorTexture, tt)),
        Promise.all(r)
      );
    }
  },
  MB = class {
    constructor(e) {
      ((this.parser = e), (this.name = bB.EXT_MATERIALS_BUMP));
    }
    getMaterialType(e) {
      return yB(this.parser, e, this.name) === null ? null : Mo;
    }
    extendMaterialParams(e, t) {
      let n = yB(this.parser, e, this.name);
      if (n === null) return Promise.resolve();
      let r = [];
      return (
        (t.bumpScale = n.bumpFactor === void 0 ? 1 : n.bumpFactor),
        n.bumpTexture !== void 0 && r.push(this.parser.assignTexture(t, `bumpMap`, n.bumpTexture)),
        Promise.all(r)
      );
    }
  },
  NB = class {
    constructor(e) {
      ((this.parser = e), (this.name = bB.KHR_MATERIALS_ANISOTROPY));
    }
    getMaterialType(e) {
      return yB(this.parser, e, this.name) === null ? null : Mo;
    }
    extendMaterialParams(e, t) {
      let n = yB(this.parser, e, this.name);
      if (n === null) return Promise.resolve();
      let r = [];
      return (
        n.anisotropyStrength !== void 0 && (t.anisotropy = n.anisotropyStrength),
        n.anisotropyRotation !== void 0 && (t.anisotropyRotation = n.anisotropyRotation),
        n.anisotropyTexture !== void 0 &&
          r.push(this.parser.assignTexture(t, `anisotropyMap`, n.anisotropyTexture)),
        Promise.all(r)
      );
    }
  },
  PB = class {
    constructor(e) {
      ((this.parser = e), (this.name = bB.KHR_TEXTURE_BASISU));
    }
    loadTexture(e) {
      let t = this.parser,
        n = t.json,
        r = n.textures[e];
      if (!r.extensions || !r.extensions[this.name]) return null;
      let i = r.extensions[this.name],
        a = t.options.ktx2Loader;
      if (!a) {
        if (n.extensionsRequired && n.extensionsRequired.indexOf(this.name) >= 0)
          throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);
        return null;
      }
      return t.loadTextureImage(e, i.source, a);
    }
  },
  FB = class {
    constructor(e) {
      ((this.parser = e), (this.name = bB.EXT_TEXTURE_WEBP));
    }
    loadTexture(e) {
      let t = this.name,
        n = this.parser,
        r = n.json,
        i = r.textures[e];
      if (!i.extensions || !i.extensions[t]) return null;
      let a = i.extensions[t],
        o = r.images[a.source],
        s = n.textureLoader;
      if (o.uri) {
        let e = n.options.manager.getHandler(o.uri);
        e !== null && (s = e);
      }
      return n.loadTextureImage(e, a.source, s);
    }
  },
  IB = class {
    constructor(e) {
      ((this.parser = e), (this.name = bB.EXT_TEXTURE_AVIF));
    }
    loadTexture(e) {
      let t = this.name,
        n = this.parser,
        r = n.json,
        i = r.textures[e];
      if (!i.extensions || !i.extensions[t]) return null;
      let a = i.extensions[t],
        o = r.images[a.source],
        s = n.textureLoader;
      if (o.uri) {
        let e = n.options.manager.getHandler(o.uri);
        e !== null && (s = e);
      }
      return n.loadTextureImage(e, a.source, s);
    }
  },
  LB = class {
    constructor(e, t) {
      ((this.name = t), (this.parser = e));
    }
    loadBufferView(e) {
      let t = this.parser.json,
        n = t.bufferViews[e];
      if (n.extensions && n.extensions[this.name]) {
        let e = n.extensions[this.name],
          r = this.parser.getDependency(`buffer`, e.buffer),
          i = this.parser.options.meshoptDecoder;
        if (!i || !i.supported) {
          if (t.extensionsRequired && t.extensionsRequired.indexOf(this.name) >= 0)
            throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);
          return null;
        }
        return r.then(function (t) {
          let n = e.byteOffset || 0,
            r = e.byteLength || 0,
            a = e.count,
            o = e.byteStride,
            s = new Uint8Array(t, n, r);
          return i.decodeGltfBufferAsync
            ? i.decodeGltfBufferAsync(a, o, s, e.mode, e.filter).then(function (e) {
                return e.buffer;
              })
            : i.ready.then(function () {
                let t = new ArrayBuffer(a * o);
                return (i.decodeGltfBuffer(new Uint8Array(t), a, o, s, e.mode, e.filter), t);
              });
        });
      }
      return null;
    }
  },
  RB = class {
    constructor(e) {
      ((this.name = bB.EXT_MESH_GPU_INSTANCING), (this.parser = e));
    }
    createNodeMesh(e) {
      let t = this.parser.json,
        n = t.nodes[e];
      if (!n.extensions || !n.extensions[this.name] || n.mesh === void 0) return null;
      let r = t.meshes[n.mesh];
      for (let e of r.primitives)
        if (
          e.mode !== YB.TRIANGLES &&
          e.mode !== YB.TRIANGLE_STRIP &&
          e.mode !== YB.TRIANGLE_FAN &&
          e.mode !== void 0
        )
          return null;
      let i = n.extensions[this.name].attributes,
        a = [],
        o = {};
      for (let e in i) a.push(this.parser.getDependency(`accessor`, i[e]).then((t) => ((o[e] = t), o[e])));
      return a.length < 1
        ? null
        : (a.push(this.parser.createNodeMesh(e)),
          Promise.all(a).then((e) => {
            let t = e.pop(),
              n = t.isGroup ? t.children : [t],
              r = e[0].count,
              i = [];
            for (let e of n) {
              let t = new An(),
                n = new N(),
                a = new sn(),
                s = new N(1, 1, 1),
                c = new pa(e.geometry, e.material, r);
              for (let e = 0; e < r; e++)
                (o.TRANSLATION && n.fromBufferAttribute(o.TRANSLATION, e),
                  o.ROTATION && a.fromBufferAttribute(o.ROTATION, e),
                  o.SCALE && s.fromBufferAttribute(o.SCALE, e),
                  c.setMatrixAt(e, t.compose(n, a, s)));
              let l = null;
              for (let e in o)
                if (e === `_COLOR_0`) {
                  let t = o[e];
                  c.instanceColor = new aa(t.array, t.itemSize, t.normalized);
                } else if (e !== `TRANSLATION` && e !== `ROTATION` && e !== `SCALE`) {
                  if (l === null) {
                    let e = c.geometry;
                    ((l = new pi()), (l.name = e.name));
                    for (let t in e.attributes) l.setAttribute(t, e.attributes[t]);
                    for (let t in e.morphAttributes) l.morphAttributes[t] = e.morphAttributes[t];