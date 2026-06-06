"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"

import { RiTwitterXLine, RiVolumeUpFill } from "react-icons/ri"
import { MdOutlineEmail } from "react-icons/md"
import { VscGithub } from "react-icons/vsc"
import { SlSocialLinkedin, SlSocialInstagram } from "react-icons/sl"

const taglines = [
  "I build beautiful web experiences ✨",
  "Full stack developer & creative thinker 🚀",
  "Turning ideas into elegant code 💡",
  "Passionate about clean UI & great UX 🎨",
  "Open source enthusiast & lifelong learner 📚",
  "AI enthusiast exploring the future of tech 🤖",
]

function Me() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % taglines.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const icons = [
    {
      label: "X",
      href: "https://x.com/G2anupamGupta",
      Icon: RiTwitterXLine,
    },
    {
      label: "Email",
      href: "mailto:anupamgupta.cse@gmail.com",
      Icon: MdOutlineEmail,
    },
    {
      label: "GitHub",
      href: "https://github.com/c2gup",
      Icon: VscGithub,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/anupamc2/",
      Icon: SlSocialLinkedin,
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/anupam.gupta_c2/",
      Icon: SlSocialInstagram,
    },
  ]

  const playNamePronunciation = () => {
    const audio = new Audio("/pronunciation.mp3")
    audio.play()
  }

  return (
    <>
      <div className="flex gap-4">
        <div className="group relative cursor-pointer">
          <Image
            src="/dp.jpeg"
            alt="Anupam Gupta"
            width={100}
            height={100}
            className="h-28 w-20 rounded-md transition-transform duration-300 group-hover:scale-110"
          />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
              <Image
                src="/dp.jpeg"
                alt="Anupam Gupta"
                width={400}
                height={400}
                className="h-auto max-h-[80vh] w-auto max-w-[80vw] rounded-lg"
              />
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-medium tracking-tight text-primary md:text-3xl">
              Anupam Gupta
            </h1>
            <button
              onClick={playNamePronunciation}
              aria-label="Play name pronunciation"
              className="group relative flex items-center justify-center rounded p-1 hover:bg-accent/10"
            >
              <RiVolumeUpFill className="h-5 w-5 text-secondary transition-colors group-hover:text-primary" />
              <span className="pointer-events-none absolute -top-7 scale-0 rounded bg-gray-900 px-2 py-1 text-xs text-white transition-all group-hover:scale-100 dark:bg-gray-200 dark:text-gray-900">
                Pronounce
              </span>
            </button>
          </div>

          {/* Rotating tagline — single line, changes every 5s */}
          <div className="relative mt-1 h-7 max-w-lg overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={index}
                className="absolute inset-0 text-sm text-secondary md:text-base"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                {taglines[index]}
              </motion.p>
            </AnimatePresence>
          </div>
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
