import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { audit, format, template } from '../lib/audit.mjs'

const catalog = JSON.parse(readFileSync(
  new URL('../skills/app-store-aso/references/checklist.json', import.meta.url), 'utf8'
))

function result(store, id) {
  const matches = store.results.filter(item => item.id === id)
  assert.equal(matches.length, 1, id)
  return matches[0]
}

function listing(platform, fields) {
  const input = template(platform)
  input.stores[platform].locales = [{ locale: 'ko-KR', ...fields }]
  return audit(input).stores[platform]
}

test('templates partition the catalog and keep common checks independent', () => {
  const input = template()
  assert.equal(input.schemaVersion, 1)
  assert.deepEqual(input, template('both'))
  assert.deepEqual(Object.keys(input.stores).sort(), ['apple', 'google'])
  for (const [platform, other] of [['google', 'apple'], ['apple', 'google']]) {
    const single = template(platform)
    assert.deepEqual(single.stores, { [platform]: input.stores[platform] })
    const checks = single.stores[platform].checks
    const expected = Object.keys(catalog).filter(id => !id.startsWith(other + '.'))
    assert.deepEqual(Object.keys(checks).sort(), expected.sort())
    for (const id of expected) {
      assert.deepEqual(checks[id], { label: catalog[id], status: 'unknown', evidence: '' })
    }
    const store = audit(single).stores[platform]
    assert.equal(store.counts.unknown, store.results.length)
    assert.equal(new Set(store.results.map(item => item.id)).size, store.results.length)
  }
  Object.assign(input.stores.google.checks['billing.restore'], { status: 'pass', evidence: '모의 복원 확인' })
  const { google, apple } = audit(input).stores
  assert.equal(result(google, 'billing.restore').status, 'pass')
  assert.equal(result(apple, 'billing.restore').status, 'unknown')
  assert.throws(() => template('other'), /google, apple or both/)
})

test('absent, null, blank required and blank optional text are distinct', () => {
  const apple = listing('apple', { name: '  ', subtitle: '', promotionalText: null })
  assert.equal(result(apple, 'ko-KR.name').status, 'gap')
  assert.equal(result(apple, 'ko-KR.subtitle').status, 'na')
  assert.equal(result(apple, 'ko-KR.promotionalText').status, 'unknown')
  assert.equal(result(apple, 'ko-KR.description').status, 'unknown')
  const input = template('google')
  input.stores.google.locales = []
  delete input.stores.google.checks['scope.identity']
  const { google } = audit(input).stores
  assert.equal(result(google, 'locales').status, 'unknown')
  assert.equal(result(google, 'scope.identity').status, 'unknown')
  assert.equal(google.counts.gap, 0)
})

test('unsubstantiated decisions become unknown and counts match reported items', () => {
  const input = template('google')
  const store = input.stores.google
  store.checks = {
    'scope.identity': { status: 'pass' },
    'scope.access': { status: 'na', evidence: '  ' },
    'scope.changes': { status: 'gap', evidence: null },
    'billing.price': { status: 'pass', evidence: '가격 확인' },
    'billing.refunds': { status: 'na', evidence: '유료 상품 없음' },
    'listing.links': { status: 'gap', evidence: '지원 링크 누락' }
  }
  const { google } = audit(input).stores
  for (const id of ['scope.identity', 'scope.access', 'scope.changes']) {
    const row = result(google, id)
    assert.equal(row.status, 'unknown')
    assert.match(row.detail, /근거/)
  }
  assert.deepEqual(google.counts, { pass: 1, na: 1, gap: 1, unknown: google.results.length - 3 })
  assert.equal(result(google, 'billing.refunds').status, 'na')
  assert.equal(result(google, 'listing.links').status, 'gap')
})

