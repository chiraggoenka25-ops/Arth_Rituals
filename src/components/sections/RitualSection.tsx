"use client";

import { motion } from "framer-motion";

export default function RitualSection() {
  return (
    <section className="py-24 md:py-40 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-center max-w-5xl mx-auto"
        >
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-serif text-foreground leading-tight tracking-[0.02em]"
          >
            “More than soap — a daily <span className="italic text-highlight">ritual</span> of self-care.”
          </motion.h2>
          
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "100px" }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 1 }}
            className="h-[1px] bg-highlight/40 mx-auto mt-12"
          />
        </motion.div>
      </div>

      {/* Subtle Background Mark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 opacity-[0.03]">
        <span className="text-[20vw] font-serif uppercase tracking-[1em] whitespace-nowrap">ARTH</span>
      </div>
    </section>
  );
}
