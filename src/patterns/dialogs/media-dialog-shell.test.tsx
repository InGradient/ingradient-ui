import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { useState } from 'react'
import { MediaDialogShell } from './media-dialog-shell'

function Harness({ onClose }: { onClose: () => void }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>Open image</button>
      {open ? (
        <MediaDialogShell
          ariaLabel="wafer-001.jpg"
          onClose={() => { onClose(); setOpen(false) }}
          main={<button type="button">Draw</button>}
          topRight={<button type="button">Close</button>}
        />
      ) : null}
    </>
  )
}

describe('MediaDialogShell keyboard contract (same as DialogShell)', () => {
  it('moves focus into the dialog, closes on Escape, and returns focus to the opener', () => {
    const onClose = vi.fn()
    render(<Harness onClose={onClose} />)
    const opener = screen.getByRole('button', { name: 'Open image' })
    opener.focus()
    fireEvent.click(opener)
    const dialog = screen.getByRole('dialog', { name: 'wafer-001.jpg' })
    expect(dialog).toHaveFocus()
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(onClose).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(opener).toHaveFocus()
  })

  it('keeps Tab inside the dialog', () => {
    render(<Harness onClose={() => {}} />)
    fireEvent.click(screen.getByRole('button', { name: 'Open image' }))
    const close = screen.getByRole('button', { name: 'Close' })
    const draw = screen.getByRole('button', { name: 'Draw' })
    // jsdom has no layout (offsetParent is null), so the trap falls back to focusing the dialog itself.
    draw.focus()
    fireEvent.keyDown(window, { key: 'Tab' })
    expect(screen.getByRole('dialog')).toContainElement(document.activeElement as HTMLElement)
    expect(close).toBeInTheDocument()
  })
})
