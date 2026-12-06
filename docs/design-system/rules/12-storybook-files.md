# 12 Storybook과 파일 (`SB`, `FILE`)

[← 목차](../README.md)

- [SB-01 모든 public export에 스토리](#sb-01-모든-public-export에-스토리)
- [SB-02 상태를 문서로 남긴다](#sb-02-상태를-문서로-남긴다)
- [SB-03 스토리는 제품 view를 다시 만들지 않는다](#sb-03-스토리는-제품-view를-다시-만들지-않는다)
- [SB-04 새 view에는 페이지 스토리를 만든다](#sb-04-새-view에는-페이지-스토리를-만든다)
- [SB-05 테스트용 글자는 화면에 보이지 않는다](#sb-05-테스트용-글자는-화면에-보이지-않는다)
- [SB-06 스토리 ID는 계약이다](#sb-06-스토리-id는-계약이다)
- [SB-07 시각 기준선은 CI에서만](#sb-07-시각-기준선은-ci에서만)
- [FILE-01 파일은 200줄 미만](#file-01-파일은-200줄-미만)
- [FILE-02 export와 산출물](#file-02-export와-산출물)
- [FILE-03 styled-components 함정](#file-03-styled-components-함정)

Storybook은 예제 모음이 아니라 **실행되는 문서이자 검수 기준**이다.

## SB-01 모든 public export에 스토리

**일부 자동** · `check:doc-coverage`가 필수 seed 스토리 파일이 있는지 본다. 새 export에 스토리가 있는지는 **수동**.

- 스토리 없는 public 컴포넌트는 미완성 API로 본다.
- `title`은 계층을 따른다: `Foundations/`, `Primitives/`, `Components/`, `Patterns/`, `Pages/`. page package 부품은 `Components/Platform`, `Components/Edge`.
- 스토리 레이아웃은 `stories/support/storybook-layout.tsx`의 `StorybookPage`·`StorybookSection`·`StorybookGrid`·`StorybookCard`.

## SB-02 상태를 문서로 남긴다

**수동**

| 상태 | |
|---|---|
| 기본, 각 variant, disabled | 필수 |
| loading, empty, error (해당될 때) | 필수 |
| 긴 글자·넘침, 권한 없음 | 해당될 때 |
| 상호작용 (controlled demo, play 함수) | 동작이 있으면 |

- Controls는 의미 있는 prop만, callback은 명시적인 Actions로.
- 동작이 중요한 화면은 이름 있는 workflow 스토리(play 함수)로 실제 상호작용 뒤 상태를 확인한다.
- 같은 상태가 페이지 workflow에 이미 있으면 부품 스토리에서 다시 나열하지 않는다.

## SB-03 스토리는 제품 view를 다시 만들지 않는다

**수동**

- `stories/pages/**`는 package가 가진 view를 그리고 fixture·runtime만 조정한다. 제품 JSX를 스토리에 다시 짜지 않는다.
- 제품 컴포넌트에 이미 있는 컨트롤(접기 버튼 등)을 스토리 틀에 따로 만들지 않는다.

## SB-04 새 view에는 페이지 스토리를 만든다

**수동** — 이 규칙을 지켜야 SP-02·SB-05 자동 검사가 돈다.

- 4px 검사와 테스트 글자 검사는 `Pages/Platform/0.0.1/`, `Pages/Edge/0.0.6/` 아래 스토리에서만 돈다.
- 새 page package view(또는 화면에 보이는 큰 변경)는 해당 버전의 페이지 스토리에 상태를 추가한다. 부품 스토리(`Components/Platform/...`)만 추가하면 자동 검사 밖이다.
- 페이지 스토리가 아직 없으면 PR 설명에 이유를 적고, 검토자가 4px·깊이를 직접 측정한다([verify.md](../review/verify.md#4px-직접-측정)).

## SB-05 테스트용 글자는 화면에 보이지 않는다

**일부 자동** · `stories/support/harness-check.ts`(페이지 스토리만).

- mock 결과, play 함수가 읽는 값은 `StoryStatus`·`StoryProbe`·`StoryControls`(`stories/support/story-probe.tsx`)에 넣는다. DOM과 화면 읽기에는 남고 화면에는 그려지지 않는다.
- 스타일 없는 `role="status"`나 `<output>`을 화면에 그리지 않는다.
- opt-out은 `parameters.storyHarness = 'off'` + 이유.

## SB-06 스토리 ID는 계약이다

**일부 자동** · probe와 시각 테스트가 ID로 스토리를 찾는다.

- 스토리 이름·위치를 바꾸는 것은 계약 이동이다. Controls, Actions, workflow, a11y, viewport, probe(`tests/probes/*.mjs`), 시각 대상, 문서, handoff ID를 같은 PR에서 옮긴다.
- 분류만 옮길 때는 meta에 이전 `id`를 명시해 URL·기준선·probe를 유지한다.
- 대표(canonical) ID 목록: [`stories/pages/platform/0.0.1/README.md`](../../../stories/pages/platform/0.0.1/README.md), Edge는 각 버전 README.

## SB-07 시각 기준선은 CI에서만

**자동** · `npm run test:visual`(CI).

- 기준 이미지는 GitHub CI(Linux) 결과로만 만든다. 로컬(macOS, 다른 Linux)은 글꼴 렌더링이 달라 기준으로 쓰지 않는다.
- 새 시각 대상: 기준 없이 커밋 → CI가 "snapshot doesn't exist"로 실패 → artifact를 받아 승인 → CI의 `-actual.png`를 커밋.
- 의도한 시각 변경은 승인 뒤에만 기준선을 바꾼다.

## FILE-01 파일은 200줄 미만

**수동** → **자동화 예정**(`max-lines`)

- 구현 파일은 200줄 미만. 넘으면 styles(`*.styles.ts`), 타입, 하위 부품으로 나눈다.
- 예외: barrel `index.ts`, 토큰 map, 아이콘 registry 같은 데이터 파일. 그래도 250줄을 넘기지 않는다.
- 한 파일은 하나의 public 단위만 갖는다. 관계없는 컴포넌트를 섞지 않는다.

## FILE-02 export와 산출물

**일부 자동** · `check:exports`.

- named export만. default export 금지(Storybook meta 제외).
- `lib/`, 앱 `dist/`는 빌드 산출물이다. 고치거나 커밋하지 않는다.
- 저장소 파일(리포트, 스크립트 포함)에 개인 로컬 경로(`/home/<user>/…`)나 계정 이름을 넣지 않는다. 스크립트는 저장소 기준 상대 경로를 쓴다.

## FILE-03 styled-components 함정

**일부 자동** · `lint:style`이 styled 템플릿 안의 `//` 주석을 실패시킨다.

- styled 템플릿 안 주석은 `/* */`만.
- JSDoc 주석 안에 `*/`가 생기는 glob(`packages/*/src`)을 쓰지 않는다.
- props 조건 안의 `&& + &`는 모든 variant에 퍼진다. 속성 선택자로 범위를 좁힌다([CMP-08](./08-components.md#cmp-08-설정-섹션)).
- page package CSS는 `padding`·`margin`·`gap`·`font-size`에 helper를 끼워 넣지 못한다(`lint:style`). `calc(var(--ig-spacing-12) - var(--ig-border-1px))`로 쓴다.
- hook은 early return보다 앞에 둔다. 상태에 따라 return 위치가 바뀌면 hook 개수가 달라져 실패한다.
