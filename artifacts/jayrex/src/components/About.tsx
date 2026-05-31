import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-bold tracking-[0.2em] text-primary uppercase mb-4">
              Our Story
            </h2>
            <h3 className="text-4xl font-display font-bold text-white mb-6">
              Driven by design. <br/> Engineered for scale.
            </h3>
            
            <div className="space-y-6 text-muted-foreground leading-relaxed text-lg">
              <p>
                Jayrex Technologies was founded on a simple principle: every business deserves a digital presence that reflects the quality of their work.
              </p>
              <p>
                Led by Jayanth, CEO & Published Author, our team obsesses over the intersection of aesthetic design, seamless user experience, and robust technical performance. We don't just build websites; we craft digital assets that accelerate your business growth.
              </p>
              <p>
                From striking landing pages to complex AI-powered web applications, we treat every project with the same level of rigorous craftsmanship.
              </p>
            </div>
            
            <div className="mt-10 pt-10 border-t border-white/10 flex items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-display font-bold text-xl text-white">
                J.
              </div>
              <div>
                <h4 className="text-white font-bold text-lg">Jayanth</h4>
                <p className="text-primary text-sm font-medium tracking-wide">CEO & PUBLISHED AUTHOR</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-background/80 to-transparent z-10" />
              {/* Using a rich dark gradient as a placeholder for a majestic team/founder photo */}
              <div className="w-full h-full bg-gradient-to-br from-[#1a2235] to-[#0B0F19] flex items-center justify-center border border-white/5">
                <img 
                  src="/jx-logo.png" 
                  alt="JX Logo" 
                  className="w-40 h-40 opacity-20 grayscale"
                />
              </div>
            </div>
            
            {/* Floating stats card */}
            <div className="absolute -bottom-8 -left-8 glass-card p-6 rounded-2xl z-20 border border-white/10">
              <div className="text-4xl font-display font-bold text-primary mb-1">100%</div>
              <div className="text-sm font-medium text-white/80">Client Satisfaction</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
