import Hero from "@/components/Hero"
import TrustStrip from "@/components/TrustStrip"
import Problem from "@/components/Problem"
import WhatIDo from "@/components/WhatIDo"
import Results from "@/components/Results"
import Method from "@/components/Method"
import About from "@/components/About"
import FinalCTA from "@/components/FinalCTA"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <TrustStrip />
      <Problem />
      <WhatIDo />
      <Results />
      <Method />
      <About />
      <FinalCTA />
      <Footer />
    </main>
  )
}
