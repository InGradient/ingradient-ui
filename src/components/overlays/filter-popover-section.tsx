import React from 'react'
import styled from 'styled-components'

const SectionWrap = styled.div`
  margin-bottom: var(--ig-spacing-12);
  &:last-child { margin-bottom: 0; }
`

const SectionTitle = styled.div`
  font-size: var(--ig-text-micro);
  line-height: var(--ig-text-micro-leading);
  font-weight: var(--ig-font-weight-semibold);
  color: var(--ig-color-text-muted);
  text-transform: uppercase;
  letter-spacing: var(--ig-letter-spacing-wide);
`

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ig-spacing-8);
  margin-bottom: var(--ig-spacing-8);
`

export interface FilterPopoverSectionProps {
  title: string
  /** Optional right-aligned actions (Select all, Reset, etc.) */
  actions?: React.ReactNode
  children: React.ReactNode
  className?: string
}

export function FilterPopoverSection({ title, actions, children, className }: FilterPopoverSectionProps) {
  return (
    <SectionWrap className={className}>
      <SectionHeader>
        <SectionTitle>{title}</SectionTitle>
        {actions}
      </SectionHeader>
      {children}
    </SectionWrap>
  )
}
