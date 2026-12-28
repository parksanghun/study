# 레이클라스트의 기록서 (POE2 Passive Workbench)
Independent Korean-first, static fan planner. Dedicated project and release branch, not the Diablo II project.

Official GGG public export: [POE2 skill tree 1.0.1](https://github.com/grindinggear/poe2-skilltree-export/tree/1a72b08b75823aae3110523a81f164a99511e7e7), published 2026-12-23. Build verifies the export SHA-256, extracts node locations, edges, class overrides, ascendancy variants, official sprites and portraits. No guessed nodes or stats. All 5,694 displayed node/override records have Korean game names and effects from the paired [PoE2DB game data](https://poe2db.tw/kr/passive-skill-tree/); English names and stats were matched exactly to the pinned official export before importing the Korean text. The original English remains accessible, and both languages are searchable. The localized snapshot in locales/ is pinned to the official export hash and regenerated using scripts/import_korean.py. Class-specific overrides and selectable variant stats are localized independently. Class/ascendancy names use class metadata even where shared root internal labels differ.

## Run
`pip install -r requirements.txt`, `npm run build`, `npm test`, `npm run preview`. Build requires internet on first run to fetch pinned official data; local cache excluded from Git. Output static dist/ only. 10 playable classes with 27 named ascendancy choices, 5,458 displayed data nodes (includes non-investable nodes), 6,459 exported links. Two placeholder classes with no selectable ascendancies excluded.

## Features and limits
Canvas pan/pinch/wheel, zoom, fit/start, Korean+English query, shortest path preview and atomic allocation, separate normal and ascendancy points with user-configurable budgets, class and ascendancy overrides, generic attribute choices, supported multiple-choice variants, unlock constraints, undo/redo, link share and named local saves. Other-class start nodes cannot be traversed. Refund requires connected allocated paths. Quest rewards, weapon-set-specific paths/point conversion, anoints, gear/jewels and full DPS/skill gems calculators not modeled. Default 120+8 are planning settings, not a claim about actual rewards.

All game artwork and data © Grinding Gear Games. Non-affiliated reference tool, official data attribution in site footer. Actual player game client is not modified.

## Public addresses
The same release artifact is deployed to both the existing `poe2-passive-archive.pages.dev` and the shorter project `poe2kr.pages.dev` (if Cloudflare assigns that exact subdomain). The sites remain separate browser origins; existing local saved plans remain on the original URL. A shared plan hash can be opened on either host. Neither project is deleted or redirected.

## 직업별 추천 테크트리 (2026-12-28)
10개 직업, 27개 선택 가능한 전직을 모두 포함한 추천 빌드 30개. 초반 30P·중반 60P·후반 100P 목표(전직 2/4/8P)의 90개 설계 프리셋. `src/preset-recipes.js`, `src/extra-preset-recipes.js`, `src/bonus-preset-recipes.js`의 수동 검토한 주요 노드와 공식 연결 경로로 `scripts/generate_presets.mjs`에서 생성·검증합니다. 공개 1.0 창작자 빌드 및 전직 가이드는 설계 방향의 참고 출처이며 원본 트리의 복제나 실전 DPS 검증 결과가 아닙니다. 미리보기는 현재 로컬 초안을 변경하지 않으며 명시적으로 적용할 때 실행 취소 기록으로 이전 계획을 보존합니다.
