# 지옥의 기록서 · 개편 후보

사용자가 승인한 정적 HTML UX 시안을 별도 소스 프로젝트로 정리했습니다. 기존 운영 React/Vite 원본은 저장소에서 아직 확인되지 않았으므로 이 프로젝트는 이관·검증용 후보입니다. 기존 운영 사이트를 자동 교체하지 않습니다.

## 실행

Node.js 22 이상. 외부 npm 의존성은 없습니다.

```sh
npm test
npm run build
npm run preview
```

브라우저에서 http://localhost:4173 를 엽니다. GitHub 공개 브랜치에는 자체 제작 SVG 아이콘만 포함하며, 실제 게임 이미지 사용 권한을 확인한 후 교체합니다.

- src/data.js — 아이템, 빌드, 룬워드, Q&A, 시세 스냅샷
- src/styles.css — 승인된 반응형 레이아웃
- src/app.js — 검색, 비교, 즐겨찾기, 룬 환산 및 hash 기반 메뉴 이동
- src/icons.js — 자체 제작 장식 아이콘

시세는 2026-12-27의 참고 스냅샷이며 실시간 가격이 아닙니다. P8 등 실측되지 않은 구성은 미검증으로 표시합니다.

## 운영 반영 전 확인

기존 React/Vite 원본과 전체 콘텐츠를 확보하여 누락을 비교한 뒤, 동일 페이지의 기능을 보존해서 이관합니다. Cloudflare Pages 프로젝트 `diablo-guide`의 권한이 필요합니다. 빌드 출력은 `dist/`입니다. 승인된 배포 환경에서만 실행하고 기존 배포의 롤백 경로를 남깁니다.

```sh
npx wrangler pages deploy dist --project-name=diablo-guide --branch=preview-redesign
```

이 명령은 검토용 preview 브랜치에만 배포합니다. 운영 도메인은 검증 및 별도 발행 승인 전까지 변경하지 않습니다.
