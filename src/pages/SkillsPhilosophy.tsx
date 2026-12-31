import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useMotionValueEvent, useReducedMotion, useTransform, useAnimationControls, motion, type MotionValue } from "framer-motion";
import RevealText from "@/components/RevealText";
import "./SkillsPhilosophy.css";

const lawyers = [
  { name: "Dr. Rafael Monteiro", initials: "RM", image: "t1.webp", specialty: "Sócio-fundador", color: "#8c795a", facts: ["Sócio-fundador", "Contencioso corporativo", "Visão estratégica", "Mais de 15 anos de atuação em contencioso de alta complexidade corporativa.", "Estratégia jurídica alinhada ao cenário e aos interesses de cada cliente."] },
  { name: "Dra. Helena Valença", initials: "HV", image: "t2.webp", specialty: "Direito Empresarial", color: "#525f67", facts: ["Sócia — Direito Empresarial", "Fusões e aquisições", "Análise técnica e planejamento", "Especialista em fusões, aquisições e estruturação societária.", "Estruturação societária com atenção aos riscos e às oportunidades do negócio."] },
  { name: "Dr. Arthur Lemos", initials: "AL", image: "t3.webp", specialty: "Contratos", color: "#746d58", facts: ["Responsável de Contratos", "Segurança contratual", "Prevenção e precisão", "Foco rigoroso na mitigação de riscos estruturais e segurança jurídica para grandes contas.", "Contratos claros e bem estruturados para proteger relações de longo prazo."] },
  { name: "Dra. Beatriz Alcântara", initials: "BA", image: "t4.webp", specialty: "Direito Civil", color: "#66576b", facts: ["Associada Sênior — Direito Civil", "Conflitos patrimoniais", "Diálogo e negociação", "Atuação na resolução de conflitos patrimoniais e negociações de alta complexidade.", "Caminhos jurídicos para decisões patrimoniais mais seguras."] },
];
const labels = ["Atuação", "Especialidade", "Abordagem", "Sobre", "Foco"];

function DifferenceBubble({ active, row }: { active: number; row: number }) {
  const [displayed, setDisplayed] = useState(active);
  const [fading, setFading] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (active === displayed) { setFading(false); return; }
    if (reduced) { setDisplayed(active); return; }
    setFading(true);
    const timer = window.setTimeout(() => { setDisplayed(active); setFading(false); }, 220 + row * 40);
    return () => window.clearTimeout(timer);
  }, [active, displayed, reduced, row]);
  return <div className={`difference-bubble-text${fading ? " is-changing" : ""}`}>
    <small>{labels[row]}</small><p>{lawyers[displayed].facts[row]}</p>
  </div>;
}

