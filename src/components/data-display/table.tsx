import React from 'react'
import {
  DragTd, DragTh, HandleBtn, PlainTr, StyledTable, StyledTr, TableWrap, Td, Tfoot, Th, VisuallyHidden,
} from './table.styles'
import { useTableDrag } from './use-table-drag'
import { iconSizeNumbers } from '../../tokens/core'

function GripIcon() {
  return (
    <svg width={iconSizeNumbers.md} height={iconSizeNumbers.md} viewBox="0 0 16 16" fill="currentColor">
      <circle cx="5" cy="3" r="1.3" />
      <circle cx="11" cy="3" r="1.3" />
      <circle cx="5" cy="8" r="1.3" />
      <circle cx="11" cy="8" r="1.3" />
      <circle cx="5" cy="13" r="1.3" />
      <circle cx="11" cy="13" r="1.3" />
    </svg>
  )
}

export type TableColumn<T> = {
  key: string
  header: string
  /** Accessible name for intentionally icon-only or visually empty headers. */
  headerAriaLabel?: string
  /** 고정 컬럼 너비 (px 또는 CSS 길이). */
  width?: string | number
  /** Right-align cell + header, tabular-nums (숫자 정렬). */
  numeric?: boolean
  /** 회색 텍스트 (보조 정보 컬럼). */
  muted?: boolean
  /** Monospace 폰트 (token / UID 같은 코드 표시). */
  mono?: boolean
  render: (row: T) => React.ReactNode
}

export type TableProps<T> = {
  columns: TableColumn<T>[]
  rows: T[]
  /** Stable row identity. Falls back to a string/number `id`, then the row index. */
  getRowKey?: (row: T, index: number) => React.Key
  /** Row click handler. When supplied, rows support Enter and Space activation. */
  onRowClick?: (row: T, index: number) => void
  /** Accessible action label for a clickable row (for example, "Open image wafer-001.jpg"). */
  getRowAriaLabel?: (row: T, index: number) => string
  /** Enable drag-to-reorder rows. Default: false */
  draggable?: boolean
  /** Called when rows are reordered via drag. Only fires when draggable=true */
  onReorder?: (rows: T[]) => void
  /** Estimated row height in px for drag calculation. Default: 48 */
  rowHeight?: number
  /** Accessible label for the table's scrollable region. Required when multiple tables on a page. */
  ariaLabel?: string
  minWidth?: string | number
  /** Footer row (tfoot). Length should match columns.length. 각 column 의 numeric/mono prop 이 그대로 적용됨. */
  footer?: React.ReactNode[]
  /** `compact`: control-height-xs rows and caption text, for dense result tables inside dialogs and panels. */
  density?: 'default' | 'compact'
  /** Row emphasis: `highlight` (e.g. the recommended row) or `muted` (e.g. rejected rows). */
  getRowTone?: (row: T, index: number) => 'default' | 'highlight' | 'muted'
}

export function Table<T>({
  columns,
  rows,
  getRowKey,
  onRowClick,
  getRowAriaLabel,
  draggable = false,
  onReorder,
  rowHeight = 48,
  ariaLabel = 'Data table',
  minWidth,
  footer,
  density = 'default',
  getRowTone,
}: TableProps<T>) {
  const { dragState, fromIdx, getOffset, onDragStart } = useTableDrag<T>({ rows, rowHeight, onReorder })

  const handleRowKeyDown = (event: React.KeyboardEvent<HTMLTableRowElement>, row: T, index: number) => {
    // A checkbox or menu button inside a row owns its own keyboard interaction.
    if (!onRowClick || event.currentTarget !== event.target) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onRowClick(row, index)
    }
  }

  const renderFooter = () =>
    footer ? (
      <Tfoot>
        <tr>
          {footer.map((cell, i) => {
            const col = columns[i]
            return (
              <Td
                key={i}
                style={{ width: col?.width }}
                $numeric={col?.numeric}
                $muted={col?.muted}
                $mono={col?.mono}
              >
                {cell}
              </Td>
            )
          })}
        </tr>
      </Tfoot>
    ) : null

  if (!draggable) {
    return (
      <TableWrap aria-label={ariaLabel}>
        <StyledTable style={{ minWidth }} data-density={density}>
          <thead>
            <tr>
              {columns.map((col) => (
                <Th
                  key={col.key}
                  style={{ width: col.width }}
                  $numeric={col.numeric}
                >
                  {col.header || (col.headerAriaLabel ? <VisuallyHidden>{col.headerAriaLabel}</VisuallyHidden> : null)}
                </Th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <PlainTr
                key={resolveRowKey(row, i, getRowKey)}
                $clickable={!!onRowClick}
                onClick={() => onRowClick?.(row, i)}
                onKeyDown={(event) => handleRowKeyDown(event, row, i)}
                tabIndex={onRowClick ? 0 : undefined}
                aria-label={onRowClick ? getRowAriaLabel?.(row, i) : undefined}
                data-tone={getRowTone?.(row, i)}
              >
                {columns.map((col) => (
                  <Td
                    key={col.key}
                    style={{ width: col.width }}
                    $numeric={col.numeric}
                    $muted={col.muted}
                    $mono={col.mono}
                  >
                    {col.render(row)}
                  </Td>
                ))}
              </PlainTr>
            ))}
          </tbody>
          {renderFooter()}
        </StyledTable>
      </TableWrap>
    )
  }

  return (
    <TableWrap aria-label={ariaLabel} style={{ userSelect: dragState ? 'none' : undefined }}>
      <StyledTable style={{ minWidth }} data-density={density}>
        <thead>
          <tr>
            <DragTh scope="col">
              <VisuallyHidden>Reorder</VisuallyHidden>
            </DragTh>
            {columns.map((col) => (
              <Th
                key={col.key}
                style={{ width: col.width }}
                $numeric={col.numeric}
              >
                {col.header || (col.headerAriaLabel ? <VisuallyHidden>{col.headerAriaLabel}</VisuallyHidden> : null)}
              </Th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <StyledTr
              key={resolveRowKey(row, i, getRowKey)}
              $clickable={!!onRowClick}
              $yOffset={getOffset(i)}
              $isDragging={fromIdx === i}
              $isAnimating={dragState !== null && fromIdx !== i}
              onClick={() => onRowClick?.(row, i)}
              onKeyDown={(event) => handleRowKeyDown(event, row, i)}
              tabIndex={onRowClick ? 0 : undefined}
              aria-label={onRowClick ? getRowAriaLabel?.(row, i) : undefined}
              data-tone={getRowTone?.(row, i)}
            >
              <DragTd>
                <HandleBtn onMouseDown={(e) => onDragStart(e, i)}>
                  <GripIcon />
                </HandleBtn>
              </DragTd>
              {columns.map((col) => (
                <Td
                  key={col.key}
                  style={{ width: col.width }}
                  $numeric={col.numeric}
                  $muted={col.muted}
                  $mono={col.mono}
                >
                  {col.render(row)}
                </Td>
              ))}
            </StyledTr>
          ))}
        </tbody>
        {renderFooter()}
      </StyledTable>
    </TableWrap>
  )
}

function resolveRowKey<T>(
  row: T,
  index: number,
  getRowKey: TableProps<T>['getRowKey'],
): React.Key {
  if (getRowKey) return getRowKey(row, index)
  if (typeof row === 'object' && row !== null && 'id' in row) {
    const id = (row as { id?: unknown }).id
    if (typeof id === 'string' || typeof id === 'number') return id
  }
  return index
}

export const DataGrid = Table
