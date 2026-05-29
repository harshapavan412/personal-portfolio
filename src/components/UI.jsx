import { useReveal } from '../hooks/useReveal'

export function Reveal({ children, className = '', as: Tag = 'div', ...rest }) {
  const [ref, shown] = useReveal()
  return (
    <Tag ref={ref} className={`sr ${shown ? 'in' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

export function SectionHead({ no, title }) {
  return (
    <Reveal className="sec-head">
      <span className="sec-no">{no}</span>
      <span className="sec-title">{title}</span>
      <span className="sec-line" />
    </Reveal>
  )
}

// 3D tilt + cursor spotlight wrapper
export function Tilt({ children, className = '', ...rest }) {
  const onMove = (e) => {
    const c = e.currentTarget
    const b = c.getBoundingClientRect()
    const x = e.clientX - b.left, y = e.clientY - b.top
    const rx = ((y / b.height) - 0.5) * -7
    const ry = ((x / b.width) - 0.5) * 7
    c.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`
    c.style.setProperty('--mx', x + 'px')
    c.style.setProperty('--my', y + 'px')
  }
  const onLeave = (e) => (e.currentTarget.style.transform = '')
  return (
    <div className={`tilt spot ${className}`} onMouseMove={onMove} onMouseLeave={onLeave} {...rest}>
      {children}
    </div>
  )
}

const MQ = ['React', 'TypeScript', 'Node.js', 'Java · Spring Boot', 'AWS', 'Azure', 'Docker', 'Kubernetes', 'MongoDB', 'PostgreSQL']

export function Marquee() {
  return (
    <div className="marquee">
      <div className="mq-track">
        <span>{[...MQ, ...MQ].map((m, i) => <span key={i}>{m}</span>)}</span>
      </div>
    </div>
  )
}
