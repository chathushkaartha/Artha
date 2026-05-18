"use client"

import { motion } from "framer-motion"
import MagneticButton from "./MagneticButton"
import { WHATSAPP_HREF, PHONE_DISPLAY } from "@/lib/constants"

export default function FinalCTA() {
  return (
    <section
      id="apply"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-ink py-28 text-paper md:py-36"
    >
      {/* Ambient amber field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 30% 50%, rgba(216,84,39,0.18) 0%, rgba(216,84,39,0) 55%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 75% 80%, rgba(216,84,39,0.10) 0%, rgba(216,84,39,0) 55%)",
        }}
      />

      <div className="container-x relative w-full">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 flex items-center gap-3 text-paper/70"
        >
          <span className="block h-px w-8 bg-amber" />
          <span className="eyebrow text-paper/70">What happens next</span>
        </motion.div>

        {/* Massive headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1.1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="h-display max-w-[20ch] text-mega font-light leading-[0.95]"
        >
          Let's find your <br />
          <span className="italic text-amber-soft">belief gap.</span>
        </motion.h2>

        {/* Subline */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 max-w-[52ch] font-sans text-base font-light text-paper/75 md:text-lg"
        >
          The first conversation is not a sales call. It's a diagnostic. You
          tell me what's happening. I tell you honestly what I see.
        </motion.p>

        {/* CTA cluster */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 flex flex-col items-start gap-8 md:flex-row md:items-center md:gap-12"
        >
          <MagneticButton href={WHATSAPP_HREF} variant="primary">
            Start on WhatsApp
          </MagneticButton>

          <div className="flex flex-col gap-1 font-sans text-sm text-paper/65">
            <span className="text-[10px] uppercase tracking-widest text-paper/45">
              Direct line
            </span>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="h-display text-xl text-paper transition-colors hover:text-amber-soft md:text-2xl"
            >
              {PHONE_DISPLAY}
            </a>
          </div>
        </motion.div>

        {/* Footer line */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-24 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-paper/15 pt-8 font-sans text-[11px] uppercase tracking-widest text-paper/50 md:mt-32"
        >
          <span>3 clients per month</span>
          <span className="hidden h-px w-6 bg-paper/20 md:block" />
          <span>30 days to full system</span>
          <span className="hidden h-px w-6 bg-paper/20 md:block" />
          <span className="text-amber">90 day guarantee</span>
        </motion.div>
      </div>
    </section>
  )
}
