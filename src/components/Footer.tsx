import React from 'react';
import Link from 'next/link';
import { Camera, Send } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-paper pt-20 pb-10 border-t border-brand-beige/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          {/* Brand Info */}
          <div>
            <h3 className="text-2xl font-bold font-playfair text-brand-brown mb-6">ARTH</h3>
            <p className="text-sm text-brand-soft-brown max-w-xs mx-auto md:mx-0 leading-relaxed">
              Luxury skincare with a purpose. Hand-crafted rituals for the modern spirit, rooted in ancient wisdom.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest font-black text-brand-brown mb-6">Quick Links</h4>
            <div className="flex flex-col space-y-3">
              <Link href="/products" className="text-sm text-brand-soft-brown hover:text-brand-brown transition-colors">Products</Link>
              <Link href="/about" className="text-sm text-brand-soft-brown hover:text-brand-brown transition-colors">About Us</Link>
              <Link href="/contact" className="text-sm text-brand-soft-brown hover:text-brand-brown transition-colors">Contact</Link>
              <Link href="/admin/login" className="text-sm text-brand-soft-brown hover:text-brand-brown transition-colors">Owner Login</Link>
            </div>
          </div>

          {/* Socials */}
          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-widest font-black text-brand-brown">Follow Our Rituals</h4>
            <div className="flex justify-center md:justify-start space-x-6">
              <a 
                href="https://wa.me/919942528803" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-white text-brand-brown border border-brand-beige rounded-full hover:bg-brand-brown hover:text-white transition-all duration-300 shadow-sm"
              >
                <Send size={20} />
              </a>
              <a 
                href="https://www.instagram.com/arth_rituals" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-white text-brand-brown border border-brand-beige rounded-full hover:bg-brand-brown hover:text-white transition-all duration-300 shadow-sm"
              >
                <Camera size={20} />
              </a>
            </div>
            <p className="text-xs text-brand-soft-brown opacity-60">Mumbai, India</p>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-brand-beige/20 text-center">
          <p className="text-[10px] uppercase tracking-widest text-brand-soft-brown font-bold opacity-60">
            &copy; {currentYear} ARTH LUXURY RITUALS. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
