import React from 'react';

export default function AboutSection() {
    const features: string[] = [
    "Creativity with discipline and heart",
    "Future-ready AI-powered concepts",
    "Real-world engineering insight",
    "Bold, modern visual solutions"
  ];

  return (
    <section id="about" className="py-32 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-r from-green-900/10 to-lime-900/10 backdrop-blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <h2 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-green-400 to-lime-300 bg-clip-text text-transparent tracking-tight pixel-font">
                Our Mission
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-lime-400 rounded-full mb-8"></div>
            </div>
            
            <div className="space-y-6">
              <p className="text-xl text-white/80 leading-relaxed font-light">
                Founded by friends from Civil and AI engineering backgrounds, Zalont specializes in creating 
                high-impact designs across digital, print, branding, UI/UX, and immersive media.
              </p>
              <p className="text-xl text-white/80 leading-relaxed font-light">
                We combine real-world insight with future-ready tools to help startups, colleges, and 
                businesses stand out in both aesthetics and strategy.
              </p>
            </div>
            
            <div className="bg-gradient-to-r from-green-500/10 to-lime-500/10 backdrop-blur-2xl border border-green-400/20 rounded-3xl p-8 shadow-2xl">
              <p className="text-2xl font-light text-green-100 mb-2 leading-relaxed">
                "Design that doesn't just look good — but thinks, adapts, and connects."
              </p>
              <div className="w-16 h-0.5 bg-gradient-to-r from-green-400 to-lime-400 rounded-full mt-4"></div>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-green-400/20 to-lime-400/20 rounded-3xl blur-2xl"></div>
            
            <div className="relative bg-green-500/5 backdrop-blur-2xl border border-green-400/10 rounded-3xl p-10 shadow-2xl">
              <h3 className="text-3xl font-bold mb-8 text-center text-white tracking-tight">What We Deliver</h3>
              
              <div className="space-y-6">
                {features.map((item, index) => (
                  <div key={index} className="flex items-center space-x-4 group">
                    <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-lime-400 rounded-full shadow-lg group-hover:scale-125 transition-transform duration-300"></div>
                    <span className="text-white/90 text-lg font-light group-hover:text-white transition-colors duration-300">{item}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 pt-6 border-t border-green-400/10">
                <div className="flex justify-center space-x-4">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-lime-400 rounded-full animate-pulse delay-100"></div>
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse delay-200"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );



}