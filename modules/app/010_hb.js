// bytes 405875-440603 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function hb(e) {
  return e != null && e.height > 0;
}
function gb(e) {
  let t = e.target;
  t.removeEventListener(`dispose`, gb);
  let n = pb.get(t);
  n !== void 0 && (pb.delete(t), n.dispose());
}
function _b(e, t) {
  t === 303 ? (e.mapping = 301) : t === 304 && (e.mapping = 302);
}
var vb = nu(mb).setParameterLength(1),
  yb = class extends gy {
    static get type() {
      return `BasicEnvironmentNode`;
    }
    constructor(e = null) {
      (super(), (this.envNode = e));
    }
    setup(e) {
      e.context.environment = vb(this.envNode);
    }
  },
  bb = class extends gy {
    static get type() {
      return `BasicLightMapNode`;
    }
    constructor(e = null) {
      (super(), (this.lightMapNode = e));
    }
    setup(e) {
      let t = F(1 / Math.PI);
      e.context.irradianceLightMap = this.lightMapNode.mul(t);
    }
  },
  xb = class {
    start(e) {
      (e.lightsNode.setupLights(e, e.lightsNode.getLightNodes(e)), this.indirect(e));
    }
    finish() {}
    direct() {}
    directRectArea() {}
    indirect() {}
    ambientOcclusion() {}
  },
  Sb = class extends xb {
    constructor() {
      super();
    }
    indirect({ context: e }) {
      let t = e.ambientOcclusion,
        n = e.reflectedLight,
        r = e.irradianceLightMap;
      (n.indirectDiffuse.assign(Su(0)),
        r ? n.indirectDiffuse.addAssign(r) : n.indirectDiffuse.addAssign(Su(1, 1, 1, 0)),
        n.indirectDiffuse.mulAssign(t),
        n.indirectDiffuse.mulAssign(Fu.rgb));
    }
    finish(e) {
      let { material: t, context: n } = e,
        r = n.outgoingLight,
        i = e.context.environment;
      if (i)
        switch (t.combine) {
          case 0:
            r.rgb.assign(lp(r.rgb, r.rgb.mul(i.rgb), U_.mul(W_)));
            break;
          case 1:
            r.rgb.assign(lp(r.rgb, i.rgb, U_.mul(W_)));
            break;
          case 2:
            r.rgb.addAssign(i.rgb.mul(U_.mul(W_)));
            break;
          default:
            Et(`BasicLightingModel: Unsupported .combine value:`, t.combine);
        }
    }
  },
  Cb = new ki(),
  wb = class extends Zy {
    static get type() {
      return `MeshBasicNodeMaterial`;
    }
    constructor(e) {
      (super(),
        (this.isMeshBasicNodeMaterial = !0),
        (this.lights = !0),
        this.setDefaultValues(Cb),
        this.setValues(e));
    }
    setupNormal() {
      return yg(wg);
    }
    setupEnvironment(e) {
      let t = super.setupEnvironment(e);
      return t ? new yb(t) : null;
    }
    setupLightMap(e) {
      let t = null;
      return (e.material.lightMap && (t = new bb(_v)), t);
    }
    setupOutgoingLight() {
      return Fu.rgb;
    }
    setupLightingModel() {
      return new Sb();
    }
  },
  Tb = P(({ f0: e, f90: t, dotVH: n }) => {
    let r = n.mul(-5.55473).sub(6.98316).mul(n).exp2();
    return e.mul(r.oneMinus()).add(t.mul(r));
  }),
  Eb = P((e) => e.diffuseColor.mul(1 / Math.PI)),
  Db = () => F(0.25),
  Ob = P(({ dotNH: e }) =>
    ed
      .mul(F(0.5))
      .add(1)
      .mul(F(1 / Math.PI))
      .mul(e.pow(ed)),
  ),
  kb = P(({ lightDirection: e }) => {
    let t = e.add(gg).normalize(),
      n = Eg.dot(t).clamp(),
      r = Tb({ f0: Zu, f90: 1, dotVH: gg.dot(t).clamp() }),
      i = Db(),
      a = Ob({ dotNH: n });
    return r.mul(i).mul(a);
  }),
  Ab = class extends Sb {
    constructor(e = !0) {
      (super(), (this.specular = e));
    }
    direct({ lightDirection: e, lightColor: t, reflectedLight: n }) {
      let r = Eg.dot(e).clamp().mul(t);
      (n.directDiffuse.addAssign(r.mul(Eb({ diffuseColor: Fu.rgb }))),
        this.specular === !0 && n.directSpecular.addAssign(r.mul(kb({ lightDirection: e })).mul(U_)));
    }
    indirect(e) {
      let { ambientOcclusion: t, irradiance: n, reflectedLight: r } = e.context;
      (r.indirectDiffuse.addAssign(n.mul(Eb({ diffuseColor: Fu }))), r.indirectDiffuse.mulAssign(t));
    }
  },
  jb = new Io(),
  Mb = class extends Zy {
    static get type() {
      return `MeshLambertNodeMaterial`;
    }
    constructor(e) {
      (super(),
        (this.isMeshLambertNodeMaterial = !0),
        (this.lights = !0),
        this.setDefaultValues(jb),
        this.setValues(e));
    }
    setupEnvironment(e) {
      let t = super.setupEnvironment(e);
      return t ? new yb(t) : null;
    }
    setupLightingModel() {
      return new Ab(!1);
    }
  },
  Nb = new No(),
  Pb = class extends Zy {
    static get type() {
      return `MeshPhongNodeMaterial`;
    }
    constructor(e) {
      (super(),
        (this.isMeshPhongNodeMaterial = !0),
        (this.lights = !0),
        (this.shininessNode = null),
        (this.specularNode = null),
        this.setDefaultValues(Nb),
        this.setValues(e));
    }
    setupEnvironment(e) {
      let t = super.setupEnvironment(e);
      return t ? new yb(t) : null;
    }
    setupLightingModel() {
      return new Ab();
    }
    setupVariants() {
      let e = (this.shininessNode ? F(this.shininessNode) : L_).max(1e-4);
      ed.assign(e);
      let t = this.specularNode || B_;
      Zu.assign(t);
    }
  },
  Fb = P((e) => {
    if (e.geometry.hasAttribute(`normal`) === !1) return F(0);
    let t = wg.dFdx().abs().max(wg.dFdy().abs());
    return t.x.max(t.y).max(t.z);
  }),
  Ib = P((e) => {
    let { roughness: t } = e,
      n = Fb(),
      r = t.max(0.0525);
    return ((r = r.add(n)), (r = r.min(1)), r);
  }),
  Lb = P(({ alpha: e, dotNL: t, dotNV: n }) => {
    let r = e.pow2(),
      i = t.mul(r.add(r.oneMinus().mul(n.pow2())).sqrt()),
      a = n.mul(r.add(r.oneMinus().mul(t.pow2())).sqrt());
    return jd(0.5, i.add(a).max($d));
  }).setLayout({
    name: `V_GGX_SmithCorrelated`,
    type: `float`,
    inputs: [
      { name: `alpha`, type: `float` },
      { name: `dotNL`, type: `float` },
      { name: `dotNV`, type: `float` },
    ],
  }),
  Rb = P(({ alphaT: e, alphaB: t, dotTV: n, dotBV: r, dotTL: i, dotBL: a, dotNV: o, dotNL: s }) => {
    let c = s.mul(R(e.mul(n), t.mul(r), o).length()),
      l = o.mul(R(e.mul(i), t.mul(a), s).length());
    return jd(0.5, c.add(l).max($d));
  }).setLayout({
    name: `V_GGX_SmithCorrelated_Anisotropic`,
    type: `float`,
    inputs: [
      { name: `alphaT`, type: `float`, qualifier: `in` },
      { name: `alphaB`, type: `float`, qualifier: `in` },
      { name: `dotTV`, type: `float`, qualifier: `in` },
      { name: `dotBV`, type: `float`, qualifier: `in` },
      { name: `dotTL`, type: `float`, qualifier: `in` },
      { name: `dotBL`, type: `float`, qualifier: `in` },
      { name: `dotNV`, type: `float`, qualifier: `in` },
      { name: `dotNL`, type: `float`, qualifier: `in` },
    ],
  }),
  zb = P(({ alpha: e, dotNH: t }) => {
    let n = e.pow2(),
      r = t.pow2().mul(n.oneMinus()).oneMinus();
    return n.div(r.pow2()).mul(1 / Math.PI);
  }).setLayout({
    name: `D_GGX`,
    type: `float`,
    inputs: [
      { name: `alpha`, type: `float` },
      { name: `dotNH`, type: `float` },
    ],
  }),
  Bb = F(1 / Math.PI),
  Vb = P(({ alphaT: e, alphaB: t, dotNH: n, dotTH: r, dotBH: i }) => {
    let a = e.mul(t),
      o = R(t.mul(r), e.mul(i), a.mul(n)),
      s = o.dot(o),
      c = a.div(s);
    return Bb.mul(a.mul(c.pow2()));
  }).setLayout({
    name: `D_GGX_Anisotropic`,
    type: `float`,
    inputs: [
      { name: `alphaT`, type: `float`, qualifier: `in` },
      { name: `alphaB`, type: `float`, qualifier: `in` },
      { name: `dotNH`, type: `float`, qualifier: `in` },
      { name: `dotTH`, type: `float`, qualifier: `in` },
      { name: `dotBH`, type: `float`, qualifier: `in` },
    ],
  }),
  Hb = P(
    ({
      lightDirection: e,
      f0: t,
      f90: n,
      roughness: r,
      f: i,
      normalView: a = Eg,
      viewDirection: o = gg,
      USE_IRIDESCENCE: s,
      USE_ANISOTROPY: c,
    }) => {
      let l = r.pow2(),
        u = e.add(o).normalize(),
        d = a.dot(e).clamp(),
        f = a.dot(o).clamp(),
        p = a.dot(u).clamp(),
        m = Tb({ f0: t, f90: n, dotVH: o.dot(u).clamp() }),
        h,
        g;
      if ((Yl(s) && (m = Wu.mix(m, i)), Yl(c))) {
        let t = Yu.dot(e),
          n = Yu.dot(o),
          r = Yu.dot(u),
          i = Xu.dot(e),
          a = Xu.dot(o),
          s = Xu.dot(u);
        ((h = Rb({ alphaT: qu, alphaB: l, dotTV: n, dotBV: a, dotTL: t, dotBL: i, dotNV: f, dotNL: d })),
          (g = Vb({ alphaT: qu, alphaB: l, dotNH: p, dotTH: r, dotBH: s })));
      } else ((h = Lb({ alpha: l, dotNL: d, dotNV: f })), (g = zb({ alpha: l, dotNH: p })));
      return m.mul(h).mul(g);
    },
  ),
  Ub = new Uint16Array([
    12469, 15057, 12620, 14925, 13266, 14620, 13807, 14376, 14323, 13990, 14545, 13625, 14713, 13328, 14840,
    12882, 14931, 12528, 14996, 12233, 15039, 11829, 15066, 11525, 15080, 11295, 15085, 10976, 15082, 10705,
    15073, 10495, 13880, 14564, 13898, 14542, 13977, 14430, 14158, 14124, 14393, 13732, 14556, 13410, 14702,
    12996, 14814, 12596, 14891, 12291, 14937, 11834, 14957, 11489, 14958, 11194, 14943, 10803, 14921, 10506,
    14893, 10278, 14858, 9960, 14484, 14039, 14487, 14025, 14499, 13941, 14524, 13740, 14574, 13468, 14654,
    13106, 14743, 12678, 14818, 12344, 14867, 11893, 14889, 11509, 14893, 11180, 14881, 10751, 14852, 10428,
    14812, 10128, 14765, 9754, 14712, 9466, 14764, 13480, 14764, 13475, 14766, 13440, 14766, 13347, 14769,
    13070, 14786, 12713, 14816, 12387, 14844, 11957, 14860, 11549, 14868, 11215, 14855, 10751, 14825, 10403,
    14782, 10044, 14729, 9651, 14666, 9352, 14599, 9029, 14967, 12835, 14966, 12831, 14963, 12804, 14954,
    12723, 14936, 12564, 14917, 12347, 14900, 11958, 14886, 11569, 14878, 11247, 14859, 10765, 14828, 10401,
    14784, 10011, 14727, 9600, 14660, 9289, 14586, 8893, 14508, 8533, 15111, 12234, 15110, 12234, 15104,
    12216, 15092, 12156, 15067, 12010, 15028, 11776, 14981, 11500, 14942, 11205, 14902, 10752, 14861, 10393,
    14812, 9991, 14752, 9570, 14682, 9252, 14603, 8808, 14519, 8445, 14431, 8145, 15209, 11449, 15208, 11451,
    15202, 11451, 15190, 11438, 15163, 11384, 15117, 11274, 15055, 10979, 14994, 10648, 14932, 10343, 14871,
    9936, 14803, 9532, 14729, 9218, 14645, 8742, 14556, 8381, 14461, 8020, 14365, 7603, 15273, 10603, 15272,
    10607, 15267, 10619, 15256, 10631, 15231, 10614, 15182, 10535, 15118, 10389, 15042, 10167, 14963, 9787,
    14883, 9447, 14800, 9115, 14710, 8665, 14615, 8318, 14514, 7911, 14411, 7507, 14279, 7198, 15314, 9675,
    15313, 9683, 15309, 9712, 15298, 9759, 15277, 9797, 15229, 9773, 15166, 9668, 15084, 9487, 14995, 9274,
    14898, 8910, 14800, 8539, 14697, 8234, 14590, 7790, 14479, 7409, 14367, 7067, 14178, 6621, 15337, 8619,
    15337, 8631, 15333, 8677, 15325, 8769, 15305, 8871, 15264, 8940, 15202, 8909, 15119, 8775, 15022, 8565,
    14916, 8328, 14804, 8009, 14688, 7614, 14569, 7287, 14448, 6888, 14321, 6483, 14088, 6171, 15350, 7402,
    15350, 7419, 15347, 7480, 15340, 7613, 15322, 7804, 15287, 7973, 15229, 8057, 15148, 8012, 15046, 7846,
    14933, 7611, 14810, 7357, 14682, 7069, 14552, 6656, 14421, 6316, 14251, 5948, 14007, 5528, 15356, 5942,
    15356, 5977, 15353, 6119, 15348, 6294, 15332, 6551, 15302, 6824, 15249, 7044, 15171, 7122, 15070, 7050,
    14949, 6861, 14818, 6611, 14679, 6349, 14538, 6067, 14398, 5651, 14189, 5311, 13935, 4958, 15359, 4123,
    15359, 4153, 15356, 4296, 15353, 4646, 15338, 5160, 15311, 5508, 15263, 5829, 15188, 6042, 15088, 6094,
    14966, 6001, 14826, 5796, 14678, 5543, 14527, 5287, 14377, 4985, 14133, 4586, 13869, 4257, 15360, 1563,
    15360, 1642, 15358, 2076, 15354, 2636, 15341, 3350, 15317, 4019, 15273, 4429, 15203, 4732, 15105, 4911,
    14981, 4932, 14836, 4818, 14679, 4621, 14517, 4386, 14359, 4156, 14083, 3795, 13808, 3437, 15360, 122,
    15360, 137, 15358, 285, 15355, 636, 15344, 1274, 15322, 2177, 15281, 2765, 15215, 3223, 15120, 3451,
    14995, 3569, 14846, 3567, 14681, 3466, 14511, 3305, 14344, 3121, 14037, 2800, 13753, 2467, 15360, 0,
    15360, 1, 15359, 21, 15355, 89, 15346, 253, 15325, 479, 15287, 796, 15225, 1148, 15133, 1492, 15008, 1749,
    14856, 1882, 14685, 1886, 14506, 1783, 14324, 1608, 13996, 1398, 13702, 1183,
  ]),
  Wb = null,
  Gb = P(({ roughness: e, dotNV: t }) => {
    Wb === null &&
      ((Wb = new ta(Ub, 16, 16, re, C)),
      (Wb.name = `DFG_LUT`),
      (Wb.minFilter = f),
      (Wb.magFilter = f),
      (Wb.wrapS = s),
      (Wb.wrapT = s),
      (Wb.generateMipmaps = !1),
      (Wb.needsUpdate = !0));
    let n = hu(e, t);
    return Jm(Wb, n).rg;
  }),
  Kb = P((e) => {
    let { dotNV: t, specularColor: n, specularF90: r, roughness: i } = e,
      a = Gb({ dotNV: t, roughness: i });
    return n.mul(a.x).add(r.mul(a.y));
  }),
  qb = P(({ f: e, f90: t, dotVH: n }) => {
    let r = n.oneMinus().saturate(),
      i = r.mul(r),
      a = r.mul(i, i).clamp(0, 0.9999);
    return e.sub(R(t).mul(a)).div(a.oneMinus());
  }).setLayout({
    name: `Schlick_to_F0`,
    type: `vec3`,
    inputs: [
      { name: `f`, type: `vec3` },
      { name: `f90`, type: `float` },
      { name: `dotVH`, type: `float` },
    ],
  }),
  Jb = P(({ roughness: e, dotNH: t }) => {
    let n = e.pow2(),
      r = F(1).div(n),
      i = t.pow2().oneMinus().max(0.0078125);
    return F(2)
      .add(r)
      .mul(i.pow(r.mul(0.5)))
      .div(2 * Math.PI);
  }).setLayout({
    name: `D_Charlie`,
    type: `float`,
    inputs: [
      { name: `roughness`, type: `float` },
      { name: `dotNH`, type: `float` },
    ],
  }),
  Yb = P(({ dotNV: e, dotNL: t }) =>
    F(1)
      .div(F(4).mul(t.add(e).sub(t.mul(e))))
      .clamp(),
  ).setLayout({
    name: `V_Neubelt`,
    type: `float`,
    inputs: [
      { name: `dotNV`, type: `float` },
      { name: `dotNL`, type: `float` },
    ],
  }),
  Xb = P(({ lightDirection: e }) => {
    let t = e.add(gg).normalize(),
      n = Eg.dot(e).clamp(),
      r = Eg.dot(gg).clamp(),
      i = Jb({ roughness: Uu, dotNH: Eg.dot(t).clamp() }),
      a = Yb({ dotNV: r, dotNL: n });
    return Hu.mul(i).mul(a);
  }),
  Zb = P(({ N: e, V: t, roughness: n }) => {
    let r = hu(n, e.dot(t).saturate().oneMinus().sqrt());
    return (r.assign(r.mul(0.984375).add(0.0078125)), r);
  }).setLayout({
    name: `LTC_Uv`,
    type: `vec2`,
    inputs: [
      { name: `N`, type: `vec3` },
      { name: `V`, type: `vec3` },
      { name: `roughness`, type: `float` },
    ],
  }),
  Qb = P(({ f: e }) => {
    let t = e.length();
    return qf(t.mul(t).add(e.z).div(t.add(1)), 0);
  }).setLayout({ name: `LTC_ClippedSphereFormFactor`, type: `float`, inputs: [{ name: `f`, type: `vec3` }] }),
  $b = P(({ v1: e, v2: t }) => {
    let n = e.dot(t),
      r = n.abs().toVar(),
      i = r.mul(0.0145206).add(0.4965155).mul(r).add(0.8543985).toVar(),
      a = r.add(4.1616724).mul(r).add(3.417594).toVar(),
      o = i.div(a),
      s = n.greaterThan(0).select(o, qf(n.mul(n).oneMinus(), 1e-7).inverseSqrt().mul(0.5).sub(o));
    return e.cross(t).mul(s);
  }).setLayout({
    name: `LTC_EdgeVectorFormFactor`,
    type: `vec3`,
    inputs: [
      { name: `v1`, type: `vec3` },
      { name: `v2`, type: `vec3` },
    ],
  }),
  ex = P(({ N: e, V: t, P: n, mInv: r, p0: i, p1: a, p2: o, p3: s }) => {
    let c = a.sub(i).toVar(),
      l = s.sub(i).toVar(),
      u = c.cross(l),
      d = R().toVar();
    return (
      uu(u.dot(n.sub(i)).greaterThanEqual(0), () => {
        let c = t.sub(e.mul(t.dot(e))).normalize(),
          l = e.cross(c).negate(),
          u = r.mul(Du(c, l, e).transpose()).toVar(),
          f = u.mul(i.sub(n)).normalize().toVar(),
          p = u.mul(a.sub(n)).normalize().toVar(),
          m = u.mul(o.sub(n)).normalize().toVar(),
          h = u.mul(s.sub(n)).normalize().toVar(),
          g = R(0).toVar();
        (g.addAssign($b({ v1: f, v2: p })),
          g.addAssign($b({ v1: p, v2: m })),
          g.addAssign($b({ v1: m, v2: h })),
          g.addAssign($b({ v1: h, v2: f })),
          d.assign(R(Qb({ f: g }))));
      }),
      d
    );
  }).setLayout({
    name: `LTC_Evaluate`,
    type: `vec3`,
    inputs: [
      { name: `N`, type: `vec3` },
      { name: `V`, type: `vec3` },
      { name: `P`, type: `vec3` },
      { name: `mInv`, type: `mat3` },
      { name: `p0`, type: `vec3` },
      { name: `p1`, type: `vec3` },
      { name: `p2`, type: `vec3` },
      { name: `p3`, type: `vec3` },
    ],
  }),
  tx = P(({ P: e, p0: t, p1: n, p2: r, p3: i }) => {
    let a = n.sub(t).toVar(),
      o = i.sub(t).toVar(),
      s = a.cross(o),
      c = R().toVar();
    return (
      uu(s.dot(e.sub(t)).greaterThanEqual(0), () => {
        let a = t.sub(e).normalize().toVar(),
          o = n.sub(e).normalize().toVar(),
          s = r.sub(e).normalize().toVar(),
          l = i.sub(e).normalize().toVar(),
          u = R(0).toVar();
        (u.addAssign($b({ v1: a, v2: o })),
          u.addAssign($b({ v1: o, v2: s })),
          u.addAssign($b({ v1: s, v2: l })),
          u.addAssign($b({ v1: l, v2: a })),
          c.assign(R(Qb({ f: u.abs() }))));
      }),
      c
    );
  }).setLayout({
    name: `LTC_Evaluate_Volume`,
    type: `vec3`,
    inputs: [
      { name: `P`, type: `vec3` },
      { name: `p0`, type: `vec3` },
      { name: `p1`, type: `vec3` },
      { name: `p2`, type: `vec3` },
      { name: `p3`, type: `vec3` },
    ],
  }),
  nx = 1 / 6,
  rx = (e) => Ad(nx, Ad(e, Ad(e, e.negate().add(3)).sub(3)).add(1)),
  ix = (e) => Ad(nx, Ad(e, Ad(e, Ad(3, e).sub(6))).add(4)),
  ax = (e) => Ad(nx, Ad(e, Ad(e, Ad(-3, e).add(3)).add(3)).add(1)),
  ox = (e) => Ad(nx, ep(e, 3)),
  sx = (e) => rx(e).add(ix(e)),
  cx = (e) => ax(e).add(ox(e)),
  lx = (e) => Od(-1, ix(e).div(rx(e).add(ix(e)))),
  ux = (e) => Od(1, ox(e).div(ax(e).add(ox(e)))),
  dx = (e, t, n) => {
    let r = e.uvNode,
      i = Ad(r, t.zw).add(0.5),
      a = gf(i),
      o = yf(i),
      s = sx(o.x),
      c = cx(o.x),
      l = lx(o.x),
      u = ux(o.x),
      d = lx(o.y),
      f = ux(o.y),
      p = hu(a.x.add(l), a.y.add(d)).sub(0.5).mul(t.xy),
      m = hu(a.x.add(u), a.y.add(d)).sub(0.5).mul(t.xy),
      h = hu(a.x.add(l), a.y.add(f)).sub(0.5).mul(t.xy),
      g = hu(a.x.add(u), a.y.add(f)).sub(0.5).mul(t.xy),
      _ = sx(o.y).mul(Od(s.mul(e.sample(p).level(n)), c.mul(e.sample(m).level(n)))),
      v = cx(o.y).mul(Od(s.mul(e.sample(h).level(n)), c.mul(e.sample(g).level(n))));
    return _.add(v);
  },
  fx = P(([e, t]) => {
    let n = hu(e.size(I(t))),
      r = hu(e.size(I(t.add(1)))),
      i = jd(1, n),
      a = jd(1, r),
      o = dx(e, Su(i, n), gf(t)),
      s = dx(e, Su(a, r), _f(t));
    return yf(t).mix(o, s);
  }),
  px = P(([e, t]) => fx(e, t.mul(Um(e)))),
  mx = P(([e, t, n, r, i]) => {
    let a = R(fp(t.negate(), vf(e), jd(1, r))),
      o = R(Pf(i[0].xyz), Pf(i[1].xyz), Pf(i[2].xyz));
    return vf(a).mul(n.mul(o));
  }).setLayout({
    name: `getVolumeTransmissionRay`,
    type: `vec3`,
    inputs: [
      { name: `n`, type: `vec3` },
      { name: `v`, type: `vec3` },
      { name: `thickness`, type: `float` },
      { name: `ior`, type: `float` },
      { name: `modelMatrix`, type: `mat4` },
    ],
  }),
  hx = P(([e, t]) => e.mul(up(t.mul(2).sub(2), 0, 1))).setLayout({
    name: `applyIorToRoughness`,
    type: `float`,
    inputs: [
      { name: `roughness`, type: `float` },
      { name: `ior`, type: `float` },
    ],
  }),
  gx = Cy(),
  _x = Ty(),
  vx = P(([e, t, n], { material: r }) =>
    fx((r.side === 1 ? gx : _x).sample(e.mul(Bh.zw).add(Bh.xy).div(dh)), pf(Bh.z).mul(hx(t, n))),
  ),
  yx = P(([e, t, n]) => (uu(n.notEqual(0), () => uf(ff(t).negate().div(n).negate().mul(e))), R(1))).setLayout(
    {
      name: `volumeAttenuation`,
      type: `vec3`,
      inputs: [
        { name: `transmissionDistance`, type: `float` },
        { name: `attenuationColor`, type: `vec3` },
        { name: `attenuationDistance`, type: `float` },
      ],
    },
  ),
  bx = P(([e, t, n, r, i, a, o, s, c, l, u, d, f, p, m]) => {
    let h, g;
    if (m) {
      ((h = Su().toVar()), (g = R().toVar()));
      let i = u.sub(1).mul(m.mul(0.025)),
        a = R(u.sub(i), u, u.add(i));
      (sy({ start: 0, end: 3 }, ({ i }) => {
        let u = a.element(i),
          m = mx(e, t, d, u, s),
          _ = o.add(m),
          v = l.mul(c.mul(Su(_, 1))),
          y = hu(v.xy.div(v.w)).toVar();
        (y.addAssign(1), y.divAssign(2), y.assign(hu(y.x, y.y.oneMinus())));
        let b = vx(y, n, u);
        (h.element(i).assign(b.element(i)),
          h.a.addAssign(b.a),
          g.element(i).assign(r.element(i).mul(yx(Pf(m), f, p).element(i))));
      }),
        h.a.divAssign(3));
    } else {
      let i = mx(e, t, d, u, s),
        a = o.add(i),
        m = l.mul(c.mul(Su(a, 1))),
        _ = hu(m.xy.div(m.w)).toVar();
      (_.addAssign(1),
        _.divAssign(2),
        _.assign(hu(_.x, _.y.oneMinus())),
        (h = vx(_, n, u)),
        (g = r.mul(yx(Pf(i), f, p))));
    }
    let _ = g.rgb.mul(h.rgb),
      v = R(Kb({ dotNV: e.dot(t).clamp(), specularColor: i, specularF90: a, roughness: n })),
      y = g.r.add(g.g, g.b).div(3);
    return Su(v.oneMinus().mul(_), h.a.oneMinus().mul(y).oneMinus());
  }),
  xx = Du(
    3.2404542,
    -1.5371385,
    -0.4985314,
    -0.969266,
    1.8760108,
    0.041556,
    0.0556434,
    -0.2040259,
    1.0572252,
  ),
  Sx = (e) => {
    let t = e.sqrt();
    return R(1).add(t).div(R(1).sub(t));
  },
  Cx = (e, t) => e.sub(t).div(e.add(t)).pow2(),
  wx = (e, t) => {
    let n = e.mul(2 * Math.PI * 1e-9),
      r = R(54856e-17, 44201e-17, 52481e-17),
      i = R(1681e3, 1795300, 2208400),
      a = R(43278e5, 93046e5, 66121e5),
      o = F(9747e-17 * Math.sqrt(2 * Math.PI * 45282e5))
        .mul(n.mul(2239900).add(t.x).cos())
        .mul(n.pow2().mul(-45282e5).exp()),
      s = r
        .mul(a.mul(2 * Math.PI).sqrt())
        .mul(i.mul(n).add(t).cos())
        .mul(n.pow2().negate().mul(a).exp());
    return ((s = R(s.x.add(o), s.y, s.z).div(1.0685e-7)), xx.mul(s));
  },
  Tx = P(({ outsideIOR: e, eta2: t, cosTheta1: n, thinFilmThickness: r, baseF0: i }) => {
    let a = lp(e, t, pp(0, 0.03, r)),
      o = e.div(a).pow2().mul(n.pow2().oneMinus()).oneMinus();
    uu(o.lessThan(0), () => R(1));
    let s = o.sqrt(),
      c = Tb({ f0: Cx(a, e), f90: 1, dotVH: n }),
      l = c.oneMinus(),
      u = a.lessThan(e).select(Math.PI, 0),
      d = F(Math.PI).sub(u),
      f = Sx(i.clamp(0, 0.9999)),
      p = Tb({ f0: Cx(f, a.toVec3()), f90: 1, dotVH: s }),
      m = R(
        f.x.lessThan(a).select(Math.PI, 0),
        f.y.lessThan(a).select(Math.PI, 0),
        f.z.lessThan(a).select(Math.PI, 0),
      ),
      h = a.mul(r, s, 2),
      g = R(d).add(m),
      _ = c.mul(p).clamp(1e-5, 0.9999),
      v = _.sqrt(),
      y = l.pow2().mul(p).div(R(1).sub(_)),
      b = c.add(y).toVar(),
      x = y.sub(l).toVar();
    return (
      sy({ start: 1, end: 2, condition: `<=`, name: `m` }, ({ m: e }) => {
        x.mulAssign(v);
        let t = wx(F(e).mul(h), F(e).mul(g)).mul(2);
        b.addAssign(x.mul(t));
      }),
      b.max(R(0))
    );
  }).setLayout({
    name: `evalIridescence`,
    type: `vec3`,
    inputs: [
      { name: `outsideIOR`, type: `float` },
      { name: `eta2`, type: `float` },
      { name: `cosTheta1`, type: `float` },
      { name: `thinFilmThickness`, type: `float` },
      { name: `baseF0`, type: `vec3` },
    ],
  }),
  Ex = P(({ normal: e, viewDir: t, roughness: n }) => {
    let r = e.dot(t).saturate(),
      i = n.mul(n),
      a = n.add(0.1).reciprocal(),
      o = F(-1.9362).add(n.mul(1.0678)).add(i.mul(0.4573)).sub(a.mul(0.8469)),
      s = F(-0.6014).add(n.mul(0.5538)).sub(i.mul(0.467)).sub(a.mul(0.1255));
    return o.mul(r).add(s).exp().saturate();
  }),
  Dx = R(0.04),
  Ox = F(1),
  kx = class extends xb {
    constructor(e = !1, t = !1, n = !1, r = !1, i = !1, a = !1, o = !1) {
      (super(),
        (this.clearcoat = e),
        (this.sheen = t),
        (this.iridescence = n),
        (this.anisotropy = r),
        (this.transmission = i),
        (this.dispersion = a),
        (this.retroreflection = o),
        (this.clearcoatRadiance = null),
        (this.clearcoatSpecularDirect = null),
        (this.clearcoatSpecularIndirect = null),
        (this.sheenSpecularDirect = null),
        (this.sheenSpecularIndirect = null),
        (this.iridescenceFresnel = null),
        (this.iridescenceF0Dielectric = null),
        (this.iridescenceF0Metallic = null),
        (this.dfg = null),
        (this.multiScatteringCompensation = null));
    }
    start(e) {
      if (
        (this.clearcoat === !0 &&
          ((this.clearcoatRadiance = R().toVar(`clearcoatRadiance`)),
          (this.clearcoatSpecularDirect = R().toVar(`clearcoatSpecularDirect`)),
          (this.clearcoatSpecularIndirect = R().toVar(`clearcoatSpecularIndirect`))),
        this.sheen === !0 &&
          ((this.sheenSpecularDirect = R().toVar(`sheenSpecularDirect`)),
          (this.sheenSpecularIndirect = R().toVar(`sheenSpecularIndirect`))),
        this.iridescence === !0)
      ) {
        let e = Eg.dot(gg).clamp(),
          t = Tx({ outsideIOR: F(1), eta2: Gu, cosTheta1: e, thinFilmThickness: Ku, baseF0: Zu }),
          n = Tx({ outsideIOR: F(1), eta2: Gu, cosTheta1: e, thinFilmThickness: Ku, baseF0: Fu.rgb });
        ((this.iridescenceFresnel = lp(t, n, zu)),
          (this.iridescenceF0Dielectric = qb({ f: t, f90: 1, dotVH: e })),
          (this.iridescenceF0Metallic = qb({ f: n, f90: 1, dotVH: e })));
      }
      if (this.transmission === !0) {
        let t = pg,
          n = zh.sub(pg).normalize(),
          r = Dg,
          i = e.context;
        ((i.backdrop = bx(r, n, Ru, Iu, Qu, $u, t, Qh, Ih, Ph, ad, sd, ld, cd, this.dispersion ? ud : null)),
          (i.backdropAlpha = od),
          Fu.a.mulAssign(lp(1, i.backdrop.a, od)));
      }
      let t = Eg.dot(gg).clamp();
      this.dfg = Gb({ roughness: Ru, dotNV: t }).toConst(`dfg`);
      let n = this.dfg.x.add(this.dfg.y);
      ((this.multiScatteringCompensation = Qu.mul(n.reciprocal().sub(1))
        .add(1)
        .toConst(`multiScatteringCompensation`)),
        super.start(e));
    }
    computeMultiscattering(e, t, n, r, i = null) {
      let a = this.dfg,
        o = i ? Wu.mix(r, i) : r,
        s = o.mul(a.x).add(n.mul(a.y)),
        c = a.x.add(a.y).oneMinus(),
        l = o.add(o.oneMinus().mul(0.047619)),
        u = s.mul(l).div(c.mul(l).oneMinus());
      (e.addAssign(s), t.addAssign(u.mul(c)));
    }
    direct({ lightDirection: e, lightColor: t, reflectedLight: n }) {
      let r = Eg.dot(e).clamp().mul(t).toVar();
      if (this.sheen === !0) {
        this.sheenSpecularDirect.addAssign(r.mul(Xb({ lightDirection: e })));
        let t = Ex({ normal: Eg, viewDir: gg, roughness: Uu }),
          n = Ex({ normal: Eg, viewDir: e, roughness: Uu }),
          i = Hu.r.max(Hu.g).max(Hu.b).mul(t.max(n)).oneMinus();
        r.mulAssign(i);
      }
      if (this.clearcoat === !0) {
        let n = Og.dot(e).clamp().mul(t);
        this.clearcoatSpecularDirect.addAssign(
          n.mul(Hb({ lightDirection: e, f0: Dx, f90: Ox, roughness: Vu, normalView: Og })),
        );
      }
      let i = e.add(gg).normalize(),
        a = Tb({ f0: Zu, f90: $u, dotVH: gg.dot(i).clamp() }),
        o = Hb({
          lightDirection: e,
          f0: Qu,
          f90: 1,
          roughness: Ru,
          f: this.iridescenceFresnel,
          USE_IRIDESCENCE: this.iridescence,
          USE_ANISOTROPY: this.anisotropy,
        });
      if (this.retroreflection === !0) {
        let t = gg.negate().reflect(Eg),
          n = e.add(t).normalize(),
          r = Tb({ f0: Zu, f90: $u, dotVH: t.dot(n).clamp() }),
          i = Hb({
            lightDirection: e,
            viewDirection: t,
            f0: Qu,
            f90: 1,
            roughness: Ru,
            f: this.iridescenceFresnel,
            USE_IRIDESCENCE: this.iridescence,
            USE_ANISOTROPY: this.anisotropy,
          });
        ((a = lp(a, r, dd.clamp())), (o = lp(o, i, dd.clamp())));
      }
      (n.directDiffuse.addAssign(r.mul(Eb({ diffuseColor: Iu })).mul(a.oneMinus())),
        n.directSpecular.addAssign(r.mul(o).mul(this.multiScatteringCompensation)));
    }
    directRectArea({
      lightColor: e,
      lightPosition: t,
      halfWidth: n,
      halfHeight: r,
      reflectedLight: i,
      ltc_1: a,
      ltc_2: o,
    }) {
      let s = t.add(n).sub(r),
        c = t.sub(n).sub(r),
        l = t.sub(n).add(r),
        u = t.add(n).add(r),
        d = Eg,
        f = gg,
        p = hg.toVar(),
        m = Zb({ N: d, V: f, roughness: Ru }),
        h = a.sample(m).toVar(),
        g = o.sample(m).toVar(),
        _ = Du(R(h.x, 0, h.y), R(0, 1, 0), R(h.z, 0, h.w)).toVar(),
        v = Qu.mul(g.x).add($u.sub(Qu).mul(g.y)).toVar();
      if (
        (i.directSpecular.addAssign(
          e.mul(v).mul(ex({ N: d, V: f, P: p, mInv: _, p0: s, p1: c, p2: l, p3: u })),
        ),
        i.directDiffuse.addAssign(
          e
            .mul(Iu)
            .mul(ex({ N: d, V: f, P: p, mInv: Du(1, 0, 0, 0, 1, 0, 0, 0, 1), p0: s, p1: c, p2: l, p3: u })),
        ),
        this.clearcoat === !0)
      ) {
        let t = Og,
          n = Zb({ N: t, V: f, roughness: Vu }),
          r = a.sample(n),
          i = o.sample(n),
          d = Du(R(r.x, 0, r.y), R(0, 1, 0), R(r.z, 0, r.w)),
          m = Dx.mul(i.x).add(Ox.sub(Dx).mul(i.y));
        this.clearcoatSpecularDirect.addAssign(
          e.mul(m).mul(ex({ N: t, V: f, P: p, mInv: d, p0: s, p1: c, p2: l, p3: u })),
        );
      }
    }
    indirect(e) {
      (this.indirectDiffuse(e), this.indirectSpecular(e), this.ambientOcclusion(e));
    }
    indirectDiffuse(e) {
      let { irradiance: t, reflectedLight: n } = e.context,
        r = R().toVar(),
        i = R().toVar();
      this.computeMultiscattering(r, i, $u, Zu, this.iridescenceF0Dielectric);
      let a = t
        .mul(Eb({ diffuseColor: Iu }))
        .mul(r.add(i).oneMinus())
        .toVar();
      if (this.sheen === !0) {
        let e = Ex({ normal: Eg, viewDir: gg, roughness: Uu });
        this.sheenSpecularIndirect.addAssign(t.mul(Hu, e, 1 / Math.PI));
        let n = Hu.r.max(Hu.g).max(Hu.b).mul(e).oneMinus();
        a.mulAssign(n);
      }
      n.indirectDiffuse.addAssign(a);
    }
    indirectSpecular(e) {
      let { radiance: t, iblIrradiance: n, reflectedLight: r } = e.context;
      if (
        (this.sheen === !0 &&
          this.sheenSpecularIndirect.addAssign(
            n.mul(Hu, Ex({ normal: Eg, viewDir: gg, roughness: Uu }), 1 / Math.PI),
          ),
        this.clearcoat === !0)
      ) {
        let e = Kb({ dotNV: Og.dot(gg).clamp(), specularColor: Dx, specularF90: Ox, roughness: Vu });
        this.clearcoatSpecularIndirect.addAssign(this.clearcoatRadiance.mul(e));
      }
      let i = R().toVar(`singleScatteringDielectric`),
        a = R().toVar(`multiScatteringDielectric`),
        o = R().toVar(`singleScatteringMetallic`),
        s = R().toVar(`multiScatteringMetallic`);
      (this.computeMultiscattering(i, a, $u, Zu, this.iridescenceF0Dielectric),
        this.computeMultiscattering(o, s, $u, Fu.rgb, this.iridescenceF0Metallic));
      let c = lp(i, o, zu),
        l = lp(a, s, zu),
        u = i.add(a),
        d = Iu.mul(u.oneMinus()),
        f = n.mul(1 / Math.PI),
        p = t.mul(c).add(l.mul(f)).toVar(),
        m = d.mul(f).toVar();
      if (this.sheen === !0) {
        let e = Ex({ normal: Eg, viewDir: gg, roughness: Uu }),
          t = Hu.r.max(Hu.g).max(Hu.b).mul(e).oneMinus();
        (p.mulAssign(t), m.mulAssign(t));
      }
      (r.indirectSpecular.addAssign(p), r.indirectDiffuse.addAssign(m));
    }
    ambientOcclusion(e) {
      let { ambientOcclusion: t, reflectedLight: n } = e.context,
        r = Eg.dot(gg).clamp().add(t),
        i = Ru.mul(-16).oneMinus().negate().exp2(),
        a = t.sub(r.pow(i).oneMinus()).clamp();
      (this.clearcoat === !0 && this.clearcoatSpecularIndirect.mulAssign(t),
        this.sheen === !0 && this.sheenSpecularIndirect.mulAssign(t),
        n.indirectDiffuse.mulAssign(t),
        n.indirectSpecular.mulAssign(a));
    }
    finish({ context: e }) {
      let { outgoingLight: t } = e;
      if (this.clearcoat === !0) {
        let e = Tb({ dotVH: Og.dot(gg).clamp(), f0: Dx, f90: Ox }),
          n = t
            .mul(Bu.mul(e).oneMinus())
            .add(this.clearcoatSpecularDirect.add(this.clearcoatSpecularIndirect).mul(Bu));
        t.assign(n);
      }
      if (this.sheen === !0) {
        let e = t.add(this.sheenSpecularDirect, this.sheenSpecularIndirect);
        t.assign(e);
      }
    }
  },
  Ax = 2.399963229728653,
  jx = F(1),
  Mx = F(-2),
  Nx = F(0.8),
  Px = F(-1),
  Fx = F(0.4),
  Ix = F(2),
  Lx = F(0.305),
  Rx = F(3),
  zx = F(0.21),
  Bx = F(4),
  Vx = F(4),
  Hx = F(16),
  Ux = P(([e]) => {
    let t = R(Mf(e)).toVar(),
      n = F(-1).toVar();
    return (
      uu(t.x.greaterThan(t.z), () => {
        uu(t.x.greaterThan(t.y), () => {
          n.assign(xp(e.x.greaterThan(0), 0, 3));
        }).Else(() => {
          n.assign(xp(e.y.greaterThan(0), 1, 4));
        });
      }).Else(() => {
        uu(t.z.greaterThan(t.y), () => {
          n.assign(xp(e.z.greaterThan(0), 2, 5));
        }).Else(() => {
          n.assign(xp(e.y.greaterThan(0), 1, 4));
        });
      }),
      n
    );
  }).setLayout({ name: `getFace`, type: `float`, inputs: [{ name: `direction`, type: `vec3` }] }),
  Wx = P(([e, t]) => {
    let n = hu().toVar();
    return (
      uu(t.equal(0), () => {
        n.assign(hu(e.z, e.y).div(Mf(e.x)));
      })
        .ElseIf(t.equal(1), () => {
          n.assign(hu(e.x.negate(), e.z.negate()).div(Mf(e.y)));
        })
        .ElseIf(t.equal(2), () => {
          n.assign(hu(e.x.negate(), e.y).div(Mf(e.z)));
        })
        .ElseIf(t.equal(3), () => {
          n.assign(hu(e.z.negate(), e.y).div(Mf(e.x)));
        })
        .ElseIf(t.equal(4), () => {
          n.assign(hu(e.x.negate(), e.z).div(Mf(e.y)));
        })
        .Else(() => {
          n.assign(hu(e.x, e.y).div(Mf(e.z)));
        }),
      Ad(0.5, n.add(1))
    );
  }).setLayout({
    name: `getUV`,
    type: `vec2`,
    inputs: [
      { name: `direction`, type: `vec3` },
      { name: `face`, type: `float` },
    ],
  }),
  Gx = P(([e]) => {
    let t = F(0).toVar();
    return (
      uu(e.greaterThanEqual(Nx), () => {
        t.assign(jx.sub(e).mul(Px.sub(Mx)).div(jx.sub(Nx)).add(Mx));
      })
        .ElseIf(e.greaterThanEqual(Fx), () => {
          t.assign(Nx.sub(e).mul(Ix.sub(Px)).div(Nx.sub(Fx)).add(Px));
        })
        .ElseIf(e.greaterThanEqual(Lx), () => {
          t.assign(Fx.sub(e).mul(Rx.sub(Ix)).div(Fx.sub(Lx)).add(Ix));
        })
        .ElseIf(e.greaterThanEqual(zx), () => {
          t.assign(Lx.sub(e).mul(Bx.sub(Rx)).div(Lx.sub(zx)).add(Rx));
        })
        .Else(() => {
          t.assign(F(-2).mul(pf(Ad(1.16, e))));
        }),
      t
    );
  }).setLayout({ name: `roughnessToMip`, type: `float`, inputs: [{ name: `roughness`, type: `float` }] }),
  Kx = P(([e, t, n, r, i, a]) => {
    let o = F(n),
      s = R(t),
      c = up(Gx(o), Mx, a),
      l = yf(c),
      u = gf(c),
      d = R(qx(e, s, u, r, i, a)).toVar();
    return (
      uu(l.notEqual(0), () => {
        let t = R(qx(e, s, u.add(1), r, i, a)).toVar();
        d.assign(lp(d, t, l));
      }),
      d
    );
  }),
  qx = P(([e, t, n, r, i, a]) => {
    let o = F(n).toVar(),
      s = R(t),
      c = F(Ux(s)).toVar(),
      l = F(qf(Vx.sub(o), 0)).toVar();
    o.assign(qf(o, Vx));
    let u = F(df(o)).toVar(),
      d = hu(Wx(s, c).mul(u.sub(2)).add(1)).toVar();
    return (
      uu(c.greaterThan(2), () => {
        (d.y.addAssign(u), c.subAssign(3));
      }),
      d.x.addAssign(c.mul(u)),
      d.x.addAssign(l.mul(Ad(3, Hx))),
      d.y.addAssign(Ad(4, df(a).sub(u))),
      d.x.mulAssign(r),
      d.y.mulAssign(i),
      e.sample(d).grad(hu(), hu())
    );
  }),
  Jx = P(
    ({
      SAMPLES: e,
      sigma: t,
      outputDirection: n,
      mipInt: r,
      envMap: i,
      CUBEUV_TEXEL_WIDTH: a,
      CUBEUV_TEXEL_HEIGHT: o,
      CUBEUV_MAX_MIP: s,
    }) => {
      let c = R(0).toVar();
      return (
        uu(t.equal(0), () => {
          c.assign(qx(i, n, r, a, o, s));
        }).Else(() => {
          let l = vf($f(xp(Mf(n.z).lessThan(0.999), R(0, 0, 1), R(1, 0, 0)), n)).toVar(),
            u = $f(n, l).toVar(),
            d = Kf(t.mul(3), Math.PI),
            f = uf(d.mul(d).mul(-0.5).div(t.mul(t)))
              .oneMinus()
              .toVar(),
            p = F(0).toVar();
          (sy({ start: I(0), end: e }, ({ i: d }) => {
            let m = F(d).add(0.5).div(F(e)),
              h = t.mul(mf(ff(m.mul(f).oneMinus()).mul(-2))).toVar(),
              g = F(d).mul(Ax).toVar(),
              _ = l.mul(Sf(g)).add(u.mul(bf(g))),
              v = n.mul(Sf(h)).add(_.mul(bf(h))),
              y = bf(h).div(h).toVar();
            (c.addAssign(qx(i, v, r, a, o, s).mul(y)), p.addAssign(y));
          }),
            c.divAssign(p));
        }),
        Su(c, 1)
      );
    },
  ),
  Yx = P(([e]) => {
    let t = L(e).toVar();
    return (
      t.assign(t.shiftLeft(L(16)).bitOr(t.shiftRight(L(16)))),
      t.assign(
        t
          .bitAnd(L(1431655765))
          .shiftLeft(L(1))
          .bitOr(t.bitAnd(L(2863311530)).shiftRight(L(1))),
      ),
      t.assign(
        t
          .bitAnd(L(858993459))
          .shiftLeft(L(2))
          .bitOr(t.bitAnd(L(3435973836)).shiftRight(L(2))),
      ),
      t.assign(
        t
          .bitAnd(L(252645135))
          .shiftLeft(L(4))
          .bitOr(t.bitAnd(L(4042322160)).shiftRight(L(4))),
      ),
      t.assign(
        t
          .bitAnd(L(16711935))
          .shiftLeft(L(8))
          .bitOr(t.bitAnd(L(4278255360)).shiftRight(L(8))),
      ),
      F(t).mul(23283064365386963e-26)
    );
  }),
  Xx = P(([e, t]) => hu(F(e).div(F(t)), Yx(e))),
  Zx = P(([e, t, n]) => {
    let r = n.mul(n).toConst(),
      i = R(1, 0, 0).toConst(),
      a = $f(t, i).toConst(),
      o = mf(e.x).toConst(),
      s = Ad(2, 3.14159265359).mul(e.y).toConst(),
      c = o.mul(Sf(s)).toConst(),
      l = o.mul(bf(s)).toVar(),
      u = Ad(0.5, t.z.add(1)).toConst();
    l.assign(
      u
        .oneMinus()
        .mul(mf(c.mul(c).oneMinus()))
        .add(u.mul(l)),
    );
    let d = i
      .mul(c)
      .add(a.mul(l))
      .add(t.mul(mf(qf(0, c.mul(c).add(l.mul(l)).oneMinus()))));
    return vf(R(r.mul(d.x), r.mul(d.y), qf(0, d.z)));
  }),
  Qx = P(
    ({
      roughness: e,
      mipInt: t,
      envMap: n,
      N_immutable: r,
      GGX_SAMPLES: i,
      CUBEUV_TEXEL_WIDTH: a,
      CUBEUV_TEXEL_HEIGHT: o,
      CUBEUV_MAX_MIP: s,
    }) => {
      let c = R(r).toVar(),
        l = R(0).toVar(),
        u = F(0).toVar();
      return (
        uu(e.lessThan(0.001), () => {
          l.assign(qx(n, c, t, a, o, s));
        }).Else(() => {
          let r = vf($f(xp(Mf(c.z).lessThan(0.999), R(0, 0, 1), R(1, 0, 0)), c)).toVar(),
            d = $f(c, r).toVar();
          (sy({ start: L(0), end: i }, ({ i: f }) => {
            let p = Zx(Xx(f, i), R(0, 0, 1), e),
              m = vf(r.mul(p.x).add(d.mul(p.y)).add(c.mul(p.z))),
              h = vf(m.mul(Qf(c, m).mul(2)).sub(c)),
              g = qf(Qf(c, h), 0);
            uu(g.greaterThan(0), () => {
              let e = qx(n, h, t, a, o, s);
              (l.addAssign(e.mul(g)), u.addAssign(g));
            });
          }),
            uu(u.greaterThan(0), () => {
              l.assign(l.div(u));
            }));
        }),
        Su(l, 1)
      );
    },
  ),
  $x = 4,
  eS = 6,
  tS = 20,
  nS = 256,
  rS = new Bs(-1, 1, 1, -1, 0, 1),
  iS = new Fs(90, 1),
  aS = new dr(),
  oS = null,
  sS = 0,
  cS = 0,
  lS = new N(),
  uS = new N(),
  dS = new WeakMap(),
  fS = [3, 1, 5, 0, 4, 2],
  pS = Bm(`outputDirection`).normalize(),
  mS = class {
    constructor(e) {
      ((this._renderer = e),
        (this._pingPongRenderTarget = null),
        (this._lodMax = 0),
        (this._cubeSize = 0),
        (this._sizeLods = []),
        (this._lodMeshes = []),
        (this._blurMaterial = null),
        (this._ggxMaterial = null),
        (this._cubemapMaterial = null),
        (this._equirectMaterial = null),
        (this._backgroundBox = null));
    }
    get _hasInitialized() {
      return this._renderer.hasInitialized();
    }
    fromScene(e, t = 0, n = 0.1, r = 100, i = {}) {
      let { size: a = 256, position: o = lS, renderTarget: s = null } = i;
      if ((this._setSize(a), this._hasInitialized === !1))
        throw Error(
          `THREE.PMREMGenerator: .fromScene() called before the backend is initialized. Use "await renderer.init();" before using this method.`,
        );
      ((oS = this._renderer.getRenderTarget()),
        (sS = this._renderer.getActiveCubeFace()),
        (cS = this._renderer.getActiveMipmapLevel()));
      let c = s || this._allocateTarget(!0);
      return (
        this._init(c),
        this._sceneToCubeUV(e, n, r, c, o),
        t > 0 && this._blur(c, 0, 0, t),
        this._applyPMREM(c),
        this._cleanup(c),
        c
      );
    }
    async fromSceneAsync(e, t = 0, n = 0.1, r = 100, i = {}) {
      return (
        Ot(`PMREMGenerator: ".fromSceneAsync()" is deprecated. Use "await renderer.init()" instead.`),
        await this._renderer.init(),
        this.fromScene(e, t, n, r, i)
      );
    }
    fromEquirectangular(e, t = null) {
      if (this._hasInitialized === !1)
        throw Error(
          `THREE.PMREMGenerator: .fromEquirectangular() called before the backend is initialized. Use "await renderer.init();" before using this method.`,
        );
      return this._fromTexture(e, t);
    }
    async fromEquirectangularAsync(e, t = null) {
      return (
        Ot(
          `PMREMGenerator: ".fromEquirectangularAsync()" is deprecated. Use "await renderer.init()" instead.`,
        ),
        await this._renderer.init(),
        this._fromTexture(e, t)
      );
    }
    fromCubemap(e, t = null) {
      if (this._hasInitialized === !1)
        throw Error(
          `THREE.PMREMGenerator: .fromCubemap() called before the backend is initialized. Use "await renderer.init();" before using this method.`,
        );
      return this._fromTexture(e, t);
    }
    async fromCubemapAsync(e, t = null) {
      return (
        Ot(`PMREMGenerator: ".fromCubemapAsync()" is deprecated. Use "await renderer.init()" instead.`),
        await this._renderer.init(),
        this._fromTexture(e, t)
      );
    }
    async compileCubemapShader() {
      this._cubemapMaterial === null &&
        ((this._cubemapMaterial = bS()), await this._compileMaterial(this._cubemapMaterial));
    }
    async compileEquirectangularShader() {
      this._equirectMaterial === null &&
        ((this._equirectMaterial = xS()), await this._compileMaterial(this._equirectMaterial));
    }
    dispose() {
      (this._dispose(),
        this._cubemapMaterial !== null && this._cubemapMaterial.dispose(),
        this._equirectMaterial !== null && this._equirectMaterial.dispose(),
        this._backgroundBox !== null &&
          (this._backgroundBox.geometry.dispose(), this._backgroundBox.material.dispose()));
    }
    _setSizeFromTexture(e) {
      e.mapping === 301 || e.mapping === 302
        ? this._setSize(e.image.length === 0 ? 16 : e.image[0].width || e.image[0].image.width)
        : this._setSize(e.image.width / 4);
    }
    _setSize(e) {
      ((this._lodMax = Math.floor(Math.log2(e))), (this._cubeSize = 2 ** this._lodMax));
    }
    _dispose() {
      (this._blurMaterial !== null && this._blurMaterial.dispose(),
        this._ggxMaterial !== null && this._ggxMaterial.dispose(),
        this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose());
      for (let e = 0; e < this._lodMeshes.length; e++) this._lodMeshes[e].geometry.dispose();
    }
    _cleanup(e) {
      (this._renderer.setRenderTarget(oS, sS, cS),
        (e.scissorTest = !1),
        this._setViewport(e, 0, 0, e.width, e.height));
    }
    _fromTexture(e, t) {
      (this._setSizeFromTexture(e),
        (oS = this._renderer.getRenderTarget()),
        (sS = this._renderer.getActiveCubeFace()),
        (cS = this._renderer.getActiveMipmapLevel()));
      let n = t || this._allocateTarget(!1);
      return (this._init(n), this._textureToCubeUV(e, n), this._applyPMREM(n), this._cleanup(n), n);
    }
    _allocateTarget(e) {
      return gS(3 * Math.max(this._cubeSize, 112), 4 * this._cubeSize, e);
    }
    _init(e) {
      if (
        this._pingPongRenderTarget === null ||
        this._pingPongRenderTarget.width !== e.width ||
        this._pingPongRenderTarget.height !== e.height
      ) {
        (this._pingPongRenderTarget !== null && this._dispose(),
          (this._pingPongRenderTarget = gS(e.width, e.height)));
        let { _lodMax: t } = this;
        (({ lodMeshes: this._lodMeshes, sizeLods: this._sizeLods } = hS(t)),
          (this._blurMaterial = vS(t, e.width, e.height)),
          (this._ggxMaterial = yS(t, e.width, e.height)));
      }
    }
    async _compileMaterial(e) {
      let t = new Vi(new pi(), e);
      await this._renderer.compile(t, rS);
    }
    _sceneToCubeUV(e, t, n, r, i) {
      let a = iS;
      ((a.near = t), (a.far = n));
      let o = [1, 1, 1, 1, -1, 1],
        s = [1, -1, 1, -1, 1, -1],
        c = this._renderer,
        l = c.autoClear;
      (c.getClearColor(aS),
        (c.autoClear = !1),
        this._backgroundBox === null &&
          (this._backgroundBox = new Vi(
            new Ja(),
            new ki({ name: `PMREM.Background`, side: 1, depthWrite: !1, depthTest: !1 }),
          )));
      let u = this._backgroundBox,
        d = u.material,
        f = !1,
        p = e.background;
      (p ? p.isColor && (d.color.copy(p), (e.background = null), (f = !0)) : (d.color.copy(aS), (f = !0)),
        c.setRenderTarget(r),
        c.clear(),
        f && c.render(u, a));
      for (let t = 0; t < 6; t++) {
        let n = t % 3;
        n === 0
          ? (a.up.set(0, o[t], 0), a.position.set(i.x, i.y, i.z), a.lookAt(i.x + s[t], i.y, i.z))
          : n === 1
            ? (a.up.set(0, 0, o[t]), a.position.set(i.x, i.y, i.z), a.lookAt(i.x, i.y + s[t], i.z))
            : (a.up.set(0, o[t], 0), a.position.set(i.x, i.y, i.z), a.lookAt(i.x, i.y, i.z + s[t]));
        let l = this._cubeSize;
        (this._setViewport(r, n * l, t > 2 ? l : 0, l, l), c.render(e, a));
      }
      ((c.autoClear = l), (e.background = p));
    }
    _textureToCubeUV(e, t) {
      let n = this._renderer,
        r = e.mapping === 301 || e.mapping === 302;
      r
        ? this._cubemapMaterial === null && (this._cubemapMaterial = bS(e))
        : this._equirectMaterial === null && (this._equirectMaterial = xS(e));
      let i = r ? this._cubemapMaterial : this._equirectMaterial;
      i.fragmentNode.value = e;
      let a = this._lodMeshes[0];
      a.material = i;
      let o = this._cubeSize;
      (this._setViewport(t, 0, 0, 3 * o, 2 * o), n.setRenderTarget(t), n.render(a, rS));
    }
    _applyPMREM(e) {
      let t = this._renderer,
        n = t.autoClear;
      t.autoClear = !1;
      let r = this._lodMeshes.length;
      for (let t = 1; t < r; t++) this._applyGGXFilter(e, t - 1, t);
      t.autoClear = n;
    }
    _applyGGXFilter(e, t, n) {
      let r = this._renderer,
        i = this._pingPongRenderTarget,
        a = this._ggxMaterial,
        o = this._lodMeshes[n];
      o.material = a;
      let s = dS.get(a),
        c = n / (this._lodMeshes.length - 1),
        l = t / (this._lodMeshes.length - 1),
        u = Math.sqrt(c * c - l * l) * (c * 1.25),
        { _lodMax: d } = this,
        f = this._sizeLods[n],
        p = 3 * f * (n > d - $x ? n - d + $x : 0),
        m = 4 * (this._cubeSize - f);
      ((e.texture.frame = (e.texture.frame || 0) + 1),
        (s.envMap.value = e.texture),
        (s.roughness.value = u),
        (s.mipInt.value = d - t),
        this._setViewport(i, p, m, 3 * f, 2 * f),
        r.setRenderTarget(i),
        r.render(o, rS),
        (i.texture.frame = (i.texture.frame || 0) + 1),
        (s.envMap.value = i.texture),
        (s.roughness.value = 0),
        (s.mipInt.value = d - n),
        this._setViewport(e, p, m, 3 * f, 2 * f),
        r.setRenderTarget(e),
        r.render(o, rS));
    }
    _blur(e, t, n, r) {
      let i = this._pingPongRenderTarget,
        a = Math.min(r, Math.PI) / Math.SQRT2;
      (this._blurPass(e, i, t, n, a), this._blurPass(i, e, n, n, a));
    }
    _blurPass(e, t, n, r, i) {
      let a = this._renderer,
        o = this._blurMaterial,
        s = this._lodMeshes[r];
      s.material = o;
      let c = dS.get(o);
      ((e.texture.frame = (e.texture.frame || 0) + 1),
        (c.envMap.value = e.texture),
        (c.sigma.value = i),
        (c.mipInt.value = this._lodMax - n));
      let l = this._sizeLods[r],
        u = 3 * l * (r > this._lodMax - $x ? r - this._lodMax + $x : 0),
        d = 4 * (this._cubeSize - l);
      (this._setViewport(t, u, d, 3 * l, 2 * l), a.setRenderTarget(t), a.render(s, rS));
    }
    _setViewport(e, t, n, r, i) {
      this._renderer.isWebGLRenderer
        ? (e.viewport.set(t, e.height - i - n, r, i), e.scissor.set(t, e.height - i - n, r, i))
        : (e.viewport.set(t, n, r, i), e.scissor.set(t, n, r, i));
    }
  };
