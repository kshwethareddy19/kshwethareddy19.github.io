// A small made-up system. A change in one part reaches everything that uses it.
export const columns = [
  { title: 'Copybooks', parts: ['PERSON', 'PLAN', 'FEES'] },
  { title: 'Programs', parts: ['PAYLOAD', 'CASHOUT', 'YEARFEE'] },
  { title: 'Jobs', parts: ['PAYJOB', 'IRAJOB', 'FEEJOB'] },
  { title: 'Files', parts: ['FEEDBACK', 'ACCOUNTS', 'EXTRACT'] },
]

// [this part, is used by this part]
export const uses = [
  ['PERSON', 'PAYLOAD'],
  ['PERSON', 'CASHOUT'],
  ['PLAN', 'CASHOUT'],
  ['PLAN', 'YEARFEE'],
  ['FEES', 'YEARFEE'],
  ['PAYLOAD', 'PAYJOB'],
  ['CASHOUT', 'IRAJOB'],
  ['YEARFEE', 'FEEJOB'],
  ['PAYJOB', 'FEEDBACK'],
  ['IRAJOB', 'ACCOUNTS'],
  ['FEEJOB', 'EXTRACT'],
]

export const requirements = [
  { id: 'number', text: 'Make the person number longer', start: 'PERSON' },
  { id: 'fee', text: 'Add a new kind of yearly fee', start: 'FEES' },
  { id: 'code', text: 'Change the cash-out limit', start: 'CASHOUT' },
]

export function reach(start) {
  const found = [start]
  for (const part of found) for (const [from, to] of uses) if (from === part && !found.includes(to)) found.push(to)
  return found
}
