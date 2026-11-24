import styled from 'styled-components'

export const InfoRow = styled.div`
  display: flex;
  gap: var(--ig-spacing-8);
  align-items: baseline;
  min-width: 0;
`

export const InfoRowLabel = styled.span`
  font-size: var(--ig-text-caption);
  line-height: var(--ig-text-caption-leading);
  font-weight: var(--ig-font-weight-semibold);
  color: var(--ig-color-text-muted);
  flex-shrink: 0;
  min-width: var(--ig-popup-3xs);
`

export const InfoRowValue = styled.span`
  font-size: var(--ig-text-body-sm);
  line-height: var(--ig-text-body-sm-leading);
  color: var(--ig-color-text-primary);
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: var(--ig-spacing-8);
  flex-wrap: wrap;
`
