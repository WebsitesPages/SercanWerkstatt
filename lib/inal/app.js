import { asset } from './asset'
;(() => {
  const $ = (s) => document.querySelector(s),
    all = (s) => [...document.querySelectorAll(s)]
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const menu = $('#menu'),
    nav = $('#nav'),
    links = all('#nav a')
  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open))
    menu.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen')
    nav.classList.toggle('open', open)
  }
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')))
  document.addEventListener('click', (event) => {
    if (!menu.contains(event.target)) setMenu(false)
  })
  document.addEventListener('focusin', (event) => {
    if (!event.target.closest('.bar')) setMenu(false)
  })
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false)
      menu.focus()
    }
  })
  const targets = links.map((a) => $(a.hash))
  let marks = []
  function markCurrent() {
    const atBottom = Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight - 3
    const active = atBottom
      ? links.length - 1
      : Math.max(0, marks.filter((y) => y <= scrollY + innerHeight * 0.32).length - 1)
    links.forEach((a, i) => {
      if (i === active && !a.hasAttribute('aria-current')) a.setAttribute('aria-current', 'location')
      else if (i !== active) a.removeAttribute('aria-current')
    })
  }
  new ResizeObserver(() => {
    marks = targets.map((s) => s.offsetTop)
    markCurrent()
  }).observe(document.body)
  addEventListener('scroll', markCurrent, { passive: true })
  // Deep links bypass the scroll sequence, even on a long page.
  for (const a of all('a[href^="#"]')) {
    a.addEventListener('click', () => {
      setMenu(false)
      if (!reduced.matches && a.hash !== '#start') {
        const block = $(a.hash + ' .shell')
        block.animate(
          [
            { opacity: 0.55, translate: '0 10px' },
            { opacity: 1, translate: '0 0' },
          ],
          { duration: 420, easing: 'ease-out' },
        )
      }
    })
  }

  const options = all('.options details')
  const desktop = matchMedia('(min-width:851px)')
  const board = $('#service-photo')
  function selectService(item) {
    const src = item.querySelector('img').getAttribute('src')
    if (board.lastElementChild.getAttribute('src') === src) return
    const photo = new Image()
    photo.alt = ''
    photo.src = src
    board.append(photo)
    photo
      .decode()
      .catch(() => {})
      .then(async () => {
        if (photo !== board.lastElementChild) {
          photo.remove()
          return
        }
        if (!reduced.matches && desktop.matches) {
          const transition = photo.animate(
            [
              { opacity: 0.1, transform: 'scale(1.05)' },
              { opacity: 1, transform: 'scale(1)' },
            ],
            { duration: 450, easing: 'ease-out' },
          )
          await transition.finished.catch(() => {})
        }
        while (photo.previousElementSibling) photo.previousElementSibling.remove()
      })
  }
  for (const item of options) {
    item.querySelector('summary').addEventListener('click', (e) => {
      if (item.open && desktop.matches) e.preventDefault()
    })
    item.addEventListener('toggle', () => {
      if (!item.open) return
      options.forEach((other) => {
        if (other !== item) other.open = false
      })
      selectService(item)
      if (!desktop.matches && item.getBoundingClientRect().top < $('.top').offsetHeight)
        item.scrollIntoView({ block: 'start', behavior: reduced.matches ? 'instant' : 'smooth' })
    })
  }
  desktop.addEventListener('change', () => {
    setMenu(false)
    if (desktop.matches && !options.some((o) => o.open)) options[0].open = true
  })

  const catalog = [
    [8, 'Karosserie', 'BMW-Oldtimer', 'Silberner BMW-Oldtimer in der Werkstatt'],
    [4, 'Lack', 'Dachlackierung', 'Dach mit mehrfarbigem Lackverlauf'],
    [1, 'Felgen', 'Zweifarbige Felgen', 'Rote und schwarze Akzente auf einer Silberfelge'],
    ['cockpit', 'Aufbereitung', 'Innenraumpflege', 'Gereinigter Innenraum eines BMW mit hellem Leder'],
    [11, 'Lack', 'In der Lackierkabine', 'Abgeklebtes Fahrzeug vor der Lackierung'],
    [5, 'Karosserie', 'Ausbau der Seitenwand', 'Rechte Seite des BMW nach Ausbau der Seitenwand'],
    [9, 'Felgen', 'Glanzdrehen', 'Leichtmetallfelge auf einer Drehmaschine'],
    ['vorwaesche', 'Aufbereitung', 'Vorwäsche', 'Mercedes G-Klasse mit Reinigungsschaum'],
    [3, 'Karosserie', 'Einpassen des Blechs', 'Einpassen der neuen Seitenwand am BMW'],
    [7, 'Lack', 'Mattlack', 'Blaue und violette Mattlacke im Detail'],
    [
      'leder',
      'Aufbereitung',
      'Lederreinigung',
      'Unterschied zwischen den beiden Hälften eines Ledersitzes',
    ],
    [10, 'Felgen', 'Felgensatz', 'Aufgereihte Felgen in der Lackierkabine'],
    [6, 'Karosserie', 'Nach der Reparatur', 'Seitenwand in Wagenfarbe mit montierter Rückleuchte'],
  ]
  const photosById = new Map(
    catalog.map(([id, cat, title, alt]) => [
      String(id),
      {
        id: String(id),
        cat,
        title,
        alt,
        src: asset(typeof id === 'number' ? 'work' + id + '.webp' : 'projekte/' + id + '.webp'),
      },
    ]),
  )
  const steps = all('.steps button'),
    descriptions = all('.step-copy p')
  const casePhoto = $('#case-photo')
  function switchPhoto(container, id) {
    const img = container.querySelector('img')
    const info = photosById.get(id)
    img.alt = info.alt
    img.src = info.src
    container.dataset.photo = id
    if (!reduced.matches)
      img.animate(
        [
          { opacity: 0.4, transform: 'scale(1.035)' },
          { opacity: 1, transform: 'scale(1)' },
        ],
        { duration: 350, easing: 'ease-out' },
      )
  }
  steps.forEach((step, i) =>
    step.addEventListener('click', () => {
      steps.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)))
      descriptions.forEach((p, j) => (p.hidden = j !== i))
      switchPhoto(casePhoto, step.dataset.photo)
    }),
  )

  const viewer = $('#viewer'),
    frame = $('.frame')
  let current = 0,
    photos = []
  function showPhoto(i) {
    current = (i + photos.length) % photos.length
    const id = photos[current]
    switchPhoto(frame, id)
    $('#position').textContent = current + 1 + ' / ' + photos.length
    $('#viewer p').textContent = photosById.get(id).alt
  }
  function openViewer(list, id) {
    photos = list
    showPhoto(list.indexOf(id))
    viewer.showModal()
  }
  casePhoto.onclick = () =>
    openViewer(
      steps.map((b) => b.dataset.photo),
      casePhoto.dataset.photo,
    )

  const filters = all('.filters button'),
    track = $('#photos'),
    strip = $('.rail i')
  const backward = $('#backward'),
    forward = $('#forward')
  function updateStrip() {
    const w = track.clientWidth,
      total = track.scrollWidth,
      left = track.scrollLeft
    const end = total - w
    $('.pager').hidden = end <= 2
    if (end <= 2) return
    backward.disabled = left <= 1
    forward.disabled = left >= end - 1
    strip.style.width = (w / total) * 100 + '%'
    strip.style.transform = 'translateX(' + (Math.min(end, Math.max(left, 0)) / w) * 100 + '%)'
  }
  function filter(category) {
    for (const f of filters) f.setAttribute('aria-pressed', String(f.dataset.filter === category))
    const showModels = category === 'Alle' || category === 'Aufbereitung'
    $('.showroom').hidden = !showModels
    const group = [...photosById.values()].filter((info) => category === 'Alle' || info.cat === category)
    const list = group.map((x) => x.id)
    const items = group.map((info, i) => {
      const b = document.createElement('button')
      b.className = 'zoom'
      b.setAttribute('aria-haspopup', 'dialog')
      const img = new Image()
      img.loading = 'lazy'
      img.src = info.src
      img.alt = ''
      img.draggable = false
      const caption = document.createElement('b')
      caption.textContent = info.title
      const glyph = $('#case-photo span').cloneNode(true)
      b.append(img, caption, glyph)
      b.addEventListener('click', () => openViewer(list, info.id))
      if (!reduced.matches)
        b.animate(
          [
            { opacity: 0.2, translate: '0 12px' },
            { opacity: 1, translate: '0 0' },
          ],
          { duration: 320, delay: Math.min(i * 40, 160), easing: 'ease-out', fill: 'backwards' },
        )
      return b
    })
    track.dataset.size = list.length
    track.replaceChildren(...items)
    track.scrollLeft = 0
    $('#matches').textContent =
      category + ', ' + list.length + ' Werkstattfotos' + (showModels ? ' und zwei Rundumansichten' : '')
    updateStrip()
  }
  const stride = () => track.children[1].offsetLeft - track.children[0].offsetLeft
  function advance(direction) {
    const step = stride()
    const jump = Math.max(1, Math.floor((track.clientWidth + 4) / step))
    const anchor =
      direction > 0
        ? Math.floor((track.scrollLeft + 1) / step)
        : Math.ceil((track.scrollLeft - 1) / step)
    track.scrollTo({
      left: step * (anchor + jump * direction),
      behavior: reduced.matches ? 'instant' : 'smooth',
    })
  }
  forward.onclick = () => advance(1)
  backward.onclick = () => advance(-1)
  track.addEventListener('scroll', updateStrip, { passive: true })
  new ResizeObserver(updateStrip).observe(track)
  filters.forEach((btn) => (btn.onclick = () => filter(btn.dataset.filter)))
  all('a[href="#galerie"]').forEach((a) =>
    a.addEventListener('click', () => filter(a.dataset.category || 'Alle')),
  )
  filter('Alle')

  // Native swipe on touch screens, click-and-drag on a mouse.
  let pan = null,
    ignoreClick = false
  track.addEventListener('pointerdown', (e) => {
    ignoreClick = false
    if (e.pointerType !== 'mouse' || e.button !== 0 || track.scrollWidth <= track.clientWidth + 2) return
    pan = { x: e.clientX, left: track.scrollLeft, id: e.pointerId }
  })
  track.addEventListener('pointermove', (e) => {
    if (!pan || pan.id !== e.pointerId || !(e.buttons & 1)) return
    if (!ignoreClick && Math.abs(e.clientX - pan.x) < 5) return
    if (!ignoreClick) {
      track.setPointerCapture(pan.id)
      ignoreClick = true
      track.classList.add('moving-track')
    }
    track.scrollLeft = pan.left + pan.x - e.clientX
  })
  const release = () => {
    if (!pan) return
    pan = null
    if (!ignoreClick) return
    const point = track.scrollLeft
    const step = stride()
    track.classList.remove('moving-track')
    track.scrollTo({
      left: Math.round(point / step) * step,
      behavior: reduced.matches ? 'instant' : 'smooth',
    })
  }
  window.addEventListener('pointerup', release)
  window.addEventListener('pointercancel', release)
  track.addEventListener(
    'click',
    (e) => {
      if (ignoreClick && e.detail) {
        e.preventDefault()
        e.stopPropagation()
      }
    },
    true,
  )

  $('#prev').onclick = () => showPhoto(current - 1)
  $('#next').onclick = () => showPhoto(current + 1)
  viewer.onkeydown = (e) => {
    if (e.key === 'ArrowRight') showPhoto(current + 1)
    if (e.key === 'ArrowLeft') showPhoto(current - 1)
  }
  let touchStart
  frame.addEventListener(
    'touchstart',
    (e) => {
      touchStart = e.touches.length === 1 ? e.touches[0] : null
    },
    { passive: true },
  )
  frame.addEventListener(
    'touchend',
    (e) => {
      if (!touchStart) return
      const dx = e.changedTouches[0].clientX - touchStart.clientX,
        dy = e.changedTouches[0].clientY - touchStart.clientY
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) showPhoto(current - Math.sign(dx))
      touchStart = null
    },
    { passive: true },
  )
  all('[data-legal]').forEach(
    (button) => (button.onclick = () => $('#' + button.dataset.legal).showModal()),
  )
  all('dialog').forEach((dialog) => {
    dialog.querySelector('.exit').onclick = () => dialog.close()
    dialog.addEventListener('click', (e) => {
      if (e.target !== dialog) return
      const r = dialog.getBoundingClientRect()
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        dialog.close()
    })
  })

  if (!reduced.matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue
          target.animate(
            [
              { opacity: 0.25, translate: '0 22px' },
              { opacity: 1, translate: '0 0' },
            ],
            { duration: 550, easing: 'cubic-bezier(.15,.55,.3,1)' },
          )
          observer.unobserve(target)
        }
      },
      { threshold: 0.04 },
    )
    all('.offerings,.workshop,.showroom,.contact-grid').forEach((el) => observer.observe(el))
  }
})()
