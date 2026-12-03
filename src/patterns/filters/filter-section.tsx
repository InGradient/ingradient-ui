import React from 'react'
import styled from 'styled-components'
import { Inline, Text } from '../../primitives'

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: var(--ig-spacing-8);
  padding: var(--ig-spacing-8) 0;
  box-shadow: inset 0 var(--ig-space-neg-1px) 0 var(--ig-color-border-subtle);
  &:last-child {
    border-bottom: none;
  }
`

export interface FilterSectionProps {
  title: React.ReactNode
  actions?: React.ReactNode
  children: React.ReactNode
  className?: string
}

export function FilterSection({ title, actions, children, className }: FilterSectionProps) {
  return (
    <Section className={className}>
      <Inline justify="space-between" gap="var(--ig-spacing-4)">
        <Text as="h3" tone="muted" size="var(--ig-text-caption)" weight="semibold" uppercase letterSpacing="normal">{title}</Text>
        {actions ? <Inline gap="var(--ig-spacing-2)">{actions}</Inline> : null}
      </Inline>
      {children}
    </Section>
  )
}
