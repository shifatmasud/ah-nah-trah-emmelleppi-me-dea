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
function iV(e) {
  return (
    e.DefaultMaterial === void 0 &&
      (e.DefaultMaterial = new jo({
        color: 16777215,
        emissive: 0,
        metalness: 1,
        roughness: 1,
        transparent: !1,
        depthTest: !0,
        side: 0,
      })),
    e.DefaultMaterial
  );
}
function aV(e, t, n) {
  for (let r in n.extensions)
    e[r] === void 0 &&
      ((t.userData.gltfExtensions = t.userData.gltfExtensions || {}),
      (t.userData.gltfExtensions[r] = n.extensions[r]));
}
function oV(e, t) {
  t.extras !== void 0 &&
    (typeof t.extras == `object`
      ? Object.assign(e.userData, t.extras)
      : console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, ` + t.extras));
}
function sV(e, t, n) {
  let r = !1,
    i = !1,
    a = !1;
  for (let e = 0, n = t.length; e < n; e++) {
    let n = t[e];
    if (
      (n.POSITION !== void 0 && (r = !0),
      n.NORMAL !== void 0 && (i = !0),
      n.COLOR_0 !== void 0 && (a = !0),
      r && i && a)
    )
      break;
  }
  if (!r && !i && !a) return Promise.resolve(e);
  let o = [],
    s = [],
    c = [];
  for (let l = 0, u = t.length; l < u; l++) {
    let u = t[l];
    if (r) {
      let t = u.POSITION === void 0 ? e.attributes.position : n.getDependency(`accessor`, u.POSITION);
      o.push(t);
    }
    if (i) {
      let t = u.NORMAL === void 0 ? e.attributes.normal : n.getDependency(`accessor`, u.NORMAL);
      s.push(t);
    }
    if (a) {
      let t = u.COLOR_0 === void 0 ? e.attributes.color : n.getDependency(`accessor`, u.COLOR_0);
      c.push(t);
    }
  }
  return Promise.all([Promise.all(o), Promise.all(s), Promise.all(c)]).then(function (t) {
    let n = t[0],
      o = t[1],
      s = t[2];
    return (
      r && (e.morphAttributes.position = n),
      i && (e.morphAttributes.normal = o),
      a && (e.morphAttributes.color = s),
      (e.morphTargetsRelative = !0),
      e
    );
  });
}
function cV(e, t) {
  if ((e.updateMorphTargets(), t.weights !== void 0))
    for (let n = 0, r = t.weights.length; n < r; n++) e.morphTargetInfluences[n] = t.weights[n];
  if (t.extras && Array.isArray(t.extras.targetNames)) {
    let n = t.extras.targetNames;
    if (e.morphTargetInfluences.length === n.length) {
      e.morphTargetDictionary = {};
      for (let t = 0, r = n.length; t < r; t++) e.morphTargetDictionary[n[t]] = t;
    } else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`);
  }
}
function lV(e) {
  let t,
    n = e.extensions && e.extensions[bB.KHR_DRACO_MESH_COMPRESSION];
  if (
    ((t = n
      ? `draco:` + n.bufferView + `:` + n.indices + `:` + uV(n.attributes)
      : e.indices + `:` + uV(e.attributes) + `:` + e.mode),
    e.targets !== void 0)
  )
    for (let n = 0, r = e.targets.length; n < r; n++) t += `:` + uV(e.targets[n]);
  return t;
}
function uV(e) {
  let t = ``,
    n = Object.keys(e).sort();
  for (let r = 0, i = n.length; r < i; r++) t += n[r] + `:` + e[n[r]] + `;`;
  return t;
}
function dV(e) {
  switch (e) {
    case Int8Array:
      return 1 / 127;
    case Uint8Array:
      return 1 / 255;
    case Int16Array:
      return 1 / 32767;
    case Uint16Array:
      return 1 / 65535;
    default:
      throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`);
  }
}
function fV(e) {
  return e.search(/\.jpe?g($|\?)/i) > 0 || e.search(/^data\:image\/jpeg/) === 0
    ? `image/jpeg`
    : e.search(/\.webp($|\?)/i) > 0 || e.search(/^data\:image\/webp/) === 0
      ? `image/webp`
      : e.search(/\.ktx2($|\?)/i) > 0 || e.search(/^data\:image\/ktx2/) === 0
        ? `image/ktx2`
        : `image/png`;
}
var pV = new An(),
  mV = class {
    constructor(e = {}, t = {}) {
      ((this.json = e),
        (this.extensions = {}),
        (this.plugins = {}),
        (this.options = t),
        (this.cache = new vB()),
        (this.associations = new Map()),
        (this.primitiveCache = {}),
        (this.nodeCache = {}),
        (this.meshCache = { refs: {}, uses: {} }),
        (this.cameraCache = { refs: {}, uses: {} }),
        (this.lightCache = { refs: {}, uses: {} }),
        (this.sourceCache = {}),
        (this.textureCache = {}),
        (this.nodeNamesUsed = {}));
      let n = !1,
        r = -1,
        i = !1,
        a = -1;
      if (typeof navigator < `u` && navigator.userAgent !== void 0) {
        let e = navigator.userAgent;
        n = /^((?!chrome|android).)*safari/i.test(e) === !0;
        let t = e.match(/Version\/(\d+)/);
        ((r = n && t ? parseInt(t[1], 10) : -1),
          (i = e.indexOf(`Firefox`) > -1),
          (a = i ? e.match(/Firefox\/([0-9]+)\./)[1] : -1));
      }
      ((this.textureLoader =
        typeof createImageBitmap > `u` || (n && r < 17) || (i && a < 98)
          ? new xs(this.options.manager)
          : new Ys(this.options.manager)),
        this.textureLoader.setCrossOrigin(this.options.crossOrigin),
        this.textureLoader.setRequestHeader(this.options.requestHeader),
        (this.fileLoader = new _s(this.options.manager)),
        this.fileLoader.setResponseType(`arraybuffer`),
        this.options.crossOrigin === `use-credentials` && this.fileLoader.setWithCredentials(!0));
    }
    setExtensions(e) {
      this.extensions = e;
    }
    setPlugins(e) {
      this.plugins = e;
    }
    parse(e, t) {
      let n = this,
        r = this.json,
        i = this.extensions;
      (this.cache.removeAll(),
        (this.nodeCache = {}),
        this._invokeAll(function (e) {
          return e._markDefs && e._markDefs();
        }),
        Promise.all(
          this._invokeAll(function (e) {
            return e.beforeRoot && e.beforeRoot();
          }),
        )
          .then(function () {
            return Promise.all([
              n.getDependencies(`scene`),
              n.getDependencies(`animation`),
              n.getDependencies(`camera`),
            ]);
          })
          .then(function (t) {
            let a = {
              scene: t[0][r.scene || 0],
              scenes: t[0],
              animations: t[1],
              cameras: t[2],
              asset: r.asset,
              parser: n,
              userData: {},
            };
            return (
              aV(i, a, r),
              oV(a, r),
              Promise.all(
                n._invokeAll(function (e) {
                  return e.afterRoot && e.afterRoot(a);
                }),
              ).then(function () {
                for (let e of a.scenes) e.updateMatrixWorld();
                e(a);
              })
            );
          })
          .catch(t));
    }
    _markDefs() {
      let e = this.json.nodes || [],
        t = this.json.skins || [],
        n = this.json.meshes || [];
      for (let n = 0, r = t.length; n < r; n++) {
        let r = t[n].joints;
        for (let t = 0, n = r.length; t < n; t++) e[r[t]].isBone = !0;
      }
      for (let t = 0, r = e.length; t < r; t++) {
        let r = e[t];
        (r.mesh !== void 0 &&
          (this._addNodeRef(this.meshCache, r.mesh), r.skin !== void 0 && (n[r.mesh].isSkinnedMesh = !0)),
          r.camera !== void 0 && this._addNodeRef(this.cameraCache, r.camera));
      }
    }
    _addNodeRef(e, t) {
      t !== void 0 && (e.refs[t] === void 0 && (e.refs[t] = e.uses[t] = 0), e.refs[t]++);
    }
    _getNodeRef(e, t, n) {
      if (e.refs[t] <= 1) return n;
      let r = n.clone(),
        i = (e, t) => {
          let n = this.associations.get(e);
          n != null && this.associations.set(t, n);
          for (let [n, r] of e.children.entries()) i(r, t.children[n]);
        };
      return (i(n, r), (r.name += `_instance_` + e.uses[t]++), r);
    }
    _invokeOne(e) {
      let t = Object.values(this.plugins);
      t.push(this);
      for (let n = 0; n < t.length; n++) {
        let r = e(t[n]);
        if (r) return r;
      }
      return null;
    }
    _invokeAll(e) {
      let t = Object.values(this.plugins);
      t.unshift(this);
      let n = [];
      for (let r = 0; r < t.length; r++) {
        let i = e(t[r]);
        i && n.push(i);
      }
      return n;
    }
    getDependency(e, t) {
      let n = e + `:` + t,
        r = this.cache.get(n);
      if (!r) {
        switch (e) {
          case `scene`:
            r = this.loadScene(t);
            break;
          case `node`:
            r = this._invokeOne(function (e) {
              return e.loadNode && e.loadNode(t);
            });
            break;
          case `mesh`:
            r = this._invokeOne(function (e) {
              return e.loadMesh && e.loadMesh(t);
            });
            break;
          case `accessor`:
            r = this.loadAccessor(t);
            break;
          case `bufferView`:
            r = this._invokeOne(function (e) {
              return e.loadBufferView && e.loadBufferView(t);
            });
            break;
          case `buffer`:
            r = this.loadBuffer(t);
            break;
          case `material`:
            r = this._invokeOne(function (e) {
              return e.loadMaterial && e.loadMaterial(t);
            });
            break;
          case `texture`:
            r = this._invokeOne(function (e) {
              return e.loadTexture && e.loadTexture(t);
            });
            break;
          case `skin`:
            r = this.loadSkin(t);
            break;
          case `animation`:
            r = this._invokeOne(function (e) {
              return e.loadAnimation && e.loadAnimation(t);
            });
            break;
          case `camera`:
            r = this.loadCamera(t);
            break;
          default:
            if (
              ((r = this._invokeOne(function (n) {
                return n != this && n.getDependency && n.getDependency(e, t);
              })),
              !r)
            )
              throw Error(`Unknown type: ` + e);
        }
        this.cache.add(n, r);
      }
      return r;
    }
    getDependencies(e) {
      let t = this.cache.get(e);
      if (!t) {
        let n = this,
          r = this.json[e + (e === `mesh` ? `es` : `s`)] || [];
        ((t = Promise.all(
          r.map(function (t, r) {
            return n.getDependency(e, r);
          }),
        )),
          this.cache.add(e, t));
      }
      return t;
    }
    loadBuffer(e) {
      let t = this.json.buffers[e],
        n = this.fileLoader;
      if (t.type && t.type !== `arraybuffer`)
        throw Error(`THREE.GLTFLoader: ` + t.type + ` buffer type is not supported.`);
      if (t.uri === void 0 && e === 0) return Promise.resolve(this.extensions[bB.KHR_BINARY_GLTF].body);
      let r = this.options;
      return new Promise(function (e, i) {
        n.load(qs.resolveURL(t.uri, r.path), e, void 0, function () {
          i(Error(`THREE.GLTFLoader: Failed to load buffer "` + t.uri + `".`));
        });
      });
    }
    loadBufferView(e) {
      let t = this.json.bufferViews[e];
      return this.getDependency(`buffer`, t.buffer).then(function (e) {
        let n = t.byteLength || 0,
          r = t.byteOffset || 0;
        return e.slice(r, r + n);
      });
    }
    loadAccessor(e) {
      let t = this,
        n = this.json,
        r = this.json.accessors[e];
      if (r.bufferView === void 0 && r.sparse === void 0) {
        let e = $B[r.type],
          t = XB[r.componentType],
          n = r.normalized === !0,
          i = new t(r.count * e);
        return Promise.resolve(new Zr(i, e, n));
      }
      let i = [];
      return (
        r.bufferView === void 0 ? i.push(null) : i.push(this.getDependency(`bufferView`, r.bufferView)),
        r.sparse !== void 0 &&
          (i.push(this.getDependency(`bufferView`, r.sparse.indices.bufferView)),
          i.push(this.getDependency(`bufferView`, r.sparse.values.bufferView))),
        Promise.all(i).then(function (e) {
          let i = e[0],
            a = $B[r.type],
            o = XB[r.componentType],
            s = o.BYTES_PER_ELEMENT,
            c = s * a,
            l = r.byteOffset || 0,
            u = r.bufferView === void 0 ? void 0 : n.bufferViews[r.bufferView].byteStride,
            d = r.normalized === !0,
            f,
            p;
          if (u && u !== c) {
            let e = Math.floor(l / u),
              n = `InterleavedBuffer:` + r.bufferView + `:` + r.componentType + `:` + e + `:` + r.count,
              c = t.cache.get(n);
            (c || ((f = new o(i, e * u, (r.count * u) / s)), (c = new mi(f, u / s)), t.cache.add(n, c)),
              (p = new gi(c, a, (l % u) / s, d)));
          } else ((f = i === null ? new o(r.count * a) : new o(i, l, r.count * a)), (p = new Zr(f, a, d)));
          if (r.sparse !== void 0) {
            let t = $B.SCALAR,
              n = XB[r.sparse.indices.componentType],
              s = r.sparse.indices.byteOffset || 0,
              c = r.sparse.values.byteOffset || 0,
              l = new n(e[1], s, r.sparse.count * t),
              u = new o(e[2], c, r.sparse.count * a);
            (i !== null && (p = new Zr(p.array.slice(), p.itemSize, p.normalized)), (p.normalized = !1));
            for (let e = 0, t = l.length; e < t; e++) {
              let t = l[e];
              if (
                (p.setX(t, u[e * a]),
                a >= 2 && p.setY(t, u[e * a + 1]),
                a >= 3 && p.setZ(t, u[e * a + 2]),
                a >= 4 && p.setW(t, u[e * a + 3]),
                a >= 5)
              )
                throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`);
            }
            p.normalized = d;
          }
          return p;
        })
      );
    }
    loadTexture(e) {
      let t = this.json,
        n = this.options,
        r = t.textures[e].source,
        i = t.images[r],
        a = this.textureLoader;
      if (i.uri) {
        let e = n.manager.getHandler(i.uri);
        e !== null && (a = e);
      }
      return this.loadTextureImage(e, r, a);
    }
    loadTextureImage(e, t, n) {
      let r = this,
        i = this.json,
        a = i.textures[e],
        o = i.images[t],
        s = (o.uri || o.bufferView) + `:` + a.sampler;
      if (this.textureCache[s]) return this.textureCache[s];
      let c = this.loadImageSource(t, n)
        .then(function (t) {
          ((t.flipY = !1),
            (t.name = a.name || o.name || ``),
            t.name === `` &&
              typeof o.uri == `string` &&
              o.uri.startsWith(`data:image/`) === !1 &&
              (t.name = o.uri));
          let n = (i.samplers || {})[a.sampler] || {};
          return (
            (t.magFilter = ZB[n.magFilter] || 1006),
            (t.minFilter = ZB[n.minFilter] || 1008),
            (t.wrapS = QB[n.wrapS] || 1e3),
            (t.wrapT = QB[n.wrapT] || 1e3),
            (t.generateMipmaps = !t.isCompressedTexture && t.minFilter !== 1003 && t.minFilter !== 1006),
            r.associations.set(t, { textures: e }),
            t
          );
        })
        .catch(function () {
          return null;
        });
      return ((this.textureCache[s] = c), c);
    }
    loadImageSource(e, t) {
      let n = this,
        r = this.json,
        i = this.options;
      if (this.sourceCache[e] !== void 0) return this.sourceCache[e].then((e) => e.clone());
      let a = r.images[e],
        o = self.URL || self.webkitURL,
        s = a.uri || ``,
        c = !1;
      if (a.bufferView !== void 0)
        s = n.getDependency(`bufferView`, a.bufferView).then(function (e) {
          c = !0;
          let t = new Blob([e], { type: a.mimeType });
          return ((s = o.createObjectURL(t)), s);
        });
      else if (a.uri === void 0)
        throw Error(`THREE.GLTFLoader: Image ` + e + ` is missing URI and bufferView`);
      let l = Promise.resolve(s)
        .then(function (e) {
          return new Promise(function (n, r) {
            let a = n;
            (t.isImageBitmapLoader === !0 &&
              (a = function (e) {
                let t = new Tn(e);
                ((t.needsUpdate = !0), n(t));
              }),
              t.load(qs.resolveURL(e, i.path), a, void 0, r));
          });
        })
        .then(function (e) {
          return (
            c === !0 && o.revokeObjectURL(s),
            oV(e, a),
            (e.userData.mimeType = a.mimeType || fV(a.uri)),
            e
          );
        })
        .catch(function (e) {
          throw (console.error(`THREE.GLTFLoader: Couldn't load texture`, s), e);
        });
      return ((this.sourceCache[e] = l), l);
    }
    assignTexture(e, t, n, r) {
      let i = this;
      return this.getDependency(`texture`, n.index).then(function (a) {
        if (!a) return null;
        if (
          (n.texCoord !== void 0 && n.texCoord > 0 && ((a = a.clone()), (a.channel = n.texCoord)),
          i.extensions[bB.KHR_TEXTURE_TRANSFORM])
        ) {
          let e = n.extensions === void 0 ? void 0 : n.extensions[bB.KHR_TEXTURE_TRANSFORM];
          if (e) {
            let t = i.associations.get(a);
            ((a = i.extensions[bB.KHR_TEXTURE_TRANSFORM].extendTexture(a, e)), i.associations.set(a, t));
          }
        }
        return (r !== void 0 && (a.colorSpace = r), (e[t] = a), a);
      });
    }
    assignFinalMaterial(e) {
      let t = e.geometry,
        n = e.material,
        r = t.attributes.tangent === void 0,
        i = t.attributes.color !== void 0,
        a = t.attributes.normal === void 0;
      if (e.isPoints) {
        let e = `PointsMaterial:` + n.uuid,
          t = this.cache.get(e);
        (t ||
          ((t = new Pa()),
          Si.prototype.copy.call(t, n),
          t.color.copy(n.color),
          (t.map = n.map),
          (t.sizeAttenuation = !1),
          this.cache.add(e, t)),
          (n = t));
      } else if (e.isLine) {
        let e = `LineBasicMaterial:` + n.uuid,
          t = this.cache.get(e);
        (t ||
          ((t = new ba()),
          Si.prototype.copy.call(t, n),
          t.color.copy(n.color),
          (t.map = n.map),
          this.cache.add(e, t)),
          (n = t));
      }
      if (r || i || a) {
        let e = `ClonedMaterial:` + n.uuid + `:`;
        (r && (e += `derivative-tangents:`), i && (e += `vertex-colors:`), a && (e += `flat-shading:`));
        let t = this.cache.get(e);
        (t ||
          ((t = n.clone()),
          i && (t.vertexColors = !0),
          a && (t.flatShading = !0),
          r &&
            (t.normalScale && (t.normalScale.y *= -1),
            t.clearcoatNormalScale && (t.clearcoatNormalScale.y *= -1)),
          this.cache.add(e, t),
          this.associations.set(t, this.associations.get(n))),
          (n = t));
      }
      e.material = n;
    }
    getMaterialType() {
      return jo;
    }
    loadMaterial(e) {
      let t = this,
        n = this.json,
        r = this.extensions,
        i = n.materials[e],
        a,
        o = {},
        s = i.extensions || {},
        c = [];
      if (s[bB.KHR_MATERIALS_UNLIT]) {
        let e = r[bB.KHR_MATERIALS_UNLIT];
        ((a = e.getMaterialType()), c.push(e.extendParams(o, i, t)));
      } else {
        let n = i.pbrMetallicRoughness || {};
        if (((o.color = new dr(1, 1, 1)), (o.opacity = 1), Array.isArray(n.baseColorFactor))) {
          let e = n.baseColorFactor;
          (o.color.setRGB(e[0], e[1], e[2], nt), (o.opacity = e[3]));
        }
        (n.baseColorTexture !== void 0 && c.push(t.assignTexture(o, `map`, n.baseColorTexture, tt)),
          (o.metalness = n.metallicFactor === void 0 ? 1 : n.metallicFactor),
          (o.roughness = n.roughnessFactor === void 0 ? 1 : n.roughnessFactor),
          n.metallicRoughnessTexture !== void 0 &&
            (c.push(t.assignTexture(o, `metalnessMap`, n.metallicRoughnessTexture)),
            c.push(t.assignTexture(o, `roughnessMap`, n.metallicRoughnessTexture))),
          (a = this._invokeOne(function (t) {
            return t.getMaterialType && t.getMaterialType(e);
          })),
          c.push(
            Promise.all(
              this._invokeAll(function (t) {
                return t.extendMaterialParams && t.extendMaterialParams(e, o);
              }),
            ),
          ));
      }
      i.doubleSided === !0 && (o.side = 2);
      let l = i.alphaMode || rV.OPAQUE;
      if (
        (l === rV.BLEND
          ? ((o.transparent = !0), (o.depthWrite = !1))
          : ((o.transparent = !1),
            l === rV.MASK && (o.alphaTest = i.alphaCutoff === void 0 ? 0.5 : i.alphaCutoff)),
        i.normalTexture !== void 0 &&
          a !== ki &&
          (c.push(t.assignTexture(o, `normalMap`, i.normalTexture)),
          (o.normalScale = new on(1, 1)),
          i.normalTexture.scale !== void 0))
      ) {
        let e = i.normalTexture.scale;
        o.normalScale.set(e, e);
      }
      if (
        (i.occlusionTexture !== void 0 &&
          a !== ki &&
          (c.push(t.assignTexture(o, `aoMap`, i.occlusionTexture)),
          i.occlusionTexture.strength !== void 0 && (o.aoMapIntensity = i.occlusionTexture.strength)),
        i.emissiveFactor !== void 0 && a !== ki)
      ) {
        let e = i.emissiveFactor;
        o.emissive = new dr().setRGB(e[0], e[1], e[2], nt);
      }
      return (
        i.emissiveTexture !== void 0 &&
          a !== ki &&
          c.push(t.assignTexture(o, `emissiveMap`, i.emissiveTexture, tt)),
        Promise.all(c).then(function () {
          let n = new a(o);
          return (
            i.name && (n.name = i.name),
            oV(n, i),
            t.associations.set(n, { materials: e }),
            i.extensions && aV(r, n, i),
            n
          );
        })
      );
    }
    createUniqueName(e) {
      let t = fc.sanitizeNodeName(e || ``);
      return t in this.nodeNamesUsed ? t + `_` + ++this.nodeNamesUsed[t] : ((this.nodeNamesUsed[t] = 0), t);
    }
    loadGeometries(e) {
      let t = this,
        n = this.extensions,
        r = this.primitiveCache;
      function i(e) {
        return n[bB.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e, t).then(function (n) {
          return gV(n, e, t);
        });
      }
      let a = [];
      for (let n = 0, o = e.length; n < o; n++) {
        let o = e[n],
          s = lV(o),
          c = r[s];
        if (c) a.push(c.promise);
        else {
          let e;
          ((e = o.extensions && o.extensions[bB.KHR_DRACO_MESH_COMPRESSION] ? i(o) : gV(new pi(), o, t)),
            o.mode === YB.TRIANGLE_STRIP
              ? (e = e.then((e) => mB(e, 1)))
              : o.mode === YB.TRIANGLE_FAN && (e = e.then((e) => mB(e, 2))),
            (r[s] = { primitive: o, promise: e }),
            a.push(e));
        }
      }
      return Promise.all(a);
    }
    loadMesh(e) {
      let t = this,
        n = this.json,
        r = this.extensions,
        i = n.meshes[e],
        a = i.primitives,
        o = [];
      for (let e = 0, t = a.length; e < t; e++) {
        let t = a[e].material === void 0 ? iV(this.cache) : this.getDependency(`material`, a[e].material);
        o.push(t);
      }
      return (
        o.push(t.loadGeometries(a)),
        Promise.all(o).then(async function (n) {
          let o = n.slice(0, n.length - 1),
            s = n[n.length - 1],
            c = [];
          for (let n = 0, l = s.length; n < l; n++) {
            let l = s[n],
              u = a[n],
              d,
              f = o[n];
            if (
              u.mode === YB.TRIANGLES ||
              u.mode === YB.TRIANGLE_STRIP ||
              u.mode === YB.TRIANGLE_FAN ||
              u.mode === void 0
            ) {
              let e = i.isSkinnedMesh === !0,
                t = l.hasAttribute(`skinIndex`) && l.hasAttribute(`skinWeight`);
              (e &&
                t === !1 &&
                console.warn(
                  `THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`,
                ),
                (d = e && t ? new $i(l, f) : new Vi(l, f)),
                d.isSkinnedMesh === !0 && d.normalizeSkinWeights());
            } else if (u.mode === YB.LINES) d = new Ma(l, f);
            else if (u.mode === YB.LINE_STRIP) d = new Oa(l, f);
            else if (u.mode === YB.LINE_LOOP) d = new Na(l, f);
            else if (u.mode === YB.POINTS) d = new za(l, f);
            else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: ` + u.mode);
            (Object.keys(d.geometry.morphAttributes).length > 0 && cV(d, i),
              (d.name = t.createUniqueName(i.name || `mesh_` + e)),
              oV(d, i),
              u.extensions && aV(r, d, u),
              t.assignFinalMaterial(d),
              c.push(d));
          }
          for (let n = 0, r = c.length; n < r; n++) t.associations.set(c[n], { meshes: e, primitives: n });
          if (c.length === 1) return (i.extensions && aV(r, c[0], i), c[0]);
          let l = new ir();
          (i.extensions && aV(r, l, i), t.associations.set(l, { meshes: e }));
          for (let e = 0, t = c.length; e < t; e++) l.add(c[e]);
          return l;
        })
      );
    }
    loadCamera(e) {
      let t,
        n = this.json.cameras[e],
        r = n[n.type];
      if (!r) {
        console.warn(`THREE.GLTFLoader: Missing camera parameters.`);
        return;
      }
      return (
        n.type === `perspective`
          ? (t = new Fs(an.radToDeg(r.yfov), r.aspectRatio || 1, r.znear || 1, r.zfar || 2e6))
          : n.type === `orthographic` && (t = new Bs(-r.xmag, r.xmag, r.ymag, -r.ymag, r.znear, r.zfar)),
        n.name && (t.name = this.createUniqueName(n.name)),
        oV(t, n),
        Promise.resolve(t)
      );
    }
    loadSkin(e) {
      let t = this.json.skins[e],
        n = [];
      for (let e = 0, r = t.joints.length; e < r; e++) n.push(this._loadNodeShallow(t.joints[e]));
      return (
        t.inverseBindMatrices === void 0
          ? n.push(null)
          : n.push(this.getDependency(`accessor`, t.inverseBindMatrices)),
        Promise.all(n).then(function (e) {
          let n = e.pop(),
            r = e,
            i = [],
            a = [];
          for (let e = 0, o = r.length; e < o; e++) {
            let o = r[e];
            if (o) {
              i.push(o);
              let t = new An();
              (n !== null && t.fromArray(n.array, e * 16), a.push(t));
            } else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`, t.joints[e]);
          }
          return new ia(i, a);
        })
      );
    }
    loadAnimation(e) {
      let t = this.json,
        n = this,
        r = t.animations[e],
        i = r.name ? r.name : `animation_` + e,
        a = [],
        o = [],
        s = [],
        c = [],
        l = [];
      for (let e = 0, t = r.channels.length; e < t; e++) {
        let t = r.channels[e],
          n = r.samplers[t.sampler],
          i = t.target,
          u = i.node,
          d = r.parameters === void 0 ? n.input : r.parameters[n.input],
          f = r.parameters === void 0 ? n.output : r.parameters[n.output];
        i.node !== void 0 &&
          (a.push(this.getDependency(`node`, u)),
          o.push(this.getDependency(`accessor`, d)),
          s.push(this.getDependency(`accessor`, f)),
          c.push(n),
          l.push(i));
      }
      return Promise.all([
        Promise.all(a),
        Promise.all(o),
        Promise.all(s),
        Promise.all(c),
        Promise.all(l),
      ]).then(function (e) {
        let t = e[0],
          a = e[1],
          o = e[2],
          s = e[3],
          c = e[4],
          l = [];
        for (let e = 0, r = t.length; e < r; e++) {
          let r = t[e],
            i = a[e],
            u = o[e],
            d = s[e],
            f = c[e];
          if (r === void 0) continue;
          r.updateMatrix && r.updateMatrix();
          let p = n._createAnimationTracks(r, i, u, d, f);
          if (p) for (let e = 0; e < p.length; e++) l.push(p[e]);
        }
        let u = new ss(i, void 0, l);
        return (oV(u, r), u);
      });
    }
    createNodeMesh(e) {
      let t = this.json,
        n = this,
        r = t.nodes[e];
      return r.mesh === void 0
        ? null
        : n.getDependency(`mesh`, r.mesh).then(function (e) {
            let t = n._getNodeRef(n.meshCache, r.mesh, e);
            return (
              r.weights !== void 0 &&
                t.traverse(function (e) {
                  if (e.isMesh)
                    for (let t = 0, n = r.weights.length; t < n; t++)
                      e.morphTargetInfluences[t] = r.weights[t];
                }),
              t
            );
          });
    }
    loadNode(e) {
      let t = this.json,
        n = this,
        r = t.nodes[e],
        i = n._loadNodeShallow(e),
        a = [],
        o = r.children || [];
      for (let e = 0, t = o.length; e < t; e++) a.push(n.getDependency(`node`, o[e]));
      let s = r.skin === void 0 ? Promise.resolve(null) : n.getDependency(`skin`, r.skin);
      return Promise.all([i, Promise.all(a), s]).then(function (e) {
        let t = e[0],
          n = e[1],
          r = e[2];
        r !== null &&
          t.traverse(function (e) {
            e.isSkinnedMesh && e.bind(r, pV);
          });
        for (let e = 0, r = n.length; e < r; e++) t.add(n[e]);
        if (t.userData.pivot !== void 0 && n.length > 0) {
          let e = t.userData.pivot,
            r = n[0];
          ((t.pivot = new N().fromArray(e)),
            (t.position.x -= e[0]),
            (t.position.y -= e[1]),
            (t.position.z -= e[2]),
            r.position.set(0, 0, 0),
            delete t.userData.pivot);
        }
        return t;
      });
    }
    _loadNodeShallow(e) {
      let t = this.json,
        n = this.extensions,
        r = this;
      if (this.nodeCache[e] !== void 0) return this.nodeCache[e];
      let i = t.nodes[e],
        a = i.name ? r.createUniqueName(i.name) : ``,
        o = [],
        s = r._invokeOne(function (t) {
          return t.createNodeMesh && t.createNodeMesh(e);
        });
      return (
        s && o.push(s),
        i.camera !== void 0 &&
          o.push(
            r.getDependency(`camera`, i.camera).then(function (e) {
              return r._getNodeRef(r.cameraCache, i.camera, e);
            }),
          ),
        r
          ._invokeAll(function (t) {
            return t.createNodeAttachment && t.createNodeAttachment(e);
          })
          .forEach(function (e) {
            o.push(e);
          }),
        (this.nodeCache[e] = Promise.all(o).then(function (t) {
          let o;
          if (
            ((o = i.isBone === !0 ? new ea() : t.length > 1 ? new ir() : t.length === 1 ? t[0] : new rr()),
            o !== t[0])
          )
            for (let e = 0, n = t.length; e < n; e++) o.add(t[e]);
          if (
            (i.name && ((o.userData.name = i.name), (o.name = a)),
            oV(o, i),
            i.extensions && aV(n, o, i),
            i.matrix !== void 0)
          ) {
            let e = new An();
            (e.fromArray(i.matrix), o.applyMatrix4(e));
          } else
            (i.translation !== void 0 && o.position.fromArray(i.translation),
              i.rotation !== void 0 && o.quaternion.fromArray(i.rotation),
              i.scale !== void 0 && o.scale.fromArray(i.scale));
          if (!r.associations.has(o)) r.associations.set(o, {});
          else if (i.mesh !== void 0 && r.meshCache.refs[i.mesh] > 1) {
            let e = r.associations.get(o);
            r.associations.set(o, { ...e });
          }
          return ((r.associations.get(o).nodes = e), o);
        })),
        this.nodeCache[e]
      );
    }
    loadScene(e) {
      let t = this.extensions,
        n = this.json.scenes[e],
        r = this,
        i = new ir();
      (n.name && (i.name = r.createUniqueName(n.name)), oV(i, n), n.extensions && aV(t, i, n));
      let a = n.nodes || [],
        o = [];
      for (let e = 0, t = a.length; e < t; e++) o.push(r.getDependency(`node`, a[e]));
      return Promise.all(o).then(function (e) {
        for (let t = 0, n = e.length; t < n; t++) {
          let n = e[t];
          n.parent === null ? i.add(n) : i.add(hB(n));
        }
        return (
          (r.associations = ((e) => {
            let t = new Map();
            for (let [e, n] of r.associations) (e instanceof Si || e instanceof Tn) && t.set(e, n);
            return (
              e.traverse((e) => {
                let n = r.associations.get(e);
                n != null && t.set(e, n);
              }),
              t
            );
          })(i)),
          i
        );
      });
    }
    _createAnimationTracks(e, t, n, r, i) {
      let a = [],
        o = e.name ? e.name : e.uuid,
        s = [];
      function c(e) {
        e.morphTargetInfluences && s.push(e.name ? e.name : e.uuid);
      }
      tV[i.path] === tV.weights ? (c(e), e.isGroup && e.children.forEach(c)) : s.push(o);
      let l;
      switch (tV[i.path]) {
        case tV.weights:
          l = ns;
          break;
        case tV.rotation:
          l = is;
          break;
        case tV.translation:
        case tV.scale:
          l = os;
          break;
        default:
          switch (n.itemSize) {
            case 1:
              l = ns;
              break;
            default:
              l = os;
          }
      }
      let u = r.interpolation === void 0 ? qe : nV[r.interpolation],
        d = this._getArrayFromAccessor(n);
      for (let e = 0, n = s.length; e < n; e++) {
        let n = new l(s[e] + `.` + tV[i.path], t.array, d, u);
        (r.interpolation === `CUBICSPLINE` && this._createCubicSplineTrackInterpolant(n), a.push(n));
      }
      return a;
    }
    _getArrayFromAccessor(e) {
      let t = e.array;
      if (e.normalized) {
        let e = dV(t.constructor),
          n = new Float32Array(t.length);
        for (let r = 0, i = t.length; r < i; r++) n[r] = t[r] * e;
        t = n;
      }
      return t;
    }
    _createCubicSplineTrackInterpolant(e) {
      ((e.createInterpolant = function (e) {
        return new (this instanceof is ? JB : KB)(this.times, this.values, this.getValueSize() / 3, e);
      }),
        (e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = !0));
    }
  };
function hV(e, t, n) {
  let r = t.attributes,
    i = new Or();
  if (r.POSITION !== void 0) {
    let e = n.json.accessors[r.POSITION],
      t = e.min,
      a = e.max;
    if (t !== void 0 && a !== void 0) {
      if ((i.set(new N(t[0], t[1], t[2]), new N(a[0], a[1], a[2])), e.normalized)) {
        let t = dV(XB[e.componentType]);
        (i.min.multiplyScalar(t), i.max.multiplyScalar(t));
      }
    } else {
      console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);
      return;
    }
  } else return;
  let a = t.targets;
  if (a !== void 0) {
    let e = new N(),
      t = new N();
    for (let r = 0, i = a.length; r < i; r++) {
      let i = a[r];
      if (i.POSITION !== void 0) {
        let r = n.json.accessors[i.POSITION],
          a = r.min,
          o = r.max;
        if (a !== void 0 && o !== void 0) {
          if (
            (t.setX(Math.max(Math.abs(a[0]), Math.abs(o[0]))),
            t.setY(Math.max(Math.abs(a[1]), Math.abs(o[1]))),
            t.setZ(Math.max(Math.abs(a[2]), Math.abs(o[2]))),
            r.normalized)
          ) {
            let e = dV(XB[r.componentType]);
            t.multiplyScalar(e);
          }
          e.max(t);
        } else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);
      }
    }
    i.expandByVector(e);
  }
  e.boundingBox = i;
  let o = new ai();
  (i.getCenter(o.center), (o.radius = i.min.distanceTo(i.max) / 2), (e.boundingSphere = o));
}
function gV(e, t, n) {
  let r = t.attributes,
    i = [];
  function a(t, r) {
    return n.getDependency(`accessor`, t).then(function (t) {
      e.setAttribute(r, t);
    });
  }
  for (let t in r) {
    let n = eV[t] || t.toLowerCase();
    n in e.attributes || i.push(a(r[t], n));
  }
  if (t.indices !== void 0 && !e.index) {
    let r = n.getDependency(`accessor`, t.indices).then(function (t) {
      e.setIndex(t);
    });
    i.push(r);
  }
  return (
    hn.workingColorSpace !== `srgb-linear` &&
      `COLOR_0` in r &&
      console.warn(
        `THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${hn.workingColorSpace}" not supported.`,
      ),
    oV(e, t),
    hV(e, t, n),
    Promise.all(i).then(function () {
      return t.targets === void 0 ? e : sV(e, t.targets, n);
    })
  );
}
var _V = `qwantani_sunset_puresky`,
  vV = `med-planes`,
  yV = (e, t, n) => (n >= Math.max(e, t) ? Math.min(e, t) : n <= Math.min(e, t) ? Math.max(e, t) : e + t - n);
function bV(e, t, n, r, i, a) {
  let o = n > 0 ? e[(r * t + n - 1) * i + a] : 0,
    s = r > 0 ? e[((r - 1) * t + n) * i + a] : 0,
    c = n > 0 && r > 0 ? e[((r - 1) * t + n - 1) * i + a] : 0;
  return n === 0 ? s : r === 0 ? o : yV(o, s, c);
}
function xV(e, t) {
  let n = new Uint16Array(t * t),
    r = t * t;
  for (let i = 0; i < t; i++)
    for (let a = 0; a < t; a++) {
      let o = i * t + a;
      n[o] = (bV(n, t, a, i, 1, 0) + (e[o] | (e[r + o] << 8))) & 65535;
    }
  return n;
}
function SV(e, t, n) {
  let r = new Uint8Array(t * t * 4);
  return (
    n.forEach((n, i) => {
      for (let a = 0; a < t; a++)
        for (let o = 0; o < t; o++) {
          let s = a * t + o;
          r[s * 4 + n] = (bV(r, t, o, a, 4, n) + e[i * t * t + s]) & 255;
        }
    }),
    r
  );
}
var CV = { "layers0.bin": [0, 1, 2, 3], "layers1.bin": [0, 3] },
  wV = `sqrt8`;
