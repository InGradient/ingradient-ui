import type { ReactNode } from 'react'
import { DayPicker, type DateRange } from 'react-day-picker'
import styled from 'styled-components'
import { calendarDayStates, calendarNavigation, Inline, Stack, Text } from '../../primitives'
import { Button } from './button'
import { MenuPopover } from '../overlays/popovers'
import { SmallText } from '../feedback/status'

const Popover = styled(MenuPopover)`
  position: absolute;
  top: calc(100% + var(--ig-spacing-8));
  right: 0;
  z-index: var(--ig-z-overlay);
  width: min(var(--ig-popup-lg), calc(100vw - var(--ig-control-height-mid-plus)));
  padding: var(--ig-spacing-16);
  border-radius: var(--ig-radius-2xl);
`

const PRESET_BTN_STYLE = {
  padding: 'var(--ig-spacing-8) var(--ig-spacing-8)',
  fontSize: 'var(--ig-text-caption)',
  fontWeight: 'var(--ig-font-weight-semibold)',
}

const Calendar = styled.div`
  ${calendarNavigation}
  padding: var(--ig-spacing-12);
  border-radius: var(--ig-radius-xl);
  background: linear-gradient(180deg, var(--ig-color-surface-calendar-top) 0%, var(--ig-color-surface-calendar-bottom) 100%);
  border: var(--ig-border-1px) solid var(--ig-color-white-06);
  .rdp-root {
    --rdp-accent-color: var(--ig-color-accent);
    --rdp-accent-background-color: var(--ig-color-focus-bg-soft);
    margin: 0;
    color: var(--ig-color-text-primary);
  }
  .rdp-months { justify-content: center; }
  .rdp-month { width: 100%; }
  .rdp-caption_label {
    font-size: var(--ig-text-body);
    font-weight: var(--ig-font-weight-bold);
    color: var(--ig-color-text-primary);
  }
  .rdp-day { padding: 0; width: var(--ig-control-height-sm); height: var(--ig-control-height-sm); border-radius: var(--ig-radius-sm); font-size: var(--ig-text-body-sm); color: var(--ig-color-text-secondary); }
  .rdp-day_button { width: var(--ig-control-height-sm); height: var(--ig-control-height-sm); border-radius: var(--ig-radius-sm); }

  ${calendarDayStates}
`

const HEADER_STYLE = { marginBottom: 'var(--ig-spacing-12)' }
const PRESET_ROW_STYLE = { marginBottom: 'var(--ig-spacing-12)' }
const SUMMARY_STYLE = { marginTop: 'var(--ig-spacing-12)' }
const FOOTER_STYLE = { marginTop: 'var(--ig-spacing-12)' }

export type DateRangePickerValue = Date | DateRange | undefined

export interface DateRangePickerPreset {
  id: string
  label: string
  resolve: () => DateRangePickerValue
}

export interface DateRangePickerProps {
  /** 'single' = 단일 날짜 선택, 'range' = 범위 선택 (시작/끝 두 클릭). */
  mode: 'single' | 'range'
  value: DateRangePickerValue
  onChange: (next: DateRangePickerValue) => void
  /** Preset 버튼 (Today / Last 7 days / This month 등). 없으면 미렌더. */
  presets?: DateRangePickerPreset[]
  /** Apply 버튼 onClick. 없으면 Apply 버튼 미렌더. */
  onApply?: () => void
  /** Reset 버튼 onClick. 없으면 Reset 버튼 미렌더. */
  onReset?: () => void
  /** Popover 헤더 제목. */
  title?: ReactNode
  /** Popover 헤더 부제. */
  subtitle?: ReactNode
  /** Calendar 아래 현재 선택 요약 (예: "Apr 1 — Apr 7"). */
  summaryLabel?: ReactNode
  /** Footer 안내 (예: "Saved per user"). */
  footerHint?: ReactNode
  className?: string
}

/**
 * Date / Date-range picker with preset buttons + Apply / Reset footer.
 * MenuPopover surface 안에 calendar + presets + summary + footer 를 배치.
 * Calendar 는 `react-day-picker` 의 DayPicker (단일/범위 모드).
 *
 * Caller 가 외부에서 conditional render 로 visibility 제어 (popover 가 항상 보이는
 * 위치에 absolute 로 배치되므로). 단일 input 형태가 필요하면 DatePickerField 사용.
 */
export function DateRangePicker({
  mode,
  value,
  onChange,
  presets,
  onApply,
  onReset,
  title,
  subtitle,
  summaryLabel,
  footerHint,
  className,
}: DateRangePickerProps) {
  return (
    <Popover className={className} role="dialog" aria-label={typeof title === 'string' ? title : undefined}>
      {(title || subtitle) ? (
        <Stack gap="var(--ig-spacing-2)" style={HEADER_STYLE}>
          {title ? <Text size="var(--ig-text-body-sm)" weight="bold">{title}</Text> : null}
          {subtitle ? <Text size="var(--ig-text-caption)" tone="soft">{subtitle}</Text> : null}
        </Stack>
      ) : null}
      {presets && presets.length > 0 ? (
        <Inline gap="var(--ig-spacing-4)" wrap="wrap" style={PRESET_ROW_STYLE}>
          {presets.map((p) => (
            <Button
              key={p.id}
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => onChange(p.resolve())}
              style={PRESET_BTN_STYLE}
            >
              {p.label}
            </Button>
          ))}
        </Inline>
      ) : null}
      <Calendar>
        {mode === 'range' ? (
          <DayPicker
            mode="range"
            selected={value as DateRange | undefined}
            onSelect={(next) => onChange(next)}
            numberOfMonths={1}
            navLayout="around"
            showOutsideDays
          />
        ) : (
          <DayPicker
            mode="single"
            selected={value as Date | undefined}
            onSelect={(next) => onChange(next)}
            numberOfMonths={1}
            navLayout="around"
            showOutsideDays
          />
        )}
      </Calendar>
      {summaryLabel ? <Text size="var(--ig-text-caption)" tone="soft" style={SUMMARY_STYLE}>{summaryLabel}</Text> : null}
      {(footerHint || onApply || onReset) ? (
        <Inline justify="space-between" gap="var(--ig-spacing-4)" style={FOOTER_STYLE}>
          {footerHint ? <SmallText>{footerHint}</SmallText> : <span />}
          <Inline gap="var(--ig-spacing-4)">
            {onReset ? (
              <Button type="button" variant="secondary" size="sm" onClick={onReset} style={PRESET_BTN_STYLE}>
                Reset
              </Button>
            ) : null}
            {onApply ? (
              <Button variant="solid" size="sm" type="button" onClick={onApply}>
                Apply
              </Button>
            ) : null}
          </Inline>
        </Inline>
      ) : null}
    </Popover>
  )
}
