import React from 'react'
import styled from 'styled-components'
import { stateCenteredLayout, stateDescriptionText, stateTitleText } from '../../primitives'
import { Button } from '../inputs/button'

const Wrap = styled.div`
  ${stateCenteredLayout}
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--ig-spacing-8);
  padding: var(--ig-spacing-24) var(--ig-spacing-12);
  text-align: center;
  color: var(--ig-color-text-muted);
`

const IconWrap = styled.div`
  color: var(--ig-color-text-soft);
  opacity: var(--ig-opacity-muted);
`

const Title = styled.div`
  ${stateTitleText}
`

const Description = styled.div`
  ${stateDescriptionText}
  max-width: var(--ig-popup-md);
`


export interface EmptyStateProps {
  icon?: React.ReactNode
  title?: string
  description?: string
  action?: { label: string; onClick: () => void }
  className?: string
  children?: React.ReactNode
  'data-ig-component'?: string
  'data-ig-slot'?: string
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
  children,
  'data-ig-component': componentHint,
  'data-ig-slot': slotHint,
}: EmptyStateProps) {
  const componentName = 'EmptyState'
  const slotName = slotHint ?? (componentHint && componentHint !== componentName ? componentHint : undefined)

  return (
    <Wrap
      className={className}
      data-ig-component={componentName}
      data-ig-layer="components"
      data-ig-slot={slotName}
      data-ig-kind="empty-state"
      data-ig-label={title ?? description ?? 'Empty state'}
    >
      {icon ? (
        <IconWrap data-ig-slot="EmptyState.Icon" data-ig-kind="icon" data-ig-label="Empty state icon">
          {icon}
        </IconWrap>
      ) : null}
      {title ? (
        <Title data-ig-slot="EmptyState.Title" data-ig-kind="text" data-ig-label={title}>
          {title}
        </Title>
      ) : null}
      {description ? (
        <Description data-ig-slot="EmptyState.Description" data-ig-kind="text" data-ig-label={description}>
          {description}
        </Description>
      ) : null}
      {action ? (
        <Button
          variant="secondary"
          size="sm"
          type="button"
          onClick={action.onClick}
          data-ig-slot="EmptyState.Action"
          data-ig-kind="button"
          data-ig-label={action.label}
        >
          {action.label}
        </Button>
      ) : null}
      {children}
    </Wrap>
  )
}
