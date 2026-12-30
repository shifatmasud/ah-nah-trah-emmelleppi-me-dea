// bytes 260355-269145 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
var Sc =
    `alphaMap.alphaTest.anisotropy.anisotropyMap.anisotropyRotation.aoMap.aoMapIntensity.attenuationColor.attenuationDistance.bumpMap.bumpScale.clearcoat.clearcoatMap.clearcoatNormalMap.clearcoatNormalScale.clearcoatRoughness.color.dashOffset.dashSize.dispersion.displacementBias.displacementMap.displacementScale.emissive.emissiveIntensity.emissiveMap.envMap.envMapIntensity.envMapRotation.gapSize.gradientMap.ior.iridescence.iridescenceIOR.iridescenceMap.iridescenceThickness.iridescenceThicknessMap.lightMap.lightMapIntensity.linewidth.map.matcap.metalness.metalnessMap.normalMap.normalScale.opacity.reflectivity.retroreflectivity.rotation.roughness.roughnessMap.scale.sheen.sheenColor.sheenColorMap.sheenRoughness.sheenRoughnessMap.shininess.size.specular.specularColor.specularColorMap.specularIntensity.specularIntensityMap.specularMap.steps.thickness.transmission.transmissionMap.wireframe`.split(
      `.`,
    ),
  Cc = new WeakMap(),
  wc = new WeakMap(),
  Tc = new WeakMap(),
  Ec = new WeakMap(),
  Dc = class {
    constructor(e) {
      ((this.renderObjects = new WeakMap()),
        (this.hasNode = this.containsNode(e)),
        (this.hasAnimation = e.object.isSkinnedMesh === !0),
        (this.refreshUniforms = Sc),
        (this.renderId = 0));
    }
    firstInitialization(e) {
      return this.renderObjects.has(e) === !1 && (this.getRenderObjectData(e), !0);
    }
    hasDynamicInstancing(e) {
      return (
        e.isInstancedMesh === !0 &&
        (e.instanceMatrix.usage === 35048 || (e.instanceColor !== null && e.instanceColor.usage === 35048))
      );
    }
    needsVelocity(e) {
      let t = e.getMRT();
      return t !== null && t.has(`velocity`);
    }
    getRenderObjectData(e) {
      let t = this.renderObjects.get(e);
      if (t === void 0) {
        let { geometry: n, object: r } = e;
        ((t = {
          geometryId: n.id,
          geometryVersion: this.getGeometryData(n)._version,
          materialVersion: this.getMaterialData(e.material)._version,
          worldMatrix: r.matrixWorld.clone(),
        }),
          r.center && (t.center = r.center.clone()),
          r.morphTargetInfluences && (t.morphTargetInfluences = r.morphTargetInfluences.slice()),
          r.isInstancedMesh === !0 &&
            ((t.instanceMatrixVersion = r.instanceMatrix.version),
            (t.instanceColorVersion = r.instanceColor === null ? null : r.instanceColor.version),
            (t.morphTextureVersion = r.morphTexture === null ? null : r.morphTexture.version)),
          r.isBatchedMesh === !0 &&
            ((t.matricesTextureVersion = r._matricesTexture.version),
            (t.colorsTextureVersion = r._colorsTexture === null ? null : r._colorsTexture.version),
            (t.indirectTextureVersion = r._indirectTexture.version)),
          e.bundle !== null && (t.version = e.bundle.version));
        let { width: i, height: a } = e.context;
        ((t.bufferWidth = i), (t.bufferHeight = a));
        let { environmentIntensity: o, environmentRotation: s } = e.scene;
        ((t.environmentIntensity = o),
          (t.environmentRotation = s.clone()),
          (t.lights = this.getLightsData(e.lightsNode.getBuiltinLights(), [])),
          this.renderObjects.set(e, t));
      }
      return t;
    }
    getAttributesData(e) {
      let t = {};
      for (let n in e) {
        let r = e[n];
        t[n] = {
          id: r.isInterleavedBufferAttribute ? r.data.uuid : r.id,
          version: r.isInterleavedBufferAttribute ? r.data.version : r.version,
        };
      }
      return t;
    }
    containsNode(e) {
      let t = e.material;
      for (let e in t) if (t[e] && t[e].isNode) return !0;
      return !!(
        e.context.modelViewMatrix ||
        e.context.modelNormalViewMatrix ||
        e.context.getAO ||
        e.context.getShadow
      );
    }
    getGeometryData(e) {
      let t = Tc.get(e);
      return (
        t === void 0 &&
          ((t = {
            _renderId: -1,
            _version: 0,
            attributes: this.getAttributesData(e.attributes),
            indexId: e.index ? e.index.id : null,
            indexVersion: e.index ? e.index.version : null,
            drawRange: { start: e.drawRange.start, count: e.drawRange.count },
          }),
          e.addEventListener(`dispose`, () => {
            t._version++;
          }),
          Tc.set(e, t)),
        t
      );
    }
    getTextureData(e) {
      let t = Ec.get(e);
      if (t === void 0) {
        t = { _version: 0 };
        let n = () => {
          t._version++;
        };
        (e.renderTarget === null
          ? e.addEventListener(`dispose`, n)
          : e.renderTarget.addEventListener(`dispose`, n),
          Ec.set(e, t));
      }
      return t;
    }
    getMaterialData(e) {
      let t = wc.get(e);
      if (t === void 0) {
        t = { _renderId: -1, _version: 0 };
        for (let n of this.refreshUniforms) {
          let r = e[n];
          r !== void 0 &&
            (r === null
              ? (t[n] = null)
              : typeof r == `object` && r.clone !== void 0
                ? r.isTexture === !0
                  ? (t[n] = { id: r.id, version: 0, cacheVersion: this.getTextureData(r)._version })
                  : (t[n] = r.clone())
                : (t[n] = r));
        }
        wc.set(e, t);
      }
      return t;
    }
    equals(e, t, n) {
      let { object: r, material: i, geometry: a } = e,
        o = this.getRenderObjectData(e);
      if (o.worldMatrix.equals(r.matrixWorld) !== !0) return (o.worldMatrix.copy(r.matrixWorld), !1);
      let s = this.getMaterialData(e.material);
      if (s._renderId !== n) {
        s._renderId = n;
        let e = !1;
        for (let t in s) {
          let n = s[t],
            r = i[t];
          if (t !== `_renderId` && t !== `_version`) {
            if (n === null || r == null)
              n !== (r === void 0 ? null : r) &&
                ((s[t] =
                  r == null
                    ? null
                    : r.isTexture === !0
                      ? { id: r.id, version: r.version, cacheVersion: this.getTextureData(r)._version }
                      : typeof r == `object` && r.clone !== void 0
                        ? r.clone()
                        : r),
                (e = !0));
            else if (n.equals !== void 0) n.equals(r) === !1 && (n.copy(r), (e = !0));
            else if (r.isTexture === !0) {
              let t = this.getTextureData(r);
              (n.id !== r.id || n.version !== r.version || n.cacheVersion !== t._version) &&
                ((n.id = r.id), (n.version = r.version), (n.cacheVersion = t._version), (e = !0));
            } else n !== r && ((s[t] = r), (e = !0));
          }
        }
        e === !0 && s._version++;
      }
      if (o.materialVersion !== s._version) return ((o.materialVersion = s._version), !1);
      let { width: c, height: l } = e.context;
      if (o.bufferWidth !== c || o.bufferHeight !== l) return ((o.bufferWidth = c), (o.bufferHeight = l), !1);
      if (o.geometryId !== a.id)
        return ((o.geometryId = a.id), (o.geometryVersion = this.getGeometryData(a)._version), !1);
      let u = this.getGeometryData(e.geometry);
      if (u._renderId !== n) {
        u._renderId = n;
        let e = !1,
          t = a.attributes,
          r = u.attributes,
          i = 0,
          o = 0;
        for (let e in t) i++;
        for (let n in r) {
          o++;
          let i = r[n],
            a = t[n];
          if (a === void 0) {
            (delete r[n], (e = !0));
            continue;
          }
          let s = a.isInterleavedBufferAttribute ? a.data.uuid : a.id,
            c = a.isInterleavedBufferAttribute ? a.data.version : a.version;
          (i.id !== s || i.version !== c) && ((i.id = s), (i.version = c), (e = !0));
        }
        o !== i && ((u.attributes = this.getAttributesData(t)), (e = !0));
        let s = a.index,
          c = s ? s.id : null,
          l = s ? s.version : null;
        ((u.indexId !== c || u.indexVersion !== l) && ((u.indexId = c), (u.indexVersion = l), (e = !0)),
          (u.drawRange.start !== a.drawRange.start || u.drawRange.count !== a.drawRange.count) &&
            ((u.drawRange.start = a.drawRange.start), (u.drawRange.count = a.drawRange.count), (e = !0)),
          e === !0 && u._version++);
      }
      if (o.geometryVersion !== u._version) return ((o.geometryVersion = u._version), !1);
      if (o.morphTargetInfluences) {
        let e = !1;
        for (let t = 0; t < o.morphTargetInfluences.length; t++)
          o.morphTargetInfluences[t] !== r.morphTargetInfluences[t] &&
            ((o.morphTargetInfluences[t] = r.morphTargetInfluences[t]), (e = !0));
        if (e) return !1;
      }
      if (r.isInstancedMesh === !0) {
        let e = r.instanceColor === null ? null : r.instanceColor.version,
          t = r.morphTexture === null ? null : r.morphTexture.version;
        if (
          o.instanceMatrixVersion !== r.instanceMatrix.version ||
          o.instanceColorVersion !== e ||
          o.morphTextureVersion !== t
        )
          return (
            (o.instanceMatrixVersion = r.instanceMatrix.version),
            (o.instanceColorVersion = e),
            (o.morphTextureVersion = t),
            !1
          );
      }
      if (r.isBatchedMesh === !0) {
        let e = r._colorsTexture === null ? null : r._colorsTexture.version;
        if (
          o.matricesTextureVersion !== r._matricesTexture.version ||
          o.colorsTextureVersion !== e ||
          o.indirectTextureVersion !== r._indirectTexture.version
        )
          return (
            (o.matricesTextureVersion = r._matricesTexture.version),
            (o.colorsTextureVersion = e),
            (o.indirectTextureVersion = r._indirectTexture.version),
            !1
          );
      }
      if (o.lights)
        for (let e = 0; e < t.length; e++) {
          let n = o.lights[e],
            r = t[e];
          if (
            n.map !== r.map ||
            n.cacheVersion !== r.cacheVersion ||
            n.shadowMapWidth !== r.shadowMapWidth ||
            n.shadowMapHeight !== r.shadowMapHeight
          )
            return (
              (n.map = r.map),
              (n.cacheVersion = r.cacheVersion),
              (n.shadowMapWidth = r.shadowMapWidth),
              (n.shadowMapHeight = r.shadowMapHeight),
              !1
            );
        }
      let d = e.scene;
      return d.environment !== null &&
        i.envMap === null &&
        (o.environmentIntensity !== d.environmentIntensity ||
          o.environmentRotation.equals(d.environmentRotation) === !1)
        ? ((o.environmentIntensity = d.environmentIntensity),
          o.environmentRotation.copy(d.environmentRotation),
          !1)
        : o.center && o.center.equals(r.center) === !1
          ? (o.center.copy(r.center), !1)
          : (e.bundle !== null && (o.version = e.bundle.version), !0);
    }
    getLightsData(e, t) {
      t.length = 0;
      for (let n of e) {
        let e = null;
        (n.isSpotLight === !0 &&
          n.map !== null &&
          (e = { map: n.map.version, cacheVersion: this.getTextureData(n.map)._version }),
          n.castShadow === !0 &&
            n.shadow !== void 0 &&
            (e === null && (e = {}),
            (e.shadowMapWidth = n.shadow.mapSize.width),
            (e.shadowMapHeight = n.shadow.mapSize.height)),
          e !== null && t.push(e));
      }
      return t;
    }
    getLights(e, t) {
      let n = Cc.get(e);
      return (
        n === void 0 && ((n = { renderId: -1, lightsData: [] }), Cc.set(e, n)),
        n.renderId === t
          ? n.lightsData
          : ((n.renderId = t), this.getLightsData(e.getBuiltinLights(), n.lightsData), n.lightsData)
      );
    }
    needsRefresh(e, t) {
      if (
        this.hasNode ||
        this.hasAnimation ||
        this.hasDynamicInstancing(e.object) ||
        this.firstInitialization(e) ||
        this.needsVelocity(t.renderer)
      )
        return vt.FULL;
      let { renderId: n } = t,
        r = vt.NONE;
      this.renderId !== n && ((this.renderId = n), (r = vt.SHARED));
      let i = e.object.static === !0,
        a =
          e.bundle !== null &&
          e.bundle.static === !0 &&
          this.getRenderObjectData(e).version === e.bundle.version;
      if (i || a) return r;
      let o = this.getLights(e.lightsNode, n);
      return (this.equals(e, o, n) === !1 && (r = vt.FULL), r);
    }
  },
  Oc = [/^StackTrace\.js$/, /^TSLCore\.js$/, /^.*Node\.js$/, /^three\.webgpu.*\.js$/];
function kc(e) {
  let t = /(?:at\s+(.+?)\s+\()?(?:(.+?)@)?([^@\s()]+):(\d+):(\d+)/;
  return e
    .split(
      `
`,
    )
    .map((e) => {
      let n = e.match(t);
      if (!n) return null;
      let r = n[1] || n[2] || ``,
        i = n[3].split(`?`)[0],
        a = parseInt(n[4], 10),
        o = parseInt(n[5], 10);
      return { fn: r, file: i.split(`/`).pop(), line: a, column: o };
    })
    .filter((e) => e && !Oc.some((t) => t.test(e.file)));
}
