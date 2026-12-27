import { BookOpen, Compass, Fish, House, Swords, Utensils } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { site } from '@/app/site'
import serverIcon from '@/assets/server-icon.svg'
import { pageRoute, type ManualSource } from '@/components/manual/manual'
import { ManualView } from '@/components/manual/ManualView'
import { Recipe } from './Recipe'

const path = '/server/guide'
const source: ManualSource = {
  name: '服务器玩家指南',
  path,
  files: '/server-guide/',
  route: (url) => {
    const name = url.pathname.match(/^\/server-guide\/([\w-]+)\.md$/)?.[1]
    return name ? pageRoute(path, name) : null
  },
  groupIcons: {
    开始游戏: Compass,
    海岛生活: House,
    成长与冒险: Swords,
    农场生活: Fish,
    岛上厨房: Utensils,
    实用资料: BookOpen,
  },
  startHint: '打开菜单，创建海岛，种下第一颗种子',
  searchHint: '试试“洒水器”“天赋点”或“回岛”',
  feedback: { label: '加入 QQ 群 ' + site.qqGroup, href: site.qqGroupUrl },
  renderCode: (language, text) => (language === 'recipe' ? <Recipe id={text.trim()} /> : null),
}

export function GuidePage() {
  const { chapter } = useParams()
  return (
    <ManualView
      source={source}
      chapter={chapter}
      brand={
        <>
          <Link to="/server" className="flex items-center gap-2 font-semibold">
            <img src={serverIcon} alt="" className="size-[22px]" />
            服务器
          </Link>
          <Link
            to={path}
            className="-ml-2 border-l border-separator pl-3 text-muted transition-colors hover:text-foreground max-md:hidden"
          >
            玩家指南
          </Link>
        </>
      }
    />
  )
}
