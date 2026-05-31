import { motion } from "framer-motion";
import { MonitorSmartphone, LayoutDashboard, ShoppingCart, LayoutTemplate, RefreshCcw, Wrench } from "lucide-react";
import { useAudio } from "@/contexts/AudioContext";

const services = [
  {
    title: "Business Websites",
    description: "Professional, multi-page websites designed to establish credibility and convert visitors into clients.",
    icon: MonitorSmartphone,
  },
  {
    title: "Portfolio Websites",
    description: "Sleek, minimalist showcases for creatives and agencies to highlight their best work.",
    icon: LayoutDashboard,
  },
  {
    title: "E-Commerce Websites",
    description: "High-conversion online stores with secure checkout, inventory management, and seamless UX.",
    icon: ShoppingCart,
  },
  {
    title: "Landing Pages",
    description: "Laser-focused, single-page experiences optimized for marketing campaigns and lead generation.",
    icon: LayoutTemplate,
  },
  {
    title: "Website Redesign",
    description: "Modernizing outdated websites with fresh design, improved performance, and better architecture.",
    icon: RefreshCcw,
  },
  {
    title: "Website Maintenance",
    description: "Ongoing support, security updates, and performance optimization to keep your site running flawlessly.",
    icon: Wrench,
  },
];

export default function Services() {
  const { play } = useAudio();

  return (
    <section id="services" className="py-32 relative bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-sm font-bold tracking-[0.2em] text-primary uppercase mb-4"
          >
            Our Expertise
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold text-white mb-6"
          >
            Digital craftsmanship that drives results.
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            We combine strategic design with robust engineering to build tailored solutions for modern businesses.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => play("cardHover")}
              className="glass-card p-8 rounded-2xl group relative overflow-hidden cursor-default"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/10 group-hover:border-primary/30 transition-all duration-300">
                <service.icon className="w-7 h-7 text-white group-hover:text-primary transition-colors" />
              </div>

              <h4 className="text-xl font-bold text-white mb-3 font-display">{service.title}</h4>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
