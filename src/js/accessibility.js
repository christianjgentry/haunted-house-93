export function initAccessibility() {
  const toggle = document.getElementById('effects-toggle')
  let effectsReduced = false

  // Check system preference
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

  if (motionQuery.matches) {
    enableReducedEffects()
  }

  // Listen for system preference changes
  motionQuery.addEventListener('change', (e) => {
    if (e.matches) {
      enableReducedEffects()
    } else {
      disableReducedEffects()
    }
  })

  // Manual toggle
  if (toggle) {
    toggle.addEventListener('click', () => {
      if (effectsReduced) {
        disableReducedEffects()
        toggle.querySelector('.effects-toggle__text').textContent = 'Reduce Effects'
      } else {
        enableReducedEffects()
        toggle.querySelector('.effects-toggle__text').textContent = 'Enable Effects'
      }
    })
  }

  function enableReducedEffects() {
    effectsReduced = true
    document.body.classList.add('effects-reduced')

    // Hide cursor canvas
    const canvas = document.getElementById('cursor-canvas')
    if (canvas) canvas.style.display = 'none'
  }

  function disableReducedEffects() {
    effectsReduced = false
    document.body.classList.remove('effects-reduced')

    const canvas = document.getElementById('cursor-canvas')
    if (canvas) canvas.style.display = ''
  }

  return { enableReducedEffects, disableReducedEffects }
}
