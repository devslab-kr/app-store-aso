import { homedir } from 'node:os'
import { constants, copyFileSync, lstatSync, mkdirSync, readFileSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const source = fileURLToPath(new URL('../skills/app-store-aso/', import.meta.url))
const targets = {
  codex: { global: '.codex', project: '.agents', env: 'CODEX_HOME' },
  'claude-code': { global: '.claude', project: '.claude', env: 'CLAUDE_CONFIG_DIR' },
  'gemini-cli': { global: '.gemini', project: '.gemini' },
  universal: { global: '.agents', project: '.agents' }
}
export const agentNames = Object.keys(targets)

function skillRoot(agent, project) {
  if (!Object.hasOwn(targets, agent)) throw Error('Choose one --agent from ' + agentNames.join(', ') + '.')
  const target = targets[agent]
  if (project) return resolve(target.project)
  const override = target.env && process.env[target.env]
  return resolve(override || join(homedir(), target.global))
}

function list(root, base = '') {
  return readdirSync(join(root, base), { withFileTypes: true }).flatMap(entry => {
    const file = join(base, entry.name)
    if (entry.isDirectory()) return list(root, file)
    if (entry.isFile()) return [file]
    throw Error('Unexpected file type in skill folder. Inspect it manually.')
  }).sort()
}

export function install({ agent = 'codex', project = false, dryRun = false } = {}) {
  const root = skillRoot(agent, project)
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
  return 'Installed: ' + dest + '\nStart a new agent session to load the app-store-aso skill.'
}
