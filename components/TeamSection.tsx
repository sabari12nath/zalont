import React from "react";

interface TeamHighlight {
  title: string;
  description: string;
  color: string;
}

const teamHighlights: TeamHighlight[] = [
  {
    title: "Engineering Excellence",
    description: "Our Civil and AI engineering backgrounds bring technical precision and systematic thinking to every creative challenge we tackle.",
    color: "green"
  },
  {
    title: "Creative Vision",
    description: "We blend analytical minds with artistic hearts, creating solutions that are both technically sound and visually stunning.",
    color: "lime"
  }
];

export default function TeamSection(){
    return (
    <section id="team" className="py-32 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-green-400 to-lime-300 bg-clip-text text-transparent tracking-tight pixel-font">
            Our Team
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-lime-400 mx-auto rounded-full mb-8"></div>
          
          <p className="text-xl text-white/80 mb-16 max-w-4xl mx-auto leading-relaxed font-light">
            A passionate group of friends from Civil and AI engineering backgrounds, 
            united by our love for design, technology, and creative problem-solving.
          </p>
        </div>
        
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-lime-500/10 rounded-3xl blur-2xl"></div>
          
          <div className="relative bg-green-500/5 backdrop-blur-2xl border border-green-400/10 rounded-3xl p-12 shadow-2xl">
            <div className="grid md:grid-cols-2 gap-12">
              {teamHighlights.map((highlight, index) => (
                <div key={index} className="group">
                  <div className="mb-6">
                    <h3 className={`text-3xl font-bold mb-4 ${
                      highlight.color === 'green' 
                        ? 'text-green-300' 
                        : 'text-lime-300'
                    } tracking-tight group-hover:scale-105 transition-transform duration-300`}>
                      {highlight.title}
                    </h3>
                    <div className={`w-16 h-0.5 ${
                      highlight.color === 'green' 
                        ? 'bg-gradient-to-r from-green-400 to-emerald-400' 
                        : 'bg-gradient-to-r from-lime-400 to-green-400'
                    } rounded-full group-hover:w-24 transition-all duration-300`}></div>
                  </div>
                  
                  <p className="text-white/80 leading-relaxed text-lg font-light group-hover:text-white/90 transition-colors duration-300">
                    {highlight.description}
                  </p>
                </div>
              ))}
            </div>
            
            <div className="mt-12 pt-8 border-t border-green-400/10 text-center">
              <div className="flex justify-center items-center space-x-6">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  <div className="w-3 h-3 bg-lime-400 rounded-full animate-pulse delay-100"></div>
                  <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse delay-200"></div>
                </div>
                <span className="text-white/60 font-light">Friends • Engineers • Creators</span>
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-teal-400 rounded-full animate-pulse delay-300"></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse delay-400"></div>
                  <div className="w-3 h-3 bg-lime-400 rounded-full animate-pulse delay-500"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

