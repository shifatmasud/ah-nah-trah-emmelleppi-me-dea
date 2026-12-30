// bytes 11697-12183 of https://ah-nah-trah.emmelleppi.me/assets/bench-D6Yba8-K.js
async function C(e, { quality: t, renderer: n }) {
  let r = [[`grass`, `terrain`]],
    i = {
      ...y,
      sky: [
        [-4, 1.2, -14],
        [0, 17, 2],
      ],
    };
  await new Promise((e) => setTimeout(e, 5e3));
  let a = n.domElement,
    o = `${a.width}×${a.height}`;
  try {
    let n = await e({ keys: null, views: i, repeats: 3, groups: r });
    for (let e of n)
      (`${t?.tier}${o}${e.view}${e.config}${e[`frame min ms`]}${e[`frame p25 ms`]}`,
        e[`cost ≈ ms`] === `` || `${e[`cost ≈ ms`]}`);
  } catch (e) {
    `${e?.message ?? e}`;
  }
}
export { l as BENCH_AT, c as BLOCK, C as autoBench, S as createBench, o as t };
