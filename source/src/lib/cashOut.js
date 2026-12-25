// A small model of the cash-out job. The prompt says which facts the "AI" knows, and the code only does what it was told.
export const goal = 'Write a COBOL step that moves small balances to an IRA'

export const facts = [
  { id: 'left', text: 'Only people who have left the company' },
  { id: 'size', text: 'Only balances over $1,000 and up to $7,000' },
  { id: 'asked', text: 'Skip anyone who told us where to send it' },
  { id: 'split', text: 'Put Roth and Traditional on separate records' },
  { id: 'total', text: 'End the file with a count and a total' },
]

export const people = [
  { name: 'Maya', about: 'left, no instructions', working: false, asked: false, traditional: 3200, roth: 2000 },
  { name: 'Farid', about: 'left, no instructions', working: false, asked: false, traditional: 6100, roth: 0 },
  { name: 'Ben', about: 'still works there', working: true, asked: false, traditional: 3400, roth: 0 },
  { name: 'Chloe', about: 'left, a large balance', working: false, asked: false, traditional: 48000, roth: 0 },
  { name: 'Dev', about: 'left, a very small balance', working: false, asked: false, traditional: 640, roth: 0 },
  { name: 'Elena', about: 'left, chose her new plan', working: false, asked: true, traditional: 2900, roth: 0 },
]

const balance = (p) => p.traditional + p.roth

// What the code does with one person, when it knows only the packed facts
function moves(p, known) {
  if (known.has('left') && p.working) return false
  if (known.has('size') && (balance(p) <= 1000 || balance(p) > 7000)) return false
  if (known.has('asked') && p.asked) return false
  return true
}

export function runCashOut(packed) {
  const known = new Set(packed)
  const records = []
  for (const p of people) {
    if (!moves(p, known)) continue
    if (known.has('split')) {
      if (p.traditional) records.push({ name: p.name, kind: 'Traditional', amount: p.traditional })
      if (p.roth) records.push({ name: p.name, kind: 'Roth', amount: p.roth })
    } else records.push({ name: p.name, kind: 'All', amount: balance(p) })
  }
  const total = known.has('total') ? { count: records.length, amount: records.reduce((sum, r) => sum + r.amount, 0) } : null
  return { records, total }
}

const everything = facts.map((f) => f.id)

// Compare the result with the result of a full prompt
export function checkCashOut(packed) {
  const result = runCashOut(packed)
  const right = runCashOut(everything)
  const checks = people.map((p) => {
    const mine = result.records.filter((r) => r.name === p.name)
    const should = right.records.some((r) => r.name === p.name)
    const did = !mine.length
      ? 'left alone'
      : !should
        ? 'moved by mistake'
        : mine.length > 1
          ? 'moved on two records'
          : p.roth
            ? 'Roth got mixed in'
            : 'moved'
    // One record is right for one kind of money, two records for two kinds
    const ok = should ? mine.length === 1 + Boolean(p.roth) : !mine.length
    return { name: p.name, about: p.about, amount: balance(p), did, ok }
  })
  checks.push({ name: 'The file', about: 'can we check it?', total: result.total, did: result.total ? 'has a total' : 'has no total', ok: Boolean(result.total) })
  return checks
}

// The COBOL on the page. A line with a fact is only there when that fact is packed, and "!" means when it is not.
export const cobol = [
  ['', 'CHECK-PERSON.'],
  ['', '    SET MOVE-MONEY TO TRUE'],
  ['left', '    IF STILL-WORKING'],
  ['left', '        SET LEAVE-ALONE TO TRUE'],
  ['left', '    END-IF'],
  ['size', '    IF BALANCE <= 1000 OR BALANCE > 7000'],
  ['size', '        SET LEAVE-ALONE TO TRUE'],
  ['size', '    END-IF'],
  ['asked', '    IF HAS-REQUEST'],
  ['asked', '        SET LEAVE-ALONE TO TRUE'],
  ['asked', '    END-IF'],
  ['', '    IF MOVE-MONEY'],
  ['!split', '        PERFORM WRITE-ONE-RECORD'],
  ['split', '        PERFORM WRITE-TRADITIONAL'],
  ['split', '        PERFORM WRITE-ROTH'],
  ['', '    END-IF.'],
  ['total', 'END-FILE.'],
  ['total', '    PERFORM WRITE-COUNT-AND-TOTAL.'],
]

export const cobolFor = (packed) =>
  cobol.filter(([fact]) => (fact.startsWith('!') ? !packed.includes(fact.slice(1)) : !fact || packed.includes(fact)))
