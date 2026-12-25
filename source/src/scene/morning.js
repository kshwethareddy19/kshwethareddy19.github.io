import { drawLand, drawSky, lookAt, makeWorld } from './draw.js'
import { hourAt } from './hours.js'
import { firstAge } from './savings.js'
import { calm, sizeCanvas } from './walk.js'

// The last picture of the page: the next morning, on the same path
export function startMorning(section) {
  const canvas = section.querySelector('canvas')
  const footer = section.querySelector('footer')
  let ctx, world, running, last

  function measure() {
    const [w, h] = [section.clientWidth, section.clientHeight]
    canvas.style.height = `${h}px`
    ctx = sizeCanvas(canvas, w, h)
    world = makeWorld(w, h, footer.offsetHeight)
    draw(0)
  }
  function draw(t) {
    const look = { ...lookAt(world, 28.6), hour: hourAt(firstAge), sunX: world.w * 0.3, sunY: world.h * 0.5, side: -1 }
    drawSky(ctx, world, look, t)
    drawLand(ctx, world, look, t, { town: false })
  }
  function frame(now) {
    running = requestAnimationFrame(frame)
    if (now - last < 40) return
    last = now
    draw(now / 1000)
  }
  const sizes = new ResizeObserver(measure)
  const inView = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(running)
    last = 0
    if (entry.isIntersecting && !calm()) running = requestAnimationFrame(frame)
  })
  measure()
  sizes.observe(section)
  inView.observe(section)
  return () => {
    cancelAnimationFrame(running)
    sizes.disconnect()
    inView.disconnect()
  }
}
