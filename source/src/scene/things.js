// The things that stand on the hill. Every function draws with its foot at (x, y).
const round = Math.PI * 2

export function roundTree(ctx, x, y, s, ink, sun) {
  const top = y - s * 0.72
  ctx.strokeStyle = ink.trunk
  ctx.lineWidth = s * 0.09
  ctx.beginPath()
  ctx.moveTo(x, y + 2)
  ctx.lineTo(x, top)
  ctx.stroke()
  const crown = () => {
    ctx.beginPath()
    ctx.ellipse(x, top, s * 0.4, s * 0.44, 0, 0, round)
    ctx.ellipse(x - s * 0.22, top + s * 0.16, s * 0.27, s * 0.24, 0, 0, round)
    ctx.ellipse(x + s * 0.24, top + s * 0.14, s * 0.26, s * 0.25, 0, 0, round)
  }
  crown()
  ctx.fillStyle = ink.leafShade
  ctx.fill()
  ctx.save()
  ctx.clip()
  ctx.beginPath()
  ctx.ellipse(x + sun * s * 0.17, top - s * 0.08, s * 0.38, s * 0.4, 0, 0, round)
  ctx.fillStyle = ink.leaf
  ctx.fill()
  ctx.restore()
}

export function pine(ctx, x, y, s, ink, sun) {
  const side = (dir, colour) => {
    ctx.beginPath()
    ctx.moveTo(x, y - s)
    for (let i = 1; i <= 4; i++) {
      const low = y - s * (1 - i * 0.225)
      const out = s * (0.09 + i * 0.052)
      ctx.quadraticCurveTo(x + dir * out * 0.45, low - s * 0.07, x + dir * out, low)
      if (i < 4) ctx.lineTo(x + dir * out * 0.42, low - s * 0.012)
    }
    ctx.lineTo(x, y - s * 0.08)
    ctx.closePath()
    ctx.fillStyle = colour
    ctx.fill()
  }
  ctx.fillStyle = ink.trunk
  ctx.fillRect(x - s * 0.03, y - s * 0.12, s * 0.06, s * 0.14)
  side(-1, sun < 0 ? ink.pine : ink.pineShade)
  side(1, sun < 0 ? ink.pineShade : ink.pine)
}

export function bush(ctx, x, y, s, ink) {
  ctx.fillStyle = ink.leaf
  ctx.beginPath()
  ctx.ellipse(x, y, s * 0.6, s * 0.42, 0, Math.PI, round)
  ctx.ellipse(x + s * 0.5, y, s * 0.42, s * 0.28, 0, Math.PI, round)
  ctx.fill()
}

export function rock(ctx, x, y, s, ink, sun) {
  const shape = [
    [-0.6, 0.06],
    [-0.42, -0.34],
    [-0.02, -0.52],
    [0.38, -0.3],
    [0.62, 0.06],
  ]
  ctx.beginPath()
  for (const [px, py] of shape) ctx.lineTo(x + px * s, y + py * s)
  ctx.fillStyle = ink.farShade
  ctx.fill()
  ctx.beginPath()
  const lit = sun < 0 ? [shape[0], shape[1], shape[2], [-0.1, 0.06]] : [shape[2], shape[3], shape[4], [0.06, 0.06]]
  for (const [px, py] of lit) ctx.lineTo(x + px * s, y + py * s)
  ctx.fillStyle = ink.far
  ctx.fill()
}

