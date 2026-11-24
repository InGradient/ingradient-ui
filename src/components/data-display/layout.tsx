import styled from 'styled-components'
import { surfacePanel, withSurfaceDepth } from '../../primitives'

const SectionPanelBase = styled.section`
  ${surfacePanel}
  border-radius: var(--ig-radius-xl);
  padding: calc(var(--ig-spacing-16) - var(--ig-border-1px));
  display: flex;
  flex-direction: column;
  gap: var(--ig-spacing-12);
`

export const SectionPanel = withSurfaceDepth(SectionPanelBase, { displayName: 'SectionPanel' })

export const ActionBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ig-spacing-12);
  flex-wrap: wrap;
`
