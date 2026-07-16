"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  Laptop,
  Monitor,
  Mouse,
  Keyboard,
  Smartphone,
  Headphones,
  ExternalLink,
  ArrowLeft,
  Copy,
  Check,
  Terminal,
  Sparkles,
  Code,
  LayoutGrid,
} from "lucide-react"

// Simple SVG Icons for Tech Brands & Tools
const VSCodeIcon = () => (
  <svg
    className="h-5 w-5 text-[#007ACC]"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M23.985 6.809l-2.482-1.854a.631.631 0 0 0-.671-.059l-11.6 5.568L3.109 5.097a.64.64 0 0 0-.742.062L.211 6.883a.62.62 0 0 0-.211.536v9.183c0 .193.09.373.245.489l2.124 1.583a.63.63 0 0 0 .729-.044l6.104-5.321 6.136 5.349a.638.638 0 0 0 .729.044l2.156-1.61a.62.62 0 0 0 .245-.489V7.345a.62.62 0 0 0-.279-.536zM15.7 12.012l-6.505 5.674V6.338l6.505 5.674z" />
  </svg>
)

const GeminiIcon = () => (
  <svg
    className="h-5 w-5 animate-pulse text-cyan-500"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
  </svg>
)

const CopilotIcon = () => (
  <svg
    className="h-5 w-5 text-[#24292e] dark:text-white"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z"
    />
  </svg>
)

interface GearItem {
  name: string
  spec: string
  desc: string
  link: string
  icon: any
  iconColor: string
}

