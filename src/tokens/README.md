# Tokens Layer

이 폴더는 디자인 값의 source of truth를 가진다. 사용 규칙은 [`docs/design-system/`](../../docs/design-system/README.md)을 따른다(특히 [02 토큰](../../docs/design-system/rules/02-tokens.md)).

## Layers

- `core/` (17 카테고리)
  - raw 절대값:
    - **Color**: `colors.ts` (foundationColors 다크/라이트), `chart-colors.ts` (Recharts palette)
    - **Spacing**: `spacing.ts` — `spacing4` (`--ig-spacing-{px}` 4px 척도), `spacingRoles` (`--ig-gap-*`·`--ig-inset-*`), 레거시 `spacingScale` (`--ig-space-*`; 새 코드는 0·1px·음수만)
    - **Typography**: `typography.ts` (font family, weight, letter-spacing, 텍스트 역할 `--ig-text-<role>` + `-leading`; 레거시 `--ig-font-size-*`)
    - **Radius**: `radius.ts` (깊이별 `--ig-depth-1|2|3-radius` 포함)
    - **Component sizes**: `component-sizes.ts` (`--ig-size-*`, 4배수 테스트)
    - **Layout sizes**: `layout-sizes.ts` (`--ig-layout-size-*`, 4배수 테스트)
    - **Shadow**: `shadows.ts` (dark + light)
    - **Border**: `borders.ts` (1px/2px/3px)
    - **Effects**: `effects.ts` (blur 2xs/xs/sm/md/lg/xl)
    - **Motion**: `motion.ts` (15+ tier — fastest/swift/fast/normal/slow + spinner/shimmer/progress/skeleton/sync-spin/mobile-nav)
    - **Z-index**: `z-index.ts` (hidden ~ tooltip, 25+ tier)
    - **Breakpoints**: `breakpoints.ts` (sm/smPlus/md/lg/xl + media helpers)
    - **Opacity**: `opacity.ts` (hidden ~ near, 11 tier)
    - **Layout**: `layout.ts` — 일반 (pageMaxWidth/topbar/sidebarHeader/sidebarCollapse/panelMinHeight/loadingPanelHeight/shadowYOffset/shadowBlur/formLabelCol/formLabelColWide) + domain (capture-bar/-grid/histogram-*/datasetCard-*/log-*)
    - **Control sizes**: `control-sizes.ts` (xs/xsPlus/sm/smPlus/md/midPlus/midPlusTall/lg/xl/2xl/2xlWide/3xl/3xlPlus, 13 tier)
    - **Popup sizes**: `popup-sizes.ts` (3xs ~ 4xl + 3xsPlus(96)/2xsNarrow(120)/2xsPlus/xsNarrow(190)/xsTight(210)/xsPlus(240)/smNarrow(260)/mdNarrow(300)/lgPlus(440)/2xlNarrow/2xlWide/3xlNarrow/3xlMid/3xlWide/4xlNarrow + listMin(200)/filterPanel(380), popupSizes + popupSizeNumbers 변형)
    - **Icon sizes**: `icon-sizes.ts` (sub/2xs/xs/xsPlus/sm/smPlus/md/lg/xl/2xl/3xl + iconSizeNumbers 변형 + svgStrokeWidths)
    - **Chart heights**: `chart-heights.ts` (sm/smPlus/md/lg/xl/xlPlus/2xl/3xl)
    - **Scales**: `scales.ts` (transformScale press/drag/hoverLift + aspectRatios square/landscape/wide/ultra-wide/portrait)

- `semantic/`
  - 의미 기반 토큰 — `IngradientTheme` interface (`types.ts`) + `states/` (status / alerts / charts 상태별 색)
  - **Semantic alias 카테고리** (Phase 79/86):
    - State interaction: `selection-bg`, `focus-bg-soft`, `accent-soft-surface[-hover]`, `active-bg`
    - Danger states: `danger-bg-soft/-bg/-bg-hover/-bg-strong`, `danger-overlay[-hover]`, `danger-button-bg/-border`
    - Success states: `success-bg-soft/-bg`
    - Warning state: `warning-bg`

- `modes/`
  - light / dark — `ingradientThemeDark`, `ingradientThemeLight` + `themes` aliases
  - Light variant 분기: 100+ color 토큰 (Phase 78 — overlay/capture/red/green/amber/coral/slate/project-tag/blue-tint/blue-strong 전부)

- `brands/`
  - 고객사별 accent override — `default` / `finemtech` (orange) / `samsung` (deep blue)
  - 의도된 좁은 scope: accent / accent-strong / accent-soft / accent-ring 4개만 변경
  - brand override는 base theme 전체를 복제하지 않고 `src/tokens/brands/index.ts`의 registry를 통해 조합한다.

- `density/`
  - 정보 밀도 — `comfortable` (medical 기본) / `compact` (platform/edge 기본) / `ultra-dense` (대시보드)
  - control-height-sm/md/lg 3 tier override (특수 tier 는 component-specific dimension 유지)
  - `src/tokens/density/types.ts`의 typed contract와 registry를 사용한다.

- `themes/`
  - 제품 분위기 preset — `industrial-dark` / `medical-dark`
  - light/dark semantic mode 자체는 `modes/`가 소유하고, `themes/`는 mode 위에 제품별 token 조합을 제공한다.

- `presets/`
  - Theme + Brand + Density 조합 snapshot — `compose.ts` + `edge` / `medical` / `platform` 별 default

- `globals/`
  - 런타임 메커니즘 — CSS 변수 생성 (`token-css-variables.ts`), Theme Provider, Global Style

- `recipes.ts` *(backward-compat alias)*
  - `../primitives/recipes` re-export. 새 코드는 `@ingradient/ui/primitives` 에서 직접 import 권장.

## Rule Of Thumb

- raw value면 `core/`
- 의미 기반 이름이면 `semantic/` (또는 mode 별이면 `modes/`)
- CSS mixin (styled-components recipe) 이면 `src/primitives/recipes/`
- Theme + Brand + Density 조합 snapshot 이면 `presets/`

## Token consumption patterns

- **CSS context (styled-components / inline `style` string)** — `var(--ig-XXX)` 형태
- **JSX numeric prop** (`<Icon size={N} />`, `height={N}`) — `iconSizeNumbers.X` / `chartHeights.X` / `popupSizeNumbers.X` TS const
- **SVG attribute** (`strokeWidth` / `fill` / `viewBox`) — CSS var 불가, `svgStrokeWidths.X` / `chartColors.X` TS const
- **Recharts color prop** — `chartColors.blue/purple/teal/...` (palette 11종)

## Storybook

- **Canonical:** `stories/foundations/token-overview.stories.tsx` — source token과 현재 theme에서 resolve된 CSS variable을 함께 검토하는 정본. `Foundations/Token Overview`에서 light/dark 및 density를 확인한다.
- `src/tokens/tokens.stories.tsx` — 과거 수동 tile gallery의 migration 안내. token 값을 이 페이지에서 검토하지 않는다.
- Canonical Overview는 raw source (`TS`)와 runtime CSS variable (`CSS`) 소비 경로를 구분하고, global layout / Edge feature geometry / pattern geometry를 별도 표시한다.

## Important

- 직접 수정하는 곳은 `src/tokens/**`
- `lib/tokens.css` 는 generated output 이다 (`scripts/generate-tokens-css.mjs`)
- public API `@ingradient/ui/tokens` 의 surface 는 유지 — 내부 폴더 rename 은 외부에 영향 없음
- raw 색/픽셀 직접 사용 금지: `var(--ig-...)` 또는 TS const를 사용하고 `check:style-literals` 결과를 확인한다.
