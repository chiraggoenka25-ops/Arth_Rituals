'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  TrendingUp, 
  ShoppingBag, 
  MessageSquare, 
  Users, 
  ArrowUpRight, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  ClipboardList,
  ChevronRight
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { motion } from 'framer-motion';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalProducts: 0,
    totalReviews: 0,
    pendingReviews: 0,
    revenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      const [
        { count: orderCount, data: orders },
        { count: productCount },
        { count: reviewCount },
        { count: pendingReviewCount }
      ] = await Promise.all([
        supabase.from('orders').select('*', { count: 'exact' }),
        supabase.from('products').select('*', { count: 'exact' }),
        supabase.from('reviews').select('*', { count: 'exact' }),
        supabase.from('reviews').select('*', { count: 'exact' }).eq('is_approved', false)
      ]);

      setStats({
        totalOrders: orderCount || 0,
        totalProducts: productCount || 0,
        totalReviews: reviewCount || 0,
        pendingReviews: pendingReviewCount || 0,
        revenue: (orders as any)?.reduce((acc: number, order: any) => acc + order.total_amount, 0) || 0,
      });
      setLoading(false);
    }
    fetchStats();
  }, []);

  const cardStats = [
    { name: 'Total Revenue', value: `₹${stats.revenue}`, icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { name: 'Orders Placed', value: stats.totalOrders, icon: ClipboardList, color: 'text-blue-600', bg: 'bg-blue-50' },
    { name: 'Catalogue', value: stats.totalProducts, icon: ShoppingBag, color: 'text-amber-600', bg: 'bg-amber-50' },
    { name: 'Community Reviews', value: stats.totalReviews, icon: MessageSquare, color: 'text-pink-600', bg: 'bg-pink-50' },
  ];

  if (loading) {
     return <div className="animate-pulse space-y-12">
        <div className="h-12 w-1/4 bg-brand-beige/20 rounded-sm mb-12"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
           {[...Array(4)].map((_, i) => <div key={i} className="h-32 bg-brand-beige/10 rounded-sm"></div>)}
        </div>
     </div>
  }

  return (
    <div className="space-y-16">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
           <span className="text-[10px] text-brand-gold font-black uppercase tracking-[0.4em] mb-4 block">Dashboard Overview</span>
           <h1 className="text-4xl md:text-5xl font-playfair text-brand-brown tracking-tighter">Welcome back, Admin</h1>
        </div>
        <div className="flex gap-4">
           <div className="bg-white border border-brand-beige/30 p-4 shadow-sm flex items-center gap-4">
              <Clock size={16} className="text-brand-brown/40" />
              <span className="text-[10px] font-black uppercase tracking-widest text-brand-brown">Last Updated: {new Date().toLocaleTimeString()}</span>
           </div>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {cardStats.map((stat, i) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-10 border border-brand-beige/30 shadow-sm relative overflow-hidden group"
          >
            <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-full flex items-center justify-center mb-8 transition-transform duration-500 group-hover:scale-110`}>
              <stat.icon size={20} />
            </div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-soft-brown mb-2 opacity-60 leading-relaxed font-bold">{stat.name}</h3>
            <p className="text-3xl font-playfair font-black text-brand-brown tracking-tighter">{stat.value}</p>
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
               <stat.icon size={80} />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions / Critical Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
         {/* Pending Reviews */}
         <div className="bg-white border border-brand-beige/30 p-12 shadow-sm">
            <div className="flex justify-between items-center mb-12">
               <h3 className="text-xl font-playfair text-brand-brown flex items-center gap-4">
                  <AlertCircle className="text-amber-500" size={20} /> Attention Required 
               </h3>
               <Link href="/admin/reviews" className="text-[9px] uppercase tracking-widest font-black text-brand-gold hover:text-brand-brown transition-colors">View All &rarr;</Link>
            </div>
            {stats.pendingReviews > 0 ? (
               <div className="flex items-center justify-between p-6 bg-amber-50 border border-amber-100 rounded-sm shadow-inner group">
                  <div className="flex items-center gap-6">
                     <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-amber-600 shadow-sm group-hover:rotate-12 transition-transform duration-300">
                        <MessageSquare size={20} />
                     </div>
                     <div>
                        <h4 className="text-sm font-black uppercase tracking-widest text-brand-brown">{stats.pendingReviews} Pending Review{stats.pendingReviews > 1 ? 's' : ''}</h4>
                        <p className="text-xs text-brand-soft-brown opacity-60 font-medium">Customer voices waiting for approval</p>
                     </div>
                  </div>
                  <ChevronRight size={16} className="text-amber-400" />
               </div>
            ) : (
               <div className="flex flex-col items-center justify-center py-12 text-center">
                  <CheckCircle className="text-emerald-500 mb-6" size={40} />
                  <p className="text-sm font-medium text-brand-soft-brown italic">All reviews have been processed.</p>
               </div>
            )}
         </div>

         {/* Store Health */}
         <div className="bg-white border border-brand-beige/30 p-12 shadow-sm">
            <h3 className="text-xl font-playfair text-brand-brown mb-12 flex items-center gap-4">
               <TrendingUp className="text-emerald-500" size={20} /> Store Summary
            </h3>
            <div className="space-y-10">
               <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6">
                     <div className="w-10 h-10 bg-brand-paper flex items-center justify-center text-brand-brown">
                        <ShoppingBag size={18} />
                     </div>
                     <span className="text-sm font-bold text-brand-brown opacity-80">Catalog Status</span>
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full shadow-sm">Active</span>
               </div>
               <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6">
                     <div className="w-10 h-10 bg-brand-paper flex items-center justify-center text-brand-brown">
                        <Users size={18} />
                     </div>
                     <span className="text-sm font-bold text-brand-brown opacity-80">Customer Base</span>
                  </div>
                  <span className="text-sm font-playfair font-black text-brand-brown">{stats.totalOrders}</span>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

