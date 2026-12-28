import { rift } from './rift'
import * as T from 'three'
import { loadTextures, island } from './terrain'
import { vertex, fragment } from './sea'

export async function setup(canvas: HTMLCanvasElement) {
  const maps = await loadTextures()
  const renderer = new T.WebGLRenderer({ canvas, alpha: false })
  if (!renderer.capabilities.isWebGL2) throw Error('请开启浏览器 WebGL 2 硬件加速')
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate = false
  const scene = new T.Scene()
  const gate = await rift(scene)
  const wind = { value: 0 }
  const update = island(scene, maps, wind)

  const camera = new T.PerspectiveCamera(39.5, 16 / 9, 0.18, 240)
  const mirror = camera.clone()
  const clipSea = [new T.Plane(new T.Vector3(0, 1, 0), -0.89)]
  const key = new T.DirectionalLight()
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  Object.assign(key.shadow.camera, {
    left: -25,
    right: 25,
    bottom: -25,
    top: 25,
    near: 0.2,
    far: 105,
  })
  key.shadow.camera.updateProjectionMatrix()
  key.shadow.bias = -0.00015
  key.shadow.normalBias = 0.025
  key.shadow.radius = 2
  const fill = new T.HemisphereLight()
  scene.add(key, fill)
  function buffer(w: number, h: number, msaa: number) {
    const target = new T.WebGLRenderTarget(w, h, {
      type: renderer.extensions.has('EXT_color_buffer_float')
        ? T.HalfFloatType
        : T.UnsignedByteType,
      samples: msaa,
    })
    target.depthTexture = new T.DepthTexture(w, h)
    return target
  }
  const main = buffer(1, 1, 0),
    refl = buffer(1, 1, 0)
  function resize() {
    const ratio = canvas.clientHeight / canvas.clientWidth
    const width = ratio > 1 ? 512 : 1280
    const height = ratio > 1 ? 2 * Math.round((width * ratio) / 2) : 720
    renderer.setSize(width, height, false)
    main.setSize(width, height)
    refl.setSize(width / 2, height / 2)
    // 竖屏固定横向视野，让增高的画布显示更多天空和海面，保留岛屿两侧的交互点。
    camera.aspect = width / height
    camera.zoom = ratio > 1 ? 0.94 * camera.aspect : 1
    camera.updateProjectionMatrix()
  }
  const values = {
    viewMap: main.texture,
    viewDepth: main.depthTexture,
    mirrorMap: refl.texture,
    mirrorDepth: refl.depthTexture,
    t: 0,
    night: 0,
    dusk: 0,
    nearZ: camera.near,
    farZ: camera.far,
    exposure: 1,
    eye: camera.position,
    invProjection: camera.projectionMatrixInverse,
    orientation: camera.matrixWorld,
    sunDir: new T.Vector3(),
  }
  const uniforms = Object.fromEntries(Object.entries(values).map(([k, value]) => [k, { value }]))
  const post = new T.Scene(),
    screenCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const quad = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms }),
  )
  quad.frustumCulled = false
  post.add(quad)
  const target = new T.Vector3(),
    mirroredTarget = new T.Vector3()
  const lightDir = new T.Vector3()
  const baseAngle = Math.atan2(-17.77, 25.93),
    basePitch = Math.atan2(12.72, 31.43)
  const lerp = T.MathUtils.lerp
  let previousPhase = -1
  function draw({ time = 0, phase = 0, yaw = 0, pitch = 0, brightness = 1 } = {}) {
    const dusk = Math.min(phase, 1),
      night = Math.max(0, phase - 1)
    const color = (a: number, b: number, c: number) =>
      new T.Color(a).lerp(new T.Color(b), dusk).lerp(new T.Color(c), night)
    const v = (a: number, b: number, c: number) => lerp(lerp(a, b, dusk), c, night)
    wind.value = time
    update(night * 0.72 + dusk * 0.12, time)
    key.color.copy(color(0xfff3cf, 0xffaa55, 0x97b5ff))
    key.intensity = v(3.62, 3.8, 1.18)
    lightDir.set(v(-0.53, 0.14, 0.91), v(1.08, 0.39, 0.6), v(-0.72, -0.94, -0.47)).normalize()
    key.position.copy(lightDir).multiplyScalar(46)
    fill.color.copy(color(0xc9e6ff, 0xffdfc1, 0x879ce7))
    fill.groundColor.copy(color(0xe2c59c, 0xe7a075, 0x8790ce))
    fill.intensity = v(1.43, 1.05, 0.72)
    values.sunDir.set(v(0.065, 0.14, 0.92), v(0.48, 0.38, 0.59), v(-0.97, -0.94, -0.44)).normalize()
    uniforms.night.value = night
    uniforms.dusk.value = dusk
    uniforms.t.value = time
    uniforms.exposure.value = brightness * v(1.03, 1.12, 1.16)
    const portrait = camera.aspect < 1
    const a = baseAngle + yaw + (portrait ? 0.16 : 0),
      b = basePitch + pitch + (portrait ? 0.25 : 0)
    target.set(1, portrait ? 3.5 : 2.22, 4.1)
    camera.position
      .set(Math.sin(a) * Math.cos(b), Math.sin(b), Math.cos(a) * Math.cos(b))
      .multiplyScalar(37.6512)
      .add(target)
    gate.update(time, camera)
    camera.lookAt(target)
    camera.updateMatrixWorld()
    mirror.projectionMatrix.copy(camera.projectionMatrix)
    mirror.position.copy(camera.position)
    mirror.position.y = 1.78 - camera.position.y
    mirroredTarget.copy(target)
    mirroredTarget.y = 1.78 - target.y
    mirror.lookAt(mirroredTarget)
    renderer.shadowMap.needsUpdate = phase !== previousPhase
    previousPhase = phase
    renderer.setRenderTarget(main)
    renderer.render(scene, camera)
    renderer.setRenderTarget(refl)
    renderer.clippingPlanes = clipSea
    renderer.render(scene, mirror)
    renderer.clippingPlanes = []
    renderer.setRenderTarget(null)
    renderer.render(post, screenCam)
  }
  function dispose() {
    for (const item of [main, refl]) item.dispose()
    for (const root of [scene, post])
      root.traverse((obj) => {
        if (obj instanceof T.Mesh) {
          obj.geometry.dispose()
          obj.material.dispose()
        }
      })
    Object.values(maps).forEach((map) => map.dispose())
    key.shadow.dispose()
    gate.dispose()
    renderer.dispose()
  }

  const ray = new T.Raycaster()
  const spots = [
    [13, 3.4, 7],
    [0, 2.6, 15],
    [12, 5.6, 2],
    [-6.6, 5.7, 7.45],
  ].map((p) => new T.Vector3(...p))
  function viewport() {
    const { width, height } = canvas
    const w = canvas.clientWidth,
      h = canvas.clientHeight
    const style = getComputedStyle(canvas)
    const factor = Math.max(w / width, h / height)
    const [u, v] = style.objectPosition.split(' ').map((s) => parseFloat(s) / 100)
    return {
      w: width * factor,
      h: height * factor,
      x: (w - width * factor) * u,
      y: (h - height * factor) * v,
    }
  }
  function pick(x: number, y: number) {
    const box = viewport()
    ray.setFromCamera(
      new T.Vector2((2 * (x - box.x)) / box.w - 1, 1 - (2 * (y - box.y)) / box.h),
      camera,
    )
    const hit = ray.intersectObjects(scene.children, true)[0]
    if (!hit) return
    if (hit.object.userData.story === 3) return 3
    const { x: X, y: Y, z: Z } = hit.point
    if (X >= 7.99 && X <= 16.01 && Z <= 3.05 && Y >= 2) return 2
    if (X >= 8 && Z >= 3 && Z <= 10 && Y > 1) return 0
    if (Math.abs(X) <= 1.2 && Z >= 10.9 && Y >= 1) return 1
  }
  function locate(nodes: NodeListOf<HTMLButtonElement>) {
    const box = viewport()
    spots.forEach((spot, i) => {
      const pos = spot.clone().project(camera)
      const x = box.x + (box.w * (1 + pos.x)) / 2,
        y = box.y + (box.h * (1 - pos.y)) / 2
      const node = nodes[i]
      node.style.transform =
        'translate(-50%,-50%) translate(' +
        (canvas.offsetLeft + x) +
        'px,' +
        (canvas.offsetTop + y) +
        'px)'
      node.hidden = x < 0 || x > canvas.clientWidth || y < 0 || y > canvas.clientHeight
    })
  }
  return { resize, draw, dispose, pick, locate }
}
