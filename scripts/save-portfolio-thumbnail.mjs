import { readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const cdpJson = process.argv[2]
if (!cdpJson) {
  console.error('Usage: node save-portfolio-thumbnail.mjs <cdp-screenshot.json>')
  process.exit(1)
}

const raw = await readFile(cdpJson, 'utf8')
const parsed = JSON.parse(raw)
const data = parsed.result?.data ?? parsed.data
if (!data) {
  console.error('No screenshot data in JSON')
  process.exit(1)
}

const buf = Buffer.from(data, 'base64')
const out = join(root, 'public', 'uploads', 'Projects', 'portfolio.png')
/**
 * Expect a desktop viewport PNG (≥1024px wide). Fits 16:10 and anchors top so
 * the project card shows the hero grid, not a narrow mobile stack.
 */
await sharp(buf)
  .resize(1600, 1000, { fit: 'cover', position: 'top' })
  .sharpen()
  .png({ compressionLevel: 9 })
  .toFile(out)
console.log('Saved', out)