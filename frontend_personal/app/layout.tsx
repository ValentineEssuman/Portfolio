import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Space_Mono } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
})

export const metadata: Metadata = {
  title: "Justice Valentine Essuman | System Integration Engineer(SW&HW) & Researcher",
  description:
    "Personal portfolio showcasing software development projects, research, and career updates. Built with Next.js and Django.",
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: "#162029",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceMono.variable} font-sans`}>
        {children}
      </body>
    </html>
  )
}
