import { useEffect, useState } from 'react'

const links = [
  ['about', 'about'],
  ['skills', 'stack'],
  ['projects', 'projects'],
  ['experience', 'work'],
  ['contact', 'contact'],
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={scrolled ? 'scrolled' : ''}>
      <div className="wrap nav-inner">
        <div className="brand">
          <span className="dot" />HG<span style={{ color: 'var(--ink-faint)' }}>::dev</span>
        </div>
        <div className="nav-links">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} data-hot>{label}</a>
          ))}
        </div>
      </div>
    </nav>
  )
}
