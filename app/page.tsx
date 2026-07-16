import { Metadata } from "next"
import { Container } from "@/components/container"
import Experience from "@/components/experience"

import Me from "@/components/me"
import Projects from "@/components/projects"
import SetupSection from "@/components/setup-section"
import TechStack from "@/components/tech-stack"
import Education from "@/components/education"
import GithubActivity from "@/components/github-activity"

export const metadata: Metadata = {
  title: "Home",
  description:
    "Welcome to the portfolio of Anupam Gupta! Explore my projects, skills, and experience in software development.",
  alternates: {
    canonical: "https://www.anupamgupta.me",
  },
}

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Anupam Gupta",
    url: "https://www.anupamgupta.me",
    image: "https://www.anupamgupta.me/dp.jpeg",
    sameAs: [
      "https://github.com/c2gup",
      "https://www.linkedin.com/in/anupamc2/",
      "https://x.com/G2anupamGupta",
      "https://www.instagram.com/anupam.gupta_c2/",
    ],
    jobTitle: "Software Developer",
    worksFor: {
      "@type": "Organization",
      name: "Freelance",
    },
    description:
      "Software Developer passionate about building high-quality web applications and clean user interfaces.",
  }

  return (
    <div className="flex min-h-screen items-start justify-start">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Container className="min-h-screen p-4 md:pt-20 md:pb-10">
        {/* <h1 className="text-2xl font-bold tracking-tight text-primary md:text-4xl">
          Hello there!
        </h1>
        <p className="max-w-lg pt-4 text-sm text-secondary md:text-base">
          I am a software developer with a passion for creating innovative
          solutions.
        </p> */}

        <section id="about" className="scroll-mt-20">
          <Me />
        </section>
        <section id="experience" className="scroll-mt-20">
          <Experience />
        </section>
        <section id="tech-stack" className="scroll-mt-20">
          <TechStack />
        </section>
        <section id="projects" className="scroll-mt-20">
          <Projects />
        </section>
        <section id="setup" className="scroll-mt-20">
          <SetupSection />
        </section>
        <section id="education" className="scroll-mt-20">
          <Education />
        </section>
        <section id="github" className="scroll-mt-20">
          <GithubActivity />
        </section>
      </Container>
    </div>
  )
}
