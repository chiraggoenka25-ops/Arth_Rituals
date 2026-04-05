"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function BrandStory() {
  return (
    <section id="about" className="py-24 md:py-40 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
        {/* Left: Asymmetrical Image Block */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="relative w-full aspect-[4/5] z-10"
          >
            <Image
              src="/images/user_santara_1.jpg"
              alt="Handmade Soap Craftsmanship"
              fill
              className="object-cover shadow-2xl"
            />
          </motion.div>
          {/* Decorative frame */}
          <motion.div
            initial={{ opacity: 0, x: -20, y: 20 }}
            whileInView={{ opacity: 0.3, x: 20, y: -20 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1.5 }}
            className="absolute -top-10 -left-10 w-full h-full border border-highlight -z-10 hidden md:block"
          />
        </div>

        {/* Right: Text Block */}
        <div className="flex flex-col space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-highlight uppercase tracking-[0.4em] text-xs font-sans mb-4 block">
              The ARTH Story
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-foreground leading-tight mb-8">
              Handcrafted with <span className="italic text-highlight">Intention</span>
            </h2>
            <p className="text-lg text-text-secondary font-sans leading-relaxed mb-6 italic">
              ARTH is a labor of love, born from the belief that skincare should be a gentle ritual, not a chore. Every bar we craft is a testament to the power of nature and the beauty of the handmade.
            </p>
            <p className="text-lg text-text-secondary font-sans leading-relaxed mb-10">
              As a small business, we pour a personal touch into every batch. We source only the finest natural ingredients, ensuring that each soap is as kind to your skin as it is to the earth. From our hands to yours, ARTH is about purity, care, and a timeless glow.
            </p>

            <div className="grid grid-cols-2 gap-8 py-10 border-y border-highlight/20">
              <div>
                <span className="text-3xl font-serif text-foreground block mb-2">100%</span>
                <span className="text-[10px] uppercase tracking-widest text-highlight font-sans">Natural Ingredients</span>
              </div>
              <div>
                <span className="text-3xl font-serif text-foreground block mb-2">Small</span>
                <span className="text-[10px] uppercase tracking-widest text-highlight font-sans">Batch Production</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Abstract Background Element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary/20 -z-20 transform skew-x-[-15deg] translate-x-1/2" />
    </section>
  );
}
