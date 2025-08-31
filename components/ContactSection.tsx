import React from "react";

interface ClientType {
  title: string;
  description: string;
  icon: string;
  gradient: string;
}

const clientTypes: ClientType[] = [
  {
    title: "Startups",
    description: "Launch with impact",
    icon: "🚀",
    gradient: "from-green-400/20 to-emerald-400/20"
  },
  {
    title: "Colleges",
    description: "Engage and inspire",
    icon: "🎓",
    gradient: "from-lime-400/20 to-green-400/20"
  },
  {
    title: "Businesses",
    description: "Stand out from the crowd",
    icon: "🏢",
    gradient: "from-emerald-400/20 to-teal-400/20"
  }
];

export default function ContactSection() {

 return (
    <section id="contact" className="py-32 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-r from-lime-900/10 to-green-900/10 backdrop-blur-3xl"></div>
      
      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-green-400 to-lime-300 bg-clip-text text-transparent tracking-tight pixel-font">
            Let's Create Together
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-lime-400 mx-auto rounded-full mb-8"></div>
          
          <p className="text-xl text-white/80 mb-16 max-w-4xl mx-auto leading-relaxed font-light">
            Ready to bring your vision to life? Whether it's a poster, app UI, motion graphic, 
            3D model, or an AI-powered concept, we're here to help.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {clientTypes.map((client, index) => (
            <div key={index} className="group relative">
              <div className={`absolute inset-0 bg-gradient-to-r ${client.gradient} opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-3xl blur-xl`}></div>
              
              <div className="relative bg-green-500/5 backdrop-blur-2xl border border-green-400/10 rounded-3xl p-8 hover:bg-green-500/10 transition-all duration-500 group-hover:transform group-hover:scale-105 shadow-2xl text-center">
                <div className="text-5xl mb-6 filter drop-shadow-lg group-hover:scale-110 transition-transform duration-300">
                  {client.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white tracking-tight">{client.title}</h3>
                <p className="text-white/70 font-light">{client.description}</p>
                
                <div className="absolute top-4 right-4 w-2 h-2 bg-gradient-to-r from-green-400 to-lime-400 rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <button className="group px-12 py-5 bg-gradient-to-r from-green-500/20 to-lime-500/20 backdrop-blur-2xl border border-green-400/30 rounded-2xl font-semibold text-xl text-white hover:from-green-500/30 hover:to-lime-500/30 transition-all duration-500 transform hover:scale-105 shadow-2xl">
            <span className="bg-gradient-to-r from-green-300 to-lime-300 bg-clip-text text-transparent group-hover:from-white group-hover:to-white transition-all duration-300">
              Start Your Project
            </span>
          </button>
        </div>
      </div>
    </section>
  );

}