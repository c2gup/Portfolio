import { cn } from "@/lib/utils"

export function Container({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-4xl bg-white px-4 py-2 sm:px-6 lg:px-8 dark:bg-black",
        className
      )}
    >
      {children}
    </div>
  )
}
