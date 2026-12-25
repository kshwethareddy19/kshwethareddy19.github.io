import { blend, css, lab } from '../lib/colour.js'

const darkHair = lab('#2b1b1a')
const silverHair = lab('#e9e5ee')
const step = 25 // how far one step goes

// First place each foot, then find the knee between hip and foot. This way her feet do not slide on the path.
function footAt(phase, moving) {
  const p = ((phase % 1) + 1) % 1
  if (p < 0.5) return { x: step * (0.5 - 2 * p) * moving, lift: 0 }
  const k = (p - 0.5) * 2
  const eased = k * k * (3 - 2 * k)
  return { x: step * (eased - 0.5) * moving, lift: 9 * Math.sin(Math.PI * k) * moving }
}

function limb(ctx, from, to, bone, bend, width, colour) {
  const [dx, dy] = [to.x - from.x, to.y - from.y]
  const d = Math.min(Math.hypot(dx, dy), bone * 1.998)
  const out = Math.sqrt(bone * bone - (d * d) / 4) * bend
  const long = Math.hypot(dx, dy) || 1
  const joint = { x: from.x + dx / 2 + (dy / long) * out, y: from.y + dy / 2 - (dx / long) * out }
  ctx.strokeStyle = colour
  ctx.lineWidth = width
  ctx.beginPath()
  ctx.moveTo(from.x, from.y)
  ctx.lineTo(joint.x, joint.y)
  ctx.lineTo(to.x, to.y)
  ctx.stroke()
}

export function maya(ctx, x, y, u, { walked, moving, age, facing, slope }) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(facing * u, u)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  const tilt = slope * facing
  const phase = (walked * facing) / (2 * step * u)
  const bob = Math.abs(Math.sin(phase * Math.PI * 2)) * 1.6 * moving
  const hip = { x: -0.5, y: -33.5 - 1.7 * (1 - moving) + bob }
  const shoulder = { x: 0.5 - tilt * 4, y: hip.y - 22.5 }
  const swing = Math.sin(phase * Math.PI * 2) * moving

  const leg = (shift, idle, colour, shoe) => {
    const f = footAt(phase + shift, moving)
    const fx = f.x + idle * (1 - moving)
    const foot = { x: fx, y: -3 + tilt * fx - f.lift }
    limb(ctx, hip, foot, 16.2, 1, 7, colour)
    ctx.strokeStyle = shoe
    ctx.lineWidth = 5.4
    ctx.beginPath()
    ctx.moveTo(foot.x - 0.5, foot.y + 0.8)
    ctx.lineTo(foot.x + 5, foot.y + 0.8 + tilt * 5)
    ctx.stroke()
  }
  const arm = (angle, colour) => {
    const hand = { x: shoulder.x + Math.sin(angle) * 19, y: shoulder.y + Math.cos(angle) * 19 }
    limb(ctx, shoulder, hand, 10.4, -1, 5.4, colour)
    ctx.fillStyle = '#8f5b3d'
    ctx.beginPath()
    ctx.arc(hand.x, hand.y, 3, 0, 7)
    ctx.fill()
    return hand
  }

  // Far arm. After 62 she carries a stick in it.
  const farHand = arm(age > 62 ? 0.75 + swing * 0.2 : 0.25 - swing * 0.6, '#d8c9ae')
  if (age > 62) {
    ctx.strokeStyle = '#4a2c1b'
    ctx.lineWidth = 2.6
    ctx.beginPath()
    ctx.moveTo(farHand.x, farHand.y - 5)
    ctx.lineTo(farHand.x + 5 - swing * 4, tilt * 18)
    ctx.stroke()
  }
  leg(0.5, -3.5, '#313c7a', '#2c1812')

  // Backpack
  ctx.fillStyle = '#b9321c'
  ctx.beginPath()
  ctx.roundRect(-19, shoulder.y - 4, 15, 27, 6)
  ctx.fill()
  ctx.fillStyle = '#ee5434'
  ctx.beginPath()
  ctx.roundRect(-17.5, shoulder.y - 4, 13.5, 21, 5)
  ctx.fill()
  ctx.fillStyle = '#ffd77a'
  ctx.beginPath()
  ctx.roundRect(-18, shoulder.y - 9, 15, 6, 3)
  ctx.fill()

  leg(0, 3.5, '#4353a4', '#3a2016')

  // Jacket
  ctx.fillStyle = '#fff4df'
  ctx.beginPath()
  ctx.moveTo(shoulder.x - 6.5, shoulder.y - 3)
  ctx.quadraticCurveTo(shoulder.x, shoulder.y - 6, shoulder.x + 6, shoulder.y - 2.5)
  ctx.lineTo(hip.x + 7.5, hip.y + 3)
  ctx.quadraticCurveTo(hip.x, hip.y + 6, hip.x - 7, hip.y + 3)
  ctx.closePath()
  ctx.fill()
  ctx.fillStyle = '#e2d3b6'
  ctx.fillRect(hip.x - 7, hip.y - 1, 14.4, 2.2)

  // Head, hair and scarf
  const head = { x: shoulder.x + 2, y: shoulder.y - 14 }
  const hair = css(blend(darkHair, silverHair, Math.min(1, Math.max(0, (age - 52) / 14))))
  ctx.fillStyle = '#8f5b3d'
  ctx.fillRect(head.x - 3.5, head.y + 4, 6, 8)
  ctx.beginPath()
  ctx.arc(head.x, head.y, 7.8, 0, 7)
  ctx.fill()
  ctx.beginPath()
  ctx.arc(head.x + 7.6, head.y + 1.2, 1.7, 0, 7)
  ctx.fill()
  ctx.fillStyle = hair
  ctx.beginPath()
  ctx.arc(head.x - 0.8, head.y - 1.2, 8.8, Math.PI * 0.72, Math.PI * 1.86)
  ctx.quadraticCurveTo(head.x + 1, head.y - 4, head.x - 2, head.y + 1)
  ctx.closePath()
  ctx.fill()
  ctx.beginPath()
  ctx.arc(head.x - 8.6, head.y - 5.6, 4.6, 0, 7)
  ctx.fill()
  ctx.fillStyle = '#23130f'
  ctx.beginPath()
  ctx.arc(head.x + 4, head.y - 0.4, 1.05, 0, 7)
  ctx.fill()
  ctx.strokeStyle = '#ffc62e'
  ctx.lineWidth = 4.4
  ctx.beginPath()
  ctx.moveTo(shoulder.x - 4.5, shoulder.y - 4.2)
  ctx.quadraticCurveTo(shoulder.x + 1, shoulder.y - 1.6, shoulder.x + 5.5, shoulder.y - 4.6)
  ctx.stroke()

  arm(0.15 + swing * 0.6, '#ecdcbc')
  ctx.restore()
}
