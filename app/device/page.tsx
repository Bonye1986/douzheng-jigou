import type { Metadata } from 'next'
import { DevicePreview } from '@/components/design/device-preview'

export const metadata: Metadata = {
  title: '药问基因机构端 | 真机预览',
  description: '以 iPhone X（375×812）或 iPhone 14 Pro Max（430×932）真机分辨率直接体验机构端完整流程',
}

export default function DevicePreviewPage() {
  return <DevicePreview />
}
