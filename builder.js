;(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
  const FOLDER = '<path d="M1.5 3.2Q1.5 1.6 3.1 1.6H6.6L8.3 3.4H14.9Q16.5 3.4 16.5 5V11.8Q16.5 13.4 14.9 13.4H3.1Q1.5 13.4 1.5 11.8Z"/><path class="folder__lip" d="M1.5 5.6H16.5"/>'
  const CHEV = '<svg class="mod__chev" width="10" height="10" viewBox="0 0 10 10"><path d="M3.5 1.8 6.7 5 3.5 8.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  const CLOCK = '<svg class="i" width="12" height="12" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 4.6V8l2.3 1.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'
  const LEFT = '<svg class="i" width="14" height="14" viewBox="0 0 16 16"><path d="M13 8H3.5M7.5 4 3.5 8l4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  const RIGHT = '<svg class="i" width="14" height="14" viewBox="0 0 16 16"><path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  const LEVEL = { 'Cơ bản': 'mint', 'Trung bình': 'amber', 'Nâng cao': 'rose' }
  const FOOT = 'Tóm tắt và diễn giải lại từ cuốn System Design Interview (Alex Xu); sơ đồ và lời giảng được viết mới. Tiến độ chỉ lưu trong trình duyệt này.'

  const nav = document.getElementById('courseNav'), main = document.getElementById('main')
  COURSE.forEach(c => { if (c.scene) SCENES[c.id] = c.scene })

  nav.innerHTML = MODULES.map((m, mi) => {
    const items = COURSE.filter(c => c.mod === mi + 1)
    if (!items.length) return ''
    return `<div class="mod${mi === 0 ? ' is-open' : ''}">` +
      `<button class="mod__head" type="button" aria-expanded="${mi === 0}">${CHEV}<svg class="folder folder--${m.folder}" width="18" height="15" viewBox="0 0 18 15">${FOLDER}</svg>` +
      `<span class="mod__title">${esc(m.title)}</span><span class="mod__count" data-count="${items.map(c => c.id).join(',')}">0/${items.length}</span></button>` +
      `<div class="mod__body"><div class="mod__clip"><ul class="mod__lessons">` +
      items.map(c => `<li class="lesson"><a href="#${c.id}" data-go="${c.id}"><span class="lesson__mark"></span><span class="lesson__title">${esc(c.title)}</span></a></li>`).join('') +
      `</ul></div></div></div>`
  }).join('')
  document.getElementById('courseCount').textContent = COURSE.length + ' bài'

  const tags = c => {
    const t = []
    if (c.minutes) t.push(`<span class="tag tag--sand">${CLOCK}${c.minutes} phút</span>`)
    if (c.level) t.push(`<span class="tag tag--${LEVEL[c.level] || 'mint'}">${esc(c.level)}</span>`)
    if (c.scene) t.push(`<span class="tag tag--violet">${c.scene.steps.length} bước</span>`)
    ;(c.tags || []).forEach(([text, tone]) => t.push(`<span class="tag tag--${tone || 'blue'}">${esc(text)}</span>`))
    return t.join('')
  }
  const head = c => {
    const m = MODULES[c.mod - 1]
    return `<header class="lesson-head"><div class="crumb">${esc(m.title)} <span>/</span> ${c.num ? 'Chương ' + esc(c.num) : esc(c.crumb || 'Tổng quan')}</div>` +
      `<div class="lesson-head__row"><h1 class="title">${esc(c.title)}</h1><div class="tags">${tags(c)}</div></div>` +
      `<p class="subtitle">${esc(c.subtitle || '')}</p></header>`
  }
  const legend = c => (c.legend || [['req', 'request'], ['res', 'response']]).map(([k, label]) =>
    `<span><i class="lg${k && k !== 'req' ? ' lg--' + k : ''}">${k === 'fail' ? '×' : ''}</i>${esc(label)}</span>`).join('')
  const goals = c => (c.goals || []).map(([text, at]) => `<li data-at="${at}"><span class="check"></span>${esc(text)}</li>`).join('')

  main.innerHTML = COURSE.map(c => {
    if (c.scene) {
      return `<section class="view view--lesson" data-view="${c.id}" data-area="${c.area || 'learn'}" data-scene="${c.id}" hidden><div class="lesson-grid"><div class="sheet">${head(c)}` +
        `<div class="stage"><div class="stage__hud"></div><div class="stage__tools"></div><div class="stage__canvas"><svg class="stage-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(c.title)}"></svg></div>` +
        `<div class="stage__legend">${legend(c)}</div></div><div class="card timeline"></div></div>` +
        `<div class="rail"><div class="card guide"></div><div class="card goals"><div class="eyebrow">Bạn sẽ học</div><ul>${goals(c)}</ul></div></div></div></section>`
    }
    return `<section class="view view--doc" data-view="${c.id}" data-area="${c.area || 'learn'}" hidden><div class="sheet">${head(c)}<div class="doc__body">${c.html}` +
      `<div class="card task"><div class="task__top"><h3>${esc(c.doneText || 'Đã đọc và hiểu phần này')}</h3><button class="btn-ghost done-btn" type="button" data-done="${c.id}"><span class="check"></span>Xong</button></div></div>` +
      `<div class="view-nav"><button class="btn-ghost" type="button" data-view-step="-1">${LEFT}<span class="view-nav__label">Lùi</span></button>` +
      `<button class="btn-pop btn-next" type="button" data-view-step="1"><span class="btn-next__label" data-prefix="Bài sau: ">Bài sau</span>${RIGHT}</button></div>` +
      `<p class="foot">${FOOT}</p></div></div></section>`
  }).join('')
})()
