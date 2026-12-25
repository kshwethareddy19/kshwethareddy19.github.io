import { badges, skills, study, work } from '../content.js'
import Patch from './Patch.jsx'

export default function Camp() {
  return (
    <section className="camp">
      <div className="in">
        <div id="skills">
          <h2>What I work with</h2>
          <div className="kit">
            {skills.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div id="badges">
          <h2>Badges I have earned</h2>
          <ul className="badges">
            {badges.map((b) => (
              <li key={b.name}>
                <Patch art={b.art} />
                <p>
                  <b>{b.name}</b>
                  {b.from && <span>{b.from}</span>}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div className="path">
          {[
            { head: 'Where I work', ...work },
            { head: 'Where I studied', ...study },
          ].map((p) => (
            <div key={p.head}>
              <h2>{p.head}</h2>
              <h3>{p.title}</h3>
              <p>{p.place}</p>
              {p.text && <p>{p.text}</p>}
              {p.points && (
                <ul>
                  {p.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
