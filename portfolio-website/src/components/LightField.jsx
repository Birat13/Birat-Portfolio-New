import { useEffect, useRef } from 'react'

export default function LightField() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animationId
    let particles = []
    let time = 0

    const init = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      particles = []

      const count = 60
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 4 + 1,
          speedX: (Math.random() - 0.5) * 0.3,
          speedY: -Math.random() * 0.4 - 0.1,
          opacity: Math.random() * 0.25 + 0.05,
          pulseSpeed: Math.random() * 0.015 + 0.005,
          pulseOffset: Math.random() * Math.PI * 2,
          // Color variation
          type: Math.random() > 0.5 ? 'purple' : 'lavender',
        })
      }
    }

    init()

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      time++

      for (const p of particles) {
        p.x += p.speedX
        p.y += p.speedY

        // Wrap around
        if (p.y < -10) p.y = canvas.height + 10
        if (p.x < -10) p.x = canvas.width + 10
        if (p.x > canvas.width + 10) p.x = -10

        const pulse = (Math.sin(time * p.pulseSpeed + p.pulseOffset) + 1) / 2
        const alpha = p.opacity * (0.5 + pulse * 0.5)

        // Soft glow circle
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3)
        if (p.type === 'purple') {
          gradient.addColorStop(0, `rgba(124, 58, 237, ${alpha})`)
          gradient.addColorStop(0.5, `rgba(124, 58, 237, ${alpha * 0.3})`)
          gradient.addColorStop(1, `rgba(124, 58, 237, 0)`)
        } else {
          gradient.addColorStop(0, `rgba(167, 139, 250, ${alpha})`)
          gradient.addColorStop(0.5, `rgba(167, 139, 250, ${alpha * 0.3})`)
          gradient.addColorStop(1, `rgba(167, 139, 250, 0)`)
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()

        // Core dot
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2)
        ctx.fillStyle = p.type === 'purple'
          ? `rgba(124, 58, 237, ${alpha * 1.5})`
          : `rgba(167, 139, 250, ${alpha * 1.5})`
        ctx.fill()
      }

      // Draw faint connections between nearby particles
      ctx.lineWidth = 0.3
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = dx * dx + dy * dy
          if (dist < 15000) {
            const alpha = 0.04 * (1 - dist / 15000)
            ctx.strokeStyle = `rgba(124, 58, 237, ${alpha})`
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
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
