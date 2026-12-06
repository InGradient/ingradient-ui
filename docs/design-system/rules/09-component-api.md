# 09 컴포넌트 API (`API`)

[← 목차](../README.md)

- [API-01 도메인을 모르는 props](#api-01-도메인을-모르는-props)
- [API-02 공통 props 이름](#api-02-공통-props-이름)
- [API-03 이름 짓기](#api-03-이름-짓기)
- [API-04 controlled가 기본](#api-04-controlled가-기본)
- [API-05 옵션보다 slot](#api-05-옵션보다-slot)
- [API-06 ref와 부분 상태](#api-06-ref와-부분-상태)
- [API-07 하위 호환과 폐기](#api-07-하위-호환과-폐기)
- [API-08 공용 컴포넌트가 부족할 때](#api-08-공용-컴포넌트가-부족할-때)

## API-01 도메인을 모르는 props

**수동**

- `@ingradient/ui`의 prop 타입에 `Dataset`, `Project`, `User` 같은 도메인 모델 이름이 나오지 않는다.
- 범용 모양(`{ id, name, color? }`)이나 caller가 매핑하는 값(`$tone`)을 받는다. 예: `StatusDot`은 caller가 자기 상태를 tone으로 바꿔 넘긴다.
- 앱 전용 문구를 박지 않는다. 문구는 props로 받는다.

## API-02 공통 props 이름

**일부 자동** · lint가 `typeStyle`, `inputSize`, `btnType`, `btnSize`, `btnVariant`를 막는다.

| prop | 뜻 |
|---|---|
| `variant` | 모양 분기 (`'solid' \| 'secondary' \| …`) |
| `size` | 크기 (`'xs' \| 'sm' \| 'md' \| 'lg'`) |
| `tone` | 의미 색조 (`'default' \| 'danger'`). variant와 독립 |
| `disabled`, `loading`, `error` | 상태. `is`·`has` 없이 평서형 (`open`, `selected`) |
| `value`, `defaultValue`, `onChange` | 값 |
| `onXxx` | 이벤트 (`onClose`, `onRowClick`) |
| `renderXxx` / `xxx?: ReactNode` | 렌더 slot |
| `className`, `style`, `children` | 표준 |

- styled-components 전용 prop은 `$` 접두사(`$tone`)로 DOM에 흘러가지 않게 한다.
- 기본값은 가장 단순한 동작(`size='md'`, `tone='default'`).
- props가 많아지면(대략 5개 넘음) 나눌 수 있는지 본다.

## API-03 이름 짓기

**수동**

| 종류 | 형식 | 예 |
|---|---|---|
| 입력 | `XxxField` | `TextField`, `NumberField`, `SelectField` |
| 실행 | `XxxButton` | `IconButton`, `CopyButton` |
| 표시 row | `XxxRow` / `XxxItem` | `InfoRow`, `SelectableListItem` |
| 카드 | `XxxCard` | `LineChartCard` |
| 틀 | `XxxShell` / `XxxLayout` | `SidebarShell`, `SidePanelLayout` |
| 떠 있는 것 | `XxxDialog` / `XxxPopover` | `ConfirmDialog`, `FilterPopover` |

파일: JSX가 있으면 `.tsx`, 없으면 `.ts`, kebab-case(`dialog-shell.tsx`). page package view는 `XxxView.tsx` + `XxxView.styles.ts`. named export만, default export 금지.

## API-04 controlled가 기본

**수동**

- 기본은 controlled(`value` + `onChange`). uncontrolled(`defaultValue`)는 보조로 지원할 수 있다.
- page package view는 항상 controlled다. 상태는 앱이 가진다.

```tsx
<TextField value={query} onChange={(e) => setQuery(e.target.value)} />
```

## API-05 옵션보다 slot

**수동**

옵션 목록을 늘리는 대신 caller가 채우는 자리를 준다.

```tsx
// ✗ 정해진 집합
<Card actions={['copy', 'edit', 'delete']} />

// ✓ caller가 구성
<DialogShell title="Delete dataset" actions={<><Button variant="secondary">Cancel</Button><Button tone="danger">Delete</Button></>}>
  {body}
</DialogShell>
```

- 도메인별 렌더링은 callback(`columns[].render`)으로.
- 연관된 묶음은 함께 export한다(`CommentThread` + `CommentItem`).

## API-06 ref와 부분 상태

**수동**

- DOM 핸들이 의미 있는 컴포넌트(입력, 체크박스, 선택 row, 아이콘 버튼)는 `forwardRef`.
- bool로 부족한 상태는 별도 prop: `<Checkbox indeterminate checked={false} />`. caller가 ref로 native 속성을 만지지 않게 컴포넌트 안에서 처리한다.

## API-07 하위 호환과 폐기

**일부 자동** · `check:exports`가 public 경로가 사라지는 것을 잡는다.

| 변경 | 정책 |
|---|---|
| optional prop 추가, prop 타입 넓히기 | 가능 |
| prop 타입 좁히기, export 제거 | breaking — 버전 올리고 릴리스 노트 |
| prop 이름 변경 | 옛 이름을 `@deprecated`로 한 minor 이상 유지 |
| 토큰 값, 기본 크기·padding 변경 | 시각 변경 승인 + 소비자 확인 + 릴리스 노트 |
| 새 variant 추가 | 기본값을 바꾸지 않으면 가능 |

```tsx
/** @deprecated `EmptyState`를 쓴다. */
export const EmptyStateText = styled.div`...`
```

## API-08 공용 컴포넌트가 부족할 때

**수동**

1. prop 1–2개로 해결되면 → `@ingradient/ui`에 PR.
2. 새 범용 컴포넌트가 맞으면 → [LAY-05](./01-layers.md#lay-05-component와-pattern-구분)로 계층을 정하고 PR.
3. 한 제품만의 필요면 → 그 page package에서 공용 컴포넌트를 조합.
4. 공용 컴포넌트에 임의 `color` prop을 더해 시각 일관성을 깨지 않는다. 도메인 임계값 색(CPU 90% = 빨강)은 caller가 tone으로 매핑한다.
