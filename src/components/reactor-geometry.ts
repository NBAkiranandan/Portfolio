// Lathe each annular component from a bevelled cross-section.
// Attributes: position, surface normal, material, angular velocity, axial layer, phase.
export function machine(compact: boolean) {
  const vertices: number[] = []
  const tau = Math.PI * 2
  const { cos, sin } = Math
  function ring(
    inner: number,
    outer: number,
    z: number,
    depth: number,
    count: number,
    fill: number,
    material: number,
    speed: number,
    layer: number,
    offset = 0,
  ) {
    const cuts = Math.max(1, Math.ceil(((compact ? 96 : 180) * fill) / count))
    const bevel = Math.min(0.014, (outer - inner) * 0.22, depth * 0.35)
    const profile = [
      [inner, z - depth],
      [inner, z - bevel],
      [inner + bevel, z],
      [outer - bevel, z],
      [outer, z - bevel],
      [outer, z - depth],
      [inner, z - depth],
    ]
    function vertex(
      a: number,
      p: number[],
      nx: number,
      nz: number,
      phase: number,
    ) {
      vertices.push(
        cos(a) * p[0],
        sin(a) * p[0],
        p[1],
        nx * cos(a),
        nx * sin(a),
        nz,
        material,
        speed,
        layer,
        phase,
      )
    }
    for (let piece = 0; piece < count; piece++) {
      const phase = (piece * tau) / count + offset
      const begin = phase - (tau * fill) / count / 2,
        end = 2 * phase - begin
      for (let k = 1; k < profile.length; k++) {
        const a = profile[k - 1],
          b = profile[k],
          nx = a[1] - b[1],
          nz = b[0] - a[0]
        for (let j = 0; j < cuts; j++) {
          const l = begin + ((end - begin) * j) / cuts,
            r = begin + ((end - begin) * (j + 1)) / cuts
          vertex(l, a, nx, nz, phase)
          vertex(l, b, nx, nz, phase)
          vertex(r, b, nx, nz, phase)
          vertex(r, b, nx, nz, phase)
          vertex(r, a, nx, nz, phase)
          vertex(l, a, nx, nz, phase)
        }
      }
      if (fill < 1)
        for (const side of [-1, 1]) {
          const a = side === 1 ? end : begin
          for (const k of [0, 1, 2, 2, 3, 0]) {
            const radius = k < 2 ? inner : outer
            vertices.push(
              radius * cos(a),
              radius * sin(a),
              k === 0 || k === 3 ? z - depth : z - bevel,
              -side * sin(a),
              side * cos(a),
              0,
              material,
              speed,
              layer,
              phase,
            )
          }
        }
    }
  }
  // Carbon, titanium, gold, emitter, etched trace, scan.
  ring(0.22, 0.96, -0.12, 0.14, 1, 1, 0, 0, -1)
  ring(0.91, 0.995, -0.06, 0.15, 32, 0.95, 1, -0.045, -1)
  ring(0.945, 0.966, -0.052, 0.01, 96, 0.61, 2, -0.045, -1)
  ring(0.72, 0.92, -0.035, 0.11, 1, 1, 0, 0, -0.5)
  ring(0.81, 0.9, -0.02, 0.032, 120, 0.62, 2, 0.075, -0.5)
  ring(0.75, 0.802, -0.01, 0.02, 48, 0.88, 3, 0.075, -0.5)
  ring(0.64, 0.742, 0.04, 0.14, 16, 0.92, 1, 0.09, -0.25)
  ring(0.678, 0.713, 0.043, 0.012, 16, 0.61, 0, 0.09, -0.25)
  ring(0.684, 0.7, 0.052, 0.012, 48, 0.46, 2, 0.09, -0.25)
  ring(0.837, 0.963, 0.092, 0.18, 12, 0.84, 1, -0.07, 0.1)
  ring(0.85, 0.949, 0.103, 0.02, 12, 0.75, 0, -0.07, 0.1)
  ring(0.855, 0.864, 0.108, 0.012, 12, 0.72, 2, -0.07, 0.1)
  ring(0.878, 0.901, 0.109, 0.012, 12, 0.52, 4, -0.07, 0.1)
  ring(0.8, 0.99, 0.121, 0.16, 12, 0.103, 2, -0.07, 0.1, Math.PI / 12)
  ring(0.605, 0.65, 0.1, 0.14, 1, 1, 2, 0.17, 0.35)
  ring(0.483, 0.603, 0.085, 0.16, 48, 0.92, 0, 0.17, 0.35)
  ring(0.494, 0.588, 0.105, 0.04, 72, 0.62, 3, 0.17, 0.35)
  ring(0.45, 0.495, 0.13, 0.09, 1, 1, 1, 0.17, 0.35)
  ring(0.434, 0.45, 0.14, 0.024, 12, 0.93, 4, 0.17, 0.35)
  ring(0.405, 0.64, 0.17, 0.11, 9, 0.33, 1, -0.105, 0.68)
  ring(0.43, 0.616, 0.18, 0.02, 9, 0.22, 2, -0.105, 0.68)
  ring(0.461, 0.58, 0.19, 0.01, 9, 0.106, 0, -0.105, 0.68)
  ring(0.484, 0.56, 0.197, 0.012, 9, 0.035, 3, -0.105, 0.68)
  ring(0.298, 0.413, 0.2, 0.17, 1, 1, 0, 0.2, 0.9)
  ring(0.32, 0.39, 0.206, 0.02, 42, 0.6, 2, 0.2, 0.9)
  ring(0.383, 0.395, 0.215, 0.01, 3, 0.95, 3, 0.2, 0.9)
  ring(0.264, 0.326, 0.23, 0.15, 12, 0.9, 1, 0.2, 1)
  ring(0.235, 0.27, 0.24, 0.02, 1, 1, 3, 0.2, 1)
  ring(0.001, 0.238, 0.206, 0.05, 1, 1, 6, 0, 0.1)
  ring(1.035, 1.044, 0.02, 0.004, 6, 0.83, 4, 0.085, -0.7)
  ring(1.067, 1.092, 0.02, 0.004, 160, 0.18, 4, -0.04, 0.5)
  ring(1.12, 1.125, 0.12, 0.004, 4, 0.53, 5, -0.18, 1)
  ring(0.72, 0.735, 0.28, 0.005, 3, 0.19, 5, -0.46, 1)
  // Floating shutters, inset lamps and segmented conductors on the front bearing.
  ring(1.01, 1.063, 0.145, 0.047, 8, 0.14, 1, 0.137, 0.78)
  ring(1.019, 1.049, 0.149, 0.01, 8, 0.097, 3, 0.137, 0.78)
  ring(0.283, 0.314, 0.24, 0.02, 12, 0.42, 0, 0.2, 1)
  ring(0.294, 0.303, 0.244, 0.006, 12, 0.32, 4, 0.2, 1)
  for (let i = 0; i < 3; i++)
    ring(
      0.65 + i * 0.032,
      0.682 + i * 0.032,
      0.156,
      0.012,
      12,
      0.026,
      4,
      -0.07,
      0.1,
      0.14 + i * 0.013,
    )
  if (!compact) ring(0.398, 0.421, 0.252, 0.008, 60, 0.28, 5, -0.31, 0.84)
  const solid = vertices.length / 10
  for (let i = 0; i < (compact ? 320 : 900); i++) {
    const a = i * 2.39996,
      r = 0.3 + 1.09 * ((i * 0.75487766) % 1)
    vertices.push(
      cos(a) * r,
      sin(a) * r,
      (i % 23) / 23 - 0.4,
      0,
      0,
      1,
      7,
      0.09 + (i % 7) * 0.02,
      (i % 17) / 8 - 1,
      a,
    )
  }
  // A second set of charge carriers follows the axis across separated layers.
  for (let i = 0; i < 240; i++) {
    const a = ((i % 12) * tau) / 12
    vertices.push(
      0.51 * cos(a),
      0.51 * sin(a),
      0,
      0,
      0,
      1,
      7.25,
      0.17,
      0,
      i / 240,
    )
  }
  for (const [x, y] of [
    [-1, -1],
    [-1, 1],
    [1, 1],
    [1, 1],
    [1, -1],
    [-1, -1],
  ])
    vertices.push(x, y, 0, 0, 0, 1, 8, 0, 0, 0)
  return { data: new Float32Array(vertices), solid }
}
