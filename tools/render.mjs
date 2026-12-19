import { writeFile } from 'node:fs/promises'
import { chromium } from 'playwright'

const browser = await chromium.launch()
try {
  const page = await browser.newPage()
  await page.addScriptTag({ path: 'tools/terrain.js' })
  const { profile, full, compact } = await page.evaluate(() => {
    const art = document.createElement('canvas')
    const profile = landscape(art)
    const small = document.createElement('canvas')
    small.width = 1500
    small.height = 750
    const ctx = small.getContext('2d')
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(art, 0, 0, small.width, small.height)
    const encode = canvas => canvas.toDataURL('image/webp', .81).split(',')[1]
    return { profile, full: encode(art), compact: encode(small) }
  })
  await writeFile('assets/profile.js', 'const elevations = ' + JSON.stringify(profile) + ';\n')
  await writeFile('assets/terrain.webp', Buffer.from(full, 'base64'))
  await writeFile('assets/terrain-small.webp', Buffer.from(compact, 'base64'))
} finally {
  await browser.close()
}
