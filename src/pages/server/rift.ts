import * as T from 'three'
import coreUrl from './assets/resource_core.webp'
import glowUrl from './assets/resource_glow.webp'
import ringUrl from './assets/resource_ring.webp'
import shardUrl from './assets/resource_shard.webp'

export async function rift(scene: T.Scene) {
  const portal = new T.Group()
  portal.position.set(-6.6, 3.02, 7.45)
  scene.add(portal)
  const loader = new T.TextureLoader()
  const [core, glow, ring, shard] = await Promise.all(
    [coreUrl, glowUrl, ringUrl, shardUrl].map((url) => loader.loadAsync(url)),
  )
  for (const map of [core, glow, ring, shard]) {
    map.magFilter = map.minFilter = T.NearestFilter
    map.colorSpace = T.SRGBColorSpace
  }
  core.repeat.y = ring.repeat.y = 1 / 8
  function plane(map: T.Texture, w: number, h: number, y: number) {
    const mat = new T.MeshBasicMaterial({
      map,
      transparent: true,
      alphaTest: 0.05,
      side: T.DoubleSide,
      depthWrite: false,
    })
    const mesh = new T.Mesh(new T.PlaneGeometry(w, h), mat)
    mesh.position.y = y
    mesh.userData.story = 3
    portal.add(mesh)
    return mesh
  }
  const center = plane(core, 2.8, 5.6, 2.8)
  center.renderOrder = 3
  const halo = plane(glow, 3.6, 6.3, 3.15)
  halo.material.blending = T.AdditiveBlending
  plane(ring, 4.4, 4.4, 0.04).rotation.x = -Math.PI / 2
  const shards = Array.from({ length: 5 }, () => plane(shard, 0.48, 0.48, 0))
  const lamp = new T.PointLight(0x33ffe0, 10, 6)
  lamp.position.y = 1.3
  portal.add(lamp)
  return {
    update(t: number, camera: T.Camera) {
      portal.rotation.y = Math.atan2(
        camera.position.x - portal.position.x,
        camera.position.z - portal.position.z,
      )
      core.offset.y = ring.offset.y = (7 - (Math.floor(t * 10) % 8)) / 8
      halo.material.opacity = 0.78 + 0.22 * Math.sin(t * 3)
      shards.forEach((m, i) => {
        const a = t * 0.66 + i * Math.PI * 0.4
        m.position.set(1.55 * Math.cos(a), 0.8 + i * 0.86 + 0.24 * Math.sin(t * 2 + i), Math.sin(a))
        m.rotation.z = a
      })
    },
    dispose() {
      for (const map of [core, glow, ring, shard]) map.dispose()
    },
  }
}
