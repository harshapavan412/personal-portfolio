import { profile, education } from '../data'
import { SectionHead, Reveal, Tilt } from './UI'

export function Education() {
  return (
    <section id="education">
      <div className="wrap">
        <SectionHead no="05" title="Education" />
        {education.map((e) => (
          <Reveal key={e.degree}>
            <Tilt className="edu">
              <div>
                <div className="deg">{e.degree}</div>
                <div className="school">{e.school}</div>
              </div>
              <div className="grad">{e.date}</div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section id="contact">
      <div className="wrap">
        <SectionHead no="06" title="Contact" />
        <Reveal className="contact-box">
          <div className="big"><a data-hot href={`mailto:${profile.email}`}>Let's build something →</a></div>
          <div className="contact-links">
            <a className="btn primary" data-hot data-mag href={`mailto:${profile.email}`}>✉ {profile.email}</a>
            <a className="btn ghost" data-hot data-mag href={`tel:${profile.phone}`}>☎ {profile.phoneDisplay}</a>
            <a className="btn ghost" data-hot data-mag href={profile.github} target="_blank" rel="noopener">GitHub ↗</a>
            <a className="btn ghost" data-hot data-mag href={profile.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer>
      <div className="wrap foot-inner">
        <span>© {new Date().getFullYear()} {profile.firstName} {profile.lastName}</span>
        <span>{profile.location} · <a href={`mailto:${profile.email}`}>{profile.email}</a></span>
        <span>built with React, WebGL &amp; coffee ☕</span>
      </div>
    </footer>
  )
}
