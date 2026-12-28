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

## 파일 내보내기 / 가져오기
추천 빌드 각 단계, 현재 편집·미리보기 빌드, 보관함의 빌드에서 동일한 내보내기 메뉴를 열 수 있습니다.

- **.build**: [GGG 공식 Build Planner v1 (실험적 파일 규격)](https://www.pathofexile.com/developer/docs/game#buildplanner) JSON 단일 Build 객체. 공식 1.0.1 원본 노드의 위치별 `PassiveSkills` 문자열 ID 및 전직 ID를 사용합니다. 능력치·전직 선택 효과는 한국어/영어 안내로 포함합니다. 장비·무기 세트별 포인트·스킬 젬은 포함하지 않으며 실제 게임에서 포인트를 자동 투자하지 않습니다. 게임 내 불러오기 테스트는 별도 환경에서 필요합니다.
- **PNG**: 실제 게임 아이콘과 연결선을 이용한 투자 경로·인접 노드, 전직 트리, 주요 기술 및 포인트의 고해상도 한국어 이미지입니다. **PDF**는 동일 이미지를 인쇄 가능한 A3 페이지에 담습니다.
- **JSON**: 이 사이트의 정확한 포인트 및 선택 효과 백업. 같은 버전의 백업만 검증 후 보관함에 추가하며 기존 작업은 변경하지 않습니다.
- **CSV**: 엑셀에서 읽을 수 있는 UTF-8 BOM 기술 표, **TXT**: 한국어/영어 기술 목록, **공유 링크**: 동일한 설계를 다른 브라우저에서 재현할 수 있는 URL.

모든 파일은 브라우저에서 로컬로 생성되고 외부 업로드는 하지 않습니다. 게임용 파일은 Windows의 문서 / My Games / Path of Exile 2 / BuildPlanner에 저장한 후 게임에서 빌드 가이드로 선택합니다.