function TV(e, t, n) {
  let r = SV(e, t, [0]),
    i = new Float32Array(t * t);
  for (let e = 0; e < t * t; e++) {
    let t = r[e * 4] / 255;
    i[e] = t * t * n;
  }
  return i;
}
var EV = `/assets/`,
  DV = { sand: `aerial_beach_01`, grass: `aerial_grass_rock`, rock: `seaside_rock` };
function OV(e, t, n = $[`${t}Set`], r = $[`${t}Res`]) {
  let i = /^(.+)_(\d+k)$/.exec(n ?? ``);
  i && !e.some((e) => e.name === n) && ([, n, r] = i);
  let a = e.find((e) => e.name === n) ?? e.find((e) => e.name === DV[t]) ?? e[0],
    o = (e) => parseInt(e),
    s = a.res.includes(r)
      ? r
      : [...a.res].sort((e, t) => Math.abs(o(e) - o(r)) - Math.abs(o(t) - o(r)) || o(t) - o(e))[0];
  return { name: a.name, res: s, file: `${a.name}_${s}` };
}
function kV(e, t, n, r) {
  let i = e.find((e) => e.name === t),
    a = $.lumaAlbedo && PV[r] && i?.luma,
    o = parseInt(n) > parseInt($.normalRes) ? $.normalRes : n;
  return {
    albedo: `terrain/${t}_${n}_${a ? `luma` : `albedo`}.ktx2`,
    normal: `terrain/${t}_${o}`,
    decode: a ? { mode: 1, lo: i.luma.lo, hi: i.luma.hi, tint: i.luma.tint } : { mode: 0 },
  };
}
function AV(e, t, n) {
  let r = e.find((e) => e.name === t)?.mean,
    i = e.find((e) => e.name === n)?.mean;
  return r && i ? r.map((e, t) => e / Math.max(i[t], 1e-4)) : null;
}
function jV(e, t, n) {
  let r = PV[t];
  if (!r || !($[r.amount] > 0)) return null;
  let i = e.find((e) => e.name === $[`${r.name}Set`]);
  return i?.res.includes(n) ? { name: i.name, res: n, file: `${i.name}_${n}` } : null;
}
var MV = new Set(
    Object.values({
      "Fluid NS (simulation)": `fluid_ns`,
      "Mediterranean lace (photo)": `mediterranean`,
      "Wispy light trails (photo)": `wispy`,
      "Porous creamy surf (photo)": `porous_surf`,
      "Plateau cellular (math)": `plateau`,
    }),
  ),
  NV = (e) =>
    MV.has(e) && e !== `fluid_ns`
      ? { ktx: `${EV}foam/foam_${e}.ktx2`, json: `${EV}foam/foam_${e}.json` }
      : { ktx: `${EV}foam/foam.ktx2`, json: `${EV}foam/foam.json` },
  PV = {
    sand: { name: `wetSand`, amount: `wetSand`, label: `wet sand` },
    rock: { name: `boulder`, amount: `boulderRock`, label: `boulders` },
  };
function FV(e, t = null) {
  let n = !!e.isCompressedTexture,
    r =
      t &&
      !!t.isCompressedTexture === n &&
      t.format === e.format &&
      t.type === e.type &&
      t.image.width === e.image.width &&
      t.image.height === e.image.height &&
      (!n || t.mipmaps.length === e.mipmaps.length);
  t &&
    !r &&
    console.warn(
      `variante del terreno non combinabile col base (${t.image.width}² ${t.format} invece di ${e.image.width}² ${e.format}): solo il base`,
    );
  let i = r ? [e, t] : [e],
    a = (e) => {
      let t = new e[0].constructor(e.reduce((e, t) => e + t.length, 0)),
        n = 0;
      for (let r of e) (t.set(r, n), (n += r.length));
      return t;
    },
    o;
  return (
    n
      ? (o = new Ua(
          e.mipmaps.map((e, t) => ({
            data: a(i.map((e) => e.mipmaps[t].data)),
            width: e.width,
            height: e.height,
          })),
          e.image.width,
          e.image.height,
          i.length,
          e.format,
          e.type,
        ))
      : ((o = new On(a(i.map((e) => e.image.data)), e.image.width, e.image.height, i.length)),
        (o.format = e.format),
        (o.type = e.type),
        (o.generateMipmaps = e.generateMipmaps)),
    (o.colorSpace = e.colorSpace),
    (o.layers = i.length),
    (o.needsUpdate = !0),
    IV(o, e.anisotropy)
  );
}
function IV(e, t = 4) {
  return (LV(e), (e.wrapS = e.wrapT = o), (e.magFilter = f), (e.minFilter = m), (e.anisotropy = t), e);
}
function LV(e) {
  return (
    (e.onUpdate = () => {
      (e.mipmaps?.length
        ? (e.mipmaps = e.mipmaps.map((e) => ({ ...e, data: null })))
        : e.image?.data &&
          (e.image = { width: e.image.width, height: e.image.height, depth: e.image.depth, data: null }),
        (e.onUpdate = null));
    }),
    e
  );
}
async function RV(e, t) {
  let n = await createImageBitmap(await (await fetch(EV + e)).blob()),
    r = document.createElement(`canvas`);
  ((r.width = n.width), (r.height = n.height));
  let i = r.getContext(`2d`);
  (i.drawImage(n, 0, 0), n.close());
  let a = i.getImageData(0, 0, r.width, r.height),
    o = new On(new Uint8Array(a.data.buffer), r.width, r.height / t, t);
  return (
    (o.colorSpace = tt),
    (o.minFilter = m),
    (o.magFilter = f),
    (o.generateMipmaps = !0),
    (o.needsUpdate = !0),
    LV(o)
  );
}
async function zV(e) {
  let t = qz(new Uint8Array(await (await fetch(e)).arrayBuffer()));
  if (t.vkFormat !== 37) throw Error(`${e}: atteso RGBA8 non compresso (vkFormat ${t.vkFormat})`);
  let n = t.levels[0].levelData;
  if (t.supercompressionScheme === 2) {
    let e = new Qz();
    (await e.init(), (n = e.decode(n, t.levels[0].uncompressedByteLength)));
  }
  let r = new On(n, t.pixelWidth, t.pixelHeight, Math.max(t.layerCount, 1));
  return (
    (r.format = j),
    (r.type = g),
    (r.colorSpace = ``),
    (r.generateMipmaps = !0),
    (r.needsUpdate = !0),
    r
  );
}
async function BV(e, { onProgress: t = () => {}, texRes: n = Promise.resolve(null) } = {}) {
  let r = performance.now(),
    i = new sB().detectSupport(e),
    a = async (e, t) => IV(await i.loadAsync(`${EV}${e}`), t),
    s = ZV(e),
    c = async (e, t, n) => {
      let r = $[`${e}Res`],
        o = OV(n, e, $[`${e}Set`], t && parseInt(r) > parseInt(t) ? t : r),
        c = PV[e] && jV(n, e, o.res),
        l = kV(n, o.name, o.res, e),
        u = c && kV(n, c.name, o.res, e),
        [d, f, p, m] = await Promise.all([
          a(l.albedo),
          eH(i, l.normal, s),
          u ? a(u.albedo) : null,
          u ? eH(i, u.normal, s) : null,
        ]);
      if (!PV[e]) return { albedo: d, normal: f, set: o };
      let h = FV(d, p);
      return (
        (h.userData.variantGain = c && AV(n, o.name, c.name)),
        (h.userData.decode = [l.decode, h.layers > 1 ? u.decode : l.decode]),
        { albedo: h, normal: FV(f, m), set: o, variant: c }
      );
    };
  t(`textures, terrain, duck, sky…`);
  let l = fetch(`${EV}terrain/sets.json`)
      .then((e) => e.json())
      .catch(() => []),
    u = fetch(`${EV}lut/luts.json`)
      .then((e) => e.json())
      .catch(() => []),
    d = Promise.all([n, l]).then(async ([e, t]) => {
      let [n, r, i] = await Promise.all([`sand`, `grass`, `rock`].map((n) => c(n, e, t)));
      return { sand: n, grass: r, rock: i };
    }),
    f = MV.has($.foamPattern) ? $.foamPattern : `fluid_ns`,
    p = NV(f),
    m = Promise.all([
      zV(p.ktx).then((e) => IV(e, 2)),
      a(`terrain/pebbles.ktx2`, 4),
      fetch(p.json).then((e) => e.json()),
      XV(i, t),
      KV(i),
      WV($.hdriRes),
      fetch(`${EV}noise/bluenoise64.bin`)
        .then((e) => e.arrayBuffer())
        .then((e) => new Uint8Array(e)),
      HV(),
      UV(),
      RV(`fauna.webp`, 10),
      RV(`strand.webp`, 6),
      l,
      u,
    ]);
  Promise.allSettled([m, d]).then(() => i.dispose());
  let [h, g, _, v, y, { hdr: b, info: x }, S, C, w, T, E, D, O] = await m;
  ((E.wrapS = o),
    y.scene.traverse((e) => {
      for (let t of [e.material].flat())
        for (let e of [`map`, `normalMap`, `roughnessMap`]) t?.[e] && LV(t[e]);
    }));
  let k = new Uint32Array(S.buffer, S.byteOffset, 4096),
    A = async (t, n = null, r = null) => {
      let i = new sB().detectSupport(e),
        a = t.slice(0, t.lastIndexOf(`_`)),
        o = t.slice(t.lastIndexOf(`_`) + 1),
        c = (e) =>
          Promise.all([(async () => IV(await i.loadAsync(`${EV}${e.albedo}`)))(), eH(i, e.normal, s)]),
        l = PV[n] && jV(D, n, r),
        u = kV(D, a, o, n),
        d = l && kV(D, l.name, o, n),
        [[f, p], m] = await Promise.all([c(u), d ? c(d) : null]);
      if ((i.dispose(), !PV[n])) return { albedo: f, normal: p };
      let h = FV(f, m?.[0]);
      return (
        (h.userData.variantGain = l && AV(D, a, l.name)),
        (h.userData.decode = [u.decode, h.layers > 1 ? d.decode : u.decode]),
        { albedo: h, normal: FV(p, m?.[1]), variant: l }
      );
    },
    j = async () => {
      let t = new sB().detectSupport(e),
        [n, r] = await Promise.all(JV(`${EV}terrain/terraforma/`).map(async (e) => YV(await t.loadAsync(e))));
      return (t.dispose(), { albedo: n, normal: r });
    },
    ee = (e, t) => {
      let n = new ta(new Uint8Array(e), 1, 1);
      return ((n.colorSpace = t), (n.needsUpdate = !0), n);
    },
    M = () => ({ albedo: ee([128, 128, 128, 255], tt), normal: ee([128, 128, 255, 255], ``), set: null }),
    te = () => {
      let e = M();
      return { albedo: FV(e.albedo), normal: FV(e.normal), set: null };
    },
    ne = new Map([[f, Promise.resolve({ texture: h, info: _ })]]);
  return {
    terrain: { sand: te(), grass: M(), rock: te() },
    terrainTextures: d,
    terrainSets: D,
    loadTerrainSet: A,
    loadTerraMaps: j,
    luts: O,
    foam: h,
    pebbles: g,
    foamInfo: _,
    loadFoamPattern: (e) => {
      let t = MV.has(e) ? e : `fluid_ns`;
      if (!ne.has(t)) {
        let e = NV(t);
        ne.set(
          t,
          Promise.all([zV(e.ktx).then((e) => IV(e, 2)), fetch(e.json).then((e) => e.json())]).then(
            ([e, t]) => ({ texture: e, info: t }),
          ),
        );
      }
      return ne.get(t);
    },
    duck: y,
    fauna: T,
    strand: E,
    hdr: b,
    hdrInfo: x,
    loadHDRI: WV,
    blueNoise: k,
    terra: v,
    ocean2dInit: C,
    coastSdf: w,
    normalFormat: s ?? `rg8 (BC5 decodificato)`,
    ms: performance.now() - r,
  };
}
var VV = async (e, t) =>
  t.compression === `deflate-raw`
    ? new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream(`deflate-raw`))).arrayBuffer()
    : e;
async function HV() {
  try {
    let [e, t] = await Promise.all([
        fetch(`${EV}lut/ocean2d-init.json`).then((e) => e.json()),
        fetch(`${EV}lut/ocean2d-init.bin`).then((e) => {
          if (!e.ok) throw Error(`lut/ocean2d-init.bin: ${e.status}`);
          return e.arrayBuffer();
        }),
      ]),
      n = new Float32Array(await VV(t, e));
    if (n.length !== e.N * e.N * 4) throw Error(`dimensioni sbagliate`);
    return { meta: e, data: n };
  } catch (e) {
    return (
      console.warn(`ocean2d: stato iniziale non disponibile (${e.message}), parte da mare calmo`),
      null
    );
  }
}
async function UV() {
  try {
    let [e, t] = await Promise.all([
        fetch(`${EV}lut/coast-sdf.json`).then((e) => e.json()),
        fetch(`${EV}lut/coast-sdf.bin`).then((e) => {
          if (!e.ok) throw Error(`lut/coast-sdf.bin: ${e.status}`);
          return e.arrayBuffer();
        }),
      ]),
      n = new Uint8Array(await VV(t, e));
    if (n.length !== e.N * e.N * 4) throw Error(`dimensioni sbagliate`);
    return { meta: e, data: n };
  } catch (e) {
    return (
      console.warn(`coastSdf: mappa costa non disponibile (${e.message}), uso il fallback procedurale`),
      null
    );
  }
}
async function WV(e, t = _V) {
  let n = `${EV}hdri/${t}_${e === `2k` ? `2k` : `1k`}`,
    [r, i] = await Promise.all([
      new Iz().setDataType(S).loadAsync(`${n}.hdr`),
      fetch(`${n}.json`).then((e) => e.json()),
    ]),
    a = { data: r.image.data, w: r.image.width, h: r.image.height };
  return (r.dispose(), { hdr: a, info: i });
}
function GV(e) {
  let t = e?.material,
    n = Number.isFinite(t?.textureScale) ? t.textureScale : 1,
    r = (...e) => e.map((e) => t?.layers?.find((t) => t.layer === e && t.enabled !== !1)).find(Boolean),
    i = {};
  for (let [e, t] of [
    [`sand`, r(`sand`, `dirt`)],
    [`grass`, r(`grass`)],
    [`rock`, r(`rock`, `mountain`)],
  ])
    (Number.isFinite(t?.tileSize) && t.tileSize > 0 && (i[`${e}Tile`] = +(t.tileSize * n).toFixed(4)),
      Number.isFinite(t?.normalStrength) && (i[`${e}Normal`] = t.normalStrength));
  return i;
}
async function KV(e) {
  let t = `${EV}duck/`,
    [n, r] = await Promise.all([qV(`${t}duck.bin.deflate`), fetch(`${t}duck.gltf`).then((e) => e.json())]),
    i = URL.createObjectURL(new Blob([n])),
    a = new fs();
  a.setURLModifier((e) => (/(^|\/)duck\.bin$/.test(e) ? i : e));
  try {
    return await new _B(a).setKTX2Loader(e).parseAsync(r, t);
  } finally {
    URL.revokeObjectURL(i);
  }
}
var qV = async (e) =>
    new Uint8Array(
      await new Response(
        (await fetch(e)).body.pipeThrough(new DecompressionStream(`deflate-raw`)),
      ).arrayBuffer(),
    ),
  JV = (e) => [`albedo`, `normal`].map((t) => `${e}${t}${$.terraRes === `2k` ? `` : `_1k`}.ktx2`);
function YV(e) {
  return (LV(e), (e.wrapS = e.wrapT = s), (e.magFilter = f), (e.minFilter = m), (e.anisotropy = 4), e);
}
async function XV(e, t) {
  t(`Terraforma terrain…`);
  let n = `${EV}terrain/terraforma/`,
    r = await (await fetch(`${n}terrain.json`)).json(),
    i = Promise.all(JV(n).map((t) => e.loadAsync(t))),
    a = r.heightmap.width,
    o = r.binEncoding === vV,
    s = async (e) => {
      let t = await qV(`${n}${e}`);
      return o ? xV(t, a) : new Uint16Array(t.buffer, t.byteOffset, a * a);
    },
    c = async (e) => {
      let t = await qV(`${n}${e}`);
      return o ? SV(t, a, CV[e]) : t;
    },
    l = r.sedimentEncoding === wV,
    u = r.layers.find((e) => e.layer === `sedimentDepth`),
    [d, f, p, m] = await Promise.all([
      s(`height.bin`),
      l ? qV(`${n}sediment.bin`).then((e) => TV(e, a, u.range[1])) : s(`sediment.bin`),
      c(`layers0.bin`),
      c(`layers1.bin`),
    ]),
    h = (e, t, n) => {
      let r = new Float32Array(a * a),
        i = (n - t) / 65535;
      for (let n = 0; n < a * a; n++) r[n] = t + e[n] * i;
      return r;
    },
    g = {
      meta: r,
      N: a,
      heights: h(d, r.heightmap.min, r.heightmap.max),
      sediment: l ? f : h(f, 0, u.range[1]),
      layers: p,
      layers1: m,
    },
    [_, v] = await i;
  for (let e of [_, v]) YV(e);
  return Object.assign(g, { albedo: _, normal: v });
}
function ZV(e) {
  let t = e.hasFeature(`texture-compression-bc`),
    n = e.hasFeature(`texture-compression-etc2`);
  return t ? `bc5` : n ? `eac` : null;
}
function QV(e, t, n, r, i, a, o) {
  let s = e[t],
    c = e[t + 1],
    l = [s, c];
  if (s > c) for (let e = 1; e <= 6; e++) l.push(((7 - e) * s + e * c) / 7);
  else {
    for (let e = 1; e <= 4; e++) l.push(((5 - e) * s + e * c) / 5);
    l.push(0, 255);
  }
  let u = e[t + 2] | (e[t + 3] << 8) | (e[t + 4] << 16),
    d = e[t + 5] | (e[t + 6] << 8) | (e[t + 7] << 16);
  for (let e = 0; e < 16; e++) {
    let t = e < 8 ? (u >> (3 * e)) & 7 : (d >> (3 * (e - 8))) & 7,
      s = i + (e & 3),
      c = a + (e >> 2);
    n[(c * r + s) * 2 + o] = Math.round(l[t]);
  }
}
function $V(e, t, n) {
  let r = new Uint8Array(t * n * 2),
    i = t >> 2,
    a = n >> 2;
  for (let n = 0; n < a; n++)
    for (let a = 0; a < i; a++) {
      let o = (n * i + a) * 16;
      (QV(e, o, r, t, a * 4, n * 4, 0), QV(e, o + 8, r, t, a * 4, n * 4, 1));
    }
  return r;
}
async function eH(e, t, n) {
  if (n) return IV(await e.loadAsync(`${EV}${t}_normal_${n}.ktx2`));
  let r = await e.loadAsync(`${EV}${t}_normal_bc5.ktx2`),
    { data: i, width: a, height: o } = r.mipmaps[0];
  r.dispose();
  let s = new ta($V(i, a, o), a, o, re, g);
  return ((s.colorSpace = ``), (s.generateMipmaps = !0), (s.needsUpdate = !0), IV(s));
}
function tH(e) {
  let t = PR.N,
    n = NR.L / t,
    r = new Float32Array(t * t),
    i = new Uint8Array(t * t * 2);
  for (let i = 0; i < t; i++)
    for (let a = 0; a < t; a++) {
      let o = (a + 0.5) * n - NR.L / 2,
        s = (i + 0.5) * n - NR.L / 2;
      r[i * t + a] = NR.seaLevel - e(o, s);
    }
  for (let e = 0; e < t; e++)
    for (let a = 0; a < t; a++) {
      let o = e * t + a,
        s = r[o],
        c = Math.max(a - 1, 0),
        l = Math.min(a + 1, t - 1),
        u = Math.max(e - 1, 0),
        d = Math.min(e + 1, t - 1),
        f = (r[e * t + l] - r[e * t + c]) / ((l - c) * n),
        p = (r[d * t + a] - r[u * t + a]) / ((d - u) * n),
        m = Math.min(1, Math.max(0, (Math.hypot(f, p) - 0.35) / 0.55)),
        h = Math.exp(-Math.max(s / 1.3, (-s - 0.3) * 5, 0)),
        g = Math.sign(s) * Math.sqrt(Math.min(Math.abs(s) / PR.dMax, 1));
      ((i[o * 2] = Math.round(255 * (0.5 + 0.5 * g))),
        (i[o * 2 + 1] = Math.round(255 * m * m * (3 - 2 * m) * h)));
    }
  return i;
}
function nH({ U: e }) {
  return {
    worldToUV: (t) => t.div(e.L).add(0.5),
    decodeDepth: (e) => {
      let t = e.mul(2).sub(1);
      return t.mul(t.abs()).mul(PR.dMax);
    },
  };
}
function rH(e, t, n, r, i, { filter: a = f, wrap: o = s } = {}) {
  let c = new ta(e, t, n, r, i);
  return (
    (c.magFilter = c.minFilter = a),
    (c.wrapS = c.wrapT = o),
    (c.generateMipmaps = !1),
    (c.colorSpace = ``),
    (c.needsUpdate = !0),
    c
  );
}
var iH = (e, t = new Uint8Array(e.length)) => {
    for (let n = 0; n < e.length; n++) t[n] = e[n] ^ 128;
    return t;
  },
  aH = (e) => e.mul(255 / 127).sub(128 / 127),
  oH = (e, t, n = new Uint8Array(e.length * 2)) => {
    let r = new Uint16Array(e.buffer, e.byteOffset, e.length >> 1),
      i = new Uint16Array(t.buffer, t.byteOffset, t.length >> 1),
      a = new Uint16Array(n.buffer, n.byteOffset, n.length >> 1);
    for (let e = 0, t = 0; e < r.length; e++, t += 2) ((a[t] = r[e] ^ 32896), (a[t + 1] = i[e] ^ 32896));
    return n;
  },
  sH = (e, t) => {
    let n = TR(t).mod(64);
    return e.blueNoise.element(n.y.mul(64).add(n.x));
  },
  cH = (e, t) => U(e.shiftRight(J(8 * t)).bitAnd(J(255))).mul(1 / 255),
  lH = (e, t, n) => cH(sH(e, t), n);
function uH(e, t, n, r, i = s) {
  let a = new wI(e, e);
  return (
    (a.format = t),
    (a.type = n),
    (a.magFilter = a.minFilter = r),
    (a.wrapS = a.wrapT = i),
    (a.generateMipmaps = !1),
    (a.colorSpace = ``),
    a
  );
}
var dH = class extends _E {
  generateNodeType() {
    return `vec4`;
  }
};
function fH(e, t, n = {}) {
  let r = {
      time: Y(0),
      frame: Y(0),
      dt: Y(1 / 60),
      L: Y(NR.L),
      waveHeight: Y($.waveHeight),
      simOrigin: Y(new on()),
      simOriginPrev: Y(new on()),
      simCell: Y($.simWorld / FR.N),
      simDt: Y(1 / $.simHz),
      simDrag: Y($.simDrag),
      simNu: Y($.simNu),
      vorticity: Y($.vorticity),
      wakeSwirl: Y($.wakeSwirl),
      wallFriction: Y($.wallFriction),
      shedPhase: Y(0),
      rippleDepth: Y($.rippleDepth),
      gEff: Y($.gEff),
      injectGain: Y($.injectGain),
      injectScale: Y(0),
      capNow: Y(new En(0, 0, -100, -100)),
      capPrev: Y(new En(0, 0, -100, -100)),
      capR: Y(0.35),
      capDir: Y(new on(0, 1)),
      capPaddle: Y(new En(0, 0, 0, 0)),
      duckEll: Array.from({ length: 24 }, (e, t) =>
        Y(t % 4 == 0 ? new En(0, -100, 0, 0) : new En(+(t % 4 == 1), +(t % 4 == 2), +(t % 4 == 3), 0.01)),
      ),
      duckCaps: Array.from({ length: 6 }, () => Y(new En(0, -100, 0, 0))),
      duckWing: Array.from({ length: 8 }, (e, t) => Y(new En(0, t % 4 == 0 ? -100 : 0, 0, 0))),
      duckBound: Y(new En(0, -100, 0, 0.01)),
      duckMapU: Y(new En(1, 0, 0, 1)),
      duckMapV: Y(new En(0, 1, 0, 64)),
      duckMapC: Y(new N(0, -100, 0)),
      duckMapN: Y(128),
      gogglesFrame: Y(new dr($.gogglesFrame)),
      gogglesLens: Y(new dr($.gogglesLens)),
      gogglesRough: Y($.gogglesRough),
      gogglesStrap: Y($.gogglesStrap),
      gogglesSky: Y($.gogglesSky),
      gogglesRim: Y($.gogglesRim),
      gogglesMirror: Y($.gogglesMirror),
      gogglesLensBlur: Y($.gogglesLensBlur),
      gogglesGlint: Y($.gogglesGlint),
      gogglesLensRough: Y($.gogglesLensRough),
      capColor: Y(new dr($.capColor)),
      capRough: Y($.capRough),
      duckBrightness: Y($.duckBrightness),
      duckSaturation: Y($.duckSaturation),
      duckNormal: Y($.duckNormal),
      duckNormalFlip: Y($.duckNormalFlipY ? -1 : 1),
      duckSpecular: Y($.duckSpecular),
      duckShadowBlend: Y($.duckShadowBlend),
      duckWrap: Y($.duckWrap),
      duckSheen: Y($.duckSheen),
      duckHeadIridescence: Y($.duckHeadIridescence),
      duckWingIridescence: Y($.duckWingIridescence),
      duckAmbient: Y($.duckAmbient),
      capVel: Y(new on()),
      rings: Array.from({ length: 10 }, () => Y(new En(0, 0, -100, 0))),
      ringsBound: Y(new En(0, 0, 0, 0)),
      wakeOn: Y(0),
      wakeSrc: Y(0),
      wakeWin: Y(new En(0, 0, 10.24, 12.5)),
      wakeShift: Y(new on()),
      wakeK: Y($.wakeK),
      pruaK: Y($.pruaK),
      cloudOffset: Y(new on()),
      cloudScale: Y($.cloudScale),
      cloudCoverage: Y($.cloudCoverage),
      cloudSoftness: Y($.cloudSoftness),
      cloudStrength: Y($.cloudStrength),
      dofLodDist: Y(1e6),
      foamTau: Y($.foamTau),
      foamBreak: Y($.foamBreak),
      foamRock: Y($.foamRock),
      foamImpact: Y($.foamImpact),
      fishRipples: Y($.fishRipples),
      fishShadow: Y($.fishShadow),
      ssrMinFresnel: Y($.ssrMinFresnel),
      foamStir: Y($.foamStir),
      foamScale: Y($.foamScale),
      foamMesoScale: Y($.foamMesoScale),
      foamMacroWeight: Y($.foamMacroWeight),
      foamMean: Y(new En(...(t?.foamInfo?.mean ?? [0.55, 0.55, 0.3, 0.65]))),
      stochastic: Y(+!!$.stochastic),
      dryTau: Y($.dryTau),
      sandFoamTau: Y($.sandFoamTau),
      foamColor: Y(new dr($.foamColor)),
      sedAmount: Y($.sedAmount),
      sedSettle: Y($.sedSettle),
      sedDensity: Y($.sedDensity),
      sedColor: Y(new dr($.sedColor)),
      whiteAmount: Y($.whiteAmount),
      whiteTau: Y($.whiteTau),
      whiteDensity: Y($.whiteDensity),
      whiteDepth: Y($.whiteDepth),
      whiteColor: Y(new dr($.whiteColor)),
      foamOpacity: Y($.foamOpacity),
      foamDetail: Y(1),
      foamBubbles: Y($.foamBubbles),
      foamNormal: Y($.foamNormal),
      foamSpecular: Y($.foamSpecular),
      foamSparkle: Y($.foamSparkle),
      foamShade: Y(1),
      locFoamOn: Y(+!!$.localFoam),
      locFoamCenter: Y(new En(1e5, 1e5, 1e5, 1e5)),
      foamOldOpacity: Y($.foamOldOpacity),
      foamRoll: Y($.foamRoll),
      flowResetA: Y(0),
      flowResetB: Y(0),
      flowWeightB: Y(0),
      absorption: Y(new N(...$.absorption)),
      scatter: Y(new dr($.scatter)),
      refraction: Y($.refraction),
      breakerRefraction: Y(1),
      sideBlur: Y($.sideBlur),
      depthBlur: Y($.depthBlur),
      depthBlurStart: Y($.depthBlurStart),
      sideClarity: Y($.sideClarity),
      ssrEnabled: Y(+!!$.ssr),
      ssrDistance: Y($.ssrDistance),
      ssrSteps: Y($.ssrSteps),
      ssrCeiling: Y(6),
      reflectionStrength: Y($.reflectionStrength),
      causticStrength: Y($.causticStrength),
      causticDepthFade: Y($.causticDepthFade),
      causticDepthBlur: Y($.causticDepthBlur),
      causticLodBias: Y(0),
      causticDispersion: Y($.causticDispersion),
      crestGlow: Y($.crestGlow),
      mistOpacity: Y($.mistOpacity),
      detailStrength: Y($.detailStrength),
      detailNorm: Y(1),
      boreBoil: Y($.boreBoil),
      boilNorm: Y(1),
      fresnelF0: Y($.fresnelF0),
      roughness: Y($.roughness),
      glitter: Y($.glitter),
      sunDir: Y(e.clone()),
      sunColor: Y(new dr(1, 0.95, 0.86)),
      sunIntensity: Y($.sunIntensity),
      ambient: Y($.ambient),
      sh: Array.from({ length: 9 }, () => Y(new N())),
      skyUp: Y(new N()),
      envLodBias: Y(0),
      shadowSoft: Y(Math.tan(an.degToRad($.shadowSoftness))),
      capWetLine: Y(-100),
      contactFoam: Y($.contactFoam),
      meniscus: Y($.meniscus),
      charRipples: Y($.charRipples),
      tileBreak: Y(+!!$.tileBreak),
      macroVariation: Y($.macroVariation),
      wetSmooth: Y($.wetSmooth),
      swashFlatStart: Y($.swashFlatStart),
      swashFlatFull: Y($.swashFlatFull),
      swashRoughStart: Y($.swashRoughStart),
      swashRoughFull: Y($.swashRoughFull),
      glint: Y($.glint),
      glintDensity: Y($.glintDensity),
      puddles: Y($.puddles),
      pebbles: Y($.pebbles),
      pebbleTile: Y($.pebbleTile),
      pebbleBandLow: Y($.pebbleBandLow),
      pebbleBandHigh: Y($.pebbleBandHigh),
      sandMicro: Y($.sandMicro),
      grassOn: Y(+!!$.grass),
      grassCanopy: Y($.grassCanopy),
      grassCanopyK: Y(1),
      grassNear: Y($.grassNear),
      sectionDarkFloor: Y($.sectionDarkFloor),
      sectionDarkRate: Y($.sectionDarkRate),
      sectionSandMin: Y($.sectionSandMin),
      sectionStrata: Y($.sectionStrata),
      sedThin: Y($.sedThin),
      sedOutcrop: Y($.sedOutcrop),
      rockTopClear: Y($.rockTopClear),
      rockLedgeSand: Y($.rockLedgeSand),
      rockTideBand: Y($.rockTideBand),
      rockTideDark: Y($.rockTideDark),
      curvWet: Y($.curvWet),
      curvCrest: Y($.curvCrest),
      blendSoft: Y($.blendSoft),
      sandTile: Y($.sandTile),
      grassTile: Y($.grassTile),
      rockTile: Y($.rockTile),
      sandNormal: Y($.sandNormal),
      grassNormal: Y($.grassNormal),
      rockNormal: Y($.rockNormal),
      wetSand: Y($.wetSand),
      wetSandTile: Y($.wetSandTile),
      wetSandNormal: Y($.wetSandNormal),
      boulderRock: Y($.boulderRock),
      boulderTile: Y($.boulderTile),
      boulderNormal: Y($.boulderNormal),
      wetSandGain: Y(new N(1, 1, 1)),
      boulderGain: Y(new N(1, 1, 1)),
      sandDec0: Y(new En(1, 1, 1, 0)),
      sandDec1: Y(new En(1, 1, 1, 0)),
      sandLuma: Y(new En(0, 1, 0, 1)),
      rockDec0: Y(new En(1, 1, 1, 0)),
      rockDec1: Y(new En(1, 1, 1, 0)),
      rockLuma: Y(new En(0, 1, 0, 1)),
      grassFringe: Y($.grassFringe),
      grassFlow: Y($.grassFlow),
      grassFadeBand: Y($.grassFadeBand),
      plinthColor: Y(new dr($.plinthColor)),
      bgTop: Y(new dr($.bgTop)),
      bgBottom: Y(new dr($.bgBottom)),
      bgVignette: Y($.bgVignette),
      trailWetTau: Y($.trailWetTau),
      grassHeight: Y($.grassHeight),
      grassWind: Y($.grassWind),
      grassWaveCoherence: Y($.grassWaveCoherence),
      grassGustSheen: Y($.grassGustSheen),
      grassGroundGust: Y($.grassGroundGust),
      windDrift: Y($.windDrift),
      godRays: Y($.godRays),
      terrainFarStart: Y($.terrainFarStart),
      terrainFarEnd: Y($.terrainFarEnd),
      godRaysContrast: Y($.godRaysContrast),
      godRaysSmooth: Y($.godRaysSmooth),
      godRaysSoft: Y($.godRaysSoft),
      windRipples: Y($.windRipples),
      grassMinPixels: Y($.grassMinPixels),
      grassFarFade: Y($.grassFarFade),
      grassTuftFrom: Y($.grassTuftFrom),
      grassTuftSpread: Y($.grassTuftSpread),
      grassThinContrast: Y($.grassThinContrast),
      grassFarEnd: Y($.grassFarEnd),
      grassEdgeShort: Y($.grassEdgeShort),
      grassTuftSize: Y($.grassTuftSize),
      grassTuftGap: Y($.grassTuftGap),
      grassSoilSand: Y($.grassSoilSand),
      grassTuftBoost: Y($.grassTuftBoost),
      grassTuftColor: Y($.grassTuftColor),
      grassTuftWind: Y($.grassTuftWind),
      grassSpikes: Y($.grassSpikes),
      grassTrail: Y($.grassTrail),
      duneGap: Y($.grassTuftGap),
      duneSand: Y($.grassSoilSand),
      duneShadow: Y(1),
      sandMean: Y(new N()),
      grassTipPx: Y(0.7),
      grassDuckGap: Y($.grassDuckGap),
      grassDuckPush: Y($.grassDuckPush),
      grassPalette: Y($.grassPalette),
      grassPaletteChroma: Y($.grassPaletteChroma),
      grassPaletteD: Y(new un().multiplyScalar(0)),
      grassArch: Y($.grassArch),
      skyBackground: Y(+!!$.skyBackground),
      hdrDither: Y(0),
      wetTop: Y(1),
      ssrJitter: Y(1),
      noiseShift: Y(0),
      noiseShiftSim: Y(0),
      debugView: Y(0),
    },
    i = PR.N,
    a = { info: tH(n.terrainHeight) },
    s = rH(a.info, i, i, re, g),
    c = t.coastSdf,
    l = c ? LV(rH(c.data, c.meta.N, c.meta.N, j, g)) : rH(new Uint8Array([0, 128, 0, 255]), 1, 1, j, g);
  a.coastSdf = c ? c.meta : null;
  let u = n.detail ?? hz(...(n.detailWind ?? [])),
    d = (e, t, n = RR.M, r = RR.frames) => {
      let i = LV(new kn(e, n, n, r));
      return (
        (i.format = t),
        (i.type = g),
        (i.magFilter = i.minFilter = f),
        (i.wrapS = i.wrapT = i.wrapR = o),
        (i.generateMipmaps = !1),
        (i.unpackAlignment = 1),
        (i.colorSpace = ``),
        (i.needsUpdate = !0),
        i
      );
    },
    p = d(new Uint8Array([128, 128]), re, 1, 1),
    m = u.data,
    h = !1,
    _ = !1,
    v = 0;
  r.detailNorm.value = 1 / Math.max(u.rms, 0.001);
  function y(e = null, t = m) {
    if (h || (_ && !e)) return !1;
    if (!t) throw Error(`dettaglio: la copia CPU è già stata liberata (passare rg, da bakeDetail)`);
    let n = performance.now(),
      i = e ? d(oH(t, e.data), j) : d(iH(t), re);
    ((v = performance.now() - n), e && (r.boilNorm.value = 1 / Math.max(e.rms, 0.001)));
    let a = ve.detail.value;
    return ((ve.detail.value = i), (be.detailTex = p = i), a.dispose(), (h = !!e), (_ = !0), (m = null), !0);
  }
  let b = bz(),
    x = t?.hdr ?? null,
    S = t?.hdr ? t.hdrInfo : null,
    w = () => !!S,
    T = w() ? Fz(x, S, $.sunAzimuth) : Mz(e);
  r.envLodBias.value = Math.log2(T.env.image.width / 1024);
  let E = () => {
    let e = T.sh;
    for (let t = 0; t < 9; t++) r.sh[t].value.set(e[t * 3], e[t * 3 + 1], e[t * 3 + 2]);
    for (let t = 0; t < 3; t++)
      r.skyUp.value.setComponent(t, Math.max(e[t] + e[3 + t] - e[18 + t] - e[24 + t], 0));
  };
  E();
  let D = C,
    O = g,
    k = j,
    A = f,
    ee = uH(FR.N, k, D, A, o),
    M = uH(FR.N, k, D, A, o),
    te = [0, 1].map(() => uH(FR.N, k, D, A)),
    ne = uH(LR.N, k, O, A),
    ie = uH(LR.N, k, O, A),
    ae = uH(LR.N, k, O, A),
    oe = uH(LR.localN, k, D, A),
    se = uH(LR.localN, k, D, A),
    ce = uH(LR.localN, k, D, A),
    le = uH(LR.N, k, D, A),
    ue = uH(LR.N, k, D, A),
    de = uH(LR.N, k, D, A),
    fe = uH(IR.N, k, O, A),
    pe = uH(IR.N, k, D, A),
    me = uH(LR.flowN, k, D, A),
    he = uH(LR.flowN, k, D, A),
    ge = uH(IR.N, k, D, A),
    _e = uH(IR.N, k, D, A),
    ve = {
      bakeInfo: yR(s),
      coastSdf: yR(l),
      detail: KL(new dH(p)),
      pattern: yR(b),
      blueNoise: hR(new iE(t.blueNoise, 1), `uint`, 4096).toReadOnly(),
      foamSplat: PL(LR.N * LR.N, `uint`).toAtomic(),
      sandBed: PL(LR.N * LR.N, `float`),
      farRipples: yR(te[0]),
      simSplat: PL(FR.N * FR.N, `int`).toAtomic(),
      terraAlbedo: yR(t.terra.albedo),
      terraNormal: yR(t.terra.normal),
      env: yR(T.env),
      foamTex: yR(t.foam),
      pebbles: yR(t.pebbles),
      strand: yR(t.strand),
      fauna: yR(t.fauna),
      sandAR: yR(t.terrain.sand.albedo),
      sandNA: yR(t.terrain.sand.normal),
      grassAR: yR(t.terrain.grass.albedo),
      grassNA: yR(t.terrain.grass.normal),
      rockAR: yR(t.terrain.rock.albedo),
      rockNA: yR(t.terrain.rock.normal),
      comp: yR(ge),
      compVel: yR(_e),
      oceanFlow: yR(pe),
      foam: yR(ne),
      locFoam: yR(oe),
      terrainWater: yR(le),
      body: yR(ue),
      flow: yR(me),
    };
  function ye() {
    ((r.wetSand.value = (ve.sandAR.value.layers ?? 1) > 1 ? $.wetSand : 0),
      r.sandMean.value.set(
        ...(t.terrainSets.find((e) => e.name === $.sandSet)?.mean ?? [0.2824, 0.2386, 0.194]),
      ),
      (r.boulderRock.value = (ve.rockAR.value.layers ?? 1) > 1 ? $.boulderRock : 0));
    for (let [e, t, n] of [
      [r.wetSandGain, ve.sandAR, $.wetSandMatch],
      [r.boulderGain, ve.rockAR, $.boulderMatch],
    ]) {
      let r = t.value.userData?.variantGain ?? [1, 1, 1];
      e.value.set(...r.map((e) => 1 + (e - 1) * n));
    }
    for (let e of [`sand`, `rock`]) {
      let t = ve[`${e}AR`].value.userData?.decode ?? [];
      for (let n = 0; n < 2; n++) {
        let i = t[n] ?? t[0] ?? { mode: 0 };
        (r[`${e}Dec${n}`].value.set(...(i.tint ?? [1, 1, 1]), i.mode),
          r[`${e}Luma`].value.setComponent(n * 2, i.lo ?? 0).setComponent(n * 2 + 1, i.hi ?? 1));
      }
    }
  }
  ye();
  let be = {
    bakeInfoTex: s,
    coastSdfTex: l,
    detailTex: p,
    patternTex: b,
    simA: ee,
    simB: M,
    foamA: ne,
    foamB: ie,
    foamHat: ae,
    locFoamA: oe,
    locFoamB: se,
    locProposal: ce,
    flowA: me,
    flowB: he,
    terrainWaterTex: le,
    swellCacheTex: pe,
    bodyA: ue,
    bodyB: de,
    bodySrcTex: fe,
    compTex: ge,
    compVelTex: _e,
    farRipples: te,
    get env() {
      return T.env;
    },
  };
  return {
    U: r,
    T: ve,
    cpu: a,
    detailMs: u.ms,
    useHDR: w,
    syncVariants: ye,
    setDetail: y,
    get detailCPU() {
      return m;
    },
    get detailBoil() {
      return h;
    },
    get packMs() {
      return v;
    },
    get hdrInfo() {
      return S;
    },
    setHDR(e, t) {
      ((x = e), (S = t));
    },
    terra: t.terra,
    tex: be,
    updateEnvironment(e) {
      let t = w() ? Fz(x, S, $.sunAzimuth, T) : Mz(e, T);
      (t !== T &&
        ((ve.env.value = t.env),
        T.env.dispose(),
        (T = t),
        (r.envLodBias.value = Math.log2(t.env.image.width / 1024))),
        E());
    },
  };
}
var pH = 1 / (2 * Math.PI),
  mH = 1 / Math.PI,
  hH = (e) =>
    X(
      rL(e.z, e.x).mul(pH).add(0.5),
      nL(_L(e.y, -1, 1))
        .mul(mH)
        .add(0.5),
    ),
  gH = (e, t, n, r) => {
    let i = n.x.mul(r.z).sub(n.z.mul(r.x)),
      a = dR(i).div(W(eL(i), 1e-12));
    return X(e.mul(r.z).sub(t.mul(n.z)), t.mul(n.x).sub(e.mul(r.x))).mul(a);
  },
  _H = (e, t) => U(1 - t * t).div(nR(W(U(1 + t * t).sub(e.mul(2 * t)), 1e-4), 1.5)),
  vH = (e, t, n, r) =>
    n === 0
      ? _H(e, t)
          .mul(r)
          .add(1 - r)
      : _H(e, t)
          .mul(r)
          .add(_H(e, n).mul(1 - r)),
  yH = 1.5;
