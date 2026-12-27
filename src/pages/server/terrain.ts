import * as T from 'three'
import data from './assets/island.json'

// Template cells are addressed by their lower corner. The reference camera
// looks down the -Z axis, with the dock extending towards +Z.
export async function loadTextures() {
  const loader = new T.TextureLoader()
  const maps: Record<string, T.Texture> = {}
  await Promise.all(
    Object.entries(data.textures).map(async ([name, url]) => {
      const map = await loader.loadAsync(url)
      map.magFilter = T.NearestFilter
      map.minFilter = T.NearestMipmapLinearFilter
      map.colorSpace = T.SRGBColorSpace
      maps[name] = map
    }),
  )
  return maps
}

export function island(scene: T.Scene, maps: Record<string, T.Texture>, wind: { value: number }) {
  const build = new T.Group()
  scene.add(build)
  const materials: Record<string, T.MeshLambertMaterial> = {}
  const palettes: Record<string, number> = {
    grass_block_top: 0x92bf61,
    short_grass: 0x91bf58,
    oak_leaves: 0x80b549,
    sugar_cane: 0xaff15a,
  }
  for (const [key, map] of Object.entries(maps)) {
    const mat = new T.MeshLambertMaterial({
      map,
      color: palettes[key] ?? 0xffffff,
      alphaTest: 0.42,
      side: T.DoubleSide,
    })
    if (
      ['oak_leaves', 'strawberry', 'short_grass', 'poppy', 'azure_bluet', 'dandelion'].includes(key)
    ) {
      mat.onBeforeCompile = (shader) => {
        shader.uniforms.wind = wind
        shader.vertexShader =
          'uniform float wind;\n' +
          shader.vertexShader.replace(
            '#include <begin_vertex>',
            `
          #include <begin_vertex>
          vec3 p = position;
          transformed.x += sin(wind*1.75 + p.x*.6 + p.z*.36)*.042*${key === 'oak_leaves' ? '0.57' : 'uv.y'};
        `,
          )
      }
      mat.customProgramCacheKey = () => key
    }
    materials[key] = mat
  }
  const flat = (color: number) => new T.MeshLambertMaterial({ color })
  const iron = flat(0x332e30),
    gold = flat(0xffbf56),
    light = new T.MeshBasicMaterial({ color: 0xffe29c, toneMapped: false })
  const unit = new T.BoxGeometry()
  unit.setAttribute(
    'color',
    new T.Float32BufferAttribute(new Float32Array(unit.attributes.position.count * 3).fill(1), 3),
  )
  function mesh(
    parent: T.Object3D,
    geo: T.BufferGeometry,
    mat: T.Material,
    x: number,
    y: number,
    z: number,
  ) {
    const obj = new T.Mesh(geo, mat)
    obj.position.set(x, y, z)
    obj.castShadow = obj.receiveShadow = true
    parent.add(obj)
    return obj
  }
  function box(
    parent: T.Object3D,
    key: string | T.Material,
    x: number,
    y: number,
    z: number,
    w = 1,
    h = 1,
    d = 1,
  ) {
    const obj = mesh(parent, unit, typeof key === 'string' ? materials[key] : key, x, y, z)
    obj.scale.set(w, h, d)
    return obj
  }
  const lights: [T.PointLight, number][] = []
  function lamp(parent: T.Object3D, x: number, y: number, z: number, lit = true) {
    box(parent, light, x, y, z, 0.31, 0.33, 0.31)
    for (const sign of [-1, 1]) box(parent, iron, x, y + sign * 0.196, z, 0.385, 0.065, 0.385)
    for (const a of [-1, 1])
      for (const b of [-1, 1])
        box(parent, iron, x + a * 0.154, y, z + b * 0.154, 0.032, 0.34, 0.032)
    box(parent, iron, x, y + 0.27, z, 0.18, 0.12, 0.16)
    if (lit) point(parent, x, y + 0.04, z, 13)
  }
  function point(parent: T.Object3D, x: number, y: number, z: number, power: number) {
    const l = new T.PointLight(0xff9d43, 0, 6, 1.65)
    l.position.set(x, y, z)
    parent.add(l)
    lights.push([l, power])
  }

  // One mesh per texture and layer, only external faces. Static shoreline
  // steps are separate from the plugin blocks and can be hidden on their own.
  const buckets = new Map<
    string,
    { parent: T.Object3D; name: string; pos: number[]; uv: number[]; rgb: number[]; idx: number[] }
  >()
  function quad(parent: T.Object3D, name: string, points: number[][], ao = [1, 1, 1, 1]) {
    const key = parent.id + name
    if (!buckets.has(key)) buckets.set(key, { parent, name, pos: [], uv: [], rgb: [], idx: [] })
    const { pos, uv, rgb, idx } = buckets.get(key)!,
      i = pos.length / 3
    pos.push(...points.flat())
    uv.push(0, 0, 1, 0, 1, 1, 0, 1)
    for (const c of ao) rgb.push(c, c, c)
    idx.push(i, i + 1, i + 2, i, i + 2, i + 3)
  }
  function tuft(parent: T.Object3D, name: string, x: number, y: number, z: number, h = 1) {
    for (const sign of [-1, 1]) {
      const a = 0.43 * h,
        b = sign * a
      quad(
        parent,
        name,
        [
          [x - a, y, z - b],
          [x + a, y, z + b],
          [x + a, y + h, z + b],
          [x - a, y + h, z - b],
        ],
        [0.58, 0.58, 1, 1],
      )
    }
  }
  const axes = [
    [0, 0, -1],
    [1, 0, 0],
    [0, 0, 1],
    [-1, 0, 0],
    [0, 1, 0],
    [0, -1, 0],
  ]
  const sides = [
    [1, 0, 4, 5],
    [2, 1, 5, 6],
    [3, 2, 6, 7],
    [0, 3, 7, 4],
    [7, 6, 5, 4],
    [0, 1, 2, 3],
  ]
  const props = new Set([
    'sugar_cane',
    'short_grass',
    'poppy',
    'azure_bluet',
    'dandelion',
    'oak_fence',
    'lantern',
    'water',
    'chest',
  ])
  const terrain = Object.entries(data.blocks).flatMap(([k, positions]) =>
    positions.map(([x, y, z]) => ({ x, y, z, k })),
  )
  const cells = new Map(terrain.map(({ x, y, z, k }) => [[x, y, z].join(), k]))
  const get = (x: number, y: number, z: number) => cells.get([x, y, z].join())
  const solid = (k: string | undefined) => k && !props.has(k) && k !== 'oak_leaves'
  function cube(
    parent: T.Object3D,
    name: string,
    x: number,
    y: number,
    z: number,
    original: boolean,
  ) {
    const top = y + (name === 'farmland' ? 0.9375 : 1)
    const v = [y, top].flatMap((t) => [
      [x, t, z],
      [x + 1, t, z],
      [x + 1, t, z + 1],
      [x, t, z + 1],
    ])
    sides.forEach((face, i) => {
      const [a, b, c] = axes[i]
      if (original && solid(get(x + a, y + b, z + c))) return
      let m = name
      if (name === 'grass_block')
        m = i === 4 ? 'grass_block_top' : i === 5 ? 'dirt' : 'grass_block_side'
      if (name === 'oak_log' && i > 3) m = 'oak_log_top'
      if (name === 'farmland') m = i === 4 ? 'farmland_moist' : 'dirt'
      const pts = face.map((n) => v[n])
      const ao = pts.map(([vx, vy, vz]) => {
        if (!original) return 1
        const dx = vx === x ? -1 : 1,
          dz = vz === z ? -1 : 1
        if (i === 4)
          return (
            1 -
            (solid(get(x + dx, y + 1, z)) ? 0.26 : 0) -
            (solid(get(x, y + 1, z + dz)) ? 0.26 : 0)
          )
        return vy === y && solid(get(x + a, y - 1, z + c)) ? 0.55 : 1
      })
      quad(parent, m, pts, ao)
    })
  }
  const rim = new Set<string>()
  for (const { x, y, z, k } of terrain) {
    const X = x + 0.5,
      Z = z + 0.5
    if (k === 'sand' && y === 0) rim.add([x, z].join())

    if (k === 'lantern') lamp(scene, X, y + 0.24, Z)
    else if (k === 'oak_fence') box(scene, 'oak_log', X, y + 0.5, Z, 0.22, 1, 0.22)
    else if (k === 'chest') {
      box(scene, 'oak_planks', X, y + 0.43, Z, 0.88, 0.86, 0.88)
      box(scene, iron, X, y + 0.58, Z, 0.9, 0.053, 0.9)
      box(scene, gold, X, y + 0.56, Z + 0.45, 0.14, 0.2, 0.06)
    } else if (k === 'water') box(scene, flat(0x3c9cae), X, 1.77, Z, 1, 0.12, 1)
    else if (props.has(k)) tuft(scene, k, X, y, Z)
    else cube(scene, k, x, y, z, true)
    if (k === 'farmland') tuft(build, 'strawberry', X, y + 0.94, Z, 0.93)
  }
  let shore = [...rim]
  for (let level = 1; level <= 3; level++) {
    const next: string[] = []
    for (const key of shore) {
      const [x, z] = key.split(',').map(Number)
      for (const [a, , c] of axes.slice(0, 4)) {
        const X = x + a,
          Z = z + c,
          K = [X, Z].join()
        if (rim.has(K) || get(X, 0, Z)) continue
        rim.add(K)
        next.push(K)
        cube(build, 'sand', X, -level, Z, false)
      }
    }
    shore = next
  }
  const harvest = new T.Group()
  harvest.position.set(13.5, 1.94, 4.5)
  build.add(harvest)
  // Same plot, cabin footprint and pier as the lighting trial.
  for (let x = 8; x < 18; x++)
    for (let z = -4; z <= 9; z++) {
      if (get(x, 1, z) || (x > 15 && (z === 9 || z === -4 || (x === 17 && (z > 7 || z < 0)))))
        continue
      const crop = x >= 9 && x <= 15 && z >= 4 && z <= 8
      cube(build, crop ? 'farmland' : 'oak_planks', x, 1, z, false)
      if (x === 13 && z === 4) tuft(harvest, 'strawberry', 0, 0, 0, 0.95)
      else if (crop) tuft(build, 'strawberry', x + 0.5, 1.94, z + 0.5, 0.95)
    }
  for (let x = 9; x <= 14; x++)
    for (let z = -4; z <= 1; z++) {
      for (let y = 2; y <= 4; y++) {
        if (x !== 9 && x !== 14 && z !== -4 && z !== 1) continue
        if (z === 1 && (x === 11 || x === 12) && y < 4) continue
        const edge = (x === 9 || x === 14) && (z === 1 || z === -4)
        const isWindow =
          y === 3 && ((x === 9 && (z === -2 || z === -1)) || (z === 1 && (x === 10 || x === 13)))
        if (!isWindow) cube(build, edge ? 'oak_log' : 'oak_planks', x, y, z, false)
        else {
          box(build, light, x + 0.5, 3.5, z + 0.5, 0.97, 0.96, 0.97)
          box(build, 'spruce_planks', x + 0.5, 3.5, z + 0.5, 1, 0.085, 1)
          box(
            build,
            'spruce_planks',
            x + 0.5,
            3.5,
            z + 0.5,
            x === 9 ? 1 : 0.075,
            1,
            x === 9 ? 0.075 : 1,
          )
        }
      }
    }
  for (let i = 0; i < 4; i++)
    for (let z = -5; z <= 2; z++) {
      for (const x of [8 + i, 15 - i])
        box(build, 'spruce_planks', x + 0.5, 5.25 + i * 0.5, z + 0.5, 1, 0.5, 1)
      if (z === 1 || z === -4)
        for (let x = 9 + i; x < 15 - i; x++)
          box(build, 'oak_planks', x + 0.5, 5.25 + i * 0.5, z + 0.5, 1, 0.5, 1)
    }
  for (const [x, z] of [
    [8.5, 8.5],
    [15.5, 2.5],
  ]) {
    box(build, 'oak_log', x, 2.6, z, 0.21, 1.2, 0.21)
    lamp(build, x, 3.42, z)
  }
  lamp(build, 12, 3.69, 2.29)
  point(build, 8.36, 3.43, -1, 22)
  point(build, 12, 3, 1, 19)
  point(build, 0.12, 3.88, 12.32, 6)
  lamp(build, -4.1, 4.16, 5.1)
  box(build, iron, -4.1, 4.71, 5.1, 0.055, 0.8, 0.055)
  for (const { parent, name, pos, uv, rgb, idx } of buckets.values()) {
    const geo = new T.BufferGeometry()
    for (const [k, a, n] of [
      ['position', pos, 3],
      ['uv', uv, 2],
      ['color', rgb, 3],
    ] as const)
      geo.setAttribute(k, new T.Float32BufferAttribute(a, n))
    geo.setIndex(idx)
    geo.computeVertexNormals()
    const mat = materials[name]
    mat.vertexColors = true
    mesh(parent, geo, mat, 0, 0, 0)
  }

  const actor = new T.Group()

  actor.position.set(-0.3, 2, 12.8)
  actor.rotation.y = -0.45
  scene.add(actor)
  // Map the project's supplied 64 x 64 skin to six faces per body part.
  function part(
    u: number,
    v: number,
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
  ) {
    const g = new T.BoxGeometry(w / 16, h / 16, d / 16)
    const rects = [
      [u, v + d, d, h],
      [u + d + w, v + d, d, h],
      [u + d, v, w, d],
      [u + d + w, v, w, d],
      [u + d, v + d, w, h],
      [u + 2 * d + w, v + d, w, h],
    ]
    rects.forEach(([a, b, c, e], i) => {
      for (let j = 0; j < 4; j++)
        g.attributes.uv.setXY(i * 4 + j, (a + c * (j % 2)) / 64, 1 - (b + e * (j >> 1)) / 64)
    })
    return mesh(actor, g, materials.skin, x, y, z)
  }
  const head = part(0, 0, 8, 8, 8, 0, 1.75, 0)
  const hair = part(32, 0, 8, 8, 8, 0, 1.75, 0)
  hair.scale.setScalar(1.08)
  part(16, 16, 8, 12, 4, 0, 1.125, 0)

  function joint(u: number, v: number, x: number, y: number) {
    const pivot = new T.Group()
    pivot.position.set(x, y, 0)
    actor.add(pivot)
    pivot.add(part(u, v, 4, 12, 4, 0, -0.375, 0))
    return pivot
  }
  const left = joint(40, 16, -0.375, 1.5),
    right = joint(32, 48, 0.375, 1.5)
  const legL = joint(0, 16, -0.127, 0.75),
    legR = joint(16, 48, 0.127, 0.75)
  // 门洞在 x=11..13，栈道沿 z=3 延伸到菜地外侧。
  const path = [
    [0, 12, 3.35, 0],
    [1, 12, 3.35, 0.5],
    [2, 13.5, 3.35, 0],
    [4.5, 13.5, 3.35, 0],
    [5, 13.5, 3.35, 0.5],
    [6.6, 16.55, 3.35, 0.5],
    [7, 16.55, 3.35, 0],
    [9.6, 16.55, 8.6, 0],
    [11, 16.55, 8.6, -1],
    [13.6, 16.55, 3.35, -1],
    [14, 16.55, 3.35, -0.5],
    [16.3, 12, 3.35, -0.5],
    [16.7, 12, 3.35, -1],
    [18.7, 12, -0.6, -1],
    [20.5, 12, -0.6, 0],
    [22.5, 12, 3.35, 0],
  ]
  return (night: number, time: number) => {
    lights.forEach(([l, w]) => (l.intensity = w * (0.005 + night * 0.68)))
    const t = time % 22.5
    const index = path.findIndex((k) => k[0] > t)
    const [start, x, z, a] = path[index - 1],
      [end, X, Z, A] = path[index]
    const f = (t - start) / (end - start)
    const swing = Math.sin(f * Math.PI * Math.round(Math.hypot(X - x, Z - z) * 1.7))
    const pick = t > 2.4 && t < 4.2 ? Math.sin(((t - 2.4) * Math.PI) / 1.8) : 0
    actor.position.set(x + (X - x) * f, 2 + Math.abs(swing) * 0.055, z + (Z - z) * f)
    actor.rotation.y = Math.PI * (a + (A - a) * f * f * (3 - 2 * f))
    head.rotation.x = hair.rotation.x = 0.55 * pick
    head.rotation.y = hair.rotation.y = 0.14 * Math.sin(time * 1.5)
    left.rotation.x = 0.62 * swing - 1.1 * pick
    right.rotation.x = -0.62 * swing - 1.24 * pick
    legL.rotation.x = -0.6 * swing
    legR.rotation.x = 0.6 * swing
    harvest.scale.setScalar(t < 3.3 ? 1 : Math.min(1, 0.2 + Math.max(0, t - 14) * 0.18))
  }
}
