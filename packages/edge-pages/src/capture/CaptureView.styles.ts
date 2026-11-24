import styled from 'styled-components';
import { withSurfaceDepth } from '@ingradient/ui/primitives'

export { Spinner as ConnectingSpinner } from '@ingradient/ui/components';
export * from './CaptureView.bar.styles'
export * from './CaptureView.overlay.styles'

export const PreviewArea = styled.div`
  flex: 1;
  min-height: 0;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
`;

export const CaptureZoomWrap = styled.div.attrs<{ $zoom: number; $panX: number; $panY: number }>((p) => ({
  style: {
    transform: `translate(${p.$panX}px, ${p.$panY}px) scale(${p.$zoom})`,
    transformOrigin: 'center center',
  },
}))`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  > * { pointer-events: auto; }
`;

export const SetupMetrics = styled.div`
  position: absolute;
  top: var(--ig-spacing-16);
  left: var(--ig-spacing-16);
  z-index: var(--ig-z-raised-plus);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--ig-spacing-8);
  width: var(--ig-popup-sm);
`;

export const MetricLabel = styled.div`
  font-size: var(--ig-text-micro);
  line-height: var(--ig-text-micro-leading);
  color: var(--ig-color-white-62);
  text-transform: uppercase;
  letter-spacing: var(--ig-letter-spacing-normal);
`;

export const MetricValue = styled.div`
  font-size: var(--ig-text-body);
  line-height: var(--ig-text-body-leading);
  font-weight: var(--ig-font-weight-bold);
  color: var(--ig-color-text-primary);
`;

export const SetupBlockingOverlay = styled.div`
  position: absolute;
  inset: 0;
  z-index: var(--ig-z-capture-high);
  background: var(--ig-color-capture-overlay);
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
`;

const SetupBlockingCardBase = styled.div`
  background: var(--ig-color-capture-surface-loud);
  border: var(--ig-border-1px) solid var(--ig-color-white-12);
  border-radius: var(--ig-radius-lg);
  padding: calc(var(--ig-spacing-16) - var(--ig-border-1px)) calc(var(--ig-spacing-24) - var(--ig-border-1px));
  color: var(--ig-color-text-primary);
  display: flex;
  align-items: center;
  gap: var(--ig-spacing-8);
  font-size: var(--ig-text-body-sm);
  line-height: var(--ig-text-body-sm-leading);
  font-weight: var(--ig-font-weight-semibold);
`;
export const SetupBlockingCard = withSurfaceDepth(SetupBlockingCardBase, { displayName: 'SetupBlockingCard' })

export const OverlayControls = styled.div`
  position: absolute;
  top: var(--ig-spacing-8);
  right: var(--ig-spacing-12);
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: var(--ig-spacing-8);
  z-index: var(--ig-z-capture-high);
`;

const OverlayPopoverBase = styled.div`
  background: var(--ig-color-surface-header);
  border: var(--ig-border-1px) solid var(--ig-color-border-subtle);
  border-radius: var(--ig-radius-xs);
  backdrop-filter: var(--ig-blur-sm);
  box-shadow: var(--ig-shadow-panel);
  padding: calc(var(--ig-spacing-8) - var(--ig-border-1px)) calc(var(--ig-spacing-12) - var(--ig-border-1px));
  min-width: var(--ig-popup-2xs-plus);
  display: flex;
  flex-direction: column;
  gap: var(--ig-spacing-8);
`;
export const OverlayPopover = withSurfaceDepth(OverlayPopoverBase, { floating: true, displayName: 'OverlayPopover' })

export const ControlRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: var(--ig-color-text-secondary);
  font-size: var(--ig-text-body-sm);
  line-height: var(--ig-text-body-sm-leading);
`;
