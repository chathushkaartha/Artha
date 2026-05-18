"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

export default function CursorDot() {
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const xs = useSpring(x, { stiffness: 320, damping: 32, mass: 0.4 })
  const ys = useSpring(y, { stiffness: 320, damping: 32, mass: 0.4 })
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine =
      window.matchMedia?.("(hover: hover) and (pointer: fine)").matches ?? false
    if (!fine) return
    setEnabled(true)
    document.body.classList.add("has-cursor")

    const move = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null
      if (!t) return
      const isLink = t.closest("a, button, [data-cursor-hover]")
      setHovering(!!isLink)
    }

    window.addEventListener("mousemove", move, { passive: true })
    window.addEventListener("mouseover", over, { passive: true })
    return () => {
      window.removeEventListener("mousemove", move)
      window.removeEventListener("mouseover", over)
      document.body.classList.remove("has-cursor")
    }
  }, [x, y])

  if (!enabled) return null

  return (
    <>
      {/* outer blurred glow */}
      <motion.div
        ref={ref}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[70] h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          x: xs,
          y: ys,
          background:
            "radial-gradient(circle, rgba(216,84,39,0.32) 0%, rgba(216,84,39,0) 70%)",
          filter: "blur(14px)",
          transform: hovering ? "scale(1.6)" : "scale(1)",
          transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1)",
        }}
      />
      {/* inner precise dot */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[71] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink"
        style={{ x: xs, y: ys }}
      />
    </>
  )
}
