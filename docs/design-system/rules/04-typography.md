# 04 글자 (`TY`)

[← 목차](../README.md)

- [TY-01 글자는 역할 토큰으로](#ty-01-글자는-역할-토큰으로)
- [TY-02 줄 높이는 px 짝으로](#ty-02-줄-높이는-px-짝으로)
- [TY-03 굵기와 자간은 별칭으로](#ty-03-굵기와-자간은-별칭으로)
- [TY-04 글꼴은 패키지에서 불러온다](#ty-04-글꼴은-패키지에서-불러온다)
- [TY-05 제목 계층](#ty-05-제목-계층)
- [TY-06 문구 표기](#ty-06-문구-표기)

## TY-01 글자는 역할 토큰으로

**일부 자동** · page packages의 `font-size`는 `lint:style`이 토큰만 허용한다. 어떤 역할을 골랐는지, 레거시 `--ig-font-size-*`인지는 **수동** → **자동화 예정**.

| 역할 | 크기 | 줄 높이 | 쓰는 곳 |
|---|---:|---:|---|
| `micro` | 11px | 16px | 이미지 위 배지, 캔버스 라벨 같은 촘촘한 기술 오버레이만 |
| `caption` | 12px | 16px | 메타데이터, 설명, 표 보조 글자 |
| `body-sm` | 13px | 20px | 촘촘한 컨트롤, 표 셀, 목록 row |
| `body` | 14px | 20px | 기본 본문과 컨트롤 글자 |
| `title-sm` | 16px | 24px | 섹션·카드 제목 |
| `title` | 20px | 28px | 페이지·모달 제목 |
| `display` | 24px | 32px | 빈 상태, 인증 화면 제목 |

- 역할 하나는 CSS 변수 두 개다: `--ig-text-<역할>`(크기), `--ig-text-<역할>-leading`(줄 높이).
- 새 코드는 역할만 쓴다. `--ig-font-size-*`는 레거시다([TOK-03](./02-tokens.md#tok-03-레거시-이름을-새-코드에-쓰지-않는다)).
- 옛 크기를 옮길 때: 10→11, 15→16, 18→20, 28→24.

## TY-02 줄 높이는 px 짝으로

**일부 자동** · 결과 높이는 4px 검사(SP-02)가 잡는다.

- 줄 높이는 배수(1.5)가 아니라 px다. 13px × 1.5 = 19.5px는 그리드를 벗어난다.
- `font-size`를 정하면 같은 역할의 `-leading`을 함께 정한다. `line-height: 1`이나 상속된 배수 줄 높이를 남기지 않는다.
- `Text` primitive에 역할 크기를 주면 짝 줄 높이가 자동으로 붙는다.

## TY-03 굵기와 자간은 별칭으로

**수동**

- 굵기: 400, 500, 600, 700만. `Text`에는 `weight="regular" | "medium" | "semibold" | "bold"`. 숫자 `weight={600}` 금지.
- 자간: `letterSpacing="tight" | "normal" | "wide" | "wider" | "widest"`. raw `var(--ig-letter-spacing-*)`를 prop으로 넘기지 않는다.
- styled CSS에서는 `var(--ig-font-weight-semibold)`처럼 토큰을 쓴다.

## TY-04 글꼴은 패키지에서 불러온다

**일부 자동** · `check:exports`가 `./fonts` 경로가 있는지 확인한다. 앱이 불러오는지, 컴포넌트가 글꼴을 직접 지정하는지는 **수동**.

- Sans: IBM Plex Sans (+ 한글 IBM Plex Sans KR). Mono: IBM Plex Mono.
- 앱 루트에서 한 번: `import '@ingradient/ui/fonts'`. `@fontsource` 기반이고 한글은 `unicode-range`로 나뉜다. SIL OFL 1.1.
- 컴포넌트에서 `font-family`를 직접 쓰지 않는다. 토큰(`--ig-font-sans`, `--ig-font-mono`)이나 `Text`·`Heading`을 쓴다.

## TY-05 제목 계층

**자동** · Storybook a11y(axe `heading-order`)가 일부를 잡는다. 문맥상 수준은 **수동**.

- `Heading level={1}`은 `h1`을 그린다. `H1`–`H4`, `B1`–`B3`, `C1`, `L1` 별칭은 `Primitives / Typography`에서 확인한다.
- 제목 수준을 건너뛰지 않는다. 사이드 패널 섹션 제목은 `h2`(`SidePanelLayout headingLevel={2}`) — 패널을 접어도 계층이 유지된다.
- 보기에 맞추려고 제목 수준을 바꾸지 않는다. 크기는 역할 토큰으로 바꾼다.

## TY-06 문구 표기

**수동**

- 제목·라벨·버튼은 문장형 대소문자(`Create project`)다. Title Case, 전부 대문자 금지.
- 섹션 안 소제목: 13px semibold muted, 문장형.
- 앱 전용 문구를 primitive·component에 박지 않는다. 문구는 props로 받는다.
