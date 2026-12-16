import sharp from 'sharp'
import { chromium } from 'playwright'
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs'
import { site } from '../content/site.ts'
import { companies } from '../content/work.ts'
import { stories, resumes } from '../content/darren-ai.ts'

for (const dir of ['og', 'resume', 'fonts']) mkdirSync('public/' + dir, { recursive: true })
for (const style of ['normal', 'italic']) {
  const name = 'geist-latin-wght-' + style + '.woff2'
  copyFileSync('node_modules/@fontsource-variable/geist/files/' + name, 'public/fonts/' + name)
}
for (const size of [140, 280, 420]) {
  await sharp('public/images/portrait-ink.png')
    .resize(size)
    .webp({ quality: 84, alphaQuality: 65 })
    .toFile('public/images/portrait-' + size + '.webp')
}
function data(path, type) {
  return 'data:' + type + ';base64,' + readFileSync('public/' + path).toString('base64')
}
function escape(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}
const fonts = `
@font-face{font-family:Geist;src:url(${data('fonts/geist-latin-wght-normal.woff2', 'font/woff2')});font-weight:100 900}
@font-face{font-family:Geist;src:url(${data('fonts/geist-latin-wght-italic.woff2', 'font/woff2')});font-style:italic;font-weight:100 900}
@font-face{font-family:Paper;src:url(${data('fonts/PaperMono-Regular.woff2', 'font/woff2')})}
*{box-sizing:border-box;margin:0}
body{font-family:Geist,sans-serif;color:#111}
h1,h2{font-weight:500;line-height:1.05;letter-spacing:-.04em}
small{font:14px Paper;color:#555}
a,em{color:#2b4bff}
a{text-decoration:none}
`
const browser = await chromium.launch(
  process.env.PLAYWRIGHT_CHANNEL ? { channel: process.env.PLAYWRIGHT_CHANNEL } : {},
)
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  async function render(css, html) {
    await page.setContent(
      '<!doctype html><html lang="en"><meta charset="UTF-8"><title>Darren Whyte</title><style>' +
        fonts +
        css +
        '</style><body>' +
        html +
        '</body></html>',
    )
    await page.evaluate(() => document.fonts.ready)
  }
  const portrait = data('images/portrait-ink.png', 'image/png')
  for (const c of [null, ...companies]) {
    await render(
      `body{padding:70px 86px;border-left:1px solid #eee;margin-left:44px}
    img{display:block;background:#fafaf8;border:1px solid #eeedea;border-radius:24px;width:154px;padding:10px 8px 2px;margin:28px 0}
    h1{max-width:1020px;font-size:76px}
    header{font-size:25px;font-weight:500;letter-spacing:-.02em}
    small{display:block;margin-top:6px;font-size:18px}`,
      `<header>${c ? escape(c.co) : escape(site.name)}</header><small>${c ? 'Darren Whyte · ' + c.years : site.meta}</small><img src="${portrait}"><h1>${c ? escape(c.outcome) : site.headline.replace('love', '<em>love</em>')}</h1>`,
    )
    if (await page.evaluate(() => document.querySelector('h1').getBoundingClientRect().bottom > 610))
      throw new Error('OG overflow')
    await page.screenshot({ path: 'public/og/' + (c?.id ?? 'home') + '.png' })
  }
  await render(
    'body{width:180px;height:180px;display:grid;place-items:center;font-weight:600;letter-spacing:-.07em;font-size:82px;padding-right:6px}',
    'DW',
  )
  await page.screenshot({
    path: 'public/apple-touch-icon.png',
    clip: { x: 0, y: 0, width: 180, height: 180 },
  })
  for (const [key, story] of Object.entries(stories)) {
    await render(
      `@page{size:letter;margin:0}body{padding:54px 62px;color:#191919;font-size:14px;line-height:1.45}
   h1{font-size:45px;margin-bottom:9px}header{display:flex;align-items:center;justify-content:space-between}
   nav{text-align:right;line-height:1.65}small{font-size:12px}
   .summary{font-size:17px;line-height:1.45;margin:28px 0 14px;letter-spacing:-.012em}
   .tech{color:#2b4bff;font-size:13px;margin-bottom:26px}
   article{border-top:1px solid #dededb;padding:17px 0}
   h2{font-size:21px;letter-spacing:-.025em;margin-bottom:8px}
   article small{float:right;margin-top:3px}
   article p+p{margin-top:5px;color:#555}
   `,
      `<header><div><h1>Darren J Whyte</h1><small>Product engineer · Fort Lauderdale, FL</small></div>
   <nav><a href="https://darrenwhyte.com/">darrenwhyte.com</a><br><a href="${site.linkedin}">LinkedIn ↗</a> · <a href="${site.github}">GitHub ↗</a></nav></header>
   <p class="summary">${escape(key === 'H' ? site.intro : story.lead)}</p><p class="tech">${story.technologies.join(' · ')}</p>
   ${companies.map((c) => `<article><small>${c.years}</small><h2>${escape(c.co)}</h2><p>${escape(c.did)}</p><p>${escape(c.changed)}</p></article>`).join('')}`,
    )
    if (await page.evaluate(() => document.body.getBoundingClientRect().height > 1056))
      throw new Error('Resume overflow: ' + key)
    await page.pdf({
      path: 'public/resume/Darren-Whyte-Resume-' + resumes[key] + '.pdf',
      preferCSSPageSize: true,
      printBackground: true,
      tagged: true,
    })
  }
} finally {
  await browser.close()
}
writeFileSync(
  'public/llms.txt',
  `# Darren J Whyte

> ${site.meta}

${site.intro + site.experience}

## Case studies

${companies.map((c) => '- [' + c.co + '](https://darrenwhyte.com/work/' + c.id + '): ' + c.outcome).join('\n')}

## Currently building

- [Evie](https://hievie.app/): ${site.evie[0]}

## Contact

- [Contact Darren](https://darrenwhyte.com/#contact)
- [LinkedIn](${site.linkedin})
`,
)
