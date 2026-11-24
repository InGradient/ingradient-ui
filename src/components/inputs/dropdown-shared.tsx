import { rotations } from '../../tokens/core'
import React from 'react'
import styled, { css } from 'styled-components'
import { controlField } from '../../primitives'
import { svgStrokeWidths } from '../../tokens/core'

export interface DropdownMenuLayout {
  left: number
  width: number
  maxHeight: number
  top?: number
  bottom?: number
}

export interface DropdownOption {
  value: string
  label: string
  description?: string
  disabled?: boolean
}

export interface SelectOptionData {
  value: string
  label: string
  disabled?: boolean
}

export const DropdownRoot = styled.div`
  position: relative;
`

export const DropdownTrigger = styled.button<{ $open: boolean }>`
  ${controlField}
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ig-spacing-12);
  text-align: left;
  cursor: pointer;
  padding-right: var(--ig-spacing-12);
  border-radius: var(--ig-radius-md);

  ${(p) =>
    p.$open &&
    css`
      border-color: var(--ig-color-accent-ring);
      box-shadow: var(--ig-color-dropdown-open-shadow);
      background: var(--ig-color-surface-focus);
    `}
`

export const DropdownValue = styled.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

export const DropdownChevron = styled.span<{ $open: boolean }>`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--ig-color-text-soft);
  transform: ${(p) => (p.$open ? `rotate(${rotations.half})` : `rotate(${rotations.zero})`)};
  transition: transform var(--ig-motion-fast), color var(--ig-motion-fast);
`

export const DropdownMenu = styled.div.attrs<{ $layout: DropdownMenuLayout }>(({ $layout }) => ({
  style: {
    left: `${$layout.left}px`,
    width: `${$layout.width}px`,
    maxHeight: `${$layout.maxHeight}px`,
    ...(typeof $layout.top === 'number' ? { top: `${$layout.top}px` } : {}),
    ...(typeof $layout.bottom === 'number' ? { bottom: `${$layout.bottom}px` } : {}),
  },
}))<{ $layout: DropdownMenuLayout }>`
  position: fixed;
  z-index: calc(var(--ig-z-modal) + 10);
  padding: calc(var(--ig-spacing-8) - var(--ig-border-1px));
  border-radius: var(--ig-radius-md);
  background: linear-gradient(180deg, var(--ig-color-dropdown-menu-a) 0%, var(--ig-color-dropdown-menu-b) 100%);
  border: var(--ig-border-1px) solid var(--ig-color-border-strong);
  box-shadow: var(--ig-shadow-popover);
  backdrop-filter: var(--ig-blur-xl);
  overflow-y: auto;
`

export const DropdownOptionButton = styled.button<{ $active: boolean; $highlighted?: boolean }>`
  width: 100%;
  padding: var(--ig-spacing-8) var(--ig-spacing-8);
  border: none;
  border-radius: var(--ig-radius-sm);
  white-space: nowrap;
  background: ${(p) =>
    p.$highlighted
      ? 'var(--ig-color-dropdown-option-hover)'
      : p.$active
        ? 'var(--ig-color-surface-active)'
        : 'transparent'};
  color: ${(p) => (p.$active || p.$highlighted ? 'var(--ig-color-text-primary)' : 'var(--ig-color-text-secondary)')};
  text-align: left;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: var(--ig-color-dropdown-option-hover);
    color: var(--ig-color-text-primary);
  }

  &:disabled {
    opacity: var(--ig-opacity-disabled);
    cursor: not-allowed;
  }
`

export const DropdownOptionLabel = styled.div`
  font-size: var(--ig-text-body-sm);
  line-height: var(--ig-text-body-sm-leading);
  font-weight: var(--ig-font-weight-semibold);
`

export const DropdownOptionDescription = styled.div`
  margin-top: var(--ig-spacing-4);
  font-size: var(--ig-text-caption);
  line-height: var(--ig-text-caption-leading);
  color: var(--ig-color-text-soft);
`

export const HiddenSelectInput = styled.select`
  position: absolute;
  width: var(--ig-space-1px);
  height: var(--ig-space-1px);
  padding: 0;
  margin: var(--ig-space-neg-1px);
  overflow: hidden;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  border: 0;
  white-space: nowrap;
`

export function readNodeText(node: React.ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(readNodeText).join('').trim()
  if (React.isValidElement(node)) return readNodeText(node.props.children)
  return ''
}

export function getSelectOptions(children: React.ReactNode): SelectOptionData[] {
  return React.Children.toArray(children).flatMap((child) => {
    if (!React.isValidElement(child) || child.type !== 'option') return []
    const label = readNodeText(child.props.children).trim()
    const value = child.props.value != null ? String(child.props.value) : label
    return [{ value, label: label || value, disabled: Boolean(child.props.disabled) }]
  })
}

export function renderChevron(open: boolean) {
  return (
    <DropdownChevron $open={open} aria-hidden="true">
      <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
        <path
          d="M1 1L5 5L9 1"
          stroke="currentColor"
          strokeWidth={svgStrokeWidths.thin}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </DropdownChevron>
  )
}