// A wooden trail sign with the age on it
export function sign(ctx, x, y, u, text) {
  const [w, h] = [58 * u, 40 * u]
  const top = y - 92 * u
  ctx.fillStyle = '#4a2c1b'
  ctx.fillRect(x - 4 * u, top + 6 * u, 8 * u, y - top)
  ctx.beginPath()
  ctx.roundRect(x - w / 2, top, w, h, 7 * u)
  ctx.fillStyle = '#6d4227'
  ctx.fill()
  ctx.beginPath()
  ctx.roundRect(x - w / 2, top + h - 6 * u, w, 6 * u, [0, 0, 7 * u, 7 * u])
  ctx.fillStyle = '#4a2c1b'
  ctx.fill()
  ctx.fillStyle = '#fff'
  ctx.font = `700 ${27 * u}px "National Park Variable", sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  ctx.fillText(text, x, top + 28 * u)
}

// The small balance that stays behind when she leaves a job
export function jar(ctx, x, y, u) {
  ctx.fillStyle = '#4a2c1b'
  ctx.beginPath()
  ctx.roundRect(x - 15 * u, y - 15 * u, 30 * u, 18 * u, 3 * u)
  ctx.fill()
  ctx.fillStyle = '#c98f56'
  ctx.beginPath()
  ctx.ellipse(x, y - 15 * u, 15 * u, 4 * u, 0, 0, round)
  ctx.fill()
  ctx.fillStyle = '#e8fbffcc'
  ctx.beginPath()
  ctx.roundRect(x - 10 * u, y - 44 * u, 20 * u, 28 * u, [4 * u, 4 * u, 6 * u, 6 * u])
  ctx.fill()
  ctx.fillStyle = '#ffc62e'
  ctx.beginPath()
  ctx.roundRect(x - 8 * u, y - 33 * u, 16 * u, 15 * u, [1 * u, 1 * u, 4 * u, 4 * u])
  ctx.fill()
  ctx.strokeStyle = '#d98a12'
  ctx.lineWidth = 1.4 * u
  ctx.beginPath()
  for (const up of [22, 26, 30]) {
    ctx.moveTo(x - 8 * u, y - up * u)
    ctx.lineTo(x + 8 * u, y - up * u)
  }
  ctx.stroke()
  ctx.fillStyle = '#e5482d'
  ctx.beginPath()
  ctx.roundRect(x - 9 * u, y - 49 * u, 18 * u, 6 * u, 2 * u)
  ctx.fill()
}

// The little gate where the yearly fee is paid
export function gate(ctx, x, y, u) {
  ctx.fillStyle = '#7a2415'
  ctx.fillRect(x - 19 * u, y - 52 * u, 38 * u, 56 * u)
  ctx.fillStyle = '#e5482d'
  ctx.fillRect(x - 19 * u, y - 52 * u, 25 * u, 56 * u)
  ctx.fillStyle = '#ffe9b0'
  ctx.fillRect(x - 12 * u, y - 40 * u, 13 * u, 15 * u)
  ctx.fillStyle = '#4a2c1b'
  ctx.beginPath()
  ctx.moveTo(x - 27 * u, y - 50 * u)
  ctx.lineTo(x, y - 72 * u)
  ctx.lineTo(x + 27 * u, y - 50 * u)
  ctx.closePath()
  ctx.fill()
  // The bar is up, so people can pass
  ctx.save()
  ctx.translate(x + 27 * u, y - 24 * u)
  ctx.fillStyle = '#4a2c1b'
  ctx.fillRect(-3 * u, 0, 6 * u, 27 * u)
  ctx.rotate(-1.05)
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 ? '#e5482d' : '#fff'
    ctx.fillRect(i * 13 * u, -3 * u, 13 * u, 6 * u)
  }
  ctx.restore()
}

export function summit(ctx, x, y, u, t) {
  // Stones, a flag and a bench
  const stones = [
    [0, 0, 25, 11],
    [1, -15, 19, 9],
    [-1, -27, 14, 7],
    [1, -37, 9, 6],
  ]
  stones.forEach(([dx, dy, rx, ry], i) => {
    ctx.fillStyle = i % 2 ? '#ffd9a0' : '#e8a878'
    ctx.beginPath()
    ctx.ellipse(x + dx * u, y + (dy - 5) * u, rx * u, ry * u, 0, 0, round)
    ctx.fill()
  })
  const pole = x + 44 * u
  ctx.fillStyle = '#fff1d6'
  ctx.fillRect(pole - 2 * u, y - 122 * u, 4 * u, 128 * u)
  ctx.beginPath()
  ctx.moveTo(pole, y - 120 * u)
  const wave = (k) => Math.sin(t * 3 + k * 2.4) * 4 * u
  ctx.quadraticCurveTo(pole + 22 * u, y - 122 * u + wave(1), pole + 54 * u, y - 108 * u + wave(2))
  ctx.quadraticCurveTo(pole + 26 * u, y - 96 * u + wave(1.5), pole, y - 88 * u)
  ctx.closePath()
  ctx.fillStyle = '#ffc62e'
  ctx.fill()
}

export function lamp(ctx, x, y, u, lit) {
  const top = y - 70 * u
  if (lit > 0) {
    for (const [r, a] of [
      [62, 0.1],
      [40, 0.16],
      [22, 0.32],
    ]) {
      ctx.fillStyle = `rgb(255 206 110 / ${a * lit})`
      ctx.beginPath()
      ctx.arc(x, top, r * u * (0.6 + 0.4 * lit), 0, round)
      ctx.fill()
    }
  }
  ctx.strokeStyle = '#120d2c'
  ctx.lineWidth = 3.4 * u
  ctx.beginPath()
  ctx.moveTo(x, y + 4 * u)
  ctx.lineTo(x, top + 8 * u)
  ctx.stroke()
  ctx.fillStyle = lit > 0 ? '#fff0b8' : '#6e5a86'
  ctx.beginPath()
  ctx.roundRect(x - 6 * u, top - 9 * u, 12 * u, 17 * u, 3 * u)
  ctx.fill()
  ctx.fillStyle = '#120d2c'
  ctx.beginPath()
  ctx.moveTo(x - 10 * u, top - 8 * u)
  ctx.lineTo(x, top - 17 * u)
  ctx.lineTo(x + 10 * u, top - 8 * u)
  ctx.closePath()
  ctx.fill()
}

export function home(ctx, x, y, u, t) {
  ctx.fillStyle = '#d9dcf2'
  ctx.fillRect(x - 62 * u, y - 66 * u, 124 * u, 72 * u)
  ctx.fillStyle = '#a9b1dc'
  ctx.fillRect(x + 22 * u, y - 66 * u, 40 * u, 72 * u)
  ctx.fillStyle = '#8f2f3f'
  ctx.fillRect(x + 28 * u, y - 122 * u, 15 * u, 34 * u)
  ctx.beginPath()
  ctx.moveTo(x - 76 * u, y - 62 * u)
  ctx.lineTo(x - 34 * u, y - 112 * u)
  ctx.lineTo(x + 46 * u, y - 112 * u)
  ctx.lineTo(x + 76 * u, y - 62 * u)
  ctx.closePath()
  ctx.fillStyle = '#c23f3a'
  ctx.fill()
  ctx.fillStyle = '#ffd77a'
  for (const dx of [-46, -8, 32]) {
    ctx.beginPath()
    ctx.roundRect(x + dx * u, y - 48 * u, 20 * u, 22 * u, 3 * u)
    ctx.fill()
  }
  ctx.fillStyle = '#5b2a2a'
  ctx.beginPath()
  ctx.roundRect(x - 24 * u, y - 36 * u, 14 * u, 42 * u, [6 * u, 6 * u, 0, 0])
  ctx.fill()
  // Smoke
  for (let i = 0; i < 3; i++) {
    const rise = (t * 0.12 + i / 3) % 1
    ctx.fillStyle = `rgb(200 212 245 / ${0.34 * (1 - rise)})`
    ctx.beginPath()
    ctx.arc(x + 36 * u + Math.sin(rise * 5 + i) * 8 * u, y - (128 + rise * 64) * u, (5 + rise * 11) * u, 0, round)
    ctx.fill()
  }
}

export function building(ctx, x, y, w, h, ink, sun, lights) {
  ctx.fillStyle = ink.midShade
  ctx.fillRect(x, y - h, w, h + 40)
  ctx.fillStyle = ink.mid
  ctx.fillRect(sun < 0 ? x : x + w * 0.36, y - h, w * 0.64, h + 40)
  ctx.fillStyle = lights
  const cols = Math.max(2, Math.round(w / 15))
  const gap = w / cols
  for (let r = 0; r * 15 + 12 < h; r++)
    for (let c = 0; c < cols; c++)
      if ((r * 7 + c * 5 + Math.round(w)) % 4) ctx.fillRect(x + gap * (c + 0.3), y - h + 9 + r * 15, gap * 0.4, 7)
}
