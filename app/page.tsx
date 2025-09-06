"use client";

import Hero from '@/components/home/Hero';
import PropertySelector from '@/components/home/PropertySelector';
import BrandStory from '@/components/home/BrandStory';
import CurrentOffers from '@/components/home/CurrentOffers';
import QuickBooking from '@/components/home/QuickBooking';
import Testimonials from '@/components/home/Testimonials';

export default function Home() {
  return (
    <div>
      <Hero />
      <QuickBooking />
      <PropertySelector />
      <BrandStory />
      <CurrentOffers />
      <Testimonials />
    </div>
  );
}