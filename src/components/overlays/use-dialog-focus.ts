import { useEffect, type RefObject } from 'react'

const FOCUSABLE = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Dialog keyboard contract shared by every modal surface (docs/design-system CMP-04, A11Y-06):
 * focus moves into the dialog on open and returns to the opener on close, Escape closes,
 * and Tab stays inside the dialog. The dialog element needs `tabIndex={-1}`.
 */
export function useDialogFocus(ref: RefObject<HTMLElement | null>, onClose?: () => void) {
  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null
    ref.current?.focus()
    return () => prevFocus?.focus?.()
  }, [ref])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && onClose) {
        e.stopPropagation()
        onClose()
        return
      }
      if (e.key !== 'Tab') return
      const root = ref.current
      if (!root) return
      const items = Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null)
      if (items.length === 0) {
        e.preventDefault()
        root.focus()
        return
      }
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [ref, onClose])
}
