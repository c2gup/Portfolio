"use client"

import { motion } from "motion/react"
import { Folder } from "lucide-react"
import { FaReact, FaNodeJs, FaExternalLinkAlt, FaGithub } from "react-icons/fa"
import {
  SiMongodb,
  SiNextdotjs,
  SiExpress,
  SiPostgresql,
  SiMoodle,
  SiTailwindcss,
  SiPhp,
  SiJavascript,
  SiPrisma,
  SiTypescript,
  SiReactquery,
} from "react-icons/si"
import { TbTerminal2 } from "react-icons/tb"

function Projects() {
  const ProjectItem = [
    {
      title: "LuminaAI",
      description:
        "Full-stack AI Conversational Workspace built with Next.js 16, TypeScript, Prisma, PostgreSQL & OpenRouter. Features Guest Chat Mode (20 free trial limit) and automatic GitHub OAuth history migration.",
      technologies: [
        {
          name: "Next.js",
          icon: <SiNextdotjs size={12} className="dark:text-white" />,
        },
        {
          name: "TypeScript",
          icon: <SiTypescript size={12} className="text-[#3178C6]" />,
        },
        {
          name: "Prisma",
          icon: <SiPrisma size={12} className="text-[#2D3748] dark:text-white" />,
        },
        {
          name: "React Query",
          icon: <SiReactquery size={12} className="text-[#FF4154]" />,
        },
        {
          name: "Tailwind CSS",
          icon: <SiTailwindcss size={12} className="text-[#06B6D4]" />,
        },
      ],
      liveLink: "https://lumina-ai.anupamgupta.me/",
      PicUrl: "/astraLms.png",
      gitLink: "https://github.com/c2gup/LuminaAI",
    },

    {
      title: "Astra LMS",
      description:
        "A custom, enterprise-grade Learning Management System designed and developed for Astra University, featuring an intuitive modern user interface, responsive layout, and custom landing pages.",
      technologies: [
        {
          name: "Moodle",
          icon: <SiMoodle size={12} className="text-[#F7931E]" />,
        },
        {
          name: "Tailwind CSS",
          icon: <SiTailwindcss size={12} className="text-[#06B6D4]" />,
        },
        {
          name: "PHP",
          icon: <SiPhp size={12} className="text-[#777BB4]" />,
        },
        {
          name: "JavaScript",
          icon: <SiJavascript size={12} className="text-[#F7DF1E]" />,
        },
      ],
      liveLink: "https://astralms.astrauniv.com/",
      PicUrl: "/astraLms.png",
    },

    {
      title: "Coder",
      description:
        "Coder is a modern frontend generator built specifically for Next.js applications.",
      technologies: [
        {
          name: "Next.js",
          icon: <SiNextdotjs size={12} className="dark:text-white" />,
        },
        {
          name: "E2B",
          icon: <TbTerminal2 size={12} className="text-blue-500" />,
        },
        {
          name: "Node.js",
          icon: <FaNodeJs size={12} className="text-[#339933]" />,
        },
        {
          name: "PostgreSQL",
          icon: <SiPostgresql size={12} className="text-[#4169E1]" />,
        },
      ],
      liveLink: "https://coder-wine.vercel.app",
      gitLink: "https://github.com/c2gup/coder",
      PicUrl: "/coder.png",
    },
    {
      title: "Pic Store",
      description:
        "Pic-Store: A multi-vendor e-commerce platform for photographers, featuring user and seller dashboards, real-time analytics, and a seamless buying experience.",
      technologies: [
        {
          name: "React",
          icon: <FaReact size={12} className="text-[#61DAFB]" />,
        },
        {
          name: "Node.js",
          icon: <FaNodeJs size={12} className="text-[#339933]" />,
        },
        {
          name: "Express",
          icon: <SiExpress size={12} className="dark:text-white" />,
        },
        {
          name: "MongoDB",
          icon: <SiMongodb size={12} className="text-[#47A248]" />,
        },
      ],
      liveLink: "https://pic-prism-my.vercel.app/",
      gitLink: "https://github.com/c2gup/PicStore",
      PicUrl: "/pic.png",
    },
    {
      title: "Study Point",
      description:
        "Study-Point is a full-stack EdTech platform where instructors can create and sell courses, and students can enroll, learn, and track their course progress seamlessly.",
      technologies: [
        {
          name: "React",
          icon: <FaReact size={12} className="text-[#61DAFB]" />,
        },
        {
          name: "Node.js",
          icon: <FaNodeJs size={12} className="text-[#339933]" />,
        },
        {
          name: "Express",
          icon: <SiExpress size={12} className="dark:text-white" />,
        },
        {
          name: "MongoDB",
          icon: <SiMongodb size={12} className="text-[#47A248]" />,
        },
      ],
      liveLink: "https://study-front-eta.vercel.app/",
      gitLink: "https://github.com/c2gup/Studay-Point",
      PicUrl: "/study.png",
    },
  ]

  return (
    <section id="projects" className="mt-16">
      <div className="mb-8">
        <h2 className="text-2xl font-medium tracking-tight text-primary md:text-2xl">
          Featured Projects
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {ProjectItem.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative flex h-full flex-col justify-between overflow-hidden rounded-lg border border-neutral-100 bg-neutral-50/50 p-6 transition-all duration-300 hover:border-neutral-200 hover:shadow-xl md:p-8 dark:border-zinc-800 dark:bg-zinc-900/30 dark:hover:border-zinc-700"
          >
            {/* Image section commented out */}
            {/* <div className="relative aspect-video w-full overflow-hidden">
              <Image
                src={project.PicUrl}
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                width={500}
                height={300}
              />
              <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />
            </div> */}

            <div className="flex flex-1 flex-col justify-between">
              <div>
                {/* Header row with Folder icon, Title & Action links */}
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Folder
                      size={20}
                      className="text-zinc-500 transition-colors group-hover:text-primary dark:text-zinc-400"
                    />
                    <h3 className="text-lg font-bold capitalize text-primary">
                      {project.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-3">
                    {project.gitLink && (
                      <a
                        href={project.gitLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cursor-pointer text-zinc-500 transition-colors hover:text-primary"
                        aria-label="GitHub"
                      >
                        <FaGithub size={18} />
                      </a>
                    )}
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cursor-pointer text-zinc-500 transition-colors hover:text-primary"
                      aria-label="Live Demo"
                    >
                      <FaExternalLinkAlt size={16} />
                    </a>
                  </div>
                </div>

                <p className="mb-6 text-sm leading-relaxed text-secondary">
                  {project.description}
                </p>
              </div>

              {/* Technologies tags at the bottom */}
              <div className="mt-auto flex flex-wrap gap-2 pt-2">
                {project.technologies.map((tech, techIndex) => (
                  <div
                    key={techIndex}
                    className="flex items-center gap-1.5 rounded-lg border border-neutral-200/50 bg-white/50 px-2.5 py-1 transition-colors dark:border-zinc-700/50 dark:bg-zinc-800/50"
                  >
                    {tech.icon}
                    <span className="text-[10px] font-medium text-zinc-600 dark:text-zinc-400">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Projects
