import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "BSNL - Bharat Sanchar Nigam Limited | India's Largest Telecom Network",
  description:
    "Official website of Bharat Sanchar Nigam Limited (BSNL) - India's largest telecommunications company providing mobile, broadband, landline and enterprise services across the nation since 1854.",
  keywords:
    "BSNL, Bharat Sanchar Nigam Limited, telecommunications, mobile services, broadband, internet, landline, enterprise solutions, India, government telecom",
  authors: [{ name: "BSNL" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  openGraph: {
    title: "BSNL - Connecting India Since 1854",
    description:
      "India's largest telecommunications network providing reliable mobile, broadband and enterprise services",
    type: "website",
    locale: "en_IN",
    siteName: "BSNL Official Website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BSNL - India's Largest Telecom Network",
    description: "Connecting India with reliable telecommunications services",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="theme-color" content="#1e40af" />
        <link rel="icon" href="/favicon.ico" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  )
}
