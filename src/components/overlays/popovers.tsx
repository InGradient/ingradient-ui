import React, { forwardRef } from 'react'
import styled from 'styled-components'
import { surfaceRaised, withSurfaceDepth } from '../../primitives'

const PopoverCardBase = styled.div`
  ${surfaceRaised}
  border-radius: var(--ig-radius-lg);
  padding: calc(var(--ig-spacing-16) - var(--ig-border-1px));
`

export const PopoverCard = withSurfaceDepth(PopoverCardBase, { floating: true, displayName: 'PopoverCard' })

const MenuBase = styled.div`
  ${surfaceRaised}
  border-radius: var(--ig-radius-lg);
  padding: calc(var(--ig-spacing-8) - var(--ig-border-1px));
  min-width: var(--ig-popup-xs);
`

export const Menu = withSurfaceDepth(MenuBase, { floating: true, displayName: 'Menu' })

const MenuPopoverRootBase = styled.div`
  ${surfaceRaised}
  border-radius: var(--ig-radius-lg);
  padding: calc(var(--ig-spacing-8) - var(--ig-border-1px));
  min-width: var(--ig-popup-xs);
  box-shadow: var(--ig-shadow-popover);
`

const MenuPopoverRoot = withSurfaceDepth(MenuPopoverRootBase, { floating: true, displayName: 'MenuPopoverRoot' })

export interface MenuPopoverProps extends React.HTMLAttributes<HTMLDivElement> {
  anchor?: { top: number; left: number }
}

export const MenuPopover = forwardRef<HTMLDivElement, MenuPopoverProps>(
  ({ anchor, style, ...rest }, ref) => (
    <MenuPopoverRoot
      ref={ref}
      style={anchor ? { position: 'fixed', top: anchor.top, left: anchor.left, ...style } : style}
      {...rest}
    />
  ),
)
MenuPopover.displayName = 'MenuPopover'

export const TooltipBubble = styled.div`
  ${surfaceRaised}
  border-radius: var(--ig-radius-sm);
  padding: calc(var(--ig-spacing-8) - var(--ig-border-1px)) calc(var(--ig-spacing-8) - var(--ig-border-1px));
  font-size: var(--ig-text-caption);
  line-height: var(--ig-text-caption-leading);
  max-width: var(--ig-popup-sm);
`

export const HoverCard = styled(PopoverCard)`
  display: flex;
  flex-direction: column;
  gap: var(--ig-spacing-8);
  min-width: var(--ig-popup-xs);
  max-width: var(--ig-popup-md);
  box-shadow: var(--ig-shadow-popover);
`
