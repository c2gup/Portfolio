"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ChevronRight } from "lucide-react"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3 },
  },
}

function Experience() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0)

  const experiences = [
    {
      title: "Junior Developer",
      company: "Cunard AI",
      duration: "Feb 2025 - Mar 2026",
      location: "London, England (Remote)",
      description: "Building scalable MERN and AI-powered applications.",
      workContribution: {
        keyFeatures: [
          "Built 3+ full-stack MERN applications with 25% faster load times.",
          "Developed an AI resume screening platform using OpenAI & LangChain.",
          "Resolved 20+ production issues and delivered client-facing features.",
          "Improved API and frontend performance by 20%.",
        ],
      },
    },
    {
      title: "Full Stack Developer",
      company: "Healthmudraa",
      duration: "Aug 2024 - Dec 2024",
      location: "Bangalore, Karnataka (Remote)",
      description: "Developed healthcare management solutions and APIs.",
      workContribution: {
        keyFeatures: [
          "Built a Doctor Management Dashboard for healthcare operations.",
          "Improved workflow efficiency by 30% through process automation.",
          "Developed 8+ scalable REST APIs.",
          "Optimized database queries, boosting performance by 20%.",
          "Collaborated in Agile development and feature releases.",
        ],
      },
    },
  ]

  return (
    <section aria-labelledby="experience-heading" className="mt-12">
      <motion.h2
        id="experience-heading"
        className="text-2xl font-medium tracking-tight text-primary md:text-2xl"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        Experience
      </motion.h2>

      <div className="mt-6 space-y-4">
        {experiences.map((exp, index) => {
          const isExpanded = expandedIndex === index
          return (
            <div
              key={index}
              className="group rounded-xl border border-gray-100 bg-neutral-50/50 transition-all duration-300 hover:border-neutral-200 dark:border-zinc-800 dark:bg-zinc-900/30 dark:hover:border-zinc-700"
            >
              <button
                onClick={() => setExpandedIndex(isExpanded ? null : index)}
                className="flex w-full cursor-pointer items-start justify-between p-4 text-left"
              >
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-semibold text-primary">
                      {exp.company}
                    </h3>
                    <ChevronRight
                      className={`h-3.5 w-3.5 text-zinc-400 transition-transform duration-300 ${
                        isExpanded ? "rotate-90 text-primary" : ""
                      }`}
                    />
                  </div>
                  <p className="text-sm text-secondary">{exp.title}</p>
                </div>
                <div className="hidden flex-col items-end sm:flex">
                  <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {exp.duration}
                  </span>
                  <span className="text-xs text-zinc-400 dark:text-zinc-500">
                    {exp.location}
                  </span>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-gray-100/50 px-4 pt-2 pb-5 dark:border-zinc-800/50">
                      <p className="mb-4 text-sm leading-relaxed text-secondary italic">
                        {exp.description}
                      </p>
                      <motion.ul
                        className="group/list cursor-pointer space-y-2 rounded-xl border border-transparent p-3 transition-all hover:border-neutral-200/50 hover:bg-neutral-100/40 hover:shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)] dark:hover:border-zinc-700/30 dark:hover:bg-zinc-800/20 dark:hover:shadow-none"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                      >
                        {exp.workContribution.keyFeatures.map(
                          (feature, idx) => (
                            <motion.li
                              key={idx}
                              variants={itemVariants}
                              whileHover={{ x: 2 }}
                              className="flex items-start gap-3 transition-colors group-hover/list:text-primary"
                            >
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary/60 transition-transform group-hover/list:scale-125" />
                              <span className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                                {feature}
                              </span>
                            </motion.li>
                          )
                        )}
                      </motion.ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Experience