function bH(e, t) {
  let { U: n, T: r } = e,
    i = (e = 0, t = cR.xy, i = n.noiseShift) => DL(lH(r, t, e).add(i)),
    a = () => Z(n.sunColor).mul(n.sunIntensity),
    o = (e) => {
      let t = n.sh;
      return W(
        Z(t[0])
          .add(Z(t[1]).mul(e.y))
          .add(Z(t[2]).mul(e.z))
          .add(Z(t[3]).mul(e.x))
          .add(Z(t[4]).mul(e.x.mul(e.y)))
          .add(Z(t[5]).mul(e.y.mul(e.z)))
          .add(Z(t[6]).mul(e.z.mul(e.z).mul(3).sub(1)))
          .add(Z(t[7]).mul(e.x.mul(e.z)))
          .add(Z(t[8]).mul(e.x.mul(e.x).sub(e.y.mul(e.y)))),
        Z(0),
      ).mul(n.ambient);
    },
    s = () => Z(n.skyUp).mul(n.ambient),
    c = (e, t) => r.env.sample(hH(e)).level(t.add(n.envLodBias.mul(_L(t, 0, 1)))).rgb,
    l = (e, t, r, { ao: i = U(1), sunScale: s = U(1), skyScale: c = U(1) } = {}) => {
      let l = sR(CL(t, n.sunDir));
      return e.mul(a().mul(l).mul(r).mul(s).add(o(t).mul(i).mul(c)));
    },
    u = (e, t, r, i) => {
      let o = n.sunDir,
        s = XL(o.add(t)),
        c = sR(CL(e, s)),
        l = sR(CL(e, o)),
        u = W(CL(e, t), 0.05),
        d = r.mul(r),
        f = d.mul(d),
        p = c.mul(c).mul(f.sub(1)).add(1),
        m = f.div(p.mul(p).mul(Math.PI)),
        h = G(i, U(1), nR(U(1).sub(sR(CL(s, t))), 5));
      return a().mul(m.mul(h).mul(l).div(u.mul(4)));
    },
    d = (e, t, r, i) => {
      let o = XL(n.sunDir.add(t)),
        s = sR(CL(e, n.sunDir));
      return a().mul(
        nR(sR(CL(e, o)), r)
          .mul(s)
          .mul(i),
      );
    },
    f = (e, t) => {
      let n = TL(EL(VL(W(e, Z(1e-5)))).sub(Z(6, 6, 5)));
      return e.add(n.mul(t));
    },
    p = (e) => {
      let t = Z(e).toVar();
      return (
        H(n.hdrDither.greaterThan(0.5), () => {
          t.assign(f(W(t, Z(0)), i(0)));
        }),
        t
      );
    },
    m = (e) => {
      let t = e.add(X(0.045, -0.018).mul(n.time)),
        r = fR(CL(t, X(0.29, -0.37))),
        i = fR(CL(t, X(0.23, 0.12)).add(r)).mul(fR(CL(t, X(-0.12, 0.32)).sub(r.mul(0.6))));
      return n.absorption.mul(i.mul(0.16).add(1));
    },
    h = (e, t) => {
      let r = m(t).toVar(),
        i = U(1).sub(n.sunDir.y.mul(n.sunDir.y)).div(1.776889),
        a = pR(W(U(1).sub(i), 0.05));
      return { sun: wL(r.mul(e.div(a)).negate()), sky: wL(r.mul(e.mul(1.2)).negate()) };
    };
  return {
    sunRadiance: a,
    irradiance: o,
    skyUp: s,
    envRadiance: c,
    diffuse: l,
    sunSpecular: u,
    sunPhong: d,
    ditherHDR: p,
    ditherULP: f,
    waterAbsorption: m,
    waterAttenuation: h,
    underwaterLight: (e, r, i, { fish: a = !1 } = {}) => {
      let o = Z(1).toVar(),
        s = Z(1).toVar();
      return (
        H(i.greaterThan(0.001), () => {
          let c = W(r.sub(e.y), 0),
            l = h(c, e.xz),
            u = a ? t.sampleWithFish(e.xz, c) : { caust: t.sample(e.xz, c), fish: U(1) },
            d = G(Z(1), u.caust, HL(n.causticStrength, 1)).toVar(),
            f = W(n.causticStrength, 1),
            p = G(nR(W(d, 1e-4), Z(f)), d.sub(1).mul(f).add(1), mR(Z(1), d)).mul(u.fish);
          (o.assign(G(Z(1), l.sun.mul(p), i)), s.assign(G(Z(1), l.sky, i)));
        }),
        { sun: o, sky: s }
      );
    },
    caustics: t,
    blueNoise: i,
  };
}
var xH = 2.5,
  SH = 0.8,
  CH = { max: xH, c6: 1 / 6, c120: 1 / 120, c24: 1 / 24, tan2: -2 };
function wH(e, t, n, r = CH) {
  let i = e * e,
    a = t * Math.min(r.max / 2 / Math.sqrt(Math.max(i, 1e-6)), 1),
    o = i * a * a,
    s = 1 + o * (o * r.c120 - r.c6),
    c = 1 + o * (o * r.c24 - 0.5),
    l = (e, t) => e * (1 - n) + t * n;
  return {
    off: e * t * l(t, a * s * s),
    up: t * l(1 - Math.min(i, 1.5) * 0.3 * t, s * c),
    tan: [e * l(2 * t, 2 * a * s * c), l(1, 1 + r.tan2 * o * s * s)],
  };
}
function TH(e, t, n = CH) {
  let r = 0,
    i = 0;
  for (let a = 0; a < 32; a++) {
    let o = 0.12 + (0.5 * (a + 0.5)) / 32;
    for (let a = 0; a < 16; a++) {
      let s = (a + 0.5) / 16,
        c = 1 - 0.85 * s;
      ((r += c * wH(o * (1 + t * e), s, e, n).up), (i += c * wH(o, s, 0, n).up));
    }
  }
  return r / i;
}
function EH(e) {
  let t = Math.min(4 * e, 1),
    n = SH * e;
  return [t, n, e > 0 ? 1 / TH(t, n) : 1];
}
var DH = [0.2126, 0.7152, 0.0722],
  OH = [0.1701, 0.1232, 0.0281],
  kH = { glaucous: `#7f9a86`, straw: `#c4ad7f`, share: 2 / 3 },
  AH = [0.8, 1.02, 0.72],
  jH = [1.12, 1.02, 0.8],
  MH = [0.7, 0.79],
  NH = (e) => (e < 0.04045 ? e * 0.0773993808 : (e * 0.9478672986 + 0.0521327014) ** 2.4),
  PH = (e) => [1, 3, 5].map((t) => NH(parseInt(e.slice(t, t + 2), 16) / 255)),
  FH = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2],
  IH = (e, t) => e.map((n) => 1 + t * (n / FH(e, DH) - 1));
function LH(e, t = 1, n = kH, r = OH) {
  let i = [...AH, ...jH, 0, MH[0], 0];
  if (!(e > 0)) return { De: Array(9).fill(0), tints: i, theta: 0, scale: 1 };
  let a = IH(PH(n.glaucous), t),
    o = IH(PH(n.straw), t),
    s = a.map((e, t) => n.share * e + (1 - n.share) * o[t]),
    c = FH(r, DH),
    l = r.map((e) => e - c),
    u = s.map((e) => (e - 1) * c),
    d = Math.hypot(...DH),
    f = DH.map((e) => e / d),
    p = FH(l, l),
    m = FH(l, u) / p,
    h = FH(f, [l[1] * u[2] - l[2] * u[1], l[2] * u[0] - l[0] * u[2], l[0] * u[1] - l[1] * u[0]]) / p,
    g = Math.atan2(h, m),
    _ = Math.hypot(m, h),
    v = _ ** +e,
    y = v * Math.cos(e * g),
    b = v * Math.sin(e * g),
    x = [
      [y, -b * f[2], b * f[1]],
      [b * f[2], y, -b * f[0]],
      [-b * f[1], b * f[0], y],
    ],
    S = Array(9);
  for (let e = 0; e < 3; e++)
    for (let t = 0; t < 3; t++) {
      let n = 0;
      for (let r = 0; r < 3; r++) n += x[e][r] * (+(r === t) - DH[t]);
      S[t * 3 + e] = DH[t] + n - +(e === t);
    }
  let C = a.map((e, t) => e / s[t]),
    w = o.map((e, t) => e / s[t]),
    T = FH(AH, DH),
    E = FH(jH, DH),
    D = (T + E) / 2 / (n.share * T + (1 - n.share) * E),
    O = C.map((e) => (e * D * T) / FH(C, DH)),
    k = w.map((e) => (e * D * E) / FH(w, DH)),
    A = [...O, ...k, 1, MH[1], 0];
  return { De: S, tints: i.map((t, n) => t + e * (A[n] - t)), theta: g, scale: _ };
}
function RH(e, t) {
  let n = J(e.x.add(512))
      .add(J(e.y.add(512)).mul(J(1024)))
      .add(J(t))
      .mul(J(747796405))
      .add(J(2891336453)),
    r = n
      .shiftRight(n.shiftRight(J(28)).add(J(4)))
      .bitXor(n)
      .mul(J(277803737));
  return CR(r.shiftRight(J(22)).bitXor(r)).toVar();
}
function zH(e, t) {
  let n = Q(0).toVar(),
    r = e.div(t.grassTuftSize).toVar();
  for (let e of [!1, !0]) {
    let t = e ? -0.79 : 0.41,
      i = X(Math.cos(t), Math.sin(t)),
      a = X(-Math.sin(t), Math.cos(t)),
      o = X(CL(r, i), CL(r, a))
        .mul(e ? 1.83 : 1)
        .toVar(),
      s = EL(o).toVar();
    for (let t = 0; t < 4; t++) {
      let r = s.add(X(t & 1, t >> 1)),
        c = RH(r, e ? 1048576 : 0),
        l = o
          .sub(r)
          .sub(c.xy.sub(0.5).mul(0.68))
          .div(G(0.33, 0.55, c.z))
          .toVar(),
        u = e ? l.y : l.x,
        d = CL(l, l).add(u.mul(u).mul(c.x.mul(0.8))),
        f = q(0, 0.88, U(1).sub(d))
          .mul(e ? q(0.45, 0.86, c.w).mul(0.8) : 1)
          .toVar(),
        p = i.mul(l.x).add(a.mul(l.y)),
        m = c.w.add(c.z.mul(1 / 512)).mul(e ? 0.55 : 1);
      n.assign(K(f.greaterThan(n.z), Q(p, f, m), n));
    }
  }
  return n;
}
var BH = (e, t) => G(t.duneGap, 1, e.mul(t.grassTuftBoost).clamp(0, 1)),
  VH = (e) => e.duneGap.lessThan(1).and(e.duneSand.greaterThan(0)),
  HH = (e, t, n) => K(VH(n), sR(U(2).sub(e.mul(3))).mul(G(0.62, 0.18, q(16, 65, t))), U(0)),
  UH = 0.1,
  WH = 1.5,
  GH = 1.3,
  KH = (e, t) => {
    try {
      e.setPointerCapture(t);
    } catch {}
  },
  qH = () => matchMedia(`(hover: none) and (pointer: coarse)`).matches;
function JH(e) {
  document.body.classList.add(`touch`);
  let t = document.createElement(`div`);
  ((t.id = `touch`),
    (t.innerHTML = `
		<div class="stick" role="slider" aria-label="move the duck" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="knob"></div></div>
		<div class="buttons">
			<button type="button" data-key="KeyQ" aria-label="quack">Quack</button>
			<button type="button" data-key="Space" aria-label="fly">Fly</button>
		</div>`),
    document.body.appendChild(t));
  for (let e of [`pointermove`, `pointerup`, `pointercancel`])
    t.addEventListener(e, (e) => e.stopPropagation());
  let n = e.keys,
    r = e.stick,
    i = t.querySelector(`.stick`),
    a = i.querySelector(`.knob`),
    o = null,
    s = 0,
    c = 0,
    l = 1,
    u = 1,
    d = !1,
    f = () => {
      ((o = null),
        (r.active = !1),
        (r.x = r.y = 0),
        (a.style.transform = ``),
        i.setAttribute(`aria-valuenow`, `0`),
        i.style.setProperty(`--tx`, 0),
        i.style.setProperty(`--ty`, 0),
        i.classList.remove(`run`),
        n.delete(`ShiftLeft`),
        (d = !1));
    },
    p = (e) => {
      let t = e.clientX - s,
        o = e.clientY - c,
        f = Math.hypot(t, o),
        p = f / l,
        m = f > 0 ? t / f : 0,
        h = f > 0 ? o / f : 0,
        g = Math.min(p, 1),
        _ = g * u;
      ((a.style.transform = `translate(${m * _}px, ${h * _}px) scale(1.1)`),
        i.style.setProperty(`--tx`, (m * g).toFixed(2)),
        i.style.setProperty(`--ty`, (h * g).toFixed(2)));
      let v = p > UH;
      ((d = v && (d ? p > GH : p > WH)),
        (r.x = v ? m : 0),
        (r.y = v ? h : 0),
        (r.active = !0),
        i.setAttribute(`aria-valuenow`, d ? `100` : v ? `50` : `0`),
        i.classList.toggle(`run`, d),
        d ? n.add(`ShiftLeft`) : n.delete(`ShiftLeft`));
    };
  (i.addEventListener(`pointerdown`, (e) => {
    if (o !== null) return;
    ((o = e.pointerId), KH(i, o));
    let t = i.getBoundingClientRect();
    ((s = t.left + t.width / 2),
      (c = t.top + t.height / 2),
      (l = t.width / 2),
      (u = Math.max(1, (t.width - a.offsetWidth) / 2 + a.offsetWidth * 0.18)),
      p(e),
      e.preventDefault());
  }),
    i.addEventListener(`pointermove`, (e) => {
      e.pointerId === o && p(e);
    }));
  for (let e of [`pointerup`, `pointercancel`, `lostpointercapture`])
    i.addEventListener(e, (e) => {
      e.pointerId === o && f();
    });
  for (let e of t.querySelectorAll(`button`)) {
    let t = e.dataset.key,
      r = () => {
        (n.delete(t), e.classList.remove(`on`));
      };
    e.addEventListener(`pointerdown`, (r) => {
      (KH(e, r.pointerId), n.add(t), e.classList.add(`on`), r.preventDefault());
    });
    for (let t of [`pointerup`, `pointercancel`, `lostpointercapture`]) e.addEventListener(t, r);
    e.addEventListener(`contextmenu`, (e) => e.preventDefault());
  }
  return (
    window.addEventListener(`blur`, f),
    document.addEventListener(`visibilitychange`, () => {
      document.hidden && f();
    }),
    { element: t }
  );
}
var YH = [`low`, `medium`, `high`],
  XH = { low: `Beautiful`, medium: `Very beautiful`, high: `Extremely beautiful` },
  ZH = {
    high: {
      off: [],
      aa: `TAA`,
      dofScale: 0.5,
      dofLodPx: 1 / 0,
      ssrSteps: 1,
      ssrScale: 0.5,
      ssrJitter: 1,
      causticsRes: 512,
      causticsEvery: 2,
      causticsGrid: 383,
      terrainFar: 1,
      grass: 1,
      grassNear: 1,
      insects: 1,
      fish: 1,
      crabs: 1,
      spray: 1,
      sandBlow: 1,
      bloomFFT: 512,
      texRes: null,
      clouds: `volume`,
      duckMap: 128,
      wakeEvery: 1,
      ringsWithWake: 0.5,
      grassTipPx: 0.7,
      grassFarEnd: 0,
      grassPack: 1,
    },
    medium: {
      off: [
        `haze`,
        `ao`,
        `fog`,
        `boreBoil`,
        `foamShade`,
        `mist`,
        `rockSpray`,
        `duckSplash`,
        `sprayShadow`,
        `duckWake`,
        `breakerRefraction`,
      ],
      aa: `TAA`,
      dofScale: 0.25,
      dofLodPx: 8,
      ssrSteps: 1,
      ssrScale: 0.5,
      ssrJitter: 1,
      causticsRes: 384,
      causticsEvery: 2,
      causticsGrid: 255,
      terrainFar: 0.6,
      grass: 0.625,
      grassNear: 0.8,
      insects: 0.6,
      fish: 0.6,
      crabs: 0.8,
      spray: 0.8,
      sandBlow: 0.7,
      bloomFFT: 256,
      texRes: null,
      clouds: `lite`,
      duckMap: 96,
      wakeEvery: 1,
      ringsWithWake: 0.5,
      grassTipPx: 0.7,
      grassFarEnd: 0,
      grassPack: 1,
    },
    low: {
      off: [
        `haze`,
        `fog`,
        `contact`,
        `ao`,
        `godRays`,
        `glare`,
        `flare`,
        `hexTiling`,
        `glints`,
        `fishShadow`,
        `foamDetail`,
        `boreBoil`,
        `foamShade`,
        `localFoam`,
        `mist`,
        `rockSpray`,
        `duckSplash`,
        `sprayShadow`,
        `duckWake`,
        `breakerRefraction`,
      ],
      aa: `FXAA`,
      dofScale: 0.25,
      dofLodPx: 3,
      ssrSteps: 0.7,
      ssrScale: 0.25,
      ssrJitter: 0,
      causticsRes: 256,
      causticsEvery: 4,
      causticsGrid: 255,
      terrainFar: 0.25,
      grass: 0.25,
      grassNear: 0.6,
      insects: 0.3,
      fish: 0.35,
      crabs: 0.5,
      spray: 0.4,
      sandBlow: 0,
      bloomFFT: 256,
      texRes: `1k`,
      clouds: `lite`,
      duckMap: 96,
      wakeEvery: 1,
      ringsWithWake: 0.5,
      grassTipPx: 0.7,
      grassFarEnd: 0,
      grassPack: 1,
    },
  };
((ZH.high.strand = 1), (ZH.medium.strand = 0.6), (ZH.low.strand = 0.3));
for (let e of Object.values(ZH)) e.grassTuftGap = 1;
for (let e of [`grassSheen`, `grassViewWidth`, `grassDuckBend`, `grassArch`, `grassTrail`])
  ((ZH.high[e] = 1), (ZH.medium[e] = ZH.low[e] = 0));
var QH = qH() ? `mobile` : `desktop`,
  $H = {
    high: {
      causticsGrid: 255,
      ringsWithWake: 0,
      grassSheen: 0,
      grassViewWidth: 0,
      grassDuckBend: 0,
      grassArch: 0,
      grassTrail: 0,
    },
    medium: { causticsEvery: 3, grass: 0.5, grassFarEnd: 0 },
    low: { grassFarEnd: 0 },
  };
if (QH === `mobile`) {
  for (let e of YH) Object.assign(ZH[e], $H[e]);
  ZH.medium.off.includes(`localFoam`) || ZH.medium.off.push(`localFoam`);
}
var eU = ``
    .split(`,`)
    .map((e) => e.trim())
    .filter(Boolean),
  tU = {};
for (let e of ``.split(`,`).filter(Boolean)) {
  let [t, n = ``] = e.split(`:`).map((e) => e.trim());
  if (ZH[t] && !e.includes(`:`)) {
    let { off: e, aa: n, ...r } = ZH[t];
    Object.assign(tU, r);
    continue;
  }
  if (!(t in ZH.high) || t === `off`) {
    console.warn(
      `?q: leva sconosciuta "${t}" (valide: ${Object.keys(ZH.high)
        .filter((e) => e !== `off`)
        .join(`, `)})`,
    );
    continue;
  }
  tU[t] = n === `null` ? null : n === `Infinity` ? 1 / 0 : n !== `` && !isNaN(+n) ? +n : n;
}
for (let e of Object.values(ZH)) Object.assign(e, tU);
Object.keys(tU).length && console.info(`?q: leve sovrascritte in ogni livello ${JSON.stringify(tU)}`);
var nU = { tier: `high`, ...ZH.high },
  rU = [`grass`, `grassNear`, `insects`, `fish`, `crabs`, `spray`, `sandBlow`];
function iU(e) {
  return ZH[e] ? e : e === `ultra` ? `high` : e === `minimum` ? `low` : null;
}
function aU({ U: e, pipeline: t, perf: n, caustics: r, fish: i, insects: a, clouds: o = null }) {
  let s = { fish: i.uniforms, insects: a.uniforms },
    c = { ...ZH.high },
    l = n.items.map((e) => e.key),
    u = eU.filter((e) => l.includes(e));
  if (eU.length) {
    let e = eU.filter((e) => !l.includes(e));
    console.info(
      `?off: spente in ogni livello ${u.join(`, `) || `niente`}` +
        (e.length ? `; sconosciute ${e.join(`, `)} (valide: ${l.join(`, `)})` : ``),
    );
  }
  `${l.join(`, `)}`;
  function d(t, i = !1) {
    ((t = iU(t) ?? `high`), ($.quality = t), (c = { ...ZH[t] }), (nU.tier = t));
    for (let e of Object.keys(c)) (i || !rU.includes(e)) && e !== `off` && (nU[e] = c[e]);
    (n.setForcedOff([...c.off, ...u]),
      (e.grassTipPx.value = nU.grassTipPx),
      (nU.grassPack = Math.min(Math.max(Math.round(+nU.grassPack) || 1, 1), 3)),
      (e.duckMapN.value = Math.min(128, Math.max(32, Math.round((+nU.duckMap || 128) / 8) * 8))),
      r.setResolution(nU.causticsRes),
      r.setGrid(nU.causticsGrid),
      `${t}${QH}${[...n.forced].join(`, `) || `nothing`}${n.active.taa ? nU.aa : `none`}${nU.dofScale}${nU.ssrScale}${nU.bloomFFT}${nU.causticsRes}${nU.causticsGrid}${nU.terrainFar}${nU.grass}`,
      Number.isFinite(+nU.grassFarEnd) && nU.grassFarEnd > 0 && nU.grassFarEnd + ``,
      nU.grassPack > 1 && `${nU.grassPack}`,
      `${nU.texRes ?? `params`}${nU.clouds}${e.duckMapN.value}`);
  }
  function f(e) {
    let t = Math.min(e / 1.2, 1);
    for (let e of rU) {
      let n = c[e] - nU[e];
      nU[e] = Math.abs(n) < 0.001 ? c[e] : nU[e] + Math.sign(n) * Math.min(Math.abs(n), t);
    }
  }
  let p = -1;
  function m() {
    let r = n.active.taa ? ($.aa === `TAA` ? nU.aa : $.aa) : `nessuno`;
    t.aaMode !== r && t.setAA(r);
    let a = Math.round($.fishCount * nU.fish);
    ((s.fish.count.value = a),
      (i.mesh.count = i.shadowMesh.count = Math.max(a, 1)),
      (s.insects.midges.value = Math.round($.midgeCount * nU.insects)),
      (s.insects.flies.value = Math.round($.flyCount * nU.insects)),
      (e.ssrSteps.value = Math.max(4, Math.round($.ssrSteps * nU.ssrSteps))),
      (e.ssrJitter.value = nU.ssrJitter),
      (e.terrainFarStart.value = $.terrainFarStart * nU.terrainFar),
      (e.grassNear.value = $.grassNear * nU.grassNear));
    let c = +$.grassFarEnd,
      l = +nU.grassFarEnd,
      u = Math.min(c > 0 ? c : 1 / 0, l > 0 ? l : 1 / 0);
    ((e.grassFarEnd.value = Number.isFinite(u) ? u : 0),
      e.grassFarEnd.value !== p &&
        ((p = e.grassFarEnd.value), p > 0 && `${p}`, `${$.grassFarEnd}${nU.grassFarEnd}`),
      (e.terrainFarEnd.value = $.terrainFarEnd * nU.terrainFar),
      o?.setLook($.cloudsLook === `volume` || $.cloudsLook === `lite` ? $.cloudsLook : nU.clouds));
  }
  return {
    Q: nU,
    TIERS: ZH,
    apply: d,
    update: f,
    enforce: m,
    get tier() {
      return nU.tier;
    },
    describe: () =>
      `${XH[nU.tier]} (${nU.tier}, ${QH})${u.length ? ` − ${u.join(`, `)}` : ``}${Object.keys(tU).length ? ` + ?q` : ``}${nU.grassPack > 1 ? ` · grass ${nU.grassPack} blades per instance` : ``}`,
  };
}
var oU = 512,
  sU = 4,
  cU = 0.05,
  lU = 3 << 16,
  uU = 3,
  dU = -1,
  fU = 8,
  pU = 0.35,
  mU = (e, t, n) => {
    let r = Math.min(Math.max((n - e) / (t - e), 0), 1);
    return r * r * (3 - 2 * r);
  },
  hU = (e, t) => G(t.oneMinus(), 1, q(0.15, 0.85, e));
function gU(e, t) {
  let n = performance.now(),
    { heights: r, normals: i, rock: a, V: o, step: s } = e.userData,
    c = NR.L,
    l = (e, t, n, r = 1, i = 0) => {
      let a = Math.min(Math.max((t + c / 2) / s, 0), o - 1.001),
        l = Math.min(Math.max((n + c / 2) / s, 0), o - 1.001),
        u = Math.floor(a),
        d = Math.floor(l),
        f = a - u,
        p = l - d,
        m = (d * o + u) * r + i,
        h = m + o * r,
        g = e[m],
        _ = e[m + r],
        v = e[h],
        y = e[h + r];
      return (g + (_ - g) * f) * (1 - p) + (v + (y - v) * f) * p;
    },
    u = new Uint8Array(oU * oU),
    d = new Uint8Array(oU * oU),
    p = { x0: 1 / 0, z0: 1 / 0, x1: -1 / 0, z1: -1 / 0, yMax: -1 / 0 },
    m = 0.5,
    h = [
      [0, 0],
      [m, 0],
      [-0.5, 0],
      [0, m],
      [0, -0.5],
      [m * 0.7, m * 0.7],
      [-0.35, m * 0.7],
      [m * 0.7, -0.35],
      [-0.35, -0.35],
    ],
    _ = () => {
      (u.fill(0),
        d.fill(0),
        Object.assign(p, { x0: 1 / 0, z0: 1 / 0, x1: -1 / 0, z1: -1 / 0, yMax: -1 / 0 }));
      for (let e = 0; e < oU; e++)
        for (let n = 0; n < oU; n++) {
          let o = -c / 2 + ((n + 0.5) * c) / oU,
            s = -c / 2 + ((e + 0.5) * c) / oU,
            f = l(r, o, s);
          if (f < 1) continue;
          let m = l(i, o, s, 3, 1),
            g = 1 - m;
          if (g > 0.3) continue;
          let _ = tz(QR(o, s), $.sedThin) * $.sedOutcrop,
            v = Math.max(l(a, o, s), _) * mU(-2.4, -1, f),
            y = mU(0.9, 0.97, m) * mU(2.6, 3.4, f) * $.rockTopClear,
            b = 0.2,
            x = Math.max(mU(0.22, 0.5, g + b * 0.12), mU(0.12, 0.95, v + b * 0.85) * (1 - y)),
            S = ZR(o, s).grass,
            C = mU(0.3, 0.8, mU(0.25, 0.75, S + (t.grassEdge(o, s) - 0.5) * 0.5) * (1 - x));
          if ($.grassSparse > 0 && C < 1) {
            let e = 0;
            for (let [t, n] of h) e = Math.max(e, ZR(o + t, s + n).grass);
            let t = mU(0.05, 0.35, KR(o / 0.7, s / 0.7, 2, 97));
            C = Math.max(C, $.grassSparse * mU(0.1, 0.6, e) * t * (1 - x));
          }
          C <= 0 ||
            ((u[e * oU + n] = Math.round(C * 255)),
            (d[e * oU + n] = Math.round(mU(0.15, 0.45, $R(o, s).flow) * 255)),
            (p.x0 = Math.min(p.x0, o)),
            (p.x1 = Math.max(p.x1, o)),
            (p.z0 = Math.min(p.z0, s)),
            (p.z1 = Math.max(p.z1, s)),
            (p.yMax = Math.max(p.yMax, f)));
        }
      let e = c / oU;
      ((p.x0 -= e), (p.z0 -= e), (p.x1 += e), (p.z1 += e));
    },
    v = new Uint8Array(oU * oU * 2),
    y = () => {
      for (let e = 0; e < oU * oU; e++) ((v[e * 2] = u[e]), (v[e * 2 + 1] = d[e]));
    };
  (_(), y());
  let b = new ta(v, oU, oU, re, g);
  return (
    (b.minFilter = b.magFilter = f),
    (b.generateMipmaps = !1),
    (b.name = `grassField`),
    (b.needsUpdate = !0),
    {
      texture: b,
      data: u,
      N: oU,
      box: p,
      ms: performance.now() - n,
      fill() {
        (_(), y(), (b.needsUpdate = !0));
      },
    }
  );
}
function _U() {
  let e = [0, 0.3, 0.58, 0.82],
    t = [];
  for (let n of e) t.push(-0.5, n, 0, 0.5, n, 0);
  t.push(0, 1, 0);
  let n = [];
  for (let t = 0; t < e.length - 1; t++) {
    let e = t * 2;
    n.push(e, e + 1, e + 3, e, e + 3, e + 2);
  }
  n.push(6, 7, 8);
  let r = new pi();
  return (r.setAttribute(`position`, new ti(t, 3)), r.setIndex(n), r);
}
function vU(e, t) {
  let n = e.getAttribute(`position`).array,
    r = e.index.array,
    i = n.length / 3,
    a = [],
    o = [];
  for (let e = 0; e < t; e++) {
    for (let t = 0; t < n.length; t += 3) a.push(n[t], n[t + 1], e);
    for (let t of r) o.push(t + e * i);
  }
  let s = new pi();
  return (
    s.setAttribute(`position`, new ti(a, 3)),
    s.setIndex(o),
    e.boundingSphere || e.computeBoundingSphere(),
    e.boundingBox || e.computeBoundingBox(),
    (s.boundingSphere = e.boundingSphere.clone()),
    (s.boundingBox = e.boundingBox.clone()),
    s
  );
}
var yU = (e, t, n, r) => sR(e.add(1).sub(t).sub(n.mul(r.oneMinus())).div(r)),
  bU = (e) => ML(e.add(J(7))),
  xU = (e, t, n) =>
    K(
      n.greaterThan(0),
      sR(
        n
          .mul(U(1).sub(ML(t.add(J(13))).mul(0.35)))
          .sub(e)
          .div(n.mul(0.15)),
      ),
      U(1),
    );
