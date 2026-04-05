'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Lock, Mail, ArrowRight, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { motion } from 'framer-motion';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    async function checkUser() {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        router.push('/admin');
      }
    }
    checkUser();
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      router.push('/admin');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center container mx-auto px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white border border-brand-beige/30 p-12 shadow-[0_30px_100px_-20px_rgba(45,36,30,0.1)] relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-8 text-brand-gold opacity-[0.05]">
          <ShieldCheck size={120} />
        </div>

        <div className="text-center mb-12 relative z-10">
          <h1 className="text-3xl font-playfair text-brand-brown mb-4 tracking-tighter uppercase font-black">Owner Portal</h1>
          <p className="text-xs text-brand-soft-brown font-black uppercase tracking-[0.3em] opacity-40 leading-relaxed">Secure Access for ARTH Administrators</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-700 p-4 border border-red-100 text-xs font-bold uppercase tracking-widest mb-10 shadow-sm leading-relaxed">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-10 relative z-10">
          <div className="relative">
            <Mail className="absolute left-0 top-1/2 -translate-y-1/2 text-brand-brown/40" size={16} />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent border-b-2 border-brand-beige/50 pl-10 pr-4 py-4 text-sm font-bold text-brand-brown outline-none focus:border-brand-brown transition-colors uppercase tracking-widest placeholder:text-brand-brown/20"
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-0 top-1/2 -translate-y-1/2 text-brand-brown/40" size={16} />
            <input
              type="password"
              placeholder="Private Key / Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent border-b-2 border-brand-beige/50 pl-10 pr-4 py-4 text-sm font-bold text-brand-brown outline-none focus:border-brand-brown transition-colors uppercase tracking-widest placeholder:text-brand-brown/20"
              required
            />
          </div>

          <button
            disabled={loading}
            className="btn-primary w-full py-5 flex items-center justify-center gap-4 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 mt-16 bg-brand-brown hover:bg-brand-dark-brown"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <span className="flex items-center gap-4 text-[11px] font-black tracking-[0.4em] uppercase">Authenticate <ArrowRight size={16} /></span>
            )}
          </button>
        </form>

        <p className="text-[10px] text-center mt-12 text-brand-soft-brown font-black uppercase tracking-[0.2em] opacity-30 leading-relaxed max-w-xs mx-auto">
          Authorization required to modify ARTH ritual data and manage orders.
        </p>
      </motion.div>
    </div>
  );
}
