import React, { type HTMLAttributes, type ReactNode } from 'react'
import { iconSizeNumbers } from '../../tokens/core'
import { GroupCountBadge } from '../feedback/group-count-badge'
import { MediaOverlay } from '../feedback/media-overlay'
import { KebabIcon } from '../icons/catalog-icons'
import {
  Card, GroupSlot, ImageOverlay, NameCaption, OptionButton, PrimaryAction, Thumb, TopRightControls,
} from './image-card.styles'

export interface ImageCardImage {
  id: string
  name: string
  thumb_url: string
  archived?: boolean
  processing?: boolean
  group_count?: number
}

/** `hover`: name shows over the image bottom on hover/focus (default). `always`: always shown. `none`: never. */
export type ImageCardNameDisplay = 'hover' | 'always' | 'none'

export interface ImageCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect' | 'children'> {
  image: ImageCardImage
  selected?: boolean
  /** @deprecated `nameDisplay="always"`를 쓴다. */
  showName?: boolean
  nameDisplay?: ImageCardNameDisplay
  /** 이름 자리에 보여 줄 내용. 기본은 `image.name`. */
  caption?: ReactNode
  showKebab?: boolean
  /** 우상단 슬롯 (kebab 좌측). sync 상태 칩 등을 외부 도메인에서 주입 */
  topRightSlot?: ReactNode
  /** 이미지 위에 겹치는 층 (annotation 박스 등). 클릭을 받지 않는다. */
  overlay?: ReactNode
  onSelect?: (id: string, e: React.MouseEvent) => void
  onOpen?: (id: string) => void
  onOpenMenu?: (id: string, anchor: HTMLElement) => void
  /**
   * 주 동작을 caller가 직접 처리한다 (이미지 그리드: 수정 키 선택, 범위 선택).
   * 주면 `onOpen`/`onSelect`는 주 동작에서 호출되지 않는다.
   */
  onPrimaryAction?: (event: React.MouseEvent<HTMLButtonElement>) => void
  onPrimaryDoubleClick?: (event: React.MouseEvent<HTMLButtonElement>) => void
}

function primaryLabel(name: string, opens: boolean, selected: boolean, grid: boolean): string {
  const base = opens ? `Open image ${name}` : `Select image ${name}`
  return grid && selected ? `${base}, selected` : base
}

export function ImageCard({
  image, selected = false, showName, nameDisplay, caption, showKebab = true,
  topRightSlot, overlay,
  onSelect, onOpen, onOpenMenu, onPrimaryAction, onPrimaryDoubleClick,
  ...rest
}: ImageCardProps) {
  const menuBtnRef = React.useRef<HTMLButtonElement>(null)
  const groupCount = image.group_count ?? 0
  const interactive = Boolean(onOpen || onSelect || onPrimaryAction)
  const display: ImageCardNameDisplay = nameDisplay ?? (showName ? 'always' : 'hover')
  const opens = Boolean(onOpen || onPrimaryAction)

  const handlePrimaryAction = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (onPrimaryAction) {
      onPrimaryAction(event)
      return
    }
    if (event.metaKey || event.ctrlKey || event.shiftKey) {
      onSelect?.(image.id, event)
      return
    }
    if (onOpen) onOpen(image.id)
    else onSelect?.(image.id, event)
  }

  return (
    <Card
      $interactive={interactive}
      $selected={selected}
      data-image-id={image.id}
      data-state-chip-hover-scope="true"
      {...rest}
    >
      {/* The primary button carries the name; an interactive card's thumbnail is decorative. */}
      <Thumb src={image.thumb_url} alt={interactive ? '' : image.name} loading="lazy" $archived={Boolean(image.archived)} />
      {overlay ? <ImageOverlay aria-hidden>{overlay}</ImageOverlay> : null}
      {interactive ? (
        <PrimaryAction
          type="button"
          title={image.name}
          aria-label={primaryLabel(image.name, opens, selected, Boolean(onPrimaryAction))}
          aria-pressed={!opens && onSelect ? selected : undefined}
          onClick={handlePrimaryAction}
          onDoubleClick={onPrimaryDoubleClick}
        />
      ) : null}
      <TopRightControls data-ig-slot="image-card-top-right">
        {topRightSlot}
        {showKebab && onOpenMenu ? (
          <OptionButton
            ref={menuBtnRef}
            aria-label={`Open menu for ${image.name}`}
            onClick={() => {
              if (menuBtnRef.current) onOpenMenu?.(image.id, menuBtnRef.current)
            }}
          >
            <KebabIcon size={iconSizeNumbers.sm} />
          </OptionButton>
        ) : null}
      </TopRightControls>
      {groupCount > 1 ? <GroupSlot data-ig-slot="image-card-group"><GroupCountBadge count={groupCount} /></GroupSlot> : null}
      {display !== 'none' ? (
        <NameCaption data-ig-slot="image-card-name" $always={display === 'always'} aria-hidden={interactive || undefined}>
          {caption ?? image.name}
        </NameCaption>
      ) : null}
      {image.archived ? <MediaOverlay variant="archived" /> : null}
      {image.processing ? <MediaOverlay variant="processing" /> : null}
    </Card>
  )
}
