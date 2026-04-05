"use client";

import { motion } from "framer-motion";
import { Phone as WhatsApp, Camera, Mail, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-40 bg-white">
      <div className="container mx-auto px-6">
      <div className="container mx-auto px-6 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <span className="text-highlight uppercase tracking-[0.4em] text-xs font-sans mb-6 block">
            Start Your Self-Care Ritual Today
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif text-foreground mb-12">
            Experience the <span className="italic">ARTH</span> Glow
          </h2>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-16">
            <a
              href="https://wa.me/919942528803"
              target="_blank"
              rel="noopener noreferrer"
              className="px-12 py-5 bg-foreground text-background text-sm uppercase tracking-[0.3em] hover:bg-highlight transition-all duration-500 shadow-2xl flex items-center space-x-3"
            >
              <WhatsApp className="w-5 h-5" />
              <span>Order on WhatsApp</span>
            </a>
            
            <a
              href="https://instagram.com/arth_rituals"
              target="_blank"
              rel="noopener noreferrer"
              className="px-12 py-5 border border-foreground/10 text-foreground text-sm uppercase tracking-[0.3em] hover:bg-secondary/50 transition-all duration-500 flex items-center space-x-3"
            >
              <Camera className="w-5 h-5" />
              <span>Follow @arth_rituals</span>
            </a>
          </div>

          <div className="pt-16 border-t border-highlight/10">
            <p className="text-lg text-text-secondary font-sans leading-relaxed italic max-w-2xl mx-auto">
              Handcrafted in small batches with personal care. No chemicals. No shortcuts. Just pure nature for your skin.
            </p>
          </div>
        </motion.div>
      </div>
      </div>
    </section>
  );
}
