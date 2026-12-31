import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import "./RevealText.css";

/** Word wrappers preserve natural line breaks while letters enter in sequence. */
export default function RevealText({ text, className = "", active, delay = 0, amount = 0.65 }: {
  text: string;
  className?: string;
  active?: boolean;
  delay?: number;
  amount?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount });
  const reduced = useReducedMotion();
  const visible = active ?? inView;
  const letters = Array.from(text).length;
  const stagger = Math.min(0.035, 0.6 / Math.max(letters, 1));
  let position = 0;

  return (
    <span ref={ref} className={`reveal-text ${className}`} aria-label={text}>
      {text.split(/(\s+)/).map((word, wordIndex) => {
        if (/^\s+$/.test(word)) { position += word.length; return <span key={wordIndex} aria-hidden="true">{word}</span>; }
        return (
          <span key={wordIndex} className="reveal-word" aria-hidden="true">
            {Array.from(word).map((letter, index) => {
              const order = position++;
              return <motion.span key={index} className="reveal-letter"
                initial={reduced ? false : { opacity: 0, y: "0.8em", rotateX: -35 }}
                animate={visible || reduced ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: "0.8em", rotateX: -35 }}
                transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : delay + order * stagger, ease: [0.16, 1, 0.3, 1] }}>
                {letter}
              </motion.span>;
            })}
          </span>
        );
      })}
    </span>
  );
}
