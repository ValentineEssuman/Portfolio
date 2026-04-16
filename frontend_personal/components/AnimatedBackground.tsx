"use client"

import { useEffect, useRef } from "react"

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    let particles: Particle[] = []

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }

    class Particle {
      x: number
      y: number
      vx: number
      vy: number
      radius: number
      opacity: number
      fadeDir: number
      w: number
      h: number

      constructor(w: number, h: number) {
        this.w = w
        this.h = h
        this.x = Math.random() * w
        this.y = Math.random() * h
        this.vx = (Math.random() - 0.5) * 0.3
        this.vy = (Math.random() - 0.5) * 0.3
        this.radius = Math.random() * 1.5 + 0.5
        this.opacity = Math.random() * 0.3 + 0.05
        this.fadeDir = Math.random() > 0.5 ? 1 : -1
      }

      update() {
        this.x += this.vx
        this.y += this.vy

        // gentle fade pulsing
        this.opacity += this.fadeDir * 0.001
        if (this.opacity >= 0.35) this.fadeDir = -1
        if (this.opacity <= 0.05) this.fadeDir = 1

        // wrap around edges
        if (this.x < 0) this.x = this.w
        if (this.x > this.w) this.x = 0
        if (this.y < 0) this.y = this.h
        if (this.y > this.h) this.y = 0
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
        ctx.fillStyle = `hsla(172, 66%, 50%, ${this.opacity})`
        ctx.fill()
      }
    }

    const init = () => {
      resize()
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      const count = Math.min(Math.floor((w * h) / 8000), 120)
      particles = Array.from({ length: count }, () => new Particle(w, h))
    }

    const drawConnections = (ctx: CanvasRenderingContext2D) => {
      const maxDist = 120
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.08
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `hsla(172, 66%, 50%, ${alpha})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }
    }

    const animate = () => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      ctx.clearRect(0, 0, w, h)

      particles.forEach((p) => {
        p.update()
        p.draw(ctx)
      })
      drawConnections(ctx)

      animationFrameId = requestAnimationFrame(animate)
    }

    init()
    animate()

    window.addEventListener("resize", init)
    return () => {
      window.removeEventListener("resize", init)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  )
}
