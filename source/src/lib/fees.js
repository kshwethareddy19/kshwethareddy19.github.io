// Example fees for one year. The real ones are in each plan's settings.
export const iraAt33 = 5200
export const iraAt41 = iraAt33 * 1.05 ** 8

const cents = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

export const fees = [
  { id: 'flat', name: 'Flat', fee: () => 30, how: 'The same $30 for everyone.' },
  { id: 'share', name: 'Share of the balance', fee: (b) => b * 0.004, how: '0.4% of the balance.' },
  {
    id: 'tiered',
    name: 'Tiered',
    fee: (b) => Math.min(b, 5000) * 0.005 + Math.max(0, b - 5000) * 0.003,
    how: '0.5% of the first $5,000 and 0.3% of the rest.',
  },
]

export const showFee = (id, balance = iraAt41) => cents.format(fees.find((f) => f.id === id).fee(balance))
