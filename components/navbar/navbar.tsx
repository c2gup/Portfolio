"use client"

import { useState } from "react"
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

  let isDark = false

  const { resolvedTheme, setTheme } = useTheme()

  const navItems = [
    {
      title: "Home",
      href: "/",
    },
    {
      title: "About",
      href: "/",
    },
    {
      title: "Projects",
      href: "/",
    },
    {
      title: "Contact",
      href: "/",
    },
  ]

  return (
    <Container>
      <motion.div
        animate={{
          width: scrolled ? "500px" : "1000px",
          y: scrolled ? 10 : 0,
          boxShadow: scrolled ? "var(--shadow-accents)" : "none",
        }}
        transition={{
          duration: 0.3,
          ease: "linear",
        }}
        className="fixed inset-x-0 top-0 z-50 mx-auto flex max-w-2xl items-center justify-between rounded-full bg-neutral-100 px-2 py-2 dark:bg-neutral-900"
      >
        <ul className="flex space-x-4">
          {navItems.map((item, idx) => (
            <Link
              key={item.title}
              href={item.href}
              onMouseEnter={() => setHoveredItem(idx)}
              onMouseLeave={() => setHoveredItem(null)}
              className="relative px-2 py-1 text-sm text-primary"
            >
              {hoveredItem == idx && (
                <motion.span
                  layoutId="hovered-span"
                  className="absolute inset-0 bottom-0 h-full w-full rounded-md bg-neutral-200 dark:bg-neutral-100"
                />
              )}
              <span className="relative z-10 dark:hover:text-black">
                {" "}
                {item.title}
              </span>
            </Link>
          ))}
        </ul>

        <button
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 transition-all duration-200 hover:scale-105 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-white dark:hover:bg-neutral-700"
          aria-label="Toggle Theme"
        >
          {resolvedTheme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </motion.div>
    </Container>
  )
}

export default Navbar
