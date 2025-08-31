"use client";

import { works } from "@/constants/works";
import Image from "next/image";
import React from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export default function WorkPage() {
  const router = useRouter();

  return (
    <section className="min-h-screen bg-black text-white px-4 sm:px-8 py-24 relative">
      {/* Go Back Button */}
      <button
        onClick={() => router.back()}
        className="absolute left-4 top-8 flex items-center gap-2 text-green-300 hover:text-green-100 transition-all"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="text-sm font-medium">Go Back</span>
      </button>

      {/* Header */}
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h2 className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-green-400 via-lime-300 to-emerald-400 bg-clip-text text-transparent tracking-tight mb-4 pixel-font">
          Our Work
        </h2>
        <p className="text-white/70 text-lg max-w-2xl mx-auto">
          Explore the blend of design, AI, and engineering behind our best work.
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-lime-400 mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Work Cards */}
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {works.map((work) => (
          <div
            key={work.id}
            className="group relative bg-green-500/5 border border-green-500/10 backdrop-blur-xl rounded-3xl p-4 sm:p-6 hover:scale-[1.03] transition-all duration-300 shadow-2xl"
          >
            <div className="overflow-hidden rounded-2xl mb-4">
              <Image
                src={work.image}
                alt={work.title}
                width={600}
                height={400}
                className="rounded-2xl group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <h3 className="text-2xl font-bold text-green-300 mb-2">{work.title}</h3>
            <p className="text-white/80 text-sm mb-3">{work.description}</p>
            <div className="flex flex-wrap gap-2">
              {work.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs rounded-full bg-green-400/10 text-green-200 border border-green-400/20 backdrop-blur-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
