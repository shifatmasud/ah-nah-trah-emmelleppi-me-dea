// bytes 1553152-1570200 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function G1(e, { panel: t = null, reduced: n = !1 } = {}) {
  let r = document.createElement(`canvas`);
  r.className = `stage`;
  let i = r.getContext(`webgl2`, {
    alpha: !0,
    premultipliedAlpha: !0,
    antialias: !0,
    depth: !1,
    stencil: !1,
    powerPreference: `low-power`,
  });
  if (!i) return null;
  e.prepend(r);
  let a = (e, t) => {
      let n = i.createShader(e);
      if ((i.shaderSource(n, t), i.compileShader(n), !i.getShaderParameter(n, i.COMPILE_STATUS)))
        throw Error(i.getShaderInfoLog(n));
      return n;
    },
    o = (e, t, n) => {
      let r = i.createProgram();
      if (
        (i.attachShader(r, a(i.VERTEX_SHADER, e)),
        i.attachShader(r, a(i.FRAGMENT_SHADER, t)),
        i.linkProgram(r),
        !i.getProgramParameter(r, i.LINK_STATUS))
      )
        throw Error(i.getProgramInfoLog(r));
      let o = {};
      for (let e of n) o[e] = i.getUniformLocation(r, e);
      return [r, o];
    },
    [s, c] = o(S1, C1, [
      `uRes`,
      `uUv`,
      `uRectMin`,
      `uRectMax`,
      `uAnchor`,
      `uPos`,
      `uPivot`,
      `uShift`,
      `uRot`,
      `uScaleX`,
      `uTex`,
      `uMode`,
      `uColor`,
      `uBias`,
      `uLight`,
      `uPx`,
      `uSpot`,
    ]),
    [l, u] = o(w1, T1, [`uRes`, `uColor`, `uLight`, `uPx`, `uSpot`]),
    d = i.createVertexArray();
  i.bindVertexArray(d);
  let f = i.createBuffer();
  (i.bindBuffer(i.ARRAY_BUFFER, f),
    i.bufferData(i.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), i.STATIC_DRAW));
  let p = i.getAttribLocation(s, `aCorner`);
  (i.enableVertexAttribArray(p), i.vertexAttribPointer(p, 2, i.FLOAT, !1, 0, 0));
  let m = i.createVertexArray();
  i.bindVertexArray(m);
  let h = i.createBuffer();
  i.bindBuffer(i.ARRAY_BUFFER, h);
  let g = i.getAttribLocation(l, `aPos`);
  (i.enableVertexAttribArray(g), i.vertexAttribPointer(g, 2, i.FLOAT, !1, 0, 0));
  let _ = new Float32Array(1024);
  (i.bindVertexArray(d),
    i.useProgram(s),
    i.enable(i.BLEND),
    i.blendFunc(i.ONE, i.ONE_MINUS_SRC_ALPHA),
    i.uniform1i(c.uTex, 0));
  let v = 0,
    y = 0,
    b = 1,
    x = null,
    S = {},
    C = [],
    w = {},
    T = {},
    E = {},
    D = (e, t, n, r) => {
      let i = Math.max(1, Math.ceil(n / R1)),
        a = Math.max(1, Math.ceil(r / R1)),
        o = document.createElement(`canvas`);
      ((o.width = i), (o.height = a));
      let s = o.getContext(`2d`, { willReadFrequently: !0 });
      s.drawImage(t, 0, 0, i, a);
      let c = s.getImageData(0, 0, i, a).data,
        l = new Uint8Array(i * a);
      for (let e = 0; e < l.length; e++) l[e] = c[e * 4 + 3];
      E[e] = { mw: i, mh: a, a: l };
    },
    O = (e, t, n = i.CLAMP_TO_EDGE) => {
      (i.bindTexture(i.TEXTURE_2D, e),
        i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0),
        i.texImage2D(i.TEXTURE_2D, 0, i.RGBA, i.RGBA, i.UNSIGNED_BYTE, t),
        i.generateMipmap(i.TEXTURE_2D),
        i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, i.LINEAR_MIPMAP_LINEAR),
        i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MAG_FILTER, i.LINEAR),
        i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_S, i.CLAMP_TO_EDGE),
        i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_T, n));
    },
    k = (e, t) => {
      let n = t.c;
      (L1.includes(e) || D(e, n, t.w, t.h), O((w[e] ??= i.createTexture()), n), (n.width = n.height = 0));
    },
    A = null,
    j = () => (A || O((A = i.createTexture()), o$(), i.REPEAT), A),
    ee = (e) => {
      let t = (S[e] = o1(e, x, b));
      ((x[e].w = t.w), (x[e].h = t.h), k(e, t));
    },
    M = (e) => {
      if (!S[e] || n) return;
      let t = o1(e, x, b, 1);
      (O((T[e] ??= i.createTexture()), t.c), (t.c.width = t.c.height = 0));
    },
    te = (e, t) => {
      let n = F1[e];
      return !n || !T[e] ? w[e] : (t + I1(e) * n[0]) % n[0] < n[1] ? T[e] : w[e];
    },
    ne = null,
    re = null,
    ie = null,
    ae = 0,
    oe = (e, n) => {
      if (!t || e < 40 || n < 40) return;
      (ue[0] > 10 &&
        (t.style.setProperty(`--chip`, `url(${l1(ue[0], ue[1], `#fff6dc`, b, 3)})`),
        t.style.setProperty(`--chip-on`, `url(${l1(ue[0], ue[1], `#ffb030`, b, 4)})`)),
        de[0] > 10 && t.style.setProperty(`--start`, `url(${l1(de[0], de[1], `#e8322a`, b, 5)})`),
        t.style.setProperty(`--wood`, `url(${c$()})`));
      let r = ++ae,
        i = c1(e, n, b);
      i.c.toBlob((e) => {
        ((i.c.width = i.c.height = 0),
          e &&
            r === ae &&
            !se &&
            (ie && URL.revokeObjectURL(ie),
            (ie = URL.createObjectURL(e)),
            t.style.setProperty(`--board`, `url(${ie})`),
            t.classList.add(`boarded`)));
      });
    },
    se = !1,
    ce = 0,
    le = 0,
    ue = [0, 0],
    de = [0, 0],
    fe = () => {
      let e = C.shift();
      e === `board` ? oe(ce, le) : e.endsWith(`#2`) ? M(e.slice(0, -2)) : ee(e);
    };
  function pe(n = !1) {
    ((v = Math.max(1, e.clientWidth)), (y = Math.max(1, e.clientHeight)));
    let a = matchMedia(`(pointer: coarse)`).matches;
    if (
      ((b = Math.min(devicePixelRatio || 1, a ? 1.5 : 2)),
      (r.width = Math.round(v * b)),
      (r.height = Math.round(y * b)),
      t)
    ) {
      let n = e.classList.contains(`choose`);
      (e.classList.add(`choose`), (le = t.offsetHeight), (ce = t.offsetWidth));
      let r = t.querySelector(`.tiers label > span`),
        i = t.querySelector(`button`);
      ((ue = r ? [r.offsetWidth, r.offsetHeight] : ue),
        (de = i ? [i.offsetWidth, i.offsetHeight] : de),
        n || e.classList.remove(`choose`));
    }
    ((x = A1(v, y, le)), (S = {}));
    for (let e in me) delete me[e];
    for (let e in T) (i.deleteTexture(T[e]), delete T[e]);
    if (((C = [...P1, ...M1, `board`, ...Object.keys(F1).map((e) => e + `#2`)]), n))
      for (let e = Se === null ? P1.length : C.length; e > 0; e--) fe();
  }
  let me = {},
    he = {},
    ge = {},
    _e = { x: 0, y: 0, tx: 0, ty: 0, vx: 0 },
    ve = performance.now(),
    ye = 0,
    be = `loadA`,
    xe = 0,
    Se = null,
    Ce = 0,
    we = 0,
    Te = null,
    Ee = () => (performance.now() - ve) / 1e3,
    De = (e) => {
      if (((be = e), (xe = Ee()), (Ce = we), e === `landing`)) for (Se = xe; C.length;) fe();
      e === `loadB` && (Ue = (((1.2 - xe) % 6) + 6) % 6);
    };
  function Oe(e) {
    let t = e.touches ? e.touches[0] : e;
    t && ((_e.tx = (t.clientX / v - 0.5) * 2), (_e.ty = (t.clientY / y - 0.5) * 2));
  }
  function ke(e) {
    e.gamma != null &&
      ((_e.tx = Math.max(-1, Math.min(1, e.gamma / 25))),
      (_e.ty = Math.max(-1, Math.min(1, (e.beta - 45) / 25))));
  }
  n ||
    (addEventListener(`pointermove`, Oe, { passive: !0 }),
    addEventListener(`touchmove`, Oe, { passive: !0 }),
    addEventListener(`deviceorientation`, ke, { passive: !0 }));
  let Ae = 0,
    je = () => {
      (clearTimeout(Ae),
        (Ae = setTimeout(() => {
          (Math.abs(e.clientWidth - v) > 2 || Math.abs(e.clientHeight - y) > 2) && pe(!0);
        }, 200)));
    };
  addEventListener(`resize`, je);
  let Me = (e) => x[e]?.motion === `hang`;
  function Ne(e) {
    let t = x[e],
      n = S[e]?.strings;
    if (!n) return null;
    let r = me[e];
    if (r && r.n === n.length && r.w === t.w) return r;
    let i = [t.w / 2, t.h / 2],
      a = t.x - t.ax * t.w,
      o = t.y - t.ay * t.h,
      s = U1(y),
      c = n.map(([e]) => [a + e, s]),
      l = n.map(([, e]) => o + e - s);
    return (
      (r = me[e] =
        {
          x: 0,
          y: H1.g / (H1.ks * n.length),
          vx: 0,
          vy: 0,
          a: 0,
          va: 0,
          kicked: -1,
          n: n.length,
          w: t.w,
          c: i,
          q: n.map((e) => [...e]),
          com: [a + i[0], o + i[1]],
          A: c,
          len: l,
          I: (t.w * t.w + t.h * t.h) / 12,
        }),
      r
    );
  }
  let Pe = (e, t) => W1(e.a, t[0] - e.c[0], t[1] - e.c[1]);
  function Fe(e, t, n, r) {
    let [i, a] = Pe(e, t);
    ((e.vx += n), (e.vy += r), (e.va += (i * r - a * n) / e.I));
  }
  function Ie(e, t, n, r) {
    let i = Math.max(1, Math.ceil(t / H1.step)),
      a = t / i;
    for (let t = 0; t < i; t++) {
      let t = n,
        i = H1.g,
        o = -(e.n > 1 ? H1.twist : H1.twist1) * e.a * e.I,
        s = e.com[0] + e.x,
        c = e.com[1] + e.y;
      for (let n = 0; n < e.n; n++) {
        let [r, a] = Pe(e, e.q[n]),
          l = s + r - e.A[n][0],
          u = c + a - e.A[n][1],
          d = Math.hypot(l, u) || 1;
        if (d <= e.len[n]) continue;
        let f = l / d,
          p = u / d,
          m = (e.vx - e.va * a) * f + (e.vy + e.va * r) * p,
          h = Math.max(0, H1.ks * (d - e.len[n]) + H1.cs * m);
        ((t -= h * f), (i -= h * p), (o += r * (-h * p) - a * (-h * f)));
      }
      if (r) {
        let [n, a] = Pe(e, r.q),
          l = H1.drag * (r.x - s - n) - H1.dragDamp * (e.vx - e.va * a),
          u = H1.drag * (r.y - c - a) - H1.dragDamp * (e.vy + e.va * n),
          d = Math.hypot(l, u);
        (d > H1.dragMax && ((l *= H1.dragMax / d), (u *= H1.dragMax / d)),
          (t += l),
          (i += u),
          (o += (n * u - a * l) * H1.dragTurn));
      }
      let l = Math.exp(-H1.air * a),
        u = Math.exp(-H1.spin * a);
      ((e.vx = (e.vx + t * a) * l),
        (e.vy = (e.vy + i * a) * l),
        (e.va = (e.va + (o / e.I) * a) * u),
        (e.x += e.vx * a),
        (e.y += e.vy * a),
        (e.a += e.va * a),
        Math.abs(e.a) > H1.maxTilt && ((e.a = Math.sign(e.a) * H1.maxTilt), (e.va = 0)));
    }
  }
  let Le = {},
    Re = 0,
    ze = null,
    Be = null,
    Ve = -1,
    He = 0,
    Ue = 0.8,
    We = 0,
    Ge = null;
  function Ke(e, t, n) {
    let r = x[e],
      i = Le[e];
    if (!i || i.f !== Re || Math.abs(i.scaleX) < 0.15) return null;
    let a = Math.cos(i.rot),
      o = Math.sin(i.rot),
      s = t - i.x - i.sx - i.pv[0],
      c = n - i.y - i.sy - i.pv[1];
    return [(a * s + o * c) / i.scaleX + i.pv[0] + r.ax * r.w, -o * s + a * c + i.pv[1] + r.ay * r.h];
  }
  function qe(e, t) {
    for (let n = x.order.length - 1; n >= 0; n--) {
      let r = x.order[n];
      if (L1.includes(r)) continue;
      let i = Ke(r, e, t),
        a = x[r];
      if (!i || i[0] < 0 || i[1] < 0 || i[0] >= a.w || i[1] >= a.h) continue;
      let o = E[r];
      if (
        !o ||
        o.a[Math.min(o.mh - 1, Math.floor(i[1] / R1)) * o.mw + Math.min(o.mw - 1, Math.floor(i[0] / R1))] > 70
      )
        return r;
    }
    return null;
  }
  function Je(e) {
    let t = (he[e] ??= { x: 0, y: 0, vx: 0, vy: 0 });
    e === `peek`
      ? ((Ve = Ee()), (t.vy -= 110))
      : e === `crab`
        ? ((t.vx += (Math.random() < 0.5 ? -1 : 1) * 260), (t.vy -= 50))
        : e === `duck`
          ? (t.vy -= 190)
          : (t.vy -= e === `dune` ? 50 : x[e].h > y * 0.2 ? 80 : 140);
  }
  function Ye(e) {
    if (n || be === `reveal` || ze) return;
    let t = qe(e.clientX, e.clientY);
    if (t) {
      if ((e.preventDefault(), !Me(t) || !Ne(t))) return Je(t);
      ((ze = {
        name: t,
        id: e.pointerId,
        q: Ke(t, e.clientX, e.clientY),
        px: e.clientX,
        py: e.clientY,
        x0: e.clientX,
        y0: e.clientY,
        t0: Ee(),
        moved: !1,
      }),
        r.setPointerCapture?.(e.pointerId),
        (r.style.cursor = `grabbing`));
    }
  }
  function Xe(e) {
    if (ze && e.pointerId === ze.id) {
      ((ze.px = e.clientX),
        (ze.py = e.clientY),
        Math.hypot(ze.px - ze.x0, ze.py - ze.y0) > 6 && (ze.moved = !0));
      return;
    }
    if (n || be === `reveal`) return;
    let t = qe(e.clientX, e.clientY);
    e.pointerType === `mouse` && (r.style.cursor = t ? (Me(t) ? `grab` : `pointer`) : ``);
    let i = Be;
    if (((Be = { x: e.clientX, y: e.clientY, t: e.timeStamp }), !t || !Me(t) || !i)) return;
    let a = (e.timeStamp - i.t) / 1e3,
      o = Ne(t),
      s = Ke(t, e.clientX, e.clientY);
    if (a <= 0 || a > 0.1 || !o || !s) return;
    let c = (e) => Math.max(-H1.brushMax, Math.min(H1.brushMax, e * H1.brush));
    Fe(o, s, c((e.clientX - i.x) / a), c((e.clientY - i.y) / a) * 0.5);
  }
  function Ze(e) {
    if (ze && e.pointerId === ze.id) {
      if (!ze.moved && Ee() - ze.t0 < 0.35) {
        let e = Ne(ze.name);
        e && ze.q && Fe(e, ze.q, ze.q[0] < e.c[0] ? H1.tap : -H1.tap, 0);
      }
      (r.releasePointerCapture?.(e.pointerId), (r.style.cursor = ``), (ze = null));
    }
  }
  n ||
    (r.addEventListener(`pointerdown`, Ye),
    r.addEventListener(`pointermove`, Xe),
    r.addEventListener(`pointerup`, Ze),
    r.addEventListener(`pointercancel`, Ze));
  let Qe = (e) =>
    ({
      top: [0, -(e.y + e.h * 1.4 + 60)],
      bottom: [0, y - e.y + e.h * 1.2 + 60],
      left: [-(e.x + e.w + 60), 0],
      right: [v - e.x + e.w + 60, 0],
    })[e.from] ?? [0, 0];
  function $e(e, t, n, r, a, o, s, l, u, { bias: d = 0, t: f = null, uv: p = null } = {}) {
    (i.uniform4f(c.uUv, ...(p ?? [0, 0, e.w, e.h])),
      i.uniform2f(c.uRectMin, t[0], t[1]),
      i.uniform2f(c.uRectMax, t[2], t[3]),
      i.uniform2f(c.uAnchor, e.ax * e.w, e.ay * e.h),
      i.uniform2f(c.uPos, s[0], s[1]),
      i.uniform2f(c.uPivot, u[0], u[1]),
      i.uniform2f(c.uShift, l[0], l[1]),
      i.uniform1f(c.uRot, a),
      i.uniform1f(c.uScaleX, o),
      i.uniform1i(c.uMode, n),
      i.uniform4f(c.uColor, r[0], r[1], r[2], r[3]),
      i.uniform1f(c.uBias, d),
      n !== 2 && i.bindTexture(i.TEXTURE_2D, f),
      i.drawArrays(i.TRIANGLE_STRIP, 0, 4));
  }
  let et = [...f$.map((e) => e / 255), 0.9],
    tt = [...d$.map((e) => e / 255), 1];
  function nt(e, t, n = 0, r = 0) {
    let a = 0;
    for (let t of e) a += (t.length - 1) * 12;
    if (!a) return;
    (_.length < a && (_ = new Float32Array(a * 2)),
      i.useProgram(l),
      i.bindVertexArray(m),
      i.bindBuffer(i.ARRAY_BUFFER, h));
    let o = t
      ? [[1.6, t]]
      : [
          [2.1, et],
          [1.1, tt],
        ];
    for (let [t, a] of o) {
      let o = 0;
      for (let i of e)
        for (let e = 0; e < i.length - 1; e++) {
          let [a, s] = i[e],
            [c, l] = i[e + 1],
            u = Math.hypot(c - a, l - s) || 1,
            d = (c - a) / u,
            f = (l - s) / u,
            p = (-f * t) / 2,
            m = (d * t) / 2,
            h = t * 0.4,
            g = a - d * h + n,
            v = s - f * h + r,
            y = c + d * h + n,
            b = l + f * h + r;
          (_.set([g + p, v + m, g - p, v - m, y + p, b + m, y + p, b + m, g - p, v - m, y - p, b - m], o),
            (o += 12));
        }
      (i.bufferData(i.ARRAY_BUFFER, _.subarray(0, o), i.STREAM_DRAW),
        i.uniform4f(u.uColor, ...a),
        i.drawArrays(i.TRIANGLES, 0, o / 2));
    }
    (i.useProgram(s), i.bindVertexArray(d));
  }
  function rt(e, t, n, r, i) {
    return r.map((n, r) => {
      let [a, o] = W1(t.rot, (n[0] - e.c[0]) * i, n[1] - e.c[1]),
        s = e.com[0] + t.ex + e.x + a + t.sx,
        c = e.com[1] + t.ey + e.y + o + t.sy,
        l = e.A[r][0] + t.ex + t.sx,
        u = e.A[r][1] + Math.min(t.ey, 0) + t.sy,
        [d, f] = Pe(e, n),
        p = Math.hypot(e.com[0] + e.x + d - e.A[r][0], e.com[1] + e.y + f - e.A[r][1]),
        m = Math.sqrt(Math.max(0, e.len[r] * e.len[r] - p * p)) * 0.45;
      if (m < 0.8)
        return [
          [l, u],
          [s, c],
        ];
      let h = s - l,
        g = c - u,
        _ = Math.hypot(h, g) || 1,
        v = n[0] < e.c[0] ? -1 : 1,
        y = (l + s) / 2 - (g / _) * m * v,
        b = (u + c) / 2 + (h / _) * m * v + m * 0.3,
        x = [];
      for (let e = 0; e <= 12; e++) {
        let t = e / 12,
          n = 1 - t;
        x.push([n * n * l + 2 * n * t * y + t * t * s, n * n * u + 2 * n * t * b + t * t * c]);
      }
      return x;
    });
  }
  function it(e, t) {
    let n = he[e];
    return n
      ? ((n.vx += (-110 * n.x - 7 * n.vx) * t),
        (n.vy += (-110 * n.y - 7 * n.vy) * t),
        (n.x += n.vx * t),
        (n.y += n.vy * t),
        Math.abs(n.x) + Math.abs(n.y) + (Math.abs(n.vx) + Math.abs(n.vy)) * 0.05 < 0.05 && delete he[e],
        n)
      : null;
  }
  let at = performance.now(),
    ot = 0,
    st = !1,
    ct = 0;
  function lt(e) {
    if (((ot = requestAnimationFrame(lt)), document.hidden)) return;
    let a = Ee();
    if ((be === `loadA` || (be === `loadB` && a - xe > 1.95)) && (st = !st)) return;
    let o = Math.min((e - at) / 1e3, 0.05);
    if (((at = e), C.length && Se === null)) {
      let e = performance.now(),
        t = C[0];
      (fe(),
        (ct += performance.now() - e),
        t === `peek` &&
          console.info(`teatrino: fondale e papera disegnati in ${ct.toFixed(0)} ms a ${v}×${y} (×${b})`),
        C.length || console.info(`teatrino: tutti i disegni ${ct.toFixed(0)} ms`));
    }
    if (P1.some((e) => !S[e])) return;
    (Ge === null && ((Ge = performance.now()), (Ue = (((0.8 - a) % 6) + 6) % 6)),
      Re++,
      (ye = Math.min(1, ye + o / 1.1)));
    let d = +(be === `landing`);
    we = n ? d : Ce + (d - Ce) * O1((a - xe) / 1.7);
    let f = n ? 0 : Math.sin(a * 0.31) * 0.25,
      p = n ? 0 : Math.sin(a * 0.23 + 1) * 0.18,
      m = _e.x + (_e.tx + f - _e.x) * Math.min(1, o * 3),
      h = _e.y + (_e.ty + p - _e.y) * Math.min(1, o * 3),
      g = (m - _e.x) / Math.max(o, 0.001),
      _ = (g - _e.vx) / Math.max(o, 0.001);
    ((_e.vx = g), (_e.x = m), (_e.y = h));
    let w = v * 0.035,
      T = y * 0.02,
      E = 1 - we,
      D = [0.5 * E + 0.42 * we + Math.sin(a * 0.4) * 0.04 * E, 0.45 * E + 0.36 * we];
    (i.viewport(0, 0, r.width, r.height), i.clearColor(0, 0, 0, 0), i.clear(i.COLOR_BUFFER_BIT));
    for (let [e, t] of [
      [u, l],
      [c, s],
    ])
      (i.useProgram(t),
        i.uniform2f(e.uRes, v, y),
        i.uniform2f(e.uPx, r.width, r.height),
        i.uniform1f(e.uLight, ye),
        i.uniform2f(e.uSpot, ...D));
    let k = be === `loadA` || be === `loadB`,
      A = be === `reveal`;
    for (let e = 0; e < x.order.length; e++) {
      let t = x.order[e],
        r = x[t];
      if (!S[t]) continue;
      let s = M1.includes(t),
        l = 0,
        u = 0,
        d = 0,
        f = 0,
        p = 0,
        m = 1,
        h = r.phase ?? e * 1.7;
      if (s) {
        if (Se === null || be === `reveal`) continue;
        let e = Qe(r),
          t;
        if (be === `landing`) {
          let e = a - Se - 0.3;
          t = n ? 0 : e < r.delay ? 1 : E1(e - r.delay);
        } else if (((t = n ? 1 : D1((a - xe - r.delay * 0.25) / z1)), t >= 1)) continue;
        ((l = e[0] * t), (u = e[1] * t));
      } else if (t === `backdrop`) {
        if (be === `reveal`) {
          let e = n ? 1 : D1((a - xe - 0.35) / 1.3);
          if (((u = -(r.h + 60) * e), e < 1)) A = !1;
          else continue;
        }
      } else if (t === `peek`) {
        if (n || ((He += (+!!k - He) * Math.min(1, o / 0.35)), He < 0.01)) continue;
        let e = (a + Ue) % 6,
          t = (k1(1.6, 2.1, e) - k1(3.9, 4.4, e)) * He;
        if (
          (Math.floor((Ve + Ue) / 6) === Math.floor((a + Ue) / 6) && (t *= 1 - k1(Ve, Ve + 0.25, a)), t <= 0)
        )
          continue;
        ((We = t),
          (d = v + r.w * (0.5 - 0.62 * t) - r.x),
          (f = Math.sin(a * 3) * 2),
          (p = Math.sin(a * 2.2) * 0.05 * t - 0.06 * t),
          (m = -1));
      }
      let g = [-_e.x * w * r.par, -_e.y * T * r.par],
        C = r.motion === `hang` ? Ne(t) : null,
        E = [0, 0];
      if (C) {
        if (!n) {
          let n = Se === null ? null : Se + 0.3 + r.delay + 0.18;
          if (n !== null && C.kicked !== n && a > n) {
            let t = e % 2 ? 1 : -1;
            ((C.vx += 30 * t), (C.va += 0.12 * t), (C.kicked = n));
          }
          let i = ze?.name === t && ze.q ? { q: ze.q, x: ze.px - l - g[0], y: ze.py - u - g[1] } : null;
          (Ie(C, o, Math.max(-400, Math.min(400, -_ * r.par * 3)) + Math.sin(a * 0.7 + h) * 5, i),
            (m =
              1 -
              0.05 * (0.5 + 0.5 * Math.sin(a * 0.7 + h)) * (t === `sign` || t.startsWith(`note`) ? 0.3 : 1)));
        }
        ((d = C.x), (f = C.y), (p = C.a), (E = [C.c[0] - r.ax * r.w, C.c[1] - r.ay * r.h]));
      } else if (!n) {
        r.motion === `wave`
          ? ((d = Math.sin(a * 0.8 + h) * v * 0.025), (f = Math.cos(a * 1.1 + h) * 3))
          : r.motion === `bob`
            ? ((f = Math.sin(a * 0.9 + h) * 2), (p = Math.sin(a * 0.7 + h) * 0.01))
            : r.motion === `duck`
              ? ((d = Math.sin(a * 0.35) * v * 0.12),
                (f = Math.sin(a * 1.9) * 5),
                (p = Math.sin(a * 1.9 + 0.7) * 0.07),
                Math.cos(a * 0.35) < 0 && (m = -1))
              : r.motion === `crab` &&
                ((d = Math.sin(a * 0.6) * v * 0.06), (f = -Math.abs(Math.sin(a * 6)) * 2));
        let e = it(t, o);
        e && ((d += e.x), (f += e.y), (p += e.vy * 4e-4));
      }
      let D = [r.x + l + d, r.y + u + f],
        ee = (Le[t] = {
          f: Re,
          x: D[0],
          y: D[1],
          rot: p,
          scaleX: m,
          sx: g[0],
          sy: g[1],
          pv: E,
          ex: l,
          ey: u,
        }),
        M = C ? rt(C, ee, r, S[t].strings, m) : null,
        ie = t === `peek` ? [] : (S[t].sticks ?? []);
      if (r.gap > 0) {
        let e = [D[0] + r.gap * 0.55, D[1] + r.gap * 0.85],
          n = [-_e.x * w * (r.par - 0.12), -_e.y * T * (r.par - 0.12)],
          i = Math.log2(Math.max(1, (r.gap * b) / 5));
        ($e(r, [0, 0, r.w, r.h], 1, [0.16, 0.08, 0.04, 0.42], p, m, e, n, E, { bias: i, t: te(t, a) }),
          $e(
            r,
            [0, 0, r.w, r.h],
            1,
            [0.1, 0.05, 0.02, 0.34],
            p,
            m,
            [D[0] + r.gap * 0.12, D[1] + r.gap * 0.22],
            n,
            E,
            { bias: Math.log2(Math.max(1, (r.gap * b) / 16)), t: te(t, a) },
          ));
        for (let [t, i] of ie)
          $e(r, [t - B1 / 2, i, t + B1 / 2, i + y], 2, [0.16, 0.08, 0.04, 0.3 * ye], p, m, e, n, E);
        M && nt(M, [0.12, 0.06, 0.02, 0.22 * ye], e[0] - D[0] + n[0] - g[0], e[1] - D[1] + n[1] - g[1]);
      }
      for (let [e, t] of ie)
        $e(r, [e - B1 / 2, t, e + B1 / 2, t + y], 0, [0, 0, 0, 0], p, m, D, g, E, {
          t: j(),
          uv: [e - B1 / 2, t, B1, V1],
        });
      let ae = S[t].front;
      if (
        (M && !ae && nt(M),
        i.uniform1f(c.uLight, ye * (1 + 0.05 * Math.sin(e * 2.3 + 1))),
        $e(r, [0, 0, r.w, r.h], 0, [0, 0, 0, 0], p, m, D, g, E, { t: te(t, a) }),
        i.uniform1f(c.uLight, ye),
        t === `peek` && We > 0.25)
      ) {
        ne ||
          ((ne = s1(Math.round(r.w * 0.95), b)),
          O((re = i.createTexture()), ne.c),
          (ne.c.width = ne.c.height = 0));
        let e = D[0] - r.w * 0.49,
          t = D[1] - r.h * 0.64,
          n = { w: ne.w, h: ne.h, ax: 0.5, ay: 1 },
          o = k1(0.25, 0.9, We),
          s = t - r.h * 0.06,
          c = [e - r.w * 0.03 - n.w * 0.5, s + (y - s + n.h * 1.3) * (1 - o)],
          l = Math.sin(a * 0.9 + 1.3) * 0.025,
          u = n.w / 2,
          d = n.h * 0.9,
          f = [c[0] + 8, c[1] + 10];
        ($e(n, [0, 0, n.w, n.h], 1, [0.16, 0.08, 0.04, 0.35], l, 1, f, g, [0, 0], { bias: 1.5, t: re }),
          $e(n, [u - B1 / 2, d, u + B1 / 2, d + y], 2, [0.16, 0.08, 0.04, 0.3 * ye], l, 1, f, g, [0, 0]),
          $e(n, [u - B1 / 2, d, u + B1 / 2, d + y], 0, [0, 0, 0, 0], l, 1, c, g, [0, 0], {
            t: j(),
            uv: [u - B1 / 2, d, B1, V1],
          }),
          $e(n, [0, 0, n.w, n.h], 0, [0, 0, 0, 0], l, 1, c, g, [0, 0], { t: re }));
      }
      ((We = t === `peek` ? 0 : We), M && ae && nt(M));
    }
    if (t) {
      let e = x.panel,
        r = (ge.panel ??= { a: 0, v: 0, kicked: !1, pulled: !1 }),
        i = y;
      if (be === `landing`) i = n ? 0 : y * (a - Se < e.delay ? 1 : E1(a - Se - e.delay));
      else if (be === `loadB`) {
        let e = (a - xe) / 1.15;
        i =
          (n ? 0 : -y * 0.07 * Math.sin(Math.min(1, e / 0.35) * Math.PI)) +
          y * D1(Math.max(0, e - 0.3) / 0.7);
      }
      !n &&
        (be === `landing` || be === `loadB`) &&
        (be === `landing` && !r.kicked && a - Se > e.delay + 0.2 && ((r.v += 0.18), (r.kicked = !0)),
        be === `loadB` && !r.pulled && ((r.v -= 0.35), (r.pulled = !0)),
        (r.v += (-7 * r.a - 1.6 * r.v + _ * 0.006) * o),
        (r.a += r.v * o));
      let s = n ? 0 : r.a + Math.sin(a * 1.3 + 0.4) * 0.006;
      ((t.style.transform = `translate(calc(-50% + ${(-_e.x * w * e.par).toFixed(1)}px), ${(i - _e.y * T * e.par).toFixed(1)}px) rotate(${s.toFixed(4)}rad)`),
        (t.style.visibility = i < y * 0.98 ? `visible` : `hidden`));
    }
    A && Te && (Te(), (Te = null));
  }
  return (
    pe(),
    (ot = requestAnimationFrame(lt)),
    {
      canvas: r,
      get shownAt() {
        return Ge;
      },
      caption() {},
      landing() {
        be === `loadA` && De(`landing`);
      },
      kick(e = 0.3) {
        ge.panel && !n && (ge.panel.v += e);
      },
      loading() {
        be === `landing` && De(`loadB`);
      },
      exit() {
        return (
          De(`reveal`),
          (ze = null),
          (r.style.cursor = ``),
          new Promise((e) => {
            ((Te = e), n && e());
          })
        );
      },
      dispose() {
        ((se = !0),
          cancelAnimationFrame(ot),
          clearTimeout(Ae),
          removeEventListener(`pointermove`, Oe),
          removeEventListener(`touchmove`, Oe),
          removeEventListener(`deviceorientation`, ke),
          removeEventListener(`resize`, je),
          r.removeEventListener(`pointerdown`, Ye),
          r.removeEventListener(`pointermove`, Xe),
          r.removeEventListener(`pointerup`, Ze),
          r.removeEventListener(`pointercancel`, Ze));
        for (let e in w) i.deleteTexture(w[e]);
        for (let e in T) i.deleteTexture(T[e]);
        (re && i.deleteTexture(re),
          A && i.deleteTexture(A),
          i.deleteBuffer(h),
          i.getExtension(`WEBGL_lose_context`)?.loseContext(),
          r.remove(),
          ie && URL.revokeObjectURL(ie),
          (ie = null),
          t?.classList.remove(`boarded`),
          t?.style.removeProperty(`--board`));
      },
    }
  );
}
var K1 = [
    [/^loading textures/, `Unpacking sand, grass and rocks`],
    [/^preparing the terrain/, `Shaping the dunes`],
    [/^baking the shore/, `Teaching the waves where the shore is`],
    [/^building the terrain/, `Building the beach`],
    [/^water, light/, `Pouring the sea`],
    [/^water surface/, `Planting grass, letting the fish in`],
    [/^the duck/, `Waking up the duck`],
    [/^sun and shadows/, `Hanging the sun`],
    [/^ready/, `Ready!`],
    [/^terrain textures/, `Fetching the sand up close`],
    [/^control panel/, `Wiring the control panel`],
    [/^compiling shaders/, `Rehearsing the shaders`],
  ],
  q1 = (e) => K1.find(([t]) => t.test(e))?.[1] ?? e;
