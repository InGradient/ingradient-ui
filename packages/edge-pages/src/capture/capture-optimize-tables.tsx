import type { ReactNode } from 'react'
import { Table, type TableColumn } from '@ingradient/ui/components'
import type { CaptureOptimizeLabels, OptimizeResult, OptimizeRow, OptimizeTimes } from './types'

// Result tables of "Find the best capture settings", on the shared Table (docs/design-system CMP-01).

const sec = (v: number) => `${v.toFixed(1)}s`
const same = (a: OptimizeRow, b: OptimizeRow | null) =>
  !!b && a.exposure_ms === b.exposure_ms && a.avg === b.avg && a.brightness_max === b.brightness_max

interface CompareRow { key: string; label: string; current: ReactNode; next: ReactNode }

/** Current settings vs the recommended ones. */
export function OptimizeCompareTable({ l, result, best }: { l: CaptureOptimizeLabels; result: OptimizeResult; best: OptimizeRow }) {
  const rows: CompareRow[] = [
    { key: 'exposure', label: l.exposure, current: `${result.current.exposure_ms ?? '-'} ms`, next: `${best.exposure_ms} ms` },
    { key: 'avg', label: l.avg, current: result.current.avg, next: best.avg },
    { key: 'max', label: l.brightnessMax, current: result.current.brightness_max, next: best.brightness_max },
  ]
  const columns: TableColumn<CompareRow>[] = [
    { key: 'label', header: '', headerAriaLabel: l.setting ?? 'Setting', render: (r) => r.label },
    { key: 'current', header: l.current, numeric: true, render: (r) => r.current },
    { key: 'next', header: l.next, numeric: true, render: (r) => <strong>{r.next}</strong> },
  ]
  return <Table density="compact" ariaLabel={`${l.current} / ${l.next}`} columns={columns} rows={rows} getRowKey={(r) => r.key} />
}

interface TimeRow { key: string; label: string; t: OptimizeTimes }

/** Capture time per mode for the recommended settings. */
export function OptimizeTimeTable({ l, result, best }: { l: CaptureOptimizeLabels; result: OptimizeResult; best: OptimizeRow }) {
  const rows: TimeRow[] = [
    { key: 'manual', label: l.manual(result.manual_frames), t: best.manual },
    { key: 'auto', label: l.auto(result.auto_frames), t: best.auto },
  ]
  const columns: TableColumn<TimeRow>[] = [
    { key: 'label', header: l.timeTitle, render: (r) => r.label },
    { key: 'capture', header: l.tCapture, numeric: true, render: (r) => sec(r.t.capture_s) },
    { key: 'save', header: l.tSave, numeric: true, render: (r) => sec(r.t.save_s) },
    { key: 'judge', header: l.tJudge, numeric: true, render: (r) => sec(r.t.judge_s) },
    { key: 'total', header: l.tTotal, numeric: true, render: (r) => <strong>{sec(r.t.total_s)}</strong> },
  ]
  return <Table density="compact" ariaLabel={l.timeTitle} columns={columns} rows={rows} getRowKey={(r) => r.key} />
}

/** Every tested exposure; the recommended row is highlighted, rejected rows are muted. */
export function OptimizeRowsTable({ l, result, best }: { l: CaptureOptimizeLabels; result: OptimizeResult; best: OptimizeRow | null }) {
  const columns: TableColumn<OptimizeRow>[] = [
    { key: 'exposure', header: l.exposure, render: (r) => `${r.exposure_ms} ms` },
    { key: 'avg', header: l.avg, numeric: true, render: (r) => r.avg },
    { key: 'max', header: l.brightnessMax, numeric: true, render: (r) => r.brightness_max },
    { key: 'snr', header: l.snr, numeric: true, render: (r) => r.snr.toFixed(1) },
    { key: 'sat', header: l.sat, numeric: true, render: (r) => (r.sat_pct == null ? '-' : `${r.sat_pct.toFixed(2)}%`) },
    { key: 'a', header: l.brightnessA, numeric: true, render: (r) => (r.brightness_A == null ? '-' : Math.round(r.brightness_A)) },
    { key: 'verdict', header: l.verdict, render: (r) => (r.ok ? l.pass : r.fails.map((f) => l.fail[f] ?? f).join(', ')) },
    { key: 'auto', header: l.auto(result.auto_frames), numeric: true, render: (r) => sec(r.auto.total_s) },
  ]
  return (
    <Table
      density="compact"
      ariaLabel={l.resultTitle}
      columns={columns}
      rows={result.rows}
      getRowKey={(r) => `${r.exposure_ms}-${r.avg}-${r.brightness_max}`}
      getRowTone={(r) => (same(r, best) ? 'highlight' : r.ok ? 'default' : 'muted')}
    />
  )
}
