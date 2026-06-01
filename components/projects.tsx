import Image from "next/image"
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
      <div className="py-10">
        <h2 className="text-2xl font-bold tracking-tight text-primary md:text-4xl">
          My Projects
        </h2>
        <p className="pt-4 text-sm text-secondary md:text-base">
          Here are some of the projects I've worked on. Each project showcases
          my skills and passion for software development. Feel free to explore
          and reach out if you have any questions or want to collaborate!
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-2">
        {ProjectItem.map((project, index) => (
          <div
            key={index}
            className="rounded-lg border border-gray-200 bg-white p-6 shadow-md transition-transform duration-200 hover:scale-105"
          >
            <Image
              src={project.PicUrl}
              alt={project.title}
              className="mb-4 h-32 w-full rounded-md object-cover"
              width={150}
              height={150}
            />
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
          </div>
        ))}
      </div>
    </>
  )
}

export default Projects
