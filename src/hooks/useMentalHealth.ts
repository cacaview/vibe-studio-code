import { useRef, useCallback } from 'react'
import { useEditorStore } from '@/stores/editorStore'
import { useModalStore } from '@/stores/modalStore'
import {
  MENTAL_HEALTH_THRESHOLD,
  MENTAL_HEALTH_WINDOW_MS,
} from '@/lib/constants'

export function useMentalHealth() {
  const hijackTimestamps = useRef<number[]>([])
  const editorReset = useEditorStore((s) => s.reset)
  const openModal = useModalStore((s) => s.openModal)

  const recordHijack = useCallback(() => {
    const now = Date.now()
    hijackTimestamps.current.push(now)

    // 清理过期记录
    const cutoff = now - MENTAL_HEALTH_WINDOW_MS
    hijackTimestamps.current = hijackTimestamps.current.filter(
      (t) => t > cutoff
    )

    // 检查是否超过阈值
    if (hijackTimestamps.current.length >= MENTAL_HEALTH_THRESHOLD) {
      editorReset()
      openModal('mentalHealth')
      hijackTimestamps.current = [] // 重置计数
    }
  }, [editorReset, openModal])

  return { recordHijack }
}