function SU(e, t, n, r, i, a) {
  let { U: o, T: s } = e,
    c = NR.L,
    l = yR(r.texture),
    u = {
      s0: Y(cU),
      d0: Y($.grassNear),
      falloff: Y(Math.max(-Math.log2($.grassKeep) / 2, 0.25)),
      total: Y(0),
      cam: Y(new N()),
      vp: Y(new An()),
      p00: Y(1),
      p11: Y(1),
      terraLod: Y(2),
      tip: Y(new En(0.7, 0.6, 0, 2)),
      leeward: Y(0),
      sheen: Y(0),
      viewWidth: Y(0),
      duckMotion: Y(new on()),
      duckBend: Y(0),
      trailBox: Y(new En(1, 1, -1, -1)),
      trailWin: Y(new En()),
      tuftWind: Y(0),
      arch: Y(new N(0, 0, 1)),
      tints: Y(new un().fromArray(LH(0).tints)),
      levels: Array.from({ length: sU }, () => Y(new En())),
      sizes: Array.from({ length: sU }, () => Y(new on())),
      order: Y(new N()),
      thin: Y(1),
      widthK: Y(1),
    },
    d = PL(lU, `uvec4`),
    f = new TI(new Uint32Array([21, 0, 0, 0, 0]), 1),
    p = hR(f, `uint`, 5).toAtomic(),
    m = ZI(() => {
      sL(p.element(1), J(0));
    })()
      .compute(1)
      .setName(`grassReset`),
    h = ZI(() => {
      oL(p.element(1), J(lU));
    })()
      .compute(1)
      .setName(`grassClamp`),
    g = ZI(() => {
      let e = U(NL).toVar();
      H(e.lessThan(u.total), () => {
        let n = U(0).toVar(),
          r = Q(u.levels[0]).toVar(),
          f = X(u.sizes[0]).toVar();
        for (let t = 1; t < sU; t++)
          H(e.greaterThanEqual(u.levels[t].w), () => {
            (n.assign(t), r.assign(u.levels[t]), f.assign(u.sizes[t]));
          });
        let m = u.order.x.greaterThan(0.5),
          h = K(m, f.y, f.x),
          g = e.sub(r.w),
          _ = EL(g.div(h)),
          v = g.sub(_.mul(h)),
          y = K(m, _, v),
          b = K(m, v, _),
          x = r.x.add(K(u.order.y.greaterThan(0.5), f.x.sub(1).sub(y), y)).toVar(),
          S = r.y.add(K(u.order.z.greaterThan(0.5), f.y.sub(1).sub(b), b)).toVar(),
          C = n.greaterThanEqual(3),
          w = x.mod(2).lessThan(0.5).and(S.mod(2).lessThan(0.5));
        H(C.or(w.not()), () => {
          let e = u.s0.mul(TL(n)),
            r = TL(n),
            f = J(x.mul(r))
              .add(J(S.mul(r)).mul(J(16384)))
              .mul(J(4))
              .toVar(),
            m = ML(f),
            h = ML(f.add(J(1))),
            g = ML(f.add(J(2))),
            _ = X(x.add(0.5).add(m.sub(0.5).mul(0.9)), S.add(0.5).add(h.sub(0.5).mul(0.9)))
              .mul(e)
              .sub(c / 2)
              .toVar();
          H(g.lessThan(u.thin), () => {
            let e = l.sample(_.div(c).add(0.5)).level(0).toVar(),
              r = e.x.toVar();
            H(g.lessThan(r.mul(u.thin)), () => {
              let l = t.terrainHeight(_).sub(0.02).toVar(),
                f = zL(u.cam.sub(Z(_.x, l.add(0.15), _.y))).toVar(),
                m = VL(W(f.div(u.d0), 1)).mul(u.falloff),
                h = (e, t) =>
                  J(
                    EL(
                      sR(e)
                        .mul((1 << t) - 1)
                        .add(0.5),
                    ),
                  ),
                v = h(_.x.div(c).add(0.5), 16)
                  .bitOr(h(_.y.div(c).add(0.5), 16).shiftLeft(J(16)))
                  .toVar(),
                y = K(C, U(1), yU(n, m, bU(v), o.grassFadeBand))
                  .mul(xU(f, v, o.grassFarEnd))
                  .toVar(),
                b = o.grassHeight.mul(0.5).add(0.15),
                x = u.vp.mul(Q(_.x, l.add(b.mul(0.5)), _.y, 1)),
                S = x.w
                  .greaterThan(b.negate())
                  .and(eL(x.x).lessThan(x.w.add(b.mul(u.p00))))
                  .and(eL(x.y).lessThan(x.w.add(b.mul(u.p11))));
              H(y.greaterThan(0.01).and(S), () => {
                let m = Q(0).toVar(),
                  y = o.duneGap.lessThan(1);
                H(y, () => {
                  (m.assign(zH(_, o)),
                    r.mulAssign(BH(m.z, o)),
                    H(g.greaterThanEqual(r.mul(u.thin)), () => {
                      $I();
                    }));
                });
                let b = t.surface(_).toVar(),
                  x = t.clouds(_, l).toVar();
                H(y.and(o.duneShadow.greaterThan(0)), () => {
                  let e = t.terrainVolume(Z(_.x, l.add(0.06), _.y)).toVar(),
                    n = sR(b.x.div(W(e, 0.1)));
                  x.mulAssign(G(U(1), n, q(0.1, 0.8, e)));
                });
                let S = h(l.sub(dU).div(fU), 12)
                    .bitOr(J(n).shiftLeft(J(12)))
                    .bitOr(h(r, 8).shiftLeft(J(14)))
                    .bitOr(h(e.y, 4).shiftLeft(J(22)))
                    .bitOr(h(x, 6).shiftLeft(J(26))),
                  C = ML(v).mul(1048575).toUint().mul(J(4)),
                  w = ML(C).toConst(),
                  T = w.toVar(),
                  E = X(ML(C.add(J(2))), ML(C.add(J(3)))).toVar();
                H(y, () => {
                  let e = o.duneGap.oneMinus().mul(q(0, 0.35, m.z)),
                    t = T.mul(0.68).add(m.z.mul(0.25)).add(m.w.mul(0.16));
                  (T.assign(G(T, t, e.mul(q(1, 0.78, w)))), E.assign(m.xy.mul(e.mul(0.45)).add(128 / 255)));
                });
                let D = K(m.z.greaterThan(0.06), EL(DL(m.w.mul(31.7)).mul(15)).add(1), 0),
                  O = u.trailBox,
                  k = u.trailWin,
                  A = U(0).toVar();
                H(
                  _.x
                    .greaterThan(O.x)
                    .and(_.y.greaterThan(O.y))
                    .and(_.x.lessThan(O.z))
                    .and(_.y.lessThan(O.w)),
                  () => {
                    let e = (e) => a.texture.sample(e.div(a.uniforms.win.z)).level(0).x,
                      t = ML(C.add(J(1))).mul(Math.PI * 2),
                      n = X(vL(t), fR(t)).mul(0.085),
                      r = HL(e(_), HL(e(_.add(n)), e(_.sub(n))).mul(0.8)).negate(),
                      i = q(k.z, k.z.sub(2), zL(_.sub(k.xy)));
                    A.assign(sR(r.mul(k.w).sub(0.08)).mul(i));
                  },
                );
                let j = h(T, 8)
                    .bitOr(J(D).shiftLeft(J(8)))
                    .bitOr(h(A, 4).shiftLeft(J(12)))
                    .bitOr(h(E.x, 8).shiftLeft(J(16)))
                    .bitOr(h(E.y, 8).shiftLeft(J(24))),
                  ee = _.div(o.grassTile).toVar(),
                  { Wv: M, Vv: te } = lz(ee),
                  ne = M.map((e, t) =>
                    nR(W(e, 0), 4)
                      .mul(o.tileBreak)
                      .add(K(o.tileBreak.lessThan(0.5), U(+(t === 0)), U(0))),
                  ),
                  re = ne[0].add(ne[1]).add(ne[2]),
                  ie = ne
                    .reduce(
                      (e, t, n) =>
                        e.add(
                          s.grassAR
                            .sample(uz(ee, te[n], Math.PI * 2, o.tileBreak).uvI)
                            .level(5)
                            .rgb.mul(t),
                        ),
                      Z(0),
                    )
                    .div(re),
                  ae = q(o.terrainFarStart, o.terrainFarEnd, f),
                  oe = G(
                    G(ie, s.terraAlbedo.sample(_.div(c).add(0.5)).level(u.terraLod).rgb, ae),
                    o.sandMean,
                    HH(b.z, f, o),
                  ).mul(Z(1).add(Z(0.28, 0.2, 0.1).mul(b.w.sub(0.5).mul(o.macroVariation)))),
                  se = G(
                    s.grassAR.sample(ee).level(5).rgb,
                    oe,
                    q(o.grassFarFade.mul(0.27), o.grassFarFade, f),
                  ).toVar();
                se.addAssign(o.grassPaletteD.mul(se));
                let ce = m.w
                  .sub(0.5)
                  .mul(m.z)
                  .mul(o.grassTuftColor)
                  .mul(q(32, 8, f));
                se.mulAssign(Z(1).add(Z(-0.38, 0.09, 0.24).mul(ce)));
                let le = h(se.x, 8)
                    .bitOr(h(se.y, 8).shiftLeft(J(8)))
                    .bitOr(h(se.z, 8).shiftLeft(J(16)))
                    .bitOr(h(i.gust(_), 8).shiftLeft(J(24))),
                  ue = iL(p.element(1), J(1)).toVar();
                H(ue.lessThan(J(lU)), () => {
                  d.element(ue).assign(ER(v, S, le, j));
                });
              });
            });
          });
        });
      });
    })()
      .compute(1)
      .setName(`grassCull`),
    _ = (e, r, a) =>
      ZI(() => {
        let s = d.element(r > 1 ? NL.mul(J(r)).add(J($L.z)) : NL).toVar(),
          l = s.x,
          f = s.y,
          p = s.z,
          m = s.w,
          h = Z(
            U(l.bitAnd(J(65535)))
              .div(65535)
              .sub(0.5)
              .mul(c),
            U(f.bitAnd(J(4095)))
              .div(4095)
              .mul(fU)
              .add(dU),
            U(l.shiftRight(J(16)))
              .div(65535)
              .sub(0.5)
              .mul(c),
          ).toVar(),
          g = U(f.shiftRight(J(12)).bitAnd(J(3))),
          _ = U(f.shiftRight(J(14)).bitAnd(J(255))).div(255),
          v = U(f.shiftRight(J(22)).bitAnd(J(15)))
            .div(15)
            .mul(o.grassFlow)
            .toVar(),
          y = CR(m).toVar(),
          b = o.duneGap.lessThan(1),
          x = l,
          S = U(m.shiftRight(J(8)).bitAnd(J(15))).toVar(),
          C = e
            ? U(m.shiftRight(J(12)).bitAnd(J(15)))
                .div(15)
                .toVar()
            : null,
          w = ML(l.add(J(73))).toVar(),
          T = DL(w.mul(256)).toVar(),
          E = l.mul(J(747796405)).add(J(2891336453)),
          D = E.shiftRight(E.shiftRight(J(28)).add(J(4)))
            .bitXor(E)
            .mul(J(277803737)),
          O = CR(D.shiftRight(J(22)).bitXor(D)).toVar(),
          k = CR(p).toVar(),
          A = $L.y,
          j = $L.x,
          ee = zL(fL.sub(h)),
          M = VL(W(ee.div(u.d0), 1))
            .mul(u.falloff)
            .toVar(),
          te = K(g.greaterThanEqual(3), U(1), yU(g, M, bU(l), o.grassFadeBand))
            .mul(xU(ee, l, o.grassFarEnd))
            .toVar(),
          ne = o.grassTuftFrom.mul(
            ML(l.add(J(11)))
              .mul(0.5)
              .add(1),
          ),
          re = K(o.grassTuftFrom.greaterThan(0), sR(ee.sub(ne).div(o.grassTuftFrom.mul(0.25))), U(0)).toVar(),
          ie = eL(A.sub(0.3))
            .lessThan(0.05)
            .or(eL(A.sub(0.82)).lessThan(0.05)),
          ae = K(y.x.greaterThanEqual(u.tip.w), re.oneMinus(), 0).toVar(),
          oe = K(A.equal(0.58), 0.2, K(A.equal(0.82), 0.07, 0)),
          se = G(A.add(oe.mul(ae)), K(ie, U(0), U(1)), re).toVar(),
          ce = K(A.lessThan(0.45), J(0), K(A.lessThan(0.9), J(1), J(2))),
          le = ML(x.add(ce.mul(J(7919)))).toVar(),
          ue = ML(x.add(ce.mul(J(7919))).add(J(5))),
          de = K(A.lessThan(0.45), U(0), K(A.lessThan(0.9), U(1), U(2))),
          fe = O.w
            .mul(Math.PI * 2)
            .add(de.mul(2.094))
            .add(le.sub(0.5).mul(1.2)),
          pe = X(vL(fe), fR(fe)).mul(o.grassTuftSpread).mul(le.mul(0.5).add(0.75)).mul(re),
          me = HL(TL(M.mul(-2)).mul(re.mul(2).add(1)), 1).toVar(),
          he = ee.mul(2).div(pL.element(1).element(1).mul(lR.y)),
          ge = G(0.009, 0.02, T).mul(u.widthK).toVar(),
          _e = U(1).sub(se.mul(0.85)),
          ve = G(_e, K(A.greaterThan(0.7), 1, 0.3), ae),
          ye = W(ge.mul(ve), he.mul(W(o.grassMinPixels.mul(W(_e, u.tip.y)), u.tip.x))).mul(te.sqrt()),
          be = W(sR(ge.mul(_e).div(he.mul(0.7))), u.tip.z),
          xe = G(0.4, se, be)
            .mul(G(1, 0.7, ae))
            .toVar(),
          Se = W(ge, he.mul(W(o.grassMinPixels, u.tip.x.mul(1.65)))).mul(te.sqrt()),
          Ce = q(o.grassFarFade.mul(0.27), o.grassFarFade, ee),
          we = G(0.1, 0.46, nR(y.x, 1.3)).toVar(),
          Te = hU(_, o.grassEdgeShort).toVar(),
          Ee = we
            .mul(o.grassHeight)
            .mul(te)
            .mul(v.mul(0.5).add(1))
            .mul(Te)
            .mul(G(U(1), ue.mul(0.45).add(0.6), re))
            .toVar(),
          De = K(b, w, y.z),
          Oe = e
            ? G(
                De.mul(Math.PI * 2),
                O.z
                  .mul(Math.PI * 2)
                  .add(Math.PI / 2)
                  .add(De.sub(0.5).mul(0.6)),
                u.arch.x,
              )
            : De.mul(Math.PI * 2),
          ke = Z(vL(Oe), 0, fR(Oe)),
          Ae = XL(fL.sub(h)),
          je = W(Ae.y.div(W(zL(Ae.xz), 0.001)), 0.02),
          Me = me.mul(_).mul(u.thin).div(u.s0.mul(u.s0)).mul(Se).mul(Ee).mul(0.37).div(je),
          Ne = me.mul(u.thin).sqrt().oneMinus().mul(wL(Me.negate())).mul(o.grassThinContrast).toVar(),
          Pe = X(vL(O.z.mul(Math.PI * 2)), fR(O.z.mul(Math.PI * 2))),
          Fe = y.zw
            .sub(128 / 255)
            .mul(3.9)
            .toVar(),
          Ie = K(b, Pe.mul(G(0.52, 1, o.duneGap)).add(Fe), Pe).mul(
            T.mul(0.5)
              .add(0.12)
              .mul(G(1, 0.5, ae)),
          ),
          Le = i.uniforms.dir,
          Re = CL(h.xz, Le),
          ze = k.a,
          Be = K(o.grassWaveCoherence.greaterThan(0), U(2.3), _L(pR(U(0.257).div(we)), 0.7, 1.4).mul(2.3)),
          Ve = Re.mul(0.9),
          He = fR(o.time.mul(Be).sub(Ve).add(O.y.mul(6.28).mul(o.grassWaveCoherence.oneMinus()))).toVar();
        H(u.tuftWind.greaterThan(0), () => {
          let e = fR(
              o.time
                .mul(2.3)
                .sub(Ve)
                .add(S.mul((2 * Math.PI) / 15))
                .add(O.y.sub(0.5).mul(1.88)),
            ),
            t = HL(S, 1).mul(u.tuftWind).mul(o.grassWaveCoherence.oneMinus());
          He.assign(G(He, e, t));
        });
        let Ue = He.mul(0.35).add(0.45),
          We = HL(i.uniforms.speed.div(3.5), 2.5),
          Ge = Ue.mul(ze.mul(0.8).add(0.2)).mul(o.grassWind).mul(0.55).mul(We),
          Ke = h.xz.sub(o.capNow.xy),
          qe = zL(Ke),
          Je = q(0.6, 0.2, o.capNow.z.sub(o.capR).sub(h.y)),
          Ye,
          Xe = null,
          Ze,
          Qe,
          $e,
          et = null;
        if (e) {
          let e = Ie.mul(u.arch.y.mul(u.arch.x).add(1)).add(Le.mul(Ge)).toVar(),
            t = G(qe, HL(qe, zL(Ke.add(e.mul(HL(Ee, 0.5)).mul(0.65)))), u.duckBend),
            n = q(o.capR.add(o.grassDuckGap), o.capR.mul(0.6), t).mul(Je).toConst(),
            r = n.mul(u.duckBend).mul(sR(o.grassDuckPush)).toConst();
          Ye = Ke.div(W(qe, 0.001))
            .add(u.duckMotion.mul(u.duckBend))
            .mul(n)
            .mul(o.grassDuckPush)
            .mul(u.duckBend.mul(0.375).add(1));
          let i = W(r, C);
          ((Xe = W(u.arch.x.mul(re.oneMinus()).mul(ae.oneMinus()).mul(n.oneMinus()), sR(i.mul(3))).toConst()),
            (Ze = G(e, Pe.mul(1.65), C).mul(r.oneMinus()).add(Ye).add(pe).toVar()));
          let a = CL(Ze, Ze).toConst(),
            s = G(xH / 2, 0.92, i.mul(q(0.18, 0.1, Ee))),
            c = se.mul(HL(LL(W(a, 1e-6)).mul(s), 1)).toConst(),
            l = a.mul(c).mul(c).toConst(),
            d = l
              .mul(l.mul(1 / 120).sub(1 / 6))
              .add(1)
              .toConst(),
            f = () => l.mul(l.mul(1 / 24).sub(0.5)).add(1);
          ((Qe = Z(Ze.x, 0, Ze.y).mul(Ee.mul(se).mul(G(se, c.mul(d).mul(d), Xe)))),
            ($e = Ee.mul(se)
              .mul(G(U(1).sub(HL(a, 1.5).mul(0.3).mul(se)), d.mul(f()), Xe))
              .toVar()),
            (et = Z(Ze.x, 0, Ze.y)
              .mul(G(se.mul(2), c.mul(d).mul(f()).mul(2), Xe))
              .add(Z(0, G(U(1), l.mul(d).mul(d).mul(-2).add(1), Xe), 0))));
        } else {
          ((Ye = Ke.div(W(qe, 0.001))
            .mul(q(o.capR.add(o.grassDuckGap), o.capR.mul(0.6), qe))
            .mul(Je)
            .mul(o.grassDuckPush)),
            (Ze = Ie.add(Le.mul(Ge)).add(Ye).add(pe).toVar()));
          let e = HL(CL(Ze, Ze), 1.5);
          ((Qe = Z(Ze.x, 0, Ze.y).mul(Ee.mul(se).mul(se))),
            ($e = Ee.mul(se)
              .mul(U(1).sub(e.mul(0.3).mul(se)))
              .toVar()));
        }
        let tt = CL(ke, Ae),
          nt = ye.mul(q(3.5, 8, ee).mul(tt.mul(tt)).mul(u.viewWidth).add(1)),
          rt = h
            .add(ke.mul(j.mul(nt)))
            .add(Qe)
            .add(Z(0, $e, 0))
            .toVar(),
          it = XL(
            XL(yL(ke, XL(e ? et : Z(Ze.x.mul(se).mul(2), 1, Ze.y.mul(se).mul(2))))).add(ke.mul(j.mul(0.9))),
          ),
          at = XL(fL.sub(rt)),
          ot = XL(G(it.mul(K(CL(it, at).lessThan(0), U(-1), U(1))), Z(0, 1, 0), G(0.45, 1, Ne))),
          st = k.rgb,
          ct = CL(st, Z(0.3, 0.55, 0.15)),
          lt = q(0.78, 1, se).mul(be).mul(o.grassTuftColor).mul(0.55),
          ut = G(Z(ct), st, G(u.tints.element(2).y.mul(lt.oneMinus()), 0.4, ae)),
          dt = G(
            G(u.tints.element(0), u.tints.element(1), O.x.mul(G(1, O.x, u.tints.element(2).x))),
            Z(0.7, 1.05, 0.62),
            v.mul(0.7),
          ),
          ft = st.mul(G(Z(1), Z(0.82, 1.04, 0.74), v)).mul(0.7),
          pt = G(dt, u.tints.element(1).mul(0.95), ae),
          mt = G(ut.mul(pt).mul(G(0.75, 1.1, xe)), ft, W(Ce.mul(0.75), Ne)),
          ht = o.sunDir,
          gt = e ? $e.add(0.02).mul(G(U(1), u.arch.z, Xe)) : $e.add(0.02),
          _t = W(o.grassHeight.mul(pU).mul(Te).sub(gt), 0).mul(_).mul(o.grassCanopy).mul(o.grassCanopyK),
          vt = e ? _t.mul(C.mul(0.5).oneMinus()) : _t,
          yt = sR(CL(Fe, ht.xz).negate()).mul(u.leeward).add(1),
          bt = wL(vt.mul(yt).div(W(ht.y, 0.08)).negate()),
          xt = wL(vt.mul(0.6).negate()).mul(0.7).add(0.3),
          St = U(f.shiftRight(J(26)).bitAnd(J(63))).div(63),
          Ct = t.sample(rt, null, { cloudsNode: St }).mul(bt),
          wt = G(sR(CL(ot, ht).mul(0.7).add(0.3)), sR(CL(ot, ht)), Ne),
          Tt = sR(CL(at.negate(), ht.add(ot.mul(0.3)))),
          Et = HL(mt.mul(5.2).mul(nR(Tt, 3)).mul(xe).mul(lt.add(1)), Z(yH))
            .mul(0.64)
            .mul(Ne.oneMinus());
        return (
          a.assign(mt.mul(n.sunRadiance().mul(Ct).mul(wt.add(Et)).add(n.irradiance(ot).mul(xt)))),
          H(u.sheen.greaterThan(0), () => {
            let e = u.sheen
              .mul(q(6, 10, ee).oneMinus())
              .mul(be)
              .mul(Ct)
              .mul(xe);
            a.addAssign(n.sunPhong(ot, at, 18, e));
          }),
          a.mulAssign(q(0.35, 0.85, ze).mul(xe).mul(o.grassGustSheen).mul(0.6).add(1)),
          H(o.debugView.equal(BR.grassTufts), () => {
            a.assign(Z(0, _, 0));
          }),
          H(o.debugView.equal(BR.grassLevels), () => {
            let e = K(
              g.lessThan(0.5),
              Z(1, 0.15, 0.1),
              K(g.lessThan(1.5), Z(0.1, 0.9, 0.15), K(g.lessThan(2.5), Z(0.15, 0.35, 1), Z(1))),
            );
            a.assign(e.mul(te.mul(0.75).add(0.25)));
          }),
          rt
        );
      })(),
    v = (e) => {
      let t = DR(Z(), `vGrassColor`),
        r = new Zy();
      return (
        (r.name = e > 1 ? `grassPack${e}` : `grass`),
        (r.side = 2),
        (r.userData.vColor = t),
        (r.userData.K = e),
        (r.userData.pos = [_(!1, e, t), null]),
        (r.positionNode = r.userData.pos[0]),
        (r.fragmentNode = ZI(() => Q(n.ditherHDR(t), 0))()),
        r
      );
    },
    y = v(1),
    b = 0,
    x = _U();
  x.setIndirect(f);
  let S = new Vi(x, y);
  ((S.frustumCulled = !1), (S.count = lU), (S.visible = $.grass), (S.name = `grass`));
  let C = r.box,
    w = new An(),
    T = new N(),
    E = new N(),
    D = [0, 0, 0, 0];
  function O(e, t, n) {
    let r = e.projectionMatrix.elements,
      i = r[0],
      a = r[5],
      o = r[8],
      s = r[9];
    ((D[0] = D[2] = 1 / 0), (D[1] = D[3] = -1 / 0));
    for (let r of [-n, t]) {
      let t = (r * (o - 1)) / i - n,
        c = (r * (o + 1)) / i + n,
        l = (r * (s - 1)) / a - n,
        u = (r * (s + 1)) / a + n;
      for (let n of [t, c])
        for (let t of [l, u])
          (E.set(n, t, -r).applyMatrix4(e.matrixWorld),
            (D[0] = Math.min(D[0], E.x)),
            (D[1] = Math.max(D[1], E.x)),
            (D[2] = Math.min(D[2], E.z)),
            (D[3] = Math.max(D[3], E.z)));
    }
  }
  let k = { candidates: 0 },
    A = null,
    j = null,
    ee = null,
    M = ``,
    te = x.index.count,
    ne = [null, { geometry: x, material: y, clamp: h, indirect: f }],
    re = 1,
    ie = {},
    ae = (e, t) => {
      let n = hR(t, `uint`, 5),
        r = lU - (lU % e);
      return ZI(() => {
        oL(p.element(1), J(lU));
        let t = HL(aL(p.element(1)), J(r)).toVar(),
          i = J(e)
            .sub(t.mod(J(e)))
            .mod(J(e))
            .toVar();
        (H(t.greaterThan(J(0)), () => {
          let n = d.element(t.sub(J(1))).toVar();
          for (let r = 0; r < e - 1; r++)
            H(J(r).lessThan(i), () => {
              d.element(t.add(J(r))).assign(n);
            });
        }),
          n.element(1).assign(t.add(i).div(J(e))));
      })()
        .compute(1)
        .setName(`grassClampPack${e}`);
    };
  function oe(e) {
    if (((e = Math.min(Math.max(Math.round(e) || 1, 1), uU)), e !== re)) {
      if (!ne[e]) {
        let t = new TI(new Uint32Array([te * e, 0, 0, 0, 0]), 1),
          n = vU(x, e);
        (n.setIndirect(t), (ne[e] = { geometry: n, material: v(e), clamp: ae(e, t), indirect: t }));
      }
      ((S.geometry.indirectOffset = 0),
        (re = de.pack = e),
        (S.geometry = ne[e].geometry),
        (S.material = ne[e].material),
        (S.count = Math.floor(lU / e)),
        (A = j = null),
        (M = ``));
    }
  }
  function se(e) {
    if (!S.visible) return [];
    (oe(de.packOverride || nU.grassPack || 1),
      (S.geometry.indirectOffset =
        de.drawRepeat > 1 ? (ie[de.drawRepeat] ??= Array(de.drawRepeat).fill(0)) : 0));
    let t = cU / Math.sqrt(Math.max($.grassDensity, 0.05));
    ((u.s0.value = t),
      (u.thin.value = nU.grass),
      (u.leeward.value = o.duneGap.value < 1 && o.duneShadow.value ? 0.5 : 0),
      (u.sheen.value = de.sheen ? nU.grassSheen * 0.018 : 0),
      (u.tuftWind.value = de.tuftWind && o.duneGap.value < 1 ? o.grassTuftWind.value : 0),
      (u.widthK.value = Math.min(1 / Math.sqrt(Math.max(nU.grass, 0.1)), 1.6)),
      (o.grassCanopyK.value = nU.grass * u.widthK.value));
    let n = (e) => e?.image?.width || e?.mipmaps?.[0]?.width || 1024,
      r = de.tipAA && o.grassTipPx.value > 0;
    ((u.viewWidth.value = r ? nU.grassViewWidth * 0.32 : 0),
      (u.duckBend.value = de.duckBend ? nU.grassDuckBend : 0));
    let i = a.uniforms.box.value,
      l = a.uniforms.win.value,
      d = de.trailCrush && $.trail ? o.grassTrail.value * nU.grassTrail : 0;
    d > 0 && i.x < i.z && i.y < i.w
      ? (u.trailBox.value.set(i.x - 0.1, i.y - 0.1, i.z + 0.1, i.w + 0.1),
        u.trailWin.value.set(
          l.x + l.z / 2,
          l.y + l.z / 2,
          l.z / 2 - 0.2,
          d / Math.max(a.uniforms.printDepth.value, 1e-4),
        ))
      : u.trailBox.value.set(1, 1, -1, -1);
    let f = u.tip.value;
    ((f.w = de.spikes && o.grassSpikes.value > 0 ? 1.001 - o.grassSpikes.value : 2),
      (f.x = r ? o.grassTipPx.value : 0),
      (f.y = r ? 0.6 : 0),
      (f.z = +!r));
    let p = Math.min(Math.max(o.grassArch.value * (nU.grassArch ?? 1) || 0, 0), 1.5),
      h = S.material,
      v = h.userData.pos,
      y = p > 0 || nU.grassDuckBend || nU.grassTrail ? 1 : 0;
    (y && !v[1] && (v[1] = _(!0, h.userData.K, h.userData.vColor)),
      h.positionNode !== v[y] && ((h.positionNode = v[y]), (h.needsUpdate = !0)));
    let x = de.arch ? p : 0;
    (x !== b && ((b = x), u.arch.value.set(...EH(x))),
      (u.terraLod.value = Math.max(
        Math.log2((o.grassTile.value * 32 * n(s.terraAlbedo.value)) / (n(s.grassAR.value) * c)),
        0,
      )));
    let E = $.grassNear * nU.grassNear,
      te = Math.max(-Math.log2(Math.min(Math.max($.grassKeep, 0.05), 0.99)) / 2, 0.25);
    ((u.d0.value = E),
      (u.falloff.value = te),
      e.updateMatrixWorld(),
      u.cam.value.setFromMatrixPosition(e.matrixWorld),
      w.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse),
      u.vp.value.copy(w),
      (u.p00.value = e.projectionMatrix.elements[0]),
      (u.p11.value = e.projectionMatrix.elements[5]));
    let ae = u.cam.value.x,
      se = u.cam.value.z;
    e.getWorldDirection(T);
    let ce = Math.abs(T.x) > Math.abs(T.z);
    u.order.value.set(+!!ce, +(T.x < 0), +(T.z < 0));
    let le = Math.max(0, u.cam.value.y - C.yMax - $.grassHeight * 0.5),
      ue = $.grassHeight * 0.5 + 0.15,
      fe = u.cam.value.y,
      pe = Math.hypot(
        Math.max(Math.abs(ae - C.x0), Math.abs(ae - C.x1)),
        Math.max(Math.abs(se - C.z0), Math.abs(se - C.z1)),
        Math.max(Math.abs(fe - dU), Math.abs(fe - C.yMax - $.grassHeight)),
      ),
      me = 0,
      he = o.grassFarEnd.value > 0 ? o.grassFarEnd.value : 1 / 0;
    for (let n = 0; n < sU; n++) {
      let r = t * 2 ** n,
        i = Math.floor(c / r),
        a = C.x0,
        o = C.x1,
        s = C.z0,
        l = C.z1,
        d = 1 / 0;
      if (n < 3 || he < 1 / 0) {
        d = Math.min(n < 3 ? E * 2 ** ((n + 1) / te) : 1 / 0, he);
        let e = d > le ? Math.sqrt(d * d - le * le) : -1;
        ((a = Math.max(a, ae - e)),
          (o = Math.min(o, ae + e)),
          (s = Math.max(s, se - e)),
          (l = Math.min(l, se + e)));
      }
      de.crop &&
        (O(e, Math.min(d, pe) + ue + 0.5, ue),
        (a = Math.max(a, D[0] - r)),
        (o = Math.min(o, D[1] + r)),
        (s = Math.max(s, D[2] - r)),
        (l = Math.min(l, D[3] + r)));
      let f = Math.min(Math.max(Math.floor((a + c / 2) / r), 0), i),
        p = Math.min(Math.max(Math.ceil((o + c / 2) / r), 0), i),
        m = Math.min(Math.max(Math.floor((s + c / 2) / r), 0), i),
        h = Math.min(Math.max(Math.ceil((l + c / 2) / r), 0), i),
        g = Math.max(p - f, 0),
        _ = Math.max(h - m, 0);
      (u.levels[n].value.set(f, m, Math.max(g, 1), me),
        u.sizes[n].value.set(Math.max(g, 1), Math.max(_, 1)),
        (me += g * _));
    }
    ((u.total.value = me), (k.candidates = me), (g.count = Math.max(me, 1)));
    let ge = ne[re].clamp;
    if (((A ??= [m, g, ge]), (j ??= re > 1 ? [m, ge] : [m]), me > 0 && de.repeat > 1)) {
      let e = `${de.repeat}${de.repeatResetOnly ? `r` : ``}`;
      if (M !== e) {
        if (((M = e), (ee = []), de.repeatResetOnly)) for (let e = 0; e < 2 * de.repeat - 1; e++) ee.push(m);
        else for (let e = 0; e < de.repeat - 1; e++) ee.push(m, g);
        ee.push(...(de.repeatResetOnly ? [g] : [m, g]), ge);
      }
      return ee;
    }
    return me > 0 ? A : j;
  }
  let ce = NaN,
    le = NaN;
  function ue() {
    let e = o.grassPalette.value,
      t = o.grassPaletteChroma.value;
    if (e === ce && t === le) return;
    ((ce = e), (le = t));
    let n = LH(e, t);
    (o.grassPaletteD.value.fromArray(n.De), u.tints.value.fromArray(n.tints));
  }
  ue();
  let de = {
    mesh: S,
    prepare: se,
    stats: k,
    uniforms: u,
    field: r,
    maxBlades: lU,
    indirect: f,
    buffer: d.value,
    repeat: 1,
    repeatResetOnly: !1,
    crop: !0,
    tipAA: !0,
    arch: !0,
    syncPalette: ue,
    sheen: !0,
    tuftWind: !0,
    duckBend: !0,
    spikes: !0,
    trailCrush: !0,
    bladeTris: te / 3,
    pack: 1,
    packMax: uU,
    packOverride: 0,
    drawRepeat: 1,
    setPack: oe,
    packIndirect: (e) => ne[e]?.indirect ?? null,
  };
  return de;
}
function CU(e, t) {
  let n = QR(e, t),
    r = Math.min(Math.max((n - 0.03) / 0.37, 0), 1);
  return $.printThin + (1 - $.printThin) * r * r * (3 - 2 * r);
}
var wU = 2048,
  TU = (e) => e.mul(0.001).sqrt(),
  EU = (e) => e.mul(e.greaterThan(0).select(e.mul(1e3), 1)),
  DU = 256,
  OU = 4;
function kU(e, t, n) {
  let { U: r, T: i } = t,
    a = NR.L,
    s = new Dn(wU, wU, { format: te, type: C, depthBuffer: !1 });
  ((s.texture.minFilter = s.texture.magFilter = f),
    (s.texture.wrapS = s.texture.wrapT = o),
    (s.texture.generateMipmaps = !1),
    (s.texture.name = `sandTrail`));
  let c = yR(s.texture),
    u = new Dn(DU, DU, { format: te, type: C, depthBuffer: !1 });
  ((u.texture.minFilter = u.texture.magFilter = l),
    (u.texture.generateMipmaps = !1),
    (u.texture.name = `sandTrailNear`));
  let d = yR(u.texture),
    p = {
      dt: Y(0),
      box: Y(new En(1, 1, -1, -1)),
      win: Y(new En(-8, -8, 16, 0)),
      prevWin: Y(new on(-8, -8)),
      print0: Y(new En()),
      print1: Y(new En()),
      printOn: Y(new on()),
      printLen: Y(0.2),
      printDepth: Y($.duckPrintDepth),
      near: Y(new on()),
      dryK: Y(1),
    },
    m = (e, t, n) => {
      let r = t.zw,
        i = e.sub(t.xy),
        a = CL(i, r),
        o = CL(i, X(r.y, r.x.negate())),
        s = p.printLen,
        c = zL(X(a, o)),
        l = rL(o, a),
        u = s.mul(
          eL(vL(l.mul(2 * Math.PI)))
            .mul(0.16)
            .add(0.8),
        ),
        d = q(0.62, 0.5, eL(l)),
        f = q(u, u.sub(s.mul(0.12)), c)
          .mul(d)
          .mul(q(0, s.mul(0.15), a))
          .mul(0.55),
        m = (e) => {
          let t = X(Math.cos(e), Math.sin(e)).mul(s),
            n = _L(CL(X(a, o), t).div(CL(t, t)), 0.15, 1),
            r = zL(X(a, o).sub(t.mul(n))).div(s.mul(0.065)),
            i = W(U(1).sub(r.mul(r)), 0);
          return i.mul(i);
        },
        h = W(W(m(-0.5), m(0)), m(0.5)),
        g = W(U(1).sub(c.div(s.mul(0.13)).pow(2)), 0).mul(0.7),
        _ = W(W(f, h), g).mul(p.printDepth).mul(n).negate(),
        v = c.sub(u).div(s.mul(0.14));
      return X(
        _,
        q(0, 0.3, v)
          .mul(q(1, 0.3, v))
          .mul(d)
          .mul(p.printDepth.mul(n).mul(0.35)),
      );
    },
    h = () => EL(cR.xy),
    g = new Zy();
  ((g.name = `sandTrailNear`),
    (g.fragmentNode = ZI(() => {
      let e = h().add(p.near).mod(wU);
      return Q(c.load(TR(e)).x, 0, 0, 1);
    })()));
  let _ = new IT(g),
    v = () => {
      let e = h().add(0.5).div(wU),
        t = p.win.z,
        o = e.mul(t),
        s = (e) => e.add(DL(o.sub(e).div(t)).mul(t)),
        c = s(p.win.xy).toVar(),
        l = zL(s(p.prevWin).sub(c)).greaterThan(t.mul(0.25)),
        u = U(p.dryK).toVar(),
        d = p.box;
      return (
        H(l.or(p.win.w.greaterThan(0.5)), () => {
          u.assign(0);
        }).ElseIf(
          c.x
            .greaterThanEqual(d.x)
            .and(c.y.greaterThanEqual(d.y))
            .and(c.x.lessThanEqual(d.z))
            .and(c.y.lessThanEqual(d.w)),
          () => {
            let e = c.div(a).add(0.5),
              t = n.terrainHeight(c).toVar(),
              o = i.comp.sample(e).level(0).x.sub(t).toVar();
            H(o.greaterThan(0.002), () => {
              let a = i.compVel.sample(e).level(0).xy.toVar(),
                s = zL(a).toVar(),
                l = c.sub(a.mul(0.08).div(W(s, 0.15))),
                d = t.sub(n.terrainHeight(l)).mul(45).clamp(-0.35, 0.35),
                f = HL(s, 1.8).mul(d.add(1)).add(0.32),
                m = q(0.002, 0.027, o).mul(f);
              u.mulAssign(wL(p.dt.negate().mul(m).div(W(r.trailWetTau, 0.001))));
            });
          },
        ),
        { xz: c, k: u }
      );
    },
    y = new pr(),
    b = new Bs(-1, 1, 1, -1, 0, 1),
    x = new Do(2, 2),
    S = (e) => {
      let t = new Zy();
      return ((t.name = e), (t.depthTest = t.depthWrite = !1), (t.side = 2), t);
    },
    w = S(`sandTrailDecay`);
  ((w.blending = 5),
    (w.blendEquation = 100),
    (w.blendSrc = 200),
    (w.blendDst = 202),
    (w.blendSrcAlpha = 200),
    (w.blendDstAlpha = 201),
    (w.vertexNode = Q(QL.xy, 0, 1)),
    (w.fragmentNode = ZI(() => Q(v().k, 0, 0, 1))()));
  let T = new Vi(x, w),
    E = S(`sandTrailStamp`);
  ((E.blending = 0),
    (E.vertexNode = ZI(() => {
      let e = U(NL),
        t = X(e.mod(2), EL(e.div(2))).mul(-2048),
        n = QL.xy.mul(0.5).add(0.5).mul(DU).add(p.near).add(t).div(wU);
      return Q(n.x.mul(2).sub(1), U(1).sub(n.y.mul(2)), 0, 1);
    })()),
    (E.fragmentNode = ZI(() => {
      let { xz: e, k: t } = v(),
        n = h().sub(p.near).add(wU).mod(wU),
        r = d.load(TR(n)).x.mul(t).toVar();
      for (let [t, n] of [
        [p.print0, p.printOn.x],
        [p.print1, p.printOn.y],
      ])
        H(n.greaterThan(0.01).and(zL(e.sub(t.xy)).lessThan(p.printLen.mul(1.3))), () => {
          let i = m(e, t, n);
          r.assign(K(i.x.lessThan(-1e-4), HL(r, i.x), K(r.greaterThan(-0.001), W(r, TU(i.y)), r)));
        });
      return Q(r, 0, 0, 1);
    })()));
  let D = new Vi(x, E);
  ((D.count = 4), (D.renderOrder = 1));
  for (let e of [T, D]) ((e.frustumCulled = !1), (e.matrixAutoUpdate = !1), y.add(e));
  let O = [],
    k = [],
    A = 0,
    j = 0,
    ee = 0,
    M = !0;
  function ne() {
    let t = e.getClearAlpha(),
      n = e.getClearColor(new dr()),
      r = e.getRenderTarget();
    (e.setClearColor(new dr(0, 0, 0), 1),
      e.setRenderTarget(s),
      e.clear(),
      e.setRenderTarget(r),
      e.setClearColor(n, t),
      (O.length = 0),
      (k.length = 0),
      (j = 0),
      (ee = 0),
      (M = !0),
      p.box.value.set(1, 1, -1, -1));
  }
  ne();
  function re(t, n, r = 1) {
    if (
      ((A += t), (j += t), (ee += t), $.trail ? k.push(...n.footEvents) : (k.length = 0), !M && r % OU !== 1)
    )
      return;
    let i = n.position,
      a = p.win.value;
    (p.prevWin.value.set(a.x, a.y), (a.w = +!!M), (M = !1));
    let o = 16 / wU;
    (a.set(Math.round((i.x - 8) / o) * o, Math.round((i.z - 8) / o) * o, 16, a.w),
      a.w > 0 && p.prevWin.value.set(a.x, a.y),
      p.printOn.value.set(0, 0));
    let c = (e) => e.size * 1.3 + o,
      l = 0,
      d = 0,
      f = 0;
    for (; k.length && f < 2;) {
      let e = k[0];
      if (f === 1) {
        let t = (l + e.x) / 2,
          n = (d + e.z) / 2,
          r = (DU / 2) * o,
          i = p.print0.value,
          a = (e, i, a) => Math.abs(e - t) + a < r && Math.abs(i - n) + a < r;
        if (!a(i.x, i.y, c(e)) || !a(e.x, e.z, c(e))) break;
        ((l = t), (d = n));
      } else ((l = e.x), (d = e.z));
      (k.shift(), (f ? p.print1 : p.print0).value.set(e.x, e.z, e.dx, e.dz), (p.printLen.value = e.size));
      let t = CU(e.x, e.z);
      (f ? (p.printOn.value.y = t) : (p.printOn.value.x = t), O.push({ x: e.x, z: e.z, t: A }), f++);
    }
    let m = (e) => ((e % wU) + wU) % wU;
    p.near.value.set(m(Math.floor(l / o) - DU / 2), m(Math.floor(d / o) - DU / 2));
    let h = 5 * $.trailTau;
    for (; O.length && A - O[0].t > h;) O.shift();
    let g = p.box.value,
      v = p.printOn.value.x > 0 || p.printOn.value.y > 0;
    if (O.length === 0 && !v && a.w === 0) {
      (g.set(1, 1, -1, -1), (j = 0), (ee = 0));
      return;
    }
    g.set(1 / 0, 1 / 0, -1 / 0, -1 / 0);
    for (let e of O) g.set(Math.min(g.x, e.x), Math.min(g.y, e.z), Math.max(g.z, e.x), Math.max(g.w, e.z));
    let x = p.printLen.value * 1.5;
    ((g.x = Math.max(g.x - x, a.x)),
      (g.y = Math.max(g.y - x, a.y)),
      (g.z = Math.min(g.z + x, a.x + a.z)),
      (g.w = Math.min(g.w + x, a.y + a.z)),
      O.length === 0 && g.set(1, 1, -1, -1),
      (p.dt.value = ee),
      (ee = 0));
    let S = Math.exp(-j / $.trailTau);
    ((p.dryK.value = S <= 0.99 ? S : 1), S <= 0.99 && (j = 0));
    let C = e.autoClear;
    ((e.autoClear = !1),
      (D.visible = v || a.w > 0),
      D.visible && (e.setRenderTarget(u), _.render(e)),
      e.setRenderTarget(s),
      e.render(y, b),
      e.setRenderTarget(null),
      (e.autoClear = C));
  }
  return { update: re, reset: ne, uniforms: p, texture: c, rt: s };
}
var AU = new N(0.073, 0.899, -0.45),
  jU = new N(1, 2 / 16, -0.205).normalize(),
  MU = 0.036,
  NU = 0.028,
  PU = 0.007,
  FU = 0.002,
  IU = 0.003,
  LU = 0.0025,
  RU = 96,
  zU = 24,
  BU = (e) => e.y - (AU.y + NU - 0.32 * (e.z - AU.z) - 0.006 * an.smoothstep(e.z, -0.46, -0.37)),
  VU = 0.3,
  HU = 0.38,
  UU = 0.2,
  WU = class {
    constructor() {
      ((this.N = Math.round(NR.L / 0.25)), (this.dist = new Float32Array(this.N * this.N)), this.build());
    }
    build(e = $.gogglesLevel) {
      let t = this.N,
        n = NR.L,
        r = n / t,
        i = (e, n) => n * t + e,
        a = new Uint8Array(t * t);
      for (let o = 0; o < t; o++)
        for (let s = 0; s < t; s++) a[i(s, o)] = +(YR((s + 0.5) * r - n / 2, (o + 0.5) * r - n / 2) > e);
      let o = new Int32Array(t * t).fill(-1),
        s = new Int32Array(t * t),
        c = -1,
        l = 0;
      for (let e = 0, n = 0; e < t * t; e++) {
        if (!a[e] || o[e] >= 0) continue;
        let r = 0,
          u = 0;
        for (s[r++] = e, o[e] = n; r;) {
          let e = s[--r];
          u++;
          let c = e % t,
            l = (e - c) / t;
          for (let [e, u] of [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
          ]) {
            let d = c + e,
              f = l + u;
            if (d < 0 || f < 0 || d >= t || f >= t) continue;
            let p = i(d, f);
            a[p] && o[p] < 0 && ((o[p] = n), (s[r++] = p));
          }
        }
        (u > l && ((l = u), (c = n)), n++);
      }
      let u = (e) => o[e] !== c,
        d = this.dist;
      for (let e of [!0, !1]) {
        let n = new Float32Array(t * t);
        for (let r = 0; r < t * t; r++) n[r] = u(r) === e ? 1e9 : 0;
        let a = (e, r, a, o, s) => {
          let c = e + a,
            l = r + o;
          if (c < 0 || l < 0 || c >= t || l >= t) return;
          let u = i(e, r);
          n[u] = Math.min(n[u], n[i(c, l)] + s);
        };
        for (let e = 0; e < t; e++)
          for (let n = 0; n < t; n++)
            (a(n, e, -1, 0, 3), a(n, e, 0, -1, 3), a(n, e, -1, -1, 4), a(n, e, 1, -1, 4));
        for (let e = t - 1; e >= 0; e--)
          for (let n = t - 1; n >= 0; n--)
            (a(n, e, 1, 0, 3), a(n, e, 0, 1, 3), a(n, e, 1, 1, 4), a(n, e, -1, 1, 4));
        for (let i = 0; i < t * t; i++) u(i) === e && (d[i] = (e ? 1 : -1) * (n[i] / 3 - 0.5) * r);
      }
      this.islands = new Set(o).size - +!!o.includes(-1) - 1;
    }
    sample(e, t) {
      let n = this.N,
        r = NR.L / n,
        i = Math.min(Math.max(Math.floor((e + NR.L / 2) / r), 0), n - 1),
        a = Math.min(Math.max(Math.floor((t + NR.L / 2) / r), 0), n - 1);
      return this.dist[a * n + i];
    }
  };
