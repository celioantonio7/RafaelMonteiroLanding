import { motion, useScroll, useVelocity, useSpring, useMotionValue, useAnimationFrame, useTransform, useInView, useReducedMotion } from "framer-motion";
import { useRef, type CSSProperties } from "react";
import { BriefcaseBusiness, Headphones, Zap, Star } from "lucide-react";
import RevealText from "@/components/RevealText";
import "./DynamicTestimonials.css";

type Review = { author: string; role: string; text: string; portrait: number; featured?: boolean };
const reviews: Review[] = [
  { author: "Ricardo Gomes", role: "Empresário", portrait: 0, featured: true, text: "Fui atendido com clareza desde a primeira conversa. Recebi orientações objetivas sobre os próximos passos da minha empresa." },
  { author: "Patrícia Alves", role: "Gestora de negócios", portrait: 1, text: "Uma conversa tranquila, com atenção aos detalhes e explicações que fizeram sentido para a nossa realidade." },
  { author: "Roberto Nunes", role: "Empreendedor", portrait: 2, text: "Atendimento cuidadoso e comunicação direta. Consegui entender as opções antes de tomar uma decisão." },
  { author: "Carlos Mendes", role: "Comerciante", portrait: 3, text: "Gostei da organização do atendimento e da disponibilidade para esclarecer minhas dúvidas sobre o contrato." },
  { author: "Mariana Costa", role: "Diretora financeira", portrait: 4, text: "A orientação preventiva ajudou nossa equipe a enxergar pontos importantes que ainda não tínhamos considerado." },
  { author: "Ana Paula", role: "Profissional autônoma", portrait: 5, text: "Me senti ouvida em todas as etapas. O cuidado em explicar cada caminho trouxe mais segurança para seguir em frente." },
];
const baseColumns: (Review | null)[][] = [
  [reviews[0], reviews[3], reviews[4], reviews[2], reviews[1], reviews[5]],
  [reviews[1], reviews[4], reviews[5], reviews[3], reviews[2], reviews[0]],
  [reviews[2], reviews[5], null, reviews[1], reviews[3], reviews[4]],
];
const wrap = (value: number) => ((((value + 50) % 50) + 50) % 50) - 50;

function Stars() {
  return <span className="review-stars" aria-label="5 de 5 estrelas">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={15} fill="currentColor" strokeWidth={0} aria-hidden="true" />)}</span>;
}
function GoogleMark() {
  return <span className="review-google" aria-label="Layout inspirado no Google">G</span>;
}
function ReviewCard({ review }: { review: Review }) {
  const portrait: CSSProperties = {
    backgroundImage: `url(${import.meta.env.BASE_URL}review-personas.webp)`,
    backgroundPosition: `${(review.portrait % 3) * 50}% ${Math.floor(review.portrait / 3) * 100}%`,
  };
  return (
    <article className={`review-card ${review.featured ? "review-card-featured" : ""}`}>
      <header className="review-person">
        <span className="review-avatar" style={portrait} role="img" aria-label={`Retrato fictício de ${review.author}`} />
        <div className="review-person-info"><h3>{review.author}</h3><p>{review.role}</p><Stars /></div>
        <GoogleMark />
      </header>
      <p className="review-quote">“{review.text}”</p>
      {review.featured && <div className="review-services">
        <span><BriefcaseBusiness size={19} aria-hidden="true" />Direito<br />empresarial</span>
        <span><Headphones size={19} aria-hidden="true" />Atendimento<br />consultivo</span>
        <span><Zap size={19} aria-hidden="true" />Comunicação<br />clara</span>
      </div>}
      <span className="review-example">Personagem e avaliação fictícios</span>
    </article>
  );
}
function SummaryCard() {
  return <article className="review-card review-summary"><strong>5,0</strong><Stars /><p>Avaliação ilustrativa</p><span>Modelo de demonstração</span></article>;
}

export default function DynamicTestimonials() {
  const containerRef = useRef<HTMLElement>(null);
  const visible = useInView(containerRef, { amount: 0.15 });
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const position = useMotionValue(0);
  useAnimationFrame((_, delta) => {
    if (!visible || reduced) return;
    // Keep the original idle drift; only reduce and cap the scroll acceleration.
    const boost = Math.max(-0.025, Math.min(velocity.get() * 0.00002, 0.025));
    position.set(position.get() + (0.05 + boost) * Math.min(delta, 40) / 16);
  });
  const up = useTransform(position, (v) => `${wrap(-v)}%`);
  const down = useTransform(position, (v) => `${wrap(v)}%`);

  return (
    <section ref={containerRef} className="reviews-section" aria-label="Depoimentos de demonstração">
      <header className="reviews-heading">
        <p className="reviews-eyebrow"><RevealText text="Testemunhos" /></p>
        <h2><RevealText text="Confiança de quem" /><br /><RevealText text="já foi atendido" delay={0.1} /></h2>
      </header>
      <div className="reviews-window">
        <div className="reviews-columns">
          {baseColumns.map((column, columnIndex) => (
            <motion.div className="reviews-column" data-review-column={columnIndex} key={columnIndex} style={{ y: columnIndex === 1 ? down : up }}>
              {[...column, ...column].map((review, index) => (
                <div className="review-slot" key={index} aria-hidden={index >= column.length ? true : undefined}>
                  {review ? <ReviewCard review={review} /> : <SummaryCard />}
                </div>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
