import React from 'react'
import styled from 'styled-components'
import { ColorSwatch } from './color-swatch'

const Item = styled.div`
  display: inline-flex;
  align-items: center;
  gap: var(--ig-spacing-8);
  color: var(--ig-color-text-secondary);
  font-size: var(--ig-text-caption);
  line-height: var(--ig-text-caption-leading);
`

export interface LegendItemProps {
  color: string
  label: React.ReactNode
  className?: string
}

export function LegendItem({ color, label, className }: LegendItemProps) {
  return (
    <Item className={className}>
      <ColorSwatch $color={color} $size="sm" />
      <span>{label}</span>
    </Item>
  )
}
