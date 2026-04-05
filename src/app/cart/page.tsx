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
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    addressLine1: '',
    areaOrLocality: '',
    city: '',
    state: '',
    pincode: '',
    orderNote: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    const trimmed = {
      fullName: formData.fullName.trim(),
      phoneNumber: formData.phoneNumber.trim().replace(/\D/g, ''),
      addressLine1: formData.addressLine1.trim(),
      areaOrLocality: formData.areaOrLocality.trim(),
      city: formData.city.trim(),
      state: formData.state.trim(),
      pincode: formData.pincode.trim(),
    };

    if (!trimmed.fullName) newErrors.fullName = 'Full name is required';
    if (!trimmed.phoneNumber) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (trimmed.phoneNumber.length < 10) {
      newErrors.phoneNumber = 'Enter a valid phone number';
    }
    if (!trimmed.addressLine1) newErrors.addressLine1 = 'Address is required';
    if (!trimmed.areaOrLocality) newErrors.areaOrLocality = 'Area/Locality is required';
    if (!trimmed.city) newErrors.city = 'City is required';
    if (!trimmed.state) newErrors.state = 'State is required';
    if (!trimmed.pincode) {
      newErrors.pincode = 'Pincode is required';
    } else if (!/^\d{6}$/.test(trimmed.pincode)) {
      newErrors.pincode = 'Enter a valid 6-digit pincode';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isFormValid = () => {
    return (
      formData.fullName.trim() !== '' &&
      formData.phoneNumber.trim().length >= 10 &&
      formData.addressLine1.trim() !== '' &&
      formData.areaOrLocality.trim() !== '' &&
      formData.city.trim() !== '' &&
      formData.state.trim() !== '' &&
      /^\d{6}$/.test(formData.pincode.trim())
    );
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    setCheckoutError(null);

    try {
      if (!supabase) {
        throw new Error('Supabase client not initialized. Check your environment variables.');
      }

      // 1. Create the order in Supabase
      const { data: orderData, error: orderError } = await (supabase as any)
        .from('orders')
        .insert({
          customer_name: formData.fullName.trim(),
          phone_number: formData.phoneNumber.trim(),
          address_line1: formData.addressLine1.trim(),
          area_locality: formData.areaOrLocality.trim(),
          city: formData.city.trim(),
          state: formData.state.trim(),
          pincode: formData.pincode.trim(),
          order_note: formData.orderNote.trim() || null,
          total_amount: cartTotal,
          status: 'pending'
        })
        .select()
        .single();

      if (orderError) {
        console.error('CRITICAL: Order Save Error:', orderError);
        throw new Error(`Order Save Failed: ${orderError.message}`);
      }

      if (!orderData) {
        throw new Error('Order was created but no data was returned.');
      }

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

      if (itemsError) {
        console.error('CRITICAL: Items Save Error:', itemsError);
        throw new Error(`Items Save Failed: ${itemsError.message}`);
      }

      // 3. Construct WhatsApp Message
      const itemsList = cart.map(item => `- ${item.name} x${item.quantity}`).join('\n');
      const message = `Hi ARTH, I want to place an order:\n\n` +
        `${itemsList}\n\n` +
        `Total: ₹${cartTotal}\n\n` +
        `Customer Details:\n` +
        `Name: ${formData.fullName.trim()}\n` +
        `Phone: ${formData.phoneNumber.trim()}\n` +
        `Address: ${formData.addressLine1.trim()}, ${formData.areaOrLocality.trim()}, ${formData.city.trim()}, ${formData.state.trim()} - ${formData.pincode.trim()}\n\n` +
        (formData.orderNote.trim() ? `Note: ${formData.orderNote.trim()}\n\n` : '') +
        `Please confirm my order.`;

      const whatsappUrl = `https://wa.me/919942528803?text=${encodeURIComponent(message)}`;

      // 4. Redirect to WhatsApp
      window.location.href = whatsappUrl;
      
      // 5. Clear cart and reset form (Optional, as redirect leaves the page, but good practice)
      clearCart();
      setFormData({
        fullName: '',
        phoneNumber: '',
        addressLine1: '',
        areaOrLocality: '',
        city: '',
        state: '',
        pincode: '',
        orderNote: ''
      });
      setIsSubmitting(false);

    } catch (error: any) {
      console.error('Checkout error:', error);
      setCheckoutError(error.message || 'There was an error processing your order. Please try again.');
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
               
                <div className="space-y-6">
                  <div className="relative">
                    <User className="absolute left-4 top-4 text-brand-brown/40" size={16} />
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={formData.fullName}
                      onChange={e => {
                        setFormData({...formData, fullName: e.target.value});
                        if (errors.fullName) setErrors({...errors, fullName: ''});
                      }}
                      className={`w-full pl-12 pr-4 py-4 bg-brand-paper/30 border ${errors.fullName ? 'border-red-400' : 'border-brand-beige/50'} text-sm outline-none focus:border-brand-brown transition-colors`}
                    />
                    {errors.fullName && <p className="text-[10px] text-red-500 mt-1 font-bold">{errors.fullName}</p>}
                  </div>

                  <div className="relative">
                    <Phone className="absolute left-4 top-4 text-brand-brown/40" size={16} />
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      value={formData.phoneNumber}
                      onChange={e => {
                        setFormData({...formData, phoneNumber: e.target.value});
                        if (errors.phoneNumber) setErrors({...errors, phoneNumber: ''});
                      }}
                      className={`w-full pl-12 pr-4 py-4 bg-brand-paper/30 border ${errors.phoneNumber ? 'border-red-400' : 'border-brand-beige/50'} text-sm outline-none focus:border-brand-brown transition-colors`}
                    />
                    {errors.phoneNumber && <p className="text-[10px] text-red-500 mt-1 font-bold">{errors.phoneNumber}</p>}
                  </div>

                  <div className="relative">
                    <MapPin className="absolute left-4 top-4 text-brand-brown/40" size={16} />
                    <input
                      type="text"
                      placeholder="Address Line 1"
                      value={formData.addressLine1}
                      onChange={e => {
                        setFormData({...formData, addressLine1: e.target.value});
                        if (errors.addressLine1) setErrors({...errors, addressLine1: ''});
                      }}
                      className={`w-full pl-12 pr-4 py-4 bg-brand-paper/30 border ${errors.addressLine1 ? 'border-red-400' : 'border-brand-beige/50'} text-sm outline-none focus:border-brand-brown transition-colors`}
                    />
                    {errors.addressLine1 && <p className="text-[10px] text-red-500 mt-1 font-bold">{errors.addressLine1}</p>}
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Area / Locality"
                      value={formData.areaOrLocality}
                      onChange={e => {
                        setFormData({...formData, areaOrLocality: e.target.value});
                        if (errors.areaOrLocality) setErrors({...errors, areaOrLocality: ''});
                      }}
                      className={`w-full px-4 py-4 bg-brand-paper/30 border ${errors.areaOrLocality ? 'border-red-400' : 'border-brand-beige/50'} text-sm outline-none focus:border-brand-brown transition-colors`}
                    />
                    {errors.areaOrLocality && <p className="text-[10px] text-red-500 mt-1 font-bold">{errors.areaOrLocality}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="City"
                        value={formData.city}
                        onChange={e => {
                          setFormData({...formData, city: e.target.value});
                          if (errors.city) setErrors({...errors, city: ''});
                        }}
                        className={`w-full px-4 py-4 bg-brand-paper/30 border ${errors.city ? 'border-red-400' : 'border-brand-beige/50'} text-sm outline-none focus:border-brand-brown transition-colors`}
                      />
                      {errors.city && <p className="text-[10px] text-red-500 mt-1 font-bold">{errors.city}</p>}
                    </div>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="State"
                        value={formData.state}
                        onChange={e => {
                          setFormData({...formData, state: e.target.value});
                          if (errors.state) setErrors({...errors, state: ''});
                        }}
                        className={`w-full px-4 py-4 bg-brand-paper/30 border ${errors.state ? 'border-red-400' : 'border-brand-beige/50'} text-sm outline-none focus:border-brand-brown transition-colors`}
                      />
                      {errors.state && <p className="text-[10px] text-red-500 mt-1 font-bold">{errors.state}</p>}
                    </div>
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Pincode"
                      maxLength={6}
                      value={formData.pincode}
                      onChange={e => {
                        setFormData({...formData, pincode: e.target.value});
                        if (errors.pincode) setErrors({...errors, pincode: ''});
                      }}
                      className={`w-full px-4 py-4 bg-brand-paper/30 border ${errors.pincode ? 'border-red-400' : 'border-brand-beige/50'} text-sm outline-none focus:border-brand-brown transition-colors`}
                    />
                    {errors.pincode && <p className="text-[10px] text-red-500 mt-1 font-bold">{errors.pincode}</p>}
                  </div>

                  <div className="relative">
                    <textarea
                      placeholder="Order Note (Optional)"
                      value={formData.orderNote}
                      onChange={e => setFormData({...formData, orderNote: e.target.value})}
                      className="w-full px-4 py-4 bg-brand-paper/30 border border-brand-beige/50 text-sm outline-none focus:border-brand-brown transition-colors min-h-[100px] resize-none"
                    />
                  </div>
                </div>

                {checkoutError && (
                  <div className="p-4 bg-red-50 border border-red-100 text-red-600 text-xs font-bold uppercase tracking-wider text-center">
                    {checkoutError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting || !isFormValid()}
                  className={`btn-primary w-full py-5 flex items-center justify-center gap-4 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden mt-12 ${(!isFormValid() || isSubmitting) ? 'opacity-50 cursor-not-allowed grayscale' : ''}`}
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
