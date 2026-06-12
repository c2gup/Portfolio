"use client"

import { GitHubCalendar } from "react-github-calendar"
import { motion } from "framer-motion"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export default function GithubActivity() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Avoid hydration mismatch
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
  }, [])

  if (!mounted) return null

  const githubTheme = {
    light: ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
    dark: ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"],
  }

  return (
    <section aria-labelledby="github-heading">
      <motion.h2
        id="github-heading"
        className="mt-10 text-2xl font-medium tracking-tight text-primary md:text-2xl"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        GitHub Activity
      </motion.h2>

      <motion.div
        className="mt-6 flex justify-center rounded-lg border border-gray-100 p-4 dark:border-zinc-800"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <GitHubCalendar
          username="c2gup"
          theme={githubTheme}
          colorScheme={theme === "dark" ? "dark" : "light"}
          labels={{
            totalCount: "{{count}} contributions in the last year",
          }}
          style={{
            color: theme === "dark" ? "#e5e7eb" : "#374151",
          }}
          fontSize={12}
          blockSize={12}
          blockMargin={4}
        />
      </motion.div>
    </section>
  )
}
