"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Laptop, Terminal, ChevronRight, Sliders } from "lucide-react"

export default function SetupSection() {
  const gearTags = [
    { label: "MacBook Pro M3 Max", type: "hardware" },
    { label: 'Dell 27" 4K', type: "hardware" },
    { label: "Keychron K2 Keyboard", type: "hardware" },
    { label: "Logitech MX Master 3S", type: "hardware" },
    { label: "Sony WH-1000XM5", type: "hardware" },
    { label: "Twelve South Curve", type: "hardware" },
    { label: "VS Code (Tokyo Night)", type: "software" },
    { label: "Gemini CLI / Copilot", type: "ai" },
  ]

  return (
    <section id="setup" className="mt-16">
      <div className="mb-8">
        <h2 className="text-2xl font-medium tracking-tight text-primary md:text-2xl">
          My Workspace & Gear
        </h2>
      </div>

      <Link href="/setup" className="group block">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative cursor-pointer overflow-hidden rounded-lg border border-neutral-100 bg-neutral-50/50 p-6 transition-all duration-300 hover:border-neutral-200 hover:shadow-xl md:p-8 dark:border-zinc-800 dark:bg-zinc-900/30 dark:hover:border-zinc-700"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl space-y-4">
              <h3 className="text-lg font-bold text-primary capitalize">
                How I Code: Gear & Configuration
              </h3>

              <p className="text-sm leading-relaxed text-secondary">
                An interactive index of my hardware gadgets (MacBook, Monitor,
                Mechanical keyboard, MX mouse, Stand, Headphones), customized VS
                Code configuration, and local terminal AI prompting workflow.
              </p>

              {/* Minimalist Grid of Tags matching projects styling */}
              <div className="flex flex-wrap gap-2 pt-1">
                {gearTags.map((tag, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-1.5 rounded-lg border border-neutral-200/50 bg-white/50 px-2 py-1 transition-colors dark:border-zinc-700/50 dark:bg-zinc-800/50"
                  >
                    <span className="text-[10px] font-medium text-zinc-600 dark:text-zinc-400">
                      {tag.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-1.5 self-end text-sm font-semibold text-zinc-500 transition-colors group-hover:text-primary md:self-center dark:text-zinc-400">
              <span>Explore Setup</span>
              <ChevronRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </div>
          </div>
        </motion.div>
      </Link>
    </section>
  )
}
