'use client'
import { useEffect } from 'react'

// One delegated pointer handler, with no React updates on the animation path.
export function Interactions() {
  useEffect(() => {
    const enabled = matchMedia(
      '(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)',
    )
    let active: HTMLElement | null = null,
      panel: HTMLElement | null = null,
      frame = 0
    const clear = (el: HTMLElement | null) => {
      if (!el) return
      for (const key of ['--mx', '--my', '--rx', '--ry', '--sx', '--sy'])
        el.style.removeProperty(key)
    }
    function reset() {
      cancelAnimationFrame(frame)
      clear(active)
      clear(panel)
      active = panel = null
    }
    function move(e: PointerEvent) {
      if (!enabled.matches || !(e.target instanceof Element)) return
      const button = e.target.closest<HTMLElement>(
        '.actions a,.socials a,.socials button,.talk,.controls button,.work-links button,.links a',
      )
      const surface = e.target.closest<HTMLElement>('.universe,.flow')
      if (button !== active) {
        clear(active)
        active = button
      }
      if (surface !== panel) {
        clear(panel)
        panel = surface
      }
      cancelAnimationFrame(frame)
      if (!button && !surface) return
      frame = requestAnimationFrame(() => {
        if (button) {
          const box = button.getBoundingClientRect()
          button.style.setProperty(
            '--mx',
            ((e.clientX - box.left) / box.width - 0.5) * 8 + 'px',
          )
          button.style.setProperty(
            '--my',
            ((e.clientY - box.top) / box.height - 0.5) * 7 + 'px',
          )
        }
        if (surface) {
          const box = surface.getBoundingClientRect()
          const x = (e.clientX - box.left) / box.width,
            y = (e.clientY - box.top) / box.height
          surface.style.setProperty('--rx', (y - 0.5) * -8 + 'deg')
          surface.style.setProperty('--ry', (x - 0.5) * 9 + 'deg')
          surface.style.setProperty('--sx', x * 100 + '%')
          surface.style.setProperty('--sy', y * 100 + '%')
        }
      })
    }
    document.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', reset)
    window.addEventListener('scroll', reset, { passive: true })
    enabled.addEventListener('change', reset)
    return () => {
      reset()
      document.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', reset)
      window.removeEventListener('scroll', reset)
      enabled.removeEventListener('change', reset)
    }
  }, [])
  return null
}
