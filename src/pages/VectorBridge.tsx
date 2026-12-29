import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { useMotionValue } from "framer-motion";
import SkillsPhilosophy from "./SkillsPhilosophy";

function ease(t: number): number {
  const p1x = .76, p2x = .24;
  const cx = 3 * p1x, bx = 3 * (p2x - p1x) - cx, ax = 1 - cx - bx;
  let s = t;
  for (let i = 0; i < 8; i++) {
    const dx = (3 * ax * s + 2 * bx) * s + cx;
    if (Math.abs(dx) < 1e-7) break;
    s -= (((ax * s + bx) * s + cx) * s - t) / dx;
  }
  return (3 - 2 * s) * s * s;
}

/** A single sticky viewport owns the bridge and scene: no fixed/absolute switches. */
export default function VectorBridge() {
  const section = useRef<HTMLElement>(null);
  const line = useRef<SVGPathElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const progress = useMotionValue(0);
  const appearance = useMotionValue(0);
  const [path, setPath] = useState("");
  const length = useRef(0);

  useEffect(() => {
    const measure = () => {
      const w = innerWidth, h = innerHeight;
      const radius = 1100 * w / 3000;
      const start = (1500 + 1100 * Math.cos(196 * Math.PI / 180)) * w / 3000;
      setPath(w < 1024 ? `M ${w / 2} -10 L ${w / 2} ${h / 2 - 110}` : `M ${start} 0 A ${radius} ${radius} 0 0 0 ${w / 2 - 170} ${h / 2}`);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  useEffect(() => { length.current = line.current?.getTotalLength() ?? 0; }, [path]);

  useLenis(() => {
    if (!section.current || !box.current || !inner.current) return;
    const h = innerHeight, w = innerWidth;
    const local = -section.current.getBoundingClientRect().top;
    const expansion = Math.max(0, Math.min(1, local / (h * 1.2)));
    const e = ease(expansion);
    appearance.set(expansion);
    const sx = 1 + e * (w / 340 - 1), sy = 1 + e * (h / 220 - 1);
    progress.set(Math.max(0, Math.min(1, (local - h * 1.2) / (h * 4))));
    // During the pinned experience these transforms stay constant.
    box.current.style.transform = `scale(${sx}, ${sy})`;
    inner.current.style.transform = `scale(${1 / sx}, ${1 / sy})`;
    box.current.style.opacity = local < -h * .35 ? "0" : "1";
    box.current.style.borderColor = `rgba(0,0,0,${Math.max(0, 1 - e * 2)})`;
    if (line.current) {
      line.current.style.strokeDasharray = `${length.current}`;
      line.current.style.strokeDashoffset = `${length.current * (1 - Math.max(0, Math.min(1, (local + h) / h)))}`;
      line.current.style.opacity = `${1 - e}`;
    }
  });

  return <section ref={section} className="relative bg-[var(--surface-paper)] text-[var(--ink)]" style={{ height: "620vh" }}>
    <div id="philosophy" style={{ position: "absolute", top: "120vh" }} />
    <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden" }}>
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }} aria-hidden="true">
        <path ref={line} d={path} fill="none" stroke="#000" strokeWidth="10" strokeLinecap="round" />
      </svg>
      <div ref={box} style={{ position: "absolute", top: "50%", left: "50%", width: 340, height: 220, marginLeft: -170, marginTop: -110, background: "var(--surface-paper)", border: "2px solid black", opacity: 0, overflow: "hidden", transformOrigin: "center" }}>
        <div ref={inner} style={{ position: "absolute", top: "50%", left: "50%", width: "100vw", height: "100vh", marginLeft: "-50vw", marginTop: "-50vh", transformOrigin: "center" }}>
          <SkillsPhilosophy progress={progress} appearance={appearance} />
        </div>
      </div>
    </div>
  </section>;
}
