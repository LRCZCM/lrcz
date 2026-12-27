import { Button } from '@heroui/react'
import { RefreshCw } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'

export const ADDRESS = 'mc.lrcz.com'

const PRIMARY_URL = `https://api.mcstatus.io/v2/status/java/${ADDRESS}?query=false&timeout=3`
const BACKUP_URL = `https://api.mcsrvstat.us/3/${ADDRESS}`

type SourceResult =
  { state: 'online'; players: number; max: number } | { state: 'offline' } | { state: 'failed' }

type Status =
  | { kind: 'loading' }
  | { kind: 'unknown' }
  | { kind: 'known'; online: boolean; players: number; max: number; stale: boolean }

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

async function query(url: string, signal: AbortSignal): Promise<SourceResult> {
  try {
    const response = await fetch(url, {
      signal: AbortSignal.any([signal, AbortSignal.timeout(8000)]),
    })
    if (!response.ok) return { state: 'failed' }
    const data: unknown = await response.json()
    if (!isRecord(data) || typeof data.online !== 'boolean') return { state: 'failed' }
    if (!data.online)
      return isRecord(data.debug) && data.debug.error ? { state: 'failed' } : { state: 'offline' }
    const players = data.players
    if (
      !isRecord(players) ||
      typeof players.online !== 'number' ||
      typeof players.max !== 'number' ||
      !Number.isFinite(players.online) ||
      !Number.isFinite(players.max)
    ) {
      return { state: 'failed' }
    }
    return { state: 'online', players: players.online, max: players.max }
  } catch {
    return { state: 'failed' }
  }
}

export function ServerStatus() {
  const [status, setStatus] = useState<Status>({ kind: 'loading' })
  const [refreshing, setRefreshing] = useState(false)
  const active = useRef<AbortController | null>(null)

  const refresh = useCallback(async () => {
    if (active.current) return
    const controller = new AbortController()
    active.current = controller
    setRefreshing(true)
    const { signal } = controller
    try {
      // 主源确认在线后不再请求备用源；两源都明确离线才报离线，否则保留上次结果。
      let result = await query(PRIMARY_URL, signal)
      if (!signal.aborted && result.state !== 'online') {
        const backup = await query(BACKUP_URL, signal)
        result =
          backup.state === 'online' || (result.state === 'offline' && backup.state === 'offline')
            ? backup
            : { state: 'failed' }
      }
      if (signal.aborted) return
      if (result.state === 'online') {
        setStatus({
          kind: 'known',
          online: true,
          players: result.players,
          max: result.max,
          stale: false,
        })
      } else if (result.state === 'offline') {
        setStatus({ kind: 'known', online: false, players: 0, max: 0, stale: false })
      } else {
        setStatus((previous) =>
          previous.kind === 'known' ? { ...previous, stale: true } : { kind: 'unknown' },
        )
      }
    } finally {
      if (!signal.aborted) {
        active.current = null
        setRefreshing(false)
      }
    }
  }, [])

  useEffect(() => {
    void refresh()
    const timer = setInterval(() => {
      if (!document.hidden) void refresh()
    }, 60000)
    const resume = () => {
      if (!document.hidden) void refresh()
    }
    document.addEventListener('visibilitychange', resume)
    return () => {
      active.current?.abort()
      active.current = null
      clearInterval(timer)
      document.removeEventListener('visibilitychange', resume)
    }
  }, [refresh])

  const dot =
    status.kind === 'known' && status.online
      ? 'bg-emerald-400'
      : status.kind === 'known'
        ? 'bg-rose-400'
        : 'bg-amber-300 animate-pulse motion-reduce:animate-none'
  const label =
    status.kind === 'loading'
      ? '正在确认状态…'
      : status.kind === 'unknown'
        ? '状态暂不可用'
        : status.online
          ? `服务器在线 · ${status.players}/${status.max} 人`
          : '服务器离线'
  const detail = status.kind === 'known' && status.stale ? '上次结果，刷新失败' : ''

  return (
    <div className="status flex w-fit max-w-full flex-wrap items-center gap-x-3 gap-y-1">
      <span aria-hidden="true" className={`size-2.5 shrink-0 rounded-full ${dot}`} />
      <span aria-live="polite">
        {label}
        {detail && <span className="opacity-75"> · {detail}</span>}
      </span>
      <Button
        isIconOnly
        size="sm"
        variant="ghost"
        isDisabled={refreshing}
        onPress={() => void refresh()}
        className="-mr-2 shrink-0 text-white"
        aria-label="刷新服务器状态"
      >
        <RefreshCw
          size={14}
          aria-hidden="true"
          className={refreshing ? 'animate-spin motion-reduce:animate-none' : ''}
        />
      </Button>
    </div>
  )
}
