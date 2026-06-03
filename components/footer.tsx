export default function Footer() {
  return (
    <footer className="mt-24">
      {/* Dashed border line on top */}
      <div className="mx-auto max-w-5xl px-6">
        <div className="border-t-2 border-dashed border-zinc-300 dark:border-zinc-700" />
      </div>

      <div className="mx-auto max-w-5xl px-6 py-8">
        <div className="flex flex-col items-center justify-between gap-4 text-sm text-zinc-500 dark:text-zinc-400 md:flex-row">
          <p>© {new Date().getFullYear()} Anupam Gupta</p>
          <p>Built with Next.js & ❤️</p>
        </div>
      </div>
    </footer>
  )
}
