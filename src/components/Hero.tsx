import { motion } from "framer-motion";
import HeroTitle from "./HeroTitle";
import RevealText from "@/components/RevealText";
import Magnetic from "@/components/Magnetic";
import { lazy, Suspense } from "react";
const JusticeStatue = lazy(() => import("@/components/JusticeStatue"));
import "./Hero.css";

const metrics = [
  { value: "15+", label: "Anos" },
  { value: "850+", label: "Casos" },
  { value: "98%", label: "Satisfação" },
];

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" width="22" height="22">
      <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.3-4.7A8.5 8.5 0 1 1 20.5 11.7Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="m8.1 7.5 1.1-.3 1.2 2.3-.9 1c.7 1.5 1.7 2.5 3.2 3.2l1-.9 2.3 1.2-.3 1.1c-.2.8-1.1 1.1-1.9.9-3.3-.8-5.6-3.1-6.4-6.4-.2-.9.1-1.7.7-2.1Z" fill="currentColor" />
    </svg>
  );
}

export default function Hero({ name }: { name: string }) {
  return (
    <section id="inicio" className="hero-editorial" aria-label="Apresentação do escritório">
      <HeroTitle name={name} />

      <div className="hero-statue" aria-hidden="true">
        <Suspense fallback={<div className="hero-statue-placeholder" aria-hidden="true">§</div>}><JusticeStatue /></Suspense>
      </div>

      <motion.div className="hero-intro" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}>
        <h2><RevealText text="Estratégia jurídica." active delay={0.1} /><br /><RevealText className="hero-decision" text="Decisões mais seguras." active delay={0.2} /></h2>
      </motion.div>

      <motion.dl className="hero-metrics" aria-label="Escritório em números"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}>
        {metrics.map(({ value, label }) => (
          <div className="hero-metric" key={label}>
            <dt>{label}</dt>
            <dd><RevealText text={value} active delay={0.3} /></dd>
          </div>
        ))}
      </motion.dl>

      <motion.div className="hero-cta" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}>
        <Magnetic className="hero-cta-magnetic">
          <a className="hero-button hero-button-secondary" href="https://wa.me/5511999990000" target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /><span>Falar no WhatsApp</span>
          </a>
        </Magnetic>
      </motion.div>
    </section>
  );
}
