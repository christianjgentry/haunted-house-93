export function initGlitch() {
  const glitchElements = document.querySelectorAll('.glitch-text')

  // Periodic glitch on hero title
  function triggerGlitch() {
    glitchElements.forEach(el => {
      el.classList.add('glitching')
      setTimeout(() => el.classList.remove('glitching'), 300)
    })

    // Random interval between 3-8 seconds
    const nextDelay = 3000 + Math.random() * 5000
    setTimeout(triggerGlitch, nextDelay)
  }

  // Start after initial delay
  setTimeout(triggerGlitch, 2000)
}
