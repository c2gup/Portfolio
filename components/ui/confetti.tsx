"use client";

import React, { useEffect } from "react";
import confetti, { Options as ConfettiOptions } from "canvas-confetti";

export interface ConfettiButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  options?: ConfettiOptions;
  children?: React.ReactNode;
}

/**
 * Trigger a confetti burst at a specific origin or event coordinate.
 */
export function fireConfetti(
  options?: ConfettiOptions,
  event?: MouseEvent | React.MouseEvent
) {
  let origin = options?.origin;

  if (!origin && event) {
    origin = {
      x: event.clientX / window.innerWidth,
      y: event.clientY / window.innerHeight,
    };
  }

  confetti({
    particleCount: 50,
    spread: 70,
    startVelocity: 30,
    origin: origin || { x: 0.5, y: 0.5 },
    colors: ["#a855f7", "#ec4899", "#3b82f6", "#10b981", "#f59e0b", "#ef4444"],
    ...options,
  });
}

/**
 * Reusable Confetti Button component (Inspira UI style).
 */
export function ConfettiButton({
  options,
  children,
  onClick,
  ...props
}: ConfettiButtonProps) {
  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 50,
      spread: 70,
      origin: { x, y },
      colors: ["#a855f7", "#ec4899", "#3b82f6", "#10b981", "#f59e0b", "#ef4444"],
      ...options,
    });

    if (onClick) {
      onClick(event);
    }
  }

  return (
    <button onClick={handleClick} {...props}>
      {children}
    </button>
  );
}

/**
 * Global Confetti Listener that triggers confetti burst when any link or button is clicked.
 */
export function GlobalConfettiListener() {
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactiveEl = target.closest(
        "button, a, [role='button'], [role='link'], input[type='submit'], input[type='button']"
      );

      if (interactiveEl) {
        fireConfetti(
          {
            particleCount: 50,
            spread: 75,
            startVelocity: 35,
            origin: {
              x: e.clientX / window.innerWidth,
              y: e.clientY / window.innerHeight,
            },
          },
          e
        );
      }
    }

    window.addEventListener("click", handleClick, { capture: true });
    return () => {
      window.removeEventListener("click", handleClick, { capture: true });
    };
  }, []);

  return null;
}

export default confetti;
