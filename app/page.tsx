import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import Navigation from '@/components/Navigation';
import ServicesSection from '@/components/ServicesSection';
import TeamSection from '@/components/TeamSection';
import React from 'react';
import { Toaster } from 'sonner';

export default function Home() {
  return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-green-900 to-slate-900">
        <div className="fixed inset-0 opacity-40">
          <div className="absolute inset-0 bg-gradient-to-br from-green-900/5 to-lime-900/5"></div>
        </div>
        
        {/* Matrix rain effect */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute text-green-400 text-xs opacity-20 animate-matrix-rain"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 8}s`,
                animationDuration: `${8 + Math.random() * 4}s`
              }}
            >
              {Math.random() > 0.5 ? '01010101' : '10101010'}
            </div>
          ))}
        </div>
        
        <Toaster 
          theme="dark"
          toastOptions={{
            style: {
              background: 'rgba(34, 197, 94, 0.1)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(34, 197, 94, 0.2)',
              color: 'white',
            },
          }}
        />
        
        <Navigation />
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <TeamSection />
        <ContactSection />
        <Footer />
      </div>
    );
}
