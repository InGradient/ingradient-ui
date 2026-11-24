import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import styled, { css } from 'styled-components'

export type MenuItemTone = 'default' | 'danger'
export type MenuItemSize = 'sm' | 'md'

const sizeStyles = {
  sm: css`
    padding: var(--ig-spacing-8) var(--ig-spacing-8);
    font-size: var(--ig-text-body-sm);
    line-height: var(--ig-text-body-sm-leading);
  `,
  md: css`
    padding: var(--ig-spacing-8) var(--ig-spacing-8);
    font-size: var(--ig-text-body-sm);
    line-height: var(--ig-text-body-sm-leading);
  `,
}

const TONE_COLOR: Record<MenuItemTone, string> = {
  default: 'var(--ig-color-text-primary)',
  danger: 'var(--ig-color-danger)',
}

const Btn = styled.button<{ $tone: MenuItemTone; $size: MenuItemSize; $active: boolean }>`
  display: flex;
  align-items: center;
  gap: var(--ig-spacing-8);
  width: 100%;
  border: none;
  border-radius: var(--ig-radius-sm);
  /* Pixel leading keeps menu items on the 4px grid (8 + 20 + 8 = 36px). */
  line-height: var(--ig-text-body-sm-leading);
  background: ${(p) => (p.$active ? 'var(--ig-color-selection-bg)' : 'transparent')};
  color: ${(p) => (p.$active ? 'var(--ig-color-accent)' : TONE_COLOR[p.$tone])};
  text-align: left;
  cursor: pointer;
  font-family: inherit;
  transition: background-color var(--ig-motion-fast);
  ${(p) => sizeStyles[p.$size]}
  &:hover:not(:disabled),
  &[data-active='true']:not(:disabled) {
    background: var(--ig-color-surface-interactive-hover);
  }
  &:focus-visible {
    outline: var(--ig-border-2px) solid var(--ig-color-accent-ring);
    outline-offset: var(--ig-space-neg-2px);
  }
  &:disabled {
    opacity: var(--ig-opacity-disabled);
    cursor: not-allowed;
  }
`

export interface MenuItemProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  tone?: MenuItemTone
  size?: MenuItemSize
  active?: boolean
  iconLeading?: ReactNode
  iconTrailing?: ReactNode
  children: ReactNode
}

/**
 * Menu / dropdown / option list row. Rendered as a `<button>` for keyboard semantics —
 * caller sets `role="menuitem"` or `role="option"` as appropriate.
 * Hover paints with interactive-hover; `active` indicates the current selection
 * (tinted bg + accent text). `tone="danger"` colors destructive entries.
 */
export const MenuItem = forwardRef<HTMLButtonElement, MenuItemProps>(function MenuItem(
  {
    tone = 'default', size = 'sm', active = false,
    iconLeading, iconTrailing, type = 'button', children, ...rest
  },
  ref,
) {
  return (
    <Btn ref={ref} $tone={tone} $size={size} $active={active} type={type} {...rest}>
      {iconLeading}
      {children}
      {iconTrailing}
    </Btn>
  )
})
