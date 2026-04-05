"use client";

import Link from "next/link";
import { Camera, Phone as WhatsApp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary/20 pt-20 pb-10 border-t border-accent/20 font-sans">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-12">
          {/* Brand Info */}
          <div className="text-center md:text-left">
            <Link href="/" className="text-2xl font-serif tracking-[0.3em] text-foreground mb-4 block">
              ARTH
            </Link>
            <p className="max-w-xs text-text-secondary italic text-[10px] uppercase tracking-widest mx-auto md:mx-0">
              Luxury Skincare with a Purpose
            </p>
          </div>

          {/* Social Links Only */}
          <div className="flex space-x-12">
            <a 
              href="https://instagram.com/arth_rituals" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] uppercase tracking-widest text-text-secondary hover:text-highlight transition-colors font-sans"
            >
              Instagram
            </a>
            <a 
              href="https://wa.me/919942528803" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] uppercase tracking-widest text-text-secondary hover:text-highlight transition-colors font-sans"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className="pt-10 border-t border-accent/20 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-[0.3em] text-text-secondary/40 font-sans">
            &copy; {new Date().getFullYear()} ARTH RITUALS. Handcrafted in India.
          </p>
          <div className="flex items-center space-x-6 text-text-secondary/40">
            <Camera className="w-4 h-4" />
            <WhatsApp className="w-4 h-4" />
          </div>
        </div>
      </div>
    </footer>
  );
}
