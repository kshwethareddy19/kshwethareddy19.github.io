import { blend, css, lab } from '../lib/colour.js'
import { hourAt } from './hours.js'
import { maya } from './maya.js'
import { firstAge, lastAge, mostSaved, savedAt } from './savings.js'
import { building, bush, gate, home, jar, lamp, pine, rock, roundTree, sign, summit } from './things.js'

const round = Math.PI * 2
const white = lab('#ffffff')
const clamp = (v, low, high) => Math.min(high, Math.max(low, v))
const ramp = (v, from, to) => clamp((v - from) / (to - from), 0, 1)
const mix = (a, b, t) => a + (b - a) * t

// The same numbers every time, so the hills never change between visits
function dice(seed) {
  let s = seed
  return () => {
    s = (s + 0x6d2b79f5) | 0
    let n = Math.imul(s ^ (s >>> 15), 1 | s)
    n = (n + Math.imul(n ^ (n >>> 7), 61 | n)) ^ n
    return ((n ^ (n >>> 14)) >>> 0) / 4294967296
  }
}

// A mountain is two faces that meet in a crooked line under the top. One face gets the sun.
function mountain(roll, x, tall, wide) {
  const edge = (dir) =>
    Array.from({ length: 7 }, (_, i) => {
      const t = i / 6
      const jag = i && i < 6 ? (roll() - 0.5) * tall * 0.07 : 0
      return [x + dir * wide * t ** 1.12 + jag * dir, tall * (1 - t) + jag]
    })
  const middle = Array.from({ length: 7 }, (_, i) => [
    x + (i ? ((i % 2 ? 1 : -1) * (0.04 + roll() * 0.07) + 0.05) * wide : 0),
    tall * (1 - i / 6),
  ])
  const snow = 0.62 + roll() * 0.1
  const cut = Array.from({ length: 9 }, (_, i) => [x + (i / 4 - 1) * wide, tall * (snow + (i % 2 ? 0.075 : -0.03) + roll() * 0.03)])
  return { left: edge(-1), right: edge(1), middle, cut, tall }
}

export function makeWorld(w, h, bar) {
  const year = clamp(w / 12.4, 62, 118) // pixels for one year of the walk
  const u = clamp(Math.min(h / 410, w / 700 + 0.34), 0.66, 1.3)
  const small = clamp(w / 900, 0.66, 1) // far things are smaller on a phone
  const roll = dice(41)
  const far = []
  for (let x = -260; x < w + 900; x += (150 + roll() * 110) * u)
    far.push(mountain(roll, x, h * (0.25 + roll() * 0.19), (150 + roll() * 90) * u))
  const near = []
  for (let x = -260; x < w + 1700; x += (190 + roll() * 170) * u)
    near.push(mountain(roll, x, h * (0.15 + roll() * 0.12), (210 + roll() * 120) * u))
  far.sort((a, b) => b.tall - a.tall)

  const trees = []
  for (let age = firstAge - 9; age < lastAge + 14; age += 0.28 + roll() * 0.5) {
    const kind = roll()
    const size = (0.75 + roll() * 0.6) * mix(0.42, 1, ramp(age, 27, 34)) // small ones first, so the name in the sky can be read
    const high = age > 55 && age < 67
    if ([25, 33, 41, 50, 65, 85].some((stop) => age > stop - 0.75 && age < stop + 1.7)) continue
    if (age > 66.5 && age < 84 && kind > 0.42) continue
    if (high) {
      if (kind < 0.3) trees.push({ age, draw: rock, s: 34 * size })
      else if (kind < 0.46 && age < 62) trees.push({ age, draw: pine, s: 58 * size })
      continue
    }
    if (age < 36 || age > 74) trees.push({ age, draw: kind < 0.5 ? roundTree : kind < 0.72 ? bush : pine, s: (kind < 0.5 ? 78 : kind < 0.72 ? 28 : 92) * size })
    else trees.push({ age, draw: kind < 0.72 ? pine : kind < 0.88 ? rock : bush, s: (kind < 0.72 ? 100 : 26) * size })
  }

  const wood = []
  for (let x = 520; x < 8000 * 0.3 + w; x += (18 + roll() * 46) * u) wood.push({ x, s: (20 + roll() * 22) * u })
  const town = []
  for (let x = -w * 0.2; x < 640 * u; ) {
    const wide = (26 + roll() * 30) * u * small
    town.push({ x, w: wide, h: (34 + roll() * 92) * u * small * (1 - Math.abs(x - 250 * u) / (1300 * u)) })
    x += wide + (roll() < 0.3 ? 26 * u : 3 * u)
  }
  const stars = Array.from({ length: Math.round((w * h) / 4200) }, () => ({
    x: roll() * w,
    y: roll() ** 1.4 * h * 0.62,
    r: roll() < 0.12 ? 2.3 : 0.7 + roll() * 0.9,
    p: roll() * 7,
  }))
  const clouds = [0.06, 0.33, 0.2, 0.42, 0.12].map((y, i) => ({ x: ((i + 0.2 + roll() * 0.5) / 5) * w * 1.4, y: h * y, s: (34 + roll() * 38) * u * small }))
  const rise = year * 5.7
  // One coin is $10,000, or more on a small screen, so a stack never gets too thin to see
  const coin = [10000, 20000, 25000, 50000].find((c) => (c / mostSaved) * rise > 7) ?? 50000
  return { w, h, u, bar, year, rise, coin, stack: (coin / mostSaved) * rise, far, near, trees, wood, town, stars, clouds }
}

