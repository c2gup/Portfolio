import Image from "next/image"

import { RiTwitterXLine } from "react-icons/ri"
import { MdOutlineEmail } from "react-icons/md"
import { VscGithub } from "react-icons/vsc"
import { SlSocialLinkedin, SlSocialInstagram } from "react-icons/sl"

function Me() {
  const icons = [
    {
      label: "X",
      href: "https://x.com/your-username",
      Icon: RiTwitterXLine,
    },
    {
      label: "Email",
      href: "mailto:anupam@example.com",
      Icon: MdOutlineEmail,
    },
    {
      label: "GitHub",
      href: "https://github.com/your-username",
      Icon: VscGithub,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/your-linkedin",
      Icon: SlSocialLinkedin,
    },
    {
      label: "Instagram",
      href: "https://instagram.com/your-instagram",
      Icon: SlSocialInstagram,
    },
  ]

  return (
    <>
      <div className="flex gap-4">
        <div>
          <Image
            src="/anupam.jpeg"
            alt="Anupam Gupta"
            width={100}
            height={100}
            className="rounded-full"
          />
        </div>

        <div className="">
          <h1 className="text-xl font-medium tracking-tight text-primary md:text-3xl">
            Anupam Gupta
          </h1>
          <p className="max-w-lg pt-1 text-sm text-secondary md:text-base">
            I am a software developer with a passion for creating innovative
            solutions.
          </p>
        </div>
      </div>

      <div className="mt-2 flex gap-2">
        {icons.map((ic, ind) => {
          return (
            <a
              key={ind}
              href={ic.href}
              aria-label={ic.label}
              className="group relative flex items-center justify-center rounded p-1 hover:bg-accent/10"
              target={ic.href.startsWith("http") ? "_blank" : undefined}
              rel={
                ic.href.startsWith("http") ? "noopener noreferrer" : undefined
              }
            >
              {/* fixed-size container to normalize icon sizes */}
              <span className="flex h-5 w-5 items-center justify-center">
                <ic.Icon className="h-full w-full text-secondary transition-colors group-hover:text-primary" />
              </span>

              {/* tooltip (handles light/dark) */}
              <span className="pointer-events-none absolute -top-7 scale-0 rounded bg-gray-900 px-2 py-1 text-xs text-white transition-all group-hover:scale-100 dark:bg-gray-200 dark:text-gray-900">
                {ic.label}
              </span>
            </a>
          )
        })}
      </div>
    </>
  )
}

export default Me
