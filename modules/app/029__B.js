// bytes 1054552-1074862 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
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
                    (e.index !== null && l.setIndex(e.index),
                      (l.morphTargetsRelative = e.morphTargetsRelative));
                    for (let t of e.groups) l.addGroup(t.start, t.count, t.materialIndex);
                    (e.boundingBox !== null && (l.boundingBox = e.boundingBox.clone()),
                      e.boundingSphere !== null && (l.boundingSphere = e.boundingSphere.clone()),
                      (l.drawRange.start = e.drawRange.start),
                      (l.drawRange.count = e.drawRange.count),
                      (l.userData = Object.assign({}, e.userData)),
                      (c.geometry = l));
                  }
                  let t = o[e];
                  l.setAttribute(e, new aa(t.array, t.itemSize, t.normalized));
                }
              (rr.prototype.copy.call(c, e), this.parser.assignFinalMaterial(c), i.push(c));
            }
            return t.isGroup ? (t.clear(), t.add(...i), t) : i[0];
          }));
    }
  },
  zB = `glTF`,
  BB = 12,
  VB = { JSON: 1313821514, BIN: 5130562 },
  HB = class {
    constructor(e) {
      ((this.name = bB.KHR_BINARY_GLTF), (this.content = null), (this.body = null));
      let t = new DataView(e, 0, BB),
        n = new TextDecoder();
      if (
        ((this.header = {
          magic: n.decode(new Uint8Array(e.slice(0, 4))),
          version: t.getUint32(4, !0),
          length: t.getUint32(8, !0),
        }),
        this.header.magic !== zB)
      )
        throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);
      if (this.header.version < 2) throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);
      let r = this.header.length - BB,
        i = new DataView(e, BB),
        a = 0;
      for (; a < r;) {
        let t = i.getUint32(a, !0);
        a += 4;
        let r = i.getUint32(a, !0);
        if (((a += 4), r === VB.JSON)) {
          let r = new Uint8Array(e, BB + a, t);
          this.content = n.decode(r);
        } else if (r === VB.BIN) {
          let n = BB + a;
          this.body = e.slice(n, n + t);
        }
        a += t;
      }
      if (this.content === null) throw Error(`THREE.GLTFLoader: JSON content not found.`);
    }
  },
  UB = class {
    constructor(e, t) {
      if (!t) throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);
      ((this.name = bB.KHR_DRACO_MESH_COMPRESSION),
        (this.json = e),
        (this.dracoLoader = t),
        this.dracoLoader.preload());
    }
    decodePrimitive(e, t) {
      let n = this.json,
        r = this.dracoLoader,
        i = e.extensions[this.name].bufferView,
        a = e.extensions[this.name].attributes,
        o = {},
        s = {},
        c = {};
      for (let e in a) {
        let t = eV[e] || e.toLowerCase();
        o[t] = a[e];
      }
      for (let t in e.attributes) {
        let r = eV[t] || t.toLowerCase();
        if (a[t] !== void 0) {
          let i = n.accessors[e.attributes[t]];
          ((c[r] = XB[i.componentType].name), (s[r] = i.normalized === !0));
        }
      }
      return t.getDependency(`bufferView`, i).then(function (e) {
        return new Promise(function (t, n) {
          r.decodeDracoFile(
            e,
            function (e) {
              for (let t in e.attributes) {
                let n = e.attributes[t],
                  r = s[t];
                r !== void 0 && (n.normalized = r);
              }
              t(e);
            },
            o,
            c,
            nt,
            n,
          );
        });
      });
    }
  },
  WB = class {
    constructor() {
      this.name = bB.KHR_TEXTURE_TRANSFORM;
    }
    extendTexture(e, t) {
      if (
        (t.texCoord === void 0 || t.texCoord === e.channel) &&
        t.offset === void 0 &&
        t.rotation === void 0 &&
        t.scale === void 0
      )
        return e;
      if (
        ((e = e.clone()),
        t.texCoord !== void 0 && (e.channel = t.texCoord),
        t.offset !== void 0 && e.offset.fromArray(t.offset),
        t.rotation !== void 0 && (e.rotation = t.rotation),
        t.scale !== void 0 && e.repeat.fromArray(t.scale),
        t.rotation !== void 0)
      ) {
        let t = Math.cos(e.rotation),
          n = Math.sin(e.rotation);
        (e.matrix.set(
          e.repeat.x * t,
          e.repeat.y * n,
          e.offset.x,
          -e.repeat.x * n,
          e.repeat.y * t,
          e.offset.y,
          0,
          0,
          1,
        ),
          (e.matrixAutoUpdate = !1));
      }
      return ((e.needsUpdate = !0), e);
    }
  },
  GB = class {
    constructor() {
      this.name = bB.KHR_MESH_QUANTIZATION;
    }
  },
  KB = class extends Wo {
    constructor(e, t, n, r) {
      super(e, t, n, r);
    }
    copySampleValue_(e) {
      let t = this.resultBuffer,
        n = this.sampleValues,
        r = this.valueSize,
        i = e * r * 3 + r;
      for (let e = 0; e !== r; e++) t[e] = n[i + e];
      return t;
    }
    interpolate_(e, t, n, r) {
      let i = this.resultBuffer,
        a = this.sampleValues,
        o = this.valueSize,
        s = o * 2,
        c = o * 3,
        l = r - t,
        u = (n - t) / l,
        d = u * u,
        f = d * u,
        p = e * c,
        m = p - c,
        h = -2 * f + 3 * d,
        g = f - d,
        _ = 1 - h,
        v = g - d + u;
      for (let e = 0; e !== o; e++) {
        let t = a[m + e + o],
          n = a[m + e + s] * l,
          r = a[p + e + o],
          c = a[p + e] * l;
        i[e] = _ * t + v * n + h * r + g * c;
      }
      return i;
    }
  },
  qB = new sn(),
  JB = class extends KB {
    interpolate_(e, t, n, r) {
      let i = super.interpolate_(e, t, n, r);
      return (qB.fromArray(i).normalize().toArray(i), i);
    }
  },
  YB = {
    FLOAT: 5126,
    FLOAT_MAT3: 35675,
    FLOAT_MAT4: 35676,
    FLOAT_VEC2: 35664,
    FLOAT_VEC3: 35665,
    FLOAT_VEC4: 35666,
    LINEAR: 9729,
    REPEAT: 10497,
    SAMPLER_2D: 35678,
    POINTS: 0,
    LINES: 1,
    LINE_LOOP: 2,
    LINE_STRIP: 3,
    TRIANGLES: 4,
    TRIANGLE_STRIP: 5,
    TRIANGLE_FAN: 6,
    UNSIGNED_BYTE: 5121,
    UNSIGNED_SHORT: 5123,
  },
  XB = {
    5120: Int8Array,
    5121: Uint8Array,
    5122: Int16Array,
    5123: Uint16Array,
    5125: Uint32Array,
    5126: Float32Array,
  },
  ZB = { 9728: l, 9729: f, 9984: u, 9985: p, 9986: d, 9987: m },
  QB = { 33071: s, 33648: c, 10497: o },
  $B = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT2: 4, MAT3: 9, MAT4: 16 },
  eV = {
    POSITION: `position`,
    NORMAL: `normal`,
    TANGENT: `tangent`,
    TEXCOORD_0: `uv`,
    TEXCOORD_1: `uv1`,
    TEXCOORD_2: `uv2`,
    TEXCOORD_3: `uv3`,
    COLOR_0: `color`,
    WEIGHTS_0: `skinWeight`,
    JOINTS_0: `skinIndex`,
  },
  tV = { scale: `scale`, translation: `position`, rotation: `quaternion`, weights: `morphTargetInfluences` },
  nV = { CUBICSPLINE: void 0, LINEAR: qe, STEP: Ke },
  rV = { OPAQUE: `OPAQUE`, MASK: `MASK`, BLEND: `BLEND` };
