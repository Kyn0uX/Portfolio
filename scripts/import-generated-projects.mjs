import { copyFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const assetsDir = join(
  process.env.CURSOR_ASSETS_DIR ||
    join(process.env.USERPROFILE || '', '.cursor', 'projects', 'c-Users-Administrator-OneDrive-Desktop-Portfolio', 'assets'),
)
const projectsDir = join(root, 'public', 'uploads', 'Projects')

/** Portfolio only — EcoSwims uses your own screenshot when ready. */
const imports = [{ src: 'portfolio.jpg', dest: 'portfolio.png' }]

for (const { src, dest } of imports) {
  const input = join(assetsDir, src)
  const output = join(projectsDir, dest)
  await sharp(input).resize(1600, 1000, { fit: 'cover', position: 'centre' }).png().toFile(output)
  console.log('wrote', dest)
}