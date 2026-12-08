# 디자인 시스템 규칙

`@ingradient/ui`, `@ingradient/platform-pages`, `@ingradient/edge-pages`에서 UI를 만들고 검토할 때 따르는 **유일한 기준**이다. 만드는 사람과 검토하는 사람이 같은 규칙을 본다.

- 만들 때: [`rules/`](#규칙)에서 해당 규칙의 이유와 예시를 읽는다.
- 검토할 때: [`review/checklist.md`](./review/checklist.md)를 PR마다 채운다. 체크리스트는 규칙 번호만 가리키고 값은 다시 적지 않는다.
- 규칙을 바꿀 때: 같은 PR에서 `rules/`를 고친다. 다른 문서에 값을 복사하지 않는다.

## 목차

### 규칙

| 파일 | 다루는 것 | 규칙 번호 |
|---|---|---|
| [01 계층과 의존 방향](./rules/01-layers.md) | token → primitive → component → pattern → page package, 어디에 만들지 | `LAY` |
| [02 토큰과 하드코딩 금지](./rules/02-tokens.md) | 날값 금지, 쓸 토큰과 쓰지 말 레거시 이름, 토큰이 없을 때 | `TOK` |
| [03 간격과 4px 그리드](./rules/03-spacing.md) | 4px, 테두리를 박스 안에 넣기, 예외 | `SP` |
| [04 글자](./rules/04-typography.md) | 텍스트 역할 토큰, 줄 높이, 글꼴 | `TY` |
| [05 색](./rules/05-color.md) | 의미 색 토큰, 대비, 상태 표현 | `CO` |
| [06 모서리와 표면 깊이](./rules/06-shape-depth.md) | 깊이별 radius, 평평한 페이지 영역, 그림자 | `SH` |
| [07 크기와 아이콘](./rules/07-size-icon.md) | 컨트롤 높이, 아이콘 크기, 레이아웃 크기 | `SZ` |
| [08 공용 컴포넌트 위계](./rules/08-components.md) | 직접 만들지 않고 공용 컴포넌트 쓰기, 버튼 강조, 대화상자, 패널 | `CMP` |
| [09 컴포넌트 API](./rules/09-component-api.md) | props 이름, controlled, forwardRef, slot, 하위 호환 | `API` |
| [10 상태와 움직임](./rules/10-states-motion.md) | hover·focus·pressed·disabled·loading, 모션 | `ST` |
| [11 접근성](./rules/11-a11y.md) | 키보드, 이름, landmark, 대화상자, 대비 | `A11Y` |
| [12 Storybook과 파일](./rules/12-storybook-files.md) | 스토리 계약, 자동 검사 범위, 파일 크기 | `SB`, `FILE` |

### 검토

- [PR 검토 체크리스트](./review/checklist.md) — 규칙 번호별 차단·권고, 자동·수동
- [검사 실행 방법](./review/verify.md) — CI 단계, 로컬 명령, 측정 스크립트, 결과 보고

## 규칙 번호와 검사 표시

규칙은 `SP-03`처럼 **분류-번호**로 부른다. PR 리뷰 코멘트에서도 이 번호를 쓴다. 번호는 지우거나 재사용하지 않는다. 규칙을 없애면 "폐지"로 표시한다.

각 규칙 옆에 검사 방법을 적는다.

| 표시 | 뜻 |
|---|---|
| **자동** | CI가 실패시킨다. 어떤 검사가 잡는지 함께 적는다. |
| **일부 자동** | 검사가 일부 경로·스토리에서만 돈다. 나머지는 사람이 본다. |
| **수동** | 사람이 판단해야 한다. 체크리스트에서 반드시 본다. |
| **자동화 예정** | 지금은 수동이다. 검사가 추가되면 표시를 **자동**으로 바꾼다. |

> 자동 검사를 통과했다고 규칙을 모두 지킨 것은 아니다. 2026-12-03 Platform PR들은 CI를 통과했지만 4px·접근성·직접 만든 대화상자 문제가 있었다. 4px 검사가 페이지 스토리에서만 돌기 때문이다. 수동 항목은 반드시 사람이 본다.

## 새 코드와 기존 코드

- **새 코드**(PR에서 추가·수정한 줄)는 모든 규칙을 지킨다.
- **기존 코드**에 남은 위반은 [남은 빚](./rules/02-tokens.md#남은-빚)에 적힌 것만 허용된다. 검토자는 PR이 건드리지 않은 기존 위반을 그 PR의 실패로 보지 않는다. 대신 PR이 그 파일을 고친다면 같은 줄의 레거시를 함께 정리해도 좋다.

## 다른 문서와의 관계

- [`DESIGN.md`](../../DESIGN.md) — 이 폴더로 가는 짧은 안내. 값은 여기 `rules/`에 있다.
- [`docs/guides/ui-workflow.md`](../guides/ui-workflow.md) — 큰 UI 작업의 기획·Phase 요청 템플릿.
- [`packages/platform-pages/README.md`](../../packages/platform-pages/README.md), [`stories/pages/platform/0.0.1/README.md`](../../stories/pages/platform/0.0.1/README.md) — 패키지와 페이지 스토리 계약.
- 결정 배경은 `docs/reports/`의 날짜별 리포트에 있다. 예: 4px 기반 결정 D1–D13은 [`2026-10-27-foundations-report.ko.html`](../reports/2026-10-27-foundations-report.ko.html).