export const heightAt = (world, age) => (savedAt(Math.min(age, lastAge)) / mostSaved) * world.rise

// Everything that depends on her age: where the camera, the sun and the light are
export function lookAt(world, age) {
  const { w, h, u, bar } = world
  const down = ramp(age, 63, 69) - ramp(age, 78, 85) * 0.7
  const footX = w * mix(0.36, 0.4, ramp(age, 60, 70))
  const footY = h - bar - mix(36, 86, down) * u
  const angle = mix(0.1, 1.14, (age - firstAge) / (71 - firstAge)) * Math.PI
  return {
    age,
    footX,
    footY,
    lift: heightAt(world, age),
    walked: (age - firstAge) * world.year,
    sunX: w * (0.52 - 0.37 * Math.cos(angle)),
    sunY: h * (0.66 - 0.54 * Math.sin(angle)),
    side: -clamp(Math.cos(angle) * 2.2, -1, 1), // -1 when the light comes from the left, 1 from the right
    night: ramp(age, 72, 78),
    hour: hourAt(age),
  }
}

const groundY = (world, look, age) => look.footY - (heightAt(world, age) - look.lift)

function rings(ctx, w, h, x, y, colours, alpha) {
  const reach = Math.hypot(Math.max(x, w - x), Math.max(y, h - y))
  const sizes = [0.13, 0.22, 0.33, 0.46, 0.62, 0.8]
  ctx.fillStyle = css(colours[6], alpha)
  ctx.fillRect(0, 0, w, h)
  for (let i = 5; i >= 0; i--) {
    ctx.fillStyle = css(colours[i], alpha)
    ctx.beginPath()
    ctx.arc(x, y, reach * sizes[i], 0, round)
    ctx.fill()
  }
}

