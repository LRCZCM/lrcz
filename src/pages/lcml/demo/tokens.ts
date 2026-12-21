import type { CSSProperties } from 'react'
import type { AccentId, Scheme } from './state'

type Tokens = CSSProperties & Record<`--lm-${string}`, string>

// 启动器配色（取自 LCML Web 前端 styles/index.css 的深浅两套变量与默认外观），与本站主题无关
const light: Tokens = {
  '--lm-text': '#171717',
  '--lm-text2': '#6e6e73',
  '--lm-muted': '#98989f',
  '--lm-primary': '#18181b',
  '--lm-on-primary': '#ffffff',
  '--lm-default': 'rgb(24 24 27 / 0.06)',
  '--lm-panel':
    'linear-gradient(135deg, rgb(255 255 255 / 0.62), rgb(246 249 255 / 0.46) 52%, rgb(252 253 255 / 0.56))',
  '--lm-card': '#ffffff',
  '--lm-overlay': '#ffffff',
  '--lm-sep': 'rgb(15 23 42 / 0.08)',
  '--lm-seg': '#ffffff',
  '--lm-navpill': '#ffffff',
  '--lm-field': '#ffffff',
  '--lm-edge': 'rgb(15 23 42 / 0.08)',
  '--lm-success': '#16a34a',
  '--lm-rim': 'rgb(255 255 255 / 0.65)',
  '--lm-panel-shadow': '0 10px 26px rgb(15 23 42 / 0.10)',
  '--lm-panel-glow': 'inset 0 1px 1px rgb(255 255 255 / 0.72)',
  '--lm-glow': 'rgb(255 255 255 / 0.75)',
}
const dark: Tokens = {
  '--lm-text': '#f5f5f7',
  '--lm-text2': '#a8a8b0',
  '--lm-muted': '#7d7d87',
  '--lm-primary': '#d4d4d8',
  '--lm-on-primary': '#18181b',
  '--lm-default': 'rgb(255 255 255 / 0.08)',
  '--lm-panel':
    'linear-gradient(135deg, rgb(255 255 255 / 0.08), rgb(255 255 255 / 0.01) 46%, rgb(255 255 255 / 0.04)), rgb(19 22 30 / 0.54)',
  '--lm-card': '#2c313e',
  '--lm-overlay': '#262a35',
  '--lm-sep': 'rgb(255 255 255 / 0.09)',
  '--lm-seg': 'rgb(255 255 255 / 0.18)',
  '--lm-navpill': 'rgb(255 255 255 / 0.18)',
  '--lm-field': '#2c313e',
  '--lm-edge': 'rgb(255 255 255 / 0.09)',
  '--lm-success': '#22c55e',
  '--lm-rim': 'rgb(255 255 255 / 0.22)',
  '--lm-panel-shadow': '0 12px 28px rgb(0 0 0 / 0.28)',
  '--lm-panel-glow': 'inset 0 1px 1px rgb(255 255 255 / 0.22)',
  '--lm-glow': 'rgb(0 0 0 / 0.45)',
}

export const schemeTokens: Record<Scheme, Tokens> = { light, dark }

// 内置主题色（与启动器 app/theme.ts 的 ACCENT_PRESETS 同一组系统色，含单色模式）
export const ACCENTS: { id: AccentId; name: string; light: string; dark: string }[] = [
  { id: 'mono', name: '默认', light: '#18181b', dark: '#d4d4d8' },
  { id: 'blue', name: '蓝', light: '#007aff', dark: '#0a84ff' },
  { id: 'purple', name: '紫', light: '#af52de', dark: '#bf5af2' },
  { id: 'pink', name: '粉', light: '#ff2d55', dark: '#ff375f' },
  { id: 'orange', name: '橙', light: '#ff9500', dark: '#ff9f0a' },
  { id: 'green', name: '绿', light: '#34c759', dark: '#30d158' },
]

function contrastForeground(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  const yiq = (r * 299 + g * 587 + b * 114) / 1000
  return yiq >= 168 ? '#18181b' : '#ffffff'
}

// 当前主题色落到演示窗口上的强调色变量（主色 + 其上的文字色）
export function accentVars(scheme: Scheme, accent: AccentId): Tokens {
  const preset = ACCENTS.find((a) => a.id === accent)!
  const hex = scheme === 'dark' ? preset.dark : preset.light
  return { '--lm-primary': hex, '--lm-on-primary': contrastForeground(hex) }
}

// 动态环境光背景（与启动器 .lcml-bg 同配方：底色渐变 + 三团色彩雾）
export const ambient: Record<Scheme, { base: string; blobs: string[] }> = {
  light: {
    base: 'linear-gradient(130deg, #eef1f8, #f3eefb 60%, #e8f2f6)',
    blobs: ['rgb(174 188 245 / 0.65)', 'rgb(205 188 242 / 0.6)', 'rgb(168 216 240 / 0.6)'],
  },
  dark: {
    base: 'linear-gradient(to bottom right, #1b2942, #0d1626 55%, #070d18)',
    blobs: ['rgb(110 165 245 / 0.72)', 'rgb(155 105 230 / 0.62)', 'rgb(240 125 200 / 0.55)'],
  },
}

// 启动器的线性图标：16px、线宽 1.6
export const ic = { className: 'size-4 shrink-0', strokeWidth: 1.6 }

export const fade =
  'transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none'
