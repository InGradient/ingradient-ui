import React from 'react'
import styled from 'styled-components'
import { Button } from '../inputs/button'

const Item = styled.div`
  padding: var(--ig-spacing-8) var(--ig-spacing-8);
  border-radius: var(--ig-radius-sm);
  background: var(--ig-color-surface-muted);
`

const Meta = styled.div`
  display: flex;
  align-items: center;
  gap: var(--ig-spacing-8);
  margin-bottom: var(--ig-spacing-8);
  font-size: var(--ig-text-micro);
  line-height: var(--ig-text-micro-leading);
  color: var(--ig-color-text-muted);
`

const Author = styled.span`
  font-weight: var(--ig-font-weight-semibold);
  color: var(--ig-color-text-primary);
  margin-right: auto;
`

const Body = styled.div`
  font-size: var(--ig-text-caption);
  line-height: var(--ig-text-caption-leading);
  white-space: pre-wrap;
  color: var(--ig-color-text-primary);
`

const InputWrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--ig-spacing-8);
`

const Textarea = styled.textarea`
  width: 100%;
  min-height: var(--ig-control-height-2xl-wide);
  resize: vertical;
  padding: calc(var(--ig-spacing-8) - var(--ig-border-1px)) calc(var(--ig-spacing-8) - var(--ig-border-1px));
  border: var(--ig-border-1px) solid var(--ig-color-border-subtle);
  border-radius: var(--ig-radius-sm);
  background: var(--ig-color-surface-muted);
  color: var(--ig-color-text-primary);
  font-size: var(--ig-text-caption);
  line-height: var(--ig-text-caption-leading);
  &::placeholder { color: var(--ig-color-text-soft); }
  &:focus-visible { border-color: var(--ig-color-accent-ring); box-shadow: var(--ig-shadow-focus-ring); }
`

const SendRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--ig-spacing-8);
`

export interface CommentItemProps {
  author: React.ReactNode
  timestamp?: string
  body: React.ReactNode
  actions?: React.ReactNode
}

export function CommentItem({ author, timestamp, body, actions }: CommentItemProps) {
  return (
    <Item>
      <Meta>
        <Author>{author}</Author>
        {timestamp && <span>{timestamp}</span>}
        {actions}
      </Meta>
      <Body>{body}</Body>
    </Item>
  )
}

export interface CommentInputProps {
  value: string
  onChange: (value: string) => void
  onSubmit?: () => void
  placeholder?: string
  submitLabel?: string
  disabled?: boolean
  maxLength?: number
  /** 전송 버튼 바로 왼쪽 슬롯 — 첨부 버튼 등 보조 액션 배치용 */
  accessory?: React.ReactNode
}

export function CommentInput({
  value, onChange, onSubmit, placeholder = 'Add a comment...',
  submitLabel = 'Send', disabled, maxLength, accessory,
}: CommentInputProps) {
  return (
    <InputWrap>
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        disabled={disabled}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && onSubmit) {
            e.preventDefault()
            onSubmit()
          }
        }}
      />
      {onSubmit && (
        <SendRow>
          {accessory}
          <Button variant="solid" size="sm" type="button" disabled={disabled || !value.trim()} onClick={onSubmit}>
            {submitLabel}
          </Button>
        </SendRow>
      )}
    </InputWrap>
  )
}
