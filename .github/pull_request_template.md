## 무엇을, 왜

<!-- 바꾼 것과 이유. 관련 이슈·Figma 링크 -->

## 영향받는 화면

<!-- 스토리 ID 또는 Storybook 경로. 화면이 바뀌면 전후 캡처(같은 viewport·상태) -->

## 디자인 시스템 검토

[체크리스트](../docs/design-system/review/checklist.md)를 기준으로 확인한다. 리뷰 코멘트는 규칙 번호(예: `SP-03`)로 쓴다.

- [ ] CI 통과 (lint, lint:style, tsc, unit, Storybook, style-literals, doc-coverage, visual)
- [ ] 새 view·큰 화면 변경에 페이지 스토리(`Pages/Platform/0.0.1`, `Pages/Edge/0.0.6`)가 있다 — 없으면 이유: <!-- SB-04 -->
- [ ] 페이지 스토리가 없는 부분은 4px·표면 깊이를 직접 측정했다 (`scripts/audit/`) — SP-02, SH-01
- [ ] 날값 없음, 레거시 토큰(`--ig-space-N`, `--ig-font-size-*`, 숫자 gap) 새로 쓰지 않음 — TOK-01, TOK-03
- [ ] 공용 컴포넌트를 썼다 (버튼 강조, 대화상자, 패널 아이콘) — CMP-01–04
- [ ] 키보드, focus, 접근 이름, 닫힌 것 `inert`, backdrop `aria-hidden` — A11Y
- [ ] 바뀐 스토리를 실제로 열어 확인했다

## 확인 못 한 것

<!-- 직접 보지 못한 화면·상태, 남은 기준선 승인 등 -->
