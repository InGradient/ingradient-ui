# 검사 실행 방법

[← 목차](../README.md) · [체크리스트](./checklist.md)

- [CI가 돌리는 것](#ci가-돌리는-것)
- [로컬에서 CI 흉내 내기](#로컬에서-ci-흉내-내기)
- [Storybook으로 확인하기](#storybook으로-확인하기)
- [4px 직접 측정](#4px-직접-측정)
- [표면 깊이 측정](#표면-깊이-측정)
- [시각 기준선](#시각-기준선)
- [결과 보고](#결과-보고)

## CI가 돌리는 것

`.github/workflows/ci.yml`이 main으로 가는 PR과 main push에서 이 순서로 돈다(Node 20, `ubuntu-24.04`).

| 순서 | 명령 | 잡는 규칙 |
|---:|---|---|
| 1 | `npm run lint` | LAY-02, LAY-03, API-02 |
| 2 | `npm run lint:style` | page package의 TOK-01·SP-01·TY-01 날값, CO-01 hex, FILE-03 |
| 3 | `npx tsc --noEmit` | 타입 |
| 4 | `npm test` | 단위 동작, 토큰 4배수(SP-01, SZ-03, SZ-04), 텍스트 역할(TY-01) |
| 5 | `node --test tests/probes/edge-contract.test.mjs` | Edge route 계약 |
| 6 | `npm run test-storybook` | A11Y-01 axe, SP-02 4px·SB-05 테스트 글자(페이지 스토리), play workflow |
| 7 | `npm run build:package` | 패키지 빌드, `lib/tokens.css` 생성(TOK-06) |
| 8 | `npm run check:exports` | LAY-07 |
| 9 | `node scripts/check-bundle-size.mjs` | 번들 크기 |
| 10 | `npm run build:smoke-consumer` | 소비 앱 빌드 |
| 11 | `node scripts/check-packed-consumer.mjs` | tarball 설치 후 public 경로·타입 |
| 12 | `npm run check:style-literals` | CO-01 색 날값 |
| 13 | `npm run check:doc-coverage` | SB-01 필수 seed 스토리 |
| 14 | `npm run build:storybook` | Storybook 빌드 |
| 15 | `npm run test:visual` | SB-07 시각 회귀 |

알려진 흔들림(main에서도 가끔 실패, 재실행으로 통과): 시각 스냅샷 `pages-edge-0-0-5-workspace-statics`, Storybook 테스트 `MainLayoutView.stories.tsx > Constrained Desktop`("Preload assets timed out"). 실패하면 main의 최근 실행 기록을 먼저 본다.

## 로컬에서 CI 흉내 내기

push 전에 최소한 1–4, 6, 12를 돌린다. 남의 PR을 고쳐 push할 때도 `lint`와 `lint:style`을 빼먹지 않는다.

```bash
npm ci --ignore-scripts
npm run lint && npm run lint:style && npx tsc --noEmit && npm test
npx vitest run --project "storybook:*" <바뀐 스토리 파일 또는 폴더>
npm run check:style-literals && npm run check:doc-coverage
```

- 공용 컴포넌트(`src/`)를 바꿨으면 Storybook 전체(`npm run test-storybook`)를 돌린다. 한 컴포넌트의 변경이 다른 페이지의 제목 계층·4px를 깨뜨린 적이 있다.
- `vitest --project "storybook:*"`에 빈 glob을 주면 전체가 돈다. 파일이나 폴더를 준다.
- CI는 `lib/`가 없는 상태에서 `npm test`를 돈다. 로컬의 오래된 `lib/`가 실패를 가릴 수 있다.
- 로컬 시각 테스트 실패는 글꼴 차이일 수 있다. 기준선은 CI에서만 만든다.

## Storybook으로 확인하기

```bash
npm run storybook   # http://localhost:6006, MCP: http://localhost:6006/mcp
```

- 바뀐 스토리를 열어 Figma 또는 승인된 이전 화면과 비교한다. 1440×900을 기본으로 본다.
- 상호작용은 직접 해 본다. Interactions 패널에서 play 함수가 끝난 뒤 상태를 확인한다.
- Accessibility 패널에서 위반 0을 확인한다.
- Storybook MCP가 있으면 `run-story-tests`로 바뀐 스토리만 돌릴 수 있다.

## 4px 직접 측정

자동 검사가 닿지 않는 스토리(부품 스토리, 다른 버전 페이지)를 측정한다. 정적 빌드를 띄우고 스크립트를 돌린다.

```bash
npm run build:storybook
python3 -m http.server 6007 --bind 127.0.0.1 --directory storybook-static &
BASE=http://127.0.0.1:6007 PREFIXES=platform-pages-appshell- OUT=/tmp/grid.json \
  node scripts/audit/grid-audit.mjs
```

- `PREFIXES`는 스토리 ID 앞부분이다(쉼표로 여러 개). 기본은 Platform 0.0.1·Edge 0.0.6 페이지.
- 부품 스토리 ID는 사이드바 제목과 다를 수 있다. 분류를 옮긴 스토리가 이전 `id`를 유지하기 때문이다(예: `Components/Platform/AppShell/Dialogs` → `platform-pages-appshell-dialogs`). 스토리 meta의 `id`나 `storybook-static/index.json`에서 확인한다.
- 결과는 "몇 개 스토리에서 어떤 컴포넌트가 몇 px로 어긋났는지"다. 소유 컴포넌트 이름으로 묶인다.
- 알려진 오탐: 회전하는 공용 `Spinner`(19–22px). 애니메이션 중이라 높이가 흔들린다.
- 검사는 전체 스토리를 돌면 오래 걸린다. 바뀐 범위만 PREFIX로 좁힌다. 동시 페이지는 4개 이하.

## 표면 깊이 측정

```bash
BASE=http://127.0.0.1:6007 PREFIX=platform-pages-appshell- OUT=/tmp/depth.json \
  node scripts/audit/surface-hierarchy.mjs
```

- structural: `data-ig-depth`가 있는 표면과 가장 가까운 조상 표면을 비교한다. 조상이 더 둥글어야 한다.
- positional: 120×40 이상 둥근 상자가 다른 둥근 상자 안에 있으면 비교한다. popover가 겹친 것도 세므로 결과를 화면에서 다시 확인한다.
- 출력 끝의 "equal / inverted" 목록이 검토 대상이다.

## 시각 기준선

1. 화면이 바뀌는 PR을 올리면 CI `test:visual`이 실패하고 artifact `visual-test-results-*`가 남는다.
2. artifact의 expected·actual·diff를 받아 전후를 비교한다.
3. 의도한 변경만 승인받고, CI의 `-actual.png`로 기준 이미지를 바꿔 커밋한다.
4. 새 시각 대상은 기준 없이 먼저 커밋해 CI가 만든 이미지를 받는다.

로컬에서 `--update-snapshots`로 기준선을 만들지 않는다.

## 결과 보고

완료라고 쓰기 전에 다음을 나눠 적는다.

1. 이 변경 범위에서 통과한 검사
2. 저장소 전체 결과(전체 Storybook, CI)
3. 이 변경과 무관한 기존 실패
4. 화면·참조와 비교하지 못한 것
5. 남은 기준선 승인, 소비 앱 작업

확인하지 않은 것을 "완료"라고 쓰지 않는다.
