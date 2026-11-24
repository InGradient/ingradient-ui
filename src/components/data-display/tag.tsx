import styled from 'styled-components'

/**
 * Static small tag visual. Generic atomic — caller controls bg / color.
 *
 * For interactive button-like chips, use `ActionChip`.
 * For Badge-shaped (pill, larger) tags, use `Badge` / `Chip` from feedback.
 */
export const Tag = styled.span<{ $bg: string; $color: string }>`
  display: inline-flex;
  align-items: center;
  padding: var(--ig-space-1px) var(--ig-spacing-8);
  border-radius: var(--ig-radius-xs);
  font-size: var(--ig-text-micro);
  line-height: var(--ig-text-micro-leading);
  font-weight: var(--ig-font-weight-semibold);
  letter-spacing: var(--ig-letter-spacing-tight);
  white-space: nowrap;
  flex-shrink: 0;
  background: ${(p) => p.$bg};
  color: ${(p) => p.$color};
`
