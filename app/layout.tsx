import { Metadata } from "next"
import { Geist_Mono, Inter } from "next/font/google"
import { GoogleAnalytics } from "@next/third-parties/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import Navbar from "@/components/navbar/navbar"
import Footer from "@/components/footer"
import { Container } from "@/components/container"
import { SleekLineCursor } from "@/components/ui/sleek-line-cursor"
import { GlobalConfettiListener } from "@/components/ui/confetti"

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://www.anupamgupta.me"),
  title: {
    default: "Anupam Gupta | Portfolio",
    template: "%s | Anupam Gupta",
  },
  description:
    "Software Developer passionate about building high-quality web applications and clean user interfaces.",
  keywords: [
    "Anupam Gupta",
    "Software Developer",
    "Portfolio",
    "React Developer",
    "Next.js Developer",
    "Full Stack Developer",
  ],
  authors: [{ name: "Anupam Gupta" }],
  creator: "Anupam Gupta",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.anupamgupta.me",
    title: "Anupam Gupta | Portfolio",
    description:
      "Software Developer passionate about building high-quality web applications and clean user interfaces.",
    siteName: "Anupam Gupta Portfolio",
    images: [
      {
        url: "/pic.png",
        width: 1200,
        height: 630,
        alt: "Anupam Gupta Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anupam Gupta | Portfolio",
    description:
      "Software Developer passionate about building high-quality web applications and clean user interfaces.",
    creator: "@G2anupamGupta",
    images: ["/pic.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        inter.className
      )}
    >
      <body className="antialiased">
        <ThemeProvider>
          <SleekLineCursor />
          <GlobalConfettiListener />
          <Navbar />

          {children}
          <Container className="p-4">
            <Footer />
          </Container>
        </ThemeProvider>
      </body>
      <GoogleAnalytics gaId="G-Y2NBZPFSP2" />
    </html>
  )
}
