import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { chromium } from 'playwright'
import { companies } from '../content/work.ts'
import { site } from '../content/site.ts'
import { samples, resumes } from '../content/darren-ai.ts'

const origin = 'https://darrenwhyte.com'
const browser = await chromium.launch(
  process.env.PLAYWRIGHT_CHANNEL ? { channel: process.env.PLAYWRIGHT_CHANNEL } : {},
)
try {
  for (const width of [1440, 390]) {
    const page = await browser.newPage({
      viewport: { width, height: width === 390 ? 844 : 960 },
      reducedMotion: 'reduce',
      isMobile: width === 390,
      hasTouch: width === 390,
      serviceWorkers: 'block',
    })
    const errors = []
    page.setDefaultTimeout(4500)
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text())
    })
    await page.route('**/*', async (route) => {
      const url = new URL(route.request().url())
      assert.equal(url.origin, origin)
      assert.equal(route.request().method(), 'GET')
      const path = '.output/public' + url.pathname
      const file = existsSync(path + '/index.html') ? path + '/index.html' : path
      if (!existsSync(file)) throw new Error('Missing asset: ' + file)
      await route.fulfill({ path: file })
    })
    const home = readFileSync('.output/public/index.html', 'utf8')
    assert.ok(home.includes(site.headline) && home.includes(site.intro + site.experience))
    await page.goto(origin)
    await page.waitForFunction(() => document.querySelector('.cta.on'))
    assert.equal(await page.locator('h1').count(), 1)
    assert.equal(await page.locator('.wtile').count(), 8)
    assert.equal(await page.evaluate(() => document.body.scrollWidth), width)
    const byName = (name, role = 'button') => page.getByRole(role, { name, exact: true })
    await byName('Dark mode').click()
    await page.waitForSelector('html.dark')
    await page.reload()
    await page.waitForSelector('html.dark')
    async function audit() {
      await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' })
      const issues = await page.evaluate(async () =>
        (await window.axe.run()).violations.map((v) => [v.id, v.nodes[0].target]),
      )
      assert.deepEqual(issues, [])
    }
    if (width === 1440) await audit()
    await byName('Light mode').click()
    await byName('Work', 'link').click()
    await byName('Frontend').click()
    await page.waitForFunction(() => document.querySelectorAll('.wtile').length === 4)
    await byName('All work').click()
    await page.waitForFunction(() => document.querySelectorAll('.wtile').length === 8)
    await byName('Show Document review').click()
    assert.equal(await byName('Show Document review').getAttribute('aria-pressed'), 'true')
    for (const c of companies) {
      const tile = byName(c.tiles[0].name + ' Case study')
      await tile.click()
      await page.locator('.wdet').getByText(c.outcome, { exact: true }).waitFor()
      if (c.id === 'sema4') {
        await byName('Code', 'tab').click()
        await byName('Run').click()
        await byName('Run again').waitFor()
        await byName('Board', 'tab').click()
      }
      const note = page.locator('.note').first()
      await note.click()
      assert.equal(await note.getAttribute('aria-pressed'), 'true')
      await byName('Tidy up').click()
      assert.equal(await note.getAttribute('aria-pressed'), 'false')
      await byName('Close case study').click()
      assert.ok(await tile.evaluate((el) => el === document.activeElement))
    }
    await byName('See how I fit your role', 'link').click()
    await page.waitForFunction(() => document.activeElement?.id === 'role')
    for (const [i, label] of Object.keys(samples).entries()) {
      await byName(label).click()
      await page.locator('#role').press('Enter')
      const pdf = await byName('Get my résumé', 'link').getAttribute('href')
      assert.ok(pdf.endsWith(Object.values(resumes)[i] + '.pdf') && existsSync('public' + pdf))
      if (i === 2) await page.getByText(site.handoff).waitFor()
      await byName('Start over').click()
    }
    await byName('Contact', 'link').click()
    await page.waitForFunction(() => document.activeElement?.name === 'name')
    await page.getByLabel('Name', { exact: true }).fill('Example')
    await page.getByLabel('Work email').fill('example@example.com')
    await page.getByLabel('Message', { exact: true }).fill('Test message')
    await byName('Send to Darren').click()
    await page.getByText(/Email delivery is not configured/).waitFor()
    for (const c of companies) {
      await page.goto(origin + '/work/' + c.id)
      assert.equal(await page.locator('h1').innerText(), c.outcome)
      if (width === 1440) await audit()
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), origin + '/work/' + c.id)
      assert.equal(await page.evaluate(() => document.body.scrollWidth), width)
    }
    assert.deepEqual(errors, [])
    console.log(width + 'px checks passed')
    await page.close()
  }
} finally {
  await browser.close()
}
