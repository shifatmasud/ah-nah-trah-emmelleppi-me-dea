// bytes 1111596-1128186 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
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
