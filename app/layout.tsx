import type React from "react"
import type { Metadata } from "next"
import { Archivo, IBM_Plex_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/sonner"
import "./globals.css"

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  axes: ["wdth"],
  display: "swap",
})

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Jagadeesh D | Python Backend & AI Engineer",
  description:
    "Jagadeesh D is a Python Backend and AI Engineer specializing in FastAPI, Django, machine learning, and scalable backend systems.",
  keywords: [
    "Python Backend Engineer",
    "AI Engineer",
    "Machine Learning Engineer",
    "FastAPI Developer",
    "Django Developer",
    "Backend Developer",
  ],
  authors: [{ name: "Jagadeesh D" }],
  creator: "Jagadeesh D",
  robots: "index, follow",
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${archivo.variable} ${plexMono.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          {children}
          <Toaster />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
