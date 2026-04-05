"use client";

import { motion } from "framer-motion";
import { Phone as WhatsApp, ChevronRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-secondary/30">
      {/* Background Aesthetic */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background z-10" />
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="w-full h-full bg-[url('https://images.unsplash.com/photo-1605264964528-06403738d6dc?q=80&w=2574&auto=format&fit=crop')] bg-cover bg-center opacity-40 grayscale-[0.3]"
        />
      </div>

      <div className="relative z-20 container mx-auto px-6 text-center max-w-4xl">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-highlight uppercase tracking-[0.4em] text-sm font-sans mb-6 block"
        >
          Luxury Skincare with a Purpose
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-foreground leading-[1.1] mb-8"
        >
          ARTH
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-lg md:text-xl text-text-secondary font-sans max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Pure ingredients. Timeless glow. Elevate your self-care ritual.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <a
            href="#products"
            className="group px-10 py-4 bg-foreground text-background text-sm uppercase tracking-[0.2em] hover:bg-highlight transition-all duration-500 flex items-center space-x-2"
          >
            <span>Explore Collection</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          
          <a
            href="https://wa.me/919942528803"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 border border-foreground/20 text-foreground text-sm uppercase tracking-[0.2em] hover:bg-secondary/50 transition-all duration-500 flex items-center space-x-3"
          >
            <WhatsApp className="w-4 h-4" />
            <span>Order on WhatsApp</span>
          </a>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-[1px] h-12 bg-highlight/40"
        />
      </div>
    </section>
  );
}
