export function initLightning() {
  const flash = document.getElementById('lightning-flash')
  if (!flash) return

  function doFlash() {
    // Double flash pattern (like real lightning)
    flash.style.opacity = '0.15'
    setTimeout(() => { flash.style.opacity = '0' }, 80)
    setTimeout(() => { flash.style.opacity = '0.08' }, 180)
    setTimeout(() => { flash.style.opacity = '0' }, 260)

    // Schedule next flash (15-45 seconds)
    const nextDelay = 15000 + Math.random() * 30000
    setTimeout(doFlash, nextDelay)
  }

  // First flash after 8-20 seconds
  setTimeout(doFlash, 8000 + Math.random() * 12000)
}
