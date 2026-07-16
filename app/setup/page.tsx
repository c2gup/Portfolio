import { Metadata } from "next"
import { Container } from "@/components/container"
import SetupClient from "@/components/setup-client"

export const metadata: Metadata = {
  title: "Setup & Gadgets",
  description:
    "Explore Anupam Gupta's development environment, VS Code editor config, AI assistant settings, and physical hardware gadgets.",
  alternates: {
    canonical: "https://www.anupamgupta.me/setup",
  },
}

export default function SetupPage() {
  return (
    <div className="flex min-h-screen items-start justify-start">
      <Container className="min-h-screen p-4 md:pt-20 md:pb-10">
        <SetupClient />
      </Container>
    </div>
  )
}
