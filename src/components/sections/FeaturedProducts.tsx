"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Phone as WhatsApp, Star, ShoppingBag, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useCart } from "@/components/CartContext";
import { Product } from "@/lib/types";

// Fallback data if Supabase is not configured or empty
const fallbackProducts: Product[] = [
  {
    id: "1",
    name: "Santara Shea Bar",
    description: "Crafted with pure orange and organic shea butter for a fresh, nourishing cleanse.",
    image_url: "/images/user_santara_2.jpg",
    price: 180,
    category: "soap",
    is_active: true,
    created_at: new Date().toISOString()
  },
  {
    id: "2",
    name: "Vanilla Coffee Bar",
    description: "A rich blend of coffee extracts and creamy vanilla notes for a warm, indulgent feel.",
    image_url: "/images/user_coffee.jpg",
    price: 180,
    category: "soap",
    is_active: true,
    created_at: new Date().toISOString()
  },
  {
    id: "3",
    name: "Little Wonder Soap",
    description: "A playful handcrafted soap made to bring a little joy to every wash.",
    image_url: "/images/user_grapes.jpg",
    price: 150,
    category: "soap",
    is_active: true,
    created_at: new Date().toISOString()
  },
  {
    id: "4",
    name: "Aqua Veil – Mint & Eucalyptus Bar",
    description: "A refreshing bar designed to cool, cleanse, and revive your skin.",
    image_url: "/images/user_grapes.jpg",
    price: 150,
    category: "soap",
    is_active: true,
    created_at: new Date().toISOString()
  },
  {
    id: "5",
    name: "Golden Silk Bar",
    description: "A luxurious handcrafted bar inspired by glow, care, and everyday self-ritual.",
    image_url: "/images/user_grapes.jpg",
    price: 180,
    category: "soap",
    is_active: true,
    created_at: new Date().toISOString()
  },
  {
    id: "6",
    name: "Terra Glow Bar",
    description: "A warm earthy bar with a premium handcrafted feel for daily skincare rituals.",
    image_url: "/images/user_grapes.jpg",
    price: 180,
    category: "soap",
    is_active: true,
    created_at: new Date().toISOString()
  }
];

export function ProductCard({ product, index }: { product: Product, index: number }) {
  const { addToCart } = useCart();
  const whatsappNumber = "919942528803";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hi ARTH! I'd like to order ${product.name} (₹${product.price}).`)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.8 }}
      className="group relative flex flex-col items-center text-center bg-white/40 p-6 transition-all duration-700 hover:shadow-2xl hover:shadow-highlight/5 hover:-translate-y-2"
    >
      <div className="relative w-full aspect-[4/5] overflow-hidden mb-8 bg-secondary/10">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-highlight/20">
            <span className="text-[10px] uppercase tracking-widest font-black mb-2 opacity-40">ARTH COLLECTION</span>
            <h4 className="text-lg font-serif opacity-60">{product.name}</h4>
          </div>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-700" />
        
        {/* Actions Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-white/10 backdrop-blur-[2px]">
          <button
            onClick={() => addToCart(product)}
            className="w-48 py-3 bg-white text-foreground text-[10px] uppercase tracking-widest font-bold flex items-center justify-center space-x-2 shadow-lg hover:bg-highlight hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-500"
          >
            <ShoppingBag className="w-3 h-3" />
            <span>Add to Cart</span>
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-48 py-3 bg-foreground text-background text-[10px] uppercase tracking-widest font-bold flex items-center justify-center space-x-2 shadow-lg hover:bg-highlight transition-all transform translate-y-4 group-hover:translate-y-0 duration-700"
          >
            <WhatsApp className="w-3 h-3" />
            <span>Order on WhatsApp</span>
          </a>
        </div>
      </div>

      <div className="flex flex-col flex-grow w-full">
        <span className="text-[10px] uppercase tracking-[0.3em] text-highlight mb-3 font-sans font-black">
          Handcrafted Ritual
        </span>
        <h3 className="text-2xl font-serif text-foreground mb-3 tracking-wide">{product.name}</h3>
        <p className="text-sm text-text-secondary font-sans leading-relaxed mb-6 px-4 italic opacity-80">
          {product.description}
        </p>
        
        <div className="mt-auto flex items-center justify-between w-full pt-4 border-t border-accent/10">
          <span className="text-lg font-serif italic text-foreground/80">₹{product.price}</span>
          <div className="flex text-highlight scale-75">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeaturedProducts({ limit = 4 }: { limit?: number }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const { data, error } = await (supabase as any)
          .from('products')
          .select('*')
          .eq('is_active', true)
          .limit(limit)
          .order('created_at', { ascending: false });

        if (error || !data || data.length === 0) {
          setProducts(fallbackProducts.slice(0, limit));
        } else {
          setProducts(data);
        }
      } catch (err) {
        setProducts(fallbackProducts.slice(0, limit));
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, [limit]);

  if (loading) {
    return (
      <div className="py-24 flex flex-col items-center justify-center">
        <div className="w-12 h-12 border-t-2 border-highlight rounded-full animate-spin"></div>
        <p className="text-[10px] uppercase tracking-widest mt-6 text-highlight font-black">Aligning Rituals...</p>
      </div>
    );
  }

  return (
    <section id="products" className="py-32 bg-secondary/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <span className="text-highlight uppercase tracking-[0.4em] text-xs font-sans mb-4 block">
              Curated Soap Rituals
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-foreground leading-[1.1]">
              The ARTH Collection
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-text-secondary font-sans leading-relaxed italic border-l-2 border-highlight/20 pl-6">
              Crafted with cold-pressed oils and botanical extracts, each bar is a deliberate act of self-love and premium skin nourishment.
            </p>
          </div>
        </div>

        {!process.env.NEXT_PUBLIC_SUPABASE_URL && (
          <div className="mb-12 p-4 bg-highlight/10 border border-highlight/20 text-center">
            <p className="text-[10px] uppercase tracking-widest font-black text-highlight">
              Offline Mode: Showing pre-loaded rituals. Connect Supabase to manage live data.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
        
        {limit < 10 && (
          <div className="mt-20 text-center">
            <Link
              href="/products"
              className="inline-flex items-center space-x-4 text-highlight uppercase tracking-[0.4em] text-[10px] font-black border-b border-highlight/40 pb-2 hover:border-highlight transition-all duration-300 group"
            >
              <span>View All Rituals</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
