import { Container } from "@/components/container"

export const metadata = {
  title: "Anupam Gupta",
  description: "Welcome to the portfolio! Explore my projects and skills.",
}

export default function Page() {
  return (
    <div className="flex min-h-screen items-start justify-start  ">
      <Container className=" min-h-[200vh] p-4 md:pt-20 md:pd-10   ">
        <h1 className="text-2xl font-bold tracking-tight text-primary md:text-4xl">
          Hello there!
        </h1>
        <p className="text-secondary max-w-lg pt-4  text-sm md:text-base">
          I am a software developer with a passion for creating innovative
          solutions.
        </p>
      </Container>
    </div>
  )
}
