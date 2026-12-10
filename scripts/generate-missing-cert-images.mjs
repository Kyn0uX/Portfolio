/**
 * One-off: render branded certificate placeholder PNGs for paths referenced in site.js.
 * Run: node scripts/generate-missing-cert-images.mjs
 */
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'public', 'uploads', 'Certificates')

const placeholders = [
  {
    file: 'Course Completion Endpoint Security by CISCO.png',
    title: 'Endpoint Security',
    issuer: 'Cisco Networking Academy',
    line: 'Course completion',
  },
  {
    file: 'Endpoint Security course offered by DICT-ITU DTC Initiative by CISCO.png',
    title: 'Endpoint Security',
    issuer: 'DICT–ITU DTC Initiative · Cisco',
    line: 'Course completion',
  },
  {
    file: 'Course completion Introduction to Cybersecurity by CISCO.png',
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    line: 'Course completion',
  },
  {
    file: 'Introduction to Cybersecurity course offered by DICT-ITU DTC Initiative by CISCO.png',
    title: 'Introduction to Cybersecurity',
    issuer: 'DICT–ITU DTC Initiative · Cisco',
    line: 'Course completion',
  },
  {
    file: 'Info Session on AI powered Future by DICT Region 5.png',
    title: 'Info Session on AI-Powered Future',
    issuer: 'DICT Region 5',
    line: 'Certificate of participation',
  },
  {
    file: 'A.I-Deas by DICT.png',
    title: 'A.I-Deas',
    issuer: 'Department of Information and Communications Technology',
    line: 'Program certificate',
  },
  {
    file: 'Lakbay Likha Digital Creative Roadshow By DICT.png',
    title: 'Lakbay Likha Digital Creative Roadshow',
    issuer: 'DICT',
    line: 'Certificate of participation',
  },
  {
    file: 'Hour of Code by AI Ready ASEAN Programme.png',
    title: 'Hour of Code',
    issuer: 'AI Ready ASEAN Programme',
    line: 'Certificate of completion',
  },
  {
    file: 'Certificate of Completion Internship by UC-InTTO.png',
    title: 'Internship Completion',
    issuer: 'UC InTTO',
    line: 'Certificate of completion',
  },
  {
    file: 'Enterpreneurship and Start-up Thinking by Samvinna.png',
    title: 'Entrepreneurship & Start-up Thinking',
    issuer: 'Samvinna',
    line: 'Certificate of completion',
  },
  {
    file: 'Basic Office Productivity Skills by University of the Cordilleras.png',
    title: 'Basic Office Productivity Skills',
    issuer: 'University of the Cordilleras',
    line: 'Certificate of completion',
  },
]

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function wrapTitle(title, maxLen = 32) {
  const words = title.split(/\s+/)
  const lines = []
  let line = ''
  for (const word of words) {
    const next = line ? `${line} ${word}` : word
    if (next.length > maxLen && line) {
      lines.push(line)
      line = word
    } else {
      line = next
    }
  }
  if (line) lines.push(line)
  return lines.slice(0, 3)
}

function buildSvg({ title, issuer, line }) {
  const titleLines = wrapTitle(title)
  const titleY = 360 - (titleLines.length - 1) * 28
  const titleSpans = titleLines
    .map((t, i) => {
      const y = titleY + i * 52
      return `<tspan x="600" y="${y}">${escapeXml(t)}</tspan>`
    })
    .join('')

  const issuerLines = wrapTitle(issuer, 40)
  const issuerSpans = issuerLines
    .map((t, i) => `<tspan x="600" y="${520 + i * 36}">${escapeXml(t)}</tspan>`)
    .join('')

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="55%" stop-color="#0c1220"/>
      <stop offset="100%" stop-color="#071018"/>
    </linearGradient>
    <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#34d399"/>
      <stop offset="100%" stop-color="#2dd4bf"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="900" fill="url(#bg)"/>
  <rect x="56" y="56" width="1088" height="788" rx="20" fill="none" stroke="url(#accent)" stroke-width="4" opacity="0.65"/>
  <rect x="80" y="80" width="1040" height="740" rx="12" fill="none" stroke="#334155" stroke-width="2" opacity="0.5"/>
  <text x="600" y="180" text-anchor="middle" fill="#94a3b8" font-family="Georgia, 'Times New Roman', serif" font-size="30" letter-spacing="4">${escapeXml(line.toUpperCase())}</text>
  <text text-anchor="middle" fill="#f8fafc" font-family="Georgia, 'Times New Roman', serif" font-size="48" font-weight="700">${titleSpans}</text>
  <text text-anchor="middle" fill="#cbd5e1" font-family="Arial, Helvetica, sans-serif" font-size="26">${issuerSpans}</text>
  <line x1="300" y1="640" x2="900" y2="640" stroke="#34d399" stroke-width="2" opacity="0.35"/>
  <text x="600" y="720" text-anchor="middle" fill="#64748b" font-family="monospace" font-size="18">Kyle Joshua Noel Alvaro</text>
</svg>`
}

await mkdir(outDir, { recursive: true })

for (const item of placeholders) {
  const svg = buildSvg(item)
  const dest = join(outDir, item.file)
  await sharp(Buffer.from(svg)).png().toFile(dest)
  console.log('wrote', item.file)
}