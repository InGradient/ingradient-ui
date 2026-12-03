import React from 'react'
import styled from 'styled-components'
import { iconSizeNumbers } from '../../tokens/core'

/** A 1px line that takes no layout space (drawn as a shadow under a 0px box), so the gaps around it stay on the 4px grid. */
/**
 * 1px line that takes no layout height (the negative margin gives the pixel back), so it does not
 * push content off the 4px grid. A box-shadow on a zero-height box paints nothing, which left this invisible.
 */
export const Divider = styled.hr`
  width: 100%;
  height: var(--ig-border-1px);
  margin: 0 0 var(--ig-space-neg-1px);
  border: 0;
  background: var(--ig-color-border-subtle);
`

/** Keyboard-focusable overflow region; callers provide an aria-label when the region needs a distinct name. */
export const ScrollArea = styled.div.attrs({ tabIndex: 0 })`
  min-width: 0;
  min-height: 0;
  overflow: auto;
`

const IconRoot = styled.span<{ $size?: number }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: ${(p) => `${p.$size ?? iconSizeNumbers.lg}px`};
  height: ${(p) => `${p.$size ?? iconSizeNumbers.lg}px`};
  flex-shrink: 0;

  svg {
    width: 100%;
    height: 100%;
  }
`

export function Icon({
  size = iconSizeNumbers.lg,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { size?: number }) {
  return <IconRoot $size={size} {...props} />
}
