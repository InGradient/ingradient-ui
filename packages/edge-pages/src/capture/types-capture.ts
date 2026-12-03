import type { DeflectometryMetrics, PreviewPatternLabel } from './types-domain'
import type { FringeContrastCardViewProps } from './types-optimize'

// ── Capture View ──────────────────────────────────────────────────────────────

export interface CaptureLabels {
  ready: string
  controls: string
  grid: string
  capture: string
  liveStream: string
  noPattern: string
  // states
  cameraReconnecting: string
  reconnectStream: string
  waitingFrames: string
  loadingStream: string
  connecting: string
  noCamera: string
  exitFullscreen: string
  enterFullscreen: string
  savingPreviousCapture: string
  // metrics
  brightness: string
  contrast: string
  focus: string
  overPct: string
  underPct: string
  // capturing text helper outputs (already translated)
  captureStepText: string
}

export interface CaptureViewProps {
  isConnected: boolean
  isConnecting: boolean
  isCapturing: boolean
  isSetupMode: boolean
  isSetupBusy: boolean
  isSavingSequence: boolean

  liveFrameSrc: string | null
  previewSrc: string | null
  frozenFrameSrc: string | null
  hasReceivedSnapshot: boolean
  snapshotError: string | null

  progressText: string
  captureStep: number | null
  captureTotalSteps: number | null

  setupMetrics: DeflectometryMetrics | null
  /** Wide fringe-contrast card under the setup metric cards (real app 2026-11). */
  fringeContrast?: FringeContrastCardViewProps
  previewPatternLabel: PreviewPatternLabel | null
  setupPatternLabel: PreviewPatternLabel | null
  captureDisabledReason: string | null
  captureStatusHint: string | null

  showGrid: boolean
  showControls: boolean

  labels: CaptureLabels

  onCapture: () => void
  onReconnect?: () => void
  onToggleGrid: () => void
  onToggleControls: () => void
}

// ── Capture Review Fullscreen ─────────────────────────────────────────────────

export interface CaptureReviewFullscreenLabels {
  exitFullscreen: string
  enterFullscreen: string
  skip: string
  save: string
}

export interface CaptureReviewFullscreenProps {
  src: string
  showSkip: boolean
  labels: CaptureReviewFullscreenLabels
  onSkip: () => void
  onSave: () => void
}
