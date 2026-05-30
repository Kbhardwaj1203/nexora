import { useEffect, useRef, useState } from 'react'

export function useReveal(threshold = 0.05) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const show = () => setVisible(true)

    const isInView = () => {
      const rect = el.getBoundingClientRect()
      return rect.top < window.innerHeight * 0.95 && rect.bottom > 0
    }

    if (isInView()) {
      show()
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          show()
          observer.disconnect()
        }
      },
      { threshold, rootMargin: '0px 0px 5% 0px' },
    )

    observer.observe(el)

    const onScroll = () => {
      if (isInView()) {
        show()
        observer.disconnect()
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    const fallback = setTimeout(show, 1500)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      clearTimeout(fallback)
    }
  }, [threshold])

  return [ref, visible]
}
