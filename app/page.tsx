import { Container } from "@/components/container"

export const metadata = {
  title: "Anupam Gupta",
  description: "Welcome to the portfolio! Explore my projects and skills.",
}

export default function Page() {
  return (
    <div className="flex min-h-svh">
      <Container className="h-screen">
        <h1 className="text-2xl font-bold tracking-tight text-primary md:text-4xl">
          Hello there!
        </h1>
        <p>
          I am a software developer with a passion for creating innovative
          solutions.
        </p>
      </Container>
    </div>
  )
}