function GU(e) {
  e.sort((e, t) => e[0] - t[0] || e[1] - t[1]);
  let t = (e, t, n) => (t[0] - e[0]) * (n[1] - e[1]) - (t[1] - e[1]) * (n[0] - e[0]),
    n = [],
    r = [];
  for (let r of e) {
    for (; n.length >= 2 && t(n[n.length - 2], n[n.length - 1], r) <= 0;) n.pop();
    n.push(r);
  }
  for (let n = e.length - 1; n >= 0; n--) {
    let i = e[n];
    for (; r.length >= 2 && t(r[r.length - 2], r[r.length - 1], i) <= 0;) r.pop();
    r.push(i);
  }
  return n.slice(0, -1).concat(r.slice(0, -1));
}
function KU(e, t, n) {
  let r = 0;
  for (let i = 0; i < e.length; i++) {
    let a = e[i],
      o = e[(i + 1) % e.length],
      s = o[0] - a[0],
      c = o[1] - a[1],
      l = n[0] * c - n[1] * s;
    if (Math.abs(l) < 1e-12) continue;
    let u = ((a[0] - t[0]) * c - (a[1] - t[1]) * s) / l,
      d = ((a[0] - t[0]) * n[1] - (a[1] - t[1]) * n[0]) / l;
    u > 0 && d >= -1e-9 && d <= 1 + 1e-9 && (r = Math.max(r, u));
  }
  return r;
}
function qU(e) {
  let t = [],
    n = [],
    r = [],
    i = [],
    a = [];
  for (let o of e)
    for (let e = 0; e < 4; e++) {
      let s = t.length / 3;
      o.forEach(({ top: r, bottom: s, lug: c }, l) => {
        let u = r.clone().sub(s).normalize(),
          d = o[Math.min(l + 1, o.length - 1)].top.clone().sub(o[Math.max(l - 1, 0)].top),
          f = u.clone().cross(d).normalize(),
          p = [f, u.clone().negate(), f.clone().negate(), u][e];
        for (let u = 0; u < 2; u++) {
          let d = (e + u) % 4,
            m = (d === 0 || d === 3 ? r : s).clone();
          (d < 2 && m.addScaledVector(f, FU + c * 0.002),
            t.push(m.x, m.y, m.z),
            n.push(p.x, p.y, p.z),
            a.push((1 - 0.86 * c) * (e === 0 ? 1 : 0.52)),
            i.push(1 - Math.abs((2 * l) / (o.length - 1) - 1)));
        }
      });
      for (let e = 0; e < o.length - 1; e++) {
        let t = s + e * 2,
          n = t + 2;
        r.push(t, n, t + 1, n, n + 1, t + 1);
      }
    }
  let o = new pi();
  return (
    o.setAttribute(`position`, new ti(t, 3)),
    o.setAttribute(`normal`, new ti(n, 3)),
    o.setAttribute(`strapS`, new ti(i, 1)),
    o.setAttribute(`siliconeTone`, new ti(a, 1)),
    o.setIndex(r),
    o
  );
}
var JU = new N(0, 0.88, -0.397),
  YU = -30,
  XU = 2,
  ZU = 3;
function QU(e) {
  let t = Math.round(120 / XU) + 1,
    n = Math.round(360 / ZU),
    r = new Float32Array(7320),
    i = 180 / Math.PI;
  for (let a of e) {
    let e = a[0] - JU.x,
      o = a[1] - JU.y,
      s = a[2] - JU.z,
      c = Math.hypot(e, o, s),
      l = Math.round((Math.asin(o / c) * i - YU) / XU);
    if (l < 0 || l >= t) continue;
    let u = ((Math.round((Math.atan2(e, -s) * i) / ZU) % n) + n) % n;
    r[l * n + u] = Math.max(r[l * n + u], c);
  }
  let a = (e, t, r) => e[Math.min(Math.max(t, 0), 60) * n + (((r % n) + n) % n)];
  for (let e = 0; e < 8; e++) {
    let e = r.slice(),
      i = 0;
    for (let o = 0; o < t; o++)
      for (let t = 0; t < n; t++) {
        if (r[o * n + t] > 0) continue;
        let s = 0,
          c = 0;
        for (let [e, n] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ]) {
          let i = a(r, o + e, t + n);
          i > 0 && ((s += i), c++);
        }
        c ? (e[o * n + t] = s / c) : i++;
      }
    if (((r = e), !i)) break;
  }
  let o = r.subarray(7200).reduce((e, t) => Math.max(e, t), 0);
  r.fill(o, 7200);
  let s = [0.03, 0.1, 0.22, 0.3, 0.22, 0.1, 0.03],
    c = new Float32Array(7320),
    l = new Float32Array(7320);
  for (let e = 0; e < t; e++)
    for (let t = 0; t < n; t++) c[e * n + t] = s.reduce((n, i, o) => n + i * a(r, e, t + o - 3), 0);
  for (let e = 0; e < t; e++)
    for (let t = 0; t < n; t++) l[e * n + t] = s.reduce((n, r, i) => n + r * a(c, e + i - 3, t), 0);
  let u = (e, t) => {
      let r = Math.min(Math.max((e * i - YU) / XU, 0), 60),
        o = ((((t * i) / ZU) % n) + n) % n,
        s = Math.floor(r),
        c = Math.floor(o),
        u = r - s,
        d = o - c,
        f = (e, t) => a(l, s + e, c + t);
      return (f(0, 0) * (1 - d) + f(0, 1) * d) * (1 - u) + (f(1, 0) * (1 - d) + f(1, 1) * d) * u;
    },
    d = (e, t, n) => {
      let r = u(e, t) + n,
        a = new N(Math.cos(e) * Math.sin(t) * r, Math.sin(e) * r, -Math.cos(e) * Math.cos(t) * r),
        o = 0.98 - 4.4 * a.x * a.x - 2.9 * a.z * a.z;
      return (a.add(JU), (a.y = an.lerp(a.y, o + n, an.smoothstep(e * i, 65, 80))), a);
    },
    f = (e, t, n) => {
      let r = YU / i,
        a = 89.5 / i;
      for (let i = 0; i < 30; i++) {
        let i = (r + a) / 2;
        t(d(i, e, n)) < 0 ? (r = i) : (a = i);
      }
      return (r + a) / 2;
    };
  return { point: d, elevationAt: (e, t, n) => f(e, (e) => e.y - t, n), elevationWhere: f };
}
function $U(e) {
  let t = [],
    n = [],
    r = (e) => {
      for (let r = 0; r < RU; r++) {
        let { p: a, v: o } = e((2 * Math.PI * r) / RU, i[r]);
        (t.push(a.x, a.y, a.z), n.push(o));
      }
    },
    i = new Float32Array(RU);
  for (let t = 0; t < RU; t++) i[t] = e.elevationWhere((2 * Math.PI * t) / RU, BU, LU);
  let a = [
    [0, -5],
    [-0.016, 1],
    [-0.01, 3.2],
    [0.008, 4],
    [0.034, 3.9],
    [0.052, 2.4],
  ];
  for (let [t, n] of a) r((r, i) => ({ p: e.point(i + t, r, n / 1e3), v: 0 }));
  let o = (88 * Math.PI) / 180;
  for (let t = 0; t < zU; t++)
    r((n, r) => {
      let i = t / 23,
        a = an.lerp(r + 0.074, o, i),
        s = a - r,
        c = an.smoothstep(-Math.cos(n), -0.65, 0.1),
        l = 24 * s + 4.7 * Math.cos(n) + 0.7 * Math.sin(5 * n + 3 * s),
        u =
          c *
          (1 - an.smoothstep(s, 0.18, 0.86)) *
          (0.00115 * Math.sin(l) + 48e-5 * Math.sin(1.53 * l + 2 * n));
      return { p: e.point(a, n, LU + u), v: t / zU };
    });
  let s = e.point(Math.PI / 2, 0, LU);
  (t.push(s.x, s.y, s.z), n.push(1));
  let c = zU + a.length,
    l = c * RU,
    u = [];
  for (let e = 0; e < c - 1; e++)
    for (let t = 0; t < RU; t++) {
      let n = e * RU + t,
        r = e * RU + ((t + 1) % RU);
      u.push(n, n + RU, r, r, n + RU, r + RU);
    }
  for (let e = 0; e < RU; e++) u.push((c - 1) * RU + e, l, (c - 1) * RU + ((e + 1) % RU));
  let d = new pi();
  (d.setAttribute(`position`, new ti(t, 3)),
    d.setAttribute(`capV`, new ti(n, 1)),
    d.setIndex(u),
    d.computeVertexNormals());
  let f = 1248,
    p = d.attributes.normal,
    m = new N(t[f * 3], t[3745], t[3746]).sub(JU);
  if (m.x * p.getX(f) + m.y * p.getY(f) + m.z * p.getZ(f) < 0) {
    for (let e = 0; e < u.length; e += 3) [u[e + 1], u[e + 2]] = [u[e + 2], u[e + 1]];
    (d.setIndex(u), d.computeVertexNormals());
  }
  return d;
}
var eW = class {
    constructor(e, t, n, r) {
      ((this.group = new ir()),
        (this.group.name = `goggles`),
        (this.zone = new WU()),
        (this.on = !1),
        (this.t = 0),
        (this.hold = !1));
      let i = new N();
      for (let t = n; t && t !== e; t = t.parent) i.add(t.position);
      let a = AU.clone().setX(0);
      this.group.position.copy(a).sub(i);
      let o = t.geometry,
        s = o.attributes.position,
        c = [],
        l = o.index;
      for (let e = 0; e < l.count; e += 3) {
        let t = l.getX(e),
          n = l.getX(e + 1),
          r = l.getX(e + 2);
        if (!(Math.max(s.getY(t), s.getY(n), s.getY(r)) < 0.81))
          for (let e = 0; e <= 6; e++)
            for (let i = 0; i <= 6 - e; i++) {
              let a = e / 6,
                o = i / 6,
                l = 1 - a - o;
              c.push(
                [0, 1, 2].map(
                  (e) => s.getComponent(t, e) * a + s.getComponent(n, e) * o + s.getComponent(r, e) * l,
                ),
              );
            }
      }
      let u = [
          [25, -18, 0.06],
          [36, -18, 0.09],
          [35, -5, 0.16],
          [33, 2, 0.2],
          [32, 3, 0.06],
          [34, 4, 0.68],
          [35, 6, 1],
          [34, 10, 1],
          [32, 12, 1],
          [30, 12.5, 0.9],
          [29, 12, 0.1],
          [28, 9, 0.04],
        ],
        d = new Eo(
          u.map(([e, t]) => new on(e / 1e3, t / 1e3)),
          40,
        ),
        f = Float32Array.from({ length: d.attributes.position.count }, (e, t) => u[t % u.length][2]);
      d.setAttribute(`siliconeTone`, new Zr(f, 1));
      let p = 0.056,
        m = Math.asin(0.029 / p),
        h = new Oo(p, 40, 8, 0, Math.PI * 2, 0, m);
      h.translate(0, 0.011 - p * Math.cos(m), 0);
      let g = new N(-jU.z, 0, jU.x).normalize();
      for (let e of [1, -1]) {
        let t = jU.clone().setX(jU.x * e),
          n = g.clone().setX(g.x * e),
          i = new ir();
        (i.add(new Vi(d, r.frame), new Vi(h, r.lens)),
          (i.scale.x = NU / MU),
          i.quaternion.setFromRotationMatrix(new An().makeBasis(t.clone().cross(n), t, n)),
          (i.position.x = e * AU.x),
          this.group.add(i));
      }
      let _ = (e, t) =>
          AU.clone()
            .addScaledVector(jU, t)
            .addScaledVector(g, e * 0.032),
        v = (e) => Math.atan2(e.x, JU.z - e.z),
        y = _(-1, 0.007),
        b = _(1, 0.005),
        x = GU(c.filter((e) => Math.abs(e[1] - AU.y) <= IU).map((e) => [e[0], e[2]])),
        S = [];
      for (let e = 0; e <= 24; e++) {
        let t = v(y) * (1 - (2 * e) / 24),
          n = [Math.sin(t), -Math.cos(t)],
          r = KU(x, [0, JU.z], n) + IU + 7e-4,
          i = new N(n[0] * r, AU.y, JU.z + n[1] * r);
        ((e === 0 || e === 24) && i.copy(y).setX(e === 0 ? y.x : -y.x), S.push(i.sub(a)));
      }
      let C = new ko(new oo(S), 36, IU, 8),
        w = C.attributes.position,
        T = new Float32Array(w.count);
      for (let e = 0; e < w.count; e++) {
        let t = Math.abs(w.getX(e)) / y.x,
          n = an.smoothstep(t, 0.72, 0.98);
        (w.setY(e, w.getY(e) * (1.25 + n) + 0.007 * (1 - t * t)), (T[e] = 1 - 0.74 * n));
      }
      (C.computeVertexNormals(),
        C.setAttribute(`siliconeTone`, new Zr(T, 1)),
        this.group.add(new Vi(C, r.frame)));
      let E = (e, t, r) => {
          let a = new Vi(e, t);
          return ((a.name = r), (a.frustumCulled = !1), a.position.copy(i).negate(), n.add(a), a);
        },
        D = QU(c),
        O = v(b),
        k = 2 * Math.PI - O,
        A = Array.from({ length: 65 }, (e, t) => O + ((k - O) * t) / 64),
        j = (e) => Math.min(e, A.length - 1 - e),
        ee = (e) => 1 - an.smoothstep(j(e), 2, 3),
        M = (e, t) => {
          let n = 0.0042,
            r = A.map((n, r) => {
              let i = an.smoothstep(j(r), 3, 27) * (e > 0 ? 0.013 : 0.005);
              return AU.y + e * (i + (t ? PU + 0.002 * ee(r) : 0));
            }),
            i = A.map((e, t) => {
              let i = r[t],
                a = D.point(D.elevationAt(e, i, n), e, n);
              return [a.x, a.z];
            });
          i.push([b.x, b.z], [-b.x, b.z]);
          let a = GU(i);
          return A.map((e, t) => {
            let n = r[t];
            if (t === 0 || t === A.length - 1) return new N(t === 0 ? b.x : -b.x, n, b.z);
            let i = [Math.sin(e), -Math.cos(e)],
              o = KU(a, [0, JU.z], i);
            return new N(i[0] * o, n, JU.z + i[1] * o);
          });
        },
        te = [1, -1].map((e) => {
          let t = M(e, e > 0),
            n = M(e, e < 0);
          return t.map((e, t) => ({ top: e, bottom: n[t], lug: ee(t) }));
        });
      ((this.strap = E(qU(te).translate(-a.x, -a.y, -a.z), r.strap, `gogglesStrap`)),
        this.strap.position.copy(this.group.position),
        (this.cap = E($U(D), r.cap, `swimCap`)),
        (this.reveal = r.reveal),
        this.group.traverse((e) => {
          e.isMesh && (e.frustumCulled = !1);
        }),
        n.add(this.group),
        this.apply());
    }
    apply() {
      let e = this.t,
        t = this.on ? 1 + 2.70158 * (e - 1) ** 3 + 1.70158 * (e - 1) ** 2 : e * e;
      (this.group.scale.setScalar(Math.max(t, 0)),
        (this.group.visible = e > 0.001),
        (this.reveal.value = this.on ? 1 - (1 - e) ** 3 : e * e),
        this.strap.scale.setScalar(an.clamp(t, 0, 1)),
        (this.strap.visible = e > 0.001),
        (this.cap.visible = e > 0.001 && ($.swimCap || this.hold)));
    }
    update(e, t) {
      if (this.hold) return;
      let n = $.goggles;
      if (n === `always`) this.on = !0;
      else if (n === `never`) this.on = !1;
      else {
        let e = this.zone.sample(t.position.x, t.position.z);
        !this.on && e > VU ? (this.on = !0) : this.on && e < -0.3 && (this.on = !1);
      }
      ((this.t = Math.min(Math.max(this.t + (this.on ? e / HU : -e / UU), 0), 1)), this.apply());
    }
    get warmVariant() {
      let e = {};
      return {
        label: `goggles`,
        apply: () => {
          ((e.t = this.t), (e.on = this.on), (this.on = !0), (this.t = 1), (this.hold = !0), this.apply());
        },
        restore: () => {
          ((this.on = e.on), (this.t = e.t), (this.hold = !1), this.apply());
        },
      };
    }
  },
  tW = 0.15,
  nW = 0.4,
  rW = 0.5,
  iW = 0.7,
  aW = 0.8,
  oW = `Stand`,
  sW = 0.5,
  cW = 0.06,
  lW = Object.freeze([`L`, `R`]),
  uW = {
    walk: `ground`,
    walkSlow: `ground`,
    run: `ground`,
    runFast: `ground`,
    sprint: `ground`,
    swim: `water`,
    swimIdle: `water`,
    idle: `stand`,
    idle2: `stand`,
    graze: `stand`,
    fly: `air`,
    glide: `air`,
    takeoff: `oneshot`,
    land: `oneshot`,
  },
  dW = { run: 1, runFast: aW, sprint: iW },
  fW = (e, t) => (Object.prototype.hasOwnProperty.call(e, t) ? e[t] : void 0),
  pW = 0.001,
  mW = 0.01,
  hW = 100,
  gW = 0,
  _W = 1,
  vW = 2,
  yW = [`down`, `up`, `flap`];
function bW(e) {
  let t = e - Math.floor(e);
  return t < 1 ? t : 0;
}
function xW(e) {
  return bW(e + 0.5) - 0.5;
}
function SW(e, t, n) {
  return e < t ? e < n && n <= t : e > t && (n > e || n <= t);
}
var CW = (e) => typeof e == `number` && Number.isFinite(e),
  wW = (e) => CW(e) && e > 0,
  TW = (e) => CW(e) && e >= 0 && e <= 1,
  EW = (e, t) => Math.abs(xW(e - t)),
  DW = (e) => {
    let t;
    try {
      t = typeof e == `number` ? String(e) : (JSON.stringify(e) ?? String(e));
    } catch {
      t = `?`;
    }
    return t.length > 80 ? t.slice(0, 77) + `...` : t;
  };
