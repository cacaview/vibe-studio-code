import { useState, useRef, useCallback } from 'react'

export function useStreamingText(
  text: string,
  speedMs: number = 30,
  onComplete?: () => void
) {
  const [displayText, setDisplayText] = useState('')
  const [isStreaming, setIsStreaming] = useState(false)
  const indexRef = useRef(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const onCompleteRef = useRef(onComplete)

  onCompleteRef.current = onComplete

  const start = useCallback(() => {
    indexRef.current = 0
    setDisplayText('')
    setIsStreaming(true)

    intervalRef.current = setInterval(() => {
      indexRef.current++
      if (indexRef.current >= text.length) {
        setDisplayText(text)
        setIsStreaming(false)
        if (intervalRef.current) clearInterval(intervalRef.current)
        onCompleteRef.current?.()
      } else {
        setDisplayText(text.slice(0, indexRef.current))
      }
    }, speedMs)
  }, [text, speedMs])

  const stop = useCallback(() => {
    setIsStreaming(false)
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  const skip = useCallback(() => {
    stop()
    setDisplayText(text)
    onCompleteRef.current?.()
  }, [text, stop])

  return { displayText, isStreaming, start, stop, skip }
}
