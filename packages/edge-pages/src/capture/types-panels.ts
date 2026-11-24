import type { ReactNode } from 'react'
import type { ColormapName, DerivedKind } from './colormap-helpers'

// ── Sequence Pattern Panel ────────────────────────────────────────────────────

export interface PatternImage {
  imageId: string
  patternLabel: string | null
  sequenceStep: number | null
  width: number | null
  height: number | null
}

export type SequenceViewMode = 'originals' | 'derived'

export interface SequencePatternPanelLabels {
  originals: string
  derived: string
  noOriginals: string
  noDerived: string
  patternHint: Record<string, string>
}

export interface SequencePatternPanelViewProps {
  images: PatternImage[]
  activeImageId: string | null
  viewMode: SequenceViewMode
  enabledFeatures: Record<string, boolean>
  labels: SequencePatternPanelLabels
  tuningControls?: ReactNode
  onSelectImage: (imageId: string) => void
  onSetViewMode: (mode: SequenceViewMode) => void
}

// ── Deflectometry Tuning Controls ─────────────────────────────────────────────


export interface DeflectometryTuningControlsLabels {
  title: string
  reset: string
  analyze: string
  analyzing: string
  saveDefault: string
  saveDefaultSaving: string
  modulationThreshold: string
  modulationOverlay: string
  colormapSection: string
  confidence: string
  computing: string
  validRatio: string
  warnLowConfidence: string
}

export interface TuningQualityMetrics {
  validRatio: number | null
  confidenceStatus: 'good' | 'fair' | 'poor' | null
  warnings: string[]
}

export interface DeflectometryTuningControlsViewProps {
  disabled: boolean
  expanded: boolean
  activeDerivedKind: DerivedKind | null

  modulationThreshold: number
  modulationOverlayEnabled: boolean
  colormaps: Record<DerivedKind, ColormapName>

  isRecomputing: boolean
  isAutoTuning: boolean
  isSavingDefault: boolean
  metrics: TuningQualityMetrics | null

  labels: DeflectometryTuningControlsLabels

  onToggleExpanded: () => void
  onModulationThresholdChange: (value: number) => void
  onModulationOverlayChange: (value: boolean) => void
  onColormapChange: (kind: DerivedKind, name: ColormapName) => void
  onRecompute: () => void
  onSaveDefault: () => void
  onReset: () => void
}
