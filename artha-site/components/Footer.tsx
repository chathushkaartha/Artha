"use client"

import { Instagram, Linkedin, Mail } from "lucide-react"
import { SITE } from "@/lib/constants"

export default function Footer() {
  return (
    <footer className="border-t border-paper/10 bg-ink py-12 text-paper">
      <div className="container-x flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
        {/* Wordmark + tagline */}
        <div>
          <div className="h-display text-xl tracking-[0.28em] text-amber-soft">
            ARTHA
          </div>
          <div className="h-display mt-1 text-sm italic text-paper/55">
            {SITE.tagline}
          </div>
        </div>

        {/* Contact + socials */}
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:gap-10">
          <a
            href={`mailto:${SITE.email}`}
            className="group inline-flex items-center gap-2 font-sans text-sm text-paper/75 transition-colors hover:text-paper"
          >
            <Mail strokeWidth={1} size={16} />
            {SITE.email}
          </a>

          <div className="flex items-center gap-5 text-paper/65">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="transition-colors hover:text-paper"
            >
              <Instagram strokeWidth={1} size={18} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="transition-colors hover:text-paper"
            >
              <Linkedin strokeWidth={1} size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className="container-x mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-paper/10 pt-6 font-sans text-[11px] uppercase tracking-widest text-paper/40">
        <span>© {new Date().getFullYear()} Artha — Strategy & Messaging</span>
        <span>Colombo · Sri Lanka</span>
      </div>
    </footer>
  )
}
