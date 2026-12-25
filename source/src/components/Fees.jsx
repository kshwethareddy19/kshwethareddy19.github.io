import { useState } from 'react'
import { fees, showFee } from '../lib/fees.js'

export default function Fees() {
  const [kind, setKind] = useState('flat')
  return (
    <fieldset className="fees">
      <legend>Pick a kind of fee for Maya’s $7,683</legend>
      <div className="kinds">
        {fees.map((f) => (
          <label key={f.id}>
            <input type="radio" name="fee" id={`fee-${f.id}`} checked={kind === f.id} onChange={() => setKind(f.id)} />
            <span>{f.name}</span>
          </label>
        ))}
      </div>
      <p role="status">
        <b>{showFee(kind)}</b> this year. {fees.find((f) => f.id === kind).how} <small>Example numbers.</small>
      </p>
    </fieldset>
  )
}
