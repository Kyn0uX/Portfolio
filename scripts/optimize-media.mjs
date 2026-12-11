/**
 * One-off / occasional: compress hero + project screenshots for faster loads.
 * Run: node scripts/optimize-media.mjs
 */
import { mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

const jobs = [
  {
    in: join(root, 'app/assets/media/profile.jpg'),
    out: join(root, 'public/uploads/profile-hero.webp'),
    width: 800,
    height: 640,
    webp: { quality: 82 },
  },
  {
    in: join(root, 'public/uploads/Projects/portfolio.png'),
    out: join(root, 'public/uploads/Projects/portfolio.webp'),
    width: 1200,
    webp: { quality: 85 },
  },
  {
    in: join(root, 'public/uploads/Projects/tictactoe.png'),
    out: join(root, 'public/uploads/Projects/tictactoe.webp'),
    width: 1200,
    webp: { quality: 85 },
  },
  {
    in: join(root, 'public/uploads/Projects/Ecoswims.png'),
    out: join(root, 'public/uploads/Projects/Ecoswims.webp'),
    width: 1200,
    webp: { quality: 85 },
  },
]

for (const job of jobs) {
  await mkdir(dirname(job.out), { recursive: true })
  await sharp(job.in)
    .resize(job.width, job.height, {
      fit: 'inside',
      withoutEnlargement: true,
    })
    .webp(job.webp)
    .toFile(job.out)
  const stat = await sharp(job.out).metadata()
  console.log(`Wrote ${job.out.replace(root, '')} (${stat.width}×${stat.height})`)
}