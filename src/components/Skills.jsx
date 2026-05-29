import { skills } from '../data'
import { SectionHead, Reveal, Tilt } from './UI'

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <SectionHead no="02" title="Tech Stack" />
        <div className="skills">
          {skills.map((cat, i) => (
            <Reveal key={cat.title}>
              <Tilt className="skill-card">
                <h3><span className="idx">[{String(i + 1).padStart(2, '0')}]</span> {cat.title}</h3>
                <div className="chips">
                  {cat.items.map((it) => <span className="chip" key={it}>{it}</span>)}
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
