"use client"

import { useState, useEffect, useRef } from "react"
import { Container } from "../container"

import { motion, useMotionValueEvent, useScroll, AnimatePresence } from "motion/react"
import Link from "next/link"
import { Sun, Moon } from "lucide-react"
import { useTheme } from "next-themes"

function Navbar() {
  const [hoveredItem, setHoveredItem] = useState<number | null>(null)
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState<boolean>(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [isTransitioning, setIsTransitioning] = useState(false)

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 20) {
      setScrolled(true)
    } else {
      setScrolled(false)
    }
  })

  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const navItems = [
    { title: "Home", href: "/" },
    { title: "Projects", href: "#projects" },
    { title: "Resume", href: "/Anupam_Gupta.pdf" },
  ]

  const handleThemeToggle = () => {
    if (isTransitioning) return
    
    // Fallback if View Transitions API is not supported
    if (!document.startViewTransition) {
      setTheme(resolvedTheme === "dark" ? "light" : "dark")
      return
    }

    const transition = document.startViewTransition(() => {
      setTheme(resolvedTheme === "dark" ? "light" : "dark")
    })

    transition.ready.then(() => {
      const rect = buttonRef.current?.getBoundingClientRect()
      if (!rect) return

      const x = rect.left + rect.width / 2
      const y = rect.top + rect.height / 2
      const endRadius = Math.hypot(
        Math.max(x, innerWidth - x),
        Math.max(y, innerHeight - y)
      )

      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 500,
          easing: "ease-in-out",
          pseudoElement: "::view-transition-new(root)",
        }
      )
    })
  }

  return (
    <>
      <style jsx global>{`
        ::view-transition-old(root),
        ::view-transition-new(root) {
          animation: none;
          mix-blend-mode: normal;
        }
        .dark::view-transition-old(root) {
          z-index: 1;
        }
        .dark::view-transition-new(root) {
          z-index: 999;
        }
        ::view-transition-old(root) {
          z-index: 999;
        }
        ::view-transition-new(root) {
          z-index: 1;
        }
      `}</style>
      
      <Container>
        <motion.div
          animate={{
            width: scrolled ? "420px" : "100%",
            y: scrolled ? 10 : 0,
            boxShadow: scrolled ? "0 10px 30px -10px rgba(0,0,0,0.1)" : "none",
          }}
          transition={{
            duration: 0.4,
            ease: [0.23, 1, 0.32, 1],
          }}
          className="fixed inset-x-0 top-0 z-50 mx-auto flex max-w-2xl items-center justify-between rounded-full bg-neutral-100/70 px-4 py-2 backdrop-blur-xl dark:bg-neutral-900/70 border border-neutral-200/50 dark:border-neutral-800/50"
        >
          <ul className="flex items-center space-x-1">
            {navItems.map((item, idx) => (
              <li key={item.title}>
                {item.title === "Resume" ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setHoveredItem(idx)}
                    onMouseLeave={() => setHoveredItem(null)}
                    className="relative block rounded-full px-4 py-2 text-sm font-medium text-primary transition-colors hover:text-primary"
                  >
                    {hoveredItem === idx && (
                      <motion.span
                        layoutId="nav-hover"
                        className="absolute inset-0 z-0 rounded-full bg-neutral-200/80 dark:bg-neutral-800/80"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                      />
                    )}
                    <span className="relative z-10">{item.title}</span>
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    onMouseEnter={() => setHoveredItem(idx)}
                    onMouseLeave={() => setHoveredItem(null)}
                    className="relative block rounded-full px-4 py-2 text-sm font-medium text-primary transition-colors hover:text-primary"
                  >
                    {hoveredItem === idx && (
                      <motion.span
                        layoutId="nav-hover"
                        className="absolute inset-0 z-0 rounded-full bg-neutral-200/80 dark:bg-neutral-800/80"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                      />
                    )}
                    <span className="relative z-10">{item.title}</span>
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <button
            ref={buttonRef}
            onClick={handleThemeToggle}
            className="group relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-neutral-200/50 transition-all hover:bg-neutral-300/50 dark:bg-neutral-800/50 dark:hover:bg-neutral-700/50"
            aria-label="Toggle Theme"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mounted && resolvedTheme === "dark" ? (
                <motion.div
                  key="sun"
                  initial={{ y: 20, opacity: 0, rotate: 45 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  exit={{ y: -20, opacity: 0, rotate: -45 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun size={18} className="text-yellow-500" />
                </motion.div>
              ) : (
                <motion.div
                  key="moon"
                  initial={{ y: 20, opacity: 0, rotate: -45 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  exit={{ y: -20, opacity: 0, rotate: 45 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon size={18} className="text-blue-500" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </motion.div>
      </Container>
    </>
  )
}

export default Navbar
