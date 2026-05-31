import { motion } from "framer-motion";
import { ExternalLink, CheckCircle2 } from "lucide-react";

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-32 relative overflow-hidden">
      {/* Background elements */}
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
                "Seamless Mobile-First Experience"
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
            <div className="relative rounded-2xl overflow-hidden glass border border-white/10 shadow-2xl p-2 transform-style-3d hover:rotate-y-[-5deg] hover:rotate-x-[5deg] transition-transform duration-700 ease-out">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-50" />
              <div className="relative rounded-xl overflow-hidden bg-background aspect-[4/3] border border-white/5 flex items-center justify-center">
                {/* Abstract visualization of the app */}
                <div className="w-full h-full p-8 flex flex-col gap-6 opacity-80">
                  <div className="w-full h-12 rounded-lg bg-white/5 animate-pulse" />
                  <div className="w-3/4 h-8 rounded-lg bg-white/5 animate-pulse delay-75" />
                  <div className="w-full h-full rounded-lg border border-white/10 bg-white/[0.02] flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.2)_0%,transparent_70%)]" />
                    <div className="text-4xl font-display font-bold text-white/50 tracking-widest">FORMSAKTHI</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
