import React from 'react'
import styled from 'styled-components'

const Root = styled.span`
  position: relative;
  display: inline-flex;
  width: fit-content;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`

export const NotificationBubble = styled.span<{ $tone: 'accent' | 'danger' }>`
  position: absolute;
  top: 0;
  right: 0;
  transform: translate(42%, -42%);
  min-width: var(--ig-size-badge-sm);
  height: var(--ig-size-badge-sm);
  padding: 0 var(--ig-spacing-8);
  border-radius: var(--ig-radius-pill);
  background: ${(p) => (p.$tone === 'accent' ? 'var(--ig-color-accent)' : 'var(--ig-color-danger)')};
  color: var(--ig-color-text-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: var(--ig-text-micro);
  font-weight: var(--ig-font-weight-bold);
  line-height: var(--ig-text-micro-leading);
  white-space: nowrap;
  box-shadow: 0 0 0 var(--ig-spacing-2) var(--ig-color-bg-canvas);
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
