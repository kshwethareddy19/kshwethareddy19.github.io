import assert from 'node:assert/strict'
import test from 'node:test'
import { columns, reach, requirements, uses } from './impact.js'

test('a change reaches everything that uses the part, and nothing else', () => {
  assert.deepEqual(reach('PERSON').sort(), ['ACCOUNTS', 'CASHOUT', 'FEEDBACK', 'IRAJOB', 'PAYJOB', 'PAYLOAD', 'PERSON'])
  assert.deepEqual(reach('FEES'), ['FEES', 'YEARFEE', 'FEEJOB', 'EXTRACT'])
  assert.deepEqual(reach('CASHOUT'), ['CASHOUT', 'IRAJOB', 'ACCOUNTS'])
})

test('every name in the map is a real part', () => {
  const parts = columns.flatMap((c) => c.parts)
  for (const name of [...uses.flat(), ...requirements.map((r) => r.start)]) assert.ok(parts.includes(name), name)
})
