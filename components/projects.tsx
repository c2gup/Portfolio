"use client"

import Image from "next/image"
import { motion } from "motion/react"
import { FaReact, FaNodeJs, FaExternalLinkAlt, FaGithub } from "react-icons/fa"
import { SiMongodb, SiNextdotjs, SiExpress, SiPostgresql } from "react-icons/si"
import { TbTerminal2 } from "react-icons/tb"

function Projects() {
  const ProjectItem = [
    {
      title: "study",
      description:
        "Study-Point is a full-stack EdTech platform where instructors can create and sell courses, and students can enroll, learn, and track their course progress seamlessly",
      technologies: [
        {
          name: "React",
          icon: <FaReact size={14} className="text-[#61DAFB]" />,
        },
        {
          name: "Node.js",
          icon: <FaNodeJs size={14} className="text-[#339933]" />,
        },
        {
          name: "Express",
          icon: <SiExpress size={14} className="dark:text-white" />,
        },
        {
          name: "MongoDB",
          icon: <SiMongodb size={14} className="text-[#47A248]" />,
        },
      ],
      liveLink: "https://study-front-eta.vercel.app/",
      gitLink: "https://github.com/c2gup/Studay-Point",
      PicUrl: "/study.png",
    },
    {
      title: "Coder",
      description:
        "Coder is a modern frontend generator built specifically for Next.js applications. ",
      technologies: [
        {
          name: "Next.js",
          icon: <SiNextdotjs size={14} className="dark:text-white" />,
        },
        {
          name: "E2B",
          icon: <TbTerminal2 size={14} className="text-blue-500" />,
        },
        {
          name: "Node.js",
          icon: <FaNodeJs size={14} className="text-[#339933]" />,
        },
        {
          name: "Express",
          icon: <SiExpress size={14} className="dark:text-white" />,
        },
        {
          name: "PostgreSQL",
          icon: <SiPostgresql size={14} className="text-[#4169E1]" />,
        },
      ],
      liveLink: "https://coder-wine.vercel.app",
      gitLink: "https://github.com/c2gup/coder",
      PicUrl: "/coder.png",
    },
    {
      title: "Pic Store",
      description:
        "Pic-Store: A multi-vendor e-commerce platform for photographers, featuring user and seller dashboards, real-time analytics, and a seamless buying experience. Built with modern web technologies.",
      technologies: [
        {
          name: "React",
          icon: <FaReact size={14} className="text-[#61DAFB]" />,
        },
        {
          name: "Node.js",
          icon: <FaNodeJs size={14} className="text-[#339933]" />,
        },
        {
          name: "Express",
          icon: <SiExpress size={14} className="dark:text-white" />,
        },
        {
          name: "MongoDB",
          icon: <SiMongodb size={14} className="text-[#47A248]" />,
        },
      ],
      liveLink: "https://pic-prism-my.vercel.app/",
      gitLink: "https://github.com/c2gup/PicStore",
      PicUrl: "/pic.png",
    },
  ]

  return (
    <section id="projects" className="mt-16">
      <div className="mb-8">
        <h2 className="text-2xl font-medium tracking-tight text-primary md:text-2xl">
          Featured Projects
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {ProjectItem.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
            }}
            className="group relative flex flex-col rounded-3xl border border-neutral-100 bg-neutral-50/50 p-6 transition-all duration-300 hover:border-neutral-200 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900/30 dark:hover:border-zinc-700"
          >
            {/* Action Buttons Top Right */}
            <div className="absolute top-8 right-8 z-20 flex gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <a
                href={project.gitLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-zinc-900 shadow-sm backdrop-blur-sm transition-transform hover:scale-110 dark:bg-zinc-800/90 dark:text-zinc-100"
                aria-label="View Source on GitHub"
              >
                <FaGithub size={18} />
              </a>
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white shadow-sm transition-transform hover:scale-110"
                aria-label="View Live Demo"
              >
                <FaExternalLinkAlt size={16} />
              </a>
            </div>

            <div className="relative mb-6 h-52 w-full overflow-hidden rounded-2xl">
              <Image
                src={project.PicUrl}
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                width={500}
                height={300}
              />
              <div className="absolute inset-0 bg-black/5 transition-colors group-hover:bg-black/20" />
            </div>

            <div className="flex flex-col flex-grow">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-xl font-bold text-primary capitalize">
                  {project.title}
                </h3>
              </div>
              
              <p className="mb-6 text-sm leading-relaxed text-secondary line-clamp-3">
                {project.description}
              </p>

              <div className="mt-auto flex flex-wrap gap-2">
                {project.technologies.map((tech, techIndex) => (
                  <div
                    key={techIndex}
                    className="flex items-center gap-1.5 rounded-full border border-neutral-200/50 bg-white/50 px-3 py-1.5 dark:border-zinc-700/50 dark:bg-zinc-800/50 transition-colors hover:border-primary/30"
                  >
                    {tech.icon}
                    <span className="text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Mobile links visible always */}
            <div className="mt-6 flex gap-4 md:hidden">
              <a
                href={project.liveLink}
                className="text-xs font-semibold text-primary underline underline-offset-4"
              >
                Live Demo
              </a>
              <a
                href={project.gitLink}
                className="text-xs font-semibold text-secondary underline underline-offset-4"
              >
                GitHub
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Projects
