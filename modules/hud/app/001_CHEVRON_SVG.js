// bytes 10771-14862 of https://ah-nah-trah.emmelleppi.me/.netlify/scripts/hud?variant=public
const CHEVRON_SVG = (dir) => {
  const paths =
    dir === "left"
      ? "M12 4.5 8.5 8 12 11.5M7.5 4.5 4 8 7.5 11.5"
      : "M4 4.5 7.5 8 4 11.5M8.5 4.5 12 8 8.5 11.5";
  return `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths}"/></svg>`;
};

const CLOSE_SVG = `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M4.5 4.5 11.5 11.5M11.5 4.5 4.5 11.5"/></svg>`;

const ARROW_UP_SVG = `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 12.75v-9.5M3.9 7.35 8 3.25l4.1 4.1"/></svg>`;

const FONT = `-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif`;

const PAD = { t: 8, r: 18, b: 18, l: 8 };
const INSET = PAD.l + PAD.r;

const VW = "var(--nl-vw,100vw)";
const VH = "var(--nl-vh,100vh)";

const NARROW = 600;

const rootClass = (extra) => {
  const c = [];
  if (window.innerWidth < NARROW) c.push("nl-narrow");
  if (extra) c.push(extra);
  return c.length ? ` class="${c.join(" ")}"` : "";
};

const BASE_CSS = `
    :root{--nl-vw:${window.innerWidth}px;--nl-vh:${window.innerHeight}px}
    *{box-sizing:border-box}
    html,body{margin:0;padding:0;background:transparent;overflow:hidden}
    body{display:flex;align-items:flex-end;justify-content:flex-end;height:100vh;
      padding:${PAD.t}px ${PAD.r}px ${PAD.b}px ${PAD.l}px;
      font-family:${FONT};font-size:14px;line-height:1.5;color:#f4f9f9;-webkit-font-smoothing:antialiased}
    .nl-wrap{display:flex;flex-direction:column;align-items:flex-end;gap:10px;width:max-content;max-width:calc(${VW} - ${INSET}px)}
    button{font-family:inherit;cursor:pointer}
    :focus-visible{outline:2px solid #32e6e2;outline-offset:2px;border-radius:6px}
    .nl-icon-btn{position:relative;flex:none;width:30px;height:30px;display:inline-flex;align-items:center;justify-content:center;border-radius:8px;border:1px solid transparent;background:transparent;color:#d5e3e6;transition:background .15s ease,color .15s ease}
    .nl-icon-btn:hover{background:rgba(255,255,255,0.08);color:#f4f9f9}
    .nl-tap::after{content:"";position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);
      width:max(100%,44px);height:max(100%,44px)}
    @keyframes nl-rise{from{opacity:0;transform:translateY(10px) scale(.97)}to{opacity:1;transform:none}}
    @media (prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition:none!important}}
  `;

const MEASURE_JS = `
    function nlSend(){
      var wrap=document.querySelector('.nl-wrap'),boxes=[];
      for(var i=0;i<wrap.children.length;i++){
        var c=wrap.children[i];
        if(!c.offsetWidth||!c.offsetHeight)continue;
        boxes.push({x:c.offsetLeft-wrap.offsetLeft+${PAD.l},
                    y:c.offsetTop-wrap.offsetTop+${PAD.t},
                    w:c.offsetWidth,h:c.offsetHeight});
      }
      parent.postMessage({nlHud:'resize',
        width:wrap.offsetWidth+${INSET},
        height:wrap.offsetHeight+${PAD.t + PAD.b},
        boxes:boxes},'*');
    }
    function nlSendSoon(){requestAnimationFrame(nlSend);}
    window.addEventListener('load',nlSend);
    window.addEventListener('message',function(e){
      if(e.source!==parent||!e.data||e.data.nlHud!=='viewport')return;
      var s=document.documentElement.style;
      s.setProperty('--nl-vw',e.data.w+'px');
      s.setProperty('--nl-vh',e.data.h+'px');
      document.documentElement.classList.toggle('nl-narrow',e.data.w<${NARROW});
      nlSendSoon();
    });
    var nlCoarse=window.matchMedia('(pointer: coarse)').matches;
    function nlSubmit(form){
      if(form.requestSubmit)return form.requestSubmit();
      if(form.checkValidity&&!form.checkValidity())
        return form.reportValidity&&form.reportValidity();
      form.submit();
    }
  `;
