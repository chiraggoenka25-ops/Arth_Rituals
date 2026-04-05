'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, MessageCircle, MapPin, User, Phone } from 'lucide-react';
import { useCart } from '@/components/CartContext';
import { supabase } from '@/lib/supabase';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const [formData, setFormData] = useState({ name: '', phone: '', city: '', locality: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    
    setIsSubmitting(true);

    try {
      // 1. Create the order in Supabase
      const { data: orderData, error: orderError } = await (supabase as any)
        .from('orders')
        .insert({
          customer_name: formData.name,
          phone_number: formData.phone,
          city: formData.city,
          locality: formData.locality,
          total_amount: cartTotal,
          status: 'pending'
        })
        .select()
        .single();

      if (orderError) throw orderError;

      // 2. Create order items
      const orderItems = cart.map(item => ({
        order_id: orderData.id,
        product_id: item.id,
        product_name: item.name,
        quantity: item.quantity,
        price_at_purchase: item.price
      }));

      const { error: itemsError } = await (supabase as any)
        .from('order_items')
        .insert(orderItems);

      if (itemsError) throw itemsError;

      // 3. Construct WhatsApp Message
      const message = `*NEW ORDER FROM ARTH*\n\n` +
        `*Customer Details:*\n` +
        `Name: ${formData.name}\n` +
        `Phone: ${formData.phone}\n` +
        `Address: ${formData.locality}, ${formData.city}\n\n` +
        `*Products:*\n` +
        cart.map(item => `- ${item.name} x ${item.quantity} (₹${item.price * item.quantity})`).join('\n') +
        `\n\n*Total Amount: ₹${cartTotal}*`;

      const whatsappUrl = `https://wa.me/919942528803?text=${encodeURIComponent(message)}`;

      // 4. Redirect to WhatsApp
      window.open(whatsappUrl, '_blank');
      
      // 5. Clear cart and reset form
      clearCart();
      setFormData({ name: '', phone: '', city: '', locality: '' });
      setIsSubmitting(false);

    } catch (error) {
      console.error('Checkout error:', error);
      alert('There was an error processing your order. Please try again.');
      setIsSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center container mx-auto px-4 px-4 text-center">
        <div className="w-24 h-24 bg-brand-beige/20 rounded-full flex items-center justify-center text-brand-brown mb-8 opacity-40">
           <ShoppingBag size={40} />
        </div>
        <h1 className="text-3xl font-playfair text-brand-brown mb-6 uppercase tracking-wider">Your bag is empty</h1>
        <p className="text-brand-soft-brown mb-12 max-w-sm font-medium opacity-60">Begin your self-care ritual by exploring our handcrafted collection.</p>
        <Link href="/products" className="btn-primary flex items-center gap-4 py-4 px-12">
          Explore Products <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      <h1 className="text-4xl md:text-5xl font-playfair text-brand-brown mb-16 text-center">Your Ritual Bag</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Cart Items */}
        <div className="lg:col-span-7 space-y-10">
          <AnimatePresence>
            {cart.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex flex-col sm:flex-row gap-8 pb-10 border-b border-brand-beige/20"
              >
                <div className="relative w-full sm:w-40 aspect-[4/5] bg-brand-beige/10 flex-shrink-0">
                  {item.image_url ? (
                    <Image
                      src={item.image_url}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                       <div className="border border-brand-brown/10 w-full h-full flex flex-col items-center justify-center bg-white/50">
                          <span className="text-[10px] text-brand-brown/40 font-black uppercase text-center">{item.name}</span>
                       </div>
                    </div>
                  )}
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-playfair text-brand-brown">{item.name}</h3>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-brand-soft-brown hover:text-red-500 transition-colors p-1"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                    <p className="text-sm text-brand-soft-brown font-medium opacity-60 mb-6">Artesanal Cold-Process Bar</p>
                  </div>

                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center border border-brand-beige/50 bg-white shadow-sm overflow-hidden">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-3 text-brand-brown hover:bg-brand-beige/20 transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-12 text-center text-sm font-bold text-brand-brown">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-3 text-brand-brown hover:bg-brand-beige/20 transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <p className="text-lg font-playfair text-brand-brown font-bold uppercase tracking-widest">
                      ₹{item.price * item.quantity}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Order Summary & Checkout Form */}
        <div className="lg:col-span-5 space-y-12">
          <div className="bg-white border border-brand-beige/40 p-10 shadow-[0_20px_50px_-20px_rgba(45,36,30,0.05)] sticky top-32">
            <h3 className="text-[10px] uppercase tracking-[0.4em] font-black text-brand-gold mb-12 block">Order Summary</h3>
            
            <div className="space-y-6 pb-10 border-b border-brand-beige/20 mb-10">
              <div className="flex justify-between items-center text-sm">
                <span className="text-brand-soft-brown font-bold uppercase tracking-widest opacity-60">Subtotal</span>
                <span className="text-brand-brown font-bold tracking-widest leading-relaxed opacity-90">₹{cartTotal}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-brand-soft-brown font-bold uppercase tracking-widest opacity-60">Shipping</span>
                <span className="text-brand-gold font-black uppercase tracking-widest text-[10px]">Calculated on Checkout</span>
              </div>
            </div>

            <div className="flex justify-between items-center mb-16">
              <span className="text-sm font-black uppercase tracking-[0.2em] text-brand-brown">Estimated Total</span>
              <span className="text-2xl font-playfair font-black text-brand-brown tracking-tighter shadow-sm">₹{cartTotal}</span>
            </div>

            <form onSubmit={handleCheckout} className="space-y-8">
               <h4 className="text-xs uppercase tracking-widest font-black text-brand-brown mb-2 opacity-30 mt-12 flex items-center gap-4">
                  Delivery Details <div className="h-[1px] w-full bg-brand-beige/30"></div>
               </h4>
               
               <div className="relative">
                 <User className="absolute left-4 top-4 text-brand-brown/40" size={16} />
                 <input
                   required
                   type="text"
                   placeholder="Full Name"
                   value={formData.name}
                   onChange={e => setFormData({...formData, name: e.target.value})}
                   className="w-full pl-12 pr-4 py-4 bg-brand-paper/30 border border-brand-beige/50 text-sm outline-none focus:border-brand-brown transition-colors"
                 />
               </div>

               <div className="relative">
                 <Phone className="absolute left-4 top-4 text-brand-brown/40" size={16} />
                 <input
                   required
                   type="tel"
                   placeholder="Phone Number"
                   value={formData.phone}
                   onChange={e => setFormData({...formData, phone: e.target.value})}
                   className="w-full pl-12 pr-4 py-4 bg-brand-paper/30 border border-brand-beige/50 text-sm outline-none focus:border-brand-brown transition-colors"
                 />
               </div>

               <div className="grid grid-cols-2 gap-6">
                  <div className="relative">
                    <MapPin className="absolute left-4 top-4 text-brand-brown/40" size={16} />
                    <input
                      required
                      type="text"
                      placeholder="City"
                      value={formData.city}
                      onChange={e => setFormData({...formData, city: e.target.value})}
                      className="w-full pl-12 pr-4 py-4 bg-brand-paper/30 border border-brand-beige/50 text-sm outline-none focus:border-brand-brown transition-colors"
                    />
                  </div>
                  <div className="relative">
                    <input
                      required
                      type="text"
                      placeholder="Locality"
                      value={formData.locality}
                      onChange={e => setFormData({...formData, locality: e.target.value})}
                      className="w-full px-4 py-4 bg-brand-paper/30 border border-brand-beige/50 text-sm outline-none focus:border-brand-brown transition-colors"
                    />
                  </div>
               </div>

               <button
                disabled={isSubmitting}
                className="btn-primary w-full py-5 flex items-center justify-center gap-4 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden mt-12"
               >
                 <span className="relative z-10 flex items-center gap-4 uppercase font-black tracking-[0.2em] text-[11px]">
                   {isSubmitting ? 'Processing Ritual...' : 'Checkout via WhatsApp'} <MessageCircle size={18} />
                 </span>
               </button>
            </form>

            <p className="text-[9px] uppercase tracking-widest text-center mt-12 text-brand-soft-brown font-black opacity-30 leading-relaxed">
               Secure checkout via WhatsApp. All orders are manually processed to ensure ARTH standards.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
