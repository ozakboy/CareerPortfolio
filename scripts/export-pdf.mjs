import { existsSync } from 'node:fs'
import { preview } from 'vite'
import { chromium } from 'playwright-core'

const server = await preview({ base: '/CareerPortfolio/', preview: { host: '127.0.0.1', open: false } })
let browser
try {
  const executablePath = process.env.CHROME_PATH || (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined)
  browser = await chromium.launch(executablePath ? { executablePath } : { channel: 'chrome' })
  const page = await browser.newPage({ locale: 'zh-TW', reducedMotion: 'reduce' })
  // Use local fonts so the build works without Google Fonts.
  await page.route('https://**/*', route => route.abort())
  await page.emulateMedia({ media: 'print' })
  await page.goto(server.resolvedUrls.local[0])
  await page.locator('#contact').waitFor()
  await page.locator('main img').evaluateAll(images => Promise.all(images.map(img => img.decode())))
  await page.evaluate(() => document.fonts.ready)
  await page.pdf({
    path: 'dist/resume.pdf',
    preferCSSPageSize: true,
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate: `<div style="width:100%;margin:0 12mm;color:#2144dd;font:10px sans-serif;display:flex;justify-content:space-between">
      <span>ozakboy / Career Portfolio</span>
      <div><span class="pageNumber"></span> / <span class="totalPages"></span></div>
    </div>`,
  })
} finally {
  await browser?.close()
  server.httpServer.close()
}
