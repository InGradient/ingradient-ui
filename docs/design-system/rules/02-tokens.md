# 02 토큰과 하드코딩 금지 (`TOK`)

[← 목차](../README.md)

- [TOK-01 디자인 값은 토큰으로](#tok-01-디자인-값은-토큰으로)
- [TOK-02 토큰을 고르는 순서](#tok-02-토큰을-고르는-순서)
- [TOK-03 레거시 이름을 새 코드에 쓰지 않는다](#tok-03-레거시-이름을-새-코드에-쓰지-않는다)
- [TOK-04 없는 토큰을 참조하지 않는다](#tok-04-없는-토큰을-참조하지-않는다)
- [TOK-05 토큰이 없으면 먼저 제안한다](#tok-05-토큰이-없으면-먼저-제안한다)
- [TOK-06 토큰 원본은 `src/tokens`](#tok-06-토큰-원본은-srctokens)
- [남은 빚](#남은-빚)

## TOK-01 디자인 값은 토큰으로

**일부 자동** · 색: `check:style-literals`(components·patterns·page packages), `lint:style`(page packages의 hex). 간격·글자 크기: `lint:style`(page packages의 `padding`·`margin`·`gap`·`font-size`·`letter-spacing`만). 그 밖(`src/`의 px, `width`·`height`, 인라인 `style`)은 **수동** → **자동화 예정**.

색, 간격, 모서리, 글자 크기·굵기·줄 높이, 그림자, 테두리 두께, 크기, 모션, z-index, 투명도는 직접 쓰지 않는다.

```tsx
// ✗
background: #181818;
padding: 12px 14px;
border-radius: 6px;
font-size: 13px;
<Icon size={14} />
style={{ marginTop: 6 }}

// ✓
background: var(--ig-color-surface-raised);
padding: var(--ig-spacing-12);
border-radius: var(--ig-depth-2-radius);
font-size: var(--ig-text-body-sm);
line-height: var(--ig-text-body-sm-leading);
<Icon size={iconSizeNumbers.md} />
```

허용되는 날값: `0`, `auto`, `inherit`, `%`, `vh`·`dvh` 같은 viewport 비율, `1fr`, 각도, 애니메이션 keyframe 안의 비율. 그 밖에 날값이 꼭 필요하면 같은 줄에 `/* 이유 */`를 적는다.

"상수로 빼면 된다"는 뜻이 아니다. 파일 안에 `const GAP = 6`을 만드는 것도 하드코딩이다. 디자인 값은 토큰에서 온다.

## TOK-02 토큰을 고르는 순서

**수동**

컴포넌트 안에서는 이 순서로 고른다.

1. **역할(semantic) 토큰** — 의미가 이름에 있는 것: `--ig-color-text-muted`, `--ig-gap-related`, `--ig-text-body`.
2. **recipe** — 반복되는 스타일 묶음: `surfacePanel`, `controlField`, `paddingInsideBorder()` (`@ingradient/ui/primitives`).
3. **크기·축 토큰** — `--ig-spacing-{px}`, `--ig-size-*`, `--ig-icon-*`, `--ig-control-height-*`, `--ig-layout-size-*`.
4. **foundation 색**(`--ig-color-blue-500` 같은 원색)은 컴포넌트에서 쓰지 않는다. 의미 토큰이 없으면 [TOK-05](#tok-05-토큰이-없으면-먼저-제안한다).

축을 빌려 쓰지 않는다. 컴포넌트 자체 크기에 간격·아이콘 토큰을 쓰면 한 축을 바꿀 때 상관없는 컴포넌트가 같이 변한다([SZ-04](./07-size-icon.md#sz-04-크기는-다른-축을-빌리지-않는다)).

## TOK-03 레거시 이름을 새 코드에 쓰지 않는다

**수동** → **자동화 예정**(새로 추가된 줄만 차단)

| 쓰지 않는 이름 | 대신 쓰는 것 | 근거 |
|---|---|---|
| `--ig-space-1` … `--ig-space-13` | `--ig-spacing-{px}` 또는 간격 역할 토큰 | [SP-01](./03-spacing.md#sp-01-간격은-4px의-배수) |
| `--ig-font-size-*` | `--ig-text-<role>` + `--ig-text-<role>-leading` | [TY-01](./04-typography.md#ty-01-글자는-역할-토큰으로) |
| 숫자 gap (`Stack gap={3}` = 3px), `tokenSpace(n)` (= `--ig-space-n`) | `gap="var(--ig-spacing-8)"` 같은 토큰 문자열 | [SP-06](./03-spacing.md#sp-06-숫자-gap의-의미를-확인한다) |
| `--ig-control-height-xs-plus`, `-sm-plus`, `-mid-plus` | 표의 `xs`·`sm`·`md`·`lg` | [SZ-01](./07-size-icon.md#sz-01-컨트롤-높이) |
| 숫자 `weight={600}`, raw `letterSpacing` 변수 | `weight="semibold"`, 짧은 별칭(`"wide"`) | [TY-03](./04-typography.md#ty-03-굵기와-자간은-별칭으로) |

예외: `--ig-space-0`, `--ig-space-1px`, `--ig-space-neg-1px`, `--ig-space-neg-2px`는 4px 척도에 이름이 없어서 계속 쓴다.

## TOK-04 없는 토큰을 참조하지 않는다

**수동** → **자동화 예정**(PR #29의 검사)

`var(--ig-없는-이름)`은 오류 없이 무시되고 스타일이 적용되지 않는다. 예: `--ig-layout-page-max-width`는 없고 `--ig-page-max-width`가 맞다. 새 변수 이름은 `src/tokens/globals/token-css-variables.ts`나 Storybook `Foundations / Token Overview`에서 확인한다.

## TOK-05 토큰이 없으면 먼저 제안한다

**수동**

1. 비슷한 토큰이 이미 있는지 찾는다(위 두 곳).
2. 없으면 PR이나 이슈에 제안한다: 이름, 값, 어디에 쓰는지, 왜 기존 토큰으로 안 되는지.
3. 승인 뒤 `src/tokens/core/*` → `token-css-variables.ts`에 추가한다. 크기 계열은 4의 배수여야 한다(단위 테스트가 검사).
4. 한 화면만 위한 토큰은 만들지 않는다. 한 화면만 쓰는 값이면 그 화면이 기존 토큰을 쓰도록 디자인을 맞춘다.

## TOK-06 토큰 원본은 `src/tokens`

**자동** · 빌드가 `lib/tokens.css`를 다시 만든다.

- 원본: `src/tokens/core/*` → `modes/build-theme.ts` → `globals/token-css-variables.ts` → `renderTokensCss()`.
- `lib/tokens.css`를 직접 고치지 않는다. `lib/`는 빌드 산출물이다.
- React 앱: `IngradientThemeProvider` + `IngradientGlobalStyle`. CSS만 쓰는 앱: `import '@ingradient/ui/tokens.css'`.

## 남은 빚

기존 코드에 남아 있어 검토에서 허용하는 것. 새 코드에서는 허용하지 않는다. 해당 파일을 고치는 PR은 같은 줄을 정리해도 좋다.

| 항목 | 위치 (2026-12-06 기준) | 정리 방향 |
|---|---|---|
| `--ig-space-*` (0·1px·음수 제외) | `src/` 약 510곳. Platform·Edge page package는 정리됨 | `--ig-spacing-{px}` 또는 역할 토큰 |
| `--ig-font-size-*` | `src/` 98개 파일 | 텍스트 역할 토큰 |
| 간격 역할 토큰(`--ig-gap-*`, `--ig-inset-*`) 미사용 | 공용 컴포넌트가 아직 숫자를 고름 | 공용 컴포넌트부터 적용 |
| 깊이별 표면 톤·그림자 | `surfacePanel` recipe | 시험 후 `SurfaceDepthProvider`와 함께 적용 |
| 쓰지 않는·중복 컨트롤 높이 | `control-height-xs-plus`, `sm-plus`, `mid-plus` | 다음 breaking release에서 제거 |
| 모서리 이름과 값 불일치 | `--ig-radius-sm`=10, `md`=14, `lg`=20, `xl`=24px | 새 코드는 깊이 토큰(`--ig-depth-N-radius`)을 쓴다 |
| 고대비 모드 | `.storybook/preview.tsx` 자리표시 | 실제 고대비 preset을 만든 뒤 지원을 주장한다 |
| i18n | Storybook locale 도구 | 번역과 한글 레이아웃 검증은 i18n 단계에서 |
| ClassManage 모바일 화면 | `packages/platform-pages/src/class-manage` | 모바일 shell을 만든 뒤 375px 흐름을 주장한다 |

이 표는 줄이기만 한다. 새 빚을 더하려면 검토자의 승인과 이유가 필요하다.
