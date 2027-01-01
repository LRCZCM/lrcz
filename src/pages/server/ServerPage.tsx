import {
  Button,
  ButtonGroup,
  buttonVariants,
  ToggleButton,
  ToggleButtonGroup,
  Tooltip,
} from '@heroui/react'
import {
  X,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  Copy,
  Moon,
  Sun,
  Sunset,
} from 'lucide-react'
import { flushSync } from 'react-dom'
import { Link } from 'react-router'
import { Island } from './Island'
import { ServerStatus, ADDRESS as address } from './ServerStatus'
import { useState, useEffect, useRef } from 'react'
import serverIcon from '@/assets/server-icon.svg'
import { SiteFooter } from '@/components/SiteFooter'
import { serverGroup, site } from '@/app/site'
import day from './assets/day.avif'
import sunset from './assets/sunset.avif'
import night from './assets/night.avif'
import farm from './assets/farm.avif'
import fishing from './assets/fishing.avif'
import kitchen from './assets/kitchen.avif'
import expedition from './assets/expedition.avif'
import tomato from './assets/tomato.webp'
import rod from './assets/rod.webp'
import cake from './assets/cake.webp'
import sword from './assets/sword.webp'
import './server.css'

const times = [
  ['晴昼', Sun, day],
  ['黄昏', Sunset, sunset],
  ['星夜', Moon, night],
] as const
const stories = [
  {
    name: '四季耕作',
    icon: tomato,
    photo: farm,
    description: '看季节选种，给田地浇水。等荷兰豆爬满架子，就能收获了。',
  },
  {
    name: '海边垂钓',
    icon: rod,
    photo: fishing,
    description: '鱼咬钩后，控制收线力度，让鱼留在绿色区域。',
  },
  {
    name: '岛上厨房',
    icon: cake,
    photo: kitchen,
    description: '把钓来的鱼切片，放进平底锅，看准火候翻面。',
  },
  {
    name: '裂隙远征',
    icon: sword,
    photo: expedition,
    description: '和岛友一起进入限时开放的裂隙，带上战利品，在关闭前返回。',
  },
]
function CopyAddress() {
  const [msg, setMsg] = useState('')
  const timer = useRef<number>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  async function copy() {
    try {
      await navigator.clipboard.writeText(address)
      setMsg('已复制')
    } catch {
      setMsg('请手动复制')
    }
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setMsg(''), 2400)
  }
  return (
    <div className="address">
      <span className="text-base font-semibold select-all sm:text-lg">{address}</span>
      <Button aria-label="复制服务器地址" onPress={copy}>
        {msg === '已复制' ? <Check size={17} /> : <Copy size={17} />}
        <span aria-live="polite">{msg || '复制'}</span>
      </Button>
    </div>
  )
}
export function ServerPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  const modal = useRef<HTMLDialogElement>(null)

  const [time, setTime] = useState(0)
  const [story, setStory] = useState<number | null>(null)
  function showStory(index: number) {
    // 原生弹窗打开时需要能立即聚焦关闭按钮、读取本次选择的标题。
    flushSync(() => setStory(index))
    modal.current!.showModal()
  }
  return (
    <main className="server-page bg-background text-foreground">
      <title>来日创造 · Minecraft 服务器</title>
      <section className={'ocean t' + time}>
        <div className="scene">
          <img
            className="island"
            key={time}
            src={times[time][2]}
            alt={'海岛木屋与栈桥 · ' + times[time][0]}
          />
          <Island labels={stories.map((s) => s.name)} onPick={showStory} time={time} />
          <header>
            <Link to="/" className="brand">
              <img className="size-8" src={serverIcon} alt="" />
              {site.nameZh}
            </Link>
            <nav className="max-[380px]:text-sm">
              <a
                href={serverGroup.qqGroupUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`加入 QQ 群 ${serverGroup.qqGroup}`}
              >
                QQ 群 <span className="max-[500px]:hidden">{serverGroup.qqGroup}</span>
              </a>
              <Link to="/server/guide">玩家指南</Link>
              <a href="#join">如何加入</a>
              <Link to="/lcml">
                LCML <ArrowUpRight size={15} />
              </Link>
            </nav>
          </header>
        </div>
        <div className="server-info">
          <div className="intro">
            <div className="version">Java 26.4.1</div>
            <h1>
              来日创造
              <br />
              你的岛
              <b />
            </h1>

            <ServerStatus />
            <div className="join-actions">
              <CopyAddress />
              <Link to="/server/guide" className={buttonVariants({ variant: 'outline' })}>
                <BookOpen size={18} />
                玩家指南
              </Link>
            </div>
          </div>
          <div className="bar dark">
            <ButtonGroup fullWidth className="belt" aria-label="岛上玩法" variant="secondary">
              {stories.map(({ name, icon }, i) => (
                <Tooltip key={name}>
                  <Button
                    fullWidth
                    isIconOnly
                    variant="secondary"
                    aria-label={'查看' + name}
                    onPress={() => showStory(i)}
                  >
                    <img src={icon} alt="" />
                  </Button>
                  <Tooltip.Content>{name}</Tooltip.Content>
                </Tooltip>
              ))}
            </ButtonGroup>
            <ToggleButtonGroup
              fullWidth
              aria-label="岛屿光照"
              disallowEmptySelection
              selectedKeys={[times[time][0]]}
              onSelectionChange={(keys) => setTime(times.findIndex(([name]) => keys.has(name)))}
            >
              {times.map(([name, Icon]) => (
                <Tooltip key={name}>
                  <ToggleButton isIconOnly id={name} aria-label={name}>
                    <Icon size={17} />
                  </ToggleButton>
                  <Tooltip.Content>{name}</Tooltip.Content>
                </Tooltip>
              ))}
            </ToggleButtonGroup>
          </div>
          <a
            href="#join"
            aria-label="查看加入教程"
            className={buttonVariants({
              variant: 'ghost',
              isIconOnly: true,
              className: 'scroll-hint',
            })}
          >
            <ChevronDown size={20} />
          </a>
        </div>
      </section>
      <dialog
        ref={modal}
        aria-labelledby="title"
        onClick={(e) => {
          if (e.target === modal.current) e.currentTarget.close()
        }}
      >
        {story !== null && (
          <div className="gallery">
            <button className="dismiss" aria-label="关闭" onClick={() => modal.current!.close()}>
              <X size={20} />
            </button>
            <img
              className="real"
              key={story}
              src={stories[story].photo}
              alt={stories[story].name + (story === 3 ? ' · 短片场景' : ' · 游戏实机')}
            />
            <div className="caption">
              <img src={stories[story].icon} alt="" />
              <div>
                <h3 id="title">{stories[story].name}</h3>
                <p>{stories[story].description}</p>
              </div>
            </div>
          </div>
        )}
      </dialog>
      <section id="join">
        <h2>给你留了个位置。</h2>
        <p>
          打开 Minecraft Java 版 26.4.1
          <br />
          选择「多人游戏」→「添加服务器」，填入下方地址。
        </p>
        <CopyAddress />
        <Link to="/lcml" className={buttonVariants({ variant: 'ghost' })}>
          下载 LCML 启动器 <ArrowUpRight size={16} />
        </Link>
      </section>
      <SiteFooter hideGroup />
    </main>
  )
}
