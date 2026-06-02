"use client"

import Image from "next/image"
import { motion, useMotionValueEvent, useScroll } from "motion/react"
function Projects() {
  const ProjectItem = [
    {
      title: "Backend web application",
      description: "A web application built with Node.js and Express.",
      technologies: ["Node.js", "Express", "MongoDB"],
      liveLink: "https://github.com/yourusername/backend-web-app",
      gitLink: "https://github.com/yourusername/backend-web-app",
      PicUrl: "/anupam.jpeg",
    },
    {
      title: "Backend web application",
      description: "A web application built with Node.js and Express.",
      technologies: ["Node.js", "Express", "MongoDB"],
      liveLink: "https://github.com/yourusername/backend-web-app",
      gitLink: "https://github.com/yourusername/backend-web-app",
      PicUrl: "/anupam.jpeg",
    },
    {
      title: "Backend web application",
      description: "A web application built with Node.js and Express.",
      technologies: ["Node.js", "Express", "MongoDB"],
      liveLink: "https://github.com/yourusername/backend-web-app",
      gitLink: "https://github.com/yourusername/backend-web-app",
      PicUrl: "/anupam.jpeg",
    },
    {
      title: "Backend web application",
      description: "A web application built with Node.js and Express.",
      technologies: ["Node.js", "Express", "MongoDB"],
      liveLink: "https://github.com/yourusername/backend-web-app",
      gitLink: "https://github.com/yourusername/backend-web-app",
      PicUrl: "/anupam.jpeg",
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
                  {tech}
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
