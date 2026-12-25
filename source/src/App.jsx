import { useEffect } from 'react'
import Camp from './components/Camp.jsx'
import Contact from './components/Contact.jsx'
import ResumeLink from './components/ResumeLink.jsx'
import Walk from './components/Walk.jsx'

const links = [
  ['#prompt', 'AI'],
  ['#payroll', 'Projects'],
  ['#skills', 'Skills'],
  ['#contact', 'Contact'],
]

export default function App() {
  // An address like …/#contact should open at that place
  useEffect(() => {
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <header className="nav">
        <nav aria-label="Sections">
          {links.map(([to, name]) => (
            <a key={to} href={to}>
              {name}
            </a>
          ))}
          <ResumeLink className="resume">Resume</ResumeLink>
        </nav>
      </header>
      <main>
        <Walk />
        <Camp />
        <Contact />
      </main>
    </>
  )
}
