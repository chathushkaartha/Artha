"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
import { ArrowDown } from "lucide-react"
import MagneticButton from "./MagneticButton"
import { WHATSAPP_HREF } from "@/lib/constants"

/**
 * Unsplash query suggestion: "moody boardroom evening light",
 * "dark editorial office window", "warm cinematic interior".
 * Swap the `src` below with your hosted hero asset (image or muted video poster).
 */
const HERO_IMAGE =
  "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2400&q=85"

const headline = ["every", "month", "your", "leads", "go", "quiet."]

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section
      ref={ref}
      className="relative h-screen min-h-[680px] w-full overflow-hidden"
    >
      {/* Parallax background image */}
      <motion.div style={{ y, scale }} className="absolute inset-0 z-0">
        <Image
          src={HERO_IMAGE}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Cinematic darkening gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/40 to-ink/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/40 via-transparent to-transparent" />
      </motion.div>

      {/* Top nav bar */}
      <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-7 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="h-display text-[22px] tracking-[0.28em] text-paper"
        >
          ARTHA
        </motion.div>
        <motion.a
          href={WHATSAPP_HREF}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="hidden text-[11px] uppercase tracking-widest text-paper/80 hover:text-paper md:inline-block"
        >
          start a conversation
        </motion.a>
      </div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="container-x relative z-10 flex h-full flex-col justify-end pb-16 md:pb-24 lg:pb-28"
      >
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex items-center gap-4 text-paper/60"
        >
          <span className="block h-px w-10 bg-amber" />
          <span className="text-[11px] uppercase tracking-widest">
            Strategy & messaging · Sri Lanka
          </span>
        </motion.div>

        {/* Headline */}
        <h1 className="h-display text-mega font-light text-paper">
          <span className="block">
            {headline.slice(0, 3).map((w, i) => (
              <motion.span
                key={w + i}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1.1,
                  delay: 0.55 + i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mr-[0.22em] inline-block"
              >
                {w}
              </motion.span>
            ))}
          </span>
          <span className="block italic text-amber-soft">
            {headline.slice(3).map((w, i) => (
              <motion.span
                key={w + i}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1.1,
                  delay: 0.8 + i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mr-[0.22em] inline-block"
              >
                {w}
              </motion.span>
            ))}
          </span>
        </h1>

        {/* Subhead */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-[640px] font-sans text-base font-light text-paper/80 md:text-lg"
        >
          I find the exact belief blocking your conversions, then rebuild the
          message to close it. Results in 90 days. Guaranteed.
        </motion.p>

        {/* CTA + meta */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 flex flex-wrap items-center gap-8"
        >
          <MagneticButton href={WHATSAPP_HREF} variant="primary">
            Start on WhatsApp
          </MagneticButton>
          <span className="text-[11px] uppercase tracking-widest text-paper/55">
            3 clients per month
          </span>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.8 }}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-paper/50"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown strokeWidth={1} size={20} />
        </motion.div>
      </motion.div>
    </section>
  )
}
