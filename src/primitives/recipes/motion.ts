import { css, keyframes } from 'styled-components'
import { rotations } from '../../tokens/core'

/** One full turn. Shared by Spinner and every spinning icon (docs/design-system CMP-01, ST-07). */
export const spinKeyframes = keyframes`
  to { transform: rotate(${rotations.full}); }
`

/**
 * Continuous rotation for busy indicators (spinner ring, refresh icon, capture ring).
 * With reduced motion the turn slows down instead of stopping, so the busy cue stays visible.
 */
export const spinning = (duration = 'var(--ig-motion-spinner)') => css`
  animation: ${spinKeyframes} ${duration} linear infinite;
  @media (prefers-reduced-motion: reduce) {
    animation-duration: calc(${duration} * 4);
  }
`
