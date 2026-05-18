"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"

/**
 * Unsplash query: "portrait moody natural light south asian man",
 * "editorial founder portrait warm tone".
 * Swap with a real studio portrait of Chathushka.
 */
const PORTRAIT =
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1400&q=85"

export default function About() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"])

  return (
    <section
      ref={ref}
      className="relative min-h-screen w-full bg-paper py-28 md:py-36"
    >
      <div className="container-x">
        <div className="grid items-center gap-12 md:grid-cols-12 md:gap-16 lg:gap-24">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative md:col-span-5"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink/5">
              <motion.div style={{ y }} className="absolute -inset-y-[6%] inset-x-0">
                <Image
                  src={PORTRAIT}
                  alt="Chathushka — Founder of Artha"
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent" />
            </div>

            {/* Frame label */}
            <div className="mt-4 flex items-center justify-between font-sans text-[10px] uppercase tracking-widest text-ink-muted">
              <span>Chathushka — founder</span>
              <span>Colombo, Sri Lanka</span>
            </div>
          </motion.div>

          {/* Content */}
          <div className="md:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 flex items-center gap-3 text-ink-muted"
            >
              <span className="block h-px w-8 bg-amber" />
              <span className="eyebrow">About</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="h-display mb-10 text-big font-light text-ink"
            >
              The strategist <br />
              <span className="italic">behind the method.</span>
            </motion.h2>

            <div className="space-y-5 font-sans text-[16px] leading-relaxed text-ink/85">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                I'm Chathushka. I started Artha because I kept watching good
                businesses lose clients they had already earned.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                Agencies fix the surface. I diagnose the root — the one belief
                your market hasn't formed yet.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                When that gap closes, everything else stops being marketing
                and starts being math.
              </motion.p>
            </div>

            {/* Pull quote */}
            <motion.blockquote
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 1, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mt-12 border-l-2 border-amber pl-6 md:mt-16"
            >
              <p className="h-display text-2xl font-light italic leading-tight text-ink md:text-3xl">
                "Different industries. Same root. Same method."
              </p>
            </motion.blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}
