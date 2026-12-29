import { useLayoutEffect, useRef, useState } from "react";

/** Both typefaces are fitted to the same visible glyph bounds, independently of font metrics. */
export default function FooterWordmark({ text }: { text: string }) {
  const base = useRef<SVGTextElement>(null);
  const alternate = useRef<SVGTextElement>(null);
  const [hovered, setHovered] = useState(false);
  const [fit, setFit] = useState({ base: "", alternate: "" });

  useLayoutEffect(() => {
    let active = true;
    const measure = () => {
      if (!active || !base.current || !alternate.current) return;
      const transform = (node: SVGTextElement) => {
        const box = node.getBBox();
        if (!box.width || !box.height) return "";
        const x = 1000 / box.width;
        const y = 185 / box.height;
        return `translate(${8 - box.x * x} ${8 - box.y * y}) scale(${x} ${y})`;
      };
      setFit({ base: transform(base.current), alternate: transform(alternate.current) });
    };
    measure();
    document.fonts.ready.then(measure);
    document.fonts.addEventListener("loadingdone", measure);
    return () => { active = false; document.fonts.removeEventListener("loadingdone", measure); };
  }, [text]);

  return (
    <span className="footer-wordmark" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <svg viewBox="0 0 1016 201" role="img" aria-label={text} className="block w-[86vw] max-w-[1400px] h-auto overflow-visible">
        <defs>
          <linearGradient id="footer-wordmark-shiny" x1="-1" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#d8d8d8" />
            <stop offset="32%" stopColor="#d8d8d8" />
            <stop offset="47%" stopColor="#6e6e6e" />
            <stop offset="50%" stopColor="#ffffff" />
            <stop offset="54%" stopColor="#4f4f4f" />
            <stop offset="68%" stopColor="#d8d8d8" />
            <stop offset="100%" stopColor="#d8d8d8" />
            <animateTransform attributeName="gradientTransform" type="translate" from="-1 0" to="1 0" dur="4s" repeatCount="indefinite" />
          </linearGradient>
        </defs>
        <g transform={fit.base} data-wordmark-face="base">
          <text ref={base} fontFamily="Inter, system-ui, sans-serif" fontWeight="900" fontSize="200" fill="url(#footer-wordmark-shiny)">
            {Array.from(text).map((letter, i) => <tspan key={i} style={{ opacity: hovered ? 0 : 1, transition: `opacity 250ms ease-out ${i * 25}ms` }}>{letter}</tspan>)}
          </text>
        </g>
        <g transform={fit.alternate} data-wordmark-face="alternate">
          <text ref={alternate} fontFamily="'Bodoni Moda', 'Times New Roman', serif" fontWeight="700" fontSize="200"
            fill="none" stroke="currentColor" strokeWidth="2.2" vectorEffect="non-scaling-stroke" strokeLinejoin="round">
            {Array.from(text).map((letter, i) => <tspan key={i} style={{ opacity: hovered ? 1 : 0, transition: `opacity 250ms ease-out ${i * 25}ms` }}>{letter}</tspan>)}
          </text>
        </g>
      </svg>
    </span>
  );
}
