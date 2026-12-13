import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface AnimatedCounterProps {
  value: number
  prefix?: string
  suffix?: string
  decimals?: number
  displayOverride?: string
  duration?: number
  className?: string
}

export function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  displayOverride,
  duration = 1.9,
  className = '',
}: AnimatedCounterProps) {
  const containerRef = useRef<HTMLSpanElement>(null)
  const numberRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = containerRef.current
    const numEl = numberRef.current
    if (!el || !numEl) return

    const formatNumber = (val: number) =>
      Intl.NumberFormat('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }).format(Number(val.toFixed(decimals)))

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (displayOverride) {
      if (reducedMotion) {
        numEl.textContent = displayOverride
        return
      }
      const proxy = { ratio: 0 }
      const ctx = gsap.context(() => {
        gsap.to(proxy, {
          ratio: 1,
          duration: 1.4,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
          onUpdate: () => {
            const denom = Math.max(1, Math.round(1 + proxy.ratio * 5))
            numEl.textContent = `1/${denom}`
          },
          onComplete: () => {
            numEl.textContent = displayOverride
          },
        })
      }, el)
      return () => ctx.revert()
    }

    if (reducedMotion) {
      numEl.textContent = formatNumber(value)
      return
    }

    const counter = { current: 0 }
    const ctx = gsap.context(() => {
      gsap.to(counter, {
        current: value,
        duration,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
        onUpdate: () => {
          numEl.textContent = formatNumber(counter.current)
        },
        onComplete: () => {
          numEl.textContent = formatNumber(value)
        },
      })
    }, el)

    return () => ctx.revert()
  }, [value, decimals, duration, displayOverride])

  const accessibleLabel = displayOverride
    ? `${displayOverride} ${suffix}`.trim()
    : `${prefix}${Intl.NumberFormat('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }).format(value)}${suffix ? ` ${suffix}` : ''}`

  return (
    <span ref={containerRef} className={`inline-flex items-baseline tabular-nums ${className}`} aria-label={accessibleLabel}>
      {prefix && !displayOverride && <span className="text-[#9CA6BA] mr-1 text-[0.55em] font-normal">{prefix}</span>}
      {displayOverride && <span className="text-[#9CA6BA] mr-1 text-[0.55em] font-normal">~</span>}
      <span ref={numberRef} aria-hidden="true">
        {displayOverride ? '1/1' : '0'}
      </span>
      {suffix && (
        <span className="ml-2 text-[0.36em] font-mono uppercase tracking-[0.18em] text-[#9CA6BA] font-normal">
          {suffix}
        </span>
      )}
    </span>
  )
}
