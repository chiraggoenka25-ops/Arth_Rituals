"use client";

import { motion } from "framer-motion";
import { Leaf, Hand, Droplets, Sparkles } from "lucide-react";

const benefits = [
  {
    icon: Leaf,
    title: "Natural Ingredients",
    description: "Pure botanical extracts, essential oils, and organic butters for a clean, soulful glow.",
  },
  {
    icon: Hand,
    title: "Handmade",
    description: "Cold-processed in small batches to preserve the potency of every natural essence.",
  },
  {
    icon: Droplets,
    title: "Skin Friendly",
    description: "Gentle, non-irritating formulations that respect and nourish your skin's delicate balance.",
  },
  {
    icon: Sparkles,
    title: "Chemical Free",
    description: "No parabens, sulfates, or synthetic fragrances. Only pure, artisanal luxury.",
  },
];

export default function Benefits() {
  return (
    <section className="py-24 bg-secondary/30 relative">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-serif text-center text-foreground mb-16 tracking-wide underline underline-offset-8 decoration-highlight/30">
          Why Choose ARTH
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-full bg-background flex items-center justify-center mb-6 shadow-sm border border-accent/10 transition-transform duration-500 group-hover:scale-110">
                <benefit.icon className="w-6 h-6 text-highlight" />
              </div>
              <h3 className="text-xl font-serif text-foreground mb-3">{benefit.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed max-w-[200px]">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
