import {
  ChevronDown,
  Download,
  Folder,
  Gamepad2,
  Info,
  Paintbrush,
  Plus,
  RotateCw,
  Search,
} from 'lucide-react'
import alex from '../assets/alex.png'
import ari from '../assets/ari.png'
import efe from '../assets/efe.png'
import kai from '../assets/kai.png'
import me from '../assets/me.png'
import steve from '../assets/steve.png'
import sunny from '../assets/sunny.png'
import zuri from '../assets/zuri.png'
import type { DemoState } from './state'
import { ACCENTS, fade, ic } from './tokens'
import { Btn, Card, IconBtn, Panel, Seg } from './ui'

const defaultSkins = [
  ['zuri', 'Zuri', zuri],
  ['alex', 'Alex', alex],
  ['ari', 'Ari', ari],
  ['efe', 'Efe', efe],
  ['kai', 'Kai', kai],
  ['steve', 'Steve', steve],
  ['sunny', 'Sunny', sunny],
]

// 皮肤页：左侧皮肤面板，右侧人物随选中的皮肤变化
export function SkinsView({ state }: { state: DemoState }) {
  const shown = state.page === 'skins'
  return (
    <>
      <Panel
        className={`absolute top-0 bottom-0 left-4 w-[560px] overflow-hidden px-4 py-3.5 ${fade} ${shown ? '' : 'pointer-events-none -translate-x-6 opacity-0'}`}
      >
        <div className="flex items-center gap-2">
          <Seg items={['皮肤', '披风']} active={0} />
          <span className="ml-auto grid size-8 place-items-center">
            <RotateCw {...ic} />
          </span>
        </div>
        <div className="mt-2.5 flex items-center gap-2">
          <span className="ml-auto flex gap-2">
            <Btn>
              <Plus {...ic} />
              添加皮肤
              <ChevronDown className="size-3.5 opacity-60" strokeWidth={1.6} />
            </Btn>
            <IconBtn>
              <Folder {...ic} />
            </IconBtn>
          </span>
        </div>
        <div className="mt-2.5 h-[414px] overflow-hidden">
          <div
            className={`transition-transform duration-500 ease-out ${state.skinScrolled ? '-translate-y-[230px]' : ''}`}
          >
            {' '}
            <div className="flex items-start gap-2 rounded-2xl bg-(--lm-card) px-3.5 py-2.5 text-xs leading-relaxed text-(--lm-text2) shadow-[0_1px_3px_rgba(0,0,0,0.08)]">
              <Info className="mt-px size-4 shrink-0 text-amber-600" strokeWidth={1.6} />
              离线账号的皮肤与披风在启动游戏时由本机临时皮肤服务器提供，只有你自己看得到；多人服务器上其他玩家仍看到默认皮肤。
            </div>
            <div className="mt-3.5 mb-1.5 text-sm font-bold">我的皮肤</div>
            <p className="mb-2 text-xs text-(--lm-text2)">
              把 PNG 皮肤拖到这里，或点击“添加皮肤”。
            </p>
            <div className="grid grid-cols-4 gap-4">
              <SkinTile id="me" name="LRCZCM" src={me} on={state.skin === 'me'} />
            </div>
            <div className="mt-3.5 mb-2 text-sm font-bold">默认皮肤</div>
            <div className="grid grid-cols-4 gap-4">
              {defaultSkins.map(([id, name, src]) => (
                <SkinTile key={id} id={id} name={name} src={src} on={state.skin === id} />
              ))}
            </div>
          </div>
        </div>
      </Panel>
      {/* 宽臂 / 纤细是浮在主页人物头顶的胶囊，不在抽屉工具行里 */}
      <div
        className={`absolute top-[34px] left-[830px] z-20 -translate-x-1/2 ${fade} ${shown ? '' : 'pointer-events-none -translate-x-6 opacity-0'}`}
      >
        <Seg items={['宽臂', '纤细']} active={0} />
      </div>
    </>
  )
}

function SkinTile({ id, name, src, on }: { id: string; name: string; src: string; on: boolean }) {
  return (
    <div
      data-demo={`skin-${id}`}
      className={`relative flex h-[168px] flex-col items-center justify-end gap-1.5 rounded-[20px] bg-(--lm-card) pb-2.5 text-[13px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] outline-2 -outline-offset-2 transition-[outline-color] duration-200 ${on ? 'outline-(--lm-primary)' : 'outline-transparent'}`}
    >
      <em
        className={`absolute top-2 left-2 rounded-full bg-(--lm-success) px-2 text-[11px] text-white not-italic transition-opacity duration-200 ${on ? 'opacity-100' : 'opacity-0'}`}
      >
        使用中
      </em>
      <img src={src} alt="" className="h-[120px] [image-rendering:pixelated]" />
      {name}
    </div>
  )
}

const sections = [
  ['游戏', Gamepad2, '#3d9b4f'],
  ['下载', Download, '#2f7fd0'],
  ['外观', Paintbrush, '#44403c'],
  ['关于', Info, '#8a8f98'],
] as const

