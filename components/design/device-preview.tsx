'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import { Ruler, Smartphone } from 'lucide-react'
import { InstitutionEntry } from '@/components/mini/institution-entry'

const DEVICES = [
  { id: 'iphone-x', name: 'iPhone X', width: 375, height: 812, screenWidthMm: 62.3 },
  { id: 'iphone-14-pro-max', name: 'iPhone 14 Pro Max', width: 430, height: 932, screenWidthMm: 71.2 },
] as const

type DeviceId = (typeof DEVICES)[number]['id']

const CARD_W_MM = 85.6
const CARD_H_MM = 53.98
const DEFAULT_PX_PER_MM = 96 / 25.4
const STORAGE_KEY = 'drugene-institution-device-px-per-mm'

export function DevicePreview() {
  const [deviceId, setDeviceId] = useState<DeviceId>('iphone-x')
  const [actualSize, setActualSize] = useState(false)
  const [showCard, setShowCard] = useState(false)
  const [pxPerMm, setPxPerMm] = useState(DEFAULT_PX_PER_MM)

  useEffect(() => {
    const saved = Number(window.localStorage.getItem(STORAGE_KEY))
    if (saved >= 2 && saved <= 8) setPxPerMm(saved)
  }, [])

  const updatePxPerMm = (value: number) => {
    setPxPerMm(value)
    window.localStorage.setItem(STORAGE_KEY, String(value))
  }

  const device = DEVICES.find((d) => d.id === deviceId) ?? DEVICES[0]
  const scale = actualSize ? (device.screenWidthMm * pxPerMm) / device.width : 1
  const scaledW = Math.round(device.width * scale)
  const scaledH = Math.round(device.height * scale)

  return (
    <main className="flex min-h-dvh items-center justify-center bg-muted min-[431px]:py-6">
      <div className="fixed left-4 top-4 z-50 hidden w-64 flex-col gap-3 rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-sm min-[431px]:flex">
        <div className="flex flex-col gap-2 border-b border-border pb-3">
          <span className="text-sm font-semibold">机型</span>
          <div role="radiogroup" aria-label="选择机型" className="flex flex-col gap-1 rounded-xl bg-muted p-1">
            {DEVICES.map((d) => {
              const selected = d.id === deviceId
              return (
                <button
                  key={d.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setDeviceId(d.id)}
                  className={`flex items-center justify-between rounded-lg px-3 py-1.5 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    selected ? 'bg-card font-semibold text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <span>{d.name}</span>
                  <span className="font-mono">
                    {d.width}×{d.height}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <span className="text-sm font-semibold">实际尺寸</span>
            <span className="text-xs leading-relaxed text-muted-foreground">
              {actualSize ? `模拟手机实物大小 · ${Math.round(scale * 100)}%` : '1:1 像素 · 100%'}
            </span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={actualSize}
            aria-label="按手机实际尺寸缩放"
            onClick={() => setActualSize((v) => !v)}
            className={`relative h-6 w-11 shrink-0 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card ${
              actualSize ? 'bg-primary' : 'bg-muted-foreground/30'
            }`}
          >
            <span
              className={`absolute left-0.5 top-0.5 size-5 rounded-full bg-card shadow-sm transition-transform ${
                actualSize ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {actualSize && (
          <div className="flex flex-col gap-2 border-t border-border pt-3">
            <div className="flex items-center justify-between">
              <label htmlFor="px-per-mm" className="text-xs font-medium">
                屏幕校准
              </label>
              <span className="font-mono text-xs text-muted-foreground">{pxPerMm.toFixed(2)} px/mm</span>
            </div>
            <input
              id="px-per-mm"
              type="range"
              min={2}
              max={8}
              step={0.01}
              value={pxPerMm}
              onChange={(e) => updatePxPerMm(Number(e.target.value))}
              className="w-full accent-primary"
            />
            <button
              type="button"
              aria-pressed={showCard}
              onClick={() => setShowCard((v) => !v)}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Ruler className="size-3.5" aria-hidden="true" />
              {showCard ? '隐藏校准卡' : '用银行卡校准'}
            </button>
            {showCard && (
              <div className="flex flex-col items-center gap-2">
                <div
                  aria-hidden="true"
                  className="rounded-md border-2 border-dashed border-primary bg-primary/5"
                  style={{ width: CARD_W_MM * pxPerMm, height: CARD_H_MM * pxPerMm, maxWidth: 'none' }}
                />
                <p className="text-xs leading-relaxed text-muted-foreground">
                  把银行卡贴在屏幕上，拖动滑块直到虚线框与卡片一样大。校准会保存在本机。
                </p>
              </div>
            )}
            <p className="flex items-start gap-1.5 text-xs leading-relaxed text-muted-foreground">
              <Smartphone className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
              按 {device.name} 屏幕宽约 {device.screenWidthMm}mm 换算，浏览器缩放需保持 100%。
            </p>
          </div>
        )}
      </div>

      <div
        className={
          actualSize
            ? 'relative shrink-0 overflow-hidden shadow-sm ring-1 ring-border'
            : 'relative h-dvh w-screen shrink-0 overflow-hidden min-[431px]:h-(--device-h) min-[431px]:w-(--device-w) min-[431px]:shadow-sm min-[431px]:ring-1 min-[431px]:ring-border'
        }
        style={
          actualSize
            ? { width: scaledW, height: scaledH }
            : ({ '--device-w': `${device.width}px`, '--device-h': `${device.height}px` } as CSSProperties)
        }
      >
        <div
          role="region"
          aria-label="小程序真机预览"
          className={
            actualSize
              ? 'mini-screen absolute left-0 top-0 overflow-hidden bg-background'
              : 'mini-screen relative size-full overflow-hidden bg-background'
          }
          style={
            actualSize
              ? { width: device.width, height: device.height, transform: `scale(${scale})`, transformOrigin: 'top left' }
              : undefined
          }
        >
          <InstitutionEntry />
        </div>
      </div>
    </main>
  )
}
