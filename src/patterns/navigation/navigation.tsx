import styled from 'styled-components'
import { surfacePanel, surfaceRaised } from '../../primitives'
import { headerSurface } from '../../primitives/recipes/patterns'

export const SidebarNav = styled.nav`
  ${surfacePanel}
  border-radius: var(--ig-radius-xl);
  padding: calc(var(--ig-spacing-16) - var(--ig-border-1px));
  display: flex;
  flex-direction: column;
  gap: var(--ig-spacing-8);
`

export const AppSidebar = styled.aside<{ $width?: number | string }>`
  ${surfacePanel}
  width: ${(p) => (typeof p.$width === 'number' ? `${p.$width}px` : p.$width ?? 'var(--ig-popup-sm)')};
  min-width: 0;
  min-height: 0;
  border-radius: var(--ig-radius-2xl);
  padding: var(--ig-spacing-16) var(--ig-spacing-16);
  display: flex;
  flex-direction: column;
  gap: var(--ig-spacing-16);
`

export const SidebarSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--ig-spacing-8);
`

export const SidebarFooter = styled.div`
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: var(--ig-spacing-8);
`

export const TopBar = styled.div`
  ${headerSurface}
  padding: var(--ig-spacing-12) var(--ig-spacing-16);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ig-spacing-12);
`

export const MobileNavDrawer = styled.aside<{ $open?: boolean }>`
  ${surfaceRaised}
  position: fixed;
  inset: 0 auto 0 0;
  width: min(var(--ig-popup-md), calc(100vw - var(--ig-spacing-24)));
  padding: calc(var(--ig-spacing-16) - var(--ig-border-1px)) calc(var(--ig-spacing-16) - var(--ig-border-1px));
  display: flex;
  flex-direction: column;
  gap: var(--ig-spacing-12);
  transform: translateX(${(p) => (p.$open === false ? '-100%' : '0')});
  transition: transform var(--ig-motion-normal);
  z-index: var(--ig-z-drawer);
`
