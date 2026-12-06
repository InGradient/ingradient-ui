# 10 상태와 움직임 (`ST`)

[← 목차](../README.md)

- [ST-01 상호작용 상태를 모두 갖는다](#st-01-상호작용-상태를-모두-갖는다)
- [ST-02 focus](#st-02-focus)
- [ST-03 상태 우선순위](#st-03-상태-우선순위)
- [ST-04 disabled](#st-04-disabled)
- [ST-05 hover와 pressed](#st-05-hover와-pressed)
- [ST-06 loading](#st-06-loading)
- [ST-07 움직임](#st-07-움직임)

## ST-01 상호작용 상태를 모두 갖는다

**수동**

상호작용 요소는 해당되는 상태를 모두 보여 준다: 기본, hover, pressed(active), focus-visible, disabled, 그리고 필요하면 selected·loading·error. 각 상태는 Storybook에서 볼 수 있어야 한다([SB-02](./12-storybook-files.md#sb-02-상태를-문서로-남긴다)).

## ST-02 focus

**일부 자동** · axe가 일부를 잡는다. 모양과 레이아웃 변화는 **수동**.

- focus는 컨트롤 **안쪽** 2px ring이다. 레이아웃을 바꾸지 않는다.

```css
&:focus-visible {
  outline: var(--ig-border-2px) solid var(--ig-color-accent-ring);
  outline-offset: var(--ig-space-neg-2px);
}
```

- 테두리가 1px → 2px로 바뀌는 디자인도 안쪽으로 그려 크기가 튀지 않게 한다.
- `outline: none`만 하고 대체 표시가 없으면 안 된다.
- 행·카드처럼 넓은 요소의 ring이 이웃에 가려지면 `position: relative; z-index: var(--ig-z-base)`.

## ST-03 상태 우선순위

**수동**

- focus가 hover보다 우선한다. focus된 컨트롤에 포인터가 다시 들어와도 hover 모양으로 바뀌지 않는다.
- disabled는 hover·pressed 모양을 갖지 않는다(`&:hover:not(:disabled)`).
- selected + hover는 selected 계열 안에서 변한다.

## ST-04 disabled

**수동**

- 공용 버튼 recipe는 `opacity: var(--ig-opacity-disabled)` + `cursor: not-allowed`.
- 활성과 거의 같아 보이면 안 된다. 큰 표면(drop zone, 패널)은 배경·테두리로도 막혀 있음을 보여 준다.
- 왜 비활성인지 사용자가 알 수 있어야 하면 옆에 설명을 둔다. tooltip만으로 알리지 않는다.

## ST-05 hover와 pressed

**수동**

- hover는 배경 톤 변화(`--ig-color-surface-interactive-hover` 등). `transform: scale(1.1)` 같은 큰 변화는 쓰지 않는다.
- line·ghost·icon 버튼의 hover·pressed는 같은 색 계열로만 변한다. solid 채움으로 바뀌지 않는다([CMP-02](./08-components.md#cmp-02-버튼-강조-단계)).

## ST-06 loading

**수동**

- 로딩 중에도 레이아웃은 그대로다. `Skeleton`은 최종 모양을 따른다.
- 버튼 로딩은 버튼 크기를 바꾸지 않는다.
- 로딩 표시는 접근 이름(`aria-label="Loading"`)이나 `role="status"`를 가진다.

## ST-07 움직임

**수동**

| 종류 | 토큰 | 쓰는 곳 |
|---|---|---|
| 짧음 | `--ig-motion-fastest`(0.12s), `--ig-motion-swift`(0.15s), `--ig-motion-fast`(0.16s ease) | hover, 버튼, focus |
| 보통 | `--ig-motion-normal`(0.24s ease), `--ig-motion-normal-ease`(0.2s ease) | 메뉴, 패널 상태 |
| 모바일 메뉴 | `--ig-motion-mobile-nav` | 사이드바·모바일 메뉴 |
| 연속 | spinner, shimmer, progress, skeleton, sync | 상태 표시만 |

- 시간 값을 직접 쓰지 않는다(`0.15s ease` ✗).
- 움직임은 상태 변화를 알릴 때만. 촘촘한 작업 화면에 장식 움직임을 넣지 않는다.
- 반복 애니메이션(stripe, shimmer)은 한 주기의 시작과 끝이 픽셀 단위로 맞아 끊김 없이 돈다.
- `prefers-reduced-motion`을 존중하고, 연속 움직임에는 움직임 없는 상태 단서도 둔다. **현재 공용 코드에는 reduced-motion 처리가 없다** → 새 애니메이션은 처리를 넣는다.
