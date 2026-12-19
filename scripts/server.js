import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const root = fileURLToPath(new URL('../', import.meta.url))
const api = resolve(root, process.env.TELRAN_DIR || 'telran-backend', 'index.js')
const catalog = resolve(root, 'catalog')

if (!existsSync(api) || !existsSync(resolve(catalog, 'database.sqlite'))) {
  console.error('Missing telran-backend or catalog. See README.md for setup instructions.')
  process.exit(1)
}

// The original server opens ./database.sqlite and serves ./public relative to cwd.
// Only this process uses the demo data. No files in the server repository are edited.
process.chdir(catalog)
createRequire(import.meta.url)(api)
