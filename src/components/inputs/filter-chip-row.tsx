import type React from 'react'
import styled from 'styled-components'
import { Inline, Text } from '../../primitives'

const LEADING_STYLE = { display: 'inline-flex', marginRight: 'var(--ig-spacing-12)' }

const ROW_STYLE = {
  padding: 'var(--ig-spacing-12) var(--ig-spacing-20)',
  boxShadow: 'inset 0 var(--ig-space-neg-1px) 0 var(--ig-color-border-strong)',
  flexShrink: 0,
}

const Chip = styled.button<{ $active: boolean }>`
  padding: calc(var(--ig-spacing-8) - var(--ig-border-1px)) calc(var(--ig-spacing-12) - var(--ig-border-1px));
  font-size: var(--ig-text-body-sm);
  line-height: var(--ig-text-body-sm-leading);
  border-radius: var(--ig-radius-pill);
  border: var(--ig-border-1px) solid ${(p) => (p.$active ? 'var(--ig-color-accent)' : 'var(--ig-color-border-strong)')};
  background: ${(p) => (p.$active ? 'var(--ig-color-accent-soft-surface-hover)' : 'transparent')};
  color: ${(p) => (p.$active ? 'var(--ig-color-accent-soft)' : 'var(--ig-color-text-muted)')};
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: var(--ig-spacing-8);
  transition: border-color var(--ig-motion-fast), color var(--ig-motion-fast), background var(--ig-motion-fast);
  &:hover {
    border-color: var(--ig-color-accent);
    color: var(--ig-color-text-primary);
  }
`

const COUNT_STYLE = { marginLeft: 'var(--ig-spacing-2)' }

export interface FilterChipItem {
  id: string
  label: string
  count?: number
}

export interface FilterChipRowProps {
  /** uppercase 라벨 (왼쪽). 기본 'Filter'. */
  label?: string
  items: FilterChipItem[]
  /** 빈 set 이면 모두 active 로 간주 (toggle 로 explicitly off 되기 전엔 전체 노출). */
  activeIds: Set<string>
  loading?: boolean
  loadingText?: string
  emptyText?: string
  onToggle?: (id: string) => void
  /** Control placed before the label on the first line (e.g. a collapsed panel's expand button). */
  leading?: React.ReactNode
}

/**
 * Horizontal toggle chip row with label + per-item count badge.
 * Empty activeIds set 은 "전체 활성" 으로 해석 (toggle 시작 전 default state).
 * Dataset / class / member / 일반 다중 선택 필터링에 generic.
 */
export function FilterChipRow({
  label = 'Filter', items, activeIds, loading,
  loadingText = 'Loading…',
  emptyText = 'No items',
  onToggle,
  leading,
}: FilterChipRowProps) {
  return (
    <Inline gap="var(--ig-spacing-4)" wrap="wrap" style={ROW_STYLE}>
      {leading ? <span style={LEADING_STYLE}>{leading}</span> : null}
      <Text as="span" size="var(--ig-text-caption)" weight="semibold" tone="soft" uppercase letterSpacing="normal" style={{ marginRight: 'var(--ig-spacing-4)' }}>{label}</Text>
      {loading ? (
        <Text as="span" tone="soft" size="var(--ig-text-body-sm)">{loadingText}</Text>
      ) : items.length === 0 ? (
        <Text as="span" tone="soft" size="var(--ig-text-body-sm)">{emptyText}</Text>
      ) : (
        items.map((it) => {
          const isActive = activeIds.size === 0 || activeIds.has(it.id)
          return (
            <Chip
              key={it.id}
              type="button"
              $active={isActive}
              onClick={() => onToggle?.(it.id)}
              aria-pressed={isActive}
            >
              {it.label}
              {typeof it.count === 'number' ? (
                <Text as="span" size="var(--ig-text-micro)" tone="soft" style={COUNT_STYLE}>{it.count}</Text>
              ) : null}
            </Chip>
          )
        })
      )}
    </Inline>
  )
}