// 设置页的“外观”分区：主题（颜色模式 + 主题色）与背景（环境光 / 图片 / 系统亚克力）
export function SettingsView({ state }: { state: DemoState }) {
  const shown = state.page === 'settings'
  return (
    <div
      className={`absolute top-0 right-4 bottom-0 left-4 flex gap-5 ${fade} ${shown ? '' : 'pointer-events-none -translate-x-6 opacity-0'}`}
    >
      <Panel className="flex w-[200px] flex-col gap-1 p-3">
        <div className="mb-1.5 flex h-[30px] items-center gap-1.5 rounded-xl bg-(--lm-field) px-2.5 text-xs text-(--lm-muted) shadow-[inset_0_0_0_1px_var(--lm-edge)]">
          <Search className="size-3.5" strokeWidth={1.6} />
          搜索设置
        </div>
        {sections.map(([label, Icon, color]) => (
          <span
            key={label}
            className={`flex h-[34px] items-center gap-2 rounded-[14px] px-2.5 ${label === '外观' ? 'bg-[color-mix(in_srgb,var(--lm-primary)_14%,transparent)] font-medium shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--lm-primary)_38%,transparent)]' : 'text-(--lm-text2)'}`}
          >
            <span
              className="grid size-6 shrink-0 place-items-center rounded-lg text-white"
              style={{ background: color }}
            >
              <Icon className="size-3.5" strokeWidth={1.8} />
            </span>
            {label}
          </span>
        ))}
      </Panel>
      <Panel className="flex-1 overflow-hidden">
        <div className="mx-auto max-w-[760px] px-[22px] py-[18px]">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-xl bg-[#44403c] text-white">
              <Paintbrush className="size-[18px]" strokeWidth={1.6} />
            </span>
            <span className="leading-tight">
              <h4 className="text-lg font-bold">外观</h4>
              <small className="block text-xs text-(--lm-text2)">主题、背景与界面</small>
            </span>
          </div>
          <div className="mt-4 mb-2 text-sm font-bold">主题</div>
          <Card>
            <Row title="颜色模式">
              <Seg
                tinted
                items={['跟随系统', '浅色', '深色']}
                active={state.scheme === 'dark' ? 2 : 1}
                demo={(i) => ['scheme-system', 'scheme-light', 'scheme-dark'][i]}
              />
            </Row>
            <Row title="主题色" divided>
              <Dots
                colors={ACCENTS.map((a) =>
                  a.id === 'mono'
                    ? `linear-gradient(90deg, ${state.scheme === 'dark' ? a.dark : '#ffffff'} 50%, ${state.scheme === 'dark' ? '#2c313e' : a.light} 50%)`
                    : state.scheme === 'dark'
                      ? a.dark
                      : a.light,
                )}
                active={ACCENTS.findIndex((a) => a.id === state.accent)}
                demo={(i) => `accent-${ACCENTS[i].id}`}
                custom
              />
            </Row>
          </Card>
          <p className="px-1 pt-2 text-xs text-(--lm-text2)">
            选择“跟随系统”时，随 Windows 的深浅色自动切换。
          </p>
          <div className="mt-4 mb-2 text-sm font-bold">背景</div>
          <Card>
            <Row title="背景">
              <Seg
                tinted
                items={['环境光', '图片', '系统亚克力']}
                active={state.background === 'image' ? 1 : 0}
                demo={(i) => ['bg-ambient', 'bg-image', 'bg-acrylic'][i]}
              />
            </Row>
            {state.background === 'image' && (
              <Row title="背景图片" divided>
                <Btn>
                  <Folder {...ic} />
                  选择图片
                </Btn>
              </Row>
            )}
          </Card>
          <div className="mt-4 mb-2 text-sm font-bold">面板</div>
          <Card>
            <Row title="面板不透明度" hint="侧栏与底部栏透出背景的程度，看不清文字时调高">
              <span className="flex items-center gap-3">
                <span className="relative h-1.5 w-[180px] rounded-full bg-(--lm-default)">
                  <i
                    className="absolute inset-y-0 left-0 rounded-full bg-(--lm-primary)"
                    style={{ width: '72%' }}
                  />
                  <i
                    className="absolute top-1/2 h-4 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-(--lm-edge) bg-white shadow"
                    style={{ left: '72%' }}
                  />
                </span>
                <span className="text-[13px] text-(--lm-text2) tabular-nums">72%</span>
              </span>
            </Row>
          </Card>
        </div>
      </Panel>
    </div>
  )
}

function Row({
  title,
  hint,
  divided,
  children,
}: {
  title: string
  hint?: string
  divided?: boolean
  children: React.ReactNode
}) {
  return (
    <div
      className={`flex min-h-14 items-center justify-between px-5 ${divided ? 'border-t border-(--lm-sep)' : ''}`}
    >
      <span className="leading-snug">
        <span className="block text-sm">{title}</span>
        {hint && <small className="mt-0.5 block text-xs text-(--lm-text2)">{hint}</small>}
      </span>
      {children}
    </div>
  )
}

function Dots({
  colors,
  active,
  demo,
  custom,
}: {
  colors: string[]
  active: number
  demo?: (index: number) => string | undefined
  custom?: boolean
}) {
  return (
    <span className="flex items-center gap-2">
      {colors.map((c, i) => (
        <i
          key={c}
          data-demo={demo?.(i)}
          className={`size-[26px] rounded-full transition-shadow duration-300 ${i === active ? 'shadow-[0_0_0_2px_var(--lm-card),0_0_0_4px_var(--lm-text2)]' : ''}`}
          style={{ background: c }}
        />
      ))}
      {custom && (
        <i
          className="grid size-[26px] place-items-center rounded-full text-[13px] font-bold text-white not-italic"
          style={{
            background:
              'conic-gradient(#f87171, #facc15, #4ade80, #38bdf8, #818cf8, #e879f9, #f87171)',
          }}
        >
          +
        </i>
      )}
    </span>
  )
}
