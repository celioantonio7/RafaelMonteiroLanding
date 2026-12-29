import { useRef, type ReactNode, type PointerEvent } from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";

/** Adds pointer attraction on a separate layer, preserving the child's animations. */
export default function Magnetic({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();
  const x = useSpring(0, { stiffness: 220, damping: 20, mass: 0.4 });
  const y = useSpring(0, { stiffness: 220, damping: 20, mass: 0.4 });

  const reset = () => { x.set(0); y.set(0); };
  const move = (event: PointerEvent<HTMLSpanElement>) => {
    if (reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches || event.pointerType !== "mouse" || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (event.target instanceof Element && event.target.closest(":disabled")) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    // Subtract the current translation so the attraction has a stable origin.
    x.set(Math.max(-10, Math.min(10, (event.clientX - rect.left + x.get() - rect.width / 2) * 0.18)));
    y.set(Math.max(-8, Math.min(8, (event.clientY - rect.top + y.get() - rect.height / 2) * 0.18)));
  };

  return (
    <motion.span ref={ref} data-magnetic className={`inline-flex w-fit ${className}`}
      style={{ x, y }} onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset} onBlur={reset}>
      {children}
    </motion.span>
  );
}
