# 08 공용 컴포넌트 위계 (`CMP`)

[← 목차](../README.md)

- [CMP-01 있으면 쓴다, 직접 만들지 않는다](#cmp-01-있으면-쓴다-직접-만들지-않는다)
- [CMP-02 버튼 강조 단계](#cmp-02-버튼-강조-단계)
- [CMP-03 아이콘 버튼과 패널 접기](#cmp-03-아이콘-버튼과-패널-접기)
- [CMP-04 대화상자](#cmp-04-대화상자)
- [CMP-05 메뉴와 popover](#cmp-05-메뉴와-popover)
- [CMP-06 입력](#cmp-06-입력)
- [CMP-07 목록, 표, 선택](#cmp-07-목록-표-선택)
- [CMP-08 설정 섹션](#cmp-08-설정-섹션)
- [CMP-09 빈 상태, 로딩, 오류, 배지](#cmp-09-빈-상태-로딩-오류-배지)
- [CMP-10 앱 틀](#cmp-10-앱-틀)

page 코드는 공용 컴포넌트를 **조합**한다. 다시 스타일하거나 비슷한 것을 새로 만들지 않는다.

## CMP-01 있으면 쓴다, 직접 만들지 않는다

**수동** → 일부 **자동화 예정**(`role="dialog"` 직접 사용, 버튼 흉내 `div` lint)

| 역할 | 쓸 것 (`@ingradient/ui`) |
|---|---|
| 액션 | `Button`, `IconButton`, `TextButton`, `CopyButton` |
| 입력 | `TextField`, `SearchField`, `SelectField`, `NumberField`, `DatePickerField`, `MentionTextarea`, `UploadDropzone` |
| 선택 | `Checkbox`, `Switch`, `ChipTabs`(값 고르기), `Tabs`, `VerticalTabs` |
| 대화상자 | `DialogShell`, `ConfirmDialog`, `ChoiceDialog`, `TextInputDialog`, `TwoColumnDialog`, `Drawer` |
| 떠 있는 것 | `Menu`·`MenuItem`, `MenuPopover`, `PopoverCard`, `ContextMenuWithSubmenus`, `FilterPopover`, `Tooltip`, `HelpTooltip`, `Scrim` |
| 표시 | `Table`, `SelectableListItem`, `TagList`, `Card`, `SectionPanel`, `CodeBlock`, `Divider` |
| 이미지 | `ImageCard`(모든 이미지 그리드 카드, 4:3, 이름은 hover·focus 때), `ImageGrid`·`VirtualizedImageGrid`(배치만), `SyncStatusChip`(동기화 상태) |
| 피드백 | `EmptyState`, `Skeleton`, `Spinner`, `ProgressBar`, `Alert`, `useToast`, `Badge`, `NotificationBadge`, `StatusDot` |
| 구조 | `SidebarShell`, `SettingsSection`, `ResizableColumnsLayout`, `SidePanelLayout`, `BarChartCard`·`LineChartCard`·`PieChartCard`, `ImageGrid` |

- 같은 역할을 하는 공용 컴포넌트가 있으면 그것을 쓴다. 실제 사례: 이미지 카드가 `ImageCard`와 `SelectableGridCell` 두 개라 Platform Catalog와 Edge가 달랐다(2026-12, #40에서 `ImageCard` 하나로). 모양이 조금 다르면 공용 컴포넌트에 variant·slot을 제안한다([LAY-04](./01-layers.md#lay-04-어디에-만들지-아래-계층부터)).
- 다른 제품(Platform ↔ Edge)이 같은 역할을 어떻게 했는지 먼저 본다. 같은 역할에 다른 아이콘·버튼을 쓰지 않는다.
- 공용 컴포넌트를 page에서 `styled(Button)`으로 덮어써 색·크기·모서리를 바꾸지 않는다. 배치(margin, 정렬, 폭)만 caller가 정한다.
- 모양이 비슷하다는 이유만으로 서로 다른 의미의 컴포넌트를 합치지 않는다. 합치기 전에 의미와 계층을 먼저 정한다.
- 전체 목록과 상태: Storybook `Components/*`, `Patterns/*`.

## CMP-02 버튼 강조 단계

**수동**

| variant | 쓰는 곳 |
|---|---|
| `solid` | 화면·대화상자·폼마다 **하나**의 주 액션 |
| `secondary` | 나머지 액션 (취소, 보조) |
| `tone="danger"` | 삭제·제거·되돌릴 수 없는 액션만 |
| `accent` | 도구·상태 토글만 (예: Edge ROI 토글). "강조하고 싶은 버튼"용이 아니다 |
| `ghost` | 툴바 안의 가벼운 액션 |

- `variant`를 생략하면 `solid`다. 보조 버튼에 variant를 빠뜨리지 않는다.
- 중요한 액션이 선(line) 버튼이고 사소한 액션이 solid인 화면은 실패다.
- line·ghost·icon 버튼은 hover·pressed에서도 solid 채움을 갖지 않는다. 같은 색 계열로만 변한다.
- 크기: `xs`(아이콘 전용, 패널 머리), `sm`, `md`, `lg`. 가로 padding 8/12/12/16px, 아이콘↔라벨 4px(28px 이하) · 8px(그 위). radius 8px.

## CMP-03 아이콘 버튼과 패널 접기

**수동** → **자동화 예정**(패널 접기에 X 금지 lint)

- 아이콘만 있는 버튼은 `IconButton`. 항상 접근 이름(`aria-label`)이 있고, 정사각이며 `flex-shrink: 0`.
- 패널 접기·펼치기: 왼쪽 패널은 `PanelLeftCloseIcon`/`PanelLeftOpenIcon`, 오른쪽은 `PanelRightCloseIcon`/`PanelRightOpenIcon`.
- X(`ClosePanelIcon`, `WindowCloseIcon`, `DialogCloseButton`)는 모달·대화상자 닫기 전용이다.
- 버튼 안에 글자 기호(`‹ › × ▲`)를 넣지 않는다. 아이콘 컴포넌트를 쓴다.
- 하위 메뉴 표시는 chevron 아이콘.

## CMP-04 대화상자

**일부 자동** · 공용 대화상자 테스트가 Escape·focus를 검사한다. 직접 만든 대화상자는 검사 밖이다 → **수동**.

- 대화상자는 `DialogShell` 계열로 만든다. 확인은 `ConfirmDialog`, 고르기는 `ChoiceDialog`, 이름 입력은 `TextInputDialog`.
- `role="dialog"`·`role="alertdialog"`를 가진 오버레이를 직접 만들지 않는다. 직접 만들면 Escape, focus 이동·복원, 제목 연결이 빠진다(2026-12 이미지 상세 확인창 사례).
- 공용 대화상자가 보장하는 것: 제목 연결, Escape로 닫기, 열릴 때 안으로 focus, 닫힐 때 원래 자리로 focus 복원, shell `tabIndex={-1}`. 저장·삭제 중에는 닫히지 않는다.
- 떠 있는 표면이므로 깊이 1([SH-01](./06-shape-depth.md#sh-01-안쪽-표면은-바깥보다-덜-둥글다)). 버튼은 [CMP-02](#cmp-02-버튼-강조-단계): 주 액션 하나 `solid`, 파괴 액션 `tone="danger"`.
- 오류 표시는 대화상자 안의 `Alert`.

## CMP-05 메뉴와 popover

**수동**

- `Menu`, `MenuPopover`, `PopoverCard`, `ContextMenuWithSubmenus`: 깊이 1.
- 보이기만 하는 backdrop(클릭으로 닫히는 투명 막)은 `aria-hidden="true"`.
- 필터 popover는 표 머리보다 위에 쌓인다. 경계 색·그림자는 토큰.

## CMP-06 입력

**수동**

- 높이는 [SZ-01](./07-size-icon.md#sz-01-컨트롤-높이), radius 8px, 1px 테두리, 2px 안쪽 focus ring.
- 검색창의 지우기(X) 아이콘은 글자를 입력한 뒤에만 보이고, 누르면 글자를 지운다.
- Select: focus가 hover보다 우선이다. 첫 선택 뒤 이어지는 두 번째 컨트롤이 바로 쓸 수 있게 된다.
- 체크박스·라디오 16px, radius 4px, 라벨 연결. 토글 트랙 40×24, thumb 16px(`--ig-size-*`).

## CMP-07 목록, 표, 선택

**일부 자동** · axe가 잘못된 aria 조합(`aria-allowed-attr`)을 잡는다.

- `SelectableListItem`은 `aria-pressed`를 가진 버튼이다. 목록에 `role="option"`·`aria-selected`를 덧붙이지 않는다. 묶음은 `role="group"` + 이름.
- `Table<T>`는 행에 `id`가 필요 없다. 안정된 식별은 `getRowKey`로 준다.
- 행 클릭(`onRowClick`)이 있으면 행은 키보드로 focus되고 Enter/Space로 같은 동작을 한다. 행 이름은 문맥을 담는다("Open image …"). 행 안의 컨트롤이 행 동작을 두 번 일으키지 않는다.
- 머리는 세로 스크롤 중에도 고정(sticky). 정렬 가능한 머리는 모두 같은 순환: 기본 → 한 방향 → 반대 → 기본.
- 좁은 표에서 맨 오른쪽 액션 열은 가로 스크롤 중에도 보인다(sticky).

## CMP-08 설정 섹션

**수동**

- `SettingsSection`은 제목(14px semibold) + row이고, 앞 섹션과 1px 선으로 나뉜다(위아래 24px). 모달 안의 상자가 아니다.
- `tone="danger"`만 경고 상자(위험 테두리와 옅은 배경)를 유지한다.
- Settings 모달 본문 안쪽 24px. Edge 설정 탭도 같다.
- variant 스타일은 속성으로 범위를 좁힌다(`&[data-tone='danger']`). props 조건 안에서 `&& + &`를 쓰면 모든 인스턴스에 적용된다.

## CMP-09 빈 상태, 로딩, 오류, 배지

**수동**

| 상황 | 쓸 것 |
|---|---|
| 비어 있음 | `EmptyState` (액션은 `Button`) |
| 짧은 비동기 (버튼 클릭) | `Spinner` (+ `aria-label`) |
| 데이터 자리 | `Skeleton` — 최종 레이아웃과 같은 모양이라 내용이 튀지 않는다 |
| 진행률 0–100% | `ProgressBar` (determinate만) |
| 알림 | `useToast` |
| 화면 안 오류·경고 | `Alert` |

- 숫자 배지는 한 자리일 때 원형이고, 두 자리 이상은 padding을 두고 늘어난다.
- 사이드바 알림 숫자는 `SidebarShell`의 `count`·`countLabel`로 준다(펼침: 줄 오른쪽 끝, 접힘: 아이콘 오른쪽 위). row 이름에 숫자가 들어간다("Notice, 3 unseen").

## CMP-10 앱 틀

**수동**

- Platform 작업 화면(Dashboard, Catalog, Class)은 `PlatformAppShell`(`@ingradient/platform-pages`) 안에 있다. 앱 route layout에서 한 번만 그린다.
- 틀은 router를 모른다: 앱이 `activeKey`와 `onNavigate`를 준다. row는 실제 `href`를 가진다.
- 기본: 1440px 이상 펼침(180px), 그 아래 접힘(72px). 페이지는 `height: var(--ig-page-height, 100vh)`.
- 현재 프로젝트 이름은 틀의 project switcher에 있다. 페이지 머리에 다시 쓰지 않는다.
- 아래 row(Notice, Comment, Settings, User, Sign out)는 앱이 handler를 줄 때만 그려진다. 틀은 알림·댓글·계정 상태를 갖지 않는다.
- 단일 폼 화면과 모바일은 틀 없이 그린다. 모바일 짝은 `PlatformMobileNav`(`MobileNavShell`): 닫힌 drawer는 `inert`.
- 사이드바 `aside`·`nav`는 고유한 이름을 가진다(`App sidebar`, `Main`).
