'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, MessageCircle, Camera, Star, User } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { Review } from '@/lib/types';

export default function ContactPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [formData, setFormData] = useState({ name: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    async function fetchReviews() {
      const { data } = await (supabase as any)
        .from('reviews')
        .select('*')
        .eq('is_approved', true)
        .order('created_at', { ascending: false });
      if (data) setReviews(data);
    }
    fetchReviews();
  }, []);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const { error } = await (supabase as any)
      .from('reviews')
      .insert({ customer_name: formData.name, message: formData.message, is_approved: false });
    
    setSubmitting(false);
    if (!error) {
      setSubmitted(true);
      setFormData({ name: '', message: '' });
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-24">
        {/* Contact Info & Review Form */}
        <div className="flex-1 space-y-16">
          <section>
            <span className="text-[10px] uppercase tracking-[0.4em] font-black text-brand-gold mb-6 block">Join the Ritual</span>
            <h1 className="text-4xl md:text-5xl font-playfair text-brand-brown mb-10">Connect with ARTH</h1>
            <p className="text-brand-soft-brown leading-relaxed mb-12 max-w-md">
              Have questions about our rituals or products? We are here to help you on your self-care journey.
            </p>
            
            <div className="flex flex-col gap-6">
               <a 
                href="https://wa.me/919942528803" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-6 p-6 border border-brand-beige/30 bg-white hover:border-brand-brown/10 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center">
                  <MessageCircle size={24} />
                </div>
                <div>
                   <h4 className="text-sm font-black uppercase tracking-widest text-brand-brown">WhatsApp</h4>
                   <p className="text-xs text-brand-soft-brown">+91 99425 28803</p>
                </div>
              </a>

              <a 
                href="https://www.instagram.com/arth_rituals" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-6 p-6 border border-brand-beige/30 bg-white hover:border-brand-brown/10 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-pink-50 text-pink-600 rounded-full flex items-center justify-center">
                  <Camera size={24} />
                </div>
                <div>
                   <h4 className="text-sm font-black uppercase tracking-widest text-brand-brown">Instagram</h4>
                   <p className="text-xs text-brand-soft-brown">@arth_rituals</p>
                </div>
              </a>
            </div>
          </section>

          <section className="bg-brand-paper p-10 border border-brand-beige/20 shadow-sm relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 text-brand-gold opacity-10">
                <Star size={60} />
             </div>
             <h3 className="text-2xl font-playfair text-brand-brown mb-8 flex items-center gap-4">
                Share Your Ritual <div className="h-[1px] w-12 bg-brand-gold opacity-30 mt-2"></div>
             </h3>
             
             {submitted ? (
               <div className="bg-emerald-50 text-emerald-800 p-6 border border-emerald-100 mb-8 rounded-sm text-sm font-medium">
                  Thank you! Your review has been submitted for approval.
               </div>
             ) : (
               <form onSubmit={handleSubmitReview} className="space-y-6">
                 <div>
                   <label className="text-[10px] uppercase tracking-widest font-black text-brand-brown/60 mb-2 block">Your Name</label>
                   <input
                     required
                     type="text"
                     value={formData.name}
                     onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                     className="w-full bg-white border border-brand-beige/50 p-4 text-sm focus:border-brand-brown outline-none transition-colors"
                     placeholder="Aarav Sharma"
                   />
                 </div>
                 <div>
                   <label className="text-[10px] uppercase tracking-widest font-black text-brand-brown/60 mb-2 block">Your Message</label>
                   <textarea
                     required
                     rows={4}
                     value={formData.message}
                     onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                     className="w-full bg-white border border-brand-beige/50 p-4 text-sm focus:border-brand-brown outline-none transition-colors"
                     placeholder="Tell us about your experience..."
                   />
                 </div>
                 <button 
                   disabled={submitting}
                   className="btn-primary w-full py-4 tracking-[0.2em] relative overflow-hidden group"
                 >
                   <span className="relative z-10 flex items-center justify-center gap-3">
                     {submitting ? 'Submitting...' : 'Post Review'} <Send size={14} />
                   </span>
                 </button>
               </form>
             )}
          </section>
        </div>

        {/* Reviews Display */}
        <div className="flex-1">
          <section className="sticky top-32">
             <h3 className="text-2xl font-playfair text-brand-brown mb-12 flex items-center gap-6">
                Customer Voices <div className="h-[1px] w-full bg-brand-beige/30 mt-2"></div>
             </h3>
             
             <div className="space-y-12">
               {reviews.length > 0 ? (
                 reviews.map((review, i) => (
                   <motion.div 
                     key={review.id}
                     initial={{ opacity: 0, x: 20 }}
                     animate={{ opacity: 1, x: 0 }}
                     transition={{ delay: i * 0.1 }}
                     className="border-l-4 border-brand-gold/30 pl-8 space-y-4"
                   >
                     <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-brand-beige/20 rounded-full flex items-center justify-center text-brand-brown shadow-sm">
                           <User size={18} />
                        </div>
                        <div>
                           <h4 className="text-sm font-bold text-brand-brown">{review.customer_name}</h4>
                           <p className="text-[9px] uppercase tracking-widest text-brand-gold font-black">Verified Customer</p>
                        </div>
                     </div>
                     <p className="text-sm italic text-brand-soft-brown leading-relaxed leading-relaxed font-medium">
                       "{review.message}"
                     </p>
                   </motion.div>
                 ))
               ) : (
                 <p className="text-sm text-brand-soft-brown italic opacity-60">Be the first to share your ARTH journey.</p>
               )}
             </div>
          </section>
        </div>
      </div>
    </div>
  );
}
