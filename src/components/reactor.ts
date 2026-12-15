import { machine } from './reactor-geometry'
const vertex = `
attribute vec3 pos,normal;
attribute vec4 part;
uniform vec4 clock;
uniform vec3 camera,mode;
varying mediump vec3 N,P;
varying mediump vec4 info;
mat2 rot(float t){float c=cos(t),s=sin(t);return mat2(c,s,-s,c);}
void main(){
 float t=clock.x,spread=clock.y,boot=clock.z;
 float type=part.x;
 float shift=1.-dot(mode,mode);
 float spin=t*part.y+part.z*(mode.y*.43-mode.z*.35+shift*.94)+boot*part.z*1.7;
 spin+=mode.y*.057*sin(t*2.5+part.z*7.)+mode.z*.13*sin(t+part.z*3.);
 vec3 p=pos,n=normalize(normal);
 float r=length(pos.xy);
 float a=atan(pos.y,pos.x);
 if(type<7.){
   float blade=mode.z*.055*abs(part.z)*cos(part.w*6.)+shift*.09;
   p.xy*=1.+boot*.25+blade+mode.y*.012*sin(a*6.+t+part.z*2.);
   p.z+=part.z*(spread*.67+boot*.36)+mode.z*.048*cos(part.w*4.)+part.z*(shift*.43+mode.y*.09);
   if(r>1.&&r<1.066&&part.z>.7){p.z+=.076*sin(t*1.6+part.w*3.);p.xy*=1.+.045*mode.y;}
 }else if(type<8.){
   if(type>7.1){
 p.z=(fract(t*.32+part.w)*2.-1.)*.89*spread;
 }else p.z+=spread*part.z+.14*sin(t*1.2+part.w);
   p.xy*=1.+.095*sin(t*1.8+part.w);
 }else p=vec3(0.,0.,.206+spread*.067);
 p.xy=rot(spin)*p.xy;n.xy=rot(spin)*n.xy;
 mat2 pitch=rot(camera.y),yaw=rot(camera.x);
 p.yz=pitch*p.yz;n.yz=pitch*n.yz;
 p.xz=yaw*p.xz;n.xz=yaw*n.xz;
 P=p;N=n;info=vec4(type,r,a,part.w);
 float w=1.-p.z*.235;
 vec2 xy=p.xy*camera.z;
 if(type>7.5){xy+=pos.xy*w;info.yz=pos.xy;}
 gl_Position=vec4(xy,-p.z*.43,w);
 gl_PointSize=(1.2+1.7*fract(part.w))*clock.w/w;
}`
const fragment = `
precision highp float;
varying mediump vec3 N,P;
varying mediump vec4 info;
uniform vec4 clock;
uniform vec3 mode,energy;
uniform vec2 cursor;
void main(){
 float type=info.x,r=info.y,a=info.z,t=clock.x;
 float pulse=sin(t*(2.2+mode.z*1.4));
 float power=(1.-clock.z*.87)*(1.+.075*pulse);
 if(type>7.5){
   vec2 uv=info.yz;float d=length(uv);
   float glow=.26*exp(-d*5.)+.2*exp(-d*13.);
   float streak=.19*exp(-abs(uv.y)*165.-abs(uv.x)*3.);
   gl_FragColor=vec4(energy*(glow+streak)*power,1.);return;
 }
 if(type>6.5){
   float f=max(0.,1.-length(gl_PointCoord-.5)*2.);
   gl_FragColor=vec4(energy*f*(type>7.1?clock.y:.38+.32*sin(info.w+t*1.8))*power,1.);return;
 }
 vec3 n=normalize(N),v=normalize(vec3(0.,0.,4.)-P);
 float angle=atan(P.y,P.x);
 vec3 light=normalize(vec3(-.55,.88,.65)+vec3(cursor*.55,0.));
 float spec=max(0.,dot(normalize(light+v),n));
 vec3 ref=reflect(-v,n);
 float strip=pow(max(0.,1.-abs(ref.y+.48*ref.x-.16)),10.);
 float polish=.55+.45*sin(angle*3.+.55);
 float grain=.035*sin(1500.*r+sin(a*9.));
 float brightness=.135+.44*max(dot(n,light),0.)+.32*polish+grain;
 vec3 metal=type<.5?vec3(.078,.078,.084):type<1.5?vec3(.31,.305,.303):mix(vec3(.85,.69,.48),energy,.34+.45*(1.-mode.x))*.87;
 vec3 color=metal*brightness;
 color+=vec3(.93,.93,1.)*(.45*strip+.58*pow(spec,48.))*(type<.5?.24:1.);
 color+=energy*(.052+.19*abs(n.z-1.))*power*(1.1-r);
 if(type>2.5){
   float wave=.5+.5*cos(a*4.-t*1.7);
   color=energy*(.94+.32*wave)+mix(vec3(.46,.39,.25),vec3(.3,.44,.48),mode.y)*wave;
   if(type>3.5)color=energy*(.36+.45*wave);
   if(type>4.5)color=energy*(.46+.52*cos(a*3.-t*(1.4+mode.y*2.)));
   if(type<5.5){
     float packet=fract(a*.477465-t*.49-r*.8);
     color+=energy*(.35+mode.y*.6)*smoothstep(.76,1.,packet);
   }
   if(type>5.5){
     float cell=.5+.5*cos(a*24.+sin(r*85.-t*2.));
     color=energy*(.68+cell*.35+.25*sin(r*110.-t*3.));
     color+=vec3(1.,.93,.81)*(.17+1.64*exp(-r*r*58.)+.2*wave);
   }
   color*=power;
   color+=energy*mode.y*.6*smoothstep(.95,1.,fract(P.y*.56-t*.54));
 }
 gl_FragColor=vec4(color,1.);
}`
export function render(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  })
  if (!gl) return
  const stage = canvas.closest<HTMLElement>('.machine')!
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let dispose: (() => void) | undefined
  function mount(g: WebGLRenderingContext) {
    const program = g.createProgram()
    if (!program) return
    for (const [kind, source] of [
      [g.VERTEX_SHADER, vertex],
      [g.FRAGMENT_SHADER, fragment],
    ] as const) {
      const shader = g.createShader(kind)
      if (!shader) {
        g.deleteProgram(program)
        return
      }
      g.shaderSource(shader, source)
      g.compileShader(shader)
      g.attachShader(program, shader)
      g.deleteShader(shader)
    }
    g.linkProgram(program)
    if (!g.getProgramParameter(program, g.LINK_STATUS)) {
      g.deleteProgram(program)
      return
    }
    g.useProgram(program)
    const buffer = g.createBuffer()
    if (!buffer) {
      g.deleteProgram(program)
      return
    }
    const compact =
      canvas.clientWidth < 580 || matchMedia('(pointer:coarse)').matches
    const { data, solid } = machine(compact)
    const halo = data.length / 10 - 6
    g.bindBuffer(g.ARRAY_BUFFER, buffer)
    g.bufferData(g.ARRAY_BUFFER, data, g.STATIC_DRAW)
    const attrs = ['pos', 'normal', 'part'].map((key, i) => {
      const loc = g.getAttribLocation(program, key)
      g.enableVertexAttribArray(loc)
      g.vertexAttribPointer(loc, i === 2 ? 4 : 3, g.FLOAT, false, 40, 12 * i)
      return loc
    })
    const [clock, camera, mode, energy, cursor] = [
      'clock',
      'camera',
      'mode',
      'energy',
      'cursor',
    ].map((n) => g.getUniformLocation(program, n))
    const palette = [
      [1, 0.578, 0.22],
      [0.78, 0.39, 1],
      [1, 0.065, 0.092],
    ]
    const initial = document.documentElement.dataset.mode
    const weights = new Float32Array(
      initial === 'ultron'
        ? [0, 0, 1]
        : initial === 'vision'
          ? [0, 1, 0]
          : [1, 0, 0],
    )
    let visible = false,
      frame = 0,
      deadline = 0,
      last = 0,
      time = 0,
      x = 0,
      y = 0,
      tx = 0,
      ty = 0,
      explode = 0,
      quality = 1,
      slow = 0,
      active = 0,
      boot = stage.dataset.boot === 'true' ? 1 : 0
    function resize() {
      const size = Math.max(
        1,
        Math.min(
          1350,
          Math.round(
            canvas.clientWidth *
              Math.min(devicePixelRatio, compact ? 1.25 : 1.65) *
              quality,
          ),
        ),
      )
      if (size !== canvas.width || size !== canvas.height) {
        canvas.width = canvas.height = size
        g.viewport(0, 0, size, size)
      }
      wake()
    }
    function wake() {
      if (!frame && visible && !document.hidden)
        frame = requestAnimationFrame(draw)
    }
    function sync() {
      cancelAnimationFrame(frame)
      frame = last = deadline = 0
      active = performance.now() + 950
      wake()
    }
    function draw(now: number) {
      frame = 0
      if (!visible || document.hidden) return
      const still = reduced.matches || stage.dataset.paused === 'true'
      const interval = 1000 / (now < active || boot > 0 ? 60 : 30)
      if (!still && now < deadline - 1) {
        wake()
        return
      }
      deadline =
        now - deadline < interval ? deadline + interval : now + interval
      const dt = last ? now - last : 16
      last = now
      slow = dt > interval + 12 && dt < 140 ? slow + 1 : Math.max(0, slow - 1)
      if (slow > 10 && quality > 0.6) {
        quality *= 0.76
        slow = 0
        resize()
      }
      const k = still ? 1 : 1 - Math.exp(-Math.min(64, dt) / 150)
      const target =
        stage.dataset.expanded === 'true'
          ? 1
          : still
            ? 0
            : Math.min(1, scrollY / (innerHeight * 0.68))
      explode +=
        (target - explode) * (still ? 1 : 1 - Math.exp(-Math.min(64, dt) / 230))
      const travel = explode * explode * (3 - 2 * explode)
      if (!still) {
        time += Math.min(dt, 55) / 1000
        x += (tx - x) * k
        y += (ty - y) * k
      }
      boot =
        still || stage.dataset.boot !== 'true'
          ? 0
          : Math.max(0, boot - dt / 1250)
      const m = document.documentElement.dataset.mode
      const idx = m === 'ultron' ? 2 : m === 'vision' ? 1 : 0
      for (let i = 0; i < 3; i++)
        weights[i] += ((idx === i ? 1 : 0) - weights[i]) * k
      g.uniform3fv(mode, weights)
      const channel = (i: number) =>
        palette[0][i] * weights[0] +
        palette[1][i] * weights[1] +
        palette[2][i] * weights[2]
      g.uniform3f(energy, channel(0), channel(1), channel(2))
      g.uniform2f(cursor, x, y)
      g.uniform4f(clock, time, travel, boot * boot, canvas.width / 720)
      g.uniform3f(
        camera,
        -0.405 + x * 0.22 - 0.85 * travel + 0.06 * Math.sin(time * 0.48),
        -0.19 + y * 0.19 + 0.13 * travel,
        0.663 - 0.088 * travel,
      )
      g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT)
      g.enable(g.DEPTH_TEST)
      g.disable(g.BLEND)
      g.drawArrays(g.TRIANGLES, 0, solid)
      g.enable(g.BLEND)
      g.blendFuncSeparate(g.ONE, g.ONE, g.ZERO, g.ONE)
      g.drawArrays(g.POINTS, solid, halo - solid)
      g.disable(g.DEPTH_TEST)
      g.drawArrays(g.TRIANGLES, halo, 6)
      if (!canvas.classList.contains('ready')) canvas.classList.add('ready')
      if (!still) wake()
    }
    function move(e: PointerEvent) {
      if (!visible || reduced.matches || stage.dataset.paused === 'true') return
      const box = canvas.getBoundingClientRect()
      tx = Math.max(
        -1,
        Math.min(1, ((e.clientX - box.left) / box.width) * 2 - 1),
      )
      ty = Math.max(
        -1,
        Math.min(1, 1 - ((e.clientY - box.top) / box.height) * 2),
      )
      stage.style.setProperty(
        '--proximity',
        String(Math.max(0, 1 - Math.hypot(tx, ty))),
      )
      active = performance.now() + 550
    }
    function scroll() {
      active = performance.now() + 500
    }
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    const size = new ResizeObserver(resize),
      changes = new MutationObserver(sync)
    changes.observe(stage, {
      attributeFilter: ['data-paused', 'data-expanded', 'data-boot'],
    })
    changes.observe(document.documentElement, {
      attributeFilter: ['data-mode'],
    })
    visibility.observe(canvas)
    size.observe(canvas)
    resize()
    document.addEventListener('visibilitychange', sync)
    window.addEventListener('pointermove', move)
    window.addEventListener('scroll', scroll)
    reduced.addEventListener('change', sync)
    return () => {
      cancelAnimationFrame(frame)
      visibility.disconnect()
      size.disconnect()
      changes.disconnect()
      document.removeEventListener('visibilitychange', sync)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('scroll', scroll)
      reduced.removeEventListener('change', sync)
      attrs.forEach((loc) => g.disableVertexAttribArray(loc))
      g.bindBuffer(g.ARRAY_BUFFER, null)
      g.useProgram(null)
      g.deleteBuffer(buffer)
      g.deleteProgram(program)
    }
  }
  function lost(e: Event) {
    e.preventDefault()
    dispose?.()
    canvas.classList.remove('ready')
  }
  const restore = () => {
    dispose = mount(gl!)
  }
  restore()
  canvas.addEventListener('webglcontextlost', lost)
  canvas.addEventListener('webglcontextrestored', restore)
  return () => {
    dispose?.()
    canvas.removeEventListener('webglcontextlost', lost)
    canvas.removeEventListener('webglcontextrestored', restore)
  }
}
