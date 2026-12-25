import { useState } from 'react'
import { promptWords } from '../content.js'
import { checkCashOut, cobolFor, facts, goal } from '../lib/cashOut.js'
import { money } from '../scene/savings.js'

export default function Pack() {
  const [packed, setPacked] = useState([])
  const [latest, setLatest] = useState(null)
  const checks = checkCashOut(packed)
  const right = checks.filter((c) => c.ok).length
  const outside = facts.filter((f) => !packed.includes(f.id))

  function pack(id) {
    setPacked((ids) => [...ids, id])
    setLatest(id)
  }
  function takeOut(id) {
    setPacked((ids) => ids.filter((other) => other !== id))
    setLatest(null)
  }

  return (
    <section className="pack" id="prompt">
      <div className="in">
        <header>
          <h2>{promptWords.title}</h2>
          <p>{promptWords.intro}</p>
        </header>
        <div className="table">
          <div className="bagside">
            <div className="bag">
              <div className="pocket">
                <h3 className="unseen">In the prompt</h3>
                <p className="goal">{goal}</p>
                <ul>
                  {packed.map((id) => (
                    <li key={id}>
                      <button type="button" id={`fact-${id}`} className="fact in-bag" onClick={() => takeOut(id)}>
                        <span className="unseen">Take out: </span>
                        {facts.find((f) => f.id === id).text}
                        <Icon kind="out" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <p className={right === checks.length ? 'patch full' : 'patch'} role="status">
                <b>{right}</b> of {checks.length} right
              </p>
            </div>
            <div className="ground">
              <h3>{outside.length ? 'Tap a fact to pack it' : 'All packed. Tap a line in the bag to take it out.'}</h3>
              <ul>
                {outside.map((f) => (
                  <li key={f.id}>
                    <button type="button" id={`fact-${f.id}`} className="fact" onClick={() => pack(f.id)}>
                      <span className="unseen">Pack: </span>
                      {f.text}
                      <Icon kind="in" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="results">
            <h3>What the code does with the money</h3>
            <ul>
              {checks.map((c) => (
                <li key={c.name} className={c.ok ? 'ok' : 'wrong'}>
                  <Icon kind={c.ok ? 'yes' : 'no'} />
                  <p>
                    <b>{c.name}</b>
                    {c.amount ? ` ${money(c.amount)}` : c.total ? ` ${c.total.count} records, ${money(c.total.amount)}` : ''}
                    <small>{c.about}</small>
                  </p>
                  <span>
                    {c.did}
                    <span className="unseen">{c.ok ? ', right' : ', wrong'}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="code">
            <h3>The COBOL that comes back</h3>
            <pre tabIndex={0} aria-label="COBOL code">
              {cobolFor(packed).map(([fact, line]) => (
                <code key={line + fact} className={fact.replace('!', '') && fact === latest ? 'new' : ''}>
                  {line}
                </code>
              ))}
            </pre>
          </div>
        </div>
        <p className="note">{promptWords.note}</p>
      </div>
    </section>
  )
}

const shapes = {
  in: 'M8 3v10M3 8h10',
  out: 'M4 4l8 8M12 4l-8 8',
  yes: 'M3.5 8.5l3 3 6-7',
  no: 'M4.5 4.5l7 7M11.5 4.5l-7 7',
}
const Icon = ({ kind }) => (
  <svg className={`icon icon-${kind}`} viewBox="0 0 16 16" aria-hidden="true">
    <path d={shapes[kind]} />
  </svg>
)
