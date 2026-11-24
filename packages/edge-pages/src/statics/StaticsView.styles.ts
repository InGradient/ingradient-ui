import styled from 'styled-components';

export const Container = styled.div`
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: var(--ig-spacing-16);
  background: var(--ig-color-bg-canvas);
`;

export const Header = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--ig-spacing-16);
  margin-bottom: var(--ig-spacing-16);
`;


export const Title = styled.h2`
  margin: 0;
  color: var(--ig-color-text-primary);
  font-size: var(--ig-text-title);
  line-height: var(--ig-text-title-leading);
`;


export const SummaryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: var(--ig-spacing-12);
  margin-bottom: var(--ig-spacing-16);
`;

export const SummaryLabel = styled.div`
  color: var(--ig-color-text-soft);
  font-size: var(--ig-text-caption);
  line-height: var(--ig-text-caption-leading);
  margin-bottom: var(--ig-spacing-8);
`;


export const PanelGrid = styled.div`
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: var(--ig-spacing-12);
`;

export const PanelTitle = styled.div`
  color: var(--ig-color-text-primary);
  font-size: var(--ig-text-body);
  line-height: var(--ig-text-body-leading);
  font-weight: var(--ig-font-weight-bold);
  margin-bottom: var(--ig-spacing-12);
`;

export const SectionHeader = styled.button`
  display: flex;
  align-items: center;
  gap: var(--ig-spacing-8);
  width: 100%;
  background: none;
  border: none;
  cursor: pointer;
  padding: var(--ig-spacing-8) 0;
  margin-top: var(--ig-spacing-12);
  color: var(--ig-color-text-primary);
  font-size: var(--ig-text-title-sm);
  line-height: var(--ig-text-title-sm-leading);
  font-weight: var(--ig-font-weight-bold);
  text-align: left;
  &:hover { color: var(--ig-color-text-soft); }
`;

export const SectionContent = styled.div<{ $collapsed: boolean }>`
  display: ${({ $collapsed }) => ($collapsed ? 'none' : 'block')};
`;

export const LiveHead = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ig-spacing-12);
  margin-bottom: var(--ig-spacing-12);
  /* The note may wrap; the range selector keeps its full width so no option is cut off. */
  & > :first-child { min-width: 0; }
  & > :last-child { flex-shrink: 0; }
`;

export const LiveGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--ig-spacing-12);
  margin-bottom: var(--ig-spacing-16);
`;

export const ChartGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(var(--ig-layout-size-side-panel), 1fr));
  gap: var(--ig-spacing-12);
  margin-bottom: var(--ig-spacing-16);
`;
