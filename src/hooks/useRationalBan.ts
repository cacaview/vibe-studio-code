import { useEffect, useCallback, useRef } from 'react'
import { useSecurityStore } from '@/stores/securityStore'
import { RATIONAL_BAN_DURATION_MS } from '@/lib/constants'
import { BAN_KEYWORDS } from '@/data/banKeywords'

const bannedPattern = new RegExp(BAN_KEYWORDS.join('|'), 'i')

export function useRationalBan() {
  const banUser = useSecurityStore((s) => s.banUser)
  const isBanned = useSecurityStore((s) => s.isBanned)
  const banExpiry = useSecurityStore((s) => s.banExpiry)
  const unban = useSecurityStore((s) => s.unban)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Auto-unban timer
  useEffect(() => {
    if (!isBanned || !banExpiry) return

    const remaining = banExpiry - Date.now()
    if (remaining <= 0) {
      unban()
      return
    }

    timerRef.current = setTimeout(unban, remaining)
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [isBanned, banExpiry, unban])

  const checkInput = useCallback(
    (text: string): boolean => {
      if (bannedPattern.test(text)) {
        banUser(RATIONAL_BAN_DURATION_MS, '检测到理性工程思维')
        return true // was banned
      }
      return false
    },
    [banUser]
  )

  return { isBanned, banExpiry, checkInput }
}
