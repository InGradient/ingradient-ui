import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react'
import styled from 'styled-components'
import { Menu, X } from 'lucide-react'
import { media } from '../../tokens'
import { iconSizeNumbers } from '../../tokens/core'
import { Inline, Stack } from '../../primitives'
import { IconButton } from '../inputs/icon-button'

const AppHeader = styled.header`
  display: none;
  ${media.md} {
    display: flex;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: var(--ig-control-height-2xl);
    z-index: var(--ig-z-dropdown);
    align-items: center;
    gap: var(--ig-spacing-8);
    padding: 0 var(--ig-spacing-8);
    background: var(--ig-color-surface-header);
    border-bottom: var(--ig-border-1px) solid var(--ig-color-border-subtle);
    backdrop-filter: var(--ig-blur-lg);
  }
`

const HEADER_TITLE_STYLE = {
  flex: 1,
  fontSize: 'var(--ig-text-body)',
  fontWeight: 'var(--ig-font-weight-bold)',
  color: 'var(--ig-color-text-primary)',
}

const Backdrop = styled.div<{ $visible: boolean }>`
  display: none;
  ${media.md} {
    display: block;
    position: fixed;
    inset: 0;
    background: var(--ig-color-modal-backdrop);
    z-index: var(--ig-z-mobile-nav-backdrop);
    opacity: ${(p) => (p.$visible ? 1 : 0)};
    pointer-events: ${(p) => (p.$visible ? 'auto' : 'none')};
    transition: opacity var(--ig-motion-normal);
  }
`

const DrawerPanel = styled.aside<{ $open: boolean }>`
  display: none;
  ${media.md} {
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0 0 auto 0;
    max-height: 85vh;
    overflow-y: auto;
    background: var(--ig-color-surface-header);
    border-bottom: var(--ig-border-1px) solid var(--ig-color-border-subtle);
    box-shadow: var(--ig-shadow-drawer-lift);
    z-index: var(--ig-z-mobile-nav);
    transform: translateY(${(p) => (p.$open ? '0' : '-105%')});
    /* Material standard ease — slow tier 의 360ms ease 보다 specific 한 곡선 의도 */
    transition: transform var(--ig-motion-mobile-nav);
    padding-bottom: env(safe-area-inset-bottom, var(--ig-space-0));
    border-radius: 0 0 var(--ig-radius-xl) var(--ig-radius-xl);
  }
`

const DRAWER_HEADER_STYLE = {
  padding: 'var(--ig-spacing-12) var(--ig-spacing-12) var(--ig-spacing-8)',
  borderBottom: 'var(--ig-border-1px) solid var(--ig-color-white-07)',
}

const DrawerTitleRow = styled.button`
  display: flex;
  align-items: center;
  gap: var(--ig-spacing-8);
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  color: var(--ig-color-text-primary);
  span {
    font-size: var(--ig-text-body);
    font-weight: var(--ig-font-weight-bold);
    max-width: var(--ig-popup-xs);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`

const SECTION_STYLE = { padding: 'var(--ig-spacing-8) var(--ig-spacing-8)', gap: 'var(--ig-spacing-2)' }

const Item = styled.button<{ $active?: boolean }>`
  display: flex;
  align-items: center;
  gap: var(--ig-spacing-8);
  height: var(--ig-control-height-2xl);
  width: 100%;
  padding: 0 var(--ig-spacing-8);
  border-radius: var(--ig-radius-lg);
  border: none;
  background: ${(p) => (p.$active ? 'var(--ig-color-focus-bg-soft)' : 'none')};
  color: ${(p) => (p.$active ? 'var(--ig-color-accent-soft)' : 'var(--ig-color-text-muted)')};
  font-size: var(--ig-text-body);
  font-weight: var(--ig-font-weight-medium);
  text-align: left;
  cursor: pointer;
  transition: background var(--ig-motion-fast), color var(--ig-motion-fast);
  &:hover {
    color: var(--ig-color-text-primary);
    background: var(--ig-color-white-07);
  }
  svg { width: var(--ig-icon-2xl); height: var(--ig-icon-2xl); flex-shrink: 0; }
`

const DIVIDER_STYLE = {
  height: 'var(--ig-space-1px)',
  background: 'var(--ig-color-white-07)',
  margin: 'var(--ig-spacing-4) var(--ig-spacing-8)',
}

const BADGE_STYLE = {
  marginLeft: 'auto',
  minWidth: iconSizeNumbers.xl,
  height: iconSizeNumbers.xl,
  padding: '0 var(--ig-spacing-8)',
  borderRadius: 'var(--ig-radius-pill)',
  background: 'var(--ig-color-danger)',
  color: 'var(--ig-color-text-primary)',
  fontSize: 'var(--ig-text-micro)',
  fontWeight: 'var(--ig-font-weight-bold)',
  display: 'flex' as const,
  alignItems: 'center' as const,
  justifyContent: 'center' as const,
}

