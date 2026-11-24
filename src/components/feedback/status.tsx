import styled, { css } from 'styled-components'
import { statusToneStyles, type StatusTone } from '../../tokens/semantic/states'

export type { StatusTone } from '../../tokens/semantic/states'

export const SmallText = styled.span`
  color: var(--ig-color-text-muted);
  font-size: var(--ig-text-caption);
  line-height: var(--ig-text-caption-leading);
  word-break: break-word;
`


export const StatusPill = styled.span<{ $tone?: StatusTone; tone?: StatusTone }>`
  ${({ $tone, tone }) => {
    const style = statusToneStyles[$tone ?? tone ?? 'idle']
    return css`
      background: ${style.background};
      color: ${style.color};
    `
  }}
  padding: var(--ig-spacing-4) var(--ig-spacing-8);
  border-radius: var(--ig-radius-pill);
  font-size: var(--ig-text-micro);
  line-height: var(--ig-text-micro-leading);
  font-weight: var(--ig-font-weight-bold);
  text-transform: uppercase;
  letter-spacing: var(--ig-letter-spacing-wide);
`