test('both report formats omit raw app data, supplied labels and audit evidence', () => {
  const input = template()
  for (const store of Object.values(input.stores)) {
    store.appId = 'private-app'
    store.observedOn = '2024-02-29'
    store.locales = [{ locale: 'en-US', name: 'private-name', description: 'private-copy'.repeat(400) }]
    store.checks['listing.links'] = { status: 'gap', label: 'private-label', evidence: 'private-note' }
  }
  input.stores.apple.locales[0].keywords = 'private-keyword,private-keyword'
  const report = audit(input)
  const text = format(report)
  assert.doesNotMatch(JSON.stringify(report), /private-|2024-02-29/)
  assert.doesNotMatch(text, /private-|2024-02-29/)
  assert.match(text, /Google Play/)
  assert.match(text, /Apple App Store/)
  assert.match(text, /\[미비\] listing\.links/)
  assert.match(text, /\[미확인\] scope\.identity/)
  assert.ok(text.includes(catalog['listing.links']))
  assert.equal(result(report.stores.apple, 'observedOn').status, 'pass')
})

test('locale tags must be unique within each store, ignoring case', () => {
  for (const platform of ['google', 'apple']) {
    const input = template(platform)
    input.stores[platform].locales = [{ locale: 'en-US' }, { locale: 'EN-us' }]
    assert.throws(() => audit(input), /Duplicate locale/)
    input.stores[platform].locales[1].locale = 'en-GB'
    assert.doesNotThrow(() => audit(input))
  }
})

test('Apple measures UTF-8 keyword bytes and identifies blank and repeated tokens', () => {
  const keyword = value => result(listing('apple', { keywords: value }), 'ko-KR.keywords')
  const exact = '가'.repeat(33) + 'a'
  assert.equal(keyword(exact).status, 'pass')
  assert.match(keyword(exact).detail, /100\/100 B/)
  assert.equal(keyword(exact + 'b').status, 'gap')
    assert.equal(keyword('메모,notebook').status, 'gap')
    assert.equal(keyword('메모장,notebook').status, 'pass')
  const tokens = keyword('Note, note , ,메모')
  assert.equal(tokens.status, 'gap')
  assert.match(tokens.detail, /중복 키워드/)
  assert.match(tokens.detail, /빈 키워드/)
})

test('store-specific metadata limits count Unicode code points including the boundary', () => {
  const limits = [
    ['google', 'name', 30], ['google', 'shortDescription', 80], ['google', 'description', 4000],
    ['apple', 'name', 30], ['apple', 'subtitle', 30], ['apple', 'promotionalText', 170],
    ['apple', 'description', 4000]
  ]
  for (const [platform, field, limit] of limits) {
    const status = value => result(listing(platform, { [field]: value }), 'ko-KR.' + field).status
    const exact = '가'.repeat(limit - 1) + '📘'
    assert.equal(status(exact), 'pass', platform + '.' + field)
    assert.equal(status(exact + 'a'), 'gap', platform + '.' + field)
  }
  assert.equal(result(listing('apple', { name: '가' }), 'ko-KR.name').status, 'gap')
  assert.equal(result(listing('apple', { name: '가나' }), 'ko-KR.name').status, 'pass')
  assert.equal(result(listing('google', { name: '가' }), 'ko-KR.name').status, 'pass')
})

test('invalid JSON structures, values and cross-store fields are rejected', () => {
  for (const input of [null, [], {}, { schemaVersion: 2, stores: template().stores },
    { schemaVersion: 1, stores: {} }, { schemaVersion: 1, stores: { other: {} } }]) {
    assert.throws(() => audit(input), /Invalid schema/)
  }
  for (const [patch, error] of [
    [{ checks: [] }, /Invalid store or checks/],
    [{ checks: { 'apple.iap': { status: 'unknown' } } }, /Unknown checklist ID/],
    [{ checks: { 'billing.restore': { status: 'done' } } }, /Invalid status/],
    [{ appId: ' ' }, /non-empty appId/],
    [{ observedOn: '2025-02-29' }, /YYYY-MM-DD/],
    [{ locales: {} }, /must be an array/],
    [{ locales: [null] }, /Invalid locale record/],
    [{ locales: [{ locale: 'ko_KR' }] }, /Invalid locale at/],
    [{ locales: [{ keywords: 'sample' }] }, /Unexpected locale field/],
    [{ locales: [{ name: 20 }] }, /Expected a string/]
  ]) {
    const input = template('google')
    Object.assign(input.stores.google, patch)
    assert.throws(() => audit(input), error)
  }
  assert.throws(() => listing('apple', { shortDescription: 'sample' }), /Unexpected locale field/)
})
