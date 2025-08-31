import React from 'react';

export default function Footer() {

const footerLinks: string[] = ["Portfolio", "Services", "Contact"];

return (
    <footer className="py-20 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
      
      <div className="max-w-6xl mx-auto text-center relative">
        <div className="bg-green-500/5 backdrop-blur-2xl border border-green-400/10 rounded-3xl p-12 shadow-2xl">
          <div className="mb-8">
            <div className="text-4xl font-black mb-4 bg-gradient-to-r from-green-400 to-lime-300 bg-clip-text text-transparent tracking-tight pixel-font">
              ZALONT
            </div>
            <div className="w-16 h-0.5 bg-gradient-to-r from-green-400 to-lime-400 mx-auto rounded-full"></div>
          </div>
          
          <p className="text-white/60 mb-8 font-light text-lg">
            Creative-Tech Studio • Design • AI • Engineering
          </p>
          
          <div className="flex justify-center space-x-8 mb-8">
            {footerLinks.map((link, index) => (
              <a 
                key={index}
                href="#" 
                className="text-white/60 hover:text-white transition-colors duration-300 font-light hover:scale-105 transform"
              >
                {link}
              </a>
            ))}
          </div>
          
          <div className="flex justify-center items-center space-x-4">
            <div className="flex space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-lime-400 rounded-full animate-pulse delay-100"></div>
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse delay-200"></div>
            </div>
            <span className="text-white/40 text-sm font-light">Crafted with precision and creativity</span>
            <div className="flex space-x-2">
              <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse delay-300"></div>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse delay-400"></div>
              <div className="w-2 h-2 bg-lime-400 rounded-full animate-pulse delay-500"></div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}