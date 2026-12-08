import { StateChip, type StateChipStyle } from './state-chip'

/**
 * Sync state of a media item between a local device and the cloud.
 * Shared by Platform (Catalog cards, table, detail) and Edge (Images cards).
 * `pending_review` is Edge-only today: captured locally and waiting for review before upload.
 */
export type SyncState = 'synced' | 'uploading' | 'upload_failed' | 'local_only' | 'pending_review'
export type SyncStatusChipVariant = 'soft' | 'opaque'

const SOFT_STATE_STYLES: Record<SyncState, StateChipStyle & { label: string }> = {
  synced: { bg: 'var(--ig-color-badge-success)', color: 'var(--ig-color-success)', label: 'Synced' },
  uploading: { bg: 'var(--ig-color-badge-warning)', color: 'var(--ig-color-warning)', label: 'Uploading' },
  upload_failed: { bg: 'var(--ig-color-badge-danger)', color: 'var(--ig-color-danger)', label: 'Failed' },
  local_only: { bg: 'var(--ig-color-badge-neutral)', color: 'var(--ig-color-text-muted)', label: 'Local' },
  pending_review: { bg: 'var(--ig-color-badge-neutral)', color: 'var(--ig-color-text-muted)', label: 'Review' },
}

const OPAQUE_STATE_STYLES: Record<SyncState, StateChipStyle & { label: string }> = {
  synced: { bg: 'var(--ig-color-sync-chip-synced-bg)', color: 'var(--ig-color-sync-chip-on-text)', label: 'Synced' },
  uploading: { bg: 'var(--ig-color-sync-chip-uploading-bg)', color: 'var(--ig-color-sync-chip-on-text)', label: 'Uploading' },
  upload_failed: { bg: 'var(--ig-color-sync-chip-failed-bg)', color: 'var(--ig-color-sync-chip-on-text)', label: 'Failed' },
  local_only: { bg: 'var(--ig-color-sync-chip-local-bg)', color: 'var(--ig-color-sync-chip-on-text)', label: 'Local' },
  pending_review: { bg: 'var(--ig-color-sync-chip-local-bg)', color: 'var(--ig-color-sync-chip-on-text)', label: 'Review' },
}

export interface SyncStatusChipProps {
  state: SyncState
  /** Replaces the default label (e.g. a localized label, or "Converting" for a pending conversion). */
  label?: string
  variant?: SyncStatusChipVariant
  showDot?: boolean
  collapseUntilHover?: boolean
  /** Native tooltip with detail, such as the upload error. */
  title?: string
  className?: string
}

export function SyncStatusChip({
  state, label, variant = 'soft', showDot = true, collapseUntilHover = false, title, className,
}: SyncStatusChipProps) {
  const styles = variant === 'opaque' ? OPAQUE_STATE_STYLES : SOFT_STATE_STYLES
  const statusLabel = label ?? styles[state].label
  return (
    <StateChip
      state={state}
      label={statusLabel}
      stateStyles={styles}
      showDot={showDot}
      collapseUntilHover={collapseUntilHover}
      title={title}
      className={className}
      aria-label={`Sync state: ${statusLabel}`}
    />
  )
}
