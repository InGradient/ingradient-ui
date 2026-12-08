import type { SyncState as SharedSyncState } from '@ingradient/ui/components'

// The chip is shared with Edge and lives in @ingradient/ui (docs/design-system CMP-01).
export { SyncStatusChip } from '@ingradient/ui/components'
export type { SyncStatusChipProps, SyncStatusChipVariant } from '@ingradient/ui/components'

/** Catalog sync states. Edge additionally uses `pending_review`. */
export type SyncState = Exclude<SharedSyncState, 'pending_review'>
