// Adapted from React Bits, Specular Button (MIT), David Haz.
export function specular(canvas: HTMLCanvasElement) {
  const button = canvas.parentElement!
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
  })
  if (!gl) {
    canvas.hidden = true
    return
  }
  let PAD = 24,
    VS = '#version 300 es\nin vec2 aPosition;\nvoid main() {\n  gl_Position = vec4(aPosition, 0.0, 1.0);\n}',
    FS =
      '#version 300 es\nprecision highp float;\nuniform vec2 uCenter;\nuniform vec2 uHalf;\nuniform float uRadius;\nuniform float uPx;\nuniform float uSpot;\nuniform vec2 uEntry;\nuniform vec3 uLineColor;\nuniform vec3 uBaseColor;\nuniform float uIntensity;\nuniform vec2 uWindow;\nuniform float uThickness;\nuniform float uGlow;\nout vec4 outColor;\n\nfloat roundedBox(vec2 p, vec2 b, float r) {\n  vec2 q = abs(p) - b + r;\n  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;\n}\n\nfloat loopPosition(vec2 p, vec2 b, float r) {\n  vec2 inner = b - r;\n  float arc = 1.5707963 * r;\n  float quarter = inner.x + inner.y + arc;\n  vec2 a = abs(p);\n  vec2 q = a - inner;\n  float s = q.x > 0.0 && q.y > 0.0\n    ? inner.y + atan(q.y, q.x) * r\n    : (q.x > q.y ? min(a.y, inner.y) : inner.y + arc + inner.x - min(a.x, inner.x));\n  if (p.x < 0.0) s = p.y >= 0.0 ? 2.0 * quarter - s : 2.0 * quarter + s;\n  else if (p.y < 0.0) s = 4.0 * quarter - s;\n  return s / max(4.0 * quarter, 0.0001);\n}\n\nfloat lobe(float position, float center) {\n  float gap = abs(fract(position - center + 0.5) - 0.5);\n  return 1.0 - smoothstep(uWindow.x, uWindow.x + uWindow.y, gap);\n}\n\nvoid main() {\n  vec2 p = gl_FragCoord.xy - uCenter;\n  float d = roundedBox(p, uHalf, uRadius);\n  float position = loopPosition(p, uHalf, uRadius);\n  float key = lobe(position, uSpot);\n  float back = lobe(position, uSpot + 0.5);\n  float streak = key + back * 0.45;\n  float width = max(uThickness * uPx * mix(1.0, max(key, back), 0.6), 0.35);\n  float band = smoothstep(-width - 0.6, -width + 0.6, d) * (1.0 - smoothstep(-0.6, 0.6, d));\n  float hair = smoothstep(-uPx - 0.6, -uPx + 0.6, d) * (1.0 - smoothstep(-0.6, 0.6, d));\n  float inside = 1.0 - smoothstep(-0.6, 0.6, d);\n  vec2 pool = (p - uEntry) / (uHalf.y * vec2(1.6, 1.1));\n  float glow = streak * 0.2 * exp(-abs(d + width * 0.5) / (5.0 * uPx)) + inside * 0.08 * exp(-dot(pool, pool));\n  float light = clamp((band * streak + glow * uGlow) * uIntensity, 0.0, 1.0);\n  vec4 base = vec4(uBaseColor, 1.0) * hair * 0.6;\n  outColor = vec4(uLineColor, 1.0) * light + base * (1.0 - light);\n}'
  const mk = function (type: number, s: string) {
    let sh = gl.createShader(type)
    if (!sh) return null
    gl.shaderSource(sh, s)
    gl.compileShader(sh)
    return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null
  }
  let vs = mk(gl.VERTEX_SHADER, VS),
    fs = mk(gl.FRAGMENT_SHADER, FS)
  if (!vs || !fs) {
    canvas.style.display = 'none'
    return
  }
  let prog = gl.createProgram()
  gl.attachShader(prog, vs)
  gl.attachShader(prog, fs)
  gl.bindAttribLocation(prog, 0, 'aPosition')
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    canvas.style.display = 'none'
    return
  }
  const U = Object.create(null) as Record<string, WebGLUniformLocation | null>
  ;[
    'uCenter',
    'uHalf',
    'uRadius',
    'uPx',
    'uSpot',
    'uEntry',
    'uLineColor',
    'uBaseColor',
    'uIntensity',
    'uWindow',
    'uThickness',
    'uGlow',
  ].forEach(function (n) {
    U[n] = gl.getUniformLocation(prog, n)
  })
  let vao = gl.createVertexArray()
  gl.bindVertexArray(vao)
  let buf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  gl.bindVertexArray(null)
  let S = {
    radius: 999,
    intensity: 1,
    idle: 0.35,
    shineSize: 10,
    shineFade: 34,
    thickness: 1.2,
    glow: 1,
    proximity: 250,
  }
  const clamp = function (v: number, a: number, b: number) {
      return Math.min(b, Math.max(a, v))
    },
    wrap = function (v: number) {
      return v - Math.floor(v)
    }
  const loopPos = function (x: number, y: number, hx: number, hy: number, r: number) {
    let ix = hx - r,
      iy = hy - r,
      arc = (Math.PI / 2) * r,
      q = ix + iy + arc,
      ax = Math.abs(x),
      ay = Math.abs(y),
      qx = ax - ix,
      qy = ay - iy,
      s
    if (qx > 0 && qy > 0) s = iy + Math.atan2(qy, qx) * r
    else if (qx > qy) s = Math.min(ay, iy)
    else s = iy + arc + ix - Math.min(ax, ix)
    if (x < 0) s = y >= 0 ? 2 * q - s : 2 * q + s
    else if (y < 0) s = 4 * q - s
    return wrap(s / Math.max(4 * q, 0.0001))
  }
  const rimPoint = function (p: number, hx: number, hy: number, r: number) {
    let ix = hx - r,
      iy = hy - r,
      arc = (Math.PI / 2) * r,
      q = ix + iy + arc,
      s = wrap(p) * 4 * q,
      sx = 1,
      sy = 1
    if (s > 3 * q) {
      s = 4 * q - s
      sy = -1
    } else if (s > 2 * q) {
      s -= 2 * q
      sx = -1
      sy = -1
    } else if (s > q) {
      s = 2 * q - s
      sx = -1
    }
    let x = ix - (s - iy - arc),
      y = hy
    if (s <= iy) {
      x = hx
      y = s
    } else if (s <= iy + arc) {
      let an = (s - iy) / Math.max(r, 0.0001)
      x = ix + Math.cos(an) * r
      y = iy + Math.sin(an) * r
    }
    return [x * sx, y * sy] as const
  }
  let view = { w: 1, h: 1, ratio: 1 },
    ptr = { x: 0, y: 0, known: false },
    st = { spot: 0, level: 0, press: 0, ready: false },
    raf = 0,
    last = 0,
    vis = false

  const cr = function () {
    return Math.min(S.radius, view.w / 2, view.h / 2)
  }
  const rest = function () {
    let r = cr(),
      ins = r * (1 - Math.SQRT1_2)
    return loopPos(ins - view.w / 2, view.h / 2 - ins, view.w / 2, view.h / 2, r)
  }
  const aim = function () {
    if (!ptr.known) return null
    let rect = button.getBoundingClientRect(),
      sc = rect.width / view.w || 1,
      hx = view.w / 2,
      hy = view.h / 2
    let x = (ptr.x - rect.left - rect.width / 2) / sc,
      y = (rect.top + rect.height / 2 - ptr.y) / sc
    let dist = Math.hypot(Math.max(Math.abs(x) - hx, 0), Math.max(Math.abs(y) - hy, 0))
    let tt = clamp(1 - dist / S.proximity, 0, 1),
      near = tt * tt * (3 - 2 * tt),
      nearest = loopPos(x, y, hx, hy, cr())
    if (dist > 0) return { spot: nearest, near: near }
    let depth = clamp(Math.min(hx - Math.abs(x), hy - Math.abs(y)) / (hy * 0.8), 0, 1),
      sway = rest() - (x / hx) * 0.06 - (y / hy) * 0.02,
      off = sway - nearest - Math.round(sway - nearest)
    return { spot: wrap(nearest + off * depth * depth * (3 - 2 * depth)), near: near }
  }
  const draw = function () {
    let w = view.w,
      h = view.h,
      sx = canvas.width / (w + PAD * 2),
      sy = canvas.height / (h + PAD * 2),
      r = cr()
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.useProgram(prog)
    gl.uniform2f(U.uCenter!, (PAD + w / 2) * sx, (PAD + h / 2) * sy)
    gl.uniform2f(U.uHalf!, (w / 2) * sx, (h / 2) * sy)
    gl.uniform1f(U.uRadius!, r * sx)
    gl.uniform1f(U.uPx!, view.ratio)
    let rp = rimPoint(st.spot, w / 2, h / 2, r),
      len = Math.max(Math.hypot(rp[0], rp[1]), 0.0001),
      pull = 1 - Math.min(0.35 * (h / 2), len) / len
    gl.uniform1f(U.uSpot!, st.spot)
    gl.uniform2f(U.uEntry!, rp[0] * pull * sx, rp[1] * pull * sy)
    gl.uniform3f(U.uLineColor!, 1, 1, 1)
    gl.uniform3f(U.uBaseColor!, 0.32, 0.32, 0.32)
    gl.uniform1f(U.uIntensity!, S.intensity * (st.level + st.press * 0.8))
    gl.uniform2f(U.uWindow!, S.shineSize / 360 + st.press * 0.06, S.shineFade / 360 + 0.0001)
    gl.uniform1f(U.uThickness!, S.thickness)
    gl.uniform1f(U.uGlow!, S.glow)
    gl.bindVertexArray(vao)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    gl.bindVertexArray(null)
  }
  const frame = function (now: number) {
    raf = 0
    if (!vis) return
    let dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60
    last = now
    let tg = aim(),
      steer = !!tg && tg.near > 0
    if (!st.ready) {
      st.spot = rest()
      st.level = S.idle
      st.ready = true
    }
    let diff = (steer && tg ? tg.spot : rest()) - st.spot
    diff -= Math.round(diff)
    st.spot = wrap(st.spot + diff * (1 - Math.exp(-dt * 8)))
    let level = S.idle + (1 - S.idle) * (tg ? tg.near : 0)
    st.level += (level - st.level) * (1 - Math.exp(-dt * 7))
    st.press *= Math.exp(-dt * 5)
    draw()
    if (Math.abs(diff) > 0.0002 || Math.abs(level - st.level) > 0.001 || st.press > 0.002)
      raf = requestAnimationFrame(frame)
    else last = 0
  }
  const wake = function () {
    if (!raf && vis) raf = requestAnimationFrame(frame)
  }
  const measure = function () {
    view.w = Math.max(1, button.offsetWidth)
    view.h = Math.max(1, button.offsetHeight)
    view.ratio = Math.min(window.devicePixelRatio || 1, 3)
    canvas.width = Math.max(1, Math.round((view.w + PAD * 2) * view.ratio))
    canvas.height = Math.max(1, Math.round((view.h + PAD * 2) * view.ratio))
    if (vis && st.ready) draw()
    wake()
  }

  const resize = new ResizeObserver(measure)
  resize.observe(button)
  const events = new AbortController()
  const options = { passive: true, signal: events.signal }
  function move(e: PointerEvent) {
    ptr.x = e.clientX
    ptr.y = e.clientY
    ptr.known = true
    wake()
  }
  function leave() {
    ptr.known = false
    wake()
  }
  function press() {
    st.press = 1
    wake()
  }
  window.addEventListener('pointermove', move, options)
  window.addEventListener(
    'pointerup',
    (e) => {
      if (e.pointerType !== 'mouse') leave()
    },
    options,
  )
  document.documentElement.addEventListener('pointerleave', leave, options)
  button.addEventListener(
    'pointerdown',
    (e) => {
      move(e)
      press()
    },
    options,
  )
  return {
    press,
    visible(value: boolean) {
      vis = value
      if (value) {
        last = 0
        measure()
      }
    },
    destroy() {
      cancelAnimationFrame(raf)
      events.abort()
      resize.disconnect()
      gl.deleteBuffer(buf)
      gl.deleteVertexArray(vao)
      gl.deleteProgram(prog)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    },
  }
}
