import { Spinner } from '@heroui/react'
import { MotionConfig } from 'motion/react'
import { Suspense, lazy } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { HomePage } from '@/pages/home/HomePage'
import { LcmlPage } from '@/pages/lcml/LcmlPage'
import { ManualPage } from '@/pages/lcml/ManualPage'
import { PluginPage } from '@/pages/plugins/PluginPage'
import { PluginsPage } from '@/pages/plugins/PluginsPage'
import { GuidePage } from '@/pages/server/GuidePage'

const ServerPage = lazy(() =>
  import('@/pages/server/ServerPage').then(({ ServerPage }) => ({ default: ServerPage })),
)

export function App() {
  // 系统开启“减少动效”时，Motion 去掉位移与缩放，只保留淡入。
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/lcml" element={<LcmlPage />} />
          <Route path="/lcml/manual/:chapter?" element={<ManualPage />} />
          <Route path="/server/guide/:chapter?" element={<GuidePage />} />
          <Route
            path="/server"
            element={
              <Suspense
                fallback={
                  <div className="flex min-h-svh items-center justify-center bg-background">
                    <Spinner size="lg" aria-label="加载服务器页面" />
                  </div>
                }
              >
                <ServerPage />
              </Suspense>
            }
          />
          <Route path="/plugins" element={<PluginsPage />} />
          <Route path="/plugins/:id/:chapter?" element={<PluginPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  )
}
