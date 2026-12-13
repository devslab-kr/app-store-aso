import { homedir } from 'node:os'
import { constants, copyFileSync, lstatSync, mkdirSync, readFileSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const source = fileURLToPath(new URL('../skills/app-store-aso/', import.meta.url))
function list(root, base = '') {
  return readdirSync(join(root, base), { withFileTypes: true }).flatMap(entry => {
    const file = join(base, entry.name)
    if (entry.isDirectory()) return list(root, file)
    if (entry.isFile()) return [file]
    throw Error('Unexpected file type in skill folder. Inspect it manually.')
  }).sort()
}

export function install({ project = false, dryRun = false } = {}) {
  const config = process.env.CODEX_HOME || join(homedir(), '.codex')
  const root = project ? resolve('.agents') : resolve(config)
  const dest = join(root, 'skills', 'app-store-aso')
  const files = list(source)
  const exists = lstatSync(dest, { throwIfNoEntry: false })
  if (exists) {
    if (exists.isDirectory() && JSON.stringify(files) === JSON.stringify(list(dest)) &&
        files.every(f => readFileSync(join(source, f)).equals(readFileSync(join(dest, f))))) {
      return 'Already installed: ' + dest
    }
    throw Error('Existing skill differs. Back it up and move it before installing: ' + dest)
  }
  if (dryRun) return 'Would install ' + files.length + ' files: ' + dest
  mkdirSync(join(root, 'skills'), { recursive: true })
  mkdirSync(dest)
  for (const file of files) {
    const path = join(dest, file)
    mkdirSync(join(path, '..'), { recursive: true })
    copyFileSync(join(source, file), path, constants.COPYFILE_EXCL)
  }
  return 'Installed: ' + dest + '\nOpen a new Codex session and type $app-store-aso.'
}
