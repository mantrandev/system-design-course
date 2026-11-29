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

  const callout = c => c ? `<div class="callout callout--${esc(c.kind || 'insight')}"><span class="callout__icon" data-icon="${esc(c.kind || 'insight')}"></span><div>${c.title ? `<div class="callout__title">${c.title}</div>` : ''}<p>${c.text}</p></div></div>` : ''
  const changes = list => list && list.length ? `<div class="changes"><div class="eyebrow">Thay đổi</div><ul>${list.map(([s, t]) => `<li class="chg chg--${s === '+' ? 'add' : s === '~' ? 'mod' : 'del'}"><b>${s === '-' ? '−' : s}</b>${t}</li>`).join('')}</ul></div>` : ''
  const terms = c => {
    const seen = new Map()
    c.scene.steps.forEach(st => {
      const re = /<span class="term">([^<]+)<\/span>\s*\(([^)]+)\)/g
      let m
      while ((m = re.exec(st.body || ''))) if (!seen.has(m[1].toLowerCase())) seen.set(m[1].toLowerCase(), [m[1], m[2]])
    })
    return [...seen.values()]
  }
  const pager = `<div class="view-nav"><button class="btn-ghost" type="button" data-view-step="-1">${LEFT}<span class="view-nav__label">Lùi</span></button>` +
    `<button class="btn-pop btn-next" type="button" data-view-step="1"><span class="btn-next__label" data-prefix="Bài sau: ">Bài sau</span>${RIGHT}</button></div>`
  const TOC = {}

  main.innerHTML = COURSE.map(c => {
    if (c.scene) {
      const steps = c.scene.steps, gl = terms(c), ex = EXERCISES[c.id] || []
      const toc = steps.map((st, k) => [`${c.id}-s${k + 1}`, st.short || st.title])
      const secs = steps.map((st, k) => {
        const ch = st.chapter || []
        return `<section class="read__sec" id="${c.id}-s${k + 1}" data-step="${k}"><div class="read__kicker"><span class="read__no">${k + 1}</span>${esc(ch[0] || 'Bước ' + (k + 1))}</div>` +
          `<h2>${st.title}</h2>${st.body || ''}${callout(st.callout)}${changes(st.changes)}</section>`
      })
      if (gl.length) {
        toc.push([c.id + '-terms', 'Thuật ngữ'])
        secs.push(`<section class="read__sec" id="${c.id}-terms" data-step="${steps.length - 1}"><div class="read__kicker">Ôn lại</div><h2>Thuật ngữ</h2><dl class="gloss">${gl.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></section>`)
      }
      if (ex.length) {
        toc.push([c.id + '-ex', 'Bài tập'])
        secs.push(`<section class="read__sec" id="${c.id}-ex" data-step="${steps.length - 1}"><div class="read__kicker">Tự kiểm tra</div><h2>Bài tập</h2><p>Tự trả lời trước, rồi mới mở đáp án.</p>` +
          ex.map(([q, a], k) => `<details class="ex"><summary><span class="exno">${k + 1}</span><span>${q}</span></summary><div class="sol">${a}</div></details>`).join('') + `</section>`)
      }
      TOC[c.id] = toc
      return `<section class="view view--lesson view--read" data-view="${c.id}" data-area="${c.area || 'learn'}" data-scene="${c.id}" hidden><div class="sheet read">` +
        `<div class="read__head">${head(c)}<div class="card goals"><div class="eyebrow">Bạn sẽ học</div><ul>${goals(c)}</ul></div>` +
        `<p class="read__how">Sơ đồ bên cạnh chạy theo đoạn bạn đang đọc. Bấm số bước hoặc dùng <kbd>←</kbd> <kbd>→</kbd> để đi nhanh.</p></div>` +
        `<aside class="read__fig"><div class="stage"><div class="stage__hud"></div><div class="stage__tools"></div><div class="stage__canvas"><svg class="stage-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(c.title)}"></svg></div>` +
        `<div class="stage__legend">${legend(c)}</div></div><div class="card guide"></div><div class="card timeline"></div></aside>` +
        `<article class="read__main">${secs.join('')}${pager}<p class="foot">${FOOT}</p></article></div></section>`
    }
    return `<section class="view view--doc view--prose" data-view="${c.id}" data-area="${c.area || 'learn'}" hidden><div class="sheet">${head(c)}<div class="doc__body">${c.html}` +
      `<div class="card task"><div class="task__top"><h3>${esc(c.doneText || 'Đã đọc và hiểu phần này')}</h3><button class="btn-ghost done-btn" type="button" data-done="${c.id}"><span class="check"></span>Xong</button></div></div>` +
      pager + `<p class="foot">${FOOT}</p></div></div></section>`
  }).join('')

  main.querySelectorAll('.view--prose').forEach(v => {
    const id = v.dataset.view
    TOC[id] = [...v.querySelectorAll('.doc__body > h2')].map((h, k) => {
      const sec = document.createElement('div')
      sec.className = 'read__sec'
      sec.id = id + '-h' + (k + 1)
      h.before(sec)
      let n = h
      while (n && !(n !== h && n.tagName === 'H2') && !(n.classList && (n.classList.contains('task') || n.classList.contains('view-nav')))) { const nx = n.nextSibling; sec.appendChild(n); n = nx }
      return [sec.id, h.textContent]
    })
  })

  nav.querySelectorAll('.lesson > a[data-go]').forEach(a => {
    const t = TOC[a.dataset.go]
    if (!t || !t.length) return
    a.parentNode.classList.add('has-toc')
    a.insertAdjacentHTML('afterend', `<ol class="toc" aria-label="Trong bài này">${t.map(([sid, label]) => `<li><button type="button" data-toc="${sid}">${esc(label)}</button></li>`).join('')}</ol>`)
  })

  const narrow = matchMedia('(max-width:1199px),(max-height:640px)')
  const reduced = matchMedia('(prefers-reduced-motion:reduce)')
  const views = [...main.querySelectorAll('.view')]
  const cur = () => views.find(v => !v.hidden)
  const figOf = v => v.querySelector('.read__fig')
  const topLine = v => {
    const f = figOf(v)
    if (narrow.matches) return f ? f.getBoundingClientRect().bottom + 14 : 16
    return main.getBoundingClientRect().top + 14
  }
  const probe = v => narrow.matches ? (figOf(v) ? topLine(v) + 90 : innerHeight * 0.3) : main.getBoundingClientRect().top + main.clientHeight * 0.32
  const active = v => {
    const y = probe(v), secs = v.querySelectorAll('.read__sec')
    let a = secs[0] || null
    for (const s of secs) { if (s.getBoundingClientRect().top <= y) a = s; else break }
    return a
  }
  const stepNow = v => [...v.querySelectorAll('.timeline__steps li')].findIndex(li => li.classList.contains('is-current'))
  const drive = (v, k) => { v.__k = k; const b = v.querySelector(`.timeline__steps [data-k="${k}"]`); if (b) b.click() }
  let lock = 0, lockT = 0
  const sync = () => {
    const v = cur()
    if (!v) return
    const a = active(v)
    nav.querySelectorAll('.toc [data-toc]').forEach(b => b.classList.toggle('is-on', !!a && b.dataset.toc === a.id))
    if (!a || Date.now() < lock || a.dataset.step == null) return
    const k = Number(a.dataset.step)
    if (stepNow(v) !== k) drive(v, k)
  }
  const goSec = sec => {
    const v = sec.closest('.view'), dy = sec.getBoundingClientRect().top - topLine(v)
    lock = Date.now() + 800
    clearTimeout(lockT)
    lockT = setTimeout(() => { lock = 0; sync() }, 820)
    ;(narrow.matches ? window : main).scrollBy({ top: dy, behavior: reduced.matches ? 'auto' : 'smooth' })
    nav.querySelectorAll('.toc [data-toc]').forEach(b => b.classList.toggle('is-on', b.dataset.toc === sec.id))
  }
  let raf = 0
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; sync() }) }
  main.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)

  nav.addEventListener('click', e => {
    const b = e.target.closest('[data-toc]')
    if (!b) return
    const sec = document.getElementById(b.dataset.toc), v = sec && sec.closest('.view')
    if (!sec || v.hidden) return
    if (sec.dataset.step != null) drive(v, Number(sec.dataset.step))
    goSec(sec)
    if (narrow.matches && matchMedia('(max-width:960px)').matches) { const m = document.querySelector('.menu-btn'); if (m) m.click() }
  })

  views.forEach(v => {
    new MutationObserver(() => { if (!v.hidden) requestAnimationFrame(() => { v.__k = stepNow(v); sync() }) }).observe(v, { attributes: true, attributeFilter: ['hidden'] })
    const tl = v.querySelector('.timeline')
    if (!tl) return
    new MutationObserver(() => {
      const k = stepNow(v)
      if (v.hidden || k < 0 || v.__k === k) return
      v.__k = k
      const sec = v.querySelector(`.read__sec[data-step="${k}"]`)
      if (sec && active(v) !== sec) goSec(sec)
    }).observe(tl, { subtree: true, attributes: true, attributeFilter: ['class'] })
  })
})()
