"use client";

import { motion } from "framer-motion";
import { Phone as WhatsApp } from "lucide-react";

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href="https://wa.me/919942528803"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-highlight text-white shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95"
    >
      <WhatsApp className="w-6 h-6" />
      <span className="sr-only">Order on WhatsApp</span>
    </motion.a>
  );
}
