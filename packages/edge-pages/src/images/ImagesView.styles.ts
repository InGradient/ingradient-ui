import { rotations } from '@ingradient/ui'
import styled from 'styled-components';


export const GroupBadgeWrap = styled.div`
  position: absolute;
  top: var(--ig-spacing-8);
  right: var(--ig-spacing-8);
  display: flex;
  align-items: center;
  gap: var(--ig-spacing-8);
  z-index: var(--ig-z-capture-high);
`;

// ImageCell / ImageCellCheckbox / ImageLabel / ImageThumbWrap:
// @ingradient/ui ImageGrid + EdgeImagesGrid 로 이동 (PR-1.5, 2026-05-09)

export const ImagesFilterDateLabel = styled.span`
  min-width: max-content;
  flex-shrink: 0;
  color: var(--ig-color-text-muted);
`;

export const ImagesFilterDateRow = styled.div`
  display: flex;
  align-items: center;
  gap: var(--ig-spacing-8);
  margin-top: var(--ig-spacing-8);
`;

// ImagesFilterPopover / ImagesFilterSection / ImagesFilterTitle: ui FilterPopover + FilterPopoverSection 로 이동 (PR-B4, 2026-05-09)

export const ImagesFilterRow = styled.label`
  display: flex;
  align-items: center;
  gap: var(--ig-spacing-8);
  cursor: pointer;
`;

export const ImagesFilterWrap = styled.div`
  position: relative;
`;

export const ImagesContainer = styled.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: var(--ig-spacing-16);
`;

export const ImagesWrapper = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
`;

// VirtualScrollTrack / VirtualGridRow: ui VirtualizedImageGrid 가 자체 처리 (PR-1.5, 2026-05-09)

export const ModalBBoxCanvasWrap = styled.div`
  position: relative;
  flex: 1;
  min-height: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
`;

export const ModalBBoxToolbar = styled.div`
  display: flex;
  align-items: center;
  gap: var(--ig-spacing-8);
  padding: var(--ig-spacing-8) var(--ig-spacing-12);
  background: var(--ig-color-overlay-strong);
  border-radius: 0 0 var(--ig-radius-lg) var(--ig-radius-lg);
  flex-shrink: 0;
`;

export const ModalFilename = styled.div`
  color: var(--ig-color-white-55);
  font-size: var(--ig-text-caption);
  line-height: var(--ig-text-caption-leading);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: var(--ig-popup-md);
`;

export const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  flex-shrink: 0;
  gap: var(--ig-spacing-8);
  /* Leave room for the shell's top-right close button. */
  padding-right: calc(var(--ig-control-height-md) + var(--ig-spacing-16));
`;

export const ModalTitle = styled.h2`
  flex: 1;
  min-width: 0;
  margin: 0;
  order: -1;
  font-size: var(--ig-text-body);
  line-height: var(--ig-text-body-leading);
  font-weight: var(--ig-font-weight-semibold);
  color: var(--ig-color-text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const ModalHeaderCenter = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--ig-spacing-8);
  min-width: 0;
  overflow: hidden;
`;

export const ModalHeaderSpacer = styled.div`
  width: var(--ig-control-height-mid-plus);
  flex-shrink: 0;
`;

export const ModalHint = styled.div`
  flex-shrink: 0;
  color: var(--ig-color-text-secondary);
  font-size: var(--ig-text-micro);
  line-height: var(--ig-text-micro-leading);
  text-align: center;
`;

export const ModalInner = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--ig-spacing-8);
  width: 100%;
  height: 100%;
  padding: var(--ig-spacing-8) var(--ig-spacing-12) var(--ig-spacing-12);
  min-height: 0;
`;

export const ModalOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: var(--ig-color-overlay-near-opaque);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: var(--ig-z-dropdown);
  border-radius: inherit;
`;

export const SelectionToolbar = styled.div`
  display: flex;
  align-items: center;
  gap: var(--ig-spacing-8);
  padding: var(--ig-spacing-8) var(--ig-spacing-16);
  box-shadow: inset 0 var(--ig-space-neg-1px) 0 var(--ig-color-border-subtle);
  background: var(--ig-color-surface-panel);
  flex-shrink: 0;
`;

export const SyncStateIcon = styled.div<{ $state: string }>`
  position: absolute;
  bottom: var(--ig-spacing-32);
  left: var(--ig-spacing-8);
  z-index: var(--ig-z-raised-plus);
  width: var(--ig-icon-2xl);
  height: var(--ig-icon-2xl);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: var(--ig-color-overlay-mid);
  color: ${(p) =>
    p.$state === 'upload_failed' ? 'var(--ig-color-danger)' :
    p.$state === 'uploading' ? 'var(--ig-color-accent)' :
    'var(--ig-color-white-70)'};
  @keyframes sync-spin { to { transform: rotate(${rotations.full}); } }
  ${(p) => p.$state === 'uploading' ? '& > svg { animation: sync-spin var(--ig-motion-sync-spin) linear infinite; }' : ''}
`;

export const SyncSummary = styled.div`
  display: flex;
  align-items: center;
  gap: var(--ig-spacing-8);
  font-size: var(--ig-text-micro);
  line-height: var(--ig-text-micro-leading);
  color: var(--ig-color-text-muted);
`;

// ── Modal header left (Eye + Fullscreen) ─────────────────────────────────────
export const ModalHeaderLeft = styled.div`
  display: flex;
  gap: var(--ig-spacing-8);
  flex-shrink: 0;
`;

// ── Modal toolbar right slot (bbox count) ────────────────────────────────────
export const ModalToolbarSpacer = styled.div`
  flex: 1;
`;

export const ModalBboxCount = styled.div`
  color: var(--ig-color-white-70);
  font-size: var(--ig-text-caption);
  line-height: var(--ig-text-caption-leading);
  padding: 0 var(--ig-spacing-8);
  font-weight: var(--ig-font-weight-semibold);
`;
