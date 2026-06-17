import { chromium, devices } from 'playwright'
import { mkdir } from 'node:fs/promises'

const out = './screenshots'
await mkdir(out, { recursive: true })

const browser = await chromium.launch()

// Desktop screenshots
const desktop = await browser.newContext({ viewport: { width: 1536, height: 1024 } })
const dPage = await desktop.newPage()

await dPage.goto('http://localhost:5180/dashboard', { waitUntil: 'networkidle' })
await dPage.waitForTimeout(800)
await dPage.screenshot({ path: `${out}/web-supervisor.png`, fullPage: true })

await dPage.goto('http://localhost:5180/emergency', { waitUntil: 'networkidle' })
await dPage.waitForTimeout(800)
await dPage.screenshot({ path: `${out}/web-emergency.png`, fullPage: true })

await dPage.goto('http://localhost:5180/', { waitUntil: 'networkidle' })
await dPage.waitForTimeout(400)
await dPage.screenshot({ path: `${out}/login.png`, fullPage: true })

await desktop.close()

// Mobile screenshots (iPhone 14 Pro)
const mobile = await browser.newContext({ ...devices['iPhone 14 Pro'] })
const mPage = await mobile.newPage()

await mPage.goto('http://localhost:5180/m', { waitUntil: 'networkidle' })
await mPage.waitForTimeout(800)
await mPage.screenshot({ path: `${out}/mobile-supervisor.png`, fullPage: true })

await mPage.goto('http://localhost:5180/m/emergency', { waitUntil: 'networkidle' })
await mPage.waitForTimeout(800)
await mPage.screenshot({ path: `${out}/mobile-emergency.png`, fullPage: true })

await browser.close()
console.log('Screenshots saved to', out)
