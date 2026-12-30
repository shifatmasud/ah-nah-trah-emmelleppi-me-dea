// bytes 1096416-1111538 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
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