export default function SetupClient() {
  const [activeTab, setActiveTab] = useState<"gear" | "vscode" | "ai">("gear")
  const [copied, setCopied] = useState(false)

  const gearItems: GearItem[] = [
    {
      name: 'MacBook Pro 16"',
      spec: "M3 Max, 36GB RAM, 1TB SSD",
      desc: "My main powerhouse for compiling Next.js apps, Docker tasks, and running local developer tools smoothly.",
      link: "https://www.apple.com/macbook-pro/",
      icon: Laptop,
      iconColor: "text-blue-500 dark:text-blue-400",
    },
    {
      name: 'Dell UltraSharp 27" 4K',
      spec: "IPS Black Panel, KVM Switch, USB-C Hub",
      desc: "Stunning 4K screen. Built-in USB-C hub charges my laptop and switches mouse/keyboard with one cable.",
      link: "https://www.dell.com/en-us/shop/dell-ultrasharp-27-4k-usb-c-hub-monitor-u2723qe/apd/210-bdtd/monitors-monitor-accessories",
      icon: Monitor,
      iconColor: "text-emerald-500 dark:text-emerald-400",
    },
    {
      name: "Logitech MX Master 3S",
      spec: "Ergonomic, MagSpeed scroll wheel, Quiet click",
      desc: "Ergonomic, hyper-productive mouse. Custom gesture mappings let me jump virtual desktops smoothly.",
      link: "https://www.logitech.com/en-us/products/mice/mx-master-3s-mac-wireless-mouse.910-006561.html",
      icon: Mouse,
      iconColor: "text-purple-500 dark:text-purple-400",
    },
    {
      name: "Keychron K2 Keyboard",
      spec: "75% Wireless Mechanical, Gateron Brown Switches",
      desc: "Tactile mechanical keyboard that provides a delightful typing sound and feel without annoying others.",
      link: "https://www.keychron.com/products/keychron-k2-wireless-mechanical-keyboard",
      icon: Keyboard,
      iconColor: "text-orange-500 dark:text-orange-400",
    },
    {
      name: "Twelve South Curve Stand",
      spec: "Matte Black Aluminum Curve",
      desc: "Ergonomically lifts my laptop screen to matching eye-level, enhancing airflow and cooling.",
      link: "https://www.twelvesouth.com/products/curve-for-macbook",
      icon: LayoutGrid, // Stand representation
      iconColor: "text-zinc-500 dark:text-zinc-400",
    },
    {
      name: "Sony WH-1000XM5",
      spec: "Active Noise Cancellation, 30h Battery",
      desc: "Essential soundproofing headphones that clear ambient noise and put me into deep focused work.",
      link: "https://www.sony.com/electronics/headband-headphones/wh-1000xm5",
      icon: Headphones,
      iconColor: "text-rose-500 dark:text-rose-400",
    },
  ]

  const vscodeSettings = `{
  "editor.fontFamily": "Geist Mono, Menlo, Monaco, 'Courier New', monospace",
  "editor.fontLigatures": true,
  "editor.fontSize": 14,
  "editor.lineHeight": 1.6,
  "editor.minimap.enabled": false,
  "editor.formatOnSave": true,
  "workbench.colorTheme": "Tokyo Night",
  "workbench.iconTheme": "symbols",
  "tailwindCSS.experimental.classRegex": [
    ["cva\\\\(([^)]*)\\\\)", "d\\\\(\\"([^\\"]*)\\"\\\\)"]
  ]
}`

  const copyToClipboard = () => {
    navigator.clipboard.writeText(vscodeSettings)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const tabs = [
    { id: "gear", label: "Gadgets & Gear", icon: Laptop },
    { id: "vscode", label: "VS Code Setup", icon: Code },
    { id: "ai", label: "AI & CLI Tools", icon: Terminal },
  ]

  return (
    <div className="w-full pt-8 pb-16">
      {/* Back Button */}
      <Link
        href="/"
        className="group mb-8 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-secondary transition-colors hover:text-primary"
      >
        <ArrowLeft
          size={16}
          className="transition-transform group-hover:-translate-x-1"
        />
        Back to portfolio
      </Link>

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-primary md:text-4xl">
          My Workspace & Setup
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-secondary md:text-base">
          A minimalist breakdown of the physical hardware, IDE setup, and custom
          AI tools I use to design and program.
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="scrollbar-none mb-8 flex overflow-x-auto border-b border-neutral-200 dark:border-neutral-800">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`relative -mb-[2px] flex cursor-pointer items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
                isActive
                  ? "border-cyan-500 font-semibold text-primary"
                  : "border-transparent text-secondary hover:text-primary"
              }`}
            >
              <Icon size={16} />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Tab Contents */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {/* GEAR TAB */}
          {activeTab === "gear" && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {gearItems.map((item, idx) => {
                const ItemIcon = item.icon
                return (
                  <a
                    key={idx}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex cursor-pointer flex-col justify-between rounded-xl border border-neutral-100 bg-neutral-50/50 p-5 transition-all duration-300 hover:border-neutral-200 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900/30 dark:hover:border-zinc-700"
                  >
                    <div>
                      <div className="flex items-start justify-between">
                        <div
                          className={`rounded-lg bg-neutral-100 p-2 dark:bg-neutral-800 ${item.iconColor}`}
                        >
                          <ItemIcon size={20} />
                        </div>
                        <ExternalLink
                          size={14}
                          className="text-zinc-400 opacity-0 transition-all duration-300 group-hover:text-primary group-hover:opacity-100"
                        />
                      </div>

                      <h3 className="mt-4 text-base font-semibold text-primary transition-colors group-hover:text-cyan-500">
                        {item.name}
                      </h3>
                      <span className="mt-1 inline-block rounded-full bg-neutral-200/50 px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:bg-neutral-800 dark:text-zinc-400">
                        {item.spec}
                      </span>
                      <p className="mt-3 text-xs leading-relaxed text-secondary">
                        {item.desc}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-dashed border-neutral-200 pt-3 dark:border-zinc-800/80">
                      <span className="text-[11px] font-semibold tracking-wider text-cyan-600 uppercase group-hover:underline dark:text-cyan-400">
                        Get Item
                      </span>
                      <span className="text-xs text-zinc-400">
                        Official Link
                      </span>
                    </div>
                  </a>
                )
              })}
            </div>
          )}

          {/* VS CODE TAB */}
          {activeTab === "vscode" && (
            <div className="space-y-6">
              <div className="rounded-xl border border-neutral-100 bg-neutral-50/50 p-5 dark:border-zinc-800 dark:bg-zinc-900/30">
                <div className="mb-4 flex items-center gap-3">
                  <VSCodeIcon />
                  <h3 className="text-lg font-semibold text-primary">
                    VS Code Environment
                  </h3>
                </div>
                <div className="grid grid-cols-1 gap-4 text-sm text-secondary sm:grid-cols-2">
                  <div className="rounded-lg border border-neutral-200/40 bg-neutral-100/50 p-3.5 dark:border-neutral-800/80 dark:bg-neutral-800/20">
                    <span className="mb-1 block font-bold text-primary">
                      Theme
                    </span>
                    <span>Tokyo Night Dark (Storm variant) / Vesper</span>
                  </div>
                  <div className="rounded-lg border border-neutral-200/40 bg-neutral-100/50 p-3.5 dark:border-neutral-800/80 dark:bg-neutral-800/20">
                    <span className="mb-1 block font-bold text-primary">
                      Font
                    </span>
                    <span>
                      Geist Mono (Ligatures Enabled, Size 14, 1.6 Line Height)
                    </span>
                  </div>
                </div>

                <h4 className="mt-6 mb-3 text-sm font-semibold text-primary">
                  Key Extensions I Rely On:
                </h4>
                <ul className="grid grid-cols-1 gap-2 text-xs text-secondary sm:grid-cols-2">
                  <li className="flex items-center gap-2 rounded-md bg-neutral-100/30 px-3 py-1.5 dark:bg-zinc-800/10">
                    <Sparkles size={14} className="text-cyan-500" />
                    <span>Gemini Code Assist</span>
                  </li>
                  <li className="flex items-center gap-2 rounded-md bg-neutral-100/30 px-3 py-1.5 dark:bg-zinc-800/10">
                    <Check size={14} className="text-green-500" />
                    <span>Prettier & ESLint</span>
                  </li>
                  <li className="flex items-center gap-2 rounded-md bg-neutral-100/30 px-3 py-1.5 dark:bg-zinc-800/10">
                    <Code size={14} className="text-blue-500" />
                    <span>Tailwind CSS IntelliSense</span>
                  </li>
                  <li className="flex items-center gap-2 rounded-md bg-neutral-100/30 px-3 py-1.5 dark:bg-zinc-800/10">
                    <Terminal size={14} className="text-orange-500" />
                    <span>GitLens & Error Lens</span>
                  </li>
                </ul>
              </div>

              {/* Editor Mockup for Settings */}
              <div>
                <div className="flex items-center justify-between rounded-t-lg border-b border-neutral-300 bg-neutral-200 px-4 py-2 dark:border-neutral-700 dark:bg-neutral-800">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-red-400" />
                    <div className="h-3 w-3 rounded-full bg-yellow-400" />
                    <div className="h-3 w-3 rounded-full bg-green-400" />
                    <span className="ml-3 font-mono text-[11px] text-secondary">
                      settings.json
                    </span>
                  </div>
                  <button
                    onClick={copyToClipboard}
                    className="flex cursor-pointer items-center gap-1.5 rounded border border-neutral-300 bg-neutral-100 px-2 py-1 text-xs font-medium text-secondary transition-colors hover:text-primary dark:border-neutral-700 dark:bg-neutral-900"
                  >
                    {copied ? (
                      <>
                        <Check size={12} className="text-green-500" />
                        <span className="font-semibold text-green-500">
                          Copied!
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="overflow-x-auto rounded-b-lg border border-neutral-300 bg-neutral-900 p-4 font-mono text-[11px] leading-relaxed text-neutral-100 shadow-inner md:text-xs dark:border-neutral-800">
                  <code>{vscodeSettings}</code>
                </pre>
              </div>
            </div>
          )}

          {/* AI & CLI TAB */}
          {activeTab === "ai" && (
            <div className="space-y-4">
              {/* Gemini CLI */}
              <div className="rounded-xl border border-neutral-100 bg-neutral-50/50 p-5 transition-all duration-300 hover:border-neutral-200 dark:border-zinc-800 dark:bg-zinc-900/30 dark:hover:border-zinc-700">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <GeminiIcon />
                    <div>
                      <h3 className="text-base font-semibold text-primary">
                        Gemini CLI Toolkit
                      </h3>
                      <span className="text-[10px] font-bold tracking-wider text-cyan-600 uppercase dark:text-cyan-400">
                        AI Coding Agent
                      </span>
                    </div>
                  </div>
                </div>
                <p className="mt-3.5 text-xs leading-relaxed text-secondary md:text-sm">
                  I leverage the Gemini Developer API to power local CLI
                  workspace assistants. These custom commands allow me to
                  summarize codebase changes, generate semantic commit logs, and
                  prompt reasoning models right from my standard terminal
                  session.
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-dashed border-neutral-200 pt-3 dark:border-zinc-800/80">
                  <a
                    href="https://ai.google.dev/gemini-api"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-cyan-500 hover:underline"
                  >
                    Explore Gemini API
                    <ExternalLink size={12} />
                  </a>
                  <span className="font-mono text-[11px] text-zinc-400">
                    gemini-cli sdk
                  </span>
                </div>
              </div>

              {/* GitHub Copilot */}
              <div className="rounded-xl border border-neutral-100 bg-neutral-50/50 p-5 transition-all duration-300 hover:border-neutral-200 dark:border-zinc-800 dark:bg-zinc-900/30 dark:hover:border-zinc-700">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <CopilotIcon />
                    <div>
                      <h3 className="text-base font-semibold text-primary">
                        GitHub Copilot
                      </h3>
                      <span className="text-[10px] font-bold tracking-wider text-purple-600 uppercase dark:text-purple-400">
                        AI Pair Programmer
                      </span>
                    </div>
                  </div>
                </div>
                <p className="mt-3.5 text-xs leading-relaxed text-secondary md:text-sm">
                  Copilot is loaded as a global assistant. Whether offering
                  inline auto-completions in VS Code or helping construct
                  complex piping scripts via Copilot in the CLI, it accelerates
                  boilerplate creation and logic flow.
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-dashed border-neutral-200 pt-3 dark:border-zinc-800/80">
                  <a
                    href="https://github.com/features/copilot"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-purple-500 hover:underline"
                  >
                    Get GitHub Copilot
                    <ExternalLink size={12} />
                  </a>
                  <span className="font-mono text-[11px] text-zinc-400">
                    VS Code Extension / CLI
                  </span>
                </div>
              </div>

              {/* Shell Setup */}
              <div className="rounded-xl border border-neutral-100 bg-neutral-50/50 p-5 dark:border-zinc-800 dark:bg-zinc-900/30">
                <div className="mb-3 flex items-center gap-3">
                  <Terminal size={18} className="text-primary" />
                  <h3 className="text-base font-semibold text-primary">
                    Shell & Terminal Config
                  </h3>
                </div>
                <p className="mb-4 text-xs leading-relaxed text-secondary md:text-sm">
                  My terminal of choice is native macOS Terminal or iTerm2
                  styled with the Tokyo Night color scheme. I configure my shell
                  environments with:
                </p>
                <div className="grid grid-cols-2 gap-2 font-mono text-xs text-zinc-700 dark:text-zinc-300">
                  <div className="rounded border border-neutral-200/50 bg-neutral-100 px-3 py-2 dark:border-neutral-800/80 dark:bg-neutral-800">
                    Shell: Zsh
                  </div>
                  <div className="rounded border border-neutral-200/50 bg-neutral-100 px-3 py-2 dark:border-neutral-800/80 dark:bg-neutral-800">
                    Prompt: Starship
                  </div>
                  <div className="col-span-2 rounded border border-neutral-200/50 bg-neutral-100 px-3 py-2 dark:border-neutral-800/80 dark:bg-neutral-800">
                    Plugins: syntax-highlighting, autosuggestions
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
