'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const photos = [
  { src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&q=85', alt: 'Evening View' },
  { src: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=500&q=85', alt: 'Bonfire Night' },
  { src: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500&q=85', alt: 'Garden Party' },
];

export default function ExperiencesSection() {
  return (
    <section id="experiences" className="relative py-16 sm:py-20 overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-[var(--dark-section)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--charcoal)] via-transparent to-[var(--charcoal)]" />

      <div className="relative z-10 max-w-[1340px] mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left gallery mosaic */}
          <div className="grid grid-cols-2 gap-3">
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden">
              <Image src={photos[0].src} alt={photos[0].alt} fill sizes="300px" className="object-cover"/>
            </div>
            <div className="grid grid-rows-2 gap-3">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                <Image src={photos[1].src} alt={photos[1].alt} fill sizes="300px" className="object-cover"/>
              </div>
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                <Image src={photos[2].src} alt={photos[2].alt} fill sizes="300px" className="object-cover"/>
              </div>
            </div>
          </div>

          {/* Right text */}
          <div className="text-right lg:pl-8">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[var(--gold)] font-semibold italic">
              Experiences
            </span>
            <h2 className="font-serif text-3xl sm:text-[2.5rem] font-bold text-white leading-tight mt-2 mb-5">
              Create Unforgettable<br/>Moments
            </h2>
            <p className="text-white/70 text-[15px] leading-relaxed mb-8 ml-auto max-w-md">
              From pool parties to bonfires, enjoy a variety
              of experiences with your loved ones.
            </p>
            <button
              onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-white/30 text-white text-sm font-medium hover:bg-white/10 transition-all duration-300"
            >
              View Experiences <ArrowRight size={14}/>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
