import { particleForms } from './particle-forms'
const vertex = `
attribute vec4 neural, structure, core;
uniform vec4 view;
uniform vec3 weights, turns, field;
uniform float pixel;
varying mediump vec4 tint;
mat2 rotate(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
void main(){
 float time=view.x;
 vec4 samplePoint=neural*weights.x+structure*weights.y+core*weights.z;
 vec3 p=samplePoint.xyz*1.425;
 float light=abs(samplePoint.w);
 bool star=samplePoint.w<0.;
 float seed=fract(neural.w*103.+core.x*73.);
 float phase=seed*6.283;
 float assemble=1.-smoothstep(.0,1.,view.y-seed*.43);
 float crossing=1.-dot(weights,weights);
 float drift=sin(time*.81+phase);
 if(!star){
   float wave=sin(6.*p.y+4.*p.x+time*1.2);
   p*=1.+wave*(.026*weights.x+.012*weights.z);
   p.xy*=rotate(.09*weights.x*wave+assemble*1.6+crossing*(seed-.5)*2.);
   p.xz*=rotate(turns.z);
   p.yz*=rotate(turns.y);
   p.xy*=rotate(turns.x);
   float scatter=.19*crossing+.016*light+.024*view.w;
   p+=vec3(cos(phase),sin(phase),drift)*(scatter+assemble*.85)*seed;
   p*=1.+.44*assemble+.12*view.w;
 }else{
   p.xy*=rotate(time*.025);
 }
 float depth=clamp(.5+.52*p.z,0.,1.);
 vec2 screen=p.xy*(.747-.042*weights.x+.04*view.w+.075*weights.y)/(1.-p.z*.14);
 vec2 delta=field.xy-screen;
 float pull=field.z/(1.+dot(delta,delta)*19.);
 screen+=delta*pull*(.17+.26*depth);
 gl_Position=vec4(screen,0.,1.);
 float pulse=.5+.5*sin(9.*p.x-6.*p.y-time*1.85);
 float hot=smoothstep(.54,.95,light);
 gl_PointSize=max(1.,pixel*(.74+depth+light*1.25+hot*.85+pull));
 vec3 color=mix(vec3(.055,.16,1.),vec3(.19,.73,1.),depth);
 color+=vec3(.39,.26,.12)*(hot+pull*.6);
 float intensity=(.075+.48*light)*(.32+depth)*(.78+.38*pulse)+pull*.14;
 tint=vec4(color,intensity*(1.-.78*assemble));
 if(star)tint=vec4(.45,.7,1.,light*.72);
}`
const fragment = `
precision mediump float;
uniform bool paper;
varying mediump vec4 tint;
void main(){
 vec2 v=gl_PointCoord*2.-1.;
 gl_FragColor=vec4(paper?vec3(.015,.17,.56):tint.rgb,tint.a*max(0.,1.-dot(v,v)));
}`

export function render(canvas: HTMLCanvasElement, advance: () => void) {
  let release: (() => void) | undefined
  const lose = (event: Event) => {
    event.preventDefault()
    release?.()
    release = undefined
    canvas.classList.remove('ready')
  }
  const restore = () => {
    release = mount(canvas, advance)
  }
  canvas.addEventListener('webglcontextlost', lose)
  canvas.addEventListener('webglcontextrestored', restore)
  restore()
  return () => {
    canvas.removeEventListener('webglcontextlost', lose)
    canvas.removeEventListener('webglcontextrestored', restore)
    release?.()
  }
}