export function drawSky(ctx, world, look, t, ages = []) {
  const { w, h, u } = world
  const { hour, night } = look
  rings(ctx, w, h, look.sunX, look.sunY, hour.sky, 1)
  const moon = { x: w * 0.7, y: h * mix(0.6, 0.25, ramp(look.age, 73, 81)) }
  if (night > 0) {
    ctx.save()
    ctx.globalAlpha = night
    rings(ctx, w, h, moon.x, moon.y, hour.sky, 1)
    ctx.fillStyle = '#fff'
    for (const s of world.stars) {
      ctx.globalAlpha = night * (0.55 + 0.45 * Math.sin(t * 1.4 + s.p))
      ctx.beginPath()
      ctx.arc(s.x, s.y, s.r, 0, round)
      ctx.fill()
    }
    ctx.globalAlpha = night
    ctx.fillStyle = css(hour.sun[0])
    ctx.beginPath()
    ctx.arc(moon.x, moon.y, 30 * u, 0, round)
    ctx.fill()
    ctx.fillStyle = css(hour.sky[0])
    for (const [dx, dy, r] of [
      [-9, -6, 6],
      [8, 7, 8],
      [7, -12, 3.5],
    ]) {
      ctx.beginPath()
      ctx.arc(moon.x + dx * u, moon.y + dy * u, r * u, 0, round)
      ctx.fill()
    }
    ctx.restore()
  }
  if (night < 1) {
    ctx.globalAlpha = 1 - night
    ctx.fillStyle = css(hour.sun[0])
    ctx.beginPath()
    ctx.arc(look.sunX, look.sunY, mix(58, 34, ramp(look.sunY, h * 0.55, h * 0.15)) * u, 0, round)
    ctx.fill()
    ctx.globalAlpha = 1
  }
  // The age of each stop stands in the sky, behind the mountains
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  ctx.font = `800 ${Math.min(h * 0.62, w * 0.42)}px "National Park Variable", sans-serif`
  for (const age of ages) {
    const show = 1 - ramp(Math.abs(look.age - age), 1.6, 4.4)
    if (show <= 0) continue
    const x = w * 0.7 + (age - look.age) * world.year * 0.62
    // White on the deep part of the sky, a deeper ink where the sun makes the sky pale
    const near = 1 - ramp(Math.hypot(x - look.sunX, h * 0.4 - look.sunY) / Math.hypot(w, h), 0.16, 0.42)
    ctx.fillStyle = css(blend(white, hour.sky[4], near), mix(0.5, 0.42, near) * show)
    ctx.fillText(age, x, h * 0.66)
  }
  const drift = look.walked * 0.05
  ctx.fillStyle = css(hour.cloud[0], mix(0.85, 0.5, night))
  for (const c of world.clouds) {
    const span = w * 1.4 + c.s * 6
    const x = ((((c.x - drift + t * 3) % span) + span) % span) - c.s * 3
    ctx.beginPath()
    ctx.roundRect(x - c.s * 1.5, c.y - c.s * 0.16, c.s * 3, c.s * 0.32, c.s * 0.16)
    ctx.roundRect(x - c.s * 0.7, c.y - c.s * 0.4, c.s * 1.5, c.s * 0.5, c.s * 0.25)
    ctx.fill()
  }
}

function drawRange(ctx, range, shift, base, side, sunny, shaded, snow) {
  const line = (points) => points.forEach(([x, y]) => ctx.lineTo(x + shift, base - y))
  const warm = (1 - side) / 2 // how much light the left face gets
  for (const m of range) {
    const face = (edge, light, whites) => {
      ctx.beginPath()
      line(edge)
      ctx.lineTo(edge[6][0] + shift, base + 400)
      ctx.lineTo(m.middle[6][0] + shift, base + 400)
      line([...m.middle].reverse())
      ctx.closePath()
      ctx.fillStyle = light
      ctx.fill()
      if (!whites) return
      ctx.save()
      ctx.clip()
      ctx.beginPath()
      line(m.cut)
      ctx.lineTo(m.cut[8][0] + shift, base - m.tall * 1.2)
      ctx.lineTo(m.cut[0][0] + shift, base - m.tall * 1.2)
      ctx.closePath()
      ctx.fillStyle = whites
      ctx.fill()
      ctx.restore()
    }
    face(m.right, warm > 0.5 ? shaded : sunny, snow && (warm > 0.5 ? snow[1] : snow[0]))
    face(m.left, warm > 0.5 ? sunny : shaded, snow && (warm > 0.5 ? snow[0] : snow[1]))
  }
}

