'use client';

import Image from 'next/image';
import { ArrowRight, Play } from 'lucide-react';

export default function HeroSection() {
  const scrollDown = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative h-screen min-h-[700px] overflow-hidden">
      {/* Background photo — cinematic farmhouse at night */}
      <Image
        src="/img/AGP00705.JPG"
        alt="Aryaavishkar Farmhouse Pool & Villa"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      {/* Dark vignette overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[rgba(10,15,10,0.80)] via-[rgba(10,15,10,0.45)] to-[rgba(10,15,10,0.25)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,15,10,0.65)] via-transparent to-[rgba(10,15,10,0.35)]" />
      {/* Gold shimmer top */}
      <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-[rgba(201,168,76,0.08)] to-transparent" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center max-w-[1340px] mx-auto px-5 sm:px-8 pt-16">
        <div className="max-w-xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--gold)]/40 bg-[var(--gold)]/10 backdrop-blur-sm mb-6">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[var(--gold)] font-medium">
              Escape · Relax · Reconnect
            </span>
          </div>

          <h1 className="font-serif text-[2.8rem] sm:text-[3.5rem] md:text-[4.2rem] font-bold text-white leading-[1.05] mb-5">
            Your Perfect<br/>Farmhouse Getaway
          </h1>

          <p className="text-white/80 text-base sm:text-lg leading-relaxed mb-8 max-w-md">
            Experience luxury in nature with our premium farmhouse,
            designed for peace, comfort and unforgettable memories.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[var(--cream)] text-[var(--charcoal)] text-sm font-semibold hover:bg-white transition-all duration-300 shadow-lg"
            >
              Plan Your Stay <ArrowRight size={15}/>
            </button>
            <button className="inline-flex items-center gap-2.5 text-white/90 text-sm font-medium hover:text-white transition-colors group">
              <span className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/25 transition-colors">
                <Play size={14} className="ml-0.5"/>
              </span>
              Watch Tour
            </button>
          </div>

          {/* Happy Guests */}
          <div className="flex items-center gap-3 mt-10">
            <div className="flex -space-x-2">
              {[1,2,3,4,5].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white/30 bg-gradient-to-br from-amber-200 to-amber-400 flex items-center justify-center text-[9px] font-bold text-amber-900">
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
            </div>
            <span className="text-white/80 text-xs font-medium">10K+ Happy Guests</span>
          </div>
        </div>
      </div>

      {/* Scroll Down indicator */}
      <button
        onClick={scrollDown}
        className="absolute bottom-8 right-8 sm:right-12 z-20 flex items-center gap-2 group"
        aria-label="Scroll down"
      >
        <span className="text-white/60 text-[11px] tracking-wider uppercase group-hover:text-white/80 transition-colors">Scroll Down</span>
        <div className="w-7 h-11 rounded-full border border-white/40 flex items-start justify-center pt-2">
          <span className="w-1 h-2.5 rounded-full bg-white animate-bounce" />
        </div>
      </button>
    </section>
  );
}
