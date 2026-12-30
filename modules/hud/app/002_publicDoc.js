// bytes 14928-21856 of https://ah-nah-trah.emmelleppi.me/.netlify/scripts/hud?variant=public
function publicDoc() {
  return `<!doctype html><html${rootClass()}><head><meta charset="utf-8"><meta name="color-scheme" content="dark"><style>${BASE_CSS}
      .nl-card{position:relative;display:none;width:min(340px,calc(${VW} - ${INSET}px));max-height:calc(${VH} - 84px);overflow-y:auto;background:linear-gradient(180deg,#132832 0%,#0e1e25 100%);border:1px solid rgba(255,255,255,0.09);border-radius:18px;padding:18px;transform-origin:bottom right;animation:nl-rise .3s cubic-bezier(.34,1.4,.4,1) both}
      .nl-card.open{display:block}
      .nl-card-close{position:absolute;top:10px;right:10px}
      .nl-card h2{margin:0;padding-right:30px;font-size:16px;font-weight:750;letter-spacing:-0.015em;line-height:1.35}
      .nl-card h2 em{font-style:normal;background:linear-gradient(90deg,#32e6e2,#4d7cfe,#9a6bff);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent}
      .nl-card p{margin:8px 0 0;font-size:12.5px;color:#d5e3e6}
      .nl-prompt{position:relative;margin-top:14px;background:#10222b;border:1px solid rgba(255,255,255,0.09);border-radius:14px;padding:10px 12px;transition:border-color .15s ease,box-shadow .15s ease}
      .nl-prompt:focus-within{border-color:#05bdba;box-shadow:0 0 0 3px rgba(5,189,186,0.18)}
      .nl-prompt textarea{display:block;width:100%;height:38px;resize:none;border:0;outline:none;background:transparent;color:#f4f9f9;font:inherit;font-size:13px;line-height:19px;padding:0 28px 0 0}
      .nl-prompt textarea::placeholder{color:#a9bdc2}
      .nl-send{position:absolute;right:9px;bottom:9px;width:24px;height:24px;flex:none;display:inline-flex;align-items:center;justify-content:center;border:0;border-radius:50%;background:#05bdba;color:#02191b;transition:background .15s ease}
      .nl-send:hover{background:#32e6e2}
      @media (pointer: coarse){
        .nl-prompt textarea{font-size:16px;line-height:21px;height:42px}
      }
      .nl-or{display:flex;align-items:center;gap:10px;margin:12px 0;font-size:10.5px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#a9bdc2}
      .nl-or::before,.nl-or::after{content:"";flex:1;height:1px;background:rgba(255,255,255,0.09)}
      .nl-drop{display:flex;align-items:center;justify-content:space-between;gap:6px;text-decoration:none;background:#1b3a45;border:1px solid rgba(255,255,255,0.09);border-radius:10px;padding:10px 12px;font-size:13px;font-weight:600;color:#cfe0e3;transition:background .15s ease,color .15s ease,border-color .15s ease}
      .nl-drop:hover{background:#224753;color:#f4f9f9;border-color:rgba(50,230,226,0.3)}
      .nl-drop .nl-arrow{transition:transform .18s cubic-bezier(.34,1.4,.4,1)}
      .nl-drop:hover .nl-arrow{transform:translateX(3px)}
      .nl-badge{display:flex;align-items:center;gap:9px;white-space:nowrap;border:1px solid rgba(255,255,255,0.09);background:linear-gradient(180deg,#142b34,#0e1e25);color:#f4f9f9;border-radius:999px;padding:9px 14px 9px 11px;font-size:13px;font-weight:600;letter-spacing:0.01em;transition:border-color .2s ease}
      .nl-badge:hover{border-color:rgba(50,230,226,0.26)}
      .nl-hide{display:block;width:100%;margin-top:10px;border:0;background:transparent;color:#a9bdc2;font-size:11.5px;font-weight:600;padding:4px;border-radius:8px;transition:color .15s ease}
      .nl-hide:hover{color:#d5e3e6;text-decoration:underline}
      .nl-badge-label{color:#d5e3e6;font-weight:500}
      .nl-badge-brand{font-weight:750}
    </style></head><body>
      <div class="nl-wrap">
        <section class="nl-card" id="nl-card" aria-label="Build your own site on Netlify">
          <button type="button" class="nl-icon-btn nl-tap nl-card-close" id="nl-card-close" aria-label="Close">${CLOSE_SVG}</button>
          <h2><em>Build your own site with Netlify</em></h2>
          <p>Describe what you want, and an AI agent designs, builds and deploys it in minutes.</p>
          <form class="nl-prompt" action="https://${APP_HOST}/start" method="get" target="_blank" rel="noopener">
            <textarea name="prompt" rows="2" required maxlength="300" autocomplete="off"
                      enterkeyhint="go"
                      placeholder="A shop for my handmade surfboards&hellip;"
                      aria-label="Describe the site you want to build"></textarea>
            <button type="submit" class="nl-send nl-tap" aria-label="Build this site">${ARROW_UP_SVG}</button>
            <input type="hidden" name="utm_source" value="${UTM_SOURCE}">
            <input type="hidden" name="utm_campaign" value="loops">
            <input type="hidden" name="utm_medium" value="owned">
            <input type="hidden" name="utm_content" value="prompt">
            ${SITE_ID ? `<input type="hidden" name="utm_id" value="${SITE_ID}">` : ""}
            ${HUD_VARIANT ? `<input type="hidden" name="hud_variant" value="${HUD_VARIANT}">` : ""}
          </form>
          <div class="nl-or"><span>or</span></div>
          <a class="nl-drop" href="https://${APP_HOST}/drop?utm_source=${UTM_SOURCE}&utm_campaign=loops&utm_medium=owned&utm_content=drop${SITE_ID ? "&utm_id=" + SITE_ID : ""}${HUD_VARIANT ? "&hud_variant=" + HUD_VARIANT : ""}" target="_blank" rel="noopener">
            <span>Drop a site you already have</span><span class="nl-arrow" aria-hidden="true">&rarr;</span>
          </a>
          ${HIDEABLE ? `<button type="button" class="nl-hide" id="nl-hide">Hide this badge</button>` : ""}
        </section>
        <button type="button" class="nl-badge" id="nl-badge" aria-expanded="false" aria-controls="nl-card"
                aria-label="Powered by Netlify — build your own site">
          ${LOGO(18)}
          <span><span class="nl-badge-label">Powered by</span> <span class="nl-badge-brand">Netlify</span></span>
        </button>
      </div>
      <script>
        ${MEASURE_JS}
        var badge=document.getElementById('nl-badge'),card=document.getElementById('nl-card'),
            box=card.querySelector('textarea');
        function setOpen(open){
          card.classList.toggle('open',open);
          badge.setAttribute('aria-expanded',open?'true':'false');
          nlSendSoon();
          if(open&&!nlCoarse)box.focus();
        }
        box.addEventListener('keydown',function(e){
          if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();nlSubmit(box.form);}
        });
        badge.addEventListener('click',function(){setOpen(!card.classList.contains('open'));});
        document.getElementById('nl-card-close').addEventListener('click',function(){setOpen(false);badge.focus();});
        document.addEventListener('keydown',function(e){
          if(e.key==='Escape'&&card.classList.contains('open')){setOpen(false);badge.focus();}
        });
        card.addEventListener('click',function(e){
          if(e.target.closest('#nl-hide'))parent.postMessage({nlHud:'state',value:'hidden'},'*');
        });
      <\/script>
    </body></html>`;
}
