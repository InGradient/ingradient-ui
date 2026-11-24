import React from 'react'
import styled from 'styled-components'
import { Box } from '../../primitives'
import { VisuallyHidden } from './table.styles'

const WRAP_STYLE = { overflowX: 'auto' as const }

const Table = styled.table`
  border-collapse: separate;
  border-spacing: var(--ig-spacing-2);
  width: 100%;
  & th {
    font-size: var(--ig-text-caption);
    line-height: var(--ig-text-caption-leading);
    font-weight: var(--ig-font-weight-semibold);
    color: var(--ig-color-text-muted);
    text-align: center;
    padding: var(--ig-spacing-8);
    text-transform: uppercase;
    letter-spacing: var(--ig-letter-spacing-tight);
    white-space: nowrap;
  }
  & th.row-label {
    font-weight: var(--ig-font-weight-medium);
    color: var(--ig-color-text-secondary);
    text-align: left;
    padding: var(--ig-spacing-8) var(--ig-spacing-8);
    text-transform: none;
    letter-spacing: 0;
  }
`

const Cell = styled.td<{ $intensity: number }>`
  background: color-mix(in srgb, var(--ig-color-accent) ${(p) => Math.round((0.08 + p.$intensity * 0.55) * 100)}%, transparent);
  border-radius: var(--ig-radius-2xs);
  font-size: var(--ig-text-caption);
  line-height: var(--ig-text-caption-leading);
  color: ${(p) => (p.$intensity > 0.5 ? 'var(--ig-color-text-primary)' : 'var(--ig-color-text-secondary)')};
  text-align: center;
  padding: var(--ig-spacing-8) var(--ig-spacing-8);
  font-variant-numeric: tabular-nums;
  min-width: var(--ig-control-height-2xl-wide);
`

export interface DistributionHeatmapProps {
  /** 좌측 row 라벨 (행 머리글). */
  rowLabels: string[]
  /** 상단 column 라벨 (열 머리글). */
  columnLabels: string[]
  /** matrix[row][col] = number. 모든 행은 columnLabels.length 길이여야 함. */
  matrix: number[][]
  /** Cell 값 표시 포맷팅 — 기본 toString(). */
  formatValue?: (value: number) => React.ReactNode
  /** 좌측 row header 열의 접근 가능한 이름. */
  rowHeaderLabel?: string
  className?: string
}

/**
 * row × column 교차 distribution 을 색 강도 (intensity) 로 표시하는 generic heatmap.
 * 셀의 색 강도는 matrix 전체의 max 값 대비 비율로 결정 — 가장 큰 값이 가장 진한 색.
 *
 * 도메인 무관: dataset distribution / class confusion matrix / time-of-day activity 등 활용 가능.
 */
export function DistributionHeatmap({
  rowLabels, columnLabels, matrix, formatValue, rowHeaderLabel = 'Row', className,
}: DistributionHeatmapProps) {
  const max = matrix.reduce((acc, row) => Math.max(acc, ...row), 0) || 1
  const format = formatValue ?? ((v: number) => v)
  return (
    <Box className={className} style={WRAP_STYLE}>
      <Table>
        <thead>
          <tr>
            <th scope="col"><VisuallyHidden>{rowHeaderLabel}</VisuallyHidden></th>
            {columnLabels.map((c) => (<th key={c}>{c}</th>))}
          </tr>
        </thead>
        <tbody>
          {rowLabels.map((rowLabel, i) => (
            <tr key={rowLabel}>
              <th scope="row" className="row-label">{rowLabel}</th>
              {(matrix[i] ?? []).map((value, j) => (
                <Cell key={j} $intensity={value / max}>{format(value)}</Cell>
              ))}
            </tr>
          ))}
        </tbody>
      </Table>
    </Box>
  )
}
