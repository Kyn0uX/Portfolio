import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const readmePath = join(root, 'github-profile-README.md')
const outPath = join(root, 'github-profile', 'preview.html')

const SNAKE_PREVIEW =
  'https://raw.githubusercontent.com/platane/snk/output/github-contribution-grid-snake-dark.svg'

function readmeToHtml(markdown) {
  return markdown
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
}

let source = readFileSync(readmePath, 'utf8')
source = source.replace(
  'https://raw.githubusercontent.com/Kyn0uX/Kyn0uX/main/assets/banner.gif',
  'assets/banner.gif',
)
source = source.replaceAll(
  'https://raw.githubusercontent.com/Kyn0uX/Kyn0uX/output/github-contribution-grid-snake-dark.svg',
  SNAKE_PREVIEW,
)
source = source.replaceAll(
  'https://raw.githubusercontent.com/Kyn0uX/Kyn0uX/output/github-contribution-grid-snake.svg',
  SNAKE_PREVIEW,
)

const body = readmeToHtml(source)

const html = `<!DOCTYPE html>
<html lang="en" data-color-mode="dark" data-dark-theme="dark">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate" />
  <meta http-equiv="Pragma" content="no-cache" />
  <meta http-equiv="Expires" content="0" />
  <title>Kyn0uX — GitHub profile README preview</title>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/github-markdown-css/5.8.1/github-markdown-dark.min.css" />
  <style>
    body {
      margin: 0;
      background: #0d1117;
      color: #e6edf3;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;
    }
    .preview-bar {
      position: sticky;
      top: 0;
      z-index: 10;
      padding: 10px 16px;
      font-size: 13px;
      background: #161b22;
      border-bottom: 1px solid #30363d;
      color: #8b949e;
    }
    .preview-bar strong { color: #34d399; }
    .markdown-body {
      box-sizing: border-box;
      max-width: 820px;
      margin: 0 auto;
      padding: 24px 32px 48px;
    }
    .markdown-body img { max-width: 100%; }
    .markdown-body table { margin-left: auto; margin-right: auto; }
    .markdown-body details {
      background: #161b22;
      border: 1px solid #30363d;
      border-radius: 8px;
      padding: 12px 16px;
      max-width: 520px;
      margin: 0 auto;
      text-align: left;
    }
    .markdown-body h2 {
      border-bottom: 1px solid #21262d;
      padding-bottom: 0.3em;
    }
  </style>
</head>
<body>
  <div class="preview-bar">
    <strong>GitHub profile preview</strong> — not <code>npm run preview</code> (Nuxt portfolio) ·
    built <strong id="build-time">__BUILT_AT__</strong> ·
    edit <code>github-profile-README.md</code> and refresh
  </div>
  <article class="markdown-body">
${body}
  </article>
</body>
</html>
`

const builtAt = new Date().toISOString()
writeFileSync(outPath, html.replace('__BUILT_AT__', builtAt), 'utf8')
console.log(`Wrote ${outPath}`)
console.log(`Open http://127.0.0.1:3456/preview.html?b=${Date.now()}`)