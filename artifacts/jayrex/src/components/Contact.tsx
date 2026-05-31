import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MessageCircle, Send, CheckCircle2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAudio } from "@/contexts/AudioContext";

const formSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  businessName: z.string().min(2, "Business name is required"),
  email: z.string().email("Invalid email address"),
  whatsapp: z.string().min(10, "Valid WhatsApp number required"),
  projectType: z.string().min(1, "Please select a project type"),
  budget: z.string().min(1, "Please select a budget"),
  details: z.string().min(10, "Please provide more details"),
});

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { play } = useAudio();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      businessName: "",
      email: "",
      whatsapp: "",
      projectType: "",
      budget: "",
      details: "",
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    play("formSuccess");

    const subject = encodeURIComponent(
      `New Project Inquiry — ${values.projectType.charAt(0).toUpperCase() + values.projectType.slice(1)} from ${values.businessName}`
    );
    const body = encodeURIComponent(
      `Hi Jayrex Technologies,\n\nYou have a new project inquiry:\n\n` +
      `Name: ${values.fullName}\n` +
      `Business: ${values.businessName}\n` +
      `Email: ${values.email}\n` +
      `WhatsApp: ${values.whatsapp}\n` +
      `Project Type: ${values.projectType}\n` +
      `Budget: ${values.budget === "2999" ? "Starter (₹2,999)" : values.budget === "4999" ? "Business (₹4,999)" : "Custom (₹10k+"}\n\n` +
      `Project Details:\n${values.details}`
    );
    window.open(
      `mailto:jayrextechnologies@gmail.com?subject=${subject}&body=${body}`,
      "_blank"
    );
    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="py-32 relative bg-background border-t border-white/5">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 max-w-6xl">
        <div className="grid lg:grid-cols-5 gap-16">
          <div className="lg:col-span-2">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-bold tracking-[0.2em] text-primary uppercase mb-4"
            >
              Start a Project
            </motion.h2>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight"
            >
              LET'S BUILD SOMETHING GREAT TOGETHER
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground text-lg mb-10"
            >
              Ready to elevate your digital presence? Fill out the form or reach out to us directly through email or WhatsApp.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="space-y-4"
            >
              <a
                href="mailto:jayrextechnologies@gmail.com"
                onClick={() => play("emailClick")}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-5 h-5 text-white group-hover:text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground font-medium">Email Us</div>
                  <div className="text-white font-medium">jayrextechnologies@gmail.com</div>
                </div>
              </a>

              <a
                href="https://wa.me/919894119946?text=Hi%20Jayrex%20Technologies,%20I%20need%20a%20website%20for%20my%20business."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => play("whatsAppClick")}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-[#25D366]/20 flex items-center justify-center group-hover:bg-[#25D366]/30 transition-colors">
                  <MessageCircle className="w-5 h-5 text-[#25D366]" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground font-medium">WhatsApp Us</div>
                  <div className="text-white font-medium">+91 98941 19946</div>
                </div>
              </a>
            </motion.div>
          </div>

          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass border border-white/10 rounded-3xl p-8 md:p-10"
            >
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                          <FormField
                            control={form.control}
                            name="fullName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-white/80">Full Name</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="John Doe"
                                    className="bg-background/50 border-white/10 text-white focus-visible:ring-primary"
                                    onFocus={() => play("formFocus")}
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="businessName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-white/80">Business Name</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="Acme Inc."
                                    className="bg-background/50 border-white/10 text-white focus-visible:ring-primary"
                                    onFocus={() => play("formFocus")}
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-white/80">Email Address</FormLabel>
                                <FormControl>
                                  <Input
                                    type="email"
                                    placeholder="john@example.com"
                                    className="bg-background/50 border-white/10 text-white focus-visible:ring-primary"
                                    onFocus={() => play("formFocus")}
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="whatsapp"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-white/80">WhatsApp Number</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="+91 98765 43210"
                                    className="bg-background/50 border-white/10 text-white focus-visible:ring-primary"
                                    onFocus={() => play("formFocus")}
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <FormField
                            control={form.control}
                            name="projectType"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-white/80">Project Type</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger className="bg-background/50 border-white/10 text-white focus:ring-primary">
                                      <SelectValue placeholder="Select type" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent className="bg-card border-white/10 text-white">
                                    <SelectItem value="business">Business Website</SelectItem>
                                    <SelectItem value="ecommerce">E-Commerce</SelectItem>
                                    <SelectItem value="portfolio">Portfolio</SelectItem>
                                    <SelectItem value="landing">Landing Page</SelectItem>
                                    <SelectItem value="other">Other</SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="budget"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-white/80">Estimated Budget</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger className="bg-background/50 border-white/10 text-white focus:ring-primary">
                                      <SelectValue placeholder="Select budget" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent className="bg-card border-white/10 text-white">
                                    <SelectItem value="2999">Starter (₹2,999)</SelectItem>
                                    <SelectItem value="4999">Business (₹4,999)</SelectItem>
                                    <SelectItem value="custom">Custom (₹10k+)</SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="details"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white/80">Project Details</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="Tell us about your vision, goals, and any specific requirements..."
                                  className="min-h-[120px] bg-background/50 border-white/10 text-white focus-visible:ring-primary resize-none"
                                  onFocus={() => play("formFocus")}
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <button
                          type="submit"
                          onClick={() => play("buttonClick")}
                          className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-bold text-lg hover:bg-primary/90 transition-all duration-300 hover:shadow-[0_0_20px_rgba(201,168,76,0.3)] flex items-center justify-center gap-2 group"
                        >
                          Send Inquiry
                          <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </button>
                      </form>
                    </Form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-12"
                  >
                    <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-10 h-10 text-primary" />
                    </div>
                    <h4 className="text-2xl font-display font-bold text-white mb-4">Your inquiry has been received.</h4>
                    <p className="text-muted-foreground mb-8 max-w-md">
                      Thank you for reaching out to Jayrex Technologies. Our team will review your project details and get back to you within 24 hours.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                      <a
                        href="https://wa.me/919894119946"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => play("whatsAppClick")}
                        className="px-6 py-3 rounded-full bg-[#25D366] text-white font-medium hover:bg-[#20bd5a] transition-colors flex items-center justify-center gap-2"
                      >
                        <MessageCircle className="w-5 h-5" />
                        Follow up on WhatsApp
                      </a>
                      <button
                        onClick={() => setIsSubmitted(false)}
                        className="px-6 py-3 rounded-full bg-white/10 text-white font-medium hover:bg-white/20 transition-colors"
                      >
                        Send Another
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
