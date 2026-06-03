"use client"

import Image from "next/image"
import { motion } from "motion/react"
import { FaReact, FaNodeJs } from "react-icons/fa"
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
          icon: <FaReact size={16} />,
        },
        {
          name: "Node.js",
          icon: <FaNodeJs size={16} />,
        },
        {
          name: "Express",
          icon: <SiExpress size={16} />,
        },
        {
          name: "MongoDB",
          icon: <SiMongodb size={16} />,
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
          icon: <SiNextdotjs size={16} />,
        },
        {
          name: "E2B",
          icon: <TbTerminal2 size={16} />,
        },
        {
          name: "Node.js",
          icon: <FaNodeJs size={16} />,
        },
        {
          name: "Express",
          icon: <SiExpress size={16} />,
        },
        {
          name: "PostgreSQL",
          icon: <SiPostgresql size={16} />,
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
          icon: <FaReact size={16} />,
        },
        {
          name: "Node.js",
          icon: <FaNodeJs size={16} />,
        },
        {
          name: "Express",
          icon: <SiExpress size={16} />,
        },
        {
          name: "MongoDB",
          icon: <SiMongodb size={16} />,
        },
      ],
      liveLink: "https://pic-prism-my.vercel.app/",
      gitLink: "https://github.com/c2gup/PicStore",
      PicUrl: "/pic.png",
    },
  ]

  return (
    <>
      <div className="mt-10 mb-5">
        <h2 className="text-2xl font-medium tracking-tight text-primary md:text-2xl">
          Projects
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-2">
        {ProjectItem.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
              ease: "easeInOut",
            }}
            className="rounded-lg border border-gray-200 bg-white p-6 shadow-md transition-transform duration-200"
          >
            <div className="group">
              <Image
                src={project.PicUrl}
                alt={project.title}
                className="mb-4 h-32 w-full rounded-md object-cover transition duration-100 group-hover:blur-[3px]"
                width={150}
                height={150}
              />
            </div>
            <h3 className="text-lg font-semibold text-primary">
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-secondary">{project.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600"
                >
                  <div className="flex items-center gap-1">
                    {tech.icon} {tech.name}
                  </div>
                </span>
              ))}
            </div>
            <div className="mt-4 flex justify-between">
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-500 hover:underline"
              >
                Live Demo
              </a>
              <a
                href={project.gitLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-500 hover:underline"
              >
                GitHub
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  )
}

export default Projects
