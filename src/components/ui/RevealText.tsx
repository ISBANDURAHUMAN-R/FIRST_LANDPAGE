import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface RevealTextProps {
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  trigger?: 'load' | 'view'
  delay?: number
  className?: string
}

export function RevealText({
  text,
  as: Tag = 'h2',
  trigger = 'view',
  delay = 0,
  className = '',
}: RevealTextProps) {
  const rootRef = useRef<HTMLElement | null>(null)
  const words = text.split(' ')

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const wordEls = el.querySelectorAll('[data-reveal-word]')
    if (!wordEls.length) return

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(wordEls, { yPercent: 0, opacity: 1 })
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordEls,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          delay,
          stagger: 0.055,
          ease: 'power3.out',
          scrollTrigger:
            trigger === 'view'
              ? {
                  trigger: el,
                  start: 'top 86%',
                  once: true,
                }
              : undefined,
        }
      )
    }, el)

    return () => ctx.revert()
  }, [text, trigger, delay])

  return (
    <Tag ref={rootRef as never} className={className}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-top mr-[0.26em] last:mr-0">
          <span data-reveal-word className="inline-block will-change-transform">
            {word}
          </span>
        </span>
      ))}
    </Tag>
  )
}
