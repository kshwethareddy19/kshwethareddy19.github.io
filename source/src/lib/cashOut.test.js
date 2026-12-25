import assert from 'node:assert/strict'
import test from 'node:test'
import { checkCashOut, cobolFor, facts, runCashOut } from './cashOut.js'

const all = facts.map((f) => f.id)
const right = (packed) => checkCashOut(packed).filter((c) => c.ok).map((c) => c.name)

test('with only the goal, the money of all six people is moved', () => {
  assert.equal(runCashOut([]).records.length, 6)
  assert.deepEqual(right([]), ['Farid'])
})

test('each fact fixes its own mistake', () => {
  assert.deepEqual(right(['left']), ['Farid', 'Ben'])
  assert.deepEqual(right(['size']), ['Farid', 'Chloe', 'Dev'])
  assert.deepEqual(right(['asked']), ['Farid', 'Elena'])
  assert.deepEqual(right(['split']), ['Maya', 'Farid'])
  assert.deepEqual(right(['total']), ['Farid', 'The file'])
})

test('a full prompt gets everything right', () => {
  assert.equal(right(all).length, 7)
  assert.deepEqual(runCashOut(all), {
    records: [
      { name: 'Maya', kind: 'Traditional', amount: 3200 },
      { name: 'Maya', kind: 'Roth', amount: 2000 },
      { name: 'Farid', kind: 'Traditional', amount: 6100 },
    ],
    total: { count: 3, amount: 11300 },
  })
})

test('the COBOL grows with the prompt', () => {
  assert.equal(cobolFor([]).length, 5)
  assert.equal(cobolFor(all).length, 17)
})
