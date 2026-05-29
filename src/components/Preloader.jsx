import { useEffect, useState } from 'react'

export default function Preloader() {
  const [pct, setPct] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    let p = 0
    const iv = setInterval(() => {
      p += Math.random() * 14 + 6
      if (p >= 100) {
        p = 100
        clearInterval(iv)
        setTimeout(() => setDone(true), 350)
      }
      setPct(Math.floor(p))
    }, 120)
    return () => clearInterval(iv)
  }, [])

  return (
    <div id="pre" className={done ? 'done' : ''}>
      <div className="pc">H<b>G</b></div>
      <div className="pbar"><div className="pfill" style={{ width: pct + '%' }} /></div>
      <div className="ptxt">loading {pct}%</div>
    </div>
  )
}
