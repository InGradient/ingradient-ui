import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { FilterPopover } from './filter-popover'
import { FilterPopoverSection } from './filter-popover-section'
import { Switch } from '../inputs/toggles'
import { DropdownSelect } from '../inputs/dropdown-select'
import { StorybookCard, StorybookGrid, StorybookPage, StorybookSection } from '@storybook-support/storybook-layout'

const meta = {
  title: 'Components/Overlays/FilterPopover',
  component: FilterPopover,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    a11y: { test: 'error' },
  },
} satisfies Meta<typeof FilterPopover>

export default meta

type Story = StoryObj<typeof meta>

const dateOptions = [
  { value: 'all', label: 'All' },
  { value: 'today', label: 'Today' },
  { value: 'last7', label: 'Last 7 days' },
  { value: 'last30', label: 'Last 30 days' },
]

export const Review: Story = {
  args: { children: null },
  render: () => {
    const [localOnly, setLocalOnly] = React.useState(false)
    const [datePreset, setDatePreset] = React.useState('all')
    const [filterClassReset, setFilterClassReset] = React.useState(false)

    return (
      <StorybookPage
        title="FilterPopover"
        description="Popover with section list for filter UI. Use FilterPopoverSection for each filter group (title + content + optional right-aligned actions). Position via inline style (relative parent) or anchor prop (fixed positioning)."
      >
        <StorybookSection
          title="Static positioning"
          description="No anchor — caller controls positioning via parent container. Section content is free-form (Switch, DropdownSelect, etc)."
        >
          <StorybookGrid columns="repeat(auto-fit, minmax(var(--ig-popup-md), 1fr))">
            <StorybookCard title="Two sections" subtitle="Source + Date filters">
              <FilterPopover>
                <FilterPopoverSection title="Source">
                  <Switch
                    checked={localOnly}
                    onChange={(e) => setLocalOnly(e.target.checked)}
                    label="Local only"
                  />
                </FilterPopoverSection>
                <FilterPopoverSection title="Date">
                  <DropdownSelect
                    value={datePreset}
                    options={dateOptions}
                    onChange={(v) => setDatePreset(v)}
                  />
                </FilterPopoverSection>
              </FilterPopover>
            </StorybookCard>

            <StorybookCard title="With actions" subtitle="section header right-aligned button">
              <FilterPopover width={300}>
                <FilterPopoverSection
                  title="Classes"
                  actions={
                    <button
                      type="button"
                      onClick={() => setFilterClassReset((v) => !v)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--ig-color-accent)',
                        fontSize: 11,
                        cursor: 'pointer',
                        padding: 0,
                      }}
                    >
                      {filterClassReset ? 'Cleared' : 'Reset'}
                    </button>
                  }
                >
                  <div style={{ fontSize: 12, color: 'var(--ig-color-text-muted)' }}>
                    {filterClassReset ? 'No filter applied.' : '3 classes selected'}
                  </div>
                </FilterPopoverSection>
                <FilterPopoverSection title="Labeled">
                  <div style={{ fontSize: 12, color: 'var(--ig-color-text-muted)' }}>
                    All / Labeled / Unlabeled toggle would go here.
                  </div>
                </FilterPopoverSection>
              </FilterPopover>
            </StorybookCard>
          </StorybookGrid>
        </StorybookSection>

        <StorybookSection
          title="Anchored (fixed positioning)"
          description="Pass anchor={{ top, left }} → fixed position with viewport-bounded max-height. Trigger button calls getBoundingClientRect() to compute the anchor."
        >
          <StorybookGrid columns="1fr">
            <StorybookCard title="anchor prop" subtitle="button-triggered with rect-based positioning">
              <AnchoredDemo />
            </StorybookCard>
          </StorybookGrid>
        </StorybookSection>
      </StorybookPage>
    )
  },
}

function AnchoredDemo() {
  const wrapperRef = React.useRef<HTMLDivElement>(null)
  const [anchor, setAnchor] = React.useState<{ top: number; left: number } | null>(null)
  return (
    <div
      ref={wrapperRef}
      style={{
        position: 'relative',
        transform: 'translateZ(0)',
        minHeight: 260,
        padding: 16,
        border: '1px dashed var(--ig-color-border-subtle)',
        borderRadius: 12,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      <button
        type="button"
        onClick={(event) => {
          if (anchor) {
            setAnchor(null)
            return
          }
          const btnRect = event.currentTarget.getBoundingClientRect()
          const wrapRect = wrapperRef.current?.getBoundingClientRect()
          if (!wrapRect) return
          setAnchor({ top: btnRect.bottom - wrapRect.top + 4, left: btnRect.left - wrapRect.left })
        }}
        style={{
          alignSelf: 'flex-start',
          padding: 'var(--ig-spacing-8) var(--ig-spacing-12)',
          fontSize: 13,
          borderRadius: 6,
          border: '1px solid var(--ig-color-border-subtle)',
          background: 'var(--ig-color-surface-raised)',
          color: 'var(--ig-color-text-primary)',
          cursor: 'pointer',
        }}
      >
        {anchor ? 'Close popover' : 'Open anchored popover'}
      </button>
      {anchor ? (
        <FilterPopover anchor={anchor} width={260} style={{ position: 'absolute' }}>
          <FilterPopoverSection title="Source">
            <Switch checked onChange={() => undefined} label="Local only" />
          </FilterPopoverSection>
          <FilterPopoverSection title="Date">
            <div style={{ fontSize: 12, color: 'var(--ig-color-text-muted)' }}>Last 7 days</div>
          </FilterPopoverSection>
        </FilterPopover>
      ) : null}
    </div>
  )
}
