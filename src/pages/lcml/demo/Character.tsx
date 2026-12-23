import { useEffect, useRef } from 'react'
import me from '../assets/me-big.png'
import zuri from '../assets/zuri-big.png'
import type { DemoState } from './state'

// 从站内已有的两张人物渲染图取各部位的正面、侧面纹理。坐标按原始像素记录。
type Region = [x: number, y: number, width: number, height: number]
type Part = {
  left: number
  top: number
  width: number
  height: number
  depth: number
  swing: number
  me: Region
  zuri: Region
}

const parts: Record<string, Part> = {
  head: {
    left: 3.8,
    top: 0,
    width: 8.4,
    height: 8.4,
    depth: 8.4,
    swing: 14,
    me: [46, 27, 126, 123],
    zuri: [31, 17, 115, 122],
  },
  body: {
    left: 4,
    top: 8,
    width: 8,
    height: 12,
    depth: 4,
    swing: 0,
    me: [62, 156, 112, 204],
    zuri: [47, 143, 114, 193],
  },
  rightArm: {
    left: 0,
    top: 8,
    width: 4,
    height: 12,
    depth: 4,
    swing: 10,
    me: [6, 159, 53, 187],
    zuri: [7, 146, 39, 189],
  },
  leftArm: {
    left: 12,
    top: 8,
    width: 4,
    height: 12,
    depth: 4,
    swing: -10,
    me: [177, 158, 57, 187],
    zuri: [163, 145, 45, 190],
  },
  rightLeg: {
    left: 4,
    top: 20,
    width: 4,
    height: 12,
    depth: 4,
    swing: -7,
    me: [60, 361, 56, 180],
    zuri: [47, 338, 55, 193],
  },
  leftLeg: {
    left: 8,
    top: 20,
    width: 4,
    height: 12,
    depth: 4,
    swing: 7,
    me: [118, 365, 55, 182],
    zuri: [104, 339, 56, 195],
  },
}

function texture(skin: DemoState['skin'], [x, y, w, h]: Region) {
  const [src, width, height] =
    skin === 'me' ? ([me, 268, 557] as const) : ([zuri, 240, 541] as const)
  return {
    backgroundImage: 'url(' + src + ')',
    backgroundSize: (100 * width) / w + '% ' + (100 * height) / h + '%',
    backgroundPosition: (100 * x) / (width - w) + '% ' + (100 * y) / (height - h) + '%',
  }
}

function Block({ part, name, skin }: { part: Part; name: string; skin: DemoState['skin'] }) {
  const { left, top, width, height, depth } = part
  const [x, y, w, h] = part[skin]
  const side: Region =
    name === 'head'
      ? skin === 'me'
        ? [174, 27, 45, 112]
        : [147, 19, 55, 116]
      : name === 'leftArm'
        ? skin === 'me'
          ? [236, 158, 24, 184]
          : [210, 146, 24, 187]
        : [x + w - 12, y, 12, h]
  return (
    <div
      data-part={name}
      className="absolute transform-3d"
      style={{
        left: left + 'em',
        top: top + 'em',
        width: width + 'em',
        height: height + 'em',
        transformOrigin: name === 'head' ? 'center' : 'center 1em',
      }}
    >
      <div
        className="absolute inset-0"
        style={{ ...texture(skin, part[skin]), transform: 'translateZ(' + depth / 2 + 'em)' }}
      />
      <div
        className="absolute inset-y-0 left-full origin-left brightness-90"
        style={{
          ...texture(skin, side),
          width: depth + 'em',
          transform: 'translateZ(' + depth / 2 + 'em) rotateY(90deg)',
        }}
      />
      {['top', 'bottom'].map((edge, i) => (
        <div
          key={edge}
          className="absolute inset-x-0 brightness-90"
          style={{
            ...texture(skin, [x, y + (i ? h - 8 : 0), w, 8]),
            [edge]: 0,
            height: depth + 'em',
            transformOrigin: edge,
            transform: 'translateZ(' + depth / 2 + 'em) rotateX(' + (i ? -90 : 90) + 'deg)',
          }}
        />
      ))}
    </div>
  )
}

export function Character({ state }: { state: DemoState }) {
  const figure = useRef<HTMLDivElement>(null)
  const open = state.page === 'skins'
  const visible = !!state.account && (open || state.page === 'home')
  useEffect(() => {
    if (!visible || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // 与 SkinFigure 的悬停动作一致，三秒后回到站姿。
    const animations = Array.from(figure.current!.querySelectorAll<HTMLElement>('[data-part]')).map(
      (el) => {
        const name = el.dataset.part!
        const head = name === 'head'
        const frames = Array.from({ length: 61 }, (_, i) => {
          const t = i / 20
          const angle =
            parts[name].swing * Math.sin(t * (head ? 1.4 : 4.4)) * Math.sin((Math.PI * t) / 3)
          return { transform: (head ? 'rotateY(' : 'rotateX(') + angle + 'deg)' }
        })
        return el.animate(frames, 3000)
      },
    )
    return () => animations.forEach((animation) => animation.cancel())
  }, [visible, open, state.skin])
  return (
    <div
      data-demo="character"
      className={`absolute bottom-6 left-[830px] h-[400px] w-[200px] origin-bottom transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${visible ? '' : 'opacity-0'}`}
      style={{
        transform: open ? 'translateX(-50%)' : 'translateX(calc(-50% + 40.4px)) scale(.909)',
      }}
    >
      <div className="absolute inset-x-6 -bottom-1 h-5 rounded-[50%] bg-black/20 blur-md" />
      <div
        ref={figure}
        key={state.skin}
        className="relative size-full text-[12.5px] [image-rendering:pixelated] transform-3d"
        style={{ transform: 'rotateY(-24deg)' }}
      >
        {Object.entries(parts).map(([name, part]) => (
          <Block key={name} name={name} part={part} skin={state.skin} />
        ))}
      </div>
    </div>
  )
}
