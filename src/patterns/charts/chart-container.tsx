import React from 'react'
import styled from 'styled-components'
import { chartHeights } from '../../tokens/core'
import { Skeleton } from '../../components/feedback'
import { Inline, Stack, surfaceCard, Text, withSurfaceDepth } from '../../primitives'

const ChartCardBase = styled.div`
  ${surfaceCard}
  border-radius: var(--ig-radius-xl);
  padding: calc(var(--ig-spacing-16) - var(--ig-border-1px));
  display: flex;
  flex-direction: column;
  gap: var(--ig-spacing-12);
  min-width: 0;
`

const ChartCard = withSurfaceDepth(ChartCardBase, { displayName: 'ChartCard' })

const ChartFrame = styled.div<{ $height: number }>`
  width: 100%;
  height: ${(p) => `${p.$height}px`};
  min-width: 0;
  min-height: ${(p) => `${p.$height}px`};
`

const EMPTY_STYLE = { padding: 'var(--ig-spacing-32)' }
const LOADING_STYLE = { display: 'grid' as const, gap: 'var(--ig-spacing-8)' }

export function ChartContainer({
  title,
  description,
  height = chartHeights.lg,
  loading = false,
  empty = false,
  emptyMessage = 'No chart data available.',
  legend,
  headerExtra,
  children,
}: {
  title?: string
  description?: string
  height?: number
  loading?: boolean
  empty?: boolean
  emptyMessage?: string
  legend?: React.ReactNode
  headerExtra?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <ChartCard>
      {(title || description || headerExtra || legend) ? (
        <Inline align="flex-start" gap="var(--ig-spacing-12)" wrap="wrap" data-ig-chart-head>
          <Stack gap="var(--ig-spacing-4)">
            {title ? <Text as="h3" size="var(--ig-text-body)" weight="bold">{title}</Text> : null}
            {description ? <Text as="p" size="var(--ig-text-caption)" tone="muted">{description}</Text> : null}
          </Stack>
          {(headerExtra || legend) ? (
            <Inline gap="var(--ig-spacing-8)" wrap="wrap" style={{ marginLeft: 'auto' }}>
              {headerExtra}
              {legend}
            </Inline>
          ) : null}
        </Inline>
      ) : null}
      <ChartFrame $height={height}>
        {loading ? <div style={LOADING_STYLE}><Skeleton $height="var(--ig-icon-lg)" /><Skeleton $height={`${Math.max(180, height - 42)}px`} /></div> : empty ? <Text align="center" tone="muted" size="var(--ig-text-body)" style={EMPTY_STYLE}>{emptyMessage}</Text> : children}
      </ChartFrame>
    </ChartCard>
  )
}
