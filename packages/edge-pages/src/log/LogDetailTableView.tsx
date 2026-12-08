import styled from 'styled-components'
import { InfoRow, InfoRowLabel, InfoRowValue } from '@ingradient/ui/components'
import type { LogDetailTableViewProps } from './types'

// Key/value detail of a log entry: the shared InfoRow list (same as Platform image metadata),
// not a data table — there are no column headers (docs/design-system CMP-01).
const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--ig-spacing-4);
  font-family: var(--ig-font-mono);
`

function renderValue(v: unknown): string {
  if (v == null) return '—'
  if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') return String(v)
  try { return JSON.stringify(v) } catch { return String(v) }
}

/** Raw text 를 line 단위 parse — "key: value" 또는 그대로 표시. */
function parseTextToRows(text: string): { key: string; value: string }[] {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean)
  return lines.map((line) => {
    const idx = line.indexOf(':')
    if (idx > 0 && idx < 40) {
      return { key: line.slice(0, idx).trim(), value: line.slice(idx + 1).trim() }
    }
    return { key: '', value: line }
  })
}

export function LogDetailTableView(props: LogDetailTableViewProps): JSX.Element | null {
  const { text, details } = props
  if (text != null) {
    const rows = parseTextToRows(text)
    if (rows.length === 0) return null
    return (
      <List>
        {rows.map((row, i) => (
          <InfoRow key={i}>
            {row.key ? <InfoRowLabel>{row.key}</InfoRowLabel> : null}
            <InfoRowValue>{row.value}</InfoRowValue>
          </InfoRow>
        ))}
      </List>
    )
  }
  if (!details) return null
  const entries = Object.entries(details)
  return (
    <List>
      {entries.map(([k, v]) => (
        <InfoRow key={k}>
          <InfoRowLabel>{k}</InfoRowLabel>
          <InfoRowValue>{renderValue(v)}</InfoRowValue>
        </InfoRow>
      ))}
    </List>
  )
}
