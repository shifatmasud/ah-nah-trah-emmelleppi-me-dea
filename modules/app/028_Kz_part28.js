// bytes 1044990-1054552 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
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
