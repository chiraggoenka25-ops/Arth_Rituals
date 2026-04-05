'use client';

import React, { useState, useEffect } from 'react';
import { 
  Search, 
  ChevronDown, 
  ChevronUp, 
  Phone, 
  MapPin, 
  Calendar, 
  Package, 
  CheckCircle2, 
  Clock, 
  User,
  ArrowRight,
  Loader2
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { Order, OrderItem } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';

interface OrderWithItems extends Order {
  order_items: OrderItem[];
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<OrderWithItems[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {
    setLoading(true);
    const { data, error } = await supabase
      .from('orders')
      .select('*, order_items(*)')
      .order('created_at', { ascending: false });
    
    if (data) setOrders(data as OrderWithItems[]);
    setLoading(false);
  }

  const toggleOrder = (id: string) => {
    setExpandedOrder(expandedOrder === id ? null : id);
  };

  const updateStatus = async (id: string, status: string) => {
    const { error } = await (supabase as any)
      .from('orders')
      .update({ status })
      .eq('id', id);
    if (!error) fetchOrders();
  };

  const filteredOrders = orders.filter(o => 
    o.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    o.phone_number.includes(searchQuery)
  );

  return (
    <div className="space-y-16">
      <header>
        <span className="text-[10px] text-brand-gold font-black uppercase tracking-[0.4em] mb-4 block">Sales Logs</span>
        <h1 className="text-4xl md:text-5xl font-playfair text-brand-brown tracking-tighter">Order History</h1>
      </header>

      {/* Filter and Search */}
      <div className="bg-white border border-brand-beige/30 p-4 flex flex-col md:flex-row gap-4 items-center">
         <div className="relative flex-1 w-full">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-brown/40" size={16} />
            <input
              type="text"
              placeholder="Search by name or contact..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-brand-paper/20 pl-16 pr-8 py-4 text-sm font-bold text-brand-brown outline-none focus:border-brand-brown transition-colors uppercase tracking-widest"
            />
         </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-40">
           <Loader2 className="animate-spin text-brand-brown mb-6" size={40} />
           <p className="text-xs uppercase tracking-widest font-black text-brand-soft-brown opacity-60">Scanning Ledger...</p>
        </div>
      ) : (
        <div className="space-y-8">
          {filteredOrders.map((order, index) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white border border-brand-beige/30 shadow-sm relative overflow-hidden group"
            >
              {/* Header / Summary Card */}
              <div 
                onClick={() => toggleOrder(order.id)}
                className="p-8 cursor-pointer hover:bg-brand-paper/20 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-8"
              >
                 <div className="flex items-center gap-8">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center border border-brand-beige/20 shadow-inner ${order.status === 'completed' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                       {order.status === 'completed' ? <CheckCircle2 size={24} /> : <Clock size={24} />}
                    </div>
                    <div>
                       <h3 className="text-xl font-playfair text-brand-brown mb-1 uppercase tracking-widest font-black">{order.customer_name}</h3>
                       <div className="flex items-center gap-6 text-[10px] uppercase font-black tracking-widest text-brand-soft-brown opacity-40">
                          <span className="flex items-center gap-2"><Calendar size={12} /> {new Date(order.created_at).toLocaleDateString()}</span>
                          <span className="flex items-center gap-2 italic">#{order.id.slice(0, 8)}</span>
                       </div>
                    </div>
                 </div>

                 <div className="flex items-center gap-12">
                    <div className="text-right">
                       <p className="text-[10px] uppercase font-black tracking-widest text-brand-gold mb-1">Exchange Total</p>
                       <p className="text-2xl font-playfair font-black text-brand-brown">₹{order.total_amount}</p>
                    </div>
                    <div className="p-2 text-brand-brown opacity-20 transition-transform duration-300 group-hover:translate-x-1">
                       {expandedOrder === order.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </div>
                 </div>
              </div>

              {/* Expanded Details */}
              <AnimatePresence>
                {expandedOrder === order.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden border-t border-brand-beige/20 bg-brand-paper/10"
                  >
                    <div className="p-12 grid grid-cols-1 md:grid-cols-12 gap-16">
                       {/* Customer Info */}
                       <div className="md:col-span-4 space-y-10">
                          <div className="space-y-6">
                             <h4 className="text-[10px] uppercase tracking-widest font-black text-brand-gold opacity-60 flex items-center gap-4">
                                <User size={12} /> Contact Information <div className="h-[1px] w-full bg-brand-beige/30"></div>
                             </h4>
                             <div className="space-y-6 bg-white p-6 border border-brand-beige/20 shadow-sm">
                                <p className="text-sm font-bold text-brand-brown flex items-center gap-4"><Phone size={14} className="opacity-40" /> {order.phone_number}</p>
                                <div className="text-sm font-bold text-brand-brown flex items-start gap-4 leading-relaxed">
                                   <MapPin size={14} className="opacity-40 mt-1 flex-shrink-0" />
                                   <div>
                                      <p>{order.address_line1}</p>
                                      <p>{order.area_locality}</p>
                                      <p>{order.city}, {order.state} - {order.pincode}</p>
                                   </div>
                                </div>
                                {order.order_note && (
                                   <div className="pt-4 border-t border-brand-beige/10">
                                      <p className="text-[10px] uppercase font-black tracking-widest text-brand-gold opacity-60 mb-2">Order Note</p>
                                      <p className="text-xs text-brand-soft-brown italic leading-relaxed">"{order.order_note}"</p>
                                   </div>
                                )}
                             </div>
                          </div>

                          <div className="space-y-6">
                             <h4 className="text-[10px] uppercase tracking-widest font-black text-brand-gold opacity-60 flex items-center gap-4">
                                <Package size={12} /> Fulfillment <div className="h-[1px] w-full bg-brand-beige/30"></div>
                             </h4>
                             <div className="flex gap-4">
                                <button
                                  onClick={() => updateStatus(order.id, 'completed')}
                                  className={`flex-1 py-4 text-[10px] font-black uppercase tracking-widest rounded-sm transition-all duration-300 ${order.status === 'completed' ? 'bg-emerald-600 text-white' : 'bg-white border border-brand-beige hover:border-emerald-500 hover:text-emerald-600'}`}
                                >
                                  Complete Order
                                </button>
                                <button
                                  onClick={() => updateStatus(order.id, 'pending')}
                                  className={`flex-1 py-4 text-[10px] font-black uppercase tracking-widest rounded-sm transition-all duration-300 ${order.status === 'pending' ? 'bg-amber-500 text-white' : 'bg-white border border-brand-beige hover:border-amber-500 hover:text-amber-600'}`}
                                >
                                  Mark Pending
                                </button>
                             </div>
                          </div>
                          
                          <a 
                            href={`https://wa.me/${order.phone_number.replace(/\D/g, '')}`} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="btn-primary w-full py-4 flex items-center justify-center gap-4 bg-emerald-600 border-none relative overflow-hidden uppercase font-black text-[10px] tracking-widest"
                          >
                            Chat via WhatsApp <ArrowRight size={14} />
                          </a>
                       </div>

                       {/* Products List */}
                       <div className="md:col-span-8">
                          <h4 className="text-[10px] uppercase tracking-widest font-black text-brand-gold opacity-60 mb-10 flex items-center gap-4">
                             <Package size={12} /> Manifest / Products <div className="h-[1px] w-full bg-brand-beige/30"></div>
                          </h4>
                          <div className="bg-white border border-brand-beige/20 shadow-sm overflow-x-auto">
                             <table className="min-w-[600px] w-full text-left">
                                <thead className="bg-brand-paper/30 border-b border-brand-beige/20">
                                   <tr>
                                      <th className="p-6 text-[9px] uppercase font-black tracking-widest text-brand-soft-brown">Design</th>
                                      <th className="p-6 text-[9px] uppercase font-black tracking-widest text-brand-soft-brown text-center">Qty</th>
                                      <th className="p-6 text-[9px] uppercase font-black tracking-widest text-brand-soft-brown text-right">Price</th>
                                   </tr>
                                </thead>
                                <tbody className="divide-y divide-brand-beige/10">
                                   {order.order_items?.map((item) => (
                                      <tr key={item.id} className="hover:bg-brand-paper/10 transition-colors">
                                         <td className="p-6 text-sm font-bold text-brand-brown uppercase tracking-widest">{item.product_name}</td>
                                         <td className="p-6 text-sm font-playfair font-black text-brand-brown text-center opacity-40">x{item.quantity}</td>
                                         <td className="p-6 text-sm font-playfair font-black text-brand-brown text-right uppercase tracking-widest opacity-80">₹{item.price_at_purchase * item.quantity}</td>
                                      </tr>
                                   ))}
                                   <tr className="bg-brand-paper/10">
                                      <td colSpan={2} className="p-6 text-[10px] uppercase font-black tracking-widest text-brand-brown">Estimated Total</td>
                                      <td className="p-6 text-xl font-playfair font-black text-brand-brown text-right uppercase tracking-widest underline decoration-brand-gold underline-offset-4 decoration-2">₹{order.total_amount}</td>
                                   </tr>
                                </tbody>
                             </table>
                          </div>
                          
                          <p className="text-[9px] uppercase tracking-widest mt-8 text-brand-soft-brown opacity-20 font-black leading-relaxed">
                             System verification logged. Manual cross-check recommended for international shipping.
                          </p>
                       </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
