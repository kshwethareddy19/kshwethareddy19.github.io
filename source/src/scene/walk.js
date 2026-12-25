import { css } from '../lib/colour.js'
import { drawLand, drawSky, lookAt, makeWorld } from './draw.js'
import { firstAge, lastAge, roundMoney, savedAt } from './savings.js'

export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const clamp = (v, low, high) => Math.min(high, Math.max(low, v))

export async function loadSignFont() {
  try {
    await Promise.all(['700', '800'].map((weight) => document.fonts.load(`${weight} 40px "National Park Variable"`, 'Shwetha K 0123456789')))
  } catch {
    // The drawing also works with a normal font
  }
}

export function sizeCanvas(canvas, w, h) {
  const sharp = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.round(w * sharp)
  canvas.height = Math.round(h * sharp)
  const ctx = canvas.getContext('2d')
  ctx.setTransform(sharp, 0, 0, sharp, 0, 0)
  return ctx
}

// Ties the scroll position to Maya's age and draws her walk. Returns a function that stops everything.
export function startWalk(section, name) {
  const $ = (s) => section.querySelector(s)
  const [stage, canvas, bar, slider, ageText, moneyText] = ['.stage', 'canvas', '.bar', '.slider input', '.now b', '.now span'].map($)
  const signs = [...section.querySelectorAll('[data-age]')].map((el) => +el.dataset.age).filter((age) => age > firstAge && age < lastAge)
  let ctx, world, marks, shown, running
  let age = firstAge
  let speed = 0
  let facing = 1
  let still = 0
  let before = 0
  let slid = -1000 // when the slider was last used

  // At each stop she stands still while the words are read. Between two stops she walks.
  function measure() {
    const [w, h] = [stage.clientWidth, stage.clientHeight]
    ctx = sizeCanvas(canvas, w, h)
    world = makeWorld(w, h, bar.offsetHeight)
    const room = innerHeight - h // the part of the window where the words are
    marks = []
    for (const el of section.querySelectorAll('[data-age]')) {
      const box = el.getBoundingClientRect()
      const top = box.top + scrollY
      const arrive = Math.max(0, top - h - room * 0.45)
      const leave = el.dataset.over ? top + box.height - h * 0.3 : top + box.height - h - room * 0.4
      const same = marks.at(-1)
      if (same?.age === +el.dataset.age) same.leave = leave
      else marks.push({ age: +el.dataset.age, arrive, leave: Math.max(arrive, leave) })
    }
    marks[0].leave = 0
    shown = null
  }

  function ageAt(y) {
    for (let i = 0; i < marks.length - 1; i++) {
      const [a, b] = [marks[i], marks[i + 1]]
      if (y <= a.leave) return a.age
      if (y < b.arrive) return a.age + ((y - a.leave) / (b.arrive - a.leave)) * (b.age - a.age)
    }
    return marks.at(-1).age
  }
  function scrollFor(wanted) {
    const i = Math.max(0, marks.findLastIndex((m) => m.age <= wanted))
    if (marks[i].age === wanted || i === marks.length - 1) return marks[i].arrive
    const [a, b] = [marks[i], marks[i + 1]]
    return a.leave + ((wanted - a.age) / (b.age - a.age)) * (b.arrive - a.leave)
  }
  const walkTo = (wanted) => scrollTo({ top: scrollFor(clamp(wanted, firstAge, lastAge)), behavior: 'instant' })

  function drawName(look) {
    const away = clamp((age - firstAge - 0.5) / 2, 0, 1)
    if (away === 1) return
    const size = Math.min(world.w * 0.182, world.h * 0.6)
    ctx.globalAlpha = 1 - away
    ctx.font = `800 ${size}px "National Park Variable", sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'alphabetic'
    ctx.fillStyle = '#2c2358'
    ctx.fillText(name, world.w / 2 - look.walked * 0.7, (world.w <= 760 ? 74 : 62) + size * 0.73)
    ctx.globalAlpha = 1
  }

  function frame(now) {
    if (!running) return
    running = requestAnimationFrame(frame)
    const dt = Math.min(0.05, (now - before) / 1000)
    // Half the pictures are enough while she stands still
    if (dt < (still > 0.3 && ageAt(scrollY) === age ? 0.032 : 0.012)) return
    before = now
    let wanted = ageAt(scrollY)
    const sign = Math.round(wanted)
    if (Math.abs(wanted - sign) < 0.05) wanted = sign
    const gap = wanted - age
    const was = age
    age = calm() || Math.abs(gap) < 0.004 ? wanted : age + gap * (1 - Math.exp(-dt * 8))
    const pace = Math.abs(((age - was) * world.year) / dt)
    speed += (clamp(pace / 45, 0, 1) - speed) * (1 - Math.exp(-dt * 10))
    still = pace > 4 ? 0 : still + dt
    if (pace > 4) facing = age > was ? 1 : -1
    else if (still > 0.7) facing = 1
    if (calm() && shown === age) return
    draw(now / 1000)
  }

  function draw(t) {
    const look = lookAt(world, age)
    drawSky(ctx, world, look, calm() ? 0 : t, age < 24.2 ? [] : signs)
    drawName(look)
    drawLand(ctx, world, look, calm() ? 0 : t, { stops: signs, walker: { walked: look.walked, moving: calm() ? 0 : speed, facing } })
    if (shown === age) return
    shown = age
    section.style.setProperty('--earth', css(look.hour.earth[0]))
    const money = savedAt(age)
    ageText.textContent = `Age ${Math.floor(age + 0.02)}`
    moneyText.textContent = money ? `${roundMoney(money)} saved` : 'Nothing saved yet'
    if (performance.now() - slid > 600) slider.value = age // don't pull the slider out of someone's hand
    slider.setAttribute('aria-valuetext', `${ageText.textContent}, ${moneyText.textContent}`)
    section.style.setProperty('--walked', (age - firstAge) / (lastAge - firstAge))
  }

  // She can also be moved with the slider, or by dragging the picture
  const onSlide = () => {
    slid = performance.now()
    walkTo(+slider.value)
  }
  // One year for each press of an arrow key
  const onKey = (e) => {
    const years = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]
    if (!years) return
    e.preventDefault()
    slider.value = Math.round(+slider.value) + years
    onSlide()
  }
  let drag = null
  const onDown = (e) => {
    if (e.button || e.target.closest('.bar')) return
    drag = { x: e.clientX, age, moved: false }
  }
  const onMove = (e) => {
    if (!drag) return
    const dx = e.clientX - drag.x
    if (!drag.moved && Math.abs(dx) < 6) return
    if (!drag.moved) stage.setPointerCapture(e.pointerId)
    drag.moved = true
    stage.classList.add('dragged')
    walkTo(drag.age - dx / world.year)
  }
  const onUp = () => {
    drag = null
    stage.classList.remove('dragged')
  }
  slider.addEventListener('input', onSlide)
  slider.addEventListener('keydown', onKey)
  stage.addEventListener('pointerdown', onDown)
  stage.addEventListener('pointermove', onMove)
  stage.addEventListener('pointerup', onUp)
  stage.addEventListener('pointercancel', onUp)

  const sizes = new ResizeObserver(() => {
    measure()
    draw(performance.now() / 1000)
  })
  const inView = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !running) {
      before = performance.now()
      running = requestAnimationFrame(frame)
    } else if (!entry.isIntersecting) {
      cancelAnimationFrame(running)
      running = 0
      age = ageAt(scrollY)
      draw(before / 1000)
    }
  })
  measure()
  age = ageAt(scrollY)
  draw(0)
  sizes.observe(section)
  sizes.observe(stage)
  inView.observe(stage)
  loadSignFont().then(() => draw(0))

  return () => {
    cancelAnimationFrame(running)
    running = 0
    sizes.disconnect()
    inView.disconnect()
    slider.removeEventListener('input', onSlide)
    slider.removeEventListener('keydown', onKey)
    stage.removeEventListener('pointerdown', onDown)
    stage.removeEventListener('pointermove', onMove)
    stage.removeEventListener('pointerup', onUp)
    stage.removeEventListener('pointercancel', onUp)
  }
}