export interface MobileNavShellItem {
  key: string
  label: string
  icon: ReactNode
  active?: boolean
  /** When provided and > 0, shown as a red badge at row end. */
  badge?: number
  onClick: (event: MouseEvent<HTMLButtonElement>) => void
}

export interface MobileNavShellProps {
  open: boolean
  onOpen: () => void
  onClose: () => void

  /** App header brand element (left of title in fixed top header). */
  appHeaderBrand: ReactNode
  /** App header title text shown beside brand. */
  appHeaderTitle?: ReactNode
  /** App header hamburger icon (default: lucide Menu). */
  hamburgerIcon?: ReactNode

  /** Drawer header brand element (shown above project title button). */
  drawerBrand: ReactNode
  /** Drawer title button label — typically current project name. */
  drawerTitle?: string
  /** Drawer title icon (folder etc) appended after label. */
  drawerTitleIcon?: ReactNode
  /** Click handler for drawer title row — typically opens project modal. */
  onDrawerTitleClick?: () => void
  /** Close icon (default: lucide X). */
  closeIcon?: ReactNode

  /** Main navigation rows. */
  mainItems: MobileNavShellItem[]
  /** Bottom action rows (notice / comment / settings / user etc). */
  bottomItems: MobileNavShellItem[]

  /** aria-label for the main nav section. */
  navLabel?: string
  className?: string
}

/**
 * Mobile app shell: fixed top header with hamburger + drop-down drawer with
 * main nav and bottom actions. Platform 의 SidebarShell 의 mobile counterpart.
 *
 * Items are configured via `mainItems` / `bottomItems` props — same pattern
 * as `SidebarShell` (icon + label + onClick + optional active/badge).
 */
export function MobileNavShell({
  open,
  onOpen,
  onClose,
  appHeaderBrand,
  appHeaderTitle,
  hamburgerIcon,
  drawerBrand,
  drawerTitle,
  drawerTitleIcon,
  onDrawerTitleClick,
  closeIcon,
  mainItems,
  bottomItems,
  navLabel = 'Main navigation',
  className,
}: MobileNavShellProps) {
  const drawerRef = useRef<HTMLElement>(null)

  // 드로어가 열릴 때 포커스를 패널로 이동, Escape로 닫기, 닫힐 때 원위치 복원.
  useEffect(() => {
    if (!open) return
    const prevFocus = document.activeElement as HTMLElement | null
    drawerRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); return }
      if (e.key !== 'Tab') return
      // aria-modal 패널이므로 Tab 포커스를 드로어 안에 가둔다 (dialog-shell 과 동일 패턴).
      const focusables = drawerRef.current?.querySelectorAll<HTMLElement>(
        'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )
      if (!focusables || focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const activeEl = document.activeElement as HTMLElement | null
      if (e.shiftKey && activeEl === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && activeEl === last) { e.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      prevFocus?.focus?.()
    }
  }, [open, onClose])

  return (
    <>
      <AppHeader>
        <IconButton variant="secondary" type="button" aria-label="Open menu" onClick={onOpen}>
          {hamburgerIcon ?? <Menu size={iconSizeNumbers['2xl']} />}
        </IconButton>
        <Inline gap="var(--ig-spacing-2)" style={HEADER_TITLE_STYLE}>
          {appHeaderBrand}
          {appHeaderTitle}
        </Inline>
      </AppHeader>

      <Backdrop $visible={open} onClick={onClose} />
      <DrawerPanel
        ref={drawerRef}
        $open={open}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        tabIndex={-1}
        className={className}
      >
        <Inline justify="space-between" style={DRAWER_HEADER_STYLE}>
          <DrawerTitleRow type="button" onClick={onDrawerTitleClick}>
            {drawerBrand}
            {drawerTitle ? <span>{drawerTitle}</span> : null}
            {drawerTitleIcon}
          </DrawerTitleRow>
          <IconButton variant="secondary" size="sm" type="button" aria-label="Close menu" onClick={onClose}>
            {closeIcon ?? <X size={iconSizeNumbers.xl} />}
          </IconButton>
        </Inline>

        <Stack as="nav" gap="var(--ig-space-0)" aria-label={navLabel} style={SECTION_STYLE}>
          {mainItems.map((it) => (
            <Item key={it.key} type="button" $active={it.active} aria-current={it.active ? 'page' : undefined} onClick={it.onClick}>
              {it.icon}
              <span>{it.label}</span>
              {it.badge != null && it.badge > 0 ? <span style={BADGE_STYLE}>{it.badge}</span> : null}
            </Item>
          ))}
        </Stack>

        <div style={DIVIDER_STYLE} />

        <Stack gap="var(--ig-space-0)" style={SECTION_STYLE}>
          {bottomItems.map((it) => (
            <Item key={it.key} type="button" $active={it.active} aria-current={it.active ? 'page' : undefined} onClick={it.onClick}>
              {it.icon}
              <span>{it.label}</span>
              {it.badge != null && it.badge > 0 ? <span style={BADGE_STYLE}>{it.badge}</span> : null}
            </Item>
          ))}
        </Stack>
      </DrawerPanel>
    </>
  )
}
