import { Check, ChevronUp, Minus, Play, Plus, Server, UserRound, Square, X } from 'lucide-react'
import { useLayoutEffect, useRef, useState } from 'react'
import zuri from '../assets/zuri-big.png'
import headMe from '../assets/head-me.png'
import type { DemoState, Page } from './state'

// 标题栏：左侧产品名，居中灵动岛，右侧窗口按钮
export function TitleBar({ state }: { state: DemoState }) {
  return (
    <div className="absolute inset-x-0 top-0 z-10 flex h-10 items-center pl-4 text-[15px] font-bold">
      LCML
      <Island state={state} />
      <div className="ml-auto flex">
        {[Minus, Square, X].map((Icon, i) => (
          <span key={i} className="grid h-10 w-[46px] place-items-center">
            <Icon className="size-[15px]" strokeWidth={1.2} />
          </span>
        ))}
      </div>
    </div>
  )
}

function Island({ state }: { state: DemoState }) {
  const { launch, launchProgress, task } = state
  const game = launch === 'preparing' || launch === 'running'
  const shown = game || task !== null
  const label = game ? '26.3-Fabric' : (task?.label ?? '')
  const progress = game ? launchProgress : (task?.progress ?? 0)
  const value = launch === 'running' ? '运行中' : !game && task?.done ? '已完成' : `${progress}%`

  return (
    <div
      className={`absolute top-1.5 left-1/2 flex h-7 items-center gap-2 rounded-full bg-[#0b0b0c] pr-3 pl-2 text-xs font-normal whitespace-nowrap text-white shadow-[0_8px_24px_rgba(0,0,0,0.3)] transition-[opacity,transform] duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] ${shown ? '-translate-x-1/2 scale-100 opacity-100' : '-translate-x-1/2 scale-75 opacity-0'}`}
    >
      {launch === 'running' ? (
        <span className="mx-1 size-2 animate-pulse rounded-full bg-[#34d17a]" />
      ) : !game && task?.done ? (
        <Check className="size-4 text-[#34d17a]" strokeWidth={2.4} />
      ) : (
        <svg viewBox="0 0 20 20" className="size-4 -rotate-90">
          <circle
            cx="10"
            cy="10"
            r="8"
            fill="none"
            stroke="rgba(255,255,255,.2)"
            strokeWidth="2.5"
          />
          <circle
            cx="10"
            cy="10"
            r="8"
            fill="none"
            stroke="#fff"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="50.3"
            strokeDashoffset={50.3 * (1 - progress / 100)}
          />
        </svg>
      )}
      <span>{label}</span>
      <span className="text-white/60 tabular-nums">{value}</span>
    </div>
  )
}

// 底部导航与真实启动器一致：纯文字七项（顺序即导航顺序），选中胶囊为浅色透镜
const navItems = [
  { page: 'home', label: '主页', demo: 'nav-home' },
  { page: 'instances', label: '实例', demo: 'nav-instances' },
  { page: 'download', label: '下载', demo: 'nav-download' },
  { page: 'skins', label: '皮肤', demo: 'nav-skins' },
  { page: 'tools', label: '工具', demo: 'nav-tools' },
  { page: 'multiplayer', label: '联机', demo: 'nav-multiplayer' },
  { page: 'settings', label: '设置', demo: 'nav-settings' },
]

function navOf(page: Page) {
  return page === 'onboard' ? 'home' : page
}

