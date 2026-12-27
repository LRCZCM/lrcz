import { useEffect, useRef, useState } from 'react'

const limit = (x: number, min: number, max: number) => Math.min(max, Math.max(min, x))
export function Island({
  time,
  onPick,
  labels,
}: {
  labels: string[]
  onPick: (index: number) => void
  time: number
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const markers = useRef<HTMLDivElement>(null)
  const pick = useRef<(x: number, y: number) => number | undefined>(() => undefined)
  const start = useRef<{ x: number; y: number } | null>(null)
  const prev = useRef<{ id: number; x: number; y: number } | null>(null)
  const goal = useRef({ yaw: 0, pitch: 0, phase: time })
  const [ready, setReady] = useState(false)
  useEffect(() => {
    goal.current.phase = time
  }, [time])
  useEffect(() => {
    const canvas = ref.current!
    if (!canvas.getContext('webgl2', { alpha: false })) return
    let disposed = false
    let release = () => {}
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const width = innerWidth < 680 ? 768 : 1280
    async function startScene() {
      const { setup } = await import('./scene')
      if (disposed) return
      const world = await setup(canvas, width)
      if (disposed) {
        world.dispose()
        return
      }
      pick.current = world.pick
      const nodes = markers.current!.querySelectorAll('button')
      const locate = () => world.locate(nodes)
      const sizes = new ResizeObserver(locate)
      sizes.observe(canvas)
      let frame = 0,
        last = 0,
        visible = false
      const view = { ...goal.current }
      const render = (now: number) => {
        frame = requestAnimationFrame(render)
        const delta = Math.min(100, now - last)
        if (delta < 32) return
        last = now
        let dirty = false
        for (const key of ['phase', 'yaw', 'pitch'] as const) {
          const difference = goal.current[key] - view[key]
          if (!difference) continue
          dirty = true
          view[key] +=
            reduced.matches || Math.abs(difference) < 0.001
              ? difference
              : difference * (1 - Math.exp(-delta / 95))
        }
        if (dirty || !reduced.matches)
          world.draw({ ...view, time: reduced.matches ? 0 : now / 1000 })
        if (dirty) locate()
      }
      release = () => world.dispose()
      world.draw(view)
      setReady(true)
      const observer = new IntersectionObserver(([entry]) => {
        if (visible === entry.isIntersecting) return
        visible = entry.isIntersecting
        if (visible) frame = requestAnimationFrame(render)
        else cancelAnimationFrame(frame)
      })
      observer.observe(canvas)
      release = () => {
        sizes.disconnect()
        observer.disconnect()
        cancelAnimationFrame(frame)
        world.dispose()
      }
    }
    startScene().catch((error) => {
      console.error(error)
      release()
    })
    return () => {
      disposed = true
      release()
    }
  }, [])
  return (
    <>
      <canvas
        ref={ref}
        className={'island world ' + (ready ? 'active' : '')}
        tabIndex={ready ? 0 : -1}
        aria-label="海岛，拖动或用方向键旋转"
        onPointerUp={(e) => {
          if (!start.current || prev.current?.id !== e.pointerId) return
          const hit = pick.current(e.nativeEvent.offsetX, e.nativeEvent.offsetY)
          if (hit !== undefined) onPick(hit)
          start.current = null
          prev.current = null
        }}
        onPointerDown={(e) => {
          if (prev.current) return
          start.current = { x: e.clientX, y: e.clientY }
          prev.current = { id: e.pointerId, x: e.clientX, y: e.clientY }
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onLostPointerCapture={(e) => {
          if (prev.current?.id !== e.pointerId) return
          start.current = null
          prev.current = null
        }}
        onPointerMove={(e) => {
          const p = prev.current
          if (!p || p.id !== e.pointerId) {
            e.currentTarget.style.cursor =
              pick.current(e.nativeEvent.offsetX, e.nativeEvent.offsetY) === undefined
                ? 'grab'
                : 'pointer'
            return
          }
          if (
            start.current &&
            Math.hypot(e.clientX - start.current.x, e.clientY - start.current.y) < 5
          )
            return
          start.current = null
          goal.current.yaw -= (e.clientX - p.x) * 0.008
          goal.current.pitch = limit(goal.current.pitch + (e.clientY - p.y) * 0.005, -0.24, 0.85)
          prev.current = { id: e.pointerId, x: e.clientX, y: e.clientY }
        }}
        onKeyDown={(e) => {
          const v = goal.current
          switch (e.key) {
            case 'ArrowLeft':
              v.yaw += 0.2
              break
            case 'ArrowRight':
              v.yaw -= 0.2
              break
            case 'ArrowUp':
              v.pitch = limit(v.pitch + 0.1, -0.24, 0.85)
              break
            case 'ArrowDown':
              v.pitch = limit(v.pitch - 0.1, -0.24, 0.85)
              break
            default:
              return
          }
          e.preventDefault()
        }}
      />
      <div className="pins" ref={markers}>
        {labels.map((label, i) => (
          <button
            type="button"
            key={label}
            aria-label={label}
            title={label}
            onClick={() => onPick(i)}
            hidden
          />
        ))}
      </div>
    </>
  )
}
