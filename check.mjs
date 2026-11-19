import { createRequire } from 'module'
import fs from 'fs'
const require = createRequire('/tmp/pptr/')
const puppeteer = require('puppeteer-core')

const args = process.argv.slice(2)
const file = args.find(a => a.endsWith('.html')) || process.env.HOME + '/.agent/artifacts/system-design-course.html'
const only = (args.find(a => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean)
const shotDir = (args.find(a => a.startsWith('--shots=')) || '--shots=/tmp/course-shots').slice(8)
const dark = args.includes('--dark')
fs.mkdirSync(shotDir, { recursive: true })

const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new' })
const p = await b.newPage()
const errs = []
p.on('pageerror', e => errs.push('pageerror: ' + e.message))
p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()) })
const wait = ms => new Promise(r => setTimeout(r, ms))
await p.setViewport({ width: 1440, height: 900 })
await p.goto('file://' + file, { waitUntil: 'networkidle0' })
if (dark) { await p.evaluate(() => localStorage.setItem('isopaper:theme', '"dark"')); await p.reload({ waitUntil: 'networkidle0' }) }
const views = await p.$$eval('.view[data-view]', vs => vs.map(v => ({ id: v.dataset.view, scene: !!v.dataset.scene })))
const report = []
for (const v of views) {
  if (only.length && !only.includes(v.id)) continue
  await p.evaluate(id => { location.hash = id }, v.id)
  await wait(500)
  if (!v.scene) {
    await p.screenshot({ path: `${shotDir}/${v.id}.png` })
    report.push(`${v.id}: doc view`)
    continue
  }
  const n = await p.$$eval(`.view[data-view="${v.id}"] .timeline__steps button`, bs => bs.length)
  for (let k = 0; k < n; k++) {
    await p.click(`.view[data-view="${v.id}"] .timeline__steps button[data-k="${k}"]`)
    await wait(1700)
    const issues = await p.evaluate(id => {
      const view = document.querySelector(`.view[data-view="${id}"]`)
      const out = []
      const r = el => el.getBoundingClientRect()
      const hit = (a, b, pad = 2) => a.left + pad < b.right && b.left + pad < a.right && a.top + pad < b.bottom && b.top + pad < a.bottom
      const pills = [...view.querySelectorAll('.layer-notes .pill-body, .ent:not(.is-off) .pill-body')].map(e => ({ e, r: r(e), t: e.parentNode.querySelector('text').textContent }))
      const bodies = [...view.querySelectorAll('.ent:not(.is-off)')].map(g => {
        const parts = [...g.querySelectorAll(':scope > .iso-edge')].map(r)
        if (!parts.length) return null
        return { id: g.dataset.id, r: { left: Math.min(...parts.map(x => x.left)), right: Math.max(...parts.map(x => x.right)), top: Math.min(...parts.map(x => x.top)), bottom: Math.max(...parts.map(x => x.bottom)) } }
      }).filter(Boolean)
      for (let i = 0; i < pills.length; i++) for (let j = i + 1; j < pills.length; j++) if (hit(pills[i].r, pills[j].r)) out.push(`pill "${pills[i].t}" overlaps pill "${pills[j].t}"`)
      for (const pl of pills) for (const bd of bodies) {
        const own = pl.e.closest('.ent')
        if (own && own.dataset.id === bd.id) continue
        if (hit(pl.r, bd.r, 4)) out.push(`pill "${pl.t}" overlaps node ${bd.id}`)
      }
      for (let i = 0; i < bodies.length; i++) for (let j = i + 1; j < bodies.length; j++) if (hit(bodies[i].r, bodies[j].r, 6)) out.push(`node ${bodies[i].id} overlaps node ${bodies[j].id}`)
      const stage = r(view.querySelector('.stage')), canvas = r(view.querySelector('.stage__canvas'))
      for (const pl of pills) if (pl.r.top < canvas.top - 30 || pl.r.bottom > stage.bottom || pl.r.left < stage.left || pl.r.right > stage.right) out.push(`pill "${pl.t}" outside stage`)
      const gc = view.querySelector('.guide__content')
      if (gc.scrollHeight > gc.clientHeight + 4) out.push(`guide text overflows by ${gc.scrollHeight - gc.clientHeight}px (scrolls)`)
      return out
    }, v.id)
    const el = await p.$(`.view[data-view="${v.id}"] .lesson-grid`)
    await el.screenshot({ path: `${shotDir}/${v.id}-${k + 1}.png` })
    report.push(`${v.id} step ${k + 1}/${n}: ${issues.length ? issues.join('; ') : 'ok'}`)
  }
}
console.log(report.join('\n'))
console.log(errs.length ? 'ERRORS:\n' + errs.join('\n') : 'no console errors')
await b.close()
