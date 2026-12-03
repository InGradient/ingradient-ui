import React from 'react'
import styled from 'styled-components'

const Row = styled.div<{ $size: 'sm' | 'md'; $shape: 'rounded' | 'pill' }>`
  display: inline-flex;
  /* Outline drawn inside (above the options' backgrounds) instead of a border: the row is exactly the option height. */
  outline: var(--ig-border-1px) solid var(--ig-color-border-subtle);
  outline-offset: var(--ig-space-neg-1px);
  border-radius: ${(p) => (p.$shape === 'pill' ? 'var(--ig-radius-pill)' : 'var(--ig-radius-md)')};
  overflow: hidden;
  background: ${(p) => (p.$shape === 'pill' ? 'var(--ig-color-surface-raised)' : 'var(--ig-color-surface-muted)')};
`

const OptionBtn = styled.button<{ $active: boolean; $size: 'sm' | 'md' }>`
  display: inline-flex;
  align-items: center;
  gap: var(--ig-spacing-8);
  padding: ${(p) => (p.$size === 'sm' ? 'var(--ig-spacing-4) var(--ig-spacing-8)' : 'var(--ig-spacing-8) var(--ig-spacing-8)')};
  border: none;
  background: ${(p) => (p.$active ? 'var(--ig-color-accent-soft-surface)' : 'transparent')};
  color: ${(p) => (p.$active ? 'var(--ig-color-accent)' : 'var(--ig-color-text-muted)')};
  font-size: ${(p) => (p.$size === 'sm' ? 'var(--ig-text-micro)' : 'var(--ig-text-caption)')};
  line-height: ${(p) => (p.$size === 'sm' ? 'var(--ig-text-micro-leading)' : 'var(--ig-text-caption-leading)')};
  font-weight: ${(p) => (p.$active ? 'var(--ig-font-weight-semibold)' : 'var(--ig-font-weight-regular)')};
  cursor: pointer;
  white-space: nowrap;
  transition: background var(--ig-motion-fast), color var(--ig-motion-fast);
  &:hover:not(:disabled) {
    background: ${(p) => (p.$active ? 'var(--ig-color-accent-soft-surface-hover)' : 'var(--ig-color-surface-interactive)')};
  }
`

export interface ModeSwitcherOption {
  value: string
  label: string
  icon?: React.ReactNode
}

export interface ModeSwitcherProps {
  options: ModeSwitcherOption[]
  value: string
  onChange: (value: string) => void
  size?: 'sm' | 'md'
  shape?: 'rounded' | 'pill'
  iconOnly?: boolean
  className?: string
}

export function ModeSwitcher({
  options, value, onChange, size = 'md', shape = 'rounded', iconOnly = false, className,
}: ModeSwitcherProps) {
  return (
    <Row $size={size} $shape={shape} className={className} role="radiogroup">
      {options.map((opt) => (
        <OptionBtn
          key={opt.value}
          type="button"
          role="radio"
          aria-checked={opt.value === value}
          $active={opt.value === value}
          $size={size}
          aria-label={iconOnly ? opt.label : undefined}
          title={iconOnly ? opt.label : undefined}
          onClick={() => onChange(opt.value)}
        >
          {opt.icon}
          {iconOnly ? null : opt.label}
        </OptionBtn>
      ))}
    </Row>
  )
}

export const SegmentedControl = ModeSwitcher
export type SegmentedControlOption = ModeSwitcherOption
export type SegmentedControlProps = ModeSwitcherProps
