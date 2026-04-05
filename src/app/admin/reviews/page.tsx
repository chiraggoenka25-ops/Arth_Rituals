'use client';

import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Trash2, 
  Search, 
  MessageSquare, 
  User, 
  Calendar, 
  ThumbsUp, 
  Clock, 
  Loader2,
  XCircle,
  Award
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { Review } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved'>('all');

  useEffect(() => {
    fetchReviews();
  }, []);

  async function fetchReviews() {
    setLoading(true);
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (data) setReviews(data);
    setLoading(false);
  }

  const handleApprove = async (id: string, currentStatus: boolean) => {
    const { error } = await (supabase as any)
      .from('reviews')
      .update({ is_approved: !currentStatus })
      .eq('id', id);
    
    if (!error) fetchReviews();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to permanently delete this review?')) {
      const { error } = await supabase.from('reviews').delete().eq('id', id);
      if (!error) fetchReviews();
    }
  };

  const filteredReviews = reviews.filter(r => {
    const matchesSearch = r.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         r.message.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === 'all' ? true : (filter === 'approved' ? r.is_approved : !r.is_approved);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-16">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
           <span className="text-[10px] text-brand-gold font-black uppercase tracking-[0.4em] mb-4 block">Feedback Logs</span>
           <h1 className="text-4xl md:text-5xl font-playfair text-brand-brown tracking-tighter">Community Reviews</h1>
        </div>
        <div className="flex bg-white border border-brand-beige/30 p-1 shadow-sm rounded-sm">
           {(['all', 'pending', 'approved'] as const).map((f) => (
             <button
               key={f}
               onClick={() => setFilter(f)}
               className={`px-6 py-2 text-[9px] uppercase font-black tracking-widest rounded-sm transition-all duration-300 ${filter === f ? 'bg-brand-brown text-white' : 'text-brand-soft-brown hover:bg-brand-paper'}`}
             >
               {f}
             </button>
           ))}
        </div>
      </header>

      {/* Filter and Search */}
      <div className="bg-white border border-brand-beige/30 p-4 flex flex-col md:flex-row gap-4 items-center">
         <div className="relative flex-1 w-full">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-brown/40" size={16} />
            <input
              type="text"
              placeholder="Search by customer or content..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-brand-paper/20 pl-16 pr-8 py-4 text-sm font-bold text-brand-brown outline-none focus:border-brand-brown transition-colors uppercase tracking-widest"
            />
         </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-40">
           <Loader2 className="animate-spin text-brand-brown mb-6" size={40} />
           <p className="text-xs uppercase tracking-widest font-black text-brand-soft-brown opacity-60">Curating Voices...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {filteredReviews.length > 0 ? (
            filteredReviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className={`bg-white border p-12 shadow-sm relative group transition-all duration-500 overflow-hidden ${review.is_approved ? 'border-brand-beige/30 opacity-60 hover:opacity-100' : 'border-amber-500/20 bg-amber-50/5'}`}
              >
                {!review.is_approved && (
                  <div className="absolute top-0 right-0 p-2 bg-amber-500 text-white text-[8px] font-black uppercase tracking-widest px-3">
                     Pending Review
                  </div>
                )}
                
                <div className="flex items-center gap-6 mb-10">
                   <div className="w-14 h-14 bg-brand-paper rounded-full flex items-center justify-center text-brand-brown border border-brand-beige/20 shadow-sm relative overflow-hidden">
                      <User size={24} className="opacity-20 translate-y-1" />
                      <div className="absolute inset-x-0 bottom-0 py-1 bg-brand-brown/10 text-center">
                         <Award size={8} className="text-brand-gold mx-auto" />
                      </div>
                   </div>
                   <div>
                      <h3 className="text-lg font-playfair font-black text-brand-brown tracking-widest uppercase">{review.customer_name}</h3>
                      <div className="flex items-center gap-4 text-[9px] uppercase tracking-widest font-black text-brand-gold mt-1 opacity-60">
                         <span className="flex items-center gap-2"><Calendar size={10} /> {new Date(review.created_at).toLocaleDateString()}</span>
                      </div>
                   </div>
                </div>

                <div className="relative mb-12">
                   <MessageSquare className="absolute -left-6 -top-4 text-brand-gold/10" size={60} />
                   <p className="text-sm font-medium text-brand-soft-brown italic leading-loose relative z-10 pl-6">
                     "{review.message}"
                   </p>
                </div>

                <div className="flex items-center gap-4 pt-10 border-t border-brand-beige/20 mt-auto">
                   <button
                    onClick={() => handleApprove(review.id, review.is_approved)}
                    className={`flex-1 py-4 flex items-center justify-center gap-3 text-[10px] font-black uppercase tracking-widest transition-all duration-300 rounded-sm shadow-sm ${review.is_approved ? 'bg-white border border-brand-beige hover:border-red-500 hover:text-red-500 text-brand-brown/40' : 'bg-brand-brown text-white shadow-xl shadow-brand-brown/10'}`}
                   >
                     {review.is_approved ? <><XCircle size={14} /> Revoke</> : <><CheckCircle2 size={14} /> Approve Ritual</>}
                   </button>
                   <button 
                    onClick={() => handleDelete(review.id)}
                    className="p-4 bg-white border border-brand-beige text-red-500/40 hover:text-red-600 hover:bg-red-50 transition-all duration-300 rounded-sm"
                   >
                     <Trash2 size={18} />
                   </button>
                </div>
                
                <div className="absolute -bottom-8 -right-8 p-12 text-brand-brown opacity-[0.02] rotate-12 pointer-events-none">
                    <ThumbsUp size={160} />
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center py-40 border-2 border-dashed border-brand-beige/30 bg-brand-paper/10 text-center">
               <MessageSquare className="text-brand-brown/10 mb-8 opacity-20" size={100} />
               <h4 className="text-xl font-playfair text-brand-brown opacity-60 uppercase tracking-widest">{filter === 'all' ? 'The Ledger is Empty' : `No ${filter} Reviews`}</h4>
               <p className="text-xs uppercase tracking-widest mt-4 text-brand-soft-brown opacity-40 font-black">Waiting for customer voices to reach the ARTH archives.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
