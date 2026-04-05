'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  ClipboardList, 
  MessageSquare, 
  LogOut, 
  ChevronRight,
  Menu,
  X,
  Loader2
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { motion, AnimatePresence } from 'framer-motion';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // TEMPORARY BYPASS FOR PREVIEW
    setLoading(false);
    
    /* 
    async function checkUser() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        if (pathname !== '/admin/login') {
          router.push('/admin/login');
        }
      }
      setLoading(false);
    }
    checkUser();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT') {
        router.push('/admin/login');
      }
    });

    return () => subscription.unsubscribe();
    */
  }, [router, pathname]);

  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-paper">
        <Loader2 className="animate-spin text-brand-brown" size={40} />
      </div>
    );
  }

  const navItems = [
    { name: 'Overview', href: '/admin', icon: LayoutDashboard },
    { name: 'Products', href: '/admin/products', icon: ShoppingBag },
    { name: 'Orders', href: '/admin/orders', icon: ClipboardList },
    { name: 'Reviews', href: '/admin/reviews', icon: MessageSquare },
  ];

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/admin/login');
  };

  return (
    <div className="min-h-screen bg-brand-paper/20 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden bg-white border-b border-brand-beige/30 p-4 flex justify-between items-center sticky top-0 z-50">
        <span className="text-2xl font-playfair font-black text-brand-brown tracking-tighter uppercase">ARTH Admin</span>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-brand-brown">
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <AnimatePresence>
        {(isSidebarOpen || !isSidebarOpen) && (
          <motion.aside 
            className={`fixed inset-y-0 left-0 z-40 w-72 bg-white border-r border-brand-beige/30 transform transition-transform duration-300 md:relative md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:block'}`}
          >
            <div className="h-full flex flex-col justify-between py-12 px-8">
              <div>
                <div className="mb-20">
                  <h1 className="text-3xl font-playfair font-black tracking-tighter text-brand-brown uppercase">ARTH Portal</h1>
                  <p className="text-[10px] text-brand-gold font-black uppercase tracking-[0.3em] mt-2 opacity-60">Owner Dashboard</p>
                </div>

                <nav className="space-y-4">
                  {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setIsSidebarOpen(false)}
                        className={`flex items-center justify-between p-4 rounded-sm transition-all duration-300 group ${isActive ? 'bg-brand-brown text-white shadow-xl shadow-brand-brown/10' : 'text-brand-soft-brown hover:bg-brand-beige/20 hover:text-brand-brown'}`}
                      >
                        <div className="flex items-center gap-4">
                          <item.icon size={18} />
                          <span className="text-xs uppercase tracking-[0.2em] font-black">{item.name}</span>
                        </div>
                        {isActive && <motion.div layoutId="nav-highlight" className="text-brand-gold opacity-50"><ChevronRight size={14} /></motion.div>}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-12 border-t border-brand-beige/20">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-4 p-4 text-red-500/60 hover:text-red-600 hover:bg-red-50 transition-all duration-300 rounded-sm"
                >
                  <LogOut size={18} />
                  <span className="text-xs uppercase tracking-[0.2em] font-black leading-relaxed">Sign Out</span>
                </button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 p-8 md:p-16 max-w-7xl mx-auto w-full pt-12 md:pt-16 pb-24">
        {children}
      </main>
    </div>
  );
}
