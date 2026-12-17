import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { chromium } from 'playwright'
import { companies } from '../content/work.ts'
import { site } from '../content/site.ts'
import { samples } from '../content/darren-ai.ts'
import { resume } from '../content/site.ts'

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
    const pdf = readFileSync('.output/public' + resume.href)
    assert.ok(pdf.subarray(0, 5).equals(Buffer.from('%PDF-')) && pdf.length > 10000)
    const home = readFileSync('.output/public/index.html', 'utf8')
    assert.ok(home.includes(site.headline) && home.includes(site.intro + site.experience))
    await page.goto(origin)
    await page.waitForFunction(() => document.querySelector('.cta.on'))
    assert.equal(await page.locator('h1').count(), 1)
    assert.equal(await page.locator('.wg').count(), 4)
    assert.equal(await page.evaluate(() => document.body.scrollWidth), width)
    const byName = (name, role = 'button') => page.getByRole(role, { name, exact: true })
    const dockOpacity = () => page.locator('.dock').evaluate((el) => Number(getComputedStyle(el).opacity))
    // On a phone the dock stays out of the hero until the visitor scrolls, then it stays.
    async function reveal() {
      if (width !== 390) return
      assert.equal(await dockOpacity(), 0)
      await page.mouse.wheel(0, 240)
      await page.locator('.dock.dock-in').waitFor()
      await page.evaluate(() => scrollTo(0, 0))
      assert.equal(await dockOpacity(), 1)
    }
    await reveal()
    // The dock's compact toggle replaces the inline switch on narrow screens.
    const theme = (mode) =>
      byName(width === 390 ? 'Switch to ' + mode.toLowerCase() + ' mode' : mode + ' mode')
    await theme('Dark').click()
    await page.waitForSelector('html.dark')
    await page.reload()
    await page.waitForSelector('html.dark')
    await reveal()
    async function audit() {
      await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' })
      const issues = await page.evaluate(async () =>
        (await window.axe.run()).violations.map((v) => [v.id, v.nodes[0].target]),
      )
      assert.deepEqual(issues, [])
    }
    if (width === 1440) await audit()
    await theme('Light').click()
    await byName('Work', 'link').click()
    await byName('Frontend').click()
    assert.equal(await page.locator('.wg:visible').count(), 2)
    await byName('All work').click()
    assert.equal(await page.locator('.wg:visible').count(), 4)
    const states = ['.di.p-split', '.pucard', '.gr.ph-done', '.ed.tab2']
    for (const [index, company] of companies.entries()) {
      const demo = page.locator('#demo-' + company.id)
      await demo.getByRole('button', { name: 'Replay' }).click()
      await demo.locator(states[index]).first().waitFor()
    }
    const receipt = page.locator('#demo-sema4')
    await receipt.getByRole('button', { name: /Edit tax, currently 1.34/ }).click()
    await receipt.locator('.drin').fill('1.35')
    await receipt.locator('.drin').press('Enter')
    await receipt.getByRole('button', { name: 'Send to evals' }).click()
    await receipt.getByRole('button', { name: /Saved as eval labels/ }).waitFor()
    const creator = page.locator('#demo-partnrup')
    if (width === 390) await creator.getByRole('button', { name: 'Views', exact: true }).click()
    await creator.getByRole('button', { name: 'Contracts pending' }).click()
    assert.equal(await creator.locator('.pucard').count(), 0)
    const platform = page.locator('#demo-edulence')
    await platform.getByRole('button', { name: /Agent sites/ }).click()
    await platform.locator('.ed.tab1').waitFor()

    await byName('See how I fit your role', 'link').click()
    await page.waitForFunction(() => document.activeElement?.id === 'role')
    for (const [i, label] of Object.keys(samples).entries()) {
      await byName(label).click()
      await page.locator('#role').press('Enter')
      const report = page.getByRole('dialog', { name: 'Darren AI fit report' })
      await report.getByText('Fit summary').waitFor()
      assert.equal(await report.locator('.frrow').count(), i === 2 ? 2 : 4)
      if (i === 2) {
        await report.getByText(/Parts of this role go beyond/).waitFor()
        assert.equal(await report.getByRole('link', { name: 'Get my résumé' }).count(), 0)
      } else {
        const link = report.getByRole('link', { name: 'Get my résumé' })
        assert.equal(await link.getAttribute('href'), resume.href)
        assert.equal(await link.getAttribute('download'), resume.name)
      }
      if (i === 0) {
        await report.getByRole('button', { name: 'Contact Darren' }).click()
        const drawer = page.locator('.frdrawer')
        await drawer.waitFor()
        assert.ok(await drawer.getByRole('checkbox').isChecked())
        assert.match(await drawer.getByLabel('Message').inputValue(), /your fit report caught my eye/)
        await page.keyboard.press('Escape')
        await drawer.waitFor({ state: 'detached' })
        await page.keyboard.press('Escape')
        await byName('Open report').click()
        await byName('Edit role').click()
        assert.equal(await page.locator('#role').inputValue(), samples[label])
        await page.locator('#role').press('Enter')
        await report.locator('.frcard').first().click()
        assert.equal(await page.evaluate(() => document.activeElement?.id), 'demo-sema4')
      }
      const reset = i === 0 ? page.locator('.frbar') : report
      await reset.getByRole('button', { name: 'Start over', exact: true }).click()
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
