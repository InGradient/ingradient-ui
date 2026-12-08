import React, { useId, useRef } from 'react'
import styled from 'styled-components'
import { useDialogFocus } from './use-dialog-focus'
import { B3 } from '../../primitives'
import { Button } from '../inputs/button'
import { DialogCloseButton } from './dialog-close-button'
import { ModalActions, ModalBackdrop, ModalCard, ModalHeader, ModalTitle } from './modal-primitives'
import type { ButtonVariant } from '../shared/button-types'

// The card's 1px border sits outside these boxes; the outermost top and bottom padding give it back
// so the dialog's rendered height stays on the 4px grid (DESIGN "Borders stay inside the grid").
const DialogHeader = styled(ModalHeader)`
  padding-top: calc(var(--ig-space-9) - var(--ig-border-1px));
`

const DialogContent = styled.div`
  padding: var(--ig-space-9) var(--ig-space-10) calc(var(--ig-space-10) - var(--ig-border-1px));
  display: flex;
  flex-direction: column;
  gap: var(--ig-space-7);
  flex: 1;
  min-height: 0;
  overflow-y: auto;
`

const DIALOG_DESCRIPTION_STYLE = { margin: 0 }

export function DialogShell({
  title,
  description,
  children,
  actions,
  onClose,
  width = 'min(var(--ig-popup-3xl-mid), 100%)',
  height,
}: {
  title: React.ReactNode
  description?: React.ReactNode
  children?: React.ReactNode
  actions?: React.ReactNode
  onClose?: () => void
  width?: string | number
  height?: string | number
}) {
  const titleId = useId()
  const cardRef = useRef<HTMLDivElement>(null)

  // 열릴 때 포커스 이동·닫힐 때 복원, Escape 닫기, Tab 가두기.
  useDialogFocus(cardRef, onClose)
  return (
    <ModalBackdrop onClick={() => onClose?.()}>
      <ModalCard
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
        style={{ width, ...(height ? { height } : {}) }}
      >
        <DialogHeader>
          <ModalTitle id={titleId}>{title}</ModalTitle>
          {onClose ? <DialogCloseButton onClick={() => onClose()} /> : null}
        </DialogHeader>
        <DialogContent>
          {description ? <B3 as="p" tone="muted" style={DIALOG_DESCRIPTION_STYLE}>{description}</B3> : null}
          {children}
          {actions ? <ModalActions>{actions}</ModalActions> : null}
        </DialogContent>
      </ModalCard>
    </ModalBackdrop>
  )
}

export function ConfirmDialog({
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
  confirmVariant = 'solid',
  danger = false,
}: {
  title: React.ReactNode
  description: React.ReactNode
  confirmLabel?: React.ReactNode
  cancelLabel?: React.ReactNode
  onConfirm: () => void
  onCancel: () => void
  confirmVariant?: ButtonVariant
  danger?: boolean
}) {
  return (
    <DialogShell
      title={title}
      description={description}
      onClose={onCancel}
      width="min(var(--ig-popup-2xl-wide), 100%)"
      actions={
        <>
          <Button type="button" variant="secondary" onClick={onCancel}>{cancelLabel}</Button>
          <Button type="button" variant={confirmVariant} tone={danger ? 'danger' : 'default'} onClick={onConfirm}>{confirmLabel}</Button>
        </>
      }
    />
  )
}
