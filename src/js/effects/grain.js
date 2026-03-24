export function initGrain(animated = true) {
  const grainDiv = document.createElement('div')
  grainDiv.className = 'overlay overlay--grain'
  grainDiv.setAttribute('aria-hidden', 'true')
  document.body.appendChild(grainDiv)

  if (!animated) return

  const turbulence = document.getElementById('grain-turbulence')
  if (!turbulence) return

  // Animate grain at ~8fps for authentic VHS look
  let seed = 0
  setInterval(() => {
    seed = (seed + 1) % 100
    turbulence.setAttribute('seed', seed)
  }, 125) // ~8fps
}
