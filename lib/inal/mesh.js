// Fit the curved rim of the inner panel to the mesh without sampling its black backdrop.
export function insideUV(u, v) {
  const side = Math.abs(2 * u - 1)
  const inset = 0.004 + 0.019 * v ** 3 + 0.017 * (1 - v) ** 8
  const recess = Math.max(0, 1 - Math.abs(side - 0.45) / 0.23)
  const front = 0.004 + 0.096 * side ** 4 + 0.025 * recess
  const hinge = 0.972 + 0.018 * side ** 3
  return [inset + u * (1 - 2 * inset), hinge * (1 - v) + front * v]
}

// The bonnet is a curved grid. Front and back skins share the same hinge axis.
export function createSkin() {
  const canvas = document.createElement('canvas')
  canvas.width = 1380
  canvas.height = 777
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, preserveDrawingBuffer: true })
  if (!gl) return null
  const program = gl.createProgram()
  function attach(type, src) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, src)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  attach(
    gl.VERTEX_SHADER,
    'attribute vec4 data;varying vec2 uv;void main(){uv=data.zw;gl_Position=vec4(data.x/550.-1.,1.-data.y/309.5,0.,1.);}',
  )
  attach(
    gl.FRAGMENT_SHADER,
    'precision mediump float;uniform sampler2D skin;uniform float light;varying vec2 uv;void main(){gl_FragColor=vec4(texture2D(skin,uv).rgb*light,1.);}',
  )
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)
  const attr = gl.getAttribLocation(program, 'data'),
    light = gl.getUniformLocation(program, 'light')
  const geo = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, geo)
  gl.enableVertexAttribArray(attr)
  gl.vertexAttribPointer(attr, 4, gl.FLOAT, false, 0, 0)
  const textures = new Map()
  const N = 32,
    M = 18,
    coords = new Float32Array((N + 1) * (M + 1) * 4),
    faces = []
  for (let j = 0; j < M; j++)
    for (let i = 0; i < N; i++) {
      const n = j * (N + 1) + i
      faces.push(n, n + 1, n + N + 1, n + N + 1, n + 1, n + N + 2)
    }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(faces), gl.STATIC_DRAW)
  canvas.id = 'skin'
  document.querySelector('#hood').after(canvas)
  return function (project, img, inside, f) {
    gl.clear(gl.COLOR_BUFFER_BIT)
    if (!f || !img.naturalWidth) return
    if (!textures.has(img)) {
      const tex = gl.createTexture()
      textures.set(img, tex)
      gl.bindTexture(gl.TEXTURE_2D, tex)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
      for (let p of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
        gl.texParameteri(gl.TEXTURE_2D, p, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    }
    gl.bindTexture(gl.TEXTURE_2D, textures.get(img))
    let k = 0
    for (let j = 0; j <= M; j++)
      for (let i = 0; i <= N; i++) {
        const u = i / N,
          v = j / M,
          [x, y] = project(u, v)
        const [s, t] = inside ? insideUV(u, v) : project(u, v, 0)
        coords[k++] = x
        coords[k++] = y
        coords[k++] = inside ? s : s / 1100
        coords[k++] = inside ? t : t / 619
      }
    gl.uniform1f(light, inside ? 0.48 + 0.34 * f : 1 - 0.65 * f)
    gl.bufferData(gl.ARRAY_BUFFER, coords, gl.DYNAMIC_DRAW)
    gl.drawElements(gl.TRIANGLES, faces.length, gl.UNSIGNED_SHORT, 0)
  }
}
