import { motion } from "framer-motion";
import { Code2, Palette, Zap, Users } from "lucide-react";

const stats = [
  { value: "100%", label: "Client Satisfaction", icon: Users },
  { value: "50+", label: "Projects Delivered", icon: Code2 },
  { value: "3x", label: "Avg. Traffic Growth", icon: Zap },
  { value: "5★", label: "Design Quality", icon: Palette },
];

export default function About() {
  return (
    <section id="about" className="py-32 relative overflow-hidden bg-background">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Left — Story */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-bold tracking-[0.2em] text-primary uppercase mb-4">
              Our Story
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
              Driven by design. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-200">Built for growth.</span>
            </h3>

            <div className="space-y-5 text-muted-foreground leading-relaxed text-lg">
              <p>
                Jayrex Technologies was founded on a simple principle: every business deserves a digital presence that reflects the true quality of their work.
              </p>
              <p>
                Led by <span className="text-white font-semibold">Jayanth</span> — CEO & Published Author — we obsess over the intersection of aesthetic design, seamless user experience, and robust technical performance. We don't just build websites; we craft digital assets that accelerate business growth.
              </p>
              <p>
                From striking landing pages to complex AI-powered web applications, every project receives the same level of rigorous craftsmanship.
              </p>
            </div>

            {/* Founder card */}
            <div className="mt-10 pt-10 border-t border-white/10 flex items-center gap-5">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 border border-primary/30 flex items-center justify-center font-display font-bold text-2xl text-primary shrink-0">
                J
              </div>
              <div>
                <h4 className="text-white font-bold text-lg leading-none mb-1">Jayanth</h4>
                <p className="text-primary text-xs font-semibold tracking-widest uppercase">CEO & Published Author</p>
                <p className="text-muted-foreground text-sm mt-1">Founder of Jayrex Technologies</p>
              </div>
            </div>
          </motion.div>

          {/* Right — Stats grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-5"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-7 rounded-2xl flex flex-col gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/30 transition-all duration-300">
                  <stat.icon className="w-6 h-6 text-white group-hover:text-primary transition-colors" />
                </div>
                <div>
                  <div className="text-3xl font-display font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              </motion.div>
            ))}

            {/* Mission card spanning full width */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="col-span-2 relative rounded-2xl overflow-hidden border border-primary/20 p-6 bg-gradient-to-br from-primary/10 to-transparent"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
              <img src="/jx-logo.png" alt="JX" className="w-10 h-10 object-contain mb-3 opacity-80" />
              <p className="text-white font-medium leading-relaxed text-sm">
                "Helping businesses establish a powerful online presence through modern, high-performance websites."
              </p>
              <p className="text-primary text-xs font-semibold tracking-wider uppercase mt-3">— Our Mission</p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
