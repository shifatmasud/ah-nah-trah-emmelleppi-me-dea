# ah-nah-trah.emmelleppi.me decoded by DEA

Source: https://ah-nah-trah.emmelleppi.me/  
Collected: 2026-12-31T01:17:17.166Z  
DEA run: 2026-12-31T01:18:14.541Z

Client-side code only, as any visitor's browser receives it. No server code, no logins, nothing behind auth. Private study copy: do not publish or deploy.

## Stages

| Stage | Status | Details |
|---|---|---|
| collect | done | pages: 1, files: 2, blocked: 0, pending: 0 |
| assets | done | candidates: 141, saved: 112, notFound: 29, tooBig: 0, invalid: 0, variants: 63, variantMissed: 0, capturedInvalid: 0, missed: 37 |
| sourcemaps | skipped | no public source maps |
| detect | done | signals: [object Object], bundler: vite/rollup (ESM), shape: single hoisted bundle, jsFiles: 8, firstPartyJs: 8, webgl: true, webgpu: false, wasm: true, generator:  |
| split | done | modules: 95, shaders: 32, runtimeShaders: 4, wgslStatic: 25, classes: 477 |
| tokens | done | tokens: 20, siteVars: 0, breakpoints: desktop, mobile |
| webgpu | done | no WebGPU adapter on the runner (adapter available); WGSL extracted statically from JS. mode: static-only, wgsl: 25 |
| wasm | done | binaries: 1, wat: 1, runtimeInstances: 0, hints: C/C++ (Emscripten) |
| workers | skipped | no workers, service workers or worklets |
| audio | skipped | no Web Audio contexts created |
| canvas | done | ops: 10677, offscreen: 0 |
| dom | done | customElements: 0, shadowRoots: 0, iframes: 1 |
| site | done | dist/: 1 page(s), 115 files, 117.6 MB, 0 files rewritten to local paths, 0 third-party host(s) mirrored under /_ext.. build: npm run build, output: dist |
| report | done | counts: [object Object] |
| publish | done | repo: https://github.com/shifatmasud/ah-nah-trah-emmelleppi-me-dea, visibility: private |

## What the site is built with

- **three.js** (library): REVISION / __THREE__
- Bundler / format: vite/rollup (ESM); shape: single hoisted bundle; first-party JS files: 8
- WebGL: yes; WebGPU: no (**static-only**: no WebGPU adapter on the runner; WGSL pulled from the JS); WebAssembly: yes

## Collected

- Pages: 1 (https://ah-nah-trah.emmelleppi.me/)
- Shipped files: 114, 117.52 MB (JS 8, CSS 0)
- Assets (images, fonts, media, models): 112, 115.89 MB

## Runtime per page

| Page | Viewport | Title | Graphics contexts | Programs | Draw calls | Frames | Compiled shaders | Requests |
|---|---|---|---|---|---|---|---|---|
| home | desktop | ah nah trah · a duck's adventure to see the sea · Three.js W | webgl2,webgl2 | 2 | 0 | 1180 | 4 | 7 |
| home | mobile | ah nah trah · a duck's adventure to see the sea · Three.js W | webgl2,webgl2 | 2 | 0 | 1116 | 4 | 6 |

## Code

- Modules: 95 (see modules/INDEX.tsv). Classes found: 477.
- Shaders from the code: 7 GLSL, 25 WGSL. Compiled at runtime: 4 GLSL, 0 WGSL.

## Layout

- source/pages: HTML as served. source/shipped/<host>/: every JS/CSS/wasm file byte for byte. source/original/: files recovered from public source maps (if any). source/manifest.json: URL to file map.
- modules/: app/ and vendor/ modules (prettified), _pretty/ whole-file prettified copies, INDEX.tsv, class_inventory.md, _analysis/toplevel.tsv.
- shaders/: static/ (from the code), runtime/ (what the browser compiled), INDEX.tsv.
- tokens/: tokens.json (dot notation, per breakpoint), tokens.flat.json, tokens.css, site-vars.json.
- runtime/: per page and viewport: report.json, styles.json, rendered.html, dom_outline.txt, tech.json, screenshots. Plus detect.json and tech summaries.
- wasm/: binaries info and WAT (if any).
- package.json, scripts/, vercel.json: deploy-ready static build. `npm run build` writes dist/. See README "Deploy".
- serve-local.mjs: fallback local preview, `node serve-local.mjs` then open http://localhost:4321/ (127.0.0.1 only).
