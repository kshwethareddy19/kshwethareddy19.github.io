import assert from 'node:assert/strict'
import test from 'node:test'
import { mostSaved, roundMoney, savedAt } from './savings.js'

test('she has nothing before her first salary', () => assert.equal(savedAt(24), 0))

test('the top of the hill is the day she stops working', () => {
  for (let age = 22; age <= 85; age += 0.5) assert.ok(savedAt(age) <= mostSaved * 1.01, `age ${age}`)
})

test('the money lasts until 85', () => assert.ok(savedAt(85) > 0))

test('amounts are shown in round numbers', () => {
  assert.equal(roundMoney(214387), '$214,000')
  assert.equal(roundMoney(3840), '$3,800')
})
