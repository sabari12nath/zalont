"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { redirectToInstagram } from "@/utils/redirects";


const codeSnippets = [
  `function createMagic() {
  return innovation;
}`,
  `const design = {
  creativity: true,
  ai: "powered"
};`,
  `if (vision) {
  build();
}`,
  `class Future {
  constructor() {
    this.ready = true;
  }
}`,
  `const zalont = () => {
  return "excellence";
};`,
  `let dreams = [];
dreams.push(reality);`
];

export default function HeroSection() {
     const router = useRouter();


    return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Floating Gradient Orbs */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-green-400/20 to-lime-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-lime-400/20 to-emerald-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-emerald-400/20 to-green-400/20 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>
      
      {/* Floating Code Blocks */}
      <div className="absolute top-20 left-10 bg-black/20 backdrop-blur-xl rounded-2xl border border-green-400/20 shadow-2xl animate-float p-4 animate-code-glow">
        <div className="floating-code">{codeSnippets[0]}</div>
      </div>
      <div className="absolute bottom-32 right-16 bg-black/20 backdrop-blur-xl rounded-2xl border border-green-400/20 shadow-2xl animate-float-delayed p-4 animate-code-glow">
        <div className="floating-code">{codeSnippets[1]}</div>
      </div>
      <div className="absolute top-1/3 right-20 bg-black/20 backdrop-blur-xl rounded-2xl border border-green-400/20 shadow-2xl animate-float-slow p-4 animate-code-glow">
        <div className="floating-code">{codeSnippets[2]}</div>
      </div>
      <div className="absolute bottom-1/4 left-20 bg-black/20 backdrop-blur-xl rounded-2xl border border-green-400/20 shadow-2xl animate-float p-3 animate-code-glow">
        <div className="floating-code">{codeSnippets[3]}</div>
      </div>
      <div className="absolute top-1/2 left-10 bg-black/20 backdrop-blur-xl rounded-2xl border border-green-400/20 shadow-2xl animate-float-delayed p-3 animate-code-glow">
        <div className="floating-code">{codeSnippets[4]}</div>
      </div>
      <div className="absolute top-20 right-1/4 bg-black/20 backdrop-blur-xl rounded-2xl border border-green-400/20 shadow-2xl animate-float-slow p-3 animate-code-glow">
        <div className="floating-code">{codeSnippets[5]}</div>
      </div>
      
      <div className="relative z-10 text-center max-w-6xl mx-auto px-6">
        <div className="mb-8">
          <h1 className="text-7xl md:text-9xl font-black mb-6 bg-gradient-to-r from-green-400 via-lime-300 to-emerald-400 bg-clip-text text-transparent tracking-tighter leading-none pixel-font">
            ZALONT
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-green-400 to-lime-400 mx-auto rounded-full"></div>
        </div>
        
        <div className="bg-green-500/5 backdrop-blur-2xl rounded-3xl border border-green-400/10 shadow-2xl p-8 mb-12 max-w-4xl mx-auto">
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed font-light">
            A student-led creative-tech studio blending design, AI, and engineering to deliver 
            <span className="font-semibold text-green-300"> bold</span>, 
            <span className="font-semibold text-lime-300"> modern</span>, and 
            <span className="font-semibold text-emerald-300"> intelligent</span> visual solutions.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button  onClick={() => router.push("/works")} className="group px-8 py-4 bg-green-500/10 backdrop-blur-xl border border-green-400/20 rounded-2xl font-semibold text-white hover:bg-green-500/20 transition-all duration-300 transform hover:scale-105 shadow-2xl">
            <span className="bg-gradient-to-r from-green-300 to-lime-300 bg-clip-text text-transparent group-hover:from-white group-hover:to-white transition-all duration-300">
              View Our Work
            </span>
          </button>
          <button   onClick={redirectToInstagram} className="px-8 py-4 bg-gradient-to-r from-green-500/20 to-lime-500/20 backdrop-blur-xl border border-green-400/30 rounded-2xl font-semibold text-white hover:from-green-500/30 hover:to-lime-500/30 transition-all duration-300 transform hover:scale-105 shadow-2xl">
            Get In Touch
          </button>
        </div>
      </div>
    </section>
  );
}