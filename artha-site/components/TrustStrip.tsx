"use client"

import { motion } from "framer-motion"

const CLIENTS = [
  "Nadini",
  "Hemsons International",
  "Evian Institute",
  "DM Interiors",
  "AN Realtors",
  "Hemsons",
  "Nadini",
  "Evian Institute",
]

export default function TrustStrip() {
  return (
    <section className="border-y border-rule bg-paper py-10 md:py-12">
      <div className="overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1.2 }}
          className="flex w-max animate-marquee gap-16 md:gap-24"
        >
          {[...CLIENTS, ...CLIENTS].map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="h-display whitespace-nowrap text-lg font-light italic text-ink/40 md:text-2xl"
            >
              {name}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
