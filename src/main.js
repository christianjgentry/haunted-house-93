// === STYLES ===
import './styles/variables.css'
import './styles/reset.css'
import './styles/global.css'
import './styles/overlays.css'
import './styles/sections/hero.css'
import './styles/sections/haunting.css'
import './styles/sections/rooms.css'
import './styles/sections/gallery.css'
import './styles/sections/testimonials.css'
import './styles/sections/final-door.css'
import './styles/sections/footer.css'

// === EFFECTS ===
import { initGrain } from './js/effects/grain.js'
import { initFog } from './js/effects/fog.js'
import { initGlitch } from './js/effects/glitch.js'
import { initLightning } from './js/effects/lightning.js'
import { initCursorTrail } from './js/effects/cursor-trail.js'
import { initAudio } from './js/effects/audio.js'

// === CORE ===
import { initScrollAnimations } from './js/scroll-animations.js'
import { initAccessibility } from './js/accessibility.js'

// === INIT ===
document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Init accessibility first (sets up toggle, detects preferences)
  const accessibility = initAccessibility()

  // Init atmospheric effects
  initGrain(!prefersReducedMotion)
  initFog()

  // Init interactive effects (respect reduced motion)
  if (!prefersReducedMotion) {
    initGlitch()
    initLightning()
    initCursorTrail()
  }

  // Init scroll-driven animations
  initScrollAnimations()

  // Init audio controller
  initAudio()

  // VHS timecode
  initTimecode()

  // Door interaction
  initDoor()

  // Konami code easter egg
  initKonami()
})

// === VHS TIMECODE ===
function initTimecode() {
  const timecodeEl = document.querySelector('.vhs-rec__timecode')
  if (!timecodeEl) return

  const startTime = Date.now()

  function updateTimecode() {
    const elapsed = Date.now() - startTime
    const seconds = Math.floor(elapsed / 1000) % 60
    const minutes = Math.floor(elapsed / 60000) % 60
    const hours = Math.floor(elapsed / 3600000)
    timecodeEl.textContent =
      String(hours).padStart(2, '0') + ':' +
      String(minutes).padStart(2, '0') + ':' +
      String(seconds).padStart(2, '0')
    requestAnimationFrame(updateTimecode)
  }

  updateTimecode()
}

// === DOOR INTERACTION ===
function initDoor() {
  const button = document.getElementById('open-door')
  const door = document.getElementById('the-door')
  const doorContainer = document.querySelector('.door-container')
  const lightningFlash = document.getElementById('lightning-flash')

  if (!button || !door) return

  button.addEventListener('click', () => {
    // Lightning flash
    if (lightningFlash) {
      lightningFlash.style.opacity = '0.2'
      setTimeout(() => { lightningFlash.style.opacity = '0' }, 100)
      setTimeout(() => { lightningFlash.style.opacity = '0.12' }, 200)
      setTimeout(() => { lightningFlash.style.opacity = '0' }, 300)
    }

    // Open door after flash
    setTimeout(() => {
      door.classList.add('opened')
      if (doorContainer) doorContainer.classList.add('opened')
      button.classList.add('hidden')
    }, 300)
  })
}

// === KONAMI CODE ===
function initKonami() {
  const code = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'KeyB', 'KeyA'
  ]
  let position = 0

  document.addEventListener('keydown', (e) => {
    if (e.code === code[position]) {
      position++
      if (position === code.length) {
        triggerGlitchStorm()
        position = 0
      }
    } else {
      position = 0
    }
  })
}

function triggerGlitchStorm() {
  const body = document.body
  let count = 0
  const maxGlitches = 20

  const interval = setInterval(() => {
    const skewX = (Math.random() - 0.5) * 10
    const skewY = (Math.random() - 0.5) * 5
    const hue = Math.random() * 360

    body.style.transform = `skew(${skewX}deg, ${skewY}deg)`
    body.style.filter = `hue-rotate(${hue}deg)`

    setTimeout(() => {
      body.style.transform = ''
      body.style.filter = ''
    }, 50 + Math.random() * 100)

    count++
    if (count >= maxGlitches) {
      clearInterval(interval)
      body.style.transform = ''
      body.style.filter = ''
    }
  }, 100 + Math.random() * 200)
}