export function drawLand(ctx, world, look, t, { stops = [], walker, town = true } = {}) {
  const { w, h, u, year } = world
  const { hour, walked, lift, side, night } = look
  const ink = {
    leaf: css(hour.leaf[0]), leafShade: css(hour.leaf[1]),
    pine: css(hour.pine[0]), pineShade: css(hour.pine[1]),
    far: css(hour.far[0]), farShade: css(hour.far[1]),
    mid: css(hour.mid[0]), midShade: css(hour.mid[1]),
    trunk: css(hour.earth[0]),
  }
  drawRange(ctx, world.far, -walked * 0.055, h * 0.76 + lift * 0.07, side, ink.far, ink.farShade, [css(hour.snow[0]), css(hour.snow[1])])
  drawRange(ctx, world.near, -walked * 0.13, h * 0.79 + lift * 0.11, side, css(hour.near[0]), css(hour.near[1]))

  // Middle hills: the town where she works, then forest
  const midShift = -walked * 0.3
  const midY = (x) => h * 0.62 + lift * 0.2 + (Math.sin(x / (230 * u)) * 13 + Math.sin(x / (97 * u) + 1) * 6) * u
  const windows = night > 0.2 ? '#ffd77a' : css(hour.sky[1])
  if (town) for (const b of world.town) if (b.x + midShift > -80 && b.x + midShift < w) building(ctx, b.x + midShift, midY(b.x) + 6, b.w, b.h, ink, side, windows)
  for (const tree of world.wood) {
    const x = tree.x + midShift
    if (x > -40 && x < w + 40) pine(ctx, x, midY(tree.x) + 6, tree.s, { ...ink, pine: ink.midShade, pineShade: ink.midShade, trunk: ink.midShade }, side)
  }
  ctx.beginPath()
  ctx.moveTo(0, h)
  for (let x = 0; x <= w + 12; x += 12) ctx.lineTo(x, midY(x - midShift))
  ctx.lineTo(w, h)
  ctx.fillStyle = ink.mid
  ctx.fill()

  // Her hill. The line of its top is her money.
  const ageAt = (x) => look.age + (x - look.footX) / year
  const xAt = (age) => look.footX + (age - look.age) * year
  const top = []
  for (let x = -24; x <= w + 24; x += 6) top.push([x, groundY(world, look, ageAt(x))])
  const seen = (age, side = 90) => xAt(age) > -side * u && xAt(age) < w + side * u
  for (const tree of world.trees) if (seen(tree.age)) tree.draw(ctx, xAt(tree.age), groundY(world, look, tree.age) + 5 * u, tree.s * u, ink, side)

  // Things at a stop stand a few steps after it
  const place = (age, steps, draw, ...rest) => {
    const x = xAt(age) + steps * u
    if (x > -200 * u && x < w + 200 * u) draw(ctx, x, groundY(world, look, ageAt(x)) + 3 * u, u, ...rest)
  }
  if (stops.length) {
    place(33, 156, jar)
    place(41, 168, gate)
    place(65, 134, summit, t)
  }
  for (let age = Math.ceil(65 + (200 * u) / year); age < 85; age++) if (seen(age)) lamp(ctx, xAt(age), groundY(world, look, age) + 3 * u, u, ramp(look.age, age - 0.8, age - 0.2))
  place(85, 205, home, t)
  for (const age of stops) place(age, 64, sign, age)

  const hill = () => {
    ctx.beginPath()
    ctx.moveTo(-24, h + 10)
    for (const [x, y] of top) ctx.lineTo(x, y)
    ctx.lineTo(w + 24, h + 10)
    ctx.closePath()
  }
  hill()
  ctx.fillStyle = css(hour.hill[0])
  ctx.fill()
  ctx.save()
  ctx.clip()
  // Darker earth further down, in layers like cut paper
  for (const [deep, wave] of [
    [44, 90],
    [92, 130],
  ]) {
    ctx.beginPath()
    ctx.moveTo(-24, h + 10)
    for (const [x, y] of top) ctx.lineTo(x, y + (deep + Math.sin((x + walked) / (wave * u)) * 11 + Math.sin((x + walked) / (wave * 0.37 * u)) * 4) * u)
    ctx.lineTo(w + 24, h + 10)
    ctx.closePath()
    ctx.fillStyle = css(hour.hill[2], deep > 50 ? 1 : 0.6)
    ctx.fill()
  }
  // The hill is made of her money: a stack of coins for every year
  ctx.fillStyle = css(hour.hill[1], 0.3)
  ctx.beginPath()
  for (let age = Math.floor(ageAt(-40)) + 0.5; xAt(age) < w + 40; age++) {
    const coins = Math.floor(savedAt(Math.min(age, lastAge)) / world.coin)
    const y = groundY(world, look, age) + 26 * u
    for (let i = 0; i < coins && y + i * world.stack < h - world.bar; i++)
      ctx.roundRect(xAt(age) - 13 * u + ((i * 7) % 3) - 1, y + i * world.stack, 26 * u, world.stack * 0.7, 3)
  }
  ctx.fill()
  ctx.lineJoin = 'round'
  ctx.strokeStyle = css(hour.hill[1])
  ctx.lineWidth = 22 * u
  ctx.beginPath()
  for (const [x, y] of top) ctx.lineTo(x, y)
  ctx.stroke()
  ctx.strokeStyle = css(hour.path[0])
  ctx.lineWidth = 9 * u
  ctx.stroke()
  // At 50 she can save extra, so the path gets steps
  ctx.fillStyle = '#6d4227'
  for (let age = 50.9; age < 54.2; age += 0.24) if (seen(age)) ctx.fillRect(xAt(age), groundY(world, look, age) - 1, 0.13 * year, 8 * u)
  ctx.restore()

  if (walker) maya(ctx, look.footX, look.footY + 2.5 * u, u * 1.2, { ...walker, age: look.age, slope: (groundY(world, look, look.age + 0.12) - groundY(world, look, look.age - 0.12)) / (0.24 * year) })

  // The near bank. The words of the page start under it, in the same colour.
  const bankY = (x) => h - world.bar + (Math.sin((x + walked * 1.25) / (170 * u)) * 7 + Math.sin((x + walked * 1.25) / (61 * u)) * 2.5) * u - 6 * u
  ctx.fillStyle = css(hour.earth[0])
  for (let i = -1; i < w / (46 * u) + 2; i++) {
    const n = i + Math.floor((walked * 1.25) / (46 * u))
    const x = n * 46 * u - walked * 1.25 + ((n * 37) % 19) * u
    const tall = (12 + ((n * n * 7) % 17)) * u
    ctx.beginPath()
    for (const [lean, k] of [
      [-0.55, 0.7],
      [-0.2, 1],
      [0.18, 0.86],
      [0.55, 0.62],
    ]) {
      ctx.moveTo(x - 3 * u, bankY(x) + 3)
      ctx.quadraticCurveTo(x + lean * tall * 0.3, bankY(x) - tall * k * 0.6, x + lean * tall, bankY(x) - tall * k)
      ctx.quadraticCurveTo(x + lean * tall * 0.5 + 2 * u, bankY(x) - tall * k * 0.4, x + 3 * u, bankY(x) + 3)
    }
    ctx.fill()
  }
  ctx.beginPath()
  ctx.moveTo(0, h + 2)
  for (let x = 0; x <= w + 12; x += 12) ctx.lineTo(x, bankY(x))
  ctx.lineTo(w, h + 2)
  ctx.fill()
}
