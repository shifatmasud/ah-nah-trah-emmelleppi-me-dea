// bytes 1155605-1155821 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function CU(e, t) {
  let n = QR(e, t),
    r = Math.min(Math.max((n - 0.03) / 0.37, 0), 1);
  return $.printThin + (1 - $.printThin) * r * r * (3 - 2 * r);
}
var wU = 2048,
  TU = (e) => e.mul(0.001).sqrt(),
  EU = (e) => e.mul(e.greaterThan(0).select(e.mul(1e3), 1)),
  DU = 256,
  OU = 4;
