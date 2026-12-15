// Four normalized shorts per destination. A particle keeps its identity
// across forms, including reversals in the middle of an interpolation.
const tau = 2 * Math.PI
const { sin, cos, sqrt } = Math
type Point = [number, number, number]

function network() {
  const neurons: Point[] = Array.from({ length: 84 }, (_, i) => {
    const z = 1 - 2 * ((i + 0.5) / 84),
      r = sqrt(1 - z * z),
      a = i * 2.39996
    const radius = i % 5 === 0 ? 0.46 : 0.88 + 0.11 * sin(i * 7.1)
    return [cos(a) * r * radius, sin(a) * r * radius, z * radius]
  })
  const edges: [Point, Point][] = []
  for (const a of neurons)
    for (const b of neurons) {
      const d = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])
      if (d > 0 && d < 0.61) edges.push([a, b])
    }
  return edges
}
export function particleForms(count: number) {
  const data = new Int16Array(count * 12)
  const edges = network()
  let seed = 638
  const random = () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
  function put(index: number, x: number, y: number, z: number, light: number) {
    data[index] = x * 23000
    data[index + 1] = y * 23000
    data[index + 2] = z * 23000
    data[index + 3] = light * 32000
  }
  const side = () => (random() > 0.5 ? 1 : -1)
  for (let i = 0; i < count; i++) {
    const j = 12 * i,
      t = random(),
      a = random() * tau,
      h = random() * 2 - 1
    const r = sqrt(1 - h * h),
      x = r * cos(a),
      y = r * sin(a)
    const bright = random() ** 3
    if (i % 52 === 0) {
      for (let k = 0; k < 3; k++)
        put(j + k * 4, x * 1.36, y * 1.36, h, -0.1 - 0.8 * bright)
      continue
    }
    // Dense synapses joined by bundles of curved fibres.
    const [u, v] = edges[Math.floor(random() * edges.length)]
    const neuron = i % 5 === 0
    const f = neuron ? 0 : t
    const bend = f * (1 - f)
    const spread = neuron
      ? 0.008 + 0.095 * random() ** 3
      : 0.004 + random() ** 6 * 0.046
    put(
      j,
      u[0] * (1 - f) + v[0] * f + x * spread + bend * v[1] * 0.34,
      u[1] * (1 - f) + v[1] * f + y * spread - bend * v[0] * 0.34,
      u[2] * (1 - f) + v[2] * f + h * spread + bend * u[2] * 0.26,
      neuron ? 0.58 + 0.42 * bright : 0.27 + 0.56 * bright,
    )
    // Nine modules in three tiers, with internal rails and edge traces.
    const moduleIndex = i % 9,
      level = Math.floor(moduleIndex / 3)
    const axis = i % 3

    const a1 = random() - 0.5,
      a2 = i % 5 ? 0.5 * side() : random() - 0.5,
      a3 = 0.5 * side()
    const center = (level - 1) * 0.45
    const width = 0.36
    const edge = Math.floor(i / 9) % 3
    let X = (axis - 1) * 0.45 + width * (edge === 0 ? a1 : a2),
      Y = center + width * (edge === 1 ? a1 : edge === 0 ? a2 : a3),
      Z = width * (edge === 2 ? a1 : a3)
    if (i % 7 === 0) {
      X = (axis - 1) * 0.45 + 0.035 * side()
      Y = (t - 0.5) * 1.2
      Z = 0.035 * side()
    } else if (i % 11 === 0) {
      X = (t - 0.5) * 1.2
      Y = center + 0.035 * side()
      Z = 0.035 * side()
    }
    put(j + 4, X, Y, Z, 0.17 + 0.5 * bright)
    // A luminous central shell surrounded by three tilted, segmented rings.
    if (i % 5 < 2) {
      const radius = 0.43 + 0.035 * sin(7 * a + 8 * h) + 0.04 * random()
      put(j + 8, x * radius, y * radius, h * radius, 0.32 + 0.54 * bright)
    } else {
      const band = i % 3,
        angle = ((Math.floor(t * 32) + random() * 0.9) * tau) / 32
      const radius =
        0.74 + band * 0.109 + (i % 4 ? 0 : 0.049) + 0.008 * random()
      const X = radius * cos(angle),
        Y = radius * sin(angle),
        tilt = band * 1.2 + 0.2
      put(
        j + 8,
        X * cos(tilt) - Y * 0.43 * sin(tilt),
        X * sin(tilt) + Y * 0.43 * cos(tilt),
        Y * 0.9 + 0.034 * h,
        0.22 + 0.56 * bright,
      )
    }
  }
  return data
}
