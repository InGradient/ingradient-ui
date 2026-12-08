import React from 'react'
import styled, { css } from 'styled-components'

const Root = styled.span`
  position: relative;
  display: inline-flex;
  width: fit-content;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`

/**
 * The count pill shared by every alert count (NotificationBadge bubble, SidebarShell row count):
 * 16px high, circular at one digit and growing with 4px padding beyond it (docs/design-system CMP-09).
 */
export const countPill = (tone: 'accent' | 'danger' = 'danger') => css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: var(--ig-size-badge-sm);
  height: var(--ig-size-badge-sm);
  padding: 0 var(--ig-spacing-4);
  border-radius: var(--ig-radius-pill);
  background: ${tone === 'accent' ? 'var(--ig-color-accent)' : 'var(--ig-color-danger)'};
  color: var(--ig-color-text-primary);
  font-size: var(--ig-text-micro);
  line-height: var(--ig-text-micro-leading);
  font-weight: var(--ig-font-weight-bold);
  white-space: nowrap;
`

export const NotificationBubble = styled.span<{ $tone: 'accent' | 'danger' }>`
  ${(p) => countPill(p.$tone)}
  position: absolute;
  top: 0;
  right: 0;
  transform: translate(42%, -42%);
  box-shadow: 0 0 0 var(--ig-space-2px) var(--ig-color-bg-canvas);
  pointer-events: none;
`

export function NotificationBadge({
  children,
  value,
  hidden = false,
  tone = 'danger',
  className,
  style,
}: {
  children: React.ReactNode
  value?: React.ReactNode
  hidden?: boolean
  tone?: 'accent' | 'danger'
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <Root className={className} style={style}>
      {children}
      {!hidden && value != null ? (
        <NotificationBubble data-ig-notification-badge="" $tone={tone}>
          {value}
        </NotificationBubble>
      ) : null}
    </Root>
  )
}
