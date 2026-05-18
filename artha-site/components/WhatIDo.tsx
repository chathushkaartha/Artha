"use client"

import { motion } from "framer-motion"
import { Search, PenLine, Workflow } from "lucide-react"

const ITEMS = [
  {
    icon: Search,
    title: "diagnose the gap",
    body: "Find the exact belief blocking your conversions. Not what you think it is — what it actually is.",
  },
  {
    icon: PenLine,
    title: "rebuild the message",
    body: "Every word rewritten to close that gap. Hooks, scripts, copy, content angles, sales structure.",
  },
  {
    icon: Workflow,
    title: "install the system",
    body: "WhatsApp sequences, sales call frameworks, and content angles ready for your team to deploy.",
  },
]

export default function WhatIDo() {
  return (
    <section className="relative min-h-screen w-full bg-paper py-28 md:py-36">
      <div className="container-x">
        {/* Section header */}
        <div className="mb-20 flex items-end justify-between md:mb-28">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mb-5 flex items-center gap-3 text-ink-muted">
              <span className="block h-px w-8 bg-amber" />
              <span className="eyebrow">What I do</span>
            </div>
            <h2 className="h-display max-w-[18ch] text-big font-light text-ink">
              Three things. <br />
              <span className="italic">In this order.</span>
            </h2>
          </motion.div>
        </div>

        {/* Three columns */}
        <div className="grid gap-12 md:grid-cols-3 md:gap-10 lg:gap-16">
          {ITEMS.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{
                  duration: 1,
                  delay: i * 0.15,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative border-t border-rule pt-8"
              >
                {/* Number */}
                <div className="mb-10 flex items-center justify-between text-ink/50">
                  <Icon strokeWidth={1} size={28} className="text-ink" />
                  <span className="font-sans text-[11px] uppercase tracking-widest">
                    0{i + 1}
                  </span>
                </div>

                <h3 className="h-display mb-5 text-3xl font-light text-ink md:text-4xl">
                  {item.title}
                </h3>
                <p className="max-w-[40ch] font-sans text-[15px] leading-relaxed text-ink-muted">
                  {item.body}
                </p>

                {/* Amber underline reveal on hover */}
                <div className="mt-8 h-px w-12 origin-left bg-amber transition-transform duration-700 ease-smooth group-hover:scale-x-[3]" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
