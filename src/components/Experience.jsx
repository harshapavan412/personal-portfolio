import { experience } from '../data'
import { SectionHead, Reveal } from './UI'

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <SectionHead no="04" title="Experience" />
        {experience.map((job) => (
          <Reveal className="exp" key={job.role + job.company}>
            <span className="exp-node" />
            <div className="exp-top">
              <div>
                <div className="exp-role">{job.role}</div>
                <div className="exp-co">{job.company}</div>
              </div>
              <div className="exp-date">{job.date}</div>
            </div>
            <ul className="exp-list">
              {job.bullets.map((b, i) => (
                <li key={i}>
                  <b>{b.text}</b>
                  {b.metric && <> <span className="m">{b.metric}</span> {b.tail}</>}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
