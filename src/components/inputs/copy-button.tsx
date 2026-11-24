import React from 'react'
import styled from 'styled-components'
import { paddingInsideBorder } from '../../primitives'
import { useClipboard } from '../../hooks'
import { iconSizeNumbers, svgStrokeWidths } from '../../tokens/core'

const Btn = styled.button<{ $size: 'sm' | 'md' }>`
  display: inline-flex;
  align-items: center;
  gap: var(--ig-spacing-8);
  padding: ${(p) => paddingInsideBorder(p.$size === 'sm' ? 'var(--ig-spacing-4) var(--ig-spacing-8)' : 'var(--ig-spacing-8) var(--ig-spacing-8)')};
  border: var(--ig-border-1px) solid var(--ig-color-border-subtle);
  border-radius: var(--ig-radius-xs);
  background: var(--ig-color-surface-muted);
  color: var(--ig-color-text-muted);
  font-size: ${(p) => (p.$size === 'sm' ? 'var(--ig-text-micro)' : 'var(--ig-text-caption)')};
  line-height: ${(p) => (p.$size === 'sm' ? 'var(--ig-text-micro-leading)' : 'var(--ig-text-caption-leading)')};
  cursor: pointer;
  transition: color var(--ig-motion-fast), border-color var(--ig-motion-fast);
  &:hover { color: var(--ig-color-text-primary); border-color: var(--ig-color-border-strong); }
`

const CheckIcon = () => (
  <svg width={iconSizeNumbers.sm} height={iconSizeNumbers.sm} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={svgStrokeWidths.bold} strokeLinecap="round">
    <path d="M20 6 9 17l-5-5" />
  </svg>
)

const CopyIcon = () => (
  <svg width={iconSizeNumbers.sm} height={iconSizeNumbers.sm} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={svgStrokeWidths.regular} strokeLinecap="round">
    <rect width="14" height="14" x="8" y="8" rx="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </svg>
)

export interface CopyButtonProps {
  value: string
  children?: React.ReactNode
  copiedLabel?: string
  size?: 'sm' | 'md'
  className?: string
}

export function CopyButton({
  value, children, copiedLabel = 'Copied!', size = 'md', className,
}: CopyButtonProps) {
  const { copy, copied } = useClipboard()

  return (
    <Btn type="button" $size={size} className={className} onClick={() => void copy(value)}>
      {copied ? <CheckIcon /> : <CopyIcon />}
      {copied ? copiedLabel : children ?? 'Copy'}
    </Btn>
  )
}
