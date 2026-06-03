"use client"

import Link from "next/link"
import {
  FaGithub,
  FaLinkedin,
  FaYoutube,
  FaInstagram,
  FaEnvelope,
} from "react-icons/fa"

import { RiTwitterXLine } from "react-icons/ri"

const navLinks = [
  "Home",
  "Work",
  "Blog",
  "Resume",
  "Projects",
  "Setup",
  "Terminal",
  "Books",
  "Movies",
]

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto max-w-5xl px-6 py-16">
        {/* Top Section */}
        <div className="grid gap-12 md:grid-cols-2">
          {/* Navigation */}
          <div>
            <h3 className="mb-6 text-sm font-semibold tracking-wider text-zinc-500 uppercase">
              Navigate
            </h3>

            <div className="grid grid-cols-3 gap-4">
              {navLinks.map((item) => (
                <Link
                  key={item}
                  href="/"
                  className="text-zinc-600 transition-colors hover:text-black dark:text-zinc-400 dark:hover:text-white"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="mb-6 text-sm font-semibold tracking-wider text-zinc-500 uppercase">
              Connect
            </h3>

            <div className="flex flex-wrap gap-3">
              <SocialIcon>
                <RiTwitterXLine />
              </SocialIcon>

              <SocialIcon>
                <FaLinkedin />
              </SocialIcon>

              <SocialIcon>
                <FaGithub />
              </SocialIcon>

              <SocialIcon>
                <FaYoutube />
              </SocialIcon>

              <SocialIcon>
                <FaInstagram />
              </SocialIcon>

              <SocialIcon>
                <FaEnvelope />
              </SocialIcon>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-12 border-t border-zinc-200 dark:border-zinc-800" />

        {/* Bottom Section */}
        <div className="flex flex-col items-center justify-between gap-4 text-sm text-zinc-500 md:flex-row">
          <p>© {new Date().getFullYear()} Your Name. All rights reserved.</p>

          <p>
            You're the{" "}
            <span className="font-semibold text-zinc-700 dark:text-zinc-300">
              33,772
            </span>
            th visitor
          </p>
        </div>
      </div>
    </footer>
  )
}

type SocialIconProps = {
  children: React.ReactNode
}

function SocialIcon({ children }: SocialIconProps) {
  return (
    <button className="flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-200 bg-white text-lg text-zinc-600 transition-all hover:-translate-y-1 hover:border-zinc-400 hover:text-black dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-white">
      {children}
    </button>
  )
}
