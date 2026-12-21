import { asset } from './asset'
;(() => {
  'use strict'
  const $ = (s, root = document) => root.querySelector(s)
  const all = (s, root = document) => [...root.querySelectorAll(s)]
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x))
  const wrap = (index, length) => ((index % length) + length) % length
  const enter = (element, threshold, callback, rootMargin = '0px') => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || entry.intersectionRatio < threshold) return
        observer.disconnect()
        callback()
      },
      { threshold, rootMargin },
    )
    observer.observe(element)
  }
  const decode = (img) => img.decode().catch(() => undefined)
  const ready = (p) => {
    p.loading = 'eager'
    return decode(p)
  }
  const preload = (src, alt = '') => {
    const img = new Image()
    img.draggable = false
    img.alt = alt
    img.src = asset(src)
    return img
  }
  enter($('.process'), 0.12, () => $('.process').classList.add('in'))

  // Horizontal drag leaves vertical scrolling and pinch zoom to the browser.
  function gesture(element, onStart, onDrag, onTap) {
    let drag
    element.addEventListener('pointerdown', (e) => {
      if (!e.isPrimary || e.button !== 0 || drag) return
      const bounds = element.getBoundingClientRect()
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, bounds, active: false }
      element.setPointerCapture(e.pointerId)
      onStart(e)
    })
    element.addEventListener('pointermove', (e) => {
      if (!drag || drag.id !== e.pointerId) return
      const dx = e.clientX - drag.x,
        dy = e.clientY - drag.y
      if (!drag.active && (Math.abs(dx) < 3 || Math.abs(dy) > Math.abs(dx))) return
      drag.active = true
      onDrag(dx / drag.bounds.width, (e.clientX - drag.bounds.left) / drag.bounds.width)
    })
    element.addEventListener('pointerup', (e) => {
      if (!drag || drag.id !== e.pointerId) return
      const { active, x, y, bounds } = drag
      drag = null
      if (active) onDrag((e.clientX - x) / bounds.width, (e.clientX - bounds.left) / bounds.width)
      else if (Math.hypot(e.clientX - x, e.clientY - y) < 10)
        onTap((e.clientX - bounds.left) / bounds.width)
    })
    for (const event of ['pointercancel', 'lostpointercapture'])
      element.addEventListener(event, (e) => {
        if (drag?.id === e.pointerId) drag = null
      })
  }

  // The actual comparison or model view moves into the dialog so its position survives resizing.
  const large = $('#focus-photo'),
    mount = $('#focus-target')
  let enlarged = null
  function refreshView() {
    if (!enlarged) return
    $('#focus-title').textContent = enlarged.title()
    $('p', large).textContent = enlarged.caption()
  }
  function allowLarge(node, title, caption, move) {
    const button = $('.enlarge', node)
    button.addEventListener('click', () => {
      enlarged = { node, button, parent: node.parentElement, title, caption, move }
      mount.replaceChildren(node)
      refreshView()
      large.showModal()
    })
  }
  large.addEventListener('close', () => {
    if (!enlarged) return
    const { parent, node, button } = enlarged
    parent.append(node)
    enlarged = null
    button.focus({ preventScroll: true })
  })
  $('#focus-prev').onclick = () => enlarged.move(-1)
  $('#focus-next').onclick = () => enlarged.move(1)
  large.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.target.matches('input,[role=slider]')) return
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault()
      enlarged.move(e.key === 'ArrowLeft' ? -1 : 1)
    }
  })

  // One fixed divider across two independently cropped photographs.
  const comparison = $('#comparison'),
    split = $('.split'),
    slider = $('input', split)
  const jobs = all('.jobs button'),
    before = $('.tag-left', split),
    after = $('.tag-right', split)
  const subjects = [
    { name: 'BMW 5er', cut: 61 },
    {
      name: 'Tür und Radlauf',
      cut: 64,
      alt: [
        'Eingedrückte rechte Fondtür und verformter Radlauf',
        'Reparierte Tür und lackierter Radlauf hinten rechts',
      ],
    },
    {
      name: 'Fußraum',
      cut: 50,
      alt: ['Schmutz auf der Fußmatte und dem Fahrzeugteppich', 'Fußraum nach der Innenreinigung'],
    },
  ]
  let subject = 0,
    displayed = 0,
    cut = 61,
    sweep = 0,
    started = false,
    margin = 17
  new ResizeObserver(([entry]) => {
    if (entry.contentRect.width) margin = clamp(9500 / entry.contentRect.width, 12, 30)
  }).observe(split)
  const pairs = [$('.pair')]
  function loadPair(i) {
    if (pairs[i]) return pairs[i]
    const key = jobs[i].dataset.job
    const pair = document.createElement('div'),
      first = document.createElement('div')
    pair.className = 'pair'
    pair.dataset.job = key
    first.className = 'before'
    first.append(preload('projekte/' + key + '-vorher.webp', subjects[i].alt[0]))
    pair.append(preload('projekte/' + key + '-nachher.webp', subjects[i].alt[1]), first)
    pairs[i] = pair
    return pair
  }
  function position(value) {
    cut = clamp(value, 0, 100)
    split.style.setProperty('--cut', cut + '%')
    const rounded = Math.round(cut)
    slider.value = rounded
    slider.setAttribute('aria-valuetext', rounded + ' % vorher, ' + (100 - rounded) + ' % nachher')
    before.style.opacity = cut < margin ? 0 : 1
    after.style.opacity = cut > 100 - margin ? 0 : 1
  }
  function stop() {
    started = true
    cancelAnimationFrame(sweep)
  }
  function easeCut(steps, ms) {
    cancelAnimationFrame(sweep)
    if (reduce.matches) {
      position(steps.at(-1))
      return
    }
    const start = performance.now()
    function draw(now) {
      const p = clamp((now - start) / ms, 0, 1) * (steps.length - 1)
      const n = Math.min(steps.length - 2, Math.floor(p))
      const smooth = 0.5 - 0.5 * Math.cos(Math.PI * (p - n))
      position(steps[n] + (steps[n + 1] - steps[n]) * smooth)
      if (p < steps.length - 1) sweep = requestAnimationFrame(draw)
    }
    sweep = requestAnimationFrame(draw)
  }
  async function select(i) {
    subject = wrap(i, subjects.length)
    stop()
    const requested = subject
    const pair = loadPair(requested)
    jobs.forEach((b, j) => b.setAttribute('aria-pressed', String(j === requested)))
    await Promise.all(all('img', pair).map(ready))
    if (requested !== subject) return
    if (displayed !== requested) {
      pairs[displayed].replaceWith(pair)
      displayed = requested
      if (!reduce.matches)
        pair.animate([{ opacity: 0.55 }, { opacity: 1 }], { duration: 270, easing: 'ease-out' })
    }
    slider.setAttribute('aria-label', subjects[displayed].name + ' vor und nach der Arbeit vergleichen')
    easeCut([cut, subjects[displayed].cut], 300)
    refreshView()
  }
  jobs.forEach((b, i) => (b.onclick = () => select(i)))
  for (const a of all('[data-example]'))
    a.addEventListener('click', () => select(jobs.findIndex((b) => b.dataset.job === a.dataset.example)))
  for (const a of all('a[href="#vergleich"]:not([data-example])'))
    a.addEventListener('click', () => {
      if (subject !== 0) select(0)
    })
  slider.addEventListener('input', () => {
    stop()
    position(slider.valueAsNumber)
  })
  slider.addEventListener('keydown', stop)
  gesture(
    split,
    (e) => {
      stop()
      if (e.pointerType === 'mouse') slider.focus({ preventScroll: true })
    },
    (_, x) => position(100 * x),
    (x) => easeCut([cut, clamp(x * 100, 0, 100)], 250),
  )
  position(cut)
  enter(
    comparison,
    0,
    () => {
      all('img', pairs[0]).forEach(ready)
    },
    '700px 0px',
  )
  enter(comparison, 0.26, async () => {
    await Promise.all(all('img', pairs[0]).map(ready))
    if (!started) {
      started = true
      easeCut([61, 84, 24, 61], 2200)
    }
    if (!navigator.connection?.saveData) subjects.forEach((s, i) => loadPair(i))
  })
  allowLarge(
    comparison,
    () => 'Vorher & Nachher',
    () => subjects[displayed].name,
    (step) => select(subject + step),
  )

  // Each camera angle is a separate photo in clockwise order.
  for (const model of all('.turntable')) {
    const control = $('.angles', model),
      orbit = $('.orbit', model),
      dots = $('.dots', model)
    const count = Number(model.dataset.total)
    const title = $('h3', model).textContent
    const labels =
      model.dataset.vehicle === 'audi'
        ? [
            'vorne rechts',
            'rechte Seite',
            'hinten rechts',
            'Heck',
            'hinten links',
            'linke Seite',
            'vorne links',
          ]
        : ['vorne rechts', 'hinten rechts', 'hinten links', 'linke Seite', 'vorne links']
    const frames = [$('img', control)]
    const caption = () => angle + 1 + ' / ' + count
    let angle = 0,
      origin = 0,
      active = 0
    function frame(i) {
      return (frames[i] ??= preload(
        'projekte/' + model.dataset.vehicle + (i + 1) + '.webp',
        title + ', ' + labels[i],
      ))
    }
    function prepare() {
      for (let i = 0; i < count; i++) frame(i)
    }
    async function turn(i) {
      orbit.classList.add('touched')
      if (wrap(i, count) === angle && angle === active) return
      angle = wrap(i, count)
      const next = angle,
        img = frame(next)
      if (!img.complete) await ready(img)
      if (next !== angle || !img.naturalWidth) return
      if (active !== next) {
        control.replaceChildren(img)
        active = next
      }
      control.setAttribute('aria-valuenow', String(next + 1))
      control.setAttribute('aria-valuetext', labels[next] + ', Ansicht ' + (next + 1) + ' von ' + count)
      all('button', dots).forEach((b, n) => b.setAttribute('aria-pressed', String(n === next)))
      $('.angle-count', model).textContent = caption()
      refreshView()
    }
    labels.forEach((label, i) => {
      const b = document.createElement('button')
      b.setAttribute('aria-label', title + ', ' + label)
      b.setAttribute('aria-pressed', String(i === 0))
      b.addEventListener('click', () => turn(i))
      dots.append(b)
    })
    gesture(
      control,
      (e) => {
        origin = angle
        prepare()
        if (e.pointerType === 'mouse') control.focus({ preventScroll: true })
      },
      (dx) => turn(origin - Math.round(dx * count * 1.17)),
      (x) => turn(angle + (x < 0.5 ? -1 : 1)),
    )
    control.addEventListener('keydown', (e) => {
      const keys = {
        ArrowLeft: angle - 1,
        ArrowRight: angle + 1,
        ArrowUp: angle + 1,
        ArrowDown: angle - 1,
        Home: 0,
        End: count - 1,
      }
      if (!(e.key in keys)) return
      e.preventDefault()
      turn(keys[e.key])
    })
    enter(
      model,
      0,
      () => {
        if (!navigator.connection?.saveData) prepare()
      },
      '400px 0px',
    )
    allowLarge(
      orbit,
      () => title,
      caption,
      (step) => turn(angle + step),
    )
  }
})()
