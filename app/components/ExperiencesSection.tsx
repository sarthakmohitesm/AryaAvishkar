'use client';

import Image from 'next/image';
import { ArrowRight, Check } from 'lucide-react';

const photos = [
  { src: '/img/sorted/pool with guest .jpeg', alt: 'Sunset Poolside Gatherings Overlooking Karjat Hills' },
  { src: '/img/sorted/Rain dance .jpeg', alt: 'Covered Rain Dance Arena' },
  { src: '/img/sorted/garden .jpeg', alt: 'Spacious Green Garden & Lawn' },
];

const highlights = [
  'Pool Parties & Sunset Decks',
  'Covered Rain Dance with Music',
  'Day-Night Box Cricket Turf',
  'Family Gatherings & Birthdays',
];

export default function ExperiencesSection() {
  return (
    <section id="experiences" className="relative py-16 sm:py-24 overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-[var(--dark-section)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--charcoal)] via-transparent to-[var(--charcoal)]" />

      <div className="relative z-10 max-w-[1340px] mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Left gallery mosaic */}
          <div className="grid grid-cols-2 gap-3.5">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg">
              <Image src={photos[0].src} alt={photos[0].alt} fill sizes="320px" className="object-cover hover:scale-105 transition-transform duration-500"/>
            </div>
            <div className="grid grid-rows-2 gap-3.5">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
                <Image src={photos[1].src} alt={photos[1].alt} fill sizes="320px" className="object-cover hover:scale-105 transition-transform duration-500"/>
              </div>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
                <Image src={photos[2].src} alt={photos[2].alt} fill sizes="320px" className="object-cover hover:scale-105 transition-transform duration-500"/>
              </div>
            </div>
          </div>

          {/* Right text */}
          <div className="lg:pl-8">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[var(--gold)] font-semibold italic">
              Experiences
            </span>
            <h2 className="font-serif text-3xl sm:text-[2.6rem] font-bold text-white leading-tight mt-2 mb-5">
              Create Unforgettable<br/>Moments
            </h2>
            <p className="text-white/75 text-[15px] leading-relaxed mb-6 max-w-lg">
              From energetic rain dance sessions and box cricket tournaments to peaceful sunset swims overlooking the hills, every corner is built for memories.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 max-w-lg">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-sm text-white/90">
                  <span className="w-5 h-5 rounded-full bg-[var(--gold)]/20 border border-[var(--gold)]/40 flex items-center justify-center shrink-0">
                    <Check size={12} className="text-[var(--gold)]" />
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--gold)] text-[var(--charcoal)] text-sm font-semibold hover:bg-[var(--gold-light)] transition-all duration-300 shadow-lg cursor-pointer"
            >
              Plan Your Visit <ArrowRight size={14}/>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
