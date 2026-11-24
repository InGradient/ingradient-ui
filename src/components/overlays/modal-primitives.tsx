import styled from 'styled-components'
import { surfaceRaised, withSurfaceDepth } from '../../primitives'

export const ModalBackdrop = styled.div`
  position: fixed;
  inset: 0;
  background: var(--ig-color-modal-backdrop);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: var(--ig-z-modal);
  padding: var(--ig-spacing-24);
`

const ModalCardBase = styled.div`
  ${surfaceRaised}
  width: min(var(--ig-popup-3xl), 100%);
  max-height: calc(100vh - var(--ig-control-height-xl));
  @supports (height: 1dvh) { max-height: calc(100dvh - var(--ig-control-height-xl)); }
  overflow: hidden;
  border-radius: var(--ig-radius-4xl);
  display: flex;
  flex-direction: column;
`

export const ModalCard = withSurfaceDepth(ModalCardBase, { floating: true, displayName: 'ModalCard' })

export const CompactModalCard = styled(ModalCard)`
  width: auto;
  min-width: var(--ig-popup-md);
  max-width: min(var(--ig-popup-2xl), calc(100vw - var(--ig-control-height-xl)));
  padding: var(--ig-spacing-20);
  border-radius: var(--ig-radius-lg);
`

export const ModalHeader = styled.div`
  padding: var(--ig-spacing-20) var(--ig-spacing-24) var(--ig-spacing-16);
  box-shadow: inset 0 var(--ig-space-neg-1px) 0 var(--ig-color-border-subtle);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ig-spacing-16);
  flex-wrap: wrap;
  flex-shrink: 0;
`

export const ModalTitle = styled.h2`
  margin: 0;
  font-size: var(--ig-text-title);
  line-height: var(--ig-text-title-leading);
  font-weight: var(--ig-font-weight-bold);
`

export const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: var(--ig-spacing-8);
`

export const Drawer = styled.aside<{ $side?: 'left' | 'right' }>`
  ${surfaceRaised}
  position: fixed;
  top: 0;
  bottom: 0;
  ${(p) => (p.$side === 'left' ? 'left: 0;' : 'right: 0;')}
  width: min(var(--ig-popup-2xl-narrow), 100vw);
  z-index: var(--ig-z-drawer);
  padding: calc(var(--ig-spacing-20) - var(--ig-border-1px));
  border-radius: 0;
`
