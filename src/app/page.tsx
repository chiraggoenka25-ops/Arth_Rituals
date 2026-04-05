'use client';

import React from 'react';
import Hero from '@/components/sections/Hero';
import FeaturedProducts from '@/components/sections/FeaturedProducts';
import BrandStory from '@/components/sections/BrandStory';
import Benefits from '@/components/sections/Benefits';
import Testimonials from '@/components/sections/Testimonials';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      {/* 1. Hero Section: Premium Spotlight */}
      <Hero />
      
      {/* 2. Featured Products: Showing only 4 core bars */}
      <FeaturedProducts limit={4} />
      
      {/* 3. Brand Story: Handcrafted Narrative */}
      <BrandStory />
      
      {/* 4. Benefits: Core Brand Advantages */}
      <Benefits />
      
      {/* 5. Testimonials: Dynamic Supabase Reviews + Fallbacks */}
      <Testimonials />
      
      {/* 6. Contact: Final CTA Section */}
      <Contact />
    </main>
  );
}
