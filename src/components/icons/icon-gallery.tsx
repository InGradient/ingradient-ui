import styled from 'styled-components'
import { surfacePanel } from '../../primitives'
import { iconSizeNumbers, svgStrokeWidths } from '../../tokens/core'
import { icons, type IconName } from './registry'

const IconGalleryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(var(--ig-popup-2xs-narrow), 1fr));
  gap: var(--ig-spacing-12);
`

const IconTile = styled.div`
  ${surfacePanel}
  border-radius: var(--ig-radius-lg);
  padding: calc(var(--ig-spacing-12) - var(--ig-border-1px));
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--ig-spacing-8);
  color: var(--ig-color-text-secondary);
`

const IconPreview = styled.div`
  width: var(--ig-control-height-lg);
  height: var(--ig-control-height-lg);
  border-radius: var(--ig-radius-md);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--ig-color-accent-soft-surface);
  color: var(--ig-color-accent-soft);
`

const IconLabel = styled.div`
  font-size: var(--ig-text-caption);
  line-height: var(--ig-text-caption-leading);
  color: var(--ig-color-text-muted);
  text-align: center;
  word-break: break-word;
`

export function IconGallery({
  names = Object.keys(icons) as IconName[],
  size = iconSizeNumbers.xl,
}: {
  names?: IconName[]
  size?: number
}) {
  return (
    <IconGalleryGrid>
      {names.map((name) => {
        const Glyph = icons[name]
        return (
          <IconTile key={name}>
            <IconPreview><Glyph size={size} strokeWidth={svgStrokeWidths.mid} /></IconPreview>
            <IconLabel>{name}</IconLabel>
          </IconTile>
        )
      })}
    </IconGalleryGrid>
  )
}