export default function SkillsPhilosophy({ progress, appearance }: { progress: MotionValue<number>; appearance: MotionValue<number> }) {
  const [active, setActive] = useState(0);
  const [size, setSize] = useState({ width: 1440, height: 900 });
  const root = useRef<HTMLElement>(null);
  const lockedUntil = useRef(0);
  const activeRef = useRef(0);
  const reduced = useReducedMotion();
  const [entered, setEntered] = useState(false);
  const portraitPulse = useAnimationControls();
  const entrance = useTransform(appearance, [.75, 1], [0, 1]);
  const departure = useTransform(progress, [.94, 1], [0, 1]);
  const sceneOpacity = useTransform(() => entrance.get() * (1 - departure.get()));
  const sceneY = useTransform(() => reduced ? 0 : (1 - entrance.get()) * 20 - departure.get() * 60);
  const headingY = useTransform(() => reduced ? 0 : (1 - entrance.get()) * 16 - departure.get() * 40);
  const lineDraw = useTransform(appearance, [.8, 1], [0, 1]);
  useMotionValueEvent(appearance, "change", value => { if (value > .8) setEntered(true); });
  useEffect(() => {
    if (!reduced) portraitPulse.start({ scale: [1, 1.12, 1], transition: { duration: .6, ease: "easeInOut" } });
  }, [active, reduced, portraitPulse]);
  const choose = (index: number) => { activeRef.current = index; setActive(index); };
  useMotionValueEvent(progress, "change", value => {
    if (value > .003) setEntered(true);
    if (performance.now() < lockedUntil.current) return;
    const current = activeRef.current;
    // Small deadband prevents repeated swaps when a wheel/touch gesture settles at a boundary.
    if (value >= (current + 1) / 4 + .008 || value < current / 4 - .008)
      choose(Math.min(3, Math.max(0, Math.floor(value * 4))));
  });
  useLayoutEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setSize({ width: entry.contentRect.width, height: entry.contentRect.height }));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const { width: w, height: h } = size;
  const mobile = w < 900;
  const nx = w * (mobile ? .27 : .5), ny = h * (mobile ? .8 : .62);
  const radius = mobile ? 48 : 75;
  const tile = mobile ? w * .4 : Math.min(260, w * .18);
  const cx = w * (mobile ? .54 : .66), cy = ny - tile / 2;
  const bw = mobile ? w - 32 : Math.min(320, w * .24);
  const heights = mobile ? [43, 43, 43, 68, 68] : [54, 54, 54, 92, 92];
  const gap = mobile ? 6 : 14;
  const total = heights.reduce((a, b) => a + b, 0) + gap * 4;
  const bx = mobile ? 16 : w * .33 - bw;
  const start = mobile ? h * .23 : ny - total / 2;
  const tops = heights.map((_, index) => start + heights.slice(0, index).reduce((a, b) => a + b, 0) + gap * index);
  const current = lawyers[active];

  return <section ref={root} className="difference-experience" data-stage={active} aria-label="Diferenciais e atuação da equipe">
    <div className="difference-heading-position">
      <motion.header className="difference-heading" style={{ opacity: sceneOpacity, y: headingY }}>
        <p><RevealText text="Diferenciais" active={entered} /></p>
        <h2><RevealText text="Seu próximo passo merece" active={entered} delay={.08} /><br className="difference-mobile-break" /> <RevealText text="uma decisão segura." active={entered} delay={.18} /></h2>
      </motion.header>
    </div>
    <motion.div className="difference-scene" style={{ opacity: sceneOpacity, y: sceneY }}>

    <svg className="difference-connections" viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      {!mobile && tops.map((top, i) => {
        const x = bx + bw, y = top + heights[i] / 2, end = nx - radius, mid = (x + 22 + end) / 2;
        return <g key={i}><motion.path style={{ pathLength: reduced ? 1 : lineDraw }} d={`M ${end} ${ny} C ${mid} ${ny}, ${mid} ${y}, ${x + 22} ${y} H ${x}`} /><circle cx={x} cy={y} r="2.5" /></g>;
      })}
      {mobile && <g><motion.path style={{ pathLength: reduced ? 1 : lineDraw }} d={`M ${nx} ${ny - radius} C ${nx} ${ny - 120}, ${w / 2} ${tops[4] + heights[4] + 60}, ${w / 2} ${tops[4] + heights[4] + 6}`} /><circle cx={w / 2} cy={tops[4] + heights[4] + 6} r="3" /></g>}
      <motion.path style={{ pathLength: reduced ? 1 : lineDraw }} d={mobile ? `M ${nx + radius} ${ny} L ${cx} ${ny}` : `M ${nx + radius} ${ny} C ${nx + 140} ${ny}, ${cx - 80} ${ny}, ${cx} ${ny}`} />
      {!mobile && <circle cx={cx} cy={ny} r="3" />}
    </svg>
    {labels.map((label, i) => <div key={label} className="difference-bubble" style={{ left: bx, top: tops[i], width: bw, height: heights[i] }}>
      <DifferenceBubble active={active} row={i} />
    </div>)}
    <div className="difference-node" style={{ left: nx, top: ny, width: radius * 2, height: radius * 2 }}>
      <div className="difference-halo" aria-hidden="true" /><div className="difference-node-disc" />
      <motion.div className="difference-portraits" animate={portraitPulse}>{lawyers.map((lawyer, i) => <img key={lawyer.image} src={`${import.meta.env.BASE_URL}${lawyer.image}`} alt={i === active ? lawyer.name : ""} aria-hidden={i !== active} style={{ opacity: i === active ? 1 : 0, transform: `scale(${i === active ? 1.02 : .96})` }} />)}</motion.div>
    </div>
    <span className="difference-count" style={{ left: mobile ? 20 : cx, top: mobile ? h * .93 : cy - 30 }}>0{active + 1} / 04 · {current.initials}</span>
    <div className="difference-deck" style={{ left: cx, top: cy, width: tile, height: tile }}>
      {lawyers.map((lawyer, i) => <article className="difference-tile" key={lawyer.name} aria-hidden={i !== active}
        style={{ opacity: i === active ? 1 : 0, transform: `translateY(${reduced ? 0 : (i - active) * (mobile ? 30 : 40)}px) scale(${i === active || mobile ? 1 : .9})` }}>
        <div className="difference-monogram" style={{ color: "var(--accent-warm)" }} aria-hidden="true">{lawyer.initials}</div>
        <h3>{lawyer.name}</h3><p>{lawyer.specialty}</p>
      </article>)}
    </div>
    <button className="difference-next button-slide button-slide--accent" style={{ left: w * .5 - 22, top: h * (mobile ? .93 : .9) - 22 }} aria-label="Ver próximo advogado"
      onClick={() => { lockedUntil.current = performance.now() + 2500; choose((activeRef.current + 1) % 4); }}>›</button>
    </motion.div>
    <div className="difference-progress" aria-hidden="true"><motion.div style={{ scaleX: progress }} /></div>
  </section>;
}
