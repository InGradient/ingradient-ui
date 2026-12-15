import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import axe from 'axe-core'
import { LabeledSwatchRow } from './labeled-swatch-row'

describe('LabeledSwatchRow', () => {
  it('is a list item whose action is a pressed-state button', async () => {
    const onClick = vi.fn()
    const { container } = render(
      <ul>
        <LabeledSwatchRow id="c-1" label="Crack" color="#ef4444" count={3} selected onClick={onClick} />
      </ul>,
    )
    const button = screen.getByRole('button', { name: /Crack/ })
    expect(button).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('listitem')).toContainElement(button)
    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledWith('c-1')
    expect(await axe.run(container)).toMatchObject({ violations: [] })
  })
})
