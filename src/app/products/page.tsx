"use client";

import React, { useState, useEffect } from "react";
import { ShoppingBag, ArrowLeft, Search, Loader2 } from "lucide-react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { Product } from "@/lib/types";
import { ProductCard } from "@/components/sections/FeaturedProducts";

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

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    async function fetchProducts() {
      try {
        const { data, error } = await (supabase as any)
          .from('products')
          .select('*')
          .eq('is_active', true)
          .order('created_at', { ascending: false });

        if (error || !data || data.length === 0) {
          setProducts(fallbackProducts);
        } else {
          setProducts(data);
        }
      } catch (err) {
        setProducts(fallbackProducts);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-brand-paper min-h-screen">
      {/* Header */}
      <header className="py-24 md:py-32 bg-secondary/10 border-b border-highlight/10">
        <div className="container mx-auto px-6 text-center">
           <Link href="/" className="inline-flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] font-black text-highlight/60 hover:text-highlight mb-10 transition-colors">
              <ArrowLeft size={14} /> Back to Home
           </Link>
           <h1 className="text-5xl md:text-7xl font-serif text-foreground leading-tight tracking-tight">The ARTH <span className="italic">Collection</span></h1>
           <p className="text-lg text-text-secondary font-sans leading-relaxed mt-8 max-w-2xl mx-auto italic opacity-80 border-l border-highlight/10 pl-6">
              Discover the full ritual catalog of our handcrafted cold-process soaps. Pure ingredients, small batches, timeless glow.
           </p>
        </div>
      </header>

      {/* Tooling & Filters */}
      <section className="sticky top-0 z-30 bg-brand-paper/95 backdrop-blur-md border-b border-highlight/10 py-6">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
           <div className="relative w-full md:w-96">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-highlight/40" size={16} />
              <input
                type="text"
                placeholder="Search ritual designs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/50 pl-16 pr-8 py-4 text-xs font-black text-brand-brown outline-none focus:border-highlight transition-colors uppercase tracking-[0.2em] shadow-sm border border-secondary"
              />
           </div>
           
           {!process.env.NEXT_PUBLIC_SUPABASE_URL && (
            <div className="px-4 py-2 bg-highlight/5 border border-highlight/10">
              <span className="text-[10px] uppercase font-black tracking-widest text-highlight opacity-60">Offline Inventory</span>
            </div>
           )}

           <div className="flex items-center gap-8 text-[10px] uppercase font-black tracking-widest text-highlight">
              <span>{filteredProducts.length} Ritual Bars</span>
              <div className="h-4 w-[1px] bg-highlight/20"></div>
              <span className="opacity-40">Hand-Poured</span>
           </div>
        </div>
      </section>

      {/* Product Grid */}
      <div className="container mx-auto px-6 py-24">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-40">
             <Loader2 className="animate-spin text-highlight mb-8" size={60} />
             <p className="text-[10px] uppercase tracking-[0.4em] font-black text-highlight">Aligning the Rituals...</p>
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-40 border-2 border-dashed border-highlight/10 bg-secondary/5 rounded-sm">
             <ShoppingBag className="text-highlight/10 mb-8 mx-auto" size={100} />
             <h4 className="text-2xl font-serif text-foreground italic">No Rituals Found</h4>
             <p className="text-xs uppercase tracking-widest mt-6 text-highlight/60 font-black">Refine your search to find your skin's purpose.</p>
          </div>
        )}
      </div>

      {/* Subscription / Newsletter CTA */}
      <section className="py-24 bg-white border-t border-highlight/10">
        <div className="container mx-auto px-6 text-center max-w-2xl">
           <span className="text-[9px] uppercase tracking-[0.5em] font-black text-highlight mb-6 block">Stay Centered</span>
           <h2 className="text-3xl font-serif text-foreground mb-8">Join the ARTH <span className="italic">Insider Ritual</span></h2>
           <p className="text-sm text-text-secondary leading-relaxed mb-12 italic opacity-60">
             Be the first to know about new batch drops, seasonal rituals, and artisanal skincare secrets.
           </p>
           <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="YOUR EMAIL HOUSE" 
                className="flex-1 bg-brand-paper border border-highlight/10 px-8 py-4 text-[10px] uppercase tracking-widest font-black outline-none focus:border-highlight"
              />
              <button className="btn-primary py-4 px-12">RESERVE PLACE</button>
           </form>
        </div>
      </section>
    </div>
  );
}
