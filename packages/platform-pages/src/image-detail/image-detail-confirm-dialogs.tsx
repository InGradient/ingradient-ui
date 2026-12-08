import type { ReactNode } from 'react'
import { Alert, Button, DialogShell } from '@ingradient/ui/components'

const CONFIRM_WIDTH = 'min(var(--ig-popup-2xl-narrow), 100%)'

/** `image` is the opened image only; `group` is every image in its group. */
export type ImageDetailDeleteScope = 'image' | 'group'

export interface ImageDetailArchiveCommentConfirm {
  open: boolean
  saving?: boolean
  onCancel: () => void
  onConfirm: () => void
}

export interface ImageDetailDeleteImageConfirm {
  open: boolean
  /** The image belongs to a group: the dialog offers "This image" and "Entire group". */
  grouped?: boolean
  deleting?: boolean
  error?: string | null
  onCancel: () => void
  onConfirm: (scope: ImageDetailDeleteScope) => void
}

export interface ImageDetailConfirmDialogsProps {
  archiveComment?: ImageDetailArchiveCommentConfirm
  deleteImage?: ImageDetailDeleteImageConfirm
}

/**
 * Shared DialogShell (docs/design-system CMP-04): labelled title, Escape closes, focus moves in on open and
 * returns on close, Tab stays inside. `onDismiss` is omitted while work is running, so Escape, the
 * backdrop and the close button cannot cancel it.
 */
function ConfirmDialog({ title, text, error, onDismiss, children }: {
  title: string
  text: string
  error?: string | null
  onDismiss?: () => void
  children: ReactNode
}) {
  return (
    <DialogShell title={title} description={text} onClose={onDismiss} width={CONFIRM_WIDTH} actions={children}>
      {error ? <Alert $tone="danger" role="alert">{error}</Alert> : null}
    </DialogShell>
  )
}

/** The two questions the image detail asks over its main area. The app owns the open state and the work. */
export function ImageDetailConfirmDialogs({ archiveComment, deleteImage }: ImageDetailConfirmDialogsProps) {
  return (
    <>
      {archiveComment?.open ? (
        <ConfirmDialog
          title="Archive comment?"
          text="This will remove the selected comment from this image thread."
          onDismiss={archiveComment.saving ? undefined : archiveComment.onCancel}
        >
          <Button type="button" variant="secondary" onClick={archiveComment.onCancel} disabled={archiveComment.saving}>Cancel</Button>
          <Button type="button" tone="danger" onClick={archiveComment.onConfirm} disabled={archiveComment.saving}>
            {archiveComment.saving ? 'Archiving…' : 'Archive'}
          </Button>
        </ConfirmDialog>
      ) : null}
      {deleteImage?.open ? (
        <ConfirmDialog
          title={deleteImage.grouped ? 'Delete from group?' : 'Delete image?'}
          text={deleteImage.grouped
            ? 'Choose whether to delete only the currently opened image or every image in this group.'
            : 'This will permanently remove the current image from the dataset.'}
          error={deleteImage.error}
          onDismiss={deleteImage.deleting ? undefined : deleteImage.onCancel}
        >
          <Button type="button" variant="secondary" onClick={deleteImage.onCancel} disabled={deleteImage.deleting}>Cancel</Button>
          {deleteImage.grouped ? (
            <Button type="button" variant="secondary" tone="danger" onClick={() => deleteImage.onConfirm('image')} disabled={deleteImage.deleting}>
              {deleteImage.deleting ? 'Deleting…' : 'This image'}
            </Button>
          ) : null}
          <Button
            type="button"
            tone="danger"
            onClick={() => deleteImage.onConfirm(deleteImage.grouped ? 'group' : 'image')}
            disabled={deleteImage.deleting}
          >
            {deleteImage.deleting ? 'Deleting…' : deleteImage.grouped ? 'Entire group' : 'Delete'}
          </Button>
        </ConfirmDialog>
      ) : null}
    </>
  )
}
