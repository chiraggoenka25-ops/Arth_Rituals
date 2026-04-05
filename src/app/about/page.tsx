'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Leaf, Award, Heart, Shield } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="flex flex-col bg-brand-paper min-h-screen">
      {/* Hero Section */}
      <section className="py-24 md:py-40 border-b border-brand-beige/20">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[10px] uppercase tracking-[0.4em] font-black text-brand-gold mb-6 block">Our Story</span>
            <h1 className="text-5xl md:text-7xl font-playfair text-brand-brown mb-12">Driven by Purpose, <br/>Defined by Nature.</h1>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-square overflow-hidden shadow-2xl rounded-sm"
            >
              <Image
                src="/images/showcase.png"
                alt="ARTH Rituals"
                fill
                className="object-cover grayscale-[0.2]"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-3xl md:text-4xl font-playfair text-brand-brown">The ARTH Ritual</h2>
              <p className="text-lg text-brand-soft-brown leading-relaxed font-medium">
                ARTH was born out of a desire to reclaim the sacredness of our daily rituals. In a world that moves too fast, we believe in the power of slow, intentional self-care.
              </p>
              <p className="text-base text-brand-soft-brown leading-relaxed opacity-80">
                Founded in Mumbai, our journey began with a simple question: Can skincare be both luxurious and deeply rooted in ancestral wisdom? The answer led us to the artisanal craft of cold-process soap making, where every ingredient is chosen with clinical precision and spiritual intent.
              </p>
              <div className="pt-8 grid grid-cols-2 gap-12">
                <div>
                  <h4 className="text-2xl font-playfair text-brand-brown mb-2">100%</h4>
                  <p className="text-[10px] uppercase tracking-widest font-black text-brand-gold">Natural Ingredients</p>
                </div>
                <div>
                  <h4 className="text-2xl font-playfair text-brand-brown mb-2">6 Weeks</h4>
                  <p className="text-[10px] uppercase tracking-widest font-black text-brand-gold">Curing Process</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-32 bg-brand-paper/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-playfair text-brand-brown text-center mb-24">Our Core Philosophies</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
             <div className="bg-white p-12 border border-brand-beige/30 shadow-sm text-center">
                <Leaf size={40} className="text-brand-brown mx-auto mb-8" />
                <h3 className="text-xl font-playfair font-bold text-brand-brown mb-4">Ethical Sourcing</h3>
                <p className="text-sm text-brand-soft-brown leading-relaxed">
                   We partner directly with small-scale farmers and distillers who share our commitment to regenerative practices.
                </p>
             </div>
             <div className="bg-white p-12 border border-brand-beige/30 shadow-sm text-center">
                <Award size={40} className="text-brand-brown mx-auto mb-8" />
                <h3 className="text-xl font-playfair font-bold text-brand-brown mb-4">Small Batch Quality</h3>
                <p className="text-sm text-brand-soft-brown leading-relaxed">
                   Every bar is hand-measured, hand-cut, and hand-wrapped in our Mumbai studio to ensure impeccable standards.
                </p>
             </div>
             <div className="bg-white p-12 border border-brand-beige/30 shadow-sm text-center">
                <Heart size={40} className="text-brand-brown mx-auto mb-8" />
                <h3 className="text-xl font-playfair font-bold text-brand-brown mb-4">Community Focused</h3>
                <p className="text-sm text-brand-soft-brown leading-relaxed">
                   ARTH is more than a brand; it's a community of mindful souls dedicated to conscious consumption and self-love.
                </p>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
