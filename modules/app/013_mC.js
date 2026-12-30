// bytes 464252-478542 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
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
