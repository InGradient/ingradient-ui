import React from 'react'
import { Stack, Text } from '../../primitives'
import { Card } from '../../components/data-display/card'
import { ActionBar } from '../../components/data-display/layout'

export function StatCard({
  label,
  value,
  hint,
  meta,
}: {
  label: React.ReactNode
  value: React.ReactNode
  hint?: React.ReactNode
  meta?: React.ReactNode
}) {
  return (
    <Card elevation="card" radius="var(--ig-radius-xl)" padding="var(--ig-spacing-16)">
      <Stack gap="var(--ig-spacing-4)">
        <ActionBar>
          <Text size="var(--ig-text-caption)" tone="soft" uppercase letterSpacing="wide">{label}</Text>
          {meta}
        </ActionBar>
        <Text size="var(--ig-text-title)" weight="black">{value}</Text>
        {hint ? <Text size="var(--ig-text-body-sm)" tone="muted">{hint}</Text> : null}
      </Stack>
    </Card>
  )
}

export const MetricCard = StatCard
