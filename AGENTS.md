# AGENTS.md: ah-nah-trah-emmelleppi-me (DEA output, private)

Client-side code of https://ah-nah-trah.emmelleppi.me/, decoded by DEA. Status: **done**. Source: live. Stack: three.js; vite/rollup (ESM); single hoisted bundle.

Read from summary to detail. Stop as soon as you have what you need.

1. `manifest.json`: site, stage statuses, counts, and every file with size and purpose. Schema: dea.manifest/v1.
2. `report.json` (or `report.md`): stack signals, runtime per page, what was blocked or skipped.
3. `modules/index.json`: one line per module (purpose, bytes, files). Pick modules here; do not open `_pretty/` first.
4. `modules/graph.json`: entry points, imports/exports between modules, which module owns which shader.
5. Files: `modules/app/*` (site code), `modules/vendor/*` (libraries), `shaders/static/*`, `shaders/runtime/*`, `tokens/tokens.json`, `source/original/*` (if source maps existed).

Rules for reading
- Files over 256 KB are split into `.partN` files. `source/shipped/` holds the raw bytes; prefer `modules/`.
- Module names are DEA guesses from class and function names; byte offsets in the first line point back to the shipped file.
- Token names are guesses; values are measured from computed styles.
- Runtime data comes from headless Chrome with SwiftShader. GPU timings are not real-device numbers.

Largest app modules
- `app/024_pF.js` (107 KB): defines pF, mF, hF, gF, _F, vF, ...
- `app/017_gD.js` (96 KB): defines gD, _D, vD, yD, bD, xD, ...
- `app/020_QM.js` (65 KB): defines QM, $M, eN, tN, nN, rN, ...
- `basis_transcoder-o4Hde_L7/app/000_prelude.js` (56 KB): class ExceptionInfo (constructor, set_type, get_type, set_destructor, get_destructor, set_caught, ...)
- `app/027_Kz.js` (47 KB): defines Kz, qz, Jz, Yz, Xz, Zz, ...
- `app/007_lm.js` (45 KB): defines lm, um, dm, fm, pm, mm, ...
- `app/021_RN.js` (41 KB): defines RN, zN, BN, VN, HN, UN, ...
- `app/019_NM.js` (41 KB): defines NM, PM, FM, IM, LM, RM, ...
- `app/049_rX.js` (38 KB): defines rX, iX, aX, oX, sX, cX, ...
- `app/040_sG.js` (38 KB): defines sG, cG, lG, uG, dG, fG, ...
- `app/010_hb.js` (34 KB): defines hb, gb, _b, vb, yb, bb, ...
- `app/018_gD_part18.js` (31 KB): defines Yj, Xj, Zj, Qj, $j, eM, ...

Deploy
- Root is a static site project. `npm install && npm run build` writes `dist/`; `npm run preview` serves it on port 4173.
- `vercel.json` holds the Vercel settings (framework none, build `npm run build`, output `dist`). Shifat imports and deploys it himself. Agents never touch Vercel.
- The repo must stay private.

Limits: public, client-side code only. Private study copy. Do not make public or redistribute.
