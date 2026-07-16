"use client"

import { useEffect, useState } from "react"

export default function Footer() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
  }, [])

  return (
    <footer className="mt-24">
      {/* Dashed border line on top */}
      <div className="mx-auto max-w-5xl px-6">
        <div className="border-t-2 border-dashed border-zinc-300 dark:border-zinc-700" />
      </div>

      <div className="mx-auto max-w-5xl px-6 py-8">
        <div className="flex flex-col items-center justify-between gap-4 text-sm text-zinc-500 md:flex-row dark:text-zinc-400">
          <p>© {mounted ? new Date().getFullYear() : "2026"} Anupam Gupta</p>
          <p>Built with Next.js & ❤️</p>
        </div>
      </div>
    </footer>
  )
}
