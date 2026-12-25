import { person } from '../content.js'

export default function ResumeLink({ className, children = 'Download resume (PDF)' }) {
  return (
    <a className={className} href={person.resume} download={person.resumeName}>
      {children}
    </a>
  )
}
