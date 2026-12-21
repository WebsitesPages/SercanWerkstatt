import { createSkin, insideUV } from './mesh'
import { asset } from './asset'
const lid = document.getElementById('hood'),
  ctx = lid.getContext('2d'),
  texture = document.getElementById('closed')
const skin = createSkin(),
  inside = new Image()
inside.src = asset('inside.webp?v=blau')
let lastAngle = -1

export function renderHood(f) {
  // Lock the seated hood to the complete photograph, even after tiny scroll increments.
  if (f <= 0.06) f = 0
  if (!texture.naturalWidth || !document.getElementById('base').naturalWidth || lastAngle === f) return
  lid.parentElement.classList.toggle('moving', f > 0)
  const lift = Math.max(0, Math.min(1, (f - 0.06) / 0.024))
  lid.parentElement.style.setProperty('--lift', lift * lift * (3 - 2 * lift))
  lastAngle = f
  const c = ctx,
    k = lid.width / 1100
  c.setTransform(k, 0, 0, k, 0, 0)
  c.clearRect(0, 0, 1100, 620)
  if (!f) {
    if (skin) skin(null, null, false, 0)
    return
  }
  // Local coordinates along the hinge and from the hinge to the leading edge.
  const a = ((f - 0.06) / 0.94) * 1.14
  function project(u, v, angle = a) {
    const x = 489 + 328 * u,
      y = 274 + 16 * u - 7 * Math.sin(Math.PI * u)
    const reach = v * (288 + 43 * Math.sin(Math.PI * u) + u * 18)
    const rise = (10 + 16 * Math.sin(Math.PI * u)) * Math.sin(v * Math.PI) - v * v * 23
    const forward = reach * Math.cos(angle) - rise * Math.sin(angle),
      up = rise * Math.cos(angle) + reach * Math.sin(angle)
    const depth = 1 / (1 - (forward - reach) * 0.0004)
    const X = x - v * (196 - 35 * u) - 28 * Math.sin(v * Math.PI) * (1 - u) + 0.54 * (reach - forward)
    const Y =
      y + v * (64 + 12 * u + 26 * Math.sin(Math.PI * u)) + 6 * v * angle + 0.29 * (forward - reach) - up
    return [550 + (X - 550) * depth, 280 + (Y - 280) * depth]
  }
  function poly(pts, fill, stroke, width = 1) {
    c.beginPath()
    pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)))
    if (fill) {
      c.closePath()
      c.fillStyle = fill
      c.fill()
    }
    if (stroke) {
      c.lineWidth = width
      c.strokeStyle = stroke
      c.stroke()
    }
  }
  const edge = (u, v, U, V) =>
    Array.from({ length: 25 }, (_, i) => project(u + ((U - u) * i) / 24, v + ((V - v) * i) / 24))
  const shape = (l, t, r, b) => [
    ...edge(l, t, r, t),
    ...edge(r, t, r, b),
    ...edge(r, b, l, b),
    ...edge(l, b, l, t),
  ]
  const outline = shape(0, 0, 1, 1)
  c.save()
  c.beginPath()
  c.moveTo(295, 359)
  c.quadraticCurveTo(367, 296, 490, 273)
  c.lineTo(814, 290)
  c.lineTo(657, 387)
  c.lineTo(566, 398)
  c.closePath()
  c.clip()
  c.fillStyle = 'rgba(0,0,0,' + 0.72 * (1 - f) + ')'
  c.fillRect(240, 260, 630, 160)
  c.restore()
  // The badge belongs to the moving panel. Keep only the latch above the kidney grilles.
  c.save()
  c.beginPath()
  c.moveTo(405, 372)
  c.lineTo(459, 373)
  c.lineTo(459, 390)
  c.lineTo(436, 394)
  c.lineTo(422, 395)
  c.lineTo(406, 389)
  c.closePath()
  c.clip()
  const lip = c.createLinearGradient(0, 372, 0, 395)
  lip.addColorStop(0, '#101114')
  lip.addColorStop(0.58, '#26282d')
  lip.addColorStop(0.72, '#090a0d')
  lip.addColorStop(0.78, '#214e8e')
  lip.addColorStop(1, '#2866ab')
  c.fillStyle = lip
  c.fillRect(404, 371, 56, 25)
  c.fillStyle = '#08090c'
  c.fillRect(423, 375, 14, 7)
  c.restore()
  // The folded edge stays visible around both faces of the painted hood.
  const paint = c.createLinearGradient(380, 0, 800, 230)
  ;['#477dd0', '#0b244c', '#214f94', '#061630', '#2f62ad'].forEach((col, i) =>
    paint.addColorStop(i / 4, col),
  )
  for (let u of [0.035, 0.965]) {
    const anchor = u < 0.5 ? [370, 330] : [677, 354],
      end = project(u, 0.43)
    poly([anchor, end], null, '#050609', 5)
    poly([anchor, end], null, '#b4b8c2', 1.8)
    poly([anchor, anchor.map((p, i) => (p + end[i]) / 2)], null, '#24272d', 4)
  }
  poly(
    outline.map(([x, y]) => [x, y + 5]),
    '#0a2147',
    '#040b16',
    1.6,
  )
  poly(outline, paint, '#4275bd', 2)
  if (skin && inside.naturalWidth) {
    skin(project, f > 0.295 ? inside : texture, f > 0.295, f)
    return
  }
  const back = f > 0.295 && inside.naturalWidth
  if (f < 0.48 || back) {
    c.save()
    c.beginPath()
    outline.forEach(([x, y]) => c.lineTo(x, y))
    c.closePath()
    c.clip()
    const src = back ? inside : texture
    const W = src.naturalWidth,
      H = src.naturalHeight
    // Sample the same panel coordinates as the WebGL renderer.
    function facet(P, Q, R) {
      const [[x, y], [X, Y], [z, w]] = [P, Q, R].map((pt) => {
        if (!back) return project(...pt, 0)
        const [s, t] = insideUV(...pt)
        return [s * 1100, t * 619]
      })
      const [[i, j], [m, n], [o, p]] = [P, Q, R].map((pt) => project(...pt))
      const det = (X - x) * (w - y) - (z - x) * (Y - y)
      if (Math.abs(det) < 0.01) return
      const A = ((m - i) * (w - y) - (o - i) * (Y - y)) / det,
        B = ((n - j) * (w - y) - (p - j) * (Y - y)) / det,
        C = ((o - i) * (X - x) - (m - i) * (z - x)) / det,
        D = ((p - j) * (X - x) - (n - j) * (z - x)) / det
      const cx = (i + m + o) / 3,
        cy = (j + n + p) / 3
      c.save()
      c.beginPath()
      for (let [s, t] of [
        [i, j],
        [m, n],
        [o, p],
      ])
        c.lineTo(s + (s - cx) * 0.055, t + (t - cy) * 0.055)
      c.closePath()
      c.clip()
      c.transform(A, B, C, D, i - x * A - y * C, j - x * B - y * D)
      const left = Math.min(x, X, z) - 5,
        top = Math.min(y, Y, w) - 5,
        width = Math.max(x, X, z) - left + 5,
        height = Math.max(y, Y, w) - top + 5
      c.drawImage(
        src,
        (left * W) / 1100,
        (top * H) / 619,
        (width * W) / 1100,
        (height * H) / 619,
        left,
        top,
        width,
        height,
      )
      c.restore()
    }
    for (let y = 0; y < 5; y++)
      for (let x = 0; x < 9; x++) {
        const L = [x / 9, y / 5],
          R = [(x + 1) / 9, y / 5],
          B = [x / 9, (y + 1) / 5],
          T = [(x + 1) / 9, (y + 1) / 5]
        facet(L, R, B)
        facet(R, B, T)
      }
    c.fillStyle = 'rgba(0,0,0,' + (back ? 0.5 - 0.28 * f : 0.6 * f) + ')'
    c.fillRect(0, 0, 1100, 619)
    c.restore()
  }
  if (!back && f > 0.24) {
    c.globalAlpha = Math.min(1, (f - 0.24) / 0.16)
    poly(outline, paint, '#4275bd', 2)
    poly(shape(0.045, 0.07, 0.955, 0.94), '#091f43', '#3261a5', 2)
    poly(shape(0.1, 0.13, 0.9, 0.87), '#090b0e', '#020305', 5)
    for (const u of [0.09, 0.91]) {
      poly(edge(u, 0.08, u, 0.91), null, '#1e4885', 5)
      for (let v of [0.18, 0.52, 0.79]) {
        let [x, y] = project(u, v)
        c.beginPath()
        c.arc(x, y, 2, 0, 7)
        c.fillStyle = '#777b80'
        c.fill()
      }
    }
    for (const u of [0.21, 0.66]) poly(shape(u, 0.52, u + 0.14, 0.625), '#020407', '#33383d', 2)
    poly(edge(0.47, 0.956, 0.53, 0.956), null, '#aaa', 4)
    c.globalAlpha = 1
  }
}

export { inside }
export function resetHood() {
  lastAngle = -1
}
