import { useEffect, useRef } from 'react'

export default function StarField() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animationId
    let stars = []
    let constellations = []
    let shootingStars = []
    let time = 0

    const init = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      stars = []
      constellations = []

      const count = 150
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 1.5 + 0.3,
          baseAlpha: Math.random() * 0.6 + 0.2,
          speed: Math.random() * 0.02 + 0.005,
          offset: Math.random() * Math.PI * 2,
          purple: Math.random() > 0.7,
        })
      }

      // Pre-calculate a few constellation lines
      for (let i = 0; i < stars.length; i++) {
        for (let j = i + 1; j < stars.length; j++) {
          const dx = stars[i].x - stars[j].x
          const dy = stars[i].y - stars[j].y
          if (dx * dx + dy * dy < 12000 && Math.random() > 0.92) {
            constellations.push([i, j])
          }
        }
      }
    }

    init()

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      time++

      // Constellation lines (no shadow)
      ctx.lineWidth = 0.4
      for (const [a, b] of constellations) {
        const alpha = 0.06 * ((Math.sin(time * 0.01 + a) + 1) / 2)
        ctx.strokeStyle = `rgba(168,85,247,${alpha})`
        ctx.beginPath()
        ctx.moveTo(stars[a].x, stars[a].y)
        ctx.lineTo(stars[b].x, stars[b].y)
        ctx.stroke()
      }

      // Stars (no shadow/blur)
      for (const s of stars) {
        const alpha = s.baseAlpha * (0.4 + 0.6 * ((Math.sin(time * s.speed + s.offset) + 1) / 2))
        ctx.fillStyle = s.purple
          ? `rgba(168,85,247,${alpha})`
          : `rgba(255,255,255,${alpha})`
        ctx.fillRect(s.x - s.size / 2, s.y - s.size / 2, s.size, s.size)
      }

      // Shooting stars (multiple)
      if (shootingStars.length < 4 && Math.random() < 0.025) {
        shootingStars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height * 0.5,
          speed: 4 + Math.random() * 4,
          angle: Math.PI / 4 + (Math.random() - 0.5) * 0.5,
          length: 50 + Math.random() * 60,
          life: 0,
          maxLife: 35 + Math.random() * 25,
        })
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const ss = shootingStars[i]
        ss.life++
        ss.x += Math.cos(ss.angle) * ss.speed
        ss.y += Math.sin(ss.angle) * ss.speed

        const fadeIn = Math.min(ss.life / 6, 1)
        const fadeOut = Math.max(1 - ss.life / ss.maxLife, 0)
        const fade = fadeIn * fadeOut

        if (ss.life >= ss.maxLife) {
          shootingStars.splice(i, 1)
          continue
        }

        const tx = ss.x - Math.cos(ss.angle) * ss.length
        const ty = ss.y - Math.sin(ss.angle) * ss.length
        const g = ctx.createLinearGradient(tx, ty, ss.x, ss.y)
        g.addColorStop(0, `rgba(168,85,247,0)`)
        g.addColorStop(0.6, `rgba(192,132,252,${fade * 0.4})`)
        g.addColorStop(1, `rgba(255,255,255,${fade})`)
        ctx.strokeStyle = g
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.moveTo(tx, ty)
        ctx.lineTo(ss.x, ss.y)
        ctx.stroke()
      }

      animationId = requestAnimationFrame(draw)
    }

    draw()
    window.addEventListener('resize', init)
    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', init)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  )
}
