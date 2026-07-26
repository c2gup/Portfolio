"use client"

import { motion } from "framer-motion"
import { CardSpotlight } from "@/components/ui/card-spotlight"

const educationData = [
  {
    degree: "Bachelor of Technology in Computer Science",
    institution: "Deen Dayal Upadhyaya Gorakhpur University",
    duration: "2022 – 2026",
    location: "Gorakhpur, India",
    details: "CGPA: 7.70",
  },
]

export default function Education() {
  return (
    <section aria-labelledby="education-heading">
      <motion.h2
        id="education-heading"
        className="mt-10 text-2xl font-medium tracking-tight text-primary md:text-2xl"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        Education
      </motion.h2>

      <div className="mt-6 space-y-4">
        {educationData.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <CardSpotlight className="cursor-pointer p-4 transition-all">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-base font-semibold text-primary">
                    {edu.institution}
                  </h3>
                  <p className="text-sm text-secondary">{edu.degree}</p>
                </div>
                <div className="flex flex-col text-left sm:text-right">
                  <span className="text-xs font-medium text-gray-500 dark:text-zinc-400">
                    {edu.duration}
                  </span>
                  <span className="text-xs text-gray-400 dark:text-zinc-500">
                    {edu.location}
                  </span>
                </div>
              </div>
              {edu.details && (
                <div className="mt-3 border-t border-gray-100 pt-3 dark:border-zinc-800">
                  <p className="text-sm font-medium text-secondary">
                    {edu.details}
                  </p>
                </div>
              )}
            </CardSpotlight>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
