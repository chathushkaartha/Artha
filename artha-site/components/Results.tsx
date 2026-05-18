"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
import CountUp from "./CountUp"

/**
 * Unsplash query suggestions:
 *  - Nadini (child speech therapy): "child learning sunlit warm", "mother child hands"
 *  - Hemsons (75yr manufacturing): "warm industrial workshop golden light", "heritage factory"
 *  - Evian (education institute): "classroom warm light students", "lecture hall reading"
 * Swap the `image` URLs below with your own art-directed shots.
 */
const CASES = [
  {
    image:
      "https://images.unsplash.com/photo-1542596594-649edbc13630?auto=format&fit=crop&w=1600&q=85",
    industry: "Child speech therapy",
    name: "Nadini",
    stat: 6,
    statSuffix: "",
    statLabel: "clients closed in 30 days",
    outcome: "From hundreds of inquiries and near-zero conversions to a clinic now growing internationally.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1565434780414-acea3ad77a83?auto=format&fit=crop&w=1600&q=85",
    industry: "Manufacturing · 75 years",
    name: "Hemsons International",
    stat: 20,
    statSuffix: "%",
    statLabel: "revenue growth, single cycle",
    outcome: "A 75-year-old company outgrowing competitors half its age after a full message rebuild.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=85",
    industry: "Professional education",
    name: "Evian Institute",
    stat: 100,
    statSuffix: "%",
    statLabel: "shift to predictable enrollment",
    outcome: "From ghosting and ad spend with nothing to show, to a pipeline that converts on schedule.",
  },
]

function CaseCard({ data, index }: { data: typeof CASES[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"])

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{
        duration: 1.1,
        delay: index * 0.12,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative flex flex-col"
    >
      {/* Image with parallax */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink/5">
        <motion.div style={{ y: imgY }} className="absolute -inset-y-[8%] inset-x-0">
          <Image
            src={data.image}
            alt={data.name}
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover transition-transform duration-[1400ms] ease-smooth group-hover:scale-[1.04]"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 text-paper md:p-7">
          <div className="mb-2 flex items-center gap-2 text-[10px] uppercase tracking-widest text-paper/75">
            <span className="block h-px w-6 bg-amber" />
            {data.industry}
          </div>
          <div className="h-display text-2xl font-light italic">{data.name}</div>
        </div>
      </div>

      {/* Stat block */}
      <div className="border-t border-rule pt-6 md:pt-8">
        <div className="h-display flex items-baseline gap-1 text-[clamp(3.2rem,5vw,4.6rem)] font-light leading-none text-ink">
          <CountUp to={data.stat} />
          <span className="text-amber">{data.statSuffix}</span>
        </div>
        <div className="mt-3 font-sans text-[11px] uppercase tracking-widest text-ink-muted">
          {data.statLabel}
        </div>
        <p className="mt-5 max-w-[40ch] font-sans text-[15px] leading-relaxed text-ink/85">
          {data.outcome}
        </p>
      </div>
    </motion.article>
  )
}

export default function Results() {
  return (
    <section className="relative min-h-screen w-full bg-paper py-28 md:py-36">
      <div className="container-x">
        <div className="mb-20 flex flex-col items-start justify-between gap-6 md:mb-28 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mb-5 flex items-center gap-3 text-ink-muted">
              <span className="block h-px w-8 bg-amber" />
              <span className="eyebrow">Results</span>
            </div>
            <h2 className="h-display max-w-[22ch] text-big font-light text-ink">
              Different industries. <span className="italic text-amber">Same root.</span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1, delay: 0.2 }}
            className="max-w-[36ch] font-sans text-sm leading-relaxed text-ink-muted"
          >
            Three businesses. Three belief gaps. One method, applied with precision.
          </motion.p>
        </div>

        <div className="grid gap-12 md:grid-cols-3 md:gap-8 lg:gap-12">
          {CASES.map((c, i) => (
            <CaseCard key={c.name} data={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
