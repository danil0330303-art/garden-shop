import { fork } from 'node:child_process'
import { createServer } from 'vite'
import { setTimeout as sleep } from 'node:timers/promises'

const backend = fork(new URL('./server.js', import.meta.url))
let vite
let closing = false

async function stop(code) {
  if (closing) return
  closing = true
  if (backend.exitCode === null && !backend.killed) backend.kill()
  if (vite) await vite.close()
  process.exit(code)
}

backend.once('exit', code => {
  if (!closing) {
    console.error('API stopped. Close the old server on port 3333 before starting the shop.')
    stop(code || 1)
  }
})
process.once('SIGINT', () => stop(0))
process.once('SIGTERM', () => stop(0))

try {
  let ready = false
  for (let attempt = 0; attempt < 60 && !ready; attempt++) {
    await sleep(250)
    try {
      const response = await fetch('http://127.0.0.1:3333/categories/all', { signal: AbortSignal.timeout(1000) })
      const categories = await response.json()
      ready = categories.some(category => category.image.startsWith('/garden/categories/'))
    } catch {
      // Wait until Sequelize has opened the catalog.
    }
  }
  if (!ready) throw new Error('The garden catalog did not start on port 3333.')
  vite = await createServer()
  await vite.listen()
  vite.printUrls()
} catch (error) {
  console.error(error)
  await stop(1)
}
