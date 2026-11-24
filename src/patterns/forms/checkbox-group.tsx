import { Box, Inline } from '../../primitives'
import { popupSizeNumbers } from '../../tokens/core'
import { Checkbox } from '../../components/inputs/toggles'
import { TextButton } from '../../components/inputs/text-button'
import { ColorSwatch } from '../../components/data-display/color-swatch'

const WRAP_BASE_STYLE = {
  overflowY: 'auto' as const,
  border: 'var(--ig-border-1px) solid var(--ig-color-border-subtle)',
  borderRadius: 'var(--ig-radius-sm)',
  padding: 'var(--ig-spacing-8) 0',
  minWidth: 0,
}

const HEADER_STYLE = {
  padding: 'var(--ig-spacing-8) var(--ig-spacing-8)',
  boxShadow: 'inset 0 var(--ig-space-neg-1px) 0 var(--ig-color-border-subtle)',
}

const ITEM_ROW_STYLE = {
  padding: 'var(--ig-spacing-8) var(--ig-spacing-8)',
  fontSize: 'var(--ig-text-body-sm)',
  color: 'var(--ig-color-text-primary)',
}

export interface CheckboxGroupItem {
  id: string
  label: string
  color?: string
}

export interface CheckboxGroupProps {
  items: CheckboxGroupItem[]
  selectedIds: Set<string>
  onChange: (next: Set<string>) => void
  maxHeight?: number
  showSelectAll?: boolean
}

export function CheckboxGroup({
  items,
  selectedIds,
  onChange,
  maxHeight = popupSizeNumbers['2xsPlus'],
  showSelectAll = true,
}: CheckboxGroupProps) {
  const handleToggle = (id: string) => {
    const next = new Set(selectedIds)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    onChange(next)
  }

  return (
    <Box style={{ ...WRAP_BASE_STYLE, maxHeight }}>
      {showSelectAll && (
        <Inline gap="var(--ig-spacing-4)" style={HEADER_STYLE}>
          <TextButton tone="accent" size="xs" onClick={() => onChange(new Set(items.map((it) => it.id)))}>
            Select All
          </TextButton>
          <TextButton tone="muted" size="xs" onClick={() => onChange(new Set())}>
            Deselect All
          </TextButton>
        </Inline>
      )}
      {items.map((item) => (
        <Inline key={item.id} gap="var(--ig-spacing-4)" style={ITEM_ROW_STYLE}>
          <Checkbox
            checked={selectedIds.has(item.id)}
            onChange={() => handleToggle(item.id)}
            label={
              <>
                {item.color ? <ColorSwatch $color={item.color} $size="sm" $shape="square" /> : null}
                {item.label}
              </>
            }
          />
        </Inline>
      ))}
    </Box>
  )
}