function OW(e) {
  let t = {
    ground: [],
    swim: null,
    swimIdle: null,
    oneshot: Object.create(null),
    classes: Object.create(null),
    warnings: [],
  };
  if (!e || typeof e[Symbol.iterator] != `function`) return (t.warnings.push(`duckGait: no clip list`), t);
  for (let n of e) {
    let e = n && n.userData && typeof n.userData == `object` ? n.userData.duckGait : void 0;
    if (e === void 0) continue;
    let r = n && typeof n.name == `string` && n.name ? n.name : `(unnamed)`,
      i = (e) => t.warnings.push(`duckGait: clip ${r}: ${e}`),
      a = (e) => i(`ignored (${e})`);
    if (!e || typeof e != `object` || Array.isArray(e)) {
      a(`extras are not an object`);
      continue;
    }
    if (e.version !== 1) {
      a(`version ${DW(e.version)}, this runtime reads 1`);
      continue;
    }
    let o = n.duration;
    if (!wW(o)) {
      a(`clip duration ${DW(o)}`);
      continue;
    }
    let s = typeof e.kind == `string` && e.kind ? e.kind : null;
    if (!s) {
      a(`kind ${DW(e.kind)}`);
      continue;
    }
    let c = fW(uW, s);
    if (!c) {
      let t = e.contacts;
      if (e.cycle === !0 && t && Array.isArray(t.L) && t.L.length && Array.isArray(t.R) && t.R.length)
        c = `ground`;
      else {
        a(`unknown kind ${DW(s)}`);
        continue;
      }
    }
    let l = null;
    if (
      ((l =
        c === `ground`
          ? AW(r, s, o, e, i)
          : c === `water`
            ? jW(r, s, o, e, i)
            : c === `oneshot`
              ? MW(s, o, e, i)
              : e.period !== void 0 && !(CW(e.period) && Math.abs(e.period - o) <= pW)
                ? `period ${DW(e.period)} is not the clip duration ${o}`
                : !0),
      typeof l == `string`)
    ) {
      a(l);
      continue;
    }
    if (((t.classes[r] = { kind: s, cls: c, cycle: e.cycle === !0 }), c === `ground`)) t.ground.push(l);
    else if (c === `water`) {
      let e = s === `swimIdle` ? `swimIdle` : `swim`;
      t[e] ? i(`second ${s} clip ignored (${t[e].name} is used)`) : (t[e] = l);
    } else c === `oneshot` && (t.oneshot[r] = l);
  }
  return t;
}
function kW(e, t) {
  return CW(e.period) && Math.abs(e.period - t) <= pW
    ? null
    : `period ${DW(e.period)} is not the clip duration ${t.toFixed(4)}`;
}
function AW(e, t, n, r, i) {
  if (r.cycle !== !0) return `cycle ${DW(r.cycle)} in a ground gait`;
  let a = kW(r, n);
  if (a) return a;
  if (!wW(r.stride)) return `stride ${DW(r.stride)}`;
  let o = r.stride / n;
  if (!wW(o) || !wW(r.speed) || Math.abs(r.speed - o) > mW * o)
    return `speed ${DW(r.speed)} is not stride / period = ${o.toFixed(4)}`;
  let s = r.contacts;
  if (!s || typeof s != `object`) return `contacts ${DW(s)}`;
  let c = {};
  for (let e of lW) {
    let t = s[e];
    if (!Array.isArray(t) || t.length !== 1 || !Array.isArray(t[0]) || t[0].length !== 2)
      return `contacts.${e} ${DW(t)}: want [[on, off]]`;
    let n = t[0][0],
      r = t[0][1];
    if (!TW(n) || !TW(r)) return `contacts.${e} [${DW(n)}, ${DW(r)}]: phases in [0, 1]`;
    if (EW(n, r) < 0.001) return `contacts.${e} [${n}, ${r}]: stance of zero or full length`;
    c[e] = [bW(n), bW(r)];
  }
  let l = [];
  if (r.wingbeat !== void 0 && r.wingbeat !== null) {
    let e = Array.isArray(r.wingbeat) ? r.wingbeat : [r.wingbeat];
    for (let t of e) TW(t) && l.length < 8 ? l.push(bW(t)) : i(`wingbeat entry ${DW(t)} ignored`);
  }
  let u = null;
  return (
    r.family !== void 0 &&
      r.family !== null &&
      (typeof r.family == `string` && r.family.trim()
        ? (u = r.family.trim())
        : i(`family ${DW(r.family)} ignored (want a non-empty string)`)),
    { name: e, kind: t, family: u, period: n, stride: r.stride, speed: o, contacts: c, wingbeat: l }
  );
}
function jW(e, t, n, r, i) {
  let a = kW(r, n);
  if (a) return a;
  if (!(CW(r.stride) && r.stride >= 0)) return `stride ${DW(r.stride)}`;
  let o = r.stride / n;
  if (!CW(o)) return `stride / period ${o}`;
  if (t === `swim` && !(o > 0)) return `stride 0 in a swim clip (the swim rate needs its speed)`;
  if (!CW(r.speed) || Math.abs(r.speed - o) > mW * o + 1e-6)
    return `speed ${DW(r.speed)} is not stride / period = ${o.toFixed(4)}`;
  let s = null;
  if (r.power !== void 0) {
    let e = r.power;
    e &&
    typeof e == `object` &&
    lW.every(
      (t) =>
        Array.isArray(e[t]) &&
        e[t].length <= 8 &&
        e[t].every((e) => Array.isArray(e) && e.length === 2 && TW(e[0]) && TW(e[1])),
    )
      ? (s = { L: e.L.map((e) => [bW(e[0]), bW(e[1])]), R: e.R.map((e) => [bW(e[0]), bW(e[1])]) })
      : i(`power ${DW(e)} ignored (want { L: [[from, to], …], R: … })`);
  }
  let c = null;
  if (r.speedRange !== void 0 && r.speedRange !== null) {
    let e = r.speedRange;
    Array.isArray(e) && e.length === 2 && wW(e[0]) && wW(e[1]) && e[0] < e[1] && e[1] <= hW
      ? (c = [e[0], e[1]])
      : i(`speedRange ${DW(e)} ignored (want [lo, hi] m/s, 0 < lo < hi)`);
  }
  let l = null;
  return (
    r.footDepth !== void 0 &&
      r.footDepth !== null &&
      (wW(r.footDepth) && r.footDepth <= 2
        ? (l = r.footDepth)
        : i(`footDepth ${DW(r.footDepth)} ignored (want metres below the water line, in (0, 2])`)),
    { name: e, kind: t, period: n, stride: r.stride, speed: o, power: s, speedRange: c, footDepth: l }
  );
}
function MW(e, t, n, r) {
  let i = e === `takeoff` ? `liftoff` : e === `land` ? `touchdown` : null;
  if (!i) return `one-shot kind ${DW(e)}`;
  if (n.period !== void 0 && kW(n, t)) return kW(n, t);
  let a = n.events && typeof n.events == `object` ? n.events[i] : void 0;
  if (!(CW(a) && a > 0 && a <= t + 1e-6)) return `events.${i} ${DW(a)}: seconds in (0, ${t.toFixed(3)}]`;
  let o = (e) =>
    n[e] === void 0 || n[e] === null
      ? null
      : CW(n[e]) && Math.abs(n[e]) <= 5
        ? n[e]
        : (r(`${e} ${DW(n[e])} ignored (want m/s, |v| ≤ 5)`), null);
  return { kind: e, len: t, at: Math.min(a, t), pelvisVy: o(`pelvisVy`), pelvisVz: o(`pelvisVz`) };
}
var NW = class {
  constructor(e, t = {}) {
    this.warnings = [];
    let n = [];
    for (let t of Array.isArray(e) ? e : [])
      FW(t)
        ? n.push(t)
        : this.warnings.push(
            `duckGait: ground entry ${DW(t && t.name)} ignored (not from readGaits or invalid)`,
          );
    if (!n.length) throw Error(`GaitController: no valid ground gait (readGaits( clips ).ground is empty)`);
    let r = n.map((e) => {
        let t = xW(e.contacts.L[0]);
        return {
          name: e.name,
          kind: e.kind,
          family: e.family,
          period: e.period,
          stride: e.stride,
          speed: e.speed,
          shift: t,
          td: [0, bW(e.contacts.R[0] - t)],
          lo: [bW(e.contacts.L[1] - t), bW(e.contacts.R[1] - t)],
          wing: Float64Array.from(e.wingbeat, (e) => bW(e - t)),
          run: fW(dW, e.kind) ?? 0,
          fam: -1,
        };
      }),
      i = (e, t) =>
        EW(e.td[1], t.td[1]) <= 0.01 && EW(e.lo[0], t.lo[0]) <= 0.01 && EW(e.lo[1], t.lo[1]) <= 0.01,
      a = [];
    for (let e of r) {
      let t = a.find((t) => (e.family === null ? t.key === null && i(t.members[0], e) : t.key === e.family));
      (t
        ? e.family !== null &&
          !i(t.members[0], e) &&
          this.warnings.push(
            `duckGait: family ${e.family}: ${e.name} has other contacts than ${t.members[0].name} (blended feet will scrub)`,
          )
        : a.push((t = { key: e.family, members: [] })),
        t.members.push(e));
    }
    for (let e of a)
      (e.members.sort((e, t) => e.speed - t.speed),
        (e.members = e.members.filter((e, t, n) => {
          let r = t > 0 && e.speed - n[t - 1].speed <= 1e-6 * e.speed;
          return (
            r &&
              this.warnings.push(
                `duckGait: ${e.name} has the speed of ${n[t - 1].name} in the same family: ignored`,
              ),
            !r
          );
        })),
        (e.v = e.members[e.members.length - 1].speed));
    (a.sort((e, t) => e.v - t.v),
      (this.clips = []),
      (this.families = a.map((e, t) => {
        for (let n of e.members) ((n.fam = t), this.clips.push(n));
        return {
          name: e.key ?? e.members[e.members.length - 1].kind,
          v: e.v,
          lo: 0,
          hi: 1 / 0,
          up: 1 / 0,
          down: 0,
          members: e.members.map((e) => e.name),
          idx: Int32Array.from(e.members, (e) => this.clips.indexOf(e)),
          phaseStart: 0,
          entryErr: null,
        };
      })));
    let o = this.families,
      s = o.length;
    for (let e = 0; e < s; e++)
      (o.slice(0, e).some((t) => t.name === o[e].name) && (o[e].name += `#${e}`),
        (o[e].lo = e > 0 ? Math.sqrt(o[e - 1].v * o[e].v) : 0),
        (o[e].hi = e < s - 1 ? Math.sqrt(o[e].v * o[e + 1].v) : 1 / 0),
        (o[e].up = o[e].hi * 1.1),
        (o[e].down = o[e].lo * 0.9));
    ((this.stand = -1),
      t &&
        t.stand &&
        ((this.stand = this.clips.length),
        this.clips.push({
          name: oW,
          kind: `stand`,
          family: null,
          period: 0,
          stride: 0,
          speed: 0,
          shift: 0,
          td: [0, 0],
          lo: [0, 0],
          wing: new Float64Array(),
          run: 0,
          fam: -1,
        })));
    let c = this.clips.filter((e) => e.fam >= 0),
      l = 0;
    for (let e of c) l += xW(e.td[1] - 0.5);
    this.td = Float64Array.of(0, bW(0.5 + l / c.length));
    for (let e of c)
      EW(e.td[1], this.td[1]) > 0.02 &&
        this.warnings.push(
          `duckGait: ${e.name}: right touchdown at φ ${e.td[1].toFixed(3)}, the others at ${this.td[1].toFixed(3)} (I1): its prints come off by ${(EW(e.td[1], this.td[1]) * e.period * 1e3).toFixed(0)} ms`,
        );
    for (let e of o) {
      let t = this.clips[e.idx[0]].lo[1];
      e.phaseStart = bW(t + bW(this.td[1] - t) / 2);
    }
    let u = this.clips.length;
    ((this.weights = new Float64Array(u)),
      (this.times = new Float64Array(u)),
      (this.fw = new Float64Array(s)),
      (this.fwB = new Float64Array(s)),
      (this.bodyWeights = new Float64Array(u)),
      (this.down = new Uint8Array(2)),
      (this._lastDown = new Int32Array(2)));
    let d = 0;
    for (let e of this.clips) d = Math.max(d, e.wing.length);
    let f = 4 + d;
    ((this._cR = new Float64Array(f)),
      (this._cT = new Int8Array(f)),
      (this._cS = new Int8Array(f)),
      (this.events = Array.from({ length: 8 + d }, () => ({
        type: ``,
        side: ``,
        kind: ``,
        run: 0,
        planted: !1,
        lag: 0,
      }))),
      (this.eventCount = 0),
      (this._n = 0),
      (this.clock = 0),
      (this.u = 0),
      (this.cadence = 0),
      (this.stride = 0),
      (this.rateMax = 0),
      (this.capped = !1),
      (this.run = 0),
      (this.liftC = 0),
      (this.lift = 0),
      (this.tdFeet = null),
      (this.entryErr = null),
      (this.dom = this.families[0].idx[0]),
      this.enter(0));
  }
  enter(e, t = e, n = null) {
    ((e = PW(e)), (t = PW(t)));
    let r = this.families,
      i = 0;
    for (; i < r.length - 1 && t > r[i].hi;) i++;
    ((this.fam = i),
      (this.family = r[i].name),
      (this.prev = -1),
      (this.switchT = -1 / 0),
      this.fw.fill(0),
      (this.fw[i] = 1),
      this.fwB.fill(0),
      (this.fwB[i] = 1),
      (this.phase = r[i].phaseStart),
      (this.u = e),
      this._mix(e, 1),
      this.bodyWeights.set(this.weights),
      this._times(),
      (this.dom = r[i].idx[0]),
      this._dominant());
    let a = 0,
      o = 0;
    for (let e = 0; e < this.clips.length; e++)
      ((a += this.weights[e] * this.clips[e].stride), (o += this.weights[e] * this.clips[e].run));
    CW(n) && n >= 0 && a > 1e-6 && ((this.phase = bW(this.td[0] - (e / a) * n)), this._times());
    for (let e = 0; e < 2; e++) this.down[e] = +!!this._inStance(e, this.phase);
    return (
      (this.stride = a),
      (this.run = o),
      this._lift(),
      (this.cadence = 0),
      (this.capped = !1),
      (this.rateMax = 0),
      (this.eventCount = 0),
      this
    );
  }
  update(e, t, n = t) {
    ((!(e > 0) || !Number.isFinite(e)) && (e = 0),
      (t = PW(t)),
      (this.u = t),
      (this.clock += e),
      this._select(PW(n)),
      this._mix(t, this._fade(this.fw, e / tW)),
      this._mixInto(this.bodyWeights, this.fwB, t, this._fade(this.fwB, e / nW)));
    let r = this.clips,
      i = this.weights,
      a = 0,
      o = 0;
    for (let e = 0; e < r.length; e++) ((a += i[e] * r[e].stride), (o += i[e] * r[e].run));
    let s = a > 1e-6 ? t / a : 0,
      c = 0;
    for (let e = 0; e < r.length; e++)
      i[e] > 0 && e !== this.stand && (c = Math.max(c, s * r[e].period * Math.min(1, i[e] / rW)));
    ((this.capped = c > 2),
      (this.cadence = this.capped ? (s * 2) / c : s),
      (this.rateMax = Math.min(c, 2)),
      (this.stride = a),
      (this.run = o),
      this._lift());
    let l = this.phase,
      u = Math.min(this.cadence * e, 0.999);
    return (
      (this.phase = bW(l + u)),
      this._times(),
      this._dominant(),
      this._events(l, this.phase, u, e),
      this
    );
  }
  stance(e) {
    return this.down[+(e === `R` || e === 1)] === 1;
  }
  touchdownFoot(e, t) {
    let n = this.tdFeet,
      r = +(e === `R` || e === 1);
    if (!n) return !1;
    for (let e = 0; e < 6; e++) t[e] = 0;
    for (let e = 0; e < this.clips.length; e++) {
      let i = this.weights[e];
      if (i > 0) for (let a = 0; a < 6; a++) t[a] += i * n[e * 12 + r * 6 + a];
    }
    return !0;
  }
  kindWeight(e) {
    let t = 0;
    for (let n = 0; n < this.clips.length; n++) this.clips[n].kind === e && (t += this.weights[n]);
    return t;
  }
  rate(e) {
    return e === this.stand ? 0 : this.cadence * this.clips[e].period;
  }
  describe(e = 1) {
    let t = ``;
    for (let e = 0; e < this.clips.length; e++)
      this.weights[e] >= 0.005 && (t += ` ${this.clips[e].name} ${this.weights[e].toFixed(2)}`);
    return `${this.family} · ${(this.u * e).toFixed(2)} m/s · ${this.cadence.toFixed(2)} Hz · stride ${(this.stride * e).toFixed(2)} m ·${t}${this.capped ? ` · capped` : ``}`;
  }
  _select(e) {
    let t = this.families,
      n = this.fam;
    for (; n < t.length - 1 && e > t[n].up;) n++;
    for (; n > 0 && e < t[n].down;) n--;
    n !== this.fam &&
      ((n === this.prev && this.clock - this.switchT < 0.249999999) ||
        ((this.prev = this.fam), (this.fam = n), (this.family = t[n].name), (this.switchT = this.clock)));
  }
  _fade(e, t) {
    let n = this.fam,
      r = Math.min(1, e[n] + t),
      i = 0;
    for (let t = 0; t < e.length; t++) t !== n && (i += e[t]);
    let a = i > 0 ? (1 - r) / i : 0;
    for (let t = 0; t < e.length; t++) t !== n && (e[t] *= a);
    e[n] = i > 0 ? r : 1;
    let o = 0;
    for (let t = 0; t < e.length; t++) o += e[t];
    return ((!(o > 0) || !Number.isFinite(o)) && (e.fill(0), (e[n] = 1), (o = 1)), o);
  }
  _mix(e, t) {
    this._mixInto(this.weights, this.fw, e, t);
  }
  _mixInto(e, t, n, r) {
    let i = this.clips,
      a = this.families;
    e.fill(0);
    for (let o = 0; o < a.length; o++) {
      let s = t[o] / r;
      if (!(s > 0)) continue;
      let c = a[o].idx,
        l = c.length - 1,
        u = i[c[0]].speed;
      if (n <= u) {
        let t = o === 0 && this.stand >= 0 ? Math.sqrt(n / u) : 1;
        ((e[c[0]] += s * t), t < 1 && (e[this.stand] += s * (1 - t)));
        continue;
      }
      let d = !1;
      for (let t = 0; t < l && !d; t++) {
        let r = i[c[t]].speed,
          a = i[c[t + 1]].speed;
        if (n <= a) {
          let i = (n - r) / (a - r);
          ((e[c[t]] += s * (1 - i)), (e[c[t + 1]] += s * i), (d = !0));
        }
      }
      d || (e[c[l]] += s);
    }
  }
  _lift() {
    let e = this.stand,
      t = this.weights[this.families[0].idx[0]],
      n = e >= 0 ? this.weights[e] : 0;
    this.lift = this.liftC > 0 && t > 0 && n > 0 ? (this.liftC * t * n) / (t + n) : 0;
  }
  _times() {
    let e = this.clips;
    for (let t = 0; t < e.length; t++)
      this.times[t] = t === this.stand ? 0 : bW(this.phase + e[t].shift) * e[t].period;
  }
  _dominant() {
    let e = -1,
      t = 0;
    for (let n = 0; n < this.clips.length; n++)
      n !== this.stand && this.weights[n] > t && ((t = this.weights[n]), (e = n));
    e >= 0 && (this.dom = e);
  }
  _inStance(e, t) {
    let n = this.td[e];
    return bW(t - n) < bW(this.clips[this.dom].lo[e] - n);
  }
  _events(e, t, n, r) {
    ((this.eventCount = 0), (this._lastDown[0] = this._lastDown[1] = -1));
    let i = this.clips[this.dom],
      a = this._cR,
      o = this._cT,
      s = this._cS;
    this._n = 0;
    for (let n = 0; n < 2; n++) (this._cand(this.td[n], gW, n, e, t), this._cand(i.lo[n], _W, n, e, t));
    for (let n = 0; n < i.wing.length; n++) this._cand(i.wing[n], vW, -1, e, t);
    let c = this.cadence;
    for (let e = 0; e < this._n; e++) {
      let t = s[e],
        i = c > 0 ? Math.min(Math.max((n - a[e]) / c, 0), r) : 0;
      if (o[e] === gW) {
        this.down[t] && this._up(t, i);
        let e = this._push(gW, t, i);
        (e && ((e.planted = !0), (this._lastDown[t] = this.eventCount - 1)), (this.down[t] = 1));
      } else o[e] === _W ? this.down[t] && this._up(t, i) : this._push(vW, -1, i);
    }
    for (let e = 0; e < 2; e++) this.down[e] && !this._inStance(e, this.phase) && this._up(e, 0);
  }
  _cand(e, t, n, r, i) {
    if (!SW(r, i, e)) return;
    let a = bW(e - r),
      o = this._cR,
      s = this._cT,
      c = this._cS,
      l = this._n++;
    for (; l > 0 && o[l - 1] > a;) ((o[l] = o[l - 1]), (s[l] = s[l - 1]), (c[l] = c[l - 1]), l--);
    ((o[l] = a), (s[l] = t), (c[l] = n));
  }
  _up(e, t) {
    (this._push(_W, e, t),
      (this.down[e] = 0),
      this._lastDown[e] >= 0 && (this.events[this._lastDown[e]].planted = !1),
      (this._lastDown[e] = -1));
  }
  _push(e, t, n) {
    if (this.eventCount >= this.events.length) return null;
    let r = this.events[this.eventCount++];
    return (
      (r.type = yW[e]),
      (r.side = t < 0 ? `` : lW[t]),
      (r.kind = this.clips[this.dom].kind),
      (r.run = this.run),
      (r.planted = !1),
      (r.lag = n),
      r
    );
  }
};
function PW(e) {
  return e > 0 && Number.isFinite(e) ? Math.min(e, hW) : 0;
}
function FW(e) {
  return !e ||
    typeof e != `object` ||
    typeof e.name != `string` ||
    !wW(e.period) ||
    !wW(e.stride) ||
    !wW(e.speed) ||
    !e.contacts ||
    !lW.every(
      (t) =>
        Array.isArray(e.contacts[t]) &&
        e.contacts[t].length === 2 &&
        TW(e.contacts[t][0]) &&
        TW(e.contacts[t][1]) &&
        EW(e.contacts[t][0], e.contacts[t][1]) >= 0.001,
    ) ||
    !Array.isArray(e.wingbeat) ||
    !e.wingbeat.every(TW)
    ? !1
    : e.family === null || typeof e.family == `string`;
}
function IW(e, t, n = e.warnings) {
  if (!e || ((e.liftC = 0), (e.lift = 0), e.stand < 0 || typeof t != `function`)) return 0;
  let r = e.clips,
    i = r.length,
    a = e.families[0].idx[0],
    o = r[a],
    s = new Float64Array(i),
    c = new Float64Array(i),
    l = (n) => {
      (s.fill(0), (s[a] = n), (s[e.stand] = 1 - n));
      let l = [1 / 0, 1 / 0];
      for (let n = 0; n < 2; n++) {
        let a = e.td[n],
          u = bW(o.lo[n] - a);
        for (let o = 0; o < 32; o++) {
          let d = bW(a + (u * (o + 0.5)) / 32);
          for (let t = 0; t < i; t++) c[t] = t === e.stand ? 0 : bW(d + r[t].shift) * r[t].period;
          let f = t(s, c)[n];
          CW(f) && (l[n] = Math.min(l[n], f));
        }
      }
      return l;
    },
    u = l(1),
    d = l(sW),
    f = Math.min(d[0] - u[0], d[1] - u[1]);
  if (!CW(f))
    return (n?.push(`duckGait: Stand lift: the pose function gave no finite foot heights (no lift)`), 0);
  let p = f < 0 ? -f / (sW * 0.5) : 0;
  return (
    p > 0.06 &&
      (n?.push(
        `duckGait: Stand lift ${(p * 1e3).toFixed(1)} mm per k(1 − k) clamped to ${cW * 1e3} (the ${o.name} + Stand blend sinks ${(-f * 1e3).toFixed(1)} mm: check the Idle legs)`,
      ),
      (p = cW)),
    (e.liftC = p),
    e._lift(),
    p
  );
}
function LW(e, t) {
  let n = e.clips,
    r = n.length,
    i = new Float64Array(r * 12),
    a = new Float64Array(r),
    o = new Float64Array(r);
  for (let s = 0; s < r; s++)
    for (let c = 0; c < 2; c++) {
      (a.fill(0), (a[s] = 1));
      for (let t = 0; t < r; t++) o[t] = t === e.stand ? 0 : bW(e.td[c] + n[t].shift) * n[t].period;
      let l = t(a, o)[c];
      for (let e = 0; e < 6; e++) i[s * 12 + c * 6 + e] = CW(l[e]) ? l[e] : 0;
    }
  return ((e.tdFeet = i), i);
}
function RW(e, t) {
  if (!e || e.stand < 0 || typeof t != `function`) return 0;
  let n = e.clips,
    r = n.length,
    i = new Float64Array(r),
    a = new Float64Array(r);
  i[e.stand] = 1;
  let o = t(i, a).map((e) => Array.from(e)),
    s = 0;
  for (let c of e.families) {
    let l = c.idx[0],
      u = n[l];
    (i.fill(0), (i[l] = 1));
    let d = null,
      f = 1 / 0;
    for (let s = 0; s < 200; s++) {
      let c = s / 200;
      if (!(bW(c - e.td[0]) < bW(u.lo[0] - e.td[0]) && bW(c - e.td[1]) < bW(u.lo[1] - e.td[1]))) continue;
      for (let t = 0; t < r; t++) a[t] = t === e.stand ? 0 : bW(c + n[t].shift) * n[t].period;
      let l = t(i, a),
        p = 0;
      for (let e = 0; e < 2; e++)
        for (let t = 0; t < 6; t += 3)
          p += Math.hypot(l[e][t] - o[e][t], l[e][t + 1] - o[e][t + 1], l[e][t + 2] - o[e][t + 2]);
      CW(p) && p < f && ((f = p), (d = c));
    }
    d !== null && ((c.phaseStart = d), (c.entryErr = f / 4), s++);
  }
  return ((e.entryErr = e.families[0].entryErr ?? null), s && e.enter(0), s);
}
var zW = class {
    constructor(e) {
      let t = e && e.power ? e.power : null,
        n = [],
        r = [];
      for (let e = 0; e < 2; e++)
        if (t) for (let i of t[lW[e]]) (n.push(i[0]), r.push(e));
        else (n.push(e * 0.5), r.push(e));
      ((this.fallback = !t),
        (this.at = Float64Array.from(n)),
        (this.side = Int8Array.from(r)),
        (this.events = Array.from({ length: n.length }, () => ({ type: `paddle`, side: `` }))),
        (this.eventCount = 0));
    }
    update(e, t) {
      this.eventCount = 0;
      let n = bW(e),
        r = bW(t);
      if (!(bW(r - n) < 0.5)) return this;
      for (let e = 0; e < this.at.length; e++)
        SW(n, r, this.at[e]) && (this.events[this.eventCount++].side = lW[this.side[e]]);
      return this;
    }
  },
  BW = 0.28,
  VW = `Gait`,
  HW = new Set([`Quack`, `Squawk`]),
  UW = new Set([`LegTest`]),
  WW = new Set([`TakeOff`, `Land`]),
  GW = { TakeOff: { key: `liftoff`, len: 0.8, at: 0.333 }, Land: { key: `touchdown`, len: 1, at: 0.633 } },
  KW = (0.5 * Math.PI) / 180,
  qW = 0.5,
  JW = new Set([`WingsL`, `WingsR`, `ShakeWings`, `ShakeBody`]),
  YW = 0.07,
  XW = 0.005,
  ZW = (3 * Math.PI) / 180,
  QW = (125 * Math.PI) / 180,
  $W = 0.5,
  eG = `SwimIdle`,
  tG = 0.1,
  nG = new Set([`Swim`, `SwimIdle`]),
  rG = 0.37,
  iG = (e) => e.name.slice(0, e.name.lastIndexOf(`.`)),
  aG = (e, t, n) => {
    let r = t - e;
    return r > 0 ? e + Math.min(r, n) : e - Math.min(-r, n);
  },
  oG = class {
    constructor(e, t, { warn: n = (e) => console.warn(e) } = {}) {
      ((this.mixer = new hc(e)), (this.actions = {}), (this.overlays = {}), (this.warnings = []));
      let r = (t ?? []).filter((e) => e && !UW.has(e.name)),
        i = Object.fromEntries(r.map((e) => [e.name, e])),
        a = OW(r);
      this.warnings.push(...a.warnings);
      let o = a.classes.Idle?.cls;
      ((o === `ground` || o === `oneshot` || o === `water`) &&
        (this.warnings.push(
          `duckGait: Idle has ${o} extras (kind ${a.classes.Idle.kind}): ignored, the Idle is the rest pose`,
        ),
        (a.ground = a.ground.filter((e) => e.name !== `Idle`)),
        delete a.oneshot.Idle,
        a.swim?.name === `Idle` && (a.swim = null),
        a.swimIdle?.name === `Idle` && (a.swimIdle = null),
        delete a.classes.Idle),
        i.Idle ||
          this.warnings.push(
            `duckGait: no Idle clip: no Stand pose (the gait shortens its stride only down to the slowest clip) and the duck rests in another clip`,
          ));
      let s = new Set();
      for (let e of HW) for (let t of i[e]?.tracks ?? []) s.add(iG(t));
      let c = (t, n) => {
        let r = t.tracks.filter((t) => !s.has(iG(t)) || (!n && !sG(e, t)));
        return r.length === t.tracks.length ? t : new ss(t.name, t.duration, r);
      };
      if (((this.gait = null), a.ground.length))
        try {
          this.gait = new NW(a.ground, { stand: !!i.Idle });
        } catch (e) {
          this.warnings.push(`duckGait: ${e.message}`);
        }
      let l = new Set();
      this.gait
        ? (this.warnings.push(...this.gait.warnings),
          this.gait.clips.forEach((e, t) => {
            t !== this.gait.stand && l.add(e.name);
          }))
        : this.warnings.push(
            `duckGait: no ground gait in the clip extras: Walk plays as a plain clip at rate 1, without footprints or step sounds`,
          );
      let u = new Set(),
        d = [`thigh_L`, `thigh_R`].map((t) => e.getObjectByName(t));
      if (d.every(Boolean) && e.getObjectByName(`pelvis`)) {
        u.add(`pelvis`);
        for (let e of d) e.traverse((e) => u.add(e.name));
      }
      let f = (e) => [
        new ss(
          `${e.name}:legs`,
          e.duration,
          e.tracks.filter((e) => u.has(iG(e))),
        ),
        new ss(
          `${e.name}:body`,
          e.duration,
          e.tracks.filter((e) => !u.has(iG(e))),
        ),
      ];
      ((this.gaitActions = []),
        (this.gaitBody = []),
        (this.gaitW = 0),
        (this.gaitShare = 0),
        (this.legShare = 0),
        (this.wingShare = 0),
        (this.wingFree = 1),
        (this.wingAmt = 1),
        (this.gaitWings = []),
        (this.lift = 0),
        (this._wingIdx = []),
        (this.legSplit = !1),
        (this.landTake = null),
        (this._contactIn = null));
      let p = new Map(),
        m = null;
      if (((this.standInfo = {}), this.gait)) {
        let t = this.gait;
        m = [];
        for (let e = 0; e < t.clips.length; e++) {
          let n;
          if (e === t.stand) {
            let e = c(i.Idle, !0);
            n = new ss(oW, e.duration, e.tracks.slice());
          } else n = c(i[t.clips[e].name], !0);
          (m.push(n), t.clips[e].wing.length > 0 && this._wingIdx.push(e));
        }
        let n = (e) => a.classes[e.name]?.cls ?? (e.name === `Idle` || e.name === `Idle2` ? `stand` : null),
          o = r.filter((e) => !HW.has(e.name) && !l.has(e.name) && n(e) === `stand`);
        ((p = dG(e, t, m, u.size && t.stand >= 0 ? o : [], this.warnings, this.standInfo)),
          (this.legSplit = u.size > 0 && t.stand >= 0 && p.size > 0));
        let s = a.oneshot.Land;
        if (this.legSplit && i.Land && s?.kind === `land`) {
          let n = cG(e, t, m, i.Land, s.at);
          n !== null && (p.set(`Land`, n), (this.landTake = n));
        }
      }
      this.standLegged = [];
      for (let e of r) {
        if (HW.has(e.name) || l.has(e.name)) continue;
        let t = a.classes[e.name],
          n = t ? t.cls === `oneshot` : WW.has(e.name),
          r = c(e, !1),
          i = (this.legSplit && p.has(e.name) ? f(r) : [r]).map((e) => {
            let t = this.mixer.clipAction(e);
            return (
              n ? (t.setLoop(Ue, 1), (t.clampWhenFinished = !0)) : t.setLoop(We, 1 / 0),
              t.play(),
              t.setEffectiveWeight(0),
              t
            );
          }),
          o = {
            action: i.length > 1 ? i[1] : i[0],
            legs: i.length > 1 ? i[0] : null,
            w: 0,
            rate: 1,
            once: n,
            dur: r.duration,
            take: i.length > 1 ? p.get(e.name) : 0,
            lam: 0,
          };
        ((this.actions[e.name] = o), o.legs && this.standLegged.push(o));
      }
      if (m) {
        let e = (e) => {
            let t = this.mixer.clipAction(e);
            return (t.setLoop(We, 1 / 0), t.play(), t.setEffectiveTimeScale(0), t.setEffectiveWeight(0), t);
          },
          t = /^wing(_f\d)?_[LR]\./;
        for (let n = 0; n < m.length; n++) {
          let r = m[n],
            [i, a] = this.legSplit ? f(r) : [r, null];
          (this.gaitActions.push(e(i)),
            a && this._wingIdx.includes(n) && a.tracks.some((e) => t.test(e.name))
              ? (this.gaitBody.push(
                  e(
                    new ss(
                      `${a.name}:nowings`,
                      a.duration,
                      a.tracks.filter((e) => !t.test(e.name)),
                    ),
                  ),
                ),
                this.gaitWings.push(
                  e(
                    new ss(
                      `${a.name}:wings`,
                      a.duration,
                      a.tracks.filter((e) => t.test(e.name)),
                    ),
                  ),
                ))
              : (this.gaitBody.push(a ? e(a) : null), this.gaitWings.push(null)));
        }
      }
      let h = (e, t, n) => {
        let r = this.mixer.clipAction(t);
        (r.setLoop(n ? Ue : We, n ? 1 : 1 / 0),
          r.play(),
          r.setEffectiveWeight(0),
          (this.overlays[e] = { action: r, w: 0, wing: JW.has(e) }));
      };
      if (i.Glide)
        for (let e of [`L`, `R`]) {
          let t = RegExp(`^wing(_f\\d)?_${e}\\.`);
          h(
            `Wings${e}`,
            new ss(
              `Wings${e}`,
              i.Glide.duration,
              i.Glide.tracks.filter((e) => t.test(e.name)),
            ),
            !1,
          );
        }
      for (let e of HW) i[e] && h(e, i[e], !0);
      if (i.Fly) {
        let e = /^wing(_f\d)?_[LR]\./,
          t = /^(spine|chest|neck_1|neck_2|tail)\./;
        (h(
          `ShakeWings`,
          new ss(
            `ShakeWings`,
            i.Fly.duration,
            i.Fly.tracks.filter((t) => e.test(t.name)),
          ),
          !1,
        ),
          h(
            `ShakeBody`,
            new ss(
              `ShakeBody`,
              i.Fly.duration,
              i.Fly.tracks.filter((e) => t.test(e.name) && /quaternion$/.test(e.name)),
            ),
            !1,
          ));
      }
      this.beakOpenings = {};
      for (let e of HW) {
        let t = i[e]?.tracks.find((e) => /beak_lower\.quaternion$/.test(e.name));
        if (!t) continue;
        let n = (e) => (2 * Math.acos(Math.min(1, Math.abs(t.values[e * 4 + 3]))) * 180) / Math.PI,
          r = [];
        for (let e = 1; e < t.times.length; e++) n(e) > 3 && n(e - 1) <= 3 && r.push(t.times[e - 1]);
        this.beakOpenings[e] = r;
      }
      this.oneshot = {};
      for (let [e, t] of Object.entries(GW)) {
        let n = a.oneshot[e];
        if (n && n.kind === (e === `TakeOff` ? `takeoff` : `land`))
          this.oneshot[e] = {
            len: n.len,
            at: n.at,
            pelvisVy: n.pelvisVy ?? null,
            pelvisVz: n.pelvisVz ?? null,
          };
        else {
          let n = i[e]?.duration > 0 ? i[e].duration : t.len;
          ((this.oneshot[e] = { len: n, at: Math.min(t.at, n), pelvisVy: null, pelvisVz: null }),
            i[e] &&
              this.warnings.push(
                `duckGait: ${e} has no events.${t.key} in the extras: the v5 timing (${t.at} s) is used`,
              ));
        }
      }
      let g = a.swim && a.swim.name === `Swim` ? a.swim : null;
      (a.swim &&
        !g &&
        this.warnings.push(
          `duckGait: the swim extras are on ${a.swim.name}, the swim state plays Swim: ignored`,
        ),
        (this.swimSpeed = g ? g.speed : null),
        (this.swimRange = g && g.speedRange ? [g.speedRange[0] / g.speed, g.speedRange[1] / g.speed] : null),
        !g &&
          i.Swim &&
          this.warnings.push(
            `duckGait: Swim has no extras: playback rate from swimStride, paddles at phases 0 and 0.5`,
          ),
        (this.strokes = new zW(g)));
      let _ = a.swimIdle && a.swimIdle.name === `SwimIdle` ? a.swimIdle : null;
      if (
        ((this.footY = {
          Swim: g?.footDepth ? rG - g.footDepth : null,
          SwimIdle: _?.footDepth ? rG - _.footDepth : null,
          blend: null,
        }),
        this.footY.Swim !== null && this.footY.SwimIdle !== null && i.SwimIdle)
      ) {
        let t = m || [];
        this.footY.blend = uG(e, i.Swim, i.SwimIdle, t);
      }
      let v = Object.keys(this.actions).find((e) => a.classes[e]?.cls === `stand`);
      ((this.rest = this.actions.Idle
        ? `Idle`
        : (v ?? (this.gait ? `Gait` : (Object.keys(this.actions)[0] ?? null)))),
        !this.actions.Idle && this.rest && this.warnings.push(`duckGait: the duck rests in ${this.rest}`),
        (this.initial = this.rest),
        (this.state = this.initial),
        (this.stateFade = null),
        (this.target = this.initial),
        this.actions[this.initial]
          ? (this.actions[this.initial].w = 1)
          : this.initial === `Gait` && (this.gaitW = 1),
        (this.actionList = Object.entries(this.actions)),
        (this.overlayList = Object.entries(this.overlays)));
      let y = (this.gait ? this.gait.events.length : 0) + this.strokes.events.length;
      ((this.events = Array.from({ length: y }, () => ({
        type: ``,
        side: ``,
        kind: ``,
        run: 0,
        planted: !1,
        lag: 0,
      }))),
        (this.eventCount = 0),
        (this._td = new Float64Array(6)),
        (this.root = e),
        (this._tdSave = new Float64Array(this.gaitActions.length)));
      let b = [`foot_L`, `foot_R`, `toe_end_L`, `toe_end_R`].map((t) => e.getObjectByName(t));
      this._feetJ = b.every(Boolean) ? b : null;
      for (let e of this.warnings) n(e);
    }
    has(e) {
      return e === `Gait` ? !!this.gait : !!this.actions[e];
    }
    setState(e, t = null, n = null) {
      if (e === `Gait`) {
        this.gait &&
          (this.state !== `Gait` && this.gaitW === 0 && t !== null && (this._contactIn = t),
          (this.state = VW),
          (this.stateFade = null));
        return;
      }
      let r = this.actions[e];
      r &&
        (e !== this.state &&
          ((r.w === 0 || r.once) && (r.action.reset(), r.legs?.reset()),
          (this.state = e),
          (this.stateFade = n > 0 ? n : null)),
        t !== null && ((r.action.time = t), r.legs && (r.legs.time = t)));
    }
    time(e) {
      return this.actions[e] ? this.actions[e].action.time : 0;
    }
    duration(e) {
      return this.actions[e] ? this.actions[e].dur : 0;
    }
    setRate(e, t) {
      this.actions[e] && Number.isFinite(t) && (this.actions[e].rate = t);
    }
    setOverlay(e, t) {
      this.overlays[e] && (this.overlays[e].w = t);
    }
    startOverlay(e, t = 1) {
      let n = this.overlays[e];
      n && (n.action.reset(), n.action.setEffectiveTimeScale(t));
    }
    call(e) {
      let t = this.overlays[e];
      t && (t.action.reset(), (t.w = 1));
    }
    reset() {
      for (let [, e] of this.actionList) e.w = 0;
      for (let [, e] of this.overlayList) e.w = 0;
      ((this.gaitW = this.gaitShare = this.legShare = this.wingShare = this.lift = 0),
        (this.wingFree = 1),
        (this.eventCount = 0),
        (this.state = this.target = this.initial),
        (this.stateFade = null));
      let e = this.actions[this.initial];
      (e ? ((e.w = 1), e.action.reset(), e.legs?.reset()) : this.initial === `Gait` && (this.gaitW = 1),
        this.gait?.enter(0));
    }
    update(e, t = 0, n = t) {
      (!(e >= 0) || !Number.isFinite(e)) && (e = 0);
      let r = e / (this.stateFade && this.state !== `Gait` ? this.stateFade : BW),
        i = this.gait,
        a = this.state,
        o = this.actions.Swim;
      if (o && this.actions.SwimIdle) {
        if (a === `Swim`) {
          let e = this.gaitW;
          for (let [t, n] of this.actionList) nG.has(t) || (e += n.w);
          e > 0.01 && (a = eG);
        } else !nG.has(a) && !this.actions[a]?.once && o.w > 0.01 && (a = eG);
      }
      this.target = a;
      let s = this.actions[a]?.once ? e / tG : r,
        c = 0;
      for (let [e, t] of this.actionList)
        ((t.w = aG(t.w, +(e === a), e === `Swim` && e !== a ? s : r)), (c += t.w));
      let l = this.gaitW;
      i && ((this.gaitW = aG(this.gaitW, +(a === `Gait`), r)), (c += this.gaitW));
      let u = i && c > 0 ? this.gaitW / c : 0,
        d = 0;
      if (this.legSplit && c > 0)
        for (let e of this.standLegged) ((e.lam = Math.min(1, (u * BW) / e.take)), (d += (e.w / c) * e.lam));
      ((this.gaitShare = u), (this.legShare = Math.min(1, u + d)));
      for (let [, e] of this.actionList) {
        let t = c > 0 ? e.w / c : 0;
        (e.action.setEffectiveWeight(t),
          e.action.setEffectiveTimeScale(e.rate),
          e.legs && (e.legs.setEffectiveWeight(t * (1 - e.lam)), e.legs.setEffectiveTimeScale(e.rate)));
      }
      if (((this.eventCount = 0), (this.wingShare = 0), (this.lift = 0), u > 0)) {
        (l === 0 && i.enter(t, n, this._contactIn === null ? null : this._contactIn + e),
          (this._contactIn = null),
          i.update(e, t, n));
        let r = this.legShare;
        for (let e = 0; e < this.gaitActions.length; e++) {
          let t = this.gaitActions[e],
            n = this.gaitBody[e];
          ((t.time = i.times[e]),
            t.setEffectiveWeight(r * i.weights[e]),
            n && ((n.time = i.times[e]), n.setEffectiveWeight(u * i.bodyWeights[e])));
          let a = this.gaitWings[e];
          a && ((a.time = i.times[e]), a.setEffectiveWeight(u * i.bodyWeights[e] * this.wingAmt));
        }
        let a = this.legSplit ? i.bodyWeights : i.weights;
        for (let e of this._wingIdx) this.wingShare += a[e];
        if (
          ((this.wingShare = Math.min(
            this.wingShare * u * (this.gaitWings.some(Boolean) ? this.wingAmt : 1),
            1,
          )),
          (this.lift = i.lift * r),
          r > qW)
        )
          for (let e = 0; e < i.eventCount; e++) this._push(i.events[e]);
      } else {
        for (let e of this.gaitActions) e.setEffectiveWeight(0);
        for (let e of this.gaitBody) e?.setEffectiveWeight(0);
        for (let e of this.gaitWings) e?.setEffectiveWeight(0);
      }
      this.wingFree = 1 - this.wingShare;
      let f = this.actions.Swim,
        p = !!f && c > 0 && f.w / c > qW,
        m = p ? f.action.time / f.dur : 0;
      for (let [e, t] of this.overlayList)
        (HW.has(e) &&
          t.w > 0 &&
          (!t.action.enabled || t.action.time >= t.action.getClip().duration - 0.001) &&
          (t.w = 0),
          t.action.setEffectiveWeight(t.wing ? t.w * this.wingFree : t.w));
      if ((this.mixer.update(e), p)) {
        let e = this.strokes.update(m, f.action.time / f.dur);
        for (let t = 0; t < e.eventCount; t++) this._push(e.events[t]);
      }
    }
    touchdownFoot(e, t, n) {
      let r = this.gait;
      if (!r || !r.tdFeet) return !1;
      if (this.legShare >= 1 - 1e-6 || !this._feetJ) {
        if (!r.touchdownFoot(e, this._td)) return !1;
        let i = this._td;
        return (t.set(i[0], i[1], i[2]), n.set(i[3], i[4], i[5]), !0);
      }
      let i = +(e === `R` || e === 1),
        a = this.gaitActions,
        o = this._tdSave,
        s = this.root;
      for (let e = 0; e < a.length; e++)
        ((o[e] = a[e].time),
          (a[e].time = e === r.stand ? 0 : bW(r.td[i] + r.clips[e].shift) * r.clips[e].period));
      (this.mixer.update(0),
        s.updateMatrixWorld(!0),
        s.worldToLocal(this._feetJ[i].getWorldPosition(t)),
        s.worldToLocal(this._feetJ[i + 2].getWorldPosition(n)));
      for (let e = 0; e < a.length; e++) a[e].time = o[e];
      return (this.mixer.update(0), s.updateMatrixWorld(!0), !0);
    }
    _push(e) {
      if (this.eventCount >= this.events.length) return;
      let t = this.events[this.eventCount++];
      ((t.type = e.type),
        (t.side = e.side),
        (t.kind = e.kind ?? ``),
        (t.run = e.run ?? 0),
        (t.planted = e.planted ?? !1),
        (t.lag = e.lag ?? 0));
    }
  };
function sG(e, t) {
  let n = e.getObjectByName(iG(t)),
    r = t.values;
  if (!n) return !1;
  if (/\.quaternion$/.test(t.name)) {
    let e = n.quaternion;
    for (let t = 0; t + 3 < r.length; t += 4) {
      let n = Math.abs(r[t] * e.x + r[t + 1] * e.y + r[t + 2] * e.z + r[t + 3] * e.w);
      if (2 * Math.acos(Math.min(1, n)) > KW) return !1;
    }
    return !0;
  }
  let i = /\.position$/.test(t.name) ? n.position : /\.scale$/.test(t.name) ? n.scale : null;
  if (!i) return !1;
  for (let e = 0; e + 2 < r.length; e += 3)
    if (Math.abs(r[e] - i.x) > 1e-4 || Math.abs(r[e + 1] - i.y) > 1e-4 || Math.abs(r[e + 2] - i.z) > 1e-4)
      return !1;
  return !0;
}
function cG(e, t, n, r, i) {
  let a = e.getObjectByName(`pelvis`);
  if (!a || t.stand < 0) return null;
  let o = new hc(e),
    s = o.clipAction(n[t.stand]);
  (s.play(), s.setEffectiveTimeScale(0), s.setEffectiveWeight(1), (s.time = 0), o.update(0));
  let c = a.quaternion.clone(),
    l = a.position.clone();
  s.setEffectiveWeight(0);
  let u = o.clipAction(r);
  (u.play(), u.setEffectiveTimeScale(0), u.setEffectiveWeight(1), (u.time = i), o.update(0));
  let d = a.quaternion.angleTo(c) / QW,
    f = a.position.distanceTo(l) / $W;
  (o.stopAllAction(), o.uncacheRoot(e), e.updateMatrixWorld(!0));
  let p = Math.max(d, f);
  return Number.isFinite(p) ? Math.min(BW, Math.max(YW, p)) : null;
}
var lG = 6;
function uG(e, t, n, r) {
  let i = [];
  if (
    (e.traverse((e) => {
      /^(foot|toe|toe2|toe2b|toe4|toe4b|toe_end|ball)_[LR]$/.test(e.name) && i.push(e);
    }),
    !i.length || !n)
  )
    return null;
  let a = new hc(e),
    o = new N();
  e.updateMatrixWorld(!0);
  let s = e.matrixWorld.clone().invert(),
    c = (e) => {
      let t = a.clipAction(e);
      return (t.play(), t.setEffectiveTimeScale(0), t.setEffectiveWeight(0), t);
    },
    l = c(n),
    u = r.map((e) => [l, c(e), e.duration]);
  t && u.push([c(t), l, n.duration]);
  let d = 1 / 0;
  for (let [t, n, r] of u) {
    (t.setEffectiveWeight(0.5), n.setEffectiveWeight(0.5));
    let c = t.getClip().duration;
    for (let l = 0; l < lG; l++)
      for (let u = 0; u < lG; u++) {
        ((t.time = (c * l) / lG), (n.time = (r * u) / lG), a.update(0), e.updateMatrixWorld(!0));
        for (let e of i) d = Math.min(d, e.getWorldPosition(o).applyMatrix4(s).y);
      }
    (t.setEffectiveWeight(0), n.setEffectiveWeight(0));
  }
  return (a.stopAllAction(), a.uncacheRoot(e), e.updateMatrixWorld(!0), Number.isFinite(d) ? d : null);
}
function dG(e, t, n, r, i, a = {}) {
  let o = new Map(),
    s = [`foot_L`, `foot_R`, `toe_end_L`, `toe_end_R`].map((t) => e.getObjectByName(t));
  if (s.some((e) => !e))
    return (
      i.push(
        `duckGait: no foot_L / foot_R / toe_end_L / toe_end_R joints: no Stand lift, prints from the frame pose`,
      ),
      o
    );
  let c = new hc(e),
    l = n.map((e) => {
      let t = c.clipAction(e);
      return (t.setLoop(We, 1 / 0), t.play(), t.setEffectiveTimeScale(0), t.setEffectiveWeight(0), t);
    }),
    u = new N(),
    d = [
      [0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0],
    ],
    f = () => {
      e.updateMatrixWorld(!0);
      for (let t = 0; t < 2; t++)
        for (let n = 0; n < 2; n++)
          (e.worldToLocal(s[t + 2 * n].getWorldPosition(u)),
            (d[t][3 * n] = u.x),
            (d[t][3 * n + 1] = u.y),
            (d[t][3 * n + 2] = u.z));
      return d;
    },
    p = (e, t) => {
      for (let n = 0; n < l.length; n++) ((l[n].time = t[n]), l[n].setEffectiveWeight(e[n]));
      return (c.update(0), f());
    };
  (t.stand >= 0 && IW(t, (e, t) => p(e, t).map((e) => e[1]), i), LW(t, p), t.stand >= 0 && RW(t, p));
  let m = e.getObjectByName(`pelvis`);
  if (t.stand >= 0 && r.length && m) {
    let e = new Float64Array(l.length),
      n = new Float64Array(l.length);
    e[t.stand] = 1;
    let i = p(e, n).map((e) => e.slice()),
      s = m.quaternion.clone(),
      u = m.position.clone();
    for (let e of l) e.setEffectiveWeight(0);
    for (let e of r) {
      let t = c.clipAction(e);
      (t.setLoop(We, 1 / 0), t.play(), t.setEffectiveTimeScale(0), t.setEffectiveWeight(1));
      let n = 0,
        r = 0,
        l = 0;
      for (let a = 0; a <= 8; a++) {
        ((t.time = (e.duration * a) / 8), c.update(0));
        let o = f();
        for (let e = 0; e < 2; e++)
          for (let t = 0; t < 6; t += 3)
            n = Math.max(
              n,
              Math.hypot(o[e][t] - i[e][t], o[e][t + 1] - i[e][t + 1], o[e][t + 2] - i[e][t + 2]),
            );
        ((r = Math.max(r, m.quaternion.angleTo(s))), (l = Math.max(l, m.position.distanceTo(u))));
      }
      t.stop();
      let d = n <= XW && r <= ZW && l <= 0.005,
        p = (e) => (Number.isFinite(e) ? e : BW),
        h = n <= XW ? (d ? YW : Math.min(BW, Math.max(YW, p(r / QW), p(l / $W)))) : null;
      ((a[e.name] = { feet: n, pelvis: r, pelvisPos: l, standLegged: d, take: h }),
        h !== null && o.set(e.name, h));
    }
  }
  return (c.stopAllAction(), c.uncacheRoot(e), e.updateMatrixWorld(!0), o);
}
var fG = 0.6,
  pG = 0.3,
  mG = 0.06,
  hG = 0.1,
  gG = 0.3,
  _G = 0.25,
  vG = 0.035,
  yG = 0.03,
  bG = 0.015,
  xG = 0.005,
  SG = 0.045,
  CG = 0.05,
  wG = 12,
  TG = 0.09,
  EG = 2,
  DG = 120,
  OG = 150,
  kG = (45 * Math.PI) / 180,
  AG = (20 * Math.PI) / 180,
  jG = 0.002,
  MG = 0.015,
  NG = 0.04,
  PG = 0.8,
  FG = (25 * Math.PI) / 180,
  IG = 0.06,
  LG = 0.12,
  RG = 0.2,
  zG = 1e-6,
  BG = 1e-6,
  VG = (e, t, n, r, i, a) => {
    if (a <= 0) return;
    let o = e[t] - r,
      s = e[n],
      c = s + i * o,
      l = Math.exp(-i * a);
    ((e[t] = r + (o + c * a) * l), (e[n] = (s - i * c * a) * l));
  },
  HG = (e, t, n) => {
    let r = Math.min(Math.max((n - e) / (t - e), 0), 1);
    return r * r * (3 - 2 * r);
  };
