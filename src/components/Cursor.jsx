import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const prog = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(max-width:760px)').matches) return
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, raf
    const onMove = (e) => {
      mx = e.clientX; my = e.clientY
      if (dot.current) { dot.current.style.left = mx + 'px'; dot.current.style.top = my + 'px' }
    }
    window.addEventListener('mousemove', onMove)
    const r = () => {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18
      if (ring.current) { ring.current.style.left = rx + 'px'; ring.current.style.top = ry + 'px' }
      raf = requestAnimationFrame(r)
    }
    r()

    const hot = (on) => () => ring.current && ring.current.classList.toggle('hot', on)
    const hots = document.querySelectorAll('[data-hot]')
    hots.forEach((el) => {
      el.addEventListener('mouseenter', hot(true))
      el.addEventListener('mouseleave', hot(false))
    })

    const mags = document.querySelectorAll('[data-mag]')
    const magMove = (el) => (e) => {
      const b = el.getBoundingClientRect()
      const x = e.clientX - b.left - b.width / 2
      const y = e.clientY - b.top - b.height / 2
      el.style.transform = `translate(${x * 0.25}px,${y * 0.35}px)`
    }
    const magLeave = (el) => () => (el.style.transform = '')
    const magHandlers = []
    mags.forEach((el) => {
      const mv = magMove(el), lv = magLeave(el)
      magHandlers.push([el, mv, lv])
      el.addEventListener('mousemove', mv)
      el.addEventListener('mouseleave', lv)
    })

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      magHandlers.forEach(([el, mv, lv]) => {
        el.removeEventListener('mousemove', mv)
        el.removeEventListener('mouseleave', lv)
      })
    }
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      if (prog.current) prog.current.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + '%'
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className="cur-dot" ref={dot} />
      <div className="cur-ring" ref={ring} />
      <div id="prog" ref={prog} />
    </>
  )
}
