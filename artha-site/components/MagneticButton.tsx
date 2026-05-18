"use client"

import { useRef, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"
import clsx from "clsx"

type Props = {
  href: string
  children: React.ReactNode
  variant?: "primary" | "ghost" | "dark"
  className?: string
  external?: boolean
}

export default function MagneticButton({
  href,
  children,
  variant = "primary",
  className,
  external = true,
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const xs = useSpring(x, { stiffness: 200, damping: 18, mass: 0.5 })
  const ys = useSpring(y, { stiffness: 200, damping: 18, mass: 0.5 })
  const [hover, setHover] = useState(false)

  const handleMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!ref.current) return
    const r = ref.current.getBoundingClientRect()
    const cx = r.left + r.width / 2
    const cy = r.top + r.height / 2
    const dx = (e.clientX - cx) * 0.25
    const dy = (e.clientY - cy) * 0.35
    x.set(dx)
    y.set(dy)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
    setHover(false)
  }

  const styles = {
    primary:
      "bg-amber text-paper hover:bg-amber-soft",
    ghost:
      "border border-ink/15 text-ink hover:border-ink/40",
    dark:
      "bg-ink text-paper hover:bg-ink/90",
  } as const

  return (
    <motion.a
      ref={ref}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onMouseMove={handleMove}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={handleLeave}
      style={{ x: xs, y: ys }}
      className={clsx(
        "group relative inline-flex items-center gap-3 rounded-full px-8 py-4 text-sm font-medium tracking-wider transition-colors duration-300",
        styles[variant],
        className
      )}
    >
      <motion.span
        animate={{ x: hover ? -4 : 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
        className="relative z-10"
      >
        {children}
      </motion.span>
      <motion.span
        aria-hidden="true"
        animate={{ x: hover ? 0 : -4, opacity: hover ? 1 : 0.7 }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
        className="relative z-10"
      >
        →
      </motion.span>
    </motion.a>
  )
}
