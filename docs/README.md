# 문서 목차

`ingradient-ui`의 모든 문서는 여기서 시작한다.

## 누가 무엇을 읽는가

| 하려는 일 | 읽을 문서 |
|---|---|
| UI를 만들거나 고친다 | [디자인 시스템 규칙](./design-system/README.md) |
| UI PR을 올리거나 검토한다 | [PR 검토 체크리스트](./design-system/review/checklist.md), [검사 실행 방법](./design-system/review/verify.md) |
| 큰 UI 작업을 기획한다 | [UI 작업 문서와 요청 템플릿](./guides/ui-workflow.md) |
| 패키지를 배포한다 | [배포 가이드](./guides/publishing.md), [릴리스 노트](./releases/README.md) |
| 저장소를 처음 본다 | [README](../README.md) |

## 구조

```text
docs/
├── README.md                이 문서
├── design-system/           만들 때와 검토할 때 같은 기준
│   ├── README.md            목차, 규칙 번호 체계
│   ├── rules/01–12          규칙 (유일한 출처)
│   └── review/              체크리스트, 검사 실행 방법
├── guides/                  작업 절차 (기획 템플릿, 배포)
├── releases/                버전별 릴리스 노트
└── reports/                 날짜별 작업 리포트 (당시 기록, 현재 기준 아님)
```

## 코드 옆 문서

해당 폴더의 사용법이라 코드 옆에 둔다.

| 문서 | 내용 |
|---|---|
| [`DESIGN.md`](../DESIGN.md) | `design-system/`으로 가는 안내 |
| [`CLAUDE.md`](../CLAUDE.md) | AI 작업 규칙 |
| [`CHANGELOG.md`](../CHANGELOG.md) | 변경 기록 |
| [`src/tokens/README.md`](../src/tokens/README.md) | 토큰 폴더 구조 |
| [`src/components/README.md`](../src/components/README.md), [`src/patterns/README.md`](../src/patterns/README.md) | 계층 폴더 안내 |
| [`packages/platform-pages/README.md`](../packages/platform-pages/README.md) | Platform 화면 패키지 계약 |
| [`packages/platform-pages/src/catalog/README.md`](../packages/platform-pages/src/catalog/README.md) | Catalog 화면 |
| [`stories/pages/README.md`](../stories/pages/README.md) | 페이지 스토리 |
| [`stories/pages/platform/0.0.1/README.md`](../stories/pages/platform/0.0.1/README.md), [`MIGRATION.md`](../stories/pages/platform/0.0.1/MIGRATION.md) | Platform 0.0.1 스토리 계약과 검증 기록 |
| [`stories/pages/edge/0.0.1`](../stories/pages/edge/0.0.1/README.md), [`0.0.5`](../stories/pages/edge/0.0.5/README.md), [`0.0.6`](../stories/pages/edge/0.0.6/README.md) | Edge 버전별 스토리 |
| [`stories/builders/README.md`](../stories/builders/README.md), [`stories/fixtures/README.md`](../stories/fixtures/README.md) | 스토리 도구와 fixture |

## 날짜별 리포트

`reports/`는 그날 작업의 검증·전달 기록이다. 현재 기준은 `design-system/`과 코드를 따른다. 주요 결정의 배경:

- [2026-10-26 표면 깊이 설계](./reports/2026-10-26-surface-depth-design.ko.html)
- [2026-10-27 기반(4px, 글자, 크기) 결정 D1–D13](./reports/2026-10-27-foundations-report.ko.html)
- [2026-11-16 Edge 실제 앱과 4px](./reports/2026-11-16-edge-real-app-4px.ko.html)

## 지운 문서

2026-12-06에 끝난 계획·감사·옛 참조 문서(`docs-legacy/` 207개, `docs/reference/`, `ui-refactoring-rule.md`, `docs/guides/ui-audit.md`)를 지웠다. 쓸 만한 내용은 `design-system/`과 `guides/`로 옮겼다. 원문은 커밋 [`7c2988ba`](https://github.com/InGradient/ingradient-ui/tree/7c2988ba)에 있다.

```bash
git show 7c2988ba:docs-legacy/README.md     # 예: 지운 문서 보기
git ls-tree -r --name-only 7c2988ba docs-legacy
```
