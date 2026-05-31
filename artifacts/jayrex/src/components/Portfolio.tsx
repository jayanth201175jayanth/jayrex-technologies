import { motion } from "framer-motion";
import { ExternalLink, CheckCircle2 } from "lucide-react";
import { useEffect, useRef } from "react";
import { useAudio } from "@/contexts/AudioContext";

export default function Portfolio() {
  const { play } = useAudio();
  const sectionRef = useRef<HTMLElement>(null);
  const revealed = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !revealed.current) {
          revealed.current = true;
          play("portfolioReveal");
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [play]);

  const handleExplore = (e: React.MouseEvent<HTMLAnchorElement>) => {
    play("portfolioActivation");
  };

  return (
    <section ref={sectionRef} id="portfolio" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-background" />
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-sm font-bold tracking-[0.2em] text-primary uppercase mb-4"
          >
            Flagship Project
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white"
          >
            FormSakthi AI.
          </motion.h3>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              FormSakthi is an AI-powered platform designed to simplify complex forms and paperwork through intelligent guidance and document assistance. A masterpiece of UX engineering.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                "AI-Powered Form Guidance",
                "Intelligent Document Assistance",
                "Proactive Error Prevention",
                "Seamless Mobile-First Experience",
              ].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-white/90">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span className="font-medium">{feature}</span>
                </li>
              ))}
            </ul>

            <a
              href="https://next-js-boilerplate--jayanthsankar7.replit.app/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleExplore}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-background font-bold hover:bg-gray-200 transition-colors duration-300 group"
            >
              Explore FormSakthi
              <ExternalLink className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: 10 }}
            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="order-1 lg:order-2 perspective-1000"
          >
            <div className="relative rounded-2xl overflow-hidden glass border border-white/10 shadow-2xl p-2">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-50 pointer-events-none z-10" />
              <div className="relative rounded-xl overflow-hidden aspect-[4/3]">
                <img
                  src="/formsakthi-preview.png"
                  alt="FormSakthi AI — Bureaucracy, Decoded"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
