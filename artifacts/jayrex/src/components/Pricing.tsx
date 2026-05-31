import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useAudio } from "@/contexts/AudioContext";

const plans = [
  {
    name: "Starter",
    price: "₹2,999",
    description: "Perfect for small businesses establishing their first online presence.",
    features: [
      "Up to 3 Pages",
      "Mobile Responsive Design",
      "Contact Form Integration",
      "WhatsApp Chat Button",
      "Free Deployment & Setup",
      "Basic SEO Setup",
    ],
    highlighted: false,
  },
  {
    name: "Business",
    price: "₹4,999",
    description: "The ideal package for growing companies needing a professional showcase.",
    features: [
      "Up to 7 Pages",
      "Premium Custom Design",
      "Advanced SEO Optimization",
      "Google Maps Integration",
      "Social Media Links",
      "Performance Optimization",
      "Priority Email Support",
    ],
    highlighted: true,
  },
  {
    name: "Custom",
    price: "Let's Talk",
    description: "Complex web applications, E-commerce, and bespoke digital platforms.",
    features: [
      "Unlimited Pages",
      "Complex Custom Logic",
      "E-Commerce Functionality",
      "CMS Integration",
      "Third-party API Integrations",
      "Custom Animations",
      "24/7 Dedicated Support",
    ],
    highlighted: false,
  },
];

export default function Pricing() {
  const { play } = useAudio();

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    play("buttonClick");
    const element = document.querySelector(href);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section id="pricing" className="py-32 relative bg-background border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-sm font-bold tracking-[0.2em] text-primary uppercase mb-4"
          >
            Transparent Pricing
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold text-white mb-6"
          >
            Invest in your digital growth.
          </motion.h3>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              onMouseEnter={() => play("cardHover")}
              className={`relative rounded-3xl p-8 cursor-default ${
                plan.highlighted
                  ? "bg-card border-2 border-primary/50 shadow-[0_0_40px_rgba(201,168,76,0.15)] lg:-translate-y-4"
                  : "bg-white/5 border border-white/10"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider rounded-full">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <h4 className="text-xl font-bold text-white mb-2">{plan.name}</h4>
                <p className="text-muted-foreground text-sm h-10">{plan.description}</p>
              </div>

              <div className="mb-8">
                <span className="text-4xl font-display font-bold text-white">{plan.price}</span>
                {plan.price !== "Let's Talk" && (
                  <span className="text-muted-foreground ml-2">/project</span>
                )}
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 shrink-0 ${plan.highlighted ? "text-primary" : "text-white/50"}`} />
                    <span className="text-white/80 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, "#contact")}
                className={`block w-full py-4 text-center rounded-xl font-bold transition-all duration-300 ${
                  plan.highlighted
                    ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(201,168,76,0.3)]"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                Choose {plan.name}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
