import React from 'react'
import styled, { css } from 'styled-components'

const tabsTone = css`
  display: inline-flex;
  position: relative;
  padding: calc(var(--ig-spacing-4) - var(--ig-border-1px));
  border-radius: var(--ig-radius-lg);
  border: var(--ig-border-1px) solid var(--ig-color-border-subtle);
  background: var(--ig-color-tab-surface);
  gap: var(--ig-spacing-4);
`

const TabsRoot = styled.div<{ $variant: 'pill' | 'underline' }>`
  ${(p) =>
    p.$variant === 'underline'
      ? css`
          display: inline-flex;
          position: relative;
          align-items: stretch;
          gap: 0;
          width: 100%;
          /* Inset line (not a border) so the tab row is exactly the tab height. */
          box-shadow: inset 0 var(--ig-space-neg-1px) 0 var(--ig-color-border-subtle);
        `
      : tabsTone}
`

const TabsHighlight = styled.div<{ $left: number; $width: number; $visible: boolean; $variant: 'pill' | 'underline' }>`
  position: absolute;
  left: ${(p) => `${p.$left}px`};
  width: ${(p) => `${p.$width}px`};
  ${({ $variant }) =>
    $variant === 'underline'
      ? css`
          bottom: 0;
          height: var(--ig-spacing-2);
          border-radius: var(--ig-radius-pill);
          background: var(--ig-color-accent-soft);
        `
      : css`
          top: var(--ig-spacing-4);
          height: calc(100% - calc(var(--ig-spacing-4) * 2));
          border-radius: var(--ig-radius-sm);
          background: var(--ig-color-tab-highlight);
        `}
  opacity: ${(p) => (p.$visible ? 1 : 0)};
  pointer-events: none;
  transition: left var(--ig-motion-normal), width var(--ig-motion-normal), opacity var(--ig-motion-fast);
`

const TabButton = styled.button<{ $active: boolean; $variant: 'pill' | 'underline' }>`
  position: relative;
  z-index: var(--ig-z-base);
  border: 0;
  border-radius: ${(p) => (p.$variant === 'underline' ? '0' : 'var(--ig-radius-sm)')};
  background: transparent;
  padding: ${(p) => (p.$variant === 'underline' ? 'var(--ig-spacing-8) var(--ig-spacing-20)' : 'var(--ig-spacing-8) var(--ig-spacing-12)')};
  color: ${(p) => (p.$variant === 'underline' ? (p.$active ? 'var(--ig-color-accent-soft)' : 'var(--ig-color-text-muted)') : p.$active ? 'var(--ig-color-text-primary)' : 'var(--ig-color-text-muted)')};
  cursor: pointer;
  /* Text role with a pixel leading keeps the tab on the 4px grid (8 + 24 + 8 = 40px). */
  font-size: var(--ig-text-title-sm);
  line-height: var(--ig-text-title-sm-leading);
  font-weight: ${(p) => (p.$variant === 'underline' ? (p.$active ? 'var(--ig-font-weight-semibold)' : 'var(--ig-font-weight-medium)') : 'var(--ig-font-weight-semibold)')};
  transition: color var(--ig-motion-fast);

  &:focus-visible {
    outline: var(--ig-border-2px) solid var(--ig-color-accent-ring);
    outline-offset: var(--ig-space-neg-2px);
    box-shadow: var(--ig-shadow-focus-ring);
  }
`

export function Tabs({
  items,
  value,
  onChange,
  variant = 'pill',
  className,
  style,
}: {
  items: Array<{ value: string; label: string }>
  value: string
  onChange: (value: string) => void
  variant?: 'pill' | 'underline'
  className?: string
  style?: React.CSSProperties
}) {
  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const buttonRefs = React.useRef<Record<string, HTMLButtonElement | null>>({})
  const [highlight, setHighlight] = React.useState({ left: 0, width: 0, visible: false })

  React.useLayoutEffect(() => {
    const root = rootRef.current
    const activeButton = buttonRefs.current[value]
    if (!root || !activeButton) return setHighlight((prev) => ({ ...prev, visible: false }))
    const update = () => {
      const rootRect = root.getBoundingClientRect()
      const activeRect = activeButton.getBoundingClientRect()
      setHighlight({ left: activeRect.left - rootRect.left, width: activeRect.width, visible: true })
    }
    update()
    const resizeObserver = new ResizeObserver(update)
    resizeObserver.observe(root)
    resizeObserver.observe(activeButton)
    window.addEventListener('resize', update)
    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [items, value])

  const moveFocus = (nextValue: string) => {
    onChange(nextValue)
    requestAnimationFrame(() => buttonRefs.current[nextValue]?.focus())
  }

  return (
    <TabsRoot ref={rootRef} role="tablist" aria-orientation="horizontal" $variant={variant} className={className} style={style}>
      <TabsHighlight $left={highlight.left} $width={highlight.width} $visible={highlight.visible} $variant={variant} />
      {items.map((item, index) => (
        <TabButton
          key={item.value}
          ref={(node) => {
            buttonRefs.current[item.value] = node
          }}
          type="button"
          role="tab"
          aria-selected={item.value === value}
          tabIndex={item.value === value ? 0 : -1}
          $active={item.value === value}
          $variant={variant}
          onClick={() => onChange(item.value)}
          onKeyDown={(event) => {
            if (event.key === 'ArrowRight') {
              event.preventDefault()
              moveFocus(items[(index + 1) % items.length].value)
            }
            if (event.key === 'ArrowLeft') {
              event.preventDefault()
              moveFocus(items[(index - 1 + items.length) % items.length].value)
            }
            if (event.key === 'Home') {
              event.preventDefault()
              moveFocus(items[0].value)
            }
            if (event.key === 'End') {
              event.preventDefault()
              moveFocus(items[items.length - 1].value)
            }
          }}
        >
          {item.label}
        </TabButton>
      ))}
    </TabsRoot>
  )
}

export const TabsNav = styled.div`
  ${tabsTone}
`
