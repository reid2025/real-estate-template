import type React from "react"
import type { Metadata } from "next"
import { Lato, Karla } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const lato = Lato({
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
  variable: "--font-lato",
})

const karla = Karla({
  subsets: ["latin"],
  variable: "--font-karla",
})

export const metadata: Metadata = {
  title: "Trusted Real Estate Agent in the Philippines | Buy, Sell & Invest",
  description:
    "Licensed PRC-accredited real estate professional helping Filipinos, OFWs, and investors buy, sell, and invest in property with confidence. Condos, house & lot, and investment properties nationwide.",
  generator: "v0.app",
  icons: {
    icon: "/mt-real-estate-group.png",
    apple: "/mt-real-estate-group.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${lato.variable} ${karla.variable} font-sans antialiased`} suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
