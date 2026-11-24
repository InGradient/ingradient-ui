import { css } from 'styled-components'

export const appShell = css`
  display: flex;
  flex-direction: column;
  min-height: 0;
  background: var(--ig-color-bg-canvas);
  color: var(--ig-color-text-primary);
`

export const headerSurface = css`
  background: var(--ig-color-surface-header);
  box-shadow: inset 0 var(--ig-space-neg-1px) 0 var(--ig-color-border-subtle);
  backdrop-filter: var(--ig-blur-lg);
`

export const pageHeaderSurface = css`
  ${headerSurface}
  padding: var(--ig-spacing-24) var(--ig-spacing-24) var(--ig-spacing-16);
`

export const pageContentLayout = css`
  flex: 1;
  min-height: 0;
  padding: var(--ig-spacing-16) var(--ig-spacing-24) var(--ig-spacing-24);
  overflow: hidden;
`
