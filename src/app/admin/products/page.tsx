'use client';

import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Image as ImageIcon, 
  X, 
  Save, 
  Loader2,
  ChevronDown,
  MoreVertical,
  Layers,
  Sparkles
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { Product } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    price: 0,
    description: '',
    image_url: '',
    category: 'skincare',
    is_active: true
  });
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    setLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) setProducts(data);
    setLoading(false);
  }

  const handleOpenModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData(product);
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        price: 0,
        description: '',
        image_url: '',
        category: 'skincare',
        is_active: true
      });
    }
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (editingProduct) {
      const { error } = await (supabase as any)
        .from('products')
        .update(formData)
        .eq('id', editingProduct.id);
      if (error) alert(error.message);
    } else {
      const { error } = await (supabase as any)
        .from('products')
        .insert(formData);
      if (error) alert(error.message);
    }

    setIsModalOpen(false);
    fetchProducts();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this product? This action is irreversible.')) {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) alert(error.message);
      fetchProducts();
    }
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-16">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
           <span className="text-[10px] text-brand-gold font-black uppercase tracking-[0.4em] mb-4 block">Store Management</span>
           <h1 className="text-4xl md:text-5xl font-playfair text-brand-brown tracking-tighter">Product Collection</h1>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="btn-primary flex items-center justify-center gap-3 py-4 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
        >
          <Plus size={18} /> <span className="text-[11px] font-black uppercase tracking-widest">New Design</span>
        </button>
      </header>

      {/* Filter and Search */}
      <div className="bg-white border border-brand-beige/30 p-4 flex flex-col md:flex-row gap-4 items-center">
         <div className="relative flex-1 w-full">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-brown/40" size={16} />
            <input
              type="text"
              placeholder="Search ritual designs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-brand-paper/20 pl-16 pr-8 py-4 text-sm font-bold text-brand-brown outline-none focus:border-brand-brown transition-colors uppercase tracking-widest"
            />
         </div>
      </div>

      {/* Product List */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-40">
           <Loader2 className="animate-spin text-brand-brown mb-6" size={40} />
           <p className="text-xs uppercase tracking-widest font-black text-brand-soft-brown opacity-60">Synchronizing Rituals...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-12">
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              layout
              className="bg-white border border-brand-beige/30 group shadow-sm hover:shadow-2xl transition-all duration-700 relative overflow-hidden"
            >
              <div className="relative aspect-[4/5] bg-brand-beige/10 overflow-hidden">
                {product.image_url ? (
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center text-brand-brown/10">
                     <ImageIcon size={60} className="mb-6 opacity-30" />
                     <h4 className="text-xl font-playfair uppercase tracking-widest leading-relaxed opacity-60">{product.name}</h4>
                  </div>
                )}
                
                <div className="absolute top-6 left-6">
                   <span className="bg-white/90 backdrop-blur-sm px-4 py-2 text-[10px] font-black uppercase tracking-widest text-brand-brown shadow-sm border border-brand-beige/20">
                      ₹{product.price}
                   </span>
                </div>

                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col gap-2">
                   <button 
                    onClick={() => handleOpenModal(product)}
                    className="p-3 bg-white text-brand-brown shadow-lg hover:bg-brand-brown hover:text-white transition-all scale-90"
                   >
                     <Edit3 size={16} />
                   </button>
                   <button 
                    onClick={() => handleDelete(product.id)}
                    className="p-3 bg-white text-red-500 shadow-lg hover:bg-red-500 hover:text-white transition-all scale-90"
                   >
                     <Trash2 size={16} />
                   </button>
                </div>
              </div>

              <div className="p-10">
                <div className="flex justify-between items-start mb-6">
                   <div>
                      <h4 className="text-xl font-playfair text-brand-brown mb-2">{product.name}</h4>
                      <p className="text-[10px] uppercase font-black tracking-widest text-brand-gold opacity-60">Hand-Poured Formula</p>
                   </div>
                   {!product.is_active && (
                     <span className="text-[9px] uppercase font-black tracking-widest text-red-500 bg-red-50 px-2 py-1 rounded-sm border border-red-100">Inactive</span>
                   )}
                </div>
                <p className="text-sm text-brand-soft-brown line-clamp-3 leading-relaxed mb-10 opacity-80 h-16">{product.description}</p>
                
                <div className="flex items-center gap-4 pt-8 border-t border-brand-beige/20">
                   <div className="flex -space-x-2">
                      {[...Array(3)].map((_, i) => <div key={i} className="w-6 h-6 rounded-full bg-brand-beige border-2 border-white"></div>)}
                   </div>
                   <span className="text-[10px] text-brand-soft-brown font-bold tracking-widest uppercase opacity-40">24 orders this month</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Modal / Overlay */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
             <motion.div 
               initial={{ opacity: 0 }} 
               animate={{ opacity: 1 }} 
               exit={{ opacity: 0 }}
               className="absolute inset-0 bg-brand-brown/40 backdrop-blur-md" 
               onClick={() => setIsModalOpen(false)}
             />
             <motion.div 
               initial={{ scale: 0.9, opacity: 0, y: 20 }}
               animate={{ scale: 1, opacity: 1, y: 0 }}
               exit={{ scale: 0.9, opacity: 0, y: 20 }}
               className="relative bg-white w-full max-w-2xl border border-brand-beige shadow-[0_50px_150px_-50px_rgba(45,36,30,0.5)] flex flex-col md:flex-row overflow-hidden"
             >
                <div className="hidden md:block w-1/3 bg-brand-paper relative overflow-hidden">
                   <div className="absolute inset-0 flex items-center justify-center p-12 text-brand-gold opacity-10">
                      <Sparkles size={200} />
                   </div>
                   <div className="absolute bottom-0 left-0 p-10">
                      <h4 className="text-2xl font-playfair text-brand-brown vertical-rl rotate-180 mb-6">ARTH Artisanal</h4>
                   </div>
                </div>

                <div className="flex-1 p-10 md:p-16">
                   <div className="flex justify-between items-center mb-12">
                      <h3 className="text-2xl font-playfair text-brand-brown uppercase tracking-tighter">
                        {editingProduct ? 'Refine Design' : 'Initiate Design'}
                      </h3>
                      <button onClick={() => setIsModalOpen(false)} className="text-brand-soft-brown hover:text-brand-brown p-2"><X size={20}/></button>
                   </div>

                   <form onSubmit={handleSave} className="space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                         <div className="space-y-2">
                            <label className="text-[10px] uppercase font-black tracking-widest text-brand-brown opacity-60">Ritual Name</label>
                            <input
                              required
                              value={formData.name}
                              onChange={(e) => setFormData({...formData, name: e.target.value})}
                              className="w-full bg-brand-paper/20 border-b-2 border-brand-beige/50 py-3 text-sm font-bold text-brand-brown outline-none focus:border-brand-brown transition-colors uppercase tracking-widest"
                            />
                         </div>
                         <div className="space-y-2">
                            <label className="text-[10px] uppercase font-black tracking-widest text-brand-brown opacity-60">Exchange (₹)</label>
                            <input
                              required
                              type="number"
                              value={formData.price}
                              onChange={(e) => setFormData({...formData, price: Number(e.target.value)})}
                              className="w-full bg-brand-paper/20 border-b-2 border-brand-beige/50 py-3 text-sm font-bold text-brand-brown outline-none focus:border-brand-brown transition-colors"
                            />
                         </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-black tracking-widest text-brand-brown opacity-60">Essence / Description</label>
                        <textarea
                          required
                          rows={3}
                          value={formData.description || ''}
                          onChange={(e) => setFormData({...formData, description: e.target.value})}
                          className="w-full bg-brand-paper/20 border-b-2 border-brand-beige/50 py-3 text-sm font-bold text-brand-brown outline-none focus:border-brand-brown transition-colors leading-relaxed"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-black tracking-widest text-brand-brown opacity-60">Visual URI / Image URL</label>
                        <input
                          value={formData.image_url || ''}
                          onChange={(e) => setFormData({...formData, image_url: e.target.value})}
                          placeholder="/images/example.png"
                          className="w-full bg-brand-paper/20 border-b-2 border-brand-beige/50 py-3 text-sm font-bold text-brand-brown outline-none focus:border-brand-brown transition-colors"
                        />
                      </div>

                      <div className="flex items-center gap-4 pt-8">
                         <input
                            type="checkbox"
                            id="is_active"
                            checked={formData.is_active}
                            onChange={(e) => setFormData({...formData, is_active: e.target.checked})}
                            className="w-4 h-4 border-2 border-brand-brown rounded-sm"
                         />
                         <label htmlFor="is_active" className="text-xs uppercase font-black tracking-widest text-brand-brown">Publicly Visible</label>
                      </div>

                      <button
                        type="submit"
                        className="btn-primary w-full py-5 flex items-center justify-center gap-4 mt-12 bg-brand-brown shadow-xl hover:shadow-2xl transition-all font-black text-[11px] tracking-[0.2em]"
                      >
                        <Save size={18} /> SAVE RITUAL DESIGN
                      </button>
                   </form>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
