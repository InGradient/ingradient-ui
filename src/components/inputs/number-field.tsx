import React, { useState, useCallback, useRef, useEffect } from 'react'
import styled from 'styled-components'
import { controlField } from '../../primitives'
import { InputAdornment } from './input-adornment'

const Wrap = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  /* Callers may narrow the field; the minimum keeps the value visible beside the stepper. */
  min-width: var(--ig-size-number-field-min);
`

const Input = styled.input`
  ${controlField}
  padding-right: var(--ig-spacing-32);
  -moz-appearance: textfield;
  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
`

const SpinnerGroup = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  width: var(--ig-control-height-xs);
  border-left: var(--ig-border-1px) solid var(--ig-color-border-subtle);
`

const SpinBtn = styled.button`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  /* The stepper spans the field's full height so each half is exactly half of the 4px control
     (16px in a 32px field). Transparent borders keep the hover fill off the field's own border line. */
  border: var(--ig-border-1px) solid transparent;
  border-left: 0;
  background-clip: padding-box;
  &:first-child { border-bottom: 0; }
  &:last-child { border-top: 0; }
  color: var(--ig-color-text-soft);
  cursor: pointer;
  font-size: var(--ig-text-micro);
  line-height: var(--ig-text-micro-leading);
  padding: 0;
  &:hover { background: var(--ig-color-surface-interactive); color: var(--ig-color-text-primary); }
  &:first-child { box-shadow: inset 0 var(--ig-space-neg-1px) 0 var(--ig-color-border-subtle); }
  &:disabled { opacity: var(--ig-opacity-overlay); cursor: default; }
`

const STEPPER_FULL_HEIGHT = { top: 0, bottom: 0 } as const

export interface NumberFieldProps {
  value: number
  onChange: (v: number) => void
  min?: number
  max?: number
  step?: number
  disabled?: boolean
  placeholder?: string
  format?: (v: number) => string
  parse?: (s: string) => number
  className?: string
  id?: string
  name?: string
  required?: boolean
  autoFocus?: boolean
  'aria-label'?: string
  'aria-labelledby'?: string
  title?: string
}

function clamp(v: number, min?: number, max?: number): number {
  let n = v
  if (min !== undefined && n < min) n = min
  if (max !== undefined && n > max) n = max
  return n
}

export function NumberField({
  value, onChange, min, max, step = 1,
  disabled, placeholder, format, parse, className, id,
  name, required, autoFocus, 'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledBy, title,
}: NumberFieldProps) {
  const [draft, setDraft] = useState(() => format ? format(value) : String(value))
  const prevValueRef = useRef(value)

  useEffect(() => {
    if (prevValueRef.current !== value) {
      setDraft(format ? format(value) : String(value))
      prevValueRef.current = value
    }
  }, [value, format])

  const commit = useCallback(() => {
    const parsed = parse ? parse(draft) : parseFloat(draft)
    if (Number.isNaN(parsed)) {
      setDraft(format ? format(value) : String(value))
      return
    }
    const clamped = clamp(parsed, min, max)
    onChange(clamped)
    prevValueRef.current = clamped
    setDraft(format ? format(clamped) : String(clamped))
  }, [draft, value, min, max, onChange, format])

  const nudge = useCallback((delta: number) => {
    const next = clamp(value + delta, min, max)
    onChange(next)
  }, [value, min, max, onChange])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') { commit(); return }
      if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        e.preventDefault()
        nudge(e.key === 'ArrowUp' ? step : -step)
      }
    },
    [commit, nudge, step],
  )

  return (
    <Wrap className={className}>
      <Input
        id={id}
        name={name}
        type="text"
        inputMode="decimal"
        value={draft}
        disabled={disabled}
        required={required}
        autoFocus={autoFocus}
        placeholder={placeholder}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        title={title}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={handleKeyDown}
      />
      {!disabled && (
        <InputAdornment side="right" inset="0" stretchY style={STEPPER_FULL_HEIGHT}>
          <SpinnerGroup>
            <SpinBtn type="button" tabIndex={-1} aria-label="Increase"
              disabled={max !== undefined && value >= max}
              onClick={() => nudge(step)}>&#9650;</SpinBtn>
            <SpinBtn type="button" tabIndex={-1} aria-label="Decrease"
              disabled={min !== undefined && value <= min}
              onClick={() => nudge(-step)}>&#9660;</SpinBtn>
          </SpinnerGroup>
        </InputAdornment>
      )}
    </Wrap>
  )
}
