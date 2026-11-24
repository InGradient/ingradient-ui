import React from 'react'
import { Stack } from '../../primitives'

export interface CommentThreadProps {
  children: React.ReactNode
  className?: string
}

export function CommentThread({ children, className }: CommentThreadProps) {
  return <Stack gap="var(--ig-spacing-4)" className={className}>{children}</Stack>
}
