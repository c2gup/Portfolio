"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

export interface CardSpotlightProps
  extends React.HTMLAttributes<HTMLDivElement> {
  gradientSize?: number;
  gradientColor?: string;
  gradientOpacity?: number;
  slotClassName?: string;
  children?: React.ReactNode;
}

export function CardSpotlight({
  children,
  className,
  slotClassName,
  gradientSize = 200,
  gradientColor = "rgba(120, 119, 198, 0.15)",
  gradientOpacity = 0.8,
  onMouseMove,
  onMouseLeave,
  ...props
}: CardSpotlightProps) {
  const [position, setPosition] = useState({
    x: -gradientSize * 10,
    y: -gradientSize * 10,
  });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setIsHovered(true);
    if (onMouseMove) onMouseMove(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsHovered(false);
    setPosition({
      x: -gradientSize * 10,
      y: -gradientSize * 10,
    });
    if (onMouseLeave) onMouseLeave(e);
  };

  return (
    <div
      className={cn(
        "group relative flex size-full overflow-hidden rounded-xl border border-neutral-200/80 bg-neutral-50/50 text-black dark:border-zinc-800 dark:bg-zinc-900/30 dark:text-white transition-all duration-300",
        className
      )}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      <div className={cn("relative z-10 w-full", slotClassName)}>
        {children}
      </div>
      <div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(${gradientSize}px circle at ${position.x}px ${position.y}px, ${gradientColor}, transparent 80%)`,
          opacity: isHovered ? gradientOpacity : 0,
        }}
      />
    </div>
  );
}

export default CardSpotlight;
