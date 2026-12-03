import styled, { css } from 'styled-components'
import { alertToneStyles } from '../../tokens/semantic/states'

export const Alert = styled.div<{ $tone?: keyof typeof alertToneStyles }>`
  ${({ $tone = 'info' }) => css`
    background: ${alertToneStyles[$tone].background};
    border-color: ${alertToneStyles[$tone].border};
    color: ${alertToneStyles[$tone].color};
  `}
  padding: calc(var(--ig-spacing-12) - var(--ig-border-1px)) calc(var(--ig-spacing-12) - var(--ig-border-1px));
  border: var(--ig-border-1px) solid;
  border-radius: var(--ig-radius-md);
  font-size: var(--ig-text-body-sm);
  line-height: var(--ig-text-body-sm-leading);
`

export const InlineMessage = styled(Alert)`
  padding: calc(var(--ig-spacing-8) - var(--ig-border-1px)) calc(var(--ig-spacing-8) - var(--ig-border-1px));
  font-size: var(--ig-text-caption);
  line-height: var(--ig-text-caption-leading);
`
