import React from "react"

function Experience() {
  const experiences = [
    {
      title: "Junior Developer",
      company: "Cunard AI",
      duration: "Feb 2025 - Mar 2026",
      description: "Developing and maintaining web applications.",
      location: "London, England (Remote)",
      // CompanyUrl: "/anupam.jpeg",
      workContribution: {
        keyFeatures: [
          "Implemented responsive design",
          "Optimized application performance",
          "Collaborated with cross-functional teams",
        ],
      },
    },
    {
      title: "Frontend Developer",
      company: "Healthmudraa",
      duration: "Jan 2019 - Dec 2019",
      location: " Bangalore, Karnataka (Remote)",
      description: "Building user interfaces and improving user experience.",
      // CompanyUrl: "/another-anupam.jpeg",
      workContribution: {
        keyFeatures: [
          "Implemented responsive design",
          "Optimized application performance",
          "Collaborated with cross-functional teams",
        ],
      },
    },
  ]

  return (
    <section aria-labelledby="experience-heading">
      <h2
        id="experience-heading"
        className="mt-10 text-2xl font-medium tracking-tight text-primary md:text-2xl"
      >
        Experience
      </h2>
      {/* <p className="pt-4 text-sm text-secondary md:text-base">
        Here are some of the experiences I've gained throughout my career.
      </p> */}

      <div className="mt-6 space-y-3">
        {experiences.map((exp, index) => (
          <details
            key={index}
            className="group bg-card rounded-lg border border-gray-200 p-4 [&_summary::-webkit-details-marker]:hidden"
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
                <div className="flex flex-col">
                  <span className="text-xs text-gray-500">{exp.duration}</span>

                  <span className="text-xs text-gray-400">{exp.location}</span>
                </div>
                <svg
                  className="h-5 w-5 text-gray-400 transition-transform duration-200 group-open:rotate-180"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6 8l4 4 4-4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </summary>

            <div className="mt-3 border-t border-gray-100 pt-3">
              <p className="text-sm text-secondary">{exp.description}</p>

              {exp.workContribution?.keyFeatures && (
                <div className="mt-3">
                  <h4 className="text-sm font-medium text-primary">
                    Key contributions
                  </h4>
                  <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-secondary">
                    {exp.workContribution.keyFeatures.map((feature, fi) => (
                      <li key={fi}>{feature}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}

export default Experience
