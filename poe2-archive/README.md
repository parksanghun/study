# 레이클라스트의 기록서 (POE2 Passive Workbench)
Independent Korean-first, static fan planner. Dedicated project and release branch, not the Diablo II project.

Official GGG public export: [POE2 skill tree 1.0.1](https://github.com/grindinggear/poe2-skilltree-export/tree/1a72b08b75823aae3110523a81f164a99511e7e7), published 2026-12-23. Build verifies the export SHA-256, extracts node locations, edges, class overrides, ascendancy variants, official sprites and portraits. No guessed nodes or stats. Original effect text rendered in English after removing display markup, Korean interface and keyword aliases. Class/ascendancy names use class metadata even where shared root internal labels differ.

## Run
`pip install -r requirements.txt`, `npm run build`, `npm test`, `npm run preview`. Build requires internet on first run to fetch pinned official data; local cache excluded from Git. Output static dist/ only. 10 playable classes with 27 named ascendancy choices, 5,458 displayed data nodes (includes non-investable nodes), 6,459 exported links. Two placeholder classes with no selectable ascendancies excluded.

## Features and limits
Canvas pan/pinch/wheel, zoom, fit/start, Korean+English query, shortest path preview and atomic allocation, separate normal and ascendancy points with user-configurable budgets, class and ascendancy overrides, generic attribute choices, supported multiple-choice variants, unlock constraints, undo/redo, link share and named local saves. Other-class start nodes cannot be traversed. Refund requires connected allocated paths. Quest rewards, weapon-set-specific paths/point conversion, anoints, gear/jewels and full DPS/skill gems calculators not modeled. Default 120+8 are planning settings, not a claim about actual rewards.

All game artwork and data © Grinding Gear Games. Non-affiliated reference tool, official data attribution in site footer. Actual player game client is not modified.

## Public addresses
The same release artifact is deployed to both the existing `poe2-passive-archive.pages.dev` and the shorter project `poe2kr.pages.dev` (if Cloudflare assigns that exact subdomain). The sites remain separate browser origins; existing local saved plans remain on the original URL. A shared plan hash can be opened on either host. Neither project is deleted or redirected.
