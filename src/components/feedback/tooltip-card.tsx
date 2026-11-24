import React from 'react'
import styled from 'styled-components'
import { surfaceRaised } from '../../primitives'

const Card = styled.div`
  ${surfaceRaised}
  border-radius: var(--ig-radius-md);
  padding: calc(var(--ig-spacing-8) - var(--ig-border-1px)) calc(var(--ig-spacing-12) - var(--ig-border-1px));
  min-width: var(--ig-popup-2xs);
`

export interface TooltipCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

export function TooltipCard({ children, ...rest }: TooltipCardProps) {
  return <Card {...rest}>{children}</Card>
}
