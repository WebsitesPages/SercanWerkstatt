import { inside, renderHood, resetHood } from './hood'
;(() => {
  const find = (selector) => document.querySelector(selector)
  const area = find('#start'),
    stage = find('.stage'),
    copy = find('.copy')
  const label = find('.copy .label'),
    heading = find('h1'),
    body = find('.copy p')
  const car = find('.car'),
    impact = find('#impact'),
    primer = find('#primer')
  const reflection = find('.reflection'),
    brake = find('#brake'),
    wheel = find('.wheel')
  const shade = find('.arch-shadow'),
    oil = find('#oil'),
    flow = find('#flow')
  const drop = find('.drop'),
    progress = find('.ruler i')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const scenes = [
    [0, label.textContent, heading.innerHTML, body.textContent],
    [
      0.46,
      'Unfallinstandsetzung',
      'Nach dem<br><em>Unfall.</em>',
      'Wir prüfen, welche Teile wir richten können. Bei Bedarf vermessen wir Achsen und Rahmen.',
    ],
    [
      1.87,
      'Fahrzeuglackierung',
      'Neuer<br><em>Lack.</em>',
      'Damit die lackierte Tür zum Kotflügel passt, messen wir den Farbton direkt am Fahrzeug.',
    ],
    [
      3.0,
      'Inspektion & Wartung',
      'Unter der<br><em>Haube.</em>',
      'Leuchtet eine Warnlampe, lesen wir den Fehlerspeicher aus und suchen die Ursache.',
    ],
    [
      4.1,
      'Reifenwechsel & Felgenreparatur',
      'Felgen &<br><em>Reifen.</em>',
      'Wir wechseln Ihre Räder und prüfen die Felgen. Fragen zur Einlagerung klären wir telefonisch.',
    ],
    [
      5.06,
      'Bremsenservice',
      'Scheiben &<br><em>Beläge.</em>',
      'Wir prüfen die Bremsbeläge und messen die Dicke der Bremsscheiben.',
    ],
    [
      6.02,
      'Ölwechsel',
      'Öl &amp;<br><em>Filter.</em>',
      'Wir lassen das Altöl ab, wechseln den Filter und füllen das vom Hersteller freigegebene Öl ein.',
    ],
  ]
  let span,
    wheelWidth,
    width,
    height,
    cw,
    ch,
    cx,
    cy,
    dx,
    dy,
    portrait,
    selected = 0
  let t = 0,
    target = 0,
    last = 0,
    frame = 0
  const end = 6.91
  const clamp = (x) => Math.min(1, Math.max(0, x))
  const ease = (x) => x * x * (3 - 2 * x)
  const phase = (a, b) => ease(clamp((t - a) / (b - a)))
  const mix = (a, b, p) => a + (b - a) * p

  function textForScene(index) {
    if (index === selected) return
    selected = index
    const [, category, title, text] = scenes[index]
    label.textContent = category
    heading.innerHTML = title
    body.textContent = text
    stage.classList.toggle('detail-view', index !== 0)
    stage.classList.toggle('lacquer', index === 2)
    // Finish the text reveal even if the user rests between two scenes.
    if (!reduced.matches && copy.animate) {
      copy.getAnimations().forEach((a) => a.cancel())
      copy.animate(
        [
          { opacity: 0.06, translate: '0 ' + (target < t ? -11 : 11) + 'px' },
          { opacity: 1, translate: '0 0' },
        ],
        { duration: 285, easing: 'cubic-bezier(.15,.55,.3,1)' },
      )
    }
  }

  function draw() {
    let n = 0
    while (n < scenes.length - 1 && t >= scenes[n + 1][0]) n++
    textForScene(n)
    stage.classList.toggle('collision', t > 0.18 && t < 2.08)
    progress.style.transform = 'scaleX(' + t / end + ')'

    const damage = phase(0.15, 0.74),
      repair = phase(1.02, 1.58)
    const closeUp = phase(0.05, 0.81) * (1 - phase(1.62, 2.25))
    const paint = phase(1.96, 2.53),
      focus = phase(2.73, 3.52)
    const hood = phase(2.9, 3.44) * (1 - phase(3.62, 4.0))
    const zoom = phase(4.035, 4.61),
      axle = phase(4.48, 4.82)
    const pull = phase(4.98, 5.49),
      draining = phase(5.78, 6.27)
    const sx = portrait ? (height < 700 ? 0.42 : 0.67) : Math.min(1.04, (1.77 * height) / width)
    let scale = 1 + (portrait ? 0.26 : 0.32) * focus + closeUp * sx
    let x = (dx - cx - (portrait ? 0 : width * 0.025)) * focus
    let y = (dy - cy + 0.095 * ch * scale) * focus
    x += closeUp * (dx - cx - 0.093 * cw * scale)
    y += closeUp * (dy - cy - 0.189 * ch * scale)

    // Keep the hub at the same point during the move to the wheel detail.
    const diameter = Math.min(height * (portrait ? 0.38 : 0.63), width * 0.71)
    scale = mix(scale, diameter / (0.335 * ch), zoom)
    x = mix(x, dx - cx - 0.21 * cw * scale, zoom)
    y = mix(y, dy - cy - 0.28 * ch * scale, zoom)
    car.style.transform = 'translate3d(' + x + 'px,calc(-50% + ' + y + 'px),0) scale(' + scale + ')'
    car.style.opacity = 1 - phase(4.46, 4.75)
    renderHood(hood)
    impact.style.opacity = damage * (1 - repair ** 12)
    if (damage > 0 && repair < 1) {
      const seam = repair * 42 + 38
      impact.style.setProperty('--seam', seam + '%')
    }
    // The paint follows the body from nose to tail, then stays on for service.
    const line = paint * 128 - 8
    primer.style.clipPath = 'polygon(' + line + '% 0,150% 0,150% 100%,' + (line - 17) + '% 100%)'
    primer.style.visibility = paint >= 1 ? 'hidden' : 'visible'
    reflection.style.transform = 'translate3d(' + (line - 17) / 0.12 + '%,0,0) skewX(-17deg)'
    reflection.style.opacity = 0.65 * Math.sin(Math.PI * paint)

    // The transparent wheel sits over the brake and lifts off the hub.
    const centerX = (cx + x + 0.21 * cw * scale - dx) * (1 - axle)
    const centerY = (cy + y + 0.28 * ch * scale - dy) * (1 - axle)
    const frontScale =
      mix((0.335 * ch * scale) / (wheelWidth * 0.94), 1, axle) + 0.07 * pull + 0.14 * draining
    const tilt = (1 - axle) * 6.5
    const circleScale = mix(0.51, 1, axle)
    brake.style.opacity = phase(4.36, 4.53) * (1 - draining)
    brake.style.transform =
      'translate3d(calc(-50% + ' +
      centerX +
      'px),calc(-52% + ' +
      centerY +
      'px),0) rotate(' +
      tilt +
      'deg) scale(' +
      frontScale * circleScale +
      ',' +
      frontScale +
      ')'
    if (t >= 4.3 && t < 5) {
      const radius = 46 + 26 * axle
      brake.style.clipPath = 'circle(' + radius + '% at 50% 52%)'
    } else brake.style.clipPath = 'none'
    const clear = phase(5.05, 5.49)
    wheel.style.transform =
      'perspective(1200px) translate3d(' +
      clear * 88 +
      '%,' +
      clear * 10 +
      '%,' +
      pull * 158 +
      'px) rotateY(' +
      -27 * pull +
      'deg) rotateZ(' +
      clear * 14 +
      'deg)'
    wheel.style.opacity = 1 - phase(5.16, 5.49)
    shade.style.opacity = (0.82 - 0.37 * axle) * (1 - pull)
    oil.style.opacity = draining
    oil.style.transform = 'translate3d(-50%,-50%,0) scale(' + (1.13 - 0.13 * draining) + ')'
    const fall = clamp((t - 6.1) / 0.4)
    flow.style.clipPath = 'inset(' + (34 + 66 * fall * fall) + '% 43% 0)'
    drop.style.top = 32 + 66 * fall * fall + '%'
    drop.style.opacity = phase(6.11, 6.17) * (1 - phase(6.41, 6.5))
    const bulb = 1.1 - 0.6 * fall
    drop.style.transform = 'scale(' + bulb + ')'
    oil.style.setProperty('--stream', phase(6.48, 6.57))
    oil.classList.toggle('pouring', t > 6.31)
  }

  function tick(now) {
    const ms = Math.min(48, Math.max(1, now - last))
    last = now
    // Keep a light damping on a mouse wheel, but follow a flick or anchor jump.
    const distance = Math.abs(target - t)
    t =
      distance > 1.3 || distance < 0.0004
        ? target
        : mix(t, target, 1 - Math.exp(-ms / (distance > 0.4 ? 48 : 72)))
    draw()
    frame = t === target ? 0 : requestAnimationFrame(tick)
  }
  function position() {
    return reduced.matches ? 0 : clamp(scrollY / span) * end
  }
  function update() {
    target = position()
    if (!frame && target !== t) {
      last = performance.now() - 16
      frame = requestAnimationFrame(tick)
    }
  }
  function measure() {
    height = stage.offsetHeight
    width = stage.offsetWidth
    portrait = width / height <= 1.2
    span = Math.max(1, area.offsetHeight - height)
    cw = car.offsetWidth
    ch = car.offsetHeight
    cx = car.offsetLeft + cw / 2
    cy = car.offsetTop
    dx = brake.offsetLeft
    dy = brake.offsetTop
    wheelWidth = brake.offsetWidth
    t = target = position()
    draw()
  }
  const layout = new ResizeObserver(measure)
  layout.observe(stage)
  layout.observe(area)
  addEventListener('scroll', update, { passive: true })
  addEventListener('pageshow', measure)
  addEventListener('load', measure)
  reduced.addEventListener('change', measure)
  for (const image of [find('#base'), find('#closed'), inside]) {
    image.addEventListener('load', () => {
      resetHood()
      measure()
    })
  }
  measure()
})()
