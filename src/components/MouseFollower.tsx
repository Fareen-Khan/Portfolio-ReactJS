import { useEffect } from "react";

const EASE = 0.15;
const SETTLE_PX = 0.1;

/**
 * Eases the --mouse-x / --mouse-y CSS variables towards the cursor; the
 * dotted spotlight in index.css reads them. The animation loop only runs
 * while the spotlight is catching up, and is skipped entirely for users
 * who prefer reduced motion.
 */
export function MouseFollower() {
  useEffect(() => {
    const root = document.documentElement.style;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let target = { x: 0, y: 0 };
    let current = { x: 0, y: 0 };
    let frame: number | null = null;

    const apply = () => {
      root.setProperty("--mouse-x", `${current.x}px`);
      root.setProperty("--mouse-y", `${current.y}px`);
    };

    const tick = () => {
      current = {
        x: current.x + (target.x - current.x) * EASE,
        y: current.y + (target.y - current.y) * EASE,
      };
      const settled =
        Math.abs(target.x - current.x) < SETTLE_PX && Math.abs(target.y - current.y) < SETTLE_PX;
      if (settled) current = { ...target };
      apply();
      frame = settled ? null : requestAnimationFrame(tick);
    };

    const onMouseMove = (e: MouseEvent) => {
      target = { x: e.clientX, y: e.clientY };
      if (reduceMotion.matches) {
        current = { ...target };
        apply();
      } else if (frame === null) {
        frame = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
