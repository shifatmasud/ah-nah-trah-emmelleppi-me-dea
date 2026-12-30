// bytes 1172891-1175935 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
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
