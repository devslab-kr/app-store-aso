import test from 'node:test'
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { join, dirname } from 'node:path'
import { spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, realpathSync, rmSync, writeFileSync, readFileSync } from 'node:fs'

const cli = fileURLToPath(new URL('../bin/app-store-aso.mjs', import.meta.url))
const dir = realpathSync(fileURLToPath(new URL('./', import.meta.url)))

function sandbox(t) {
  const cwd = mkdtempSync(join(dir, '.fixture-'))
  t.after(() => {
    assert.equal(dirname(realpathSync(cwd)), dir)
    assert.equal(realpathSync(cwd), cwd)
    rmSync(cwd, { recursive: true })
  })
  const run = (...args) => spawnSync(process.execPath, [cli, ...args], {
    cwd, env: { ...process.env, CODEX_HOME: join(cwd, 'codex') }, encoding: 'utf8'
  })
  return { cwd, run }
}

test('install preview, repeat install, protect changes and isolate project scope', t => {
  const { cwd, run } = sandbox(t)
  const root = join(cwd, 'codex', 'skills', 'app-store-aso')
  assert.equal(run('install', '--dry-run').status, 0)
  assert.equal(existsSync(root), false)
  assert.equal(run('install').status, 0)
  assert.match(run('install').stdout, /Already installed/)
  const file = join(root, 'SKILL.md')
  for (const [, link] of readFileSync(file, 'utf8').matchAll(/\]\((references\/[^)]+)\)/g)) {
    assert.ok(existsSync(join(root, link)), link)
  }
  writeFileSync(file, 'edited')
  assert.equal(run('install').status, 1)
  assert.equal(readFileSync(file, 'utf8'), 'edited')
  assert.equal(run('install', '--project').status, 0)
  assert.ok(existsSync(join(cwd, '.agents', 'skills', 'app-store-aso', 'SKILL.md')))
  assert.equal(run('install', '--unexpected').status, 1)
})

test('template can be piped through a UTF-8 file, no evidence in output, strict exit codes', t => {
  const { cwd, run } = sandbox(t)
  const path = join(cwd, 'report.json')
  const input = JSON.parse(run('template', 'google').stdout)
  assert.deepEqual(Object.keys(input.stores), ['google'])
  const g = input.stores.google
  writeFileSync(path, '\uFEFF' + JSON.stringify(input))
  const partial = run('audit', path, '--strict', '--json')
  assert.equal(partial.status, 2)
  assert.ok(JSON.parse(partial.stdout).stores.google.counts.unknown > 0)
  g.appId = 'org.example.demo'
  g.observedOn = '2026-01-02'
  g.locales = [{ locale: 'en-US', name: 'Demo', shortDescription: 'Notes', description: 'A notebook' }]
  for (const item of Object.values(g.checks)) {
    item.status = 'pass'
    item.evidence = 'private-test-evidence'
  }
  writeFileSync(path, JSON.stringify(input))
  const full = run('audit', path, '--json', '--strict')
  assert.equal(full.status, 0)
  assert.doesNotMatch(full.stdout, /private-test-evidence/)
  assert.equal(JSON.parse(full.stdout).stores.google.counts.unknown, 0)
  g.locales[0].name = 'a'.repeat(31)
  writeFileSync(path, JSON.stringify(input))
  assert.equal(run('audit', path).status, 0)
  assert.equal(run('audit', path, '--strict').status, 2)
  writeFileSync(path, 'not valid json with test-value')
  const invalid = run('audit', path)
  assert.equal(invalid.status, 1)
  assert.doesNotMatch(invalid.stderr, /test-value/)
  assert.equal(run('template', 'invalid').status, 1)
})
