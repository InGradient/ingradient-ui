import React from 'react'
import styled from 'styled-components'
import { numberOrString, space, type SpacingValue } from '../shared'

const StackRoot = styled.div<{ $gap?: SpacingValue; $align?: string; $justify?: string }>`
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: ${(p) => space(p.$gap) ?? 'var(--ig-spacing-16)'};
  align-items: ${(p) => p.$align ?? 'stretch'};
  justify-content: ${(p) => p.$justify ?? 'flex-start'};
`

export function Stack({
  gap,
  align,
  justify,
  as,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { gap?: SpacingValue; align?: string; justify?: string; as?: React.ElementType }) {
  return <StackRoot as={as} $gap={gap} $align={align} $justify={justify} {...props} />
}

const InlineRoot = styled.div<{ $gap?: SpacingValue; $align?: string; $justify?: string; $wrap?: string }>`
  display: flex;
  flex-wrap: ${(p) => p.$wrap ?? 'wrap'};
  min-width: 0;
  gap: ${(p) => space(p.$gap) ?? 'var(--ig-spacing-12)'};
  align-items: ${(p) => p.$align ?? 'center'};
  justify-content: ${(p) => p.$justify ?? 'flex-start'};
`

export function Inline({
  gap,
  align,
  justify,
  wrap,
  as,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { gap?: SpacingValue; align?: string; justify?: string; wrap?: string; as?: React.ElementType }) {
  return <InlineRoot as={as} $gap={gap} $align={align} $justify={justify} $wrap={wrap} {...props} />
}

const GridRoot = styled.div<{ $gap?: SpacingValue; $columns?: string; $minItemWidth?: string | number }>`
  display: grid;
  min-width: 0;
  gap: ${(p) => space(p.$gap) ?? 'var(--ig-spacing-16)'};
  grid-template-columns: ${(p) =>
    p.$columns ?? `repeat(auto-fit, minmax(min(${numberOrString(p.$minItemWidth) ?? 'var(--ig-popup-xs)'}, 100%), 1fr))`};
`

export function Grid({
  gap,
  columns,
  minItemWidth,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { gap?: SpacingValue; columns?: string; minItemWidth?: string | number }) {
  return <GridRoot $gap={gap} $columns={columns} $minItemWidth={minItemWidth} {...props} />
}

const ContainerRoot = styled.div<{ $maxWidth?: string | number; $padding?: SpacingValue }>`
  width: 100%;
  max-width: ${(p) => numberOrString(p.$maxWidth) ?? 'var(--ig-page-max-width)'};
  margin: 0 auto;
  padding-inline: ${(p) => space(p.$padding) ?? 'var(--ig-spacing-24)'};
`

export function Container({
  maxWidth,
  padding,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { maxWidth?: string | number; padding?: SpacingValue }) {
  return <ContainerRoot $maxWidth={maxWidth} $padding={padding} {...props} />
}
