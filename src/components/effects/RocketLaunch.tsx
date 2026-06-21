import { useEffect, useState, useCallback } from 'react'
import { useEffectsStore } from '@/stores/effectsStore'
import { ROCKET_LAUNCH_DURATION_MS } from '@/lib/constants'
import { cn } from '@/lib/cn'

/**
 * Full-screen rocket launch animation.
 * Renders only when `rocketActive` is true.
 * Rocket emoji rises from bottom to top over 2.5s, with exhaust particles.
 * On completion, triggers fireworks and clears rocket state.
 */
export function RocketLaunch() {
  const rocketActive = useEffectsStore((s) => s.rocketActive)
  const setRocketActive = useEffectsStore((s) => s.setRocketActive)
  const setFireworksActive = useEffectsStore((s) => s.setFireworksActive)
  const [show, setShow] = useState(false)

  const handleComplete = useCallback(() => {
    setShow(false)
    setRocketActive(false)
    setFireworksActive(true)
  }, [setRocketActive, setFireworksActive])

  useEffect(() => {
    if (!rocketActive) {
      setShow(false)
      return
    }

    setShow(true)

    const timer = setTimeout(() => {
      handleComplete()
    }, ROCKET_LAUNCH_DURATION_MS)

    return () => clearTimeout(timer)
  }, [rocketActive, handleComplete])

  if (!show) return null

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center overflow-hidden bg-black/80"
      aria-hidden="true"
    >
      {/* Background star field */}
      <div className="absolute inset-0">
        {Array.from({ length: 40 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.7 + 0.3,
            }}
          />
        ))}
      </div>

      {/* Rocket container — animated via CSS */}
      <div
        className="rocket-trajectory relative flex flex-col items-center"
        style={{
          animationDuration: `${ROCKET_LAUNCH_DURATION_MS}ms`,
        }}
      >
        {/* Exhaust trail */}
        <div className="absolute bottom-full left-1/2 -translate-x-1/2">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                'rocket-exhaust-particle absolute left-1/2 -translate-x-1/2 rounded-full',
                i % 2 === 0 ? 'bg-orange-400' : 'bg-yellow-300'
              )}
              style={{
                width: `${Math.random() * 6 + 3}px`,
                height: `${Math.random() * 6 + 3}px`,
                animationDelay: `${i * 0.08}s`,
              }}
            />
          ))}
        </div>

        {/* Rocket emoji */}
        <span
          className="relative z-10 text-6xl md:text-8xl drop-shadow-[0_0_30px_rgba(255,165,0,0.8)]"
          role="img"
          aria-label="Rocket launching"
        >
          🚀
        </span>
      </div>
    </div>
  )
}
