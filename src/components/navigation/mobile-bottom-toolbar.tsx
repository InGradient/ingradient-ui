import type { ReactNode } from 'react'
import styled from 'styled-components'

const Bar = styled.div`
  position: sticky;
  bottom: 0;
  left: 0;
  right: 0;
  height: var(--ig-control-height-3xl);
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 0 var(--ig-spacing-8);
  padding-bottom: env(safe-area-inset-bottom, var(--ig-space-0));
  background: var(--ig-color-surface-header);
  box-shadow: inset 0 var(--ig-border-1px) 0 var(--ig-color-border-subtle);
  backdrop-filter: var(--ig-blur-lg);
  z-index: var(--ig-z-sticky);
`

const ToolBtn = styled.button<{ $active?: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--ig-spacing-4);
  min-width: var(--ig-control-height-xl);
  height: var(--ig-control-height-xl);
  padding: 0 var(--ig-spacing-8);
  border: none;
  background: none;
  color: ${(p) => (p.$active ? 'var(--ig-color-accent-soft)' : 'var(--ig-color-text-muted)')};
  cursor: pointer;
  border-radius: var(--ig-radius-xs);
  -webkit-tap-highlight-color: transparent;
  transition: color var(--ig-motion-fast), background var(--ig-motion-fast);
  &:hover:not(:disabled) { color: var(--ig-color-text-primary); background: var(--ig-color-white-07); }
  &:disabled { opacity: var(--ig-opacity-faded); cursor: not-allowed; }
  svg { width: var(--ig-icon-xl); height: var(--ig-icon-xl); flex-shrink: 0; }
  span { font-size: var(--ig-text-micro); line-height: var(--ig-line-height-none); white-space: nowrap; }
`

export interface MobileBottomToolbarAction {
  key: string
  label: string
  icon: ReactNode
  active?: boolean
  disabled?: boolean
  title?: string
  onClick?: () => void
}

export interface MobileBottomToolbarProps {
  actions: MobileBottomToolbarAction[]
  extraSlot?: ReactNode
}

export function MobileBottomToolbar({ actions, extraSlot }: MobileBottomToolbarProps) {
  return (
    <Bar>
      {actions.map((a) => (
        <ToolBtn
          key={a.key}
          type="button"
          $active={a.active}
          disabled={a.disabled}
          onClick={a.onClick}
          title={a.title ?? a.label}
        >
          {a.icon}
          <span>{a.label}</span>
        </ToolBtn>
      ))}
      {extraSlot}
    </Bar>
  )
}
