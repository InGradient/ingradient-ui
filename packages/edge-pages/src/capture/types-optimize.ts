// ── Fringe contrast card (real app: FringeContrastCard) ─────────────────────

export interface FringeContrastCardLabels {
  title: string
  /** Shown when the tuning stripes are not on screen. */
  hint: string
  none: string
  best: (value: string) => string
  resetBest: string
  target: (pct: number, target: number) => string
  noTarget: string
}

export interface FringeContrastCardViewProps {
  /** Contrast inside the part (amplitude ÷ brightness) and the training target, if the stripe has one. */
  contrast: { value: number; target: number | null } | null
  /** Best value seen while adjusting; caller tracks and resets it. */
  best: number | null
  /** The tuning stripes are on screen; otherwise the card only shows the hint. */
  isStripe: boolean
  labels: FringeContrastCardLabels
  onResetBest: () => void
}

// ── Capture optimize (real app: CaptureOptimizeSection) ─────────────────────

export interface OptimizeTimes { capture_s: number; save_s: number; judge_s: number; total_s: number }
export interface OptimizeRow {
  exposure_ms: number
  avg: number
  brightness_max: number
  snr: number
  contrast: number | null
  sat_pct: number | null
  brightness_A: number | null
  fails: string[]
  ok: boolean
  manual: OptimizeTimes
  auto: OptimizeTimes
}
export interface OptimizeResult {
  rows: OptimizeRow[]
  best: OptimizeRow | null
  warnings: string[]
  manual_frames: number
  auto_frames: number
  thresholds: { snr_min: number }
  current: { exposure_ms: number | null; avg: number; brightness_max: number }
}
export type CaptureOptimizePhase = 'idle' | 'confirm' | 'running' | 'result' | 'error'

export interface CaptureOptimizeLabels {
  title: string
  desc: string
  needSave: string
  needCamera: string
  confirmBody: string
  doNotTouch: string
  start: string
  stop: string
  cancel: string
  close: string
  runningTitle: string
  resultTitle: string
  notOk: string
  current: string
  next: string
  exposure: string
  avg: string
  brightnessMax: string
  timeTitle: string
  tCapture: string
  tSave: string
  tJudge: string
  tTotal: string
  manual: (n: number) => string
  auto: (n: number) => string
  snr: string
  sat: string
  brightnessA: string
  verdict: string
  pass: string
  fail: Record<string, string>
  warn: Record<string, string>
  note: (snrMin: number) => string
  apply: string
  applyHint: string
  errorTitle: string
}

export interface CaptureOptimizeViewProps {
  phase: CaptureOptimizePhase
  isConnected: boolean
  isSetupBusy: boolean
  /** Unsaved setup edits: the search runs on saved settings, so it is blocked until Save. */
  setupDirty: boolean
  /** Running: 0–100 and the current stage sentence (e.g. "Testing exposure 80 ms (pattern max 200) · 12/45"). */
  progress?: { percent: number; stage: string }
  result?: OptimizeResult | null
  /** Error phase: the reason sentence and an optional raw detail. */
  error?: { message: string; detail?: string }
  labels: CaptureOptimizeLabels
  onOpen: () => void
  onCancel: () => void
  onStart: () => void
  onStop: () => void
  onApply: () => void
}
