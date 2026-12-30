// bytes 1570200-1570630 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function J1(e, t, n, r = {}, i = t) {
  e.textContent = ``;
  let a = document.createElement(`span`);
  ((a.className = `sr`), (a.textContent = t));
  let o = WQ(i, n, r);
  (o.setAttribute(`aria-hidden`, `true`), e.append(a, o));
}
var Y1 = `shore.tier`,
  X1 = { landingAt: 2.6, revealAfter: 2.3 },
  Z1 = (e) => new Promise((t) => setTimeout(t, e)),
  Q1 = new MessageChannel(),
  $1 = () =>
    globalThis.scheduler?.yield
      ? globalThis.scheduler.yield()
      : new Promise((e) => {
          ((Q1.port1.onmessage = () => e()), Q1.port2.postMessage(0));
        });
