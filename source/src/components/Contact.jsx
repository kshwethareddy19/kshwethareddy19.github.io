import { useEffect, useRef, useState } from 'react'
import { contact, person } from '../content.js'
import { startMorning } from '../scene/morning.js'
import ResumeLink from './ResumeLink.jsx'

export default function Contact() {
  const section = useRef(null)
  const [copied, setCopied] = useState('')
  useEffect(() => startMorning(section.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(person.email)
      setCopied('Email copied')
    } catch {
      setCopied('Please select the email and copy it')
    }
  }

  return (
    <section className="contact" id="contact" ref={section}>
      <canvas aria-hidden="true" />
      <div className="in">
        <h2>{contact.title}</h2>
        <div className="post">
          <a className="board" href={`mailto:${person.email}`}>
            <span>
              Write to me
              <small>{person.email}</small>
            </span>
          </a>
          <button type="button" className="board back" onClick={copy}>
            Copy my email
          </button>
          <a className="board" href={person.linkedin}>
            Open my LinkedIn
          </a>
          <ResumeLink className="board back" />
          <p role="status">{copied}</p>
        </div>
      </div>
      <footer>
        <p className="in">{contact.footer}</p>
      </footer>
    </section>
  )
}
