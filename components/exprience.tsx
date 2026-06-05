"use client"

import React from "react"
import { motion, type Variants } from "motion/react"
import { easeOut } from "motion"

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: easeOut,
    },
  },
}

const featureVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -12,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.35,
      ease: easeOut,
    },
  },
}

function Experience() {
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
    <section aria-labelledby="experience-heading">
      <motion.h2
        id="experience-heading"
        className="mt-10 text-2xl font-medium tracking-tight text-primary md:text-2xl"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{
          duration: 0.4,
          ease: easeOut,
        }}
      >
        Experience
      </motion.h2>

      <motion.div
        className="mt-6 space-y-3"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {experiences.map((exp, index) => (
          <motion.details
            key={index}
            variants={cardVariants}
            className="group bg-card rounded-lg border border-gray-200 p-4 transition-shadow duration-300 hover:shadow-md dark:border-zinc-800 dark:hover:shadow-zinc-900/40 [&_summary::-webkit-details-marker]:hidden"
          >
            <summary className="flex cursor-pointer items-center justify-between">
              <div className="flex items-center gap-3">
                <div>
                  <div className="text-sm font-semibold text-primary">
                    {exp.company}
                  </div>
                  <div className="text-xs text-secondary">{exp.title}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex flex-col text-right">
                  <span className="text-xs text-gray-500 dark:text-zinc-400">
                    {exp.duration}
                  </span>
                  <span className="text-xs text-gray-400 dark:text-zinc-500">
                    {exp.location}
                  </span>
                </div>

                <svg
                  className="h-5 w-5 text-gray-400 transition-transform duration-300 group-open:rotate-180 dark:text-zinc-500"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6 8L10 12L14 8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </summary>

            <div className="mt-3 border-t border-gray-100 pt-3 dark:border-zinc-800">
              <p className="text-sm text-secondary">{exp.description}</p>

              {exp.workContribution?.keyFeatures && (
                <div className="mt-4">
                  <div className="mb-3 h-px w-16 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />

                  <h4 className="text-xs font-semibold tracking-wider text-zinc-400 uppercase dark:text-zinc-500">
                    Key Contributions
                  </h4>

                  <motion.ul
                    className="mt-3 space-y-2"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    {exp.workContribution.keyFeatures.map(
                      (feature, featureIndex) => (
                        <motion.li
                          key={featureIndex}
                          variants={featureVariants}
                          className="flex items-start gap-2.5"
                        >
                          <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center">
                            <span className="inline-block h-1.5 w-1.5 rotate-45 rounded-sm bg-gradient-to-br from-blue-500 to-purple-500" />
                          </span>

                          <span className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                            {feature}
                          </span>
                        </motion.li>
                      )
                    )}
                  </motion.ul>
                </div>
              )}
            </div>
          </motion.details>
        ))}
      </motion.div>
    </section>
  )
}

export default Experience
