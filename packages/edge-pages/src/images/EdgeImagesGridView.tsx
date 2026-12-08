import { useEffect, useRef, useState } from 'react'
import { TrashIcon, IconButton, SyncStatusChip } from '@ingradient/ui/components'
import { AnnotationOverlay, VirtualizedImageGrid, iconSizeNumbers } from '@ingradient/ui'
import { layoutSizeNumbers } from '@ingradient/ui/tokens'
import { ImagesContainer } from './ImagesView.styles'
import { getGroupKey, type ImageItem } from './image-helpers'
import type { EdgeImagesGridViewProps } from './types'

// Same card and rhythm as Platform Catalog: ImageCard (4:3), 140px minimum cell, 12px gap.
const CELL_MIN_PX = layoutSizeNumbers.gridCellMin
const GAP_PX = 12
const GAP = 'var(--ig-spacing-12)'
const PADDING_PX = 16

export function EdgeImagesGridView(props: EdgeImagesGridViewProps): JSX.Element {
  const {
    items, selectedIds, hasMore, loadingMore, onLoadMore,
    groupMap, sequenceGroupMap, groupSettings, selectedDatasetClasses,
    labels, getDisplayedGroupMembers, onCellClick, onDeleteGroupRequest,
  } = props

  const containerRef = useRef<HTMLDivElement>(null)
  const [columns, setColumns] = useState(4)
  const [cellHeight, setCellHeight] = useState(Math.round((CELL_MIN_PX * 3) / 4))

  useEffect(() => {
    const update = () => {
      const width = containerRef.current?.clientWidth ?? 0
      const usable = Math.max(CELL_MIN_PX, width - PADDING_PX * 2)
      const next = Math.max(1, Math.floor((usable + GAP_PX) / (CELL_MIN_PX + GAP_PX)))
      setColumns(next)
      setCellHeight(Math.round((((usable - GAP_PX * (next - 1)) / next) * 3) / 4))
    }
    update()
    const observer = new ResizeObserver(update)
    if (containerRef.current) observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  const getBadgeCount = (img: ImageItem): number => {
    const key = getGroupKey(img.label, groupSettings?.group_key_regex)
    const groupSize = key ? (groupMap.get(key)?.length ?? 1) : 1
    const sequenceGroupSize = img.sequenceId
      ? Math.max(sequenceGroupMap.get(img.sequenceId)?.length ?? 1, img.groupCount ?? 1)
      : 1
    return Math.max(groupSize, sequenceGroupSize)
  }

  const getSyncLabel = (img: ImageItem): string | undefined => {
    if (img.conversionStatus === 'pending') return labels.conversionPending
    if (img.syncState === 'uploading') return labels.uploading
    return undefined
  }

  return (
    <ImagesContainer ref={containerRef} tabIndex={0} role="region" aria-label="Image gallery">
      {items.filter((image) => getBadgeCount(image) > 1).map((image) => (
        <IconButton key={image.id} variant="secondary" size="sm" type="button"
          title={`${labels.deleteGroup}: ${image.label}`}
          aria-label={`${labels.deleteGroup}: ${image.label}`}
          onClick={() => { void onDeleteGroupRequest(image, getDisplayedGroupMembers(image), getBadgeCount(image)) }}>
          <TrashIcon size={iconSizeNumbers.sm} />
        </IconButton>
      ))}
      <VirtualizedImageGrid<ImageItem>
        items={items}
        getThumbnailUrl={(img) => img.src}
        getItemName={(img) => img.label}
        getGroupCount={getBadgeCount}
        columns={columns}
        layout={{ gap: GAP }}
        estimatedItemHeight={cellHeight + GAP_PX}
        selectedIds={selectedIds}
        hasMore={hasMore}
        isLoadingMore={loadingMore}
        onLoadMore={onLoadMore}
        onItemClick={(img, _index, event) => {
          const members = getDisplayedGroupMembers(img)
          void onCellClick(event, img, members)
        }}
        renderCellOverlay={(img) => (
          <AnnotationOverlay
            bboxes={img.bboxes}
            getColor={(id) => selectedDatasetClasses.find((c) => c.class_id === id)?.color}
            imageWidth={img.width}
            imageHeight={img.height}
          />
        )}
        // Same chip as Platform Catalog: every state, collapsed to a dot until the card is hovered.
        renderCellTopRight={(img) => {
          const state = img.conversionStatus === 'pending' ? 'uploading' : img.syncState
          if (!state) return null
          return (
            <SyncStatusChip
              state={state}
              label={getSyncLabel(img)}
              title={img.syncState === 'upload_failed' ? labels.uploadFailed(img.uploadError) : undefined}
              variant="opaque"
              showDot={false}
              collapseUntilHover
            />
          )
        }}
      />
    </ImagesContainer>
  )
}
