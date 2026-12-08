# PR 검토 체크리스트

[← 목차](../README.md) · [검사 실행 방법](./verify.md)

UI를 바꾸는 PR마다 작성자가 먼저 채우고, 검토자가 다시 확인한다. 값과 이유는 규칙 문서에 있다. 여기서는 규칙 번호만 가리킨다.

- **차단**: 지키지 않으면 병합하지 않는다.
- **권고**: 고치기를 요청하되, 이유가 있으면 후속 작업으로 넘길 수 있다.
- **자동**: CI가 실패시킨다. 검토자는 CI가 초록인지만 본다.
- **수동**: CI가 통과해도 사람이 직접 본다. **이 칸이 이 체크리스트의 핵심이다.**

리뷰 코멘트는 규칙 번호로 쓴다. 예: `SP-03: 이 목록 상자는 테두리가 바깥에 붙어 90px → 92px가 됨. paddingInsideBorder로.`

## 0. PR 설명

| | 항목 | 확인 |
|---|---|---|
| 차단 | 무엇을 왜 바꿨는지, 영향받는 화면·스토리 ID | 수동 |
| 차단 | 화면이 바뀌면 전후 캡처(같은 viewport·상태) | 수동 |
| 차단 | 새 view·큰 화면 변경에 페이지 스토리가 있는지, 없으면 이유 ([SB-04](../rules/12-storybook-files.md#sb-04-새-view에는-페이지-스토리를-만든다)) | 수동 |
| 권고 | 이 PR이 [남은 빚](../rules/02-tokens.md#남은-빚)을 늘리지 않는지 | 수동 |

## 1. 자동 검사 (CI)

| | 규칙 | 검사 |
|---|---|---|
| 차단 | [LAY-02](../rules/01-layers.md#lay-02-의존은-아래로만) 의존 방향, [LAY-03](../rules/01-layers.md#lay-03-apistorerouter를-모른다) store·API import, [API-02](../rules/09-component-api.md#api-02-공통-props-이름) props 이름 | `npm run lint` |
| 차단 | [TOK-01](../rules/02-tokens.md#tok-01-디자인-값은-토큰으로)·[SP-01](../rules/03-spacing.md#sp-01-간격은-4px의-배수)·[TY-01](../rules/04-typography.md#ty-01-글자는-역할-토큰으로) page package 날값, [FILE-03](../rules/12-storybook-files.md#file-03-styled-components-함정) `//` 주석 | `npm run lint:style` |
| 차단 | [CO-01](../rules/05-color.md#co-01-의미-색-토큰만) 색 날값 | `npm run check:style-literals` |
| 차단 | [SP-02](../rules/03-spacing.md#sp-02-렌더링된-높이도-4px) 4px, [SB-05](../rules/12-storybook-files.md#sb-05-테스트용-글자는-화면에-보이지-않는다) 테스트 글자, [A11Y-01](../rules/11-a11y.md#a11y-01-목표와-차단-기준) axe | `npm run test-storybook` (**페이지 스토리만**) |
| 차단 | 토큰 4배수, 단위 동작 | `npm test` |
| 차단 | [LAY-07](../rules/01-layers.md#lay-07-public-export는-barrel에서만) public 경로, 소비자 빌드 | `check:exports`, `check-packed-consumer.mjs`, `build:smoke-consumer` |
| 차단 | [SB-07](../rules/12-storybook-files.md#sb-07-시각-기준선은-ci에서만) 시각 회귀 | `npm run test:visual` |

자동 검사는 **페이지 스토리, page package CSS, 색**에 강하고, **`src/` 공용 코드의 px, 부품 스토리, 컴포넌트 선택**에 약하다. 아래 수동 항목이 그 빈자리다.

## 2. 수동 검사 — 토큰과 그리드

| | 규칙 | 볼 것 |
|---|---|---|
| 차단 | [TOK-01](../rules/02-tokens.md#tok-01-디자인-값은-토큰으로) | `src/`와 인라인 `style`의 px·ms·숫자 크기. 파일 상수로 숨긴 값 |
| 차단 | [TOK-03](../rules/02-tokens.md#tok-03-레거시-이름을-새-코드에-쓰지-않는다) | 새 줄의 `--ig-space-N`, `--ig-font-size-*`, 숫자 `gap`, 숫자 `weight` |
| 차단 | [TOK-04](../rules/02-tokens.md#tok-04-없는-토큰을-참조하지-않는다) | 새 `var(--ig-…)` 이름이 실제로 있는지 |
| 차단 | [SP-02](../rules/03-spacing.md#sp-02-렌더링된-높이도-4px) | 부품 스토리만 있는 PR은 [직접 측정](./verify.md#4px-직접-측정) |
| 차단 | [SP-03](../rules/03-spacing.md#sp-03-테두리는-박스-안에) | 테두리 있는 박스의 padding, 구분선 방식 |
| 차단 | [SP-04](../rules/03-spacing.md#sp-04-그리드-예외) | `grid4px: 'off'`·`storyHarness: 'off'`에 이유 주석 |
| 권고 | [SP-05](../rules/03-spacing.md#sp-05-숫자보다-역할을-고른다), [SP-06](../rules/03-spacing.md#sp-06-숫자-gap의-의미를-확인한다) | 역할 토큰, 숫자 gap의 실제 값 |
| 차단 | [SH-01](../rules/06-shape-depth.md#sh-01-안쪽-표면은-바깥보다-덜-둥글다) | 안쪽 radius가 바깥보다 작은지 ([측정](./verify.md#표면-깊이-측정)), 직접 지정 radius의 이유 |
| 권고 | [SH-02](../rules/06-shape-depth.md#sh-02-페이지-영역은-평평하다), [SH-03](../rules/06-shape-depth.md#sh-03-장식용-상자로-감싸지-않는다) | 페이지 영역이 평평한지, 장식 상자 |
| 차단 | [SZ-02](../rules/07-size-icon.md#sz-02-아이콘-크기) | 아이콘 12/16/20/24, 숫자 size 없음, 새 아이콘의 registry 등록 |
| 권고 | [SZ-01](../rules/07-size-icon.md#sz-01-컨트롤-높이), [SZ-03](../rules/07-size-icon.md#sz-03-레이아웃-크기와-팝업-크기), [SZ-04](../rules/07-size-icon.md#sz-04-크기는-다른-축을-빌리지-않는다), [SZ-05](../rules/07-size-icon.md#sz-05-찌그러지지-않게) | 크기 토큰 선택, 찌그러짐 |
| 권고 | [TY-02](../rules/04-typography.md#ty-02-줄-높이는-px-짝으로), [TY-03](../rules/04-typography.md#ty-03-굵기와-자간은-별칭으로), [TY-06](../rules/04-typography.md#ty-06-문구-표기) | 줄 높이 짝, 굵기 별칭, 문장형 표기 |

## 3. 수동 검사 — 컴포넌트 위계

| | 규칙 | 볼 것 |
|---|---|---|
| 차단 | [LAY-04](../rules/01-layers.md#lay-04-어디에-만들지-아래-계층부터), [LAY-05](../rules/01-layers.md#lay-05-component와-pattern-구분), [LAY-06](../rules/01-layers.md#lay-06-제품-의미는-page-package로) | 새 파일의 계층이 맞는지 |
| 차단 | [CMP-01](../rules/08-components.md#cmp-01-있으면-쓴다-직접-만들지-않는다) | 공용 컴포넌트가 있는데 새로 만들거나 덮어쓴 것 |
| 차단 | [CMP-02](../rules/08-components.md#cmp-02-버튼-강조-단계) | 화면·대화상자마다 `solid` 하나, 파괴는 `danger`, `accent`는 토글만 |
| 차단 | [CMP-03](../rules/08-components.md#cmp-03-아이콘-버튼과-패널-접기) | 패널 접기 아이콘 짝, X는 닫기 전용 |
| 차단 | [CMP-04](../rules/08-components.md#cmp-04-대화상자) | 대화상자를 직접 만들지 않았는지 |
| 권고 | [CMP-05](../rules/08-components.md#cmp-05-메뉴와-popover)–[CMP-10](../rules/08-components.md#cmp-10-앱-틀) | 메뉴, 입력, 표, 설정 섹션, 상태 표시, 앱 틀 |
| 권고 | [API-01](../rules/09-component-api.md#api-01-도메인을-모르는-props)–[API-08](../rules/09-component-api.md#api-08-공용-컴포넌트가-부족할-때) | props 이름·controlled·slot, breaking 여부 |

## 4. 수동 검사 — 상태, 접근성, 스토리

| | 규칙 | 볼 것 |
|---|---|---|
| 차단 | [ST-02](../rules/10-states-motion.md#st-02-focus), [ST-03](../rules/10-states-motion.md#st-03-상태-우선순위) | 안쪽 focus ring, focus가 hover보다 우선 |
| 권고 | [ST-01](../rules/10-states-motion.md#st-01-상호작용-상태를-모두-갖는다), [ST-04](../rules/10-states-motion.md#st-04-disabled)–[ST-07](../rules/10-states-motion.md#st-07-움직임) | 상태 전부, 모션 토큰 |
| 차단 | [A11Y-02](../rules/11-a11y.md#a11y-02-키보드로-모든-주-작업), [A11Y-03](../rules/11-a11y.md#a11y-03-버튼이-아닌-클릭-요소) | 키보드로 주 작업, 가짜 버튼 |
| 차단 | [A11Y-06](../rules/11-a11y.md#a11y-06-대화상자와-오버레이), [A11Y-07](../rules/11-a11y.md#a11y-07-숨긴-것은-정말-숨긴다) | backdrop `aria-hidden`, 닫힌 것 `inert` |
| 권고 | [A11Y-04](../rules/11-a11y.md#a11y-04-접근-이름), [A11Y-05](../rules/11-a11y.md#a11y-05-landmark와-제목), [A11Y-08](../rules/11-a11y.md#a11y-08-차트와-캔버스), [A11Y-09](../rules/11-a11y.md#a11y-09-링크와-메시지) | 문맥 있는 이름, landmark, 차트 표 |
| 차단 | [SB-01](../rules/12-storybook-files.md#sb-01-모든-public-export에-스토리), [SB-02](../rules/12-storybook-files.md#sb-02-상태를-문서로-남긴다), [SB-03](../rules/12-storybook-files.md#sb-03-스토리는-제품-view를-다시-만들지-않는다) | 새 export의 스토리와 상태 |
| 차단 | [SB-06](../rules/12-storybook-files.md#sb-06-스토리-id는-계약이다) | ID를 바꿨다면 probe·시각 대상·문서도 이동 |
| 권고 | [FILE-01](../rules/12-storybook-files.md#file-01-파일은-200줄-미만), [FILE-02](../rules/12-storybook-files.md#file-02-export와-산출물) | 200줄, named export, 개인 경로 없음 |

## 5. 화면 확인

| | 항목 |
|---|---|
| 차단 | 바뀐 스토리를 실제로 열어 Figma(또는 승인된 이전 화면)와 비교했다. "빌드 성공"은 화면 확인이 아니다. |
| 차단 | 상호작용(열기, 닫기, 입력, 선택)을 직접 해 보았다. |
| 권고 | 1440×900과 1920×1080에서 넘침·잘림이 없다. |

## 결과 남기기

검토 코멘트 마지막에 이렇게 적는다.

```text
자동: CI 통과 / 실패(단계)
수동: 차단 위반 N (규칙 번호), 권고 N (규칙 번호)
측정: 4px off-grid N, 표면 깊이 같음/역전 N (스토리 범위, viewport)
확인 못 한 것: …
```
