"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export interface SleekLineCursorProps {
  friction?: number;
  trails?: number;
  size?: number;
  dampening?: number;
  tension?: number;
  className?: string;
}

interface NodeType {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface WaveOptions {
  phase?: number;
  offset?: number;
  frequency?: number;
  amplitude?: number;
}

interface LineOptions {
  spring: number;
}

class Wave {
  phase: number = 0;
  offset: number = 0;
  frequency: number = 0.001;
  amplitude: number = 1;
  private e: number = 0;

  constructor(options: WaveOptions = {}) {
    this.init(options);
  }

  init(options: WaveOptions): void {
    this.phase = options.phase || 0;
    this.offset = options.offset || 0;
    this.frequency = options.frequency || 0.001;
    this.amplitude = options.amplitude || 1;
  }

  update(): number {
    this.phase += this.frequency;
    this.e = this.offset + Math.sin(this.phase) * this.amplitude;
    return this.e;
  }

  value(): number {
    return this.e;
  }
}

class Node implements NodeType {
  x: number = 0;
  y: number = 0;
  vx: number = 0;
  vy: number = 0;
}

class Line {
  spring: number = 0;
  friction: number = 0;
  nodes: NodeType[] = [];

  constructor(
    options: LineOptions,
    config: { friction: number; size: number; dampening: number; tension: number },
    pos: { x: number; y: number }
  ) {
    this.init(options, config, pos);
  }

  init(
    options: LineOptions,
    config: { friction: number; size: number; dampening: number; tension: number },
    pos: { x: number; y: number }
  ): void {
    this.spring = options.spring + 0.1 * Math.random() - 0.02;
    this.friction = config.friction + 0.01 * Math.random() - 0.002;
    this.nodes = [];

    for (let n = 0; n < config.size; n++) {
      const t = new Node();
      t.x = pos.x;
      t.y = pos.y;
      this.nodes.push(t);
    }
  }

  update(
    config: { dampening: number; tension: number },
    pos: { x: number; y: number }
  ): void {
    let e = this.spring;
    let t = this.nodes[0];

    t.vx += (pos.x - t.x) * e;
    t.vy += (pos.y - t.y) * e;

    for (let i = 0, a = this.nodes.length; i < a; i++) {
      t = this.nodes[i];

      if (i > 0) {
        const n = this.nodes[i - 1];
        t.vx += (n.x - t.x) * e;
        t.vy += (n.y - t.y) * e;
        t.vx += n.vx * config.dampening;
        t.vy += n.vy * config.dampening;
      }

      t.vx *= this.friction;
      t.vy *= this.friction;
      t.x += t.vx;
      t.y += t.vy;
      e *= config.tension;
    }
  }

  draw(ctx: CanvasRenderingContext2D): void {
    let e: NodeType, t: NodeType;
    let n = this.nodes[0].x;
    let i = this.nodes[0].y;

    ctx.beginPath();
    ctx.moveTo(n, i);

    for (let a = 1, o = this.nodes.length - 2; a < o; a++) {
      e = this.nodes[a];
      t = this.nodes[a + 1];
      n = 0.5 * (e.x + t.x);
      i = 0.5 * (e.y + t.y);
      ctx.quadraticCurveTo(e.x, e.y, n, i);
    }

    if (this.nodes.length >= 2) {
      e = this.nodes[this.nodes.length - 2];
      t = this.nodes[this.nodes.length - 1];
      ctx.quadraticCurveTo(e.x, e.y, t.x, t.y);
    }
    ctx.stroke();
    ctx.closePath();
  }
}

export function SleekLineCursor({
  friction = 0.5,
  trails = 20,
  size = 50,
  dampening = 0.25,
  tension = 0.98,
  className,
}: SleekLineCursorProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let running = true;

    const config = {
      friction,
      trails,
      size,
      dampening,
      tension,
    };

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let lines: Line[] = [];

    const f = new Wave({
      phase: Math.random() * 2 * Math.PI,
      amplitude: 85,
      frequency: 0.0015,
      offset: 285,
    });

    function createLines(): void {
      lines = [];
      for (let e = 0; e < config.trails; e++) {
        lines.push(
          new Line(
            { spring: 0.4 + (e / config.trails) * 0.025 },
            config,
            pos
          )
        );
      }
    }

    function resizeCanvas(): void {
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    }

    function updatePosition(e: MouseEvent | TouchEvent): void {
      if ("touches" in e && e.touches.length > 0) {
        pos.x = e.touches[0].clientX;
        pos.y = e.touches[0].clientY;
      } else if (e instanceof MouseEvent) {
        pos.x = e.clientX;
        pos.y = e.clientY;
      }
    }

    function render(): void {
      if (!running || !ctx) return;

      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      ctx.globalCompositeOperation = "lighter";
      ctx.strokeStyle = `hsla(${Math.round(f.update())}, 50%, 50%, 0.2)`;
      ctx.lineWidth = 1;

      for (let t = 0; t < config.trails; t++) {
        const line = lines[t];
        if (line) {
          line.update(config, pos);
          line.draw(ctx);
        }
      }

      animId = window.requestAnimationFrame(render);
    }

    function onFirstMove(e: MouseEvent | TouchEvent): void {
      document.removeEventListener("mousemove", onFirstMove);
      document.removeEventListener("touchstart", onFirstMove);

      updatePosition(e);
      createLines();

      document.addEventListener("mousemove", updatePosition);
      document.addEventListener("touchmove", updatePosition);

      render();
    }

    function handleFocus(): void {
      if (!running) {
        running = true;
        render();
      }
    }

    function handleBlur(): void {
      running = true;
    }

    resizeCanvas();
    createLines();

    document.addEventListener("mousemove", onFirstMove);
    document.addEventListener("touchstart", onFirstMove);
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("focus", handleFocus);
    window.addEventListener("blur", handleBlur);

    render();

    return () => {
      running = false;
      if (animId) window.cancelAnimationFrame(animId);

      document.removeEventListener("mousemove", onFirstMove);
      document.removeEventListener("touchstart", onFirstMove);
      document.removeEventListener("mousemove", updatePosition);
      document.removeEventListener("touchmove", updatePosition);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("focus", handleFocus);
      window.removeEventListener("blur", handleBlur);
    };
  }, [friction, trails, size, dampening, tension]);

  return (
    <canvas
      ref={canvasRef}
      className={cn("pointer-events-none fixed inset-0 z-50", className)}
    />
  );
}

export default SleekLineCursor;
