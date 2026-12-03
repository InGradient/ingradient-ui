import React, { forwardRef } from 'react'
import styled, { css } from 'styled-components'

export type SelectableListItemVariant = 'flat' | 'card'

const flatStyles = css`
  padding: var(--ig-spacing-8) var(--ig-spacing-16);
  border: none;
  background: transparent;
`

const cardStyles = css`
  padding: calc(var(--ig-spacing-8) - var(--ig-border-1px)) calc(var(--ig-spacing-8) - var(--ig-border-1px));
  border: var(--ig-border-1px) solid var(--ig-color-border-subtle);
  background: var(--ig-color-surface-interactive);
`

const Root = styled.button<{
  $variant: SelectableListItemVariant
  $selected: boolean
  $dragOver: boolean
}>`
  display: flex;
  align-items: center;
  gap: var(--ig-spacing-8);
  width: 100%;
  border-radius: var(--ig-radius-sm);
  color: var(--ig-color-text-primary);
  font-size: var(--ig-text-body-sm);
  line-height: var(--ig-text-body-sm-leading);
  font-family: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color var(--ig-motion-fast), border-color var(--ig-motion-fast);

  ${(p) => (p.$variant === 'flat' ? flatStyles : cardStyles)}

  ${(p) =>
    p.$selected &&
    css`
      background: var(--ig-color-selection-bg);
      ${p.$variant === 'card' && 'border-color: var(--ig-color-accent);'}
      color: var(--ig-color-accent);
    `}

  ${(p) =>
    p.$dragOver &&
    css`
      background: var(--ig-color-accent-soft-surface-hover);
      outline: var(--ig-border-2px) solid var(--ig-color-accent);
      outline-offset: var(--ig-space-neg-2px);
    `}

  &:hover:not(:disabled) {
    background: ${(p) =>
      p.$selected ? 'var(--ig-color-accent-soft-surface-hover)' : 'var(--ig-color-surface-interactive-hover)'};
  }
`

const SelectionButton = styled.button`
  display: flex;
  align-items: center;
  gap: var(--ig-spacing-8);
  flex: 1;
  min-width: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: inherit;
  cursor: inherit;
  border-radius: var(--ig-radius-sm);
  &:focus-visible {
    outline: var(--ig-border-2px) solid var(--ig-color-accent);
    outline-offset: var(--ig-spacing-2);
  }
`

export interface SelectableListItemProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: SelectableListItemVariant
  selected?: boolean
  dragOver?: boolean
  /** Render element. default 'button' (clickable). use 'li' for semantic list rows. */
  as?: 'button' | 'li'
  'data-ig-component'?: string
  'data-ig-slot'?: string
  children: React.ReactNode
  /** Independent trailing action; rendered beside, never inside, the selection button. */
  action?: React.ReactNode
}

export const SelectableListItem = forwardRef<HTMLElement, SelectableListItemProps>(
  ({
    variant = 'card',
    selected = false,
    dragOver = false,
    as = 'button',
    type,
    children,
    action,
    className,
    style,
    'data-ig-component': componentHint,
    'data-ig-slot': slotHint,
    ...rest
  }, ref) => {
    const componentName = 'SelectableListItem'
    const slotName = slotHint ?? (componentHint && componentHint !== componentName ? componentHint : undefined)

    if (action != null) {
      return (
        <Root as={as === 'li' ? 'li' : 'div'} className={className} style={style} $variant={variant} $selected={selected} $dragOver={dragOver}
          data-ig-component={componentName} data-ig-layer="components" data-ig-slot={slotName}>
          <SelectionButton ref={ref as React.Ref<HTMLButtonElement>} type={type ?? 'button'} aria-pressed={selected} {...rest}>
            {children}
          </SelectionButton>
          {action}
        </Root>
      )
    }

    return (
    <Root
      as={as}
      className={className}
      style={style}
      ref={ref as React.Ref<HTMLButtonElement>}
      type={as === 'button' ? type ?? 'button' : undefined}
      aria-pressed={as === 'button' ? selected : undefined}
      $variant={variant}
      $selected={selected}
      $dragOver={dragOver}
      data-ig-component={componentName}
      data-ig-layer="components"
      data-ig-slot={slotName}
      {...rest}
    >
      {children}
    </Root>
    )
  },
)
SelectableListItem.displayName = 'SelectableListItem'
