import styled from 'styled-components'
import { media } from '../../tokens/core/breakpoints'
import { withSurfaceDepth } from '../../primitives'

export const MediaDialogOverlay = styled.div<{ $positioning: 'fixed' | 'absolute' }>`
  position: ${(p) => p.$positioning};
  inset: 0;
  z-index: var(--ig-z-modal);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  /* Focus lands on the dialog itself on open (programmatic); the controls inside show their own ring. */
  &:focus {
    outline: none;
  }
  ${media.md} {
    justify-content: flex-start;
  }
`

export const MediaDialogBackdrop = styled.div`
  position: absolute;
  inset: 0;
  background: var(--ig-color-modal-backdrop);
  z-index: var(--ig-z-hidden);
  cursor: default;
`

const MediaDialogContentBase = styled.div<{ $width?: string; $height?: string }>`
  position: relative;
  z-index: var(--ig-z-base);
  display: flex;
  flex-direction: row;
  align-items: stretch;
  width: ${(p) => p.$width ?? '95vw'};
  max-width: ${(p) => p.$width ?? '95vw'};
  height: ${(p) => p.$height ?? 'calc(100vh - var(--ig-layout-topbar))'};
  max-height: ${(p) => p.$height ?? 'calc(100vh - var(--ig-layout-topbar))'};
  background: var(--ig-color-surface-raised);
  border: var(--ig-border-1px) solid var(--ig-color-border-subtle);
  border-radius: var(--ig-radius-lg);
  box-shadow: var(--ig-shadow-floating);
  color: var(--ig-color-text-primary);
  overflow: hidden;
  isolation: isolate;
  ${media.md} {
    flex-direction: column;
    width: 100vw;
    max-width: 100vw;
    height: 100dvh;
    max-height: 100dvh;
    border-radius: 0;
    border: 0;
  }
`

/**
 * Floating dialog surface (depth 1). On narrow screens it becomes full-screen with square
 * corners; that rule follows the depth rule so it still wins there.
 */
export const MediaDialogContent = styled(
  withSurfaceDepth(MediaDialogContentBase, { floating: true, displayName: 'MediaDialogContent' }),
)`
  ${media.md} {
    border-radius: 0;
  }
`

export const MediaDialogMain = styled.div`
  flex: 1;
  min-width: 0;
  position: relative;
  display: flex;
  flex-direction: column;
  background: var(--ig-color-bg-canvas);

  ${media.md} {
    width: 100%;
    min-height: 0;
  }
`

export const MediaDialogTopRight = styled.div`
  position: absolute;
  top: var(--ig-space-3);
  right: var(--ig-space-7);
  z-index: var(--ig-z-sticky-plus);
  display: inline-flex;
  align-items: center;
  gap: var(--ig-space-2);
`

export const MediaDialogResizer = styled.div`
  width: var(--ig-size-resizer);
  flex-shrink: 0;
  cursor: col-resize;
  background: transparent;
  &:hover { background: var(--ig-color-white-08); }

  ${media.md} {
    display: none;
  }
`

export const MediaDialogSidebar = styled.aside<{ $width: number }>`
  width: ${(p) => `${p.$width}px`};
  flex-shrink: 0;
  border-left: var(--ig-border-1px) solid var(--ig-color-border-subtle);
  background: var(--ig-color-surface-raised);
  display: flex;
  flex-direction: column;
  overflow: hidden;

  ${media.md} {
    width: 100%;
    height: min(40dvh, var(--ig-popup-md));
    flex: 0 0 min(40dvh, var(--ig-popup-md));
    border-left: 0;
    box-shadow: inset 0 var(--ig-border-1px) 0 var(--ig-color-border-subtle);
  }
`
