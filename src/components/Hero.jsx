import { useEffect, useRef, useState } from 'react'
import { profile } from '../data'

function useTypewriter(words) {
  const [text, setText] = useState('')
  useEffect(() => {
    let pi = 0, ci = 0, del = false, to
    const tick = () => {
      const w = words[pi]
      setText(del ? w.slice(0, --ci) : w.slice(0, ++ci))
      if (!del && ci === w.length) { del = true; to = setTimeout(tick, 1600); return }
      if (del && ci === 0) { del = false; pi = (pi + 1) % words.length }
      to = setTimeout(tick, del ? 38 : 70)
    }
    to = setTimeout(tick, 1200)
    return () => clearTimeout(to)
  }, [words])
  return text
}

function Scramble({ text }) {
  const [out, setOut] = useState(text)
  const ref = useRef(null)
  useEffect(() => {
    const chars = '!<>-_\\/[]{}=+*^?#'
    let frame = 0, raf
    const to = setTimeout(() => {
      const run = () => {
        let s = ''
        for (let i = 0; i < text.length; i++) {
          s += frame / 2 > i ? text[i] : chars[Math.floor(Math.random() * chars.length)]
        }
        setOut(s)
        frame++
        if (frame / 2 < text.length) raf = requestAnimationFrame(run)
        else setOut(text)
      }
      run()
    }, 900)
    return () => { clearTimeout(to); cancelAnimationFrame(raf) }
  }, [text])
  return <span className="scramble" ref={ref}>{out}</span>
}

export default function Hero() {
  const word = useTypewriter(profile.typewriter)

  return (
    <header>
      <div className="wrap">
        <span className="tag"><span className="bar" />{profile.role} · {profile.years}</span>
        <h1>
          <span className="ln"><span style={{ animationDelay: '.1s' }}>{profile.firstName}</span></span>
          <span className="ln acc"><span style={{ animationDelay: '.25s' }}><Scramble text={profile.lastName} /></span></span>
        </h1>
        <div className="role">I build <b><span className="cw">{word}</span></b></div>
        <p className="lede">{profile.lede}</p>
        <div className="cta-row">
          <a className="btn primary" data-hot data-mag href={`mailto:${profile.email}`}>→ get in touch</a>
          <a className="btn ghost" data-hot data-mag href={profile.github} target="_blank" rel="noopener">GitHub ↗</a>
          <a className="btn ghost" data-hot data-mag href={profile.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
        </div>
      </div>
      <div className="scroll-hint">scroll<span className="ln2" /></div>
    </header>
  )
}
