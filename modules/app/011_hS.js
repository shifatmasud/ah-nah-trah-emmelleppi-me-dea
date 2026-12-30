// bytes 440603-442871 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function hS(e) {
  let t = [],
    n = [],
    r = e,
    i = e - $x + 1 + eS;
  for (let e = 0; e < i; e++) {
    let e = 2 ** r;
    t.push(e);
    let i = 1 / (e - 2),
      a = -i,
      o = 1 + i,
      s = [a, a, o, a, o, o, a, a, o, o, a, o],
      c = new Float32Array(108),
      l = new Float32Array(108);
    for (let e = 0; e < 6; e++) {
      let t = ((e % 3) * 2) / 3 - 1,
        n = e > 2 ? 0 : -1,
        r = [t, n, 0, t + 2 / 3, n, 0, t + 2 / 3, n + 1, 0, t, n, 0, t + 2 / 3, n + 1, 0, t, n + 1, 0],
        i = fS[e];
      c.set(r, 18 * i);
      for (let e = 0; e < 6; e++) {
        let t = s[e * 2] * 2 - 1,
          n = s[e * 2 + 1] * 2 - 1;
        (i === 0
          ? uS.set(1, n, t)
          : i === 1
            ? uS.set(-t, 1, -n)
            : i === 2
              ? uS.set(-t, n, 1)
              : i === 3
                ? uS.set(-1, n, -t)
                : i === 4
                  ? uS.set(-t, -1, n)
                  : uS.set(t, n, -1),
          uS.toArray(l, (i * 6 + e) * 3));
      }
    }
    let u = new pi();
    (u.setAttribute(`position`, new Zr(c, 3)),
      u.setAttribute(`outputDirection`, new Zr(l, 3)),
      n.push(new Vi(u, null)),
      r > $x && r--);
  }
  return { lodMeshes: n, sizeLods: t };
}
function gS(e, t, n) {
  let r = new Dn(e, t, {
    magFilter: f,
    minFilter: f,
    generateMipmaps: !1,
    type: C,
    format: j,
    colorSpace: nt,
    depthBuffer: n,
  });
  return (
    (r.texture.mapping = 306),
    (r.texture.name = `PMREM.cubeUv`),
    (r.texture.isPMREMTexture = !0),
    (r.scissorTest = !0),
    r
  );
}
function _S(e) {
  let t = new Zy();
  return ((t.depthTest = !1), (t.depthWrite = !1), (t.blending = 0), (t.name = `PMREM_${e}`), t);
}
function vS(e, t, n) {
  let r = {
      envMap: Jm(),
      sigma: bd(0),
      mipInt: bd(0),
      CUBEUV_TEXEL_WIDTH: F(1 / t),
      CUBEUV_TEXEL_HEIGHT: F(1 / n),
      CUBEUV_MAX_MIP: F(e),
    },
    i = _S(`blur`);
  return ((i.fragmentNode = Jx({ ...r, outputDirection: pS, SAMPLES: I(tS) })), dS.set(i, r), i);
}
function yS(e, t, n) {
  let r = {
      envMap: Jm(),
      roughness: bd(0),
      mipInt: bd(0),
      CUBEUV_TEXEL_WIDTH: F(1 / t),
      CUBEUV_TEXEL_HEIGHT: F(1 / n),
      CUBEUV_MAX_MIP: F(e),
    },
    i = _S(`ggx`);
  return ((i.fragmentNode = Qx({ ...r, N_immutable: pS, GGX_SAMPLES: L(nS) })), dS.set(i, r), i);
}
function bS(e) {
  let t = _S(`cubemap`);
  return ((t.fragmentNode = Wg(e, pS)), t);
}
function xS(e) {
  let t = _S(`equirect`);
  return ((t.fragmentNode = Jm(e, ub(pS), 0)), t);
}
var SS = new WeakMap();
function CS(e) {
  let t = Math.log2(e) - 2,
    n = 1 / e;
  return { texelWidth: 1 / (3 * Math.max(2 ** t, 112)), texelHeight: n, maxMip: t };
}
function wS(e, t, n) {
  let r = TS(t),
    i = r.get(e);
  if ((i === void 0 ? -1 : i.pmremVersion) !== e.pmremVersion) {
    let t = e.image;
    if (e.isCubeTexture) {
      if (DS(t)) i = n.fromCubemap(e, i);
      else return null;
    } else if (OS(t)) i = n.fromEquirectangular(e, i);
    else return null;
    if (((i.pmremVersion = e.pmremVersion), r.has(e) === !1)) {
      let t = () => {
        e.removeEventListener(`dispose`, t);
        let n = r.get(e);
        n !== void 0 && (n.dispose(), r.delete(e));
      };
      e.addEventListener(`dispose`, t);
    }
    r.set(e, i);
  }
  return i.texture;
}
function TS(e) {
  let t = SS.get(e);
  return (t === void 0 && ((t = new WeakMap()), SS.set(e, t)), t);
}
