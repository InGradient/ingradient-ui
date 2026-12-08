import styled from 'styled-components'

export const OptionButton = styled.button`
  pointer-events: auto;
  width: var(--ig-size-overlay-action);
  height: var(--ig-size-overlay-action);
  padding: 0;
  border: none;
  border-radius: var(--ig-radius-2xs);
  background: var(--ig-color-image-option-bg);
  color: var(--ig-color-on-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background var(--ig-motion-fast);
  &:hover {
    background: var(--ig-color-image-option-bg-hover);
  }
`

/** Image name over the bottom of the card. Hidden until the card is hovered or holds focus (nameDisplay="hover"). */
export const NameCaption = styled.div<{ $always: boolean }>`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: var(--ig-z-raised);
  padding: var(--ig-spacing-8);
  background: linear-gradient(to top, var(--ig-color-overlay-strong), transparent);
  color: var(--ig-color-on-accent);
  font-size: var(--ig-text-caption);
  line-height: var(--ig-text-caption-leading);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  pointer-events: none;
  opacity: ${(p) => (p.$always ? 1 : 0)};
  transition: opacity var(--ig-motion-fast);
`

export const Card = styled.div<{ $interactive: boolean; $selected: boolean }>`
  position: relative;
  width: 100%;
  aspect-ratio: var(--ig-aspect-landscape);
  background: var(--ig-color-surface-muted);
  border: var(--ig-border-2px) solid transparent;
  border-radius: var(--ig-radius-md);
  overflow: hidden;
  cursor: ${(p) => (p.$interactive ? 'pointer' : 'default')};
  transition: border-color var(--ig-motion-fast), box-shadow var(--ig-motion-fast);
  box-shadow: none;
  &:hover {
    border-color: ${(p) => (p.$selected ? 'transparent' : 'var(--ig-color-image-card-hover-border)')};
  }
  &:hover ${NameCaption}, &:focus-within ${NameCaption} {
    opacity: 1;
  }
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border: var(--ig-border-2px) solid ${(p) => (p.$selected ? 'var(--ig-color-accent)' : 'transparent')};
    border-radius: inherit;
    pointer-events: none;
    z-index: var(--ig-z-capture-high);
  }
`

/** Caller-supplied layer over the image (annotation boxes). Never takes pointer events. */
export const ImageOverlay = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;

  & * {
    pointer-events: none;
  }
`

export const PrimaryAction = styled.button`
  position: absolute;
  inset: 0;
  z-index: var(--ig-z-base);
  width: 100%;
  height: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;

  &:focus-visible {
    outline: var(--ig-border-2px) solid var(--ig-color-accent-ring);
    outline-offset: var(--ig-space-neg-2px);
  }
`

export const TopRightControls = styled.div`
  position: absolute;
  top: var(--ig-spacing-8);
  right: var(--ig-spacing-8);
  z-index: var(--ig-z-raised);
  display: inline-flex;
  gap: var(--ig-spacing-4);
  pointer-events: none;

  & :is(button, a, input, select, textarea, [role='button'], [tabindex]) {
    pointer-events: auto;
  }
`

export const GroupSlot = styled.div`
  position: absolute;
  top: var(--ig-spacing-8);
  left: var(--ig-spacing-8);
  z-index: var(--ig-z-raised);
  display: flex;
  align-items: center;
  pointer-events: none;
`

export const Thumb = styled.img<{ $archived: boolean }>`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: ${(p) => (p.$archived ? 'grayscale(1)' : 'none')};
`
