import assert from 'node:assert/strict'
import test from 'node:test'
import { iraAt41, showFee } from './fees.js'

test('the small IRA grows 5% a year for eight years', () => assert.equal(Math.round(iraAt41), 7683))

test('the three kinds of fee', () => {
  assert.equal(showFee('flat'), '$30.00')
  assert.equal(showFee('share'), '$30.73')
  assert.equal(showFee('tiered'), '$33.05')
  assert.equal(showFee('tiered', 4000), '$20.00')
})
