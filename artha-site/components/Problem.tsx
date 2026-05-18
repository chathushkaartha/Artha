"use client"

import { motion } from "framer-motion"
import { CircleDot } from "lucide-react"

export default function Problem() {
  return (
    <section className="relative flex min-h-screen w-full items-center justify-center bg-paper py-32">
      <div className="container-x flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 text-ink/40"
        >
          <CircleDot strokeWidth={1} size={36} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 1.1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="h-display max-w-[20ch] text-huge font-light text-ink"
        >
          You don't have a marketing problem.
          <br />
          <span className="italic text-amber">You have a clarity problem.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 h-px w-24 origin-center bg-ink/30"
        />
      </div>
    </section>
  )
}
