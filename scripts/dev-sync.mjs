// Dev server that follows origin/main.
// Starts Vite (hot reload) and polls git; when origin/main moves (e.g. the factory
// line merges a PR) it fast-forwards the working tree, and Vite hot-reloads the UI.
// Usage: npm run dev:sync     (env: SYNC_INTERVAL_MS=5000, SYNC_BRANCH=main, SYNC_ONLY=1 to skip Vite)
import { spawn, execFileSync } from 'node:child_process'

const BRANCH = process.env.SYNC_BRANCH || 'main'
const INTERVAL = Number(process.env.SYNC_INTERVAL_MS || 5000)
const git = (...args) => execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim()
const log = (m) => console.log(`\x1b[36m[sync]\x1b[0m ${new Date().toLocaleTimeString()} ${m}`)

let busy = false
function tick() {
  if (busy) return
  busy = true
  try {
    git('fetch', '--quiet', 'origin', BRANCH)
    const local = git('rev-parse', 'HEAD')
    const remote = git('rev-parse', `origin/${BRANCH}`)
    if (local === remote) return
    if (git('rev-parse', '--abbrev-ref', 'HEAD') !== BRANCH) return log(`not on ${BRANCH}, skipping`)
    if (git('status', '--porcelain', '--untracked-files=no')) return log('local changes present, not pulling')
    const before = git('rev-parse', 'HEAD')
    let isFastForward = true
    try { git('merge-base', '--is-ancestor', 'HEAD', `origin/${BRANCH}`) } catch { isFastForward = false }
    if (!isFastForward) log(`origin/${BRANCH} was reset (force-push), resetting local to match`)
    git(isFastForward ? 'merge' : 'reset', ...(isFastForward ? ['--ff-only'] : ['--hard']), `origin/${BRANCH}`)
    const changed = git('diff', '--name-only', before, 'HEAD').split('\n').filter(Boolean)
    log(`pulled ${before.slice(0, 7)} -> ${git('rev-parse', '--short', 'HEAD')} (${changed.length} file${changed.length === 1 ? '' : 's'}: ${changed.join(', ')})`)
    if (changed.includes('package.json') || changed.includes('package-lock.json')) {
      log('dependencies changed, running npm install')
      execFileSync('npm', ['install', '--no-audit', '--no-fund'], { stdio: 'inherit' })
    }
  } catch (e) {
    log(`sync error: ${(e.stderr || e.message).toString().trim().split('\n')[0]}`)
  } finally {
    busy = false
  }
}

log(`following origin/${BRANCH} every ${INTERVAL / 1000}s`)
tick()
setInterval(tick, INTERVAL)

if (!process.env.SYNC_ONLY) {
  const vite = spawn('npx', ['vite'], { stdio: 'inherit' })
  vite.on('exit', (code) => process.exit(code ?? 0))
  process.on('SIGINT', () => vite.kill('SIGINT'))
}
