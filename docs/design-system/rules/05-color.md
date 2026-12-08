# 05 색 (`CO`)

[← 목차](../README.md)

- [CO-01 의미 색 토큰만](#co-01-의미-색-토큰만)
- [CO-02 accent는 상호작용과 선택에만](#co-02-accent는-상호작용과-선택에만)
- [CO-03 색만으로 상태를 말하지 않는다](#co-03-색만으로-상태를-말하지-않는다)
- [CO-04 대비](#co-04-대비)
- [CO-05 모드](#co-05-모드)

## CO-01 의미 색 토큰만

**자동** · `check:style-literals`가 components·patterns·page packages의 hex·`rgb()`·`hsl()`·`oklch()`를 막는다(스토리·테스트 제외). `lint:style`도 page packages의 hex를 막는다.

| 역할 | 토큰 | 쓰는 곳 |
|---|---|---|
| 캔버스 | `--ig-color-bg-canvas` | 페이지 배경 |
| 헤더 | `--ig-color-surface-header` | 상단 바, 고정 chrome |
| 패널 | `--ig-color-surface-panel` | 사이드바, 작업 패널 |
| 올라온 면 | `--ig-color-surface-raised` | 카드, 메뉴, 올라온 컨트롤 |
| 상호작용 면 | `--ig-color-surface-interactive` | 쉬고 있는 상호작용 면 |
| 글자 | `--ig-color-text-primary` / `-secondary` / `-muted` | 제목·본문 / 보조 / 메타·힌트 |
| 경계 | `--ig-color-border-subtle` | 패널·컨트롤 경계 |
| accent | `--ig-color-accent` / `-accent-strong` | 선택·focus·주 액션 / 눌림 |
| focus ring | `--ig-color-accent-ring` | focus 표시 |
| 상태 | `--ig-color-success` / `-warning` / `-danger` | 성공·실행 / 경고·업로드 / 파괴·실패 |

- 상태, 차트, annotation, 선택, 오버레이용 alias가 이미 있다(`selection-bg`, `danger-bg-soft`, `success-bg-soft` 등). 먼저 찾아 쓴다. 전체 목록: Storybook `Foundations / Token Overview`.
- foundation 원색(`--ig-color-blue-500`)과 투명도를 섞어 새 색을 만들지 않는다. 필요한 의미 색이 없으면 [TOK-05](./02-tokens.md#tok-05-토큰이-없으면-먼저-제안한다).

## CO-02 accent는 상호작용과 선택에만

**수동**

accent 파랑은 "누를 수 있음·선택됨·focus"를 뜻한다. 장식, 강조 제목, 아이콘 색칠에 쓰지 않는다. 강조가 필요하면 글자 역할·굵기로 한다.

## CO-03 색만으로 상태를 말하지 않는다

**수동**

상태는 색 외에 글자나 모양으로도 보인다(아이콘, 라벨, 점+글자). 색맹 사용자와 흑백 인쇄에서 구분돼야 한다.

## CO-04 대비

**일부 자동** · Storybook a11y(axe `color-contrast`)가 글자 대비를 잡는다. 아이콘·배지·차트 대비는 **수동**.

- 목표 WCAG 2.2 AA: 본문 글자 4.5:1, 큰 글자·UI 경계·아이콘 3:1.
- 배지·상태 점 같은 작은 요소도 본다. 예: Deflectometry 프로젝트 배지는 `accent-strong`/`on-accent` 짝(5.46:1)을 쓴다. 이전 2.83:1 짝으로 되돌리지 않는다.
- 알려진 미결: 알림 숫자 배지(`#EDF2F7` on `#FF9A9A`, 약 1.9:1)는 결정 대기 중이다.

## CO-05 모드

**수동**

- Platform 페이지의 기본 계약은 dark 모드다(`platformV001` preset: industrial-dark, compact, default brand).
- light 모드는 같은 의미 토큰 계약을 지킨다. 같은 계층과 대비를 유지한다.
- 다크 모드를 위해 컴포넌트에서 색을 분기하지 않는다. 토큰이 모드를 처리한다.
