import { rotations } from '@ingradient/ui'
import styled, { css, keyframes } from 'styled-components';
import { edgeGeometry } from '../geometry'

const captureSpinAnim = keyframes`to { transform: rotate(${rotations.full}); }`;

export const CaptureBar = styled.div`
  height: ${edgeGeometry.captureBar};
  background-color: var(--ig-color-surface-panel);
  box-shadow: inset 0 var(--ig-border-1px) 0 var(--ig-color-border-subtle);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--ig-spacing-20);
  position: relative;
  flex-shrink: 0;
`;

export const CaptureButtonWrap = styled.div`
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
`;

/** Camera shutter: a large round trigger with a capture spinner. No shared Button role matches it (DESIGN §9), so it stays local. */
export const CaptureButton = styled.button<{ $capturing?: boolean }>`
  width: var(--ig-control-height-3xl-plus);
  height: var(--ig-control-height-3xl-plus);
  border-radius: 50%;
  background: linear-gradient(135deg, var(--ig-color-accent) 0%, var(--ig-color-accent-strong) 100%);
  border: var(--ig-border-2px) solid var(--ig-color-border-strong);
  cursor: pointer;
  transition: all var(--ig-motion-fast-ease);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  box-shadow: 0 var(--ig-spacing-8) var(--ig-spacing-24) var(--ig-color-blue-strong-tint-30);
  position: relative;

  &:active {
    transform: scale(var(--ig-scale-press));
    box-shadow: 0 var(--ig-spacing-4) var(--ig-spacing-12) var(--ig-color-blue-strong-tint-20);
  }

  ${(p) => p.$capturing
    ? css`
        cursor: not-allowed;
        &:after {
          content: '';
          display: block;
          width: var(--ig-control-height-mid-plus);
          height: var(--ig-control-height-mid-plus);
          border-radius: 50%;
          border: var(--ig-border-2px) solid var(--ig-color-border-strong);
          border-top-color: var(--ig-color-white-90);
          animation: ${captureSpinAnim} var(--ig-motion-spinner-fast) linear infinite;
        }
      `
    : css`
        &:after {
          content: '';
          display: block;
          width: var(--ig-control-height-xl);
          height: var(--ig-control-height-xl);
          border-radius: 50%;
          border: var(--ig-border-2px) solid var(--ig-color-text-muted);
        }
      `}

  & > svg {
    position: absolute;
    z-index: var(--ig-z-base);
  }

  &:disabled:not([data-capturing]) {
    opacity: var(--ig-opacity-faded);
    cursor: not-allowed;
    box-shadow: none;
  }
`;

export const StatusText = styled.div`
  color: var(--ig-color-text-soft);
  font-size: var(--ig-text-caption);
  line-height: var(--ig-text-caption-leading);
  flex-shrink: 0;
`;
