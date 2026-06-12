import { Geist_Mono, Inter } from "next/font/google"
import { GoogleAnalytics } from "@next/third-parties/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import Navbar from "@/components/navbar/navbar"

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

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
      <body className="bg-neutral-100 font-sans antialiased dark:bg-neutral-900">
        <ThemeProvider>
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
      <GoogleAnalytics gaId="G-Y2NBZPFSP2" />
    </html>
  )
}
