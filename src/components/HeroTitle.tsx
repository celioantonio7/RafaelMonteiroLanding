import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";

export default function HeroTitle({ name }: { name: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const visible = useInView(ref);
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [sizes, setSizes] = useState<number[]>([]);
  const word = index % 2 ? name.toUpperCase() : "ADVOGADO";
  const entrance = .75 + (word.length - 1) * .035;
  const beam = Math.max(1.8, word.length * .16);
  const shineStart = entrance + .15;
  const cycle = shineStart + beam + .35;

  useEffect(() => {
    if (!visible || reduced) return;
    const timer = window.setTimeout(() => setIndex(value => value + 1), cycle * 1000);
    return () => window.clearTimeout(timer);
  }, [index, cycle, visible, reduced]);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let live = true;
    const fit = () => {
      if (!live) return;
      const context = document.createElement("canvas").getContext("2d");
      if (!context) return;
      context.font = `900 100px ${getComputedStyle(element).fontFamily}`;
      context.fontKerning = "none";
      setSizes(["ADVOGADO", name.toUpperCase()].map(text => {
        const width = context.measureText(text).width - text.length * 3.5;
        return Math.min(element.clientWidth / width * 97, innerWidth * .154, innerHeight * .25, 300);
      }));
    };
    fit();
    document.fonts.ready.then(fit);
    const observer = new ResizeObserver(fit);
    observer.observe(element);
    window.addEventListener("resize", fit, { passive: true });
    return () => { live = false; observer.disconnect(); window.removeEventListener("resize", fit); };
  }, [name]);

  return <h1 ref={ref} className="hero-word hero-title">
    <span className="sr-only">Advogado {name}</span>
    <span className="hero-title-lines" aria-hidden="true">
      <AnimatePresence initial={false} mode="sync">
        <motion.span key={index} className="hero-title-run" data-word={word}
          style={{ fontSize: sizes[index % 2], "--shine-start": `${shineStart}s`, "--beam-time": `${beam}s`, animationPlayState: visible ? "running" : "paused" } as CSSProperties}>
          <span className="hero-title-letters">{Array.from(word).map((letter, i) =>
            <span className="hero-title-clip" key={i}>
              <motion.i initial={{ y: reduced ? 0 : "110%", rotate: reduced ? 0 : 9 }}
                animate={{ y: 0, rotate: 0 }} exit={{ y: reduced ? 0 : "-110%", rotate: reduced ? 0 : -9 }}
                transition={{ duration: reduced ? 0 : .75, delay: reduced ? 0 : i * .035, ease: [.22, 1, .36, 1] }}>
                {letter === " " ? "\u00a0" : letter}
              </motion.i>
            </span>
          )}</span>
          <span className="hero-title-beam">{word}</span>
        </motion.span>
      </AnimatePresence>
    </span>
  </h1>;
}