new An();
var UG = new An(),
  WG = new N(),
  GG = new N(),
  KG = new N(),
  qG = new N(),
  JG = new N(),
  YG = new N(),
  XG = new N(),
  ZG = new N(),
  QG = new N(),
  $G = new N(),
  eK = new N(),
  tK = new N(),
  nK = new N(),
  rK = new N(),
  iK = new N(),
  aK = new N(),
  oK = new N(),
  sK = new N(),
  cK = new N(),
  lK = new N(),
  uK = new N(),
  dK = new on(),
  fK = new sn(),
  pK = new sn(),
  mK = new sn(),
  hK = new sn(),
  gK = new sn(),
  _K = new sn(),
  vK = new sn(),
  yK = new sn(),
  bK = new sn(),
  xK = new sn(),
  SK = new sn(),
  CK = new sn(),
  wK = (e, t, n) => {
    (CK.slerpQuaternions(bK, n, 0.5).invert().premultiply(e.quaternion),
      e.quaternion.copy(CK.multiply(vK.slerpQuaternions(bK, t.quaternion, 0.5))));
  },
  TK = (e, t) => (e.matrixWorld.decompose(WG, t, GG), t),
  EK = class {
    constructor(e, t) {
      this.mesh = t;
      let n = (t) => e.getObjectByName(t);
      if (
        ((this.legs = [`L`, `R`].map((e) => ({
          side: e,
          thigh: n(`thigh_${e}`),
          knee: n(`knee_${e}`),
          heel: n(`heel_${e}`),
          shin: n(`shin_${e}`),
          ball: n(`ball_${e}`),
          foot: n(`foot_${e}`),
          tip: n(`toe_end_${e}`),
          anchor: new on(),
          locked: !1,
          settled: !1,
          off: new on(),
          low: 0,
          h: 0,
          hPrev: 0,
          rel: new on(),
          stepT: -1,
          stepSwing: !1,
          lift: 0,
          shift: new on(),
          relT: -1,
          relDur: hG,
          dy: 0,
          dyR: 0,
          dyV: 0,
          target: new N(),
          align: new sn(),
          on: !1,
          err: 0,
          act: !1,
        }))),
        (this.ok = this.legs.every((e) => e.thigh && e.knee && e.shin && e.foot && e.tip && e.thigh.parent)),
        (this.saved = this.ok
          ? this.legs
              .flatMap((e) => [e.thigh, e.knee, e.shin, e.foot, e.heel, e.ball].filter(Boolean))
              .map((e) => ({ bone: e, read: new sn(), wrote: new sn(), set: !1 }))
          : []),
        this.ok || console.warn(`duck: foot IK off (leg joints missing: thigh, knee, shin, foot, toe_end)`),
        this.ok)
      )
        for (let e of this.legs) {
          ((e.lf = e.knee.position.length()),
            (e.lt = e.shin.position.length()),
            (e.lm = e.foot.position.length()));
          let t = (t) => Math.sqrt(e.lf * e.lf + e.lt * e.lt + 2 * e.lf * e.lt * Math.cos(t));
          ((e.dk = t(kG)), (e.dm = t(AG)));
        }
      ((this.gain = 0),
        (this.full = 0),
        (this.bodyY = 0),
        (this.bodyV = 0),
        (this.active = !1),
        (this.landings = []));
    }
    reset() {
      for (let e of this.legs)
        ((e.locked = !1),
          (e.stepT = -1),
          (e.lift = 0),
          e.off.set(0, 0),
          e.shift.set(0, 0),
          (e.relT = -1),
          (e.dy = 0),
          (e.dyR = 0),
          (e.dyV = 0),
          (e.on = !1),
          (e.err = 0));
      ((this.bodyY = 0), (this.bodyV = 0));
    }
    update(e, t, n, r, i, a, o = !1) {
      if (((this.active = !1), (this.landings.length = 0), !this.ok)) return !1;
      this.restore();
      let s = e > 0 ? e : 0;
      if (
        ((this.gain = Math.min(Math.max(this.gain + ((t ? 1 : -1) * s) / RG, 0), 1)), !t && this.gain === 0)
      )
        return (this.reset(), (this.full = +!!n), !1);
      this.full = Math.min(Math.max(this.full + ((n ? 1 : -1) * s) / LG, 0), 1);
      let c = this.gain,
        l = this.full,
        u = c * l,
        d = this.mesh,
        f = r && n && l > 0.5;
      (UG.copy(d.matrixWorld).invert(),
        qG.setFromMatrixPosition(d.matrixWorld),
        (qG.y -= a),
        KG.setFromMatrixColumn(d.matrixWorld, 1).normalize());
      let p = (e, t) => qG.y - (KG.x * (e - qG.x) + KG.z * (t - qG.z)) / KG.y,
        m = 0,
        h = 0;
      for (let e = 0; e < 2; e++) {
        let t = this.legs[e],
          r = this.legs[1 - e];
        (YG.setFromMatrixPosition(t.foot.matrixWorld),
          XG.setFromMatrixPosition(t.tip.matrixWorld),
          ZG.copy(YG).applyMatrix4(UG),
          QG.copy(XG).applyMatrix4(UG),
          (t.on = ZG.y <= 0.045000000000000005 && QG.y <= 0.0157));
        let a = 1 - HG(0.045000000000000005, 0.095, ZG.y);
        ((t.low = a), (t.hPrev = t.h), (t.h = ZG.y));
        let d = IG * i;
        (JG.set(
          YR(YG.x - d, YG.z) - YR(YG.x + d, YG.z),
          2 * d,
          YR(YG.x, YG.z - d) - YR(YG.x, YG.z + d),
        ).normalize(),
          yK.setFromUnitVectors(KG, JG));
        let g = 2 * Math.acos(Math.min(Math.abs(yK.w), 1)),
          _ = PG * a * u;
        if ((t.align.slerpQuaternions(bK, yK, g > 1e-6 ? Math.min(_, FG / g) : 0), t.stepT >= 0)) {
          t.stepT += s;
          let e = Math.min(t.stepT / _G, 1);
          (t.off.copy(t.rel).multiplyScalar(1 - HG(0, 1, e)),
            (t.lift = vG * i * Math.sin(Math.PI * e)),
            !o && !t.on && (t.stepSwing = !0),
            (e >= 1 || !n || l < 0.5) &&
              (e >= 1 && !t.stepSwing
                ? this.landings.push({ side: t.side, x: YG.x, z: YG.z })
                : (t.rel.copy(t.off), (t.relT = 0), (t.relDur = hG)),
              (t.stepT = -1),
              (t.lift = 0),
              e >= 1 && t.off.set(0, 0)));
        } else if (t.on && f) {
          if (
            (t.locked ||
              ((t.locked = !0),
              (t.settled = !1),
              (t.relT = -1),
              t.anchor.set(YG.x + t.off.x, YG.z + t.off.y)),
            !t.settled)
          ) {
            let e = HG(0.045000000000000005, 0.03900000000000001, ZG.y);
            (t.anchor.lerp(dK.set(YG.x, YG.z), 1 - e),
              (e === 1 || ZG.y > t.hPrev - 2e-4) && (t.settled = !0));
          }
          t.off.set(t.anchor.x - YG.x, t.anchor.y - YG.z);
          let e = t.off.length(),
            n = mG * i;
          (e > n && (t.off.multiplyScalar(n / e), t.anchor.set(YG.x + t.off.x, YG.z + t.off.y)),
            t.settled &&
              (r.stepT < 0 || (!o && r.stepT > 0.5 * _G)) &&
              (e >= 0.95 * n || (o && r.locked && e > yG * i)) &&
              ((t.locked = !1), t.rel.copy(t.off), (t.stepT = 0), (t.stepSwing = !1), (t.relT = -1)));
        } else if (
          (t.locked && ((t.locked = !1), t.rel.copy(t.off), (t.relT = 0), (t.relDur = t.on ? gG : hG)),
          t.relT >= 0)
        ) {
          t.relT += s;
          let e = 1 - HG(0, t.relDur, t.relT);
          (t.off.copy(t.rel).multiplyScalar(e), e === 0 && (t.relT = -1));
        } else t.off.set(0, 0);
        let v = YG.x + t.off.x * u,
          y = YG.z + t.off.y * u;
        t.shift.set(v - YG.x, y - YG.z);
        let b = YR(v, y) + (YG.y - p(YG.x, YG.z)),
          x = Math.min(Math.max(b - YG.y, -0.08 * i), TG * i);
        XG.sub(YG).applyQuaternion(t.align).add(YG);
        let S = XG.x + v - YG.x,
          C = XG.z + y - YG.z,
          w = Math.max(YR(S, C) + jG * i - XG.y, YR(v, y) + MG * i - YG.y),
          T = Math.min(w, (l * TG + (1 - l) * NG) * i),
          E = l * a,
          D = Math.min(Math.max(E * x + (1 - E) * Math.max(T, 0), T), TG * i) * c,
          O = EG * i * s;
        ((t.dyR += Math.min(Math.max(D - t.dyR, -O), O)),
          VG(t, `dy`, `dyV`, t.dyR, t.dy < T * c ? OG : DG, s),
          t.target.set(v, YG.y + t.dy + t.lift * c, y));
        let k = a * c * HG(0, 0.3, l);
        ((m = Math.max(m, (t.dy - xG * i) * k)), (h = Math.max(h, (-t.dy - bG * i) * k)));
      }
      let g = Math.min(Math.max(m > 0 && h > 0 ? (m - h) / 2 : m - h, -0.06 * i), CG * i);
      (VG(this, `bodyY`, `bodyV`, g, wG, s),
        Math.abs(this.bodyY) < 1e-5 &&
          Math.abs(this.bodyV) < 1e-4 &&
          g === 0 &&
          ((this.bodyY = 0), (this.bodyV = 0)));
      let _ = this.bodyY * c;
      _ !== 0 && ((d.position.y += _), d.updateMatrixWorld(!0));
      for (let e of this.legs) this.solve(e);
      return ((this.active = !0), !0);
    }
    restore() {
      let e = !1;
      for (let t of this.saved)
        (t.set && t.bone.quaternion.equals(t.wrote) && (t.bone.quaternion.copy(t.read), (e = !0)),
          (t.set = !1));
      if (e) for (let e of this.legs) e.thigh.updateMatrixWorld(!0);
    }
    shiftOf(e) {
      return this.active ? this.legs[+(e === `R`)].shift : null;
    }
    solve(e) {
      (YG.setFromMatrixPosition(e.foot.matrixWorld),
        nK.copy(e.target),
        (nK.y = Math.min(nK.y, YG.y + SG * GG.setFromMatrixScale(e.thigh.matrixWorld).x)),
        oK.subVectors(nK, YG));
      let t = 2 * Math.acos(Math.min(Math.abs(e.align.w), 1));
      if (((e.act = oK.lengthSq() > BG * BG || t > zG), !e.act)) {
        e.err = 0;
        return;
      }
      let n = GG.setFromMatrixScale(e.thigh.matrixWorld).x;
      ($G.setFromMatrixPosition(e.thigh.matrixWorld),
        eK.setFromMatrixPosition(e.knee.matrixWorld),
        tK.setFromMatrixPosition(e.shin.matrixWorld),
        TK(e.thigh.parent, fK),
        TK(e.thigh, pK),
        TK(e.knee, mK),
        TK(e.shin, hK),
        TK(e.foot, gK));
      let r = e.lm * n,
        i = e.lf * n,
        a = e.lt * n;
      rK.copy(tK).addScaledVector(oK, fG * this.full);
      let o = !1;
      if (oK.y > 0) {
        ((rK.y = tK.y + oK.y * pG * e.low),
          sK.setFromMatrixColumn(this.mesh.matrixWorld, 2).setY(0).normalize(),
          cK.subVectors(rK, nK));
        let t = cK.dot(sK),
          n = t * t - cK.lengthSq() + r * r;
        if (n >= 0) {
          let e = Math.sqrt(n),
            r = Math.abs(-t + e) < Math.abs(-t - e) ? -t + e : -t - e;
          (rK.addScaledVector(sK, r), (o = !0));
        }
      }
      (o || (rK.sub(nK), rK.lengthSq() < 1e-12 && rK.subVectors(tK, YG), rK.setLength(r).add(nK)),
        sK.subVectors(rK, $G));
      let s = sK.length();
      sK.divideScalar(Math.max(s, 1e-9));
      let c = e.dk * n,
        l = e.dm * n;
      if (s > c) {
        let e = c + (l - c) * Math.tanh((s - c) / (l - c));
        (rK.addScaledVector(sK, e - s), nK.addScaledVector(sK, e - s), (s = e));
      }
      let u = Math.min(Math.max(s, Math.abs(i - a) + 1e-4 * n), (i + a) * 0.999),
        d = cK.subVectors(eK, $G).dot(sK);
      (cK.addScaledVector(sK, -d),
        cK.lengthSq() < 1e-12 && cK.set(0, 0, -1).addScaledVector(sK, -sK.z),
        cK.normalize());
      let f = Math.min(Math.max((i * i + u * u - a * a) / (2 * i * u), -1), 1);
      (iK
        .copy($G)
        .addScaledVector(sK, i * f)
        .addScaledVector(cK, i * Math.sqrt(1 - f * f)),
        aK.copy($G).addScaledVector(sK, u),
        _K.setFromUnitVectors(lK.subVectors(eK, $G).normalize(), uK.subVectors(iK, $G).normalize()));
      let p = pK.premultiply(_K);
      (lK.subVectors(tK, eK).applyQuaternion(_K).normalize(),
        vK.setFromUnitVectors(lK, uK.subVectors(aK, iK).normalize()));
      let m = mK.premultiply(_K).premultiply(vK);
      _K.setFromUnitVectors(lK.subVectors(YG, tK).normalize(), uK.subVectors(nK, aK).normalize());
      let h = hK.premultiply(_K),
        g = gK.premultiply(e.align);
      (xK.copy(e.shin.quaternion), SK.copy(e.foot.quaternion));
      for (let t of this.saved)
        (t.bone === e.thigh ||
          t.bone === e.knee ||
          t.bone === e.shin ||
          t.bone === e.foot ||
          t.bone === e.heel ||
          t.bone === e.ball) &&
          t.read.copy(t.bone.quaternion);
      (e.thigh.quaternion.copy(yK.copy(fK).invert().multiply(p)),
        e.knee.quaternion.copy(yK.copy(p).invert().multiply(m)),
        e.shin.quaternion.copy(yK.copy(m).invert().multiply(h)),
        e.foot.quaternion.copy(yK.copy(h).invert().multiply(g)),
        e.heel && wK(e.heel, e.shin, xK),
        e.ball && wK(e.ball, e.foot, SK));
      for (let t of this.saved)
        (t.bone === e.thigh ||
          t.bone === e.knee ||
          t.bone === e.shin ||
          t.bone === e.foot ||
          t.bone === e.heel ||
          t.bone === e.ball) &&
          (t.wrote.copy(t.bone.quaternion), (t.set = !0));
      (e.thigh.updateMatrixWorld(!0), (e.err = YG.setFromMatrixPosition(e.foot.matrixWorld).distanceTo(nK)));
    }
  },
  DK = 0.98,
  OK = 0.28,
  kK = 0.68,
  AK = 0.3,
  jK = 0.2,
  MK = [0.7, 3],
  NK = 0.15,
  PK = 0.5,
  FK = 0.03,
  IK = 0.13,
  LK = 0.5,
  RK = 0.1,
  zK = 0.6;
function BK(e, t, n) {
  ((e.wetDepth = Math.max(e.wetDepth - n * 0.05, t - e.position.y)), (e.wetLine = e.position.y + e.wetDepth));
}
var VK = () => $.speed * (1 + $.runBoost / 100),
  HK = [`Graze`, `Idle2`],
  UK = (e, t, n) => {
    let r = Math.min(Math.max((n - e) / (t - e), 0), 1);
    return r * r * (3 - 2 * r);
  },
  WK = 0.08,
  GK = 0.35,
  KK = { sprint: GK, runFast: 0.5 * GK },
  qK = 0.01,
  JK = 0.22,
  YK = 0.125,
  XK = 0.1,
  ZK = 8,
  QK = 0.75,
  $K = [0, 0.15, 0.3],
  eq = 2,
  tq = { x: 0, z: 0 },
  nq = { x: 0, z: 0, a: 0 };
function rq(e, t, n, r) {
  return (
    (r.x = (YR(e + n, t) - YR(e - n, t)) / (2 * n)),
    (r.z = (YR(e, t + n) - YR(e, t - n)) / (2 * n)),
    r
  );
}
function iq(e, t, n, r, i, a, o, s, c) {
  let l = XK * i,
    u = l * s * QK,
    d = Math.max(YR(e, t), o),
    f = 0,
    p = !1;
  for (let i = 1; i <= ZK; i++) {
    let s = Math.max(YR(e + n * l * i, t + r * l * i), o),
      m = (s - d) * a;
    if (((d = s), m > u)) {
      if (((f += m), (p = !0), f > c)) break;
    } else if (p) break;
  }
  return f;
}
function aq(e, t, n, r, i) {
  let a = Math.tan(($.duckMaxSlope * Math.PI) / 180),
    o = $.duckStepUp * n,
    s = rq(e, t, YK * n, tq),
    c = Math.hypot(s.x, s.z);
  return (
    (r.a = 0),
    c <= a
      ? r
      : ((r.x = s.x / c),
        (r.z = s.z / c),
        (i || iq(e, t, -r.x, -r.z, n, -1, -1 / 0, a, o) > o) && (r.a = (9.81 * (c - a)) / (1 + c * c)),
        r)
  );
}
function oq(e, t, n, r, i, a) {
  let o = Math.tan(($.duckMaxSlope * Math.PI) / 180),
    s = $.duckStepUp * i;
  for (let c = 0; c < 2; c++) {
    let l = e.length();
    if (l < 1e-4) return;
    let u = e.x / l,
      d = e.y / l,
      f = t + u * JK * i,
      p = n + d * JK * i,
      m = rq(f, p, YK * i, tq),
      h = Math.hypot(m.x, m.z),
      g;
    if (a) {
      let e = -1 / 0;
      for (let t of $K) e = Math.max(e, YR(f + u * t * i, p + d * t * i));
      g = e > r + 0.05 * i;
    } else if (h > o && m.x * u + m.z * d > 0) {
      let e = Math.max(YR(f, p), r) - r;
      g = e > s || e + iq(f, p, m.x / h, m.z / h, i, 1, r, o, s - e) > s;
    } else g = !1;
    if (!g) return;
    if (h < 1e-4 || c === 1) {
      e.set(0, 0);
      return;
    }
    let _ = m.x / h,
      v = m.z / h,
      y = e.x * _ + e.y * v;
    if (y > 0) e.set(e.x - y * _, e.y - y * v);
    else {
      e.set(0, 0);
      return;
    }
  }
}
var sq = [
    { joint: `pelvis`, c: [0, 0.425, -0.027], r: [0.27, 0.238, 0.456], pitch: -0.036 },
    { joint: `pelvis`, c: [0, 0.329, 0.138], r: [0.179, 0.112, 0.471], pitch: 0.115 },
    { joint: `head`, c: [0, 0.839, -0.375], r: [0.097, 0.123, 0.167], pitch: -0.552 },
    { joint: `beak`, c: [0, 0.821, -0.48], r: [0.058, 0.045, 0.237], pitch: 0.423 },
    { joint: `foot_L`, c: [-0.106, 0.025, -0.122], r: [0.105, 0.025, 0.102], pitch: 0 },
    { joint: `foot_R`, c: [0.106, 0.025, -0.122], r: [0.105, 0.025, 0.102], pitch: 0 },
  ],
  cq = [
    { ja: `chest`, a: [0, 0.488, -0.409], jb: `neck_2`, b: [0, 0.659, -0.326], r: 0.098 },
    { ja: `shin_L`, a: [-0.113, 0.175, -0.008], jb: `shin_L`, b: [-0.12, 0.035, -0.03], r: 0.02 },
    { ja: `shin_R`, a: [0.113, 0.175, -0.008], jb: `shin_R`, b: [0.12, 0.035, -0.03], r: 0.021 },
  ],
  lq = new N(0, 1, 0),
  uq = [7, 4, 0],
  dq = 0.015,
  fq = 0.05,
  pq = Math.cos((20 * Math.PI) / 180),
  mq = [new N(), new N(), new N(), new N()],
  hq = new N(),
  gq = new N(),
  _q = new N(),
  vq = new N(),
  yq = new N(),
  bq = new N(),
  xq = new N(),
  Sq = new N(),
  Cq = new sn(),
  wq = new sn(),
  Tq = new sn(),
  Eq = new sn(),
  Dq = new N(),
  Oq = new on(),
  kq = new N(),
  Aq = new sn(),
  jq = new sn(),
  Mq = new N(),
  Nq = new N(),
  Pq = new N(),
  Fq = new N(),
  Iq = new N(),
  Lq = new N(),
  Rq = new N(),
  zq = new N(),
  Bq = new N(),
  Vq = new N(),
  Hq = new N(),
  Uq = new N(),
  Wq = new N(),
  Gq = 1.1,
  Kq = 1.3,
  qq = 0.02,
  Jq = 0.5,
  Yq = 1,
  Xq = 0.25,
  Zq = 1 / 0.6,
  Qq = 1 / 0.4,
  $q = 4,
  eJ = new Set([`runFast`, `sprint`]),
  tJ = class {
    constructor(e = () => Math.random()) {
      ((this.rand = e), this.reset());
    }
    reset() {
      ((this.amt = 0), (this.burst = !1), (this.hold = 0), (this.gap = null), (this.since = 1 / 0));
    }
    update(e, t, n, r, i) {
      let a = 0;
      if (r >= 1) return ((this.amt = 1), 1);
      if (r > 0) {
        let o = Math.max(i - 1 / Qq, 0.2),
          s = (e) => Math.max(e - 0.1, 0.05),
          c = (e, t) => s(e) * (1 / r - 1) * t;
        (this.gap === null && (this.gap = c(o * 0.7, 0.3 + this.rand())),
          t
            ? this.burst
              ? ((this.hold -= e),
                this.hold <= 0 &&
                  ((this.burst = !1), (this.gap = c(this.holdUsed, 0.5 + this.rand())), (this.since = 0)))
              : ((this.gap -= e),
                (this.since += e),
                (this.gap <= 0 || (n && this.since >= $q)) &&
                  ((this.burst = !0), (this.hold = this.holdUsed = o * (0.4 + 0.6 * this.rand()))))
            : this.burst &&
              ((this.burst = !1),
              (this.gap = c(this.holdUsed ?? o * 0.7, 0.5 + this.rand())),
              (this.since = 0)),
          (a = +!!this.burst));
      }
      return ((this.amt += Math.max(-2.5 * e, Math.min(Zq * e, a - this.amt))), this.amt);
    }
  },
  nJ = 0.1,
  rJ = 0.25,
  iJ = 0.15,
  aJ = 0.5,
  oJ = 40,
  sJ = new Set([`runFast`, `sprint`]),
  cJ = 0.15,
  lJ = (10 * Math.PI) / 180,
  uJ = [`L`, `R`].map((e) => ({ side: e, toeJ: `toe_${e}`, footJ: `foot_${e}`, endJ: `toe_end_${e}` })),
  dJ = { L: uJ[0], R: uJ[1] };
