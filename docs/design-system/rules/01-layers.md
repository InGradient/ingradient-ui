# 01 계층과 의존 방향 (`LAY`)

[← 목차](../README.md)

- [LAY-01 계층의 책임](#lay-01-계층의-책임)
- [LAY-02 의존은 아래로만](#lay-02-의존은-아래로만)
- [LAY-03 API·store·router를 모른다](#lay-03-apistorerouter를-모른다)
- [LAY-04 어디에 만들지: 아래 계층부터](#lay-04-어디에-만들지-아래-계층부터)
- [LAY-05 component와 pattern 구분](#lay-05-component와-pattern-구분)
- [LAY-06 제품 의미는 page package로](#lay-06-제품-의미는-page-package로)
- [LAY-07 public export는 barrel에서만](#lay-07-public-export는-barrel에서만)

```text
tokens → primitives (+ hooks) → components → patterns
  → @ingradient/platform-pages / @ingradient/edge-pages
  → 소비 앱(ingradient-platform, ingradient-edge): router, API, store, permission
```

## LAY-01 계층의 책임

**수동**

| 계층 | 위치 | 책임 | 하지 않는 것 |
|---|---|---|---|
| tokens | `src/tokens` | 디자인 값의 유일한 출처 | 컴포넌트 |
| primitives | `src/primitives` | 레이아웃(`Stack`, `Inline`, `Grid`), 글자(`Text`, `Heading`), 표면(`Surface`, `Divider`), SVG 도형, 스타일 recipe | 도메인 용어, 화면 동작 |
| hooks | `src/hooks` (`@ingradient/ui/hooks`) | 범용 상호작용 hook | 제품 상태 |
| components | `src/components` | 하나의 계약으로 설명되는 범용 부품(`Button`, `Table`, `DialogShell`) | 데이터 가져오기·저장 |
| patterns | `src/patterns` | 여러 부품을 묶은 범용 구조·흐름(`SidebarShell`, `ImageGrid`, `ChartContainer`) | 제품 용어 |
| page packages | `packages/*-pages` | 제품 용어를 아는 controlled view | API, router, store |
| page stories | `stories/pages/**` | fixture와 runtime으로 view를 실행하는 문서·검증 화면 | view를 다시 구현하기 |

작은 단위는 도메인을 모르고, 큰 단위로 갈수록 조합만 한다.

## LAY-02 의존은 아래로만

**자동** · `npm run lint`(`no-restricted-imports`)

- primitive는 components·patterns·pages를, component는 patterns·pages를, pattern은 pages를 import하지 않는다.
- `platform-pages`와 `edge-pages`는 서로 import하지 않는다. 둘이 같은 것이 필요하면 `@ingradient/ui`로 내린다. **수동**(lint 규칙 없음)
- 스토리와 테스트는 계층을 넘어 import할 수 있다.

## LAY-03 API·store·router를 모른다

**일부 자동** · lint가 `axios`, `redux`, `zustand`, `*/api/*`, `*/sdk/*` import를 막는다. 그 밖은 **수동**.

- 값은 props로 받고, 사용자 행동은 callback(`onXxx`)으로 알린다.
- 금지: API 호출, global store, DB 모델 import, router 훅, 권한 판정, 저장(persistence), 앱 전용 SDK.
- page package view도 같다. 실제 앱이 값을 공급한다.

## LAY-04 어디에 만들지: 아래 계층부터

**수동**

새 기능이나 수정은 이 순서로 위치를 정한다.

1. 기존 primitive·component를 고쳐서 되는가 (작은 prop 1–2개 추가 포함)
2. 없으면 primitive·component에 새로 만드는 것이 맞는가
3. 범용 조합이면 pattern
4. 제품 의미를 가진 controlled 조합이면 page package

아래 계층일수록 재사용 범위가 넓다. 위 계층에 새로 만들기 전에 아래 계층에서 해결되는지 먼저 본다. 이미 같은 역할의 공용 컴포넌트가 있으면 새로 만들지 않는다([CMP-01](./08-components.md#cmp-01-있으면-쓴다-직접-만들지-않는다)).

## LAY-05 component와 pattern 구분

**수동**

"여러 요소를 조합했다"는 이유만으로 pattern이 되지 않는다. 기준은 **재사용 추상화 수준**이다.

1. 다른 구조 안에 들어가는 범용 단위인가 → component
2. 다른 부품을 담아 화면 구조·리듬을 재사용하는가, 제품 의미는 없는가 → pattern
3. 제품 용어, 도메인 entity, 제품별 state 모양을 아는가 → page package

| 예 | 분류 | 이유 |
|---|---|---|
| `EmptyState` (제목+설명+액션) | component | 범용 feedback 계약 |
| `SelectableListItem` | component | 범용 선택 row 계약 |
| `ChartLegend` `{ items: { label, color }[] }` | component | 도메인 없음 |
| `ConfirmDialog` (`DialogShell`+`Button`) | component | 계약이 범용 |
| `SidebarShell`, `ImageGrid`, `ChartContainer` | pattern | 구조가 재사용 가치 |
| `DatasetListItem`, `GalleryToolbar` | platform-pages | dataset 제품 맥락을 안다 |

애매하면 범용 base(component)와 도메인 wrapper(page package)로 나눈다. 그래도 애매하면 바로 옮기지 말고 PR 설명에 "현재 위치 / 잠정 분류 / 이유 / 후속"을 적는다.

**알려진 예외** (layer-chain audit F-08, 2026-06-21): `ResizableColumnsLayout`, `SidePanelLayout`, `MobileShell`, `MobileNavShell`은 shell 성격이지만 계약이 범용 동작 레이아웃이라 components에 둔다. 제품 props가 생기면 patterns로 옮긴다. `MobileNavShell`과 `SidebarShell`은 옮긴다면 함께 옮긴다. 새 shell·layout은 기본적으로 pattern이다.

## LAY-06 제품 의미는 page package로

**수동**

- Platform 전용은 `@ingradient/platform-pages`, Edge 전용은 `@ingradient/edge-pages`.
- page package view는 controlled props와 callback만 받는다. 제품 row, dialog, shell, 반응형 조합은 둘 수 있다.
- `stories/pages/**`는 package view를 다시 구현하지 않는다. fixture와 runtime으로 상태만 공급한다.
- 스토리 fixture를 package view에서 import하지 않는다.

## LAY-07 public export는 barrel에서만

**자동** · `check:exports`, `check-packed-consumer.mjs`

- public 진입점: `src/index.ts`, `src/{tokens,primitives,components,patterns}/index.ts`, `@ingradient/ui/hooks`, `@ingradient/ui/brand`, `@ingradient/ui/fonts`, `@ingradient/ui/tokens.css`.
- 소비자는 package 경로로 import한다. 내부 파일 경로를 import하지 않는다.
- 파일이 있다고 public이 아니다. barrel에 추가하는 것은 의도적인 결정이다.
- barrel re-export를 지우면 그 경로로 import하던 곳을 모두 찾아 고친다(예: hooks는 `components`가 아니라 `@ingradient/ui/hooks`).
- page package는 화면 내부 부품(row, toolbar, dialog)을 public으로 내보내지 않는다. Catalog는 `CatalogView`와 props·state 타입만 내보낸다.
- CSS만 import하는 모듈은 `package.json`의 `sideEffects`에 적는다. 아니면 번들러가 지운다.
