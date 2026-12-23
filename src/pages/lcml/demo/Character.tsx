import { useEffect, useRef, useState } from 'react'
import type { SkinViewer } from 'skinview3d'
import me from '../assets/me-skin.png'
import zuri from '../assets/zuri-skin.png'
import mePreview from '../assets/me-big.png'
import zuriPreview from '../assets/zuri-big.png'
import type { DemoState } from './state'

const skins = { me, zuri }

export function Character({ state }: { state: DemoState }) {
  const [ready, setReady] = useState(false)
  const canvas = useRef<HTMLCanvasElement>(null)
  const viewer = useRef<SkinViewer | null>(null)
  const open = state.page === 'skins'
  const visible = !!state.account && (open || state.page === 'home')
  const skin = state.skin

  useEffect(
    () => () => {
      viewer.current?.dispose()
      viewer.current = null
    },
    [],
  )

  useEffect(() => {
    const surface = canvas.current
    if (!visible || !surface) return
    let cancelled = false

    async function showPlayer(target: HTMLCanvasElement) {
      const image = new Image()
      image.src = skins[skin]
      const [mod] = await Promise.all([import('skinview3d'), image.decode()])
      if (cancelled) return

      // 固定画布随演示窗口整体缩放。切换账号只换纹理，复用同一 WebGL 上下文。
      const player = (viewer.current ??= new mod.SkinViewer({
        canvas: target,
        width: 350,
        height: 440,
        pixelRatio: 'match-device',
        enableControls: false,
        renderPaused: true,
      }))
      player.zoom = 1
      const degree = Math.PI / 180
      player.playerWrapper.rotation.y = -24 * degree
      player.animation = null
      player.loadSkin(image, { model: 'slim' })
      player.render()
      setReady(true)
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      // 对齐 LCML SkinFigure 的三秒悬停动作，回到站姿后停止绘制。
      player.animation = new mod.FunctionAnimation(({ skin }, t) => {
        const envelope = Math.sin(Math.PI * Math.min(t / 3, 1))
        const swing = Math.sin(t * 4.4) * envelope * degree
        skin.rightArm.rotation.x = swing * 10
        skin.leftArm.rotation.x = -swing * 10
        skin.rightLeg.rotation.x = -swing * 7
        skin.leftLeg.rotation.x = swing * 7
        skin.head.rotation.y = Math.sin(t * 1.4) * 14 * degree * envelope
        if (t >= 3)
          queueMicrotask(() => {
            if (!cancelled) player.renderPaused = true
          })
      })
      player.renderPaused = false
    }

    void showPlayer(surface).catch(() => {
      // 设备不支持 WebGL 或贴图加载失败时，显示对应的完整预览图。
      if (!cancelled) setReady(false)
    })
    return () => {
      cancelled = true
      if (viewer.current) viewer.current.renderPaused = true
    }
  }, [visible, open, skin])

  return (
    <div
      data-demo="character"
      className={`absolute bottom-6 left-[830px] h-[440px] w-[350px] origin-bottom transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${visible ? '' : 'opacity-0'}`}
      style={{
        transform: open ? 'translateX(-50%)' : 'translateX(calc(-50% + 40.4px)) scale(.909)',
      }}
    >
      <canvas ref={canvas} hidden={!ready} className="pointer-events-none size-full" />
      {!ready && (
        <img
          src={skin === 'me' ? mePreview : zuriPreview}
          alt=""
          className="absolute inset-0 mx-auto h-full"
        />
      )}
    </div>
  )
}
