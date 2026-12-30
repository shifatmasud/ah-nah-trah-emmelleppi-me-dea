// bytes 33829-36237 of https://ah-nah-trah.emmelleppi.me/.netlify/scripts/hud?variant=public
function clipFor(boxes, w, h, dx, dy) {
  if (!Array.isArray(boxes) || !boxes.length) return CLOSED;
  return (
    'path("' +
    boxes
      .map((o) => {
        const x = o.x + dx,
          y = o.y + dy;
        const l = Math.max(0, x - BLEED),
          r = Math.min(w, x + o.w + BLEED);
        const t = Math.max(0, y - BLEED),
          b = Math.min(h, y + o.h + BLEED);
        return `M${l} ${t}H${r}V${b}H${l}Z`;
      })
      .join("") +
    '")'
  );
}

const onMessage = (e) => {
  if (e.source !== frame.contentWindow || !e.data) return;

  if (e.data.nlHud === "state") {
    const value = e.data.value === "mini" || e.data.value === "hidden" ? e.data.value : "";
    writeState(value === "hidden" ? hideValue() : value);
    if (value === "hidden") teardown();
    return;
  }

  if (e.data.nlHud !== "resize") return;
  const wantW = Math.max(Number(e.data.width) || 0, 1);
  const wantH = Math.max(Number(e.data.height) || 0, 1);
  const w = Math.min(wantW, document.documentElement.clientWidth || window.innerWidth);
  const h = Math.min(wantH, window.innerHeight);
  frame.style.width = w + "px";
  frame.style.height = h + "px";
  frame.style.clipPath = clipFor(e.data.boxes, w, h, w - wantW, h - wantH);
  if (!frame.dataset.nlReady) frame.dataset.nlReady = "1";
};
window.addEventListener("message", onMessage);

const sendViewport = () => {
  if (frame.contentWindow) {
    frame.contentWindow.postMessage({ nlHud: "viewport", w: window.innerWidth, h: window.innerHeight }, "*");
  }
};
let queued = false;
const onViewportChange = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    sendViewport();
  });
};
frame.addEventListener("load", sendViewport);
window.addEventListener("resize", onViewportChange);
window.addEventListener("orientationchange", onViewportChange);

function teardown() {
  window.removeEventListener("message", onMessage);
  window.removeEventListener("resize", onViewportChange);
  window.removeEventListener("orientationchange", onViewportChange);
  frame.remove();
}

const mount = () => document.body.appendChild(frame);
if (document.body) mount();
else document.addEventListener("DOMContentLoaded", mount);
