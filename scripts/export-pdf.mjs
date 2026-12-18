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
  await page.locator('#top .profile img').evaluate(img => img.decode())
  await page.evaluate(() => document.fonts.ready)
  await page.pdf({ path: 'dist/resume.pdf', preferCSSPageSize: true, printBackground: true })
} finally {
  await browser?.close()
  server.httpServer.close()
}
