# Storybook Builders

Storybook 사이드바에서는 `Guides / Builders`에 있다. 이 도구는 페이지 패키지의 production export가 아니다. `Pages / Platform`, `Pages / Edge`는 화면 workflow, `Components / Platform`, `Components / Edge`는 단독 부품 계약, `Guides`의 Builder·예시는 실험·조합 도구다. 분류를 옮겨도 기존 `builders-*` story ID는 유지한다. [분류 기준](../../docs/reference/storybook-product-story-taxonomy.md)을 참고한다.

Storybook 안에서 layout, page composition, theme preset을 조정하고 결과를 즉시 검토하는 실험 도구다. 각 builder는 native Storybook args를 사용하며 production package API로 export하지 않는다.

## Builders

- `LayoutComposer` — Flex, Grid, Stack 등의 gap, columns, alignment 조합을 검토한다.
- `PageComposer` — pattern/layout slot을 조합하고 결과와 JSX 형태를 확인한다.
- `ThemeBuilder` — theme, brand, density, token override를 조합하고 preset export를 지원한다.

공통 draft/export support는 `stories/support/`에 둔다.

Historical context:

- [Storybook architecture](https://github.com/InGradient/ingradient-ui/blob/7c2988ba/docs-legacy/storybook_architecture_restructure.md)
- [Builder implementation plan](https://github.com/InGradient/ingradient-ui/blob/7c2988ba/docs-legacy/plan/storybook-restructure-phase-5-builders.md)