function mount(canvas: HTMLCanvasElement, advance: () => void) {
  const context = canvas.getContext('webgl', {
    alpha: true,
    depth: false,
    antialias: false,
    powerPreference: 'low-power',
  })
  if (!context) return
  const gl = context
  const program = gl.createProgram()
  if (!program) return
  for (const [kind, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(kind)
    if (!shader) {
      gl.deleteProgram(program)
      return
    }
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    return
  }
  gl.useProgram(program)
  const mobile =
    canvas.clientWidth < 610 || matchMedia('(pointer:coarse)').matches
  const count = mobile ? 42000 : 88000
  const samples = particleForms(count)
  const buffer = gl.createBuffer()
  if (!buffer) {
    gl.deleteProgram(program)
    return
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, samples, gl.STATIC_DRAW)
  const attributes = ['neural', 'structure', 'core'].map((name, i) => {
    const location = gl.getAttribLocation(program, name)
    gl.enableVertexAttribArray(location)
    gl.vertexAttribPointer(location, 4, gl.SHORT, true, 24, i * 8)
    return location
  })
  const uniform = (key: string) => gl.getUniformLocation(program, key)
  const turns = uniform('turns'),
    field = uniform('field')
  const paper = uniform('paper')
  const view = uniform('view'),
    weights = uniform('weights'),
    pixel = uniform('pixel')
  gl.enable(gl.BLEND)

  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let frame = 0,
    last = 0,
    time = 0,
    x = 0,
    y = 0,
    tx = 0,
    ty = 0,
    visible = false,
    quality = 1,
    slow = 0

  const mix = new Float32Array([1, 0, 0])

  const start = new Float32Array(mix)
  let current = 0,
    transition = 1,
    elapsed = 0,
    assembly = 0,
    px = 0,
    py = 0,
    strength = 0,
    cursorX = 0,
    cursorY = 0,
    power = 0
  const stage = canvas.closest<HTMLElement>('.stage')
  let moveFrame = 0
  let deadline = 0,
    activeUntil = 0,
    bright: boolean | undefined
  const still = () => reduced.matches || canvas.dataset.paused === 'true'
  function activate() {
    activeUntil = performance.now() + 1100
    deadline = 0
    wake()
  }
  function resize() {
    const size =
      (canvas.width =
      canvas.height =
        Math.min(
          1280,
          Math.round(
            canvas.clientWidth *
              Math.min(devicePixelRatio, mobile ? 1.5 : 1.75) *
              quality,
          ),
        ))
    gl.viewport(0, 0, size, size)
    gl.uniform1f(pixel, size / (mobile ? 430 : 656) / Math.sqrt(quality))
    wake()
  }
  function draw(now: number) {
    frame = 0

    if (!visible || document.hidden) return
    const frozen = still()
    // Use accumulated deadlines so a 144 Hz display does not force 144 draws/s.
    if (!frozen && now < deadline - 1) {
      wake()
      return
    }
    const period =
      1000 / (now < activeUntil || transition < 1 || assembly < 1.43 ? 60 : 30)
    deadline =
      deadline && now - deadline < period ? deadline + period : now + period
    const dt = last ? now - last : 16
    last = now
    slow =
      !frozen && dt > period + 13 && dt < 150 ? slow + 1 : Math.max(0, slow - 1)
    if (slow > 12 && quality > 0.6) {
      quality *= 0.75
      slow = 0
      resize()
    }
    const k = frozen ? 1 : 1 - Math.exp(-Math.min(dt, 64) / 145)
    if (!frozen) {
      time += Math.min(dt, 50) * 0.001
      x += (tx - x) * k
      y += (ty - y) * k
    }

    const form = Number(canvas.dataset.form)

    if (current !== form) {
      start.set(mix)
      current = form
      transition = elapsed = 0
    }
    const seconds = Math.min(dt, 64) * 0.001
    if (!frozen) {
      elapsed += seconds
      if (elapsed >= 11) {
        elapsed = 0
        advance()
      }
      px += (cursorX - px) * k
      py += (cursorY - py) * k
      strength += (power - strength) * k
    }
    if (reduced.matches || (frozen && (transition === 0 || assembly === 0))) {
      transition = 1
      assembly = 1.5
    } else if (!frozen) {
      transition = Math.min(1, transition + seconds / 1.55)
      assembly = Math.min(1.5, assembly + seconds * 1.1)
    }
    const ease = transition * transition * (3 - 2 * transition)
    for (let i = 0; i < 3; i++)
      mix[i] = start[i] * (1 - ease) + (i === form ? ease : 0)
    gl.uniform3f(field, px, py, strength)
    gl.uniform3fv(weights, mix)

    const offset = reduced.matches ? 0 : Math.min(1, scrollY / innerHeight)
    gl.uniform3f(
      turns,
      0.085 * Math.sin(time * 0.31) +
        offset * 0.52 +
        mix[2] * 0.52 * Math.sin(time * 0.25),
      0.23 + y * 0.46 + 0.16 * Math.sin(0.37 * time) + mix[1] * 0.25,
      x * 0.48 + 0.46 + 0.22 * Math.cos(time * 0.27) + offset * 0.67,
    )
    gl.uniform4f(view, time, assembly, 0, offset)
    const light = document.documentElement.classList.contains('light')
    if (bright !== light) {
      bright = light
      gl.uniform1i(paper, Number(bright))
      gl.blendFuncSeparate(
        gl.SRC_ALPHA,
        bright ? gl.ONE_MINUS_SRC_ALPHA : gl.ONE,
        gl.ONE,
        gl.ONE_MINUS_SRC_ALPHA,
      )
    }
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.drawArrays(gl.POINTS, 0, Math.floor(count * quality))
    if (!canvas.classList.contains('ready')) canvas.classList.add('ready')
    if (!frozen) wake()
  }
  function wake() {
    if (visible && !document.hidden && !frame)
      frame = requestAnimationFrame(draw)
  }

  function sync() {
    cancelAnimationFrame(frame)
    frame = last = deadline = 0
    if (visible && !document.hidden) activate()
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  })
  observer.observe(canvas)
  const sizeObserver = new ResizeObserver(resize)
  sizeObserver.observe(canvas)
  const changes = new MutationObserver(sync)
  changes.observe(document.documentElement, { attributeFilter: ['class'] })
  changes.observe(canvas, { attributeFilter: ['data-form', 'data-paused'] })
  function move(e: PointerEvent) {
    if (!visible || still()) return
    cancelAnimationFrame(moveFrame)
    moveFrame = requestAnimationFrame(() => track(e))
  }
  function track(e: PointerEvent) {
    if (!visible || still()) return
    activeUntil = performance.now() + 550
    const rect = canvas.getBoundingClientRect()
    cursorX = ((e.clientX - rect.left) / rect.width) * 2 - 1
    cursorY = 1 - ((e.clientY - rect.top) / rect.height) * 2
    power = 1
    if (stage) {
      const bounds = stage.getBoundingClientRect()
      stage.style.setProperty('--spot-x', e.clientX - bounds.left + 'px')
      stage.style.setProperty('--spot-y', e.clientY - bounds.top + 'px')
    }
    tx = (e.clientX / innerWidth - 0.5) * 0.95
    ty = (e.clientY / innerHeight - 0.5) * 0.8
  }
  function tilt(e: DeviceOrientationEvent) {
    if (!visible || still()) return
    tx = Math.max(-0.5, Math.min(0.5, (e.gamma || 0) / 70))
    ty = Math.sin((e.beta || 0) * 0.03) * 0.3
  }

  function scroll() {
    if (visible && !still()) activeUntil = performance.now() + 400
  }
  window.addEventListener('scroll', scroll, { passive: true })
  resize()
  function leave() {
    power = tx = ty = 0
  }
  document.addEventListener('pointerleave', leave)
  window.addEventListener('pointermove', move)
  if (mobile) window.addEventListener('deviceorientation', tilt)
  document.addEventListener('visibilitychange', sync)
  reduced.addEventListener('change', sync)
  return () => {
    cancelAnimationFrame(frame)
    cancelAnimationFrame(moveFrame)
    observer.disconnect()
    sizeObserver.disconnect()
    changes.disconnect()
    document.removeEventListener('pointerleave', leave)
    window.removeEventListener('pointermove', move)
    window.removeEventListener('deviceorientation', tilt)
    document.removeEventListener('visibilitychange', sync)
    reduced.removeEventListener('change', sync)

    window.removeEventListener('scroll', scroll)
    gl.useProgram(null)
    attributes.forEach((a) => gl.disableVertexAttribArray(a))
    gl.bindBuffer(gl.ARRAY_BUFFER, null)
    gl.deleteBuffer(buffer)
    gl.deleteProgram(program)
  }
}
