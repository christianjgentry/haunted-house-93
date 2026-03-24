export function initAudio() {
  const toggle = document.getElementById('audio-toggle')
  if (!toggle) return

  const iconOff = toggle.querySelector('.audio-toggle__icon--off')
  const iconOn = toggle.querySelector('.audio-toggle__icon--on')

  let audioCtx = null
  let isPlaying = false

  toggle.addEventListener('click', () => {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)()
      startAmbient(audioCtx)
    }

    if (isPlaying) {
      audioCtx.suspend()
      isPlaying = false
      iconOff.style.display = ''
      iconOn.style.display = 'none'
    } else {
      audioCtx.resume()
      isPlaying = true
      iconOff.style.display = 'none'
      iconOn.style.display = ''
    }
  })
}

function startAmbient(ctx) {
  // Generate eerie ambient drone using Web Audio API
  // Low drone
  const drone = ctx.createOscillator()
  drone.type = 'sawtooth'
  drone.frequency.setValueAtTime(55, ctx.currentTime) // Low A

  const droneGain = ctx.createGain()
  droneGain.gain.setValueAtTime(0.03, ctx.currentTime)

  const droneFilter = ctx.createBiquadFilter()
  droneFilter.type = 'lowpass'
  droneFilter.frequency.setValueAtTime(200, ctx.currentTime)

  drone.connect(droneFilter)
  droneFilter.connect(droneGain)
  droneGain.connect(ctx.destination)
  drone.start()

  // Eerie high tone
  const high = ctx.createOscillator()
  high.type = 'sine'
  high.frequency.setValueAtTime(880, ctx.currentTime)

  const highGain = ctx.createGain()
  highGain.gain.setValueAtTime(0.008, ctx.currentTime)

  // Slow tremolo on high tone
  const tremolo = ctx.createOscillator()
  tremolo.frequency.setValueAtTime(0.3, ctx.currentTime)
  const tremoloGain = ctx.createGain()
  tremoloGain.gain.setValueAtTime(0.005, ctx.currentTime)
  tremolo.connect(tremoloGain)
  tremoloGain.connect(highGain.gain)
  tremolo.start()

  high.connect(highGain)
  highGain.connect(ctx.destination)
  high.start()

  // Wind noise using filtered white noise
  const bufferSize = ctx.sampleRate * 2
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
  const output = noiseBuffer.getChannelData(0)
  for (let i = 0; i < bufferSize; i++) {
    output[i] = Math.random() * 2 - 1
  }

  const noise = ctx.createBufferSource()
  noise.buffer = noiseBuffer
  noise.loop = true

  const noiseFilter = ctx.createBiquadFilter()
  noiseFilter.type = 'bandpass'
  noiseFilter.frequency.setValueAtTime(400, ctx.currentTime)
  noiseFilter.Q.setValueAtTime(0.5, ctx.currentTime)

  const noiseGain = ctx.createGain()
  noiseGain.gain.setValueAtTime(0.015, ctx.currentTime)

  noise.connect(noiseFilter)
  noiseFilter.connect(noiseGain)
  noiseGain.connect(ctx.destination)
  noise.start()

  // Slowly modulate the wind
  const windLFO = ctx.createOscillator()
  windLFO.frequency.setValueAtTime(0.1, ctx.currentTime)
  const windLFOGain = ctx.createGain()
  windLFOGain.gain.setValueAtTime(200, ctx.currentTime)
  windLFO.connect(windLFOGain)
  windLFOGain.connect(noiseFilter.frequency)
  windLFO.start()
}
