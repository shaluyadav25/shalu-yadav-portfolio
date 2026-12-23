import { useRef, useState } from 'react'
import { cn } from '@/lib/utils'

/**
 * 21st.dev-inspired cursor-tracking SpotlightCard.
 * Uses GPU-friendly radial gradient overlay without layout shift.
 */
export function SpotlightCard({
  children,
  className,
  spotlightColor = 'rgba(139, 92, 246, 0.14)',
  ...props
}) {
  const cardRef = useRef(null)
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false })

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    })
  }

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }))
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-300 hover:border-accent/35',
        className
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(460px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}
