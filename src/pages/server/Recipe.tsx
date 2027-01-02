import { names, recipes } from './recipes'

const methods = {
  shaped: '工作台 · 按图摆放',
  shapeless: '工作台 · 无序合成',
  smithing_transform: '锻造台 · 从左到右',
}

export function Recipe({ id }: { id: string }) {
  const { type, slots, count, output } = recipes[id]
  const outId = output ?? id
  const smith = type === 'smithing_transform'
  const materials = [...new Set(slots.filter(Boolean))].map(
    (item) => names[item] + ' × ' + slots.filter((value) => value === item).length,
  )
  return (
    <figure className="my-5 flex flex-wrap items-center gap-x-6 gap-y-3">
      <div className="relative w-full max-w-[352px] [image-rendering:pixelated]">
        <img
          className="w-full"
          width="176"
          height="78"
          src={'/server-guide/items/' + (smith ? 'smithing' : 'crafting_table') + '.webp'}
          alt={methods[type]}
        />
        {[...slots, outId].map((item, i) => {
          if (!item) return null
          // 客户端 GUI 原始像素坐标，产物槽比普通格宽。
          const result = i === slots.length
          const x = smith ? (result ? 98 : 8 + i * 18) : result ? 124 : 30 + (i % 3) * 18
          const y = smith ? 48 : result ? 35 : 17 + Math.floor(i / 3) * 18
          return (
            <button
              type="button"
              key={i}
              style={{
                left: (x / 176) * 100 + '%',
                top: (y / 78) * 100 + '%',
                width: (16 / 176) * 100 + '%',
              }}
              onClick={(event) => event.currentTarget.focus()}
              className="group absolute cursor-help hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-black"
            >
              <img
                className="w-full"
                src={'/server-guide/items/' + item + (item.startsWith('end/') ? '.png' : '.webp')}
                alt={names[item]}
              />
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute bottom-full ${x < 30 ? 'left-0' : 'left-1/2 -translate-x-1/2'} z-10 mb-1 hidden rounded bg-black px-2 py-1 text-xs whitespace-nowrap text-white group-hover:block group-focus:block`}
              >
                {names[item]}
              </span>
            </button>
          )
        })}
      </div>
      <figcaption className="min-w-0 flex-1 basis-44 text-sm leading-6">
        <strong>
          {names[outId]}
          {count > 1 ? ' × ' + count : ''}
        </strong>
        <div className="text-muted">{methods[type]}</div>
        {materials.join('、')}
      </figcaption>
    </figure>
  )
}
