import React, { useCallback, useRef } from 'react'
import styled from 'styled-components'
import { controlField } from '../../primitives'
import { iconSizeNumbers, svgStrokeWidths } from '../../tokens/core'
import { InputAdornment } from './input-adornment'

const Wrap = styled.div<{ $size: 'sm' | 'md' }>`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
`

const Input = styled.input<{ $size: 'sm' | 'md' }>`
  ${controlField}
  padding-left: calc(var(--ig-spacing-12) + var(--ig-spacing-20));
  padding-right: calc(var(--ig-spacing-12) + var(--ig-spacing-20));
  ${(p) => p.$size === 'sm' && 'padding-top: var(--ig-spacing-8); padding-bottom: var(--ig-spacing-8); font-size: var(--ig-text-body-sm); line-height: var(--ig-text-body-sm-leading);'}
`

const SearchIconHost = styled.span`
  display: flex;
  pointer-events: none;
  color: var(--ig-color-text-soft);
`

const ClearBtn = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--ig-size-inline-action);
  height: var(--ig-size-inline-action);
  border: none;
  border-radius: var(--ig-radius-xs);
  background: transparent;
  color: var(--ig-color-text-soft);
  cursor: pointer;
  &:hover { color: var(--ig-color-text-primary); }
`

export interface SearchFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  onClear?: () => void
  size?: 'sm' | 'md'
}

export function SearchField({ onClear, size = 'md', value, ...rest }: SearchFieldProps) {
  const ref = useRef<HTMLInputElement>(null)
  const showClear = onClear && value && String(value).length > 0

  const handleClear = useCallback(() => {
    onClear?.()
    ref.current?.focus()
  }, [onClear])

  return (
    <Wrap $size={size}>
      <InputAdornment side="left" inset="var(--ig-spacing-8)">
        <SearchIconHost>
          <svg width={iconSizeNumbers.sm} height={iconSizeNumbers.sm} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={svgStrokeWidths.regular} strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
          </svg>
        </SearchIconHost>
      </InputAdornment>
      <Input ref={ref} type="search" $size={size} value={value} {...rest} />
      {showClear && (
        <InputAdornment side="right" inset="var(--ig-spacing-8)">
          <ClearBtn type="button" onClick={handleClear} aria-label="Clear search">
            <svg width={iconSizeNumbers.xs} height={iconSizeNumbers.xs} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={svgStrokeWidths.bold} strokeLinecap="round">
              <path d="M18 6 6 18" /><path d="m6 6 12 12" />
            </svg>
          </ClearBtn>
        </InputAdornment>
      )}
    </Wrap>
  )
}
