import type { ReactNode } from 'react'
import styled from 'styled-components'
import { paddingInsideBorder, withSurfaceDepth } from '../../primitives'

type SettingsSectionTone = 'default' | 'danger'

/**
 * A settings section is a heading plus its rows, separated from the previous section by a 1px line
 * (24px above and below with the 8px stack gap), not a box inside the modal (docs/design-system CMP-08).
 * The danger tone keeps an alert box: it marks a real boundary around irreversible actions.
 */
const SectionBase = styled.section<{ $tone: SettingsSectionTone }>`
  display: flex;
  flex-direction: column;
  gap: var(--ig-spacing-12);
  & + & {
    margin-top: var(--ig-spacing-16);
    padding-top: var(--ig-spacing-24);
    box-shadow: inset 0 var(--ig-border-1px) 0 var(--ig-color-border-subtle);
  }
  /* Danger rules are scoped by data-tone: "&" is the class shared by every tone, so an unscoped
     "& + &" inside the danger branch restyled plain sections too. */
  &[data-tone='danger'] {
    padding: ${paddingInsideBorder('var(--ig-spacing-16)')};
    border: var(--ig-border-1px) solid var(--ig-color-alert-danger-border);
    background: var(--ig-color-alert-danger-bg);
  }
  & + &[data-tone='danger'] {
    padding-top: ${paddingInsideBorder('var(--ig-spacing-16)')};
    box-shadow: none;
  }
`

/**
 * Only the danger box is a surface (depth radius); a plain section stays square so its top
 * divider is a straight line rather than following a rounded corner.
 */
const DangerSection = withSurfaceDepth(SectionBase, { displayName: 'SettingsSection' })

const Title = styled.h3<{ $tone: SettingsSectionTone }>`
  margin: 0;
  font-size: var(--ig-font-size-md);
  line-height: var(--ig-leading-md);
  font-weight: var(--ig-font-weight-semibold);
  color: ${(p) => (p.$tone === 'danger' ? 'var(--ig-color-alert-danger-text)' : 'var(--ig-color-text-primary)')};
`

const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--ig-spacing-8);
`

export interface SettingsSectionProps {
  title?: string
  children: ReactNode
  className?: string
  tone?: SettingsSectionTone
}

export function SettingsSection({ title, children, className, tone = 'default' }: SettingsSectionProps) {
  const Root = tone === 'danger' ? DangerSection : SectionBase
  return (
    <Root className={className} $tone={tone} data-tone={tone}>
      {title ? <Title $tone={tone}>{title}</Title> : null}
      <Body>{children}</Body>
    </Root>
  )
}
