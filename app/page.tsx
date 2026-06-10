import { Container } from "@/components/container"
import Experience from "@/components/exprience"
import Footer from "@/components/footer"
import Me from "@/components/me"
import Projects from "@/components/projects"

export const metadata = {
  title: "Anupam Gupta",
  description: "Welcome to the portfolio! Explore my projects and skills.",
}

export default function Page() {
  return (
    <div className="flex min-h-screen items-start justify-start">
      <Container className="min-h-screen p-4 md:pb-10 md:pt-20">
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
        <section id="projects" className="scroll-mt-20">
          <Projects />
        </section>
        <Footer />
      </Container>
    </div>
  )
}
