import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function initScrollAnimations() {
  // === HERO SCROLL INDICATOR FADE ===
  gsap.to('.hero__scroll-indicator', {
    opacity: 0,
    y: 20,
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: '30% top',
      scrub: true,
    },
  })

  // === VHS REC FADE ON SCROLL ===
  gsap.to('.vhs-rec', {
    opacity: 0,
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: '50% top',
      scrub: true,
    },
  })

  // === HAUNTING TEXT REVEALS ===
  const hauntingTexts = document.querySelectorAll('.haunting__text')
  hauntingTexts.forEach((text, i) => {
    ScrollTrigger.create({
      trigger: text,
      start: 'top 85%',
      onEnter: () => {
        setTimeout(() => text.classList.add('revealed'), i * 150)
      },
      once: true,
    })
  })

  // === SKULL DIVIDERS ===
  gsap.utils.toArray('.skull-divider').forEach(divider => {
    gsap.from(divider, {
      opacity: 0,
      scale: 0.5,
      rotation: 180,
      duration: 0.8,
      ease: 'back.out(1.7)',
      scrollTrigger: {
        trigger: divider,
        start: 'top 85%',
        once: true,
      },
    })
  })

  // === SECTION HEADINGS ===
  gsap.utils.toArray('.section-heading').forEach(heading => {
    gsap.from(heading, {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: heading,
        start: 'top 85%',
        once: true,
      },
    })
  })

  gsap.utils.toArray('.section-subheading').forEach(sub => {
    gsap.from(sub, {
      opacity: 0,
      y: 20,
      duration: 0.6,
      delay: 0.2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: sub,
        start: 'top 85%',
        once: true,
      },
    })
  })

  // === ROOM CARDS ===
  const roomCards = document.querySelectorAll('.room-card')
  roomCards.forEach((card, i) => {
    ScrollTrigger.create({
      trigger: card,
      start: 'top 85%',
      onEnter: () => {
        setTimeout(() => card.classList.add('revealed'), i * 120)
      },
      once: true,
    })
  })

  // Room card tilt effect
  roomCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5

      card.style.transform = `
        perspective(800px)
        rotateY(${x * 8}deg)
        rotateX(${-y * 8}deg)
        translateZ(10px)
      `
    })

    card.addEventListener('mouseleave', () => {
      card.style.transform = ''
    })
  })

  // === GALLERY ITEMS ===
  const galleryItems = document.querySelectorAll('.gallery-item')
  galleryItems.forEach((item, i) => {
    ScrollTrigger.create({
      trigger: item,
      start: 'top 90%',
      onEnter: () => {
        setTimeout(() => item.classList.add('revealed'), i * 80)
      },
      once: true,
    })
  })

  // === TESTIMONIALS ===
  const testimonialCards = document.querySelectorAll('.testimonial-card')
  testimonialCards.forEach((card, i) => {
    ScrollTrigger.create({
      trigger: card,
      start: 'top 85%',
      onEnter: () => {
        setTimeout(() => {
          card.classList.add('revealed')
          // Start typewriter effect after reveal
          setTimeout(() => initTypewriter(card.querySelector('.typewriter-text')), 400)
        }, i * 200)
      },
      once: true,
    })
  })

  // === FINAL DOOR ===
  gsap.from('.final-door__dare', {
    opacity: 0,
    y: 30,
    duration: 1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '#final-door',
      start: 'top 70%',
      once: true,
    },
  })

  gsap.from('.door-container', {
    opacity: 0,
    scale: 0.9,
    duration: 1.2,
    delay: 0.3,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '#final-door',
      start: 'top 70%',
      once: true,
    },
  })

  gsap.from('#open-door', {
    opacity: 0,
    y: 20,
    duration: 0.8,
    delay: 0.6,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '#final-door',
      start: 'top 70%',
      once: true,
    },
  })

  // === BACKGROUND COLOR SHIFTS ===
  ScrollTrigger.create({
    trigger: '#haunting',
    start: 'top 60%',
    end: 'bottom 40%',
    onEnter: () => gsap.to('body', { backgroundColor: '#0d0505', duration: 1 }),
    onLeaveBack: () => gsap.to('body', { backgroundColor: '#0a0a0a', duration: 1 }),
  })

  ScrollTrigger.create({
    trigger: '#rooms',
    start: 'top 60%',
    end: 'bottom 40%',
    onEnter: () => gsap.to('body', { backgroundColor: '#0a0a0a', duration: 1 }),
    onLeaveBack: () => gsap.to('body', { backgroundColor: '#0d0505', duration: 1 }),
  })

  ScrollTrigger.create({
    trigger: '#testimonials',
    start: 'top 60%',
    end: 'bottom 40%',
    onEnter: () => gsap.to('body', { backgroundColor: '#050508', duration: 1 }),
    onLeaveBack: () => gsap.to('body', { backgroundColor: '#0a0a0a', duration: 1 }),
  })

  ScrollTrigger.create({
    trigger: '#final-door',
    start: 'top 60%',
    onEnter: () => gsap.to('body', { backgroundColor: '#050505', duration: 1.5 }),
    onLeaveBack: () => gsap.to('body', { backgroundColor: '#050508', duration: 1 }),
  })
}

// === TYPEWRITER EFFECT ===
function initTypewriter(element) {
  if (!element || element.dataset.typed) return
  element.dataset.typed = 'true'

  const fullText = element.textContent.trim()
  element.textContent = ''
  element.classList.add('typing')

  let charIndex = 0
  const speed = 25

  function typeNext() {
    if (charIndex < fullText.length) {
      element.textContent += fullText[charIndex]
      charIndex++
      setTimeout(typeNext, speed + Math.random() * 20)
    } else {
      element.classList.remove('typing')
    }
  }

  typeNext()
}
