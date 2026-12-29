import { motion, useInView, useReducedMotion } from "framer-motion";
import HeroTitle from "./HeroTitle";
import RevealText from "@/components/RevealText";
import Magnetic from "@/components/Magnetic";
import RotatingText from "./reactbits/RotatingText";
import { lazy, Suspense, useRef } from "react";
const LightPillar = lazy(() => import("./reactbits/LightPillar"));
const heroStatements = ["Direitos protegidos.", "Decisões mais seguras.", "Construímos estratégias.", "Interesses defendidos."];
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
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section);
  const reduced = useReducedMotion();
  return (
    <section ref={section} id="inicio" className="hero-editorial" aria-label="Apresentação do escritório">
      <div className="hero-light" aria-hidden="true">
        <Suspense fallback={null}><LightPillar topColor="#FF6500" bottomColor="#FF9A3C" lightMode mixBlendMode="multiply"
          quality="low" resolution={0.16} detail={2} intensity={1.1} glowAmount={0.004} rotationSpeed={0.12} pillarRotation={52}
          pillarWidth={2.4} pillarHeight={0.22} bloom={0} noiseIntensity={0.06} fade={0}
          interactive={false} clickPulse={true} idleShimmer intro={false} paused={!inView || !!reduced} /></Suspense>
      </div>
      <HeroTitle name={name} />

      <div className="hero-statue" aria-hidden="true">
        <Suspense fallback={<div className="hero-statue-placeholder" aria-hidden="true">§</div>}><JusticeStatue /></Suspense>
      </div>

      <motion.div className="hero-intro" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}>
        <h2>
          <RotatingText texts={heroStatements} effect="slide" rotationInterval={3200} staggerDuration={0.025}
            staggerFrom="first" animatePresenceMode="sync" mainClassName="hero-rotating" splitLevelClassName="hero-rotating-word"
            auto={inView && !reduced} />
        </h2>
        <p className="hero-intro-description">Consultoria e atuação jurídica com técnica,<br /> clareza e responsabilidade.</p>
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
          <a className="hero-button hero-button-secondary button-slide button-slide--light" href="https://wa.me/5511999990000" target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /><span>Falar no WhatsApp</span>
          </a>
        </Magnetic>
      </motion.div>
    </section>
  );
}
