#!/usr/bin/env node
import { readFileSync } from 'node:fs'
import { parseArgs } from 'node:util'
import { audit, format, template } from '../lib/audit.mjs'
import { agentNames, install } from '../lib/install.mjs'

const help = [
  'app-store-aso · Google Play / Apple App Store',
  '  install [--agent <name>] [--project] [--dry-run]  Install the skill',
  '    Choose one agent (' + agentNames.join(', ') + '). Default is codex.',
  '  template [google|apple|both]         Print a JSON checklist',
  '  audit <file.json> [--json] [--strict]  Audit local evidence only',
  '  --version                            Print version',
  'Strict mode exits 2 on gaps or unverified items. Invalid input exits 1.'
].join('\n')
const json = value => JSON.stringify(value, null, 2)
const [cmd, ...args] = process.argv.slice(2)

function options(names, allowed = 0, extra = {}) {
  const flags = Object.fromEntries(names.map(name => [name, { type: 'boolean' }]))
  const result = parseArgs({ args, allowPositionals: true, options: { ...flags, ...extra } })
  if (result.positionals.length > allowed) throw Error('Too many arguments.')
  return result
}

try {
  if (!cmd || ['-h', '--help', 'help'].includes(cmd)) console.log(help)
  else if (['-v', '--version'].includes(cmd)) {
    console.log(JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version)
  } else if (cmd === 'install') {
    const { values } = options(['project', 'dry-run'], 0, { agent: { type: 'string', multiple: true } })
    if (values.agent?.length > 1) throw Error('Specify --agent only once.')
    console.log(install({ agent: values.agent?.[0], project: values.project, dryRun: values['dry-run'] }))
  } else if (cmd === 'template') {
    const { positionals } = options([], 1)
    console.log(json(template(positionals[0])))
  } else if (cmd === 'audit') {
    const { positionals, values } = options(['json', 'strict'], 1)
    if (!positionals.length) throw Error('Supply an audit JSON file.')
    const raw = readFileSync(positionals[0], 'utf8').replace(/^\uFEFF/, '')
    let record
    try { record = JSON.parse(raw) } catch { throw Error('Invalid JSON. Save the template as UTF-8.') }
    const report = audit(record)
    console.log(values.json ? json(report) : format(report))
    if (values.strict && Object.values(report.stores).some(r => r.counts.gap || r.counts.unknown)) {
      process.exitCode = 2
    }
  } else throw Error('Unknown command. Use --help.')
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
