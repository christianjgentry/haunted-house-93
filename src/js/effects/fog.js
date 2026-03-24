export function initFog() {
  const layers = [
    { className: 'fog-layer fog-layer--1' },
    { className: 'fog-layer fog-layer--2' },
    { className: 'fog-layer fog-layer--3' },
  ]

  layers.forEach(({ className }) => {
    const div = document.createElement('div')
    div.className = className
    div.setAttribute('aria-hidden', 'true')
    document.body.appendChild(div)
  })
}
