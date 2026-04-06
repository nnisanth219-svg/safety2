import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import ProcessSection from './components/ProcessSection';
import ResourcesSection from './components/ResourcesSection';

export default function HomePage() {
  return (
    <main className="relative bg-deep-navy min-h-screen">
      {/* Vertical grid lines */}
      <div className="grid-overlay" aria-hidden="true">
        <div className="grid-inner">
          {[0, 1, 2, 3, 4]?.map((i) => (
            <div key={i} className="grid-line-v" />
          ))}
        </div>
      </div>
      {/* Noise texture overlay */}
      <div className="noise-overlay" aria-hidden="true" />
      <Header />
      <HeroSection />
      <ProcessSection />
      <ResourcesSection />
      <Footer />
    </main>
  );
}