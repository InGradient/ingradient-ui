import type { ReactNode } from 'react'
import { Stack, Text } from '../../primitives'

export interface InfoSectionProps {
  title: string
  children: ReactNode
  className?: string
}

/**
 * 작은 uppercase title + 자식 content 의 section.
 * 사이드바 / 패널 안의 도메인 정보 묶음에 generic.
 */
export function InfoSection({ title, children, className }: InfoSectionProps) {
  return (
    <Stack as="section" gap="var(--ig-spacing-4)" className={className}>
      <Text as="h3" tone="muted" size="var(--ig-text-caption)" weight="semibold" uppercase letterSpacing="normal">{title}</Text>
      {children}
    </Stack>
  )
}
