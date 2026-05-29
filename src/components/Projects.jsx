import { projects } from '../data'
import { SectionHead, Reveal, Tilt } from './UI'

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <SectionHead no="03" title="Selected Work" />
        <div className="projects">
          {projects.map((p, i) => (
            <Reveal key={p.name}>
              <Tilt className="proj-card" style={{ '--accent': p.accent || 'var(--acid)' }}>
                <div className="proj-top">
                  <span className="proj-no">P/{String(i + 1).padStart(2, '0')}</span>
                  <span className="proj-dot" />
                </div>
                <h3 className="proj-name">{p.name}</h3>
                <p className="proj-blurb">{p.blurb}</p>
                <div className="proj-tech">
                  {p.tech.map((t) => <span key={t}>{t}</span>)}
                </div>
                <div className="proj-links">
                  {p.live && <a data-hot href={p.live} target="_blank" rel="noopener">Live ↗</a>}
                  {p.repo && <a data-hot href={p.repo} target="_blank" rel="noopener">Code ↗</a>}
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
