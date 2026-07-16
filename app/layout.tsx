import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/navbar"
import BookNowButtons from "@/components/book-now-buttons"
import Footer from "@/components/footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "The Nakshatra Lodge – Affordable Stay Near Hampi, Hosapete",
  description:
    "Clean, affordable rooms at The Nakshatra Lodge in Hosapete, Karnataka. Budget, Deluxe and Family rooms available. Close to the UNESCO heritage site of Hampi.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        {/* No top-padding on the hero: it handles its own full-height */}
        <main>{children}</main>
        <BookNowButtons />
        <Footer />
      </body>
    </html>
  )
}

