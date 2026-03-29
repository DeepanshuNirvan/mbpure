import React, { useEffect, useRef, useState } from 'react'
import { useInView } from 'react-intersection-observer'

function easeOutQuart(t) {
  return 1 - Math.pow(1 - t, 4)
}

export default function CounterAnimation({
  end,
  duration = 2000,
  prefix = '',
  suffix = '',
  decimals = 0,
  className = '',
}) {
  const [count, setCount] = useState(0)
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })
  const startTimeRef = useRef(null)
  const frameRef = useRef(null)

  useEffect(() => {
    if (!inView) return

    const startAnimation = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp
      const elapsed = timestamp - startTimeRef.current
      const progress = Math.min(elapsed / duration, 1)
      const eased = easeOutQuart(progress)
      const current = eased * end

      setCount(current)

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(startAnimation)
      } else {
        setCount(end)
      }
    }

    frameRef.current = requestAnimationFrame(startAnimation)
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
    }
  }, [inView, end, duration])

  const formatted = decimals > 0
    ? count.toFixed(decimals)
    : Math.floor(count).toLocaleString('en-IN')

  return (
    <span ref={ref} className={className}>
      {prefix}{formatted}{suffix}
    </span>
  )
}
