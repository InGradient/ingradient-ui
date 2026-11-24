// ── Core domain types (subset from edge capture.types) ────────────────────────

export const PATTERN_LABELS = ['x_orig', 'x_shift', 'y_orig', 'y_shift', 'solid'] as const
export const FOCUS_PEAKING_PATTERN = 'focus_peaking' as const

export type PatternLabel = (typeof PATTERN_LABELS)[number]
export type PreviewPatternLabel = PatternLabel | typeof FOCUS_PEAKING_PATTERN

export type SetupState =
  | 'idle' | 'preview_pattern' | 'running_sequence' | 'saving' | 'uploading' | 'done' | 'error'

export interface DeflectometryMetrics {
  has_camera: boolean
  fps: number | null
  exposure: number | null
  gain: number | null
  brightness: number | null
  contrast: number | null
  focus_score: number | null
  overexposed_pct: number | null
  underexposed_pct: number | null
  focus_overlay_data_url?: string | null
  focus_peaking_overlay_data_url?: string | null
  histogram_data_url?: string | null
  message?: string
}

export interface DeflectometryMonitor {
  id: string
  label: string
  mode?: string
}

export interface CameraParams {
  exposure: number
  exposureAuto: boolean
  /** Solid frame exposure as % of the fringe exposure (100 = same). Real app 2026-11. */
  solidExposurePct?: number
  gain: number
  frameRateEnabled: boolean
  frameRate: number
  gamma: number
  blackLevel: number
  sharpness: number
  pixelFormat: string
  roiEnabled: boolean
  roiX: number
  roiY: number
  roiWidth: number
  roiHeight: number
  triggerEnabled: boolean
  triggerSource: string
}

export interface SetupConfigState {
  fringePeriod: number
  gamma: number
  minBrightness: number
  maxBrightness: number
  settleDelayMs: number
  monitorTarget: string
  /** null = 프로젝트 기본값을 따른다. */
  phaseSteps: number | null
  /** 높낮이 방향은 기기 배치에 따라 뒤집힌다 — 현장에서 보정한다. */
  topoInvert: boolean
}

export interface DeflectometryConfigState {
  schema_version: string
  phase_shift_count: number
  capture_directions: 'x_only' | 'y_only' | 'both'
  include_solid: boolean
  include_black: boolean
  fringe_period_default: number
  exposure_per_pattern: 'same' | 'auto_hdr'
  sequence_retry_policy: number
  min_fringe_contrast: number
  max_saturation_pct: number
}
