
import React from "react";

interface Service {
  title: string;
  description: string;
  icon: string;
  gradient: string;
}

const services: Service[] = [
  {
    title: "Digital Design",
    description: "Modern web interfaces, mobile apps, and digital experiences that captivate and convert.",
    icon: "💻",
    gradient: "from-green-400/20 to-emerald-400/20"
  },
  {
    title: "AI-Powered Solutions",
    description: "Intelligent design systems and automated workflows that adapt and evolve with your needs.",
    icon: "🤖",
    gradient: "from-lime-400/20 to-green-400/20"
  },
  {
    title: "Brand Identity",
    description: "Complete visual identity systems that tell your story and connect with your audience.",
    icon: "🎨",
    gradient: "from-emerald-400/20 to-teal-400/20"
  },
  {
    title: "UI/UX Design",
    description: "User-centered design that balances beautiful aesthetics with seamless functionality.",
    icon: "📱",
    gradient: "from-green-400/20 to-lime-400/20"
  },
  {
    title: "Motion Graphics",
    description: "Dynamic animations and video content that bring your brand to life.",
    icon: "🎬",
    gradient: "from-lime-400/20 to-emerald-400/20"
  },
  {
    title: "3D & Immersive",
    description: "Three-dimensional designs and immersive experiences for the next generation of media.",
    icon: "🌐",
    gradient: "from-teal-400/20 to-green-400/20"
  }
];

export default function ServicesSection(){
     return (
    <section id="services" className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-green-400 to-lime-300 bg-clip-text text-transparent tracking-tight pixel-font">
            Our Services
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-lime-400 mx-auto rounded-full"></div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="group relative">
              <div className={`absolute inset-0 bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-3xl blur-xl`}></div>
              
              <div className="relative bg-green-500/5 backdrop-blur-2xl border border-green-400/10 rounded-3xl p-8 hover:bg-green-500/10 transition-all duration-500 group-hover:transform group-hover:scale-105 shadow-2xl">
                <div className="text-5xl mb-6 filter drop-shadow-lg">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-white tracking-tight">{service.title}</h3>
                <p className="text-white/70 leading-relaxed font-light">{service.description}</p>
                
                <div className="absolute top-4 right-4 w-2 h-2 bg-gradient-to-r from-green-400 to-lime-400 rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}