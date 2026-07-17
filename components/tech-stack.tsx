"use client"

import { motion } from "framer-motion"
import {
  SiNextdotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiTailwindcss,
  SiTypescript,
  SiJavascript,
  SiGit,
  SiDocker,
  SiPrisma,
  SiReactquery,
  SiTurborepo,
} from "react-icons/si"
import { FaReact, FaNodeJs } from "react-icons/fa"

const techStack = [
  { name: "React", icon: FaReact, color: "text-[#61DAFB]" },
  { name: "Next.js", icon: SiNextdotjs, color: "text-primary" },
  { name: "TypeScript", icon: SiTypescript, color: "text-[#3178C6]" },
  { name: "JavaScript", icon: SiJavascript, color: "text-[#F7DF1E]" },
  { name: "Node.js", icon: FaNodeJs, color: "text-[#339933]" },
  { name: "Express", icon: SiExpress, color: "text-primary" },
  { name: "MongoDB", icon: SiMongodb, color: "text-[#47A248]" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "text-[#4169E1]" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-[#06B6D4]" },
  { name: "Prisma", icon: SiPrisma, color: "text-[#2D3748]" },

  { name: "Git", icon: SiGit, color: "text-[#F05032]" },
  { name: "Docker", icon: SiDocker, color: "text-[#2496ED]" },
  { name: "Turborepo", icon: SiTurborepo, color: "text-[#EF4444]" },
  { name: "TanStack Query", icon: SiReactquery, color: "text-[#FF4154]" },
]

export default function TechStack() {
  return (
    <section aria-labelledby="tech-stack-heading">
      <motion.h2
        id="tech-stack-heading"
        className="mt-10 text-2xl font-medium tracking-tight text-primary md:text-2xl"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        Tech Stack
      </motion.h2>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {techStack.map((tech, index) => (
          <motion.div
            key={tech.name}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.02 }}
            viewport={{ once: true }}
            transition={{ duration: 0.2, delay: index * 0.05 }}
            className="group flex items-center gap-3 rounded-lg border border-gray-100 px-3 py-2 transition-all hover:bg-neutral-200 hover:shadow-sm dark:border-zinc-800 dark:hover:bg-neutral-800"
          >
            <tech.icon
              className={`h-5 w-5 ${tech.color} transition-transform duration-300`}
            />
            <span className="text-xs font-medium text-secondary group-hover:text-primary">
              {tech.name}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
