import { readFileSync } from 'node:fs'

const source = new URL('../skills/app-store-aso/references/checklist.json', import.meta.url)
const catalog = JSON.parse(readFileSync(source, 'utf8'))
const platforms = ['google', 'apple']
const fields = {
  google: { name: 30, shortDescription: 80, description: 4000 },
  apple: { name: 30, subtitle: 30, keywords: 100, description: 4000, promotionalText: 170 }
}
const optional = new Set(['subtitle', 'promotionalText'])
const entries = platform => Object.entries(catalog).filter(([id]) =>
  !platforms.some(p => p !== platform && id.startsWith(p + '.')))
const record = value => value !== null && typeof value === 'object' && !Array.isArray(value)
const filled = value => typeof value === 'string' && value.trim().length > 0
const statusLabels = { gap: '미비', unknown: '미확인', pass: '확인', na: '해당 없음' }

export function template(platform = 'both') {
  if (platform !== 'both' && !platforms.includes(platform)) throw Error('Use google, apple or both.')
  const stores = {}
  for (const p of platform === 'both' ? platforms : [platform]) {
    stores[p] = {
      appId: null,
      observedOn: null,
      locales: [Object.fromEntries(['locale', ...Object.keys(fields[p])].map(k => [k, null]))],
      checks: Object.fromEntries(entries(p).map(([id, label]) =>
        [id, { label, status: 'unknown', evidence: '' }]))
    }
  }
  return { schemaVersion: 1, stores }
}

function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const d = new Date(value)
  return !isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value
}

function metadata(platform, locales, add) {
  if (!Array.isArray(locales)) throw Error('locales must be an array.')
  if (!locales.length) add('locales', 'unknown', '언어별 등록정보 없음')
  const seen = new Set()
  for (const [index, row] of locales.entries()) {
    if (!record(row)) throw Error('Invalid locale record.')
    if (Object.keys(row).some(k => k !== 'locale' && !Object.hasOwn(fields[platform], k))) {
      throw Error('Unexpected locale field for ' + platform + '.')
    }
    const key = 'locales[' + index + ']'
    const locale = row.locale
    if (locale != null && (typeof locale !== 'string' || !/^[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})*$/.test(locale))) {
      throw Error('Invalid locale at ' + key + '. Use a language tag such as ko-KR.')
    }
    if (locale && seen.has(locale.toLowerCase())) throw Error('Duplicate locale at ' + key)
    if (locale) seen.add(locale.toLowerCase())
    add(key + '.locale', locale ? 'pass' : 'unknown', locale || '언어 미지정')
    for (const [name, limit] of Object.entries(fields[platform])) {
      const value = row[name]
      const id = (locale || key) + '.' + name
      if (value == null) {
        add(id, 'unknown', '입력값 미확인')
        continue
      }
      if (typeof value !== 'string') throw Error('Expected a string or null for ' + id)
      if (!filled(value)) {
        add(id, optional.has(name) ? 'na' : 'gap', optional.has(name) ? '선택 문구 미사용' : '빈 문구')
        continue
      }
      const bytes = name === 'keywords'
      const size = bytes ? Buffer.byteLength(value, 'utf8') : Array.from(value).length
      const min = platform === 'apple' && name === 'name' ? 2 : 1
      const tokens = bytes ? value.split(',').map(s => s.trim().toLowerCase()) : []
      const flags = []
      if (size > limit || size < min) flags.push('길이 범위 확인')
      if (tokens.length !== new Set(tokens).size) flags.push('중복 키워드')
      if (tokens.some(t => !t)) flags.push('빈 키워드')
      if (tokens.some(t => t && Array.from(t).length <= 2)) flags.push('2자 이하 키워드 확인')
      add(id, flags.length ? 'gap' : 'pass', [size + '/' + limit + (bytes ? ' B' : '자'), ...flags].join(' · '))
    }
  }
}

export function audit(input) {
  if (!record(input) || input.schemaVersion !== 1 || !record(input.stores) ||
      !Object.keys(input.stores).length || Object.keys(input.stores).some(p => !platforms.includes(p))) {
    throw Error('Invalid schema. Start with app-store-aso template.')
  }
  const reports = {}
  for (const [platform, data] of Object.entries(input.stores)) {
    if (!record(data) || !record(data.checks)) throw Error('Invalid store or checks for ' + platform)
    const list = entries(platform)
    const supported = new Set(list.map(([id]) => id))
    if (Object.keys(data.checks).some(k => !supported.has(k))) throw Error('Unknown checklist ID for ' + platform)
    const counts = { gap: 0, unknown: 0, pass: 0, na: 0 }
    const results = []
    const add = (id, status, detail) => {
      counts[status]++
      results.push({ id, status, detail })
    }
    for (const field of ['appId', 'observedOn']) {
      const v = data[field]
      if (v != null && !filled(v)) throw Error('Expected non-empty ' + field + ' or null.')
      if (field === 'observedOn' && v && !validDate(v)) throw Error('Use YYYY-MM-DD for observedOn.')
      add(field, v ? 'pass' : 'unknown', v ? '기재됨' : '미기재')
    }
    metadata(platform, data.locales, add)
    for (const [id, label] of list) {
      const item = data.checks[id]
      if (item === undefined) {
        add(id, 'unknown', label)
        continue
      }
      if (!record(item) || typeof item.status !== 'string' || !Object.hasOwn(statusLabels, item.status)) {
        throw Error('Invalid status for ' + id)
      }
      if (item.status !== 'unknown' && !filled(item.evidence)) {
        add(id, 'unknown', label + ' · 근거 또는 제외 사유 필요')
      } else {
        add(id, item.status, label)
      }
    }
    reports[platform] = { counts, results }
  }
  return { schemaVersion: 1, stores: reports }
}

export function format(report) {
  const lines = ['로컬 자료 기준 · 미확인은 누락과 별도로 집계합니다.']
  for (const [platform, { counts, results }] of Object.entries(report.stores)) {
    lines.push('', platform === 'apple' ? 'Apple App Store' : 'Google Play')
    lines.push(Object.entries(counts).map(([k, v]) => statusLabels[k] + ' ' + v).join('  |  '))
    for (const status of ['gap', 'unknown']) {
      for (const item of results.filter(r => r.status === status)) {
        lines.push('  [' + statusLabels[status] + '] ' + item.id + '  ' + item.detail)
      }
    }
  }
  return lines.join('\n')
}
