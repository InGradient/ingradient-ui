import styled from 'styled-components'
import { forwardRef, type Ref } from 'react'
import { Inline, Stack, Text } from '@ingradient/ui/primitives'
import { Button } from '@ingradient/ui/components'
import { Card } from '@ingradient/ui/components'
import { CopyButton } from '@ingradient/ui/components'
import { DropdownSelect } from '@ingradient/ui/components'
import { TextField } from '@ingradient/ui/components'
import { Textarea } from '@ingradient/ui/components'

const TokenBoxBox = styled(Stack)`
  background: var(--ig-color-surface-raised);
  border: var(--ig-border-1px) solid var(--ig-color-accent);
  border-radius: var(--ig-radius-xxs);
  padding: calc(var(--ig-spacing-12) - var(--ig-border-1px));
`

const Flex1Box = styled(TextField)`
  flex: 1;
`
const Width160Box = styled(TextField)`
  width: var(--ig-layout-size-field-sm);
`
const Width200Box = styled(TextField)`
  width: var(--ig-layout-size-field-md);
`


export interface IssuedToken {
  token: string
  validUntil: string
  deviceUid: string
}

export interface DeviceOption {
  id: string
  deviceUid: string
  name?: string | null
}

export interface DevicesFormsProps {
  isAdmin?: boolean
  offlineEnabled?: boolean

  showRegister?: boolean
  registerUid: string
  onChangeRegisterUid: (value: string) => void
  registerName: string
  onChangeRegisterName: (value: string) => void
  registering?: boolean
  registerError?: string | null
  uidInputRef?: Ref<HTMLInputElement>
  onRegister: () => void
  onCancelRegister?: () => void

  showIssue?: boolean
  activeDevices: DeviceOption[]
  issueDeviceId: string
  onChangeIssueDeviceId: (value: string) => void
  issueValidDays: string
  onChangeIssueValidDays: (value: string) => void
  issuing?: boolean
  onIssue: () => void
  onCancelIssue?: () => void

  issuedToken?: IssuedToken | null
}

export const DevicesForms = forwardRef<HTMLDivElement, DevicesFormsProps>(function DevicesForms({
  isAdmin, offlineEnabled,
  showRegister, registerUid, onChangeRegisterUid, registerName, onChangeRegisterName,
  registering, registerError, uidInputRef, onRegister, onCancelRegister,
  showIssue, activeDevices, issueDeviceId, onChangeIssueDeviceId,
  issueValidDays, onChangeIssueValidDays, issuing, onIssue, onCancelIssue,
  issuedToken,
}, ref) {
  if (!isAdmin) {
    return issuedToken ? (
      <div ref={ref}>
        <TokenBoxBox gap="var(--ig-spacing-8)">
          <Text size="var(--ig-text-caption)" weight="medium" tone="muted">
            Offline License Token — device: {issuedToken.deviceUid} · valid until {new Date(issuedToken.validUntil).toLocaleString()}
          </Text>
          <Textarea aria-label="Issued offline license token" variant="monospace" minHeight={72} readOnly value={issuedToken.token} />
          <Inline gap="var(--ig-spacing-8)" wrap="wrap">
            <CopyButton value={issuedToken.token} size="sm">Copy</CopyButton>
            <Text size="var(--ig-text-caption)" tone="muted">Paste this token into the Edge app's license field.</Text>
          </Inline>
        </TokenBoxBox>
      </div>
    ) : null
  }

  const deviceOptions = activeDevices.length === 0
    ? [{ value: '', label: 'No active devices' }]
    : activeDevices.map((d) => ({ value: d.id, label: d.name ? `${d.name} (${d.deviceUid})` : d.deviceUid }))

  return (
    <div ref={ref}>
      {showRegister ? (
        <Card elevation="raised" flat radius="var(--ig-radius-xxs)" padding="var(--ig-spacing-12)">
          <Stack gap="var(--ig-spacing-8)">
          <Text size="var(--ig-text-caption)" weight="medium" tone="muted">Register a new device by entering the Device UID shown in the Edge app.</Text>
          <Inline gap="var(--ig-spacing-8)" wrap="wrap">
            <Flex1Box
              ref={uidInputRef}
              placeholder="Device UID"
              value={registerUid}
              onChange={(e) => onChangeRegisterUid(e.target.value)}
              title="Device UID"
              aria-label="Device UID"
            />
            <Width160Box
              placeholder="Name (optional)"
              value={registerName}
              onChange={(e) => onChangeRegisterName(e.target.value)}
              title="Device name"
              aria-label="Device name (optional)"
            />
            <Button type="button" onClick={onRegister} disabled={!!registering || !registerUid.trim()}>
              {registering ? 'Registering…' : 'Register'}
            </Button>
            <Button type="button" variant="secondary" onClick={onCancelRegister}>Cancel</Button>
          </Inline>
          {registerError ? <Text size="var(--ig-text-caption)" tone="danger">{registerError}</Text> : null}
          </Stack>
        </Card>
      ) : null}

      {showIssue && offlineEnabled ? (
        <Card elevation="raised" flat radius="var(--ig-radius-xxs)" padding="var(--ig-spacing-12)">
          <Stack gap="var(--ig-spacing-8)">
          <Text size="var(--ig-text-caption)" weight="medium" tone="muted">Select a registered device to issue an offline license token.</Text>
          <Inline gap="var(--ig-spacing-8)" wrap="wrap">
            <DropdownSelect
              aria-label="Device to issue a token for"
              value={issueDeviceId}
              options={deviceOptions}
              onChange={onChangeIssueDeviceId}
            />
            <Width200Box
              type="number"
              min={1}
              max={365}
              placeholder="Valid days (default server setting)"
              value={issueValidDays}
              onChange={(e) => onChangeIssueValidDays(e.target.value)}
              title="Offline token valid days (1-365)"
              aria-label="Offline token valid days (1-365)"
            />
            <Button type="button" onClick={onIssue} disabled={!!issuing || !issueDeviceId || activeDevices.length === 0}>
              {issuing ? 'Issuing…' : 'Issue'}
            </Button>
            <Button type="button" variant="secondary" onClick={onCancelIssue}>Cancel</Button>
          </Inline>
          </Stack>
        </Card>
      ) : null}

      {issuedToken ? (
        <TokenBoxBox gap="var(--ig-spacing-8)">
          <Text size="var(--ig-text-caption)" weight="medium" tone="muted">
            Offline License Token — device: {issuedToken.deviceUid} · valid until {new Date(issuedToken.validUntil).toLocaleString()}
          </Text>
          <Textarea aria-label="Issued offline license token" variant="monospace" minHeight={72} readOnly value={issuedToken.token} />
          <Inline gap="var(--ig-spacing-8)" wrap="wrap">
            <CopyButton value={issuedToken.token} size="sm">Copy</CopyButton>
            <Text size="var(--ig-text-caption)" tone="muted">Paste this token into the Edge app's license field.</Text>
          </Inline>
        </TokenBoxBox>
      ) : null}
    </div>
  )
})
