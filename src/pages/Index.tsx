import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";

// Components
import About from "./About";
import SelectedWorks from "./SelectedWorks";
import VectorBridge from "./VectorBridge";
import Footer from "./Footer";
import Contact from "./Contact";
import TestimonialBridge from "./TestimonialBridge";
import Navigation from "@/components/Navigation";
import TeamHorizontalScroll from "./TeamHorizontalScroll";
import Hero from "@/components/Hero";
import AnimatedLogo from "@/components/AnimatedLogo";
import GlobalLoader from "@/components/GlobalLoader";


const Index = () => {
  const [logoHidden, setLogoHidden] = useState(false);
  const { scrollY } = useScroll();
  const lastScrollY = useRef(0);
  const directionStart = useRef(0);
  const direction = useRef(0);
  useMotionValueEvent(scrollY, "change", (value) => {
    const nextDirection = Math.sign(value - lastScrollY.current);
    if (nextDirection && nextDirection !== direction.current) {
      direction.current = nextDirection;
      directionStart.current = lastScrollY.current;
    }
    if (value < 32) setLogoHidden(false);
    else if (Math.abs(value - directionStart.current) > 8) setLogoHidden(nextDirection > 0);
    lastScrollY.current = value;
  });
  const footerContainerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: footerContainerRef,
    offset: ["start end", "end end"]
  });


  // Create parallax effect: Footer starts higher up and moves to normal position as we scroll into it
  const footerY = useTransform(scrollYProgress, [0, 1], ["-50%", "0%"]);

  // Dynamic name logic
  const searchParams = new URLSearchParams(window.location.search);
  const rawName = searchParams.get("name") || "Rafael Monteiro";
  const decodedName = decodeURIComponent(rawName).toUpperCase();
  const lastName = decodedName.split(" ").pop() || "MONTEIRO";

  return (
    <div className="relative bg-[var(--surface-dark)] min-h-screen text-white overflow-clip selection:bg-[#4246ce] selection:text-white">
      <GlobalLoader />
      {/* Global Scroll Progress Bar removida para um visual mais premium e limpo */}
      <motion.button
        initial={false}
        animate={{ opacity: logoHidden ? 0 : 1, y: logoHidden ? -12 : 0 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        style={{ pointerEvents: logoHidden ? "none" : "auto" }}
        tabIndex={logoHidden ? -1 : 0}
        aria-hidden={logoHidden}
        className="fixed top-6 left-6 md:top-8 md:left-10 z-50 mix-blend-difference cursor-pointer focus:outline-none group"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Voltar ao topo"
      >
        <AnimatedLogo baseText={lastName} hoverText={decodedName} className="text-2xl md:text-4xl" />
      </motion.button>
      <Navigation />

      {/* Fixed background About section */}
      <div className="fixed inset-0 z-0 bg-[var(--surface-paper)] text-[var(--ink)]">
        <About />
      </div>

      <Hero name={decodeURIComponent(rawName)} />

      {/* Content stack */}
      <div className="relative z-20 w-full bg-transparent">
        <div id="about" className="h-screen w-full pointer-events-none" />

        <div id="work" className="bg-[var(--surface-paper)] text-[var(--ink)] relative z-20">
          <SelectedWorks />
        </div>

        <div id="team" className="bg-[var(--surface-paper)] text-[var(--ink)] relative z-20">
          <TeamHorizontalScroll />
        </div>

        <div className="bg-[var(--surface-paper)] text-[var(--ink)] relative z-20">
          <VectorBridge />
        </div>

        <div className="bg-[var(--surface-dark)] text-white relative z-20">
          <TestimonialBridge />
        </div>

        {/* Change contact layer to z-20 and relative so it scrolls normally OVER the footer */}
        <div id="contact" className="relative z-20 bg-[var(--surface-paper)] text-[var(--ink)]">
          <Contact />
        </div>
      </div>

      {/* Parallax Footer Reveal Stack */}
      <div ref={footerContainerRef} className="relative z-0 h-screen w-full overflow-hidden bg-[var(--surface-dark)] text-white">
        <motion.div style={{ y: footerY }} className="h-full w-full">
          <Footer />
        </motion.div>
      </div>
    </div>
  );
};

export default Index;