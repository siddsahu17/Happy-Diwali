import { useEffect, useRef } from 'react'

const Fireworks = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animationId

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Firework particle class
    class Particle {
      constructor(x, y, color) {
        this.x = x
        this.y = y
        this.vx = (Math.random() - 0.5) * 8
        this.vy = (Math.random() - 0.5) * 8
        this.color = color
        this.life = 1
        this.decay = Math.random() * 0.02 + 0.01
        this.size = Math.random() * 3 + 1
      }

      update() {
        this.x += this.vx
        this.y += this.vy
        this.vy += 0.1 // gravity
        this.life -= this.decay
        this.vx *= 0.99 // air resistance
        this.vy *= 0.99
      }

      draw() {
        ctx.save()
        ctx.globalAlpha = this.life
        ctx.fillStyle = this.color
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }
    }

    // Firework class
    class Firework {
      constructor() {
        this.x = Math.random() * canvas.width
        this.y = canvas.height
        this.targetY = Math.random() * canvas.height * 0.5
        this.vy = -Math.random() * 8 - 5
        this.exploded = false
        this.particles = []
        this.color = this.getRandomColor()
      }

      getRandomColor() {
        const colors = [
          '#fbbf24', '#f59e0b', '#f97316', '#ea580c',
          '#dc2626', '#ef4444', '#f87171', '#fbbf24'
        ]
        return colors[Math.floor(Math.random() * colors.length)]
      }

      update() {
        if (!this.exploded) {
          this.y += this.vy
          this.vy += 0.2

          if (this.y <= this.targetY) {
            this.explode()
          }
        } else {
          this.particles.forEach((particle, index) => {
            particle.update()
            if (particle.life <= 0) {
              this.particles.splice(index, 1)
            }
          })
        }
      }

      explode() {
        this.exploded = true
        const particleCount = 30
        for (let i = 0; i < particleCount; i++) {
          this.particles.push(new Particle(this.x, this.y, this.color))
        }
      }

      draw() {
        if (!this.exploded) {
          ctx.save()
          ctx.fillStyle = this.color
          ctx.beginPath()
          ctx.arc(this.x, this.y, 3, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
        } else {
          this.particles.forEach(particle => particle.draw())
        }
      }
    }

    const fireworks = []
    let lastFirework = 0

    const animate = () => {
      ctx.fillStyle = 'rgba(15, 15, 35, 0.1)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Create new fireworks
      const now = Date.now()
      if (now - lastFirework > 2000 + Math.random() * 3000) {
        fireworks.push(new Firework())
        lastFirework = now
      }

      // Update and draw fireworks
      fireworks.forEach((firework, index) => {
        firework.update()
        firework.draw()

        // Remove exploded fireworks with no particles
        if (firework.exploded && firework.particles.length === 0) {
          fireworks.splice(index, 1)
        }
      })

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: 'transparent' }}
    />
  )
}

export default Fireworks
