import { useState } from 'react'
import { agentWords, withAi } from '../content.js'
import { columns, reach, requirements, uses } from '../lib/impact.js'

// The middle of each part, in percent of the map
const place = Object.fromEntries(columns.flatMap((c, x) => c.parts.map((part, y) => [part, [(x + 0.5) * 25, ((y + 0.5) * 100) / 3]])))

export default function Agent() {
  const [asked, setAsked] = useState(requirements[0])
  const found = reach(asked.start)

  return (
    <section className="agent" id="agent">
      <div className="in">
        <header>
          <h2>{agentWords.title}</h2>
          <p>{agentWords.intro}</p>
        </header>
        <div className="ask">
          <fieldset>
            <legend>Pick a new requirement</legend>
            {requirements.map((r) => (
              <label key={r.id}>
                <input type="radio" name="requirement" id={`requirement-${r.id}`} checked={r === asked} onChange={() => setAsked(r)} />
                <span>{r.text}</span>
              </label>
            ))}
            <p role="status">
              <b>{found.length} parts</b> to change or check, starting at {asked.start}.
            </p>
          </fieldset>
          <div className="map">
            <div className="heads">
              {columns.map((c) => (
                <h3 key={c.title}>{c.title}</h3>
              ))}
            </div>
            <div className="parts">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                {[...uses]
                  .sort((a, b) => found.includes(a[0]) - found.includes(b[0]))
                  .map(([from, to]) => (
                    <path
                      key={from + to}
                      className={found.includes(from) ? 'hit' : ''}
                      d={`M${place[from]} C${place[from][0] + 13},${place[from][1]} ${place[to][0] - 13},${place[to][1]} ${place[to]}`}
                    />
                  ))}
              </svg>
              {columns.flatMap((c) => c.parts).map((part) => (
                <span
                  key={part}
                  className={part === asked.start ? 'part start' : found.includes(part) ? 'part hit' : 'part'}
                  style={{ left: `${place[part][0]}%`, top: `${place[part][1]}%` }}
                >
                  {part}
                  <span className="unseen">{part === asked.start ? ', the change starts here' : found.includes(part) ? ', affected' : ', not affected'}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
        <p className="note">{agentWords.note}</p>
        <div className="with-ai">
          {withAi.map((w) => (
            <div key={w.title}>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
