import styled from 'styled-components'
import { surfacePanel, withSurfaceDepth } from '../../primitives'
import { appShell, pageContentLayout, pageHeaderSurface } from '../../primitives/recipes/patterns'
import { media } from '../../tokens/core/breakpoints'

export const AppShell = styled.div`
  ${appShell}
  height: 100%;
  min-height: 0;
`

export const PageHeader = styled.header`
  ${pageHeaderSurface}
  flex-shrink: 0;

  ${media.md} {
    padding: var(--ig-spacing-12) var(--ig-spacing-16) var(--ig-spacing-12);
  }
`

export const PageHeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ig-spacing-16);
  flex-wrap: wrap;
`

export const PageTitleBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--ig-spacing-8);
  min-width: 0;
`

export const PageTitle = styled.h1`
  margin: 0;
  font-size: var(--ig-text-title);
  font-weight: var(--ig-font-weight-bold);
  letter-spacing: var(--ig-letter-spacing-heading);

  ${media.md} {
    font-size: var(--ig-text-title-sm);
  }
`

export const PageSubtitle = styled.p`
  margin: 0;
  font-size: var(--ig-text-body-sm);
  line-height: var(--ig-text-body-sm-leading);
  color: var(--ig-color-text-muted);
`

export const PageContent = styled.div`
  ${pageContentLayout}
  display: flex;
  flex-direction: column;
  gap: var(--ig-spacing-16);

  ${media.md} {
    padding: var(--ig-spacing-12) var(--ig-spacing-12) var(--ig-spacing-16);
    gap: var(--ig-spacing-12);
  }
`

const PanelBase = styled.section`
  ${surfacePanel}
  border-radius: var(--ig-radius-xl);
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`

export const Panel = withSurfaceDepth(PanelBase, { displayName: 'PagePanel' })

export const PanelHeader = styled.div`
  padding: var(--ig-spacing-16) var(--ig-spacing-16) var(--ig-spacing-12);
  box-shadow: inset 0 var(--ig-space-neg-1px) 0 var(--ig-color-border-subtle);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ig-spacing-12);
`

export const PanelTitle = styled.h2`
  margin: 0;
  font-size: var(--ig-text-body);
  line-height: var(--ig-text-body-leading);
  font-weight: var(--ig-font-weight-bold);
`

export const PanelHint = styled.span`
  font-size: var(--ig-text-caption);
  line-height: var(--ig-text-caption-leading);
  color: var(--ig-color-text-muted);
`

export const SectionTitle = styled.h3`
  margin: 0 0 var(--ig-spacing-12);
  font-size: var(--ig-text-title-sm);
  line-height: var(--ig-text-title-sm-leading);
  font-weight: var(--ig-font-weight-semibold);
  color: var(--ig-color-text-primary);
`

export const Toolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ig-spacing-12);
  flex-wrap: wrap;
  padding: calc(var(--ig-spacing-12) - var(--ig-border-1px)) calc(var(--ig-spacing-16) - var(--ig-border-1px));
  border-radius: var(--ig-radius-lg);
  border: var(--ig-border-1px) solid var(--ig-color-border-subtle);
  background: var(--ig-color-toolbar-surface);
`

export const FilterBar = styled(Toolbar)`
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) auto;
  align-items: center;

  ${media.md} {
    grid-template-columns: 1fr;
  }
`

export const FormSection = styled(Panel)`
  padding: var(--ig-spacing-16);
  gap: var(--ig-spacing-12);
`

export const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--ig-spacing-8);
  min-width: 0;
`

export const FieldLabel = styled.label`
  font-size: var(--ig-text-body-sm);
  line-height: var(--ig-text-body-sm-leading);
  font-weight: var(--ig-font-weight-semibold);
  color: var(--ig-color-text-muted);
`

export const FieldHint = styled.span`
  font-size: var(--ig-text-caption);
  line-height: var(--ig-text-caption-leading);
  color: var(--ig-color-text-muted);
`
