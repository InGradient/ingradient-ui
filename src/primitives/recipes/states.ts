import { css } from 'styled-components'

export const stateTitleText = css`
  color: var(--ig-color-state-title);
  font-size: var(--ig-text-body-sm);
  line-height: var(--ig-text-body-sm-leading);
  font-weight: var(--ig-font-weight-state-title);
`

export const stateDescriptionText = css`
  color: var(--ig-color-state-description);
  font-size: var(--ig-text-caption);
  line-height: var(--ig-text-caption-leading);
`

export const stateCenteredLayout = css`
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
`
