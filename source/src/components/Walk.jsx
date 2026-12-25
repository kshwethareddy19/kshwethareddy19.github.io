import { useEffect, useRef } from 'react'
import { home, intro, person, stops } from '../content.js'
import { firstAge, lastAge, mostSaved, savedAt } from '../scene/savings.js'
import { startWalk } from '../scene/walk.js'
import Agent from './Agent.jsx'
import Fees from './Fees.jsx'
import Pack from './Pack.jsx'
import ResumeLink from './ResumeLink.jsx'

// The small hill behind the slider is the same hill as in the big picture
const outline = Array.from({ length: 64 }, (_, i) => {
  const age = firstAge + (i / 63) * (lastAge - firstAge)
  return `${((i / 63) * 100).toFixed(2)},${(30 - (savedAt(age) / mostSaved) * 28).toFixed(2)}`
}).join(' ')
const alongHill = (age) => (age - firstAge) / (lastAge - firstAge)

export default function Walk() {
  const section = useRef(null)
  useEffect(() => startWalk(section.current, person.name), [])

  return (
    <section className="walk" ref={section}>
      <div className="stage">
        <canvas aria-hidden="true" />
        <h1 className="unseen">{person.name}</h1>
        <div className="bar">
          <p className="now">
            <b>Age {firstAge}</b>
            <span>Nothing saved yet</span>
          </p>
          <div className="slider">
            <svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">
              <polygon points={`0,30 ${outline} 100,30`} />
              <polygon className="done" points={`0,30 ${outline} 100,30`} />
            </svg>
            {stops.map((s) => (
              <i key={s.id} style={{ '--at': alongHill(s.age) }} aria-hidden="true">
                {s.age}
              </i>
            ))}
            <input type="range" id="age" min={firstAge} max={lastAge} step="0.1" defaultValue={firstAge} aria-label="Walk along the hill, by Maya’s age" />
          </div>
        </div>
      </div>

      <div className="steps">
        <div className="step hello in" data-age={firstAge}>
          <p className="lead">{intro.lead}</p>
          <div>
            <p>{intro.walk}</p>
            <p className="act">
              <ResumeLink className="arrow" />
              <a className="plank" href="#cash-out">
                See my AI work
              </a>
            </p>
          </div>
        </div>
        {stops.map((s) => (
          <Stop key={s.id} {...s} />
        ))}
        <article className="step in last" data-age={home.age} style={{ '--years': 20 }}>
          <div>
            <h2>{home.title}</h2>
            <p className="story">{home.story}</p>
          </div>
        </article>
      </div>
    </section>
  )
}

function Stop({ id, age, title, story, project, work, tools }) {
  const before = stops.findLast((s) => s.age < age)
  return (
    <>
      <article className="step in" id={id} data-age={age} style={{ '--years': before ? age - before.age : 3 }}>
        <div>
          <h2>
            <span className="unseen">Age {age}: </span>
            {title}
          </h2>
          <p className="story">{story}</p>
        </div>
        <div>
          <h3>{project}</h3>
          <p>{work}</p>
          {id === 'fees' && <Fees />}
          <p className="tools">Tools: {tools}</p>
        </div>
      </article>
      {id === 'cash-out' && (
        <div className="over" data-age={age} data-over="stage">
          <Pack />
          <Agent />
        </div>
      )}
    </>
  )
}
