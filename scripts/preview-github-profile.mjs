import { execSync, spawn } from 'node:child_process'
import { watch } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const PORT = 3456
const readmeRoot = join(root, 'github-profile-README.md')
const readmeRepo = join(root, 'github-profile', 'README.md')

function build() {
  execSync('node scripts/build-github-profile-preview.mjs', { cwd: root, stdio: 'inherit' })
  execSync(`copy /Y "${readmeRoot}" "${readmeRepo}"`, { cwd: root, shell: true, stdio: 'ignore' })
}

function killPort(port) {
  try {
    const lines = execSync(`netstat -ano | findstr :${port}`, { encoding: 'utf8' }).split('\n')
    const pids = new Set()
    for (const line of lines) {
      const parts = line.trim().split(/\s+/)
      const pid = parts[parts.length - 1]
      if (pid && /^\d+$/.test(pid)) pids.add(pid)
    }
    for (const pid of pids) {
      execSync(`taskkill /PID ${pid} /F`, { stdio: 'ignore' })
    }
  } catch {
    // port free
  }
}

console.log('\n=== GitHub profile README preview ===')
console.log('Source file:', readmeRoot)
console.log('NOT the same as: npm run preview (that is the Nuxt portfolio)\n')

build()
killPort(PORT)

const server = spawn(
  'npx',
  ['--yes', 'http-server', 'github-profile', '-p', String(PORT), '-c-1', '--cors'],
  { cwd: root, shell: true, stdio: 'inherit' },
)

const url = `http://127.0.0.1:${PORT}/preview.html`
setTimeout(() => {
  try {
    execSync(`start "" "${url}"`, { shell: true, stdio: 'ignore' })
  } catch {
  }
  console.log(`\nPreview URL: ${url}`)
  console.log('Saving github-profile-README.md rebuilds preview.html automatically.\n')
}, 1200)

watch(readmeRoot, { persistent: true }, () => {
  console.log('[watch] github-profile-README.md changed — rebuilding…')
  build()
})

process.on('SIGINT', () => {
  server.kill()
  process.exit(0)
})