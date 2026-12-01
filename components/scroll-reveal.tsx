'use client'

import { ReactNode, useEffect, useRef } from 'react'

export function ScrollReveal({ children }: { children: ReactNode }) {
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    if (!('IntersectionObserver' in window)) {
      element.classList.add('is-visible')
      return
    }

    element.classList.add('is-ready')
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.classList.add('is-visible')
        observer.unobserve(element)
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' })

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return <div className="scroll-reveal" ref={elementRef}>{children}</div>
}
