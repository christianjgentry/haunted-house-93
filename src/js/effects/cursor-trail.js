export function initCursorTrail() {
  // Skip on touch devices
  if ('ontouchstart' in window) return

  const canvas = document.getElementById('cursor-canvas')
  if (!canvas) return

  const ctx = canvas.getContext('2d')
  const particles = []
  const maxParticles = 30

  function resize() {
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
  }

  resize()
  window.addEventListener('resize', resize)

  canvas.style.position = 'fixed'
  canvas.style.top = '0'
  canvas.style.left = '0'
  canvas.style.pointerEvents = 'none'
  canvas.style.zIndex = 'var(--z-cursor)'

  const colors = [
    'rgba(0, 255, 136, ',    // accent green
    'rgba(139, 0, 255, ',    // secondary purple
    'rgba(255, 68, 0, ',     // primary red-orange
  ]

  document.addEventListener('mousemove', (e) => {
    if (particles.length > maxParticles) return

    const color = colors[Math.floor(Math.random() * colors.length)]

    particles.push({
      x: e.clientX,
      y: e.clientY,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2 - 1,
      life: 1,
      decay: 0.015 + Math.random() * 0.02,
      size: 2 + Math.random() * 3,
      color,
    })
  })

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i]
      p.x += p.vx
      p.y += p.vy
      p.life -= p.decay

      if (p.life <= 0) {
        particles.splice(i, 1)
        continue
      }

      ctx.beginPath()
      ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2)
      ctx.fillStyle = p.color + (p.life * 0.6) + ')'
      ctx.fill()

      // Glow effect
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.size * p.life * 2, 0, Math.PI * 2)
      ctx.fillStyle = p.color + (p.life * 0.15) + ')'
      ctx.fill()
    }

    requestAnimationFrame(animate)
  }

  animate()
}
