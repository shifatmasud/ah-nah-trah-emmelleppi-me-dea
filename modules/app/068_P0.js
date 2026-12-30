// bytes 1583449-1601744 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
async function P0() {
  if (!navigator.gpu) {
    E0(w0);
    return;
  }
  let e = qH(),
    t = T0.landing({ touch: e }),
    n = !1,
    r = (e) => {
      n ||
        ((n = !0),
        l.setAnimationLoop(null),
        E0(
          `The graphics stopped working\n(${e.reason ?? `unknown reason`}).\nReload the page to start again.`,
        ));
    };
  i0({ onError: D0, onLost: r });
  let i = /^(\d+)x(\d+)$/.exec(``),
    a = () => (i ? +i[1] : window.innerWidth),
    o = () => (i ? +i[2] : window.innerHeight),
    s = zR.maxMP[QH],
    c = (e, t) =>
      s > 0 ? Math.min(zR.pixelRatio, Math.max(1, Math.sqrt((s * 1e6) / Math.max(e * t, 1)))) : zR.pixelRatio,
    l = new SI({ antialias: !1, depth: !1, trackTimestamp: !0, forceWebGL: C0 });
  if (
    ((l.onDeviceLost = r),
    l.setPixelRatio(c(a(), o())),
    l.setSize(a(), o()),
    (l.toneMapping = 4),
    (l.toneMappingExposure = $.exposure),
    l.domElement.setAttribute(`role`, `img`),
    l.domElement.setAttribute(`aria-label`, `Beach diorama with a duck`),
    document.body.appendChild(l.domElement),
    await l.init(),
    l.backend.isWebGLBackend)
  ) {
    E0(w0);
    return;
  }
  let u = new pr(),
    d = new Fs(42, a() / o(), 0.1, 600);
  d.position.set(38, 30, -62);
  let f;
  function p() {
    let e = Math.tan(an.degToRad(d.fov / 2)),
      t = Math.max(1, 0.45 / (d.aspect * e));
    f.minDistance = Math.min(f.maxDistance, $.cameraMinDistance * t);
  }
  let m = () => {
    let e = a() / o(),
      t = 2 * Math.atan(Math.tan(an.degToRad(15)) / e);
    ((d.fov = Math.min(Math.max(42, an.radToDeg(t)), 70)),
      (d.aspect = e),
      d.updateProjectionMatrix(),
      f && p());
  };
  m();
  let h = null,
    g = ``,
    _ = 0,
    v = () => {
      let e = `${a()}x${o()}`;
      e !== g && ((g = e), m(), l.setPixelRatio(c(a(), o())), l.setSize(a(), o()), h?.());
    };
  (v(),
    window.addEventListener(`resize`, () => {
      (v(), clearTimeout(_), (_ = setTimeout(v, 300)));
    }));
  let y = A0(),
    b = null;
  (t.then((e) => {
    e === `high` && (b = M0(`boil`));
  }),
    await T0.step(`loading textures and terrain`));
  let x = await BV(l, { texRes: t.then((e) => ZH[e].texRes) });
  (console.info(`asset caricati e impacchettati in ${x.ms.toFixed(0)} ms`),
    await T0.step(`preparing the terrain data`),
    JR(x.terra));
  let S = x.terra.meta;
  console.info(
    `terreno Terraforma: seme ${S.generator?.seed}, ${x.terra.N}², quote ${S.heightmap.min.toFixed(2)}…${S.heightmap.max.toFixed(2)} m`,
  );
  let C = GV(S),
    w = Object.entries(C).filter(([e, t]) => Math.abs(t - $[e]) > 1e-6);
  (w.length &&
    console.info(
      `materiale dell'export (non usato): ${w.map(([e, t]) => `${e} ${t} (qui ${$[e]})`).join(`, `)}`,
    ),
    await T0.step(`baking the shore`));
  let T = N0(),
    E = fH(T, x, { terrainHeight: YR, detail: y.take(`detail`), detailWind: k0 }),
    D = nH(E),
    O = VZ(E);
  await T0.step(`building the terrain`);
  let k = rz(),
    A = oz(),
    j = gU(k, A),
    ee = XZ(j),
    M = mY(l, E, k, A.texture, j.texture);
  await T0.step(`water, light and materials`);
  let te = x.ocean2dInit,
    ne = te && JSON.stringify(te.meta.inputs) === JSON.stringify(yJ(S));
  te &&
    !ne &&
    console.warn(
      `ocean2d: stato iniziale non aggiornato, partenza da mare calmo. Rifare node offline/tools/bake-ocean-init.mjs`,
    );
  let re = cY(l, E, YR, ne ? te : null),
    ie = (e, t, n, r = {}, i) => re.sampleCPU(e, t, r, i),
    ae = GZ(k, ee),
    oe = qJ(l, E, D, O, M.terrainHeight, re, ae.field),
    se = lZ(E, D),
    ce = wX(l, E, D, oe),
    le = bH(E, ce),
    ue = kU(l, E, M),
    de = PY(E, M, le, ue, O, oe),
    fe = rX(l, u, d, E, { shadow: M, lighting: le, grassField: j, luts: x.luts });
  E.U.hdrDither.value = fe.compactHDR && $.hdrDither ? 1 : 0;
  let pe = () => {
    let e = l.getPixelRatio();
    fe.setSize(Math.floor(a() * e), Math.floor(o() * e));
  };
  (pe(), (h = pe), await T0.step(`water surface, grass and fish`));
  let me = hX(E, D, M, le, oe, fe, O, se, re),
    he = IX(E, le, O, j, M),
    ge = nZ(E, le, M, fe, O, re),
    _e = rZ(re),
    ve = iQ(E, le, M, O),
    ye = vZ(E, D, le, M, ve);
  ce.setShadowCaster(ye.shadowMesh);
  let be = SU(E, M, le, j, O, ue);
  console.info(`erba: campo di densità in ${j.ms.toFixed(0)} ms, fili generati sulla GPU a ogni frame`);
  let xe = new Vi(new Oo(1, 32, 16), de.background);
  (xe.scale.setScalar(400), (xe.frustumCulled = !1), (xe.renderOrder = 2), u.add(xe));
  let Se = new Vi(k, de.terrain);
  ((Se.renderOrder = 1), k.computeBoundingBox(), (E.U.ssrCeiling.value = k.boundingBox.max.y + 2.2));
  let Ce = az(256),
    we = new Vi(Ce, de.section),
    Te = new Ja(NR.L + 1.6, 0.9, NR.L + 1.6);
  Te.translate(0, NR.baseBottom - 0.45, 0);
  let Ee = new Vi(Te, de.plinth),
    De = dZ(256, { refine: !0 }),
    Oe = dZ(128, { refine: !0 });
  {
    let e = De.userData.mesh;
    console.info(
      `acqua: ${e.triangles} triangoli e ${e.vertices} vertici (${e.fineCells} celle da 12.5 cm nella fascia dei frangenti), SSR ${Oe.userData.mesh.triangles}, livello max ${e.level.toFixed(2)} m`,
    );
  }
  let ke = () => {
    (pZ(De),
      pZ(Oe),
      (E.U.wetTop.value = De.userData.mesh.level + BJ + 0.05),
      Ae(),
      ce.setReach(E.U.wetTop.value));
  };
  ((E.U.wetTop.value = De.userData.mesh.level + BJ + 0.05), ce.setReach(E.U.wetTop.value));
  let Ae = () => {
    let e = oe.setDryMask(k.userData, E.U.wetTop.value);
    console.info(
      `sim: ${(e * 100).toFixed(0)}% delle celle del composite e della schiuma saltate (sopra wetTop ${E.U.wetTop.value.toFixed(2)} m)`,
    );
  };
  Ae();
  let je = new Vi(De, me.surface);
  ((je.frustumCulled = !1), (je.renderOrder = 1));
  let Me = new Vi(Oe, me.reflection);
  ((Me.frustumCulled = !1), fe.ssrScene.add(Me));
  let Ne = {
    drops: Y($.taaDrops),
    fish: Y($.taaFish),
    water: fe.dof.waterReactive,
    insects: Y($.taaInsects),
  };
  (fe.markReactive(he.mesh, Ne.drops), fe.markReactive(ye.mesh, Ne.fish));
  let Pe = new Vi(Ce, me.sides);
  ((Pe.frustumCulled = !1), (Pe.renderOrder = 2), Ce.computeBoundingBox());
  let Fe = Ce.boundingBox.min.y,
    Ie = Ce.boundingBox.max.y + 2,
    Le = NR.L / 2,
    Re = [
      [-Le, -Le, Le, -Le],
      [Le, -Le, Le, Le],
      [-Le, Le, Le, Le],
      [-Le, -Le, -Le, Le],
    ].map(([e, t, n, r]) => new Or(new N(e - 0.5, Fe, t - 0.5), new N(n + 0.5, Ie, r + 0.5))),
    ze = [(e) => e.z < -Le, (e) => e.x > Le, (e) => e.z > Le, (e) => e.x < -Le],
    Be = new _a(),
    Ve = new An(),
    He = new N();
  ((fe.state.cropWater = () => {
    (Ve.multiplyMatrices(d.projectionMatrix, d.matrixWorldInverse), Be.setFromProjectionMatrix(Ve, ht));
    let e = fe.state.warmAll ? null : Be,
      t = mZ(De, e);
    return (mZ(Oe, e), fe.state.warmAll || (t && je.visible));
  }),
    (fe.state.wallsVisible = () => {
      if (!Pe.visible) return !1;
      if (fe.state.warmAll) return !0;
      (He.setFromMatrixPosition(d.matrixWorld),
        Ve.multiplyMatrices(d.projectionMatrix, d.matrixWorldInverse),
        Be.setFromProjectionMatrix(Ve));
      for (let e = 0; e < 4; e++) if (ze[e](He) && Be.intersectsBox(Re[e])) return !0;
      return !1;
    }));
  let Ue = new Vi(Ce, me.sidesRays);
  ((Ue.frustumCulled = !1), fe.raysScene.add(Ue), await T0.step(`the duck, insects and sound`));
  let We = new hJ(x.duck, de, ie, E.U);
  (fe.trackDuck(We.mesh), e && (JH(We), _1(document.getElementById(`touch`))));
  let Ge = OZ(E, le, M, j, We, O, ee.patches),
    Ke = jZ(ie),
    qe = (() => {
      let e = document.getElementById(`sound`),
        t = e.querySelector(`button`),
        n = e.querySelector(`input`),
        r = $.volume > 0 ? $.volume : 0.6,
        i = () => {
          let r = $.sound && $.volume > 0;
          (t.setAttribute(`aria-pressed`, String(r)),
            t.setAttribute(`aria-label`, r ? `sound on` : `sound off`),
            (e.title = r ? `sound on` : `sound off`),
            (n.value = $.volume),
            (e.hidden = !1));
        };
      return (
        t.addEventListener(`click`, () => {
          ($.sound && $.volume > 0
            ? ((r = $.volume), ($.volume = 0), ($.sound = !1))
            : (($.volume = r), ($.sound = !0)),
            i(),
            t.blur());
        }),
        n.addEventListener(`input`, () => {
          (($.volume = +n.value), ($.sound = $.volume > 0), $.volume > 0 && (r = $.volume), i());
        }),
        n.addEventListener(`keydown`, (e) => e.stopPropagation()),
        n.addEventListener(`change`, () => n.blur()),
        i(),
        g1(e),
        i
      );
    })();
  e || y1(document.getElementById(`info`), document.getElementById(`info-box`));
  let Je = ZZ(E, M, le, ee, k),
    Ye = KZ(E, M, le, k, ee, ae),
    Xe = tQ(E, le, M, ie, j),
    Ze = KY(),
    Qe = () => {
      let e = [],
        t = T,
        n = Ze.uniforms.A.array,
        r = Ze.uniforms.B.array,
        i = Ze.uniforms.half;
      if (t.y < 0.05 || !$.clouds) return e;
      let a = Math.hypot(t.x, t.z) / t.y,
        o = Ze.uniforms.fade.value;
      for (let s = 0; s < n.length; s++) {
        let c = n[s];
        if (c.w <= 0) continue;
        let l = an.smoothstep(i - Math.max(Math.abs(c.x), Math.abs(c.z)), 0, o),
          u = r[s].x * l;
        if (u < 0.01) continue;
        let d = (c.y - 0.5) / t.y,
          f = c.x - t.x * d,
          p = c.z - t.z * d,
          m = c.w * (1 + 0.62 * a) + 2;
        Math.abs(f) < i + m && Math.abs(p) < i + m && e.push({ x: c.x, y: c.y, z: c.z, R: c.w, vis: u });
      }
      return e;
    };
  (fe.setClouds(Ze),
    console.info(`alghe: ${Je.count} foglie di posidonia, ${Je.nBalls} egagropili`),
    console.info(
      `insetti: ${Ge.homes.swarms.length} sciami di moscerini, ${Ge.homes.patches.length} zone di mosche`,
    ));
  for (let e of [je, Pe, he.mesh, ge.mesh]) e.layers.set(2);
  (u.add(
    Se,
    we,
    Ee,
    je,
    Pe,
    We.mesh,
    he.mesh,
    ge.mesh,
    ye.mesh,
    be.mesh,
    Ge.mesh,
    Je.group,
    Ye.mesh,
    Xe.mesh,
    ve.mesh,
  ),
    fe.markReactive(Ge.mesh, Ne.insects),
    fe.markReactive(ve.mesh, Ne.insects));
  let $e = l.domElement;
  ($e.addEventListener(
    `pointerdown`,
    (e) => {
      e.shiftKey && Object.defineProperty(e, "shiftKey", { value: !1 });
    },
    { capture: !0 },
  ),
    $e.addEventListener(
      `wheel`,
      (e) => {
        e.shiftKey &&
          e.deltaY === 0 &&
          e.deltaX !== 0 &&
          Object.defineProperty(e, "deltaY", { value: e.deltaX });
      },
      { capture: !0, passive: !0 },
    ),
    (f = new II(d, $e)),
    (f.enableDamping = !0),
    (f.maxPolarAngle = Math.PI * 0.49),
    (f.maxDistance = 130),
    p(),
    f.target.set(We.position.x, We.position.y + We.centerHeight, We.position.z));
  let et = new N(),
    tt = E.U.sunColor.value.clone();
  function nt({ environment: e = !0 } = {}) {
    if (E.useHDR()) {
      $.sunElevation = E.hdrInfo.elevationDeg;
      let e = E.hdrInfo.sunColor,
        t = Math.max(e[0], e[1], e[2]);
      E.U.sunColor.value.setRGB(e[0] / t, e[1] / t, e[2] / t);
    } else E.U.sunColor.value.copy(tt);
    (N0(T), E.U.sunDir.value.copy(T), M.bake(T), e && E.updateEnvironment(T));
  }
  (await T0.step(`sun and shadows`), nt({ environment: !1 }));
  let rt = { fps: 0, fps30: 0, cpu: 0, gpuCompute: 0, gpuRender: 0, substeps: 0, ev: null },
    it = { f: new Float64Array(60), s: new Float64Array(60), i: 0 },
    at = oQ({
      R: E,
      sim: oe,
      ocean2d: re,
      pipeline: fe,
      objects: {
        terrain: Se,
        section: we,
        plinth: Ee,
        waterSurface: je,
        waterSides: Pe,
        waterSidesRays: Ue,
        background: xe,
        character: We.mesh,
        wrack: Je.group,
        strand: Ye.mesh,
        crabs: Xe.mesh,
        gulls: ve.mesh,
        clouds: Ze,
        particles: he,
        fish: ye,
        grass: be,
        insects: Ge,
        mist: ge,
        wake: se,
      },
    }),
    ot = aU({ U: E.U, pipeline: fe, perf: at, caustics: ce, fish: ye, insects: Ge, clouds: Ze });
  T0.chosen || (await T0.ready());
  let st = await t;
  (Ke.start(), ot.apply(st, !0));
  async function ct(e, t = null) {
    if (E.detailBoil) return;
    if (e !== `high`) {
      E.setDetail(null) && T0.note(`detail texture rg8 (${e}): bore boil not baked`);
      return;
    }
    let n = performance.now(),
      [r, i] = await Promise.all([
        (t ?? M0(`boil`)).within(j0),
        E.detailCPU ? null : M0(`detail`).within(j0),
      ]),
      a = performance.now() - n;
    E.setDetail(r, i?.data);
    let o = (e) => (e.where === `worker` ? `from a worker` : `computed ${e.where}`),
      s = `bore boil ${o(r)} in ${r.ms.toFixed(0)} ms${i ? ` (detail again ${o(i)} in ${i.ms.toFixed(0)} ms)` : ``}, waited ${a.toFixed(0)} ms, packed rgba8 in ${E.packMs.toFixed(1)} ms`;
    T0.note(s);
  }
  await T0.step(`terrain textures (${XH[st]})`);
  let lt = await x.terrainTextures;
  for (let e of [`sand`, `grass`, `rock`])
    ((E.T[`${e}AR`].value = lt[e].albedo),
      (E.T[`${e}NA`].value = lt[e].normal),
      x.terrain[e].albedo.dispose(),
      x.terrain[e].normal.dispose());
  ((x.terrain = lt), E.syncVariants(), await ct(st, b));
  for (let e of [`sand`, `rock`])
    `${e}${lt[e].set.file}${lt[e].variant?.file ?? `none`}${E.T[`${e}AR`].value.layers}`;
  await T0.step(`control panel`);
  let ut = aQ({
    R: E,
    assets: x,
    character: We,
    sim: oe,
    particles: he,
    fish: ye,
    grass: be,
    insects: Ge,
    wind: O,
    wrack: Je,
    crabs: Xe,
    gulls: ve,
    clouds: Ze,
    trail: ue,
    reactive: Ne,
    pipeline: fe,
    shadow: M,
    applySun: nt,
    sunDir: T,
    renderer: l,
    stats: rt,
    perf: at,
    quality: ot,
    setTier: Wt,
    terrainGeo: k,
    waterGeo: De,
    reclipWater: ke,
    fitZoom: p,
  });
  (ut.onChange(qe), ut.hide());
  for (let e of ut.controllersRecursive()) e._listening && e.listen(!1);
  let dt = !0,
    ft = 0,
    pt = performance.now(),
    mt = 0,
    gt = 0,
    _t = 0,
    vt = 0,
    yt = !1;
  function bt() {
    n || ((yt = document.hidden), yt || ((pt = performance.now()), l.setAnimationLoop(Rt)));
  }
  document.addEventListener(`visibilitychange`, () => {
    if (document.hidden) {
      l.getAnimationLoop() === Rt && ((yt = !0), l.setAnimationLoop(null));
      return;
    }
    ((pt = performance.now()), (fe.dof.reset.value = 1), (fe.autoExposure.reset.value = 1), yt && bt());
  });
  let xt = l.hasFeature(`timestamp-query`);
  l.backend.trackTimestamp = xt && !1;
  let St = () => l.backend.trackTimestamp,
    Ct = !1,
    wt = [],
    Tt = new Set([BR.sideBlur, BR.bloom, BR.contact]),
    Et = { eta: 0, depth: 0, b: 0 },
    Dt = { y: 0, d: 0 },
    Ot = { eta: 0, depth: 0, b: 0 },
    kt = (e, t) => ((Dt.y = NR.seaLevel + ie(e, t, mt, Ot).eta), (Dt.d = Dt.y - YR(e, t)), Dt);
  function At(e) {
    let t = d.position,
      n = NR.L / 2 + 0.4;
    if (Math.abs(t.x) > n || Math.abs(t.z) > n) return;
    let r = ie(
        Math.max(-NR.L / 2, Math.min(NR.L / 2, t.x)),
        Math.max(-NR.L / 2, Math.min(NR.L / 2, t.z)),
        e,
        Et,
      ).eta,
      i = Math.max(NR.seaLevel + r, YR(t.x, t.z)) + 0.5;
    t.y < i && (t.y = i);
  }
  let jt = !1,
    Mt = -1;
  function Nt(e) {
    if (!(jt || e - Mt < 0.3)) {
      if (((Mt = e), $.duckLook <= 0 || !We.swimming)) {
        We.lookTarget = null;
        return;
      }
      ((jt = !0),
        l.getArrayBufferAsync(ye.fishPos.value).then(
          (e) => {
            let t = new Float32Array(e),
              n = We.position,
              r = $.duckScale,
              i = n.x,
              a = n.y + 0.85 * r,
              o = n.z,
              s = null,
              c = $.duckLookRange * $.duckLookRange;
            for (let e = 0, n = Math.min(ye.uniforms.count.value, t.length / 4); e < n; e++) {
              let n = t[e * 4] - i,
                r = t[e * 4 + 1] - a,
                l = t[e * 4 + 2] - o,
                u = n * n + r * r + l * l;
              u < c && ((c = u), (s = e));
            }
            ((We.lookTarget =
              s === null ? null : (We.lookTarget ?? new N()).set(t[s * 4], t[s * 4 + 1], t[s * 4 + 2])),
              (jt = !1));
          },
          () => {
            jt = !1;
          },
        ));
    }
  }
  let Pt = { x: 0, z: 0, facing: 0, vx: 0, vz: 0, dx: 0, dz: 0, swimming: !1, D: 0, scale: 1, kick: 0 },
    Ft = 0,
    It = 0;
  function Lt() {
    let e = We.position,
      t = 0;
    for (let e of We.soundEvents) e.type === `splash` && (t = Math.max(t, e.strength));
    let n = We.water.eta,
      r = We.velocity.y;
    return (
      Ft > It && e.y <= n && r < -1.2 && We.swimming && (t = Math.max(t, Math.min(-r / 3, 1))),
      (Ft = e.y),
      (It = n),
      (Pt.kick = t),
      (Pt.x = e.x),
      (Pt.z = e.z),
      (Pt.facing = We.facing),
      (Pt.vx = We.relVelocity.x),
      (Pt.vz = We.relVelocity.y),
      (Pt.dx = We.driftStep.x),
      (Pt.dz = We.driftStep.y),
      (Pt.swimming = We.swimming && We.submersion > 0.01),
      (Pt.D = NR.seaLevel + We.water.eta - YR(e.x, e.z)),
      (Pt.scale = $.duckScale),
      Pt
    );
  }
  function Rt(t) {
    if (document.hidden || n) return;
    let r = performance.now(),
      i = Math.min((r - pt) / 1e3, 1),
      a = Math.min(i, 1 / 20);
    pt = r;
    let o = a * $.timeScale;
    ((mt += o), gt++);
    let s = E.U;
    ((s.time.value = mt),
      (s.dt.value = o),
      (s.frame.value = gt),
      (s.noiseShiftSim.value = (gt * 0.6180339887498949) % 1),
      (s.debugView.value = BR[$.view] ?? 0));
    let c = s.debugView.value > 0 && !Tt.has(s.debugView.value);
    if (
      ((je.material = c ? me.debugSurface : me.surface),
      O.update(o),
      s.cloudOffset.value.addScaledVector(O.uniforms.dir.value, -$.cloudsSpeed * o),
      (Je.group.visible = $.wrack),
      Je.update(),
      Ye.update(),
      Nt(mt),
      We.update(a, d, mt),
      dt || Ke.update(We, d, mt, a, f.target),
      at.state.crabs && Xe.update(o, mt, We),
      at.active.gulls ? ve.update(o, mt) : (ve.casters.count.value = 0),
      Ze.update(o, O),
      M.setCloudCasters(Qe()),
      (s.capWetLine.value = We.wetLine),
      (s.capR.value = We.radius),
      be.uniforms.duckMotion.value.copy(We.horizontalVelocity).clampLength(0, 3.8).multiplyScalar(0.12),
      $.followCharacter)
    ) {
      let e = 1 - an.smoothstep(f.getDistance(), 3.4, 5),
        t = 0.045 * e;
      (et.set(
        We.position.x + t * We.horizontalVelocity.x,
        We.position.y + We.centerHeight,
        We.position.z + t * We.horizontalVelocity.y,
      ),
        et.sub(f.target).multiplyScalar(1 - Math.exp(-a * (6 + 22 * e))),
        f.target.add(et),
        d.position.add(et));
    }
    (f.update(),
      At(mt),
      fe.setFocus($.dofAutoFocus ? d.position.distanceTo(f.target) + $.dofFocusOffset : $.dofFocus),
      xe.position.copy(d.position),
      at.enforce(),
      ot.update(a),
      ot.enforce(),
      be.syncPalette());
    let u = at.active;
    if (
      (u.strand || (ae.field.count.value = 0),
      M.syncTufts(u, nU.grassTuftGap),
      (wt.length = 0),
      u.duckShadow || fe.state.warmAll ? (M.updateDuckMap(), wt.push(M.duckMapNode)) : M.skipDuckMap(),
      u.rockSpray && u.spray)
    )
      for (let e of _e.update()) he.burst(e.x, e.y, e.z, e.nx, e.nz, e.v, NX.rock, e.n);
    if ((u.duckSplash && he.splashes(We, kt), u.spray)) for (let e of he.prepare(o, We, f.target)) wt.push(e);
    else he.clearBursts();
    if ((u.mist && (ge.update(o, mt), ge.prepare(d, fe.size, o)), u.duckWake)) {
      if ((o > 0 && se.update(o, Lt(), nU.wakeEvery)) || fe.state.warmAll) for (let e of se.nodes) wt.push(e);
      ((s.wakeOn.value = se.fade), (s.wakeSrc.value = se.source));
    }
    if (
      ((oe.ringGain = u.duckWake ? 1 - (1 - nU.ringsWithWake) * se.source : 1),
      (oe.ringsShown = u.duckRings),
      u.fish && wt.push(ye.step()),
      ((u.wrack && $.wrack && o > 0) || fe.state.warmAll) && wt.push(Je.step),
      u.grass && u.grassCompute)
    )
      for (let e of be.prepare(d)) wt.push(e);
    if (u.insects) for (let e of Ge.prepare(o, d, fe.size)) wt.push(e);
    (oe.update(o, We, wt, fe.state.warmAll),
      gt % nU.causticsEvery === 0 &&
        u.caustics &&
        (d.updateMatrixWorld(), ce.render({ shafts: fe.state.wallsVisible() })),
      u.trail && ue.update(o, We, gt),
      fe.render(),
      t !== void 0 && ((_t += i), vt++));
    let p = performance.now() - r;
    if (((rt.cpu = rt.cpu * 0.9 + p * 0.1), (rt.substeps = oe.lastSubsteps), _t > 0.5)) {
      ((rt.fps = vt / _t), (it.f[it.i] = vt), (it.s[it.i] = _t), (it.i = (it.i + 1) % 60));
      let t = 0,
        n = 0;
      for (let e = 0; e < 60; e++) ((t += it.f[e]), (n += it.s[e]));
      ((rt.fps30 = t / n),
        (_t = 0),
        (vt = 0),
        Bt?.update(rt),
        !e &&
          S0 &&
          fe.readExposure().then((e) => {
            rt.ev = e ? e.ev : null;
          }));
    }
    if (
      (St() &&
        gt % 10 == 0 &&
        !Ct &&
        ((Ct = !0),
        Promise.all([l.resolveTimestampsAsync(`compute`), l.resolveTimestampsAsync(`render`)]).then(
          ([e, t]) => {
            (typeof e == `number` && (rt.gpuCompute = e),
              typeof t == `number` && (rt.gpuRender = t),
              (Ct = !1));
          },
          () => {
            Ct = !1;
          },
        )),
      S0)
    ) {
      if (gt % 10 == 0 && !dt && e)
        x0.textContent =
          performance.now() - ft < 9e3
            ? `drag: look around · pinch: zoom`
            : `${rt.fps.toFixed(0)} fps · ${ot.describe()}\nlast 30 s: ${rt.fps30.toFixed(1)} fps`;
      else if (gt % 10 == 0 && !dt) {
        let e = We.water;
        x0.textContent =
          `${rt.fps.toFixed(0)} fps (30 s ${rt.fps30.toFixed(1)})   cpu ${rt.cpu.toFixed(2)} ms` +
          (St()
            ? `   gpu compute ${rt.gpuCompute.toFixed(2)} ms   gpu render ${rt.gpuRender.toFixed(2)} ms`
            : ``) +
          `\nsim ${FR.N}² @ ${(($.simWorld / FR.N) * 100).toFixed(1)} cm, ${rt.substeps} substep/frame\nsubmersion ${(We.submersion * 100).toFixed(0)}%   eta ${e.eta.toFixed(2)} m   depth ${e.depth.toFixed(2)} m   b ${(e.b ?? 0).toFixed(2)}` +
          (rt.ev == null ? `` : `\nauto exposure ${rt.ev >= 0 ? `+` : ``}${rt.ev.toFixed(2)} EV`) +
          `\nquality ${ot.describe()}\ngait ${We.gaitInfo()}\nWASD/arrows: move   Shift: run   Space: fly   Q: quack   mouse: orbit`;
      }
    }
  }
  let zt = {
    gpuErrors: n0,
    terrainHeight: YR,
    gui: ut,
    sunDir: T,
    scene: u,
    renderer: l,
    pipeline: fe,
    shadow: M,
    sim: oe,
    ocean2d: re,
    wake: se,
    caustics: ce,
    particles: he,
    mist: ge,
    fish: ye,
    grass: be,
    insects: Ge,
    wind: O,
    wrack: Je,
    crabs: Xe,
    gulls: ve,
    clouds: Ze,
    trail: ue,
    R: E,
    character: We,
    camera: d,
    controls: f,
    params: $,
    frame: Rt,
    audio: Ke,
    perf: at,
    quality: ot,
    fixClock: null,
    reclipWater: ke,
    swellCPU: ie,
  };
  zt.resume = bt;
  let Bt = null;
  if (S0) {
    let [e, { createReport: t }] = await Promise.all([
      b0(() => import(`./bench-D6Yba8-K.js`), []),
      b0(() => import(`./report-DLd-97k6.js`), __vite__mapDeps([0, 1])),
    ]);
    (e.autoBench,
      (zt.bench = e.createBench(zt)),
      (Bt = t({
        container: document.getElementById(`hud`),
        renderer: l,
        resume: bt,
        bench: zt.bench,
        perf: at,
        quality: ot,
        timestamps: xt,
        grass: be,
        meshes: { terrain: k, water: De },
      })),
      (zt.report = Bt));
  }
  let Vt = l.domElement;
  async function Ht() {
    Vt.style.visibility = `hidden`;
    let e = performance.now();
    fe.state.warmAll = !0;
    let t;
    try {
      t = await RZ(
        l,
        Rt,
        (e, t) => {
          T0.progress(`compiling shaders ${e}/${t}`);
        },
        [...fe.warmVariants(), ...(We.goggles ? [We.goggles.warmVariant] : [])],
      );
    } finally {
      fe.state.warmAll = !1;
    }
    ((zt.warmUp = {
      tier: ot.tier,
      pipelines: t,
      ms: performance.now() - e,
      phases: RZ.phases,
      gpuWait: RZ.gpuWait,
    }),
      console.info(
        `shader (${ot.tier}): ${t} pipeline compilate in asincrono in ${zt.warmUp.ms.toFixed(0)} ms` +
          (RZ.gpuWait ? ` (${RZ.gpuWait.toFixed(0)} ms ad aspettare la GPU)` : ``),
      ),
      (fe.dof.reset.value = 1),
      (fe.autoExposure.reset.value = 1),
      await LZ(),
      ue.reset(),
      se.reset(),
      Rt(),
      await l.backend.device.queue.onSubmittedWorkDone(),
      (Vt.style.visibility = ``));
  }
  let Ut = Promise.resolve();
  function Wt(e) {
    return (
      (Ut = Ut.then(async () => {
        e !== ot.tier &&
          ((yt = !1),
          l.setAnimationLoop(null),
          T0.busy(`compiling shaders for ${XH[e] ?? e}`),
          await ct(e),
          ot.apply(e),
          await Ht(),
          T0.done(),
          bt());
      }).catch((e) => {
        (console.error(e), E0(String(e?.stack || e), !0));
      })),
      Ut
    );
  }
  (await T0.step(`compiling shaders`),
    await Ht(),
    (zt.boot = T0.timings),
    v(),
    T0.done(),
    Ke.preload(),
    console.info(`avvio: ${T0.timings.map((e) => `${e.step} ${e.ms.toFixed(0)} ms`).join(`, `)}`),
    ut.controllersRecursive().forEach((e) => e.updateDisplay()),
    (dt = !1),
    (pt = performance.now()),
    (ft = pt),
    S0 ||
      v1(
        e
          ? `Drag: look around · pinch: zoom`
          : `WASD or arrows: move · Shift: run
Space: fly · Q: quack · mouse: look around`,
        { touch: e },
      ),
    bt());
}
(x1(),
  P0().catch((e) => {
    (console.error(e), E0(String(e?.stack || e), !0));
  }));
export { e as i, nU as n, qH as r, RZ as t };
