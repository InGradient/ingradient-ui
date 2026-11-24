import { expect, test } from '@playwright/test'
// Single source for the current Edge screen inventory (also used by the route/a11y probes).
import { edgeRoutes } from '../probes/edge-routes.mjs'

type StoryTarget = {
  name: string
  id: string
  readyText: string
  readyRole?: 'dialog' | 'heading'
  fullPage?: boolean
  /** Wait for network idle, web fonts and decoded images before capturing (image-heavy full-app screens). */
  settle?: boolean
}

const stories: StoryTarget[] = [
  // Foundation and sandbox review surfaces
  {
    name: 'foundations-token-overview',
    id: 'foundations-token-overview--overview',
    readyText: 'Token system',
    readyRole: 'heading',
    fullPage: true,
  },
  {
    name: 'sandboxes-theme-lab',
    id: 'sandboxes-theme-lab--overview',
    readyText: 'Theme Lab',
    fullPage: true,
  },

  // Platform pages (Phase 9)
  { name: 'pages-platform-0-0-1-auth-login', id: 'pages-platform-0-0-1-auth-login-workspace--overview', readyText: 'Sign in', fullPage: true },
  { name: 'pages-platform-0-0-1-auth-signup', id: 'pages-platform-0-0-1-auth-signup-workspace--overview', readyText: 'Sign up', fullPage: true },
  { name: 'pages-platform-0-0-1-dataset-catalog', id: 'pages-platform-0-0-1-dataset-catalog-workspace--overview', readyText: 'Catalog', fullPage: true, settle: true },
  { name: 'pages-platform-0-0-1-class-management', id: 'pages-platform-0-0-1-class-management-workspace--overview', readyText: 'Classes', fullPage: true },
  { name: 'pages-platform-0-0-1-settings-modal', id: 'pages-platform-0-0-1-settings-modal-general--preferences', readyText: 'Settings', readyRole: 'dialog', fullPage: true },
  { name: 'pages-platform-0-0-1-create-project', id: 'pages-platform-0-0-1-create-project-workspace--overview', readyText: 'Create Project', fullPage: true },
  { name: 'pages-platform-0-0-1-dashboard', id: 'pages-platform-0-0-1-dashboard-workspace--overview', readyText: 'Dashboard', fullPage: true },

  // Edge pages (Phase 6)
  { name: 'pages-edge-0-0-1-login', id: 'pages-edge-0-0-1-login--online', readyText: 'INGRADIENT Edge', readyRole: 'heading', fullPage: true },
  { name: 'pages-edge-0-0-1-license', id: 'pages-edge-0-0-1-license--key-empty', readyText: 'INGRADIENT Edge', readyRole: 'heading', fullPage: true },
  { name: 'pages-edge-0-0-1-datasetselect', id: 'pages-edge-0-0-1-datasetselect--with-groups', readyText: 'Datasets', readyRole: 'heading', fullPage: true },

  // Edge 0.0.5 — current product screens (Login 4, DatasetSelect 6, Workspace 9).
  ...edgeRoutes.map(({ id, readyText }) => ({
    name: id.replace(/--/, '-'),
    id,
    readyText,
    fullPage: true,
    settle: true,
  })),

  // Edge 0.0.6 — the current story set. One screen per area; states and workflows stay in story tests.
  ...([
  ['capture-workspace--overview', 'Capture'],
  ['capture-workspace--setup', 'Setup'],
  ['capture-review-and-labeling--review', 'Capture'],
  ['capture-review-and-labeling--labeling', 'Capture'],
  ['images-workspace--overview', 'Images'],
  ['statics-workspace--overview', 'Statics'],
  ['dataset-select-workspace--overview', '26.09.02 New Raw Material'],
  ['dataset-select-workspace--online', '26.09.02 New Raw Material'],
  ['login-workspace--overview', 'Continue'],
  ['login-workspace--online-form', 'Email'],
  ['license-workspace--overview', 'INGRADIENT Edge'],
  ['settings-tabs--general', 'System Settings'],
  ['settings-tabs--connection', 'System Settings'],
  ['settings-tabs--plc', 'System Settings'],
  ] as const).map(([route, readyText]) => ({
    name: `pages-edge-0-0-6-${route.replace(/--/, '-')}`,
    id: `pages-edge-0-0-6-${route}`,
    readyText,
    fullPage: true,
    settle: true,
  })),

  // Medical pages (Phase 6)
  { name: 'pages-medical-0-0-1-auth', id: 'pages-medical-0-0-1-auth--login', readyText: 'medilabel', fullPage: true },
  { name: 'pages-medical-0-0-1-projectpicker', id: 'pages-medical-0-0-1-projectpicker--default', readyText: 'Cases', fullPage: true },
  { name: 'pages-medical-0-0-1-classworkspace', id: 'pages-medical-0-0-1-classworkspace--default', readyText: 'Label classes', fullPage: true },

]

async function openStory(page: import('@playwright/test').Page, story: StoryTarget) {
  await page.goto(`/iframe.html?id=${story.id}&viewMode=story`)
  const ready = story.readyRole
    ? page.getByRole(story.readyRole, { name: story.readyText })
    : page.getByText(story.readyText, { exact: false }).first()
  await ready.waitFor({ state: 'visible' })
  await expect(page.getByText("Couldn't find story matching", { exact: false })).toHaveCount(0)
  if (story.settle) {
    await page.waitForLoadState('networkidle')
    await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all([...document.images].map((img) => (img.complete ? null : img.decode().catch(() => null))))
    })
    await page.mouse.move(0, 0)
  }
  await page.addStyleTag({
    content: `
      *,
      *::before,
      *::after {
        transition: none !important;
        animation: none !important;
        caret-color: transparent !important;
      }
    `,
  })
}

for (const story of stories) {
  test(`visual snapshot: ${story.name}`, async ({ page }) => {
    await openStory(page, story)
    await expect(page).toHaveScreenshot(`${story.name}.png`, {
      animations: 'disabled',
      caret: 'hide',
      fullPage: story.fullPage ?? false,
    })
  })
}
