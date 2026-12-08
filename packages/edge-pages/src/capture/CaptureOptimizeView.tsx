import ReactDOM from 'react-dom'
import styled from 'styled-components'
import { Button, DialogShell, iconSizeNumbers } from '@ingradient/ui'
import { AlertTriangleIcon, ProgressBar } from '@ingradient/ui/components'
import { FieldHint } from '@ingradient/ui/patterns'
import { Stack, Text } from '@ingradient/ui/primitives'
import type { CaptureOptimizeViewProps } from './types'
import { OptimizeCompareTable, OptimizeRowsTable, OptimizeTimeTable } from './capture-optimize-tables'

const Warn = styled.div`
  display: flex;
  align-items: flex-start;
  gap: var(--ig-spacing-8);
  padding: calc(var(--ig-spacing-8) - var(--ig-border-1px)) calc(var(--ig-spacing-12) - var(--ig-border-1px));
  border: var(--ig-border-1px) solid var(--ig-color-alert-warning-border, var(--ig-color-warning));
  border-radius: var(--ig-radius-sm);
  background: var(--ig-color-alert-warning-bg, transparent);
  color: var(--ig-color-text-primary);
  font-size: var(--ig-text-body-sm);
  line-height: var(--ig-text-body-sm-leading);
  & > svg { flex-shrink: 0; margin-top: var(--ig-spacing-2); color: var(--ig-color-warning); }
`

const Scroll = styled.div`
  max-height: var(--ig-layout-size-preview-height);
  overflow: auto;
`

/**
 * "Find the best capture settings": a button under Camera Tuning and its dialogs
 * (confirm → running with progress and Stop only → result to apply, or error). The caller owns the run.
 */
export function CaptureOptimizeView(props: CaptureOptimizeViewProps): JSX.Element {
  const { phase, isConnected, isSetupBusy, setupDirty, progress, result, error, labels: l, onOpen, onCancel, onStart, onStop, onApply } = props
  const hint = !isConnected ? l.needCamera : setupDirty ? l.needSave : l.desc
  const doNotTouch = <Warn role="alert"><AlertTriangleIcon size={iconSizeNumbers.md} />{l.doNotTouch}</Warn>
  const best = result?.best ?? null

  const dialog = (() => {
    if (phase === 'confirm') {
      return (
        <DialogShell title={l.title} onClose={onCancel} width="min(var(--ig-popup-xl), 100%)"
          actions={<><Button variant="secondary" onClick={onCancel}>{l.cancel}</Button><Button variant="solid" onClick={onStart}>{l.start}</Button></>}>
          <Stack gap="var(--ig-spacing-12)"><Text as="p" size="var(--ig-text-body-sm)">{l.confirmBody}</Text>{doNotTouch}</Stack>
        </DialogShell>
      )
    }
    if (phase === 'running') {
      // No close button and no Escape: only Stop ends the run.
      return (
        <DialogShell title={l.runningTitle} width="min(var(--ig-popup-xl), 100%)"
          actions={<Button variant="secondary" tone="danger" onClick={onStop}>{l.stop}</Button>}>
          <Stack gap="var(--ig-spacing-12)">
            {doNotTouch}
            <ProgressBar value={progress?.percent ?? 0} ariaLabel={l.runningTitle} />
            <Text as="div" size="var(--ig-text-body-sm)" tone="muted" tabularNums>{progress ? `${progress.percent}% · ${progress.stage}` : ''}</Text>
          </Stack>
        </DialogShell>
      )
    }
    if (phase === 'result' && result) {
      return (
        <DialogShell title={l.resultTitle} onClose={onCancel} width="min(var(--ig-layout-size-form), 100%)"
          actions={<><Button variant="secondary" onClick={onCancel}>{l.cancel}</Button><Button variant="solid" onClick={onApply} disabled={!best}>{l.apply}</Button></>}>
          <Stack gap="var(--ig-spacing-12)">
            {best && !best.ok && <Warn role="alert"><AlertTriangleIcon size={iconSizeNumbers.md} />{l.notOk}</Warn>}
            {result.warnings.map((w) => <Warn key={w} role="alert"><AlertTriangleIcon size={iconSizeNumbers.md} />{l.warn[w] ?? w}</Warn>)}
            {best && <OptimizeCompareTable l={l} result={result} best={best} />}
            {best && <OptimizeTimeTable l={l} result={result} best={best} />}
            <Scroll>
              <OptimizeRowsTable l={l} result={result} best={best} />
            </Scroll>
            <FieldHint>{l.note(result.thresholds.snr_min)}</FieldHint>
            <FieldHint>{l.applyHint}</FieldHint>
          </Stack>
        </DialogShell>
      )
    }
    if (phase === 'error' && error) {
      return (
        <DialogShell title={l.errorTitle} description={error.message} onClose={onCancel} width="min(var(--ig-popup-xl), 100%)"
          actions={<Button variant="secondary" onClick={onCancel}>{l.close}</Button>}>
          {error.detail ? <Text as="p" size="var(--ig-text-caption)" tone="soft">{error.detail}</Text> : null}
        </DialogShell>
      )
    }
    return null
  })()

  return (
    <Stack gap="var(--ig-spacing-4)">
      <Button variant="secondary" size="sm" type="button" onClick={onOpen}
        disabled={!isConnected || isSetupBusy || setupDirty || phase !== 'idle'}>
        {l.title}
      </Button>
      <FieldHint>{hint}</FieldHint>
      {dialog && typeof document !== 'undefined' ? ReactDOM.createPortal(dialog, document.body) : dialog}
    </Stack>
  )
}
