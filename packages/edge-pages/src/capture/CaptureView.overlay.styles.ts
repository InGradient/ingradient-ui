import styled from 'styled-components';
import { withSurfaceDepth } from '@ingradient/ui/primitives'
import { edgeGeometry } from '../geometry'

export const GridOverlay = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: var(--ig-z-raised);
  background-image:
    linear-gradient(to right, transparent calc(${edgeGeometry.captureGrid} / 2 - var(--ig-space-1px)), var(--ig-color-white-12) calc(${edgeGeometry.captureGrid} / 2), transparent calc(${edgeGeometry.captureGrid} / 2 + var(--ig-space-1px))),
    linear-gradient(to bottom, transparent calc(${edgeGeometry.captureGrid} / 2 - var(--ig-space-1px)), var(--ig-color-white-12) calc(${edgeGeometry.captureGrid} / 2), transparent calc(${edgeGeometry.captureGrid} / 2 + var(--ig-space-1px)));
  background-size: ${edgeGeometry.captureGrid} ${edgeGeometry.captureGrid};
  background-position: center center;
`;

export const CenterCrosshair = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: var(--ig-z-raised);
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 0; right: 0;
    height: var(--ig-space-1px);
    background-color: var(--ig-color-yellow-tint-50);
    transform: translateY(-50%);
  }
  &::after {
    content: '';
    position: absolute;
    left: 50%;
    top: 0; bottom: 0;
    width: var(--ig-space-1px);
    background-color: var(--ig-color-yellow-tint-50);
    transform: translateX(-50%);
  }
`;

export const ConnectingBox = styled.div`
  position: absolute;
  z-index: var(--ig-z-raised);
  text-align: center;
  max-width: 90%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--ig-spacing-8);
`;

export const StreamImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
  display: block;
`;

export const FocusPeakingOverlay = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  pointer-events: none;
`;

const HistogramOverlayBase = styled.div`
  position: absolute;
  top: var(--ig-spacing-12);
  right: var(--ig-spacing-12);
  z-index: var(--ig-z-raised-plus);
  padding: calc(var(--ig-spacing-8) - var(--ig-border-1px));
  border-radius: var(--ig-radius-sm);
  background: var(--ig-color-capture-bg-loud);
  border: var(--ig-border-1px) solid var(--ig-color-white-12);
  backdrop-filter: var(--ig-blur-xs);
`;
export const HistogramOverlay = withSurfaceDepth(HistogramOverlayBase, { floating: true, displayName: 'HistogramOverlay' })

export const HistogramImage = styled.img`
  display: block;
  width: ${edgeGeometry.histogramWidth};
  height: ${edgeGeometry.histogramHeight};
  border-radius: var(--ig-radius-xs);
`;

export const CapturingBadge = styled.div`
  position: fixed;
  top: var(--ig-control-height-3xl-plus);
  left: 50%;
  transform: translateX(-50%);
  z-index: var(--ig-z-tooltip);
  background: var(--ig-color-overlay-deep);
  color: var(--ig-color-text-primary);
  font-size: var(--ig-text-body);
  line-height: var(--ig-text-body-leading);
  font-weight: var(--ig-font-weight-semibold);
  letter-spacing: var(--ig-letter-spacing-normal);
  padding: var(--ig-spacing-8) var(--ig-spacing-16);
  border-radius: var(--ig-radius-sm);
  pointer-events: none;
  box-shadow: 0 var(--ig-spacing-4) var(--ig-spacing-16) var(--ig-color-shadow-strong);
`;