// 底部栏：导航、当前账号、启动按钮
export function BottomBar({ state }: { state: DemoState }) {
  const active = navOf(state.page)
  const navRef = useRef<HTMLDivElement>(null)
  const [pill, setPill] = useState({ left: 0, top: 0, width: 0, height: 0 })

  // 选中块按选中项的布局位置滑动（不受外层缩放影响）
  useLayoutEffect(() => {
    const item = navRef.current!.querySelector<HTMLElement>(`[data-page="${active}"]`)!
    setPill({
      left: item.offsetLeft,
      top: item.offsetTop,
      width: item.offsetWidth,
      height: item.offsetHeight,
    })
  }, [active])

  return (
    <div className="absolute inset-x-3 bottom-2.5 z-[3] flex items-center justify-between">
      <div
        ref={navRef}
        className="relative flex gap-1 rounded-full border border-(--lm-rim) bg-[image:var(--lm-panel)] p-1 backdrop-blur-2xl backdrop-saturate-150"
        style={{ boxShadow: 'var(--lm-panel-glow), var(--lm-panel-shadow)' }}
      >
        <span
          className="absolute rounded-full bg-(--lm-navpill) shadow-[0_2px_8px_rgba(15,23,42,0.10)] transition-[left,top,width,height,background-color] duration-[400ms] ease-[cubic-bezier(0.32,0.72,0,1)]"
          style={pill}
        />
        {navItems.map(({ page, label, demo }) => (
          <span
            key={page}
            data-page={page}
            data-demo={demo}
            className={`relative flex h-11 items-center rounded-full px-5 text-sm font-semibold whitespace-nowrap transition-colors duration-300 ${page === active ? 'text-(--lm-text)' : 'text-(--lm-text2)'}`}
          >
            {label}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <AccountDock state={state} />
        <LaunchButton state={state} />
      </div>
    </div>
  )
}

const accounts = {
  offline: { name: 'LRCZCM', status: '离线账号' },
  thirdParty: { name: 'River', status: '第三方 · LittleSkin' },
}

function AccountLabel({ account, skin }: Pick<DemoState, 'account' | 'skin'>) {
  const profile = account ? accounts[account] : { name: '添加账号', status: '还没有账号' }
  return (
    <>
      <span className="size-7 overflow-hidden rounded-lg bg-(--lm-default)">
        {account &&
          (skin === 'me' ? (
            <img src={headMe} alt="" className="size-full [image-rendering:pixelated]" />
          ) : (
            <img
              src={zuri}
              alt=""
              className="w-[58px] max-w-none -translate-x-[7px] -translate-y-[4px] [image-rendering:pixelated]"
            />
          ))}
      </span>
      <span className="flex-1 leading-tight">
        <b className="block text-sm font-semibold">{profile.name}</b>
        <small className="block text-[11px] text-(--lm-text2)">{profile.status}</small>
      </span>
    </>
  )
}

function AccountDock({ state }: { state: DemoState }) {
  return (
    <div className="relative">
      <div
        data-demo="account"
        className="flex h-[52px] items-center gap-2.5 rounded-full bg-(--lm-card) px-[18px] shadow-sm"
      >
        <AccountLabel account={state.account} skin={state.skin} />
        <ChevronUp
          className={`size-4 opacity-60 transition-transform duration-200 ${state.menuOpen ? 'rotate-180' : ''}`}
          strokeWidth={1.6}
        />
      </div>
      <div
        className={`absolute right-0 bottom-16 w-[300px] origin-bottom-right rounded-3xl border border-(--lm-rim) bg-(--lm-overlay) p-2 shadow-xl transition-[opacity,transform] duration-300 ease-out ${state.menuOpen ? '' : 'pointer-events-none translate-y-2 scale-95 opacity-0'}`}
      >
        {(['offline', 'thirdParty'] as const).map((id) => (
          <div
            key={id}
            data-demo={id}
            className="flex h-11 items-center gap-2.5 rounded-2xl px-3.5"
          >
            <AccountLabel account={id} skin={id === 'offline' ? 'me' : 'zuri'} />
            {state.account === id && <Check className="size-4" />}
          </div>
        ))}
        <div className="mx-3.5 my-1 h-px bg-current/15" />
        {(
          [
            ['正版登录', UserRound],
            ['第三方登录', Server],
            ['添加离线账号', Plus],
          ] as const
        ).map(([label, Icon]) => (
          <div key={label} className="flex h-10 items-center gap-3 px-3.5 text-[13px]">
            <Icon className="size-4 opacity-70" />
            {label}
          </div>
        ))}
      </div>
    </div>
  )
}

function LaunchButton({ state }: { state: DemoState }) {
  const { launch, launchProgress } = state
  return (
    <span
      data-demo="launch"
      className={`relative grid h-[52px] w-[176px] shrink-0 place-items-center overflow-hidden rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_8px_22px_rgba(15,23,42,0.12)] transition-[background-color,opacity] duration-300 ${launch === 'running' ? 'bg-(--lm-success) text-white' : 'bg-(--lm-primary) text-(--lm-on-primary)'} ${launch === 'disabled' ? 'opacity-40' : ''}`}
    >
      {launch === 'preparing' && (
        <i
          className="absolute inset-y-0 left-0 bg-white/20 transition-[width] duration-100 ease-linear"
          style={{ width: `${launchProgress}%` }}
        />
      )}
      <span className="relative flex items-center gap-2 text-center text-[15px] leading-tight font-bold">
        {launch === 'preparing' ? (
          <span>
            准备中 {launchProgress}%
            <small className="block text-[11px] font-normal opacity-80">点击取消</small>
          </span>
        ) : launch === 'running' ? (
          <>
            <i className="size-2 animate-pulse rounded-full bg-current" />
            <span>
              运行中
              <small className="block text-[11px] font-normal opacity-80">点击结束游戏</small>
            </span>
          </>
        ) : (
          <>
            <Play className="size-3.5" fill="currentColor" strokeWidth={0} />
            启动游戏
          </>
        )}
      </span>
    </span>
  )
}
