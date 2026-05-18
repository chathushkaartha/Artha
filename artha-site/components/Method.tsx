"use client"

import { motion } from "framer-motion"
import { ScanLine, Compass, PenLine, Wrench, Rocket } from "lucide-react"

const STEPS = [
  { icon: ScanLine, label: "diagnose", line: "One deep session. Find the root, not the symptom." },
  { icon: Compass,  label: "position", line: "Map the exact buyer. Define the exact angle." },
  { icon: PenLine,  label: "write",    line: "Every word, every script, every sequence." },
  { icon: Wrench,   label: "install",  line: "WhatsApp, sales calls, content — ready to deploy." },
  { icon: Rocket,   label: "launch",   line: "Strategic guidance through go-live. We watch it run." },
]

export default function Method() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-ink py-28 text-paper md:py-36">
      {/* Ambient amber glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-[500px] w-[500px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(216,84,39,0.18) 0%, rgba(216,84,39,0) 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(216,84,39,0.12) 0%, rgba(216,84,39,0) 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="container-x relative">
        {/* Header */}
        <div className="mb-24 max-w-3xl md:mb-32">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 flex items-center gap-3 text-paper/70"
          >
            <span className="block h-px w-8 bg-amber" />
            <span className="eyebrow text-paper/70">The method</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="h-display text-huge font-light"
          >
            Five steps. <span className="italic text-amber-soft">Thirty days.</span>
          </motion.h2>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Vertical line that draws in */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-[19px] top-2 hidden h-full w-px origin-top bg-paper/15 md:block"
          />

          <ol className="space-y-12 md:space-y-16">
            {STEPS.map((step, i) => {
              const Icon = step.icon
              return (
                <motion.li
                  key={step.label}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{
                    duration: 0.9,
                    delay: 0.2 + i * 0.12,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="grid grid-cols-[40px_1fr] items-start gap-6 md:grid-cols-[140px_220px_1fr] md:items-center md:gap-12"
                >
                  {/* Index dot + icon */}
                  <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-paper/[0.04] text-paper">
                    <Icon strokeWidth={1} size={20} />
                  </div>

                  {/* Number + label */}
                  <div className="md:contents">
                    <div className="hidden font-sans text-[11px] uppercase tracking-widest text-paper/50 md:block">
                      0{i + 1} / 05
                    </div>
                    <div className="flex items-baseline gap-4 md:gap-6">
                      <h3 className="h-display text-[clamp(1.8rem,3vw,2.6rem)] font-light text-paper">
                        {step.label}
                      </h3>
                      <span className="hidden h-px flex-1 bg-paper/15 md:block" />
                      <p className="hidden max-w-[36ch] font-sans text-sm leading-relaxed text-paper/65 md:block">
                        {step.line}
                      </p>
                    </div>
                    <p className="font-sans text-[13px] leading-relaxed text-paper/65 md:hidden">
                      {step.line}
                    </p>
                  </div>
                </motion.li>
              )
            })}
          </ol>
        </div>

        {/* Closing line */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="h-display mt-24 max-w-3xl text-2xl font-light italic text-paper/70 md:mt-32 md:text-3xl"
        >
          By day thirty, the system is live. By day ninety, the clients are
          closing — <span className="text-amber-soft">or I work free until they do.</span>
        </motion.p>
      </div>
    </section>
  )
}
