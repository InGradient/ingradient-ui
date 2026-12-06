# 03 간격과 4px 그리드 (`SP`)

[← 목차](../README.md)

- [SP-01 간격은 4px의 배수](#sp-01-간격은-4px의-배수)
- [SP-02 렌더링된 높이도 4px](#sp-02-렌더링된-높이도-4px)
- [SP-03 테두리는 박스 안에](#sp-03-테두리는-박스-안에)
- [SP-04 그리드 예외](#sp-04-그리드-예외)
- [SP-05 숫자보다 역할을 고른다](#sp-05-숫자보다-역할을-고른다)
- [SP-06 숫자 gap의 의미를 확인한다](#sp-06-숫자-gap의-의미를-확인한다)
- [SP-07 촘촘한 작업 화면과 단일 폼 화면](#sp-07-촘촘한-작업-화면과-단일-폼-화면)
- [SP-08 페이지 레이아웃](#sp-08-페이지-레이아웃)

## SP-01 간격은 4px의 배수

**일부 자동** · page packages의 `padding`·`margin`·`gap`은 `lint:style`이 토큰만 허용한다. 값이 4px인지는 SP-02 검사가 렌더링 결과로 본다.

| 토큰 | 값 |
|---|---:|
| `--ig-spacing-2` | 2px (광학 보정 전용) |
| `--ig-spacing-4` | 4px |
| `--ig-spacing-8` | 8px |
| `--ig-spacing-12` | 12px |
| `--ig-spacing-16` | 16px |
| `--ig-spacing-20` | 20px |
| `--ig-spacing-24` | 24px |
| `--ig-spacing-32` | 32px |
| `--ig-spacing-40` | 40px |
| `--ig-spacing-48` | 48px |

- 토큰 이름이 곧 값이다.
- 2px는 아이콘 미세 정렬, focus offset 같은 광학 보정에만 쓴다. 레이아웃 간격에 쓰지 않는다.
- 옛 값을 옮길 때: 3·5→4, 6·7·10→8, 14→12, 18→16, 22→24, 28→32. 일괄 올림·내림은 시험 후 기각했다(결정 D2).

## SP-02 렌더링된 높이도 4px

**일부 자동** · `stories/support/grid-check.ts`가 `Pages/Platform/0.0.1/`, `Pages/Edge/0.0.6/` 스토리에서 play 함수 뒤에 실패시킨다. **component·pattern·page-package 스토리만 추가한 PR은 검사되지 않는다** → 수동 측정([verify.md](../review/verify.md#4px-직접-측정)) → **자동화 예정**.

토큰을 썼어도 테두리, 줄 높이, inline 요소 때문에 결과 높이가 어긋날 수 있다. 그래서 값이 아니라 **렌더링 결과**를 본다.

- 내용으로 높이가 정해지는 박스(컨트롤, row, 카드, 패널)는 높이가 4의 배수다.
- 여러 줄 입력창: px 줄 높이와 테두리 안쪽 8px 여백 → n줄 = n × 줄 높이 + 16px.
- 컨트롤의 부분은 컨트롤을 정확히 나눈다(32px 숫자 입력의 stepper는 16px 둘).
- 두 줄 글자(이름+이메일, 제목+부제)는 사이에 gap·margin을 두지 않는다. px 줄 높이가 이미 간격이다(20+16=36px). 2px를 더하면 38px가 된다.
- 제목 옆 inline 배지: 제목을 flex row로 만든다. baseline 위 inline-flex 배지는 줄 상자를 늘린다(32→33px).

## SP-03 테두리는 박스 안에

**일부 자동** · SP-02 검사가 결과를 잡는다. 어떤 방법을 썼는지는 **수동**.

테두리가 박스 크기를 늘리면 안 된다.

| 경우 | 방법 |
|---|---|
| 한쪽 구분선 | 테두리 대신 inset 그림자: `box-shadow: inset 0 var(--ig-space-neg-1px) 0 <색>` (아래선). 인라인 style도 같은 `boxShadow`. |
| 네 변 테두리 + padding | 테두리를 padding에서 뺀다: `paddingInsideBorder(padding)` (`@ingradient/ui/primitives`). page package CSS에서는 lint 때문에 `calc(var(--ig-spacing-12) - var(--ig-border-1px))`로 쓴다. |
| 자식이 배경을 칠하는 row (segmented) | `outline` + 음수 `outline-offset` |
| 높이가 고정된 컨트롤 (`box-sizing: border-box`) | 이미 포함됨. 할 일 없음 |
| padding 없는 테두리 박스 (머리·본문이 각자 padding) | 첫 부분의 위, 마지막 부분의 아래 padding에서 1px를 돌려준다 |
| 독립 구분선 요소 | `Divider` (0px 박스 + 그림자 선) |

## SP-04 그리드 예외

**수동**

- **유동 크기**는 예외: 남은 폭·높이를 나눠 정해지는 크기(갤러리 셀, 이미지 타일, 차트 영역, 창 크기를 따라 늘어나는 열). 그 안의 padding·gap·고정 부분은 여전히 4px다.
- 검사는 유동 박스, aspect-ratio·미디어를 담은 박스, 애니메이션·transform 중인 요소를 건너뛴다.
- 스토리 단위 opt-out: `parameters: { grid4px: 'off' }` + **이유를 적은 주석**. 이유 없는 opt-out은 검토에서 차단한다.
- `Foundations / 4px Grid Check` 스토리는 검사가 일부러 틀린 박스를 잡는지 증명한다. 지우지 않는다.

## SP-05 숫자보다 역할을 고른다

**수동** (기존 공용 컴포넌트는 [남은 빚](./02-tokens.md#남은-빚))

| 역할 토큰 | 값 | 쓰는 곳 |
|---|---:|---|
| `--ig-gap-inline` | 4px | 컨트롤 안: 작은 컨트롤의 아이콘↔라벨, chip padding |
| `--ig-gap-related` | 8px | 관련 항목 사이: 목록 row, 라벨↔필드, 버튼 묶음 |
| `--ig-inset-card` | 16px | 카드·섹션 안쪽 |
| `--ig-gap-section` | 24px | 섹션·카드 사이 |
| `--ig-inset-page` | 24px | 페이지·모달 가장자리 |

## SP-06 숫자 gap의 의미를 확인한다

**수동**

숫자 prop이 컴포넌트마다 다르게 해석된다. 숫자를 넘기기 전에 그 컴포넌트가 어떻게 바꾸는지 확인한다.

| 쓰는 법 | 실제 값 |
|---|---|
| `Stack gap={3}`, `Inline gap={3}`, `Box gap={3}` | 3px (`space()`가 px로) — 4px 위반 |
| `GridContainer gap={6}` | `var(--ig-space-6)` (척도 번호, 레거시) |
| `gap="var(--ig-spacing-8)"` | 8px ← 이렇게 쓴다 |

## SP-07 촘촘한 작업 화면과 단일 폼 화면

**수동**

작업 화면(Catalog, Class, Dashboard, Settings, Edge)은 촘촘하다: 32px 컨트롤, 관련 항목 8px, 카드 안쪽 16px.

단일 폼 화면(Login, Signup, Create Project)은 빈 화면에 할 일이 하나라 넉넉하다.

| 단일 폼 | 값 |
|---|---:|
| 폼 상자 안쪽 | 32px |
| 로고→폼 상자, 제목→첫 필드, 섹션 사이, 마지막 필드→주 버튼 | 24px |
| 필드 묶음 사이 | 16px |
| 라벨→필드 | 8px (`FieldGroup` + `FieldLabel`) |
| 주 버튼→아래 링크 | 16px |
| 필드·버튼 높이 | 40px (`size="lg"`) |

- 필드에는 항상 보이는 라벨이 있다(`FieldLabel`을 `htmlFor`로 연결, 13px, 문장형 대소문자). placeholder는 예시를 보여 준다. 라벨 대신 쓰지 않는다.
- 주 버튼은 `solid`.
- 긴 폼의 섹션은 제목 + 필드 + 1px 선이다. 폼 상자 안에 또 상자를 넣지 않는다.

## SP-08 페이지 레이아웃

**수동**

- 본문 최대 폭 1280px: `--ig-page-max-width`.
- 레이아웃 크기는 `--ig-layout-size-*`([SZ-03](./07-size-icon.md#sz-03-레이아웃-크기와-팝업-크기)).
- breakpoint: 640, 720, 768, 860, 1024, 1280px. Storybook 검증 폭: 375, 768, 1280, 1440, 1920px.
- 페이지가 viewport와 스크롤을 가진다. 패널은 자기 안쪽 스크롤만 가진다. 접힌 열은 `inert`.
- 페이지 배경은 평평한 `--ig-color-bg-canvas`. 장식용 그라데이션 없음.
