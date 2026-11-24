import React from 'react'
import styled from 'styled-components'
import { Inline } from '../../primitives'
import { formatPatternTab, type FormatPatternTabItem } from '../../utils/format-pattern-tab'

const ROW_STYLE = { padding: 'var(--ig-spacing-8) var(--ig-spacing-12)' }

const Tab = styled.button<{ $active: boolean }>`
  padding: var(--ig-spacing-4) var(--ig-spacing-8);
  border-radius: var(--ig-radius-xs);
  border: none;
  font-size: var(--ig-text-caption);
  line-height: var(--ig-text-caption-leading);
  cursor: pointer;
  background: ${(p) => (p.$active ? 'var(--ig-color-active-bg)' : 'var(--ig-color-white-08)')};
  color: ${(p) => (p.$active ? 'var(--ig-color-text-primary)' : 'var(--ig-color-text-muted)')};
  transition: background var(--ig-motion-fast);
  &:hover {
    color: var(--ig-color-text-primary);
  }
  &:focus-visible {
    outline: var(--ig-border-2px) solid var(--ig-color-accent-ring);
    outline-offset: var(--ig-space-neg-2px);
  }
`

export interface ChipTabsItem extends FormatPatternTabItem {
  id: string
}

export interface ChipTabsProps {
  items: ChipTabsItem[]
  currentId: string
  onSelect: (item: ChipTabsItem) => void
  /** Accessible name for the tablist. */
  ariaLabel?: string
  className?: string
}

export function ChipTabs({ items, currentId, onSelect, ariaLabel, className }: ChipTabsProps) {
  const buttonRefs = React.useRef<Record<string, HTMLButtonElement | null>>({})
  if (items.length <= 1) return null
  const move = (index: number) => {
    const next = items[(index + items.length) % items.length]
    onSelect(next)
    requestAnimationFrame(() => buttonRefs.current[next.id]?.focus())
  }
  return (
    <Inline gap="var(--ig-space-1px)" justify="center" wrap="wrap" className={className} role="tablist" aria-label={ariaLabel} style={ROW_STYLE}>
      {items.map((item, i) => (
        <Tab
          key={item.id}
          ref={(node) => { buttonRefs.current[item.id] = node }}
          type="button"
          role="tab"
          aria-selected={item.id === currentId}
          $active={item.id === currentId}
          onClick={() => onSelect(item)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') { e.preventDefault(); move(i + 1) }
            else if (e.key === 'ArrowLeft') { e.preventDefault(); move(i - 1) }
            else if (e.key === 'Home') { e.preventDefault(); move(0) }
            else if (e.key === 'End') { e.preventDefault(); move(items.length - 1) }
          }}
        >
          {formatPatternTab(item, i)}
        </Tab>
      ))}
    </Inline>
  )
}
