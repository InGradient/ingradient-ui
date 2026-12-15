import styled from 'styled-components'
import { Inline, Text } from '../../primitives'
import { ColorSwatch } from './color-swatch'

const Item = styled.li`
  list-style: none;
`

// The selectable row is a real button (keyboard + aria-pressed), like SelectableListItem (docs/design-system CMP-07).
const RowButton = styled.button<{ $selected?: boolean }>`
  display: block;
  width: 100%;
  padding: var(--ig-space-4) var(--ig-space-6);
  border: 0;
  border-left: var(--ig-border-2px) solid ${(p) => (p.$selected ? 'var(--ig-color-accent)' : 'transparent')};
  background: ${(p) => (p.$selected ? 'var(--ig-color-accent-soft-surface)' : 'transparent')};
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color var(--ig-motion-fast);
  &:hover {
    background: var(--ig-color-white-04);
  }
  &:focus-visible {
    outline: var(--ig-border-2px) solid var(--ig-color-accent-ring);
    outline-offset: var(--ig-space-neg-2px);
  }
`

const NAME_STYLE = { flex: 1, minWidth: 0, whiteSpace: 'nowrap' as const, overflow: 'hidden' as const, textOverflow: 'ellipsis' as const }
const COUNT_STYLE = { flexShrink: 0 }
const WRAP_STYLE = { position: 'relative' as const, width: '100%', minWidth: 0 }

export interface LabeledSwatchRowProps {
  id: string
  label: string
  color: string
  count?: number
  selected?: boolean
  onClick?: (id: string) => void
}

/**
 * Color swatch + label + optional count 의 selectable list item.
 * Selected 상태에서 accent border-left + accent-soft-surface 배경.
 * Class / category / tag 등 색 매핑된 항목 리스트에 generic.
 */
export function LabeledSwatchRow({ id, label, color, count, selected, onClick }: LabeledSwatchRowProps) {
  return (
    <Item data-id={id}>
      <RowButton type="button" $selected={selected} aria-pressed={Boolean(selected)} onClick={() => onClick?.(id)}>
        <Inline gap="var(--ig-space-1)" style={WRAP_STYLE}>
          <ColorSwatch $color={color} $size="md" $shape="square" />
          <Text size="var(--ig-font-size-md)" title={label} style={NAME_STYLE}>{label}</Text>
          {typeof count === 'number' ? <Text size="var(--ig-font-size-xs)" tone="soft" style={COUNT_STYLE}>{count.toLocaleString()}</Text> : null}
        </Inline>
      </RowButton>
    </Item>
  )
}
