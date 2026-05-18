import type { Metadata } from "next"
import { Cormorant_Garamond, Inter } from "next/font/google"
import { SITE } from "@/lib/constants"
import SmoothScroll from "@/components/SmoothScroll"
import GrainOverlay from "@/components/GrainOverlay"
import CursorDot from "@/components/CursorDot"
import "./globals.css"

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
})

const sans = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Strategy & Messaging Consultancy`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "strategy consultant",
    "messaging consultant",
    "Sri Lanka",
    "conversion strategy",
    "marketing diagnosis",
    "high ticket consulting",
  ],
  authors: [{ name: "Chathushka" }],
  openGraph: {
    type: "website",
    title: `${SITE.name} — Strategy & Messaging`,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Strategy & Messaging`,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <SmoothScroll>
          {children}
        </SmoothScroll>
        <GrainOverlay />
        <CursorDot />
      </body>
    </html>
  )
}
