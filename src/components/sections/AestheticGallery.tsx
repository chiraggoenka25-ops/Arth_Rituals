"use client";

import { motion } from "framer-motion";
import { Camera } from "lucide-react";
import Image from "next/image";

const images = [
  "https://images.unsplash.com/photo-1544467316-299f067756f7?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1605264964528-06403738d6dc?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1590439471364-192aa70c0b53?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1547793549-70af888358c3?q=80&w=600&auto=format&fit=crop",
];

export default function AestheticGallery() {
  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-6 mb-16 text-center">
        <span className="text-highlight uppercase tracking-[0.4em] text-xs font-sans mb-4 block">
          Aesthetic Journal
        </span>
        <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-6">
          The <span className="italic">Ritual</span> Gallery
        </h2>
        <a
          href="https://instagram.com/arth_rituals"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 text-sm text-text-secondary hover:text-highlight transition-colors font-sans uppercase tracking-[0.2em]"
        >
          <Camera className="w-4 h-4" />
          <span>@arth_rituals</span>
        </a>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 px-2 md:px-0 max-w-[1920px] mx-auto">
        {images.map((src, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.8 }}
            className="relative aspect-square overflow-hidden group"
          >
            <Image
              src={src}
              alt={`Gallery image ${index + 1}`}
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[0.2] group-hover:grayscale-0"
            />
            {/* Soft overlay on hover */}
            <div className="absolute inset-0 bg-highlight/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
