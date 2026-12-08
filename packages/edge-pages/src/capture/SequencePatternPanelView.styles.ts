import { Button } from '@ingradient/ui/components'
import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: var(--ig-spacing-8);
  gap: var(--ig-spacing-8);
`;

export const List = styled.div`
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: var(--ig-spacing-2);
`;

export const Item = styled(Button).attrs({
  variant: 'secondary' as const,
  size: 'sm' as const,
})<{ $active: boolean }>`
  && {
    justify-content: flex-start;
    text-align: left;
    border-color: ${(p) => (p.$active ? 'var(--ig-color-blue-tint-70)' : 'transparent')};
    background: ${(p) => (p.$active ? 'var(--ig-color-selection-bg)' : 'transparent')};
    color: ${(p) => (p.$active ? 'var(--ig-color-text-primary)' : 'var(--ig-color-text-secondary)')};
  }
  &&:hover:not(:disabled) {
    background: ${(p) => (p.$active ? 'var(--ig-color-blue-tint-20)' : 'var(--ig-color-white-06)')};
  }
`;
