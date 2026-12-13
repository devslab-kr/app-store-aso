import test from 'node:test'
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { join, dirname } from 'node:path'
import { spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readdirSync, realpathSync, rmSync, writeFileSync, readFileSync } from 'node:fs'

const cli = fileURLToPath(new URL('../bin/app-store-aso.mjs', import.meta.url))
const dir = realpathSync(fileURLToPath(new URL('./', import.meta.url)))

function sandbox(t, overrides = {}) {
  const cwd = mkdtempSync(join(dir, '.fixture-'))
  t.after(() => {
    assert.equal(dirname(realpathSync(cwd)), dir)
    assert.equal(realpathSync(cwd), cwd)
    rmSync(cwd, { recursive: true })
  })
  const home = join(cwd, 'home')
  const env = {
    ...process.env, HOME: home, USERPROFILE: home,
    CODEX_HOME: join(cwd, 'codex'), CLAUDE_CONFIG_DIR: join(cwd, 'claude'), ...overrides
  }
  const run = (...args) => spawnSync(process.execPath, [cli, ...args], { cwd, env, encoding: 'utf8' })
  return { cwd, home, run }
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

for (const [agent, globalDir, projectDir] of [
  ['codex', '.codex', '.agents'],
  ['claude-code', '.claude', '.claude'],
  ['gemini-cli', '.gemini', '.gemini'],
  ['universal', '.agents', '.agents']
]) {
  test(agent + ' installs the same skill in isolated user and project scopes', t => {
    const { cwd, home, run } = sandbox(t, { CODEX_HOME: '', CLAUDE_CONFIG_DIR: '' })
    const args = ['install', '--agent', agent]
    for (const [dir, flags] of [[join(home, globalDir), []], [join(cwd, projectDir), ['--project']]]) {
      const root = join(dir, 'skills', 'app-store-aso')
      const preview = run(...args, ...flags, '--dry-run')
      assert.equal(preview.status, 0, preview.stderr)
      assert.ok(preview.stdout.trim().endsWith(root), preview.stdout)
      assert.equal(existsSync(dir), false)
      const result = run(...args, ...flags)
      assert.equal(result.status, 0, result.stderr)
      assert.ok(existsSync(join(root, 'SKILL.md')))
      assert.ok(existsSync(join(root, 'references', 'checklist.json')))
      assert.match(run(...args, ...flags).stdout, /Already installed/)
    }
  })
}

test('agent configuration overrides apply only to matching user installs', t => {
  const { cwd, home, run } = sandbox(t)
  for (const [agent, expected, project] of [
    ['codex', join(cwd, 'codex'), '.agents'],
    ['claude-code', join(cwd, 'claude'), '.claude'],
    ['gemini-cli', join(home, '.gemini'), '.gemini'],
    ['universal', join(home, '.agents'), '.agents']
  ]) {
    const args = ['install', '--agent=' + agent, '--dry-run']
    assert.ok(run(...args).stdout.trim().endsWith(join(expected, 'skills', 'app-store-aso')))
    assert.ok(run(...args, '--project').stdout.trim().endsWith(join(cwd, project, 'skills', 'app-store-aso')))
  }
  assert.deepEqual(readdirSync(cwd), [])
})

test('reject invalid or repeated agents without creating any files', t => {
  const { cwd, run } = sandbox(t)
  for (const args of [
    ['--agent'], ['--agent='], ['--agent', 'all'], ['--agent', 'constructor', '--project'],
    ['--agent', 'codex', '--agent', 'claude-code'], ['--agent=universal', '--agent=universal']
  ]) {
    const result = run('install', ...args)
    assert.equal(result.status, 1, args.join(' '))
    assert.match(result.stderr, /--agent/)
  }
  assert.deepEqual(readdirSync(cwd), [])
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
