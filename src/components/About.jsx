import { useEffect, useRef, useState } from 'react'
import { profile, stats } from '../data'
import { SectionHead, Reveal, Tilt } from './UI'

function Counter({ end, suffix }) {
  const [n, setN] = useState(0)
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return
        let c = 0
        const step = end / 40
        const iv = setInterval(() => {
          c += step
          if (c >= end) { c = end; clearInterval(iv) }
          setN(Math.floor(c))
        }, 22)
        io.unobserve(el)
      })
    }, { threshold: 0.5 })
    io.observe(el)
    return () => io.disconnect()
  }, [end])
  return <div className="n" ref={ref}>{n}<span className="suf">{suffix}</span></div>
}

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <SectionHead no="01" title="About" />
        <div className="about-grid">
          <Reveal className="about">
            {profile.about.map((p, i) => <p key={i}>{p}</p>)}
          </Reveal>
          <Reveal>
            <Tilt className="about-card">
              <div className="row"><span className="k">location</span><span className="v">{profile.location}</span></div>
              <div className="row"><span className="k">role</span><span className="v hl">{profile.role}</span></div>
              <div className="row"><span className="k">focus</span><span className="v">Full-stack / Cloud</span></div>
              <div className="row"><span className="k">methodology</span><span className="v">Agile / Scrum</span></div>
              <div className="row"><span className="k">status</span><span className="v hl">{profile.status}</span></div>
            </Tilt>
          </Reveal>
        </div>
        <Reveal className="stats">
          {stats.map((s, i) => (
            <div className="stat" key={i}>
              <Counter end={s.num} suffix={s.suffix} />
              <div className="l">{s.label}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