function fJ(e, t, n, r, i) {
  let a = (e, t) => (2 * Math.max(e, 0)) / (Math.abs(t) + r);
  if (i || (t < 0 && e <= (-t * rJ) / 2)) return a(e, t);
  let o = (t - (n * rJ) / 2) / n,
    s = (2 * (e + (t * rJ) / 2)) / n,
    c = Math.max(o + Math.sqrt(Math.max(o * o + s, 0)), 0),
    l = t - n * c;
  return c + a((-l * rJ) / 2, l);
}
var pJ = (e, t, n, r, i) => {
    let a = Dq.copy(n)
      .sub(e)
      .multiplyScalar(r * r)
      .addScaledVector(t, -2 * r);
    (t.addScaledVector(a, i), e.addScaledVector(t, i));
  },
  mJ = class {
    constructor(e, t, n) {
      ((this.wet = 0), (this.dryT = 0), (this.shakeT = -1), (this.walkedOut = !1), (this.wetGround = 0));
      let r = e.scene;
      (r.traverse((e) => {
        e.isSkinnedMesh && ((e.material = t(e.material)), (e.frustumCulled = !1), (this.skinnedMesh = e));
      }),
        (this.mesh = new ir()),
        (this.mesh.name = `duck`),
        this.mesh.add(r),
        (this.model = r));
      let i = (e) => r.getObjectByName(e);
      this.j = {};
      for (let e of [
        `pelvis`,
        `chest`,
        `neck_2`,
        `head`,
        `beak`,
        `beak_end`,
        `shin_L`,
        `foot_L`,
        `toe_L`,
        `toe_end_L`,
        `shin_R`,
        `foot_R`,
        `toe_R`,
        `toe_end_R`,
        `wing_f7_L`,
        `wing_f7_R`,
      ])
        this.j[e] = i(e);
      let a = (e) => (e && e !== r ? a(e.parent).add(e.position) : new N()),
        o = (e, t) => new N(...t).sub(a(this.j[e]));
      ((this.shadowEll = sq.map((e) => {
        let t = Math.cos(e.pitch),
          n = Math.sin(e.pitch);
        return {
          joint: this.j[e.joint],
          c: o(e.joint, e.c),
          r: e.r,
          axes: [new N(1, 0, 0), new N(0, t, -n), new N(0, n, t)],
        };
      })),
        (this.shadowCaps = cq.map((e) => ({
          ja: this.j[e.ja],
          a: o(e.ja, e.a),
          jb: this.j[e.jb],
          b: o(e.jb, e.b),
          r: e.r,
        }))));
      let s = this.skinnedMesh.geometry,
        c = this.skinnedMesh.skeleton.bones,
        l = s.attributes.position,
        u = s.attributes.skinIndex,
        d = s.attributes.skinWeight,
        f = new N();
      this.shadowWings = [];
      for (let e of [`L`, `R`]) {
        let t = i(`wing_${e}`),
          n = uq.map((t) => c.indexOf(i(`wing_f${t}_${e}`)));
        if (!t || n.includes(-1)) continue;
        let r = a(t),
          o = n.map(() => ({ d: -1, p: null }));
        for (let e = 0; e < l.count; e++) {
          let t = -1,
            i = 0;
          for (let n = 0; n < 4; n++)
            d.getComponent(e, n) > i && ((i = d.getComponent(e, n)), (t = u.getComponent(e, n)));
          let a = n.indexOf(t);
          if (i < 0.5 || a < 0) continue;
          f.fromBufferAttribute(l, e);
          let s = f.distanceTo(r);
          s > o[a].d && (o[a] = { d: s, p: f.clone() });
        }
        o.some((e) => !e.p) ||
          this.shadowWings.push({
            wing: t,
            tips: o.map((e, t) => ({ bone: c[n[t]], p: e.p.sub(a(c[n[t]])) })),
          });
      }
      ((this.animator = new oG(r, e.animations)),
        (this.feet = new EK(r, this.mesh)),
        (this.goggles = n ? new eW(r, this.skinnedMesh, this.j.head, n) : null),
        (this.up = new N(0, 1, 0)),
        (this.upVel = new N()),
        (this.wingY = [0, 0]),
        (this.wingLo = 1 / 0),
        (this.moving = !1),
        (this.u = 0),
        (this.wadeF = 1),
        (this.deep = !0),
        (this.steam = 0),
        (this.bursts = new tJ()),
        (this.wingAmt = 0),
        (this.shakeW = 0),
        (this.shallow = !1),
        (this.vel = new on()),
        (this.drift = new on()),
        (this.driftAdd = new on()),
        (this.driftDone = new on()),
        (this.hvOut = new on()),
        (this._water = { eta: 0, depth: 0, b: 0 }),
        (this._wv = { x: 0, z: 0 }),
        (this.landed = !1),
        (this.flight = null),
        (this.slipping = !1),
        (this.spaceHeld = !1),
        (this.quackHeld = !1),
        (this.voices = []),
        (this.wingL = 0),
        (this.wingR = 0),
        (this.idleT = 0),
        (this.idleNext = 6 + Math.random() * 6),
        (this.variant = null),
        (this.prevEta = null),
        (this.startle = 0),
        (this.startleCool = 0),
        (this.lookAt = new N()),
        (this.lookW = 0));
    }
    reseed() {
      ((this.idleT = 0), (this.variant = null), (this.idleNext = 6 + Math.random() * 6), this.bursts.reset());
    }
    idleState(e) {
      let t = this.animator;
      if (((this.idleT += e), this.variant)) {
        if (this.idleT < this.variant.until) return this.variant.name;
        ((this.variant = null), (this.idleT = 0), (this.idleNext = 6 + Math.random() * 8));
      }
      if (this.idleT > this.idleNext) {
        let e = HK.filter((e) => t.has(e) && e !== t.rest);
        if (e.length) {
          let n = e[Math.floor(Math.random() * e.length)];
          return ((this.variant = { name: n, until: this.idleT + t.duration(n) - BW }), n);
        }
      }
      return (Math.random() < e / 15 && this.voice(`Quack`), t.rest ?? `Idle`);
    }
    voice(e, t = !1) {
      (this.animator.call(e),
        this.voices.push({ name: e, user: t, openings: this.animator.beakOpenings[e] ?? [0] }));
    }
    get scale() {
      return $.duckScale;
    }
    get centerHeight() {
      return 0.45 * this.scale;
    }
    reset(e) {
      ((e.swimming = !1),
        (this.flight = null),
        (this.slipping = !1),
        (this.variant = null),
        (this.landed = !1),
        (this.moving = !1),
        (this.u = 0),
        (this.wadeF = 1),
        (this.deep = !0),
        (this.shallow = !1),
        (this.steam = 0),
        this.bursts.reset(),
        (this.wingAmt = 0),
        this.vel.set(0, 0),
        this.drift.set(0, 0),
        this.driftAdd.set(0, 0),
        this.driftDone.set(0, 0),
        this.hvOut.set(0, 0),
        (this.wet = 0),
        (this.dryT = 0),
        (this.shakeT = -1),
        (this.walkedOut = !1),
        (this.wetGround = 0),
        (this.wingLo = 1 / 0),
        this.animator.reset(),
        this.feet.reset());
    }
    update(e, t, n, r, i) {
      let a = this.scale,
        o = e.position,
        s = e.keys,
        c = this.animator,
        l = $.duckDrift,
        u = $.timeScale,
        d = l > 0 || this.drift.x !== 0 || this.drift.y !== 0,
        f = i(o.x, o.z, r, this._water, d ? this._wv : null);
      e.water = f;
      let p = YR(o.x, o.z),
        m = NR.seaLevel + f.eta,
        h = m - p,
        g = s.has(`ShiftLeft`) || s.has(`ShiftRight`),
        _ = s.has(`Space`),
        v = s.has(`KeyQ`);
      e.submersion > 0.3
        ? ((this.wet = 1), (this.dryT = 0), (this.walkedOut = !1), (this.wetGround = p))
        : this.wet > 0.5 &&
          this.walkedOut &&
          !e.swimming &&
          e.grounded &&
          e.submersion < 0.02 &&
          !this.flight &&
          ((this.dryT += t),
          this.dryT > 0.35 &&
            this.shakeT < 0 &&
            $.duckShake &&
            c.wingShare <= qK &&
            ((this.shakeT = 0),
            (this.wet = 0),
            c.startOverlay(`ShakeWings`, Kq),
            c.startOverlay(`ShakeBody`, Kq)));
      let y = 0;
      (this.shakeT >= 0 &&
        ((this.shakeT += t),
        this.shakeT > Gq || this.flight || e.swimming
          ? (this.shakeT = -1)
          : (y = UK(0, 0.14, this.shakeT) * (1 - UK(Gq * 0.62, Gq, this.shakeT)))),
        (e.shake = y * c.wingFree),
        (e.wingsWet = e.shake),
        (this.shakeW = y * 0.78),
        c.setOverlay(`ShakeWings`, this.shakeW),
        c.setOverlay(`ShakeBody`, y * 0.3));
      let b = t > 0 && this.prevEta !== null ? (f.eta - this.prevEta) / t : 0;
      ((this.prevEta = f.eta),
        (this.startleCool = Math.max(this.startleCool - t, 0)),
        (this.startle = Math.max(this.startle - t, 0)),
        $.duckStartle > 0 &&
          !this.flight &&
          this.startleCool === 0 &&
          h > 0.02 &&
          b > $.duckStartle &&
          (this.voice(`Squawk`), (this.startle = 0.5), (this.startleCool = 6)));
      let x = this.flight;
      !e.swimming && h > AK * a
        ? ((e.swimming = !0),
          x ||
            e.soundEvents.push({
              type: `splash`,
              x: o.x,
              y: m,
              z: o.z,
              strength: Math.min(0.3 + (0.25 * e.horizontalVelocity.length()) / a, 0.9),
            }))
        : e.swimming && h < jK * a && (e.swimming = !1);
      let S = c.oneshot.TakeOff,
        C = c.oneshot.Land;
      if (_ && !this.spaceHeld && !x && e.grounded && c.has(`TakeOff`)) {
        let t = n.lengthSq() > 0 ? new on(n.x, n.z) : new on(Math.sin(e.facing), Math.cos(e.facing)),
          r = c.gait,
          i = !e.swimming && c.state === `Gait` && c.gaitShare > 0.5 && r && sJ.has(r.family);
        ((this.flight = {
          phase: `takeoff`,
          t: i ? S.at : 0,
          dir: t.normalize(),
          touched: !1,
          g0: i ? 0 : c.gaitShare,
          run: i ? e.horizontalVelocity.length() : 0,
        }),
          i && c.setState(`TakeOff`, S.at, cJ),
          this.voice(`Squawk`));
      }
      ((this.spaceHeld = _), v && !this.quackHeld && this.voice(`Quack`, !0), (this.quackHeld = v));
      let w = e.swimming ? 1 : 1 - 0.5 * Math.min(Math.max(h / (AK * a), 0), 1),
        T = Oq.set(n.x, n.z),
        E,
        D,
        O = this.flight,
        k = 9.81 * $.duckFlyGravity;
      O && (O.phase === `air` || (O.phase === `land` && !O.touched))
        ? (T.lengthSq() === 0 && T.copy(O.dir),
          (E = O.speed),
          (D = 2.5),
          O.launch &&
            O.launch.t < nJ &&
            !O.run &&
            ((E = O.speed * Math.min(1, (O.launch.t + t) / nJ)), (D = 1 / Math.max(t, 1e-6))))
        : O && O.run && O.phase === `takeoff`
          ? ((E = 0), (D = 0))
          : O && O.phase === `takeoff` && O.g0 > 0.01 && c.gaitShare <= 0.5
            ? ((E = 0), (D = oJ))
            : O && O.handoff && O.touched && T.lengthSq() > 0
              ? ((E = Math.min((g ? VK() : $.speed) * w, e.horizontalVelocity.length())), (D = 5))
              : O
                ? ((E = 0), (D = O.phase === `takeoff` ? 8 : 5))
                : ((E = e.swimming ? $.swimSpeed * (g ? $.swimSprint : 1) : (g ? VK() : $.speed) * w),
                  (D = e.swimming ? 2.5 : e.grounded ? 10 : 3));
      let A = e.horizontalVelocity,
        j = O && (O.phase === `air` || (O.phase === `land` && !O.touched)),
        ee = n.lengthSq() < 1e-6,
        M = !j && e.grounded && !e.swimming ? aq(o.x, o.z, a, nq, this.slipping || ee).a : 0;
      ((this.slipping = M > 0),
        M > 0 && (D = Math.min(D, eq)),
        d &&
          ((A.x !== this.hvOut.x || A.y !== this.hvOut.y) && (this.drift.set(0, 0), this.driftAdd.set(0, 0)),
          A.sub(this.driftAdd)));
      let te = A.length();
      if (
        ((A.x += (T.x * E - A.x) * Math.min(D * t, 1)),
        (A.y += (T.y * E - A.y) * Math.min(D * t, 1)),
        (this.wadeF += ((O || e.swimming ? 1 : w) - this.wadeF) * Math.min(D * t, 1)),
        $.duckAccel > 0 && !O && e.grounded && !e.swimming)
      ) {
        let e = A.length(),
          n = te + $.duckAccel * a * t;
        e > n && A.multiplyScalar(n / e);
      }
      if (M > 0) {
        let e = A.x * nq.x + A.y * nq.z;
        (e > 0 && A.set(A.x - e * nq.x, A.y - e * nq.z), (A.x -= nq.x * M * t), (A.y -= nq.z * M * t));
      }
      let ne = 0,
        re = 0;
      if (d) {
        let n = t * u,
          r = l > 0 && e.swimming && !this.flight && this.deep,
          i = r ? UK($.duckFloat, $.duckFloat + IK, (NR.seaLevel - p) / a) : 0,
          o = 0,
          s = 0;
        if (i > 0) {
          ((o = l * i * this._wv.x), (s = l * i * this._wv.z));
          let e = Math.hypot(o, s);
          e > zK && ((o *= zK / e), (s *= zK / e));
        }
        let c = n > 0 ? 1 - Math.exp(-n / (i > 0 ? LK : RK)) : 0;
        ((this.drift.x += (o - this.drift.x) * c),
          (this.drift.y += (s - this.drift.y) * c),
          !r && Math.hypot(this.drift.x, this.drift.y) < 1e-4 && this.drift.set(0, 0),
          this.driftAdd.set(this.drift.x * u, this.drift.y * u),
          A.add(this.driftAdd),
          (ne = A.x),
          (re = A.y));
      }
      if ((oq(A, o.x, o.z, o.y, a, j), d && (A.x !== ne || A.y !== re))) {
        let e = ne - A.x,
          t = re - A.y,
          n = Math.hypot(e, t),
          r = Math.min(Math.max((this.driftAdd.x * e + this.driftAdd.y * t) / n, 0), n);
        ((this.driftAdd.x -= (e / n) * r),
          (this.driftAdd.y -= (t / n) * r),
          u > 0 && this.drift.set(this.driftAdd.x / u, this.driftAdd.y / u),
          A.x === 0 && A.y === 0 && (this.drift.set(0, 0), this.driftAdd.set(0, 0)));
      }
      let ie = o.x,
        ae = o.z;
      ((o.x += A.x * t), (o.z += A.y * t));
      let oe = o.x,
        se = o.z,
        ce = NR.L / 2 - OK * a - 0.05;
      ((o.x = Math.min(Math.max(o.x, -ce), ce)),
        (o.z = Math.min(Math.max(o.z, -ce), ce)),
        t > 0 ? this.vel.set((o.x - ie) / t, (o.z - ae) / t) : this.vel.copy(A),
        this.driftDone.copy(this.driftAdd),
        d && (o.x !== oe && (this.driftDone.x = 0), o.z !== se && (this.driftDone.y = 0)),
        e.driftStep.set(this.driftDone.x * t, this.driftDone.y * t));
      let le = YR(o.x, o.z),
        ue = NR.seaLevel + i(o.x, o.z, r).eta - $.duckFloat * a,
        de = e.swimming ? Math.max(ue, le) : le;
      if (O) {
        if (((O.t += t), O.phase === `takeoff` && O.t >= S.at)) {
          let r = nJ,
            i = $.duckFlyHeight * a,
            s = (k * r) / 2,
            c = s + Math.sqrt(s * s + 2 * k * i),
            l = c - k * r,
            u = r + fJ((l * r) / 2, l, k, iJ * a, !1);
          ((O.speed = ($.duckFlyDistance * a) / (u - r / 2)),
            (O.launch = { t: 0, V: c }),
            (e.velocity.y = 0),
            e.swimming && e.soundEvents.push({ type: `splash`, x: o.x, y: m, z: o.z, strength: 0.5 }));
          let f = new on(n.x, n.z);
          (f.lengthSq() > 0 && O.dir.copy(f.normalize()),
            O.run
              ? A.copy(O.dir).multiplyScalar(O.run)
              : A.copy(O.dir).multiplyScalar(O.speed * Math.min(1, t / r)),
            d && A.add(this.driftAdd),
            (e.grounded = !1),
            (O.phase = `air`),
            (O.air = 0));
        }
        if (O.phase === `air` || (O.phase === `land` && !O.touched)) {
          O.air = (O.air ?? 0) + t;
          let n = e.velocity.y,
            s = iJ * a,
            l = (e) => fJ(e, n, k, s, O.flare),
            u = l(o.y - de),
            d = de,
            f = e.swimming;
          for (let e = 0; e < 2; e++) {
            let e = o.x + A.x * Math.min(u, 3),
              t = o.z + A.y * Math.min(u, 3),
              n = YR(e, t),
              s = NR.seaLevel + i(e, t, r).eta;
            ((f = s - n > AK * a), (d = f ? Math.max(n, s - $.duckFloat * a) : n), (u = l(o.y - d)));
          }
          O.launch &&
            O.launch.t < nJ &&
            ((e.velocity.y += (O.launch.V * Math.min(t, nJ - O.launch.t)) / nJ), (O.launch.t += t));
          let p = o.y - d;
          if (
            (O.flare && p > Math.max(-e.velocity.y, s) * rJ && (O.flare = !1),
            e.velocity.y < 0 && !(O.launch && O.launch.t < nJ) && (O.flare || p <= (-e.velocity.y * rJ) / 2))
          ) {
            O.flare = !0;
            let n = e.velocity.y;
            e.velocity.y = Math.min(n + Math.max(0, (n * n - s * s) / (2 * Math.max(p, 1e-4))) * t, -s);
          } else e.velocity.y -= k * t;
          ((o.y += e.velocity.y * t),
            O.phase === `air` &&
              O.air > S.len - S.at &&
              (u <= C.at || O.air > 4) &&
              ((O.phase = `land`), c.setState(`Land`, Math.max(C.at - u, 0))),
            O.phase === `land` &&
              !O.handoff &&
              !f &&
              c.landTake !== null &&
              c.has(`Gait`) &&
              u <= c.landTake &&
              A.length() > aJ * a &&
              ((O.handoff = !0), c.setState(VW, u)),
            o.y <= de &&
              (e.grounded ||
                e.soundEvents.push({
                  type: `land`,
                  x: o.x,
                  y: o.y,
                  z: o.z,
                  water: e.swimming,
                  speed: -e.velocity.y,
                }),
              (o.y = de),
              (e.velocity.y = 0),
              (e.grounded = !0),
              O.phase === `land` &&
                !O.touched &&
                !O.handoff &&
                ((this.landed = !0),
                e.swimming || (A.set(0, 0), this.drift.set(0, 0), this.driftAdd.set(0, 0))),
              O.phase === `land` && (O.touched = !0)));
        }
        O.phase === `land` &&
          O.touched &&
          c.time(`Land`) >= c.duration(`Land`) - 0.08 &&
          (this.flight = null);
      }
      if (!O || O.phase === `takeoff` || O.touched) {
        if (!e.grounded) {
          ((e.velocity.y -= 9.81 * t), (o.y += e.velocity.y * t));
          let n =
              A.lengthSq() > 1e-6 ? A.clone().normalize() : new on(Math.sin(e.facing), Math.cos(e.facing)),
            r = de;
          for (let e of [0.5, 1, 1.5]) r = Math.min(r, YR(o.x + n.x * e * a, o.z + n.y * e * a));
          (!this.flight &&
            !e.swimming &&
            $.duckGlideHeight > 0 &&
            o.y - r > $.duckGlideHeight * a &&
            e.velocity.y < -0.3 &&
            ((this.flight = {
              phase: `air`,
              t: S.len,
              air: S.len - S.at,
              dir: n,
              speed: Math.max(A.length(), 1.2 * a),
              touched: !1,
            }),
            (e.velocity.y *= 0.5)),
            o.y <= de &&
              (e.velocity.y < -1.5 * a &&
                e.soundEvents.push({
                  type: `land`,
                  x: o.x,
                  y: o.y,
                  z: o.z,
                  water: e.swimming,
                  speed: -e.velocity.y,
                }),
              (o.y = de),
              (e.velocity.y = 0),
              (e.grounded = !0)));
        } else if (e.swimming && de === ue) {
          let n = o.y;
          ((o.y += (ue - o.y) * Math.min(14 * t, 1)), (e.velocity.y = t > 0 ? (o.y - n) / t : 0));
        } else o.y > de + 0.05 * a ? (e.grounded = !1) : ((o.y = de), (e.velocity.y = 0));
      }
      (o.y < le && (o.y = le), (e.submersion = Math.min(Math.max((m - o.y) / (DK * a), 0), 1)));
      let fe = e.relVelocity.copy(A);
      if ((d && fe.sub(this.driftAdd), this.hvOut.copy(A), fe.length() > 0.02 * a)) {
        let n = Math.atan2(fe.x, fe.y) - e.facing;
        ((n = Math.atan2(Math.sin(n), Math.cos(n))), (e.facing += n * Math.min((e.swimming ? 5 : 9) * t, 1)));
      }
      let pe = 0.25 * a,
        me = kq.set(0, 0, 0),
        he =
          this.flight &&
          !(this.flight.phase === `land` && this.flight.touched) &&
          this.flight.phase !== `takeoff`;
      if (he && this.flight.phase === `air`)
        me.set(Math.sin(lJ) * Math.sin(e.facing), Math.cos(lJ), Math.sin(lJ) * Math.cos(e.facing));
      else if (he) me.set(0, 1, 0);
      else if (e.swimming && !(this.shallow && $.duckFootIK && o.y <= le + 0.01 * a)) {
        let e = (i(o.x + pe, o.z, r).eta - i(o.x - pe, o.z, r).eta) / (2 * pe),
          t = (i(o.x, o.z + pe, r).eta - i(o.x, o.z - pe, r).eta) / (2 * pe);
        me.set(-e * $.duckTilt, 1, -t * $.duckTilt);
      } else {
        let e = (YR(o.x + pe, o.z) - YR(o.x - pe, o.z)) / (2 * pe),
          t = (YR(o.x, o.z + pe) - YR(o.x, o.z - pe)) / (2 * pe);
        me.set(-e * 0.35, 1, -t * 0.35);
      }
      (me.normalize(), pJ(this.up, this.upVel, me, e.swimming ? 5 : 9, Math.min(t, 1 / 30)));
      let ge = this.vel.length();
      if (
        (d &&
          (this.driftAdd.x !== 0 || this.driftAdd.y !== 0) &&
          (ge = Math.min(
            Math.hypot(this.vel.x - this.driftDone.x, this.vel.y - this.driftDone.y),
            fe.length(),
          )),
        this.slipping)
      ) {
        let e = Math.hypot(n.x, n.z);
        ge = e > 1e-6 ? Math.max(0, (this.vel.x * n.x + this.vel.y * n.z) / e) : 0;
      }
      this.u = ge / a;
      let _e = 0.05 * a,
        ve = 0.03 * a;
      ((this.moving = this.moving ? ge > ve : ge > _e),
        this.moving && e.submersion <= 0.3 && le > this.wetGround + qq * a && (this.walkedOut = !0));
      let ye = c.footY,
        be = Math.min(ye.Swim ?? 0, ye.SwimIdle ?? 0, ye.blend ?? 0);
      if (e.swimming && !this.flight && be < 0) {
        let t = Math.sin(e.facing) * NK * a,
          n = Math.cos(e.facing) * NK * a,
          r = Math.max(
            le,
            YR(o.x + t, o.z + n),
            YR(o.x - t, o.z - n),
            YR(o.x + (this.vel.x - this.driftDone.x) * PK, o.z + (this.vel.y - this.driftDone.y) * PK),
          ),
          i = NR.seaLevel - $.duckFloat * a;
        this.deep = be - (r - i) / a >= (this.deep ? 0 : FK);
      } else this.deep = !0;
      this.shallow = e.swimming && !this.flight && !this.deep;
      let xe,
        Se = this.flight;
      ((xe = Se
        ? Se.phase === `land`
          ? Se.handoff
            ? c.has(`Gait`)
              ? VW
              : `Walk`
            : `Land`
          : Se.phase === `takeoff` || Se.t < S.len
            ? `TakeOff`
            : e.velocity.y > 0.2 * a
              ? `Fly`
              : `Glide`
        : e.swimming && this.deep
          ? this.moving
            ? `Swim`
            : `SwimIdle`
          : e.swimming && !this.moving
            ? (c.rest ?? `Idle`)
            : this.moving
              ? c.has(`Gait`)
                ? VW
                : `Walk`
              : this.slipping
                ? (c.rest ?? `Idle`)
                : this.idleState(t)),
        ((xe !== c.rest && !HK.includes(xe)) || this.slipping) && ((this.idleT = 0), (this.variant = null)),
        xe !== `Land` && c.setState(xe));
      let Ce = c.swimRange ?? MK;
      c.setRate(`Swim`, Math.min(Math.max(this.u / (c.swimSpeed ?? $.swimStride), Ce[0]), Ce[1]));
      let we = 0,
        Te = 0;
      if (e.swimming && !this.flight) {
        let t = Math.acos(Math.min(this.up.y / this.up.length(), 1)) + 0.12 * this.upVel.length(),
          n = UK($.duckWingTilt * 0.5, $.duckWingTilt, t) * $.duckWingBalance,
          r = Math.max(
            -1,
            Math.min(1, (this.up.x * Math.cos(e.facing) - this.up.z * Math.sin(e.facing)) / 0.12),
          );
        ((we = n * (1 + 0.6 * r)), (Te = n * (1 - 0.6 * r)));
      }
      this.startle > 0 &&
        !this.flight &&
        c.wingShare <= qK &&
        ((we = Math.max(we, 0.85)), (Te = Math.max(Te, 0.85)));
      let Ee = 0;
      if (e.swimming && !this.flight && this.deep && g && this.moving && c.swimRange && c.swimSpeed) {
        let e = c.swimRange[1] * c.swimSpeed;
        Ee = Jq * UK(e, 1.25 * e, this.u);
      }
      {
        let n = c.gait,
          r = !this.flight && !e.swimming && c.state === `Gait` && n && c.gaitShare > 0.5 && eJ.has(n.family),
          i = $.duckWingSlope,
          s = e.horizontalVelocity.length(),
          l = !1;
        if (r && i > 0 && s > 0.3 * a) {
          let t = 0.4 * a,
            n = (e.horizontalVelocity.x / s) * t,
            r = (e.horizontalVelocity.y / s) * t;
          l =
            (Math.atan(Math.abs(YR(o.x + n, o.z + r) - YR(o.x - n, o.z - r)) / (2 * t)) * 180) / Math.PI >= i;
        }
        ((this.wingAmt = this.bursts.update(t, r || Ee > 0, l, $.duckWingShare / 100, $.duckWingMax)),
          (c.wingAmt = this.wingAmt),
          (Ee *= this.wingAmt));
      }
      (Ee > 0 && this.steam === 0 && c.startOverlay(`ShakeWings`, Yq),
        (this.steam += (Ee - this.steam) * Math.min(t * (Ee > this.steam ? 4 : 2), 1)),
        Ee === 0 && this.steam < 0.001 && (this.steam = 0),
        this.steam > 0 &&
          (c.setOverlay(`ShakeWings`, Math.max(this.shakeW, this.steam)),
          (e.wingsWet = Math.max(e.wingsWet, this.steam * Xq))),
        (this.wingL += (we - this.wingL) * Math.min(t * (we > this.wingL ? 6 : 1.5), 1)),
        (this.wingR += (Te - this.wingR) * Math.min(t * (Te > this.wingR ? 6 : 1.5), 1)),
        c.setOverlay(`WingsL`, Math.min(this.wingL, 1)),
        c.setOverlay(`WingsR`, Math.min(this.wingR, 1)));
      let De = !this.flight && !e.swimming && this.wadeF < 1 ? this.u / Math.max(this.wadeF, 0.5) : this.u,
        Oe = c.gait?.families;
      (this.shallow && !g && Oe && Oe.length > 1 && (De = Math.min(De, 0.98 * Oe[1].down)),
        c.update(t, this.u, De),
        BK(e, m, t),
        this.sync(e),
        this.footprints(e));
      {
        let n = this.flight,
          r = c.gait,
          i = !e.swimming || (this.shallow && o.y <= YR(o.x, o.z) + 0.01 * a);
        e.afloat = !i;
        let s = e.grounded && i && !(n && n.phase !== `takeoff` && !n.touched),
          l = c.state === `Gait` && r && r.capped && c.legShare > 0.5;
        this.feet.update(
          t,
          $.duckFootIK,
          s,
          !this.slipping && !l,
          a,
          c.lift * a,
          !this.moving && !this.slipping,
        );
        for (let t of e.footEvents) {
          let e = this.feet.shiftOf(t.side);
          e && ((t.x += e.x), (t.z += e.y));
        }
        if (this.feet.landings.length)
          for (let t of this.feet.landings)
            this.touch(e, dJ[t.side], !e.swimming && e.submersion < 0.25, -1, 0, !0);
      }
      (this.look(e, t), this.sounds(e), this.goggles?.update(t, e));
    }
    look(e, t) {
      let n = e.swimming && !this.flight && e.lookTarget && $.duckLook > 0;
      n &&
        (this.lookW < 0.01
          ? this.lookAt.copy(e.lookTarget)
          : this.lookAt.lerp(e.lookTarget, 1 - Math.exp(-t * 4)));
      let r = this.j.head,
        i = this.j.beak_end;
      (r.getWorldPosition(bq), i.getWorldPosition(xq));
      let a = xq.sub(bq).normalize(),
        o = Sq.copy(this.lookAt).sub(bq),
        s = Math.hypot(o.x, o.z),
        c = Math.abs(Math.atan2(a.x * o.z - a.z * o.x, a.x * o.x + a.z * o.z));
      o.normalize();
      let l = n && (c < (80 * Math.PI) / 180 || s < 0.8 * this.scale);
      if (((this.lookW += ((l ? $.duckLook : 0) - this.lookW) * (1 - Math.exp(-t * 2.5))), this.lookW < 0.01))
        return;
      let u = Math.acos(Math.min(Math.max(a.dot(o), -1), 1));
      Cq.identity().slerp(wq.setFromUnitVectors(a, o), u > 0 ? Math.min(1, (75 * Math.PI) / 180 / u) : 1);
      for (let [e, t] of [
        [this.j.neck_2, 0.4],
        [r, 0.6],
      ])
        (wq.identity().slerp(Cq, t * this.lookW),
          e.getWorldQuaternion(Tq),
          e.parent.getWorldQuaternion(Eq),
          e.quaternion.copy(Eq.invert().multiply(wq.multiply(Tq))),
          e.updateMatrixWorld(!0));
    }
    sync(e) {
      let t = this.scale,
        n = e.position,
        r = this.mesh;
      (r.position.copy(n), (r.position.y += this.animator.lift * t), r.scale.setScalar(t));
      let i = Aq.setFromAxisAngle(lq, e.facing + Math.PI),
        a = jq.setFromUnitVectors(lq, Mq.copy(this.up).normalize());
      (r.quaternion.copy(a).multiply(i), r.updateMatrixWorld(!0));
      let o = OK * t;
      ((e.radius = o), e.capsule.set(n.x, n.z, n.y + o, n.y + Math.max(kK * t - o, o)));
    }
    shadowShape(e) {
      let t = this.scale,
        n = Lq,
        r = 0,
        i = !0,
        a = (e, t) => {
          ((i &&= (n.copy(e), !1)), (r = Math.max(r, n.distanceTo(e) + t)));
        };
      for (let n = 0; n < this.shadowEll.length; n++) {
        let r = this.shadowEll[n],
          i = r.joint.matrixWorld,
          o = Nq.copy(r.c).applyMatrix4(i);
        e.duckEll[4 * n].value.set(o.x, o.y, o.z, 0);
        for (let a = 0; a < r.axes.length; a++) {
          let o = Iq.copy(r.axes[a]).transformDirection(i);
          e.duckEll[4 * n + a + 1].value.set(o.x, o.y, o.z, r.r[a] * t);
        }
        a(o, Math.max(r.r[0], r.r[1], r.r[2]) * t);
      }
      for (let n = 0; n < this.shadowCaps.length; n++) {
        let r = this.shadowCaps[n],
          i = Pq.copy(r.a).applyMatrix4(r.ja.matrixWorld),
          o = Fq.copy(r.b).applyMatrix4(r.jb.matrixWorld);
        (e.duckCaps[2 * n].value.set(i.x, i.y, i.z, r.r * t),
          e.duckCaps[2 * n + 1].value.set(o.x, o.y, o.z, 0),
          a(i, r.r * t),
          a(o, r.r * t));
      }
      for (let n = 0; n < this.shadowWings.length; n++) {
        let r = this.shadowWings[n],
          i = mq;
        i[0].setFromMatrixPosition(r.wing.matrixWorld);
        for (let e = 0; e < 3; e++) i[e + 1].copy(r.tips[e].p).applyMatrix4(r.tips[e].bone.matrixWorld);
        let o = +(_q.subVectors(i[1], i[0]).normalize().dot(vq.subVectors(i[3], i[0]).normalize()) < pq),
          s = (o ? dq : fq) * t,
          c = hq.set(0, 0, 0),
          l = gq.set(0, 0, 0);
        for (let e = 0; e < 4; e++) {
          let t = i[e],
            n = i[(e + 1) % 4];
          ((c.x += (t.y - n.y) * (t.z + n.z)),
            (c.y += (t.z - n.z) * (t.x + n.x)),
            (c.z += (t.x - n.x) * (t.y + n.y)),
            l.addScaledVector(t, 0.25));
        }
        let u = _q.subVectors(i[1], i[0]);
        (c.lengthSq() < 1e-12 && c.crossVectors(u, lq),
          c.lengthSq() < 1e-12 && c.set(1, 0, 0),
          c.normalize());
        for (let e = 0; e < 4; e++) i[e].addScaledVector(c, -yq.subVectors(i[e], l).dot(c));
        let d = u.subVectors(i[1], i[0]).length();
        u.divideScalar(Math.max(d, 1e-6));
        let f = vq.crossVectors(c, u),
          p = yq.subVectors(i[3], i[0]).dot(u),
          m = yq.dot(f),
          h = m < 0 ? -1 : 1;
        f.multiplyScalar(h);
        let g = yq.subVectors(i[2], i[0]).dot(u),
          _ = yq.dot(f);
        (e.duckWing[4 * n].value.set(i[0].x, i[0].y, i[0].z, d),
          e.duckWing[4 * n + 1].value.set(u.x, u.y, u.z, g),
          e.duckWing[4 * n + 2].value.set(f.x, f.y, f.z, _),
          e.duckWing[4 * n + 3].value.set(p, m * h, s, o));
        for (let e = 0; e < 4; e++) a(i[e], s);
      }
      e.duckBound.value.set(n.x, n.y, n.z, r);
    }
    footprints(e) {
      let t = !e.swimming && e.submersion < 0.25,
        n = this.animator;
      if (!this.slipping)
        for (let r = 0; r < n.eventCount; r++) {
          let i = n.events[r];
          i.type === `down`
            ? this.touch(e, dJ[i.side], t, i.lag, i.run, !0)
            : i.type === `up` && this.lift(e, dJ[i.side], i.run);
        }
      if (this.landed) {
        for (let n of uJ) this.touch(e, n, t, -1, 0, !1);
        this.landed = !1;
      }
    }
    touch(e, { side: t, toeJ: n, footJ: r, endJ: i }, a, o, s, c) {
      let l = this.scale,
        u = this.j[n].getWorldPosition(Rq);
      if (!(u.y - YR(u.x, u.z) >= WK * l)) {
        if (a) {
          let n,
            a,
            s = 0,
            c = 0;
          o >= 0 && this.animator.touchdownFoot(t, Bq, Vq)
            ? ((n = this.model.localToWorld(Bq)),
              (a = this.model.localToWorld(Vq)),
              (s = this.vel.x * o),
              (c = this.vel.y * o))
            : ((n = this.j[r].getWorldPosition(Bq)), (a = this.j[i].getWorldPosition(Vq)));
          let u = a.x - n.x,
            d = a.z - n.z,
            f = Math.hypot(u, d);
          f > 1e-4 &&
            e.footEvents.push({
              x: n.x - s,
              z: n.z - c,
              dx: u / f,
              dz: d / f,
              size: 0.2 * l,
              side: t,
              lag: o,
            });
        }
        c &&
          (!e.swimming || this.shallow) &&
          e.soundEvents.push({ type: `step`, x: u.x, y: u.y, z: u.z, run: s });
      }
    }
    lift(e, { toeJ: t }, n) {
      let r = this.scale,
        i = this.j[t].getWorldPosition(Rq);
      if (i.y - YR(i.x, i.z) >= WK * r || (e.swimming && !this.shallow)) return;
      let a = e.relVelocity,
        o = a.length(),
        s = o > 0.05 ? a.x / o : Math.sin(e.facing),
        c = o > 0.05 ? a.y / o : Math.cos(e.facing);
      e.soundEvents.push({ type: `lift`, x: i.x, y: i.y, z: i.z, run: n, dx: s, dz: c });
    }
    sounds(e) {
      let t = this.mesh,
        n = this.animator,
        r = e.position;
      for (let t = 0; t < n.eventCount; t++) {
        let i = n.events[t];
        if (i.type === `paddle` && e.swimming && !this.flight) {
          let t = this.j[dJ[i.side].toeJ].getWorldPosition(Rq);
          e.soundEvents.push({ type: `paddle`, x: t.x, y: t.y, z: t.z, speed: this.u });
        } else
          i.type === `flap` &&
            n.wingAmt >= 0.25 &&
            e.soundEvents.push({
              type: `flap`,
              x: r.x,
              y: r.y + 0.5 * this.scale,
              z: r.z,
              strength: (Object.hasOwn(KK, i.kind) ? KK[i.kind] : GK) * n.wingAmt,
              beat: !0,
              kind: i.kind,
              wet: e.wingsWet > 0.05,
            });
      }
      let i = this.j.wing_f7_L,
        a = this.j.wing_f7_R;
      if (!i || !a) return;
      let o = (t.worldToLocal(i.getWorldPosition(zq)).y + t.worldToLocal(a.getWorldPosition(zq)).y) / 2,
        [s, c] = this.wingY;
      (s > o &&
        s >= c &&
        s - this.wingLo > 0.12 &&
        (n.wingShare <= 0.5 &&
          e.soundEvents.push({
            type: `flap`,
            x: r.x,
            y: r.y + 0.5 * this.scale,
            z: r.z,
            strength: Math.min((s - this.wingLo) / 0.5, 1),
            wet: e.wingsWet > 0.05,
          }),
        (this.wingLo = s)),
        (this.wingLo = Math.min(this.wingLo, o)),
        (this.wingY[1] = s),
        (this.wingY[0] = o));
    }
  },
  hJ = class {
    constructor(e, t, n, r) {
      ((this.swellCPU = n),
        (this.U = r),
        (this.body = new mJ(e, t.duckMaterial, t.goggles)),
        (this.mesh = new ir()),
        (this.mesh.name = `character`),
        this.mesh.add(this.body.mesh),
        (this.position = new N(0.5, 0, 2)),
        (this.position.y = YR(this.position.x, this.position.z)),
        (this.velocity = new N()),
        (this.horizontalVelocity = new on()),
        (this.relVelocity = new on()),
        (this.driftStep = new on()),
        (this.capsule = new En()),
        (this.radius = OK),
        (this.facing = 0),
        (this.grounded = !0),
        (this.swimming = !1),
        (this.afloat = !1),
        (this.submersion = 0),
        (this.wetLine = -100),
        (this.wetDepth = -100),
        (this.water = { eta: 0, depth: 0 }),
        (this.footEvents = []),
        (this.soundEvents = []),
        (this.shake = 0),
        (this.wingsWet = 0),
        (this.voiceEvents = []),
        (this.lookTarget = null),
        (this.keys = new Set()),
        (this.stick = { x: 0, y: 0, active: !1 }));
      let i = (e) => e.code;
      (window.addEventListener(`keydown`, (e) => {
        e.target instanceof HTMLInputElement ||
          (this.keys.add(i(e)), e.code === `Space` && e.preventDefault());
      }),
        window.addEventListener(`keyup`, (e) => this.keys.delete(i(e))),
        window.addEventListener(`blur`, () => this.keys.clear()),
        this.body.reset(this),
        this.body.sync(this),
        this.U && this.body.shadowShape(this.U, this));
    }
    reseed() {
      this.body.reseed();
    }
    get centerHeight() {
      return this.body.centerHeight;
    }
    get animator() {
      return this.body.animator;
    }
    get goggles() {
      return this.body.goggles;
    }
    gaitInfo() {
      let e = this.animator,
        t = $.duckScale,
        n = e.gait;
      return n && e.gaitShare > 0.5
        ? `${n.describe(t)}${Math.abs(t - 1) > 1e-6 ? ` · u ${n.u.toFixed(2)} m/s at scale 1` : ``}`
        : e.state === `Swim`
          ? `swim · ${(this.body.u * t).toFixed(2)} m/s · Swim ${e.actions.Swim.rate.toFixed(2)}×${e.swimSpeed === null ? ` (swimStride fallback)` : ``}`
          : e.state === `Gait`
            ? `gait`
            : e.state.toLowerCase();
    }
    runInfo() {
      let e = this.animator.gait,
        t = $.duckScale,
        n = VK();
      if (!e) return `run (Shift): ${n.toFixed(2)} m/s (no gait extras)`;
      let r = e.families,
        i = (e) => {
          let t = 0;
          for (; t < r.length - 1 && e > r[t].hi;) t++;
          return r[t].name;
        },
        a = r
          .map((e, n) =>
            n === 0 ? `${e.name} <${(e.up * t).toFixed(2)}` : `${e.name} >${(r[n - 1].up * t).toFixed(2)}`,
          )
          .join(`, `),
        o = r[r.length - 1].v * 2 * t,
        s =
          Math.abs(t - 1) > 1e-6
            ? ` (scale ${t}: ladder × ${t}; W ${$.speed.toFixed(2)} m/s → ${i($.speed / t)})`
            : ``,
        c = n > o ? ` · capped above ${o.toFixed(2)} m/s: feet slide` : ``;
      return `run (Shift): ${n.toFixed(2)} m/s → ${i(n / t)} · ${a} m/s${s}${c}`;
    }
    update(e, t, n) {
      (!Number.isFinite(e) || e < 0) && (e = 0);
      let r = this.keys,
        i = this.stick,
        a = i.active
          ? -i.y
          : (r.has(`KeyW`) || r.has(`ArrowUp`) ? 1 : 0) - (r.has(`KeyS`) || r.has(`ArrowDown`) ? 1 : 0),
        o = i.active
          ? i.x
          : (r.has(`KeyD`) || r.has(`ArrowRight`) ? 1 : 0) - (r.has(`KeyA`) || r.has(`ArrowLeft`) ? 1 : 0),
        s = Hq;
      (t.getWorldDirection(s), (s.y = 0), s.normalize());
      let c = Uq.set(-s.z, 0, s.x),
        l = Wq.set(0, 0, 0).addScaledVector(s, a).addScaledVector(c, o);
      ((i.active ? l.lengthSq() > 1 : l.lengthSq() > 0) && l.normalize(),
        (this.footEvents.length = 0),
        (this.soundEvents.length = 0),
        (this.body.voices.length = 0),
        this.body.update(this, e, l, n, this.swellCPU),
        (this.voiceEvents = this.body.voices),
        this.U && this.body.shadowShape(this.U, this));
    }
  },
  gJ = {
    N: 256,
    g: 9.81,
    dry: 1e-4,
    epsU: 0.015,
    spongeNorth: 20,
    spongeSide: 10,
    spongeRate: 2.2,
    brkSpan: 0.23,
    brkTau: 0.7,
    maxDepth: 6.5,
    dtMax: 0.01,
    maxSubsteps: 4,
  },
  _J = [
    [1, 0, 0.62, 0],
    [0.86, -7.5, 0.48, 1.7],
    [1.17, 6.5, 0.45, 3.9],
    [0.72, -14, 0.3, 5.1],
  ],
  vJ = 0.34;
function yJ({ sedimentEncoding: e, ...t }) {
  let n = JSON.stringify(t),
    r = 2166136261;
  for (let e = 0; e < n.length; e++) r = Math.imul(r ^ n.charCodeAt(e), 16777619);
  return {
    terrain: (r >>> 0).toString(16).padStart(8, `0`),
    smoothing: NR.terraSmoothPasses,
    size: NR.L,
    waveHeight: $.waveHeight,
    direction: $.direction,
    period: $.period,
    cf: $.oceanCf,
    breakThreshold: $.oceanBreakThresh,
    waves: _J,
    scale: vJ,
    solver: gJ,
  };
}
function bJ(e, t, n, r, i, a) {
  let o = U(gJ.g),
    s = n.max(0.25),
    c = pR(o.mul(s)),
    l = r.mul(vJ),
    u = U(0),
    d = U(0),
    f = U(0);
  for (let n = 0; n < _J.length; n++) {
    let [r, o, p, m] = _J[n],
      h = U((2 * Math.PI) / r).div(a),
      g = h.div(c),
      _ = i.add((o * Math.PI) / 180),
      v = X(fR(_), vL(_)),
      y = g.mul(CL(e, v)).sub(h.mul(t)).add(m),
      b = l.mul(p).mul(vL(y).add(vL(y.mul(2)).mul(0.14))),
      x = b.mul(c.div(s));
    ((u = u.add(b)), (d = d.add(x.mul(v.x))), (f = f.add(x.mul(v.y))));
  }
  return { eta: u, vel: X(d, f) };
}
var xJ = 0.4,
  SJ = 0.05,
  CJ = 0.8,
  wJ = 0.05,
  TJ = 0.38,
  EJ = 0.7,
  DJ = 0.4,
  OJ = 0.25,
  kJ = 0.15,
  AJ = 0.25,
  jJ = 0.8,
  MJ = 0.85,
  NJ = 0.15,
  PJ = 0.06,
  FJ = 0.3,
  IJ = 1.2,
  LJ = 0.3,
  RJ = (e, t, n) => U(1).sub(q(e, t, n)),
  zJ = (e, t, n, r) => DL(lH(e, n, r).add(t.noiseShiftSim));
if (LR.N !== IR.N) throw Error(`schiuma e composite devono condividere la griglia`);
var BJ = 0.06,
  VJ = 0.01,
  HJ = -0.5,
  UJ = 1.5,
  WJ = 0.12,
  GJ = 0.55,
  KJ = 6;
function qJ(e, t, n, r, i, a, o) {
  let { U: s, T: c, tex: l } = t,
    u = yR(a.texture),
    d = FR.N,
    f = IL(d),
    p = (e) => TR(e.add(f).mod(f)),
    m = (e) => n.decodeDepth(c.bakeInfo.sample(n.worldToUV(e)).level(0).x),
    h = (e) => W(eL(e.x), eL(e.y)).greaterThan(NR.L / 2),
    _ = (e, t) => {
      let n = e.sub(t.xy),
        r = s.capDir,
        i = X(r.y.negate(), r.x),
        a = CL(n, r),
        o = CL(n, i),
        c = s.capR.mul(1.45),
        l = s.capR.mul(0.9);
      return a.div(c).pow(2).add(o.div(l).pow(2));
    },
    v = (e, t, n, r) => {
      let i = _(e, t),
        a = s.capR.mul(pR(W(U(1).sub(i), 0))),
        o = W(t.z.sub(a), r),
        c = HL(t.w.add(a), n);
      return K(i.lessThan(1), W(c.sub(o), 0), U(0));
    },
    y = (e, t, n) => v(e, s.capNow, t, n).greaterThan(0.02),
    b = (e, t) => {
      let n = e.sub(t.xy),
        r = W(zL(n), 1e-4),
        i = r.sub(s.capR).div(xJ),
        a = sR(i).mul(s.capR);
      return {
        xin: t.xy.add(n.div(r).mul(a)),
        jac: K(i.greaterThan(0).and(i.lessThan(1)), a.mul(s.capR).div(r.mul(xJ)), U(0)),
      };
    },
    x = (e) => {
      let t = RL(s.simOrigin),
        n = RL(s.simOriginPrev),
        r = e.sub(t).mod(f).add(f).mod(f),
        i = t.add(r),
        a = U(HL(HL(r.x, f.sub(1).sub(r.x)), HL(r.y, f.sub(1).sub(r.y))));
      return {
        g: i,
        sponge: G(0.9, 1, q(0, FR.sponge, a)),
        entered: tL(i.greaterThanEqual(n))
          .and(tL(i.lessThan(n.add(f))))
          .not(),
      };
    },
    S = yR(l.simA),
    C = yR(l.simB),
    w = (e, t, n, r, i, a, o, s, c, l) => {
      let u = X(t.y, t.z.add(n.z).add(a.z).add(o.z).mul(0.25)).add(c),
        f = X(t.y.add(r.y).add(i.y).add(s.y).mul(0.25), t.z).add(c);
      return {
        velU: u,
        velV: f,
        uAt: X(e).add(X(1, 0.5)).sub(u.mul(l)).sub(X(0.5, 0)).div(d),
        vAt: X(e).add(X(0.5, 1)).sub(f.mul(l)).sub(X(0, 0.5)).div(d),
      };
    },
    T = yR(l.swellCacheTex),
    E = gR(l.simA).toWriteOnly(),
    D = gR(l.simB).toWriteOnly(),
    O = ZI(() => {
      let e = RL(jL.xy),
        { g: t, sponge: n, entered: r } = x(e),
        i = s.simCell,
        a = s.simDt,
        o = (t, n) => S.load(p(e.add(RL(t, n)))),
        c = o(0, 0),
        l = o(1, 0),
        u = o(-1, 0),
        d = o(0, 1),
        f = o(0, -1),
        g = o(1, -1),
        _ = o(-1, 1),
        v = o(-1, -1),
        b = X(t).add(0.5).mul(i),
        C = b.add(X(i, 0)),
        E = b.add(X(0, i)),
        O = T.sample(b.div(s.L).add(0.5)).level(0),
        k = { eta: O.x, d: O.w },
        A = O.yz,
        j = k.d,
        ee = m(C),
        M = m(E),
        te = k.eta.add(c.x),
        ne = k.eta.add(l.x),
        re = k.eta.add(d.x),
        ie = j.add(te).lessThan(0.01),
        ae = ee.add(ne).lessThan(0.01),
        oe = M.add(re).lessThan(0.01),
        se = a.div(i),
        { uAt: ce, vAt: le } = w(e, c, l, u, d, f, g, _, A, se),
        ue = S.sample(ce).level(0).y,
        de = S.sample(le).level(0).z,
        fe = s.gEff.mul(se),
        pe = ue.sub(fe.mul(l.x.sub(c.x))).toVar(),
        me = de.sub(fe.mul(d.x.sub(c.x))).toVar(),
        he = (e) => eL(e.w),
        ge = X(he(l).add(he(g)).sub(he(u)).sub(he(v)).mul(0.25), he(c).sub(he(f))),
        _e = ge.div(zL(ge).add(1e-4));
      pe.addAssign(a.mul(s.vorticity).mul(i).mul(_e.y).mul(c.w.add(f.w).mul(0.5)));
      let ve = X(he(c).sub(he(u)), he(d).add(he(_)).sub(he(f)).sub(he(v)).mul(0.25)),
        ye = ve.div(zL(ve).add(1e-4));
      me.subAssign(a.mul(s.vorticity).mul(i).mul(ye.x).mul(c.w.add(u.w).mul(0.5)));
      let be = b.add(X(i.mul(0.5), 0)),
        xe = b.add(X(0, i.mul(0.5))),
        Se = s.capNow.z.sub(s.capR).lessThan(te).and(s.capNow.w.add(s.capR).greaterThan(j.negate())),
        Ce = s.capVel,
        we = zL(Ce),
        Te = Ce.div(W(we, 0.001)),
        Ee = s.capDir,
        De = X(Ee.y.negate(), Ee.x),
        Oe = s.capPaddle.x.sin(),
        ke = W(Oe, 0).mul(s.capPaddle.y),
        Ae = W(Oe.negate(), 0).mul(s.capPaddle.y),
        je = s.capNow.xy.sub(Ee.mul(s.capR.mul(0.72))).add(De.mul(s.capR.mul(0.52))),