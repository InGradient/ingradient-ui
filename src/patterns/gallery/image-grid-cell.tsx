import React from 'react'
import { ImageCard } from '../../components/data-display/image-card'
import type { AspectRatio } from '../../components/data-display/aspect-ratio-image'
import { classifySelectionAction, type GridSelectionAction } from '../../components/data-display/use-grid-selection'

export interface ImageGridCellProps<T extends { id: string }> {
  item: T
  index: number
  selected: boolean
  thumbnailUrl: string
  /** 화면 읽기 이름, 툴팁, hover 이름에 쓰인다. 기본은 `item.id`. */
  name?: string
  /** 같은 묶음(시퀀스, 파일 이름 그룹)의 이미지 수. 2 이상이면 좌상단 배지. */
  groupCount?: number
  /** @deprecated 카드는 4:3 하나다(`ImageCard`). 값은 무시된다. */
  aspectRatio?: AspectRatio
  onItemClick?: (item: T, index: number, event: React.MouseEvent) => void
  onItemDoubleClick?: (item: T, index: number, event: React.MouseEvent) => void
  onSelectionChange?: (action: GridSelectionAction, id: string, index: number) => void
  onDragStart?: (item: T, index: number, event: React.DragEvent) => void
  onContextMenu?: (item: T, index: number, event: React.MouseEvent) => void
  onCellMouseEnter?: (item: T, index: number, event: React.MouseEvent) => void
  onCellMouseLeave?: (item: T, index: number) => void
  renderCellOverlay?: (item: T, index: number) => React.ReactNode
  /** hover 이름 자리에 보여 줄 내용. 없으면 `name`. */
  renderCellFooter?: (item: T, index: number) => React.ReactNode
  renderCellTopRight?: (item: T, index: number) => React.ReactNode
}

/** Grid cell = the shared `ImageCard` plus grid selection and drag/context-menu wiring. */
export function ImageGridCell<T extends { id: string }>(props: ImageGridCellProps<T>) {
  const {
    item, index, selected, thumbnailUrl, name = item.id, groupCount,
    onItemClick, onItemDoubleClick, onSelectionChange, onDragStart, onContextMenu,
    onCellMouseEnter, onCellMouseLeave, renderCellOverlay, renderCellFooter, renderCellTopRight,
  } = props

  const handleClick = (event: React.MouseEvent) => {
    if (onSelectionChange) onSelectionChange(classifySelectionAction(event), item.id, index)
    onItemClick?.(item, index, event)
  }

  return (
    <ImageCard
      image={{ id: item.id, name, thumb_url: thumbnailUrl, group_count: groupCount }}
      selected={selected}
      showKebab={false}
      caption={renderCellFooter?.(item, index) ?? undefined}
      overlay={renderCellOverlay?.(item, index)}
      topRightSlot={renderCellTopRight?.(item, index)}
      onPrimaryAction={handleClick}
      onPrimaryDoubleClick={(event) => onItemDoubleClick?.(item, index, event)}
      data-grid-id={item.id}
      draggable={Boolean(onDragStart)}
      onDragStart={onDragStart ? (event) => onDragStart(item, index, event) : undefined}
      onContextMenu={onContextMenu ? (event) => onContextMenu(item, index, event) : undefined}
      onMouseEnter={onCellMouseEnter ? (event) => onCellMouseEnter(item, index, event) : undefined}
      onMouseLeave={onCellMouseLeave ? () => onCellMouseLeave(item, index) : undefined}
    />
  )
}
