"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Quote, Sparkles } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { Review } from "@/lib/types";

const fallbackReviews = [
  {
    customer_name: "Priya S.",
    message: "The fragrance feels really premium and the soap is very gentle on skin. My skin feels so much more nourished after every wash.",
  },
  {
    customer_name: "Ananya R.",
    message: "Absolutely love the natural feel of these soaps. The Aqua Veil bar is so refreshing, especially in this weather!",
  },
  {
    customer_name: "Sneha M.",
    message: "The best handmade soaps I've tried. They don't dry out the skin at all and the packaging was lovely too.",
  },
];

export default function Testimonials() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchReviews() {
      const { data } = await (supabase as any)
        .from('reviews')
        .select('*')
        .eq('is_approved', true)
        .order('created_at', { ascending: false })
        .limit(3);

      if (data && data.length > 0) {
        setReviews(data);
      } else {
        setReviews(fallbackReviews);
      }
      setLoading(false);
    }
    fetchReviews();
  }, []);

  return (
    <section className="py-24 md:py-40 bg-secondary/10 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-highlight uppercase tracking-[0.4em] text-[10px] font-black mb-4 block">
            Client Experiences
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-foreground">
            Love Letters from <span className="italic">Ritualists</span>
          </h2>
          <div className="w-12 h-[1px] bg-highlight/30 mx-auto mt-8 flex items-center justify-center">
            <Sparkles size={12} className="text-highlight bg-secondary/10 px-1 absolute" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id || review.customer_name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className="bg-white p-12 relative flex flex-col items-center text-center shadow-lg shadow-highlight/5 border border-accent/10 group hover:-translate-y-2 transition-transform duration-500"
            >
              <Quote className="w-10 h-10 text-highlight/10 mb-8 group-hover:text-highlight/20 transition-colors" />
              <p className="text-lg text-text-secondary font-serif leading-relaxed italic mb-10 opacity-90">
                “{review.message}”
              </p>
              <div className="mt-auto">
                <span className="block text-foreground font-sans tracking-[0.2em] uppercase text-[10px] font-black mb-1">
                  {review.customer_name}
                </span>
                <span className="block text-highlight font-sans text-[8px] tracking-[0.3em] uppercase opacity-70 font-bold">
                   Verified Ritualist
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decorative Marks */}
      <div className="absolute top-0 left-0 w-64 h-64 border-l border-t border-highlight/5 -translate-x-1/2 -translate-y-1/2 rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 border-r border-b border-highlight/5 translate-x-1/3 translate-y-1/3 rounded-full" />
    </section>
  );
}
