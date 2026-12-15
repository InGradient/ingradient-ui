import type { Meta, StoryObj } from '@storybook/react-vite'
import { Trash2 } from 'lucide-react'
import { MenuItem } from './menu-item'

const meta = {
  title: 'Components/Overlays/MenuItem',
  component: MenuItem,
  parameters: { layout: 'centered' },
  decorators: [
    (Story) => (
      <div
        style={{
          width: 240,
          padding: 'var(--ig-space-2)',
          background: 'var(--ig-color-surface-raised)',
          border: '1px solid var(--ig-color-border-strong)',
          borderRadius: 'var(--ig-radius-md)',
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof MenuItem>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { children: 'Rename' },
}

// aria-selected belongs to role="option" inside a listbox (axe aria-allowed-attr).
export const Active: Story = {
  args: { active: true, children: 'Selected option', role: 'option', 'aria-selected': true },
  decorators: [(Story) => <div role="listbox" aria-label="Options"><Story /></div>],
}

export const Danger: Story = {
  args: {
    tone: 'danger',
    iconLeading: <Trash2 size={14} />,
    children: 'Delete',
  },
}

export const SizeMd: Story = {
  args: { size: 'md', children: 'Open in new tab' },
}

export const Disabled: Story = {
  args: { disabled: true, children: 'Unavailable' },
}
