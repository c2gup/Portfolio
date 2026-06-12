"use client"

import { useState, useEffect } from "react"
import { Container } from "../container"

import { motion, useMotionValueEvent, useScroll } from "motion/react"
import Link from "next/link"
import { Sun } from "lucide-react"
import { Moon } from "lucide-react"
import { useTheme } from "next-themes"

function Navbar() {
  const [hoveredItem, setHoveredItem] = useState<number | null>(null)
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState<boolean>(false)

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
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
  }, [])

  const navItems = [
    {
      title: "Home",
      href: "#about",
    },
    {
      title: "About",
      href: "#about",
    },
    {
      title: "Projects",
      href: "#projects",
    },
    {
      title: "Resume",
      href: "/Anupam_Gupta.pdf",
    },
  ]

  return (
    <Container>
      <motion.div
        animate={{
          width: scrolled ? "400px" : "100%",
          y: scrolled ? 10 : 0,
          boxShadow: scrolled ? "var(--shadow-accents)" : "none",
        }}
        transition={{
          duration: 0.3,
          ease: "easeInOut",
        }}
        className="fixed inset-x-0 top-0 z-50 mx-auto flex max-w-2xl items-center justify-between rounded-full bg-neutral-100/80 px-4 py-2 backdrop-blur-md dark:bg-neutral-900/80"
      >
        <ul className="flex items-center space-x-2">
          {navItems.map((item, idx) => {
            if (item.title === "Resume") {
              return (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHoveredItem(idx)}
                  onMouseLeave={() => setHoveredItem(null)}
                  className="relative rounded-md px-3 py-1.5 text-sm font-medium text-primary transition-colors"
                >
                  {hoveredItem === idx && (
                    <motion.span
                      layoutId="hovered-span"
                      className="absolute inset-0 z-0 rounded-md bg-neutral-200 dark:bg-neutral-800"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    />
                  )}
                  <span className="relative z-10">{item.title}</span>
                </a>
              )
            }
            return (
              <Link
                key={item.title}
                href={item.href}
                onMouseEnter={() => setHoveredItem(idx)}
                onMouseLeave={() => setHoveredItem(null)}
                className="relative rounded-md px-3 py-1.5 text-sm font-medium text-primary transition-colors"
              >
                {hoveredItem === idx && (
                  <motion.span
                    layoutId="hovered-span"
                    className="absolute inset-0 z-0 rounded-md bg-neutral-200 dark:bg-neutral-800"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  />
                )}
                <span className="relative z-10">{item.title}</span>
              </Link>
            )
          })}
        </ul>

        <button
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 transition-all duration-200 hover:scale-105 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-white dark:hover:bg-neutral-700"
          aria-label="Toggle Theme"
        >
          {mounted && resolvedTheme === "dark" ? (
            <Sun size={18} />
          ) : (
            <Moon size={18} />
          )}
        </button>
      </motion.div>
    </Container>
  )
}

export default Navbar
