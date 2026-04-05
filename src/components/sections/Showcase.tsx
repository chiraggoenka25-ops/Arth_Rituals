"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Phone as WhatsApp } from "lucide-react";

export default function Showcase() {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-background">
      {/* Full-width Editorial Visual */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.2, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 0.6 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="w-full h-full"
        >
          <Image
            src="/images/showcase.png"
            alt="Handcrafted Soap Ritual"
            fill
            className="object-cover grayscale-[0.2]"
            priority
          />
        </motion.div>
        {/* Editorial Gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/20 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background z-10" />
      </div>

      {/* Luxury Showcase Content */}
      <div className="relative z-20 container mx-auto px-6 md:px-12">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-highlight uppercase tracking-[0.4em] text-sm font-sans mb-6 block"
          >
            The Sensory Ritual
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 1.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif text-foreground leading-[1.1] mb-10"
          >
            A Masterpiece <br />
            of <span className="italic italic-highlight">Stillness</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1.2, duration: 1 }}
            className="flex flex-col space-y-8"
          >
            <p className="text-lg md:text-xl text-text-secondary font-sans leading-relaxed max-w-xl">
              We believe in the beauty of the handcrafted. Every ARTH bar is designed to awaken your senses—from the delicate scents of citrus and mint to the nourishing textures of silk and shea.
            </p>
            <p className="text-lg md:text-xl text-text-secondary font-sans leading-relaxed max-w-xl italic">
              Transform your daily cleanse into a moment of pure, cinematic calm.
            </p>
            
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ delay: 1.5, duration: 1.5 }}
              className="h-[1px] bg-highlight/30 w-full max-w-sm"
            />

            <a
              href="https://wa.me/yourwhatsappnumber"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-4 group text-foreground hover:text-highlight transition-colors duration-500"
            >
              <span className="text-sm uppercase tracking-[0.4em] font-sans">Experience the Ritual</span>
              <div className="p-3 bg-foreground text-background rounded-full group-hover:bg-highlight group-hover:rotate-12 transition-all duration-500">
                <WhatsApp className="w-5 h-5" />
              </div>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Floating Ingredient Label */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 2, duration: 1.5 }}
        className="absolute top-20 right-20 hidden lg:block"
      >
        <div className="p-6 border border-highlight/20 backdrop-blur-sm bg-white/10 text-center max-w-[200px]">
          <span className="text-[10px] uppercase tracking-widest text-highlight block mb-2 font-sans underline underline-offset-4">Primary Essence</span>
          <p className="text-sm font-serif text-foreground leading-relaxed">
            Cold-pressed Santara, Madagascan Vanilla, & High-Alpine Eucalyptus.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
